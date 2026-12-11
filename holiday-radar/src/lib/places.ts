// Static reference data. Every fact a person might act on carries a source.
import type { OriginCode } from './types';

export interface Origin { code: OriginCode; name: string }
export const ORIGINS: Origin[] = [
  { code: 'PUS', name: '김해(부산)' },
  { code: 'TAE', name: '대구' },
  { code: 'ICN', name: '인천' },
  { code: 'GMP', name: '김포' },
];
export const KOREAN_AIRPORTS = new Set(['PUS', 'TAE', 'ICN', 'GMP', 'CJU', 'CJJ', 'MWX', 'YNY', 'USN', 'RSU', 'KWJ', 'KPO', 'HIN', 'WJU', 'KUV']);

export interface Sourced { name: string; url: string }
export interface FoodCost {
  item: string;
  price: string;
  source: Sourced;
  asOf: string;
}

export interface Destination {
  /** Code sent to the fare API: an airport, or a metro code where one city has several airports. */
  code: string;
  airports: string[];
  city: string;
  country: string;
  lat: number;
  lon: number;
  tz: string;
  /** Return flights to Korea are often overnight, landing the next morning. Used only to plan dates. */
  overnightReturn: boolean;
  family: string[];
  familySource: Sourced;
  food: FoodCost | null;
}

const NUMBEO_NOTE = 'Numbeo 「저렴한 식당 1인 식사」';

