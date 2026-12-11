import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { buildItineraries, flightKey, groundFor, rejectReason, sortItineraries } from '@/lib/itineraries';
import { compareToUsual, type Sample } from '@/lib/history';
import { toParty } from '@/lib/party';
import { allocate, bestPairs, calendarRange, exactTargets, stayDaysFor, staysFor, tripWindow } from '@/lib/planner';
import { baggageOf, buildFareRequest, normalizeFares, normalizeSellers, type RawFareResponse } from '@/lib/providers/ignav';
import { computeStay } from '@/lib/stay';
import type { Offer, SearchInput } from '@/lib/types';
import { parseSearchInput } from '@/lib/validate';

const fixture = <T,>(name: string) => JSON.parse(readFileSync(new URL(`./fixtures/${name}`, import.meta.url), 'utf8')) as T;

// The acceptance example: Gimhae, leave from 2026-12-22, home by 2027-01-03, 5+ nights, 2 adults + child 8.
const example: SearchInput = {
  origin: 'PUS', earliestDeparture: '2026-12-22', koreaArrivalDeadline: '2027-01-03', minNights: 5, preferLongStay: true,
  destinations: [], openJaws: [], adults: 2, childAges: [8], directOnly: false, baggage: 'any',
};

describe('stay from local flight times', () => {
  it('counts nights from landing date to take-off date', () => {
    const s = computeStay('2026-12-26T16:40:00', '2027-01-02T13:25:00', '2027-01-02T17:00:00');
    expect(s).toMatchObject({ checkIn: '2026-12-26', checkOut: '2027-01-02', nights: 7 });
    expect(s.flags).toEqual([]);
  });
  it('drops the last night for a dawn departure and flags the extra cost', () => {
    const s = computeStay('2026-12-26T23:50:00', '2027-01-02T02:50:00', '2027-01-02T06:10:00');
    expect(s).toMatchObject({ checkIn: '2026-12-26', checkOut: '2027-01-01', nights: 6 });
    expect(s.flags.map((f) => f.code)).toEqual(['late_arrival', 'red_eye_departure']);
    expect(s.flags.find((f) => f.code === 'red_eye_departure')!.extraNightCost).toBe(true);
  });
  it('flags a dawn arrival that needs an extra night before', () => {
    const s = computeStay('2026-12-23T01:20:00', '2026-12-29T10:00:00', '2026-12-29T13:20:00');
    expect(s.nights).toBe(6);
    expect(s.flags[0]).toMatchObject({ code: 'early_arrival', extraNightCost: true });
  });
  it('notes an overnight return that lands in Korea the next day', () => {
    const s = computeStay('2026-12-22T15:40:00', '2027-01-02T21:40:00', '2027-01-03T04:30:00');
    expect(s.flags.map((f) => f.code)).toContain('overnight_return');
  });
});

