# Idea and spec: 2027 달력 만들기 · 공휴일 달력 / 2027 Calendar Maker · Korean Holidays

Agent: Claude (opus), planner. Design notes are merged in (palette, layout, motion).

## Concepts scored

Each concept is scored 1–5 on: value in the first 10 seconds, originality, Korean search/share demand, and buildability in one HTML file. The maximum is 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 도어락 비밀번호 추리 / Door Lock Code: a deduction game where the door lock beeps and lights the keypad after each guess | games | 4/3/3/5 = 15 | Follows the liked strike-ball style, but it is the same deduction family. Keep it for January. |
| 동지 낮 길이 비교 / Longest Night Day-Length Lab | learn | 3/3/3/4 = 13 | Too close to the sun times in first-sunrise-2027. Skip. |
| **2027 달력 만들기 / 2027 Calendar Maker** | **tools** | **4/3/5/5 = 17** | **Picked.** "2027 달력", "2027 공휴일 달력" and "달력 배경화면" are peak December searches. It ties into the 동지 custom of giving the new year's calendar (동지책력), and it reuses the 2027 holiday table that was already checked in annual-leave-bridge. |

Subject check: annual-leave-bridge is about planning leave days. This item is about the calendar itself: a wallpaper or poster you keep and share. No queued spec is a calendar.

## Meta

- slug `calendar-2027`, category `tools`, kind `tool`, aspect `3/4`, date `2026-12-09`
- tags: ko `2027달력`, `공휴일`, `달력배경화면`; en `calendar-2027`, `korean-holidays`, `wallpaper`
- title: ko `2027 달력 만들기 · 공휴일 달력`; en `2027 Calendar Maker · Korean Holidays`
- desc ko: 2027년 공휴일과 대체공휴일이 표시된 달력을 테마로 꾸미고, 내 기념일 스티커를 붙여 폰 배경화면이나 연간 한 장 이미지로 저장하세요.
- desc en: A 2027 calendar with every Korean public and substitute holiday. Pick a theme, add your own date stickers, and save it as a phone wallpaper or a one-page year poster.
- howto ko: ◀ ▶ 또는 좌우로 밀어서 달을 넘기세요. 날짜를 누르면 스티커와 짧은 메모를 붙일 수 있어요. '저장'에서 이번 달 이미지, 폰 배경화면, 연간 한 장 중에 고르세요. 키보드는 ←/→ 달 이동, Y 연간 보기, S 저장이에요.
- howto en: Use ◀ ▶ or swipe to change months. Tap a date to add a sticker and a short note. Under Save, pick this month, a phone wallpaper or the whole year on one page. Keys: ←/→ change month, Y year view, S save.
- about ko: 옛날에는 동지에 새해 달력(책력)을 선물했대요. 공휴일은 2027년 월력요항 기준이고, 임시공휴일은 들어 있지 않아요. 붙인 스티커와 메모는 이 기기에만 저장돼요.
- about en: In old Korea, people gave each other next year's calendar on the winter solstice. Holidays follow the official 2027 almanac; one-off temporary holidays are not included. Your stickers and notes stay on this device.

## Pitch

A clean, pretty 2027 month grid fills the screen right away, with red holidays and a fluffy 정미년 sheep doodle in the corner.

1. In the first second the user sees 2027 January with 신정 in red. A strip under the grid says "2027 공휴일 평일 15일 · 3일 이상 연휴 10번".
2. Swiping through the months shows each holiday name and the substitute holidays (대체공휴일), clearly tagged.
3. Tapping a date adds a sticker (🎂 ❤️ ⭐ ✈️ …) with an optional note of up to 8 characters.
4. Save exports a PNG: a 1080×1920 phone wallpaper (calendar in the lower 60%, so the lock-screen clock stays clear), a month image or a one-page year poster.

## Flow

1. **MONTH (home)**
   - Top bar: "2027" in big type, the month name, ◀ ▶ buttons, a year-view toggle 📅, theme 🎨, settings ⚙️ and a Save button.
   - Opening month: today's month if today is in 2027, otherwise January 2027.
   - The grid always has 6 rows, so the layout never jumps between months.
   - Each cell shows the day number, a holiday name (one line, ellipsis) and the sticker emoji if there is one.
   - Under the grid is a holiday list for this month: "2/6(토)–2/8(월) 설날 연휴", "2/9(화) 대체공휴일(설날)".
   - Above it is a chip such as "이번 달 쉬는 날 11일" (weekends plus holidays) / "Days off this month: 11".
