# Idea and spec: 세뱃돈 계산기 2027 / New Year Money Planner 2027

## Concepts scored

Each concept is scored 1–5 on four things: value in the first 10 seconds, originality, Korean search/share demand, and buildability in one HTML file. The maximum is 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 겨울 상식 5문제 대결 / Winter Trivia Showdown: 5 quick questions against 99 bot "ghost" players, then a rank out of 100 | games | 3/2/3/4 = 12 | Skipped. Three quiz specs are already queued (`rare-answer-quiz`, `slang-age-quiz`, `daily-spelling-quiz`). A fake regional ranking would also misrepresent real people and could read as mocking regions. |
| 2027 새해 달라지는 것 카드 / What Changes in 2027: swipe cards of rule changes that start on 1/1 | info | 4/2/4/3 = 13 | Skipped. It overlaps `minimum-wage-2027`, which is queued. Most of the figures need official confirmation that comes only in January, so it would go stale quickly. |
| **세뱃돈 계산기 2027 / New Year Money Planner 2027** | **tools** | **5/4/5/5 = 19** | **Picked.** This subject is not covered by any item or queued spec. Searches for "세뱃돈 얼마" and "세뱃돈 계산" rise every January ahead of 설날 (2027-02-07, research item 7). It is useful on the first tap. The banknote breakdown answers a real question: how many new bills to get from the bank. |

The research directions were skipped because each one collides with existing work:

- The minimum wage tool is already queued as `minimum-wage-2027`.
- The pudding poke toy is already a skin in `squishy-squeeze`.
- The trivia idea is covered above.

## Meta

- slug `sebaetdon-calculator-2027`, category `tools`, kind `tool`, aspect `3/4`, date `2026-12-23`
- tags: ko `세뱃돈`, `설날`; en `new-year-money`, `lunar-new-year`
- title: ko `세뱃돈 계산기 2027`; en `New Year Money Planner 2027`
- desc ko: 조카·자녀·부모님 인원과 금액을 고르면 2027 설 세뱃돈 총액, 예산 차액, 은행에서 바꿀 신권 장수까지 한 번에 계산해요.
- desc en: Pick how many kids, nieces, nephews and parents you give to and how much each, and see your 2027 Lunar New Year total, budget gap and the exact bills to withdraw.
- howto ko: 예산을 적고(선택), 받는 사람 줄마다 −/+로 인원을 정하고 금액 칩을 누르세요. 아래 합계가 바로 바뀌어요. 예산을 넘으면 '예산에 맞추기'를 눌러 보세요. '텍스트 복사'로 가족 단톡방에 공유할 수 있어요.
- howto en: Enter a budget if you like. Then, in each row, set the number of people with −/+ and tap an amount chip. The total updates as you go. Over budget? Tap "Fit to budget". Use "Copy text" to share the plan with family.
- about ko: 기본 금액은 예시일 뿐 정해진 시세가 아니에요. 집안 사정에 맞게 바꾸세요. 입력한 내용은 이 기기에만 저장돼요. 2027년 설날은 2월 7일(일)이고, 연휴는 2월 6일~9일(대체공휴일 포함)이에요.
- about en: Default amounts are only examples, not a going rate. Adjust them to your family. Everything stays on this device. Lunar New Year 2027 falls on Sunday, Feb 7, and the holiday runs Feb 6–9, including a substitute holiday.

## Pitch

A warm, tidy planner card on a soft hanji-beige background, decorated with a row of drawn 복주머니 and envelope icons (CSS/SVG).

1. A chip at the top says "설날 D-46". It is computed live.
2. The list starts with six rows, from 미취학 down to 부모님·어른. Each row has a −/+ counter and amount chips.
3. A sticky summary bar shows the total, how much of the budget is left or how far over it is, and the number of envelopes.
4. A details panel lists how many 50,000 / 10,000 / 5,000 / 1,000 bills to withdraw. This is the "신권 몇 장?" answer.
5. "예산에 맞추기" lowers the biggest amounts step by step until the total fits. "되돌리기" undoes it once.
6. "텍스트 복사" produces a neat plan for the family group chat.

