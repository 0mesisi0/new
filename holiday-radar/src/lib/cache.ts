// In-process fare cache and a small on-disk usage counter that protects the provider's free quota.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { todayKST } from './dates';

const g = globalThis as unknown as { __hrCache?: Map<string, { at: number; value: unknown }> };
const store = (g.__hrCache ??= new Map());

export function cacheGet<T>(key: string, ttlMs: number): { value: T; at: number } | null {
  const hit = store.get(key);
  if (!hit) return null;
  if (Date.now() - hit.at > ttlMs) {
    store.delete(key);
    return null;
  }
  return { value: hit.value as T, at: hit.at };
}

export function cacheSet(key: string, value: unknown) {
  if (store.size > 2000) store.delete(store.keys().next().value as string);
  store.set(key, { at: Date.now(), value });
}

export const dataDir = () => process.env.HOLIDAY_RADAR_DATA_DIR || join(process.cwd(), '.data');

function usageFile() {
  return join(dataDir(), 'usage.json');
}

type Usage = Record<string, Record<string, number>>; // day -> provider -> billable requests

function readUsage(): Usage {
  try {
    return JSON.parse(readFileSync(usageFile(), 'utf8')) as Usage;
  } catch {
    return {};
  }
}

export function usageToday(provider: string): number {
  return readUsage()[todayKST()]?.[provider] ?? 0;
}

export function recordUsage(provider: string, n = 1) {
  const u = readUsage();
  const day = todayKST();
  u[day] = { ...u[day], [provider]: (u[day]?.[provider] ?? 0) + n };
  mkdirSync(dataDir(), { recursive: true });
  writeFileSync(usageFile(), JSON.stringify(u, null, 1));
}
