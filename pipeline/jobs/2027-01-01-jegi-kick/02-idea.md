# Idea and spec: 제기차기 게임 / Jegi Kick Keep-Up

## Concepts scored

Each concept is scored 1–5 on four things: fun in the first 10 seconds, originality, Korean search/share demand, and whether it can be built in one HTML file. The maximum is 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 연싸움 연날리기: pull the string to fly a 방패연 in gusty 정월 wind and cut a rival kite's line | cool | 4/4/3/3 = 14 | Good, but string physics plus a rival AI is heavy. Save it for 정월대보름 (late February) |
| 유닉스 타임스탬프 변환기: convert epoch time to and from dates, with a 2038 countdown and 새해 0시 in several units | tech | 3/2/4/5 = 14 | Useful but dry and has many competitors. Keep it for a quiet tech day |
| **제기차기 게임: tap to kick a falling 제기 and keep it in the air as long as you can** | **games** | **5/3/5/5 = 18** | **Picked.** 설날 is on 2월 7일, so 제기차기 searches start now. The score ("23개!") is easy to brag about, and it is a short timing game in the spirit of the liked strike-ball-challenge |

Duplicate check: the subject is 제기 (a folk kick toy). It does not overlap yut-nori (a board game), sebaetdon, lucky-pouch, garaetteok or any snow or ice item.

## Meta

- slug `jegi-kick`, category `games`, kind `game`, aspect `9/16`, date `2027-01-01`
- tags: ko `제기차기`, `설날 놀이`, `민속놀이`; en `jegi`, `keep-up`, `lunar new year`
- title: ko `제기차기 게임`; en `Jegi Kick Keep-Up`
- desc ko: 떨어지는 제기를 타이밍 맞춰 톡! 발로 차서 땅에 떨어뜨리지 말고 몇 개까지 차는지 도전하세요. 설날 전에 미리 연습하는 골목 민속놀이 한 판.
- desc en: Tap to kick the falling jegi and keep it in the air. How many kicks can you chain before it hits the snow? A quick Lunar New Year alley game.
- howto ko: 화면을 누르면 그쪽으로 걸어가며 발을 차요(←/→ 이동, 스페이스·↑ 차기). 제기가 발 높이에 왔을 때 차면 '딱 좋아!'가 뜨고 똑바로 올라가요. 발 가운데에서 벗어나게 차면 옆으로 튀어요. 15개부터는 바람이 불어요.
- howto en: Tap to step toward that spot and kick (←/→ to move, Space or ↑ to kick). Kick when the jegi reaches foot height for a "Perfect!" straight-up kick. Kicks away from the middle of your foot send it sideways. Wind starts at 15 kicks.
- about ko: 제기는 엽전에 종이 술을 달아 만든 전통 놀잇감이에요. 설날과 정월에 골목에서 누가 더 많이 차나 겨루며 놀았어요. 이 게임의 그림과 소리는 모두 직접 그리고 합성했어요.
- about en: A jegi is a traditional Korean toy: a coin with paper tassels, kicked in the air around the Lunar New Year. All art and sound in this game are drawn and synthesized in code.

## Pitch

1. A cozy winter alley on 설날 morning. There is a stone wall with a tiled roof edge, snow on the ground and a peach-blue dawn sky.
2. A round little kid in a padded jacket and scarf tosses up a colorful 제기. It has a gold coin weight and 색동-colored paper tassels.
3. The player taps to kick. Each good kick pops the big counter (+1) with paper sparkles and a crisp "톡".
4. The game gets harder over time: gravity rises slowly, and from 15 kicks a wind flag on the wall starts pushing the jegi sideways.
5. When the jegi lands in the snow you get a 칭호 ("동네 제기왕"), your best score and a big "다시 차기" button.

The first 10 seconds work like this. The toss arrives about 0.8 s after you start, and a glowing "지금!" ring on the foot shows when to tap during the first 5 kicks. Almost everyone gets 3–5 kicks on the first try, then wants to beat that number.

## Flow

1. **START**
   - The alley scene animates behind a card with the title, a one-line how-to, the best score ("최고 12개") and a pulsing "눌러서 시작" button.
   - There is a mute toggle at the top right.
   - Input is ignored for 250 ms after the screen appears.
2. **TOSS**
   - Starting is automatic: the character raises a hand and tosses the jegi straight up (vy = −520).
   - About 0.8 s later it falls toward the foot.
