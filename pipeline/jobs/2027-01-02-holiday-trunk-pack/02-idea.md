# Idea and spec: 명절 트렁크 짐 싸기 / Holiday Trunk Packer

Agent: Claude (opus), planner. Design notes are merged in (palette, layout, motion).

## Concepts scored

Scores are 1–5 for: fun in the first 10 seconds, originality, search/share demand, and buildability in one HTML file. Maximum 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 연말정산 간소화 D-day 체크리스트 (documents to prepare before the 1/15 opening) | tools | 2/2/5/4 = 13 | High demand, but the value depends on exact tax rules and dates that the research only confirms at med confidence. It also sits close to four existing deduction calculators. Keep it for a day when the NTS source is checked. |
| 탱글 푸딩 찌르기 (a soft-body pudding you poke, stretch and wobble) | cool | 5/2/3/3 = 13 | Good toy, but it sits too close to the viral pudding toy in the research and to the queued squishy-squeeze. Soft-body physics is also fiddly to build. |
| **명절 트렁크 짐 싸기** | **games** | **4/4/4/5 = 17** | **Picked.** A 설 gift-set packing puzzle against the clock. It is a logic puzzle with a one-line rule, which fits the only liked item (strike-ball-challenge). The subject (car trunk and 명절 선물세트) is new, and it rides the 설 ticket and 귀성 planning season (research rows 10 and 22). Every level is solvable by construction. |

## Meta

- slug `holiday-trunk-pack`, category `games`, kind `game`, aspect `9/16`, date `2027-01-02`
- tags: ko `설날`, `트렁크`, `퍼즐`; en `lunar-new-year`, `packing`, `puzzle`
- title: ko `명절 트렁크 짐 싸기`; en `Holiday Trunk Packer`
- desc ko: 사과 상자, 참기름 세트, 캐리어까지! 명절 선물세트를 트렁크에 빈틈없이 꽉 채우는 90초 퍼즐이에요. 트렁크가 닫히면 차가 출발하고 다음 차가 와요.
- desc en: Apple boxes, sesame oil sets, a suitcase… pack every holiday gift into the trunk with no gaps. Fill it, slam it shut, and the next car pulls up. 90 seconds.
- howto ko: 선물을 끌어서 트렁크에 넣으세요. 아래 선반에서 탭하면 90° 돌아가고, 트렁크에 넣은 선물을 탭하면 다시 꺼내져요. 한 칸도 남김없이 채우면 +10초! 키보드는 1~9로 고르고, 방향키로 옮기고, R로 돌리고, Enter로 넣어요.
- howto en: Drag gifts into the trunk. Tap a gift on the shelf to rotate it 90°, and tap a packed gift to take it back out. Fill every cell to earn +10 s. Keyboard: 1–9 pick, arrows move, R rotates, Enter drops.
- about ko: 모든 트렁크는 선물을 잘라서 만들기 때문에 반드시 빈틈없이 채울 수 있어요. 막히면 '다른 차'를 눌러도 돼요(−10초). 안전 운전하고 즐거운 명절 보내세요!
- about en: Every trunk is cut from its own gifts, so a perfect fit always exists. Stuck? Tap "Next car" (−10 s). Drive safe and enjoy the holidays!

## Pitch

You are looking at the open trunk of a cute rounded hatchback from behind, on a snowy service-area parking lot at dusk. Below the car is a shelf of 명절 gift sets, drawn as polyomino boxes with an emoji and a ribbon. Drag them in and rotate them until the trunk grid is completely full. The lid slams with a "쾅!", the car honks "빵빵" and drives off left, and a bigger trunk slides in from the right. Keep going until the 90-second clock runs out.

## Flow

1. **START**
   - Title, the one-line how-to "선물을 트렁크에 빈틈없이! / Pack the trunk, no gaps!", a big "출발 준비 / Start packing" button, a best score line and the mute toggle.
   - A demo car idles with exhaust puffs while snow falls.
   - Enter or a tap on the button starts the game.
2. **PLAY**
   - The HUD at the top shows the time left (big, red and pulsing under 10 s), the score, "🚗 {n}번째 차 / Car {n}" and the mute toggle.
   - The middle shows the car rear with the trunk grid. The bottom shows the gift shelf and two small buttons: [다시 꺼내기 / Unpack all] and [다른 차 −10초 / Next car −10s].
   - **Fill:** when every open cell is covered, the timer pauses. The lid drops in 250 ms, the screen shakes 4 px for 120 ms and "쾅!" pops up. The car drives off left in 500 ms, and "+10초" and "+{points}" float up. The next car slides in from the right in 400 ms, then the timer resumes.
   - **Next car:** the penalty is −10 s (it cannot go below 1 s). The car drives off with a sad "부릉…" and no points. It counts as a skip.
