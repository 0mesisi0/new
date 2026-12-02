# Idea and spec: 2027 최저임금 월급 계산기 / 2027 Minimum Wage Pay Calculator

## Concepts scored

점수는 1–5점이며 항목은 처음 10초 안에 주는 가치, 독창성, 한국 검색·공유 수요, 단일 HTML 제작 난이도(쉬울수록 높음) 순입니다. 만점은 20점입니다.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 왁스 코팅 공 깨기 (누르면 금이 가고 조각이 떨어지는 촉감 토이) | cool | 5/2/3/5 = 15 | 뽁뽁이, 살얼음, 말랑이(대기 중)와 촉감 토이 결이 겹쳐요. 보류 |
| 벤 다이어그램 어림 퍼즐 (원을 끌어 공개 통계 비율 맞히기) | learn | 3/4/2/3 = 12 | 출처를 확인한 통계를 충분히 모으기 어렵고 국내 수요도 약해요 |
| **2027 최저임금 월급 계산기** | **tools** | **4/3/5/5 = 17** | **선정.** 1월 1일 적용 전 12월 검색 수요가 커요. 확정 수치이고 오프라인으로 계산할 수 있어요 |

## Meta

- slug `minimum-wage-2027`, category `tools`, kind `tool`, aspect `3/4`, date `2026-12-03`
- tags: ko `최저임금`, `주휴수당`, `월급계산기`; en `minimum-wage`, `salary`, `korea`
- title: ko `2027 최저임금 월급 계산기 · 주휴수당 포함`; en `2027 Minimum Wage Pay Calculator`
- desc ko: 2027년 최저시급 10,700원 기준으로 하루 근무시간과 주 근무일만 넣으면 주휴수당을 포함한 월급, 주급, 연봉과 2026년 대비 인상액을 바로 보여 줘요.
- desc en: Enter daily hours and workdays to see your monthly, weekly and yearly pay at Korea's 2027 minimum wage of 10,700 won, holiday pay included, compared with 2026.
- howto ko: 연도를 고르고 하루 근무시간과 주 근무일을 정하세요. 시급을 바꾸면 내 시급이 최저임금 이상인지도 확인해 줘요. 결과는 '텍스트 복사'로 공유할 수 있어요.
- howto en: Pick a year, then set hours per day and days per week. Change the hourly wage to check it against the minimum. Use "Copy text" to share the result.
- about ko: 2027년 최저임금은 시간급 10,700원(월 209시간 기준 2,236,300원)이고, 2026년 10,320원보다 3.7% 올랐어요(고용노동부 고시). 실수령액은 4대보험 근로자 부담분만 뺀 추정치예요. 소득세, 비과세 수당, 연장·야간·휴일 수당과 수습 감액은 넣지 않았어요. 입력한 값은 이 기기 밖으로 나가지 않아요.
- about en: Korea's 2027 minimum wage is 10,700 won an hour (2,236,300 won a month at 209 hours), up 3.7% from 10,320 won in 2026 (Ministry of Employment and Labor notice). Take-home pay is an estimate that only subtracts the employee's share of the four social insurances. Income tax, tax-free allowances, overtime, night and holiday premiums and probation rates are not included. Your inputs never leave this device.

## Pitch

깔끔한 계산기 화면 하나로 구성해요. 첫 화면에는 기본값(2027년, 하루 8시간, 주 5일)이 들어가 있어서 바로 큰 숫자 "월 2,236,300원"이 보여요. 스테퍼로 시간이나 요일을 바꾸면 숫자가 굴러가듯 갱신되고, "2026년보다 +79,420원/월" 배지가 함께 바뀌어요. 아르바이트생, 사장님, 부모님 모두 10초 안에 "그래서 내 월급 얼마?"에 대한 답을 얻을 수 있어요.

## Flow

