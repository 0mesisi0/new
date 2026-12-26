# Idea and spec: 윷놀이 한판 · 온라인 윷놀이 / Yut Nori Online

Agent: Claude (opus), planner. Design notes are merged in (palette, layout, motion, AI).

## Concepts scored

Each concept is scored 1–5 on four things: value in the first 10 seconds, originality, Korean search/share demand, and whether it can be built in one HTML file. The maximum is 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 2026 나의 밈 % 자가진단 (meme self-test result card) | random | 4/3/4/5 = 16 | Dropped. 2026 memes are tied to real people and brands (rule 1, rule 9), and the topic goes stale right after 1/1. |
| 연말정산 간소화 D-day 준비 체크리스트 2027 | info | 3/2/4/5 = 14 | Dropped. The dates come only from secondary sources (med), and it is too close to the existing deduction calculators. |
| **윷놀이 한판 (vs CPU or 2 players on one device)** | **games** | **4/3/5/4 = 16** | **Picked.** No 윷 item or queued spec exists. "윷놀이 온라인" searches peak from 1/1 through 설 연휴 2/6~2/9, which is a six-week window. It continues the classic Korean game format liked in `strike-ball-challenge` (👍 1). It is a traditional folk game, so there is no IP. |

## Meta

- slug `yut-nori`, category `games`, kind `game`, aspect `9/16`, date `2026-12-27`
- tags: ko `윷놀이`, `설날 게임`, `전통놀이`; en `yut nori`, `korean board game`, `lunar new year`
- title: ko `윷놀이 한판 · 온라인 윷놀이`; en `Yut Nori Online`
- desc ko: 윷가락을 던지고 말을 업고 잡으며 지름길로 달려요. 컴퓨터와 한판, 또는 한 기기로 둘이서. 설날 가족 모임에서 바로 펼치는 온라인 윷놀이.
- desc en: Throw the yut sticks, stack your pieces, capture rivals and take the shortcuts. Play the computer or a friend on one device, ready for Lunar New Year.
- howto ko: '윷 던지기'를 누르거나 스페이스바를 누르세요. 윷이나 모가 나오거나 상대 말을 잡으면 한 번 더 던져요. 나온 결과 칩을 고르고, 빛나는 말이나 '새 말'을 누르면 움직여요. 내 말을 모두 먼저 집에 보내면 이겨요.
- howto en: Tap "Throw" or press Space. Yut, Mo or a capture gives you another throw. Pick a result chip, then tap a glowing piece or "New piece" to move it. Get all your pieces home first to win.
- about ko: 도·개·걸·윷·모·빽도, 업기, 잡기, 모서리 지름길까지 많이 쓰는 기본 규칙을 따랐어요. 집집마다 규칙이 조금씩 다르니 '규칙 보기'를 확인하세요. 2027 정미년 설 연휴는 2월 6일~9일이에요.
- about en: Uses the common house rules: do, gae, geol, yut, mo, back-do, stacking, capturing and corner shortcuts. Rules vary by family, so check "Rules". Lunar New Year 2027 falls on Feb 6–9.

## Pitch

A warm hanji-paper board sits on a dark indigo night table, with a 정미년 paper-cut sheep watermark in the corner. Four wooden sticks wait at the bottom.

1. Tap **Throw**. The sticks tumble for 0.8 s and land, and a big "걸!" pops up.
2. Pick the result chip. Each movable piece glows and shows a ghost marker where it would land.
3. Tap a piece. It hops node by node with a click per step.
4. Landing on your own piece stacks them (업기). Landing on a rival sends it home and gives you another throw.
5. Landing on a corner takes the diagonal shortcut on the next move.
6. The first side with all pieces home wins.

The first throw happens within 3 seconds of opening.

## Flow

