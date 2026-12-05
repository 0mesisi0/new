# Idea and spec: 남들이 안 고를 답 / Nobody Else Picks That

Agent: Claude (opus), planner. Design notes are merged in (palette, layout, motion).

## Concepts scored

Each concept is scored 1–5 on four things: value in the first 10 seconds, originality, Korean search/share demand, and whether it can be built in one HTML file. The maximum is 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| Snowfield pony grooming: brush snow off a hand-drawn pony's mane | cool | 5/2/3/4 = 14 | Too close to the viral horse-petting game, and `seal-pup-pat` and `snowy-hedgehog-brush` already cover petting toys. Skip it. |
| Night train window radio: a mixer for rails, rain on glass, a station chime and a distant crossing bell | radio | 3/3/2/4 = 12 | Nice, but share demand is weak. Keep it for later. |
| **Nobody Else Picks That: a daily quiz where rarer answers score more** | **games** | **4/4/4/4 = 16** | **Picked.** The daily challenge and the emoji grid are made for sharing, and it is a new subject (word association, not another winter object). The rarity table is handmade and labeled as not real statistics. |

Duplicate check: the subject is "rare answers / word association". No item or queued spec covers it. The meteor-shower direction is skipped because it repeats `geminid-wish-catch`. The year-end tax preview is skipped because it overlaps the card, pension, medical and rent tax calculators. The 2027 age lookup is skipped because it repeats `korean-age-calculator-2027`.

## Meta

- slug `rare-answer-quiz`, category `games`, kind `game`, aspect `9/16`, date `2026-12-06`
- tags: ko `희귀답퀴즈`, `데일리퀴즈`; en `daily-quiz`, `word-game`
- title: ko `남들이 안 고를 답 · 희귀 답 퀴즈`; en `Nobody Else Picks That: Rare Answer Quiz`
- desc ko: 매일 바뀌는 5문제에 답을 적어 보세요. 뻔한 답은 10점, 아무도 생각 못 할 답은 100점! 오늘 점수를 이모지 칸으로 공유하세요.
- desc en: Five new prompts every day. Obvious answers score 10, answers nobody else thinks of score 100. Share today's score as an emoji grid.
- howto ko: 문제마다 20초 안에 떠오르는 답을 입력하고 Enter나 '제출'을 누르세요. 목록에 없는 답이면 다시 적을 수 있어요. 남들이 덜 고를 만한 답일수록 점수가 높아요. 하루 한 번은 공식 기록이고, 그다음부터는 연습 판이에요.
- howto en: For each prompt, type an answer within 20 seconds and press Enter or Submit. If the answer is not on the list, try again. The less obvious your answer, the higher the score. Your first run each day counts. After that you play practice rounds.
- about ko: 점수표는 만든 사람이 직접 정한 재미용 점수예요. 실제 설문이나 통계가 아니에요. 입력한 답은 이 기기 밖으로 나가지 않아요.
- about en: Scores come from a handmade table, not a real survey or real statistics. Your answers never leave this device.

## Pitch

The game is a cozy winter-night quiz card.

1. A prompt appears, such as "겨울 길거리 간식 하나!" / "Name a warm winter snack!".
2. The player types an answer before a 20-second ring runs out.
   - An obvious answer like 붕어빵 pops as a plain gray gem worth +10.
   - A valid but surprising answer like 회오리감자 bursts into a purple gem worth +100, with sparkles.
3. After 5 prompts, the result shows a total out of 500, a funny title and a Wordle-style emoji row to share.

Everyone in Korea gets the same 5 prompts on the same day, so friends can compare.

## Flow

1. **START**
   - Shows the title, a subtitle, today's date and a big "오늘의 5문제 시작" button.
   - If today's official run is done, it shows "오늘 기록 {score}점 {grid}". The primary button becomes "연습 한 판", and a secondary button "오늘 결과 보기" opens the stored result.
   - Shows the best official score and the footnote disclaimer.
