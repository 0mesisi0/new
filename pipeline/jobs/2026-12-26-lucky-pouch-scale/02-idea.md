# Idea and spec: 복주머니 저울 추리 / Lucky Pouch Scale Puzzle

Agent: Claude (opus), planner. Design notes are merged in (palette, layout, motion).

## Concepts scored

Scores are 1–5 for: value in the first 10 seconds, originality, Korean search/share demand, and buildability in one HTML file. Maximum 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| Endless meeting loop: every time the meeting is about to end, a new agenda item appears (based on the "영원할 건가 보다" meme, with all copy new) | weird | 4/3/4/5 = 16 | Too close to the loop jokes in endless-toast, endless-minute and clock-out. Save it for later. |
| Fireside fur petting: a dozing animal by a stove reacts to your touch | cool | 4/2/3/3 = 12 | Same space as the queued seal-pup-pat and snowy-hedgehog-brush, and real fur is hard to fake in one file. Skip. |
| **Lucky Pouch Scale Puzzle**: find the one pouch holding an extra coin using a two-pan scale and a limited number of weighings | **games** | **4/4/4/5 = 17** | **Picked**: logic deduction like strike-ball-challenge (the only voted item, 👍 1). New subject (복주머니 and a scale) for the 설 2027 run-up. The result is a "6/6, 2분 13초" share line. |

## Meta

- slug `lucky-pouch-scale`, category `games`, kind `game`, aspect `9/16`, date `2026-12-26`
- tags: ko `복주머니`, `저울 퍼즐`, `논리 퀴즈`; en `scale puzzle`, `logic`, `lunar new year`
- title: ko `복주머니 저울 추리 · 무거운 주머니 찾기`; en `Lucky Pouch Scale Puzzle`
- desc ko: 복주머니 중 딱 하나에 엽전이 한 닢 더 들었어요. 양팔저울을 정해진 횟수만 써서 대박 주머니를 찾아내세요. 찍기는 절대 안 통해요.
- desc en: One pouch hides an extra coin. Use the two-pan scale only a few times to find it. Lucky guesses never work here, only logic does.
- howto ko: 주머니를 누를 때마다 왼쪽 접시, 오른쪽 접시, 빼기 순서로 바뀌어요. 양쪽 개수를 같게 맞추고 '달아 보기'를 누르세요. 확신이 들면 '이거다!'를 누르고 주머니를 고르세요. 6단계를 모두 통과하면 완주예요.
- howto en: Tap a pouch to cycle it through left pan, right pan and off. Put the same number on each side and press Weigh. When you are sure, press "This one!" and pick the pouch. Clear all 6 stages to finish.
- about ko: 저울은 심술쟁이예요. 아직 후보가 둘 이상 남아 있으면, 고르지 않은 쪽이 정답이 됩니다. 그래서 운이 아니라 추리로만 이길 수 있어요. 3개씩 나눠 다는 것이 비결이에요. 2027년 설날은 2월 7일입니다.
- about en: The scale is a little mean. If more than one pouch could still be the answer, the one you did not pick turns out to be it, so only real deduction wins. Tip: think in groups of three. Lunar New Year 2027 falls on February 7.

## Pitch

A wooden two-pan scale sits on a warm red-and-gold 설날 table, with a grid of numbered silk pouches (복주머니) below it.

1. Each stage shows N identical pouches and K weighings. Exactly one pouch is a bit heavier because it holds one extra 엽전.
2. The player taps pouches onto the left or right pan and presses Weigh. The beam tilts with a wobble, and the result is logged.
3. When the player is sure, they press "This one!" and pick a pouch.
4. The scale is adversarial: it always gives the answer that keeps the most pouches possible. A guess made while two or more candidates remain is always wrong. The reveal then explains how many candidates were left.
5. There are 6 stages of growing difficulty, one life, and a timer. The final card shows stages cleared and total time, ready to share.

## Stages

| # | Pouches N | Weighings K | Note |
|---|---|---|---|
| 1 | 3 | 1 | Tutorial. Show the hint line once: "1개 vs 1개로 달아 보세요" |
| 2 | 5 | 2 | |
| 3 | 9 | 2 | Tight (9 = 3²) |
| 4 | 12 | 3 | |
| 5 | 18 | 3 | |
| 6 | 27 | 3 | Tight (27 = 3³) |

Every stage is solvable because N ≤ 3^K. The final stage is the classic tight case.

## Adversary logic (core, must be exact)

