# Idea and spec: 새해 날짜 도장 · 아직도 작년 쓰는 중? / New Year Date Stamp: Still Writing Last Year?

## Concepts scored

점수는 1–5점이에요. 순서대로 첫 10초 재미, 독창성, 한국 검색·공유 수요, HTML 한 파일로 만들기 쉬움이고 최대 20점이에요.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| **새해 날짜 도장**: 1월인데 손이 아직 작년을 써요. 서류에 적힌 날짜를 보고 승인/반려 도장을 찍는 판단 게임 | **games** | **4/4/4/5 = 17** | **선택.** 매년 1월에 누구나 겪는 실수라 공감하고 공유하기 좋아요. 규칙은 버튼 두 개로 끝나고, 좋은 반응을 얻은 strike-ball-challenge처럼 순간 판단이 재미의 핵심이에요 |
| 유닉스 시간 변환기 · 2038년 문제: 실시간 epoch 시계, 초/밀리초 자동 판별, 32비트가 넘치는 모습을 비트로 보여 주는 화면 | tech | 4/3/4/5 = 16 | 개발자 검색 수요는 꾸준하지만 시즌을 타지 않아요. 다음 tech 차례에 쓸게요 |
| 연말 대청소 구역 뽑기: 가족·룸메이트 이름을 넣으면 화장실·베란다·냉장고 청소 담당이 뽑혀요 | random | 3/3/3/5 = 14 | 사다리 뽑기와 차별점이 약해요. 보류 |

조사에서 나온 방향 세 가지는 쓰지 않았어요.
- **엘리베이터 게임:** elevator-awkward와 주제가 겹쳐요.
- **2027 최저임금:** minimum-wage-2027이 이미 대기 중이에요.
- **복주머니 운세:** lucky-pouch-scale, new-year-fortune-2027과 겹쳐요.

## Meta

- slug `new-year-date-stamp`, category `games`, kind `game`, aspect `9/16`, date `2026-12-30`
- tags: ko `새해`, `날짜`, `도장`, `반응속도`; en `new-year`, `date`, `stamp`, `reflex`
- title: ko `새해 날짜 도장 · 아직도 작년 쓰는 중?`; en `New Year Date Stamp: Still Writing Last Year?`
- desc ko: 새해인데 손은 아직 작년을 써요. 밀려드는 영수증·일기·택배 송장의 날짜를 보고 올해가 맞으면 승인, 틀리면 반려 도장을 쾅!
- desc en: It's a new year, but hands keep writing the old one. Check the date on each receipt, diary and parcel label, then stamp APPROVE or REJECT before time runs out.
- howto ko: 서류의 날짜가 올해에 실제로 있는 날짜면 승인(오른쪽), 작년이거나 틀린 날짜면 반려(왼쪽)를 누르세요. 스와이프나 ←/→ 키도 돼요. 3번 틀리면 끝나고, 연속으로 맞히면 점수 배율이 올라가요.
- howto en: Approve (right) if the date is a real date in this year. Reject (left) if it's last year or a date that doesn't exist. Swipe or use ←/→. Three mistakes end the run, and streaks raise your multiplier.
- about ko: 해가 바뀌면 한동안 서명란에 작년 숫자를 쓰게 되죠. 이 게임으로 손에 새 연도를 익혀 보세요. 고쳐 쓴 날짜도 최종 날짜가 올해면 승인이에요.
- about en: Every January our hands keep writing last year's number. Train them on the new one. A crossed-out correction counts if the final date is this year.

## Pitch

따뜻한 나무 책상에 서류가 한 장씩 미끄러져 들어와요. 서류 맨 위에는 오늘 날짜인 "{N}년 1월"이 크게 붙어 있어요.

