// Shared types. Everything here is plain data so it can cross the server/browser boundary as JSON.

export type OriginCode = 'PUS' | 'TAE' | 'ICN' | 'GMP';

/** Where a price came from. Shown on every price so the user never mistakes one kind for another. */
export type DataKind =
  | 'live' // exact search answered by the provider for this request
  | 'cache' // the same exact search, reused from this server's cache
  | 'calendar' // date-level estimate from a cheapest-dates calendar (not a bookable itinerary)
  | 'test'; // made-up fixture data, only in development and automated tests

export type BaggageMode = 'any' | 'with_checked' | 'included_only';

export interface SearchInput {
  origin: OriginCode;
  /** First day the family can leave Korea (YYYY-MM-DD). */
  earliestDeparture: string;
  /** Last day the family may land back in Korea, Korean time (YYYY-MM-DD). */
  koreaArrivalDeadline: string;
  minNights: number;
  preferLongStay: boolean;
  /** Empty = all candidate overseas destinations for the origin. */
  destinations: string[];
  /** Open-jaw combinations to try, by id from OPEN_JAWS. */
  openJaws: string[];
  adults: number;
  childAges: number[];
  directOnly: boolean;
  baggage: BaggageMode;
}

export interface Price {
  amount: number;
  currency: string;
  /** verified: the provider saw this displayed fare; unverified: a hint or estimate. */
  status: 'verified' | 'unverified';
}

export interface Segment {
  carrier: string; // marketing carrier IATA code
  flightNumber: string;
  operatingCarrierName: string | null;
  from: string;
  to: string;
  departLocal: string; // YYYY-MM-DDTHH:MM:SS, airport wall clock
  arriveLocal: string;
  departTz: string | null;
  arriveTz: string | null;
  departUtc: string | null;
  arriveUtc: string | null;
  durationMin: number;
  aircraft: string | null;
}

export interface Leg {
  carrierName: string | null;
  durationMin: number | null;
  segments: Segment[];
}

/** Baggage as the provider reported it. 'unknown' must never be shown as included. */
export type BaggageStatus =
  | 'included' // provider reports the requested checked bags as included in the fare
  | 'fee_estimated' // price includes the provider's estimate of bag fees
  | 'allowance_reported' // no bag request was sent, but the fare reports a checked allowance
  | 'unknown';

export interface Offer {
  key: string; // stable within one search: provider + id
  provider: string;
  kind: DataKind;
  /** 'round' one ticket search; 'openjaw' one search with different in/out cities; 'split' two one-way tickets. */
  tripType: 'round' | 'openjaw' | 'split';
  price: Price;
  priceKRW: number | null;
  fxNote: string | null;
  legs: Leg[]; // [outbound, return]
  baggage: BaggageStatus;
  checkedBagsReported: number | null; // per traveller, when the provider reported it
  hasMixedCarriers: boolean;
  bookingRef: string | null; // provider handle for seller lookups (ignav_id)
  observedAt: string | null; // when the provider retrieved it (UTC)
  fetchedAt: string; // when this server received it (UTC)
  /** For split tickets, the two one-way parts. */
  parts?: Offer[];
}

export interface StayInfo {
  checkIn: string; // YYYY-MM-DD local
  checkOut: string;
  nights: number;
  flags: StayFlag[];
}

export interface StayFlag {
  code: 'early_arrival' | 'late_arrival' | 'red_eye_departure' | 'overnight_return';
  message: string;
  /** True when the family has to pay for one more hotel night to avoid the gap. */
  extraNightCost: boolean;
}

export interface Itinerary {
  id: string;
  tripType: Offer['tripType'];
  inCity: string; // arrival airport of the outbound leg
  outCity: string; // departure airport of the return leg
  airlines: string[];
  direct: boolean;
  stops: number;
  koreaArrivalLocal: string;
  koreaArrivalDate: string;
  outboundArrivalLocal: string;
  returnDepartureLocal: string;
  stay: StayInfo;
  /** Cheapest variant first. Same flights, different price, baggage or seller handle. */
  variants: Offer[];
  best: Offer;
  separateTicketWarning: string | null;
  ground: GroundTransfer | null;
  usualPrice: UsualPriceComparison | null;
}

export interface GroundTransfer {
  from: string;
  to: string;
  mode: string;
  adultFare: { amount: number; currency: string };
  childRule: string;
  familyTotal: { amount: number; currency: string; note: string };
  familyTotalKRW: number | null;
  sourceName: string;
  sourceUrl: string;
  checkedOn: string;
}

export interface UsualPriceComparison {
  samples: number;
  medianKRW: number;
  percentBelow: number; // positive = cheaper than usual
}

export type TaskStatus = 'pending' | 'running' | 'ok' | 'empty' | 'timeout' | 'error' | 'skipped_budget' | 'skipped_quota';

export interface SearchTask {
  id: string;
  stage: 'explore' | 'exact' | 'openjaw' | 'split';
  label: string; // e.g. "PUS⇄FUK 12/22–12/28"
  route: string;
  dates: string;
  status: TaskStatus;
  detail: string | null;
  offers: number;
  kind: DataKind | null;
}

export interface CalendarPoint {
  destination: string;
  departureDate: string;
  returnDate: string;
  price: Price | null;
  priceKRW: number | null;
}

export interface SearchReport {
  id: string;
  status: 'running' | 'done' | 'failed';
  input: SearchInput;
  startedAt: string;
  finishedAt: string | null;
  provider: { id: string; label: string; kind: DataKind };
  tasks: SearchTask[];
  calendar: CalendarPoint[];
  itineraries: Itinerary[];
  excluded: { deadline: number; minNights: number; baggage: number; direct: number };
  notices: string[];
  requestsUsed: number;
  requestBudget: number;
  destinationsConsidered: string[];
  destinationsSkipped: string[];
}
