// SAMPLE upstream for local previews and tests only. The prices are made up and never used in production.
const AIRLINES = ['7C', 'LJ', 'TW', 'KE', 'OZ', 'BX', 'VJ', 'ZE'];

function hash(s) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return h >>> 0;
}

const pad = (n) => String(n).padStart(2, '0');

export function sampleFetch(url) {
  const u = new URL(url);
  const from = u.searchParams.get('origin');
  const to = u.searchParams.get('destination') || 'NRT';
  const departAt = u.searchParams.get('departure_at') || '';
  const returnAt = u.searchParams.get('return_at') || '';
  const oneWay = u.searchParams.get('one_way') === 'true';
  const direct = u.searchParams.get('direct') === 'true';
  const limit = Number(u.searchParams.get('limit')) || 30;
  const base = 60000 + (hash(from + to) % 240000);
  const data = [];
  const today = new Date();
  const days = departAt.length === 10
    ? [departAt]
    : Array.from({ length: 28 }, (_, i) => {
      const [y, m] = (departAt || today.toISOString().slice(0, 7)).split('-').map(Number);
      return `${y}-${pad(m)}-${pad(i + 1)}`;
    });
  for (const day of days) {
    const seed = hash(from + to + day);
    if (departAt.length !== 10 && seed % 5 === 0) continue; // some days have no recent fares
    const n = departAt.length === 10 ? 8 : 1;
    for (let i = 0; i < n; i++) {
      const s = hash(`${seed}-${i}`);
      const transfers = direct ? 0 : s % 3 === 0 ? 1 : 0;
      const price = Math.round((base * (0.7 + (s % 60) / 100) * (oneWay ? 1 : 1.8)) / 100) * 100;
      const hh = 6 + (s % 16), mm = (s % 4) * 15;
      const ret = returnAt || (oneWay ? '' : addDays(day, 3 + (s % 4)));
      data.push({
        origin: from, destination: to, origin_airport: from, destination_airport: to, price,
        airline: AIRLINES[s % AIRLINES.length], flight_number: String(100 + (s % 800)),
        departure_at: `${day}T${pad(hh)}:${pad(mm)}:00+09:00`,
        return_at: ret ? `${ret}T${pad((hh + 5) % 24)}:${pad(mm)}:00+09:00` : '',
        transfers, return_transfers: oneWay ? 0 : transfers,
        duration_to: 130 + transfers * 180 + (s % 40), duration_back: oneWay ? 0 : 140 + (s % 40),
        link: `/search/${from}${day.slice(8, 10)}${day.slice(5, 7)}${to}1?t=sample`,
      });
    }
  }
  data.sort((a, b) => a.price - b.price);
  const body = { success: true, data: data.slice(0, limit), currency: 'krw' };
  return Promise.resolve(new Response(JSON.stringify(body), { headers: { 'content-type': 'application/json' } }));
}

function addDays(date, d) {
  const x = new Date(`${date}T00:00:00Z`);
  x.setUTCDate(x.getUTCDate() + d);
  return x.toISOString().slice(0, 10);
}