1. 서류마다 손글씨 느낌의 날짜가 적혀 있어요. 플레이어는 0.5~3초 안에 판단해요.
   - 맞게 적힌 날짜: `2027.01.03`
   - 습관처럼 작년을 쓴 날짜: `2026.01.03`
   - 고쳐 쓴 날짜: ~~2026~~ 위에 2027
   - 없는 날짜: `2027.02.30`
2. 버튼을 누르면 빨간 반려 도장이나 초록 승인 도장이 쾅 찍히고 서류가 날아가요. 틀리면 화면이 흔들리고, 왜 틀렸는지 한 줄로 알려 줘요.
3. 점수가 오를수록 함정이 섞여요. 짧은 연도 표기, 숫자 순서가 바뀐 연도, 고쳐 쓴 날짜, 없는 날짜가 차례로 나와요.
4. 게임 오버 화면에는 점수, 최고 점수, 정확도, 가장 많이 걸린 함정과 칭호가 나오고, 공유 텍스트를 복사할 수 있어요.

연도는 하드코딩하지 않아요. 시계 기준으로 매번 계산해서 내년 1월에도 그대로 쓸 수 있어요.

## Target year

- 판 시작 시점의 기기 시계로 연도를 정해요. 판이 진행되는 동안에는 바꾸지 않아요.
  - `N = (month === 12) ? Y + 1 : Y`
  - `O = N − 1`
- 지금이 12월이면 시작 화면에 "곧 {N}년! 미리 연습해요"를 보여 줘요. 1~11월이면 "벌써 {N}년이에요"를 보여 줘요.
- 윤년 판정: `isLeap(N) = (N%4===0 && N%100!==0) || N%400===0`.

## Flow

1. **START**
   - 타이틀과 한 줄 설명이 나와요.
   - 가운데에 "{N}"을 크게 써 놓은 달력 카드가 있고, 그 아래에 승인/반려 예시 서류 두 장이 있어요.
   - 아래쪽에 "탭해서 시작" 버튼이 있고, 오른쪽 위에 음소거 토글이 있어요.
   - Enter, Space, 탭 중 아무거나 누르면 시작해요.
2. **READY**: 화면 가운데에 "3, 2, 1, 쾅!"을 0.3초 간격으로 보여 줘요(합계 1.2초). reduced-motion이면 생략해요.
3. **PLAY**
   - 위쪽 HUD: ❤️×3, 점수, 콤보 배율 "x2", 처리한 서류 수.
   - 가운데: 서류 카드 한 장이 들어와요(오른쪽에서 슬라이드 인, 180 ms). 카드 아래 잉크 바가 줄어들면서 남은 시간을 보여 줘요.
   - 아래쪽: [✕ 반려] 버튼은 왼쪽 빨강, [○ 승인] 버튼은 오른쪽 초록이에요.
   - 결정하면 도장이 쾅 찍히고(scale 1.8 → 1, 120 ms), 서류가 결정 방향으로 날아가요(200 ms). 다음 서류는 260 ms 뒤에 나와요.
   - 결정한 직후 220 ms 동안은 입력을 받지 않아요.
4. **MISS**
   - 틀리거나 시간이 다 되면 하트가 하나 줄어요.
   - 화면이 6 px, 150 ms 흔들려요.
   - 카드 위에 이유 말풍선이 900 ms 떠 있어요. 그동안 다음 서류는 나오지 않아요.
5. **GAME OVER**
   - 하트가 0이 되면 마지막 서류가 책상 위로 쌓이는 연출이 나와요.
   - 결과 카드에 다음이 나와요.
     - 점수(크게), 최고 점수(갱신하면 "NEW!" 배지)
     - 처리한 서류 수, 정확도 %, 최고 콤보
     - 칭호와 가장 많이 걸린 함정 한 줄
   - 버튼은 [다시 하기](크게), [결과 복사] 두 개예요.

## Controls

