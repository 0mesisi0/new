# Idea and spec: 티켓팅 연습 게임 / Ticketing Practice Game

Agent: Claude (opus), planner. Design notes are merged in (palette, layout, motion).

## Concepts scored

Scores are 1–5 for: value in the first 10 seconds, originality, Korean search/share demand, and buildability in one HTML file. Maximum 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| **티켓팅 연습 게임: 연말 콘서트 예매 (countdown, queue, CAPTCHA, seat grab)** | **games** | **5/3/5/5 = 18** | **Picked.** People search "티켓팅 연습" all year, and searches spike before December concerts. Research #8 says year-end searches are moving toward going out to markets and concerts. The result card with "이선좌" (seat already taken) is made to be shared. Nothing on the existing or queued lists covers this. |
| 사람 인증하기: 말도 안 되는 보안문자 (e.g. "팥이 든 붕어빵 칸을 모두 고르세요") | weird | 5/3/3/4 = 15 | Fits the Webby "Weird" research, but the absurd-CAPTCHA genre is already well known abroad. Keep it for later. Some of its CAPTCHA fun shows up inside the pick anyway. |
| 2027 연말정산 미리 점검 체크리스트 | tools | 3/2/5/3 = 13 | Demand is high, but the subject overlaps `card-deduction-calculator-2026`, `pension-tax-credit-2026` and the queued medical, rent and hometown-donation credits. The 2027 rules aren't confirmed yet either. Skip. |

## Meta

- slug `ticketing-practice`, category `games`, kind `game`, aspect `9/16`, date `2026-11-30`
- tags: ko `티켓팅 연습`, `피켓팅`; en `ticketing practice`, `concert tickets`
- title: ko `티켓팅 연습 게임: 연말 콘서트 예매`; en `Ticketing Practice: Year-End Concert Rush`
- desc ko: 20시 정각 오픈! 예매 버튼 광클, 대기열, 보안문자, 좌석 선택까지 진짜처럼 연습해요. '이미 선택된 좌석입니다'를 뚫고 VIP석을 잡아 보세요.
- desc en: Doors open at 8:00 PM sharp. Practice the whole rush: the click, the queue, the CAPTCHA and the seat grab. Beat "seat already taken" and land a VIP seat.
- howto ko: 서버 시계가 20:00:00이 되는 순간 '예매하기'를 누르세요(Space·Enter도 돼요). 대기열을 기다리고, 보안문자를 순서대로 누른 뒤, 남은 좌석을 골라 '선택 완료'를 누르면 끝! 오픈부터 좌석 확보까지 걸린 시간이 기록돼요.
- howto en: Press "Book now" the moment the server clock hits 20:00:00 (Space or Enter works too). Wait out the queue, tap the CAPTCHA letters in order, then pick a free seat and press "Confirm". Your time from opening to a secured seat is your score.
- about ko: 공연, 밴드, 예매처는 모두 가상이에요. 진짜 예매 사이트와 상관없고 매크로 연습 도구가 아니에요. 새로고침 버튼은 함정입니다.
- about en: The concert, band and box office are all fictional. This has nothing to do with any real ticketing site and is not a macro trainer. The refresh button is a trap.

## Pitch

A fictional year-end concert, "귤껍질 오케스트라 연말 콘서트 / The Tangerine Peel Orchestra Year-End Show", opens booking at 20:00:00.

1. **WAIT:** a big server clock ticks toward 20:00:00 in centiseconds. The button flips from "오픈 전" to a glowing "예매하기" and you smash it.
2. **QUEUE:** your queue number depends on your reaction time. A tempting "새로고침" button sends you to the back of the line.
3. **CAPTCHA:** tap the distorted letters in order on a big on-screen keypad.
4. **SEAT:** a live seat map loses seats to other fans every second, VIP first. Tap a seat and confirm. Sometimes you get the famous "이미 선택된 좌석입니다", and you pick again.
5. **RESULT:** success or sold out, your total time, your seat, an "이선좌" count, a title, your best record, and copy/retry buttons.

One run takes about 15–30 seconds, so "one more try" comes easily.

## Flow

1. **START**
   - Concert poster card (CSS and emoji 🍊🎻), the title and a one-line how-to.
   - Mode toggle: [일반 예매] [피켓팅 모드] (normal/hard). The last choice is remembered.
   - Best record for the selected mode, a big "연습 시작" button and a mute toggle at the top right.
