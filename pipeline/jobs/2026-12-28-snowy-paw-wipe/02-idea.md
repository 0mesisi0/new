# Idea and spec: 눈길 산책 후 발 닦기 / Paws After the Snow Walk

## Concepts scored

Each concept gets a 1–5 score for four things: fun in the first 10 seconds, originality, Korean search/share demand, and how easy it is to build in one HTML file. The maximum is 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| **Paws After the Snow Walk**: wipe snow clumps, mud and de-icing salt off a puppy's four paws with a towel, without tickling it | **cool** | **5/4/4/4 = 17** | **Picked.** This rides the research's petting-toy trend (#1, #2) but uses a new animal, a new action and a Korean winter hook (염화칼슘 on walks, "꼬순내"). It also adds the "don't get caught" tension the research names (#3), and it works for the lightly game-like tone that strike-ball-challenge's 👍 vote suggests |
| 0.1 + 0.2 lab: shows why `0.1 + 0.2 !== 0.3` with bit-level float sliders | tech | 3/3/3/5 = 14 | Steady developer search demand but weak 10-second hook. Keep for a slow week |
| Winter break plan wheel: spin to fill a kid's 겨울방학 daily plan sheet | random | 4/2/3/5 = 14 | Seasonal, but "spin a wheel" is saturated and close in tone to winter-snack-ladder |

Duplicate check:
- No dog item or queued dog spec exists.
- The petting/brushing items are about other subjects: seal-pup-pat, snowy-hedgehog-brush and hippo-tooth-brush are seals, hedgehogs and hippos.
- cat-vs-keyboard is about a cat.
- The main noun here is a dog's paws after a winter walk.

## Meta

- slug `snowy-paw-wipe`, category `cool`, kind `game`, aspect `9/16`, date `2026-12-28`
- tags: ko `강아지`, `발 닦기`, `힐링`; en `puppy`, `paws`, `relaxing`
- title: ko `눈길 산책 후 강아지 발 닦기`; en `Paws After the Snow Walk`
- desc ko: 눈길 산책을 마친 강아지 네 발에 눈뭉치, 진흙, 염화칼슘이 잔뜩 묻었어요. 수건으로 살살 닦아 주세요. 너무 빨리 문지르면 간지러워서 발을 쏙 빼요!
- desc en: Your puppy is back from a snowy walk with snow clumps, mud and road salt on all four paws. Wipe them gently with a towel. Rub too fast and it gets ticklish and pulls its paw away!
- howto ko: 손가락이나 마우스로 발바닥을 문질러 닦으세요. 눈뭉치는 수건을 위에 대고 천천히 비비면 녹아요. 간지럼 게이지가 꽉 차면 강아지가 발을 빼요. 네 발을 다 닦는 시간이 기록돼요. 키보드는 방향키로 수건을 움직이고 스페이스를 누른 채로 닦아요.
- howto en: Drag with your finger or mouse to wipe each paw. Hold the towel on a snow clump and rub slowly to melt it. If the tickle meter fills, the puppy pulls its paw away. Your time for all four paws is your score. Keyboard: arrow keys move the towel and holding Space wipes.
- about ko: 오늘 날짜마다 발에 묻은 모양이 바뀌어서 친구와 같은 판으로 기록을 겨룰 수 있어요. 그림 속 강아지는 하루한판이 새로 그린 친구예요. 재미로 만든 장난감이에요. 실제 반려견 발 관리는 수의사 안내를 따라 주세요.
- about en: The mess on the paws changes each day, so friends get the same board and can compare times. The puppy is an original Daily Toybox character. This is a toy for fun. For real paw care, follow your vet's advice.

## Pitch

The scene is a warm wooden entryway (현관) with a door mat. A round cream-colored puppy wearing a red knit scarf sits there wagging, holding one paw up toward the player.

1. The close-up shows the paw pad: four toe beans, a main pad and tufts of fur. The paw is covered in brown mud smears, sparkly white salt grains and 3–4 icy snow clumps stuck between the toes.
2. The player drags a teal towel to wipe the paw.
   - Mud and salt vanish under the towel, leaving a clean pink pad with a small shine.
   - Snow clumps melt only when the towel is held on them and moved slowly.
3. Fast scrubbing fills the tickle meter. When it reaches the top, the puppy yanks the paw back ("앗 간지러!"), stamps it on the mat and offers it again with a little fresh mud.
4. When all four paws are clean, the puppy happily sniffs its own paw ("꼬순내 충전 완료!"). The result shows the time, the number of yanks, 1–3 stars and a best time.

Why it works in 10 seconds: the first drag already shows mud disappearing. The tension (wipe fast but not too fast) appears within the first paw.

## Flow

1. **START**
   - The puppy sits in the entryway with its tail wagging and snow melting off its back.
   - Title, one-line how-to and a big "발 닦아 주기" button. Tapping anywhere on the scene also starts.
   - If there is a best time, show "오늘 최고 기록 {t}초" under the button.
   - Mute toggle at the top right.
2. **PAW ×4** (order: 왼쪽 앞발, 오른쪽 앞발, 왼쪽 뒷발, 오른쪽 뒷발)
   - Top strip:
     - the paw label, e.g. "1/4 왼쪽 앞발"
     - the timer, as seconds with one decimal
     - the tickle meter, a horizontal bar with a 🪶 icon that turns red above 70%
   - Middle: the paw close-up canvas, which takes most of the screen.
   - Bottom strip: the puppy's face with its mood (see the puppy reactions section) and a progress ring showing the % clean.
   - The timer starts on the first wipe of paw 1, not on screen entry.
   - Paw done: the cleaned pad sparkles (8 particles), a "뽀득!" pop text appears and the paw slides out. After 0.8 s the next paw slides in with the label "다음은 {paw}!". The timer keeps running during the transition.
3. **RESULT**
   - The puppy sniffs its paw while hearts float up.
   - The big text "꼬순내 충전 완료!" thumps in (scale 1.8 → 1) and stars pop in one by one, 200 ms apart.
   - The stats show the time, the yanks, the best time today and the best time ever. If the run sets a new best, show a "신기록!" badge.
   - Buttons: a big [다시 닦기] and a smaller [기록 복사].
   - Tapping the puppy makes a sniff sound and shows 3 hearts. This has no gameplay effect.

## Controls

- **Pointer:** press and drag on the paw canvas to wipe. Track only the first active `pointerId` and ignore extra touches. Use pointer capture. Wiping stops on pointerup or pointercancel.
- **Keyboard while playing:**
  - The arrow keys move the towel cursor at 220 logical px/s. That is below the tickle threshold, so keyboard play is gentle by design.
  - Holding Space wipes.
  - P pauses or resumes.
- **Other keys:**
  - On START, Enter or Space starts.
  - On RESULT, Enter or R restarts and C copies.
  - M toggles sound at any time.
- **Page behavior:**
  - The paw canvas has `touch-action:none`.
  - Call `preventDefault` on the arrow keys and Space.
  - Buttons are at least 48 px tall.

## Gameplay rules

### Paw space

- Each paw is drawn in a logical 360×360 square. The square is scaled to fit `min(viewportWidth − 32, viewportHeight × 0.58)` and centered.
- Pointer positions are converted to logical coordinates, so all speeds and radii below are in logical px.
- The pad shapes are:
  - the main pad: an ellipse at (180, 230) with radii 80 × 62
  - the 4 toe beans: ellipses of radius 34 × 40 at (92, 130), (148, 92), (212, 92), (268, 130)
  - fur: a cream (#f4e4c8) outline blob around all of them, with short stroke tufts between the beans
- Only cells inside the fur blob count.

### Dirt grid

- The grid has 30×30 cells of 12 px each. Each cell has `dirt` in [0, 1] and a `type` of mud or salt.
- Generation, seeded:
  - 5–7 mud blobs of radius 30–55 px. Inside a blob, dirt = 1 − (d/r)², and overlapping blobs add up, capped at 1.
  - 60–90 salt grains, each one cell with dirt 0.6–1.0. Salt cells keep the salt type even inside mud blobs.
  - Back paws get +2 mud blobs, because they are muddier.
- Wiping, each frame while the towel is pressed:
  - moved = the towel's travel this frame (logical px)
  - every cell whose center is within R = 30 px of the towel center loses `0.012 × moved × (1 − d/R × 0.5)`, floored at 0
- A paw counts as clean when the remaining dirt is ≤ 3% of its initial total AND every snow clump has melted.

### Snow clumps

- Each paw has 3–4 clumps, placed by seed in the gaps between and around the toe beans. Each clump has radius 16–22 px and starts with hp 1.
- A clump loses `dt / 0.7` hp (about 0.7 s of contact) only while all of these hold:
  - the towel is pressed
  - the towel center is within the clump radius + 10 px
  - the smoothed speed is < 450 px/s
- While a clump has hp > 0, the cells under it cannot be wiped, because the clump covers them.
- When a clump reaches 0 hp, it pops into 6 water-drop particles with a "스르륵" sound and leaves a small wet shine for 1 s.
- Moving fast over a clump does nothing to it and only builds tickle. A tiny shake on the clump hints the player to slow down.

### Speed and tickle

- speed = an exponentially smoothed px/s of the towel (α = 0.25 per frame at 60 fps, adjusted for dt). The towel is only measured while pressed.
- Tickle meter, from 0 to 100:
  - It rises only while the towel is pressed and speed > 900: `tickle += dt × 80 × min(2, (speed − 900) / 600)`.
  - Otherwise it decays: `tickle −= dt × 25`, floored at 0.
- At 100 the puppy yanks:
  - The paw slides down and out over 0.6 s, the screen shakes 4 px for 150 ms and the "앗 간지러!" bubble appears.
  - yanks += 1 and tickle resets to 30.
  - On return, re-dirty one seeded random spot: a mud blob of radius 30 with +0.5 dirt per cell, capped at 1, and never on top of a living clump.
  - Input is ignored during the yank animation. The timer keeps running.
- The tickle meter is shown as a bar. At 70% and above it pulses and the puppy's face changes, which warns the player before a yank.

### Timer and score

- The score is the total time in ms from the first wipe to the fourth paw becoming clean. The UI shows seconds with one decimal.
- The timer pauses on `document.hidden` and while paused with P.
- Stars:
  - ★★★: time ≤ 40 s and 0 yanks
  - ★★: time ≤ 70 s and ≤ 2 yanks
  - ★: anything else
- Best times:
  - The best time ever is the lowest ms across all days.
  - The day best is the lowest ms for today's date.

### Daily seed

- seed = 32-bit FNV-1a of the local date string `YYYY-MM-DD`, with mulberry32(seed) as the PRNG.
- Draw in this fixed order: for paws 1–4, the mud blobs, then the salt grains, then the clumps. After that come the yank re-dirty spots, taken from a second PRNG seeded with `seed ^ 0x9e3779b9`.
- The yank spots use a separate PRNG so that yanking does not change the later paws. Everyone gets the same board on the same day.

## Puppy reactions (bottom strip, drawn in canvas, not emoji)

| State | Trigger | Face / body |
|---|---|---|
| 편안 / calm | default | half-closed eyes, slow tail wag (1.2 Hz) |
| 기분 좋음 / happy | towel pressed, speed 150–900 | eyes as smiling arcs, fast wag (3 Hz), a small ♪ |
| 간질간질 / ticklish | tickle ≥ 70 | wobbly mouth, squinting eyes, ears up, a 2 px body jitter |
| 쏙! / yank | during a yank | wide eyes, the "앗 간지러!" bubble |
| 뿌듯 / proud | paw clean | tongue out, a "뽀득!" text |
| 킁킁 / sniff | result | nose to paw, 💗 hearts drawn as canvas paths |

The puppy is original. It is a round cream body (#f6e7cf) with a darker cream ear tip (#e3c9a2), dot eyes, a small brown nose (#5a3d2b), a red knit scarf (#d94a3d) with a white stripe and a short curled tail. It must not resemble any known mascot or breed meme.

## Visual design

- **Palette:**
  - entryway floor: a gradient from #f3e6d3 to #e8d4b8 with faint plank lines
  - door mat #8a6a4a, outside door glass #cfe3f5 with falling snow
  - towel #4fb3a9 (cursor ring with terry-cloth dots), towel shadow rgba(0,0,0,.15)
  - mud #7a5a3a at a dirt-proportional alpha
  - salt #ffffff with an occasional #9fd3ff glint
  - snow clump #eef6ff with a #c7dcef shading arc
  - pad #e9a6a0, fur #f4e4c8
  - UI ink #3a2f28, accent red #d94a3d, tickle bar going from #ffd36b to #e5484d
- **Paw rendering:** draw the fur, then the pads, then each dirt cell as a soft circle with radius 8 + 6 × dirt. Mud cells get a slight blur via shadowBlur on a low-DPR offscreen canvas. Salt cells are small white squares rotated 45°, and some twinkle.
- **Towel cursor:** a 30 px-radius rounded square in teal that tilts with the movement direction. While pressed it squashes 8% and a faint teal smear trail fades over 150 ms. It is always visible on touch while pressed and follows the mouse when hovering.
- **Juice:**
  - "뽀득!" sparkles when a paw is clean
  - water drops when a clump melts
  - a screen shake on a yank
  - floating hearts on the result
  - a star pop on the result
- **Layout:**
  - At 320 px wide, the top strip wraps into 2 rows (the label with the timer, then the tickle bar).
  - On wide screens the play column is centered with max-width 520 px and the entryway background fills the window.
- **Canvas:** DPR capped at 2. Drive everything with rAF and dt capped at 50 ms. Pause on `document.hidden`.
- **prefers-reduced-motion:**
  - no shake
  - the yank becomes a 0.3 s fade instead of a slide
  - no floating particles, only static sparkle stamps
  - the tail wag is slowed to 0.5 Hz

## Sound (off by default, Web Audio only after a gesture)

- Towel swish: looping band-passed white noise at about 1.2 kHz, with gain = 0.05 × min(1, speed / 900). Mute it when not pressed.
- Clump melt "스르륵": noise with a band-pass sweeping from 3 kHz down to 600 Hz over 250 ms, gain 0.06.
- Paw clean "뽀득": two quick sine blips at 1320 Hz and 1760 Hz, 60 ms each, gain 0.08.
- Yank: a sine squeak sliding from 900 Hz up to 1500 Hz over 120 ms, gain 0.07.
- Sniff: 3 short noise puffs of 40 ms each through a 2 kHz high-pass, 90 ms apart.
- Mute toggle 🔊/🔇. The setting is persisted.

## Copy text (result)

- ko: `🐾 오늘의 강아지 발 닦기 {stars} / 네 발 {t}초, 발 뺀 횟수 {n}번 / 꼬순내 충전 완료! / play.mesisi.net`
- en: `🐾 Today's Paws After the Snow Walk {stars} / All four paws in {t}s, {n} yanks / Fully recharged on puppy-paw smell! / play.mesisi.net`
- Copy with `navigator.clipboard.writeText`, falling back to a hidden textarea and `execCommand('copy')`. Show a toast on success or failure.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 눈길 산책 후 강아지 발 닦기 | Paws After the Snow Walk |
| startSub | 눈뭉치·진흙·염화칼슘 범벅인 네 발, 살살 닦아 주세요 | Snow, mud and road salt on four paws. Wipe gently! |
| startHint | 너무 빨리 문지르면 간지러워서 발을 빼요 | Rub too fast and it pulls its paw away |
| startBtn | 발 닦아 주기 | Wipe the paws |
| tapStart | 화면을 눌러 시작 | Tap to start |
| todayBest | 오늘 최고 기록 {t}초 | Today's best {t}s |
| pawFL | 왼쪽 앞발 | Front left paw |
| pawFR | 오른쪽 앞발 | Front right paw |
| pawBL | 왼쪽 뒷발 | Back left paw |
| pawBR | 오른쪽 뒷발 | Back right paw |
| pawLabel | {i}/4 {paw} | {i}/4 {paw} |
| nextPaw | 다음은 {paw}! | Next: {paw}! |
| tickle | 간지럼 | Tickle |
| clean | {p}% 깨끗 | {p}% clean |
| firstHint | 발바닥을 문질러 보세요 | Rub the paw pad |
| clumpHint | 눈뭉치는 천천히 비벼야 녹아요 | Rub snow clumps slowly to melt them |
| yankBubble | 앗 간지러! | Eek, that tickles! |
| cleanPop | 뽀득! | Squeaky clean! |
| melted | 스르륵 | Melted |
| paused | 잠깐 멈춤 · P나 화면을 눌러 계속 | Paused · press P or tap to resume |
| resultTitle | 꼬순내 충전 완료! | Fully recharged on puppy-paw smell! |
| timeLabel | 네 발 닦은 시간 | Time for all four paws |
| secs | {t}초 | {t}s |
| yanksLabel | 발 뺀 횟수 | Paw yanks |
| times | {n}번 | {n} |
| bestDay | 오늘 최고 | Today's best |
| bestAll | 역대 최고 | All-time best |
| newBest | 신기록! | New best! |
| star3 | 프로 발닦이! 강아지가 한 번도 안 뺐어요 | Paw-wiping pro! Not a single yank |
| star2 | 깔끔해요! 조금만 더 살살 해 볼까요? | Nice and clean! A little gentler next time? |
| star1 | 다 닦았어요! 강아지가 간지럼을 꾹 참았네요 | All clean! The puppy bravely held in the giggles |
| sniffTip | 강아지를 눌러 보세요 | Tap the puppy |
| again | 다시 닦기 | Wipe again |
| copy | 기록 복사 | Copy result |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| foot | 재미로 만든 장난감이에요. 실제 발 관리는 수의사 안내를 따라 주세요 | A toy for fun. For real paw care, follow your vet's advice |

## localStorage (in try/catch, prefix `spw:`)

- `spw:sound`: "1" or "0", default "0"
- `spw:best`: the all-time best time in ms, as an integer string
- `spw:day`: `"YYYY-MM-DD|ms"`, today's best. It is ignored when the date does not match today.
- `spw:plays`: the number of finished runs (not shown in the UI)
- `spw:hinted`: "1" once the clump hint has been shown, so the hint shows only once per device

## Edge cases

- **Restart:** "다시 닦기" regenerates today's board from the same seed and fully resets the timer, yanks, tickle, clumps, particles and paw index. The sound setting is kept.
- **Date change mid-run:** if the date changes during a run (past midnight), finish on the board already generated and save the time under the date the run started.
- **Resize or rotation:** the grid lives in logical coordinates, so only the scale is recomputed. Never regenerate the board or reset progress.
- **Hidden page or lost focus:** the timer and the towel stop. A pointerup is assumed, so no phantom pressed state remains on return.
- **Pressed outside the paw:** a press that starts outside the paw square still wipes once the towel enters the square. Cells outside the fur blob are ignored.
- **Speed spikes:** with `pointerrawupdate` absent or coalesced events, use `getCoalescedEvents()` when available so speed is not spiky. The first move after pointerdown counts as speed 0, so a jump from a new touch point does not count as a fast scrub.
- **Yank timing:** a yank during the last-clump melt is allowed. The clump keeps its hp.
- **Re-dirty after cleaning:** re-dirty is never applied after the paw is already marked clean. The clean check runs before the yank.
- **Keyboard-only play:** it must be completable. The towel starts at the paw center and is clamped to the paw square.
- **localStorage blocked:** everything still works, and best times show "—".
- **QA demo:** with `location.hash === '#demo'`, jump to paw 2 with about 55% cleaned, 2 clumps left, tickle at 45% and the towel cursor at (200, 180). The timer is frozen at 12.4 s and input is still allowed. This exists for QA thumbnails only.

## Must not

- No network of any kind, and no raster images or video (kind is game): draw with canvas, SVG, CSS and Unicode only.
- Do not copy the look, name, sounds or UI of Cat Petting Simulator, Pet The Horse, Brush Jjaemu or any existing petting game. The puppy must not resemble any known mascot, cartoon dog or breed meme.
- No real brands (towel, pet product or de-icer brands) and no real people.
- No pet-care instructions beyond the single footnote. No health claims, and no suggestion that rough wiping is fine for real dogs. Yanks are played as cute ticklishness, never as pain.
- No gore and no injured paws. The puppy never looks distressed beyond a comic "앗 간지러!".
- No alert, confirm, prompt, window.open or navigation. No sound autoplay.
- Never scroll the page. Everything fits from 320×480 up to fullscreen.
