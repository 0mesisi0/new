import {
  AIRPORTS, airport, airlineName, compareLinks, formatKRW, formatDuration, addDays, IATA, DATE,
} from './lib/fares.mjs';

const $ = (sel) => document.querySelector(sel);
const form = $('#search');
const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') n.className = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) n.setAttribute(k, v === true ? '' : v);
  }
  n.append(...kids.flat().filter((k) => k != null && k !== false));
  return n;
};

const WEEK = ['일', '월', '화', '수', '목', '금', '토'];
const today = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
const weekday = (date) => WEEK[new Date(`${date}T00:00:00Z`).getUTCDay()];
const prettyDate = (date) => `${Number(date.slice(5, 7))}월 ${Number(date.slice(8, 10))}일(${weekday(date)})`;
const prettyDateTime = (iso) => (iso ? `${prettyDate(iso.slice(0, 10))} ${iso.slice(11, 16)}` : '');
const nights = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);

const state = { query: null, month: '', configured: true, prices: {} };

// "도쿄", "nrt", "도쿄 나리타 (NRT)" → "NRT"
function resolveAirport(text) {
  const t = text.trim();
  const code = t.match(/\(([A-Za-z]{3})\)\s*$/)?.[1] || (/^[A-Za-z]{3}$/.test(t) ? t : '');
  if (code) return code.toUpperCase();
  const hit = AIRPORTS.find(([, name]) => name.includes(t));
  return hit ? hit[0] : '';
}

function readForm() {
  const fd = new FormData(form);
  const round = fd.get('trip') === 'round';
  return {
    from: resolveAirport(fd.get('from') || ''),
    to: resolveAirport(fd.get('to') || ''),
    depart: fd.get('depart') || '',
    ret: round ? fd.get('return') || '' : '',
    round,
    direct: fd.get('direct') === '1',
  };
}

function fillForm(q) {
  form.from.value = q.from;
  form.to.value = q.to;
  form.depart.value = q.depart;
  form.return.value = q.ret || '';
  form.trip.value = q.round ? 'round' : 'oneway';
  form.direct.checked = q.direct;
  syncTrip();
}

function syncTrip() {
  const round = form.trip.value === 'round';
  $('#return-field').hidden = !round;
  form.return.required = round;
}

function validate(q) {
  if (!IATA.test(q.from)) return '출발지를 목록에서 고르거나 공항 코드 3자리(예: ICN)를 넣어 주세요.';
  if (!IATA.test(q.to)) return '도착지를 목록에서 고르거나 공항 코드 3자리(예: NRT)를 넣어 주세요.';
  if (q.from === q.to) return '출발지와 도착지가 같습니다.';
  if (!DATE.test(q.depart)) return '가는 날을 골라 주세요.';
  if (q.depart < today()) return '가는 날이 이미 지났습니다.';
  if (q.round && !DATE.test(q.ret)) return '오는 날을 골라 주세요.';
  if (q.round && q.ret < q.depart) return '오는 날이 가는 날보다 빠릅니다.';
  return '';
}

const apiParams = (q, extra = {}) => {
  const p = new URLSearchParams({ from: q.from, to: q.to, ...extra });
  if (q.direct) p.set('direct', '1');
  return p;
};

async function api(path) {
  const res = await fetch(path);
  const body = await res.json().catch(() => ({}));
  if (res.status === 503 && body.error === 'not_configured') {
    state.configured = false;
    showNotice('실시간 가격 데이터가 아직 연결되지 않았습니다. 아래 비교 사이트 링크로 같은 날짜를 바로 검색할 수 있습니다.');
    $('#deals-section').hidden = true;
    syncPriceParts();
    return null;
  }
  if (!res.ok) throw new Error(body.error || `HTTP ${res.status}`);
  return body;
}

function showNotice(text) {
  const n = $('#notice');
  n.textContent = text;
  n.hidden = !text;
}

// ---------- calendar ----------
async function loadCalendar(month) {
  const q = state.query;
  state.month = month;
  $('#cal-month').textContent = `${month.slice(0, 4)}년 ${Number(month.slice(5))}월`;
  $('#prev-month').disabled = month <= today().slice(0, 7);
  $('#cal-note').textContent = q.round
    ? '왕복 기준, 출발일별 최저가입니다(돌아오는 날은 제각각). 날짜를 누르면 그날 항공권을 보여 줍니다.'
    : '편도 기준, 출발일별 최저가입니다. 날짜를 누르면 그날 항공권을 보여 줍니다.';
  state.prices = {};
  renderCalendar(true);
  try {
    const body = await api(`/api/calendar?${apiParams(q, { month, trip: q.round ? 'round' : 'oneway' })}`);
    if (!body || state.month !== month) return;
    state.prices = body.prices || {};
  } catch {
    $('#cal-note').textContent = '달력 가격을 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.';
  }
  renderCalendar(false);
}