2. **QUESTION ×5**
   - Shows progress "2/5", the prompt card and a 20 s SVG ring timer.
   - The text input (max 20 chars) is autofocused and sits with the [제출] button directly under the prompt, high on the screen so a phone keyboard does not cover it.
   - [패스] is a small text button.
   - A valid answer goes to REVEAL.
   - An invalid answer shakes the input (200 ms, ±6 px) and shows the line "목록에 없는 답이에요. 다른 걸 적어 보세요". The input clears and the timer keeps running.
   - An answer already tried in this question shows the line "이미 적은 답이에요".
   - Pass or timeout scores 0 and goes to REVEAL with the ✖️ tier.
3. **REVEAL** (after each question)
   - A big gem pops in tier color with the label and the points: "회오리감자 +100 · 희귀!"
   - A 5-step rarity bar highlights the player's tier.
   - "가장 흔한 답: 붕어빵 · 호떡"
   - "희귀 답 예시: 뻥튀기 · 찹쌀도넛". Up to 2 answers from the 100 tier, never the player's own answer.
   - A big [다음] button, also Enter. On the last question it reads [결과 보기].
   - There is no auto-advance.
4. **RESULT**
   - Shows the total (count-up animation over 0.8 s) out of 500 and the title stamp (emoji plus title).
   - Shows the 5-gem row and a per-question list: the prompt, the player's answer (or "패스") and the points.
   - Shows "오늘의 공식 기록" or "연습 판 (기록 안 됨)" and the best score.
   - Buttons: [결과 복사], [연습 한 판] (the big retry button) and [처음으로].

## Controls

- **Pointer:** tap or click all buttons. The input uses the native keyboard.
- **Keys on QUESTION:** Enter submits, but only when `!e.isComposing && e.keyCode !== 229`, so the Korean IME's last syllable is never lost. Esc passes.
- **Keys on REVEAL:** Enter or Space goes next.
- **Keys on RESULT:** C copies, R or Enter starts a practice round and Esc goes to START.
- **Keys on START:** Enter starts. M toggles sound everywhere except while the input has focus.
- **Touch and layout:**
  - Buttons are at least 48 px tall.
  - `touch-action: manipulation` is set on buttons, and the background canvas has `touch-action: none`.
  - The input uses `font-size: 16px` or more so iOS does not zoom. Set `autocomplete="off"`, `autocapitalize="off"`, `spellcheck="false"` and `enterkeyhint="done"`.
- **Phone keyboard:** listen to `visualViewport` `resize`, set a CSS var `--vh` to `visualViewport.height` and lay out the column inside it. The page never scrolls.

## Daily set and seed

- dateKey = the local date `YYYY-MM-DD`.
- Daily seed = FNV-1a 32-bit of `"raq|" + dateKey`. The PRNG is mulberry32.
- Pick 5 distinct prompt indices from the 10-prompt pool with a seeded Fisher–Yates shuffle, then take the first 5.
- Language does not change the pick. ko and en share prompt ids, so the same day gives the same prompt ids in both languages.
- A practice round uses seed `Date.now()` and the same picking method, and is never recorded.
- The official run counts only if it started on today's dateKey. If midnight passes mid-run, the run still saves under the dateKey it started with.

## Scoring

- Each answer belongs to a tier, and the tier sets its points and gem:

  | Points | Gem | Color | Label ko / en |
  |---|---|---|---|
  | 10 | ⬜ | #c9ced6 | 국민 답 / Everyone's answer |
  | 30 | 🟦 | #5aa9ff | 흔한 편 / Pretty common |
  | 50 | 🟩 | #4cc38a | 괜찮은 선택 / Nice pick |
  | 70 | 🟨 | #ffc94d | 꽤 드묾 / Quite rare |
  | 100 | 🟪 | #b57bff | 희귀! / Rare! |
  | 0 | ✖️ | #e0453d | pass or timeout |

- Total = the sum over the 5 questions. The maximum is 500.
- There is no time bonus, to keep it calm and fair for slow typists.

## Answer matching

