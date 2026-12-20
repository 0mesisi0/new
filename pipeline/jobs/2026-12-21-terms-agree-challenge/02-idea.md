# Idea and spec: 약관 전체 동의 챌린지 / I Agree! The Terms Challenge

Agent: Claude (Opus 5.5) as planner. Design notes are merged in (palette, layout, motion).

## Concepts scored

Scores are 1–5 for value in the first 10 seconds, originality, Korean search/share demand, and buildability in one HTML file. Maximum 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 동지 긴 밤 촛불 지키기 / Keep the Solstice Candle: tap left or right to shield a candle from gusts until dawn | games | 4/3/3/5 = 15 | The 동지 hook is good, but it overlaps draft-detective (drafts) and the endless-minute night angle. Keep it for later. |
| 국민연금 보험료 인상 계산기 2027 / Pension Contribution Rise 2027 | tools | 3/3/4/3 = 13 | The income cap and rates need verified sources (research confidence is med/low), and minimum-wage-2027 already covers take-home pay. Skip for now. |
| **약관 전체 동의 챌린지 / I Agree! The Terms Challenge** | **weird** | **5/4/4/5 = 18** | **Picked.** It turns the "web page itself is a game" idea (research #2, #9) into a fresh subject: the sign-up terms page everyone has fought with. The joke is instant and relatable, and the time-attack score invites people to share their record. |

Duplicate check: the subject is a sign-up terms/consent page. No existing or queued item covers it. popup-pileup is about pop-up windows and clock-out is about a runaway button, so both have different subjects. The stages are deduction and finding the trick, which is close to the liked strike-ball-challenge (👍 1).

## Meta

- slug `terms-agree-challenge`, category `weird`, kind `game`, aspect `9/16`, date `2026-12-21`
- tags: ko `약관`, `전체동의`; en `terms`, `checkbox`
- title: ko `약관 전체 동의 챌린지`; en `I Agree! The Terms Challenge`
- desc ko: 도망가는 체크박스, 끝없이 늘어나는 약관, 헷갈리는 이중부정까지. 포근포근 이불 클럽에 가입하려면 7개의 함정을 최대한 빨리 통과하세요.
- desc en: A runaway checkbox, terms that keep growing and sneaky double negatives. Beat 7 sign-up traps as fast as you can to join the Cozy Blanket Club.
- howto ko: 각 단계의 함정을 풀고 '다음'으로 넘어가세요. 잘못 누르면 3초가 추가돼요. 숫자키 1~9, Y/N, Enter도 쓸 수 있어요. 기록이 짧을수록 좋아요.
- howto en: Solve each step's trap to move on. A wrong tap adds 3 seconds. Keys 1-9, Y/N and Enter work too. The lower your time, the better.
- about ko: 포근포근 이불 클럽은 가짜 클럽이고, 이 게임은 아무 정보도 받지 않아요. 실제 사이트에서 이런 함정을 만나면 천천히 읽어 보세요.
- about en: The Cozy Blanket Club is made up, and this game never asks for any personal data. If you meet traps like these on a real site, slow down and read.

## Pitch

The screen shows a fake but cute sign-up page for "포근포근 이불 클럽 / Cozy Blanket Club" on a quilted background. To finish signing up, the player beats 7 short traps in a row, each one a familiar sign-up annoyance turned up to eleven:

1. the "agree to all" checkbox runs away
2. the terms box keeps growing as you scroll
3. double-negative consent questions
4. the real "no thanks" link hides under giant upsell buttons
5. a snowman captcha
6. a wobbly "how much do you agree" slider
7. a final confirm whose buttons keep swapping places

The timer counts up, and every wrong tap adds 3 seconds. The result is a membership card showing time, mistakes and a title.

## Flow

1. **START**
   - The club logo 🛏️, the title, a one-line how-to and a big "가입 시작" button.
   - The best time appears if there is one, and a mute toggle sits at the top right.
   - Enter or Space starts.
2. **PLAY: stages 1–7 in fixed order**
   - The HUD has 7 progress dots, a "{n}/7" label, a timer (0.1 s precision) and a mistake count.
   - A cleared stage shows a green ✓ pop (250 ms). The next stage slides in from the right (200 ms).
   - Input is ignored for 200 ms after each stage clear, so a double tap cannot skip anything.
   - A wrong action adds +3 s to the penalty, shows a red "+3초" float and shakes the panel 4 px for 120 ms.
   - If a stage lasts 15 s without being cleared, its hint line fades in under the instruction. There is no penalty for the hint.
3. **RESULT (game over)**
   - A membership card flips in (rotateY 90° → 0, 400 ms). It shows the member number, the final time, the mistake count, the title tier with its emoji and the best time.
   - A "신기록!" badge appears when the run is a new best.
   - Buttons: big [다시 하기] and secondary [결과 복사].

Final time T = elapsed play time + 3 s × mistakes. Elapsed time pauses while the page is hidden.

## Stages

Each stage has a ko/en instruction at 18 px bold above a white "page card" panel.

### 1. Runaway checkbox

- **Instruction:** 전체 동의에 체크하세요 / Check "Agree to all"
- **Setup:** a big checkbox row (☐ 전체 동의 / Agree to all) of at least 56 px sits inside the panel.
- **Mouse:**
  - When the pointer comes within 70 px, the row jumps to a random spot in the panel, at least 120 px from the pointer.
  - It flees at most 4 times. After that it stays put and shows 😮‍💨 "지쳤어요 / I'm tired".
- **Any input** (tap, click, or Space/Enter while focused): the first 2 hits make it hop away with "앗! / Nope!", and the 3rd hit checks it.
  - On touch, flee-on-hover never fires, so the 3-hit rule alone carries the stage.
- **Never a penalty.** The row is clamped inside the panel on resize.
- **Hint:** 계속 누르면 지쳐서 멈춰요 / Keep trying, it gets tired

### 2. Endless terms

- **Instruction:** 약관을 끝까지 읽어 주세요 / Scroll the terms to the end
- **Setup:** a scroll box with `touch-action: pan-y` (the only scrollable region in the whole item) starts with clauses 1–12. The [다 읽었어요 / I've read it] button below it is disabled.
- **Growth:** each time the scroll position comes within 40 px of the bottom, the next 3 clauses append with a small "📎 조항 추가됨 / Clauses added" toast. This happens 3 times, ending at clause 21, and then the button enables.
- **Disabled button:** pressing it shows the toast "아직 다 안 읽으셨어요 / You haven't read it all". There is no penalty.
- **Keys:** the box is focusable, and PageDown, ArrowDown, End and Space scroll it.
- **Hint:** 조항이 늘어나는 건 기분 탓이 아니에요 / The terms really are growing

Clauses:

| # | ko | en |
|---|---|---|
| 1 | 제1조(목적) 이 약관은 이불 속에서 5분만 더 누워 있을 권리를 정합니다. | Art. 1 (Purpose) These terms define your right to five more minutes under the blanket. |
| 2 | 제2조(회원) 회원은 추운 아침마다 이불과 협상할 수 있습니다. | Art. 2 (Members) Members may negotiate with their blanket every cold morning. |
| 3 | 제3조(월요일) 월요일 아침의 이불은 평소보다 두 배 무겁게 느껴질 수 있습니다. | Art. 3 (Mondays) On Monday mornings the blanket may feel twice as heavy. |
| 4 | 제4조(귤) 이불 속 귤 껍질은 회원 본인이 치웁니다. | Art. 4 (Tangerines) Members clean up their own tangerine peels under the blanket. |
| 5 | 제5조(발) 발 한쪽을 이불 밖으로 내놓는 온도 조절은 허용됩니다. | Art. 5 (Feet) Sticking one foot out to cool down is permitted. |
| 6 | 제6조(고양이) 고양이가 이불 위에 앉으면 회원은 움직이지 않을 의무가 있습니다. | Art. 6 (Cats) If a cat sits on the blanket, members must not move. |
| 7 | 제7조(알람) 알람을 다시 끈 횟수는 클럽이 세지 않습니다. | Art. 7 (Alarms) The club does not count how many times you hit snooze. |
| 8 | 제8조(전기장판) 전기장판 온도 다툼은 가위바위보로 정합니다. | Art. 8 (Heated pads) Heated-pad temperature disputes are settled by rock-paper-scissors. |
| 9 | 제9조(이불킥) 지난 일이 떠올라 차는 이불킥은 하루 3회까지 무료입니다. | Art. 9 (Cringe kicks) Up to three embarrassed blanket kicks a day are free. |
| 10 | 제10조(낮잠) 주말 낮잠은 회원의 기본 권리입니다. | Art. 10 (Naps) Weekend naps are a basic member right. |
| 11 | 제11조(외출) 이불 밖으로 나가는 것은 자유지만 추천하지 않습니다. | Art. 11 (Going out) You may leave the blanket, but we don't recommend it. |
| 12 | 제12조(끝) 여기가 끝입니다. 아마도요. | Art. 12 (The end) This is the end. Probably. |
| 13 | 제13조(추가) 방금 생각난 조항을 추가합니다. | Art. 13 (Addendum) Adding a clause we just thought of. |
| 14 | 제14조(베개) 베개는 1인당 최소 1개, 최대 제한 없음. | Art. 14 (Pillows) At least one pillow per member, no upper limit. |
| 15 | 제15조(양말) 자다가 벗겨진 양말 한 짝의 행방은 클럽도 모릅니다. | Art. 15 (Socks) The club doesn't know where that lost sock went either. |
| 16 | 제16조(기분 탓) 조항이 늘어나는 것은 기분 탓입니다. | Art. 16 (Imagination) The terms getting longer is just your imagination. |
| 17 | 제17조(이불 개기) 이불 개기는 선택 사항입니다. | Art. 17 (Making the bed) Folding the blanket is optional. |
| 18 | 제18조(겨울잠) 회원은 겨울잠을 잘 수 없지만 꿈은 꿀 수 있습니다. | Art. 18 (Hibernation) Members can't hibernate, but they can dream about it. |
| 19 | 제19조(진짜 끝) 이제 정말 끝입니다. | Art. 19 (Really the end) Now it's really the end. |
| 20 | 제20조(죄송) 하나만 더 있었습니다. | Art. 20 (Sorry) There was just one more. |
| 21 | 제21조(정말 진짜 끝) 끝까지 읽어 주셔서 고맙습니다. 아래 버튼을 눌러 주세요. | Art. 21 (Truly the end) Thanks for reading to the end. Press the button below. |

### 3. Double negatives

- **Instruction:** 광고 문자를 받지 않도록 답하세요 / Answer so you get NO ads
- **Setup:** a question card with two big buttons, [예 / Yes] and [아니요 / No].
- **Rules:**
  - Draw from the pool at random, with no repeats within a run.
  - The player needs 2 correct answers in total.
  - A wrong answer costs +3 s and draws the next question. The correct count does not reset.
- **Keys:** Y or 1 = Yes, N or 2 = No.
- All questions use positive question forms on purpose, because Korean and English answer negative questions differently.
- **Hint:** "취소", "해제", "철회"가 뜻을 뒤집어요 / "Cancel", "turn off" and "withdraw" flip the meaning

| ko | en | correct |
|---|---|---|
| 마케팅 수신을 거부하시겠습니까? | Do you want to refuse marketing messages? | 예 / Yes |
| 마케팅 수신 거부를 취소하시겠습니까? | Cancel your opt-out from marketing? | 아니요 / No |
| '마케팅 수신 거부'를 해제하시겠습니까? | Turn off "Block marketing"? | 아니요 / No |
| 광고 알림 차단을 유지하시겠습니까? | Keep ad alerts blocked? | 예 / Yes |
| 광고 알림 차단 해제를 취소하시겠습니까? | Cancel unblocking ad alerts? | 예 / Yes |
| 광고 수신 동의를 철회하시겠습니까? | Withdraw your consent to ads? | 예 / Yes |
| 광고 수신 동의 철회를 취소하시겠습니까? | Cancel withdrawing your ad consent? | 아니요 / No |

### 4. Find the real button

- **Instruction:** 기본 회원으로 가입하세요 / Join as a basic member
- **Decoys:** two giant, flashy, wobbling gradient buttons, "🎁 프리미엄 이불 무료 체험 / 🎁 Free Premium Blanket Trial" and "✨ 극세사 등급으로 업그레이드 / ✨ Upgrade to Fleece Tier".
- **Real target:** a small gray text link, "아니요, 기본 회원으로 할게요 / No thanks, basic is fine". Its visual text is 12 px, but its hit area is at least 44 px tall.
- **Layout:** one of 3 layouts is chosen at random (link on top, between the buttons, or at the bottom).
- **Wrong tap:** a decoy costs +3 s and shows the toast "구독할 뻔했어요! / You almost subscribed!".
- **Keys:** Tab cycles focus through the 3 controls with a visible focus ring, and Enter activates.
- **Hint:** 제일 작은 글씨를 찾아보세요 / Look for the smallest text

### 5. Snowman captcha

- **Instruction:** 눈사람이 있는 칸을 모두 고르세요 / Select every square with a snowman
- **Grid:** a 3×3 grid of emoji tiles, at least 64 px each.
  - Targets: ⛄ and ☃️. Each round has 3–4 targets placed at random.
  - Decoys come from 🍙 ⚪ 🧁 🐻‍❄️ 🥚 🍦 🧻.
  - At least one ☃️ and one ⛄ appear each round, which is the trick.
- **Controls:** a tap toggles a tile with a blue border and ✓. [확인 / Verify] checks the selection.
- **Result:** an exact match clears the stage. Anything else costs +3 s, shows the toast "로봇이신가요? 🤖 / Are you a robot? 🤖" and regenerates the grid.
- **Keys:** 1–9 toggle tiles in reading order (top-left = 1), and Enter verifies.
- **Hint:** 눈사람은 두 종류예요 / There are two kinds of snowman

### 6. Wobbly agree slider

- **Instruction:** 동의 정도를 100%로 맞추세요 / Set your agreement to 100%
- **Setup:** a custom slider track (a `role="slider"` element with `aria-valuenow`) and a big % readout.
- **Wobble:**
  - The raw value comes from the pointer x, mapped to 0–110 so dragging past the end is allowed.
  - Effective value = clamp(raw − wobble, 0, 100), where wobble = 4 + 4·sin(t·3.1).
- **Lock:** the player must keep the effective value ≥ 98 for 1.0 s in total. The time is cumulative and does not need to be continuous.
  - A ring fills around the thumb.
  - At 1.0 s the slider locks 🔒, the readout turns green and the stage clears.
- **Keys:** ArrowRight/Left move the raw value ±5, End sets the raw value to 110 and Home sets it to 0.
- **Never a penalty.**
- **Hint:** 끝보다 더 밀어 보세요 / Push past the end

### 7. Swapping confirm

- **Instruction:** 정말 동의하시겠습니까? / Do you really agree?
- **Buttons:** [동의 / Agree] (blue) and [취소 / Cancel] (gray), side by side, each at least 120×56 px.
  - They swap places every 0.7 s with a 120 ms slide.
  - Colors swap too, so color alone is not a clue.
- **Result:** tapping Agree clears the stage. Tapping Cancel costs +3 s and shows the toast "처음부터 다시... 는 아니고 3초 추가! / Start over... just kidding, +3 s!".
- **Keys:** 1 = left button and 2 = right button at that moment.
- **Hint:** 글자를 읽고 누르세요 / Read the label, not the color

## Result card

- **Card:** a CSS card with a quilt-stitch dashed border. It reads "포근포근 이불 클럽 회원증 / Cozy Blanket Club Member Card".
- **Member number:** a random 5-digit "No. {n}".
- **Time:** T in big type ("41.3초" / "41.3 s"). Below it: "실수 {m}회 (+{3m}초)" / "{m} mistakes (+{3m} s)".
- **Title tier and best time.**
- **Flawless badge:** when m = 0, add "🎖️ 실수 0회 무결점 / 🎖️ Zero mistakes".

| T (s) | ko | en | emoji |
|---|---|---|---|
| < 30 | 전설의 동의 장인 | Legendary Agree-er | 🏆 |
| < 45 | 날렵한 체크박스 사냥꾼 | Swift Checkbox Hunter | ⚡ |
| < 70 | 꼼꼼한 이불 회원 | Careful Blanket Member | 🧣 |
| < 100 | 약관을 정독한 사람 | Actually Read the Terms | 📜 |
| ≥ 100 | 이불 밖은 위험해 | Safer Under the Blanket | 🛌 |

**Copy text:**

- ko: `🛏️ 약관 전체 동의 챌린지 {T}초 (실수 {m}회) / 칭호: {title} / play.mesisi.net`
- en: `🛏️ I Agree! Terms Challenge {T}s ({m} mistakes) / Title: {title} / play.mesisi.net`
- Use `navigator.clipboard.writeText`, falling back to a hidden textarea and `execCommand('copy')`. Show a toast on success or failure.

## Controls

- **Pointer:** pointer events everywhere.
  - The play area has `touch-action: none`. The stage-2 scroll box is the only exception, with `pan-y`.
  - `preventDefault` is called on game touches.
  - All tap targets are at least 44 px.
- **Keys:**
  - START: Enter or Space starts.
  - PLAY: the per-stage keys listed above, and Tab/Enter work everywhere.
  - RESULT: R or Enter retries, C copies.
  - M toggles sound on every screen.
- Game keys call `preventDefault`. Focus rings stay visible.

## Visual design

- **Palette:**
  - background quilt: cream #fff7ec with a CSS repeating-linear-gradient diamond stitch in #f1e4cf
  - blanket blue #4a6fa5, coral accent #ff6b5a, ink #2b2d33, gray #9097a3
  - success green #3bb273, penalty red #e0453d
- **Type:** system-ui stack, with `ui-monospace` for the timer.
- **Layout:** a centered column, max-width 480 px. Side padding is 16 px at 320 px wide.
  - The HUD sits on top.
  - The stage panel is a white rounded card (radius 18 px, soft shadow) that fills the remaining height.
  - The page never scrolls.
- **Decoy buttons (stage 4):** a gradient from coral to #ffb347, with a gentle 1.5 s pulse.
- **Juice:** a ✓ pop with 8 small star particles on each clear, a red "+3초" float on penalties, a timer blink on penalties and a card flip on the result.
- **prefers-reduced-motion:**
  - no shake, no pulse and no slide transitions
  - the checkbox teleports without easing
  - the stage-7 swap happens instantly, at a slower 1.0 s interval

## Sound (off by default)

- Click: a 20 ms tick at 1.5 kHz, gain 0.04.
- Wrong: a 120 ms square buzz at 140 Hz, gain 0.06.
- Clear: a two-note sine pair (660 → 880 Hz), 80 ms each.
- Finish: a 4-note arpeggio.
- Web Audio is created on the first gesture. The mute state is persisted.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 약관 전체 동의 챌린지 | I Agree! The Terms Challenge |
| club | 포근포근 이불 클럽 | Cozy Blanket Club |
| startSub | 7개의 가입 함정을 최대한 빨리 통과하세요. 틀리면 +3초! | Beat 7 sign-up traps as fast as you can. Wrong taps cost +3 s! |
| startBtn | 가입 시작 | Start signing up |
| best | 최고 기록 {t}초 | Best {t} s |
| foot | 가짜 클럽이에요. 아무 정보도 받지 않아요 | It's a made-up club. No data is collected |
| stage | {n}/7 단계 | Step {n}/7 |
| mistakes | 실수 {m} | Mistakes {m} |
| penalty | +3초 | +3 s |
| hintLabel | 힌트 | Hint |
| s1 / s1nope / s1tired / agreeAll | 전체 동의에 체크하세요 / 앗! / 지쳤어요 / 전체 동의 | Check "Agree to all" / Nope! / I'm tired / Agree to all |
| s2 / s2btn / s2added / s2notyet | 약관을 끝까지 읽어 주세요 / 다 읽었어요 / 📎 조항 추가됨 / 아직 다 안 읽으셨어요 | Scroll the terms to the end / I've read it / 📎 Clauses added / You haven't read it all |
| s3 / yes / no | 광고 문자를 받지 않도록 답하세요 / 예 / 아니요 | Answer so you get NO ads / Yes / No |
| s3count | 정답 {k}/2 | Correct {k}/2 |
| s4 / s4a / s4b / s4real / s4wrong | 기본 회원으로 가입하세요 / 🎁 프리미엄 이불 무료 체험 / ✨ 극세사 등급으로 업그레이드 / 아니요, 기본 회원으로 할게요 / 구독할 뻔했어요! | Join as a basic member / 🎁 Free Premium Blanket Trial / ✨ Upgrade to Fleece Tier / No thanks, basic is fine / You almost subscribed! |
| s5 / s5btn / s5wrong | 눈사람이 있는 칸을 모두 고르세요 / 확인 / 로봇이신가요? 🤖 | Select every square with a snowman / Verify / Are you a robot? 🤖 |
| s6 / s6locked | 동의 정도를 100%로 맞추세요 / 고정 완료 🔒 | Set your agreement to 100% / Locked 🔒 |
| s7 / agree / cancel / s7wrong | 정말 동의하시겠습니까? / 동의 / 취소 / 처음부터 다시... 는 아니고 3초 추가! | Do you really agree? / Agree / Cancel / Start over... just kidding, +3 s! |
| h1…h7 | (hints exactly as listed in each stage) | (hints exactly as listed in each stage) |
| cardTitle | 포근포근 이불 클럽 회원증 | Cozy Blanket Club Member Card |
| timeVal | {t}초 | {t} s |
| mistakeLine | 실수 {m}회 (+{p}초) | {m} mistakes (+{p} s) |
| newBest | 신기록! | New best! |
| flawless | 🎖️ 실수 0회 무결점 | 🎖️ Zero mistakes |
| again / copy | 다시 하기 / 결과 복사 | Play again / Copy result |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |

## localStorage (in try/catch, prefix `tac:`)

- `tac:best`: the best T in seconds, stored with one decimal
- `tac:sound`: "1" or "0", default "0"
- `tac:plays`: the number of finished runs (not shown in the UI)

## Edge cases

- Restart fully resets all state: timer, penalties, stage index, the question pool, the captcha grid, the slider hold time, the stage-1 flee and hit counters, and the stage-2 appended clauses with their scroll position.
- While the page is hidden, the timer and the stage-7 swap pause, and delta is clamped to 50 ms.
- On resize, re-layout from state. Clamp the stage-1 checkbox inside the panel. Keep stage-2 clauses and the scroll ratio.
- The timer display caps at 999.9. Above that the run still finishes, and the tier is the last one.
- The input lock after a stage clear (200 ms) also blocks queued keypresses.
- On touch devices hover flee never fires, so stage 1 is still 3 taps.
- Stage 5 must never generate a grid with zero targets. The selection is compared as a set.
- If localStorage is blocked, everything still works and the best time is simply not shown.
- If `location.hash === '#demo'`, jump straight to the RESULT with T = 41.3, m = 1 and member No. 02027. This is for QA thumbnails only.

## Must not

- No network of any kind, and no raster images (kind is game, so draw everything with CSS, SVG or emoji).
- **Never ask for real personal data.** There are no inputs for name, email, phone, password or ID. It must not look like a real login or phishing page.
- No real companies, apps, services or logos. Do not imitate any real site's terms, consent screen or captcha look. The captcha is plainly an emoji grid.
- Do not present these traps as good design. The humor is the shared annoyance, and the about line nudges people to read carefully.
- Do not mock bosses, groups, genders, regions or professions.
- No alert, confirm, prompt, window.open or navigation. No sound autoplay.
- No stage may be impossible. Every stage has a guaranteed path to a clear (flee caps, finite clause appends, a cumulative slider hold, a bounded question pool).
