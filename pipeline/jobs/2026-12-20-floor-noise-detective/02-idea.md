# Idea and spec: 층간소음 범인 찾기 / Upstairs Thump Detective

Agent: Claude (Opus), planner.

## Concepts scored

점수는 1~5점입니다. 네 항목은 순서대로 첫 10초 안의 재미, 독창성, 한국어 검색·공유 수요, 한 HTML 파일로 만들 수 있는지입니다. 만점은 20점입니다.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| **층간소음 범인 찾기**: 6층×5호 아파트에서 벽에 귀를 대면 소리 크기로 거리 힌트가 나옵니다. 노크 6번 안에 쿵쿵 소리의 범인 집을 찾습니다. 문제는 날짜마다 하나씩 나옵니다 | **games** | **5/4/4/5 = 18** | **선택.** 유일하게 표를 받은 strike-ball-challenge(👍1)처럼 적은 정보로 답을 좁혀 가는 추리 게임입니다. 소재인 층간소음은 한국 아파트 생활에서 누구나 아는 이야기인데 기존 아이템과 큐에는 없습니다. 이모지 결과는 답을 드러내지 않아서 단톡방에 공유하기 좋습니다. |
| 난로 앞 강아지 배 긁기: 목표 없이 쓰다듬기만 하는 촉각 장난감 | cool | 5/2/3/5 = 15 | 보류. 리서치 1번의 고양이 쓰다듬기 게임과 결이 같습니다. 큐에 seal-pup-pat, snowy-hedgehog-brush, hippo-tooth-brush, capybara-yuzu-bath처럼 쓰다듬는 동물 장난감이 이미 4개 있어서 사이트가 한쪽으로 쏠립니다. |
| 연말정산 12/31 마감 남은 한도 점검기 | tools | 3/2/4/3 = 12 | 보류. 연금·카드·고향사랑 계산기가 이미 있고 월세 세액공제 계산기도 큐에 있어서 소재가 겹칩니다. 한도 수치 출처의 신뢰도도 low입니다. "오늘 동지야?" 한 줄 사이트(weird)는 dongji-dumpling-puzzle과 소재가 같아서 아예 뺐습니다. |

## Meta

- slug `floor-noise-detective`, category `games`, kind `game`, aspect `9/16`, date `2026-12-20`
- tags: ko `추리게임`, `층간소음`; en `deduction`, `puzzle`
- title: ko `층간소음 범인 찾기`; en `Upstairs Thump Detective`
- desc ko: 아파트 어딘가에서 쿵쿵 소리가 나요! 벽에 귀를 대면 소리 크기로 거리를 알 수 있어요. 노크 6번 안에 범인 집을 찾아보세요. 문제는 매일 바뀌어요.
- desc en: Something keeps going thump in the building. Listen at a window and the loudness tells you how far away it is. Find the noisy flat in 6 tries. New puzzle daily.
- howto ko: 창문을 누르면 그 집 벽에 귀를 대요. 쾅쾅은 한 걸음, 쿵쿵은 두 걸음, 쿵은 세 걸음 거리예요. 톡은 네다섯 걸음, 조용하면 여섯 걸음 이상 떨어져 있어요. 걸음 수는 층 차이와 호 차이를 더한 값이에요. 범인 집을 누르면 성공! 키보드는 방향키로 고르고 Enter나 Space로 들어요.
- howto en: Tap a window to listen at that flat. BANG means 1 step away, THUD 2, thump 3, tap 4-5, and silence 6 or more. Steps are floors apart plus flats apart. Tap the noisy flat itself to win. Keyboard: arrows to move, Enter or Space to listen.
- about ko: 오늘의 문제는 날짜로 정해져서 오늘은 누구에게나 같아요. 공유 결과에는 소리 색깔만 들어가서 정답이 드러나지 않아요. 범인은 모두 고양이, 로봇청소기 같은 귀여운 소동이고, 실제 이웃 이야기가 아니에요. 그림과 소리는 모두 하루한판이 직접 만들었어요.
- about en: The daily puzzle is set by the date, so everyone gets the same one today. Shared results show only colors, never the answer. Every culprit is a harmless mishap like a cat or a robot vacuum, never a real neighbor. All art and sound are original.