1. **START**
   - Title "윷놀이 한판", subtitle and four stick icons.
   - Mode toggle: [컴퓨터랑] [둘이서]. The default is vs CPU.
   - Piece-count toggle: [말 2개 빠른 판] [말 4개 정식]. The default is 2.
   - Big red "시작" button, a "규칙 보기" link and the mute toggle at the top right.
   - Record line: "전적 {w}승 {l}패 · 최고 연승 {s}". This line is shown in vs-CPU mode only.
2. **PLAY**, a loop of turns:
   1. **THROW phase:** the current side throws. After 윷 or 모, a toast "한 번 더!" appears and that side throws again, staying in the THROW phase. After any other result, play goes to the MOVE phase.
   2. **MOVE phase:**
      - Pending results are shown as chips, in throw order. The first chip is preselected.
      - Choosing a chip highlights the legal moves.
      - Making a move consumes the chip.
      - A capture adds one throw: play goes back to the THROW phase, and the remaining chips are kept.
   3. **Turn end:**
      - The turn ends when no chips and no pending throws are left.
      - A 빽도 chip with no piece on the board is discarded automatically with the toast "빽도! 움직일 말이 없어요", and the turn continues.
   4. **Win check:** this runs after every move. When every piece of one side is home, play goes to GAME OVER immediately and any remaining chips are discarded.
3. **CPU turn**
   - The same phases run automatically.
   - It pauses 500 ms before each throw and 600 ms before each move, so the user can follow.
   - The chosen piece pulses for 300 ms before it moves.
4. **RULES panel**
   - An in-page overlay with its own internal scroll and a close button. It is not a dialog.
   - Opening it from PLAY pauses the CPU.
5. **QUIT**
   - The top-left "나가기" button needs two taps within 2 s. The first tap turns it red with the label "한 번 더 누르면 나가요".
   - Quitting does not record a loss.
6. **GAME OVER**
   - Shows a winner banner ("이겼어요! 🎉", "졌어요… 한판 더?" or "빨강 승리!" / "파랑 승리!").
   - Shows stats: turns, captures made and pieces lost.
   - vs CPU also shows the record and the best win streak, with a "새 기록!" badge when the streak sets a record.
   - A big "한판 더" button restarts with the same settings. A smaller "처음으로" button goes back to START.
   - The loser of the last game throws first in the next one. Game 1: the human (or 빨강) starts.

## Rules (exact)

### Sticks

- There are 4 sticks. Each lands flat side (배) up with p = 0.5. Stick 0 carries a 빽도 mark on its flat side.
- Let n be the number of flat sides up:
  - n = 0 → **모** (+5, throw again)
  - n = 1 → **빽도** (−1) if the flat stick is stick 0, otherwise **도** (+1)
  - n = 2 → **개** (+2)
  - n = 3 → **걸** (+3)
  - n = 4 → **윷** (+4, throw again)
- Resulting odds: 도 3/16, 빽도 1/16, 개 6/16, 걸 4/16, 윷 1/16, 모 1/16.
- Use `Math.random`. The game is not seeded.
- There is no 낙 (stick falling off the mat).

### Board

The board has 29 nodes.

- **Outer ring:** O0…O19, moving counterclockwise as seen on screen.
  - O0 (참먹이, start/finish) is the bottom-right corner.
  - O1–O4 go up the right side to O5 (top-right corner).
  - O6–O9 go across the top to O10 (top-left corner).
  - O11–O14 go down the left side to O15 (bottom-left corner).
  - O16–O19 go along the bottom back toward O0.
- **Diagonal A:** O5 → A1 → A2 → C (center) → A3 → A4 → O15.
- **Diagonal B:** O10 → B1 → B2 → C → B3 → B4 → O0.

### Paths

Each piece or stack stores `{path, idx}`, or `off` / `home`.

| path | sequence |
|---|---|
| OUT | O0 O1 … O19 O0 HOME |
| A | O0…O5 A1 A2 C A3 A4 O15 O16 O17 O18 O19 O0 HOME |
| B | O0…O10 B1 B2 C B3 B4 O0 HOME |
| AC | O0…O5 A1 A2 C B3 B4 O0 HOME |