## Flow

This is a single screen with no game loop, because it is a tool.

1. **Load**
   - Restore the saved state from localStorage, or use the defaults.
   - If `location.hash === '#demo'`, load the demo state instead (see Edge cases).
2. **Edit**
   - Every change recalculates synchronously and saves, debounced by 300 ms.
3. **Fit**
   - Tapping "예산에 맞추기" runs the fit algorithm.
   - The rows that changed flash yellow for 400 ms.
   - The toast says "예산에 맞게 {n}곳을 줄였어요".
4. **Share**
   - Copy the text, then show a toast.
5. **Reset**
   - The first tap on "초기화" turns the button red, and its label becomes "한 번 더 누르면 초기화".
   - A second tap within 3 s resets. Otherwise the button reverts. This replaces confirm().

## Layout

Use a full-window flex column with `100dvh`. The page never scrolls.

1. **Header (fixed, about 56 px)**
   - Title on the left.
   - D-day chip on the right.
2. **Budget row (fixed)**
   - Label "예산" and a numeric input (`inputmode="numeric"`) with a "원" suffix.
   - Placeholder "예: 300000".
   - Under it, a small "만 원" helper that reformats live, e.g. "30만 원".
3. **Rows list (flex 1, `overflow-y:auto`, `touch-action:pan-y`)**
   - Six preset rows, up to four custom rows, and a "+ 받는 사람 추가" button when fewer than four custom rows exist.
   - Each row is a card containing:
     - Line 1: emoji, label (custom rows get a text input, max 10 chars) and a counter `[−] n명 [+]`. The buttons are at least 44×44 px.
     - Line 2: a horizontal scroll strip of amount chips: 5천 · 1만 · 2만 · 3만 · 5만 · 10만 · 15만 · 20만 · 30만 · 50만 · 직접.
     - "직접" opens an inline numeric input (step 1,000). It replaces the chip strip until it is blurred.
     - Line 3, right-aligned in small gray: "1인 {amount} × {n}명 = {subtotal}".
     - Rows with count 0 are dimmed to 55% opacity but stay editable.
     - Custom rows have a small ✕ delete button.
4. **Summary bar (fixed bottom)**
   - "총 {total}" in 22 px bold, with a "{만 원 form}" sub-label.
   - Budget status:
     - under budget: "예산보다 {diff} 남아요" in green #2f8f5b
     - over budget: "{diff} 초과" in red #d6453d
     - no budget set: hidden
   - "봉투 {n}장".
   - A "▾ 지폐 내역" toggle that expands the details panel upward (max 40% of the height).
   - A button row: [예산에 맞추기] (disabled unless over budget), [텍스트 복사] and [초기화].
   - [되돌리기] replaces [예산에 맞추기] for 8 s after a fit.
5. **Details panel**
   - Four bill lines with simple colored rounded rectangles. Do not imitate real banknote designs:
     - 50,000: #e9b949
     - 10,000: #5aa36a
     - 5,000: #d9803d
     - 1,000: #5b8fd1
   - Each line reads "5만원권 × {n}장".
   - Below the lines:
     - the bill total
     - a checkbox "5만원권 빼고 계산 (아이용 1만원권 위주)"
     - the note "신권 교환은 미리 은행에 문의하세요"

**Palette**

- background #f6efe3
- card #fffaf2
- ink #2b2522
- gray #8b8078
- accent red #c8423a (복주머니)
- gold #e2b54a
- focus ring 3 px #2b6fd6

**Responsive behavior**

- At a width of 320 px, the chip strip scrolls horizontally inside its row, the counter stays on line 1, and the label truncates with an ellipsis.
- Wide screens get a centered column with a max width of 520 px.
- When the window is shorter than 520 px, the details panel opens as an overlay sheet.

