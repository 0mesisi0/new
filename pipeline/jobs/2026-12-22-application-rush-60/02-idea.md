# Idea and spec: 정시 눈치작전 60초 / Last-Minute Application Rush

## Concepts scored

각 항목 1~5점: 첫 10초의 재미, 독창성, 한국 검색·공유 수요, HTML 파일 하나로 만들 수 있는 정도. 20점 만점.

| 콘셉트 | 카테고리 | 점수 | 판단 |
|---|---|---|---|
| **정시 눈치작전 60초**: 가상 학과의 경쟁률과 구경꾼 수를 읽고 마감 전에 원서 3장 넣기 | **games** | **4/5/4/5 = 18** | **선택**. 1월 4~7일 원서접수 기간에 맞고, 기존 항목에 없는 소재 |
| 9×9 새해 목표표 뽑기: 칸을 누르면 엉뚱하지만 실천 가능한 목표가 채워지고 이미지로 저장 | random | 4/3/4/5 = 16 | 보류. 대기 중인 `three-day-resolution`과 새해 다짐 소재가 가까움 |
| 우리 마을 이장님 방송: 이름을 넣으면 작은 마을에 엉뚱한 안내 방송이 나옴 | weird | 4/4/3/4 = 15 | 보류. 밈의 확산 근거가 약함(리서치 신뢰도 low) |

점수는 기획자의 판단이며 측정값이 아니다.

## Meta

- slug `application-rush-60`
- category `games`, kind `game`, aspect `9/16`, date `2026-12-22`
- tags: ko `정시`, `원서접수`, `눈치게임`; en `timing`, `strategy`
- title: ko `정시 눈치작전 60초`; en `Last-Minute Application Rush`
- desc ko: 이불학과냐 낮잠학과냐! 오르는 경쟁률과 구경꾼의 눈을 읽고, 마감 60초 안에 가·나·다군 원서 3장을 넣는 눈치 게임이에요.
- desc en: Blanket Studies or Nap Science? Read the rising ratios and the watching eyes, then send three applications before the 60-second deadline.
- howto ko: 학과를 고르고 '원서 넣기'를 누르세요. 군마다 한 장씩, 최종 경쟁률이 5.0 이하면 합격이에요. 👀 하나당 막판에 경쟁률이 약 0.6 올라요. 마감 15초 전부터 경쟁률이 멈추고 접수 대기가 길어져요. 키보드는 방향키로 고르고 Enter로 접수합니다.
- howto en: Pick a department and press Apply. You get one application per group, and a final ratio of 5.0 or lower gets you in. Each 👀 adds about 0.6 at the end. In the last 15 seconds the ratios freeze and the queue slows down. On a keyboard, use the arrows and Enter.
- about ko: 학과와 경쟁률은 모두 지어낸 것이고, 실제 입시 결과나 지원 전략과는 관계가 없어요. 원서를 쓰는 모든 분을 응원합니다.
- about en: Korean applicants can apply to one program in each of three groups, called Ga, Na and Da. Every department and ratio here is made up, and none of this is admissions advice.

## Pitch

60초짜리 접수 전광판. 3개 군에 학과가 3개씩, 모두 9장의 카드가 있고 경쟁률은 계속 오른다.

1. 경쟁률이 낮아 보여도 👀가 많으면 막판에 사람이 몰린다. 반대로 경쟁률이 높아 보여도 👀가 없으면 안전하다.
2. 일찍 내면 보너스가 크지만 정보가 흐리다. 늦게 내면 정보는 정확하지만 접수 대기가 길어진다.
3. 결과는 운이 아니라 읽기로 갈린다. 멈춘 경쟁률에 `👀 수 × 0.6`을 더한 값이 5.0보다 낮으면 반드시 합격이다.

## Flow

