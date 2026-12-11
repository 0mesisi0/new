// Ignav flight prices API (https://ignav.com/docs). Live fares, round trips, open-jaw, calendars and seller links.
import { cacheGet, cacheSet, recordUsage, usageToday } from '../cache';
import type { BaggageStatus, Leg, Offer, Segment } from '../types';
import {
  ProviderError, type CalendarDay, type CalendarQuery, type FareProvider, type FareQuery, type Party, type SellerResult,
} from './types';

const BASE = 'https://ignav.com/api';

/* ---------- raw response shapes (only the fields we read) ---------- */
interface RawPrice { amount: number; currency: string; status: 'verified' | 'unverified' }
interface RawSegment {
  marketing_carrier_code: string | null; flight_number: string | null; operating_carrier_name: string | null;
  departure_airport: string; departure_time_local: string; departure_timezone: string | null; departure_time_utc: string | null;
  arrival_airport: string; arrival_time_local: string; arrival_timezone: string | null; arrival_time_utc: string | null;
  duration_minutes: number; aircraft: string | null;
}
interface RawLeg { carrier?: string; duration_minutes?: number; segments: RawSegment[] }
export interface RawItinerary {
  price: RawPrice;
  outbound?: RawLeg; inbound?: RawLeg; legs?: RawLeg[];
  bags?: { carry_on?: number; checked?: number } | null;
  baggage_pricing?: { status: 'estimated' | 'reported_included' | 'unknown'; checked_bags?: number } | null;
  has_mixed_carriers: boolean;
  ignav_id: string;
}
export interface RawFareResponse { observed_at: string | null; itineraries: RawItinerary[] }

export interface IgnavOptions {
  apiKey: string;
  market?: string;
  cacheMinutes?: number;
  dailyLimit?: number; // 0 = unlimited
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}

const partyBody = (p: Party) => ({
  adults: p.adults,
  ...(p.children ? { children: p.children } : {}),
  ...(p.infantsOnLap ? { infants_on_lap: p.infantsOnLap } : {}),
});

/** Build the endpoint and body for a fare query. Exported for tests. */
export function buildFareRequest(q: FareQuery, market = 'KR'): { path: string; body: Record<string, unknown> } {
  const common = {
    ...partyBody(q.party),
    cabin_class: 'economy',
    market,
    // Korean low-cost carriers on most routes are only returned when agency fares are allowed.
    allow_third_party: true,
    ...(q.checkedBags > 0 ? { checked_bags: q.checkedBags } : {}),
  };
  const [a, b] = q.legs;
  if (!b) {
    return { path: '/fares/one-way', body: { origin: a.origin, destination: a.destination, departure_date: a.date, ...(q.directOnly ? { max_stops: 0 } : {}), ...common } };
  }
  if (b.origin === a.destination && b.destination === a.origin) {
    return {
      path: '/fares/round-trip',
      body: { origin: a.origin, destination: a.destination, departure_date: a.date, return_date: b.date, ...(q.directOnly ? { max_stops: 0 } : {}), ...common },
    };
  }
  return {
    path: '/fares/search',
    body: {
      legs: q.legs.map((l) => ({ origin: l.origin, destination: l.destination, departure_date: l.date, ...(q.directOnly ? { max_stops: 0 } : {}) })),
      ...common,
    },
  };
}

const seg = (s: RawSegment): Segment => ({
  carrier: s.marketing_carrier_code ?? '',
  flightNumber: s.flight_number ?? '',
  operatingCarrierName: s.operating_carrier_name,
  from: s.departure_airport,
  to: s.arrival_airport,
  departLocal: s.departure_time_local,
  arriveLocal: s.arrival_time_local,
  departTz: s.departure_timezone,
  arriveTz: s.arrival_timezone,
  departUtc: s.departure_time_utc,
  arriveUtc: s.arrival_time_utc,
  durationMin: s.duration_minutes,
  aircraft: s.aircraft,
});
const leg = (l: RawLeg): Leg => ({ carrierName: l.carrier ?? null, durationMin: l.duration_minutes ?? null, segments: l.segments.map(seg) });

