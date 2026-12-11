# fly/ — 항공권 레이더 (fly.mesisi.net)

출발지·도착지를 넣으면 **한 달 동안 날짜별 최저가를 달력으로** 보여 주고, 그 날짜의 항공권 목록과 네이버 항공권·스카이스캐너·구글 항공편·카약 비교 링크를 함께 보여 주는 사이트입니다. 홈에는 인천 출발 편도 특가가 나옵니다.

Cloudflare Pages(정적 파일 `public/` + `/api` 함수)로 배포합니다. 빌드 단계와 의존성은 없습니다.

## 가격 데이터

[Travelpayouts](https://www.travelpayouts.com/)의 Aviasales Data API(`/aviasales/v3/prices_for_dates`)를 씁니다. 무료이고, 예약이 생기면 제휴 수수료를 받습니다.

- 값은 **최근 48시간 사이 다른 이용자 검색에서 발견된 캐시 요금**입니다. 실시간 좌석 조회가 아니어서 인기 없는 노선·날짜는 비어 있을 수 있고, 실제 결제 가격과 다를 수 있습니다. 화면 하단에 이 점을 안내합니다.
- 토큰이 없으면 API가 `503 not_configured`를 돌려주고, 화면은 안내 문구와 비교 사이트 링크만 보여 줍니다.
- 토큰은 서버(함수)에서만 쓰고 브라우저로 내려보내지 않습니다. 응답은 엣지에 캐시합니다(항공권 30분, 달력 1시간, 특가 3시간).

## 연결 순서

1. travelpayouts.com에 가입하고 **Aviasales** 프로그램에 참여합니다.
2. 프로필의 API 토큰을 GitHub 저장소 Settings → Secrets and variables → Actions → **Secrets**에 `TRAVELPAYOUTS_TOKEN`으로 등록합니다. 배포할 때 Pages 프로젝트 비밀 값으로 옮겨집니다.
3. (선택) 제휴 수익을 받으려면 Cloudflare Pages → `fare-radar` → Settings → Variables에 `TP_MARKER`(파트너 ID)를 넣습니다. 예약 링크에 `marker=`가 붙습니다. `TP_MARKET`(예: `kr`)은 데이터 시장을 지정할 때만 씁니다.
4. `CLOUDFLARE_API_TOKEN`(Pages 편집 권한)은 play 사이트와 같은 비밀 값을 씁니다. `main`에 병합되면 `.github/workflows/fly.yml`이 테스트 → 브라우저 검사 → 배포를 합니다. 첫 배포 때 Pages 프로젝트 `fare-radar`를 만듭니다.
5. Cloudflare Pages → `fare-radar` → Custom domains에 `fly.mesisi.net`을 추가합니다.

## 명령

```bash
npm test            # 요금 처리·API 함수 테스트 (Node 22+)
npm run dev         # http://localhost:8788 — TRAVELPAYOUTS_TOKEN 환경 변수가 있으면 실제 데이터
npm run dev:sample  # 지어낸 예시 가격으로 화면만 확인
npm run qa          # 헤드리스 브라우저 검사 (playwright 필요), 스크린샷은 qa-out/
```

## 파일

| 파일 | 하는 일 |
| --- | --- |
| `public/index.html`, `app.js`, `style.css` | 화면 (검색, 달력, 항공권 목록, 비교 링크, 특가, 팁) |
| `public/lib/fares.mjs` | 브라우저·서버가 함께 쓰는 순수 함수: 공항·항공사 이름, 입력 검사, API 주소, 응답 정리, 비교 링크 |
| `lib/server.mjs` | `/api/tickets`, `/api/calendar`, `/api/deals` 처리와 엣지 캐시 |
| `functions/api/*.js` | Cloudflare Pages 라우트 (위 처리 함수 연결만) |
| `scripts/dev.mjs`, `sample.mjs`, `qa.mjs` | 로컬 미리보기, 예시 데이터, 브라우저 검사 |

## 다음에 해 볼 만한 것

- 가격 알림: 노선을 구독하면 목표가 이하일 때 메일로 알림 (D1 + Cron Trigger)
- 노선별 정적 페이지(`/icn-nrt/` 등)로 검색 유입 늘리기
- 영어판
