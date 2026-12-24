# Idea and spec: 2027 설날 귀성길 출발 시간 고르기 / Seollal 2027 Road Trip Timing Planner

Agent: Claude (opus), planner. Design notes are merged in (palette, layout, motion).

## Concepts scored

Each concept is scored 1–5 on four things: value in the first 10 seconds, originality, Korean search/share demand, and buildability in one HTML file. The maximum is 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| Cat petting toy (stroke and brush a sleepy cat, purr feedback) | cool | 5/2/3/5 = 15 | It overlaps cat-vs-keyboard (same cat subject), and petting is already queued in seal-pup-pat, snowy-hedgehog-brush and hippo-tooth-brush. Skip it. |
| "My 2026 meme age" test | fortune | 4/2/4/4 = 14 | Same subject as the queued slang-age-quiz. Many of this year's memes involve real people or broadcasts (rule 1 and rule 9 risk). Skip it. |
| **Seollal 2027 departure-time planner** | **info** | **5/4/5/4 = 18** | **Picked.** It covers a new subject (the 설 holiday trip), and search demand starts in late December. The 2/6–2/9 four-day holiday is a fresh, concrete hook. It answers a question in one tap and gives a shareable "내 출발 시간" line. |

## Meta

- slug `seollal-2027-departure-planner`, category `info`, kind `tool`, aspect `3/4`, date `2026-12-25`
- tags: ko `설날`, `귀성길`, `설연휴2027`; en `seollal`, `lunar-new-year`, `road-trip`
- title: ko `2027 설날 귀성길 출발 시간 고르기`; en `Seollal 2027 Road Trip Timing Planner`
- desc ko: 2027 설 연휴(2/6~2/9) 귀성·귀경 시간표를 혼잡 가정값 색으로 보여 줘요. 평소 걸리는 시간을 넣고 칸을 누르면 예상 도착 시각이 나와요.
- desc en: See the Seollal 2027 break (Feb 6–9) as a color grid of assumed traffic. Enter your usual drive time, tap a slot, and get an estimated arrival.
- howto ko: 위에서 귀성/귀경을 고르고 평소 소요 시간을 맞추세요. 표에서 날짜×시간대 칸을 누르면 예상 소요 시간과 도착 시각이 나와요. 방향키로 칸을 옮기고 Enter로 고를 수 있어요. '추천 시간' 칩을 누르면 덜 붐빌 것 같은 칸으로 바로 가요.
- howto en: Pick To hometown or Back home, then set your usual drive time. Tap a day × time slot to see the estimated drive and arrival. Arrow keys move between slots and Enter selects. Tap a "Suggested" chip to jump to a slot that is likely quieter.
- about ko: 혼잡도는 명절 고속도로의 일반적인 경향을 바탕으로 만든 가정값이에요. 실제 교통 예보가 아니니 출발 전에 공식 교통 안내를 꼭 확인하세요. 2027년 설날은 2월 7일(일)이고, 2월 9일(화)이 대체공휴일이에요.
- about en: Congestion levels are assumptions based on general holiday-traffic patterns, not a real forecast. Check official traffic updates before you leave. Seollal 2027 falls on Sunday, Feb 7, and Tuesday, Feb 9 is a substitute holiday.

## Pitch

The screen is a night-highway mood: a dark navy background, a thin road of dashed lane lines scrolling slowly at the top, and a small emoji car 🚗 with a 🧧 tag.

1. The user picks a direction: 귀성 (to hometown) or 귀경 (back home).
2. The user sets their usual (non-holiday) drive time with a big stepper, from 1 to 8 hours in 30-minute steps. The default is 4 hours.
3. A 6-day × 8-block heat grid fills in, covering 2/5 (Fri) to 2/10 (Wed) in 3-hour blocks. Each cell shows its assumed congestion level 1–5 as both a color and a number.
4. Tapping a cell shows a result card, for example: "2/6(토) 09시 출발 → 약 8시간 → 2/6(토) 17시쯤 도착" / "Leave Sat 2/6 09:00 → about 8 h → arrive around Sat 2/6 17:00", with a little car driving the length of the bar.
5. Three "추천 시간 / Suggested" chips list the calmest reasonable slots.
6. "텍스트 복사" copies a one-line plan to paste into the family chat.

A D-day badge ("설 연휴까지 D-43") gives the seasonal hook.

## Holiday facts (fixed constants, Korea time)