2. **YEAR view**
   - 12 mini months in a 3×4 grid (portrait) or 4×3 (landscape), with holidays in red and stickers shown as dots.
   - Tapping a month opens it in MONTH view.
   - The summary strip shows weekday holidays and long weekends of 3 days or more, as a list of tappable chips, e.g. "10/9–10/11 · 3일".
3. **STICKER sheet** (a bottom sheet over MONTH)
   - Opens when a date is tapped.
   - Header: "3월 14일 (일)" / "Sun, Mar 14", plus the holiday name if any.
   - 12 sticker buttons: 🎂 ❤️ ⭐ ✈️ 🎉 📌 💊 🐑 🎁 💰 📚 🏃.
   - A note input (maxlength 8), plus [삭제] [완료].
   - Tapping the same sticker again clears it. Enter or 완료 closes. Esc closes without changes.
4. **THEME sheet**
   - Theme cards: 눈 내린 아침, 양털 크림, 팥죽 동지, 겨울 밤하늘.
   - Week-start toggle: 일요일 or 월요일 시작.
   - Toggle "토요일 파란색" (on by default).
5. **SAVE sheet**
   - Three big options, each with a small live preview: [폰 배경화면 1080×1920] [이번 달 1600×1200] [연간 한 장 1600×2260].
   - The image renders on an offscreen canvas and downloads, then a toast appears.

## Controls

- **Pointer:**
  - Tap everything.
  - A horizontal swipe on the grid (|dx| > 50 px and |dx| > |dy|) changes the month.
  - The grid has `touch-action: pan-y`.
- **Keys:**
  - ←/→ or PageUp/PageDown change the month; Home goes to January and End to December.
  - Y toggles the year view, T opens the theme sheet and S opens the save sheet.
  - Esc closes any sheet.
  - On the grid, arrow keys with Shift move a focus ring between days and Enter opens the sticker sheet.
- **Size:** every tap target is at least 44 px. Grid cells are at least 44 px tall even at 320×480; there the holiday name is replaced by a red dot.
- **Bounds:** month navigation stops at Jan and Dec 2027. The disabled arrow is grayed out and a press makes it shake 4 px.

## Holiday data (2027)

Copy the table from `play/items/annual-leave-bridge/index.html` (2027 part). It is already checked against the 2027 월력요항 (KASA notice).

| date | ko | en | type |
|---|---|---|---|
| 01-01 | 신정 | New Year's Day | holiday |
| 02-06 | 설날 연휴 | Seollal holiday | holiday |
| 02-07 | 설날 | Seollal | holiday |
| 02-08 | 설날 연휴 | Seollal holiday | holiday |
| 02-09 | 대체공휴일(설날) | Substitute holiday (Seollal) | substitute |
| 03-01 | 삼일절 | Independence Movement Day | holiday |
| 05-01 | 노동절 | Labor Day | holiday |
| 05-03 | 대체공휴일(노동절) | Substitute holiday (Labor Day) | substitute |
| 05-05 | 어린이날 | Children's Day | holiday |
| 05-13 | 부처님오신날 | Buddha's Birthday | holiday |
| 06-06 | 현충일 | Memorial Day | holiday |
| 07-17 | 제헌절 | Constitution Day | holiday |
| 07-19 | 대체공휴일(제헌절) | Substitute holiday (Constitution Day) | substitute |
| 08-15 | 광복절 | Liberation Day | holiday |
| 08-16 | 대체공휴일(광복절) | Substitute holiday (Liberation Day) | substitute |
| 09-14 | 추석 연휴 | Chuseok holiday | holiday |
| 09-15 | 추석 | Chuseok | holiday |
| 09-16 | 추석 연휴 | Chuseok holiday | holiday |
| 10-03 | 개천절 | National Foundation Day | holiday |
| 10-04 | 대체공휴일(개천절) | Substitute holiday (Foundation Day) | substitute |
| 10-09 | 한글날 | Hangul Day | holiday |
| 10-11 | 대체공휴일(한글날) | Substitute holiday (Hangul Day) | substitute |
| 12-25 | 성탄절 | Christmas Day | holiday |
| 12-27 | 대체공휴일(성탄절) | Substitute holiday (Christmas) | substitute |