1. **START**: 제목, 한 줄 설명, 규칙 3줄, 시작 버튼, 최고 점수.
2. **PLAY** (게임 시간 60초)
   - 카드를 누르면 선택되고, 아래 큰 버튼을 누르면 접수된다. 카드를 누르는 것만으로는 접수되지 않는다.
   - 접수하면 대기 막대가 찬다. 대기 중에는 다음 카드를 고를 수 있지만 접수할 수는 없다.
   - 대기가 끝나면 카드에 "접수" 도장이 찍히고 그 군은 잠긴다. 취소와 변경은 없다.
   - 3장을 모두 접수하면 남은 시간이 6배속으로 흐른다.
3. **REVEAL**: 가, 나, 다군 순서로 0.8초씩 최종 경쟁률이 올라가고 도장이 찍힌다. 화면을 누르면 건너뛴다.
4. **RESULT**: 칭호, 점수, 최고 점수, 군별 결과, 다시 하기, 결과 복사.

## Controls

- **Pointer:** 카드를 눌러 선택하고 버튼으로 접수한다.
- **Keys:**
  - 방향키: 선택 이동. 잠긴 군은 건너뛴다.
  - 1~9: 카드 바로 선택(왼쪽 위부터)
  - Enter 또는 Space: 시작, 접수, 공개 건너뛰기
  - R: 결과 화면에서 다시 하기
  - C: 결과 복사
  - M: 소리 전환
- `keydown`의 `repeat`은 접수에 쓰지 않는다. 길게 눌러 두 장이 연달아 들어가는 일을 막기 위해서다.
- 게임 영역은 `touch-action: none`, 모든 버튼과 카드는 44px 이상.

## Rules and numbers

`t`는 경과 게임 시간(초)이다.

| 구간 | t | 전광판 | 접수 대기 |
|---|---|---|---|
| 여유 | 0 ≤ t < 30 | 경쟁률 상승, 👀는 부정확 | 1초 |
| 혼잡 | 30 ≤ t < 45 | 경쟁률 상승, 👀 확정 | 2초 |
| 비공개 | 45 ≤ t ≤ 60 | 경쟁률과 👀 정지 | 4초 |

- 대기 시간은 버튼을 누른 순간의 구간으로 정한다.
- `누른 시각 + 대기 시간 ≤ 60`이면 접수 성공이다. 넘으면 60초에 "마감" 처리되고 그 원서는 0점이다.
- 비공개 구간에서 3장을 모두 내려면 12초가 필요하므로 여유는 3초뿐이다.

### 학과 배정

- 아래 목록에서 겹치지 않게 9개를 뽑는다.
- 군마다 가고 싶은 정도 ★1, ★2, ★3을 하나씩 섞어 배정한다.
- 군마다 합격 가능한 학과를 다음 비율로 정한다.

| 패턴 | 확률 | 합격 가능 | 불합격 |
|---|---|---|---|
| A | 20% | ★3 | ★1, ★2 |
| B | 30% | ★2 | ★1, ★3 |
| C | 25% | ★1, ★2 | ★3 |
| D | 25% | ★1, ★3 | ★2 |

모든 군에 합격 가능한 학과와 불합격 학과가 적어도 하나씩 있다.

### 경쟁률 생성

모든 경쟁률은 0.1 단위 정수(예: 46 = 4.6)로 계산해 소수 오차를 막는다.

1. 최종값 `final`: 합격 학과 3.2~4.6, 불합격 학과 5.4~7.0.
2. 확정 구경꾼 `E`:
   - 합격 학과: 0~3
   - 불합격 학과 중 군마다 하나(함정): 4 또는 5
   - 나머지 불합격 학과: 0~2
3. 흔들림 `n`: −0.2~0.2.
4. 비공개 직전 값 `F = final − 0.6 × E − n`.
5. 표시 경쟁률: `t < 45`이면 `F × (0.15 + 0.85 × (t / 45)^p)`, 이후에는 `F`. `p`는 학과마다 0.6~1.6. 경쟁률은 절대 내려가지 않는다.

이 범위에서 `F + 0.6 × E`는 합격 학과가 항상 4.8 이하, 불합격 학과가 항상 5.2 이상이다.

예시:

- 안전: F 4.1, 👀 1개, 예상 4.7, n −0.1, 최종 4.6으로 합격
- 함정: F 3.3, 👀 4개, 예상 5.7, n 0.1, 최종 5.8로 불합격