export const DESTINATIONS: Destination[] = [
  {
    code: 'FUK', airports: ['FUK'], city: '후쿠오카', country: '일본', lat: 33.59, lon: 130.4, tz: 'Asia/Tokyo', overnightReturn: false,
    family: ['마린월드 우미노나카미치 수족관', '오호리 공원 산책과 놀이터', '다자이후 텐만구(근교, 전철 30분대)'],
    familySource: { name: '후쿠오카시 공식 관광 안내', url: 'https://yokanavi.com/ko/' },
    food: { item: NUMBEO_NOTE, price: '¥1,100 (¥800~2,000)', source: { name: 'Numbeo 후쿠오카', url: 'https://www.numbeo.com/cost-of-living/in/Fukuoka' }, asOf: '2026-06' },
  },
  {
    code: 'OSA', airports: ['KIX', 'ITM'], city: '오사카', country: '일본', lat: 34.69, lon: 135.5, tz: 'Asia/Tokyo', overnightReturn: false,
    family: ['가이유칸 수족관', '유니버설 스튜디오 재팬', '오사카성 공원'],
    familySource: { name: '오사카 관광국 공식 안내', url: 'https://osaka-info.jp/ko/' },
    food: { item: NUMBEO_NOTE, price: '약 US$6.3', source: { name: 'Numbeo 도시별 가격', url: 'https://www.numbeo.com/cost-of-living/prices_by_city.jsp?itemId=1' }, asOf: '2026 조회' },
  },
  {
    code: 'TYO', airports: ['NRT', 'HND'], city: '도쿄', country: '일본', lat: 35.68, lon: 139.76, tz: 'Asia/Tokyo', overnightReturn: false,
    family: ['우에노 동물원', '일본과학미래관(오다이바)', '도쿄 디즈니 리조트(지바현 우라야스)'],
    familySource: { name: 'GO TOKYO 도쿄 공식 관광', url: 'https://www.gotokyo.org/kr/' },
    food: { item: NUMBEO_NOTE, price: '약 ¥1,200', source: { name: 'Numbeo 후쿠오카·도쿄 비교', url: 'https://www.numbeo.com/cost-of-living/compare_cities.jsp?country1=Japan&city1=Fukuoka&country2=Japan&city2=Tokyo' }, asOf: '2025 (오래된 값)' },
  },
  {
    code: 'OKA', airports: ['OKA'], city: '오키나와(나하)', country: '일본', lat: 26.21, lon: 127.68, tz: 'Asia/Tokyo', overnightReturn: false,
    family: ['추라우미 수족관(북부, 차로 2시간 안팎)', '슈리성 공원', '아메리칸 빌리지'],
    familySource: { name: '오키나와 관광 공식 사이트', url: 'https://visitokinawajapan.com/ko/' },
    food: null,
  },
  {
    code: 'CTS', airports: ['CTS'], city: '삿포로', country: '일본', lat: 43.06, lon: 141.35, tz: 'Asia/Tokyo', overnightReturn: false,
    family: ['모에레누마 공원(겨울엔 눈썰매)', '시로이 코이비토 파크', '오도리 공원 겨울 조명'],
    familySource: { name: '삿포로 공식 관광 안내', url: 'https://www.sapporo.travel/ko/' },
    food: null,
  },
  {
    code: 'KMJ', airports: ['KMJ'], city: '구마모토', country: '일본', lat: 32.8, lon: 130.71, tz: 'Asia/Tokyo', overnightReturn: false,
    family: ['구마모토성', '구마몬 스퀘어', '아소산(근교, 날씨 따라 출입 제한)'],
    familySource: { name: '구마모토현 공식 관광 안내', url: 'https://kumamoto.guide/ko/' },
    food: null,
  },
  {
    code: 'TPE', airports: ['TPE', 'TSA'], city: '타이베이', country: '대만', lat: 25.04, lon: 121.56, tz: 'Asia/Taipei', overnightReturn: true,
    family: ['타이베이 시립동물원', '국립고궁박물원', '단수이 노을과 강변'],
    familySource: { name: '타이베이 여행넷(시 공식)', url: 'https://www.travel.taipei/ko' },
    food: { item: NUMBEO_NOTE, price: 'NT$200', source: { name: 'Numbeo 후쿠오카·타이베이 비교', url: 'https://www.numbeo.com/cost-of-living/compare_cities.jsp?country1=Japan&city1=Fukuoka&country2=Taiwan&city2=Taipei' }, asOf: '2026 조회' },
  },
  {
    code: 'KHH', airports: ['KHH'], city: '가오슝', country: '대만', lat: 22.63, lon: 120.3, tz: 'Asia/Taipei', overnightReturn: true,
    family: ['보얼예술특구', '치진섬(페리)', '롄츠탄 용호탑'],
    familySource: { name: '가오슝 관광 공식 사이트', url: 'https://khh.travel/ko' },
    food: { item: NUMBEO_NOTE, price: '약 US$4.6', source: { name: 'Numbeo 도시 순위', url: 'https://www.numbeo.com/cost-of-living/city_price_rankings?itemId=1' }, asOf: '2026 조회' },
  },
  {
    code: 'HKG', airports: ['HKG'], city: '홍콩', country: '홍콩', lat: 22.3, lon: 114.17, tz: 'Asia/Hong_Kong', overnightReturn: true,
    family: ['홍콩 디즈니랜드', '오션파크', '빅토리아 피크 트램'],
    familySource: { name: '홍콩관광청', url: 'https://www.discoverhongkong.com/kr/' },
    food: null,
  },
  {
    code: 'DAD', airports: ['DAD'], city: '다낭', country: '베트남', lat: 16.05, lon: 108.2, tz: 'Asia/Ho_Chi_Minh', overnightReturn: true,
    family: ['바나힐', '미케 해변', '호이안 구시가(근교)'],
    familySource: { name: '다낭시 관광 공식 사이트', url: 'https://danangfantasticity.com/en' },
    food: null,
  },
  {
    code: 'BKK', airports: ['BKK', 'DMK'], city: '방콕', country: '태국', lat: 13.75, lon: 100.5, tz: 'Asia/Bangkok', overnightReturn: true,
    family: ['씨라이프 방콕 오션 월드', '왕궁과 왓 프라깨우', '짜뚜짝 주말시장'],
    familySource: { name: '태국관광청', url: 'https://www.tourismthailand.org/' },
    food: null,
  },
  {
    code: 'CEB', airports: ['CEB'], city: '세부', country: '필리핀', lat: 10.31, lon: 123.89, tz: 'Asia/Manila', overnightReturn: true,
    family: ['막탄섬 리조트 해변', '아일랜드 호핑', '산토니뇨 성당'],
    familySource: { name: '필리핀 관광부', url: 'https://philippines.travel/' },
    food: null,
  },
  {
    code: 'GUM', airports: ['GUM'], city: '괌', country: '미국령 괌', lat: 13.5, lon: 144.8, tz: 'Pacific/Guam', overnightReturn: true,
    family: ['투몬 해변 스노클링', '사랑의 절벽 전망대', '리티디안 해변(북부)'],
    familySource: { name: '괌정부관광청', url: 'https://www.visitguam.com/ko/' },
    food: null,
  },
];
export const DESTINATION_BY_CODE = new Map(DESTINATIONS.map((d) => [d.code, d]));

/** Find the destination a concrete airport belongs to. */
export function destinationForAirport(airport: string): Destination | undefined {
  return DESTINATION_BY_CODE.get(airport) ?? DESTINATIONS.find((d) => d.airports.includes(airport));
}

/**
 * Overseas candidates per Korean origin, most promising first. This is an edited shortlist used to keep
 * "anywhere" searches within the call budget; the fare search itself decides what actually flies.
 */
export const CANDIDATES: Record<OriginCode, string[]> = {
  PUS: ['FUK', 'OSA', 'TYO', 'TPE', 'OKA', 'DAD', 'CEB', 'BKK', 'HKG', 'KHH', 'CTS', 'GUM'],
  TAE: ['OSA', 'TYO', 'FUK', 'TPE', 'DAD', 'OKA', 'BKK', 'CEB', 'CTS', 'HKG'],
  ICN: ['TYO', 'OSA', 'FUK', 'TPE', 'OKA', 'DAD', 'HKG', 'BKK', 'CEB', 'KHH', 'CTS', 'KMJ', 'GUM'],
  GMP: ['TYO', 'OSA', 'TPE'],
};