- Keep a candidate set C, starting as {1..N}.
- **Weigh(L, R):** requires |L| = |R| ≥ 1, and L and R must not overlap.
  - Outcomes: `left` (heavy pouch is in L, so the left pan goes down), `right` (heavy pouch is in R), and `even` (heavy pouch is in neither).
  - Sizes: a = |C∩L|, b = |C∩R|, c = |C \ (L∪R)|.
  - Choose the outcome with the largest size. Break ties with the seeded PRNG.
  - Never choose an outcome with size 0 unless all sizes are 0. That cannot happen, because C is never empty.
  - Update C to that subset and append to the history.
- **Pick(p):**
  - If C = {p}: correct.
  - Otherwise: wrong. The true pouch is a seeded pick from C \ {p}. If p ∉ C, pick from C instead.
  - The reveal shows the true pouch and |C|.
- The player never sees C during play.
- Seed: mulberry32, seeded once per run from `Date.now()`. Run-to-run variety comes only from tie-breaks.
- Ship a `selfTest()` that runs when `#test` is in the URL and prints to the console. It must check:
  - the optimal 9/2 strategy (3 vs 3, then 1 vs 1) always ends with |C| = 1
  - a 1 vs 1 weighing at 9/2 leaves |C| = 7
  - Pick with |C| = 2 is always wrong

## Flow

1. **START**
   - The title, the scale illustration with a pouch bobbing on it, and the one-line howto.
   - Best record: "최고 기록: 6/6 · 2:13", or "아직 기록 없음".
   - A big "시작하기" button, a mute toggle at the top right, and a small "규칙 보기" link that opens an in-page panel.
2. **STAGE INTRO** (0.9 s banner, tap to skip)
   - "3단계 · 주머니 9개 · 저울 2번".
   - The pouches drop into the grid one after another with a stagger of 30 ms each.
3. **PLAY**
   - The top bar shows the stage dots (6), the timer mm:ss, and the weighings left as ⚖️ icons.
   - The scale is in the middle. Each pan shows mini pouches stacked by count, with its number "3개" under it.
   - Under the scale is a one-line history log with the latest weighing: "2회: 1·2·3 vs 4·5·6 → 왼쪽이 무거워요". Tapping the log expands all lines inside the panel.
   - The pouch grid comes next. Each tile shows its number, plus a blue rim with a "왼" badge for the left pan, an orange rim with "오" for the right pan, or no rim when off.
   - The bottom bar has [비우기] [달아 보기] [이거다!] [✕ 메모].
   - **Weigh** is disabled unless both pans hold the same number (at least 1) and weighings remain. When disabled, a hint shows: "양쪽 개수를 같게 맞춰요" or "저울을 다 썼어요. 이제 골라요".
   - **Weigh animation:**
     - The beam eases to ±12°, or to 0° for even, over 600 ms with two damped wobbles. A clack sound plays.
     - Input is locked for 700 ms.
     - After the animation the pans empty automatically, and the log line is added.
   - **Memo mode (✕):** while it is on, tapping a pouch toggles a gray ✕ stamp. This is the player's own note only and does not change the logic. Pouches with a ✕ can still be placed on the pans.
4. **PICK**
   - "This one!" dims the bar, and the banner says "대박 주머니를 골라요".
   - The first tap highlights a pouch with a gold glow, and a [확정] button plus [취소] appear.
   - Tapping a different pouch moves the highlight.
5. **REVEAL**
   - **Correct:**
     - The pouch opens, a gold 엽전 pops out with particles, and a short chime plays.
     - The line reads "정답! 남은 저울 {k}번".
     - After 1.2 s the next stage starts automatically, or immediately on tap.
   - **Wrong:**
     - The picked pouch puffs out empty. The true pouch shakes and opens.
     - The line reads "아쉬워요. 대박 주머니는 {t}번이었어요".
     - A teaching line follows, either "그때 후보가 {n}개 남아 있었어요. 저울만으로는 아직 확신할 수 없었죠" or "{p}번은 이미 저울 기록과 맞지 않았어요".
     - After 1.4 s the game moves to GAME OVER.
6. **GAME OVER / ALL CLEAR**
   - A big card shows "{s}/6 단계" and, if all 6 are cleared, "완주! {mm:ss}". It also shows the best record, with "NEW!" when it was beaten, and the total number of weighings used.
   - Rank line by stages cleared:
     - 0–1: 저울 견습생 / Scale Apprentice
     - 2–3: 눈썰미 좋은 손님 / Sharp-Eyed Guest
     - 4–5: 시장 저울 달인 / Market Scale Master
     - 6: 복주머니 명탐정 / Lucky Pouch Detective 🧧
   - Buttons: a big [다시 하기] and [기록 복사].
   - All clear shows confetti (gold, red and pink) for 1.5 s.

