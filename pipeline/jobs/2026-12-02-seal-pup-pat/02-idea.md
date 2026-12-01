# Idea and spec: 아기 물범 쓰다듬기 / Pat the Seal Pup

Agent: Claude (Opus), planner.

## Concepts scored

점수는 1~5점이고, 네 항목은 첫 10초 안에 느끼는 재미, 독창성, 한국어 검색·공유 수요, 한 HTML 파일로 만들 수 있는지입니다. 만점은 20점입니다.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| **아기 물범 쓰다듬기**: 얼음 위 물범을 쓰다듬어 오늘 가장 좋아하는 곳(최애 부위)을 찾아 행복 게이지를 채움 | **cool** | **5/4/3/5 = 17** | **선택.** 처음 쓰다듬는 순간부터 반응이 옵니다. 최애 부위가 날마다 바뀌어 매일 다시 할 이유가 생기고, 결과는 짧은 공유 문구로 남깁니다. 기존 동물 아이템과 같은 동물이 없습니다. 곰, 고슴도치, 펭귄, 카피바라, 눈오리와 겹치지 않습니다. |
| 아무도 안 쓴 답: 하루 7문제, 문제당 25초. 흔하지 않은 정답일수록 높은 점수 | games | 4/5/4/2 = 15 | 보류. 희귀도 사전을 ko와 en 두 벌로 손수 만들어야 해서 빌드 부담이 큽니다. 사전에 없는 정답을 처리하는 규칙도 아직 정하지 못했습니다. 사전 규모를 정한 뒤 다시 검토합니다. |
| 연말정산 놓친 공제 체크리스트 (교육비, 기부금) | tools | 3/2/4/3 = 12 | 보류. 리서치 수치의 신뢰도가 low입니다. 기부금, 의료비, 월세 세액공제 계산기는 이미 큐에 있습니다. |

## Meta

- slug `seal-pup-pat`, category `cool`, kind `game`, aspect `9/16`, date `2026-12-02`
- tags: ko `힐링게임`, `물범`; en `healing`, `seal`
- title: ko `아기 물범 쓰다듬기`; en `Pat the Seal Pup`
- desc ko: 얼음 위 아기 물범을 살살 쓰다듬어 행복 게이지를 채워요. 물범이 오늘 가장 좋아하는 곳은 매일 바뀌어요. 몇 초 만에 찾을 수 있을까요?
- desc en: Gently pat a fluffy seal pup on the ice until its heart meter is full. Its favorite spot changes every day, so how fast can you find it?
- howto ko: 손가락이나 마우스로 물범을 문질러 쓰다듬으세요. 반응이 클수록 좋아하는 곳이에요. 너무 빠르게 문지르면 깜짝 놀라요. 키보드는 방향키로 장갑을 움직이고 스페이스를 누르고 있으면 쓰다듬어요. 하트가 100%가 되면 끝!
- howto en: Rub the pup with your finger or mouse. Bigger reactions mean a better spot, but rubbing too fast startles it. On a keyboard, move the mitten with the arrow keys and hold Space to pat. Fill the heart to 100% to finish.
- about ko: 최애 부위는 날짜마다 정해져서 오늘은 누구에게나 같아요. 친구와 기록을 비교해 보세요. 진짜 야생 물범은 만지거나 가까이 가면 안 돼요. 멀리서 조용히 바라봐 주세요. 물범과 그림은 모두 하루한판이 직접 그렸어요.
- about en: The favorite spot is set by the date, so it is the same for everyone today. Compare times with friends. Never touch or approach a real wild seal. Watch quietly from a distance. The pup and all art here are original.

## Pitch

옅은 하늘색 겨울 바다에 둥근 얼음 조각이 떠 있고, 그 위에 하얗고 복슬한 아기 물범이 누워 있습니다.

1. 화면을 문지르면 물범이 바로 반응합니다. 실눈을 뜨고, 하트가 나오고, "끼잉" 소리를 냅니다.
2. 부위는 여섯 곳입니다. 오늘 날짜에 따라 그중 한 곳이 최애(×3), 한 곳이 차애(×2)가 됩니다. 반응이 클수록 최애에 가깝습니다.
3. 하트 게이지가 100%가 되면 물범이 배를 보이며 뒹굽니다. 걸린 시간이 점수이고, 오늘의 최애 부위가 공개됩니다.
4. 기록은 "🦭 14.2초 만에 행복 100%"처럼 짧은 문구로 복사해 공유합니다. 최애 부위는 공유 문구에 넣지 않아 스포일러가 되지 않습니다.

