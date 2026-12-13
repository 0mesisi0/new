# Idea and spec: 안 끝나는 1분 / The Minute That Won't End

## Concepts scored

점수는 1–5점이며 순서대로 첫 10초 재미, 독창성, 한국 검색·공유 수요, 단일 HTML 구현 난이도입니다. 만점은 20점입니다.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 동지 긴 밤 촛불 지키기: 12/22 가장 긴 밤에 바람을 막아 촛불을 아침까지 지키는 게임 | games | 4/3/3/4 = 14 | 동지 수요는 확실함. 다만 `draft-detective`(외풍)와 `dongji-dumpling-puzzle`(동지)이 이미 있어 겹쳐 보임. 보류 |
| 연말정산 환급 미리보기 2026 | tools | 3/2/5/3 = 13 | 검색 수요는 최상. 하지만 카드·연금 계산기가 이미 있고 의료비·월세·고향사랑 계산기도 대기 중이라 주제가 겹침. 세법 정확도 위험도 있음. 제외 |
| **안 끝나는 1분**: 보고 있으면 느려지고 딴 데를 보면 빨라지는 가짜 시계 | **weird** | **5/4/4/5 = 18** | **선택.** "이 순간이 영원할 것 같다"는 재유행 정서를 대사나 캐릭터 없이 장면만으로 살림. 결과 화면 "화면 속 1분 = 실제 4분 12초"는 공유하기 좋음 |

## Meta

- slug `endless-minute`, category `weird`, kind `game`, aspect `9/16`, date `2026-12-14`
- tags: ko `시간`, `기다림`, `1분`; en `time`, `waiting`, `minute`
- title: ko `안 끝나는 1분`; en `The Minute That Won't End`
- desc ko: 회의 마지막 1분, 다운로드 99%, 세탁기 '1분 남음'… 시계를 보면 볼수록 느려져요. 딴짓을 해야 끝나는 이상한 1분을 버텨 보세요.
- desc en: The last minute of a meeting, a download stuck at 99%, the washer's "1 min left". The longer you watch the clock, the slower it gets. Look away to escape.
- howto ko: 기다릴 장면을 고르세요. 시계를 계속 보고 있으면 점점 느려져요. '딴 데 보기'(스페이스바)를 누르면 시간이 빨리 가지만 시계가 안 보여요. 0이 되면 실제로 몇 초 걸렸는지 알려 줘요.
- howto en: Pick a moment to wait through. Staring at the clock slows it down. Tap "Look away" (Space) and time speeds up, but you can't see the clock. When it hits zero, you see how long it really took.
- about ko: "지켜보는 냄비는 끓지 않는다"는 말을 장난감으로 만들었어요. 시계는 일부러 거짓말을 해요. 기록은 이 기기에만 저장돼요.
- about en: A toy version of "a watched pot never boils". The clock lies on purpose. Records stay on this device.

## Pitch

1분이 남은 익숙한 장면 6개 중 하나를 고릅니다. 회의, 수업 종료, 다운로드 99%, 신호 대기, 전자레인지, 세탁기입니다.

- **시계를 보는 동안:** 가상의 1분이 점점 느리게 흐릅니다. 초침이 끈적하게 늘어지고 째깍 소리도 띄엄띄엄 납니다.
- **딴 데 보기:** 시계가 커버로 완전히 가려지고 창밖 눈 풍경과 딸깍거리는 볼펜이 나옵니다. 이때는 시간이 2.4배로 흐르지만 화면에서 확인할 방법이 없습니다.
- **끝나면:** 결과 카드에 "화면 속 1분 = 실제 {mm:ss}", 확인한 횟수, 볼펜 딸깍 횟수와 칭호가 나옵니다.

시계를 몇 번이나 다시 확인하고 싶어지는지가 이 장난감의 웃음 포인트입니다.

## Flow

1. **START**
   - 제목, 부제, 장면 카드 6개(2×3 그리드, 각 카드 최소 88px)가 나옵니다.
   - 마지막으로 고른 장면은 테두리로 강조합니다.
   - 카드를 탭하면 바로 PLAY로 넘어갑니다. Enter를 누르면 강조된 장면으로 시작합니다.
   - 우상단에는 음소거 토글이 있습니다.
