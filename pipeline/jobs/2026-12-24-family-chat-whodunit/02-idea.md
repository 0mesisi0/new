# Idea and spec: 누가 보냈게? 가족 단톡방 추리 / Who Sent It? Family Chat Logic

## Concepts scored

Each concept is scored 1–5 on: value in the first 10 seconds, originality, Korean search/share demand, and buildability in one HTML file. The maximum is 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 2027 설 귀성 출발 플래너 (Seollal D-day plus a suggested departure time, with 2/6–2/9 and the 2/9 substitute holiday built in) | tools | 4/3/5/3 = 15 | Demand is real, but with no network it can't use real traffic data. Departure advice would be made-up heuristics on a "tool" people trust. It also overlaps with `annual-leave-bridge` and `calendar-2027`. Hold it until the rules are re-checked in mid-January. |
| 산타 대기번호표 발권기 (an absurd waiting ticket: "고객님 앞에 9,834,221명") | weird | 4/4/3/5 = 16 | Cheap and funny, but the joke expires on 12/26. Items in the queue ship weeks later, so it would arrive stale. |
| **누가 보냈게? 가족 단톡방 추리** | **games** | **5/4/4/4 = 17** | **Picked.** The only vote so far went to `strike-ball-challenge` (👍 1 / 👎 0), so we make another deduction game on a new subject. The research points to daily formats like Krillion's "one game every morning". A family group chat is a universal Korean experience and has no holiday expiry date, though it fits well with the 설 and New Year family gatherings. It has a daily puzzle, a streak and a short share line. |

## Meta

- slug `family-chat-whodunit`, category `games`, kind `game`, aspect `9/16`, date `2026-12-24`
- tags: ko `추리퀴즈`, `논리퍼즐`, `단톡방`; en `logic puzzle`, `daily puzzle`, `deduction`
- title: ko `누가 보냈게? 가족 단톡방 추리`; en `Who Sent It? Family Chat Logic`
- desc ko: 가족 단톡방 메시지 다섯 개에서 보낸 사람이 지워졌어요. 단서를 읽고 누가 무엇을 보냈는지 맞혀 보세요. 매일 새 판이 열려요.
- desc en: Five family chat messages lost their senders. Read the clues and work out who sent what. A new puzzle every day.
- howto ko: 아래 가족 얼굴을 누른 뒤 메시지 옆 '?' 칸을 누르면 들어가요(끌어다 놓아도 돼요). 단서를 누르면 줄이 그어져요. 다 채우고 '확인'을 누르면 몇 명 맞았는지 알려 줘요. 틀린 확인 없이 빨리 풀수록 좋아요.
- howto en: Tap a family member, then tap a '?' slot next to a message (dragging works too). Tap a clue to cross it off. When every slot is filled, press Check to see how many are right. Fast and with no wrong checks is best.
- about ko: 매일 자정(한국 시간)에 모두에게 같은 퍼즐이 열려요. 모든 퍼즐은 단서만으로 정답이 딱 하나가 되도록 만들어져요. 등장하는 가족과 메시지는 모두 지어낸 거예요.
- about en: Everyone gets the same puzzle, which unlocks at midnight Korea time. Every puzzle has exactly one answer from the clues alone. All family members and messages are made up.

## Pitch

The screen shows a cozy chat room called "우리 가족 (5)" / "Our Family (5)". There are 5 message bubbles, and every sender avatar is a grey "?".

1. Below the chat sit the family members (할머니, 아빠, 엄마, 삼촌, 누나, 막내, five of them per puzzle) and 5–8 short clues, such as "엄마는 아빠보다 먼저 보냈어요" and "삼촌의 메시지에는 사진이 있어요".
2. The player drags faces onto messages and presses Check. The feedback comes in strike-ball style: "5명 중 3명 맞았어요".
3. On a clear, each avatar pops in one by one with a small 💬 confetti burst. The result shows the time, the number of checks and the streak, plus a copyable share line.

The daily puzzle comes from a seed of the KST date. A practice mode gives unlimited random puzzles at 4, 5 or 6 members.

## Flow