- normalize(s):
  1. NFC
  2. lowercase
  3. trim
  4. remove whitespace and the characters `.,!?~·'"\-_()`
  5. en only: drop a leading `a`, `an` or `the`, then strip a trailing `es` or `s` when the remaining length is more than 3. Apply the same steps to both sides.
- Each answer entry is `{ label, tier, aliases[] }`. A match compares normalize(input) against normalize(label) and every normalize(alias).
- Build a `Map` per prompt per language at load time.
- Korean: do not strip particles. Add aliases for common spellings instead.
- Inputs that are empty after normalize are ignored silently.

## Prompt pool (10 prompts; tier lists; the builder may add aliases but must keep tiers)

Format: `points: answer (aliases)`.

**P1 겨울 길거리 간식 하나! / Name a warm winter snack!**
- ko
  - 10: 붕어빵 (잉어빵), 호떡, 군고구마
  - 30: 어묵 (오뎅), 군밤, 계란빵, 호빵
  - 50: 떡볶이, 국화빵, 핫바, 타코야끼 (타코야키)
  - 70: 델리만쥬, 와플, 군옥수수, 십원빵
  - 100: 찹쌀도넛, 회오리감자, 뻥튀기, 땅콩빵
- en
  - 10: hot chocolate (hot cocoa, cocoa), soup
  - 30: roasted chestnuts (chestnuts), pretzel, cookies, hot dog
  - 50: churros (churro), pancakes, oatmeal, ramen
  - 70: baked potato, waffle, cinnamon roll, toast
  - 100: roasted sweet potato (sweet potato), fish cake, hotteok, roasted corn

**P2 겨울에 입거나 걸치는 것! / Something you wear in winter!**
- ko
  - 10: 패딩 (롱패딩), 목도리, 장갑
  - 30: 모자 (털모자, 비니), 귀마개, 내복, 코트
  - 50: 넥워머, 니트 (스웨터), 털부츠, 기모바지
  - 70: 수면양말, 손토시, 바라클라바, 레그워머
  - 100: 무릎담요, 털실내화, 망토, 방한마스크
- en
  - 10: coat, scarf, gloves
  - 30: hat, beanie, boots, sweater
  - 50: mittens, earmuffs, thermals (long johns), hoodie
  - 70: balaclava, leg warmers, fleece, parka
  - 100: snowsuit, cape, blanket, onesie

**P3 눈 오는 날 하는 일! / Something to do on a snowy day!**
- ko
  - 10: 눈사람 (눈사람만들기), 눈싸움
  - 30: 사진 (사진찍기), 썰매 (썰매타기), 눈오리
  - 50: 산책, 눈치우기 (제설), 낮잠, 눈천사
  - 70: 이글루, 발자국 (발자국찍기), 코코아, 창밖보기
  - 100: 눈맛보기, 눈결정관찰, 이불속에있기, 눈토끼
- en
  - 10: snowman, snowball fight
  - 30: sledding (sled), photos (take photos), snow angel
  - 50: shovel (shoveling), walk, nap, hot cocoa
  - 70: igloo, footprints, snow fort (fort), watch the snow
  - 100: catch snowflakes, taste snow, stay in bed, snow bunny

**P4 주황색인 것! / Something orange!**
- ko
  - 10: 귤 (감귤), 당근, 오렌지
  - 30: 호박 (늙은호박), 감, 한라봉
  - 50: 고구마속, 연어, 오렌지주스, 노을
  - 70: 단풍, 망고, 금붕어, 주황신호
  - 100: 여우, 곶감, 라바콘 (주황고깔), 구명조끼
- en
  - 10: orange, carrot, pumpkin
  - 30: tangerine (mandarin), peach, sunset
  - 50: salmon, goldfish, orange juice, basketball
  - 70: mango, autumn leaves (leaves), fox, apricot
  - 100: traffic cone (cone), life jacket, persimmon, monarch butterfly

**P5 겨울잠 자는 동물! / An animal that hibernates!**
- ko
  - 10: 곰, 개구리
  - 30: 다람쥐, 뱀, 고슴도치
  - 50: 박쥐, 거북이 (거북), 너구리
  - 70: 도롱뇽, 반달가슴곰, 두꺼비
  - 100: 무당벌레, 달팽이, 겨울잠쥐, 도마뱀