- **승인:** 오른쪽 버튼, ArrowRight, D, L, 카드를 오른쪽으로 스와이프.
- **반려:** 왼쪽 버튼, ArrowLeft, A, J, 카드를 왼쪽으로 스와이프.
- **스와이프 판정:** 가로 이동이 60 px 이상이거나 카드 폭의 25% 이상이면 결정해요. 그보다 짧으면 카드가 제자리로 돌아와요. 드래그하는 동안 카드가 기울어지고, 해당 쪽 도장 미리보기가 투명하게 보여요.
- **기타 키**
  - Enter/Space: 시작 화면과 결과 화면에서 시작·재시작해요.
  - M: 소리를 켜고 꺼요.
  - P/Escape: 일시정지/재개해요. 일시정지 중에는 서류 내용을 가려요.
- 버튼은 높이 64 px 이상, 폭은 화면의 42%예요. 플레이 영역에는 `touch-action:none`을 걸고, 게임 키는 모두 `preventDefault` 해요.

## Difficulty

- d = 처리한 서류 수(맞힌 것과 틀린 것 모두 셈).
- 제한 시간: `T = max(1.3, 3.2 − 0.035·d)`초. 잉크 바가 T 동안 줄어들어요.
- 정답 비율: 승인 50%, 반려 50%. 같은 정답이 3번 연속 나오면 다음 문제는 반대 정답으로 강제해요.

| 단계 | d 범위 | 새로 섞이는 것 |
|---|---|---|
| 1 | 0–9 | 긴 숫자 표기만 써요: `N.01.DD` 또는 `O.01.DD`, 1월만 |
| 2 | 10–24 | 짧은 표기 `27.01.03`, 한글 표기 `2027년 1월 3일`, 하이픈 `2027-01-03`, 영어 `Jan 3, 2027`(en 모드에서 더 자주) |
| 3 | 25–44 | 고쳐 쓴 날짜(최종 연도가 N이면 승인, 최종 연도가 O이면 반려), 숫자가 뒤바뀐 연도: N의 두 자리 맞바꿈(2072, 2207), N−10(2017) |
| 4 | 45+ | 없는 날짜: 2/30, 2/31, 4/31, 6/31, 9/31, 11/31, 13월, 0일, 윤년이 아닌 해의 2/29. 이때부터는 1월이 아닌 달의 올바른 날짜도 승인 문제로 나와요 |

- 함정은 반려 문제 안에서 골라요. 단계 4 기준 비율은 작년 40%, 뒤바뀐 연도 20%, 고쳐 쓴 날짜 15%, 없는 날짜 25%예요. 단계 3에서는 없는 날짜 비율을 작년에 더해요.
- 승인 문제 중 30%는 단계 3부터 고쳐 쓴 날짜로 나와요(~~O~~ 위에 N).
- N이 윤년이면 `N.02.29`는 승인 문제로 나올 수 있어요.
- 날짜는 연·월·일 필드로 직접 생성해요. `Date` 파싱으로 판정하지 않아요. 판정은 `valid = year===N && 1<=m<=12 && 1<=d<=daysIn(m,N)`이에요.
- 슬래시 표기(01/03/2027)는 미국식과 유럽식이 헷갈려서 절대 쓰지 않아요.

## Scoring

- 맞히면 `10 × mult`점이에요. `mult = min(5, 1 + floor(combo/5))`.
- 속도 보너스: 제한 시간의 40%가 지나기 전에 결정하면 +5점이에요(배율은 적용하지 않아요).
- 콤보는 20 연속 정답마다 하트를 하나 회복해요(최대 3). 회복할 때 "❤️ +1" 팝업이 떠요.
- 틀리거나 시간이 지나면 콤보가 0으로 돌아가고 하트가 하나 줄어요.
- 함정 종류별로 틀린 횟수를 셉니다: `oldYear`, `swapped`, `fixed`, `impossible`, `validMissed`, `timeout`.

## Document types

서류 종류와 위치, 펜 색을 랜덤으로 바꿔요. 날짜는 손글씨 느낌이 나도록 ±4° 회전하고, 글자마다 y를 ±1 px 흔들어요.