describe('Ignav adapter', () => {
  const party = toParty(2, [8]);
  it('maps a family to fare passenger types', () => {
    expect(party).toEqual({ adults: 2, children: 1, infantsOnLap: 0, seated: 3 });
    expect(toParty(2, [1, 12, 5])).toEqual({ adults: 3, children: 1, infantsOnLap: 1, seated: 4 });
  });
  it('uses round-trip, open-jaw and one-way endpoints with Korean market and agency fares', () => {
    const rt = buildFareRequest({ legs: [{ origin: 'PUS', destination: 'FUK', date: '2026-12-26' }, { origin: 'FUK', destination: 'PUS', date: '2027-01-02' }], party, directOnly: true, checkedBags: 3 });
    expect(rt.path).toBe('/fares/round-trip');
    expect(rt.body).toMatchObject({ origin: 'PUS', destination: 'FUK', departure_date: '2026-12-26', return_date: '2027-01-02', adults: 2, children: 1, market: 'KR', allow_third_party: true, max_stops: 0, checked_bags: 3 });
    const oj = buildFareRequest({ legs: [{ origin: 'PUS', destination: 'TPE', date: '2026-12-26' }, { origin: 'KHH', destination: 'PUS', date: '2027-01-02' }], party, directOnly: false, checkedBags: 0 });
    expect(oj.path).toBe('/fares/search');
    expect(oj.body.legs).toEqual([{ origin: 'PUS', destination: 'TPE', departure_date: '2026-12-26' }, { origin: 'KHH', destination: 'PUS', departure_date: '2027-01-02' }]);
    expect(oj.body).not.toHaveProperty('checked_bags');
    expect(buildFareRequest({ legs: [{ origin: 'KHH', destination: 'PUS', date: '2027-01-02' }], party, directOnly: false, checkedBags: 0 }).path).toBe('/fares/one-way');
  });
  it('normalizes a real round-trip response with several airlines', () => {
    const offers = normalizeFares(fixture<RawFareResponse>('ignav-roundtrip-pus-fuk.json'), 'round', 'live', '2026-12-11T13:34:00Z');
    expect(offers.length).toBe(8);
    const carriers = new Set(offers.map((o) => o.legs[0].segments[0].carrier));
    expect(carriers.size).toBeGreaterThanOrEqual(2);
    expect(offers[0]).toMatchObject({ tripType: 'round', kind: 'live', price: { currency: 'KRW', status: 'verified' } });
    expect(offers[0].legs).toHaveLength(2);
    expect(offers[0].legs[0].segments[0].departLocal).toMatch(/^2026-12-26T/);
  });
  it('never marks unknown baggage as included', () => {
    const offers = normalizeFares(fixture<RawFareResponse>('ignav-roundtrip-bags-pus-fuk.json'), 'round', 'live', 'x');
    const byCarrier = (c: string) => offers.filter((o) => o.legs[0].segments[0].carrier === c).map((o) => o.baggage);
    expect(new Set(byCarrier('KE'))).toEqual(new Set(['included']));
    expect(new Set(byCarrier('BX'))).toEqual(new Set(['unknown']));
    expect(baggageOf({ bags: null, baggage_pricing: null } as never).status).toBe('unknown');
    expect(baggageOf({ bags: { checked: 1 } } as never).status).toBe('allowance_reported');
    expect(baggageOf({ bags: { checked: 1 }, baggage_pricing: { status: 'estimated' } } as never).status).toBe('fee_estimated');
  });
  it('normalizes a real open-jaw response', () => {
    const offers = normalizeFares(fixture<RawFareResponse>('ignav-openjaw-pus-tpe-khh.json'), 'openjaw', 'live', 'x');
    expect(offers[0].legs[0].segments.at(-1)!.to).toBe('TPE');
    expect(offers[0].legs[1].segments[0].from).toBe('KHH');
  });
  it('keeps sellers, adds missing scheme and hides non-booking hosts', () => {
    const r = normalizeSellers(fixture('ignav-sellers.json'));
    expect(r.hiddenLinks).toBe(1);
    expect(r.options[0].legs).toEqual([0, 1]);
    expect(r.options[0].links.map((l) => l.name)).toEqual(['Hutchgo', 'Mytrip']);
    expect(normalizeSellers({ booking_options: [{ leg_indexes: [0], links: [{ provider_name: 'AA', provider_type: 'airline', url: 'aa.com/x', price: { amount: 0, currency: 'USD', status: 'unverified' } }] }] }).options[0].links[0])
      .toMatchObject({ url: 'https://aa.com/x', price: null, type: 'airline' });
  });
});

/* ---------- itineraries ---------- */
function offer(p: Partial<Offer> & { out: [string, string, string, string]; back: [string, string, string, string]; carrier?: string; backCarrier?: string; stops?: boolean }): Offer {
  const seg = (carrier: string, no: string, from: string, to: string, dep: string, arr: string) => ({
    carrier, flightNumber: no, operatingCarrierName: null, from, to, departLocal: dep, arriveLocal: arr, departTz: null, arriveTz: null, departUtc: null, arriveUtc: null, durationMin: 100, aircraft: null,
  });
  const c = p.carrier ?? 'BX';
  return {
    key: p.key ?? Math.random().toString(36), provider: 'test', kind: 'live', tripType: 'round',
    price: { amount: p.priceKRW ?? 1_000_000, currency: 'KRW', status: 'verified' }, priceKRW: p.priceKRW ?? 1_000_000, fxNote: null,
    legs: [
      { carrierName: null, durationMin: null, segments: p.stops ? [seg(c, '1', p.out[0], 'ICN', p.out[2], p.out[2]), seg(c, '2', 'ICN', p.out[1], p.out[2], p.out[3])] : [seg(c, '1', p.out[0], p.out[1], p.out[2], p.out[3])] },
      { carrierName: null, durationMin: null, segments: [seg(p.backCarrier ?? c, '2', p.back[0], p.back[1], p.back[2], p.back[3])] },
    ],
    baggage: p.baggage ?? 'unknown', checkedBagsReported: null, hasMixedCarriers: false, bookingRef: 'r', observedAt: null, fetchedAt: 'x',
    ...p,
  } as Offer;
}

