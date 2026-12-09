// Shared, dependency-free helpers used by both the browser (public/app.js)
// and the Cloudflare Pages Functions (functions/api/*). Keep it pure.

// [IATA, 한국어 이름, 국가 코드]. Searching works for any 3-letter code; this list only feeds the suggestions.
export const AIRPORTS = [
  ['ICN', '서울 인천', 'KR'], ['GMP', '서울 김포', 'KR'], ['PUS', '부산 김해', 'KR'], ['CJU', '제주', 'KR'],
  ['TAE', '대구', 'KR'], ['CJJ', '청주', 'KR'], ['MWX', '무안', 'KR'], ['YNY', '양양', 'KR'],
  ['NRT', '도쿄 나리타', 'JP'], ['HND', '도쿄 하네다', 'JP'], ['KIX', '오사카 간사이', 'JP'], ['FUK', '후쿠오카', 'JP'],
  ['CTS', '삿포로 신치토세', 'JP'], ['OKA', '오키나와 나하', 'JP'], ['NGO', '나고야', 'JP'], ['KMJ', '구마모토', 'JP'],
  ['TPE', '타이베이 타오위안', 'TW'], ['KHH', '가오슝', 'TW'], ['HKG', '홍콩', 'HK'], ['MFM', '마카오', 'MO'],
  ['PVG', '상하이 푸둥', 'CN'], ['PEK', '베이징 서우두', 'CN'], ['TAO', '칭다오', 'CN'], ['ULN', '울란바토르', 'MN'],
  ['BKK', '방콕 수완나품', 'TH'], ['HKT', '푸켓', 'TH'], ['CNX', '치앙마이', 'TH'],
  ['DAD', '다낭', 'VN'], ['SGN', '호찌민', 'VN'], ['HAN', '하노이', 'VN'], ['CXR', '나트랑 깜란', 'VN'], ['PQC', '푸꾸옥', 'VN'],
  ['CEB', '세부', 'PH'], ['MNL', '마닐라', 'PH'], ['SIN', '싱가포르', 'SG'], ['KUL', '쿠알라룸푸르', 'MY'],
  ['BKI', '코타키나발루', 'MY'], ['DPS', '발리', 'ID'], ['GUM', '괌', 'GU'], ['SPN', '사이판', 'MP'],
  ['SYD', '시드니', 'AU'], ['BNE', '브리즈번', 'AU'], ['HNL', '호놀룰루', 'US'], ['LAX', '로스앤젤레스', 'US'],
  ['SFO', '샌프란시스코', 'US'], ['JFK', '뉴욕 JFK', 'US'], ['SEA', '시애틀', 'US'], ['YVR', '밴쿠버', 'CA'],
  ['CDG', '파리', 'FR'], ['LHR', '런던 히스로', 'GB'], ['FCO', '로마', 'IT'], ['BCN', '바르셀로나', 'ES'],
  ['FRA', '프랑크푸르트', 'DE'], ['IST', '이스탄불', 'TR'], ['DXB', '두바이', 'AE'],
];
const AIRPORT_MAP = new Map(AIRPORTS.map(([code, name, country]) => [code, { code, name, country }]));
export const airport = (code) => AIRPORT_MAP.get(code) || { code, name: code, country: '' };

// Destinations shown as "deals" on the home page.
export const DEAL_DESTINATIONS = ['NRT', 'KIX', 'FUK', 'CTS', 'OKA', 'TPE', 'HKG', 'BKK', 'DAD', 'CEB', 'SIN', 'GUM'];

export const AIRLINES = {
  KE: '대한항공', OZ: '아시아나항공', '7C': '제주항공', LJ: '진에어', TW: '티웨이항공', BX: '에어부산',
  RS: '에어서울', ZE: '이스타항공', YP: '에어프레미아', RF: '에어로케이', JL: '일본항공', NH: '전일본공수',
  MM: '피치항공', GK: '제트스타 재팬', CX: '캐세이퍼시픽', UO: '홍콩익스프레스', CI: '중화항공', BR: '에바항공',
  IT: '타이거에어 타이완', VN: '베트남항공', VJ: '비엣젯항공', TG: '타이항공', SQ: '싱가포르항공', TR: '스쿠트',
  PR: '필리핀항공', '5J': '세부퍼시픽', MH: '말레이시아항공', D7: '에어아시아X', MU: '중국동방항공',
  CA: '중국국제항공', CZ: '중국남방항공', UA: '유나이티드항공', DL: '델타항공', AA: '아메리칸항공',
  AF: '에어프랑스', KL: 'KLM', LH: '루프트한자', BA: '영국항공', TK: '터키항공', EK: '에미레이트항공', QR: '카타르항공',
};
export const airlineName = (code) => AIRLINES[code] || code || '항공사 미상';

export const IATA = /^[A-Z]{3}$/;
export const DATE = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
export const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

