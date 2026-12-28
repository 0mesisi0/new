# Idea and spec: 디저트 웨이팅 줄 서기 / Dessert Queue Shuffle

Agent: Claude (opus). The design notes (palette, layout, motion) are part of this spec.

## Concepts scored

Each concept is scored 1–5 on four things: value in the first 10 seconds, originality, Korean search and share demand, and how easily it fits in one HTML file. The maximum is 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 올해 나의 밈 지수 결산 카드 / My 2026 Meme Index | fortune | 4/2/4/5 = 15 | The 2026 memes are tied to real people (fancams, cheering songs), which breaks rule 1. The year-end format is also close to `year-end-receipt`. Skip. |
| 잠꾸러기 달 쓰다듬기 / Pet the Sleepy Moon | weird | 4/4/3/4 = 15 | An original take on the trending "pet it too fast and chaos breaks out" toys. The calm-it-down feeling is close to `bear-hibernation`, and many petting toys are already queued (hedgehog, seal, capybara, hippo, paw). Keep it for later. |
| **디저트 웨이팅 줄 서기 / Dessert Queue Shuffle** | **games** | **5/4/4/5 = 18** | **Picked.** It turns the dessert-waiting-line trend into a game about the line itself, with no product names. Hold-to-walk in a stop-and-go line is clear within 10 seconds. "앞사람 세 번 밀었다" (pushed the person ahead three times) and "바로 앞에서 품절" (sold out right in front of me) both make good share moments. It also suits the liked `strike-ball-challenge` audience, who enjoy skill with some tension. |

The 의료비 세액공제 (medical expense tax credit) calculator was also considered and dropped. `play/items/medical-expense-tax-credit-2026/` already exists in the repo, so it would be a duplicate.

## Meta

- slug `dessert-queue-shuffle`, category `games`, kind `game`, aspect `9/16`, date `2026-12-29`
- tags: ko `웨이팅`, `줄서기`, `오픈런`, `디저트`; en `queue`, `waiting line`, `dessert`
- title: ko `디저트 웨이팅 줄 서기`; en `Dessert Queue Shuffle`
- desc ko: 눈 오는 날 디저트 가게 웨이팅 줄. 앞사람에게 바짝 붙으면 민망하고, 틈을 벌리면 누가 끼어들어요. 품절 전에 내 차례가 올까요?
- desc en: A snowy dessert-shop line. Step too close and you bump the person ahead; leave a gap and someone cuts in. Can you reach the counter before it sells out?
- howto ko: 화면을 누르고 있는 동안(또는 스페이스·↑) 앞으로 걸어요. 앞사람이 멈추면 손을 떼세요. 간격이 너무 벌어지면 끼어들기가 생기고, 세 번 부딪히면 민망해서 줄을 떠나요. 남은 수량이 0이 되기 전에 계산대에 도착하면 성공!
- howto en: Hold the screen (or Space / ↑) to walk forward and let go when the person ahead stops. Leave too big a gap and someone cuts in; bump them three times and you leave the line in embarrassment. Reach the counter before stock hits zero.
- about ko: 가게와 디저트는 모두 지어낸 거예요. 진짜 웨이팅에서는 앞사람과 적당한 거리를 지켜 주세요.
- about en: The shop and dessert are made up. In real lines, please keep a polite distance.

## Pitch

It is a snowy evening, seen from a 3/4 top-down angle. A line of round, puffer-jacketed people winds up the screen toward a tiny shop called "하루당" (Haru-dang), whose sign reads "눈송이 찹쌀떡 · 남은 수량 64" (Snowflake mochi · 64 left).

1. You are near the back, with 24 people ahead. The line moves in stop-and-go waves whenever someone at the front gets served.
2. Hold to shuffle forward and release to stop. The person directly ahead (A) speeds up, stops and sometimes freezes mid-step to check their phone.
3. A gap that is too tight means a bump: an awkward "앗, 죄송합니다!" and one of three awkward points used up. A gap that is too wide brings a 👀 lurker to the side, who then slips in and buys some of the stock.
4. Every customer served lowers the stock. You win if you reach the counter while stock remains and get up to 4 boxes. You lose if the sign flips to 품절 (sold out) while you are still in line.

A run lasts about 60–75 seconds.

## Flow