## Flow

1. **START**
   - 배경에는 얼음 위에서 자는 물범 미리보기(zZ 애니메이션)를 보여 줍니다.
   - 큰 제목, 한 줄 설명, "쓰다듬으러 가기" 버튼이 있습니다.
   - 오른쪽 위에 밤 모드 🌙/☀️ 토글과 소리 🔊/🔇 토글이 있습니다.
   - 오늘 이미 기록이 있으면 "오늘 첫 기록 {t}초"를 작게 표시합니다.
2. **PLAY**
   - 위쪽에 하트 게이지 바(0~100%)와 타이머가 있습니다. 타이머는 첫 쓰다듬기부터 흐릅니다.
   - 가운데에 물범이 있고, 포인터 위치에는 벙어리장갑 커서 🧤(캔버스에 그림)가 따라다닙니다.
   - 타이머가 아직 0이면 "물범을 살살 문질러 보세요"라는 안내 말풍선을 띄웁니다.
   - 게이지 25%, 50%, 75%에서 표정이 바뀝니다. 한쪽 눈 감기, 두 눈 감고 미소, 몸을 살짝 기울이기 순서입니다.
   - 20초가 지나도록 최애 부위를 한 번도 쓰다듬지 않았으면 힌트를 줍니다. 4초마다 최애 부위에서 반짝이 3개가 0.6초 동안 떠오르고, 말풍선 hint를 한 번 띄웁니다.
3. **FINISH 연출** (약 1.6초)
   - 물범이 배를 보이며 옆으로 뒹굴고, 하트 파티클 30개가 터지고, 화면이 살짝 흰빛으로 번쩍입니다.
   - 이 동안 입력은 무시합니다.
4. **RESULT**
   - 카드에 다음 내용을 보여 줍니다.
     - "행복 100%!"
     - 기록 {t}초(소수 첫째 자리)
     - 최고 기록과, 최고 기록을 새로 세웠을 때 "신기록!" 배지
     - "오늘의 최애: {zone} / 차애: {zone2}"
   - 버튼은 [다시 하기] (큰 기본 버튼)와 [기록 복사]입니다.
   - 아래에 "내일은 다른 곳을 좋아할지도 몰라요" 문구를 둡니다.

## Controls

- **Pointer**
  - 주 포인터만 씁니다(`isPrimary`). 누른 채 움직인 거리가 쓰다듬기로 계산됩니다.
  - 움직이지 않고 짧게 탭하면(이동 6px 미만, 250ms 이내) "콕" 반응을 하고 게이지가 +0.5% 오릅니다. 탭 반응의 쿨다운은 300ms입니다.
  - `pointercancel` 이벤트가 오거나 포인터가 캔버스 밖으로 나가면 쓰다듬기를 끝냅니다.
- **Keyboard**
  - 방향키는 장갑을 논리 좌표 기준 220px/s로 움직입니다.
  - Space나 Enter를 누르고 있으면 쓰다듬습니다. 누르고 있는 동안 장갑이 x축으로 ±14px, 3Hz로 자동 흔들리고, 이 움직임을 쓰다듬기 거리로 셉니다.
  - START와 RESULT 화면에서 Enter는 시작 또는 다시 하기입니다. R은 다시 하기, C는 기록 복사, N은 밤 모드, M은 소리 토글입니다.
  - 게임에 쓰는 키는 모두 `preventDefault`합니다.
- **Touch**
  - 캔버스에 `touch-action:none`을 줍니다. 버튼 높이는 최소 48px입니다.

## Scene and zones

- 논리 장면 크기는 360×640입니다. 창 크기에 맞춰 contain으로 맞추고 가운데 정렬합니다. 남는 여백은 바다 배경으로 채웁니다.
- 물범은 정면을 보고 엎드린 자세입니다. 머리는 원(180,300, r 70), 몸통은 타원(180,410, rx 95, ry 85)입니다.
- 부위 판정은 아래 타원으로 하고, 겹치면 표의 순서가 앞선 부위가 우선합니다. 어느 부위에도 들지 않은 곳은 게이지가 오르지 않습니다.