- The holiday runs 2027-02-06 (Sat) to 2027-02-09 (Tue), 4 days.
  - Seollal itself is 2/7 (Sun).
  - 2/8 (Mon) is a 설 holiday day.
  - 2/9 (Tue) is the substitute holiday, because Seollal falls on a Sunday.
- The grid also shows 2/5 (Fri, a workday evening) and 2/10 (Wed, a workday) for context.
- Research confidence is medium. Before release, the builder confirms the dates against the official 2027 public-holiday notice. If they differ, change only the `DAYS` constant.

## Congestion model (assumed values, must be labeled as such)

Blocks: 0 = 00–03, 1 = 03–06, 2 = 06–09, 3 = 09–12, 4 = 12–15, 5 = 15–18, 6 = 18–21, 7 = 21–24.

The departure time for a cell is the start of its block.

Level multipliers: L1 ×1.0, L2 ×1.25, L3 ×1.6, L4 ×2.0, L5 ×2.5.

귀성 / To hometown:

| Day | b0 | b1 | b2 | b3 | b4 | b5 | b6 | b7 |
|---|---|---|---|---|---|---|---|---|
| 2/5 Fri | 1 | 1 | 1 | 2 | 2 | 3 | 4 | 3 |
| 2/6 Sat | 2 | 2 | 4 | 5 | 5 | 4 | 3 | 2 |
| 2/7 Sun 설날 | 1 | 1 | 3 | 3 | 2 | 2 | 1 | 1 |
| 2/8 Mon | 1 | 1 | 1 | 2 | 2 | 1 | 1 | 1 |
| 2/9 Tue | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 2/10 Wed | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

귀경 / Back home:

| Day | b0 | b1 | b2 | b3 | b4 | b5 | b6 | b7 |
|---|---|---|---|---|---|---|---|---|
| 2/5 Fri | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 2/6 Sat | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 1 |
| 2/7 Sun 설날 | 1 | 1 | 2 | 3 | 5 | 5 | 4 | 3 |
| 2/8 Mon | 2 | 1 | 2 | 4 | 5 | 5 | 4 | 3 |
| 2/9 Tue | 1 | 1 | 2 | 3 | 4 | 4 | 3 | 2 |
| 2/10 Wed | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

Derived values:

- **Estimated drive:** est = base × mult, rounded to the nearest 10 minutes.
- **Arrival:** arrival = departure + est. Use a real `Date` built from (2027, 1, day, block×3) in local time and format it with the weekday. When the arrival falls on the next day, the date changes.
- **Delta:** delta = est − base, shown as "+3시간 30분" / "+3 h 30 min". When the delta is 0, show "평소와 비슷 / about normal".

Suggested slots:

- Candidate windows:
  - 귀성: 2/5 b6 through 2/7 b2 (arrive before morning 차례).
  - 귀경: 2/7 b4 through 2/9 b7.
- Exclude b0 and b1 (late-night driving).
- Sort by level ascending, then by time ascending. Show the first 3, and skip any cell already shown.
- Each chip label is "2/5(금) 21시 · 1단계" / "Fri 2/5 21:00 · L1".

## Flow

The app is a single screen with three stacked regions. It never navigates.

1. **Header**
   - The title and the D-day badge.
     - Before 2/6: "설 연휴까지 D-{n}" / "D-{n} to Seollal break".
     - From 2/6 to 2/9: "지금 설 연휴 중이에요" / "The break is on now".
     - After 2/9: "2027 설 연휴는 끝났어요 (표는 참고용)" / "The 2027 break is over (grid kept for reference)".
   - Compute n from local midnight to local midnight with `Math.round` over days, which is DST-safe.
2. **Controls row**
   - A two-button segmented direction toggle: 🏡 귀성 / 🏙️ 귀경.
   - A base-time stepper: [−] "평소 4시간 00분" [+], 1:00–8:00 in 0:30 steps. Holding a button repeats every 120 ms after a 400 ms delay.
3. **Grid**
   - Columns are days, with headers "2/6 토" and "설날" marked by a 🧧 under 2/7. Rows are blocks, with left labels "00", "03", … "21".
   - Each cell shows its level digit, and its color comes from the palette.
   - The selected cell has a 3 px white ring and a slight scale of 1.06.
   - Holiday columns (2/6–2/9) get a faint gold top strip.