export function baggageOf(it: RawItinerary): { status: BaggageStatus; checked: number | null } {
  const checked = typeof it.bags?.checked === 'number' ? it.bags.checked : null;
  switch (it.baggage_pricing?.status) {
    case 'reported_included': return { status: 'included', checked };
    case 'estimated': return { status: 'fee_estimated', checked };
    case 'unknown': return { status: 'unknown', checked };
  }
  return { status: checked && checked > 0 ? 'allowance_reported' : 'unknown', checked };
}

/** Turn a raw response into offers. Exported for tests. */
export function normalizeFares(raw: RawFareResponse, tripType: Offer['tripType'], kind: Offer['kind'], fetchedAt: string): Offer[] {
  const out: Offer[] = [];
  for (const it of raw.itineraries ?? []) {
    const legs = it.legs ? it.legs.map(leg) : [it.outbound, it.inbound].filter((x): x is RawLeg => !!x).map(leg);
    if (!legs.length || legs.some((l) => !l.segments.length) || !(it.price?.amount > 0)) continue;
    const bag = baggageOf(it);
    out.push({
      key: `ignav:${it.ignav_id}`,
      provider: 'ignav',
      kind,
      tripType,
      price: { amount: it.price.amount, currency: it.price.currency, status: it.price.status },
      priceKRW: null,
      fxNote: null,
      legs,
      baggage: bag.status,
      checkedBagsReported: bag.checked,
      hasMixedCarriers: !!it.has_mixed_carriers,
      bookingRef: it.ignav_id,
      observedAt: raw.observed_at ?? null,
      fetchedAt,
    });
  }
  return out;
}

const SELLER_HOST_BLOCKLIST = ['js.stripe.com'];

export function normalizeSellers(raw: { booking_options?: { legs?: string[]; leg_indexes?: number[]; links: Record<string, unknown>[] }[] }): SellerResult {
  let hiddenLinks = 0;
  const options = (raw.booking_options ?? []).map((o) => {
    const legs = o.leg_indexes ?? (o.legs ?? []).map((l) => (l === 'inbound' ? 1 : 0));
    const links = o.links.flatMap((l) => {
      const rawUrl = String(l.url ?? '');
      const url = /^https?:\/\//.test(rawUrl) ? rawUrl : rawUrl ? `https://${rawUrl}` : '';
      let host = '';
      try { host = new URL(url).hostname; } catch { /* invalid */ }
      const price = l.price as RawPrice | undefined;
      // A zero unverified price is a placeholder, not a fare; a script host is not a booking page.
      if (!host || SELLER_HOST_BLOCKLIST.includes(host)) { hiddenLinks++; return []; }
      return [{
        name: String(l.provider_name ?? host),
        type: l.provider_type === 'airline' ? 'airline' as const : l.provider_type === 'third_party' ? 'third_party' as const : 'unknown' as const,
        fareName: (l.fare_name as string) ?? null,
        price: price && price.amount > 0 ? { amount: price.amount, currency: price.currency, status: price.status } : null,
        url,
        legs,
      }];
    });
    return { legs, links };
  });
  return { options, hiddenLinks };
}