## Pitch

눈 덮인 겨울밤, 6층짜리 아파트 정면이 화면을 채우고 창문 30개에 노란 불이 켜져 있습니다. 어디선가 "쿵… 쿵…" 소리가 납니다.

1. 창문 하나를 누르면 종이컵 👂 아이콘이 붙고, 그 집 벽에서 들리는 소리가 색깔 있는 의성어로 크게 튀어나옵니다. 쾅쾅!, 쿵쿵, 쿵, 톡, 조용 다섯 단계입니다.
2. 소리 크기는 범인 집까지의 걸음 수(층 차이 + 호 차이)로 정해집니다. 플레이어는 두세 번 만에 후보를 좁힙니다.
3. 범인 집을 누르면 창문이 활짝 열립니다. 냉장고에서 뛰어내린 고양이 🐈 같은 범인이 튀어나와 "죄송해요, 고양이가 또…"라고 사과합니다.
4. 결과는 `🔨 3/6 🟧🟨🎯`처럼 색 이모지로 복사합니다. 위치는 드러나지 않습니다.

## Flow

1. **START**
   - 배경은 아파트 정면이고, 창문 불빛이 은은하게 깜빡입니다. 눈이 내리고 2.4초마다 화면이 1px 흔들리는 "쿵" 연출이 나옵니다.
   - 큰 제목과 한 줄 설명(startSub) 아래에 버튼이 두 개 있습니다.
     - [오늘의 문제] (기본 버튼)
     - [연습 한 판] (보조 버튼)
   - 오늘의 문제를 이미 끝냈으면 [오늘의 문제] 자리에 "오늘 기록 {n}/6 ✔" 또는 "오늘은 못 찾았어요"를 보여 줍니다. 누르면 오늘 결과 화면을 다시 엽니다.
   - 오른쪽 위에 소리 🔊/🔇 토글이 있고, 그 옆 ❔를 누르면 규칙 카드가 열립니다.
2. **PLAY**
   - 위쪽 바:
     - 모드 라벨 "오늘의 문제 12.20" 또는 "연습"
     - 남은 기회 점 6개(●●●●○○)
     - ❔ 버튼
   - 가운데: 건물 격자입니다. 6행(위가 6층)×5열(왼쪽이 1호)이고, 각 칸이 창문 버튼입니다. 왼쪽 벽면에 층 숫자, 위 지붕 아래에 호 숫자를 작게 씁니다.
   - 아래: 범례 칩 5개(쾅쾅 1 · 쿵쿵 2 · 쿵 3 · 톡 4~5 · 조용 6+)와 "걸음 = 층 차이 + 호 차이" 한 줄을 둡니다.
   - 첫 노크 전에는 말풍선으로 guide를 띄웁니다.
   - 노크 연출(약 0.5초):
     - 창문이 x축으로 ±3px 흔들립니다.
     - 의성어가 창문 위로 스케일 0.6→1.3→1로 튀어나왔다가 칸 안에 작게 남습니다.
     - 창문 유리가 단계 색으로 물듭니다.
     - 소리 크기에 비례해 건물 전체가 흔들립니다(쾅쾅 4px, 쿵쿵 2px, 그 외 0).
   - 이미 노크한 칸을 다시 누르면 기회를 쓰지 않고 그 칸의 소리 단어를 0.6초 강조합니다.
   - 노크 중에는 입력을 300ms 잠급니다.
3. **FOUND 연출** (약 1.4초): 창문이 열리는 애니메이션과 함께 범인 이모지가 바운스하며 튀어나오고, 사과 말풍선과 별 파티클 24개가 나옵니다. 이 동안 입력은 무시합니다.
4. **MISS 연출** (6번째 노크가 빗나간 경우, 약 1.2초): 정답 창문이 깜빡이며 열리고 범인이 고개를 내밉니다. 문구는 missReveal입니다.
5. **RESULT 카드**
   - 큰 제목 found 또는 missed와 범인 한 줄({unit}호 {culprit})을 보여 줍니다.
   - 노크 기록 이모지 줄(예: 🟦🟨🟧🎯)을 보여 줍니다.
   - 오늘의 문제였다면:
     - 통계 4칸: 플레이, 성공률, 연속, 최고 연속
     - 1~6회 분포 막대(이번 기록은 강조색)
   - 연습이었다면 이번 횟수, 연습 최고 기록, 신기록 배지를 보여 줍니다.
   - 버튼:
     - [연습 한 판 더] (큰 기본 버튼, retry)
     - [결과 복사]
     - [처음으로]
   - 오늘의 문제였다면 아래에 "내일 새 문제가 와요"를 둡니다.