### 구경꾼 표시

- `t < 15`: E에 −2~2를 더하고 0~5로 제한. 5초마다 다시 뽑는다.
- `15 ≤ t < 30`: E에 −1~1을 더하고 0~5로 제한. 5초마다 다시 뽑는다.
- `t ≥ 30`: 정확한 E.

### 점수

- 합격: ★ 수 × 100
- 빠른 접수 보너스: 합격한 원서만 `floor(60 − 누른 시각) × 2`
- 3장 모두 합격: +200
- 불합격, 마감, 미접수: 0점. 감점은 없다.

## Departments

| emoji | ko | en |
|---|---|---|
| 🛏️ | 이불학과 | Blankets |
| 😴 | 낮잠학과 | Naps |
| 🍜 | 야식학과 | Late Snacks |
| 🚶 | 산책학과 | Strolling |
| ☁️ | 구름학과 | Clouds |
| 🐈 | 고양이학과 | Cats |
| 🌶️ | 떡볶이학과 | Tteokbokki |
| 🍊 | 귤까기학과 | Tangerines |
| 📺 | 리모컨학과 | Remotes |
| 🧦 | 양말학과 | Lost Socks |
| ⛄ | 눈사람학과 | Snowmen |
| 💬 | 수다학과 | Small Talk |
| ☂️ | 우산학과 | Umbrellas |
| 🦢 | 종이접기학과 | Origami |
| 🪴 | 화분학과 | Houseplants |

## Result titles

위에서부터 처음 맞는 조건을 쓴다.

| 조건 | ko | en | emoji |
|---|---|---|---|
| 3장 합격, 900점 이상 | 눈치 장인 | Master of Timing | 🏆 |
| 3장 합격 | 세 장 모두 합격 | Three for Three | 🎉 |
| 2장 합격 | 골라 가는 재미 | Spoiled for Choice | 😎 |
| 1장 합격 | 한 장이면 충분해 | One Is All You Need | 🍀 |
| 접수 성공 0장 | 전광판 구경꾼 | Professional Board Watcher | 👀 |
| 그 외 | 연습 한 판 완료 | Warm-Up Complete | 💪 |

## Every screen

- **START**
  - 위쪽에 제목과 작은 전광판 그림. 경쟁률 숫자 3개가 천천히 오른다.
  - 규칙 3줄, 큰 시작 버튼, 최고 점수, "모두 지어낸 학과" 문구.
  - 오른쪽 위 소리 버튼.
- **PLAY**
  - 상단 바: 남은 시간, 시간 막대, 남은 원서 📄 3개, 소리 버튼.
  - 안내 한 줄: 구간이 바뀔 때 문구가 바뀐다.
  - 3×3 카드 판: 행은 가·나·다군, 왼쪽에 폭 20px의 군 이름표.
  - 카드: 이모지, 학과명, ★, 큰 경쟁률 숫자, 0~8 범위 막대와 5.0 합격선, 👀 수.
  - 하단: 선택한 학과명이 들어간 접수 버튼. 대기 중에는 버튼 안에서 막대가 찬다.
- **REVEAL**
  - 접수한 카드 3장이 세로로 놓인다. 막대가 최종값까지 오르고 합격선을 넘는지 보여 준다.
  - 합격은 초록 도장과 색종이, 불합격은 회색 도장. 미접수 군은 빈 원서로 표시한다.
- **RESULT**
  - 칭호, 큰 점수, 최고 점수. 신기록이면 배지 표시.
  - 군별 한 줄: 학과, 최종 경쟁률, 획득 점수.
  - 군마다 합격 가능했던 학과 중 ★이 가장 높은 곳을 작은 글씨로 알려 준다. 이미 그곳을 골랐다면 "최고의 선택!"으로 표시한다.
  - 큰 다시 하기 버튼과 결과 복사 버튼.
- **PAUSED**: 판 전체를 가리는 덮개와 계속하기 버튼. 멈춘 동안 경쟁률을 읽을 수 없게 한다.

## Visual design