| emoji | ko | en | 날짜 자리 라벨 ko / en |
|---|---|---|---|
| 🧾 | 영수증 | Receipt | 거래일 / Date |
| 📔 | 일기장 | Diary | 오늘은 / Today is |
| 📝 | 회의록 | Meeting notes | 회의 일시 / Meeting date |
| 📦 | 택배 송장 | Parcel label | 발송일 / Shipped |
| 🏫 | 가정통신문 | School notice | 발행일 / Issued |
| 🧊 | 냉장고 메모 | Fridge note | 산 날 / Bought on |
| 🎂 | 생일 카드 | Birthday card | 쓴 날 / Written |
| 📒 | 수업 공책 | Class notes | 날짜 / Date |
| ⏰ | 출근 기록표 | Time sheet | 근무일 / Workday |

- 서류마다 장식 줄을 1~2개 넣어요. 회색 가짜 텍스트 바 3줄과 emoji 1개면 돼요. 판단에 쓰이는 정보는 날짜 한 줄뿐이에요.
- 고쳐 쓴 날짜는 처음 쓴 연도에 빨간 취소선 두 줄을 긋고, 그 위에 다른 펜 색으로 새 연도를 작게 써요.

## Miss reasons (bubble)

| key | ko | en |
|---|---|---|
| oldYear | 작년 날짜예요! ({O}년) | That's last year! ({O}) |
| swapped | {bad}년은 올해가 아니에요 | {bad} isn't this year |
| impossible | {m}월 {d}일은 없는 날짜예요 | {Mon} {d} doesn't exist |
| fixedOk | 고쳐 쓴 날짜가 올해라 승인이에요 | The correction is this year, so approve |
| fixedBad | 고쳐 쓴 날짜가 작년이에요 | The correction is last year |
| validMissed | 올해에 있는 날짜였어요 | That was a real date this year |
| timeout | 도장이 늦었어요 | Too slow to stamp |

## Title tiers (by score)

| score | ko | en | emoji |
|---|---|---|---|
| < 100 | 마음은 아직 작년 | Heart Still in Last Year | 🕰️ |
| < 300 | 새해 적응 중 | Adjusting to the New Year | 🌅 |
| < 600 | 날짜 감별사 | Date Inspector | 🔍 |
| < 1000 | 인간 달력 | Human Calendar | 📅 |
| ≥ 1000 | 연도 수호자 | Guardian of the Year | 🛡️ |

가장 많이 걸린 함정 한 줄. 틀린 적이 없으면 "실수 0! 손이 벌써 {N}년이에요 / Zero mistakes! Your hands already live in {N}"을 보여 줘요.

| key | ko | en |
|---|---|---|
| oldYear | 손이 아직 {O}년을 써요 | Your hand still writes {O} |
| swapped | 숫자 순서에 약해요 | Digit swaps got you |
| fixed | 고쳐 쓴 날짜에 속았어요 | Corrections fooled you |
| impossible | 달력에 없는 날을 믿었어요 | You trusted a day that doesn't exist |
| validMissed | 의심이 너무 많아요 | Too suspicious |
| timeout | 생각이 깊은 편이에요 | A deep thinker |

## Screens: visual design

- **팔레트**
  - 배경: #1f2a44 → #2d3b5e 그라데이션. 위쪽에 아주 옅은 금색 종이 꽃가루 20개가 천천히 내려와요.
  - 책상: #e9d8b4, 종이: #fffdf6, 잉크: #2b2b33, 회색: #9a9aa3
  - 승인: #2f9e6b, 반려: #e0453d, 강조 금색: #f2c14e
- **START**
  - 달력 카드는 금색 링 두 개와 빨간 머리띠로 꾸미고, 머리띠 안에 "{N}"을 64 px bold로 써요.
  - 그 아래 예시 두 장: "{N}.01.02 → 승인"과 "{O}.01.02 → 반려". 각 예시에 작은 도장이 찍혀 있어요.
  - 시작 버튼은 금색이에요. 맨 아래에 작은 글씨로 "오늘 기준 연도: {N}"을 써요.
