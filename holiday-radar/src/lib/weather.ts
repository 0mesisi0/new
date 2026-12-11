// Weather for a stay: climate normals (past 10 years, same calendar days) and, when close enough, the real forecast.
// Source: Open-Meteo (historical reanalysis archive and forecast API), no key needed.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { dataDir } from './cache';
import { addDays, diffDays, todayKST } from './dates';
import type { Destination } from './places';

export interface WeatherSummary {
  normals: { tmax: number; tmin: number; rainyDayShare: number; years: string; source: string } | null;
  forecast: { days: { date: string; tmax: number; tmin: number; precipMm: number }[]; source: string; fetchedAt: string } | null;
  forecastNote: string;
}

interface Daily { time: string[]; temperature_2m_max: (number | null)[]; temperature_2m_min: (number | null)[]; precipitation_sum: (number | null)[] }

const FIRST = 2016, LAST = 2025;

async function archive(dest: Destination, fetchImpl: typeof fetch): Promise<Daily | null> {
  const file = join(dataDir(), `climate-${dest.code}.json`);
  try {
    return JSON.parse(readFileSync(file, 'utf8')) as Daily;
  } catch { /* not cached yet */ }
  const u = new URL('https://archive-api.open-meteo.com/v1/archive');
  u.search = new URLSearchParams({
    latitude: String(dest.lat), longitude: String(dest.lon), start_date: `${FIRST}-01-01`, end_date: `${LAST}-12-31`,
    daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum', timezone: dest.tz,
  }).toString();
  const res = await fetchImpl(u, { signal: AbortSignal.timeout(20_000) });
  if (!res.ok) return null;
  const daily = ((await res.json()) as { daily: Daily }).daily;
  mkdirSync(dataDir(), { recursive: true });
  writeFileSync(file, JSON.stringify(daily));
  return daily;
}

export function normalsFor(daily: Daily, checkIn: string, checkOut: string) {
  const days = new Set<string>();
  for (let d = checkIn; d <= checkOut; d = addDays(d, 1)) days.add(d.slice(5));
  let n = 0, tmax = 0, tmin = 0, rainy = 0;
  daily.time.forEach((t, i) => {
    const hi = daily.temperature_2m_max[i], lo = daily.temperature_2m_min[i], p = daily.precipitation_sum[i];
    if (!days.has(t.slice(5)) || hi == null || lo == null) return;
    n++; tmax += hi; tmin += lo;
    if ((p ?? 0) >= 1) rainy++;
  });
  if (!n) return null;
  return { tmax: Math.round((tmax / n) * 10) / 10, tmin: Math.round((tmin / n) * 10) / 10, rainyDayShare: Math.round((rainy / n) * 100) };
}

export async function weatherFor(dest: Destination, checkIn: string, checkOut: string, fetchImpl: typeof fetch = fetch): Promise<WeatherSummary> {
  const out: WeatherSummary = { normals: null, forecast: null, forecastNote: '' };
  try {
    const daily = await archive(dest, fetchImpl);
    const n = daily && normalsFor(daily, checkIn, checkOut);
    if (n) out.normals = { ...n, years: `${FIRST}–${LAST}`, source: 'Open-Meteo 과거 기상 재분석' };
  } catch { /* leave null */ }

  const today = todayKST();
  const lastForecastDay = addDays(today, 15);
  if (checkIn > lastForecastDay) {
    out.forecastNote = `예보는 출발 약 16일 전부터 나옵니다(${diffDays(lastForecastDay, checkIn)}일 뒤부터 확인 가능).`;
    return out;
  }
  try {
    const u = new URL('https://api.open-meteo.com/v1/forecast');
    u.search = new URLSearchParams({
      latitude: String(dest.lat), longitude: String(dest.lon), timezone: dest.tz,
      daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum',
      start_date: checkIn < today ? today : checkIn, end_date: checkOut < lastForecastDay ? checkOut : lastForecastDay,
    }).toString();
    const res = await fetchImpl(u, { signal: AbortSignal.timeout(10_000) });
    if (res.ok) {
      const d = ((await res.json()) as { daily: Daily }).daily;
      out.forecast = {
        days: d.time.map((t, i) => ({ date: t, tmax: d.temperature_2m_max[i] ?? NaN, tmin: d.temperature_2m_min[i] ?? NaN, precipMm: d.precipitation_sum[i] ?? 0 })),
        source: 'Open-Meteo 예보',
        fetchedAt: new Date().toISOString(),
      };
      if (checkOut > lastForecastDay) out.forecastNote = `${lastForecastDay} 이후는 아직 예보가 없습니다.`;
    }
  } catch { /* leave null */ }
  return out;
}