2. **WAIT**
   - The game clock starts at 20:00:00 minus a random 4–7 s (for example "19:59:55.38").
   - It shows HH:MM:SS.cc, digits in monospace at 40–56 px.
   - The button is grey and reads "오픈 전" until 20:00:00.000. Then it turns bright with a pulse glow and the label "예매하기".
   - Early press: the button shakes for 120 ms, the toast "아직 오픈 전이에요!" appears and earlyClicks++. No penalty.
   - Press after opening: reactionMs = gameTime − openTime. Go to QUEUE.
   - No press within 15 s of opening: the toast "벌써 다들 들어갔어요..." and the run carries on. The time keeps counting.
3. **QUEUE**
   - Card shows "예매 대기 중", "나의 대기 순서 N번째", "내 앞에 M명", a progress bar and "예상 대기 약 X초".
   - Queue number = round((base + reactionMs × k) × jitter). Jitter is in [0.85, 1.15].
     - normal: base 150, k 3
     - hard: base 900, k 12
   - Queue duration D = clamp(1.2 + reactionMs / 400, 1.2, 5) s in normal, +1 s in hard. M counts down to 0 over D with an ease-out.
   - Trap: the "↻ 새로고침" button, or F5 / Ctrl+R / Cmd+R (preventDefault).
     - Adds +2,000 to the queue number and +2.5 s to D.
     - Toast: "새로고침하면 순서가 뒤로 밀려요!" refreshCount++.
   - When M reaches 0, go to CAPTCHA.
4. **CAPTCHA**
   - Title "보안문자 입력" and a canvas showing the code.
     - normal: 4 unique letters; hard: 6.
     - Alphabet: `ABCDEFGHJKLMNPRSTUVWXYZ` (no I, O, Q).
     - Each letter is rotated ±20°, offset ±6 px vertically and drawn in a random ink color, with 2 wavy noise lines and about 40 dots.
   - Slots show the typed letters.
   - Keypad: 10 keys (2 rows of 5). They hold the code letters plus decoys, shuffled.
   - Also shown: a "↻ 새 문자" button (new code, no penalty) and a backspace key.
   - Auto-submit when the slots are full.
     - Correct: green flash, go to SEAT.
     - Wrong: slots shake, red flash, the toast "보안문자가 일치하지 않아요", a new code and captchaFails++.
5. **SEAT**
   - A stage bar at the top glows "STAGE". Below it is an 8 × 10 seat grid with an aisle between columns 4 and 5.
     - Columns 1–4 are section A and 5–8 are section B.
     - Rows 1–2 are VIP (purple, 16 seats), rows 3–6 are R (pink, 32) and rows 7–10 are S (teal, 32).
   - Sold seats are dark grey. A legend at the top shows "VIP · R · S · 판매됨" and "잔여 n석".
   - Sold fraction on entry:
     - normal: sold0 = clamp(0.20 + elapsed × 0.05, 0, 0.92)
     - hard: sold0 = clamp(0.40 + elapsed × 0.06, 0, 0.97)
     - elapsed is seconds since opening.
   - Other fans keep taking seats at a rate of 3/s in normal and 6/s in hard, using a Poisson-ish accumulator.
     - They pick by weight: VIP 4, R 2, S 1.
     - A seat that gets taken does a quick grey "pop".
     - The user's selected seat is never taken by the drain.
   - A tap selects a seat: white ring, scale pop and the label "VIP석 A구역 2열 3번" in the bottom bar. Tapping another seat moves the selection.
   - "선택 완료" is enabled only while a seat is selected. Pressing it rolls a seat-taken check:
     - normal: VIP 35%, R 20%, S 10%
     - hard: VIP 60%, R 40%, S 25%
     - Pity rule: after 3 seat-taken results in a row, the next confirm always succeeds.
   - If the seat was taken:
     - An in-page modal card says "이미 선택된 좌석입니다" with a [확인] button. Enter or Space closes it.
     - The seat turns sold, the selection clears and takenCount++.
   - Success goes to RESULT.
   - If remaining seats hit 0 while nothing is selected: the "매진" stamp slams down, then RESULT (fail).