describe('filters and grouping', () => {
  const ok = offer({ out: ['PUS', 'FUK', '2026-12-26T09:00:00', '2026-12-26T10:00:00'], back: ['FUK', 'PUS', '2027-01-02T11:00:00', '2027-01-02T12:00:00'] });
  it('accepts a trip that lands in Korea by the deadline with enough nights', () => {
    expect(rejectReason(ok, example)).toBeNull();
  });
  it('rejects by Korea arrival date, not by local take-off date', () => {
    const late = offer({ out: ['PUS', 'TPE', '2026-12-26T09:00:00', '2026-12-26T10:40:00'], back: ['TPE', 'PUS', '2027-01-03T23:30:00', '2027-01-04T03:00:00'] });
    expect(rejectReason(late, example)).toBe('deadline');
  });
  it('rejects too few real nights even when ticket dates look long enough', () => {
    // Dates are 5 days apart, but a dawn departure removes the last night: 4 nights.
    const short = offer({ out: ['PUS', 'TPE', '2026-12-27T15:00:00', '2026-12-27T16:40:00'], back: ['TPE', 'PUS', '2027-01-01T02:50:00', '2027-01-01T06:10:00'] });
    expect(rejectReason(short, example)).toBe('minNights');
  });
  it('applies direct-only and included-baggage filters', () => {
    const stop = offer({ stops: true, out: ['PUS', 'FUK', '2026-12-26T09:00:00', '2026-12-26T15:00:00'], back: ['FUK', 'PUS', '2027-01-02T11:00:00', '2027-01-02T12:00:00'] });
    expect(rejectReason(stop, { ...example, directOnly: true })).toBe('direct');
    expect(rejectReason(ok, { ...example, baggage: 'included_only' })).toBe('baggage');
    expect(rejectReason({ ...ok, baggage: 'included' }, { ...example, baggage: 'included_only' })).toBeNull();
    expect(rejectReason({ ...ok, baggage: 'fee_estimated' }, { ...example, baggage: 'included_only' })).toBe('baggage');
  });
  it('groups identical flights and keeps differing price/baggage variants', () => {
    const a = { ...ok, key: 'a', priceKRW: 900_000, price: { ...ok.price, amount: 900_000 } };
    const b = { ...ok, key: 'b', priceKRW: 950_000, price: { ...ok.price, amount: 950_000 }, baggage: 'included' as const };
    const dup = { ...ok, key: 'c', priceKRW: 900_000, price: { ...ok.price, amount: 900_000 } };
    expect(flightKey(a)).toBe(flightKey(b));
    const { itineraries } = buildItineraries([b, a, dup], example, () => 1);
    expect(itineraries).toHaveLength(1);
    expect(itineraries[0].variants.map((v) => v.key)).toEqual(['a', 'b']);
    expect(itineraries[0]).toMatchObject({ koreaArrivalDate: '2027-01-02', direct: true, stay: { nights: 7 } });
  });
  it('counts what was excluded and why', () => {
    const late = offer({ out: ['PUS', 'FUK', '2026-12-26T09:00:00', '2026-12-26T10:00:00'], back: ['FUK', 'PUS', '2027-01-04T11:00:00', '2027-01-04T12:00:00'] });
    expect(buildItineraries([ok, late], example, () => 1).excluded).toEqual({ deadline: 1, minNights: 0, baggage: 0, direct: 0 });
  });
  it('warns about separate tickets and different carriers', () => {
    const mixed = offer({ backCarrier: '7C', out: ['PUS', 'FUK', '2026-12-26T09:00:00', '2026-12-26T10:00:00'], back: ['FUK', 'PUS', '2027-01-02T11:00:00', '2027-01-02T12:00:00'] });
    const [it] = buildItineraries([mixed], example, () => 1).itineraries;
    expect(it.separateTicketWarning).toMatch(/분리 발권일 수/);
    const [split] = buildItineraries([{ ...ok, tripType: 'split' }], example, () => 1).itineraries;
    expect(split.separateTicketWarning).toMatch(/^분리 발권:/);
  });
  it('adds ground transfer for open-jaw trips, children by fare rule', () => {
    const g = groundFor('KMJ', 'FUK', { adults: 2, childAges: [8] }, () => 9)!;
    expect(g.familyTotal).toMatchObject({ amount: 5310 * 2 + 2650, currency: 'JPY' });
    expect(g.familyTotalKRW).toBe((5310 * 2 + 2650) * 9);
    const t = groundFor('TPE', 'KHH', { adults: 2, childAges: [8] }, () => null)!;
    expect(t.familyTotal.amount).toBe(1490 * 3); // child rule unconfirmed: charged as adult
    expect(groundFor('FUK', 'FUK', { adults: 2, childAges: [] }, () => 1)).toBeNull();
  });
  it('sorts by flight price, by nights, and refuses a hotel-total ranking without hotel prices', () => {
    const cheap = { ...ok, key: 'x', priceKRW: 500_000 };
    const long = offer({ priceKRW: 800_000, out: ['PUS', 'FUK', '2026-12-22T09:00:00', '2026-12-22T10:00:00'], back: ['FUK', 'PUS', '2027-01-03T11:00:00', '2027-01-03T12:00:00'] });
    const { itineraries } = buildItineraries([cheap, long], example, () => 1);
    expect(sortItineraries(itineraries, 'flight')[0].best.key).toBe('x');
    expect(sortItineraries(itineraries, 'nights')[0].stay.nights).toBe(12);
    expect(sortItineraries(itineraries, 'total')).toEqual([]);
  });
});