function renderCalendar(loading) {
  const month = state.month;
  const [y, m] = month.split('-').map(Number);
  const first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const values = Object.values(state.prices);
  const min = Math.min(...values), max = Math.max(...values);
  const level = (p) => (values.length < 3 || max === min ? 'mid' : p <= min + (max - min) / 3 ? 'low' : p >= max - (max - min) / 3 ? 'high' : 'mid');
  const now = today();
  const cells = WEEK.map((w) => el('div', { class: 'dow', role: 'columnheader' }, w));
  for (let i = 0; i < first; i++) cells.push(el('div', { class: 'blank' }));
  for (let d = 1; d <= days; d++) {
    const date = `${month}-${String(d).padStart(2, '0')}`;
    const price = state.prices[date];
    const past = date < now;
    const cls = ['day', past && 'past', price != null && level(price), price === min && 'best', date === state.query.depart && 'selected']
      .filter(Boolean).join(' ');
    cells.push(el('button', {
      type: 'button', class: cls, disabled: past, role: 'gridcell',
      'aria-pressed': String(date === state.query.depart),
      'aria-label': `${prettyDate(date)} ${price != null ? formatKRW(price) : '가격 정보 없음'}`,
      onclick: () => pickDay(date),
    }, el('span', { class: 'd' }, String(d)),
    el('span', { class: 'p' }, loading ? '·' : price != null ? shortPrice(price) : '')));
  }
  $('#calendar').replaceChildren(...cells);
}

const shortPrice = (p) => (p >= 10000 ? `${(p / 10000).toFixed(p >= 1000000 ? 0 : 1).replace(/\.0$/, '')}만` : formatKRW(p));

function pickDay(date) {
  const q = state.query;
  if (q.round && q.ret) q.ret = addDays(date, Math.max(0, nights(q.depart, q.ret)));
  q.depart = date;
  fillForm(q);
  writeUrl(q);
  renderCalendar(false);
  loadTickets();
  renderCompare();
}

// ---------- tickets ----------
async function loadTickets() {
  const q = state.query;
  const list = $('#tickets');
  $('#tickets-title').textContent = `${prettyDate(q.depart)}${q.ret ? ` ~ ${prettyDate(q.ret)}` : ''} ${airport(q.from).name} → ${airport(q.to).name}`;
  if (!state.configured) { list.replaceChildren(); return; }
  list.replaceChildren(el('li', { class: 'empty' }, '항공권을 찾는 중…'));
  const key = JSON.stringify(q);
  try {
    const extra = { depart: q.depart };
    if (q.ret) extra.return = q.ret;
    const body = await api(`/api/tickets?${apiParams(q, extra)}`);
    if (JSON.stringify(state.query) !== key) return;
    if (!body) { list.replaceChildren(); return; }
    if (!body.tickets.length) {
      list.replaceChildren(el('li', { class: 'empty' },
        '이 날짜로 최근 발견된 요금이 없습니다. 달력에서 가격이 표시된 날을 골라 보거나, 아래 비교 사이트에서 같은 날짜로 검색해 보세요.'));
      return;
    }
    list.replaceChildren(...body.tickets.slice(0, 15).map(ticketItem));
  } catch {
    list.replaceChildren(el('li', { class: 'empty' }, '항공권을 불러오지 못했습니다. 잠시 뒤 다시 시도해 주세요.'));
  }
}

const stops = (n) => (n ? `경유 ${n}회` : '직항');

function ticketItem(t) {
  const legs = [
    el('div', { class: 'leg' }, el('span', { class: 'tag' }, '가는 편'), `${prettyDateTime(t.departAt)} · ${t.from}→${t.to} · ${stops(t.transfers)}`,
      t.durationTo ? ` · ${formatDuration(t.durationTo)}` : ''),
  ];
  if (t.returnAt) {
    legs.push(el('div', { class: 'leg' }, el('span', { class: 'tag' }, '오는 편'), `${prettyDateTime(t.returnAt)} · ${t.to}→${t.from} · ${stops(t.returnTransfers)}`,
      t.durationBack ? ` · ${formatDuration(t.durationBack)}` : ''));
  }
  return el('li', { class: 'ticket' },
    el('div', { class: 'who' }, el('strong', {}, airlineName(t.airline)), t.flight ? el('span', { class: 'small' }, ` ${t.airline}${t.flight}`) : ''),
    el('div', { class: 'legs' }, legs),
    el('div', { class: 'buy' },
      el('strong', { class: 'price' }, formatKRW(t.price)),
      t.link ? el('a', { class: 'btn', href: t.link, target: '_blank', rel: 'noopener sponsored' }, '예약하러 가기') : ''));
}

