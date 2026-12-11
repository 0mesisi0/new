// Hotel nights from real local flight times, not from ticket dates.
import { addDays, datePart, diffDays, hourOf, koDate, timeOf } from './dates';
import type { Leg, StayFlag, StayInfo } from './types';

/** Before this local hour an arrival or departure counts as "dawn": the hotel night around it is lost or extra. */
export const DAWN_HOUR = 6;
export const LATE_HOUR = 22;

export function lastArrival(leg: Leg): string {
  return leg.segments[leg.segments.length - 1].arriveLocal;
}
export function firstDeparture(leg: Leg): string {
  return leg.segments[0].departLocal;
}

/**
 * Stay at the destination between the outbound landing and the return take-off, both in local wall time.
 * Check-in is the landing date. Check-out is the take-off date, or the day before when the flight leaves
 * before dawn (the family leaves the hotel the evening before).
 */
export function computeStay(outboundArrivalLocal: string, returnDepartureLocal: string, returnKoreaArrivalLocal: string): StayInfo {
  const flags: StayFlag[] = [];
  const checkIn = datePart(outboundArrivalLocal);
  let checkOut = datePart(returnDepartureLocal);

  const arrHour = hourOf(outboundArrivalLocal);
  if (arrHour < DAWN_HOUR) {
    flags.push({
      code: 'early_arrival',
      message: `현지 새벽 ${timeOf(outboundArrivalLocal)} 도착: 바로 쉬려면 전날 밤(${koDate(addDays(checkIn, -1))})부터 1박을 더 잡아야 합니다.`,
      extraNightCost: true,
    });
  } else if (arrHour >= LATE_HOUR) {
    flags.push({ code: 'late_arrival', message: `현지 밤 ${timeOf(outboundArrivalLocal)} 도착: 숙소에 늦은 체크인을 미리 알리세요.`, extraNightCost: false });
  }

  const depHour = hourOf(returnDepartureLocal);
  if (depHour < DAWN_HOUR) {
    checkOut = addDays(checkOut, -1);
    flags.push({
      code: 'red_eye_departure',
      message: `현지 새벽 ${timeOf(returnDepartureLocal)} 출발: 마지막 숙박은 ${koDate(checkOut)} 체크아웃까지로 셌습니다. 출발 전까지 쉬려면 1박 비용이 더 듭니다.`,
      extraNightCost: true,
    });
  }

  if (datePart(returnKoreaArrivalLocal) > datePart(returnDepartureLocal)) {
    flags.push({ code: 'overnight_return', message: `밤샘 귀국편: 한국 도착은 ${koDate(datePart(returnKoreaArrivalLocal))} ${timeOf(returnKoreaArrivalLocal)}입니다.`, extraNightCost: false });
  }

  return { checkIn, checkOut, nights: Math.max(0, diffDays(checkIn, checkOut)), flags };
}