The paths share prefixes, so idx stays valid when a piece switches path.

### Switching

The switch happens only at the start of a forward move, based on where the piece currently stands:

- on O5 with path OUT → switch to path A
- on O10 with path OUT → switch to path B
- on C with path A → switch to path AC

Passing through a corner without stopping on it does not switch.

### Moving

- **Enter:** a piece that is off the board enters with idx = steps on path OUT (도 lands on O1).
- **Forward:** idx += steps.
  - If idx ≥ the HOME index, the piece goes home.
  - Landing exactly on the final O0 keeps it on the board. Any later forward move sends it home.
- **빽도:** idx −= 1 on the same path.
  - At the first O0 (idx 0) there is no place to go back to. In that case, set the path to OUT and idx to 20, the final O0.
  - Pieces that are off the board cannot use 빽도.
- **Stacking:** landing on a node that holds the mover's own pieces merges them into one stack. The stack keeps the mover's `{path, idx}` and moves, captures and goes home together.
- **Capture:** landing on a node that holds the rival's pieces sends all of them off the board and adds +1 throw.
  - A single move can capture only once.
  - A move that ends home never captures.
- Node identity is by node id, not by path index. O15 reached via OUT and O15 reached via A are the same node.

### Win

All pieces of one side are home.

## CPU (one level, "보통")

The CPU evaluates every (chip, movable unit) pair, where a unit is an off-board piece or a stack on the board. It plays the highest-scoring pair, then re-evaluates with the remaining chips.

```
score =
  + 120 × capturedCount
  + 100 × piecesReachingHome
  +  40 if destination ∈ {O5, O10, C} and the unit is not already on path B/AC there
  +  25 × (ownPiecesAlreadyAtDestination)          // stacking
  +   3 × (distToHome(before) − distToHome(after))
  +  10 if entering and the CPU has no unit on board
  −  70 × unitSize × risk(destination)
  +  uniform jitter in [−6, 6]
```

- **distToHome:** steps to the HOME index after applying the switch rule at the current node. An off-board piece counts as 21.
- **risk(node):** the sum, over each rival unit (including one representative off-board piece if any are off), of P(a single throw lands it exactly on the node).
  - Use P(1)=3/16, P(2)=6/16, P(3)=4/16, P(4)=1/16, P(5)=1/16, and P(−1)=1/16 for 빽도.
  - Distances follow the rival's own path and switch rule.
  - Cap the sum at 1.
  - A destination of HOME has risk 0.

## Controls

- **Pointer:**
  - Tap the "윷 던지기" button, or the stick tray, to throw.
  - Tap a chip to select it.
  - Tap a glowing piece or its ghost marker to move. Tap the "새 말 ({n})" tray to enter a piece.
  - Tapping an off-board piece in the tray also enters it.
- **Keyboard:**
  - Space or Enter throws in the THROW phase.
  - Keys 1–6 select a chip in the MOVE phase.
  - Tab, ArrowLeft and ArrowRight cycle through the movable units. The focused unit gets a white ring.
  - Enter or Space moves the focused unit. N enters a new piece.
  - R opens the rules panel and Escape closes it. M toggles sound.
  - On GAME OVER, Enter means "한판 더".
- **Auto-select:** when only one legal move exists for the selected chip, that move is focused, but the game never moves on its own. The user keeps the satisfying tap.
- **Two-player mode:** both sides use the same controls on their turn. The turn banner color shows who is playing.
- **Input lock:**
  - Ignore input during the stick animation, the piece hop animation and CPU turns.
  - After each action, ignore input for 150 ms so a double tap cannot fire twice.
- **Touch:** the play area has `touch-action:none`, the rules panel has `touch-action:pan-y`, and every button is at least 44 px.

## Screens and layout

Portrait column, max width 480 px, centered. The page never scrolls.