function renderCompare() {
  const q = state.query;
  $('#compare').replaceChildren(...compareLinks({ from: q.from, to: q.to, depart: q.depart, ret: q.ret })
    .map((l) => el('a', { class: 'btn ghost', href: l.url, target: '_blank', rel: 'noopener' }, l.name)));
}

// ---------- deals ----------
async function loadDeals() {
  const list = $('#deals');
  list.replaceChildren(...Array.from({ length: 6 }, () => el('li', { class: 'deal skeleton' })));
  try {
    const body = await api('/api/deals?from=ICN');
    if (!body) return;
    const future = body.deals.filter((d) => d.ticket.departAt.slice(0, 10) >= today());
    if (!future.length) { $('#deals-section').hidden = true; return; }
    list.replaceChildren(...future.map(({ to, ticket }) => el('li', { class: 'deal' },
      el('button', {
        type: 'button',
        onclick: () => {
          const depart = ticket.departAt.slice(0, 10);
          fillForm({ from: 'ICN', to, depart, ret: '', round: false, direct: false });
          form.requestSubmit();
        },
      },
      el('span', { class: 'city' }, airport(to).name),
      el('span', { class: 'price' }, formatKRW(ticket.price)),
      el('span', { class: 'small' }, `${prettyDate(ticket.departAt.slice(0, 10))} · ${airlineName(ticket.airline)} · ${stops(ticket.transfers)}`)))));
  } catch {
    $('#deals-section').hidden = true;
  }
}

// ---------- flow ----------
// Without price data only the compare links make sense.
function syncPriceParts() {
  ['.cal-head', '#cal-note', '#calendar', '#tickets'].forEach((s) => { $(s).hidden = !state.configured; });
}

function writeUrl(q) {
  const p = new URLSearchParams({ from: q.from, to: q.to, depart: q.depart });
  if (q.ret) p.set('return', q.ret);
  if (q.direct) p.set('direct', '1');
  history.replaceState(null, '', `?${p}`);
}

function run(q) {
  state.query = q;
  writeUrl(q);
  $('#results').hidden = false;
  syncPriceParts();
  renderCompare();
  if (state.configured) loadCalendar(q.depart.slice(0, 7));
  loadTickets();
  $('#results').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = readForm();
  const err = validate(q);
  $('#form-error').textContent = err;
  $('#form-error').hidden = !err;
  if (!err) run(q);
});
form.addEventListener('change', (e) => { if (e.target.name === 'trip') syncTrip(); });
form.depart.addEventListener('change', () => {
  if (form.return.value && form.return.value < form.depart.value) form.return.value = addDays(form.depart.value, 4);
  form.return.min = form.depart.value;
});
$('#swap').addEventListener('click', () => { [form.from.value, form.to.value] = [form.to.value, form.from.value]; });
$('#prev-month').addEventListener('click', () => shiftMonth(-1));
$('#next-month').addEventListener('click', () => shiftMonth(1));

function shiftMonth(delta) {
  const [y, m] = state.month.split('-').map(Number);
  const d = new Date(Date.UTC(y, m - 1 + delta, 1));
  loadCalendar(d.toISOString().slice(0, 7));
}

function init() {
  $('#airports').replaceChildren(...AIRPORTS.map(([code, name]) => el('option', { value: code, label: `${name} (${code})` })));
  const t = today();
  form.depart.min = t;
  form.return.min = t;
  const p = new URLSearchParams(location.search);
  const depart = DATE.test(p.get('depart') || '') && p.get('depart') >= t ? p.get('depart') : addDays(t, 30);
  // A shared link without `return` means one-way; a fresh visit defaults to a 4-night round trip.
  const ret = p.has('depart') ? (DATE.test(p.get('return') || '') ? p.get('return') : '') : addDays(depart, 4);
  const q = {
    from: (p.get('from') || 'ICN').toUpperCase(),
    to: (p.get('to') || '').toUpperCase(),
    depart, ret, round: Boolean(ret), direct: p.get('direct') === '1',
  };
  fillForm(q);
  if (!form.return.value) form.return.value = addDays(depart, 4);
  loadDeals();
  if (q.to && !validate(q)) run(q);
}

init();
