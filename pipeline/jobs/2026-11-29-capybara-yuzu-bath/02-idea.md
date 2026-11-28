# Idea and spec: 카피바라 유자탕 / Capybara Yuzu Bath

Agent: Claude (opus), planner. Design notes are merged in (palette, layout, motion).

## Concepts scored

Scores are 1–5 for: value in the first 10 seconds, originality, Korean search/share demand, and buildability in one HTML file. Maximum 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 손가락 룰렛: 여러 명이 화면에 손가락을 올리면 한 명이 걸리는 벌칙 정하기 | random | 4/2/4/4 = 14 | Useful at parties, but the mechanic is common and multi-touch QA is hard to do headlessly. Keep it for later. |
| 실내 습도·결로 계산기: 온도와 습도를 넣으면 이슬점과 창문 결로 위험을 알려 줌 | tools | 2/3/3/5 = 13 | Real search demand in winter, but it shows nothing in the first 10 seconds and sits close to the queued foggy-window and windowsill items. |
| **카피바라 유자탕** | **cool** | **5/4/4/5 = 18** | **Picked.** It takes the "gentle petting with a don't-overdo-it tension" from research #9 and moves it to a new subject: a capybara soaking in a winter yuzu bath. Players stack yuzu on its head, and the stacked result makes a screenshot people want to share. |

Duplicate check:
- The subject is a capybara and a yuzu bath. No existing or queued item uses either one.
- `cat-vs-keyboard` is about a cat. `snowy-hedgehog-brush` is about a hedgehog. `bear-hibernation` is about not waking an animal, not petting one.

## Meta

- slug `capybara-yuzu-bath`, category `cool`, kind `game`, aspect `9/16`, date `2026-11-29`
- tags: ko `카피바라`, `힐링게임`, `유자`; en `capybara`, `relaxing`, `yuzu`
- title: ko `카피바라 유자탕`; en `Capybara Yuzu Bath`
- desc ko: 따끈한 유자탕에 몸을 담근 카피바라를 살살 쓰다듬어 노곤하게 만들어 주세요. 기분이 좋아질 때마다 머리 위에 유자가 하나씩 쌓여요. 너무 세게 하면 '푸르르!'
- desc en: Gently stroke a capybara soaking in a warm yuzu bath. Every time it melts with joy, a yuzu lands on its head. Go too fast and it blows bubbles and dives.
- howto ko: 카피바라를 누른 채 머리에서 꼬리 쪽으로 천천히 쓰다듬으세요. 반짝이는 곳은 두 배로 좋아해요. 너무 빠르게, 털 반대로, 한 곳만 꾹, 코 찌르기는 짜증 게이지를 올려요. 물이 식는 90초 안에 유자를 최대한 많이 쌓으세요. 키보드: 방향키로 손 이동, 스페이스를 누른 채 쓰다듬기.
- howto en: Press and drag slowly from head to tail. Sparkling spots count double. Going too fast, stroking against the fur, pressing one spot too long or poking the nose fills the grumpy meter. Stack as many yuzu as you can before the bath cools in 90 seconds. Keyboard: arrows move the hand, hold Space to stroke.
- about ko: 동짓날 즈음 유자를 띄운 따뜻한 물에 몸을 담그는 풍습에서 떠올렸어요. 카피바라는 얌전하지만, 얌전한 동물도 싫은 건 싫답니다.
- about en: Inspired by the winter custom of floating yuzu in a warm bath. Capybaras are famously calm, but even calm animals have limits.

## Pitch

Night falls over a steamy outdoor bath, with light snow coming down. A round, sleepy capybara sits up to its chin in amber water, and yuzu float around it.

1. The player strokes it slowly along the fur.
2. The **노곤 게이지 / Melt meter** fills, and the capybara's eyes drift from open to half-closed to closed.
3. When the meter is full, a yuzu pops out of the water and lands on its head with a bounce. The stack grows taller and wobblier.
4. Rough handling fills the **짜증 게이지 / Grumpy meter**.
5. If the Grumpy meter is full, the capybara goes "푸르르!", blows bubbles, the yuzu scatter, and it sinks. Game over.
6. Otherwise the bath cools after 90 s.

Score = the number of yuzu stacked. The game-over card shows the capybara with its whole stack, and that card is the screenshot people share.