## Controls

- **Pointer:** 창문 버튼을 `pointerup`으로 판정합니다. 주 포인터만 씁니다. 누른 뒤 12px 넘게 움직이면 취소합니다.
- **Keyboard:**
  - 방향키로 커서를 옮깁니다. 커서는 굵은 흰 테두리이고 끝에서 멈춥니다.
  - Enter나 Space로 노크합니다.
  - START에서 Enter는 오늘의 문제, P는 연습입니다.
  - RESULT에서 Enter나 R은 연습 한 판 더, C는 결과 복사, Esc는 처음으로입니다.
  - M은 소리 토글, ?나 H는 규칙 카드입니다.
  - 게임에 쓰는 키는 모두 `preventDefault`합니다.
- **Touch:** 게임 영역에 `touch-action:none`을 줍니다. 창문 칸은 최소 44×44px이고, 그 외 버튼은 높이 48px 이상입니다.
- **접근성:**
  - 창문은 `<button>`이고 `aria-label`은 `"{f}0{u}호"` 또는 `"{f}0{u}호, {소리}"`입니다.
  - 노크 결과는 `aria-live="polite"` 영역에도 씁니다.
  - 색만으로 구분하지 않도록 칸 안에 소리 단어를 남깁니다.

## Puzzle rules

- 격자는 층 f = 1..6, 호 u = 1..5입니다. 호수 표기는 `${f}0${u}호`(예: 403호)이고, 영어는 `Flat ${f}0${u}`입니다.
- 범인 칸은 S = (fs, us), 노크한 칸은 K = (fk, uk)입니다. 거리 d = |fs−fk| + |us−uk|(맨해튼 거리)이고 범위는 0~9입니다.
- 소리 단계:

| d | key | ko | en | 색 | 공유 이모지 | 효과음 gain |
|---|---|---|---|---|---|---|
| 0 | found | 찾았다! | Found it! | #ffd34d (금색) | 🎯 | 팡파르 |
| 1 | bang | 쾅쾅! | BANG! | #e5484d | 🟥 | 0.16 |
| 2 | thud | 쿵쿵 | THUD | #f08c2e | 🟧 | 0.11 |
| 3 | thump | 쿵 | thump | #f2c94c | 🟨 | 0.07 |
| 4–5 | tap | 톡 | tap | #7fbfe6 | 🟦 | 0.035 |
| ≥6 | quiet | 조용… | silence… | #b7bfcc | ⬜ | 없음 |

- 기회는 6번입니다. 범인 칸을 누른 노크도 1회로 셉니다. 점수는 사용한 노크 수(1~6)이고, 실패는 X입니다.
- 같은 칸을 다시 누르면 기회를 쓰지 않습니다(Flow 참고).
- 후보 표시나 자동 소거는 하지 않습니다. 추리는 플레이어가 합니다.

## Seed

- **오늘의 문제:**
  - 키는 로컬 날짜 `YYYY-MM-DD`입니다. seed = FNV-1a 32비트 해시(`"fnd|" + key`)이고, PRNG는 mulberry32(seed)입니다.
  - 뽑는 순서는 고정합니다.
    1. 범인 칸 0~29 (f = floor(i/5)+1, u = i%5+1)
    2. 범인 종류 0~7
    3. 건물 색 0~2
  - 라운드를 시작할 때 날짜 키를 고정합니다. 플레이 중에 자정이 지나도 시작한 날짜 기준으로 기록합니다.
- **연습:** `Math.random()`으로 같은 순서를 뽑습니다. 단, 바로 직전 연습 판과 같은 칸은 다시 뽑습니다.

## Culprits