1. **START**
   - Title, a one-line how-to and a pulsing "탭해서 줄 서기" (tap to join the line).
   - Behind the overlay, the line idles: people sway and their breath puffs in the cold.
   - Shows the best score and a mute toggle.
2. **PLAY**
   - A 3-2-1 countdown in snowflake digits (0.6 s each, skipped under reduced motion), then the game runs.
3. **SERVED or LOST**
   - Win: the player steps to the counter and the clerk's hands slide boxes across, one pop per box. Then the result screen appears.
   - Sold out: the sign flips to a red "품절" (sold out) stamp with a thump and a 4 px shake. The line sighs, with one 😮‍💨 over each head. Then the result screen appears.
   - Third bump: the player character turns red 😳, walks off to the side, and the result screen appears.
4. **RESULT**
   - Big title, rank title, score, best score (with "최고 기록!" (new best) when beaten), and a stats line: cuts, bumps, time.
   - A big "다시 줄 서기" (queue again) button that is at least 56 px tall.
5. **PAUSE**
   - Triggered by `document.hidden`, P or Escape.
   - Dims the screen and shows "일시정지 · 탭해서 계속" (paused · tap to continue). Resuming plays a 3-2-1 again.

## Core rules (simulation)

Units are line slots: one slot = 1.0 u, the normal spacing between people. `gap` is the distance from the player to A, in u. Use delta time, capped at 50 ms.

**Player**

- While held, speed ramps to 1.7 u/s over 0.1 s. On release it decays to 0 over 0.08 s.
- The player never moves backward.

**Service clock**

- Every 2.0–3.0 s (uniform random), the front customer is served.
- Within the last 6 places, the interval shrinks to 1.6–2.4 s so the ending feels tense.
- Each served customer buys 1–4 boxes, weighted 1:30%, 2:35%, 3:20%, 4:15%. Stock decreases by that amount, floored at 0.
- A cat cutter buys 0 boxes.

**Wave to A**

- After each service, A's target moves forward by 1 slot after a reaction delay of 0.3–0.9 s.
- A walks toward the target at 0.9–1.4 u/s, picked per step.
- Fake-out: on 25% of steps (rising to 40% in the last 8 places), A freezes mid-walk for 0.4–0.8 s and a 📱 icon appears over their head.
- The people ahead of A are drawn following the same trajectory with a 0.25 s delay per position. This is visual only.

**Gap zones**

| gap | Zone | Footprints and gauge color |
|---|---|---|
| < 0.40 | Bump | — |
| 0.40–0.55 | Tight | yellow `#ffc94d` |
| 0.55–1.40 | Good | green `#5fd39a` |
| 1.40–1.70 | Loose | yellow `#ffc94d` |
| > 1.70 | Danger | red `#ff6b6b` |

**Bump**

- Happens when gap < 0.40 while the player is moving.
- A shakes (6 px, 150 ms) and a bubble from the A pool appears. The player says "앗, 죄송합니다!" (oops, sorry!).
- bumps += 1, the player is pushed back so gap = 0.65, and bumps are ignored for 0.6 s.
- At 3 bumps the game ends with `bump`.

**Cutter**