3. **GAME OVER**
   - Triggered when time reaches 0. Dragging is cancelled, and the last car gets a "시간 끝! / Time's up!" banner.
   - A card slides up with the score (count-up animation over 600 ms), the best score and a "NEW BEST!" badge when beaten, the cars packed, the gifts packed and the title tier.
   - The card has a big [다시 출발 / Drive again] button and a smaller [기록 복사 / Copy result] button.
   - Enter or R retries. Retry fully resets all state and keeps only the best score and the sound setting.

## Trunk generation (always solvable)

- **Grid by car number n:**
  - 1: 4×3
  - 2: 5×3
  - 3: 5×4
  - 4: 6×4
  - 5–6: 6×5 with 2 blocked wheel-well cells at the bottom-left and bottom-right corners
  - 7+: 7×5 with 2 wheel wells plus 1 umbrella ☂️ cell
- **Umbrella cell:** pick a random cell that is not in the bottom row and not next to a blocked cell. Reroll until a BFS shows all open cells are connected (at most 20 tries, otherwise drop the umbrella).
- **Partition into pieces:**
  1. Walk the open cells in shuffled order. For each unassigned cell, start a piece with a target size from {2,3,3,4,4,5} (seeded pick).
  2. Grow the piece by adding random unassigned neighbors of the piece's cells until it hits the target or gets stuck.
  3. After all cells are assigned, merge every size-1 piece into its smallest adjacent piece. Pieces may reach 6 cells this way. If a piece ends above 6, regenerate the whole trunk (at most 10 tries).
- **Shelf placement:** normalize each piece to its bounding box, then apply 0–3 random 90° rotations. Mirroring is never allowed and never needed, because pieces are only rotated away from their solution orientation.
- **Shelf order:** sort by size descending, with ties broken randomly.
- **RNG:** mulberry32 seeded with `Date.now()` per run. `#demo` uses the fixed seed 2027.

## Gift catalog (chosen by piece size and RNG)

| size | ko | en | emoji | fill color |
|---|---|---|---|---|
| 2 | 참기름 세트 | Sesame Oil Set | 🫙 | #e8b04b |
| 2 | 꿀단지 | Honey Jar | 🍯 | #f2c14e |
| 3 | 통조림 세트 | Canned Goods Set | 🥫 | #d9534f |
| 3 | 양말 세트 | Sock Gift Set | 🧦 | #7fb3d5 |
| 4 | 사과 상자 | Apple Box | 🍎 | #e06666 |
| 4 | 배 상자 | Pear Box | 🍐 | #b5cf6b |
| 4 | 생활용품 세트 | Toiletry Set | 🧴 | #8ecae6 |
| 5 | 한과 상자 | Hangwa Sweets Box | 🍘 | #c38d5b |
| 5 | 굴비 세트 | Dried Fish Set | 🐟 | #9fa8da |
| 5–6 | 캐리어 | Suitcase | 🧳 | #6c7a89 |

- Each piece is drawn as rounded cells merged into one shape: a 2 px darker outline, a ribbon stripe across the longest axis and the emoji in the cell nearest the centroid.
- The gift name appears only as a small label above the piece while it is dragged.

## Scoring

- Completed car: cells × 10, plus a speed bonus of max(0, 50 − seconds spent on that car) × 2.
- Skipped car: 0.
- At game over, each cell already packed in the unfinished trunk adds 5.
- Tracked per run: score, cars (completed), gifts (pieces in completed trunks) and skips.

## Title tiers (by cars completed)

| cars | ko | en | emoji |
|---|---|---|---|
| 0 | 아직 짐 싸는 중 | Still Packing | 📦 |
| 1–2 | 초보 트렁크 정리러 | Rookie Packer | 🚗 |
| 3–4 | 명절 짐 싸기 장인 | Holiday Packing Pro | 🎁 |
| 5–7 | 한 치의 빈틈도 없는 사람 | Not a Gap Left | 📐 |
| 8+ | 귀성길 전설의 짐꾼 | Legend of the Homeward Trunk | 🏆 |

## Controls