| # | 이모지 | ko (범인 한 줄) | en | 사과 ko | 사과 en |
|---|---|---|---|---|---|
| 0 | 🐈 | 냉장고에서 뛰어내리는 고양이 | a cat leaping off the fridge | 죄송해요, 고양이가 또 냉장고에 올라갔어요 | Sorry, the cat climbed the fridge again |
| 1 | 🤖 | 벽에 콩콩 박는 로봇청소기 | a robot vacuum bonking the wall | 청소기가 길을 잃었나 봐요 | Our vacuum got lost, it seems |
| 2 | 🧺 | 탈수 중인 세탁기 | a washing machine on spin | 탈수가 이렇게 셀 줄이야 | Who knew the spin cycle was this wild |
| 3 | 🐹 | 밤새 쳇바퀴 도는 햄스터 | a hamster on a midnight wheel | 햄찌가 야간 운동 중이에요 | The hamster is doing night cardio |
| 4 | 🍊 | 엎어진 귤 한 상자 | a spilled box of tangerines | 귤 상자를 엎었어요, 하나 드릴까요? | Spilled the tangerines. Want one? |
| 5 | 🦖 | 신난 공룡 슬리퍼 | very excited dinosaur slippers | 공룡 슬리퍼가 너무 신났어요 | The dino slippers got too excited |
| 6 | 🎄 | 쓰러진 크리스마스트리 | a toppled Christmas tree | 트리가 넘어졌어요, 다시 세울게요 | The tree fell over. Putting it back up |
| 7 | 🐶 | 삑삑 공을 쫓는 강아지 | a puppy chasing a squeaky ball | 강아지가 공에 진심이에요 | The puppy takes this ball very seriously |

## Visual design

- **팔레트**
  - 밤하늘: #0f1730에서 #24305a로 가는 그라데이션. 눈은 흰색 70% 알파로 50개(DPR 최대 2), 사인 드리프트로 흩날립니다.
  - 건물 색 3종(날짜별): 벽돌 #8a4b3a / 줄눈 #6e3a2d, 베이지 #c9b48f / #a8946f, 하늘회색 #8fa3b8 / #72869b. 지붕에는 눈을 #f4f8ff로 얹습니다.
  - 창문: 노크 전에는 #ffe7a3에서 #ffd06b로 가는 그라데이션이고, 커튼 실루엣이 칸마다 고정 무늬 3종 중 하나입니다. 노크 후에는 단계 색으로 70% 덮습니다.
  - UI 글자 #f3f5fb, 기본 버튼 #ff8a3d, 보조 버튼은 흰색 테두리입니다.
- **건물 레이아웃**
  - CSS grid로 그립니다. 칸 크기 = min((가용 폭 − 48)/5, (가용 높이 − 220)/6)이고, 범위는 44~84px로 제한합니다. 간격은 칸의 12%입니다.
  - 1층 아래에 출입문과 화단 띠를 둡니다. 장식이라 누를 수 없습니다.
  - 320×480에서도 칸 44px 이상, 제목 20px 이상을 유지합니다. 페이지 스크롤은 없습니다.
  - 넓은 화면에서는 UI 열 최대 폭 480px로 가운데 정렬하고, 하늘과 눈은 창 전체를 덮습니다.
- **연출**
  - 대기 중에는 4.5초마다 무작위 창문 하나가 0.3초 깜빡입니다. 장식일 뿐이고 힌트는 아닙니다.
  - 범례 칩은 해당 단계가 처음 나올 때 0.15초 동안 1.1배로 튑니다.
  - RESULT 카드는 rgba(255,255,255,0.92) 바탕에 어두운 글자입니다. 성공하면 제목 옆에 금색 🎯 도장이 −6°로 기울어진 채 스케일 2→1로 찍힙니다.
- **prefers-reduced-motion:** 흔들림, 바운스, 파티클을 끄고 페이드만 씁니다. 눈은 15개로 줄여 천천히 내립니다.

## Sound (기본 꺼짐, Web Audio 합성)

- 노크 소리: sine 70Hz→45Hz, 160ms 감쇠에 lowpass 400Hz 노이즈 버스트 40ms를 더합니다. gain은 단계표를 따릅니다. 쾅쾅은 120ms 간격으로 두 번, 쿵쿵은 180ms 간격으로 두 번, 쿵·톡은 한 번 칩니다.
- 조용: 소리 대신 매우 작은 고음 sine 2kHz, 20ms, gain 0.01을 냅니다(귀 대는 느낌).
- 찾았다: 아르페지오 G4, C5, E5, G5. 음마다 90ms, triangle, gain 0.05입니다.
- 실패: sine 330→220Hz, 300ms, gain 0.04.
- AudioContext는 첫 사용자 제스처 이후에만 만듭니다. 음소거 설정은 저장합니다.

