// Price history of real, verified quotes. "Usual price" is only shown when enough comparable
// off-peak samples exist: same route, same airlines, same baggage status, same party.
import { appendFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { dataDir } from './cache';
import { isPeak } from './places';
import type { Itinerary, UsualPriceComparison } from './types';

export interface Sample {
  key: string;
  departDate: string;
  priceKRW: number;
  at: string;
}

export const MIN_SAMPLES = 3;

export function sampleKey(it: Itinerary, partyKey: string): string {
  const legs = [it.best.legs[0].segments[0].from, it.inCity, it.outCity, it.best.legs[1].segments.at(-1)!.to].join('-');
  return [legs, it.airlines.slice().sort().join('+'), it.best.baggage, partyKey, it.tripType].join('|');
}

const file = () => join(dataDir(), 'price-history.jsonl');

export function readSamples(): Sample[] {
  try {
    return readFileSync(file(), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l) as Sample);
  } catch {
    return [];
  }
}

export function recordSamples(samples: Sample[]) {
  if (!samples.length) return;
  mkdirSync(dataDir(), { recursive: true });
  appendFileSync(file(), samples.map((s) => JSON.stringify(s)).join('\n') + '\n');
}

export function compareToUsual(key: string, priceKRW: number, all: Sample[]): UsualPriceComparison | null {
  const offPeak = all.filter((s) => s.key === key && !isPeak(s.departDate)).map((s) => s.priceKRW).sort((a, b) => a - b);
  if (offPeak.length < MIN_SAMPLES) return null;
  const mid = Math.floor(offPeak.length / 2);
  const median = offPeak.length % 2 ? offPeak[mid] : Math.round((offPeak[mid - 1] + offPeak[mid]) / 2);
  return { samples: offPeak.length, medianKRW: median, percentBelow: Math.round(((median - priceKRW) / median) * 100) };
}
