// TEST DATA ONLY. Deterministic, made-up fares for development and automated tests.
// Every offer is marked kind 'test' and the page shows a "테스트 데이터" banner; never enable in production.
import { addDays } from '../dates';
import type { Offer, Segment } from '../types';
import type { CalendarDay, FareProvider, FareQuery } from './types';

function hash(s: string): number {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

const TZ: Record<string, string> = { PUS: 'Asia/Seoul', ICN: 'Asia/Seoul', GMP: 'Asia/Seoul', TAE: 'Asia/Seoul', TPE: 'Asia/Taipei', KHH: 'Asia/Taipei' };

function segment(carrier: string, no: string, from: string, to: string, date: string, dep: string, arrDate: string, arr: string, dur: number): Segment {
  return {
    carrier, flightNumber: no, operatingCarrierName: null, from, to,
    departLocal: `${date}T${dep}:00`, arriveLocal: `${arrDate}T${arr}:00`,
    departTz: TZ[from] ?? null, arriveTz: TZ[to] ?? null, departUtc: null, arriveUtc: null, durationMin: dur, aircraft: null,
  };
}

interface Pattern {
  carrier: string;
  base: number; // per seated traveller, KRW
  out: [string, string, number]; // depart, arrive, +days
  back: [string, string, number];
  stops: 0 | 1;
  bags: 'allowance' | 'none';
}

const PATTERNS: Pattern[] = [
  { carrier: 'BX', base: 330_000, out: ['09:00', '11:10', 0], back: ['12:30', '14:40', 0], stops: 0, bags: 'none' },
  { carrier: '7C', base: 300_000, out: ['22:00', '23:50', 0], back: ['02:50', '06:10', 0], stops: 0, bags: 'none' }, // red-eye home
  { carrier: 'KE', base: 520_000, out: ['14:50', '16:30', 0], back: ['17:30', '20:45', 0], stops: 0, bags: 'allowance' },
  { carrier: 'LJ', base: 315_000, out: ['23:30', '01:20', 1], back: ['10:00', '13:20', 0], stops: 0, bags: 'none' }, // dawn arrival
  { carrier: 'TW', base: 280_000, out: ['07:00', '15:40', 0], back: ['21:40', '04:30', 1], stops: 1, bags: 'none' }, // lands home next day
];

function offersFor(q: FareQuery, fetchedAt: string): Offer[] {
  const [a, b] = q.legs;
  const seats = q.party.seated;
  const out: Offer[] = [];
  PATTERNS.forEach((p, i) => {
    if (q.directOnly && p.stops) return;
    const h = hash(`${a.origin}${a.destination}${a.date}${b?.date ?? ''}${i}`);
    const no = String(100 + (h % 800));
    const mk = (from: string, to: string, date: string, t: [string, string, number], n: string): Segment[] => {
      const arrDate = addDays(date, t[2]);
      if (!p.stops) return [segment(p.carrier, n, from, to, date, t[0], arrDate, t[1], 140)];
      return [
        segment(p.carrier, n, from, 'ICN', date, t[0], date, addH(t[0], 1), 60),
        segment(p.carrier, String(Number(n) + 1), 'ICN', to, date, addH(t[0], 4), arrDate, t[1], 150),
      ];
    };
    const legs = [{ carrierName: null, durationMin: null, segments: mk(a.origin, a.destination, a.date, p.out, no) }];
    if (b) legs.push({ carrierName: null, durationMin: null, segments: mk(b.origin, b.destination, b.date, p.back, String(Number(no) + 1)) });
    let amount = Math.round((p.base * (b ? 1 : 0.55) * seats * (0.85 + (h % 30) / 100)) / 100) * 100;
    let baggage: Offer['baggage'] = p.bags === 'allowance' ? 'allowance_reported' : 'unknown';
    if (q.checkedBags > 0) {
      if (p.bags === 'allowance') baggage = 'included';
      else if (i % 2 === 0) { baggage = 'fee_estimated'; amount += 35_000 * q.checkedBags * (b ? 2 : 1); }
      else baggage = 'unknown';
    }
    out.push({
      key: `test:${h}`, provider: 'fixture', kind: 'test', tripType: !b ? 'split' : b.origin === a.destination ? 'round' : 'openjaw',
      price: { amount, currency: 'KRW', status: 'verified' }, priceKRW: amount, fxNote: null, legs, baggage,
      checkedBagsReported: p.bags === 'allowance' ? 1 : null, hasMixedCarriers: false, bookingRef: `test-${h}`,
      observedAt: fetchedAt, fetchedAt,
    });
  });
  return out.sort((x, y) => x.price.amount - y.price.amount);
}

function addH(t: string, h: number) {
  const [hh, mm] = t.split(':').map(Number);
  return `${String((hh + h) % 24).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

export function fixtureProvider(): FareProvider {
  return {
    id: 'fixture',
    label: '테스트 데이터(지어낸 요금)',
    kind: 'test',
    async search(q) {
      return { offers: offersFor(q, new Date().toISOString()), cached: false };
    },
    async calendar(q) {
      const days: CalendarDay[] = [];
      for (let d = q.departFrom; d <= q.departTo; d = addDays(d, 1)) {
        const h = hash(`${q.origin}${q.destination}${d}${q.stayDays}`);
        days.push({
          departureDate: d,
          returnDate: addDays(d, q.stayDays),
          price: h % 7 === 0 ? null : { amount: Math.round(((250_000 + (h % 200_000)) * q.party.seated) / 100) * 100, currency: 'KRW', status: 'unverified' },
        });
      }
      return { days, cached: false };
    },
    async sellers(ref) {
      return {
        hiddenLinks: 0,
        options: [{
          legs: [0, 1],
          links: [
            { name: '테스트 항공사', type: 'airline', fareName: '일반석', price: null, url: `https://example.com/airline?ref=${ref}`, legs: [0, 1] },
            { name: '테스트 여행사', type: 'third_party', fareName: null, price: null, url: `https://example.com/ota?ref=${ref}`, legs: [0, 1] },
          ],
        }],
      };
    },
  };
}