export function ignavProvider(opts: IgnavOptions): FareProvider {
  const fetchImpl = opts.fetchImpl ?? fetch;
  const ttl = (opts.cacheMinutes ?? 30) * 60_000;
  const market = opts.market ?? 'KR';

  async function call<T>(path: string, body: Record<string, unknown>, signal: AbortSignal, billable = true): Promise<{ data: T; cached: boolean; at: number }> {
    const key = `ignav${path}:${JSON.stringify(body)}`;
    const hit = cacheGet<T>(key, ttl);
    if (hit) return { data: hit.value, cached: true, at: hit.at };
    if (billable && opts.dailyLimit && usageToday('ignav') >= opts.dailyLimit) {
      throw new ProviderError(`오늘 Ignav 호출 상한(${opts.dailyLimit}회)에 도달했습니다.`, 'quota');
    }
    let attempt = 0;
    for (;;) {
      attempt++;
      const timeout = AbortSignal.timeout(opts.timeoutMs ?? 45_000);
      let res: Response;
      try {
        res = await fetchImpl(`${BASE}${path}`, {
          method: 'POST',
          headers: { 'X-Api-Key': opts.apiKey, 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(body),
          signal: AbortSignal.any([signal, timeout]),
        });
      } catch (e) {
        if (timeout.aborted) throw new ProviderError('응답 시간 초과', 'timeout');
        if (signal.aborted) throw new ProviderError('검색 시간이 다 되어 중단', 'timeout');
        if (attempt < 2) continue;
        throw new ProviderError(`네트워크 오류: ${(e as Error).message}`, 'upstream');
      }
      if (res.ok) {
        const data = (await res.json()) as T;
        if (billable) recordUsage('ignav');
        cacheSet(key, data);
        return { data, cached: false, at: Date.now() };
      }
      const err = (await res.json().catch(() => ({}))) as { error?: { code?: string; message?: string } };
      const code = err.error?.code ?? '';
      const msg = err.error?.message ?? `HTTP ${res.status}`;
      if ((code === 'unable_to_complete_request' || code === 'server_busy' || res.status >= 500) && attempt < 2) {
        const wait = Math.min(5, Number(res.headers.get('retry-after')) || 1.5);
        await new Promise((r) => setTimeout(r, wait * 1000));
        continue;
      }
      if (res.status === 401 || res.status === 403) throw new ProviderError(`인증 실패(${code || res.status}): API 키를 확인하세요.`, 'auth');
      if (res.status === 402) throw new ProviderError('무료 호출을 다 써서 결제 수단 등록이 필요합니다(Ignav 대시보드).', 'billing');
      if (res.status === 429) throw new ProviderError('월 사용 한도에 도달했습니다.', 'rate_limited');
      if (code === 'unsupported_search') throw new ProviderError('공급자가 아직 조회하지 않는 날짜입니다.', 'unsupported_dates');
      if (res.status === 424 || res.status >= 500) throw new ProviderError(`공급자 일시 오류(${code || res.status})`, 'upstream');
      throw new ProviderError(`요청 오류(${code || res.status}): ${msg}`, 'bad_request');
    }
  }

  return {
    id: 'ignav',
    label: 'Ignav 실시간 운임',
    kind: 'live',
    async search(q, signal) {
      const { path, body } = buildFareRequest(q, market);
      const { data, cached, at } = await call<RawFareResponse>(path, body, signal);
      const tripType = q.legs.length === 1 ? 'split' : path === '/fares/search' ? 'openjaw' : 'round';
      return { offers: normalizeFares(data, tripType, cached ? 'cache' : 'live', new Date(at).toISOString()), cached };
    },
    async calendar(q: CalendarQuery, signal) {
      const body = {
        origin: q.origin,
        destination: q.destination,
        departure_date_range: { start: q.departFrom, end: q.departTo },
        stay_days: q.stayDays,
        ...partyBody(q.party),
        market,
        ...(q.directOnly ? { max_stops: 0 } : {}),
        ...(q.checkedBags > 0 ? { checked_bags: q.checkedBags } : {}),
      };
      const { data, cached } = await call<{ dates: { departure_date: string; return_date?: string; price: RawPrice | null }[] }>('/fares/cheapest-dates', body, signal);
      return {
        days: (data.dates ?? []).map((d): CalendarDay => ({
          departureDate: d.departure_date,
          returnDate: d.return_date ?? d.departure_date,
          price: d.price ? { amount: d.price.amount, currency: d.price.currency, status: d.price.status } : null,
        })),
        cached,
      };
    },
    async sellers(bookingRef, signal) {
      const { data } = await call<Parameters<typeof normalizeSellers>[0]>('/fares/booking-links', { ignav_id: bookingRef }, signal);
      return normalizeSellers(data);
    },
  };
}