6. **RESULT**
   - **Success:** confetti burst (canvas, about 80 particles, 1.2 s).
     - Ticket stub card: band name, "2026.12.26 (토) 19:00" (fictional show date), the seat label and a barcode drawn on canvas.
     - Big total time "12.48초". Small stats: reaction ms, queue number, CAPTCHA failures, seat-taken count, refreshes.
     - Title badge (see tiers). "최고 기록" for the mode, plus a "NEW!" flash if beaten.
   - **Fail:** a big tilted red "매진 SOLD OUT" stamp, the title "취켓팅을 노려 보세요" and the same stats.
   - Buttons: big [다시 도전], [텍스트 복사] and [모드 변경] (back to START).

## Controls

- **Pointer:** tap or click everything. The seat map uses nearest-free-seat hit testing within 0.8 cell of the pointer, so small cells stay easy to hit on 320 px screens.
- **WAIT:** Space or Enter presses the book button.
- **QUEUE:** F5, Ctrl+R or Cmd+R triggers the refresh trap (preventDefault, no navigation).
- **CAPTCHA:**
  - Typing A–Z fills slots and is case-insensitive. Any letter is accepted, not only keypad letters.
  - Backspace deletes. Tab or "↻" gives a new code.
- **SEAT:**
  - Arrow keys move a focus ring across free seats and skip sold ones. Space selects.
  - Enter confirms. Enter or Space closes the seat-taken modal.
- **RESULT:** R or Enter retries, C copies and Escape goes to START.
- **Global:** M toggles sound.
- **Touch and layout:**
  - All buttons are at least 44 px. Keypad keys are at least 52 px tall.
  - `touch-action:none` on the game root. preventDefault on Space and the arrow keys.
  - A 200 ms input lock after each stage change, so one smash can't skip a screen.

## Scoring and titles

- **Score:** totalMs = game time from opening (20:00:00.000) to a successful confirm. It is shown as seconds with 2 decimals.
- **Best record:** the lowest successful totalMs per mode. A fail never overwrites it.
- **Title on success, first match wins:**

| Rule | ko | en | emoji |
|---|---|---|---|
| VIP and totalMs < 8,000 | 손이 빛보다 빠른 자 | Faster Than Light | ⚡ |
| VIP | VIP석의 주인 | Owner of the VIP Seat | 👑 |
| takenCount ≥ 3 | 이선좌 수집가 | Seat-Taken Collector | 🪑 |
| R | R석도 감사합니다 | Grateful for R Seats | 🙏 |
| S | 보이기만 하면 돼요 | As Long As I Can See | 🔭 |

- **Title on fail:** "취켓팅을 노려 보세요 / Try Again for Cancellations" 🕯️.
- **Extra badges** (small chips, any that apply):
  - earlyClicks ≥ 5: "광클 장인 / Click Maniac"
  - refreshCount ≥ 1: "새로고침의 유혹 / Couldn't Resist Refresh"
  - captchaFails = 0 on hard: "보안문자 달인 / CAPTCHA Ace"
  - reactionMs < 150: "예측 클릭? / Psychic Click?"

## Visual design

- **Palette:**
  - Night concert background: a gradient from #14122b to #2b1d4f with slow floating bokeh dots (about 25 on a background canvas, DPR capped at 2).
  - Accent orange #ff8a3d (tangerine) for primary buttons.
  - Seats: VIP #9b6bff, R #ff6fa8, S #34c6b3, sold #3a3550, selected ring #ffffff.
  - Text #f4f1ff, muted #a9a3c9, error #ff5a5a, success #5be38a.
- **Type:** system-ui stack. The clock and numbers use `ui-monospace, "Courier New", monospace`.
- **Box office frame:** a rounded dark card with the fictional header "하루티켓 / Haru Tickets (연습용)" and a stage-progress strip with 4 dots (대기 · 대기열 · 보안문자 · 좌석). It must not resemble any real ticketing site's layout or colors.
- **Juice:**
  - The book button pulses at opening.
  - Early-press shake.
  - The queue number counts down with a rolling-digit effect.
  - CAPTCHA wrong-answer shake.
  - Seat pop on select; grey shrink-pop when a seat is taken.
  - Stamp thump: scale 2 → 1, rotate −10°, 4 px screen shake for 120 ms.
  - Confetti on success.