**Motion and sound**

- Changing the total pops it (scale 1.08 → 1, 120 ms).
- Fit flashes the changed rows.
- `prefers-reduced-motion` disables the pop and the flash.
- No sound. Skipped because a calculator does not need it.

## Rows (defaults)

All counts default to 0. The amounts are examples only.

| id | emoji | ko | en | default amount |
|---|---|---|---|---|
| preschool | 🧸 | 미취학 아이 | Preschoolers | 10,000 |
| elementary | 🎒 | 초등학생 | Elementary kids | 30,000 |
| middle | 📚 | 중학생 | Middle schoolers | 50,000 |
| high | ✏️ | 고등학생 | High schoolers | 50,000 |
| college | 🎓 | 대학생·취준생 | College / job seekers | 100,000 |
| elders | 🌸 | 부모님·어른 용돈 | Parents & elders | 200,000 |
| custom1..4 | 🧧 | user label, default "받는 사람" | user label, default "Recipient" | 30,000 |

**Limits**

- Count is 0–30 per row.
- The amount is 1,000–1,000,000. Custom input rounds to the nearest 1,000 and clamps silently. When the value changes, show the toast "1,000원 단위로 맞췄어요".
- Budget is 0–100,000,000. An empty budget means no budget.

## Calculations

- subtotal(row) = amount × count
- total = Σ subtotals
- envelopes = Σ counts
- Bill breakdown: compute it per envelope, then multiply by count.
  - Greedy over [50000, 10000, 5000, 1000], skipping 50000 when the "no 5만" box is checked.
  - Every amount is a multiple of 1,000, so the remainder is always 0.
- diff = budget − total.

**Fit to budget**

1. Snapshot the state for undo.
2. Loop while total > budget:
   - Among rows with count > 0 and amount > 5,000, pick the one with the highest amount.
   - On a tie, pick the later row, so 어른 is lowered before 아이.
   - Lower that row to the next smaller value in STEPS = [5000, 10000, 20000, 30000, 50000, 100000, 150000, 200000, 300000, 500000]. A custom amount snaps to the largest step that is smaller than it.
   - `// ponytail: greedy highest-first; per-row min/max limits if users ask`
3. If no row can be lowered and the total is still over budget, stop and show the toast "더 줄일 수 없어요. 인원이나 예산을 확인해 주세요".
4. Count the distinct rows that changed for the toast.

**Formatting**

- ko: "380,000원" plus a sub-label "38만 원". Show 만 units only, and use "38만 5천 원" when there is a remainder of at least 1,000.
- en: "₩380,000".
- Use `Intl.NumberFormat('ko-KR')` in both languages.

**D-day**

- SEOLLAL = 2027-02-07, local date.
- d = whole days from local midnight today to SEOLLAL.
- The chip shows:
  - d > 0: "설날 D-{d}" / "Lunar New Year in {d} days"
  - d = 0: "오늘 설날 🎉" / "Happy Lunar New Year 🎉"
  - d < 0: "2027 설날 지났어요" / "Lunar New Year 2027 has passed"
- Builder: confirm the date against the KASI (한국천문연구원) 월력요항 for 2027. The research rated it med. The new moon falls just after midnight KST on 2/7, so Korea's 설날 is 2/7 even though China's is 2/6.

**Self-check**

- When `location.hash === '#selftest'`, run asserts on:
  - `breakdown(65000)` gives 1·1·1·0
  - with the no-5만 option it gives 0·6·1·0
  - `fit` lowers 어른 200k → 150k first when the budget is 50k short with one elder and one high schooler
  - `fmtMan(385000) === '38만 5천 원'`
- Log `selftest ok` to the console. This is the one runnable check.

## Controls