1. **Top bar (48 px):**
   - Left: the [나가기] button.
   - Center: the turn banner "내 차례" or "컴퓨터 차례" (vs CPU), or "빨강 차례" / "파랑 차례" (two players), with a colored dot.
   - Right: [규칙] and [🔊/🔇].
2. **Rival tray (40 px):**
   - The rival's off-board pieces as small tokens, and home pieces as tokens with ✓.
   - Text: "대기 {n} · 집 {h}".
3. **Board:**
   - A square canvas, side = min(column width − 24, available height − 260).
   - Drawn on hanji #f4ead5 with a subtle fiber noise generated once into an offscreen canvas, a 3 px ink border and #2b2b2b lines.
   - Outer nodes are circles r = S·0.032. The corners and C are double circles r = S·0.05.
   - The diagonals are drawn as thin lines.
   - O0 is labelled "출발" in small type.
4. **Own tray (40 px):**
   - Same as the rival tray. The "새 말 ({n})" target glows when entering is legal.
5. **Chip row (48 px):**
   - Pending results as pill chips: "도 1", "개 2", "걸 3", "윷 4", "모 5", "빽도 −1".
   - The selected chip is filled. 빽도 is shown in plum.
6. **Throw area (≈ 120 px):**
   - Four sticks are drawn on a small canvas.
   - The big "윷 던지기" button (red) sits under them. In the MOVE phase it is disabled and reads "말을 골라요".

Pieces:

- A piece is a disc r = S·0.04. Red #d9483b for me (빨강), blue #2f6fb5 for the CPU (파랑).
- Each disc has a 2 px white ring and a soft shadow.
- A stack shows one disc with a "×2" (or more) badge.
- When both colors would overlap mid-hop, offset by 4 px.

Visual design:

- **Palette:** night table gradient #1b2140 → #2a2f5a, hanji #f4ead5, ink #2b2b2b, red #d9483b, blue #2f6fb5, gold #e9b949 for highlights and ghosts, plum #8a4f9e for 빽도.
- **Sticks:**
  - Each stick is a rounded rect 18 × 96 (scaled).
  - The flat side is pale wood #f2d9a6 with three ink X marks. Stick 0 also has a small red dot.
  - The round side is darker #b9874f with a highlight stripe.
- **Throw animation (0.8 s):** the sticks fly up 60 px, spin in 2D with random angular speeds, fall with ease-out and land with a slight random spread, and their side is revealed on landing. Then the result word pops: 44 px bold, scale 1.6 → 1, gold glow.
  - 윷 and 모 add a burst of 18 gold confetti particles and the subtext "한 번 더!".
- **Hop animation:** 110 ms per node with an arc of 8 px. Multi-node moves play each hop.
  - Entering a corner or C flashes that node gold.
- **Capture:** 6 px board shake for 140 ms, the captured discs fly back to their tray (300 ms), and a toast "잡았다! 한 번 더".
- **Home:** the disc shrinks into the tray with a ✓ pop, and a ring of 12 particles.
- **Game over:**
  - Win: a full-screen dim, then a big banner and 60 confetti pieces in red and gold.
  - Loss: a gentle banner with no confetti.
- **prefers-reduced-motion:**
  - Sticks appear in their final state after 150 ms.
  - Hops are instant, one node per 40 ms.
  - No shake and no confetti.
- **Small screens:** at 320 × 480 the board shrinks to fit, the trays merge into one 36 px row each and chips wrap to 2 rows at most.
- **Wide or short screens:** the column stays centered and the night background fills the window.
- **DPR:** cap at 2. Recompute the layout on `resize` and redraw from state.

## Sound (off by default, Web Audio after first gesture)

