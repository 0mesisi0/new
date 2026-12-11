// Runs one search as a background job: explore with calendars, re-price the promising dates live, report as it goes.
import { randomUUID } from 'node:crypto';
import { koDate, todayKST } from './dates';
import { fxNote, krwRate, type FxRate } from './fx';
import { compareToUsual, readSamples, recordSamples, sampleKey, type Sample } from './history';
import { buildItineraries } from './itineraries';
import { toParty } from './party';
import { DESTINATION_BY_CODE, OPEN_JAWS } from './places';
import {
  allocate, bestPairs, calendarRange, defaultPairs, exactTargets, stayDaysFor, staysFor, tripWindow, type DatePair,
} from './planner';
import { ProviderError, type FareProvider, type FareQuery } from './providers/types';
import type { CalendarPoint, Offer, SearchInput, SearchReport, SearchTask } from './types';

const g = globalThis as unknown as { __hrJobs?: Map<string, { report: SearchReport; at: number }> };
const jobs = (g.__hrJobs ??= new Map());

export function getJob(id: string): SearchReport | null {
  return jobs.get(id)?.report ?? null;
}

export interface SearchOptions {
  budget: number;
  concurrency?: number;
  totalTimeoutMs?: number;
  today?: string;
}

const ERROR_STATUS: Record<ProviderError['code'], SearchTask['status']> = {
  timeout: 'timeout', rate_limited: 'error', quota: 'skipped_quota', billing: 'skipped_quota', auth: 'error',
  bad_request: 'error', upstream: 'error', unsupported_dates: 'error',
};

async function pool<T>(items: T[], n: number, fn: (item: T) => Promise<void>) {
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, async () => {
    while (i < items.length) await fn(items[i++]);
  }));
}

function combineSplit(a: Offer, b: Offer): Offer {
  const bag = (x: Offer) => x.baggage;
  const baggage = [bag(a), bag(b)].includes('unknown') ? 'unknown'
    : [bag(a), bag(b)].includes('fee_estimated') ? 'fee_estimated'
      : bag(a) === 'included' && bag(b) === 'included' ? 'included' : 'allowance_reported';
  const sameCur = a.price.currency === b.price.currency;
  return {
    key: `split:${a.key}+${b.key}`,
    provider: a.provider,
    kind: a.kind === 'test' ? 'test' : a.kind === 'cache' || b.kind === 'cache' ? 'cache' : 'live',
    tripType: 'split',
    price: { amount: sameCur ? a.price.amount + b.price.amount : NaN, currency: sameCur ? a.price.currency : 'MIXED', status: a.price.status === 'verified' && b.price.status === 'verified' ? 'verified' : 'unverified' },
    priceKRW: a.priceKRW != null && b.priceKRW != null ? a.priceKRW + b.priceKRW : null,
    fxNote: a.fxNote ?? b.fxNote,
    legs: [a.legs[0], b.legs[0]],
    baggage,
    checkedBagsReported: a.checkedBagsReported != null && b.checkedBagsReported != null ? Math.min(a.checkedBagsReported, b.checkedBagsReported) : null,
    hasMixedCarriers: a.hasMixedCarriers || b.hasMixedCarriers,
    bookingRef: null,
    observedAt: [a.observedAt, b.observedAt].filter(Boolean).sort()[0] ?? null,
    fetchedAt: a.fetchedAt < b.fetchedAt ? a.fetchedAt : b.fetchedAt,
    parts: [a, b],
  };
}