- **PLAY**
  - 카드 폭은 min(86vw, 380px), 높이는 카드 폭 × 1.25예요.
  - 날짜 줄은 32 px(320 px 화면에서는 26 px), `ui-monospace` 숫자 폰트를 써요. 한글 표기는 system-ui로 써요.
  - 도장은 이중 테두리 원 안에 "승인 / APPROVED" 또는 "반려 / REJECTED"를 쓰고, −12°~+12° 랜덤으로 회전해요. 잉크 번짐은 `opacity .85`와 약한 blur로 표현해요.
  - 콤보가 5의 배수가 될 때마다 배율 배지가 커졌다 작아져요(pop). 맞힐 때마다 해당 색 파티클 8개가 튀어요.
- **GAME OVER**
  - 결과 카드도 서류 모양이에요. 맨 위에 "{N}년 적응 심사 결과 / {N} Adjustment Review"를 쓰고, 칭호 도장을 마지막에 쾅 찍어요(scale 2.2 → 1, 흔들림 4 px).
- **넓은 화면:** 가운데 세로 칼럼 최대 480 px로 그리고, 배경은 창 전체를 채워요.
- **prefers-reduced-motion:** 슬라이드, 흔들림, 파티클, 카운트다운을 모두 꺼요. 도장은 페이드만 하고, 꽃가루는 8개만 내려요.

## Sound (off by default)

- 도장 쾅: 90 Hz sine 70 ms 감쇠, gain 0.12. 그 위에 noise 20 ms를 얹어요.
- 정답 핑: 880 Hz → 1320 Hz, 60 ms, gain 0.05. 배율이 오를수록 음을 반음씩 올려요(최대 +4).
- 오답 부저: 160 Hz square 120 ms, gain 0.05.
- 하트 회복: 3음 아르페지오. 게임 오버: 하강 3음.
- Web Audio는 첫 사용자 제스처 뒤에만 만들어요. 음소거 설정은 저장해요.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 새해 날짜 도장 | New Year Date Stamp |
| subtitle | 아직도 작년 쓰는 중? | Still writing last year? |
| startHowto | 올해 날짜면 승인, 작년이거나 없는 날짜면 반려! | Approve this year's dates. Reject last year and impossible ones! |
| preNewYear | 곧 {N}년! 미리 손에 익혀요 | {N} is coming! Practice now |
| inNewYear | 벌써 {N}년이에요 | It's already {N} |
| yearNote | 오늘 기준 연도: {N} | Target year: {N} |
| tapStart | 탭해서 시작 | Tap to start |
| todayTag | 오늘: {N}년 1월 | Today: January {N} |
| approve | 승인 | Approve |
| reject | 반려 | Reject |
| stampApprove | 승인 | APPROVED |
| stampReject | 반려 | REJECTED |
| score | 점수 | Score |
| docs | 처리한 서류 | Documents |
| combo | 콤보 | Combo |
| heartUp | ❤️ +1 | ❤️ +1 |
| paused | 일시정지 · 탭하면 계속 | Paused · tap to resume |
| gameOver | {N}년 적응 심사 결과 | {N} Adjustment Review |
| best | 최고 점수 | Best |
| newBest | NEW! | NEW! |
| accuracy | 정확도 | Accuracy |
| maxCombo | 최고 콤보 | Best combo |
| weakest | 가장 많이 걸린 함정 | Your weak spot |
| retry | 다시 하기 | Play again |
| copyResult | 결과 복사 | Copy result |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| shareText | 📅 새해 날짜 도장 {score}점 · {title} · 서류 {docs}장 정확도 {acc}% · 아직도 {O}년 쓰는 중? play.mesisi.net | 📅 New Year Date Stamp: {score} pts · {title} · {docs} docs, {acc}% accurate · Still writing {O}? play.mesisi.net |
| monthsEn | — | Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec (13월은 "Month 13"으로 표기) |