- **Palette:** 배경 #14213d에서 #22345c로 이어지는 그라데이션, 카드 #fffaf0, 글자 #1f2937, 강조 #ffb703, 안전 #2a9d8f, 위험 #d1495b.
- **경쟁률 색:** 표시값이 4.0 미만이면 청록, 4.0~5.0이면 호박색, 5.0 초과면 빨강. 색에만 의존하지 않도록 5.0 초과 카드에는 "초과" 글자를 붙인다.
- 색은 현재 표시값만 나타낸다. 👀로 예상되는 최종값은 힌트로 주지 않는다.
- **Type:** system-ui. 숫자는 `font-variant-numeric: tabular-nums`.
- **Feedback:** 선택하면 카드가 3px 떠오르고, 접수 도장은 1.8배에서 1배로 찍힌다. 마지막 10초에는 시간 막대가 1초에 한 번 맥박처럼 뛴다.
- **320×480:** 상단 48px, 안내 24px, 카드 행 각 104px, 하단 버튼 56px, 나머지는 간격. 학과명은 최소 12px, 경쟁률은 최소 18px.
- **넓은 화면:** 가운데 최대 폭 520px, 배경은 창 전체를 채운다.
- **prefers-reduced-motion:** 맥박, 흔들림, 색종이를 끄고 도장은 바로 표시한다.

## Sound (기본 꺼짐)

Web Audio로 합성하고, 첫 사용자 동작 이후에만 시작한다.

- 선택: 600Hz, 30ms, gain 0.04
- 접수 도장: 110Hz, 90ms 감쇠, gain 0.12
- 마지막 5초: 880Hz, 40ms, 1초마다, gain 0.04
- 합격: 523, 659, 784Hz를 90ms씩, gain 0.07

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 정시 눈치작전 60초 | Last-Minute Application Rush |
| startSub | 원서는 3장, 마감까지 60초! | Three applications, 60 seconds to go! |
| rule1 | 군마다 한 장, 최종 경쟁률 5.0 이하면 합격 | One per group. A final ratio of 5.0 or lower gets in. |
| rule2 | 👀 하나당 막판에 약 0.6 상승 | Each 👀 adds about 0.6 at the end. |
| rule3 | 빨리 내면 보너스, 늦게 내면 긴 대기 | Early means a bonus. Late means a long queue. |
| startBtn | 접수 시작 | Start |
| best | 최고 {n}점 | Best {n} |
| fiction | 학과와 경쟁률은 모두 지어낸 거예요 | All departments and ratios are made up |
| groupA / groupB / groupC | 가군 / 나군 / 다군 | Ga / Na / Da |
| timeLeft | 마감까지 {n}초 | {n}s left |
| papersLeft | 남은 원서 {n}장 | {n} applications left |
| phase1 | 아직 여유! 👀 수는 바뀔 수 있어요 | Plenty of time! 👀 may still change |
| phase2 | 👀 확정! 접수 대기 2초 | 👀 locked in! Queue: 2s |
| phase3 | 경쟁률 비공개! 접수 대기 4초 | Ratios frozen! Queue: 4s |
| pick | 학과를 고르세요 | Pick a department |
| apply | {dept}에 원서 넣기 | Apply to {dept} |
| waiting | 접수 대기 중... | In the queue... |
| tooLate | 지금 넣어도 마감을 넘겨요 | Too late to make the deadline |
| submitted | 접수 | SENT |
| closed | 마감 | CLOSED |
| allSent | 접수 끝! 결과를 기다리는 중 | All sent! Waiting for results |
| over | 초과 | Over |
| ratio | {n} : 1 | {n} : 1 |
| watchers | 구경꾼 {n}명 | {n} watching |
| stars | 가고 싶은 정도 {n} | Wish level {n} |
| revealTitle | 최종 경쟁률 공개 | Final ratios |
| pass | 합격! | You're in! |
| fail | 다음 기회에 | Next time |
| noPaper | 원서를 넣지 않았어요 | No application sent |
| missed | 마감을 넘겼어요 | Missed the deadline |
| score | {n}점 | {n} pts |
| newBest | 신기록! | New best! |
| allPassBonus | 3장 모두 합격 +200 | Three for three +200 |
| bestPick | 숨은 명당: {dept} ★{n} | Best pick: {dept} ★{n} |
| perfectPick | 최고의 선택! | Perfect pick! |
| again | 다시 하기 | Play again |
| copy | 결과 복사 | Copy result |
| copied | 복사했어요 | Copied |
| copyFail | 복사하지 못했어요 | Could not copy |
| paused | 잠시 멈췄어요 | Paused |
| resume | 계속하기 | Resume |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |

학과명과 칭호는 위 표를 그대로 쓴다. ★, 👀, 경쟁률 막대에는 `aria-label`을 붙인다.

**복사 문구**

- ko: `정시 눈치작전 60초 {emoji} {title} | 합격 {p}/3 | {score}점 | play.mesisi.net`
- en: `Last-Minute Application Rush {emoji} {title} | {p}/3 in | {score} pts | play.mesisi.net`

`navigator.clipboard.writeText`를 쓰고, 실패하면 숨긴 textarea와 `execCommand('copy')`로 대신한다.

## localStorage (try/catch, prefix `apr:`)

- `apr:best`: 최고 점수. 0 이상의 정수가 아니면 0으로 처리한다.
- `apr:sound`: "1" 또는 "0", 기본값 "0"

## Edge cases

- 접수 버튼을 연타해도 한 장만 들어간다. 대기 상태를 먼저 켠 뒤 화면을 갱신한다.
- 대기 중 구간이 바뀌어도 이미 정해진 대기 시간은 그대로다.
- `t > 56`이면 `tooLate`를 보여 주되 접수는 막지 않는다. 결과는 "마감"이다.
- 대기가 정확히 60초에 끝나면 성공이다. 접수 완료를 먼저 처리한 다음 게임을 끝낸다.
- 6배속은 3장이 모두 접수 완료된 뒤에만 시작한다. 보너스는 누른 시각으로 이미 정해져 있어 영향이 없다.
- `document.hidden`이 되면 PAUSED로 바꾸고, 돌아와도 자동으로 재개하지 않는다. delta는 50ms로 제한한다.
- 크기가 바뀌어도 시간, 선택, 접수 상태를 유지한다.
- 다시 하기는 학과, 경쟁률, 타이머, 대기, 도장, 색종이를 모두 초기화한다.
- 저장소가 막혀도 게임은 끝까지 동작한다.
- `location.hash === '#demo'`이면 고정 시드로 t = 38초, 가군 1장 접수 상태를 보여 준다. QA 썸네일 전용이며 점수는 저장하지 않는다.
- **생성 규칙 점검:** 시드 1,000개로 판을 만들어 다음을 확인한다.
  - 학과 9개가 겹치지 않는다.
  - 군마다 합격 가능 학과와 불합격 학과가 하나 이상 있다.
  - `F + 0.6 × E`의 5.0 기준 판정이 최종 합격 여부와 항상 같다.
  - 모든 `F`가 0보다 크다.

## Must not

- 실제 대학, 학과 순위, 입시 업체, 원서접수 사이트의 이름, 로고, 화면을 쓰거나 흉내 내지 않는다.
- 실제 경쟁률이나 합격선을 넣지 않고, 합격 예측이나 지원 조언처럼 보이게 하지 않는다.
- 수험생, 재수생, 특정 학교·전공·지역을 놀리지 않는다. "탈락", "실패", "인생" 같은 말로 결과를 표현하지 않는다.
- 성적, 등급, 이름을 입력받지 않는다.
- 돈을 걸거나 배당을 연상시키는 표현을 쓰지 않는다.
- 불합격 화면에 우는 얼굴, 빨간 X, 놀리는 소리를 쓰지 않는다.
- 네트워크 요청, 외부 글꼴, 래스터 이미지, 영상을 쓰지 않는다.
- `alert`, `confirm`, `prompt`, `window.open`, 페이지 이동, 소리 자동 재생을 쓰지 않는다.