## Copy (결과 복사)

- `navigator.clipboard.writeText`를 쓰고, 실패하면 숨긴 textarea와 `execCommand('copy')`로 대신합니다. 성공과 실패 모두 토스트로 알립니다.
- 오늘의 문제 ko: `🔨 층간소음 범인 찾기 {MM.DD}\n{n}/6 {emojis}\n범인은 비밀 🤫\nplay.mesisi.net` (실패하면 `X/6`)
- 오늘의 문제 en: `🔨 Upstairs Thump Detective {MM.DD}\n{n}/6 {emojis}\nCulprit is a secret 🤫\nplay.mesisi.net`
- 연습 ko/en: 첫 줄 끝에 날짜 대신 `연습` / `practice`를 쓰고, 셋째 줄은 범인 한 줄을 그대로 보여 줍니다(연습은 스포일러가 없음).
- 이모지 줄은 노크 순서대로 단계 이모지를 나열합니다. 칸 위치는 넣지 않습니다.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 층간소음 범인 찾기 | Upstairs Thump Detective |
| startSub | 쿵쿵 소리의 주인공은 몇 호? 노크 6번 안에 찾아보세요 | Who's making that thump? Find the flat in 6 tries |
| daily | 오늘의 문제 | Today's puzzle |
| practice | 연습 한 판 | Practice round |
| dailyDone | 오늘 기록 {n}/6 ✔ | Today: {n}/6 ✔ |
| dailyMissed | 오늘은 못 찾았어요 | Not found today |
| modeDaily | 오늘의 문제 {MM.DD} | Daily {MM.DD} |
| modePractice | 연습 | Practice |
| left | 남은 기회 | Tries left |
| guide | 창문을 눌러 벽에 귀를 대 보세요 | Tap a window to listen at the wall |
| legendNote | 걸음 = 층 차이 + 호 차이 | Steps = floors apart + flats apart |
| legend | 쾅쾅 1 · 쿵쿵 2 · 쿵 3 · 톡 4~5 · 조용 6+ | BANG 1 · THUD 2 · thump 3 · tap 4-5 · silence 6+ |
| again | 여긴 이미 들어 봤어요 | Already listened here |
| found | 찾았다! | Found it! |
| missed | 아쉬워요, 기회를 다 썼어요 | Out of tries |
| missReveal | 범인은 바로 여기였어요 | The culprit was right here |
| culpritLine | {unit}호: {culprit} | Flat {unit}: {culprit} |
| knocks | {n}번 만에 찾았어요 | Found in {n} tries |
| statPlayed / statWin / statStreak / statMax | 플레이 / 성공률 / 연속 / 최고 연속 | Played / Win % / Streak / Max streak |
| dist | 노크 횟수 분포 | Tries distribution |
| practiceBest | 연습 최고 {n}번 | Practice best: {n} |
| newBest | 신기록! | New best! |
| retry | 연습 한 판 더 | Practice again |
| copy | 결과 복사 | Copy result |
| home | 처음으로 | Home |
| tomorrow | 내일 새 문제가 와요 | New puzzle tomorrow |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| rulesTitle | 이렇게 찾아요 | How to play |
| rules | 창문을 누르면 그 집에서 들리는 소리 크기가 나와요. 소리가 클수록 범인 집과 가까워요. 걸음 수는 층 차이와 호 차이를 더한 값이에요. 범인 집을 직접 누르면 성공! | Tap a window to hear how loud it is there. Louder means closer. Steps are floors apart plus flats apart. Tap the noisy flat itself to win! |
| close | 닫기 | Close |
| kindNote | 범인은 모두 귀여운 소동이에요. 실제 이웃 이야기가 아니에요 | Every culprit is a harmless mishap, not a real neighbor |
| unitLabel | {f}0{u}호 | Flat {f}0{u} |