3. **PLAY**
   - The kick counter is at the top center. Small "딱 좋아 ×{p}" text sits under it.
   - The wind flag and arrow show up once wind is active.
4. **MISS**
   - When the jegi touches the ground there is a snow-dust puff, a thud, and the jegi lies flat.
   - The character slumps (head tilts) for 700 ms, and the counter shakes red.
5. **GAME OVER**
   - A card slides up with these parts:
     - a big "{n}개!"
     - a NEW BEST ribbon if beaten
     - the 칭호 with its emoji
     - lines for 최고, 딱 좋아 and the longest perfect streak
     - [다시 차기] (big, primary) and [기록 복사] (secondary)
   - Input is ignored for 600 ms so a late tap cannot skip the card.
   - Retry fully resets the state and goes straight to TOSS, not START.

## Controls

- **Pointer (primary pointer only):**
  - `pointerdown` sets the character's target x to the pointer's world x and triggers a kick.
  - While the pointer is held, `pointermove` keeps updating the target x.
  - A tap anywhere both moves and kicks. The character walks there at a capped speed and never teleports.
- **Keys:**
  - ArrowLeft/ArrowRight or A/D move while held.
  - Space, ArrowUp, W, Z or Enter kick. `e.repeat` is ignored for kicks.
  - M toggles sound. On GAME OVER, R or Enter retries and C copies.
  - `preventDefault` on all game keys.
- **Touch:**
  - The canvas has `touch-action:none`, and `pointerdown` calls `preventDefault`.
  - Buttons are at least 48 px tall.
  - Multi-touch: ignore events where `isPrimary === false`.

## World and physics

The game uses a logical coordinate system:

- s = min(H/640, W/360), where W and H are the CSS pixel size of the window.
- The world size is W/s × H/s units, so it is always at least 360 × 640.
- groundY = worldH − 80.
- Everything is laid out from groundY and the world width.
- The canvas backing store is CSS size × min(devicePixelRatio, 2).

**Character**

- Body center x is `cx`, starting at worldW/2. Feet are on groundY.
- It moves toward targetX at a maximum of 520 u/s, easing when within 8 u.
- cx is clamped to [30, worldW − 30].

**Kick**

- Pressing kick starts a 160 ms swing. A new kick needs 240 ms since the last press.
- The foot point is at (cx + 14, groundY − 34). It raises 20 u at swing peak (70 ms) for the drawing only.
- **Hit test:** at any frame during the first 140 ms of the swing, if dist(jegi, footPoint) < 46 and jegi.vy > −60, it is a hit. Only one hit is allowed per swing.
- **Quality:**
  - d = dist at the moment of the hit.
  - d < 18 is PERFECT ("딱 좋아!").
  - d < 46 is GOOD ("좋아!").
- **Hit response:**
  - vy = −(PERFECT ? 700 : 630) + rand(−20, 20).
  - offX = jegi.x − footPoint.x.
  - vx = offX × 6 × (PERFECT ? 0.3 : 1) + rand(−15, 15).
  - The tassel spin kicks too.
- A whiff (a swing with no hit) does nothing except use up the cooldown. A swoosh sound plays.

**Jegi**

- Hit radius is 12 u.
- Gravity is g = 900 + min(n, 60) × 6 u/s².
- Air drag: vy is capped at +520 (terminal fall). vx decays by ×(1 − 0.8·dt).
- Walls at x = 12 and x = worldW − 12 reflect vx × −0.6.
- There is no ceiling. If y < −200, it is drawn as an off-screen arrow at the top edge.
- When y ≥ groundY − 6, the jegi lands and the game moves to MISS.

**Wind**

- Wind starts at n ≥ 15.
- ax = W(n) × sin(t × 0.6 + phase), where W(n) = min(60, (n − 14) × 3) u/s². The phase is random per game.
- From n ≥ 30, a 1.2 s gust of ±40 u/s² is added every 6–9 s at random. The flag flaps harder during a gust.
- **dt:** delta time is capped at 50 ms. The simulation runs at fixed steps of up to 1/120 s so fast drops cannot tunnel through the foot.

**Hint ring (first 5 kicks of every game, alpha fades from 1 to 0 over kicks 1–5)**

- A dashed circle (r 46) sits at the foot point.
- When the jegi is inside it and falling, the circle glows gold with "지금!".

## Scoring and titles

- Score n is the number of successful kicks.
- p is the PERFECT count. pStreak is the longest run of PERFECT kicks in a row.
- Every 10 kicks: a milestone pop "{n}개!", a confetti burst of 24 paper bits, a rising chime, and a 3 px shake for 120 ms. This is skipped under reduced motion.