| # | key | ko | en | 타원 (cx, cy, rx, ry) |
|---|---|---|---|---|
| 0 | chin | 턱 밑 | Chin | (180,350, 30,16) |
| 1 | cheeks | 수염 볼 | Whisker cheeks | (138,318, 26,20)와 (222,318, 26,20) |
| 2 | forehead | 이마 | Forehead | (180,262, 45,24) |
| 3 | flippers | 앞지느러미 | Front flippers | (100,420, 22,34)와 (260,420, 22,34) |
| 4 | tail | 꼬리 지느러미 | Tail flippers | (180,515, 40,18) |
| 5 | belly | 배 | Belly | (180,430, 60,50) |

- 털빛은 날짜별로 3종 중 하나를 고릅니다.
  - 순백: 털 #f7f9fb, 그림자 #dfe7ee
  - 크림: 털 #fbf4e6, 그림자 #eadfc8
  - 은회색 점박이: 털 #e3e8ee, 그림자 #c9d2dc. 몸에 회색 점 12개를 고정 위치에 찍습니다.
- 눈은 큰 검정 원에 흰 하이라이트 두 개를 넣습니다. 코는 작은 역삼각형, 수염은 좌우 3가닥씩입니다.
- 원작성 규칙: 말이나 기존 쓰다듬기 게임의 캐릭터, 구도, UI를 참고해 따라 그리지 않습니다.

## Daily seed

- 키는 로컬 날짜 `YYYY-MM-DD`입니다. seed는 이 키의 FNV-1a 32비트 해시이고, PRNG는 mulberry32(seed)를 씁니다.
- 뽑는 순서는 고정합니다.
  1. 최애 = 0~5 중 하나
  2. 차애 = 나머지 다섯 중 하나
  3. 털빛 = 0~2 중 하나
- 라운드를 시작할 때 날짜 키를 고정합니다. 플레이 중에 자정이 지나도 그 라운드는 시작한 날짜 기준으로 진행합니다.

## Petting math

- 매 프레임 dt는 50ms를 넘지 않게 자릅니다.
- 포인터가 눌린 상태에서 이번 프레임 이동 거리 d와 속도 v = d/dt를 논리 px 단위로 계산합니다.
- 배율 m은 최애 3, 차애 2, 나머지 부위 1, 부위 밖 0입니다.
- 속도에 따라 다음처럼 처리합니다.
  - v ≤ 900: 게이지 += min(d, 600·dt) × 0.006 × m (단위 %). 너무 빠르게 문질러도 이득이 없도록 이동 거리를 600px/s 기준으로 자릅니다.
  - v > 900 상태가 0.15초 넘게 이어지면 "깜짝!" 반응을 합니다. 게이지가 −3% 줄고, 물범이 0.2초 움찔하고, 1초 동안 게이지가 오르지 않습니다. 쿨다운은 1.5초입니다.
- 1.5초 동안 게이지가 오르지 않으면 초당 −1.5%씩 줄어듭니다. 하한은 0입니다.
- 목표 체감 시간은 최애를 바로 찾으면 약 18초, 일반 부위만 쓰다듬으면 약 55초입니다.
- 100%가 되면 FINISH로 넘어갑니다. 실패 조건은 없습니다.
- 타이머는 첫 쓰다듬기에서 시작하고, `document.hidden`이면 멈춥니다. 기록은 0.1초 단위로 내림합니다.

## Reactions (배율별)

| m | 표정·모션 | 파티클 | 소리 | 말풍선 (확률 25%, 쿨다운 2.5초) |
|---|---|---|---|---|
| 3 | 눈을 ^^ 모양으로 감고, 볼 홍조가 진해지고, 앞지느러미를 파닥(±10°, 4Hz) | 하트 3~4개/초, 크게 | 끼잉 + 그르릉 | 최애 문구 풀 |
| 2 | 미소, 볼 홍조 연하게 | 하트 1~2개/초 | 끼잉 (작게) | 차애 문구 풀 |
| 1 | 눈 깜빡 | 작은 반짝이 1개/초 | 없음 | 보통 문구 풀 |
| 깜짝 | 눈을 동그랗게 뜨고 몸을 뒤로 4px | "!" 표시 | 짧은 삑 | startle |