- 단계 단어와 범인, 사과 문구는 위의 Puzzle rules 표와 Culprits 표를 그대로 씁니다.
- kindNote는 START 화면 하단에 작은 글씨로 표시합니다.

## localStorage (try/catch, prefix `fnd:`)

- `fnd:daily`: JSON `{ "d": "YYYY-MM-DD", "k": [칸 인덱스...], "end": 0|1|2 }`. end는 0 진행 중, 1 성공, 2 실패입니다. 날짜가 다르면 덮어씁니다. 같은 날 다시 열면 노크 상태를 그대로 복원합니다.
- `fnd:stats`: JSON `{ "p": 0, "w": 0, "s": 0, "ms": 0, "last": "YYYY-MM-DD", "dist": [0,0,0,0,0,0] }`. 오늘의 문제가 끝날 때 한 번만 갱신합니다. 연속(s)은 last가 어제면 +1이고, 아니면 1로 시작합니다. 실패하면 0이 됩니다.
- `fnd:best`: 연습 최소 노크 수(숫자 문자열)
- `fnd:sound`: "1" 또는 "0", 기본 "0"

## Edge cases

- 오늘의 문제를 진행하다 나갔다가 다시 오면 START의 [오늘의 문제]가 "이어 하기"로 동작합니다. 남은 기회와 칠한 창문을 복원합니다.
- 오늘의 문제가 끝난 뒤 오늘의 문제를 다시 누르면 결과 화면만 다시 엽니다. 통계를 중복으로 갱신하지 않습니다.
- 같은 칸 재노크, 연출 중 입력, RESULT 진입 후 300ms 안의 버튼 연타는 모두 무시합니다.
- 멀티터치에서는 두 번째 손가락을 무시합니다.
- 플레이 중에 창 크기가 바뀌면 칸 크기만 다시 계산합니다. 노크 상태와 커서는 유지합니다.
- 탭이 숨겨지면 애니메이션과 소리를 멈춥니다. 돌아오면 dt를 50ms로 제한합니다. 시간 제한이 없으므로 타이머는 없습니다.
- 다시 하기(연습)는 노크 기록, 기회, 연출 상태를 초기화하고 새 범인을 뽑습니다. 소리 설정과 오늘의 문제 기록은 유지합니다.
- localStorage가 막혀 있어도 플레이는 정상입니다. 이때 통계와 기록은 세션 메모리에만 둡니다.
- `location.hash === '#demo'`이면 범인 (4층, 3호)인 연습 판에서 3번 노크(602호 쿵, 305호 쿵쿵, 403호 찾았다 직전 상태로 504호 쾅쾅)를 칠한 PLAY 화면을 정지 상태로 보여 줍니다. QA 썸네일 전용입니다.
- `location.hash === '#selftest'`이면 30칸 전부를 범인으로 두고, "후보와 모두 모순 없는 칸 중 첫 번째를 노크하는" 단순 풀이기로 6번 안에 찾는지 `console.assert`로 확인합니다. 단계표가 바뀌어 풀 수 없는 문제가 생기면 이 검사가 실패해야 합니다.

## Must not

- 네트워크, 외부 폰트, 외부 이미지를 쓰지 않습니다. 건물은 CSS grid, 장식은 canvas와 이모지로 그리며 래스터 이미지는 넣지 않습니다. 파일 크기는 60KB 이하로 합니다.
- 실제 이웃, 아이, 특정 집단을 범인으로 삼거나 탓하는 문구를 넣지 않습니다. 범인은 Culprits 표의 동물·물건 소동뿐입니다. 쪽지, 보복, 신고, 분쟁 연출도 없습니다.
- 실존 아파트 브랜드, 단지명, 실존 인물, 캐릭터 IP를 쓰지 않습니다.
- 기존 단어·숫자 추리 게임의 이름, 격자 색 배치, 공유 문구 형식을 그대로 따라 하지 않습니다. 공유 줄은 이 게임만의 소리 단계 이모지 한 줄입니다.
- 공유 문구와 오늘의 문제 결과 화면 밖에서 오늘의 정답 위치를 노출하지 않습니다.
- alert, confirm, prompt, window.open, 페이지 이동을 쓰지 않습니다. 소리는 자동 재생하지 않습니다.