2. **PLAY: 시계 보기 모드(기본)**
   - 화면 중앙에 장면별 디스플레이(아래 Scenes 표 참고)가 있고, 위에는 장면 이름이 표시됩니다.
   - 하단에는 큰 버튼 [🙈 딴 데 보기]가 있습니다.
   - 연속으로 45초 넘게 보고만 있으면 말풍선 힌트를 띄웁니다. 플레이당 한 번만 띄웁니다.
3. **PLAY: 딴 데 보기 모드**
   - 시계 위로 불투명 커버가 200ms 동안 아래에서 올라옵니다.
   - 커버에는 창문 너머 눈 내리는 풍경과 큰 볼펜 🖊️ 버튼이 있습니다. 볼펜을 누를 때마다 딸깍 소리와 함께 카운트가 올라갑니다.
   - 하단 버튼 [👀 확인하기]를 누르면 커버가 내려가고 peek 카운트가 1 올라갑니다.
   - 6~10초마다 랜덤한 속마음 말풍선이 1.8초 동안 떴다 사라집니다. 문구는 아래 Strings 표에 있습니다.
4. **END**
   - 가상 남은 시간 R이 0이 되면 커버가 자동으로 내려갑니다.
   - 0을 가리키는 디스플레이와 장면별 완료 문구가 나오고 0.12초 흔들림, 파티클, 딩 소리가 이어집니다.
   - 1.2초 뒤 RESULT로 넘어갑니다.
5. **RESULT**
   - 카드 구성:
     - 장면 이모지와 이름
     - 큰 글씨의 "화면 속 1분 = 실제 {mm:ss}"
     - 배율 "×{ratio}" (소수 한 자리)
     - 확인 {peeks}번, 볼펜 딸깍 {clicks}번
     - 칭호와 이모지
     - 이 장면의 최단·최장 기록. 갱신했으면 "NEW" 배지를 붙입니다.
   - 버튼은 [다시 기다리기] [다른 장면] [결과 복사] 세 개입니다.

## Controls

- **Pointer:** 모든 조작은 탭이나 클릭으로 합니다. 버튼 높이는 최소 56px입니다.
- **START 키:** 1–6은 장면 선택과 동시에 시작합니다. 화살표는 강조를 옮기고 Enter는 시작합니다.
- **PLAY 키:** Space는 딴 데 보기와 확인하기를 토글합니다. 딴 데 보기 모드에서는 B나 Enter로 볼펜을 딸깍합니다.
- **RESULT 키:** R 또는 Enter는 같은 장면을 다시 시작합니다. S는 장면 선택으로 돌아가고 C는 결과를 복사합니다.
- **공통:** M으로 음소거를 토글합니다.
- 게임 키와 터치에는 `preventDefault`를 호출합니다. 플레이 영역에는 `touch-action:none`을 줍니다.

## Time model

```
상태: R = 60 (가상 남은 초), w = 0 (연속 응시 초), mode = 'clock' | 'away'
매 프레임 dt = min(실제 경과초, 0.05), document.hidden이면 루프 정지(실측 시간도 정지)
realElapsed += dt
clock 모드: w += dt
            rate = 1 / (1 + 0.45 * w)
            if R < 5: rate *= 0.5
            rate = max(0.04, rate)
away 모드:  w = max(0, w - 3 * dt)
            rate = 2.4
R -= rate * dt
R <= 0 이면 END
```

- 딴 데만 보면 최소 약 25초, 응시만 하면 최대 약 25분이 걸립니다. 상한은 0.04 하한 덕분에 보장됩니다.
- 화면에 표시하는 값은 R을 올림한 정수 초입니다. 째깍 소리는 이 정수가 바뀔 때만 냅니다. 그래서 느려질수록 소리 간격도 실제로 벌어집니다.
- 초침이나 진행 바는 R을 연속값으로 그려서, 늘어지는 느낌이 그대로 보이게 합니다.
- `ratio = realElapsed / 60`

## Scenes