- **Stick clack:** 4 noise bursts of 30 ms (bandpass 2.2 kHz, gain 0.06), staggered 40–90 ms at landing.
- **Hop:** a 20 ms sine at 660 Hz, gain 0.03, per node.
- **Capture:** an 80 ms sine at 110 Hz with decay (gain 0.12), then a 50 ms noise burst.
- **Home:** two notes at 880 and 1320 Hz, 60 ms each.
- **Yut or Mo:** an ascending triad, 523/659/784 Hz at 70 ms each.
- **Win:** a 5-note pentatonic run, 523/587/659/784/880 Hz.
- The mute setting is persisted.

## Rules panel content

| ko | en |
|---|---|
| 윷가락 4개를 던져 평평한 면(배)이 몇 개 나왔는지로 칸 수가 정해져요. | Throw 4 sticks. The number of flat sides up decides how far you move. |
| 도 1칸 · 개 2칸 · 걸 3칸 · 윷 4칸 · 모 5칸 | Do 1 · Gae 2 · Geol 3 · Yut 4 · Mo 5 |
| 표시된 윷가락 하나만 배가 나오면 빽도! 한 칸 뒤로 가요. 판 위에 말이 없으면 쉬어요. | If only the marked stick is flat, it is Back-do: move one space back. With no piece on the board, it is skipped. |
| 윷이나 모가 나오면 한 번 더 던져요. 결과를 모은 뒤 원하는 순서로 써요. | Yut or Mo gives another throw. Collect your results, then use them in any order. |
| 내 말 위에 멈추면 업혀서 함께 움직여요. | Stop on your own piece to stack them. They move together. |
| 상대 말 위에 멈추면 잡아서 출발로 돌려보내고, 한 번 더 던져요. | Stop on a rival to send it back to the start and throw again. |
| 모서리나 가운데에 딱 멈추면 다음 차례에 지름길로 가요. | Stop exactly on a corner or the center to take the shortcut next move. |
| 출발점을 지나가야 집에 들어가요. 출발점에 딱 멈추면 다음 이동 때 들어가요. | A piece must pass the start to get home. Landing exactly on it means it goes home on its next move. |
| 내 말을 모두 먼저 집에 보내면 이겨요. | Get all your pieces home first to win. |
| 집집마다 규칙이 달라요. 이 판은 많이 쓰는 기본 규칙을 따라요. | Every family has its own rules. This board uses the most common ones. |

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 윷놀이 한판 | Yut Nori Online |
| startSub | 던지고, 업고, 잡고! 설날 윷놀이 한판 | Throw, stack, capture! A Lunar New Year classic. |
| modeCpu / mode2p | 컴퓨터랑 / 둘이서 | vs Computer / 2 Players |
| pieces2 / pieces4 | 말 2개 빠른 판 / 말 4개 정식 | 2 pieces (quick) / 4 pieces (full) |
| startBtn | 시작 | Start |
| rulesBtn / close | 규칙 보기 / 닫기 | Rules / Close |
| record | 전적 {w}승 {l}패 · 최고 연승 {s} | Record {w}W {l}L · Best streak {s} |
| quit / quitConfirm | 나가기 / 한 번 더 누르면 나가요 | Quit / Tap again to quit |
| turnMe / turnCpu | 내 차례 / 컴퓨터 차례 | Your turn / Computer's turn |
| turnRed / turnBlue | 빨강 차례 / 파랑 차례 | Red's turn / Blue's turn |
| throwBtn / pickPiece | 윷 던지기 / 말을 골라요 | Throw / Pick a piece |
| newPiece | 새 말 ({n}) | New piece ({n}) |
| waitHome | 대기 {n} · 집 {h} | Waiting {n} · Home {h} |
| do / gae / geol / yut / mo / backdo | 도 / 개 / 걸 / 윷 / 모 / 빽도 | Do / Gae / Geol / Yut / Mo / Back-do |
| again | 한 번 더! | Throw again! |
| captured | 잡았다! 한 번 더 | Captured! Throw again |
| gotCaught | 앗, 잡혔어요 | Oops, you got caught |
| stacked | 업었다! | Stacked! |
| shortcut | 지름길! | Shortcut! |
| homeIn | 집에 들어왔어요 | Made it home |
| backdoSkip | 빽도! 움직일 말이 없어요 | Back-do! No piece to move |
| start | 출발 | Start |
| winMe / loseMe | 이겼어요! 🎉 / 졌어요… 한판 더? | You win! 🎉 / You lost… one more? |
| winRed / winBlue | 빨강 승리! / 파랑 승리! | Red wins! / Blue wins! |
| statTurns / statCaps / statLost | 턴 {n} · 잡은 말 {c} · 잡힌 말 {l} | Turns {n} · Captured {c} · Lost {l} |
| streakNow / newBest | 현재 {s}연승 / 새 기록! | {s} wins in a row / New best! |
| retry / home | 한판 더 / 처음으로 | One more game / Main menu |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| firstMove | 먼저 던져요: {who} | First throw: {who} |
| me / cpu / red / blue | 나 / 컴퓨터 / 빨강 / 파랑 | You / Computer / Red / Blue |

