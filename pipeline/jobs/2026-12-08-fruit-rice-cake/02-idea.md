# Idea and spec: 과일 찹쌀떡 빚기 / Fruit Rice Cake Rush

Agent: Claude (opus), planner. Design notes are merged in (palette, layout, motion).

## Concepts scored

Scores are 1–5 for: fun in the first 10 seconds, originality, search/share demand, and buildability in one HTML file. Maximum 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 끝나지 않는 회의 ("나 왜 이 순간이 영원할 것 같지?" meme): a meeting that keeps adding "one last thing" agenda items | weird | 3/3/3/5 = 14 | Too close in spirit to endless-toast. Keep for later |
| 파랑일까 초록일까: two-button color-boundary quiz | learn | 4/2/3/5 = 14 | Too close to one specific existing site (research #2). Skip |
| **과일 찹쌀떡 빚기** | **games** | **5/4/4/4 = 17** | **Picked**: rides the 찹쌀떡 대란 trend (research #7, high confidence). It is a judge-the-moment game like the liked strike-ball-challenge, and the cross-section cut is a satisfying reveal you can screenshot |

Duplicate check: the subject is 찹쌀떡 (filled glutinous rice cake with fruit and red-bean paste). It is not 가래떡 (garaetteok-slicer), 새알심 (dongji-dumpling-puzzle), 곶감/감 (persimmon-breeze) or any queue/kimjang/cake item. The time-by-feel direction (research "속으로 1분") was dropped because ramen-wait already covers it.

## Meta

- slug `fruit-rice-cake`, category `games`, kind `game`, aspect `9/16`, date `2026-12-08`
- tags: ko `찹쌀떡`, `과일찹쌀떡`, `떡 만들기 게임`; en `rice cake`, `mochi-style`, `timing game`
- title: ko `과일 찹쌀떡 빚기`; en `Fruit Rice Cake Rush`
- desc ko: 줄이 끝도 없는 찹쌀떡 가게에 알바로 들어왔어요. 과일에 앙금을 딱 알맞게 바르고 반죽으로 감싸 보세요. 실로 반을 가르면 단면이 바로 채점돼요.
- desc en: You just started at the rice cake shop with the endless line. Coat the fruit in just enough bean paste, wrap it in dough, then slice it to reveal and score the cross-section.
- howto ko: 화면(또는 스페이스바)을 누르고 있으면 앙금이 두꺼워져요. 점선 고리에서 손을 떼세요. 다시 누르고 있으면 반죽이 감싸 올라가요. 딱 덮였을 때 떼세요. 덜 덮으면 앙금이 비치고 너무 늘이면 찢어져요. 60초 동안 최대한 많이 팔아 보세요.
- howto en: Hold the screen (or Space) to thicken the bean paste and let go at the dotted ring. Hold again to stretch the dough up and over, and let go the moment it's sealed. Too little and the paste shows through; too much and it tears. Sell as many as you can in 60 seconds.
- about ko: 겨울마다 줄 서서 사 먹는 과일 찹쌀떡에서 떠올렸어요. 반으로 갈랐을 때 과일이 정가운데 있고 앙금이 고르게 둘러싸면 완벽한 단면이에요. 특정 가게나 브랜드와는 관계없어요.
- about en: Inspired by the fruit-filled rice cakes people line up for every winter. A perfect cross-section has the fruit dead center, wrapped in an even ring of paste. Not connected to any real shop or brand.

## Pitch

A warm wooden counter under a paper lantern glow. A cartoon line of customers (simple round emoji heads) stretches off-screen at the top.

1. A fruit drops onto the dusted board.
2. **Paste stage:** the player holds, and a red-bean paste ring grows around the fruit. They release at a dotted guide ring.
3. **Dough stage:** the player holds again, and a white dough skin climbs up from the bottom and closes over the top. They release the moment it seals.
4. **Cut:** a thread snaps across, the cake splits, and the cross-section shows fruit, paste ring and dough skin. A grade stamp pops (완벽 단면! / 좋아요 / 아쉬워요 / 터졌어요).
5. The next fruit drops. After 60 seconds the shop closes, and the game-over screen shows the score, the best score and the best cross-section of the run.

## Flow

1. **START**
   - Title, a one-line how-to, a demo cake slowly rotating, a big "장사 시작" button and "탭하여 시작" hint.
   - Best score under the button if it exists.
   - Mute toggle at the top right.
2. **PLAY** (60 s timer, runs continuously)
   - **DROP** (0.35 s): a fruit falls and squashes 10 % on landing. Input is ignored here.
   - **PASTE**: waiting for a press. Hold grows paste thickness `p` (px) at rate `rp`. Release locks `p`. If the player never presses, nothing happens (the timer is the pressure).
   - **DOUGH**: waiting for a new press (a hold carried over from PASTE does not count; the player must release and press again). Hold grows coverage `c` (%) at rate `rc`. Release locks `c`. If `c` passes 135 % while held, the dough tears automatically (stage ends as fail).
   - **CUT** (0.6 s): thread wipe, the halves slide 12 px apart, the cross-section is drawn, the grade stamp pops, and the score floats up. Then the queue advances by one customer.
   - Loop to DROP.
   - At 0 s: if mid-cake, the current cake is discarded (not scored), "마감!" banner for 0.8 s, then GAME OVER.
3. **GAME OVER**
   - Score (count-up over 0.8 s), best score ("신기록!" badge if beaten), cakes sold, perfect count, best combo.
   - The best cross-section of the run, drawn large, with its fruit name.
   - Shop title tier with emoji.
   - Big "한 판 더" button, plus a smaller "결과 복사" button.

## Controls

- **Pointer:** press and hold anywhere on the play area. Only the first active pointer counts. `pointercancel`, `pointerleave` of the window and `lostpointercapture` count as release.
- **Keys:** Space or Enter holds (keydown starts, keyup releases; ignore key repeat). Enter or Space starts from START. R or Enter retries on GAME OVER. C copies the result. M toggles sound.
- **Touch and layout:** `touch-action:none` on the play area, and `preventDefault` on Space, Enter and touch events. Buttons are at least 48 px tall.

## Rules and numbers

Logical playfield 360 × 640, scaled to fit (letterbox with the counter color).

**Fruits** (picked by seeded shuffle bag so the same fruit does not appear twice in a row):

| id | ko | en | radius (px) | cross-section drawing |
|---|---|---|---|---|
| strawberry | 딸기 | Strawberry | 26 | red heart shape, pale pink core, radial white streaks |
| greengrape | 청포도 | Green grape | 20 | pale green circle, lighter center, 2 tiny seeds |
| tangerine | 귤 | Tangerine | 30 | orange circle, 8 segment lines, white pith ring |
| kiwi | 키위 | Kiwi | 28 | green circle, white core, ring of black seed dots |
| mango | 망고 | Mango | 32 | rounded square in yellow-orange, fibrous lines |
| blueberry | 블루베리 | Blueberry | 18 | deep blue circle, small star-shaped calyx mark |

**Paste stage**

- Target thickness T = 14 px (the dotted ring is drawn at fruit radius + 14).
- Rate rp = 18 px/s × speed.
- Error e = |p − 14|: perfect e ≤ 2 (50 pts), good e ≤ 5 (30), ok e ≤ 9 (15), else fail.
- Fail labels: p < 14 shows "앙금 부족 / Not enough paste", p > 14 shows "앙금 폭탄 / Paste overload".
- Guide ring visibility: cakes 1–3 always visible; cakes 4–8 visible for 0.5 s after landing, then fades; cake 9+ never shown (the player judges by eye).

**Dough stage**

- Rate rc = 80 %/s × speed.
- Bands: c < 92 fail "앙금이 보여요 / Paste peeking out"; 92–100 ok (15); 100–106 perfect (50); 106–114 good (30); 114–125 ok (15); > 125 fail "반죽이 찢어졌어요 / Dough tore".
- Visual: the dough skin climbs as an arc from the bottom of the paste ball. At 100 % the top closes with a soft pinch. Past 100 % the skin gets visibly thinner and more translucent (paste color bleeds through); at 120 %+ small crack lines appear as a warning.

**Speed**: speed = min(1 + 0.06 × cakeIndex, 1.8), with cakeIndex starting at 0.

**Cake score**

- base = paste pts + dough pts (max 100). If either stage failed, the cake is "터졌어요" and scores 0.
- Grade: both perfect = 완벽 단면 ✨; base ≥ 60 = 좋아요; otherwise 아쉬워요.
- Combo: consecutive 완벽 단면 cakes. Bonus = 10 × (combo − 1), capped at 50. Any non-perfect cake resets the combo; 아쉬워요 and 좋아요 do not break the run otherwise.
- Score = sum of (base + bonus).

**Best cross-section**: the cake with the highest base this run (ties go to the later one). Store its fruit id, p and c so it can be redrawn.

**Shop title tiers (by final score)**

| score | ko | en | emoji |
|---|---|---|---|
| < 400 | 견습 떡집 알바 | Rice Cake Trainee | 🥄 |
| < 900 | 동네 떡집 단골 손 | The Neighborhood's Favorite Hands | 🍡 |
| < 1500 | 줄 서는 떡집의 주인공 | Star of the Shop With a Line | 🏮 |
| ≥ 1500 | 찹쌀떡 장인 | Rice Cake Master | 👑 |

Hidden title: 5+ cakes sold and every cake 완벽 단면, shows "단면 수집가 / Cross-Section Collector" 🌈.

## Screens and visual design

- **Palette:**
  - background: counter wood gradient #6b4a35 to #4a3224, with a warm lantern glow radial #ffcf8a at 18 % alpha near the top
  - board: #efe6d6 with flour dust specks (white at 40 % alpha)
  - dough #fbf8f2 with a 1 px #e8e0d2 outline; paste #6e2f2a (red bean) with tiny lighter speckles
  - accent red #e0453d, accent green #3aa66b, text #2b1d15 on light, #fff6e8 on dark
- **HUD (top):** timer bar (turns red under 10 s and pulses), score, combo badge "✨×3" when combo ≥ 2. A row of small emoji customers (😊🙂😋) slides left by one per sold cake, so the line never ends.
- **Board (center):** the cake is drawn at 2× scale from the logical radius. The guide ring is a dotted #e0453d circle at 60 % alpha.
- **Stage hint (under the board, 15 px):** "꾹 눌러 앙금 바르기" / "다시 꾹 눌러 반죽 감싸기". It disappears after cake 3.
- **Cut:** a thin white line wipes from left to right in 0.15 s, the halves separate, and the cross-section is drawn as concentric shapes (fruit shape, paste ring of thickness p with slight wobble ±1 px, dough ring whose thickness = 6 px × clamp(110/c, 0.3, 1.4)). Failed paste-gap cakes draw a missing wedge at the top of the dough ring; torn cakes draw a jagged gap and 6 paste-colored particles.
- **Grade stamp:** scale 1.8 → 1 with −6° rotation in 0.18 s. 완벽 단면 adds 12 sparkle particles and a light flash. Fail adds a 4 px shake for 120 ms.
- **GAME OVER:** a dark panel (#2b1d15 at 92 %) over the counter, the best cross-section at 160 px diameter, stats in two rows, a big red "한 판 더" button.
- **Small screens:** at 320 px wide, everything scales from the logical 360 width; HUD text never below 13 px.
- **Wide screens:** a centered 9:16 column; the wood background fills the rest.
- **prefers-reduced-motion:** no shake, no flash, the stamp appears without scaling, particles reduced to 4, and the cut is a fade instead of a slide.

## Sound (off by default)

- Paste hold: a soft low noise hum (filtered noise, lowpass 400 Hz, gain 0.03) whose pitch rises gently with p.
- Dough hold: a sine glide from 220 Hz upward with c, gain 0.03; above 120 % add a faint crackle.
- Cut: a 40 ms high noise swish (bandpass 3 kHz, gain 0.05).
- Perfect: two quick sine notes (880 Hz then 1320 Hz, 70 ms each, gain 0.06). Fail: a 90 ms 140 Hz thud, gain 0.1.
- Time-up: a three-note descending chime.
- Web Audio starts only after a user gesture. The mute setting is persisted.

## Copy result

- Uses `navigator.clipboard.writeText`, falling back to a hidden textarea and `execCommand('copy')`. Toast on success or failure. Never alert.
- ko: 🍡 과일 찹쌀떡 빚기 {score}점 / {sold}개 판매 · 완벽 단면 {perfect}개 / 칭호: {title} / play.mesisi.net
- en: 🍡 Fruit Rice Cake Rush {score} pts / {sold} sold · {perfect} perfect cuts / Title: {title} / play.mesisi.net

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 과일 찹쌀떡 빚기 | Fruit Rice Cake Rush |
| startSub | 꾹 누르고 딱 떼기. 줄이 끝나지 않는 찹쌀떡 가게예요 | Hold, then let go at just the right moment. The line never ends. |
| startBtn | 장사 시작 | Open the shop |
| tapToStart | 탭하여 시작 | Tap to start |
| bestLabel | 최고 점수 {n} | Best {n} |
| hintPaste | 꾹 눌러 앙금 바르기 | Hold to add bean paste |
| hintDough | 다시 꾹 눌러 반죽 감싸기 | Hold again to wrap the dough |
| ringHint | 점선에서 떼세요 | Let go at the dotted ring |
| gradePerfect | 완벽 단면! | Perfect cut! |
| gradeGood | 좋아요 | Nice |
| gradeOk | 아쉬워요 | Almost |
| gradeFail | 터졌어요 | Burst! |
| pasteLow | 앙금 부족 | Not enough paste |
| pasteHigh | 앙금 폭탄 | Paste overload |
| doughGap | 앙금이 보여요 | Paste peeking out |
| doughTear | 반죽이 찢어졌어요 | Dough tore |
| combo | 연속 완벽 ×{n} | Perfect streak ×{n} |
| timeUp | 마감! | Closing time! |
| overTitle | 오늘 장사 끝 | Shop's closed |
| score / best / newBest | 점수 / 최고 / 신기록! | Score / Best / New best! |
| sold / perfect / bestCombo | 판매 {n}개 / 완벽 단면 {n}개 / 최고 연속 {n} | {n} sold / {n} perfect cuts / Best streak {n} |
| bestCut | 오늘의 베스트 단면: {fruit} | Best cut today: {fruit} |
| retry | 한 판 더 | Play again |
| copy / copied / copyFail | 결과 복사 / 복사했어요 / 복사하지 못했어요 | Copy result / Copied / Could not copy |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| paused | 잠깐 멈춤. 탭하면 계속해요 | Paused. Tap to continue. |
| fruit names | 딸기 / 청포도 / 귤 / 키위 / 망고 / 블루베리 | Strawberry / Green grape / Tangerine / Kiwi / Mango / Blueberry |
| title tiers | see the tier table | see the tier table |

## localStorage (in try/catch, prefix `frc:`)

- `frc:best`: best score (integer)
- `frc:sound`: "1" or "0", default "0"
- `frc:plays`: number of finished runs (not shown in the UI)

## Edge cases

- A hold that started during DROP or CUT is ignored until released. A stage only reacts to a press that started inside it.
- PASTE to DOUGH: if the player is still holding when PASTE locks (it cannot, since release locks it), nothing carries over. Key repeat events are ignored.
- Auto-tear at 135 % ends the dough stage even while still held. The held input is then ignored until release.
- `document.hidden` or window blur: pause the timer and the loop, cancel any in-progress hold without scoring it (reset that stage's value to 0), and show the paused overlay. Resume needs a tap or key press, and that press does not count as a hold.
- Delta time capped at 50 ms. All growth uses delta time, so the frame rate never changes difficulty.
- Resize mid-game: recompute scale from state only; never reset the run or the timer.
- Timer hits 0 mid-cake: discard that cake (no score, no combo change), then end.
- Restart fully resets the score, combo, speed, fruit bag, queue, best-cut record and timer. The sound setting is kept.
- Zero cakes sold: the GAME OVER screen shows an empty plate and "다음엔 한 개라도!" / "Next time, at least one!" in place of the best cut.
- When localStorage is blocked, everything still works; best score lives for the session only.
- If `location.hash === '#demo'`, skip START and render a mid-run frame (score 640, combo ×3, a strawberry at the dough stage at 90 % coverage with the guide ring visible). This is for QA thumbnails only.

## Must not

- No network of any kind: no fonts, CDNs, images or fetch. Draw everything with canvas, CSS or emoji. Stay under 150 KB.
- No real shop names, brands, store logos or packaging look-alikes, and no references to the real stores from the 찹쌀떡 trend news. No Japanese product names; call it 찹쌀떡 / rice cake.
- No real people, idols or meme catchphrases with trademarks.
- Do not copy the look or levels of any existing cooking or food-shop game.
- No food-waste shaming, no mocking customers or part-time workers. The humor stays light (the endless line, the dramatic stamps).
- No health or diet claims and no prices.
- No alert, confirm, prompt, window.open or navigation. No sound autoplay.