export interface OpenJaw {
  id: string;
  inCity: string; // fly into
  outCity: string; // fly home from
  label: string;
  ground: {
    mode: string;
    from: string;
    to: string;
    adultFare: { amount: number; currency: string };
    /** Fare for one child of the given age, or null when no child rule is confirmed (charged as adult). */
    childFare: (age: number) => number | null;
    childRule: string;
    source: Sourced;
    checkedOn: string;
  };
}

const thsr = {
  mode: '대만 고속철도(THSR) 표준석 지정석',
  adultFare: { amount: 1490, currency: 'TWD' },
  childFare: () => null,
  childRule: '아동 할인 규정은 확인하지 못해 성인 요금으로 계산했습니다(상한).',
  source: { name: '2026 THSR 요금 안내(블로그). 공식 확인: thsrc.com.tw', url: 'https://www.thsrc.com.tw/' },
  checkedOn: '2026-12-11',
};
const kyushuShinkansen = {
  mode: '규슈 신칸센 자유석',
  adultFare: { amount: 5310, currency: 'JPY' },
  // JR Kyushu: 6–11 half fare (rounded down to 10 yen), 1–5 free without their own reserved seat, under 1 free.
  childFare: (age: number) => (age < 6 ? 0 : age < 12 ? Math.floor(5310 / 2 / 10) * 10 : 5310),
  childRule: 'JR규슈 기준 6~11세 반액, 5세 이하 무료(좌석 따로 안 쓸 때).',
  source: { name: 'Ekitan 구마모토–하카타 요금 / JR규슈 아동 요금 안내', url: 'https://www.jrkyushu.co.jp/english/guide/train_fares.html' },
  checkedOn: '2026-12-11',
};

export const OPEN_JAWS: OpenJaw[] = [
  { id: 'TPE-KHH', inCity: 'TPE', outCity: 'KHH', label: '타이베이 인 · 가오슝 아웃', ground: { ...thsr, from: '타이베이역', to: '줘잉역(가오슝)' } },
  { id: 'KHH-TPE', inCity: 'KHH', outCity: 'TPE', label: '가오슝 인 · 타이베이 아웃', ground: { ...thsr, from: '줘잉역(가오슝)', to: '타이베이역' } },
  { id: 'KMJ-FUK', inCity: 'KMJ', outCity: 'FUK', label: '구마모토 인 · 후쿠오카 아웃', ground: { ...kyushuShinkansen, from: '구마모토역', to: '하카타역' } },
  { id: 'FUK-KMJ', inCity: 'FUK', outCity: 'KMJ', label: '후쿠오카 인 · 구마모토 아웃', ground: { ...kyushuShinkansen, from: '하카타역', to: '구마모토역' } },
];

/** Korean peak travel windows. Prices departing inside these are not used as "usual price" samples. */
export const PEAK_WINDOWS: { from: string; to: string; name: string }[] = [
  { from: '2026-12-19', to: '2027-01-04', name: '연말연시' },
  { from: '2027-02-05', to: '2027-02-10', name: '설 연휴' },
  { from: '2027-07-20', to: '2027-08-20', name: '여름 성수기' },
  { from: '2027-09-13', to: '2027-09-17', name: '추석 연휴' },
  { from: '2027-12-18', to: '2028-01-03', name: '연말연시' },
];
export const isPeak = (date: string) => PEAK_WINDOWS.some((w) => date >= w.from && date <= w.to);

export const AIRLINES: Record<string, string> = {
  KE: '대한항공', OZ: '아시아나항공', '7C': '제주항공', LJ: '진에어', TW: '티웨이항공', BX: '에어부산',
  RS: '에어서울', ZE: '이스타항공', YP: '에어프레미아', RF: '에어로케이', JL: '일본항공', NH: '전일본공수',
  MM: '피치항공', GK: '제트스타 재팬', CX: '캐세이퍼시픽', UO: '홍콩익스프레스', CI: '중화항공', BR: '에바항공',
  IT: '타이거에어 타이완', JX: '스타럭스', VN: '베트남항공', VJ: '비엣젯항공', TG: '타이항공', SQ: '싱가포르항공',
  TR: '스쿠트', PR: '필리핀항공', '5J': '세부퍼시픽', Z2: '필리핀 에어아시아', UA: '유나이티드항공', MU: '중국동방항공',
  CA: '중국국제항공', CZ: '중국남방항공', HX: '홍콩항공', NX: '마카오항공', FD: '타이 에어아시아', XJ: '타이 에어아시아 X',
};
export const airlineName = (code: string) => AIRLINES[code] ?? code;

export function placeName(code: string): string {
  const d = destinationForAirport(code);
  if (d) return d.airports.length > 1 && d.code !== code ? `${d.city}(${code})` : d.city;
  const o = ORIGINS.find((x) => x.code === code);
  return o ? o.name : code;
}