- **Pointer:** tap everything. Chip strips and the rows list scroll natively.
- **Keyboard:**
  - Tab order follows the visual order: budget input, then each row's label/−/+/chips, then the summary buttons.
  - On a focused counter, ArrowLeft/ArrowRight or −/+ change the count.
  - Enter or Space activates a chip.
  - Escape closes the details panel or the custom amount input.
  - Ctrl/Cmd+Enter copies the text.
- **Touch:** `touch-action:manipulation` on buttons prevents double-tap zoom. Every tap target is at least 44 px.
- **Accessibility:**
  - The total region is `aria-live="polite"`.
  - The counter buttons have aria-labels such as "초등학생 한 명 빼기" / "Remove one elementary kid".
  - The selected chip has `aria-pressed="true"`.

## Share text

ko:
```
🧧 2027 설 세뱃돈 계획
🎒 초등학생 3만 원 × 2명 = 6만 원
🌸 부모님·어른 용돈 20만 원 × 2명 = 40만 원
──────
총 46만 원 (봉투 4장)
예산 50만 원 → 4만 원 남음
지폐: 5만원권 8장 · 1만원권 6장
play.mesisi.net
```

en:
```
🧧 2027 Lunar New Year money plan
🎒 Elementary kids ₩30,000 × 2 = ₩60,000
🌸 Parents & elders ₩200,000 × 2 = ₩400,000
──────
Total ₩460,000 (4 envelopes)
Budget ₩500,000 → ₩40,000 left
Bills: 8 × ₩50,000 · 6 × ₩10,000
play.mesisi.net
```

- Include only rows with count > 0.
- Omit the budget line when no budget is set.
- Copy with `navigator.clipboard.writeText`, falling back to a hidden textarea and `execCommand('copy')`.
- If every count is 0, show the toast "받는 사람을 먼저 추가해 주세요" and copy nothing.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 세뱃돈 계산기 2027 | New Year Money Planner 2027 |
| ddayFuture | 설날 D-{d} | Lunar New Year in {d} days |
| ddayToday | 오늘 설날 🎉 | Happy Lunar New Year 🎉 |
| ddayPast | 2027 설날 지났어요 | Lunar New Year 2027 has passed |
| budget | 예산 | Budget |
| budgetPh | 예: 300000 | e.g. 300000 |
| won | 원 | KRW |
| rowPreschool / rowElementary / rowMiddle / rowHigh / rowCollege / rowElders | 미취학 아이 / 초등학생 / 중학생 / 고등학생 / 대학생·취준생 / 부모님·어른 용돈 | Preschoolers / Elementary kids / Middle schoolers / High schoolers / College / job seekers / Parents & elders |
| rowCustomDefault | 받는 사람 | Recipient |
| addRow | + 받는 사람 추가 | + Add recipient |
| deleteRow (aria) | {label} 줄 삭제 | Delete {label} row |
| people | {n}명 | {n} |
| perPerson | 1인 {a} × {n}명 = {s} | {a} each × {n} = {s} |
| chipCustom | 직접 | Custom |
| customPh | 금액 입력 | Enter amount |
| minus / plus (aria) | {label} 한 명 빼기 / {label} 한 명 더하기 | Remove one from {label} / Add one to {label} |
| total | 총 {t} | Total {t} |
| left | 예산보다 {d} 남아요 | {d} under budget |
| over | {d} 초과 | {d} over budget |
| envelopes | 봉투 {n}장 | {n} envelopes |
| billsToggle | 지폐 내역 | Bill breakdown |
| bill50k / bill10k / bill5k / bill1k | 5만원권 × {n}장 / 1만원권 × {n}장 / 5천원권 × {n}장 / 1천원권 × {n}장 | {n} × ₩50,000 / {n} × ₩10,000 / {n} × ₩5,000 / {n} × ₩1,000 |
| no50k | 5만원권 빼고 계산 (아이용 1만원권 위주) | Skip ₩50,000 bills (smaller bills for kids) |
| bankNote | 신권 교환은 미리 은행에 문의하세요 | Ask your bank ahead if you want crisp new bills |
| fit | 예산에 맞추기 | Fit to budget |
| fitDone | 예산에 맞게 {n}곳을 줄였어요 | Lowered {n} rows to fit the budget |
| fitFail | 더 줄일 수 없어요. 인원이나 예산을 확인해 주세요 | Can't go lower. Check the counts or the budget. |
| undo | 되돌리기 | Undo |
| undone | 되돌렸어요 | Undone |
| copy | 텍스트 복사 | Copy text |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| copyEmpty | 받는 사람을 먼저 추가해 주세요 | Add someone first |
| reset | 초기화 | Reset |
| resetConfirm | 한 번 더 누르면 초기화 | Tap again to reset |
| resetDone | 처음 상태로 돌렸어요 | Back to defaults |
| rounded | 1,000원 단위로 맞췄어요 | Rounded to the nearest ₩1,000 |
| shareHead | 🧧 2027 설 세뱃돈 계획 | 🧧 2027 Lunar New Year money plan |
| shareBudget | 예산 {b} → {d} 남음 / {d} 초과 | Budget {b} → {d} left / {d} over |
| shareBills | 지폐: {list} | Bills: {list} |
| footNote | 기본 금액은 예시예요. 정해진 시세는 없어요 | Default amounts are just examples, not a going rate |