## Flow

1. **START**
   - Title, a one-line how-to, the best score ("최고 유자 {n}개"), and a big "살살 쓰다듬기 시작" button. Tapping anywhere also starts.
   - The capybara idles in the bath and blinks every 3–5 s. Steam and snow drift behind it.
   - A faint fur-direction hint (three thin arrows → over its back) pulses on the capybara.
2. **PLAY** (90 s)
   - The HUD at the top holds:
     - the timer, drawn as a thermometer "물 온도" bar that drains from orange to blue
     - the yuzu count 🍊×n
     - the Melt meter (yellow) and the Grumpy meter (red) as two thin bars
   - The first 3 s show the tip toast "털 방향으로 천천히 →".
   - A **P** key or a pause button (⏸) pauses play.
3. **GAME OVER**
   - One of two endings:
     - Grumpy: "푸르르! 카피바라가 잠수했어요"
     - Timer: "물이 식었어요. 카피바라는 만족했어요"
   - The scene freezes. The capybara is drawn with its full stack. On the Grumpy ending, a splash plays first and the yuzu ring the capybara in the water.
   - The card shows the score, the best score (with a "NEW!" badge when beaten) and a rank title.
   - Buttons: a big [다시 하기] and [그만 쉬기] (back to START).
   - The retry button ignores input for 400 ms, so a drag that was still going cannot retry by accident.

## Controls

- **Pointer:**
  - Pointerdown on the capybara body starts a stroke. Strokes are tracked until pointerup or pointercancel.
  - Pointerdown in the water around the capybara makes a small ripple and nothing else.
  - The hand cursor (🖐 drawn with emoji or SVG) follows the pointer on desktop.
- **Keyboard:**
  - Arrow keys move the hand cursor at a fixed 1.0 capyW/s, which is inside the ideal speed band.
  - Holding Space presses the hand down.
  - Holding Shift doubles the speed, which counts as "too fast". This exists so keyboard players can fail too.
  - Enter starts or retries. P pauses. M toggles sound.
- **Touch and layout:**
  - The canvas has `touch-action:none`, and every game key and touch calls `preventDefault`.
  - Buttons are at least 48 px tall.
- **Multi-touch:** only the first active pointer counts. Other pointers are ignored.

## Scene and zones

The canvas fills the window, and DPR is capped at 2. The logical unit is `capyW = min(W × 0.62, H × 0.42)`. The capybara is centered horizontally, with its body center at y = H × 0.58. It faces left, with its head on the left.

| Zone | Shape | Effect |
|---|---|---|
| head | circle r = 0.22 capyW at body-left | gain 1.0× along the fur (dx > 0) |
| back | ellipse 0.55 × 0.22 capyW above the waterline | gain 1.0× along the fur (dx > 0) |
| cheek / chin | circle r = 0.12 capyW under the eye | gain 0.8× in any direction |
| nose | circle r = 0.06 capyW at the snout tip | a tap or press adds +18 grumpy. A sneeze "에취" puff plays, and there is a 600 ms cooldown before it can trigger again. |
| water | everything else | ripple only |

The waterline sits at the body center minus 0.02 capyW. Strokes below it count as water.

## Stroke rules

Computed every frame while the hand is pressed:

- **Speed and direction:**
  - v = |Δpos| / dt / capyW, smoothed with an EMA (α = 0.25).
  - dirOK = dx ≥ 0 on head and back. dirOK is always true on cheek and chin.
- **Ideal band (0.35 ≤ v ≤ 1.8):**
  - Melt += 14 × zoneMult × spotMult × dirMult × levelMult × dt.
  - dirMult is 1 when dirOK and 0.3 otherwise.
  - Against the fur, Grumpy also += 6 × dt.
- **Too fast (v > 2.4):** Grumpy += 30 × dt. The capybara's ears flick, and a "!" appears.
- **Between 1.8 and 2.4:** nothing happens. This is the warning zone, and the hand emoji tints orange.
- **Pressing in one spot:** if movement stays under 0.04 capyW for more than 1.2 s, Grumpy += 20 × dt until the hand moves.
- **No stroking:** after more than 4 s with no stroke, Melt −= 5 × dt (floor 0) and the eyes open one stage.
- **Decay:** Grumpy decays at −8 × dt whenever it is not rising this frame (floor 0).
- **levelMult** = 1 / (1 + 0.15 × yuzuCount). Each yuzu takes a little longer than the last.
- **Favorite spot:**
  - Every 8–12 s (seeded by Math.random), one of head, back or cheek glows with 3 sparkles.
  - While a spot is glowing, its spotMult is 2. Every other zone stays at 1.
  - A spot lasts 5 s, and there is never more than one at a time.