| id | emoji | ko 이름 | en name | 디스플레이 | 완료 문구 ko / en |
|---|---|---|---|---|---|
| meeting | 📋 | 회의 끝나기 1분 전 | Last minute of the meeting | CSS 원형 벽시계(초침이 R에 연동) + 아래 `00:SS` | 회의를 마치겠습니다 / Meeting adjourned |
| bell | 🔔 | 수업 종료 1분 전 | One minute before the bell | 교실 벽시계(원형) + 칠판 배경색 | 딩동댕~ 쉬는 시간! / Ding! Break time! |
| download | 💾 | 다운로드 99% | Download stuck at 99% | 진행 바 + `{99 + (60−R)/60}%`, 소수 둘째 자리 | 다운로드 완료 / Download complete |
| crosswalk | 🚦 | 횡단보도 신호 대기 | Waiting at the crosswalk | 빨간 사람 아이콘 + 잔여 시간 막대(점 10개가 R/6마다 꺼짐) | 초록불! / Green light! |
| microwave | 🍱 | 전자레인지 마지막 1분 | Last minute on the microwave | 녹색 LCD `0:SS` | 띵! / Ding! |
| washer | 🫧 | 세탁기 '1분 남음' | The washer's "1 min left" | 드럼 회전 애니메이션 + 끝날 때까지 `1분` 고정 표시 | 세탁 완료 / Wash complete |

모든 그림은 CSS, SVG, 이모지로 그립니다. 실제 가전 브랜드, 신호기 제조사, 실제 학교 종소리 멜로디는 쓰지 않습니다.

## Titles (by ratio, peeks)

먼저 숨은 칭호를 판정합니다. `peeks ≥ 20`이면 "확인 중독자 / Compulsive Checker" 🔁를 줍니다.

그 외에는 ratio로 정합니다.

| ratio | ko | en | emoji |
|---|---|---|---|
| < 0.6 | 시간을 접은 사람 | The Time Folder | 🧺 |
| < 1.2 | 무심한 시간 여행자 | Casual Time Traveler | 🧳 |
| < 2.5 | 평범한 기다림러 | Ordinary Waiter | 🪑 |
| < 5 | 시계 감시 요원 | Clock Surveillance Agent | 🕵️ |
| ≥ 5 | 영원의 목격자 | Witness of Forever | ♾️ |

## Visual design

- **팔레트:**
  - 배경: 늦은 오후 사무실 톤 그라데이션 #f4efe6 → #e7dccb
  - 잉크 #2b2b33, 포인트 #e0453d, LCD 초록 #7cff9a on #0f1a12
  - 커버(딴 데 보기): 남색 밤하늘 #1d2433, 창틀 #c9a77c, 눈은 흰색 70% 알파
- **시계:** 초침이 지나간 자리에 짧은 잔상을 남깁니다. w가 커질수록 잔상을 길게 그려 시간이 늘어지는 느낌을 줍니다. reduced-motion에서는 잔상을 끕니다.
- **커버의 눈 파티클:** 약 40개, DPR은 최대 2입니다.
- **레이아웃:** 320px 폭에서 좌우 여백 16px입니다. 넓은 화면에서는 최대 폭 480px로 중앙 정렬합니다. 페이지 자체는 스크롤하지 않습니다.
- **결과 카드:** 종이 카드 스타일입니다. 칭호는 도장처럼 등장합니다(scale 2 → 1, −6° 회전). reduced-motion에서는 애니메이션 없이 표시합니다.
- **prefers-reduced-motion:**
  - 커버 슬라이드 대신 즉시 전환합니다.
  - 흔들림과 파티클을 끕니다.
  - 눈은 15개만 천천히 내립니다.

## Sound (off by default)

- **째깍:** 20ms 동안 2kHz 펄스, gain 0.03. clock 모드에서 표시 정수가 바뀔 때만 냅니다.
- **볼펜 딸깍:** 15ms 노이즈 버스트 두 번(간격 40ms), gain 0.05.
- **딩:** 880Hz 사인파, 0.6초 감쇠, gain 0.1.
- Web Audio는 첫 사용자 제스처 이후에만 생성합니다. 음소거 설정은 저장합니다.

## Copy text

