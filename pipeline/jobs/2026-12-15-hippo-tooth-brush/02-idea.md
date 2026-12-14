# Idea and spec: 하마 치카치카 · 2분 양치 타이머 / Brush the Hippo · 2-Minute Tooth Timer

Agent: Claude (opus), planner. Design notes are merged in (palette, layout, motion).

## Concepts scored

Each concept is scored 1–5 on four things: value in the first 10 seconds, originality, Korean search/share demand, and buildability in one HTML file. The maximum is 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 연말 걱정 블랙홀: hold to open a black hole that pulls in worries but must spare the precious things (research #3, direction "games") | games | 4/3/3/4 = 14 | Too close to the queued `year-end-regret-wash` (same "throw away this year's bad stuff" subject). Skip. |
| 아무 키 동요 피아노: mash any key and a public-domain children's song plays in rhythm (research #11, Touch Pianist-style genre) | radio | 4/2/3/4 = 13 | Too close to the existing `crank-carol-music-box` ("make a song play without skill"). Weak trend evidence. Skip. |
| **하마 치카치카: scrub a sleepy hippo's teeth until they squeak clean, plus a 2-minute brush-along timer for kids** (research #5 "치카치카" meme, direction "cool pages") | **cool** | **5/4/4/4 = 17** | **Picked.** It rides the 치카치카 meme with our own character and no photos. "양치 타이머" and "아이 양치 2분" get steady search traffic from parents every evening. The scrub-and-foam toy reads instantly in a screenshot. |

Votes so far favour short skill games with a score (`strike-ball-challenge` 👍), so the picked item puts a scored 60-second challenge first and adds the timer as a second mode.

## Meta

- slug `hippo-tooth-brush`, category `cool`, kind `game`, aspect `9/16`, date `2026-12-15`
- tags: ko `양치 타이머`, `치카치카`; en `brushing timer`, `toothbrush`
- title: ko `하마 치카치카 · 2분 양치 타이머`; en `Brush the Hippo · 2-Minute Tooth Timer`
- desc ko: 입 벌린 하마 뽀득이의 이를 박박 문질러 거품을 내고 세균을 터뜨려요. 아이와 함께 쓰는 2분 양치 타이머 모드도 있어요.
- desc en: Scrub a sleepy hippo's teeth into a cloud of foam and pop the cute germs. There's also a 2-minute brush-along timer for kids.
- howto ko: 손가락이나 마우스로 이를 좌우로 빠르게 문지르세요. 왔다 갔다 할수록 더 잘 닦여요. 키보드는 화살표로 칫솔을 옮기고 스페이스를 누르면 박박 닦아요. '2분 같이 양치'를 고르면 20초마다 닦을 곳을 알려 줘요.
- howto en: Rub the teeth back and forth with your finger or mouse. Quick back-and-forth strokes clean best. On a keyboard, move the brush with the arrows and hold Space to scrub. "Brush along for 2 minutes" shows a new spot to brush every 20 seconds.
- about ko: 뽀득이는 하루한판이 직접 그린 하마예요. 2분 모드는 아이 양치 습관을 재미있게 돕는 놀이일 뿐이고 치과 진료나 조언을 대신하지 않아요. 사진이나 카메라는 쓰지 않아요.
- about en: Squeaky is our own hand-drawn hippo. The 2-minute mode is a playful habit helper, not dental advice. No photos or camera are used.

## Pitch

뽀득이 (Squeaky), a round lavender hippo in pajamas, yawns wide in a mint-tiled bathroom. Its 16 big square teeth are smudged with yellow grime, and tiny googly-eyed germs bounce on them.

1. The user drags a toothbrush across the mouth. Fast back-and-forth strokes throw up white foam bubbles, the grime fades, and each tooth goes "뽀득!" with a sparkle when it is clean.
2. Germs wobble and pop after a few strokes.
3. In the 60-second challenge, grime and germs creep back faster and faster, so the player has to keep moving. The score and a "sparkle %" end the round.
4. In the 2-minute mode, a glowing zone moves around the mouth every 20 seconds while a kid brushes their own teeth along with the screen. At the end, Squeaky rinses ("퉤~") and the kid earns a sticker.

## Flow

1. **START**
   - Squeaky's head fills the top half, slowly yawning (mouth opens and closes over a 3 s loop).
   - Title, a one-line subtitle, and two big buttons:
     - [60초 치카 챌린지] (primary, red)
     - [2분 같이 양치] (secondary, mint)
   - Below the buttons: "최고 점수 {best}" and "모은 스티커 {n}개".
   - Mute toggle at the top right, sound off by default.
2. **CHALLENGE: PLAY (60 s)**
   - HUD: time bar across the top, score at the top left, combo badge, mute toggle.
   - The mouth is fixed wide open. At the start, every tooth has grime 0.5–1.0 and 4 germs are placed.
   - From t = 10 s, regrowth begins (see Rules).
   - At 0 s the brush is dropped, the mouth closes with a little "음~" bounce, and the RESULT screen appears after 600 ms.
3. **CHALLENGE: RESULT**
   - Squeaky grins with all teeth showing. Clean teeth sparkle and dirty ones stay yellow, so the screenshot shows how well the player did.
   - Shows the score (big), sparkle % and a tier line.
   - Shows "최고 점수 {best}", and a "NEW!" ribbon when the best was beaten.
   - Big [다시 하기] button and a smaller [처음으로] button.
4. **TIMER: READY (3 s)**
   - Shows "준비~ 칫솔에 치약 묻혔나요?" and a 3-2-1 count with Squeaky nodding.
5. **TIMER: BRUSH (120 s = 6 zones × 20 s)**
   - Big countdown "1:59" with a progress ring.
   - The current zone glows and gets an arrow hint, with a zone label such as "왼쪽 윗니".
   - At each zone start, that zone's teeth get grime 0.8.
   - The user can scrub on screen. If there is no pointer or key input for 2 s, a ghost brush scrubs the current zone automatically. This is so a kid can set the phone down and brush along with it.
   - At each zone change: chime, a "다음은 {zone}!" banner for 1.2 s, and the glow moves.
   - Pause button (⏸/▶) at the top right, next to mute.
6. **TIMER: DONE**
   - Rinse animation: Squeaky puffs its cheeks and spits a bubble arc (1.5 s).
   - Then: "반짝반짝 2분 완료!" with a sticker 🦷⭐ thumping in.
   - Shows "오늘 {k}번째 양치" and a sticker shelf: the last 10 stickers drawn, plus the total count.
   - Buttons [한 번 더] and [처음으로].

## Controls

- **Pointer:** only the first active pointer drives the brush; ignore other pointers. The brush head follows the pointer with an offset of −28 logical units in y so the finger does not hide the head.
- **Mouse:** moving the mouse moves the brush, and no click is needed to scrub. Holding the button down gives the same cleaning rate (no bonus).
- **Keys in play:**
  - Arrows or WASD move the brush at 320 units/s.
  - Each Space press counts as one direction reversal.
  - Holding Space auto-scrubs at efficiency 1.2.
  - P or Escape pauses and resumes in timer mode, and M toggles sound.
- **Keys elsewhere:**
  - START: 1 starts the challenge, 2 starts the timer, Enter starts the challenge.
  - RESULT and DONE: Enter or R plays again, and Escape goes to START.
- **Touch and layout:** the play area has `touch-action:none`, and `preventDefault` is called on game keys and touches. Buttons are at least 48 px tall.

## Rules (challenge)

### Layout

- The mouth is a logical 360×300 box, scaled uniformly to fit the screen.
- Teeth: 8 upper and 8 lower, in two arcs.
- Each tooth stores `grime` (0–1), a `germ` (null or `{hp, wobble}`) and a `sparkleT`.

### Cleaning

- The brush head is a 56×24 logical-unit rectangle. Each frame, every tooth that overlaps the brush head gets `grime -= moveDist × 0.0055 × eff`.
- `eff` depends on direction reversals in the last 350 ms. A reversal is a sign change of dx or dy with at least 10 units of travel since the last one.
  - eff = 1.6 if there were 2 or more reversals (scrubbing)
  - eff = 0.6 otherwise (gliding)
  - In auto-scrub (holding Space), eff = 1.2.
- Each frame, foam particles are spawned in proportion to the grime removed (max 220 alive). Foam fades over 1.2–2 s.

### Germs

- 3 cartoon styles in green, purple and blue. They have round bodies and googly eyes, and they wobble.
- Each germ has 3 hp. Every reversal that happens while the brush covers the germ removes 1 hp.
- At 0 hp the germ pops with a ring and 6 droplets: +5 points.
- Germs never leave their tooth.

### Scoring

- A tooth whose grime goes from > 0.05 to 0 gives +10 and a "뽀득!" pop-text with a star sparkle.
- Combo: a clean or pop within 1.2 s of the previous one raises the combo by 1. Points are multiplied by `min(2, 1 + 0.1 × combo)`.
- The combo badge shows "×1.3". The combo resets after 1.2 s with nothing cleaned or popped.

### Regrowth

- Starts at t = 10 s with a 3.5 s interval, falling linearly to 1.8 s at t = 60 s.
- Each tick picks a random tooth with grime < 0.3, sets its grime to 0.7 and adds a germ if there are fewer than 8 germs. A tooth that is fully cleaned again is worth +10 again.

### Result

- Sparkle % = round(100 × (1 − mean grime)).

| Sparkle % | ko | en |
|---|---|---|
| < 40 | 뽀득이가 아직 찝찝해해요 | Squeaky still feels a bit fuzzy |
| < 70 | 꽤 상쾌해졌어요 | Pretty fresh now |
| < 90 | 반짝반짝 치과 단골 미소 | Sparkly dentist-chair smile |
| ≥ 90 | 전설의 뽀득뽀득 | Legendary Squeaky Clean |

## Rules (timer)

- Zones, in this order, each lasting 20 s:
  1. 왼쪽 윗니 (upper left)
  2. 앞쪽 윗니 (upper front)
  3. 오른쪽 윗니 (upper right)
  4. 오른쪽 아랫니 (lower right)
  5. 앞쪽 아랫니 (lower front)
  6. 왼쪽 아랫니 (lower left)
- "왼쪽" is the left side of the screen, like a mirror, so a kid copying the screen brushes the same side.
- Teeth per zone: the outer 3, the middle 2 and the outer 3 in each arc.
- The ghost brush scrubs at about 8 reversals/s with a gentle sine path, tuned so the zone's grime reaches 0 at about 17 s.
- Germs only appear as 1 germ per zone at zone start. There is no regrowth.
- No score in this mode. Completing the session gives 1 sticker. Quitting early (처음으로 during BRUSH) gives no sticker.
- Pause freezes the timer, the ghost brush and the animations, and shows "잠깐 멈춤".

## Visual design

- **Palette:**
  - background mint tiles #cfeee6 with #e6f7f2 grout lines (CSS gradient), and a small CSS mirror frame behind the head
  - hippo #a99bd6, with a #8c7cc4 shade and #f2b8c6 cheeks
  - inner mouth #e86a7a, tongue #f49aa6, teeth #ffffff with a #dfe6ee edge
  - grime #e8c75a, drawn at alpha = grime × 0.85 as 3–5 blotches per tooth (seeded per tooth so they stay stable)
  - foam: white with a #dff4ff rim
  - accent red #ef5b5b for primary buttons
  - text #2b2f3a
- **Character:**
  - Squeaky is drawn entirely with canvas paths: oval head, two tiny ears, nostril dots, sleepy half-closed eyes and a nightcap with a pom-pom.
  - The eyes open wider as the mean grime drops, so Squeaky looks happier the cleaner it gets.
  - It must not resemble any existing mascot or brand hippo.
- **Brush:** a canvas-drawn toothbrush with a mint handle and white bristles plus a toothpaste blob. It tilts ±10° with the scrub direction.
- **Juice:**
  - tooth clean: sparkle star scaling 0 → 1.4 → 1, and a "뽀득!" text that rises and fades over 700 ms
  - germ pop: expanding ring and droplets
  - a 3 px head shake on every 10th combo
  - the time bar turns red in the last 10 s
- **Layout:**
  - Portrait: the head takes the top 60% and the HUD sits above it.
  - Wide screens: a centered column up to 520 px wide, with the tile background filling the window.
  - At 320 px wide, use 12 px padding and let the buttons stack.
- **prefers-reduced-motion:** no shake, foam capped at 60 particles, no yawn loop, and instant banner transitions.
- **Canvas:** DPR capped at 2. Recompute the fit scale on `resize`. All game state lives in logical coordinates, so a resize never resets anything.

## Sound (off by default, toggle persisted)

All sounds are synthesized with Web Audio, created only after a user gesture.

- **Scrub:** a band-passed noise loop (about 2.5 kHz, Q 1.2). Gain follows the scrub speed up to 0.05 and fades out after 120 ms of no movement.
- **Tooth clean:** two quick sine blips at 1320 then 1760 Hz, 60 ms each, gain 0.06.
- **Germ pop:** a 40 ms square-wave sweep from 600 to 200 Hz, gain 0.05.
- **Zone change (timer):** a triangle chime at 880 and 1175 Hz, 250 ms.
- **Done / new best:** a 4-note major arpeggio.
- **Rinse:** noise with a low-pass sweep from 3000 to 400 Hz over 600 ms.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 하마 치카치카 | Brush the Hippo |
| startSub | 하품하는 뽀득이 이를 박박 닦아 주세요 | Squeaky is yawning. Scrub those teeth! |
| modeChallenge | 60초 치카 챌린지 | 60-Second Scrub Challenge |
| modeTimer | 2분 같이 양치 | Brush Along for 2 Minutes |
| bestLabel | 최고 점수 {n} | Best {n} |
| stickerLabel | 모은 스티커 {n}개 | Stickers collected: {n} |
| hintScrub | 좌우로 빠르게 문지르면 더 잘 닦여요 | Quick back-and-forth strokes clean best |
| hintKeys | 화살표로 이동, 스페이스로 박박 | Arrows to move, Space to scrub |
| squeak | 뽀득! | Squeak! |
| combo | 콤보 ×{m} | Combo ×{m} |
| timeUp | 끝! | Time's up! |
| score | 점수 | Score |
| sparkle | 반짝도 {p}% | Sparkle {p}% |
| newBest | 신기록! | NEW BEST! |
| again | 다시 하기 | Play again |
| home | 처음으로 | Home |
| ready | 준비~ 칫솔에 치약 묻혔나요? | Ready? Toothpaste on your brush? |
| zoneUL / zoneUF / zoneUR | 왼쪽 윗니 / 앞쪽 윗니 / 오른쪽 윗니 | Top left / Top front / Top right |
| zoneLR / zoneLF / zoneLL | 오른쪽 아랫니 / 앞쪽 아랫니 / 왼쪽 아랫니 | Bottom right / Bottom front / Bottom left |
| nextZone | 다음은 {zone}! | Next: {zone}! |
| paused | 잠깐 멈춤 | Paused |
| pause / resume | 멈춤 / 계속 | Pause / Resume |
| rinse | 퉤~ 헹구기! | Spit and rinse! |
| done | 반짝반짝 2분 완료! | Sparkly! 2 minutes done! |
| todayCount | 오늘 {k}번째 양치 | Brush #{k} today |
| stickerGot | 스티커 하나 받았어요 | You got a sticker |
| oneMore | 한 번 더 | One more time |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| tier1 | 뽀득이가 아직 찝찝해해요 | Squeaky still feels a bit fuzzy |
| tier2 | 꽤 상쾌해졌어요 | Pretty fresh now |
| tier3 | 반짝반짝 치과 단골 미소 | Sparkly dentist-chair smile |
| tier4 | 전설의 뽀득뽀득 | Legendary Squeaky Clean |
| footNote | 놀이용 타이머예요. 치과 조언을 대신하지 않아요 | A playful timer, not dental advice |

## localStorage (in try/catch, prefix `htb:`)

- `htb:best`: the best challenge score (integer)
- `htb:sound`: "1" or "0", default "0"
- `htb:stickers`: the total number of completed 2-minute sessions
- `htb:day`: the local date (YYYY-MM-DD) of the last completed session
- `htb:today`: the number of sessions completed on `htb:day`. Reset it to 0 when the date changes.

Never store anything else, and never store any personal data.

## Edge cases

- **`document.hidden`:** pause both modes and stop the scrub noise. The timer does not run in the background. On return, the timer mode shows the paused overlay, and the challenge resumes after a 3-2-1 count. Clamp delta time to 50 ms.
- **Resize or rotate mid-play:** refit the scale only. Grime, germs, time and foam keep their logical positions.
- **Pointers:** on `pointercancel` or `pointerleave`, stop scrubbing (the brush stays put). Ignore second fingers. A pinch must not zoom (`touch-action:none` plus `preventDefault`).
- **Cleaning off the teeth:** brush movement outside the teeth cleans nothing, but it does still count reversals so the combo feels fair.
- **Gaming the reversals:** a reversal needs at least 10 units of travel, so jittering in place does not farm eff. Allow at most 1 hp per germ per 80 ms.
- **Restart:** fully resets teeth, germs, foam, combo, time and regrowth timers. The sound setting is kept.
- **Timer "처음으로" mid-session:** no sticker, and no counter change.
- **Midnight during a session:** the sticker is credited to the date at completion.
- **localStorage blocked:** everything works. Best and stickers just don't persist, and "모은 스티커 0개" is shown.
- **`location.hash === '#demo'` (QA thumbnails only):** start the challenge at t = 22 s with score 140, about half the teeth clean and sparkling, 3 germs, heavy foam, and the brush mid-stroke over the upper front teeth. Freeze the clock.

## Must not

- No camera, no photo upload and no face images. The 치카치카 meme is only the inspiration; never reference the idols, the video or the meme's name in the UI.
- No real toothpaste or toothbrush brands, no dental clinic look-alikes, and no imitation of existing kids' brushing apps or characters.
- No medical or dental claims (no "충치 예방", no "2분이 정답"). The 2 minutes are framed as a fun routine only.
- Nothing gross: no rotten or black teeth, no blood and no drills. Germs are cute and pop into bubbles, never splatter.
- No shaming in the result tiers. Even the lowest tier stays gentle.
- No network of any kind, no raster images (kind `game`) and no external fonts. Keep the file under 120 KB.
- No alert, confirm, prompt, window.open or navigation. Never autoplay sound.