- **Layout:**
  - A centered column with a max width of 480 px.
  - Seat cell size = min((width − 32 − aisle) / 8, (available height) / 11).
  - Recompute everything on `resize`. Never scroll.
  - At 320 × 480 the clock shrinks to 36 px and the keypad keeps 2 rows.
- **prefers-reduced-motion:** no confetti, no shake, no pulse, static bokeh. Stage changes use a 150 ms fade instead.

## Sound (off by default)

- Clock tick in the last 5 s: 20 ms at 1.5 kHz, gain 0.04.
- Opening chime: two sines, 660 → 990 Hz, 120 ms each.
- Key or seat tap: a 15 ms click.
- Error buzz: 160 ms square wave at 140 Hz, gain 0.06.
- Success: a 3-note arpeggio (C5 E5 G5).
- Sold-out stamp: an 80 ms sine at 90 Hz with decay.
- Web Audio is created only after the first user gesture. The mute state is persisted.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 티켓팅 연습 게임 | Ticketing Practice |
| concert | 귤껍질 오케스트라 연말 콘서트 | The Tangerine Peel Orchestra Year-End Show |
| showDate | 2026.12.26 (토) 19:00 · 가상 공연 | Sat, Dec 26, 2026, 7:00 PM · fictional show |
| boxOffice | 하루티켓 (연습용) | Haru Tickets (practice) |
| startSub | 20시 정각, 광클부터 좌석까지 한 번에 연습해요 | 8:00 PM sharp: practice everything from the click to the seat |
| modeNormal / modeHard | 일반 예매 / 피켓팅 모드 | Normal / Bloodbath mode |
| bestLabel | 최고 기록 | Best time |
| bestNone | 아직 기록 없음 | No record yet |
| startBtn | 연습 시작 | Start practice |
| serverTime | 서버 시간 | Server time |
| opensAt | 20:00:00 예매 오픈 | Booking opens at 20:00:00 |
| btnClosed | 오픈 전 | Not open yet |
| btnOpen | 예매하기 | Book now |
| tooEarly | 아직 오픈 전이에요! | Not open yet! |
| tooLate | 벌써 다들 들어갔어요... | Everyone's already in... |
| queueTitle | 예매 대기 중 | Waiting in queue |
| queueMine | 나의 대기 순서 {n}번째 | Your place: #{n} |
| queueAhead | 내 앞에 {m}명 | {m} people ahead of you |
| queueEta | 예상 대기 약 {s}초 | About {s} s left |
| queueWarn | 새로고침하면 대기 순서가 뒤로 밀려요 | Refreshing sends you to the back of the line |
| refreshBtn | ↻ 새로고침 | ↻ Refresh |
| refreshTrap | 새로고침하면 순서가 뒤로 밀려요! | Refreshed. Back of the line! |
| captchaTitle | 보안문자 입력 | Enter the security code |
| captchaHint | 그림 속 문자를 순서대로 누르세요 | Tap the letters in order |
| captchaNew | ↻ 새 문자 | ↻ New code |
| captchaWrong | 보안문자가 일치하지 않아요 | The code doesn't match |
| seatTitle | 좌석 선택 | Choose your seat |
| stage | STAGE | STAGE |
| gradeVip / gradeR / gradeS / sold | VIP석 / R석 / S석 / 판매됨 | VIP / R / S / Sold |
| remain | 잔여 {n}석 | {n} seats left |
| seatLabel | {grade} {sec}구역 {row}열 {col}번 | {grade}, Section {sec}, Row {row}, Seat {col} |
| noSeat | 좌석을 골라 주세요 | Pick a seat |
| confirmBtn | 선택 완료 | Confirm |
| taken | 이미 선택된 좌석입니다 | This seat has already been taken |
| ok | 확인 | OK |
| soldOut | 매진 | SOLD OUT |
| success | 예매 성공! | Booked! |
| fail | 아쉽게도 매진됐어요 | Sorry, it's sold out |
| totalTime | 오픈부터 좌석 확보까지 | From opening to seat |
| sec | {t}초 | {t} s |
| statReaction | 반응 속도 {ms}ms | Reaction {ms} ms |
| statQueue | 대기 순서 {n}번째 | Queue #{n} |
| statCaptcha | 보안문자 실패 {n}회 | CAPTCHA misses: {n} |
| statTaken | 이선좌 {n}회 | Seat taken: {n} |
| statRefresh | 새로고침 {n}회 | Refreshes: {n} |
| newBest | 신기록! | NEW BEST! |
| retry | 다시 도전 | Try again |
| copy | 텍스트 복사 | Copy text |
| changeMode | 모드 변경 | Change mode |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| footnote | 공연·밴드·예매처는 모두 가상이에요 | The show, band and box office are fictional |
| shareOk | 🎫 티켓팅 연습 {mode} 성공! {seat} / {t}초 / 이선좌 {n}회 / 칭호: {title} / play.mesisi.net | 🎫 Ticketing practice ({mode}): booked {seat} in {t} s / seat taken ×{n} / title: {title} / play.mesisi.net |
| shareFail | 🎫 티켓팅 연습 {mode} 결과: 매진... / 이선좌 {n}회 / 다음엔 꼭! play.mesisi.net | 🎫 Ticketing practice ({mode}): sold out... / seat taken ×{n} / next time! play.mesisi.net |