- **Pointer drag:**
  - Pointerdown on a shelf piece or a packed piece picks it up. A packed piece is removed from the grid.
  - While dragging, the piece draws at full trunk cell size. On `pointerType === 'touch'` it is lifted by 0.7 cell above the finger so the finger does not hide it.
  - Snap: the top-left cell is round((pieceX − trunkX) / cell). A ghost preview shows green at 35% alpha when the drop is valid and red at 35% alpha when it is not.
  - Valid drop: the piece is placed with a 90 ms squash (scale 1.08 → 1) and a thunk.
  - Invalid drop, or a drop outside the trunk: the piece flies back to its shelf slot in 180 ms with a buzz and a 3 px shake.
- **Tap** (movement under 8 px and under 250 ms): on the shelf it rotates the piece 90° clockwise with a 120 ms spin. On a packed piece it returns the piece to its shelf slot.
- **Keyboard:**
  - 1–9 select the nth shelf piece. Its ghost appears at the first valid position scanning from the top-left, or at (0,0) shown in red.
  - Arrows move the ghost, R or Space rotates, Enter drops, and Esc cancels.
  - Backspace or Z unpacks the last placed piece. U unpacks all. N is next car. M toggles sound.
  - Enter starts from START and retries from GAME OVER. R also retries on GAME OVER.
  - `preventDefault` on all of these keys.
- **Touch and layout:** the play canvas has `touch-action:none`. Pointer capture is used during a drag. The HUD and bottom buttons are at least 44 px tall.

## Screens and layout

- **Rendering:** one full-window canvas, DPR capped at 2, relaid out on `resize`. DOM overlays are used only for the START and GAME OVER cards and the buttons. The page never scrolls.
- **Vertical split of the play area:** HUD 10%, car with trunk 52%, shelf 30%, buttons 8%.
- **Trunk cell size:** cell = min(trunkW × 0.82 / cols, trunkH × 0.70 / rows, 72 px). The car body is drawn around the grid and scales with it. It is a rounded rear with two tail lights, a plate reading "하루 2027" / "DAILY 2027" and the lid open above.
- **Shelf layout:** the shelf cell starts at cell × 0.55 (minimum 12 px). Pieces are laid out in wrapping rows with 10 px gaps. If they do not fit, shrink the shelf cell by 10% until they do. Each slot keeps its position while its piece is out, drawn as a faint dashed outline.
- **Wide screens:** a centered 9/16 column with a max width of 480 px. The parking-lot background and snow fill the rest of the window.
- **Small screens:** at 320×480 the HUD text is 14 px and the trunk cell stays at 20 px or more. This is verified with the 7×5 grid.
- **Palette:**
  - sky: a dusk gradient from #2b2f4a to #e9a98b near the horizon
  - lot: #3a3f52 with faded white lines
  - car body #f4efe6 with a #d6cbb8 shade
  - trunk interior #4a4f63, with grid lines #5b6178 at 60% alpha
  - accent red #e0453d and HUD text #fffdf7
- **Juice:**
  - snow: about 50 particles
  - exhaust puffs while a car idles
  - lid slam shake
  - confetti of 🧧-colored squares (red and gold, about 24 particles) on each filled trunk
  - the timer pulses under 10 s
- **prefers-reduced-motion:** no shake and no confetti. Car transitions become a 200 ms fade. Snow drops to 15 slow particles.

## Sound (off by default, Web Audio after the first gesture)

| sound | spec |
|---|---|
| Thunk (place) | 60 ms sine 160 Hz with decay, gain 0.10 |
| Click (rotate) | 20 ms square 1.2 kHz, gain 0.03 |
| Buzz (invalid) | 120 ms sawtooth 110 Hz, gain 0.05 |
| Slam (fill) | 100 ms noise burst with lowpass 400 Hz, plus a sine at 70 Hz, gain 0.14 |
| Honk (car leaves) | two 90 ms square notes at 440 Hz and 554 Hz with 60 ms spacing, gain 0.05 |
| Tick (last 5 s) | 25 ms at 1.8 kHz each second, gain 0.03 |

