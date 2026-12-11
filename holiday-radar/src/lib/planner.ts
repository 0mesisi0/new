// Decides which routes and dates to price, within a fixed number of provider calls.
import { addDays, diffDays } from './dates';
import { CANDIDATES, DESTINATION_BY_CODE, OPEN_JAWS } from './places';
import type { CalendarDay } from './providers/types';
import type { SearchInput } from './types';

export interface DatePair { depart: string; ret: string; estimate: number | null }

export interface Window { start: string; deadline: string; days: number }

/** The usable trip window, or an error message in Korean. */
export function tripWindow(input: SearchInput, today: string): Window | { error: string } {
  const start = input.earliestDeparture > today ? input.earliestDeparture : addDays(today, 1);
  const deadline = input.koreaArrivalDeadline;
  const days = diffDays(start, deadline);
  if (days < 0) return { error: '한국 도착 마감일이 출국 가능 시작일보다 빠릅니다.' };
  if (days < input.minNights) return { error: `출국 가능일부터 한국 도착 마감일까지 ${days}일이라 최소 ${input.minNights}박을 채울 수 없습니다.` };
  return { start, deadline, days };
}

/**
 * Days between outbound and return dates to price. Long-stay preference fills the window; otherwise one night of
 * slack over the minimum. Overnight-return destinations leave a day so the red-eye still lands by the deadline.
 */
export function stayDaysFor(dest: string, input: SearchInput, w: Window): number {
  const overnight = DESTINATION_BY_CODE.get(dest)?.overnightReturn ?? false;
  const max = w.days - (overnight ? 1 : 0);
  const wanted = input.preferLongStay ? max : input.minNights + 1;
  return Math.max(input.minNights, Math.min(wanted, max));
}

/** Up to k distinct stay lengths to explore, starting from stayDaysFor and moving toward the other end. */
export function staysFor(dest: string, input: SearchInput, w: Window, k: number): number[] {
  const overnight = DESTINATION_BY_CODE.get(dest)?.overnightReturn ?? false;
  const max = w.days - (overnight ? 1 : 0);
  const first = stayDaysFor(dest, input, w);
  const out: number[] = [];
  for (let i = 0; out.length < k; i++) {
    const s = input.preferLongStay ? first - i : first + i;
    if (s < input.minNights || s > max) break;
    out.push(s);
  }
  return out.length ? out : [first];
}

/** Departure dates for a calendar request: at most 31 days, return never after the deadline. */
export function calendarRange(w: Window, stayDays: number): { from: string; to: string } | null {
  const last = addDays(w.deadline, -stayDays);
  if (last < w.start) return null;
  const to = diffDays(w.start, last) > 30 ? addDays(w.start, 30) : last;
  return { from: w.start, to };
}

/** Cheapest priced calendar days first; ties go to the longer stay, then the earlier date. */
export function bestPairs(days: CalendarDay[], n: number): DatePair[] {
  return days
    .filter((d) => d.price)
    .map((d) => ({ depart: d.departureDate, ret: d.returnDate, estimate: d.price!.amount }))
    .sort((a, b) => a.estimate! - b.estimate! || diffDays(b.depart, b.ret) - diffDays(a.depart, a.ret) || a.depart.localeCompare(b.depart))
    .slice(0, n);
}

/** Date pairs to try when no calendar is available. */
export function defaultPairs(stayDays: number, w: Window, n: number): DatePair[] {
  const out: DatePair[] = [];
  for (let d = w.start; out.length < n && addDays(d, stayDays) <= w.deadline; d = addDays(d, 1)) {
    out.push({ depart: d, ret: addDays(d, stayDays), estimate: null });
  }
  return out;
}

export interface Allocation {
  destinations: string[]; // calendar-explored, in priority order
  staysPerDestination: number; // calendars per destination (different stay lengths)
  skipped: string[]; // not searched because of the budget
  calendarCalls: number;
  exactCalls: number;
  openJaws: string[];
  openJawCallsEach: number; // 1 combined search + 2 one-way searches for the split-ticket comparison
}

export function allocate(input: SearchInput, budget: number, hasCalendar: boolean): Allocation {
  const wanted = input.destinations.length ? input.destinations : CANDIDATES[input.origin];
  const openJaws = input.openJaws.filter((id) => OPEN_JAWS.some((o) => o.id === id));
  const openJawCallsEach = 3;
  let left = budget;
  const ojTake = Math.min(openJaws.length, Math.floor(left / openJawCallsEach));
  left -= ojTake * openJawCallsEach;
  // Explore with about half the calls: one calendar per destination for broad searches, and up to three
  // stay lengths per destination when only a few destinations are wanted.
  const exploreMax = Math.max(1, Math.floor(left * (wanted.length <= 3 ? 0.5 : 0.55)));
  const searchableCount = hasCalendar ? Math.min(wanted.length, exploreMax) : Math.max(1, Math.min(wanted.length, left));
  const staysPerDestination = hasCalendar ? Math.max(1, Math.min(3, Math.floor(exploreMax / searchableCount))) : 1;
  const explore = hasCalendar ? searchableCount * staysPerDestination : 0;
  const exact = left - explore;
  const searchable = wanted.slice(0, searchableCount);
  return {
    destinations: searchable,
    staysPerDestination,
    skipped: wanted.slice(searchable.length),
    calendarCalls: explore,
    exactCalls: Math.max(0, exact),
    openJaws: openJaws.slice(0, ojTake),
    openJawCallsEach,
  };
}

/** Spread exact searches: one for each of the cheapest destinations first, then second date pairs. */
export function exactTargets(ranked: { dest: string; pairs: DatePair[] }[], calls: number): { dest: string; pair: DatePair }[] {
  const out: { dest: string; pair: DatePair }[] = [];
  for (let round = 0; out.length < calls; round++) {
    let added = false;
    for (const r of ranked) {
      if (out.length >= calls) break;
      if (r.pairs[round]) {
        out.push({ dest: r.dest, pair: r.pairs[round] });
        added = true;
      }
    }
    if (!added) break;
  }
  return out;
}