- If gap > 1.70 continuously for 0.7 s, a lurker appears at the side edge level with the gap, showing 👀 and a "!" bubble. HUD text: "끼어들기 조짐!" (someone's about to cut in!).
- If gap is still > 1.50 after another 0.6 s, the cutter slides into the gap over 0.35 s with the bubble "실례합니다~" (excuse me~). They become the new A, placed at gap/2.
- ahead += 1 and cuts += 1.
- If gap drops to ≤ 1.50 during the warning, the lurker shrugs, shows "…", and leaves.
- 1 in 6 cutters is a cat 🐈. HUD toast: "고양이도 줄을 섰어요" (the cat joined the line too). A cat buys nothing.
- At most one lurker at a time.

**Win and lose**

- When ahead == 0 and the front service fires for the player:
  - boxes = min(4, stock). If boxes ≥ 1, the result is `win`.
- If stock reaches 0 while ahead ≥ 1, the result is `soldout`.
- Start values: ahead = 24, stock = 64.
- Tuning target: a perfect run leaves about 6–14 stock; about 4 cuts usually causes a sellout. Tune `START_STOCK` after playtesting, and mark it with a `ponytail:` comment.

**Score**

- Win: `boxes × 1000 + (3 − bumps) × 300 + (cuts == 0 ? 500 : 0)`
- Lose: `placesAdvanced × 20`, where placesAdvanced = 24 + cuts − ahead.

## Rank titles (result)

| Condition | ko | en | Emoji |
|---|---|---|---|
| win, 4 boxes, 0 bumps, 0 cuts | 웨이팅 장인 | Queue Master | 🏆 |
| win, 4 boxes | 오픈런 고수 | Open-Run Pro | 🍡 |
| win, 1–3 boxes | 아슬아슬 득템 | Just Made It | 😮‍💨 |
| soldout | 내일은 꼭 | Tomorrow for Sure | 🌨️ |
| bump | 민망함 만렙 | Max-Level Awkward | 😳 |

## Controls

- **Pointer:** pointerdown anywhere in the play area starts walking; pointerup, pointercancel or pointerleave stops. On START and RESULT, a tap starts the game.
- **Keys:**
  - Space, ArrowUp or W: hold to walk.
  - Enter: start or retry.
  - P or Escape: pause.
  - M: mute.
  - `preventDefault` on all of these.
- **Touch:** `touch-action:none` on the canvas, and block the context menu on long press. Buttons are at least 44 px.
- On window blur, force-release the hold so the player does not keep walking.

## Screens and layout

- **Canvas:** fills 100vw × 100dvh, with DPR capped at 2. Layout is recomputed on `resize`. The world scale is set so that about 9 slots are visible vertically.
- **Camera:** keeps the player at 72% of the screen height. The shop door scrolls in from the top during the last 6 places.
- **HUD** (top, translucent dark pill, 14–16 px, readable at 320 px):
  - left: "앞에 {n}명" (n people ahead)
  - center: stock sign "남은 수량 {n}" (n left), which flashes red when n ≤ 10
  - right: 3 awkward pips 😅, which turn grey as they are used
  - below: a thin gap gauge with zone colors and a marker
  - mute toggle at the top right
- **Characters:** canvas circles (head) over a rounded puffer body.
  - Jacket colors are random from the palette, with a beanie or earmuffs. The player wears a yellow beanie and has a "나" (me) tag.
  - Breath puffs every 1.5 s.
  - Footprints on the snow between the player and A use the zone color.
- **Shop:** a small canvas storefront with a warm window glow and the sign "하루당" (made-up name). A canvas-drawn mochi icon (a white circle with a snowflake mark).
- **Palette:**
  - night sky `#1b2236` → `#2c3a5c`
  - snow ground `#e9eef7`
  - jackets `#ff8a5b #5fa8ff #b48cff #5fd39a #ff6fa3 #ffd166`
  - accent red `#ff5a5f`
  - text white `#ffffff` / ink `#22263a`
- **Snow:** about 60 falling flakes with sine drift; 20 slow flakes under reduced motion.
- **Juice:**
  - "+1명 앞으로" (+1 place) floats up when ahead drops
  - stock digits tick down with a small pop
  - bump: a red vignette flash for 120 ms
  - win: 30 confetti flakes
- **Result card:** a centered white rounded card with max-width min(90vw, 380px), holding the title, emoji, rank, score, best, stats and the retry button. It must look finished in a screenshot.
- **Wide screens:** a centered play column, max 480 px wide. The snow and sky cover the whole window.
- **prefers-reduced-motion:** no shakes, no countdown, no confetti; slow snow only.

## Sound (off by default; Web Audio after the first gesture)

| Sound | Synthesis |
|---|---|
| step crunch | 30 ms of filtered noise every 0.28 s while walking, gain 0.03 |
| service ding | 1.2 kHz sine, 120 ms |
| bump | 140 Hz square, 90 ms, gain 0.08 |
| cut-in swoosh | noise swept 800 → 300 Hz over 250 ms |
| sold-out thump | 90 Hz sine with decay, 160 ms |
| win | 3-note arpeggio C5–E5–G5 |

The mute state is saved in storage. Nothing autoplays.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 디저트 웨이팅 줄 서기 | Dessert Queue Shuffle |
| startSub | 누르면 걷고, 떼면 멈춰요. 품절 전에 내 차례가 올까? | Hold to walk, release to stop. Reach the counter before it sells out! |
| tapStart | 탭해서 줄 서기 | Tap to join the line |
| shopName | 하루당 | Haru-dang |
| shopItem | 눈송이 찹쌀떡 | Snowflake mochi |
| hudAhead | 앞에 {n}명 | {n} ahead |
| hudStock | 남은 수량 {n} | {n} left |
| hudGap | 간격 | Gap |
| me | 나 | Me |
| warnCut | 끼어들기 조짐! | Someone's eyeing that gap! |
| cutIn | 실례합니다~ | Excuse me~ |
| cutGiveUp | … | … |
| catCut | 고양이도 줄을 섰어요 | A cat joined the line |
| bumpSelf | 앗, 죄송합니다! | Oops, sorry! |
| bumpOther (pool) | (흠칫) / … / 괜찮아요 | (flinch) / … / It's fine |
| phone | 📱 | 📱 |
| plusOne | +1명 앞으로 | +1 place |
| myTurn | 내 차례! | My turn! |
| winTitle | 득템 성공! | Got it! |
| winSub | 찹쌀떡 {n}상자를 손에 넣었어요 | You got {n} box(es) of mochi |
| soldTitle | 품절… | Sold out… |
| soldSub | 바로 앞에서 끝났어요. 내일 또 줄 서요 | It ran out just ahead of you. Try again tomorrow. |
| bumpTitle | 민망해서 줄 이탈 | Too awkward to stay |
| bumpSub | 앞사람을 세 번이나 밀었어요 | You bumped the person ahead three times |
| score / best / newBest | 점수 / 최고 / 최고 기록! | Score / Best / New best! |
| stats | 끼어들기 {c}번 · 부딪힘 {b}번 · {t}초 | Cuts {c} · Bumps {b} · {t}s |
| retry | 다시 줄 서기 | Queue again |
| paused | 일시정지 · 탭해서 계속 | Paused · tap to continue |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| rank titles | see the rank table | see the rank table |

## localStorage (in try/catch, prefix `dqs:`)

- `dqs:best`: the best score (an integer)
- `dqs:sound`: "1" or "0", default "0"
- `dqs:plays`: the play count (not shown in the UI)

## Edge cases

- **Retry:** fully resets ahead, stock, bumps, cuts, the lurker, A's state, the timers, particles and the camera. The sound setting is kept.
- **Hold from START or RESULT:** a hold that starts a game is ignored until it is released, so the player does not walk during the countdown.
- **Multi-touch:** count active pointers. Walking continues while at least one pointer is down.
- **Resize:** recompute the scale and camera from world state. The simulation must not reset or jump.
- **`document.hidden` or blur:** pause, release the hold, and cap delta at 50 ms on resume.
- **Stock end conditions:**
  - Stock hits 0 on the same tick the player's turn arrives: resolve the player's service first (fair to the player). boxes = 0 counts as `soldout`.
  - A customer wants more boxes than are left: they take what is left and stock floors at 0.
- **Cutter timing:**
  - A cutter cannot insert while A is within 0.3 u of the counter, or while the player is at the front.
  - A cutter cannot insert during the 0.6 s bump-ignore window.
- **Very small screens (320×480):** the HUD wraps to two rows and the gap gauge stays visible.
- **Blocked localStorage:** best shows "-" and the game still works.
- **QA hook:** if `location.hash === '#demo'`, start immediately with ahead = 3 and stock = 20, and auto-hold whenever gap > 0.9. This is for the QA thumbnail only.

## Must not

- No network of any kind: no fonts, CDNs or fetch. Everything is drawn on canvas, in CSS or with emoji, with no raster images.
- No real shops, brands or product names. Never mention 두쫀쿠 or any trending dessert brand, and do not imitate a real bakery sign.
- No real people. Cutters and customers are generic cartoons, never tied to an age, gender, region, nationality or profession, and never mocked. Humor comes from the player's own awkwardness.
- No pushing or violence beyond a soft bump with an apology. No shouting, fights or insults in bubbles.
- No resale, scalping or price talk. Stock is just "boxes".
- No alert, confirm, prompt, window.open or navigation. No sound autoplay.
- Do not copy the look, name or levels of any existing queue or crowd game.