1. **START**
   - Title, a one-line how-to and a daily card:
     - "오늘의 단톡방 #N", where N = KST days since 2026-12-24, plus 1
     - the status: 새 판 / 푸는 중 m:ss / ✅ 2:31 / 👀 정답 확인함
     - 🔥 streak
   - A big primary button: [오늘의 판 풀기] (or [이어 풀기] / [결과 보기] depending on the status).
   - A secondary row: [연습: 쉬움 4명] [보통 5명] [어려움 6명].
   - A mute toggle at the top right.
   - A 3-line how-to panel, collapsed by default after the first visit.
2. **PLAY**
   - Header: back ←, label "#N" or "연습 · 보통", timer m:ss and mute.
   - Chat panel: N rows. Each row has a 48 px avatar slot and a bubble (text plus tag chips such as 📷 ❓ 😀 🍚 ❄️) with a small decorative timestamp.
   - Member tray: N chips, each 52 px tall with an emoji and a name. Placed members look dimmed in the tray.
   - Clue list: it scrolls internally. Tap a clue to toggle its strikethrough.
   - A sticky [확인] button, enabled only when every slot is filled.
   - A [정답 보기] text button appears after the first wrong check. It takes two taps: the first changes its label to "한 번 더 누르면 정답 공개" for 3 s.
3. **CHECK**
   - **Wrong:** the chat panel shakes 6 px for 200 ms and a toast says "5명 중 3명 맞았어요". The checks row gets one 🟨 and play continues. Placements stay as they are, and the game never says which ones are wrong.
   - **Right:** go to CLEAR.