4. **Result card** (below the grid; scrolls internally on short screens)
   - Empty state: "표에서 출발 시간을 눌러 보세요" / "Tap a departure slot in the grid".
   - Selected state:
     - line 1: the departure and arrival times
     - line 2: the estimated drive and the delta
     - a progress bar in which 🚗 drives from left to right over 600 ms
     - the level badge text, for example "3단계 · 붐빔" / "L3 · Busy"
     - for b0/b1 cells, an extra night note
   - The suggested chips sit below.
   - Buttons: [텍스트 복사] [처음으로].
   - A footnote is always visible: "※ 혼잡도는 가정값이에요. 실제 교통 예보가 아니에요" / "* Levels are assumptions, not a real traffic forecast".

## Controls

- **Pointer:**
  - Tap a cell to select it, tap a chip to select its slot, and tap the toggle or stepper.
  - The grid has `touch-action: manipulation`. The page never scrolls; only the result card has `overflow-y:auto` with `touch-action: pan-y`.
- **Keyboard:**
  - Arrow keys move the focus cell, clamped at the grid edges. Enter or Space selects it.
  - D toggles the direction.
  - `-`/`+` (and `_`/`=`) change the base time.
  - 1/2/3 select the matching suggested chip, C copies, and R or Escape resets.
  - `preventDefault` on these keys only.
- **Focus and size:**
  - The grid is a `role="grid"` with roving `tabindex`. Each cell has an `aria-label` such as "2월 6일 토요일 9시 출발, 혼잡 5단계".
  - Cells are at least 36 px. The rows have 8 cells but tap targets still reach 44 px, because cell plus gap fills the column width at 320 px.
  - Header, toggle and stepper buttons are at least 44 px.

## Layout

- The page is `100dvh` with no page scroll and a centered column with a max width of 520 px.
- Vertical split: header 12%, controls 12%, grid at most 46% (square-ish cells, sized as `min((W−56)/6, (H×0.46−24)/8)`), and the result card takes the rest.
- At 320 × 480:
  - The road strip is hidden and the header shrinks to 44 px.
  - The result card shows only lines 1–2 plus the buttons; the chips scroll horizontally inside the card.
  - Day headers shorten to "6토".
- Wide or landscape (width > 760 and width > height): the grid sits on the left and the result card on the right, side by side.
- Recompute on `resize` from state. The selection survives a resize.

## Visual design

- **Palette:**
  - background: a gradient from #101a2e to #1b2a48
  - text #eef2f8, muted text #9aa7bd, accent gold #f2c14e (holiday strip, D-day), selection ring #ffffff
- **Level colors:** L1 #3fb68b, L2 #a5c94a, L3 #f2c14e, L4 #f08a3c, L5 #e0453d. Text on L1–L3 is #10203a and on L4–L5 is #fff. The digit is always shown, so the grid works without color.
- **Level names:**
  - ko: 1 쾌적 / 2 조금 / 3 붐빔 / 4 정체 / 5 주차장
  - en: 1 Clear / 2 Light / 3 Busy / 4 Jammed / 5 Parking lot
- **Road strip:** a canvas with dashed lane lines scrolling at 40 px/s and the 🚗 parked at the center. DPR is capped at 2. It pauses when `document.hidden`.
- **Feedback:**
  - Selecting a cell pops it (scale 1 → 1.12 → 1.06 over 160 ms).
  - Result text crossfades over 150 ms and the car drives along the bar.
  - Changing the base time pulses the number (scale 1.08).
  - Toggling the direction recolors the grid with a 20 ms per-column stagger.
- **prefers-reduced-motion:** no road scrolling, no car drive, no pops; instant updates.
- **Fonts:** system-ui stack, tabular numbers via `font-variant-numeric: tabular-nums`.
- No sound. A tool doesn't need it.

## Share (copy only)