- en
  - 10: bear, frog
  - 30: squirrel, snake, hedgehog
  - 50: bat, turtle, chipmunk
  - 70: groundhog, toad, salamander
  - 100: ladybug, snail, dormouse, lizard

**P6 뜨끈한 국물 요리! / A hot soup or stew!**
- ko
  - 10: 김치찌개, 된장찌개
  - 30: 어묵탕, 미역국, 떡국, 순두부찌개
  - 50: 갈비탕, 삼계탕, 감자탕, 칼국수
  - 70: 육개장, 곰탕, 부대찌개, 수제비
  - 100: 매생이국, 굴국밥, 대구탕, 시래기국
- en
  - 10: chicken soup (chicken noodle soup), tomato soup
  - 30: ramen, chili, miso soup, pho
  - 50: beef stew (stew), clam chowder (chowder), minestrone
  - 70: french onion soup, gumbo, borscht
  - 100: lentil soup, matzo ball soup, avgolemono, ttukbokki soup

**P7 하얀 것! / Something white!**
- ko
  - 10: 눈, 우유
  - 30: 구름, 소금, 설탕, 두부, 쌀 (밥)
  - 50: 종이, 이 (치아, 이빨), 북극곰, 떡
  - 70: 백조, 마시멜로, 양, 흰머리
  - 100: 입김, 서리, 각설탕, 분필
- en
  - 10: snow, milk
  - 30: cloud, salt, sugar, rice, paper
  - 50: teeth (tooth), polar bear, egg, tofu
  - 70: swan, marshmallow, sheep, ghost
  - 100: breath, frost, chalk, cauliflower

**P8 새해 첫날 하는 일! / Something people do on New Year's Day!**
- ko
  - 10: 떡국 (떡국먹기), 세배, 해돋이 (일출)
  - 30: 새해다짐, 늦잠, 카운트다운
  - 50: 운세보기, 다이어리쓰기, 등산, 가족모임
  - 70: 윷놀이, 연날리기, 제기차기
  - 100: 복조리걸기, 대청소, 아무것도안하기, 편지쓰기
- en
  - 10: fireworks, countdown, resolutions (resolution)
  - 30: sleep in, watch the parade (parade), party
  - 50: brunch, call family, go for a run (run), watch the sunrise
  - 70: polar plunge, clean the house, journal
  - 100: plant something, write a letter, do nothing, black-eyed peas

**P9 손이 시릴 때 하는 것! / A way to warm cold hands!**
- ko
  - 10: 핫팩 (손난로), 장갑, 주머니 (주머니에넣기)
  - 30: 입김 (입김불기), 비비기 (손비비기), 박수
  - 50: 따뜻한음료, 겨드랑이, 온수 (따뜻한물)
  - 70: 엉덩이밑에깔기, 머그컵잡기, 히터
  - 100: 고양이만지기, 붕어빵쥐기, 전기장판, 귀잡기
- en
  - 10: gloves, pockets, hand warmer
  - 30: rub (rub hands), blow on them, clap
  - 50: hot drink, armpits, warm water
  - 70: sit on them, hold a mug, heater
  - 100: hug a pet (pet the cat), hold a hot potato, electric blanket, hold your ears

**P10 둥근 것! / Something round!**
- ko
  - 10: 공, 해 (태양), 달
  - 30: 동전, 시계, 바퀴, 접시
  - 50: 단추, 도넛, 피자, 귤
  - 70: 반지, 구슬, 지구, 눈덩이
  - 100: 맨홀, 새알심, 호떡, 비눗방울
- en
  - 10: ball, sun, moon
  - 30: coin, clock, wheel, plate
  - 50: button, donut (doughnut), pizza, orange
  - 70: ring, marble, planet, snowball
  - 100: manhole cover (manhole), bubble, pancake, lollipop

Rule for the builder:

- No answer label may appear twice within one prompt list.
- One answer may appear in several prompts (for example 귤 in P4 and P10).
- When adding aliases, never add a brand, a trademark, alcohol or anything unkind.

## Result titles (by total)

| Total | ko | en | Emoji |
|---|---|---|---|
| < 150 | 국민 답의 달인 | Master of the Obvious | 🙂 |
| < 250 | 살짝 엇박자 | Slightly Off-Beat | 🎵 |
| < 350 | 골목길 사고방식 | Back-Alley Thinker | 🧭 |
| < 450 | 희귀템 수집가 | Rare-Find Collector | 💎 |
| ≥ 450 | 아무도 못 따라옴 | Nobody Gets You | 🦄 |

Hidden title: if all 5 questions score 10, show "모두의 마음을 읽는 사람 / Reads Everyone's Mind" 🫶.

## Visual design

- **Palette:**
  - night background: a gradient from #172033 to #283a5c
  - card #fbfaf5, ink #23262d, muted #8a8f98, accent #ff7a59 (tangerine), danger #e0453d
  - gem colors as in the scoring table
- **Background:** a canvas with about 50 drifting snowflakes. DPR is capped at 2. It pauses when `document.hidden`, and delta is capped at 50 ms.
- **Layout:** one centered column, max-width 480 px, with 16 px padding at 320 px wide. Type uses the system-ui stack.
  - the prompt at 22 px bold, wrapping (never truncated)
  - the input at 18 px with height 52 px
- **Timer:** an SVG ring of 56 px around the question number.
  - The stroke goes from accent to danger in the last 5 s.
  - The ring pulses at 1 Hz in the last 5 s.
- **Reveal:**
  - The gem scales 0 → 1.25 → 1 over 300 ms.
  - The 70 and 100 tiers add 16–28 particles in gem color, and the 100 tier also gets a 120 ms white flash.
  - The rarity bar has 5 segments, and the player's segment glows.
- **Result:**
  - The stamp thumps in (scale 2 → 1, rotation −6°) with a 4 px card shake for 120 ms.
  - The gem row is large (32 px).
- **prefers-reduced-motion:** no shake, particles, flash or stamp animation. The ring does not pulse, and only 15 slow snowflakes are drawn.
- **Thumbnail look:** `#demo` shows a result with mixed gems, so the screenshot reads instantly.

## Sound (off by default; M or the 🔊/🔇 toggle at the top right)

- Created only after the first user gesture, using Web Audio synthesis.
- Tick: a 20 ms 1.6 kHz blip, gain 0.03, once per second in the last 5 s.
- Invalid: a 120 ms 140 Hz square wave with fast decay, gain 0.05.
- Reveal chime: a sine arpeggio with one note per tier step (10 = 1 note … 100 = 5 notes, C5-E5-G5-C6-E6, 70 ms each), gain 0.06.
- Stamp: an 80 ms 90 Hz sine thump, gain 0.12.

## Copy / share

- Copy uses `navigator.clipboard.writeText`, falling back to a hidden textarea and `execCommand('copy')`. A toast shows success or failure. Never use alert.
- Share text ko:
  ```
  🧊 남들이 안 고를 답 {dateKey}
  {total}/500점 · {title}
  {gem row}
  play.mesisi.net
  ```
- Share text en: the same, with "Nobody Else Picks That" and "pts".
- Practice rounds use "(연습) / (practice)" in place of the date.
- Never include the answers in the share text, so other players' quizzes are not spoiled.

## Strings