## localStorage (in try/catch, prefix `nds:`)

- `nds:best`: 최고 점수(정수)
- `nds:sound`: "1" 또는 "0", 기본값 "0"
- `nds:plays`: 플레이 횟수(UI에는 안 보여요)

함정 통계는 저장하지 않고 이번 판에만 써요.

## Edge cases

- **판 도중 12/31 → 1/1이 바뀌는 경우:** N은 판 시작 때 고정이에요. 다음 판에 다시 계산해요.
- **입력 겹침:** 결정 직후 220 ms 잠금, 그리고 미스 말풍선이 떠 있는 900 ms 동안에는 결정 입력을 무시해요. 버튼 연타나 스와이프와 키를 동시에 누른 경우에도 결정은 한 번만 처리해요.
- **시간 초과와 입력이 같은 프레임에 들어오는 경우:** 입력을 우선 처리해요.
- **`document.hidden`:** 자동으로 일시정지해요. 잉크 바와 rAF 모두 멈추고, delta는 50 ms로 자르세요. 돌아와도 자동으로 재개하지 않고 탭해야 계속해요.
- **resize:** CSS로 다시 배치하고 캔버스(꽃가루, 파티클)는 DPR(최대 2)로 다시 맞춰요. 판 상태는 그대로 유지해요.
- **320×480 화면:** HUD는 한 줄로 쓰고 날짜는 26 px로 줄여요. 버튼 높이 64 px은 유지해요. 페이지 스크롤은 없어요.
- **다시 하기:** 점수, 하트, 콤보, 단계, 통계, 연속 정답 카운터를 모두 초기화하고 N을 다시 계산해요. 소리 설정은 유지해요.
- localStorage가 막혀 있어도 게임은 돌아가요(최고 점수는 이번 세션 메모리에만 남아요).
- **en 모드:** 한글 표기 서류 대신 영어 `Mon D, YYYY` 표기를 써요. 숫자 표기(점, 하이픈, 짧은 표기)는 두 언어 모두 써요.
- **`location.hash === '#demo'`:** QA 썸네일용이에요. 단계 3 상태로 바로 들어가요.
  - 점수 240, 콤보 7(x2), 하트 2개
  - 고쳐 쓴 날짜 카드(~~{O}~~ → {N}.01.05)에 승인 도장 미리보기가 반쯤 보이는 장면으로 멈춰요
  - 타이머는 멈춘 상태예요

## Must not

- 네트워크는 절대 쓰지 않아요. 래스터 이미지도 쓰지 않아요(CSS, SVG, emoji, canvas만 써요). 파일 크기는 150 KB 미만이에요.
- 실제 회사, 학교, 관공서 서식, 브랜드, 택배사 로고는 쓰지 않아요. 영수증과 송장은 이름 없는 일반 모양으로만 그려요.
- 공문서 위조처럼 보이는 연출은 하지 않아요. 도장은 "승인/반려" 글자만 쓰고 관인처럼 생기면 안 돼요.
- 특정 연예인, 밈 속 실존 인물, 정치 소재는 쓰지 않아요. "작년을 쓰는 실수"를 놀리는 대상은 플레이어 자신뿐이에요.
- 모호한 날짜 표기(슬래시 MM/DD 대 DD/MM)는 쓰지 않아요. 판정에 `Date` 문자열 파싱을 쓰지 않아요.
- 기존 서류 심사 게임의 이름, 캐릭터, 화면 구성, 톤은 따라 하지 않아요. 밝고 귀여운 새해 책상 톤만 써요.
- alert, confirm, prompt, window.open, 페이지 이동은 쓰지 않아요. 소리 자동 재생도 하지 않아요.