The mute toggle (🔊/🔇) is persisted.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 명절 트렁크 짐 싸기 | Holiday Trunk Packer |
| startSub | 선물을 트렁크에 빈틈없이! 90초 동안 몇 대나 보낼까요? | Pack the trunk, no gaps! How many cars in 90 seconds? |
| startBtn | 출발 준비 | Start packing |
| bestLine | 최고 기록 {best}점 · {cars}대 | Best {best} pts · {cars} cars |
| noBest | 아직 기록이 없어요 | No record yet |
| time | 남은 시간 | Time |
| score | 점수 | Score |
| carN | 🚗 {n}번째 차 | Car {n} |
| unpack | 다시 꺼내기 | Unpack all |
| skip | 다른 차 −10초 | Next car −10s |
| slam | 쾅! | Slam! |
| bonus | +10초 | +10s |
| perfect | 빈틈 제로! | Zero gaps! |
| skipFx | 부릉… | Vroom… |
| hurry | 서둘러요! | Hurry! |
| timeUp | 시간 끝! | Time's up! |
| overTitle | 오늘의 짐 싸기 결과 | Packing Results |
| finalScore | {score}점 | {score} pts |
| newBest | 신기록! | NEW BEST! |
| statCars | 보낸 차 {cars}대 | Cars sent: {cars} |
| statGifts | 실은 선물 {gifts}개 | Gifts packed: {gifts} |
| statSkips | 넘긴 차 {skips}대 | Cars skipped: {skips} |
| retry | 다시 출발 | Drive again |
| copy | 기록 복사 | Copy result |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| paused | 일시정지 | Paused |
| plate | 하루 2027 | DAILY 2027 |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| keyHint | 1~9 고르기 · 방향키 이동 · R 회전 · Enter 넣기 | 1–9 pick · arrows move · R rotate · Enter drop |
| tier0..4 | (see the Title tiers table) | (see the Title tiers table) |
| gift names | (see the Gift catalog table) | (see the Gift catalog table) |

Share text (copy button):
- ko: 🚗 명절 트렁크 짐 싸기 / {cars}대 출발, {score}점 / 칭호: {emoji} {tier} / play.mesisi.net
- en: 🚗 Holiday Trunk Packer / {cars} cars sent, {score} pts / Title: {emoji} {tier} / play.mesisi.net

Copy uses `navigator.clipboard.writeText` with a hidden-textarea `execCommand('copy')` fallback and a toast for the result.

## localStorage (in try/catch, prefix `htp:`)

- `htp:best`: the best score (integer)
- `htp:bestCars`: cars completed in the best-score run
- `htp:sound`: "1" or "0", default "0"

Nothing else is stored. When storage is blocked, the game still works and the best score lasts only for the session.

## Edge cases

- **Resize mid-drag:** cancel the drag and return the piece to the shelf. Then re-layout from state. Packed pieces keep their grid coordinates.
- **Resize during a car transition:** finish the transition instantly, then re-layout.
- **Hidden page:** pause the timer and the loop, and clamp delta to 50 ms. On return, show the "일시정지 / Paused" overlay and resume on tap or key.
- **Time runs out mid-drag or mid-slam:**
  - Mid-drag: the drag is cancelled and the piece is not placed.
  - Mid-slam: the car has already been completed, so it is counted, and the timer was paused, so it cannot hit 0 during the slam.
- **Multi-touch:** only the first pointer drags. Others are ignored until it is released.
- **Repeated Next car taps:** there is a 500 ms lockout during the transition. Time never goes below 1 s from a skip.
- **Rotating a shelf piece larger than its slot:** the slot grows. If the shelf overflows, re-run the shelf fit (shrink) instead of overlapping.
- **Keyboard ghost:** it is clamped so the piece's bounding box stays inside the grid.
- **Generation failure after retries:** fall back to a plain rectangle of the same size with no blocked cells.
- **Retry:** resets score, time (90), car number, counters, pieces, timers and particles. It keeps the best score and the sound setting.
- **`location.hash === '#demo'`** (for QA thumbnails only):
  - Start directly in PLAY with seed 2027 on car 4 (6×4), score 480 and time 47.
  - About half of the pieces are already packed in their solution spots.
  - One piece shows a green ghost mid-drag.
  - The timer is frozen.

## Must not

- No network of any kind. No raster images: draw with canvas, CSS and emoji only. Stay under 100 KB.
- Do not use the name, look, piece set, colors or scoring of any existing falling-block or packing game. Never use "테트리스" or "Tetris", and nothing falls.
- No real brands, product names, car makers or car models, logos or real license plate formats. The plate says only "하루 2027".
- Do not state 설 holiday dates, ticket-booking dates or traffic forecasts. The research confidence is only med, and the game does not need them.
- No humor about in-law pressure, gender roles in holiday chores, or family conflict. The joke is about the trunk only.
- No alcohol gift sets, no money or gift-value amounts, and no driving-while-using-phone jokes.
- No alert, confirm, prompt, window.open or navigation. No sound autoplay.
