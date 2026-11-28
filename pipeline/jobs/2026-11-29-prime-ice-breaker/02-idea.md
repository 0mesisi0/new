# Idea and spec: 소인수분해 얼음 깨기 / Prime Ice Breaker

## Concepts scored

Each concept is scored 1–5 on four things: value in the first 10 seconds, originality, Korean search/share demand, and buildability in one HTML file. The maximum is 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 새벽 3시 당직: tap the server alarms before they all go red (inspired by research #4, Night Shift) | games | 4/3/2/4 = 13 | Not picked. There are already many games items, and Korean search demand for on-call jokes is weak. |
| 연말정산 놓친 공제 체크리스트 (research direction, info) | info | 3/2/5/4 = 14 | Not picked. It is too close to `pension-tax-credit-2026` and the queued card, medical, rent and donation tax-credit specs. Revisit in January as part of that set. |
| **소인수분해 얼음 깨기: tap a prime that divides the number on an ice block to split it, then shatter the block when it reaches 1** | **learn** | **4/4/4/5 = 17** | **Picked.** It adapts the short mental-math rounds of research #5 (Factoroids) to a Korean middle-school topic, and "소인수분해" is searched every year. The subject is prime factorization, which differs from `times-tables-speedrun` (multiplication facts). Ice is only the winter look. |

## Meta

- slug `prime-ice-breaker`, category `learn`, kind `game`, aspect `9/16`, date `2026-11-29`
- tags: ko `소인수분해`, `소수`, `수학게임`; en `prime-factorization`, `primes`, `math-game`
- title: ko `소인수분해 얼음 깨기`; en `Prime Ice Breaker`
- desc ko: 얼음 블록에 적힌 수를 나누어떨어지는 소수로 톡톡 쪼개세요. 1이 되면 와장창! 60초 동안 몇 개를 깨는지 도전하고 중1 소인수분해를 손으로 익혀요.
- desc en: Chip an ice block by tapping a prime that divides its number. Reach 1 and it shatters. See how many you can break in 60 seconds.
- howto ko: 수를 나누어떨어지게 하는 소수(2, 3, 5, 7, 11, 13) 버튼을 누르세요. 키보드는 숫자 2·3·5·7이나 A S D F G H를 써요. 틀리면 3초가 깎이고, 같은 블록에서 두 번 틀리면 정답 버튼이 반짝여요.
- howto en: Tap a prime (2, 3, 5, 7, 11, 13) that divides the number. On a keyboard, use digits 2/3/5/7 or A S D F G H. A wrong tap costs 3 seconds. Miss twice on the same block and the right button glows.
- about ko: 소인수분해는 어떤 수를 소수들의 곱으로 나타내는 거예요. 작은 소수부터 나눠 보는 게 요령이에요. 블록이 깨질 때마다 84 = 2² × 3 × 7처럼 식이 나와요.
- about en: Prime factorization writes a number as a product of primes. Tip: try the small primes first. Every shattered block shows its formula, like 84 = 2² × 3 × 7.

## Pitch

The scene is a frosty night pond with a big translucent ice cube in the middle and a number carved into it, such as **84**. Six round "chisel" buttons for the primes sit at the bottom.

1. Tap **2**. The cube cracks, a small shard marked "2" flies up to the factor tray, and the number becomes **42**.
2. Tap 2 again for **21**, then 3 for **7**, then 7 for **1**. The cube shatters into sparkles and the line "84 = 2² × 3 × 7" floats up.
3. The next cube slides in, and each new one has a bigger number.
4. The round lasts 60 seconds. The result screen shows blocks broken, score, best score, accuracy, the biggest number you factored with its formula, and a title.

You learn a little within the first 10 seconds, because the first tap teaches what "divides" means.

## Flow

1. **START**
   - Shows the title, the subtitle, a cube with "84" that idles and wobbles, a big "시작하기" button and a one-line how-to.
   - The mute toggle is at the top right, and the best score shows under the button if one exists.
   - Enter, Space or a tap starts the round.
2. **COUNTDOWN**: "3, 2, 1" over 0.9 s total, about 0.3 s per step. Input is ignored during it. With reduced motion there is no countdown.
3. **PLAY** (60 s)
   - **HUD:** the timer bar and seconds at the top, the score, and the combo badge ("×2"), shown when the multiplier is above 1.
   - **Factor tray:** the shards collected for the current block, as chips such as `2` `2` `3`.
   - **Cube:** in the center, showing the current remaining number. Its size scales with `0.6 + 0.4 × log(remaining)/log(start)`, so it visibly shrinks.
   - **Buttons:** 6 prime buttons in 2 rows of 3, each at least 56 px tall, with key hints in small corner text.
   - **Correct tap:**
     - Crack lines are drawn, a shard arc-flies to the tray in 250 ms, and the number ticks down with a pop (scale 1.15 → 1 over 120 ms).
     - Score += 10 × multiplier. Streak += 1.
   - **Wrong tap:**
     - The cube shakes ±6 px for 200 ms and the button flashes red. "−3초 / −3s" floats up from the timer, and the toast line under the cube shows the wrongMsg string, filled with the current number and the tapped prime.
     - Time −3 s, streak = 0, and the per-block miss count += 1.
   - **Hint:** once the per-block miss count reaches 2, the smallest valid prime button pulses with a cyan glow until it is tapped.
   - **Block cleared (remaining == 1):**
     - The cube shatters into 24 particles over 400 ms (6 with reduced motion), and the formula line floats up for 900 ms.
     - Score += 5 × k, where k is the number of prime factors counted with multiplicity. Solved += 1.
     - The next cube slides in over 250 ms. Input is locked for 300 ms so a double tap cannot hit the new block.
   - **Time up:**
     - The timer reaches 0, a "땡! / Time!" stamp appears, and input freezes for 600 ms before RESULT.
     - A half-cleared block does not count as solved, but the points from its splits stay.
4. **RESULT**
   - The big score is shown, plus a "최고 기록! / New best!" ribbon when it beats the best.
   - Stats: blocks broken, accuracy %, and the biggest number factored with its formula. If no block was cleared, the formula row shows "—".
   - The title tier (see below) is shown with its emoji.
   - Buttons: a big [다시 하기], plus [결과 복사].
   - Keys: Enter or R retries, C copies.
   - Retry fully resets the timer, score, streak, solved count, the number sequence (a new random seed), the hint state and the particles.

## Number generation

- Level by solved count:

| solved | factors k | prime pool |
|---|---|---|
| 0–2 | 2 | 2, 3, 5 |
| 3–5 | 3 | 2, 3, 5 |
| 6–8 | 3 | 2, 3, 5, 7 |
| 9–11 | 4 | 2, 3, 5, 7 |
| 12–15 | 4 | 2, 3, 5, 7, 11 |
| 16+ | 5 | 2, 3, 5, 7, 11, 13 |

- Draw k primes uniformly from the pool and multiply them.
- Resample when the number is above 2,000 or equals the previous block's number, up to 20 tries. If all 20 fail, remove the largest prime from the pool for this draw and try again.
- The PRNG is mulberry32, seeded from `Date.now()` at round start. In `#demo` mode the seed is fixed at 2026.
- All 6 buttons are always visible and enabled from the first block, so knowing that 11 and 13 don't divide is part of the challenge.
- Validity check: `remaining % p === 0`. The order of splits is free, and any valid prime is accepted.

## Scoring and titles

- Multiplier = `1 + floor(streak / 5)`, capped at 4.
- Correct split: +10 × multiplier. Cleared block: +5 × k.
- Wrong tap: no score change, −3 s, and the streak resets.
- Accuracy = correct / (correct + wrong). It shows "—" when there were no taps.
- Titles are based on blocks broken:

| solved | ko | en | emoji |
|---|---|---|---|
| 0–4 | 소수 새싹 | Prime Sprout | 🌱 |
| 5–9 | 나눗셈 견습생 | Division Apprentice | 🧊 |
| 10–14 | 얼음 조각가 | Ice Sculptor | ⛏️ |
| 15–19 | 소수 탐정 | Prime Detective | 🔍 |
| 20+ | 소인수분해 장인 | Factor Master | 🏆 |

- Hidden title: when solved ≥ 10 with 0 wrong taps, the title is "한 번도 안 틀린 얼음 장인 / Flawless Ice Master" ❄️.

## Formula format

- Group equal primes in ascending order and write exponents with superscripts (² ³ ⁴ ⁵), for example `360 = 2³ × 3² × 5`.
- A single prime with exponent 1 is shown as is.
- Both languages use the same `×` and superscript glyphs.

## Controls

- **Pointer:** pointer events on all the buttons, with `touch-action: none` on the play area. Call `preventDefault` on pointerdown in the play area.
- **Keys during PLAY:** the digits `2` `3` `5` `7` map to those primes. `A` `S` `D` `F` `G` `H` map to 2, 3, 5, 7, 11 and 13. Call `preventDefault` on these keys and on Space.
- **Keys on START and RESULT:** Enter or Space starts or retries, R retries, and C copies on RESULT.
- **Any time:** M toggles sound.
- **Key-repeat:** ignore `event.repeat`.

## Visual design

- **Palette:**
  - night pond: a gradient from #0f1e33 to #1c3a5c
  - ice: #cfeeff at 85% alpha, with a #ffffff highlight edge and #8fc9ec crack lines
  - number ink #12304d, accent cyan #3fd0ff, wrong red #ff5a5f, gold for the combo #ffc94a
- **Background:** a canvas with about 40 slow snow particles and a faint pond ellipse. DPR is capped at 2.
- **Cube:** drawn on canvas as a rounded square with a light gradient and two white glint strokes. The number is in system-ui at 800 weight, sized to fit the cube width with `measureText` so that 4-digit numbers fit at 320 px wide.
- **Buttons:** round-cornered, ice-blue with dark ink, showing the prime in a large type size and the key hint in small type.
- **Layout:**
  - At 320 px wide, use a 16 px side padding, a cube of about 46% of the viewport height, and buttons in a 3×2 grid.
  - On wide screens, use a centered column with a max width of 480 px and let the snow fill the window.
  - Recompute the layout on `resize`. The page never scrolls.
- **prefers-reduced-motion:** no countdown, no shake (use a red outline flash instead), no shard flight (chips appear instantly), 6 shatter particles and 15 snow particles.

## Sound (off by default, Web Audio after the first gesture)

- Chip: 40 ms of triangle at 1.4 kHz, plus 30 ms of noise, gain 0.05.
- Shatter: 180 ms of band-passed noise sweeping down from 3 kHz to 800 Hz, gain 0.08.
- Wrong: 120 ms of square wave at 160 Hz, gain 0.05.
- Combo step (when the multiplier rises): an 80 ms sine chirp from 880 to 1320 Hz.
- Time up: two 100 ms sine tones, 660 then 440 Hz.
- The mute toggle 🔊/🔇 is persisted.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 소인수분해 얼음 깨기 | Prime Ice Breaker |
| startSub | 나누어떨어지는 소수로 톡톡, 1이 되면 와장창! | Chip it with primes. Hit 1 and it shatters! |
| startHow | 수를 나누어떨어지게 하는 소수를 누르세요 · 60초 | Tap a prime that divides the number · 60 seconds |
| startBtn | 시작하기 | Start |
| best | 최고 기록 {n}점 | Best {n} pts |
| countdown | 3 · 2 · 1 | 3 · 2 · 1 |
| score | {n}점 | {n} pts |
| combo | ×{m} 콤보 | ×{m} combo |
| timeLabel | 남은 시간 | Time left |
| penalty | −3초 | −3s |
| wrongMsg | {n}은(는) {p}로 나누어떨어지지 않아요 | {n} isn't divisible by {p} |
| hintMsg | 작은 소수부터 나눠 보세요 | Try the small primes first |
| timeUp | 땡! | Time! |
| resultTitle | 결과 | Result |
| newBest | 최고 기록! | New best! |
| statSolved | 깬 얼음 {n}개 | {n} blocks broken |
| statAcc | 정확도 {a} | Accuracy {a} |
| statBiggest | 가장 큰 수 | Biggest number |
| retry | 다시 하기 | Play again |
| copy | 결과 복사 | Copy result |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| keyHint | 키보드: 2·3·5·7 또는 A S D F G H | Keys: 2/3/5/7 or A S D F G H |
| shareText | 🧊 소인수분해 얼음 깨기 {score}점 · {solved}개 깸 · {title} / 가장 큰 수 {formula} / play.mesisi.net | 🧊 Prime Ice Breaker {score} pts · {solved} blocks · {title} / Biggest: {formula} / play.mesisi.net |

The titles are in the title table above. For `wrongMsg` in Korean, choose 은 or 는 from the last digit's reading: 은 after 0, 1, 3, 6, 7 and 8; 는 after 2, 4, 5 and 9.

## localStorage (in try/catch, prefix `pib:`)

- `pib:best`: the best score as an integer
- `pib:sound`: "1" or "0", default "0"
- `pib:plays`: the round count (not shown in the UI)

## Edge cases

- **Hidden tab:** when `document.hidden`, pause the timer and the animation. On return, clamp delta to 50 ms and the timer does not jump.
- **Penalty near the end:** a penalty that takes the time below 0 ends the round immediately, with the time-up sequence.
- **Taps during transitions:** ignore taps while the 300 ms next-block lock or the 600 ms time-up freeze is active. Do not count them as wrong.
- **Resize mid-animation:** redraw from state and never restart the round.
- **Very long numbers:** the 2,000 cap keeps numbers to 4 digits or fewer. The font still fits by width.
- **Blocked localStorage:** the game works and the best score shows only for the session.
- **Copy:** use `navigator.clipboard.writeText`, falling back to a hidden textarea and `execCommand('copy')`. Show a toast for success or failure.
- **Demo mode:** with `location.hash === '#demo'`, use seed 2026 and jump to PLAY at the moment below. This is for QA thumbnails only.
  - The frozen state: block 84 with 21 remaining, tray `2` `2`, score 120, combo ×2 and 42 s left.
  - The timer stays frozen.
- **Language:** `lang` comes from `?lang=`, falling back to `navigator.language`, and `<html lang>` is set to match.

## Must not

- No network of any kind, no external fonts and no raster images (this is a game, so canvas, CSS and emoji only).
- Do not copy the name, look or level design of Factoroids or any other existing math game.
- No textbook publisher names or school brands, and no real people.
- Don't shame wrong answers. Messages explain the division and never mock the player.
- No alert, confirm, prompt, window.open or navigation. No sound autoplay.
- Never show an incorrect factorization. Build the formula from the actual primes collected and assert that their product equals the start number.
