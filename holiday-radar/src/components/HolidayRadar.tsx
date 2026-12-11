'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { addDays, diffDays, koDate, timeOf } from '@/lib/dates';
import { sortItineraries, type SortKey } from '@/lib/itineraries';
import { lodgingFor } from '@/lib/lodging';
import { partyLabel } from '@/lib/party';
import {
  airlineName, CANDIDATES, DESTINATION_BY_CODE, destinationForAirport, OPEN_JAWS, ORIGINS, placeName,
} from '@/lib/places';
import type { BaggageMode, DataKind, Itinerary, Leg, Offer, OriginCode, SearchInput, SearchReport, SearchTask } from '@/lib/types';
import type { WeatherSummary } from '@/lib/weather';

interface Props {
  today: string;
  defaults: { start: string; deadline: string };
  initial: Record<string, string | undefined>;
}

const won = (n: number | null | undefined) => (n == null || !Number.isFinite(n) ? '—' : `₩${Math.round(n).toLocaleString('ko-KR')}`);
const money = (amount: number, currency: string) => (currency === 'KRW' ? won(amount) : `${currency} ${amount.toLocaleString('ko-KR')}`);
const dt = (local: string) => `${koDate(local.slice(0, 10))} ${timeOf(local)}`;
const fmtUtc = (iso: string | null) => (iso ? new Date(iso).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—');

export const KIND_LABEL: Record<DataKind, string> = {
  live: '실시간 견적',
  cache: '캐시(재사용)',
  calendar: '추정가',
  test: '테스트 데이터',
};

const STATUS_LABEL: Record<SearchTask['status'], string> = {
  pending: '대기', running: '조회 중', ok: '완료', empty: '결과 없음', timeout: '시간 초과', error: '오류',
  skipped_budget: '한도로 건너뜀', skipped_quota: '중단(한도·인증)',
};

const BAGGAGE_LABEL: Record<Offer['baggage'], { text: string; tone: 'ok' | 'warn' | 'muted' }> = {
  included: { text: '위탁수하물 포함(공급자 확인)', tone: 'ok' },
  allowance_reported: { text: '위탁수하물 포함(운임에 표기)', tone: 'ok' },
  fee_estimated: { text: '수하물 추가요금 포함 예상가', tone: 'warn' },
  unknown: { text: '위탁수하물 미확인(별도 요금일 수 있음)', tone: 'muted' },
};

function Badge({ children, tone = 'muted' }: { children: React.ReactNode; tone?: 'ok' | 'warn' | 'muted' | 'info' | 'test' }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}

function legText(leg: Leg) {
  return leg.segments.map((s) => `${s.carrier}${s.flightNumber}`).join(' · ');
}

function LegRow({ title, leg }: { title: string; leg: Leg }) {
  const first = leg.segments[0], last = leg.segments[leg.segments.length - 1];
  const stops = leg.segments.length - 1;
  const airlines = [...new Set(leg.segments.map((s) => airlineName(s.carrier)))].join(', ');
  return (
    <div className="leg">
      <div className="leg-head"><span className="tag">{title}</span> <strong>{airlines}</strong> <span className="muted">{legText(leg)}</span></div>
      <div>
        {first.from} {dt(first.departLocal)} → {last.to} {dt(last.arriveLocal)} <span className="muted">(현지 시각)</span>
      </div>
      <div className="muted">
        {stops ? `경유 ${stops}회 (${leg.segments.slice(0, -1).map((s) => s.to).join(', ')})` : '직항'}
        {leg.durationMin ? ` · ${Math.floor(leg.durationMin / 60)}시간 ${leg.durationMin % 60}분` : ''}
      </div>
    </div>
  );
}

interface SellerState { loading: boolean; error?: string; data?: { options: { legs: number[]; links: { name: string; type: string; fareName: string | null; price: { amount: number; currency: string } | null; url: string }[] }[]; hiddenLinks: number; fetchedAt: string } }

function Sellers({ offer, label }: { offer: Offer; label: string }) {
  const [s, setS] = useState<SellerState | null>(null);
  if (!offer.bookingRef) return null;
  const load = async () => {
    setS({ loading: true });
    const res = await fetch('/api/sellers', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ref: offer.bookingRef }) });
    const body = await res.json().catch(() => ({}));
    setS(res.ok ? { loading: false, data: body } : { loading: false, error: body.error ?? '판매처를 불러오지 못했습니다.' });
  };
  return (
    <div className="sellers">
      {!s && <button type="button" className="ghost" onClick={load}>{label} 판매처·예약 링크 보기</button>}
      {s?.loading && <p className="muted">판매처 조회 중…</p>}
      {s?.error && <p className="warn-text">{s.error}</p>}
      {s?.data && (
        <div>
          {s.data.options.length === 0 && <p className="muted">공급자가 이 일정의 예약 링크를 주지 않았습니다.</p>}
          {s.data.options.map((o, i) => (
            <div key={i} className="seller-option">
              <div className="muted small">
                {s.data!.options.length > 1 ? `구매 ${i + 1}: ${o.legs.map((l) => (l === 0 ? '가는 편' : '오는 편')).join('+')}만 포함 — 분리 발권` : o.legs.length > 1 ? '가는 편·오는 편 한 번에 결제' : ''}
              </div>
              <ul>
                {o.links.map((l, j) => (
                  <li key={j}>
                    <a href={l.url} target="_blank" rel="noopener noreferrer">{l.name}</a>{' '}
                    <Badge tone={l.type === 'airline' ? 'ok' : 'muted'}>{l.type === 'airline' ? '항공사 공식' : '여행사'}</Badge>
                    {l.fareName ? <span className="muted"> {l.fareName}</span> : null}
                    {l.price ? <strong> {money(l.price.amount, l.price.currency)}</strong> : <span className="muted"> 가격은 판매처에서 확인</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {s.data.hiddenLinks > 0 && <p className="muted small">예약 페이지가 아닌 링크 {s.data.hiddenLinks}개는 숨겼습니다.</p>}
          <p className="muted small">판매처 조회 {fmtUtc(s.data.fetchedAt)} · 결제 직전 가격과 수하물 조건을 다시 확인하세요.</p>
        </div>
      )}
    </div>
  );
}

function ItineraryCard({ it, input }: { it: Itinerary; input: SearchInput }) {
  const o = it.best;
  const tripLabel = it.tripType === 'round' ? '왕복' : it.tripType === 'openjaw' ? '인아웃 다름' : '분리 발권(편도 2장)';
  const bag = BAGGAGE_LABEL[o.baggage];
  const dest = destinationForAirport(it.inCity);
  const lodging = dest ? lodgingFor(dest, it.stay.checkIn, it.stay.checkOut, input.adults, input.childAges) : null;
  const [open, setOpen] = useState(false);
  return (
    <li className="card itin" data-testid="itinerary" data-airlines={it.airlines.join(',')} data-nights={it.stay.nights} data-korea-arrival={it.koreaArrivalDate} data-baggage={o.baggage} data-kind={o.kind} data-direct={String(it.direct)}>
      <div className="itin-top">
        <div>
          <div className="city">{placeName(it.inCity)}{it.outCity !== it.inCity && destinationForAirport(it.outCity)?.code !== dest?.code ? ` 인 · ${placeName(it.outCity)} 아웃` : ''}</div>
          <div className="badges">
            <Badge tone="info">{tripLabel}</Badge>
            <Badge tone={o.kind === 'test' ? 'test' : o.kind === 'live' ? 'ok' : 'muted'}>{KIND_LABEL[o.kind]}</Badge>
            {it.direct ? <Badge tone="ok">직항</Badge> : <Badge>경유 {it.stops}회</Badge>}
          </div>
        </div>
        <div className="price-box">
          <div className="price">{won(o.priceKRW)}</div>
          <div className="muted small">{partyLabel(input.adults, input.childAges)} 합계 · 세금 포함</div>
          {o.price.currency !== 'KRW' && <div className="muted small">{money(o.price.amount, o.price.currency)} · {o.fxNote}</div>}
          {o.price.status === 'unverified' && <div className="warn-text small">공급자 미확인 가격</div>}
        </div>
      </div>

      {it.usualPrice ? (
        <p className={it.usualPrice.percentBelow > 0 ? 'ok-text' : 'muted'}>
          비연휴 같은 조건 표본 {it.usualPrice.samples}개 중앙값 {won(it.usualPrice.medianKRW)} 대비 {it.usualPrice.percentBelow > 0 ? `${it.usualPrice.percentBelow}% 저렴` : `${-it.usualPrice.percentBelow}% 비쌈`}
        </p>
      ) : null}

      <LegRow title="가는 편" leg={o.legs[0]} />
      <LegRow title="오는 편" leg={o.legs[1]} />
      <p className="arrive"><strong>한국 도착 {dt(it.koreaArrivalLocal)}</strong> <span className="muted">(마감 {koDate(input.koreaArrivalDeadline)})</span></p>

      <div className="stay">
        <strong>숙박 {it.stay.nights}박</strong> · 체크인 {koDate(it.stay.checkIn)} · 체크아웃 {koDate(it.stay.checkOut)}
        {it.stay.flags.map((f) => (
          <div key={f.code} className={f.extraNightCost ? 'warn-text small' : 'muted small'}>{f.extraNightCost ? '⚠ ' : ''}{f.message}</div>
        ))}
      </div>

      <p><Badge tone={bag.tone}>{bag.text}</Badge>{o.checkedBagsReported ? <span className="muted small"> 1인 {o.checkedBagsReported}개 표기</span> : null}</p>
      {it.separateTicketWarning && <p className="warn-text small">{it.separateTicketWarning}</p>}

      {it.ground && (
        <div className="ground">
          <strong>도시 간 이동(항공권과 별도)</strong>: {it.ground.mode} {it.ground.from}→{it.ground.to}<br />
          가족 {money(it.ground.familyTotal.amount, it.ground.familyTotal.currency)}{it.ground.familyTotalKRW ? ` (≈${won(it.ground.familyTotalKRW)})` : ''} <span className="muted small">({it.ground.familyTotal.note})</span>
          <div className="muted small">{it.ground.childRule} 출처: <a href={it.ground.sourceUrl} target="_blank" rel="noopener noreferrer">{it.ground.sourceName}</a> ({it.ground.checkedOn} 확인)</div>
        </div>
      )}

      <div className="lodging">
        <strong>숙소</strong> <Badge>숙소 가격 미확인</Badge>{' '}
        {lodging?.links.map((l) => <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer" className="small">{l.name}에서 {koDate(it.stay.checkIn)}~{koDate(it.stay.checkOut)} 검색</a>).reduce<React.ReactNode[]>((a, x, i) => (i ? [...a, ' · ', x] : [x]), [])}
      </div>

      {o.parts ? o.parts.map((p, i) => <Sellers key={p.key} offer={p} label={i === 0 ? '가는 편' : '오는 편'} />) : <Sellers offer={o} label="" />}

      {it.variants.length > 1 && (
        <div>
          <button type="button" className="link" onClick={() => setOpen(!open)}>같은 항공편의 다른 조건 {it.variants.length - 1}개 {open ? '접기' : '보기'}</button>
          {open && (
            <ul className="variants">
              {it.variants.slice(1).map((v) => (
                <li key={v.key}>{won(v.priceKRW)} · {BAGGAGE_LABEL[v.baggage].text} · {KIND_LABEL[v.kind]}</li>
              ))}
            </ul>
          )}
        </div>
      )}
      <p className="muted small">조회 {fmtUtc(o.observedAt ?? o.fetchedAt)} · 공급자 {o.provider === 'fixture' ? '테스트' : 'Ignav'}</p>
    </li>
  );
}

function CityCard({ code, from, to }: { code: string; from: string; to: string }) {
  const d = DESTINATION_BY_CODE.get(code);
  const [w, setW] = useState<WeatherSummary | null>(null);
  useEffect(() => {
    if (!d) return;
    let alive = true;
    fetch(`/api/weather?dest=${d.code}&from=${from}&to=${to}`).then((r) => r.json()).then((x) => alive && setW(x)).catch(() => {});
    return () => { alive = false; };
  }, [d, from, to]);
  if (!d) return null;
  return (
    <li className="card city-card" data-testid="city-card">
      <div className="city">{d.city} <span className="muted small">{d.country}</span></div>
      <div className="small"><strong>가족이 할 일</strong>: {d.family.join(' · ')} <span className="muted">(출처: <a href={d.familySource.url} target="_blank" rel="noopener noreferrer">{d.familySource.name}</a>)</span></div>
      <div className="small">
        <strong>대표 식비</strong>: {d.food ? <>{d.food.item} {d.food.price} <span className="muted">(출처: <a href={d.food.source.url} target="_blank" rel="noopener noreferrer">{d.food.source.name}</a>, {d.food.asOf})</span></> : <span className="muted">출처가 확인된 값이 없어 표시하지 않습니다.</span>}
      </div>
      <div className="small">
        <strong>날씨 평년값</strong> ({koDate(from)}~{koDate(to)}):{' '}
        {w?.normals ? <>최고 {w.normals.tmax}° / 최저 {w.normals.tmin}°, 비 온 날 {w.normals.rainyDayShare}% <span className="muted">({w.normals.source} {w.normals.years} 같은 날짜 평균)</span></> : <span className="muted">{w ? '불러오지 못함' : '불러오는 중'}</span>}
      </div>
      <div className="small">
        <strong>실제 예보</strong>:{' '}
        {w?.forecast?.days.length ? (
          <>{w.forecast.days.slice(0, 5).map((x) => `${koDate(x.date)} ${Math.round(x.tmax)}°/${Math.round(x.tmin)}°${x.precipMm >= 1 ? ` 비 ${Math.round(x.precipMm)}mm` : ''}`).join(' · ')} <span className="muted">({w.forecast.source}, {fmtUtc(w.forecast.fetchedAt)} 조회)</span></>
        ) : <span className="muted">{w?.forecastNote || '없음'}</span>}
        {w?.forecast && w.forecastNote ? <span className="muted"> {w.forecastNote}</span> : null}
      </div>
    </li>
  );
}

export default function HolidayRadar({ today, defaults, initial }: Props) {
  const [origin, setOrigin] = useState<OriginCode>((ORIGINS.find((o) => o.code === initial.origin)?.code) ?? 'PUS');
  const [start, setStart] = useState(initial.start ?? defaults.start);
  const [deadline, setDeadline] = useState(initial.deadline ?? defaults.deadline);
  const [minNights, setMinNights] = useState(Number(initial.nights) || 5);
  const [preferLong, setPreferLong] = useState(initial.long !== '0');
  const [dests, setDests] = useState<string[]>(initial.dest ? initial.dest.split(',') : []);
  const [openJaws, setOpenJaws] = useState<string[]>(initial.oj ? initial.oj.split(',') : []);
  const [adults, setAdults] = useState(Number(initial.adults) || 2);
  const [childAges, setChildAges] = useState<number[]>(initial.kids !== undefined ? initial.kids.split(',').filter(Boolean).map(Number) : [8]);
  const [directOnly, setDirectOnly] = useState(initial.direct === '1');
  const [baggage, setBaggage] = useState<BaggageMode>((initial.bag as BaggageMode) || 'any');
  const [report, setReport] = useState<SearchReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sort, setSort] = useState<SortKey>('flight');
  const [showTasks, setShowTasks] = useState(false);
  const [cityFilter, setCityFilter] = useState<string>('all');
  const [shown, setShown] = useState(20);
  const poll = useRef<number | null>(null);

  useEffect(() => () => { if (poll.current) window.clearTimeout(poll.current); }, []);

  const candidates = CANDIDATES[origin];
  const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (poll.current) window.clearTimeout(poll.current);
    const input = {
      origin, earliestDeparture: start, koreaArrivalDeadline: deadline, minNights, preferLongStay: preferLong,
      destinations: dests.filter((d) => candidates.includes(d)), openJaws, adults, childAges, directOnly, baggage,
    };
    const qs = new URLSearchParams({ origin, start, deadline, nights: String(minNights), long: preferLong ? '1' : '0', adults: String(adults), kids: childAges.join(','), bag: baggage, ...(directOnly ? { direct: '1' } : {}), ...(dests.length ? { dest: dests.join(',') } : {}), ...(openJaws.length ? { oj: openJaws.join(',') } : {}) });
    window.history.replaceState(null, '', `?${qs}`);
    setReport(null);
    setCityFilter('all');
    setShown(20);
    const res = await fetch('/api/search', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(input) });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) { setError(body.error ?? '검색을 시작하지 못했습니다.'); return; }
    const tick = async () => {
      const r = await fetch(`/api/search/${body.id}`);
      const rep = (await r.json()) as SearchReport & { error?: string };
      if (!r.ok) { setError(rep.error ?? '결과를 불러오지 못했습니다.'); return; }
      setReport(rep);
      if (rep.status === 'running') poll.current = window.setTimeout(tick, 1200);
    };
    tick();
  }

  const groupOf = (it: Itinerary) => (it.tripType === 'round' ? destinationForAirport(it.inCity)?.code ?? it.inCity : 'openjaw');
  const sorted = useMemo(() => (report ? sortItineraries(report.itineraries, sort).filter((it) => cityFilter === 'all' || groupOf(it) === cityFilter) : []), [report, sort, cityFilter]);
  const cityGroups = useMemo(() => {
    if (!report) return [];
    const m = new Map<string, { best: Itinerary; count: number }>();
    for (const it of sortItineraries(report.itineraries, 'flight')) {
      const k = groupOf(it);
      const cur = m.get(k);
      if (cur) cur.count++;
      else m.set(k, { best: it, count: 1 });
    }
    return [...m.entries()];
  }, [report]);
  const done = report?.tasks.filter((t) => !['pending', 'running'].includes(t.status)).length ?? 0;
  const resultCities = useMemo(() => {
    if (!report) return [];
    const seen = new Map<string, { from: string; to: string }>();
    for (const it of sortItineraries(report.itineraries, 'flight')) {
      const code = destinationForAirport(it.inCity)?.code;
      if (code && !seen.has(code)) seen.set(code, { from: it.stay.checkIn, to: it.stay.checkOut });
    }
    return [...seen.entries()];
  }, [report]);
  const calendarBest = useMemo(() => {
    if (!report) return [];
    const m = new Map<string, (typeof report.calendar)[number]>();
    for (const p of report.calendar) if (p.priceKRW != null && (!m.has(p.destination) || p.priceKRW < m.get(p.destination)!.priceKRW!)) m.set(p.destination, p);
    return [...m.values()].sort((a, b) => a.priceKRW! - b.priceKRW!);
  }, [report]);

  return (
    <main className="wrap">
      <header className="site">
        <h1>휴가 레이더</h1>
        <p className="muted">한국 출발 가족 해외여행: 휴가 기간 안에서 실제 항공권을 한국 도착일과 실제 숙박일수로 비교합니다. 예약·결제는 판매처에서 합니다.</p>
      </header>

      <form className="card form" onSubmit={submit} aria-label="검색 조건">
        <fieldset>
          <legend>출발 공항</legend>
          <div className="seg">
            {ORIGINS.map((o) => (
              <label key={o.code} className={origin === o.code ? 'on' : ''}>
                <input type="radio" name="origin" value={o.code} checked={origin === o.code} onChange={() => setOrigin(o.code)} /> {o.name}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid2">
          <label>출국 가능 시작일<input type="date" name="start" value={start} min={today} onChange={(e) => setStart(e.target.value)} required /></label>
          <label>한국 도착 마감일<input type="date" name="deadline" value={deadline} min={start} onChange={(e) => setDeadline(e.target.value)} required /></label>
          <label>최소 숙박(박)<input type="number" name="minNights" min={1} max={30} value={minNights} onChange={(e) => setMinNights(Number(e.target.value))} required /></label>
          <label className="check"><input type="checkbox" name="preferLong" checked={preferLong} onChange={(e) => setPreferLong(e.target.checked)} /> 긴 일정 우선</label>
        </div>
        <p className="muted small">휴가 {Math.max(0, diffDays(start, deadline))}일 · 귀국은 한국 시간 도착일로 판단합니다.</p>

        <fieldset>
          <legend>목적지 <span className="muted small">(안 고르면 전체 후보)</span></legend>
          <div className="chips">
            <button type="button" className={dests.length === 0 ? 'chip on' : 'chip'} onClick={() => setDests([])}>전체</button>
            {candidates.map((c) => (
              <button type="button" key={c} className={dests.includes(c) ? 'chip on' : 'chip'} aria-pressed={dests.includes(c)} onClick={() => setDests(toggle(dests, c))}>{DESTINATION_BY_CODE.get(c)?.city ?? c}</button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>인아웃 다른 일정 <span className="muted small">(선택)</span></legend>
          <div className="chips">
            {OPEN_JAWS.map((o) => (
              <button type="button" key={o.id} className={openJaws.includes(o.id) ? 'chip on' : 'chip'} aria-pressed={openJaws.includes(o.id)} onClick={() => setOpenJaws(toggle(openJaws, o.id))}>{o.label}</button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>인원</legend>
          <div className="grid2">
            <label>성인<input type="number" name="adults" min={1} max={9} value={adults} onChange={(e) => setAdults(Number(e.target.value))} /></label>
            <label>아동 수<input type="number" name="children" min={0} max={8} value={childAges.length} onChange={(e) => { const n = Math.max(0, Math.min(8, Number(e.target.value))); setChildAges((a) => Array.from({ length: n }, (_, i) => a[i] ?? 8)); }} /></label>
          </div>
          {childAges.length > 0 && (
            <div className="chips">
              {childAges.map((age, i) => (
                <label key={i} className="age">아동 {i + 1} 나이
                  <select name={`age${i}`} value={age} onChange={(e) => setChildAges(childAges.map((x, j) => (j === i ? Number(e.target.value) : x)))}>
                    {Array.from({ length: 18 }, (_, k) => <option key={k} value={k}>{k}세</option>)}
                  </select>
                </label>
              ))}
            </div>
          )}
          <p className="muted small">항공 요금 기준: 2세 미만 유아(좌석 없음), 2~11세 아동, 12세 이상 성인.</p>
        </fieldset>

        <div className="grid2">
          <label className="check"><input type="checkbox" name="directOnly" checked={directOnly} onChange={(e) => setDirectOnly(e.target.checked)} /> 직항만 보기</label>
          <label>위탁수하물
            <select name="baggage" value={baggage} onChange={(e) => setBaggage(e.target.value as BaggageMode)}>
              <option value="any">상관없음</option>
              <option value="with_checked">1인 1개 필요(수하물 요금 포함 비교)</option>
              <option value="included_only">수하물 포함된 표만</option>
            </select>
          </label>
        </div>
        <button type="submit" className="primary">실제 항공권 찾기</button>
        {error && <p className="warn-text" role="alert">{error}</p>}
      </form>

      {report && (
        <section className="status card" aria-live="polite" data-testid="status" data-status={report.status}>
          <div className="row">
            <strong>{report.status === 'running' ? '검색 중…' : report.status === 'done' ? '검색 완료' : '검색 실패'}</strong>
            <span className="muted small">공급자: {report.provider.label} · 호출 {report.requestsUsed}/{report.requestBudget} · 작업 {done}/{report.tasks.length}</span>
          </div>
          {report.provider.kind === 'test' && <p className="test-banner">테스트 데이터입니다. 지어낸 요금이며 실제 항공권이 아닙니다.</p>}
          {report.notices.map((n, i) => <p key={i} className="warn-text small">{n}</p>)}
          <p className="small">
            검색한 도시: {report.destinationsConsidered.map((c) => DESTINATION_BY_CODE.get(c)?.city ?? c).join(', ') || '없음'}
            {report.destinationsSkipped.length ? <> · <span className="muted">미검색: {report.destinationsSkipped.map((c) => DESTINATION_BY_CODE.get(c)?.city ?? c).join(', ')}</span></> : null}
          </p>
          {(report.excluded.deadline + report.excluded.minNights + report.excluded.baggage + report.excluded.direct) > 0 && (
            <p className="muted small" data-testid="excluded">
              조건 밖이라 뺀 항공편: 한국 도착 마감 초과 {report.excluded.deadline} · 숙박 {report.input.minNights}박 미만 {report.excluded.minNights} · 수하물 조건 {report.excluded.baggage} · 직항 아님 {report.excluded.direct}
            </p>
          )}
          <button type="button" className="link" onClick={() => setShowTasks(!showTasks)}>조회한 노선·날짜와 누락 {showTasks ? '접기' : '보기'}</button>
          {showTasks && (
            <table className="tasks">
              <thead><tr><th>단계</th><th>노선</th><th>날짜</th><th>상태</th></tr></thead>
              <tbody>
                {report.tasks.map((t) => (
                  <tr key={t.id} className={`st-${t.status}`}>
                    <td className="nowrap">{t.stage === 'explore' ? '탐색' : t.stage === 'exact' ? '재조회' : t.stage === 'openjaw' ? '인아웃' : '편도'}</td>
                    <td>{t.label}<div className="muted small">{t.route}</div></td>
                    <td>{t.dates}</td>
                    <td>{STATUS_LABEL[t.status]}{t.offers ? ` · ${t.offers}건` : ''}{t.kind ? ` · ${KIND_LABEL[t.kind]}` : ''}{t.detail ? <div className="muted small">{t.detail}</div> : null}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      )}

      {report && (
        <section>
          <div className="row">
            <h2>항공권 {report.itineraries.length}개</h2>
            <div className="tabs" role="tablist">
              {([['flight', '항공권 순'], ['total', '항공+숙소 합계 순'], ['nights', '숙박 긴 순']] as [SortKey, string][]).map(([k, label]) => (
                <button key={k} type="button" role="tab" aria-selected={sort === k} className={sort === k ? 'on' : ''} onClick={() => setSort(k)}>{label}</button>
              ))}
            </div>
          </div>
          {cityGroups.length > 0 && (
            <table className="summary" data-testid="city-summary">
              <thead><tr><th>도시</th><th>최저 항공권(가족 합계)</th><th>숙박</th></tr></thead>
              <tbody>
                {cityGroups.map(([k, g]) => (
                  <tr key={k}>
                    <td>{k === 'openjaw' ? '인아웃·분리 발권' : DESTINATION_BY_CODE.get(k)?.city ?? k}</td>
                    <td>{won(g.best.best.priceKRW)} <span className="muted small">{g.best.airlines.map(airlineName).join('+')}</span></td>
                    <td>{g.best.stay.nights}박</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <div className="chips" role="group" aria-label="도시로 거르기">
            <button type="button" className={cityFilter === 'all' ? 'chip on' : 'chip'} onClick={() => { setCityFilter('all'); setShown(20); }}>전체 {report.itineraries.length}</button>
            {cityGroups.map(([k, g]) => (
              <button type="button" key={k} className={cityFilter === k ? 'chip on' : 'chip'} onClick={() => { setCityFilter(k); setShown(20); }}>
                {k === 'openjaw' ? '인아웃·분리 발권' : DESTINATION_BY_CODE.get(k)?.city ?? k} {g.count}
              </button>
            ))}
          </div>
          {sort === 'total' && <p className="muted" data-testid="total-note">숙소 가격 API가 연결되지 않아 숙소 포함 총액을 알 수 없습니다. 추정 숙박비를 섞지 않으려고 합계 순위는 만들지 않았습니다. 각 항공권의 숙소 검색 링크로 실제 날짜 가격을 확인하세요.</p>}
          <ul className="list">
            {sorted.slice(0, shown).map((it) => <ItineraryCard key={it.id} it={it} input={report.input} />)}
          </ul>
          {sorted.length > shown && <button type="button" className="ghost more" onClick={() => setShown(shown + 20)}>{Math.min(20, sorted.length - shown)}개 더 보기 ({shown}/{sorted.length})</button>}
        </section>
      )}

      {report && calendarBest.length > 0 && (
        <section>
          <h2>탐색 단계 추정가 <Badge>추정가</Badge></h2>
          <p className="muted small">날짜별 최저가 달력(공급자 추정, 예약 가능한 특정 항공편 아님)으로 유력한 도시와 날짜를 골랐습니다.</p>
          <ul className="estimates">
            {calendarBest.map((p) => (
              <li key={p.destination}>{DESTINATION_BY_CODE.get(p.destination)?.city ?? p.destination}: {won(p.priceKRW)} <span className="muted small">{koDate(p.departureDate)}~{koDate(p.returnDate)}</span></li>
            ))}
          </ul>
        </section>
      )}

      {resultCities.length > 0 && (
        <section>
          <h2>도시 비교</h2>
          <ul className="list cities">
            {resultCities.map(([code, r]) => <CityCard key={code} code={code} from={r.from} to={addDays(r.to, 0)} />)}
          </ul>
        </section>
      )}

      <footer className="muted small">
        <p>항공권: Ignav 실시간 운임 API(공급자 조회 시각 표시). 가격은 수시로 바뀌며 판매처 결제 화면이 최종입니다. 날씨: Open-Meteo. 환율: 유럽중앙은행(Frankfurter).</p>
      </footer>
    </main>
  );
}