- ko: `🧧 2027 설 {귀성|귀경} 계획: {M/D(요일)} {HH}시 출발 → {M/D(요일)} {HH:MM}쯤 도착 (평소 {base} → 약 {est}, 혼잡 {L}단계 가정) · play.mesisi.net`
- en: `🧧 Seollal 2027 {to hometown|back home}: leave {Ddd M/D} {HH}:00 → arrive ~{Ddd M/D} {HH:MM} (usually {base}, ~{est}, assumed L{L}) · play.mesisi.net`
- Copy uses `navigator.clipboard.writeText`, falling back to a hidden textarea with `execCommand('copy')`.
- The result is a toast. Never use alert. When nothing is selected, the copy button is disabled.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 2027 설날 귀성길 출발 시간 고르기 | Seollal 2027 Road Trip Timing Planner |
| ddayBefore | 설 연휴까지 D-{n} | D-{n} to Seollal break |
| ddayDuring | 지금 설 연휴 중이에요 | The break is on now |
| ddayAfter | 2027 설 연휴는 끝났어요 (표는 참고용) | The 2027 break is over (grid kept for reference) |
| holidayLine | 2/6(토) ~ 2/9(화) 4일 · 설날 2/7(일) · 2/9 대체공휴일 | Feb 6 (Sat) – Feb 9 (Tue), 4 days · Seollal Feb 7 (Sun) · Feb 9 substitute holiday |
| dirDown / dirUp | 🏡 귀성 / 🏙️ 귀경 | 🏡 To hometown / 🏙️ Back home |
| baseLabel | 평소 소요 시간 | Usual drive time |
| baseValue | {h}시간 {mm}분 | {h} h {mm} min |
| seollalTag | 설날 | Seollal |
| weekdays | 일 월 화 수 목 금 토 | Sun Mon Tue Wed Thu Fri Sat |
| emptyHint | 표에서 출발 시간을 눌러 보세요 | Tap a departure slot in the grid |
| resultLine | {dep} 출발 → {arr}쯤 도착 | Leave {dep} → arrive around {arr} |
| durLine | 예상 약 {est} (평소보다 {delta}) | About {est} ({delta} vs usual) |
| deltaSame | 평소와 비슷 | about normal |
| levelNames | 쾌적 / 조금 / 붐빔 / 정체 / 주차장 | Clear / Light / Busy / Jammed / Parking lot |
| levelBadge | {L}단계 · {name} | L{L} · {name} |
| nightNote | 새벽 운전은 졸음에 주의하세요. 2시간마다 쉬어 가세요 | Watch out for drowsiness at night. Take a break every 2 hours. |
| suggested | 덜 붐빌 것 같은 시간 | Likely quieter slots |
| copy / reset | 텍스트 복사 / 처음으로 | Copy text / Reset |
| copied / copyFail | 복사했어요. 가족 단톡방에 붙여 넣어 보세요 / 복사하지 못했어요 | Copied. Paste it into your family chat / Could not copy |
| disclaimer | ※ 혼잡도는 가정값이에요. 실제 교통 예보가 아니니 출발 전 공식 교통 안내를 확인하세요 | * Levels are assumptions, not a real traffic forecast. Check official traffic updates before you leave. |
| legend | 숫자가 클수록 붐빈다고 가정했어요 | Higher number = assumed busier |

## localStorage (in try/catch, prefix `sdp:`)

- `sdp:dir`: "down" or "up", default "down"
- `sdp:base`: the base time in minutes, from 60 to 480 in multiples of 30, default 240. When the stored value is invalid, use the default.
- `sdp:pick`: "{dayIndex},{block}" for the last selection, restored on load. When it is out of range, ignore it.

Store nothing else: no location and no hometown name.

## Edge cases

- **Direction toggle:** keep the selected cell and recompute its result with the new table. Suggested chips recompute too.
- **Base time:** the stepper clamps at 1:00 and 8:00, and the matching button is visually disabled at each limit.
- **Midnight crossing:** the arrival shows the new date. A trip from 2/10 b7 can arrive on 2/11; show that date normally.
- **Rounding:** est is rounded to 10 minutes, and "0분" is dropped (show "8시간" or "8 h").
- **D-day:** use the local date (the item is Korea-focused). On 2/6 the badge already reads "연휴 중".
- **Resize:** reflow from state. Never reset the selection.
- **Hidden page:** stop the road animation loop.
- **Blocked storage:** use defaults and everything still works.
- **Language:** `?lang=en` switches all strings, the weekday names and the date format ("Sat 2/6"). `<html lang>` follows.
- **QA:** if `location.hash === '#demo'`, set dir "down", base 240 and pick (2/6, b3) so the thumbnail shows a filled grid with a result card.

## Must not

- Never present the values as real data or a forecast. The disclaimer must stay visible on every layout, and the word "가정" (assumption) must appear on the result card.
- No network, maps, geolocation or live traffic. No links or URLs other than the plain text "play.mesisi.net" in the copied line.
- No real brands, apps or agencies by name: no navigation-app look-alikes, no highway-operator logos or styling, no train or bus booking talk.
- No fixed routes or city names that imply measured travel times.
- No advice to speed or to drive at night to "beat traffic". Night cells show the drowsiness note and are never suggested.
- No political, regional or family-conflict humor. The tone stays warm and neutral (🧧, 🚗, 🏡).
- No alert, confirm, prompt, window.open or navigation. No sound.