- 파티클 총수는 최대 60개입니다.
- prefers-reduced-motion이면 파닥임과 움찔 모션을 끄고, 파티클은 절반만 내며, 하트는 페이드만 합니다.

## Visual design

- **팔레트 (낮)**
  - 하늘: #cfe8f7에서 #eaf6fc로 가는 그라데이션
  - 바다: #7fb6d6
  - 얼음: #f4fbff, 테두리 #bcd9ea
  - 하트: #ff6f8e
  - UI 글자: #22324a
  - 기본 버튼: #ff8fa6 바탕에 흰 글자
- **밤 모드**
  - 하늘은 #14203a에서 #263a63으로 가는 그라데이션, 바다는 #1d3557입니다.
  - 별 40개가 반짝이고 달이 하나 뜹니다.
  - 물범 털은 밝기를 85%로 낮추고, 하트는 #ff9fb4로 바꿉니다.
- **연출**
  - 얼음은 사인파로 위아래 ±3px 천천히 흔들립니다. 주기는 4초입니다.
  - 물범은 숨쉬기 스케일 1.00~1.02를 반복합니다. 주기는 2.4초입니다.
- **UI**
  - 하트 게이지는 둥근 바에 ❤️ 아이콘을 붙입니다. 이정표에 닿을 때마다 바가 0.15초 동안 1.1배로 튀어 오릅니다.
  - 글꼴은 system-ui를 쓰고, 숫자에는 `font-variant-numeric: tabular-nums`를 줍니다.
- **크기와 레이아웃**
  - 캔버스는 `100dvh`로 창을 채우고 DPR은 최대 2로 제한합니다. 페이지 스크롤은 없습니다.
  - 320px 폭에서도 제목 22px, 버튼 48px 높이를 유지합니다.
  - 넓은 화면에서는 UI 열의 최대 폭을 480px로 하고 가운데 정렬합니다. 배경은 창 전체를 덮습니다.
- **RESULT 카드**: 흰 반투명 카드(blur 없이 rgba 0.9)입니다. 신기록 배지는 −6° 회전한 빨간 도장 모양이고, 스케일 2→1로 0.25초 동안 찍힙니다.

## Sound (기본 꺼짐, Web Audio 합성)

- 끼잉: sine 900→1300Hz 스윕, 120ms, gain 0.05. 차애에서는 gain 0.03입니다.
- 그르릉: 최애를 쓰다듬는 동안 triangle 160Hz를 26Hz 트레몰로로 흔들고, gain 0에서 0.03까지 100ms에 걸쳐 올립니다. 쓰다듬기를 멈추면 150ms 동안 페이드아웃합니다.
- 깜짝: square 600Hz, 60ms, gain 0.03.
- 완료: 아르페지오 C5, E5, G5, C6. 음마다 90ms, sine, gain 0.05.
- AudioContext는 첫 사용자 제스처 이후에만 만듭니다. 음소거 설정은 저장합니다.

## Copy (기록 복사)

