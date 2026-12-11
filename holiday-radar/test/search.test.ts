import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import { fixtureProvider } from '@/lib/providers/fixture';
import { ignavProvider } from '@/lib/providers/ignav';
import { ProviderError, type FareProvider } from '@/lib/providers/types';
import { getJob, startSearch } from '@/lib/search';
import type { SearchInput, SearchReport } from '@/lib/types';

beforeEach(() => {
  process.env.HOLIDAY_RADAR_DATA_DIR = mkdtempSync(join(tmpdir(), 'hr-'));
});

const input: SearchInput = {
  origin: 'PUS', earliestDeparture: '2026-12-22', koreaArrivalDeadline: '2027-01-03', minNights: 5, preferLongStay: true,
  destinations: [], openJaws: ['TPE-KHH'], adults: 2, childAges: [8], directOnly: false, baggage: 'any',
};

async function finished(id: string): Promise<SearchReport> {
  for (let i = 0; i < 200; i++) {
    const r = getJob(id)!;
    if (r.status !== 'running') return r;
    await new Promise((res) => setTimeout(res, 10));
  }
  throw new Error('search did not finish');
}

describe('search job (test data provider)', () => {
  it('explores, re-prices within budget, applies filters and reports coverage', async () => {
    const r = await finished(startSearch(input, fixtureProvider(), { budget: 14, today: '2026-12-11' }).id);
    expect(r.status).toBe('done');
    expect(r.tasks.length).toBeLessThanOrEqual(14);
    expect(r.tasks.filter((t) => t.stage === 'explore').length).toBeGreaterThan(0);
    expect(r.destinationsSkipped.length).toBeGreaterThan(0);
    expect(r.itineraries.length).toBeGreaterThan(0);
    for (const it of r.itineraries) {
      expect(it.koreaArrivalDate <= '2027-01-03').toBe(true);
      expect(it.stay.nights).toBeGreaterThanOrEqual(5);
      expect(it.best.kind).toBe('test');
    }
    expect(r.excluded.deadline).toBeGreaterThan(0); // the next-day landing pattern
    expect(new Set(r.itineraries.flatMap((i) => i.airlines)).size).toBeGreaterThanOrEqual(2);
    expect(r.itineraries.some((i) => i.tripType === 'openjaw')).toBe(true);
    const split = r.itineraries.find((i) => i.tripType === 'split')!;
    expect(split.best.parts).toHaveLength(2);
    expect(split.ground?.familyTotal.currency).toBe('TWD');
  });
  it('re-searches with new conditions: stricter nights and baggage shrink the results', async () => {
    const base = await finished(startSearch({ ...input, openJaws: [], destinations: ['FUK'] }, fixtureProvider(), { budget: 6, today: '2026-12-11' }).id);
    const strict = await finished(startSearch({ ...input, openJaws: [], destinations: ['FUK'], minNights: 11, baggage: 'included_only' }, fixtureProvider(), { budget: 6, today: '2026-12-11' }).id);
    expect(strict.itineraries.length).toBeLessThan(base.itineraries.length);
    for (const it of strict.itineraries) {
      expect(it.stay.nights).toBeGreaterThanOrEqual(11);
      expect(['included', 'allowance_reported']).toContain(it.best.baggage);
    }
  });
  it('stops calling after a quota error and keeps partial results', async () => {
    let calls = 0;
    const base = fixtureProvider();
    const flaky: FareProvider = {
      ...base,
      async search(q, s) {
        calls++;
        if (calls > 1) throw new ProviderError('무료 호출을 다 써서 결제 수단 등록이 필요합니다.', 'billing');
        return base.search(q, s);
      },
    };
    const r = await finished(startSearch({ ...input, openJaws: [] }, flaky, { budget: 10, today: '2026-12-11', concurrency: 1 }).id);
    expect(r.status).toBe('done');
    expect(r.itineraries.length).toBeGreaterThan(0);
    expect(r.notices.join()).toMatch(/결제 수단/);
    expect(r.tasks.some((t) => t.status === 'skipped_quota')).toBe(true);
  });
  it('fails clearly without a provider', async () => {
    const r = await finished(startSearch(input, null, { budget: 5 }).id);
    expect(r.status).toBe('failed');
    expect(r.notices[0]).toMatch(/API 키/);
  });
});

describe('Ignav HTTP handling', () => {
  const q = { legs: [{ origin: 'PUS', destination: 'FUK', date: '2026-12-26' }, { origin: 'FUK', destination: 'PUS', date: '2027-01-02' }], party: { adults: 2, children: 1, infantsOnLap: 0, seated: 3 }, directOnly: false, checkedBags: 0 };
  const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

  it('sends the key only in the X-Api-Key header and caches identical searches', async () => {
    const seen: RequestInit[] = [];
    const p = ignavProvider({ apiKey: 'k', fetchImpl: async (_u, init) => { seen.push(init!); return json(200, { observed_at: null, itineraries: [] }); } });
    await p.search(q, AbortSignal.timeout(1000));
    const again = await p.search(q, AbortSignal.timeout(1000));
    expect(seen).toHaveLength(1);
    expect(again.cached).toBe(true);
    expect((seen[0].headers as Record<string, string>)['X-Api-Key']).toBe('k');
    expect(String(seen[0].body)).not.toContain('"k"');
  });
  it('retries one upstream 424, then maps billing and auth errors', async () => {
    let n = 0;
    const p = ignavProvider({ apiKey: 'k2', fetchImpl: async () => (++n === 1 ? json(424, { error: { code: 'unable_to_complete_request' } }) : json(200, { observed_at: null, itineraries: [] })) });
    await expect(p.search({ ...q, directOnly: true }, AbortSignal.timeout(5000))).resolves.toMatchObject({ offers: [] });
    expect(n).toBe(2);
    const billing = ignavProvider({ apiKey: 'k3', fetchImpl: async () => json(402, { error: { code: 'billing_required' } }) });
    await expect(billing.search({ ...q, checkedBags: 1 }, AbortSignal.timeout(1000))).rejects.toMatchObject({ code: 'billing' });
    const auth = ignavProvider({ apiKey: 'k4', fetchImpl: async () => json(401, { error: { code: 'invalid_api_key' } }) });
    await expect(auth.search({ ...q, checkedBags: 2 }, AbortSignal.timeout(1000))).rejects.toMatchObject({ code: 'auth' });
  });
  it('times out slow calls and honours the daily limit', async () => {
    const slow = ignavProvider({ apiKey: 'k5', timeoutMs: 50, fetchImpl: (_u, init) => new Promise((_r, rej) => init!.signal!.addEventListener('abort', () => rej(new Error('aborted')))) });
    await expect(slow.search({ ...q, legs: [q.legs[0]] }, AbortSignal.timeout(5000))).rejects.toMatchObject({ code: 'timeout' });
    const capped = ignavProvider({ apiKey: 'k6', dailyLimit: 1, fetchImpl: async () => json(200, { observed_at: null, itineraries: [] }) });
    await capped.search({ ...q, legs: [{ ...q.legs[0], date: '2026-12-27' }] }, AbortSignal.timeout(1000));
    await expect(capped.search({ ...q, legs: [{ ...q.legs[0], date: '2026-12-28' }] }, AbortSignal.timeout(1000))).rejects.toMatchObject({ code: 'quota' });
  });
});
