// Offers -> comparable itineraries: derived stay and Korea-arrival facts, grouping of identical flights, filters.
import { datePart } from './dates';
import { destinationForAirport, KOREAN_AIRPORTS, OPEN_JAWS } from './places';
import { computeStay, firstDeparture, lastArrival } from './stay';
import type { GroundTransfer, Itinerary, Offer, SearchInput } from './types';

/** Identity of a journey: the same flights at the same times, whoever sells it. */
export function flightKey(o: Offer): string {
  return o.legs
    .map((l) => l.segments.map((s) => `${s.carrier}${s.flightNumber}:${s.from}${s.departLocal}>${s.to}${s.arriveLocal}`).join(','))
    .join('|');
}

export function koreaArrival(o: Offer): { local: string; inKorea: boolean } {
  const last = o.legs[o.legs.length - 1].segments.at(-1)!;
  return { local: last.arriveLocal, inKorea: KOREAN_AIRPORTS.has(last.to) };
}

const legCarriers = (o: Offer, i: number) => [...new Set(o.legs[i]?.segments.map((s) => s.carrier) ?? [])];

export function separateTicketWarning(o: Offer): string | null {
  if (o.tripType === 'split') {
    return '분리 발권: 가는 편과 오는 편을 편도 2장으로 따로 삽니다. 한쪽이 지연·결항돼도 다른 표는 보호받지 못합니다.';
  }
  const out = legCarriers(o, 0).join(), back = legCarriers(o, 1).join();
  if (out && back && out !== back) {
    return '가는 편과 오는 편 항공사가 다른 조합입니다. 여행사 조합 상품은 실제로 분리 발권일 수 있으니 판매처에서 확인하세요.';
  }
  if (o.hasMixedCarriers) return '한 방향 안에서 항공사가 바뀝니다. 환승 보호 여부를 판매처에서 확인하세요.';
  return null;
}

export function groundFor(inAirport: string, outAirport: string, input: Pick<SearchInput, 'adults' | 'childAges'>, krwPerUnit: (cur: string) => number | null): GroundTransfer | null {
  const a = destinationForAirport(inAirport)?.code ?? inAirport;
  const b = destinationForAirport(outAirport)?.code ?? outAirport;
  if (a === b) return null;
  const oj = OPEN_JAWS.find((x) => x.inCity === a && x.outCity === b);
  if (!oj) return null;
  const g = oj.ground;
  let total = 0;
  const parts: string[] = [];
  const adultsAll = input.adults + input.childAges.filter((x) => x >= 12).length;
  total += adultsAll * g.adultFare.amount;
  parts.push(`성인 ${adultsAll}명`);
  for (const age of input.childAges.filter((x) => x < 12)) {
    const f = g.childFare(age);
    total += f ?? g.adultFare.amount;
    parts.push(f == null ? `${age}세 성인요금 적용` : `${age}세 ${f.toLocaleString('ko-KR')}`);
  }
  const rate = krwPerUnit(g.adultFare.currency);
  return {
    from: g.from, to: g.to, mode: g.mode, adultFare: g.adultFare, childRule: g.childRule,
    familyTotal: { amount: total, currency: g.adultFare.currency, note: parts.join(', ') },
    familyTotalKRW: rate == null ? null : Math.round(total * rate),
    sourceName: g.source.name, sourceUrl: g.source.url, checkedOn: g.checkedOn,
  };
}

export interface Excluded { deadline: number; minNights: number; baggage: number; direct: number }

/** Why an offer fails the user's conditions, or null when it passes. */
export function rejectReason(o: Offer, input: SearchInput): keyof Excluded | null {
  if (o.legs.length < 2) return 'deadline';
  const k = koreaArrival(o);
  if (!k.inKorea || datePart(k.local) > input.koreaArrivalDeadline) return 'deadline';
  if (datePart(firstDeparture(o.legs[0])) < input.earliestDeparture) return 'deadline';
  if (input.directOnly && o.legs.some((l) => l.segments.length > 1)) return 'direct';
  if (input.baggage === 'included_only' && o.baggage !== 'included' && o.baggage !== 'allowance_reported') return 'baggage';
  const stay = computeStay(lastArrival(o.legs[0]), firstDeparture(o.legs[1]), k.local);
  if (stay.nights < input.minNights) return 'minNights';
  return null;
}

export function buildItineraries(offers: Offer[], input: SearchInput, krwPerUnit: (cur: string) => number | null): { itineraries: Itinerary[]; excluded: Excluded } {
  const excluded: Excluded = { deadline: 0, minNights: 0, baggage: 0, direct: 0 };
  const groups = new Map<string, Offer[]>();
  const seenRejected = new Set<string>();
  for (const o of offers) {
    const key = `${o.tripType}#${flightKey(o)}`;
    const why = rejectReason(o, input);
    if (why) {
      if (!seenRejected.has(key)) excluded[why]++;
      seenRejected.add(key);
      continue;
    }
    const list = groups.get(key) ?? [];
    list.push(o);
    groups.set(key, list);
  }
  const value = (o: Offer) => o.priceKRW ?? Number.POSITIVE_INFINITY;
  const itineraries: Itinerary[] = [];
  for (const [key, list] of groups) {
    // Keep variants that differ in price, baggage or seller handle; drop exact duplicates.
    const seen = new Set<string>();
    const variants = list
      .sort((a, b) => value(a) - value(b))
      .filter((o) => {
        const v = `${o.price.amount}${o.price.currency}|${o.baggage}|${o.kind}`;
        if (seen.has(v)) return false;
        seen.add(v);
        return true;
      });
    const best = variants[0];
    const out = best.legs[0], back = best.legs[1];
    const k = koreaArrival(best);
    const inCity = out.segments.at(-1)!.to;
    const outCity = back.segments[0].from;
    itineraries.push({
      id: key,
      tripType: best.tripType,
      inCity,
      outCity,
      airlines: [...new Set(best.legs.flatMap((l) => l.segments.map((s) => s.carrier)))],
      direct: best.legs.every((l) => l.segments.length === 1),
      stops: Math.max(...best.legs.map((l) => l.segments.length - 1)),
      koreaArrivalLocal: k.local,
      koreaArrivalDate: datePart(k.local),
      outboundArrivalLocal: lastArrival(out),
      returnDepartureLocal: firstDeparture(back),
      stay: computeStay(lastArrival(out), firstDeparture(back), k.local),
      variants,
      best,
      separateTicketWarning: separateTicketWarning(best),
      ground: best.tripType === 'round' ? null : groundFor(inCity, outCity, input, krwPerUnit),
      usualPrice: null,
    });
  }
  return { itineraries, excluded };
}

export type SortKey = 'flight' | 'total' | 'nights';

/** Hotel totals are unknown until a lodging API is connected, so 'total' only ranks itineraries that have one. */
export function sortItineraries(list: Itinerary[], key: SortKey, hotelTotalKRW: (it: Itinerary) => number | null = () => null): Itinerary[] {
  const flight = (it: Itinerary) => (it.best.priceKRW ?? Infinity) + (it.ground?.familyTotalKRW ?? 0);
  const copy = [...list];
  if (key === 'flight') return copy.sort((a, b) => flight(a) - flight(b));
  if (key === 'nights') return copy.sort((a, b) => b.stay.nights - a.stay.nights || flight(a) - flight(b));
  return copy
    .filter((it) => hotelTotalKRW(it) != null)
    .sort((a, b) => flight(a) + hotelTotalKRW(a)! - (flight(b) + hotelTotalKRW(b)!));
}