Display rules:

- Holidays and Sundays are red.
- Substitute holidays are red, with a small "대체" / "sub" tag.
- Saturdays are blue when the toggle is on.

The summary is always computed at runtime from this table, never hard-coded. The expected values below are for the self-check:

- weekday holidays = 15
- runs of 3 or more consecutive days off (weekends plus holidays) = 10:
  - 1/1–1/3, 2/6–2/9 (4 days), 2/27–3/1, 5/1–5/3, 7/17–7/19
  - 8/14–8/16, 9/14–9/16, 10/2–10/4, 10/9–10/11, 12/25–12/27

Not shown: 24 solar terms, lunar dates and temporary holidays (임시공휴일). Their data is not verified, and solar-terms-wheel is queued. A small footnote says "임시공휴일은 발표되면 직접 스티커로 붙여 주세요" / "Add any one-off holiday yourself with a sticker".

## Themes

| key | ko | en | bg | ink | holiday | sat | accent / doodle |
|---|---|---|---|---|---|---|---|
| snow | 눈 내린 아침 | Snowy Morning | #f6f8fc | #1f2a44 | #e0453d | #2f6fdb | light blue snow dots |
| wool | 양털 크림 | Sheep Wool | #fbf5ea | #4a3b2c | #d2492f | #3d6fb8 | cloud sheep (circles + face) |
| redbean | 팥죽 동지 | Solstice Red Bean | #fff7f2 | #3b2320 | #b8322a | #3c64a8 | small round rice-ball dots |
| night | 겨울 밤하늘 | Winter Night | #141b2e | #e8ecf6 | #ff6b6b | #7aa7ff | twinkling stars |

- Default theme: `wool`. Its sheep doodle is drawn with canvas circles and is original; it does not look like any known character.
- Each theme draws its doodle in the top-right of the month view and in every export.
- Theme switch: a 200 ms cross-fade of CSS variables.

## Export images

Rendering:

- Everything is drawn on an offscreen canvas at the exact pixel size; DPR does not matter.
- Font: system-ui. Numbers are drawn with `font-variant-numeric: tabular-nums` where it is supported; otherwise each number is centered in its cell. Never rely on monospace alignment.
- Export with `toBlob` and `<a download>`, then revoke the URL after 1 s.

File names:

- `calendar-2027-MM-wallpaper.png`
- `calendar-2027-MM.png`
- `calendar-2027-year.png`

Layouts:

- **Wallpaper 1080×1920:**
  - The top 40% holds only the theme background and doodle, so the lock-screen clock area stays empty.
  - The month grid is in the lower 60%, with a holiday list of up to 4 lines under it.
  - Footer "play.mesisi.net" at 24 px, 50% alpha.
- **Month 1600×1200:**
  - Big month title on the left, then the grid.
  - Holiday names and stickers are inside the cells; sticker notes are under the emoji, 1 line.
- **Year 1600×2260:**
  - "2027 정미년" / "2027 · Year of the Sheep" header and 12 mini months in a 3×4 grid.
  - Holiday digits are red, and sticker days have a colored dot.
  - Footer with the long-weekend summary line.