| n | ko | en | emoji |
|---|---|---|---|
| 0–4 | 제기 입문생 | Jegi Beginner | 🐣 |
| 5–14 | 골목 제기꾼 | Alley Kicker | 🧦 |
| 15–29 | 동네 제기왕 | Neighborhood Jegi King | 👑 |
| 30–49 | 설날 제기 명인 | Lunar New Year Master | 🎎 |
| 50–99 | 전설의 발목 | Legendary Ankle | 🦶 |
| 100+ | 제기 신선 | Jegi Immortal | ☁️ |

Hidden title: if n ≥ 10 and every kick was PERFECT (p === n), show "흔들림 없는 발끝 / Unshakable Toes" ✨ instead.

## Screens and visual design

**Palette**

- sky: a gradient from #ffd9b8 at the top to #a9cdea
- wall: stone #cbb89d with darker mortar lines #a8957a
- roof tiles: #3b4a5a
- snow: #f4f6fa with a shadow of #dde3ee
- ink #23262d, accent red #e0453d, gold #e8b93a
- tassels in 색동 colors: #e0453d, #f4c430, #3a7bd5, #3fae6a, #ffffff

**Scene (canvas)**

- The wall covers the bottom 40% above the ground, with a scalloped tile roof edge drawn as arcs.
- There are a few snow clumps on the roof and 30 slow snowflakes. Reduced motion uses 10 snowflakes.
- A small wind flag on a pole stands at the wall's right end, as a cloth triangle. It stays limp when there is no wind and its flap amplitude follows |ax|.

**Character**

- It is drawn only with canvas shapes: a round head #ffe0c2 with dot eyes and blush, a red padded jacket, a yellow scarf whose end trails in the wind, and dark pants.
- The kicking leg is a rounded capsule rotated by the swing.
- It blinks every 3–5 s.
- It looks up at the jegi: the pupils follow the jegi's position.

**Jegi**

- A gold ring of 9 u with a square hole.
- 6 tassel strips of 22 u, drawn as quadratic curves that trail opposite to velocity with a sine wobble.
- The body rotates up to ±20° from vx.

**Feedback**

- On a kick, the counter does a scale pop 1.3 → 1 over 140 ms.
- 6–10 paper sparkles fly out in the tassel colors.
- PERFECT adds a gold ring flash and the floating text "딱 좋아!". GOOD floats "좋아!" in white.
- Landing makes a snow puff of 14 particles, plus the jegi tumbling flat.

**HUD**

- The counter is in 64 px bold system-ui with a white fill and a 4 px ink stroke, 12% of the height from the top.
- The perfect line is 14 px under it.
- The mute button (🔊/🔇) is at the top right and is 44 px.

**START card**

- A rounded white card at 92% alpha with a max width of min(88vw, 360px).
- The title is 30 px bold, the subtitle 15 px, then the best line.
- The red pill button "눌러서 시작" pulses (scale 1 ↔ 1.05, 1.2 s).
- Tapping anywhere on the card also starts. Tapping the mute button does not.

**GAME OVER card**

- It slides up over 300 ms (it appears instantly under reduced motion).
- "{n}개!" is 56 px. Then the NEW BEST ribbon (a red rotated tag), the title row with its emoji, and 3 small stat lines.
- The buttons stack vertically on narrow screens and sit side by side when the width is over 420 px.

**Small and wide screens**

- At 320 px wide, all text wraps. The card has 16 px padding.
- On wide desktops the world simply gets wider and the wall and snow tile across. The character starts in the center.

**prefers-reduced-motion:** no shake, no confetti, no card slide, fewer snowflakes. The hint ring still glows, because it matters for gameplay.

## Sound (Web Audio, created on first gesture; default on, persisted)

| Event | Synthesis |
|---|---|
| Kick GOOD | 30 ms noise burst through a 2.2 kHz bandpass (gain 0.10), plus a 60 ms sine at 620 Hz with decay (gain 0.08) |
| Kick PERFECT | the same, with the sine at 930 Hz and a second sine at 1240 Hz delayed 40 ms (gain 0.05) |
| Whiff | 90 ms noise through a highpass sweeping 800 → 3000 Hz (gain 0.03) |
| Milestone | an arpeggio of sines at 660, 830 and 990 Hz, 70 ms apart (gain 0.06) |
| Land | a 120 ms sine at 110 Hz falling to 60 Hz, plus soft noise (gain 0.14) |

