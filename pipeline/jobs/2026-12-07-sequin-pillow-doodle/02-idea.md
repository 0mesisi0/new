# Idea and spec: 스팽글 쿠션 쓰다듬기 / Sequin Pillow Doodle

## Concepts scored

Each concept gets a 1–5 score for value in the first 10 seconds, originality, Korean search/share demand, and buildability in one HTML file. The maximum is 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| **스팽글 쿠션 쓰다듬기 / Sequin Pillow Doodle**: stroke a two-tone sequin pillow; strokes down show the color side, strokes up turn it back | **cool** | **5/4/4/5 = 18** | **Picked.** It rides the "petting/stroking" browser-toy trend (research #1–3) and the adult fidget-toy boom (#5) without another animal: bear, seal, hedgehog, capybara and penguin are taken. No existing item or queued spec uses sequins. The result is a drawing you can save as an image. |
| 2026 올해의 단어 점괘 / My Word of 2026 | fortune | 4/3/3/5 = 15 | Overlaps with the year-end-recap feel of `year-end-receipt` and the slang angle of `slang-age-quiz`. The English coined words (Maxxing, Mogging) bring weak Korean search demand. |
| 연말정산 놓친 공제 체크리스트 / Missed Year-End Tax Deduction Checklist | tools | 3/2/5/4 = 14 | High demand, but the subject (연말정산 deductions) is the same as `card-deduction-calculator-2026` and `pension-tax-credit-2026`, plus the queued medical, monthly-rent and hometown-donation specs. The research marks the dates as low confidence. |

Votes so far only favour `strike-ball-challenge` (1 👍), which is too little signal to override the research trend. A deduction game with a new subject stays a candidate for a later day.

## Meta

- slug `sequin-pillow-doodle`, category `cool`, kind `tool`, aspect `9/16`, date `2026-12-07`
- tags: ko `스팽글`, `촉감놀이`; en `sequin`, `fidget`
- title: ko `스팽글 쿠션 쓰다듬기`; en `Sequin Pillow Doodle`
- desc ko: 손가락으로 쓱 쓸면 스팽글이 차르르 뒤집혀요. 아래로 쓸면 색이 바뀌고 위로 쓸면 돌아와요. 그림을 그려 이미지로 저장해 보세요.
- desc en: Swipe and the sequins flip with a soft shimmer. Stroke down to reveal the color, stroke up to turn it back. Draw something and save it as an image.
- howto ko: 쿠션을 손가락이나 마우스로 쓸어요. 아래로 쓸면 색 면, 위로 쓸면 은색 면이 나오고, 옆으로 쓸면 반짝이기만 해요. 키보드는 방향키로 붓을 움직여요(↓ 칠하기, ↑ 지우기). P 색 바꾸기, C 전부 쓸기, I 뒤집기, S 저장, M 소리.
- howto en: Stroke the pillow with a finger or mouse. Down shows the color side, up brings back silver, and sideways only makes it shimmer. On a keyboard, arrows move the brush (↓ paints, ↑ erases). P palette, C sweep all, I invert, S save, M sound.
- about ko: 진짜 스팽글 쿠션처럼 쓰는 방향에 따라 면이 바뀌어요. 그림은 이 기기에만 저장되고, 다음에 열면 그대로 남아 있어요.
- about en: Like a real sequin pillow, the side you see depends on which way you stroke. Your drawing stays on this device and is still there next time.

## Pitch

A plush square pillow covered in overlapping round sequins sits on a warm, dim sofa-colored background.

1. On first visit the pillow shows a pre-drawn heart in the color side, with a hint pill: "아래로 쓸어 보세요".
2. Within 1 second of touching, a stroke flips a band of sequins with a ripple and a soft shimmery rattle. That instant tactile payoff is the whole hook.
3. The user doodles: a name, a smiley, "2027". The bottom bar switches palettes, sweeps everything clean, inverts, or saves a 1080×1080 PNG.
4. A lifetime counter, "뒤집은 스팽글 12,384개", gives a quiet sense of progress. Filling the whole pillow with color triggers a one-time "올 컬러!" sparkle.

The item has no score, no timer and no fail state. It is a fidget toy.

## Flow

The item has one screen and no start or game-over screens, because it is a `tool`.

1. **LOAD**
   - Read the stored grid. If it is missing or invalid, use the heart pattern.
   - Draw the pillow and show the hint pill for 4 s or until the first stroke.
2. **PLAY** (always)
   - Strokes flip sequins. The idle twinkle runs: 2 random sequins per second do a brief sheen.
3. **ACTIONS** from the bottom bar or keys
   - **색 바꾸기 (palette):** cycles through 5 palettes. The bits are kept and only the colors change, with a diagonal shimmer wave over 400 ms.
   - **전부 쓸기 (sweep all):** sets every sequin to side A (silver) with a top-to-bottom wipe over 500 ms, so each row flips 18 ms after the one above.
   - **뒤집기 (invert):** toggles every bit with a center-out ripple over 500 ms.
   - **저장 (save):** exports a PNG and shows a toast.
4. **ALL-COLOR EVENT**
   - The first time every sequin is on side B in a session, show the toast "올 컬러! ✨" and 40 sparkle particles over 1 s.
   - This fires only once per session, so repeated inverts do not spam it.

## Grid and flip model

- **Grid:** fixed logical size of 28 columns × 28 rows = 784 sequins, independent of screen size, so storage and the drawing are stable.
- **Layout:** hex offset, so odd rows shift right by half a spacing. Row pitch = spacing × 0.87.
- **Pillow size:** P = min(92vw, 68dvh, 520px). Spacing s = (P − 2 × border) / 28.5. Sequin diameter = s × 1.18, so neighbors overlap like scales.
- **Draw order:** row by row, top to bottom, so lower sequins overlap upper ones like real shingles.
- **State per sequin:**
  - `bit`: 0 = side A (silver), 1 = side B (color)
  - `t`: flip progress 0..1
  - `from`: the bit before the flip
- **Flip animation:** 160 ms.
  - Draw scaleY = |cos(π·t)|.
  - Below t < 0.5 show the `from` side; from 0.5 on show the new side.
  - Add a white sheen band whose offset follows t.
- **Sprites:** pre-render 8 flip phases × 2 sides per palette into an offscreen sprite sheet, then draw with `drawImage`. Never build a gradient per sequin per frame.
  - Rebuild the sprites on resize or palette change.
  - Rainbow palette: side B gets its tint per sequin. Pre-render 12 hue buckets.
- **Redraw only when needed:** a full redraw happens only while some sequin has t < 1, the twinkle is active, or a wave is running. Otherwise the loop idles. This avoids burning battery.

## Brush

- **Path:** each active pointer keeps its own last position, and each pointermove builds a segment from last to current.
  - Moves shorter than 3 px are accumulated until they reach 3 px.
  - Fast swipes therefore never skip sequins.
- **Direction:** take the unit vector (dx, dy) of the segment.
  - dy > 0.35: target bit = 1 (down = color).
  - dy < −0.35: target bit = 0 (up = silver).
  - Otherwise (sideways) there is no flip: only the sheen twinkles on the touched sequins.
- **Hit test:** sequins whose center lies within r = 1.4 × s of the segment, measured as distance to the segment.
  - Flip only sequins whose bit differs from the target and that are not already mid-flip toward it.
- **Ripple:** a flip is delayed by 6 ms × (distance from the segment / s), which gives a soft cascade.
- **Multi-touch:** up to 2 simultaneous pointers. Use `setPointerCapture`. Clear a pointer's last position on pointerup, pointercancel and lostpointercapture.
- **Flip counter:** every actual flip adds 1 to the session and lifetime flip counter.

## Palettes

| # | name ko | name en | side A | side B |
|---|---|---|---|---|
| 0 | 은색 × 빨강 | Silver × Red | silver #cfd4db → #8f96a1 | #d7263d → #8e1424 |
| 1 | 금색 × 초록 | Gold × Green | #f0cf6a → #b4892a | #2aa46c → #145c3c |
| 2 | 은색 × 밤하늘 | Silver × Night Sky | silver (as above) | #3a4bb0 → #1b2462 |
| 3 | 분홍 × 민트 | Pink × Mint | #f7b3c8 → #d06f92 | #7fe0cb → #2f9c86 |
| 4 | 은색 × 무지개 | Silver × Rainbow | silver | hsl(h, 78%, 58%) → hsl(h, 78%, 36%), where h = (col/28 × 300 + row × 3) mod 360, bucketed to 12 |

Each gradient is radial from the top-left (30%, 30%) to the edge. Every sequin also has a 1 px darker rim and a tiny center hole dot (rgba(0,0,0,0.18), 1.2 px).

## Patterns

- **Heart (first visit and invalid storage):**
  - Map the grid to x, y ∈ [−1.3, 1.3], with y flipped so up is positive and the sampled point offset by the hex row shift.
  - bit = 1 where (x² + y² − 1)³ − x²·y³ ≤ 0.
- **`#demo` (QA thumbnails only):**
  - Draw "2027" with a 3×5 font scaled ×2, so each digit is 6 × 10 cells with a 1-cell gap: 27 columns, centered, rows 9–18.
  - Use palette 0, show no hint pill, and do not persist anything.
  - Glyphs, top row first:
    - 2 = 111/001/111/100/111
    - 0 = 111/101/101/101/111
    - 7 = 111/001/001/010/010

## Controls

- **Pointer:**
  - Stroke on the pillow canvas.
  - Tap without movement (under 3 px of total motion): a single sheen twinkle on the sequin under the finger, no flip.
  - Bottom-bar buttons respond to taps.
- **Keyboard:**
  - A ring cursor (2 px white, 60% alpha) appears on the first key press and starts at the center.
  - ArrowDown moves the cursor 1 row down and paints, setting bit 1 under the brush along the move.
  - ArrowUp moves 1 row up and erases, setting bit 0.
  - ArrowLeft and ArrowRight move 1 column without flipping and twinkle the sequins under the brush.
  - Space twinkles under the cursor.
  - The keyboard brush radius is 1.4 × s, the same as touch.
- **Shortcut keys:** P palette, C sweep all, I invert, S save, M mute.
  - Call `preventDefault` on arrows and Space.
  - Ignore these keys when a modifier (Ctrl, Meta or Alt) is held, so browser shortcuts still work.
- **Touch and layout:**
  - `touch-action: none` on the whole body, because the page never scrolls.
  - Bottom-bar buttons are at least 48 px tall.

## Screen layout

- **Background:** a radial gradient from #3b2c44 (center) to #1f1826 (edges), with a faint 2 px diagonal fabric texture drawn once to a CSS background canvas or a CSS repeating-linear-gradient at 4% alpha.
- **Top bar:** 48 px tall.
  - On the left, the title "스팽글 쿠션 쓰다듬기" in 16 px bold, color #f3e9f7.
  - On the right, the mute toggle 🔊/🔇 (44 × 44).
- **Center:** the pillow canvas, square, size P.
  - The pillow body is a rounded rectangle (radius 0.12P) in velvet #4a3d5c with an inner piping line (#6b5a80, 3 px) at inset 0.035P. Sequins fill the inside area.
  - It casts a soft shadow: 0 18px 40px rgba(0,0,0,0.45).
  - DPR is capped at 2.
- **Under the pillow:** two 13 px lines.
  - The hint (`hint`), which hides after the first stroke on this visit.
  - The counter "뒤집은 스팽글 {n}개", with n using `toLocaleString`, in color #bfb2cc.
- **Bottom bar:** 4 equal buttons, each an emoji above a short label at 12 px: 🎨 색, 🧹 쓸기, 🔄 뒤집기, 💾 저장.
  - Background rgba(255,255,255,0.08), radius 14 px.
  - The pressed state scales to 0.94.
- **Toast:** centered above the bottom bar, pill-shaped, rgba(20,15,25,0.9), white 14 px text. It fades in, holds 1.6 s, then fades out.
- **Sizes:**
  - At 320 × 480, P = min(294, 326, 520) = 294 px, so s ≈ 10 px and each sequin is about 12 px. That is still a satisfying touch target, because the brush covers about 3 sequins.
  - On wide screens the column is centered with max-width 560 px.
- **prefers-reduced-motion:**
  - Flips are instant.
  - No ripple delay, no idle twinkle, no sparkle particles.
  - Sweep, invert and the palette change apply instantly.

## Sound (on by default, triggered only by strokes)

- The audio context is created on the first pointerdown or keydown. Nothing plays before that.
- **Flip tick:**
  - A 12 ms white-noise burst through a bandpass filter at 5.5–8 kHz (random per tick, Q 3), gain 0.025 with a fast decay.
  - Rate limit: at most one tick per 22 ms. If more flips queue up, raise the gain of the next tick slightly, up to 0.05, so fast swipes sound like a denser rattle instead of clipping.
- **Sweep or invert:** a 450 ms filtered noise swell, gain 0.04.
- **All-color event:** a 3-note sine arpeggio (880, 1175, 1568 Hz), 90 ms each, gain 0.05.
- The mute setting is persisted. Default on is acceptable because sound only ever follows a user's touch, never autoplays, and stays very quiet.

## Save image

- **Canvas:** offscreen, 1080 × 1080.
  - Background: the same radial gradient as the page.
  - The pillow is drawn at 900 px, centered, in its final state with no animation. Sprites are rebuilt at that scale.
  - Watermark "play.mesisi.net" in 22 px, rgba(255,255,255,0.5), bottom right with 28 px padding.
- **Export:** `toBlob('image/png')`, then click an `<a download="sequin-pillow.png">` link and revoke the URL after 1 s.
- **Feedback:** toast `saved` on success, `saveFail` on failure.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 스팽글 쿠션 쓰다듬기 | Sequin Pillow Doodle |
| hint | 아래로 쓸면 색이, 위로 쓸면 은색이 나와요 | Stroke down for color, up for silver |
| counter | 뒤집은 스팽글 {n}개 | {n} sequins flipped |
| btnPalette | 색 | Color |
| btnSweep | 쓸기 | Sweep |
| btnInvert | 뒤집기 | Invert |
| btnSave | 저장 | Save |
| paletteToast | {name} | {name} |
| pal0 / pal1 / pal2 / pal3 / pal4 | 은색 × 빨강 / 금색 × 초록 / 은색 × 밤하늘 / 분홍 × 민트 / 은색 × 무지개 | Silver × Red / Gold × Green / Silver × Night Sky / Pink × Mint / Silver × Rainbow |
| swept | 싹 쓸었어요 | All smoothed out |
| inverted | 전부 뒤집었어요 | Flipped them all |
| allColor | 올 컬러! ✨ | All color! ✨ |
| saved | 이미지를 저장했어요 | Image saved |
| saveFail | 저장에 실패했어요. 화면을 캡처해 주세요 | Could not save. Please take a screenshot. |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| ariaPillow | 스팽글 쿠션. 쓸어서 그림을 그리세요 | Sequin pillow. Stroke to draw. |

Each button's `aria-label` repeats its label, and the mute button's label uses soundOn or soundOff.

## localStorage (in try/catch, prefix `spq:`)

- `spq:grid`: a 784-character string of "0"/"1", row-major. It is written debounced 400 ms after the last change and on `visibilitychange` to hidden.
- `spq:palette`: "0"–"4", default "0".
- `spq:sound`: "1" or "0", default "1".
- `spq:flips`: the lifetime flip count as an integer string. It is written with the same debounce as the grid.

## Edge cases

- A stored grid of the wrong length or with any other character falls back to the heart. A non-numeric palette or flip count falls back to its default.
- On resize or orientation change, recompute P and s, rebuild the sprites, and redraw from the bits. In-flight flips snap to done, and the strokes and grid are kept.
- When the page is hidden, stop rAF and clamp delta to 50 ms on resume. On pointercancel or blur, clear all pointer tracking.
- A pointer that starts outside the pillow and moves in starts painting from its entry point. Leaving the pillow does not end the stroke, but positions outside it hit nothing.
- Spamming sweep or invert while a wave runs cancels the running wave and applies its final state instantly before the new one starts.
- With localStorage blocked, everything works and the counter counts only the session.
- With `#demo`, never read or write storage.
- Sound stays silent until the first gesture, and a blocked or suspended audio context fails silently.
- The flip counter is capped at Number.MAX_SAFE_INTEGER, so it never shows NaN.

## Must not

- No network of any kind, no raster images or video. Everything is canvas and CSS. Stay under 60 KB.
- Do not copy the look, name or sounds of any existing petting, brushing or fidget game, or of any branded sequin ("mermaid") pillow product. Show no characters, mascots or animals on the pillow.
- No score, timer, fail state or ads-style rewards. It is a calm toy.
- Never autoplay sound, and play no sound before a user gesture. No vibration API.
- No alert, confirm, prompt, window.open or navigation.
- Do not store anything beyond the four keys above, and collect no text input.