- **On failure:** show the toast "저장에 실패했어요. 화면을 캡처해 주세요" / "Could not save. Please take a screenshot."

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 2027 달력 만들기 | 2027 Calendar Maker |
| yearLabel | 2027 정미년 | 2027 · Year of the Sheep |
| months | 1월 … 12월 | January … December |
| weekdays | 일 월 화 수 목 금 토 | Sun Mon Tue Wed Thu Fri Sat |
| prev / next | 이전 달 / 다음 달 | Previous month / Next month |
| yearView / monthView | 연간 보기 / 월간 보기 | Year view / Month view |
| offDays | 이번 달 쉬는 날 {n}일 | Days off this month: {n} |
| summary | 2027 공휴일 평일 {a}일 · 3일 이상 연휴 {b}번 | 2027: {a} weekday holidays · {b} breaks of 3+ days |
| runChip | {from}–{to} · {n}일 | {from}–{to} · {n} days |
| subTag | 대체 | sub |
| noHoliday | 이번 달은 공휴일이 없어요. 스티커로 나만의 휴일을 만들어 보세요 | No public holidays this month. Make your own with a sticker. |
| stickerTitle | {m}월 {d}일 ({w}) | {w}, {mon} {d} |
| notePh | 메모 (8자까지) | Note (up to 8 chars) |
| del / done | 삭제 / 완료 | Remove / Done |
| theme | 테마 | Theme |
| weekStart | 주 시작 | Week starts on |
| sun / mon | 일요일 / 월요일 | Sunday / Monday |
| satBlue | 토요일 파란색 | Saturdays in blue |
| save | 저장 | Save |
| saveWall / saveMonth / saveYear | 폰 배경화면 / 이번 달 이미지 / 연간 한 장 | Phone wallpaper / This month / Whole year |
| saved / saveFail | 이미지를 저장했어요 / 저장에 실패했어요. 화면을 캡처해 주세요 | Image saved / Could not save. Please take a screenshot. |
| tempNote | 임시공휴일은 발표되면 직접 스티커로 붙여 주세요 | Add any one-off holiday yourself with a sticker. |
| dataNote | 공휴일은 2027년 월력요항 기준이에요 | Holidays follow the official 2027 almanac. |
| privacy | 스티커와 메모는 이 기기에만 저장돼요 | Stickers and notes stay on this device. |
| clearAll | 스티커 모두 지우기 | Clear all stickers |
| clearAsk / clearYes | 한 번 더 누르면 모두 지워져요 / 모두 지웠어요 | Tap again to clear all / All cleared |

Holiday names come from the data table.

## localStorage (in try/catch, prefix `cal27:`)

- `cal27:theme`: `snow` | `wool` | `redbean` | `night`, default `wool`
- `cal27:week`: `0` (Sunday) or `1` (Monday), default `0`
- `cal27:sat`: `1` or `0`, default `1`
- `cal27:marks`: JSON `{"2027-03-14":{"e":"🎂","t":"엄마 생신"}}`
  - At most 120 entries; beyond that, show the toast "스티커는 120개까지예요" / "Up to 120 stickers".
  - Validate on load: the key must match `^2027-\d\d-\d\d$`, `e` must be one of the 12 stickers, and `t` is cut to 8 characters. Drop anything else.

## Edge cases

- **Opening month:** if today is not in 2027 (for example December 2026), open January 2027. There is no "today" ring then.
- **Monday start:** the grid shifts and Sunday moves to the last column. Holiday and weekend colors stay with the real weekday.
- **Note text:** `maxlength=8`, counted with `[...str]` so emoji are not split. Render it with `textContent` only, never `innerHTML`.
- **Small screens (320×480):** holiday names become dots and the month holiday list scrolls inside its own box. The page itself never scrolls.
- **Wide or landscape screens:** the grid sits on the left and the holiday list and summary on the right, with a max total width of 960 px.
- **Clear all:** two-tap confirm within 3 s, no dialog.
- **Blocked localStorage:** everything still works; stickers just do not persist.
- **Language:** `?lang=en` gives English month and weekday names and dates in the M/D format. Holiday names come from the en column. `<html lang>` matches.
- **QA demo:** `#demo` opens February 2027 in the `wool` theme with demo stickers on 02-14 ❤️ "발렌타인" and 02-20 🎂 "생일". The demo stickers are not saved to storage.
- **Self-check** (console.assert on load):
  - weekday holidays === 15
  - runs ≥3 === 10, and the 2/6–2/9 run is 4 days long
  - 2027-01-01 is a Friday
  - every month grid has 42 cells

## Must not

- No network, no external fonts, no CDN.
- No lunar-date or solar-term data, no temporary-holiday guesses and no claims about 2028.
- Do not copy the look of a real planner brand, portal calendar or government almanac page. No logos, no trademarks.
- No real people, and no zodiac fortune text. The sheep is decoration only.
- No `alert`, `confirm`, `prompt`, `window.open`, `window.print` or navigation. No sound at all.
- Never send or store stickers or notes anywhere except `cal27:marks`.