- **Melt reaches 100:**
  - A yuzu pops in from a random spot in the water along an arc (350 ms) and lands on the top of the stack (squash 1.25 → 1).
  - Melt resets to 0, and a "+1 🍊" floats up.
  - The Grumpy meter drops by 15 as a reward.
- **Grumpy reaches 100:** game over (grumpy ending).
- **Timer reaches 0:** game over (timer ending).

## Capybara states and visuals

- **Eyes:** drawn as arcs.
  - open when Melt < 30
  - half-closed when Melt < 70
  - closed when Melt ≥ 70, with "Zzz" letters rising slowly
- **Grumpy > 60:**
  - The brows angle down and the cheeks puff.
  - Small bubbles rise at the nose.
  - The yuzu stack jitters ±2 px.
- **Yuzu stack:**
  - Each yuzu is a circle of r = 0.075 capyW, colored #f6b632 with a #e08a1e rim, a leaf on every third one and a tiny highlight.
  - The stack sways sin(t × 2) × min(n, 10) × 0.4°. It never falls during play.
  - From 12 yuzu up, the stack begins to curve gently.
  - The camera zooms out smoothly so the stack stays on screen, with a minimum scale of 0.6.
- **Particles:**
  - Steam wisps from the water all the time.
  - Small hearts (♥, #ff8fa3) during a good stroke, about 3/s.
  - Sparkles on the favorite spot.
  - A droplet splash on game over.
- **Palette:**
  - night sky: a gradient from #1b2140 to #2d3768
  - bath rim stones #5b5f6e
  - water: from #f2b45a at 75% alpha to #d98a3a
  - capybara: fur #a0703f, shade #7a5230, nose #4a3424
  - UI: paper #fff8ec, ink #2b2320, Melt bar #ffcc4d, Grumpy bar #ff5a4e
- **Snow:** 40 particles. Pause it when `document.hidden`.
- **prefers-reduced-motion:**
  - no stack sway, no screen shake and no zoom easing (snap instead)
  - 15 snow particles
  - hearts appear statically and fade
- **Game-over juice:**
  - Grumpy ending: a 6 px shake for 200 ms, then the bubble burst "푸르르!", then the capybara sinks to eye level, and the yuzu scatter along arcs and float.
  - Timer ending: the capybara sighs happily (its body rises 3 px and falls), and "Zzz" appears.
  - In both endings, the card slides up 300 ms later.

## Rank titles (by score)

| Yuzu | ko | en |
|---|---|---|
| 0 | 카피바라와 서먹한 사이 | Still Strangers |
| 1–3 | 동네 목욕탕 단골 | Bathhouse Regular |
| 4–7 | 카피바라 전속 때밀이 | Personal Bath Attendant |
| 8–12 | 유자 탑 건축가 | Yuzu Tower Architect |
| 13+ | 전설의 노곤 장인 | Legendary Master of Melt |

Hidden: a timer ending with Grumpy never above 20 the whole game adds the line "한 번도 짜증 안 낸 완벽한 손길 ✨ / A perfect touch, not a single grumble ✨".

## Sound (off by default)

- **Water lap:** filtered noise (lowpass 600 Hz) with a slow LFO, gain 0.03, looping during play.
- **Yuzu pop:** a sine sweep 500 → 900 Hz over 90 ms, gain 0.1, followed by a soft thud (120 Hz, 60 ms).
- **Grumble:** a square wave at 140 Hz, 120 ms, through a lowpass at 400 Hz, gain 0.06. It plays when Grumpy crosses 50 and again at 80.
- **"푸르르":** bubbles. 8 short sine blips at random 300–700 Hz across 500 ms.
- **Rules:** Web Audio starts only after the first gesture. M or the 🔊/🔇 button toggles it, and the setting is persisted.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 카피바라 유자탕 | Capybara Yuzu Bath |
| startSub | 털 방향으로 살살 쓰다듬어 유자를 쌓아 주세요 | Stroke gently along the fur and stack the yuzu |
| startBtn | 살살 쓰다듬기 시작 | Start stroking |
| tapToStart | 아무 곳이나 눌러도 시작해요 | Or tap anywhere to start |
| best | 최고 유자 {n}개 | Best: {n} yuzu |
| hudTemp | 물 온도 | Bath temp |
| hudMelt | 노곤 | Melt |
| hudGrumpy | 짜증 | Grumpy |
| tipFur | 털 방향으로 천천히 → | Slowly, along the fur → |
| tipTooFast | 너무 빨라요! | Too fast! |
| tipAgainst | 털 반대 방향이에요 | That's against the fur |
| tipHold | 한 곳만 꾹 누르면 싫어해요 | It doesn't like one spot pressed too long |
| tipNose | 코는 안 돼요! | Not the nose! |
| tipSpot | 반짝이는 곳을 좋아해요 | It loves the sparkling spot |
| plusYuzu | +1 🍊 | +1 🍊 |
| paused | 잠깐 쉬는 중 | Paused |
| resume | 계속하기 | Resume |
| endGrumpy | 푸르르! 카피바라가 잠수했어요 | Blub! The capybara dove under |
| endTimer | 물이 식었어요. 카피바라는 만족했어요 | The bath cooled. The capybara is content |
| score | 쌓은 유자 {n}개 | Yuzu stacked: {n} |
| newBest | NEW! | NEW! |
| retry | 다시 하기 | Play again |
| home | 그만 쉬기 | Back to start |
| perfect | 한 번도 짜증 안 낸 완벽한 손길 ✨ | A perfect touch, not a single grumble ✨ |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| pauseBtn | 일시정지 | Pause |

Each tip toast shows for at most 1.5 s, and the same tip waits at least 4 s before it can show again, so the screen never spams toasts.

## localStorage (in try/catch, prefix `cyb:`)

- `cyb:best`: an integer best yuzu count, default 0
- `cyb:sound`: "1" or "0", default "0"
- `cyb:plays`: the number of games started (not shown in the UI)

If storage is blocked, everything still works and the best score lives only in memory.

## Edge cases

- **Restart:** fully resets Melt, Grumpy, the timer, the stack, particles, the favorite-spot timer, the camera zoom and pointer state. It keeps the sound setting and the best score.
- **Page hidden:** auto-pause and stop the audio loop. Clamp delta time to 50 ms on return. The page stays paused until the player resumes.
- **Resize:** recompute `capyW` and the zones, and redraw from state. Do not reset the game. The stack zoom recalculates from the new size.
- **Pointer leaves the canvas or pointercancel:** end the stroke. A stroke must never stay stuck as pressed.
- **Window blur while Space is held:** release the keyboard press.
- **Huge teleport jumps:** a delta over 0.5 capyW in one frame (after a lag or a touch jump) is ignored for the speed calculation, so lag cannot cause a "too fast" penalty.
- **Many yuzu:** past 25 yuzu, stop zooming and let the stack continue off the top with a "🍊×n ↑" marker. The game stays playable.
- **Game over mid-yuzu-arc:** the in-flight yuzu still counts if Melt had already reached 100.
- **320 px wide:** the HUD becomes two rows, and the end card uses 16 px padding with wrapping text.
- **QA thumbnail:** if `location.hash === '#demo'`, jump to PLAY with 5 yuzu stacked, Melt at 75 (eyes closed, Zzz), a favorite spot glowing on the back and the timer at 52 s. The timer is frozen, and no input is needed for the thumbnail.

## Must not

- No network of any kind: no fonts, CDNs or analytics. Everything is drawn with canvas, SVG, CSS and emoji. No raster images.
- Do not copy any existing capybara character, mascot, plush or brand, and do not copy the look of any existing petting game. Use an original round, simple design.
- No harm to the animal. The "dive" ending is the capybara grumpily ducking under the water, never drowning, injury or distress imagery.
- No real places, bathhouse brands or trademarked onsen names.
- No health or bathing advice.
- No alert, confirm, prompt, window.open or navigation. No sound autoplay.
- The page never scrolls. Every game key and touch calls `preventDefault`.