- `navigator.clipboard.writeText`를 쓰고, 실패하면 숨긴 textarea와 `execCommand('copy')`로 폴백합니다. 성공이나 실패는 토스트로 알립니다.
- ko: `⏳ {scene}: 화면 속 1분이 실제로는 {mm:ss} (×{ratio}) / 확인 {peeks}번 / 칭호: {title} / play.mesisi.net`
- en: `⏳ {scene}: one on-screen minute took {mm:ss} for real (×{ratio}) / checked {peeks} times / Title: {title} / play.mesisi.net`

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 안 끝나는 1분 | The Minute That Won't End |
| startSub | 보고 있으면 느려지는 1분. 어떤 1분을 버텨 볼까요? | A minute that slows down when you watch it. Which one will you wait through? |
| pickScene | 장면 고르기 | Pick a moment |
| lookAway | 🙈 딴 데 보기 | 🙈 Look away |
| peek | 👀 확인하기 | 👀 Check the clock |
| penHint | 볼펜이라도 딸깍거려 볼까 | Maybe click the pen a bit |
| stareHint | 시계를 안 보면 빨라진대요… 진짜일까? | They say it goes faster if you don't look... really? |
| thought1 | 혹시 끝났나? | Is it over yet? |
| thought2 | 아직이겠지… | Probably not yet... |
| thought3 | 딱 한 번만 볼까 | Just one quick look? |
| thought4 | 참자, 참아 | Hold on, hold on |
| thought5 | 지금쯤이면 끝났을 텐데 | Surely it's done by now |
| resultHead | 화면 속 1분 = 실제 {mm:ss} | One on-screen minute = {mm:ss} for real |
| ratio | ×{ratio} 길게 느껴졌어요 | Felt ×{ratio} as long |
| peeks | 확인 {n}번 | Checked {n} times |
| clicks | 볼펜 딸깍 {n}번 | Pen clicks: {n} |
| bestFast / bestSlow | 최단 기록 / 최장 기록 | Fastest / Longest |
| newRecord | NEW | NEW |
| again / otherScene / copy | 다시 기다리기 / 다른 장면 / 결과 복사 | Wait again / Other moment / Copy result |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| foot | 이 시계는 일부러 거짓말을 해요 | This clock lies on purpose |

장면 이름, 완료 문구, 칭호는 위 표를 따릅니다.

## localStorage (in try/catch, prefix `emin:`)

- `emin:sound`: "1" 또는 "0", 기본값 "0"
- `emin:scene`: 마지막으로 고른 장면 id
- `emin:rec`: JSON `{ [sceneId]: { fast: 초, slow: 초 } }`

저장이 막혀 있어도 모든 기능이 동작해야 합니다. 이 경우 기록 줄은 숨깁니다.

## Edge cases

- 페이지가 숨겨지면(`document.hidden`) 루프와 realElapsed를 함께 멈추고, 돌아오면 dt를 0으로 다시 시작합니다. 탭 전환은 딴 데 보기로 치지 않습니다.
- 딴 데 보기와 확인하기 토글은 250ms 디바운스를 겁니다. 연타로 peek 수가 부풀지 않게 하기 위함입니다.
- 딴 데 보기 모드에서 R이 0이 되면 커버를 자동으로 내립니다. 이때는 peek로 세지 않습니다.
- 처음 딴 데 보기로 전환할 때는 peek가 아닙니다. 커버를 내릴 때만 셉니다.
- 리사이즈하면 상태를 바탕으로 다시 그리고 타이머는 유지합니다.
- "다시 기다리기"는 R, w, realElapsed, peeks, clicks, 힌트 플래그, mode를 모두 초기화합니다. 음소거와 장면 선택은 유지합니다.
- 딴 데 보기 모드에서는 화면 어디에도 R의 흔적이 없어야 합니다. 커버는 불투명이고 `document.title`도 갱신하지 않습니다.
- `location.hash === '#demo'`이면 microwave 장면에 realElapsed 198초, peeks 7, clicks 23을 넣고 바로 RESULT를 표시합니다. QA 썸네일 전용입니다.

## Must not

- 드라마 대사 원문("나 왜 이 순간이 영원할 것 같지?"), 드라마 이름, 등장인물, 배우를 쓰지 않습니다. 정서만 빌립니다.
- 실제 브랜드(가전, 학교, 회사, 신호 장비), 실제 알림음이나 멜로디를 쓰지 않습니다.
- 상사, 선생님, 직업, 집단을 조롱하지 않습니다. 유머의 대상은 기다리는 나 자신입니다.
- 퇴근(`clock-out`)과 라면(`ramen-wait`) 장면은 이미 있으므로 쓰지 않습니다.
- 시간 감각에 대한 과학적·의학적 주장을 하지 않습니다. "재미로 만든 거짓말 시계"라는 점을 분명히 합니다.
- 네트워크 요청을 일절 하지 않고, 래스터 이미지를 쓰지 않습니다(kind `game`).
- alert, confirm, prompt, window.open, 페이지 이동을 쓰지 않고, 소리를 자동 재생하지 않습니다.
