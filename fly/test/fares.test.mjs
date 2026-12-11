import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseSearch, upstreamUrl, normalizeTickets, cheapestByDay, compareLinks, bookingLink, formatDuration, addDays,
} from '../public/lib/fares.mjs';
import { tickets, calendar, deals } from '../lib/server.mjs';

const q = (s) => new URLSearchParams(s);

test('parseSearch accepts a valid search and rejects bad input', () => {
  assert.deepEqual(parseSearch(q('from=icn&to=NRT&depart=2027-01-15&return=2027-01-20')), {
    ok: true, query: { from: 'ICN', to: 'NRT', depart: '2027-01-15', ret: '2027-01-20', month: '', direct: false },
  });
  assert.equal(parseSearch(q('from=ICN&to=ICN')).error, 'same_airport');
  assert.equal(parseSearch(q('from=IC&to=NRT')).error, 'bad_airport');
  assert.equal(parseSearch(q('from=ICN&to=NRT&depart=2027-13-01')).error, 'bad_date');
  assert.equal(parseSearch(q('from=ICN&to=NRT&depart=2027-01-15&return=2027-01-10')).error, 'return_before_depart');
  assert.equal(parseSearch(q('from=ICN&to=NRT&month=2027-1')).error, 'bad_month');
});

test('upstreamUrl builds the Travelpayouts request', () => {
  const u = new URL(upstreamUrl({ from: 'ICN', to: 'NRT', departAt: '2027-01', oneWay: true, direct: true, limit: 5, token: 'T' }));
  assert.equal(u.origin + u.pathname, 'https://api.travelpayouts.com/aviasales/v3/prices_for_dates');
  for (const [k, v] of Object.entries({ origin: 'ICN', destination: 'NRT', departure_at: '2027-01', one_way: 'true', direct: 'true', currency: 'krw', sorting: 'price', limit: '5', token: 'T' })) {
    assert.equal(u.searchParams.get(k), v, k);
  }
  assert.equal(u.searchParams.has('return_at'), false);
});

test('normalizeTickets keeps known fields, sorts by price and drops broken rows', () => {
  const body = { success: true, data: [
    { price: 210000, airline: 'KE', flight_number: 701, origin_airport: 'ICN', destination_airport: 'NRT', departure_at: '2027-01-15T09:00:00+09:00', transfers: 0, duration_to: 140, link: '/search/ICN1501NRT1?t=x' },
    { price: 'oops' },
    { price: 99000, airline: '7C', origin: 'ICN', destination: 'NRT', departure_at: '2027-01-16T07:00:00+09:00', transfers: 1 },
  ] };
  const list = normalizeTickets(body, 'M1');
  assert.equal(list.length, 2);
  assert.equal(list[0].price, 99000);
  assert.equal(list[1].flight, '701');
  assert.equal(list[1].link, 'https://www.aviasales.com/search/ICN1501NRT1?t=x&marker=M1');
  assert.equal(list[0].link, '');
  // grouped (object keyed by date) responses are accepted too
  assert.equal(normalizeTickets({ data: { '2027-01-15': body.data[0] } }).length, 1);
  assert.deepEqual(normalizeTickets(null), []);
});

test('bookingLink only accepts site-relative paths', () => {
  assert.equal(bookingLink('https://evil.example/x'), '');
  assert.equal(bookingLink('//evil.example/x'), '');
  assert.equal(bookingLink('/\\evil.example/x'), '');
  assert.equal(bookingLink('/search/A?t=1'), 'https://www.aviasales.com/search/A?t=1');
});

test('cheapestByDay picks the lowest price per departure date', () => {
  const days = cheapestByDay([
    { price: 300, departAt: '2027-01-15T09:00' }, { price: 200, departAt: '2027-01-15T20:00' }, { price: 500, departAt: '2027-01-16T01:00' },
    { price: 1, departAt: 'garbage' },
  ]);
  assert.deepEqual(Object.fromEntries(Object.entries(days).map(([d, t]) => [d, t.price])), { '2027-01-15': 200, '2027-01-16': 500 });
});

test('compareLinks builds round-trip and one-way searches', () => {
  const rt = compareLinks({ from: 'ICN', to: 'NRT', depart: '2027-01-15', ret: '2027-01-20' });
  assert.deepEqual(rt.map((l) => l.name), ['네이버 항공권', '스카이스캐너', '구글 항공편', '카약']);
  assert.equal(rt[0].url, 'https://flight.naver.com/flights/international/ICN-NRT-20270115/NRT-ICN-20270120?adult=1&fareType=Y');
  assert.equal(rt[1].url, 'https://www.skyscanner.co.kr/transport/flights/icn/nrt/270115/270120/?adultsv2=1&cabinclass=economy');
  assert.equal(rt[3].url, 'https://www.kayak.co.kr/flights/ICN-NRT/2027-01-15/2027-01-20?sort=price_a');
  const ow = compareLinks({ from: 'GMP', to: 'CJU', depart: '2027-01-15', ret: '' });
  assert.equal(ow[0].url, 'https://flight.naver.com/flights/domestic/GMP-CJU-20270115?adult=1&fareType=Y');
  assert.match(decodeURIComponent(ow[2].url), /one way/);
  assert.deepEqual(compareLinks({ from: 'ICN', to: 'NRT', depart: '' }), []);
});