## Controls

- **Pointer:** tap a pouch to cycle off → left → right → off. Tapping the bottom bar buttons does what they say. Tapping the scale does nothing.
- **Keys:**
  - Arrow keys move a visible focus ring on the grid. 1 or Q puts the focused pouch on the left pan. 2 or E puts it on the right pan. 0 or Backspace takes it off. Space cycles it. X toggles a memo stamp.
  - W or Enter weighs. C clears the pans.
  - P enters pick mode. In pick mode, Space or Enter selects or confirms and Esc cancels.
  - Enter starts the game from START, retries from GAME OVER, and skips the banners.
  - M toggles sound.
- **Touch and layout:** call `preventDefault` on game keys. Set `touch-action:none` on the play area. Tiles and buttons are at least 44 px.

## Visual design

- **Palette:**
  - Background: a gradient from #7a1e2b to #4a0f1a, like a deep 설날 red.
  - Table: wood #b07a45.
  - Gold #f2c14e, paper #fff6e6, ink #2b1a12.
  - Left pan accent: blue #3b82c4. Right pan accent: orange #e8853a. Memo gray #9a8f86.
- **Pouches:** inline SVG with a rounded silk bag, a gathered neck tied with a gold cord, and the 福-free hanja-free pattern of a simple gold dot ring. Each pouch gets one of 4 hue variants (red, pink, jade, indigo) chosen by number. Use no real brand or character art.
- **Scale:** SVG with a central post, a beam pivoting on top, and two pans on strings. The strings stay vertical while the beam rotates (counter-rotate the pans).
- **Layout:**
  - The scale takes about 32% of the height and the grid the rest.
  - The grid has auto columns: floor(availableWidth / 52), from 3 to 7.
  - At 320 px wide, 27 pouches fit in 6 columns × 5 rows with 44 px tiles.
  - Wide screens use a centered column with a max width of 480 px.
- **Juice:**
  - A tile scales 1 → 1.12 → 1 on each tap.
  - The beam wobbles.
  - A correct pick bursts about 20 gold particles. A wrong pick shakes the grid 4 px for 150 ms.
- **prefers-reduced-motion:** no wobble (the beam snaps to its angle with a 200 ms fade), no shake, and no confetti (use a static gold border instead).
- Canvas is used only for particles and confetti. DPR is capped at 2. Pause the canvas when `document.hidden`, and cap delta time at 50 ms.

## Sound (off by default)

- Place: a 30 ms triangle wave at 660 Hz for left or 520 Hz for right, gain 0.05.
- Clack: a 60 ms noise burst through a bandpass at 900 Hz, gain 0.1.
- Correct chime: sines at 880 Hz then 1320 Hz, 120 ms each.
- Wrong: a 200 ms sine sliding from 220 Hz to 140 Hz.
- Web Audio starts only after the first gesture. The mute setting is persisted.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 복주머니 저울 추리 | Lucky Pouch Scale Puzzle |
| startSub | 엽전 한 닢 더 든 대박 주머니를 저울로 찾아내요 | Find the pouch with one extra coin using the scale |
| startBtn | 시작하기 | Start |
| rules | 규칙 보기 | How it works |
| rulesBody | 주머니 하나만 조금 더 무거워요. 양쪽에 같은 개수를 올려 달아 보세요. 기울면 무거운 쪽에, 평평하면 저울에 안 올린 주머니 중에 있어요. 저울은 심술쟁이라서, 후보가 둘 이상일 때 고르면 꼭 다른 쪽이 정답이에요. | One pouch is slightly heavier. Put the same number on each pan and weigh. If it tips, the heavy one is on the low side. If it balances, it is one you left off. The scale is mean: pick while two or more are possible and it is always the other one. |
| best / noBest | 최고 기록: {s}/6 · {t} / 아직 기록 없음 | Best: {s}/6 · {t} / No record yet |
| stageIntro | {n}단계 · 주머니 {N}개 · 저울 {K}번 | Stage {n} · {N} pouches · {K} weighings |
| tutorialHint | 1개 vs 1개로 달아 보세요 | Try weighing 1 vs 1 |
| left / right | 왼 / 오 | L / R |
| panCount | {c}개 | {c} |
| clear / weigh / pick / memo | 비우기 / 달아 보기 / 이거다! / ✕ 메모 | Clear / Weigh / This one! / ✕ Memo |
| needEqual | 양쪽 개수를 같게 맞춰요 | Put the same number on each side |
| needAny | 주머니를 접시에 올려 보세요 | Put some pouches on the pans |
| noWeighs | 저울을 다 썼어요. 이제 골라요 | Out of weighings. Time to pick |
| logLine | {i}회: {L} vs {R} → {res} | #{i}: {L} vs {R} → {res} |
| resLeft / resRight / resEven | 왼쪽이 무거워요 / 오른쪽이 무거워요 / 평평해요 | Left is heavier / Right is heavier / Balanced |
| pickBanner | 대박 주머니를 골라요 | Pick the lucky pouch |
| confirm / cancel | 확정 / 취소 | Confirm / Cancel |
| correct | 정답! 남은 저울 {k}번 | Correct! {k} weighings to spare |
| wrong | 아쉬워요. 대박 주머니는 {t}번이었어요 | So close. It was pouch {t} |
| teachMany | 그때 후보가 {n}개 남아 있었어요. 저울만으로는 아직 확신할 수 없었죠 | {n} pouches were still possible, so the scale could not be sure yet |
| teachOut | {p}번은 이미 저울 기록과 맞지 않았어요 | Pouch {p} already did not match the weighings |
| resultStages | {s}/6 단계 | {s}/6 stages |
| allClear | 완주! {t} | All clear! {t} |
| usedWeighs | 저울 사용 {w}회 | Weighings used: {w} |
| newBest | NEW! | NEW! |
| rank0 / rank1 / rank2 / rank3 | 저울 견습생 / 눈썰미 좋은 손님 / 시장 저울 달인 / 복주머니 명탐정 | Scale Apprentice / Sharp-Eyed Guest / Market Scale Master / Lucky Pouch Detective |
| retry / copy | 다시 하기 / 기록 복사 | Play again / Copy result |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| share | ⚖️ 복주머니 저울 추리 {s}/6 · {t} · 저울 {w}회 · {rank} / play.mesisi.net | ⚖️ Lucky Pouch Scale Puzzle {s}/6 · {t} · {w} weighings · {rank} / play.mesisi.net |

