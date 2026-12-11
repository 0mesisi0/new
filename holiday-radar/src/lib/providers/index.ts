// Picks the fare provider from server environment variables. Keys never reach the browser.
import { fixtureProvider } from './fixture';
import { ignavProvider } from './ignav';
import type { FareProvider } from './types';

export function getFareProvider(env: NodeJS.ProcessEnv = process.env): FareProvider | null {
  if (env.USE_FIXTURE_PROVIDER === '1') return fixtureProvider();
  if (env.IGNAV_API_KEY) {
    return ignavProvider({
      apiKey: env.IGNAV_API_KEY,
      cacheMinutes: Number(env.FARE_CACHE_MINUTES) || 30,
      dailyLimit: env.IGNAV_DAILY_LIMIT === undefined ? 150 : Number(env.IGNAV_DAILY_LIMIT),
    });
  }
  return null;
}
