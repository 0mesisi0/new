// Contract every fare provider adapter implements. Add a provider by implementing this and registering it in index.ts.
import type { DataKind, Offer, Price } from '../types';

export interface Party {
  adults: number;
  children: number; // 2–11
  infantsOnLap: number; // under 2
  /** Travellers with a seat (bag allowances are counted per seat). */
  seated: number;
}

export interface FareQuery {
  legs: { origin: string; destination: string; date: string }[]; // 1 = one-way, 2 = return or open-jaw
  party: Party;
  directOnly: boolean;
  /** Total checked bags for the party; 0 = no preference. */
  checkedBags: number;
}

export interface CalendarQuery {
  origin: string;
  destination: string;
  departFrom: string;
  departTo: string; // inclusive, at most 31 days after departFrom
  stayDays: number;
  party: Party;
  directOnly: boolean;
  checkedBags: number;
}

export interface CalendarDay {
  departureDate: string;
  returnDate: string;
  price: Price | null;
}

export interface SellerLink {
  name: string;
  type: 'airline' | 'third_party' | 'unknown';
  fareName: string | null;
  price: Price | null;
  url: string;
  /** Leg indexes this purchase covers. Two options covering one leg each = separate tickets. */
  legs: number[];
}

export interface SellerResult {
  options: { legs: number[]; links: SellerLink[] }[];
  hiddenLinks: number;
}

export class ProviderError extends Error {
  constructor(
    message: string,
    readonly code: 'timeout' | 'rate_limited' | 'quota' | 'billing' | 'auth' | 'bad_request' | 'upstream' | 'unsupported_dates',
    readonly retryable = false,
  ) {
    super(message);
  }
}

export interface FareProvider {
  id: string;
  label: string;
  kind: DataKind;
  /** Exact itineraries. One call = one billable request for paid providers. */
  search(q: FareQuery, signal: AbortSignal): Promise<{ offers: Offer[]; cached: boolean }>;
  /** Date-level estimates; optional. */
  calendar?(q: CalendarQuery, signal: AbortSignal): Promise<{ days: CalendarDay[]; cached: boolean }>;
  sellers?(bookingRef: string, signal: AbortSignal): Promise<SellerResult>;
}
