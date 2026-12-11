// Server side of the /api endpoints. The handlers take fetch and cache as arguments so tests can run them in Node.
import {
  parseSearch, upstreamUrl, normalizeTickets, cheapestByDay, DEAL_DESTINATIONS, IATA, MONTH,
} from '../public/lib/fares.mjs';

export const json = (body, status = 200, maxAge = 0) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': maxAge ? `public, max-age=${Math.min(maxAge, 600)}, s-maxage=${maxAge}` : 'no-store',
    },
  });

async function upstream(fetchImpl, url) {
  const res = await fetchImpl(url, { headers: { accept: 'application/json', 'accept-encoding': 'gzip' } });
  if (!res.ok) throw new Error(`upstream ${res.status}`);
  const body = await res.json();
  if (body && body.success === false) throw new Error(`upstream: ${body.error || 'failed'}`);
  return body;
}

// Wraps a handler with the edge cache (Cache API) when one is available.
export async function cached(request, cache, waitUntil, produce) {
  const key = new Request(new URL(request.url).toString(), { method: 'GET' });
  if (cache) {
    const hit = await cache.match(key);
    if (hit) return hit;
  }
  const res = await produce();
  if (cache && res.status === 200) {
    const put = cache.put(key, res.clone());
    if (waitUntil) waitUntil(put); else await put;
  }
  return res;
}

const notConfigured = () => json({ error: 'not_configured' }, 503);
const failed = (e) => json({ error: 'upstream_failed', detail: String(e.message || e).slice(0, 120) }, 502);

// GET /api/tickets?from=ICN&to=NRT&depart=2027-01-15[&return=2027-01-20][&direct=1]
export async function tickets(request, env, fetchImpl) {
  if (!env.TRAVELPAYOUTS_TOKEN) return notConfigured();
  const p = parseSearch(new URL(request.url).searchParams);
  if (!p.ok) return json({ error: p.error }, 400);
  const { from, to, depart, ret, direct } = p.query;
  if (!depart) return json({ error: 'bad_date' }, 400);
  try {
    const body = await upstream(fetchImpl, upstreamUrl({
      from, to, departAt: depart, returnAt: ret, oneWay: !ret, direct, limit: 30,
      token: env.TRAVELPAYOUTS_TOKEN, market: env.TP_MARKET,
    }));
    return json({ tickets: normalizeTickets(body, env.TP_MARKER) }, 200, 1800);
  } catch (e) { return failed(e); }
}

// GET /api/calendar?from=ICN&to=NRT&month=2027-01&trip=oneway|round[&direct=1]
// Cheapest fare found for each departure day of the month.
export async function calendar(request, env, fetchImpl) {
  if (!env.TRAVELPAYOUTS_TOKEN) return notConfigured();
  const params = new URL(request.url).searchParams;
  const p = parseSearch(params);
  if (!p.ok) return json({ error: p.error }, 400);
  const { from, to, month, direct } = p.query;
  if (!MONTH.test(month)) return json({ error: 'bad_month' }, 400);
  const round = params.get('trip') === 'round';
  try {
    const body = await upstream(fetchImpl, upstreamUrl({
      from, to, departAt: month, oneWay: !round, direct, limit: 1000,
      token: env.TRAVELPAYOUTS_TOKEN, market: env.TP_MARKET,
    }));
    const days = cheapestByDay(normalizeTickets(body, env.TP_MARKER));
    const prices = Object.fromEntries(Object.entries(days).map(([d, t]) => [d, t.price]));
    return json({ month, trip: round ? 'round' : 'oneway', prices }, 200, 3600);
  } catch (e) { return failed(e); }
}

// GET /api/deals?from=ICN  ->  cheapest recent one-way fare to each popular destination.
export async function deals(request, env, fetchImpl) {
  if (!env.TRAVELPAYOUTS_TOKEN) return notConfigured();
  const from = (new URL(request.url).searchParams.get('from') || 'ICN').toUpperCase();
  if (!IATA.test(from)) return json({ error: 'bad_airport' }, 400);
  const targets = DEAL_DESTINATIONS.filter((c) => c !== from);
  const results = await Promise.allSettled(targets.map((to) => upstream(fetchImpl, upstreamUrl({
    from, to, oneWay: true, direct: false, limit: 1, token: env.TRAVELPAYOUTS_TOKEN, market: env.TP_MARKET,
  }))));
  const list = [];
  results.forEach((r, i) => {
    if (r.status !== 'fulfilled') return;
    const [cheapest] = normalizeTickets(r.value, env.TP_MARKER);
    if (cheapest) list.push({ to: targets[i], ticket: cheapest });
  });
  if (!list.length && results.every((r) => r.status === 'rejected')) return failed(results[0].reason);
  list.sort((a, b) => a.ticket.price - b.ticket.price);
  return json({ from, deals: list }, 200, 10800);
}

// Adapter for Cloudflare Pages Functions.
export const pagesHandler = (handler) => async (ctx) => {
  const cache = typeof caches !== 'undefined' ? caches.default : null;
  return cached(ctx.request, cache, ctx.waitUntil?.bind(ctx), () => handler(ctx.request, ctx.env, fetch));
};
