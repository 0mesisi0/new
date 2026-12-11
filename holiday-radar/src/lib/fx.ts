// Currency conversion to KRW for comparison only. Rates: European Central Bank via Frankfurter (no key).
import { cacheGet, cacheSet } from './cache';

export interface FxRate { rate: number; date: string; source: string }

export async function krwRate(currency: string, fetchImpl: typeof fetch = fetch): Promise<FxRate | null> {
  if (currency === 'KRW') return { rate: 1, date: '', source: '' };
  const key = `fx:${currency}`;
  const hit = cacheGet<FxRate>(key, 12 * 3_600_000);
  if (hit) return hit.value;
  try {
    const res = await fetchImpl(`https://api.frankfurter.dev/v1/latest?base=${encodeURIComponent(currency)}&symbols=KRW`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    const body = (await res.json()) as { date: string; rates: { KRW?: number } };
    if (!body.rates?.KRW) return null;
    const fx = { rate: body.rates.KRW, date: body.date, source: '유럽중앙은행(Frankfurter)' };
    cacheSet(key, fx);
    return fx;
  } catch {
    return null;
  }
}

export const fxNote = (fx: FxRate, currency: string) => `${currency}→원 환산(참고, ${fx.source} ${fx.date} 기준)`;