## localStorage (in try/catch, prefix `sbd:`)

- `sbd:state`: JSON `{v:1, budget, no50k, rows:[{id, label?, amount, count}]}`. Custom labels are stored only here, on this device.
- `sbd:open`: "1" or "0", whether the details panel is open.

A missing or invalid state, or a `v` other than 1, loads the defaults silently. When storage is blocked, the tool still works without saving.

## Edge cases

- If every count is 0, the total shows 0원, the envelope count is 0, the bill lines show 0장, Fit is disabled, and Copy shows the empty toast.
- A budget input containing commas, spaces or "원" is reduced to its digits. A pasted value such as "30만" is parsed as 300,000, and "1.5만" as 15,000.
- With an amount of 5,000 and the no-5만 option on, the breakdown is 0·0·1·0. Amounts below 5,000, for example 3,000, give 3 × 1천원권.
- Fit with a budget of 0 lowers everything to 5,000 and then shows the fitFail toast.
- Undo is available only for 8 s and only for the last fit. Any manual edit clears it.
- Deleting a custom row removes it and does not prompt. Up to four custom rows are allowed, and the add button is hidden at the limit.
- Resizing or rotating the device keeps all state. The details panel switches between inline and overlay at a height of 520 px.
- `#demo` sets:
  - budget 500,000
  - 초등학생 2 × 30,000
  - 고등학생 1 × 50,000
  - 부모님·어른 2 × 200,000
  - the details panel open

  This totals 510,000, so the "10,000원 초과" state is visible in the QA thumbnail. The demo state is never written to storage.
- `#selftest` runs the asserts. The UI still renders.
- The `lang` param falls back to `navigator.language`, and `<html lang>` matches. Number formatting stays `ko-KR` for the ₩ amounts in both languages.

## Must not

- No network of any kind: no fetch, no CDN, no fonts, no analytics.
- Do not claim survey averages or a "적정 세뱃돈" going rate, and do not cite statistics. Defaults are labeled as examples.
- Do not draw images that look like real banknotes: no portraits, no patterns, no real colors laid out like actual bills. Use flat labeled chips only.
- No bank names, card or fintech brands, and no 신권 exchange schedules or branch info.
- No guilt or shaming copy about small amounts, no comparisons between relatives, and no jokes about stingy family members.
- No loans, investment or saving advice, and no tax mentions.
- No alert, confirm, prompt, window.open or navigation. Reset uses the double-tap pattern.
- No sound.