Time format: `m:ss`. When a run did not finish, `{t}` in the share line is the elapsed time.

## localStorage (in try/catch, prefix `lps:`)

- `lps:best`: JSON `{"s":6,"ms":133000}`.
  - Better means a higher `s`. When `s` is equal, a lower `ms` is better.
  - `ms` only matters when s = 6. For s < 6, store the ms but rank by s only.
- `lps:sound`: "1" or "0", default "0".
- `lps:seenRules`: "1" after the tutorial hint has been shown once.

## Copy

- Use `navigator.clipboard.writeText`, falling back to a hidden textarea and `execCommand('copy')`.
- Show a toast for 1.6 s on success or failure.

## Edge cases

- Unequal pans, empty pans or no weighings left: Weigh is disabled and the matching hint shows. The key press is ignored with a soft tick.
- Pressing a key on a pouch that is already on that pan does nothing. A pouch can never be on both pans.
- Taps during the weigh animation or a reveal are ignored (input lock).
- Picking with weighings left is allowed. If |C| = 1 it is correct, and spare weighings count only in the "correct" line, not in the score.
- **Timer:**
  - It runs only during PLAY and PICK, and pauses on stage intros, reveals and while `document.hidden`.
  - It caps at 59:59 on display and keeps counting internally.
- Resizing re-lays out the grid and the scale from state. It never resets the stage or the history.
- "다시 하기" fully resets C, the history, the memos, the timer, the stage and the seed. It keeps the sound setting.
- **Language:** read `?lang`, falling back to `navigator.language`. Set `<html lang>` to match. Pouch numbers stay as numerals in both languages.
- When localStorage is blocked, everything still works and the best record shows "아직 기록 없음".
- If `location.hash === '#demo'`, jump to stage 3 (9 pouches) after one weighing, 1·2·3 vs 4·5·6 → left. Show pouches 7 and 8 on the pans and the beam tilted left. This is for QA thumbnails only and must not save a record.
- If `#test` is in the URL, run `selfTest()` and also boot normally.

## Must not

- No network of any kind, no external fonts or images. Pouches and the scale are inline SVG or emoji only, with no raster images (kind is game). Stay under 120 KB.
- No real gambling, money or 세뱃돈 amounts. The 엽전 is a game token only. No lottery or "대박 운세" claims.
- Do not copy any existing puzzle app's look, names or levels. Do not use hanja, real temple or shrine motifs, or traditional patterns traced from a real product.
- Never reveal the candidate set or auto-gray eliminated pouches during play. That would remove the puzzle. Only the player's own ✕ memos are allowed.
- No random outcome that lets a blind guess win. The adversary rule above is mandatory.
- No alert, confirm, prompt, window.open or navigation. No sound autoplay.