export function startSearch(input: SearchInput, provider: FareProvider | null, opts: SearchOptions): SearchReport {
  for (const [id, j] of jobs) if (Date.now() - j.at > 3_600_000) jobs.delete(id);
  const report: SearchReport = {
    id: randomUUID(),
    status: 'running',
    input,
    startedAt: new Date().toISOString(),
    finishedAt: null,
    provider: provider ? { id: provider.id, label: provider.label, kind: provider.kind } : { id: 'none', label: '연결된 공급자 없음', kind: 'live' },
    tasks: [],
    calendar: [],
    itineraries: [],
    excluded: { deadline: 0, minNights: 0, baggage: 0, direct: 0 },
    notices: [],
    requestsUsed: 0,
    requestBudget: opts.budget,
    destinationsConsidered: [],
    destinationsSkipped: [],
  };
  jobs.set(report.id, { report, at: Date.now() });
  run(report, provider, opts).catch((e) => {
    report.notices.push(`검색 중 오류: ${(e as Error).message}`);
    report.status = 'failed';
    report.finishedAt = new Date().toISOString();
  });
  return report;
}

async function run(report: SearchReport, provider: FareProvider | null, opts: SearchOptions) {
  const input = report.input;
  const finish = (status: SearchReport['status'] = 'done') => {
    report.status = status;
    report.finishedAt = new Date().toISOString();
  };
  if (!provider) {
    report.notices.push('항공권 공급자 API 키가 설정되지 않아 실제 운임을 조회할 수 없습니다. README의 IGNAV_API_KEY 설정을 확인하세요.');
    return finish('failed');
  }
  const w = tripWindow(input, opts.today ?? todayKST());
  if ('error' in w) {
    report.notices.push(w.error);
    return finish('failed');
  }
  if (w.start !== input.earliestDeparture) report.notices.push(`출국 가능 시작일이 지나 ${w.start}부터 찾았습니다.`);

  const party = toParty(input.adults, input.childAges);
  const checkedBags = input.baggage === 'any' ? 0 : party.seated;
  const signal = AbortSignal.timeout(opts.totalTimeoutMs ?? 120_000);
  const conc = opts.concurrency ?? 4;
  const offers: Offer[] = [];
  const fx = new Map<string, FxRate | null>();
  const samples = readSamples();
  const partyKey = `${party.adults}a${party.children}c${party.infantsOnLap}i`;
  let stopReason: string | null = null;

  const alloc = allocate(input, opts.budget, !!provider.calendar);
  report.destinationsConsidered = alloc.destinations;
  report.destinationsSkipped = alloc.skipped;
  if (alloc.skipped.length) {
    report.notices.push(`호출 한도(${opts.budget}회) 때문에 ${alloc.skipped.map((c) => DESTINATION_BY_CODE.get(c)?.city ?? c).join(', ')}은(는) 이번 검색에서 뺐습니다. 목적지를 골라 다시 검색하면 조회합니다.`);
  }
  if (input.openJaws.length > alloc.openJaws.length) report.notices.push('호출 한도 때문에 일부 인아웃 조합을 건너뛰었습니다.');

  const task = (t: Omit<SearchTask, 'status' | 'detail' | 'offers' | 'kind'>): SearchTask => {
    const full: SearchTask = { ...t, status: 'pending', detail: null, offers: 0, kind: null };
    report.tasks.push(full);
    return full;
  };

  async function exec<T>(t: SearchTask, fn: () => Promise<T & { cached: boolean }>): Promise<T | null> {
    if (stopReason) {
      t.status = 'skipped_quota';
      t.detail = stopReason;
      return null;
    }
    t.status = 'running';
    try {
      const r = await fn();
      if (!r.cached) report.requestsUsed++;
      t.kind = r.cached ? 'cache' : provider!.kind;
      return r;
    } catch (e) {
      const pe = e instanceof ProviderError ? e : new ProviderError((e as Error).message, 'upstream');
      t.status = ERROR_STATUS[pe.code];
      t.detail = pe.message;
      if (pe.code === 'quota' || pe.code === 'billing' || pe.code === 'auth' || pe.code === 'rate_limited') {
        stopReason = pe.message;
        if (!report.notices.includes(pe.message)) report.notices.push(pe.message);
      }
      return null;
    }
  }

  async function toKRW(list: Offer[]) {
    for (const o of list) {
      const cur = o.price.currency;
      if (!fx.has(cur)) fx.set(cur, await krwRate(cur));
      const rate = fx.get(cur);
      o.priceKRW = rate ? Math.round(o.price.amount * rate.rate) : null;
      o.fxNote = rate && cur !== 'KRW' ? fxNote(rate, cur) : null;
    }
  }

  const rebuild = () => {
    const { itineraries, excluded } = buildItineraries(offers, input, (cur) => fx.get(cur)?.rate ?? null);
    for (const it of itineraries) {
      if (it.best.priceKRW != null && it.best.kind !== 'test') {
        it.usualPrice = compareToUsual(sampleKey(it, partyKey), it.best.priceKRW, samples);
      }
    }
    report.itineraries = itineraries;
    report.excluded = excluded;
  };

  async function exact(t: SearchTask, q: FareQuery): Promise<Offer[]> {
    const r = await exec(t, () => provider!.search(q, signal));
    if (!r) return [];
    await toKRW(r.offers);
    t.offers = r.offers.length;
    t.status = r.offers.length ? 'ok' : 'empty';
    if (!r.offers.length) t.detail = '조건에 맞는 운임 없음';
    return r.offers;
  }

  /* ---------- 1. explore: calendars per destination (one or more stay lengths) ---------- */
  const ranked: { dest: string; pairs: DatePair[] }[] = [];
  const calTasks = alloc.destinations.flatMap((dest) => staysFor(dest, input, w, alloc.staysPerDestination).map((stay) => {
    const range = calendarRange(w, stay);
    return {
      dest, stay, range,
      t: task({ id: `cal-${dest}-${stay}`, stage: 'explore', label: `${DESTINATION_BY_CODE.get(dest)?.city ?? dest} 날짜별 최저가`, route: `${input.origin}⇄${dest}`, dates: range ? `${koDate(range.from)}~${koDate(range.to)} 출발, ${stay}일 체류` : `${stay}일 체류` }),
    };
  }));

  if (provider.calendar) {
    const pairsByDest = new Map<string, DatePair[]>();
    await pool(calTasks, conc, async ({ dest, stay, range, t }) => {
      if (!range) {
        t.status = 'empty';
        t.detail = '기간이 짧아 조회할 날짜가 없음';
        return;
      }
      const r = await exec(t, () => provider.calendar!({
        origin: input.origin, destination: dest, departFrom: range.from, departTo: range.to, stayDays: stay,
        party, directOnly: input.directOnly, checkedBags,
      }, signal));
      if (!r) return;
      for (const d of r.days) {
        let priceKRW: number | null = null;
        if (d.price) {
          if (!fx.has(d.price.currency)) fx.set(d.price.currency, await krwRate(d.price.currency));
          const rate = fx.get(d.price.currency);
          priceKRW = rate ? Math.round(d.price.amount * rate.rate) : null;
        }
        report.calendar.push({ destination: dest, departureDate: d.departureDate, returnDate: d.returnDate, price: d.price, priceKRW } satisfies CalendarPoint);
      }
      const pairs = bestPairs(r.days, 3);
      t.offers = r.days.filter((d) => d.price).length;
      t.status = pairs.length ? 'ok' : 'empty';
      t.detail = pairs.length ? `가장 싼 출발 ${koDate(pairs[0].depart)}` : '가격이 있는 날짜 없음';
      t.kind = t.kind === 'cache' ? 'cache' : 'calendar';
      pairsByDest.set(dest, [...(pairsByDest.get(dest) ?? []), ...pairs]);
    });
    for (const [dest, pairs] of pairsByDest) {
      const sorted = pairs.sort((a, b) => a.estimate! - b.estimate! || (b.ret > a.ret ? 1 : -1));
      if (sorted.length) ranked.push({ dest, pairs: sorted });
    }
    ranked.sort((a, b) => a.pairs[0].estimate! - b.pairs[0].estimate!);
  } else {
    for (const dest of alloc.destinations) ranked.push({ dest, pairs: defaultPairs(stayDaysFor(dest, input, w), w, 2) });
    report.tasks = report.tasks.filter((t) => t.stage !== 'explore');
  }

  /* ---------- 2. exact live pricing of the promising dates, plus open-jaw ---------- */
  const targets = exactTargets(ranked, alloc.exactCalls);
  const jobsList: (() => Promise<void>)[] = [];
  for (const { dest, pair } of targets) {
    const t = task({ id: `rt-${dest}-${pair.depart}-${pair.ret}`, stage: 'exact', label: `${DESTINATION_BY_CODE.get(dest)?.city ?? dest} 왕복`, route: `${input.origin}⇄${dest}`, dates: `${koDate(pair.depart)}~${koDate(pair.ret)}` });
    jobsList.push(async () => {
      offers.push(...await exact(t, { legs: [{ origin: input.origin, destination: dest, date: pair.depart }, { origin: dest, destination: input.origin, date: pair.ret }], party, directOnly: input.directOnly, checkedBags }));
      rebuild();
    });
  }

  for (const id of alloc.openJaws) {
    const oj = OPEN_JAWS.find((o) => o.id === id)!;
    const fromCal = ranked.find((r) => r.dest === oj.inCity)?.pairs[0];
    const stay = stayDaysFor(oj.outCity, input, w);
    const pair = fromCal ? { depart: fromCal.depart, ret: fromCal.ret } : defaultPairs(stay, w, 1)[0];
    if (!pair) continue;
    const dates = `${koDate(pair.depart)}~${koDate(pair.ret)}`;
    const legs = [{ origin: input.origin, destination: oj.inCity, date: pair.depart }, { origin: oj.outCity, destination: input.origin, date: pair.ret }];
    const tj = task({ id: `oj-${id}`, stage: 'openjaw', label: `${oj.label} (한 번에 검색)`, route: `${input.origin}→${oj.inCity} / ${oj.outCity}→${input.origin}`, dates });
    const ta = task({ id: `ow-${id}-out`, stage: 'split', label: `${oj.label} 가는 편 편도`, route: `${input.origin}→${oj.inCity}`, dates: koDate(pair.depart) });
    const tb = task({ id: `ow-${id}-back`, stage: 'split', label: `${oj.label} 오는 편 편도`, route: `${oj.outCity}→${input.origin}`, dates: koDate(pair.ret) });
    jobsList.push(async () => {
      offers.push(...await exact(tj, { legs, party, directOnly: input.directOnly, checkedBags }));
      rebuild();
    });
    jobsList.push(async () => {
      const [a, b] = await Promise.all([
        exact(ta, { legs: [legs[0]], party, directOnly: input.directOnly, checkedBags }),
        exact(tb, { legs: [legs[1]], party, directOnly: input.directOnly, checkedBags }),
      ]);
      const cheap = (l: Offer[]) => [...l].sort((x, y) => (x.priceKRW ?? Infinity) - (y.priceKRW ?? Infinity)).slice(0, 3);
      for (const x of cheap(a)) for (const y of cheap(b)) offers.push(combineSplit(x, y));
      rebuild();
    });
  }
  await pool(jobsList, conc, (fn) => fn());

  rebuild();
  // Remember real verified quotes so later searches can say how this compares with off-peak prices.
  const newSamples: Sample[] = report.itineraries
    .filter((it) => it.best.kind === 'live' && it.best.price.status === 'verified' && it.best.priceKRW != null)
    .map((it) => ({ key: sampleKey(it, partyKey), departDate: it.best.legs[0].segments[0].departLocal.slice(0, 10), priceKRW: it.best.priceKRW!, at: new Date().toISOString() }));
  recordSamples(newSamples);

  if (signal.aborted) report.notices.push('검색 시간 한도에 걸려 일부 결과만 보여 줍니다.');
  if (!report.itineraries.length && !report.notices.length) report.notices.push('조건에 맞는 항공권을 찾지 못했습니다. 날짜 범위를 넓히거나 조건을 풀어 보세요.');
  finish();
}