1. **단일 화면 (CALC)**
   - 상단: 제목과 연도 세그먼트 [2027 | 2026]. 기본값은 2027이에요.
   - 입력 카드:
     - 시급 입력(숫자, 원)과 "최저시급으로" 칩. 칩을 누르면 선택한 연도의 최저시급으로 되돌려요.
     - 하루 근무시간 스테퍼: 0.5–12, 0.5 단위, 기본 8
     - 주 근무일 스테퍼: 1–7, 기본 5
     - 주휴수당 토글: 주 15시간 이상이면 자동으로 켜지고, 사용자가 끌 수 있어요(결근 등). 주 15시간 미만이면 비활성화하고 사유를 표시해요.
   - 결과 카드:
     - 큰 숫자: 월급(세전)
     - 배지: 2026 대비 증감(2027 선택 시), 또는 2027에 받게 될 금액 미리보기(2026 선택 시)
     - 행: 주급, 일급, 연봉(월급×12), 월 환산 시간
     - 접이식 "실수령액 추정" 섹션: 국민연금, 건강보험, 장기요양, 고용보험 공제 내역과 추정 실수령액
     - 계산식 한 줄: "(주 40h + 주휴 8h) × 365 ÷ 7 ÷ 12 ≈ 209h"
   - 하단 버튼: [텍스트 복사] [초기화]
2. 입력이 바뀔 때마다 즉시 다시 계산해요. 큰 숫자는 250 ms 동안 카운트 애니메이션(ease-out)을 보여 줘요. 계산 버튼은 없어요.

## Calculation

모든 상수는 스크립트 최상단 `RATES` 객체 하나에 출처 주석과 함께 둬요.

```
MIN_WAGE = { 2026: 10320, 2027: 10700 }   // 고용노동부 고시 (2027: 2026-08-05 고시)
INS = {
  2026: { pension: 0.0475, health: 0.03595, ltcOfHealth: 0.9448/7.19, employ: 0.009 },
  2027: { pension: 0.05,   health: 0.03595, ltcOfHealth: 0.9448/7.19, employ: 0.009 }
}
// 2027 국민연금 5%는 2025년 개정법의 연 0.5%p 인상 일정을 따른 값이에요.
// 2027 건강보험·장기요양 요율은 빌드 시점에 확인하고, 확인하지 못하면 2026 요율을 그대로 쓰고 note를 표시해요.
```

- W(주 소정근로시간) = 하루시간 × 주일수. 40을 넘으면 40으로 자르고 `capNote`를 표시해요.
- J(주휴시간) = 토글이 켜져 있고 W ≥ 15이면 min(W, 40) ÷ 40 × 8, 아니면 0이에요.
- 월 환산 시간 H = round((W + J) × 365 ÷ 7 ÷ 12). 주 40시간이면 209가 나오는지 assert로 검증해요.
- 월급 = 시급 × H. 주급 = 시급 × (W + J). 일급 = 시급 × 하루시간. 연봉 = 월급 × 12. 모두 원 단위로 반올림해요.
- 비교: 같은 W와 J로 상대 연도의 최저시급을 적용해 월급 차이와 % 차이(소수 1자리)를 보여 줘요. 시급을 직접 바꾼 경우에도 비교 배지는 "최저임금 기준" 값으로 계산하고, 라벨로 그 사실을 밝혀요.
- 공제는 항목마다 floor(월급 × 요율 ÷ 10) × 10으로 계산해요. 장기요양 = floor(건강보험료 × ltcOfHealth ÷ 10) × 10이에요. 실수령 추정 = 월급 − 공제 합계예요.
- H < 60이면 4대보험 행을 숨기고 `under60Note`를 표시해요. 이때 실수령 추정은 월급과 같아요.
- 국민연금 기준소득월액 상하한은 다루지 않아요(ponytail: 최저임금 범위에서는 하한이나 상한에 닿지 않아요. 고소득 입력을 지원할 때 추가하면 돼요).
- 자체 점검: `#selftest` 해시로 열면 assert를 실행하고 결과를 콘솔에 출력해요.
  - 2027, 8h×5d → 2,236,300
  - 2026, 8h×5d → 2,156,880
  - 4h×3d → 주휴 0
  - 5h×4d → J 4, H 104

## Controls

- **Pointer:** 모든 버튼, 스테퍼, 토글, 세그먼트를 탭할 수 있어요. 스테퍼 ± 버튼을 길게 누르면 400 ms 뒤부터 120 ms 간격으로 반복해요.
- **Keyboard:**
  - Tab 순서는 자연스럽게 흘러가요.
  - 스테퍼에 포커스가 있을 때 ArrowUp/ArrowDown으로 값을 바꿔요.
  - 세그먼트는 ArrowLeft/ArrowRight로 바꿔요.
  - 입력창 밖에서 C는 복사, R은 초기화, Y는 연도 전환이에요.