## localStorage (in try/catch, prefix `yut:`)

- `yut:mode`: "cpu" or "2p", default "cpu"
- `yut:pieces`: "2" or "4", default "2"
- `yut:sound`: "1" or "0", default "0"
- `yut:wins`, `yut:losses`, `yut:streak`, `yut:bestStreak`: integers, updated for vs-CPU games only
- `yut:starter`: "me" or "rival", records who throws first next game

Never store a game in progress. A reload starts fresh.

## Edge cases

- **빽도 with off-board pieces only:** the chip is discarded automatically with a toast. If it was the only chip, the turn passes.
- **빽도 with mixed units:** only units on the board are legal for that chip. The "새 말" tray does not glow.
- **빽도 at the first O0:** a piece cannot be at idx 0 after entering, because entering moves at least 1. But a piece moved back from O1 lands on O0 at idx 0. Normalize it to path OUT, idx 20 (the final O0).
- **빽도 onto a rival:** this captures, as normal.
- **빽도 onto own piece:** this stacks, as normal.
- **Every piece home mid-chips:** the game ends at once.
- **Bonus throws chain without limit** (윷, 모 and captures). Cap the chips shown at 6. Further chips wrap into a "+{k}" pill, but stay usable.
- **Two-player stats:** do not touch the wins, losses or streak keys.
- **Rules panel open on a CPU turn:** the CPU timers pause and resume on close.
- **Page hidden:** pause all timers and animations. Clamp delta to 50 ms on return.
- **Resize mid-hop:** recompute the geometry and continue the hop from its node indices. Never restart the move.
- **Restart ("한판 더"):** fully reset the pieces, chips, phase, stats and timers. Keep the settings.
- **localStorage blocked:** everything works and the record line is hidden.
- **`location.hash === '#demo'`** (for the QA thumbnail only):
  - Skip START.
  - Me: one stack ×2 on C, plus 2 home in 4-piece mode.
  - CPU: one piece on O12 and one on A1.
  - Chips: [걸 3] selected, with ghosts shown.
  - The CPU never acts.
- **Throws respect the input lock.** Holding Space must not auto-repeat throws (ignore `e.repeat`).

## Must not

- No network of any kind. No images or video: everything is drawn with canvas, CSS and emoji only. Stay under 120 KB.
- Do not copy any existing online 윷놀이 app, mobile game or TV show's board art, character pieces, names or layout. No brands or real people.
- No betting, money, points-for-prizes or gambling framing. 윷 is a family game here, and stats are just wins.
- No mockery of regions, generations or family roles, and no "명절 스트레스" jokes about specific relatives.
- Do not claim one rule set is "the official rule". Rules vary, and the rules panel says so.
- No alert, confirm, prompt, window.open or navigation. No sound autoplay.
- The CPU must not cheat. It uses the same `Math.random` throws, and it never sees future throws.
