// Server-side parsing of the search form. Rejects anything outside what the page can send.
import { isDate } from './dates';
import { CANDIDATES, DESTINATION_BY_CODE, OPEN_JAWS, ORIGINS } from './places';
import type { BaggageMode, OriginCode, SearchInput } from './types';

export function parseSearchInput(raw: unknown): { ok: true; input: SearchInput } | { ok: false; error: string } {
  const r = (raw ?? {}) as Record<string, unknown>;
  const origin = String(r.origin ?? '') as OriginCode;
  if (!ORIGINS.some((o) => o.code === origin)) return { ok: false, error: '출발 공항을 고르세요.' };
  const earliestDeparture = String(r.earliestDeparture ?? '');
  const koreaArrivalDeadline = String(r.koreaArrivalDeadline ?? '');
  if (!isDate(earliestDeparture) || !isDate(koreaArrivalDeadline)) return { ok: false, error: '날짜 형식이 올바르지 않습니다.' };
  if (koreaArrivalDeadline < earliestDeparture) return { ok: false, error: '한국 도착 마감일이 출국 가능 시작일보다 빠릅니다.' };
  const minNights = Number(r.minNights);
  if (!Number.isInteger(minNights) || minNights < 1 || minNights > 30) return { ok: false, error: '최소 숙박은 1~30박으로 넣어 주세요.' };
  const adults = Number(r.adults);
  if (!Number.isInteger(adults) || adults < 1) return { ok: false, error: '성인은 1명 이상이어야 합니다.' };
  const childAges = Array.isArray(r.childAges) ? r.childAges.map(Number) : [];
  if (childAges.some((a) => !Number.isInteger(a) || a < 0 || a > 17)) return { ok: false, error: '아동 나이는 0~17세로 넣어 주세요.' };
  const lapInfants = childAges.filter((a) => a < 2).length;
  if (adults + childAges.length > 9) return { ok: false, error: '인원은 모두 9명까지 검색할 수 있습니다.' };
  if (lapInfants > adults) return { ok: false, error: '2세 미만 유아는 성인 수보다 많을 수 없습니다.' };
  const destinations = (Array.isArray(r.destinations) ? r.destinations : []).map(String).filter((d) => DESTINATION_BY_CODE.has(d));
  const openJaws = (Array.isArray(r.openJaws) ? r.openJaws : []).map(String).filter((id) => OPEN_JAWS.some((o) => o.id === id));
  const baggage = (['any', 'with_checked', 'included_only'] as BaggageMode[]).includes(r.baggage as BaggageMode) ? (r.baggage as BaggageMode) : 'any';
  return {
    ok: true,
    input: {
      origin, earliestDeparture, koreaArrivalDeadline, minNights, preferLongStay: r.preferLongStay !== false,
      destinations: [...new Set(destinations)], openJaws: [...new Set(openJaws)], adults, childAges,
      directOnly: r.directOnly === true, baggage,
    },
  };
}

export const candidateCount = (origin: OriginCode) => CANDIDATES[origin].length;