- **Touch:** 탭 대상은 모두 44 px 이상이에요. 페이지 루트는 `touch-action: manipulation`이고 결과 카드는 `overflow:auto; touch-action: pan-y`예요.
- 시급 입력은 `inputmode="numeric"`을 쓰고, 표시할 때는 쉼표를 넣어 포맷해요(포커스 중에는 숫자만 보여요).

## Screens and layout

- **Palette:**
  - 배경 #f4f1ea, 카드 #ffffff, 잉크 #1f2430, 보조 #6b7280
  - 강조(월급 숫자) #2f6fed, 증가 배지 #12a150, 경고 #e0453d
- **Narrow (< 720 px):** 세로 한 열 구성이에요. 입력 카드가 위, 결과 카드가 아래에 오고, 버튼 바는 하단에 고정돼요. 전체 높이는 100dvh이고, 남는 공간 안에서 결과 카드만 내부 스크롤해요.
- **Wide (≥ 720 px):** 입력 카드와 결과 카드를 좌우 두 열로 놓고, 최대 너비는 960 px예요.
- 320 px 폭에서는 큰 숫자를 `clamp(28px, 9vw, 48px)`로 줄이고, 라벨은 말줄임 없이 줄바꿈해요.
- 연도 세그먼트 옆에 작은 🐑 배지를 둬요(2027 정미년). 장식용이며 `aria-hidden`이에요.
- 시급이 선택 연도의 최저시급보다 낮으면 시급 입력 테두리가 빨개지고, 그 아래에 `belowMin`이 표시돼요.
- 토스트는 하단 중앙에 1.6초 동안 떠요.
- prefers-reduced-motion이면 숫자 카운트 애니메이션 없이 바로 표시해요.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 2027 최저임금 월급 계산기 | 2027 Minimum Wage Pay Calculator |
| sub | 시간과 요일만 넣으면 주휴수당까지 계산해요 | Set hours and days, holiday pay included |
| year | 적용 연도 | Year |
| hourly | 시급 | Hourly wage |
| won | 원 | won |
| resetMin | 최저시급으로 | Use minimum wage |
| hoursPerDay | 하루 근무시간 | Hours per day |
| daysPerWeek | 주 근무일 | Days per week |
| hUnit / dUnit | 시간 / 일 | h / days |
| juhu | 주휴수당 포함 | Include weekly holiday pay |
| juhuOffReason | 주 15시간 미만은 주휴수당이 없어요 | No holiday pay under 15 hours a week |
| juhuHint | 주 15시간 이상 일하고 소정근로일을 다 채우면 받아요 | Paid if you work 15+ hours a week and every scheduled day |
| capNote | 주 40시간을 넘는 연장근로는 계산에서 빠져요 | Overtime beyond 40 hours a week is not included |
| monthly | 월급 (세전) | Monthly pay (before tax) |
| weekly / daily / yearly | 주급 / 일급 / 연봉 | Weekly / Daily / Yearly |
| monthHours | 월 환산 시간 | Paid hours per month |
| vsPrev | 2026년보다 {diff}원/월 ({pct}%) | {diff} won/month vs 2026 ({pct}%) |
| vsNext | 2027년엔 {diff}원/월 더 받아요 | {diff} won/month more in 2027 |
| vsBasis | 최저임금 기준 비교 | Compared at minimum wage |
| belowMin | {y}년 최저시급({min}원)보다 낮아요. 고용노동부 상담 1350 | Below the {y} minimum ({min} won). Labor ministry helpline: 1350 |
| takeHome | 실수령액 추정 | Estimated take-home |
| pension / health / ltc / employ | 국민연금 / 건강보험 / 장기요양 / 고용보험 | National pension / Health insurance / Long-term care / Employment insurance |
| deductTotal | 공제 합계 | Total deductions |
| takeHomeNote | 4대보험 근로자 부담분만 뺐어요. 소득세는 빠져 있어요 | Only the employee's social insurance share is deducted. Income tax is not included |
| rateNote | {y}년 건강보험 요율은 2026년 기준으로 계산했어요 | {y} health insurance uses the 2026 rate |
| under60Note | 월 60시간 미만은 4대보험 적용이 달라서 공제를 빼지 않았어요 | Under 60 hours a month social insurance rules differ, so nothing is deducted |
| formula | (주 {w}h + 주휴 {j}h) × 365 ÷ 7 ÷ 12 ≈ {h}h | ({w}h + {j}h holiday) × 365 ÷ 7 ÷ 12 ≈ {h}h |
| copy / reset | 텍스트 복사 / 초기화 | Copy text / Reset |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| foot | 참고용 계산이에요. 실제 급여는 계약서와 급여명세서를 확인하세요 | For reference only. Check your contract and payslip |