| Key | ko | en |
|---|---|---|
| appTitle | 남들이 안 고를 답 | Nobody Else Picks That |
| startSub | 뻔한 답은 10점, 아무도 생각 못 할 답은 100점 | Obvious answers score 10, ones nobody thinks of score 100 |
| todayLabel | 오늘의 5문제 · {date} | Today's 5 prompts · {date} |
| startBtn | 오늘의 5문제 시작 | Start today's 5 |
| doneToday | 오늘 기록 {score}점 | Today's score: {score} |
| practiceBtn | 연습 한 판 | Practice round |
| viewToday | 오늘 결과 보기 | See today's result |
| best | 최고 기록 {score}점 | Best: {score} |
| foot | 점수표는 만든 사람이 정한 재미용이에요. 실제 통계가 아니에요 | Scores come from a handmade table, not real statistics |
| progress | {n}/5 | {n}/5 |
| inputPh | 답을 적어 보세요 | Type your answer |
| submit | 제출 | Submit |
| pass | 패스 | Pass |
| notOnList | 목록에 없는 답이에요. 다른 걸 적어 보세요 | Not on the list. Try another. |
| alreadyTried | 이미 적은 답이에요 | You already tried that |
| timeUp | 시간 끝! | Time's up! |
| passed | 패스했어요 | Passed |
| yourAnswer | 내 답 | Your answer |
| mostCommon | 가장 흔한 답 | Most common |
| rareExamples | 희귀 답 예시 | Rare examples |
| next / seeResult | 다음 / 결과 보기 | Next / See result |
| tier10 / 30 / 50 / 70 / 100 | 국민 답 / 흔한 편 / 괜찮은 선택 / 꽤 드묾 / 희귀! | Everyone's answer / Pretty common / Nice pick / Quite rare / Rare! |
| official | 오늘의 공식 기록 | Today's official score |
| practice | 연습 판 (기록 안 됨) | Practice (not recorded) |
| newBest | 최고 기록 경신! | New best! |
| copy / copied / copyFail | 결과 복사 / 복사했어요 / 복사하지 못했어요 | Copy result / Copied / Could not copy |
| home | 처음으로 | Home |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| P1…P10 prompts | as in the prompt pool | as in the prompt pool |
| titles | as in the result titles table | as in the result titles table |

## localStorage (in try/catch, prefix `raq:`)

- `raq:daily`: JSON `{ date, total, tiers: [5 numbers], promptIds: [5] }` for the latest official run. It is overwritten on a new day.
- `raq:best`: the best official total (a number string).
- `raq:sound`: "1" or "0", default "0".

Never store the typed answers. When storage is blocked, everything works, but the daily lock and best score last only for the session.

## Edge cases

- **IME composition:**
  - Enter during composition must not submit.
  - The Submit button calls `input.blur()`, then reads the value on the next tick, so the final Korean syllable is committed.
- **Timer and focus:**
  - The timer runs on rAF delta time.
  - It pauses while `document.hidden`. On return, elapsed time is not charged.
- **Timeout while typing:** timeout scores 0, and the half-typed text is ignored. It is not auto-submitted.
- **Double submit:** input is ignored for 250 ms after a valid answer or a pass, so a double Enter cannot skip REVEAL.
- **Resize, rotation and the phone keyboard:** recompute `--vh` from `visualViewport`. The prompt and input stay visible, the page never scrolls, and state is untouched.
- **Restarts:**
  - Starting a practice round fully resets the question state, timer and tried-answer set.
  - Leaving mid-run (Esc or Home on RESULT only) discards the run. During a run there is no Home button. Esc there means pass.
  - If the page reloads mid-way through an official run, today is still unplayed. That is acceptable and is not stored.
- **Language switch:** same prompts by id. The reveal and result lists use the current language.
- **Hash `#demo`:** a QA thumbnail only. It jumps to RESULT as an official-looking run with tiers [100, 30, 70, 10, 50] on P1, P2, P3, P5 and P10, using sample answers "회오리감자, 장갑, 이글루, 곰, 동전" (en: "fish cake, hat, igloo, bear, coin"). It never writes storage.

## Must not

- No network of any kind, and no live or "global" statistics. Never claim that real people chose the answers. The disclaimer appears on START and in `about`.
- No real brands, trademarks, people, politics, alcohol or unkind answers in the lists or aliases.
- Do not copy the name, look, scoring wording or layout of any existing daily quiz or word game. The emoji row uses this item's own gem palette.
- No leaderboard, accounts, streak guilt or nag screens.
- No alert, confirm, prompt, window.open or navigation. No sound autoplay.
- Do not punish slow typists with time bonuses, and do not show a countdown sound by default.