describe('planner', () => {
  it('builds the trip window and refuses impossible ones', () => {
    expect(tripWindow(example, '2026-12-11')).toEqual({ start: '2026-12-22', deadline: '2027-01-03', days: 12 });
    expect(tripWindow({ ...example, koreaArrivalDeadline: '2026-12-25' }, '2026-12-11')).toHaveProperty('error');
  });
  it('fills the window for long stays and leaves a day for overnight returns', () => {
    const w = tripWindow(example, '2026-12-11') as { start: string; deadline: string; days: number };
    expect(stayDaysFor('FUK', example, w)).toBe(12);
    expect(stayDaysFor('TPE', example, w)).toBe(11);
    expect(stayDaysFor('FUK', { ...example, preferLongStay: false }, w)).toBe(6);
    expect(staysFor('FUK', example, w, 3)).toEqual([12, 11, 10]);
    expect(staysFor('FUK', { ...example, preferLongStay: false }, w, 3)).toEqual([6, 7, 8]);
    expect(calendarRange(w, 6)).toEqual({ from: '2026-12-22', to: '2026-12-28' });
    expect(calendarRange({ start: '2027-01-01', deadline: '2027-03-30', days: 88 }, 5)).toEqual({ from: '2027-01-01', to: '2027-01-31' });
  });
  it('keeps calls within the budget and reports skipped destinations', () => {
    const a = allocate(example, 14, true);
    expect(a.calendarCalls + a.exactCalls).toBe(14);
    expect(a.destinations.length + a.skipped.length).toBe(12);
    const one = allocate({ ...example, destinations: ["FUK"] }, 14, true);
    expect(one).toMatchObject({ destinations: ["FUK"], staysPerDestination: 3, calendarCalls: 3, exactCalls: 11 });
    const withOj = allocate({ ...example, openJaws: ['TPE-KHH', 'KMJ-FUK'] }, 14, true);
    expect(withOj.openJaws).toEqual(['TPE-KHH', 'KMJ-FUK']);
    expect(withOj.calendarCalls + withOj.exactCalls + 6).toBeLessThanOrEqual(14);
  });
  it('re-prices the cheapest dates first, one per destination before second choices', () => {
    const pairs = bestPairs([
      { departureDate: '2026-12-22', returnDate: '2026-12-28', price: { amount: 900, currency: 'KRW', status: 'unverified' } },
      { departureDate: '2026-12-23', returnDate: '2026-12-29', price: null },
      { departureDate: '2026-12-24', returnDate: '2026-12-30', price: { amount: 800, currency: 'KRW', status: 'unverified' } },
    ], 3);
    expect(pairs.map((p) => p.depart)).toEqual(['2026-12-24', '2026-12-22']);
    const t = exactTargets([{ dest: 'A', pairs: [pairs[0], pairs[1]] }, { dest: 'B', pairs: [pairs[0]] }], 3);
    expect(t.map((x) => x.dest)).toEqual(['A', 'B', 'A']);
  });
});

describe('validation and usual price', () => {
  it('parses the example form and rejects bad input', () => {
    const r = parseSearchInput({ ...example, destinations: ['FUK', 'XXX'] });
    expect(r.ok && r.input.destinations).toEqual(['FUK']);
    expect(parseSearchInput({ ...example, origin: 'NRT' }).ok).toBe(false);
    expect(parseSearchInput({ ...example, childAges: [1, 1, 1], adults: 2 }).ok).toBe(false);
    expect(parseSearchInput({ ...example, koreaArrivalDeadline: '2026-12-01' }).ok).toBe(false);
  });
  it('only compares with enough off-peak samples', () => {
    const s = (departDate: string, priceKRW: number): Sample => ({ key: 'k', departDate, priceKRW, at: 'x' });
    expect(compareToUsual('k', 900, [s('2027-01-20', 1000), s('2026-12-25', 500)])).toBeNull();
    expect(compareToUsual('k', 900, [s('2027-01-20', 1000), s('2027-01-21', 1200), s('2027-03-02', 800)])).toEqual({ samples: 3, medianKRW: 1000, percentBelow: 10 });
  });
});