Share text (복사 내용):

- ko: `💰 {y} 최저임금 월급 계산 / 시급 {hourly}원 · 하루 {h}시간 · 주 {d}일 / 월급 {monthly}원 (주휴 포함) / 연봉 {yearly}원 / play.mesisi.net`
- en: 위와 같은 줄을 영어로 쓰고, 금액 뒤에 `won`을 붙여요.

숫자 포맷은 ko와 en 모두 `toLocaleString('ko-KR')`를 써서 쉼표 구분이 같게 나와요.

## localStorage (in try/catch, prefix `mw27:`)

- `mw27:year`: "2026" 또는 "2027"
- `mw27:hours`: 하루 근무시간
- `mw27:days`: 주 근무일
- `mw27:hourly`: 사용자가 직접 바꾼 시급. 최저시급과 같으면 저장하지 않아요(연도를 바꿀 때 자동으로 따라가게).
- `mw27:juhu`: "1" 또는 "0"
- `mw27:takeHomeOpen`: 접이식 섹션 열림 상태

## Edge cases

- 시급 입력이 비어 있거나 0이거나 숫자가 아니면 결과를 "—"로 표시하고 오류 문구는 띄우지 않아요. 상한은 1,000,000원이고, 넘으면 상한값으로 잘라요.
- 붙여넣은 "10,700원"은 숫자만 남겨서 파싱해요.
- 연도를 바꿨을 때 시급이 이전 연도의 최저시급과 같았다면 새 연도의 최저시급으로 따라가고, 직접 입력한 값이면 그대로 둬요.
- 하루 12시간 × 7일처럼 W가 40을 넘으면 40으로 자르고 `capNote`를 표시해요. 입력값 자체는 바꾸지 않아요.
- W가 15 미만이면 주휴 토글을 끄고 비활성화해요. W가 다시 15 이상이 되면 사용자의 마지막 선택을 복원해요.
- 리사이즈하면 레이아웃만 다시 잡고 계산 상태는 유지해요.
- localStorage가 막혀 있어도 기본값으로 정상 동작해요.
- 클립보드 API가 실패하면 숨긴 textarea와 `execCommand('copy')`로 대신하고, 그것도 실패하면 `copyFail` 토스트를 띄워요.
- `location.hash === '#demo'`이면 2027, 8h×5d, 실수령 섹션 열림 상태로 시작해요. QA 썸네일 전용이에요.

## Must not

- 네트워크 사용 금지. 외부 폰트, 스크립트, 이미지를 쓰지 않고 150 KB 이하를 유지해요.
- 고용노동부, 최저임금위원회, 홈택스, 은행 앱의 로고나 화면 모양을 흉내 내지 않아요. 상표와 실존 기업 이름도 쓰지 않아요.
- 소득세나 간이세액표 계산을 넣지 않아요. 실수령액은 반드시 "추정"이라고 표시해요.
- 노사 어느 쪽 입장이든 인상률에 대한 평가나 정치적 문구를 넣지 않아요. 수치와 계산만 보여 줘요.
- 노무·법률 자문처럼 단정하지 않아요. 최저임금 미달 안내는 `belowMin`의 사실 문구와 1350 번호까지만 써요.
- alert, confirm, prompt, window.open, 페이지 이동을 쓰지 않아요. 소리는 넣지 않아요.
- 입력값을 기기 밖으로 보내지 않아요.

## Sources

- [2027년 최저임금 시간급 10,700원, 월 환산액 223만 6,300원 (택스넷)](https://www.taxnet.co.kr/contents/taxnetpost/post-detail?id=4905)
- [내년 최저임금 1만700원 확정…3.7% 인상 (뉴스1)](https://www.news1.kr/amp/economy/employment-labor/6249119)
- [고용노동부 보도자료](https://moel.go.kr/news/enews/report/enewsView.do?news_seq=19659)
- [2027년 최저임금, 달라지는 내용 (토스뱅크)](https://www.tossbank.com/articles/minimum-wage-2027)
- 2026·2027 4대보험 요율(국민연금 4.75%/5%, 건강보험 3.595%, 장기요양 0.9448/7.19, 고용 0.9%)은 일반 지식 기준이고 이번에 확인하지 않았어요. 빌드 전에 확인해야 해요.