test('small formatters', () => {
  assert.equal(formatDuration(135), '2시간 15분');
  assert.equal(formatDuration(120), '2시간');
  assert.equal(formatDuration(45), '45분');
  assert.equal(addDays('2027-01-30', 3), '2027-02-02');
});

// ---------- API handlers ----------
const env = { TRAVELPAYOUTS_TOKEN: 'secret-token', TP_MARKER: 'M1' };
const req = (path) => new Request(`https://fly.test${path}`);
const fakeFetch = (data, seen = []) => async (url) => {
  seen.push(url);
  return new Response(JSON.stringify({ success: true, data }), { headers: { 'content-type': 'application/json' } });
};

test('handlers answer 503 when no token is configured', async () => {
  for (const h of [tickets, calendar, deals]) {
    const r = await h(req('/api/x?from=ICN&to=NRT&depart=2027-01-15&month=2027-01'), {}, fakeFetch([]));
    assert.equal(r.status, 503);
    assert.deepEqual(await r.json(), { error: 'not_configured' });
  }
});

test('tickets: validates, calls upstream with the token, never leaks it', async () => {
  assert.equal((await tickets(req('/api/tickets?from=ICN&to=NRT'), env, fakeFetch([]))).status, 400);
  const seen = [];
  const r = await tickets(req('/api/tickets?from=ICN&to=NRT&depart=2027-01-15&return=2027-01-20&direct=1'), env,
    fakeFetch([{ price: 150000, airline: 'LJ', departure_at: '2027-01-15T08:00:00+09:00', return_at: '2027-01-20T10:00:00+09:00', link: '/search/x?t=1' }], seen));
  assert.equal(r.status, 200);
  const text = await r.text();
  assert.doesNotMatch(text, /secret-token/);
  const body = JSON.parse(text);
  assert.equal(body.tickets[0].price, 150000);
  const u = new URL(seen[0]);
  assert.equal(u.searchParams.get('token'), 'secret-token');
  assert.equal(u.searchParams.get('return_at'), '2027-01-20');
  assert.equal(u.searchParams.get('one_way'), 'false');
  assert.equal(u.searchParams.get('direct'), 'true');
  assert.match(r.headers.get('cache-control'), /s-maxage=1800/);
});

test('tickets: upstream failure becomes 502', async () => {
  const r = await tickets(req('/api/tickets?from=ICN&to=NRT&depart=2027-01-15'), env, async () => new Response('no', { status: 500 }));
  assert.equal(r.status, 502);
});

test('calendar: cheapest price per day for the month', async () => {
  const seen = [];
  const r = await calendar(req('/api/calendar?from=ICN&to=NRT&month=2027-01&trip=oneway'), env, fakeFetch([
    { price: 90000, departure_at: '2027-01-03T09:00:00+09:00' }, { price: 80000, departure_at: '2027-01-03T20:00:00+09:00' },
    { price: 120000, departure_at: '2027-01-04T09:00:00+09:00' },
  ], seen));
  assert.deepEqual(await r.json(), { month: '2027-01', trip: 'oneway', prices: { '2027-01-03': 80000, '2027-01-04': 120000 } });
  assert.equal(new URL(seen[0]).searchParams.get('departure_at'), '2027-01');
  assert.equal((await calendar(req('/api/calendar?from=ICN&to=NRT&month=Jan'), env, fakeFetch([]))).status, 400);
});

test('deals: one cheapest fare per destination, sorted, partial failures tolerated', async () => {
  let n = 0;
  const flaky = async (url) => {
    n++;
    const to = new URL(url).searchParams.get('destination');
    if (to === 'HKG') return new Response('x', { status: 500 });
    if (to === 'GUM') return new Response(JSON.stringify({ success: true, data: [] }));
    return new Response(JSON.stringify({ success: true, data: [{ price: to.charCodeAt(0) * 1000, departure_at: '2027-02-01T09:00:00+09:00' }] }));
  };
  const body = await (await deals(req('/api/deals?from=ICN'), env, flaky)).json();
  assert.equal(n, 12);
  assert.equal(body.deals.length, 10);
  assert.ok(body.deals.every((d, i, a) => i === 0 || a[i - 1].ticket.price <= d.ticket.price));
  assert.ok(!body.deals.some((d) => d.to === 'HKG' || d.to === 'GUM'));
});