The titles and badges are listed in the "Scoring and titles" table.

Copy uses `navigator.clipboard.writeText`, falling back to a hidden textarea with `execCommand('copy')`. A toast shows the result.

## localStorage (in try/catch, prefix `tkp:`)

- `tkp:best:normal`, `tkp:best:hard`: the best successful totalMs (integer)
- `tkp:bestGrade:normal`, `tkp:bestGrade:hard`: the best seat grade ever, "VIP" / "R" / "S"
- `tkp:mode`: "normal" or "hard", default "normal"
- `tkp:sound`: "1" or "0", default "0"
- `tkp:plays`: the run counter (not shown in the UI)

## Edge cases

- **Game time:** all timing (clock, queue, drain, total) uses an accumulated game time.
  - It advances by a delta capped at 50 ms per frame and freezes while `document.hidden`.
  - Switching tabs can't be used to cheat, and it can't wreck a run either.
- **Restart:** fully resets all state, timers, seat map and counters. It keeps the mode, sound and best records.
- **Open threshold:** a press on the exact frame the clock crosses 20:00:00.000 counts as valid.
  - A press within 300 ms before opening counts as early, not valid.
- **Selling out:**
  - If seats run out during the CAPTCHA, remaining hits 0 and SEAT immediately shows the sold-out stamp, then the fail RESULT.
  - If the drain empties the map while the user has a seat selected, that seat is still protected. Confirm then rolls as normal, and a taken result means sold out.
- **Seat map edge cases:**
  - A tap on a sold seat or empty aisle with no free seat within 0.8 cell does nothing.
  - Keyboard focus starts on the first free seat nearest the stage center.
- **Resize:** recomputes the layout and redraws every stage from state. It never resets the queue progress or the seats.
- **Modal:** while the seat-taken modal is open, the drain keeps running (realistic), but the user can't select seats.
- **Blocked localStorage:** everything still works. Only the best records aren't saved.
- **`#demo` (QA thumbnails only):**
  - Jump to SEAT in normal mode with 45% of seats sold by seeded RNG and seat "R석 B구역 3열 6번" selected.
  - Drain paused, poster header visible.
- **Wide desktop:** the column stays at a 480 px max width and the bokeh fills the window.

## Must not

- No network of any kind. No real ticketing site names, logos, colors, layouts or wording beyond the generic "이미 선택된 좌석입니다".
- No real artists, venues, agencies or concert dates. The band and show are fictional, and the show date is marked as fictional.
- Don't present it as macro, bot or auto-click training. No auto-clicker, no "server time sync" with real sites, and no links to real booking.
- Do not mock fans, fandoms or any group. The humor is about the shared panic of ticketing.
- No real money, prices or payment screens. The run ends at seat confirmation.
- No alert, confirm, prompt, window.open, navigation or real page reload. F5 / Ctrl+R are always preventDefault'd.
- No sound autoplay. No raster images (kind is game: canvas, CSS, SVG and emoji only).
- Don't make hard mode impossible. Keep the pity rule, and a quick run (under 300 ms reaction, no CAPTCHA misses) must still find at least a few seats left.