// Parse and check a search. Returns { ok, query } or { ok: false, error }.
export function parseSearch(params) {
  const get = (k) => (params.get(k) || '').trim();
  const from = get('from').toUpperCase();
  const to = get('to').toUpperCase();
  const depart = get('depart');
  const ret = get('return');
  const month = get('month');
  if (!IATA.test(from) || !IATA.test(to)) return { ok: false, error: 'bad_airport' };
  if (from === to) return { ok: false, error: 'same_airport' };
  if (depart && !DATE.test(depart)) return { ok: false, error: 'bad_date' };
  if (ret && !DATE.test(ret)) return { ok: false, error: 'bad_date' };
  if (depart && ret && ret < depart) return { ok: false, error: 'return_before_depart' };
  if (month && !MONTH.test(month)) return { ok: false, error: 'bad_month' };
  return { ok: true, query: { from, to, depart, ret, month, direct: get('direct') === '1' } };
}

const API = 'https://api.travelpayouts.com/aviasales/v3/prices_for_dates';

// Build the Travelpayouts "prices_for_dates" URL. `departAt`/`returnAt` may be YYYY-MM or YYYY-MM-DD.
export function upstreamUrl({ from, to, departAt, returnAt, oneWay, direct, limit = 30, token, market }) {
  const u = new URL(API);
  u.searchParams.set('origin', from);
  if (to) u.searchParams.set('destination', to);
  if (departAt) u.searchParams.set('departure_at', departAt);
  if (returnAt) u.searchParams.set('return_at', returnAt);
  u.searchParams.set('one_way', oneWay ? 'true' : 'false');
  u.searchParams.set('direct', direct ? 'true' : 'false');
  u.searchParams.set('currency', 'krw');
  u.searchParams.set('sorting', 'price');
  u.searchParams.set('unique', 'false');
  u.searchParams.set('limit', String(limit));
  u.searchParams.set('page', '1');
  if (market) u.searchParams.set('market', market);
  if (token) u.searchParams.set('token', token);
  return u.toString();
}

export function bookingLink(link, marker) {
  if (typeof link !== 'string' || !/^\/(?![\/\\])/.test(link)) return '';
  const u = new URL(link, 'https://www.aviasales.com');
  if (u.origin !== 'https://www.aviasales.com') return '';
  if (marker) u.searchParams.set('marker', marker);
  return u.toString();
}

const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : null);

// Turn one upstream ticket into the shape the page uses. Unknown fields are dropped.
export function normalizeTicket(t, marker) {
  if (!t || num(t.price) == null) return null;
  return {
    price: Math.round(num(t.price)),
    airline: typeof t.airline === 'string' ? t.airline : '',
    flight: t.flight_number != null ? String(t.flight_number) : '',
    from: t.origin_airport || t.origin || '',
    to: t.destination_airport || t.destination || '',
    departAt: t.departure_at || '',
    returnAt: t.return_at || '',
    transfers: num(t.transfers) ?? 0,
    returnTransfers: num(t.return_transfers) ?? 0,
    durationTo: num(t.duration_to) ?? num(t.duration) ?? null,
    durationBack: num(t.duration_back) ?? null,
    link: bookingLink(t.link, marker),
  };
}

export function normalizeTickets(body, marker) {
  const list = Array.isArray(body?.data) ? body.data : body?.data && typeof body.data === 'object' ? Object.values(body.data) : [];
  return list.map((t) => normalizeTicket(t, marker)).filter(Boolean).sort((a, b) => a.price - b.price);
}

// Cheapest ticket per departure date: { 'YYYY-MM-DD': ticket }.
export function cheapestByDay(tickets) {
  const out = {};
  for (const t of tickets) {
    const day = t.departAt.slice(0, 10);
    if (!DATE.test(day)) continue;
    if (!out[day] || t.price < out[day].price) out[day] = t;
  }
  return out;
}

const compact = (d) => d.replaceAll('-', '');

// Links that open the same search on other sites. Always available, even without an API token.
export function compareLinks({ from, to, depart, ret }) {
  if (!IATA.test(from) || !IATA.test(to) || !DATE.test(depart)) return [];
  const yymmdd = (d) => compact(d).slice(2);
  const domestic = airport(from).country === 'KR' && airport(to).country === 'KR';
  const naver = `https://flight.naver.com/flights/${domestic ? 'domestic' : 'international'}/${from}-${to}-${compact(depart)}`
    + (ret ? `/${to}-${from}-${compact(ret)}` : '') + '?adult=1&fareType=Y';
  const sky = `https://www.skyscanner.co.kr/transport/flights/${from.toLowerCase()}/${to.toLowerCase()}/${yymmdd(depart)}/`
    + (ret ? `${yymmdd(ret)}/` : '') + '?adultsv2=1&cabinclass=economy';
  const gq = `Flights from ${from} to ${to} on ${depart}` + (ret ? ` through ${ret}` : ' one way');
  const google = `https://www.google.com/travel/flights?hl=ko&curr=KRW&q=${encodeURIComponent(gq)}`;
  const kayak = `https://www.kayak.co.kr/flights/${from}-${to}/${depart}` + (ret ? `/${ret}` : '') + '?sort=price_a';
  return [
    { name: '네이버 항공권', url: naver },
    { name: '스카이스캐너', url: sky },
    { name: '구글 항공편', url: google },
    { name: '카약', url: kayak },
  ];
}

export const formatKRW = (n) => `${Math.round(n).toLocaleString('ko-KR')}원`;

export function formatDuration(min) {
  if (min == null) return '';
  const h = Math.floor(min / 60), m = min % 60;
  return h ? `${h}시간${m ? ` ${m}분` : ''}` : `${m}분`;
}

export const addDays = (date, days) => {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};