- `navigator.clipboard.writeText`를 쓰고, 실패하면 숨긴 textarea와 `execCommand('copy')`로 대신합니다. 성공과 실패 모두 토스트로 알립니다.
- 공유 문구 ko: `🦭 아기 물범 쓰다듬기 {date}\n{t}초 만에 행복 100% ❤️\n오늘의 최애 부위는 비밀 🤫\nplay.mesisi.net`
- 공유 문구 en: `🦭 Pat the Seal Pup {date}\nHeart full in {t}s ❤️\nToday's favorite spot is a secret 🤫\nplay.mesisi.net`
- {t}는 이번 기록입니다. 오늘 두 번째 판 이후라면 뒤에 `(오늘 첫 기록 {t0}초)` / `(first try today {t0}s)`를 붙입니다.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 아기 물범 쓰다듬기 | Pat the Seal Pup |
| startSub | 살살 쓰다듬어 오늘의 최애 부위를 찾아 주세요 | Pat gently and find today's favorite spot |
| startBtn | 쓰다듬으러 가기 | Go pat the pup |
| todayFirst | 오늘 첫 기록 {t}초 | First try today: {t}s |
| guide | 물범을 살살 문질러 보세요 | Rub the pup gently |
| hint | 음... 거기도 좋지만 더 좋은 데가 있어요 | Mmm, nice, but there's a better spot |
| startle | 깜짝! 너무 빨라요 | Eek! Too fast |
| loveLines | 끼잉~ 거기예요 거기! / 행복해서 녹아요 / 하루 종일 해 주세요 | Squee, right there! / Melting with joy / Do this all day |
| likeLines | 오, 좋아요 / 기분 좋아요 / 조금만 더 | Oh, nice / That feels good / A bit more |
| okLines | 음, 괜찮아요 / 끼잉? / 거기도 나쁘지 않아요 | Hmm, okay / Squee? / Not bad there |
| heart | 행복 | Happy |
| done | 행복 100%! | Heart full! |
| time | 기록 {t}초 | Time {t}s |
| best | 최고 기록 {t}초 | Best {t}s |
| newBest | 신기록! | New best! |
| fav | 오늘의 최애: {z} · 차애: {z2} | Today's favorite: {z} · runner-up: {z2} |
| tomorrow | 내일은 다른 곳을 좋아할지도 몰라요 | Tomorrow it may love a different spot |
| retry | 다시 하기 | Pat again |
| copy | 기록 복사 | Copy result |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| night / day | 밤 모드 / 낮 모드 | Night mode / Day mode |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| zones | 턱 밑 / 수염 볼 / 이마 / 앞지느러미 / 꼬리 지느러미 / 배 | Chin / Whisker cheeks / Forehead / Front flippers / Tail flippers / Belly |
| wildNote | 진짜 야생 물범은 만지면 안 돼요 | Never touch a real wild seal |

- wildNote는 START 화면 하단에 작은 글씨로 표시합니다.

## localStorage (try/catch, prefix `spp:`)

- `spp:best`: 최고 기록 초(숫자 문자열)
- `spp:day`: JSON `{ "d": "YYYY-MM-DD", "first": 14.2, "plays": 3 }`. 날짜가 다르면 덮어씁니다.
- `spp:sound`: "1" 또는 "0", 기본 "0"
- `spp:night`: "1" 또는 "0". 기본값은 처음 열 때 로컬 시각이 19시~6시면 "1"이고, 사용자가 한 번 바꾸면 그 값을 저장합니다.

## Edge cases

- 멀티터치에서는 두 번째 손가락을 무시합니다. 주 포인터를 떼면 쓰다듬기가 끝납니다.
- 플레이 중에 창 크기가 바뀌면 스케일만 다시 계산합니다. 게이지, 타이머, 파티클 상태는 유지합니다.
- 탭이 숨겨지면 타이머, 감소, 애니메이션, 소리를 모두 멈춥니다. 돌아오면 dt를 다시 50ms로 제한합니다.
- 다시 하기는 게이지, 타이머, 힌트 상태, 파티클을 0으로 되돌립니다. 날짜 시드, 밤 모드, 소리 설정은 유지합니다.
- FINISH 연출 중의 입력은 무시하고, RESULT 진입 후 300ms 동안은 버튼 연타를 막습니다.
- localStorage가 막혀 있어도 플레이는 정상입니다. 이때 최고 기록은 세션 메모리에만 둡니다.
- `location.hash === '#demo'`이면 게이지 72%, 최애 반응 중인 PLAY 화면을 정지 상태로 보여 줍니다. QA 썸네일 전용입니다.
- 키보드 장갑은 논리 장면 360×640 밖으로 나가지 않게 막습니다.

## Must not

- 네트워크, 외부 폰트, 외부 이미지를 쓰지 않습니다. 물범과 배경은 모두 canvas로 그리며 래스터 이미지는 넣지 않습니다. 파일 크기는 60KB 이하로 합니다.
- Pet The Horse나 다른 쓰다듬기 게임의 이름, 캐릭터, 아트, UI 배치를 따라 하지 않습니다. 말은 등장하지 않습니다.
- 실제 동물 보호 단체, 브랜드, 실존 인물, 캐릭터 IP를 쓰지 않습니다.
- 야생동물을 만져도 된다는 인상을 주지 않습니다. wildNote와 about 문구는 반드시 유지합니다.
- 물범이 아파하거나 화내는 연출을 넣지 않습니다. 실패 화면과 벌칙도 없습니다. "깜짝"은 귀여운 움찔 정도로만 표현합니다.
- alert, confirm, prompt, window.open, 페이지 이동을 쓰지 않습니다. 소리는 자동 재생하지 않습니다.