M or the button toggles the master gain. Audio is suspended while `document.hidden`.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 제기차기 | Jegi Kick |
| startSub | 떨어지는 제기를 톡! 차서 땅에 안 닿게 버티세요 | Tap to kick the jegi. Don't let it touch the snow! |
| startHint | 누른 쪽으로 걸어가며 차요 · ←/→ 이동, 스페이스 차기 | You step toward your tap · ←/→ move, Space kicks |
| startBtn | 눌러서 시작 | Tap to start |
| best | 최고 {b}개 | Best {b} |
| bestNone | 첫 기록에 도전! | Set your first record! |
| now | 지금! | Now! |
| perfect | 딱 좋아! | Perfect! |
| good | 좋아! | Nice! |
| perfectCount | 딱 좋아 ×{p} | Perfect ×{p} |
| milestone | {n}개! | {n} kicks! |
| windOn | 바람이 불어요 | Wind's picking up |
| miss | 툭… | Plop… |
| overCount | {n}개! | {n} kicks! |
| newBest | 신기록! | New best! |
| statBest | 최고 기록 {b}개 | Best {b} |
| statPerfect | 딱 좋아 {p}번 | Perfect kicks {p} |
| statStreak | 연속 딱 좋아 {s}번 | Longest perfect streak {s} |
| retry | 다시 차기 | Kick again |
| copy | 기록 복사 | Copy score |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| shareText | 🪶 제기차기 {n}개! 칭호: {emoji} {title} · 최고 {b}개 · 설날 전에 한 판 겨뤄요 play.mesisi.net | 🪶 I kicked the jegi {n} times! Title: {emoji} {title} · Best {b} · Beat me before Lunar New Year: play.mesisi.net |
| t0…t5, tHidden | (title table above) | (title table above) |

Copy uses `navigator.clipboard.writeText`, falling back to a hidden textarea and `execCommand('copy')`. The result is shown as a 1.6 s toast and never as an alert.

## localStorage (in try/catch, prefix `jegi:`)

- `jegi:best`: an integer string, the best n
- `jegi:sound`: "1" or "0", default "1"
- `jegi:plays`: the number of games played (not shown)

## Edge cases

- **Resize mid-game:** recompute s, the world size and groundY. Keep jegi and character positions as a ratio of the world width and as height above the ground. Never reset the game.
- **Page hidden:** pause the loop and audio. On return, the first dt is capped at 50 ms. The jegi does not fall while you are away.
- **Starting the game:** the tap that starts a game is not also a kick. The 250 ms lock and the toss phase both ignore kicks until the jegi passes its apex.
- **Kicks while the jegi rises:** a kick while the jegi is rising fast (vy < −60) is not a hit. This stops spamming from pinning it.
- **Stuck in a corner:** if the jegi lies within 30 u of a wall, the character can still reach it because cx is clamped to 30. Wall bounces keep the jegi within reach.
- **Very tall or very wide windows:** the 640-unit minimum height guarantees a peak height of about 270 u always fits. A jegi above the top shows an edge arrow with its height.
- **localStorage blocked:** the best score lives in memory for the session and everything else still works.
- **Two quick retries:** the 600 ms lock on GAME OVER keeps a leftover gameplay tap from restarting at once.
- **QA thumbnails (`location.hash === '#demo'`):**
  - Render a mid-play frame with n = 23, p = 9 and wind active (flag flapping).
  - The jegi is at its apex above the character, and the hint ring is hidden.
  - Physics is frozen, but the tassels, flag and snow keep animating.
  - Any input leaves demo and goes to START.
- **QA headless play:** no errors if there is no pointer input at all. The game simply ends on the first miss and shows GAME OVER.

## Must not

- No network of any kind: no fonts, CDN, fetch or analytics. One `index.html`, under 120 KB.
- No raster images or video. Art is canvas, CSS or emoji only.
- Do not copy the name, characters, art or look of any existing jegi, keep-up or football-juggling game. No real coin designs (the coin is a plain gold ring with a square hole and no inscription), no brands and no real people.
- No national flags, no political or regional jokes, and do not mock any group. The humor stays at "my ankle gave up".
- No betting or money stakes, and no 세뱃돈 tie-in inside the game.
- No alert, confirm, prompt, window.open or navigation. No sound before the first gesture, and there is always a mute toggle.
- The page never scrolls or zooms during play.