4. **CLEAR** (the game-over screen)
   - Avatars reveal top to bottom at 120 ms each, each with a pop (scale 0 → 1.15 → 1), followed by a 💬✨ confetti burst of about 40 particles.
   - A result card shows:
     - the big time
     - stars: 0 wrong checks ⭐⭐⭐, 1 ⭐⭐, 2 or more ⭐
     - the checks row, for example 🟨🟨🟩
     - best time (practice best per size, or today's result for the daily)
     - 🔥 streak (daily only)
   - Buttons: [결과 복사] and a big [다시 하기]. In the daily, [다시 하기] replays the same puzzle without recording it and reads "다시 풀기 (기록 안 남음)". In practice, it starts a new puzzle of the same size. A small [처음으로] link sits below.
5. **REVEAL**
   - Same as CLEAR, but the slots fill with the solution and nothing pops.
   - The card says "정답을 확인했어요". It has no stars, does not update the best time, and resets the streak to 0 for that date.

## Controls

- **Pointer:**
  - Tap a tray chip to select it (ring highlight), then tap a slot to place it.
  - Tapping a filled slot with nothing selected picks that member up, so it becomes selected and the slot empties.
  - Placing onto an occupied slot swaps: the previous occupant moves to the source slot if there is one, otherwise back to the tray.
  - Drag: press on a chip or a filled avatar and move more than 8 px. A ghost follows the pointer, and dropping on a slot places the member. Dropping anywhere else returns it.
  - Tap a clue to toggle its strikethrough.
- **Keys in play:**
  - ArrowUp/ArrowDown move slot focus (visible ring).
  - 1–6 place tray member #k into the focused slot, then focus moves to the next empty slot.
  - Backspace/Delete clear the focused slot.
  - Enter runs Check when it is enabled.
  - Esc goes back to START, keeping daily progress.
  - M toggles mute.
- **Keys on START:** Enter starts or continues the daily. 4, 5 and 6 start practice.
- **Keys on CLEAR:** Enter or R retries, C copies, Esc goes to START.
- **Touch and layout:**
  - Every target is at least 44 px.
  - The chat and tray area uses `touch-action:none` with `preventDefault` on pointer events.
  - The clue list uses `touch-action:pan-y`.
  - The page itself never scrolls.

## Members

The daily picks 5 of the 6 members using the seed. Easy uses 4 and hard uses all 6. The tray order is fixed in the order below. Never place them in tray order as the solution: the solution comes from a separate shuffle.

| id | ko | en | emoji | color | 은/는 | 이/가 | 와/과 |
|---|---|---|---|---|---|---|---|
| gma | 할머니 | Grandma | 👵 | #b07cf0 | 는 | 가 | 와 |
| dad | 아빠 | Dad | 👨 | #3a86ff | 는 | 가 | 와 |
| mom | 엄마 | Mom | 👩 | #ff6b6b | 는 | 가 | 와 |
| unc | 삼촌 | Uncle | 🧔 | #2a9d8f | 은 | 이 | 과 |
| sis | 누나 | Big Sis | 👧 | #f4a300 | 는 | 가 | 와 |
| kid | 막내 | Youngest | 🧒 | #6fbf2a | 는 | 가 | 와 |

Generate particles with a helper: final consonant = `(code − 0xAC00) % 28 !== 0`. Never hard-code a particle into the strings.

## Messages pool

Tags: `photo` 📷, `q` ❓, `emoji` 😀, `food` 🍚, `weather` ❄️. Photo messages render a small CSS-drawn card (a gradient with an emoji) above the text, never a raster image. Each puzzle draws N distinct messages by seed.

| # | ko | en | tags |
|---|---|---|---|
| 1 | 오늘 저녁 메뉴 (사진: 🍲) | Tonight's dinner (photo: 🍲) | photo, food |
| 2 | 밥은 먹었니? | Did you eat yet? | q, food |
| 3 | 👍 | 👍 | emoji |
| 4 | 눈 온다! 길 미끄러우니 조심 | It's snowing! Roads are slippery, be careful | weather |
| 5 | 창밖에 눈 쌓인 거 봐 (사진: ⛄) | Look at the snow outside (photo: ⛄) | photo, weather |
| 6 | 이번 주말에 다들 와? | Is everyone coming this weekend? | q |
| 7 | ㅋㅋㅋㅋ 😂 | lol 😂 | emoji |
| 8 | 귤 한 박스 샀다, 가져가라 | Bought a box of tangerines, come take some | food |
| 9 | 내일 영하 10도래 🥶 | It'll be −10° tomorrow 🥶 | weather, emoji |
| 10 | 강아지 낮잠 자는 중 (사진: 🐶) | The puppy is napping (photo: 🐶) | photo |
| 11 | 누가 내 충전기 가져갔어? | Who took my charger? | q |
| 12 | 떡국 몇 그릇 먹을 거야? | How many bowls of rice cake soup for you? | q, food |
| 13 | 오늘 바람 엄청 분다 | So windy today | weather |
| 14 | 붕어빵 줄 서는 중 (사진: 🐟) | In line for fish-shaped buns (photo: 🐟) | photo, food |
| 15 | 🙏🙏 | 🙏🙏 | emoji |
| 16 | 우산 챙겼어? | Did you bring an umbrella? | q, weather |
| 17 | 고마워 ❤️ | Thank you ❤️ | emoji |
| 18 | 어릴 때 앨범 찾았다 (사진: 📔) | Found the old childhood album (photo: 📔) | photo |
| 19 | 다음 주 화요일 시간 돼? | Free next Tuesday? | q |
| 20 | 만두 빚을 사람 손? | Who's in for making dumplings? | q, food |
| 21 | 알겠어 | Got it | (none) |
| 22 | 지금 출발! | Leaving now! | (none) |

Decorative timestamps: start at 오후 6:00–8:59 (seeded), with each next message 1–9 minutes later. The en format is "7:04 PM". Timestamps never appear in clues.

## Clue types

The solution is `order[p] = memberId` for positions p = 1..N, where `msg[p]` is the message at position p. Every clue is a pure function `(perm) => bool`.

| type | ko template | en template | notes |
|---|---|---|---|
| before | {A}{은/는} {B}보다 먼저 보냈어요 | {A} sent before {B} | |
| adj | {A}{와/과} {B}{은/는} 바로 이어서 보냈어요 | {A} and {B} sent back to back | either order |
| notAdj | {A}{와/과} {B} 사이에는 누군가 있어요 | Someone sent between {A} and {B} | |
| pos | {k}번째 메시지는 {A}{이/가} 보냈어요 | Message {k} is from {A} | max 2 in easy, max 1 in normal, none in hard |
| notPos | {A}{은/는} {k}번째가 아니에요 | {A} didn't send message {k} | |
| edge | {A}{은/는} 처음도 마지막도 아니에요 | {A} is neither first nor last | only when true |
| first/last | 첫 메시지는 {A}{이/가} 보낸 게 아니에요 / 마지막 메시지는 … | {A} didn't send the first / last message | |
| tag | {A}의 메시지에는 {tagHas} | {A}'s message has {tagEn} | |
| notTag | {A}의 메시지에는 {tagNot} | {A}'s message has no {tagEnBare} | |

Tag phrases:

| tag | tagHas (ko) | tagNot (ko) | tagEn | tagEnBare |
|---|---|---|---|---|
| photo | 사진이 있어요 | 사진이 없어요 | a photo | photo |
| q | 질문이 있어요 | 질문이 없어요 | a question | question |
| emoji | 이모티콘이 있어요 | 이모티콘이 없어요 | an emoji | emoji |
| food | 음식 얘기가 있어요 | 음식 얘기가 없어요 | food talk | food talk |
| weather | 날씨 얘기가 있어요 | 날씨 얘기가 없어요 | weather talk | weather talk |

Each clue card shows the involved avatars as small chips (emoji plus color) before the text, so colorblind players can still read it.

## Puzzle generation (deterministic)

- **PRNG:** mulberry32. The seed is FNV-1a 32-bit of:
  - daily: `"fcw|" + YYYY-MM-DD` (the KST date)
  - practice: `"fcw|p|" + Math.random()`
  - demo: `"fcw|demo"`
- **Size table:**

| mode | N | clue count target | pos allowed |
|---|---|---|---|
| easy | 4 | 4–6 | ≤2 |
| normal / daily | 5 | 5–8 | ≤1 |
| hard | 6 | 6–10 | 0 |

- **Steps**, in this fixed draw order:
  1. Pick the members (a seeded shuffle of the 6, take N and keep them in tray order).
  2. The solution order is a seeded shuffle of those members.
  3. Pick the messages: a seeded shuffle of the pool, take N.
  4. Draw the timestamps.
  5. Build every true clue from the solution and shuffle them.
  6. **Greedy add:** keep `cands` = all N! permutations (at most 720). For each clue in turn, add it only if it shrinks `cands` and respects the pos cap. Stop when `cands.length === 1`.
  7. **Prune:** go through the chosen clues in a seeded order and drop any clue whose removal keeps the answer unique.
  8. If the clue count is outside the target, or uniqueness failed, take the next attempt from the same PRNG stream. Allow up to 60 attempts. After that, accept the best attempt that is still unique (uniqueness is never relaxed).
  9. Display the clues in a seeded order.
- Same date gives the same puzzle on every device. Leave one runnable check in the file: `?selftest` generates 200 seeds per size, asserts each has exactly one solution and the clue count is within target, and logs the result with `console.assert`. It is not shown in the UI.

## Scoring, best and streak

- The timer runs only on PLAY. It pauses when `document.hidden` and while the CLEAR animation runs. It displays m:ss and caps the display at 59:59.
- Score = time. Checks are shown alongside the time: a wrong check adds 🟨, the clear adds 🟩.
- Stars come from the wrong-check count, as in Flow.
- **Practice best** per size: the fastest clear time.
- **Daily:**
  - The result is recorded once per date: the first clear, or a reveal.
  - Retries never overwrite it.
  - Streak +1 if the previous recorded daily (by date) was cleared yesterday (KST), otherwise the streak becomes 1.
  - A reveal sets the streak to 0.
- **KST date:** `new Date(Date.now() + 9*3600e3).toISOString().slice(0,10)`. The puzzle date is fixed when PLAY starts, so play across midnight records under the starting date.

## Layout

- **Portrait** (default), as a column with max-width 480 px, centered:
  - header 52 px
  - chat panel about 42% of the height
  - tray 64 px
  - clue list (flex: 1, internal scroll)
  - sticky Check bar 64 px
- **Wide** (width ≥ 720 and width > 1.1 × height): two columns. Chat and tray go on the left. Clues and the Check bar go on the right.
- **Rows:** at 6 members, row height = clamp(52 px, chatHeight/6, 72 px). Bubble text is 15 px, rising to 16 px at 400 px wide or more. Text wraps and is never truncated.
- **320 px wide:** 12 px side padding, tray chips show the emoji plus a 12 px name, and the clue text is 14 px.

## Visual design

- **Palette:** room background #232a40 → #2e3756 gradient. Chat paper #f6f2ea, bubble #ffffff with a 1 px #e4ddd0 border, ink #25262b, grey #8b8f99, accent (Check button) #ff7a59, success #3bb273, wrong-toast #f4a300.
- **Chat style:** this is our own look. Bubbles are rounded at 14 px with a small tail, and the avatar slot is a dashed circle with a grey "?". A filled slot shows a colored circle with the emoji, plus the name underneath at 11 px.
- **Feedback:**
  - Place: pop at scale 1.2 → 1 over 120 ms.
  - Selected chip: a 3 px accent ring and a 2 px lift.
  - Struck clue: 45% opacity with a strikethrough.
  - Wrong check: shake plus toast.
  - Clear: avatar cascade, confetti, and the timer flashes green.
- **Background:** about 12 soft floating 💬 / ❤️ emoji at 8% opacity, drawn on a canvas behind the column. DPR is capped at 2. It pauses when hidden.
- **CLEAR card:** white with radius 20, a big time at 44 px bold in a monospace stack (`ui-monospace, "Courier New", monospace`), stars at 28 px, the checks row, best time and streak lines, then the buttons.
- **prefers-reduced-motion:** no shake, no confetti, no floating emoji, and avatars appear all at once.

## Sound (off by default, Web Audio after a gesture)

- Select: 20 ms tick at 1.2 kHz, gain 0.03.
- Place: 60 ms sine sweep 500 → 800 Hz, gain 0.06.
- Wrong check: two 90 ms square notes at 220 Hz then 180 Hz, gain 0.05.
- Clear: an arpeggio C5–E5–G5–C6, 90 ms each, triangle wave, gain 0.07.
- The mute setting is persisted.

## Share (copy only)

Use `navigator.clipboard.writeText`, falling back to a hidden textarea and `execCommand('copy')`, and show a toast either way.

- **Daily ko:** `👪 누가 보냈게? #{N}\n⏱ {m:ss} {stars}\n{checksRow}\n🔥 {streak}일 연속\nplay.mesisi.net`
- **Daily en:** `👪 Who Sent It? #{N}\n⏱ {m:ss} {stars}\n{checksRow}\n🔥 {streak}-day streak\nplay.mesisi.net`
- **Practice:** `👪 누가 보냈게? 연습 {size}명 ⏱ {m:ss} {stars}` / `👪 Who Sent It? Practice {size} ⏱ {m:ss} {stars}`, followed by the URL line.
- **Reveal:** `👀` replaces the time and stars, and the streak line is omitted.
- Never include the answer.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 누가 보냈게? | Who Sent It? |
| appSub | 가족 단톡방 추리 | Family Chat Logic |
| startHow | 단서를 읽고 메시지마다 보낸 사람을 맞혀요 | Read the clues and match each message to its sender |
| dailyTitle | 오늘의 단톡방 #{n} | Today's Chat #{n} |
| statusNew | 새 판 | New |
| statusPlaying | 푸는 중 {t} | In progress {t} |
| statusCleared | ✅ {t} | ✅ {t} |
| statusRevealed | 👀 정답 확인함 | 👀 Answer revealed |
| playDaily | 오늘의 판 풀기 | Play today's puzzle |
| continueDaily | 이어 풀기 | Continue |
| viewResult | 결과 보기 | See result |
| practice | 연습 | Practice |
| easy / normal / hard | 쉬움 4명 / 보통 5명 / 어려움 6명 | Easy 4 / Normal 5 / Hard 6 |
| howTitle | 이렇게 해요 | How to play |
| how1 | ① 가족 얼굴을 누르고 '?' 칸을 눌러 넣어요 | ① Tap a face, then tap a '?' slot |
| how2 | ② 단서를 누르면 줄이 그어져요 | ② Tap a clue to cross it off |
| how3 | ③ 다 채우면 '확인'! 몇 명 맞았는지 알려 줘요 | ③ Fill every slot and press Check to see how many are right |
| chatName | 우리 가족 ({n}) | Our Family ({n}) |
| practiceLabel | 연습 · {size} | Practice · {size} |
| clues | 단서 | Clues |
| check | 확인 | Check |
| fillAll | 모든 칸을 채워 주세요 | Fill every slot first |
| wrongToast | {n}명 중 {k}명 맞았어요 | {k} of {n} are right |
| reveal | 정답 보기 | Show answer |
| revealConfirm | 한 번 더 누르면 정답 공개 | Tap again to reveal |
| back | 처음으로 | Home |
| clearTitle | 다 맞혔어요! | Solved! |
| revealTitle | 정답을 확인했어요 | Here's the answer |
| time | 시간 | Time |
| checksLabel | 확인 기록 | Checks |
| best | 최고 기록 | Best |
| todayRecord | 오늘 기록 | Today's record |
| streak | 🔥 {n}일 연속 | 🔥 {n}-day streak |
| copyResult | 결과 복사 | Copy result |
| retry | 다시 하기 | Play again |
| retryDaily | 다시 풀기 (기록 안 남음) | Replay (not recorded) |
| nextPractice | 새 연습 판 | New practice puzzle |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| replayNote | 오늘 기록은 그대로예요 | Today's record stays as it is |
| nextDaily | 다음 판까지 {h}시간 {m}분 | Next puzzle in {h}h {m}m |
| foot | 등장하는 가족과 메시지는 모두 지어낸 거예요 | All family members and messages are made up |
| am / pm | 오전 / 오후 | AM / PM |

Clue templates, member names, tag phrases and message texts are given in the tables above.

## localStorage (in try/catch, prefix `fcw:`)

- `fcw:sound`: "1" or "0", default "0"
- `fcw:howSeen`: "1" after the first PLAY, which collapses the how-to panel
- `fcw:d:{YYYY-MM-DD}`: JSON `{placed:[memberId|null...], elapsed:ms, checks:[k,...], done:null|"clear"|"reveal", time:ms}`. Saved on every placement or check and on `visibilitychange`.
- `fcw:streak`: JSON `{last:"YYYY-MM-DD", n:number}`
- `fcw:best:4`, `fcw:best:5`, `fcw:best:6`: the best practice time in ms
- On START, delete `fcw:d:*` keys older than 14 days.

Never store the solution. It is always regenerated from the date.

## Edge cases

- **Reload mid-daily:** regenerate from the date, restore the placements and elapsed time, and resume the timer.
- **Replay after a recorded daily:** start with empty slots and the timer at 0. Nothing is written to `fcw:d:*` or the streak.
- **Midnight rollover during play:** the puzzle and record stay under the start date. START picks up the new date on its next render.
- **Device clock in the past or future:** use whatever date it gives. No validation is needed.
- **Check with empty slots:** the button is disabled. A press via Enter shows the `fillAll` toast.
- **The same member dragged onto its own slot:** no-op.
- **Resizing mid-drag:** cancel the drag and return the chip.
- **Resizing anywhere else:** recompute the layout from state without resetting it.
- **Hidden page:** pause the timer and the rAF loop, and clamp delta to 50 ms when resuming.
- **localStorage blocked:** everything works. There is no streak or best, and the daily status always shows 새 판.
- **6 members on a 320×480 window:** rows shrink to 52 px and the clue list keeps at least 120 px with internal scroll.
- **Easy mode with 2 pos clues:** generation may make it trivial. That is acceptable for easy.
- **`location.hash === '#demo'`** (for QA thumbnails only): load the `fcw|demo` puzzle at 5 members with the first 3 slots correctly filled and one clue struck, freeze the timer at 0:42 and write nothing to storage.
- **`?lang` missing:** use `navigator.language`. `ko*` gives ko, everything else gives en, and `<html lang>` matches.

## Must not

- No network of any kind, no raster images and no external fonts. Stay under 120 KB.
- Do not imitate any real messenger app: no yellow chat bubbles on a blue-grey background, no app names, logos, emoticon characters or UI chrome look-alikes.
- No real people or names. Family members are roles only.
- Clues stay pure logic. No jokes that stereotype grandparents, parents, uncles, siblings, genders or generations (for example "할머니는 이모티콘을 모른다"). Messages are warm and ordinary.
- Never reveal which slots are wrong. The feedback is only the count.
- Never ship a puzzle with more than one solution, and never relax uniqueness in the fallback.
- No timers that punish (no countdown and no game-over by time), no ads-style nags, no gambling or point purchases.
- No alert, confirm, prompt, window.open or navigation. No sound autoplay.
