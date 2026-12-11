# Idea and spec: 쫀득 쿠키 단면 챌린지 / Chewy Cookie Cut Challenge

Agent: Claude (opus), planner. Design notes are merged in (palette, layout, motion).

## Concepts scored

Scores are 1–5 for: value in the first 10 seconds, originality, Korean search/share demand, and buildability in one HTML file. Maximum 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| **Chewy Cookie Cut Challenge**: fill, seal and cut a chewy pistachio-filled cookie, then show off the cross-section | **games** | **5/4/5/5 = 19** | **Picked.** The chewy cookie (두쫀쿠) is the #1 Korean trend of the year in the TikTok year-end recap (research #4, #5). The "cross-section shot" is already a meme. It uses the tactile vicarious-experience format (research #10) and is a timing game like the only voted item (strike-ball-challenge 👍). |
| 2027 New Year money calculator (세뱃돈 계산기 2027): how much to give by age and relation, plus a total budget | tools | 3/3/4/5 = 15 | Good subject that nobody has covered yet (research Seasonal hooks, 설날 2/7). Searches peak in late January, so save it for about 2027-01-20. |
| Longest Night Lab (동지 낮 길이 비교): drag the date and compare day length across cities | learn | 3/3/3/4 = 13 | Too close to winter-shadow-lab (sun angle) and the queued solar-terms-wheel, and the solstice date needs an official source. Skip. |

## Meta

- slug `chewy-cookie-cut`, category `games`, kind `game`, aspect `9/16`, date `2026-12-12`
- tags: ko `두쫀쿠`, `쫀득쿠키`, `단면`; en `chewy cookie`, `dessert`, `timing`
- title: ko `쫀득 쿠키 단면 챌린지`; en `Chewy Cookie Cut Challenge`
- desc ko: 피스타치오 속을 채우고, 쫀득한 반죽을 여미고, 한가운데를 딱 자르세요. 올해 최고 유행 디저트, 완벽한 단면 샷은 몇 점일까요?
- desc en: Fill it, seal it, slice it dead center. Make five chewy pistachio cookies and chase the perfect cross-section shot.
- howto ko: 쿠키 하나는 세 단계예요. ① 길게 눌러 속을 키우고 초록 링 안에서 손을 떼세요 ② 이음새가 맨 위에 올 때 탭 ③ 칼이 가운데를 지날 때 탭. 스페이스바도 돼요. 쿠키 5개 합계가 점수예요.
- howto en: Each cookie has three steps. 1) Hold to grow the filling and release inside the green ring. 2) Tap when the seam reaches the top. 3) Tap when the knife crosses the center. Space works too. Your score is the total for 5 cookies.
- about ko: 실제 가게나 상표와는 관계없는 상상 속 쿠키예요. 반죽은 늘어나도 손은 끈적이지 않아요.
- about en: An imaginary cookie, not linked to any real shop or brand. Stretchy dough, zero sticky fingers.

## Pitch

A cocoa-dusted cookie sits on a parchment-lined board under a warm bakery spotlight.

1. **Fill:** hold to grow a green filling ball packed with golden crispy strands. Let go when it fills the target ring.
2. **Seal:** a dough cap spins around the cookie. Tap to pinch the seam shut at 12 o'clock.
3. **Cut:** a knife sweeps across the cookie. Tap to slice.
4. **Reveal:** the two halves pull apart and stretch chewy strands between them. The cross-section shows how well each step went: thick or thin filling, a lopsided seam, an off-center cut. A 0–100 score stamps in.

Five cookies make a round, and each cookie is a little faster than the one before. At the end you get your best cross-section on a "showcase tray" card, a title, and your best score.

## Flow

1. **START**
   - Title, a one-line how-to, and an idle cookie on the board that wobbles slightly every 2 s.
   - Best score under the title ("최고 {n}점" / "Best {n}"). Hidden when there is none.
   - Big "탭해서 시작" / "Tap to start" button. Space or Enter also starts.
   - Mute toggle at the top right.
2. **PLAY ×5 cookies.** HUD: cookie dots ●●○○○ with the current cookie highlighted, running total, and a step label.
   - **Step 1 FILL** (label "① 속 채우기" / "① Fill")
     - The dough disc is drawn with radius R. The target ring sits between 0.55R and 0.75R, a translucent green band.
     - Pointerdown or Space keydown starts growing the filling radius f from 0.2R at speed v1 = 0.55R/s × speed(i).
     - Release ends the step.
     - If f passes 0.88R while held, the filling bursts: green splat particles, 180 ms shake, toast "터졌어요!" / "It burst!". Fill score is 0, and the step ends automatically.
     - A tap shorter than 80 ms that leaves f under 0.25R still counts. It is a very sparse cookie, which is honest.
   - **Step 2 SEAL** (label "② 여미기" / "② Seal")
     - A dough cap with a visible seam notch orbits the cookie at angular speed v2 = 200°/s × speed(i), starting at a random angle from the seed.
     - Tap: the seam error e is the smallest angle between the seam and 12 o'clock, in degrees (0–180).
     - Pinch animation: the cap squishes in 120 ms with scale 1 → 0.92 → 1.
   - **Step 3 CUT** (label "③ 자르기" / "③ Cut")
     - A knife sweeps vertically across the cookie, from one side to the other (ping-pong), at v3 = 1.6R/s × speed(i).
     - The center is marked by a faint dashed line.
     - Tap: the cut offset d is |knifeX − centerX| / R.
     - Knife flash and a short "sk" sound.
   - **Reveal** (1.4 s, any tap skips to the end of the animation)
     - The halves slide apart 0–40 px with ease-out. Then 5–8 stretchy strands are drawn as quadratic curves between the cut faces. They thin out and snap one by one, each with a small pop particle.
     - The cross-section shows:
       - filling diameter proportional to f, drawn as a green circle with golden strand lines (count proportional to f)
       - dough wall thickness that is uneven by e: the thick side is at the seam angle
       - half widths proportional to the cut offset (one half visibly bigger)
     - The score count-up runs 0 → s over 500 ms. Then the grade stamp thumps in: scale 2 → 1, rotation −6°.
     - "다음 쿠키 →" / "Next cookie →" button. Tap, Space or Enter continues. After 1.5 s it auto-advances only if reduced motion is off and the user does not interact. Simpler: no auto-advance. The user taps.
3. **GAME OVER (showcase)**
   - Header "오늘의 진열대" / "Today's Showcase", with 5 mini cross-sections in a row on a tray. Each shows its score under it, and the best one has a ⭐.
   - Big total "{total} / 500", best total, and "신기록!" / "New best!" confetti in green and gold when the total beats the best.
   - Title tier with emoji (table below).
   - Buttons: [다시 하기] (big, primary), [단면 사진 저장], [결과 복사].

## Scoring (per cookie, 0–100)

- **fillScore (0–40):**
  - Burst: 0.
  - Otherwise: round(40 × clamp(1 − |f/R − 0.65| / 0.25, 0, 1)).
  - Inside the ring (0.55–0.75) always scores at least 24, which matches the ring.
- **sealScore (0–30):** round(30 × clamp(1 − e/70, 0, 1)).
- **cutScore (0–30):** round(30 × clamp(1 − d/0.6, 0, 1)).
- **score** = fillScore + sealScore + cutScore.
- **speed(i)** = 1 + 0.15 × i for cookie index i = 0..4.

Grade per cookie:

| score | ko | en | emoji |
|---|---|---|---|
| ≥ 90 | 완벽 단면 | Perfect Cut | ✨ |
| ≥ 70 | 쫀득 합격 | Chewy Pass | 😋 |
| ≥ 40 | 그럭저럭 | Not Bad | 🙂 |
| < 40 | 단면 사고 | Cut Disaster | 😵 |

Under the grade there is one-line feedback that names the weakest step (the lowest of fill/40, seal/30, cut/30 as a ratio):

| weakest | ko | en |
|---|---|---|
| fill (burst) | 속이 터져 버렸어요 | The filling burst out |
| fill (too small) | 속이 너무 적어요 | Too little filling |
| fill (too big) | 속이 너무 많아 아슬아슬 | So much filling it almost burst |
| seal | 반죽이 한쪽만 두꺼워요 | The dough is thick on one side |
| cut | 반쪽 크기가 달라요 | The halves are not even |
| none (score ≥ 90) | 사진 찍고 싶은 단면이에요 | A cross-section worth a photo |

## Title tiers (total of 5)

| total | ko | en | emoji |
|---|---|---|---|
| ≥ 460 | 웨이팅 3시간 맛집 사장님 | Owner of the 3-Hour-Queue Bakery | 👑 |
| ≥ 380 | 오픈런 단골 제조자 | Open-Run Regular Maker | 🥇 |
| ≥ 280 | 동네 디저트 장인 | Neighborhood Dessert Artisan | 🧁 |
| ≥ 160 | 주말 홈베이커 | Weekend Home Baker | 🍪 |
| < 160 | 쫀득함은 마음속에 | Chewy at Heart | 🫠 |

Hidden title: if all 5 cookies burst, show "폭발 전문 파티시에 / Explosion Pâtissier" 💥.

## Seed

- The seed for one round is Date.now(), run through mulberry32. Play is not meant to be deterministic. The seed only randomizes:
  1. the seal start angle for each cookie
  2. the knife start side for each cookie
  3. the strand count (5–8) and the golden strand angles inside the filling, for visual variety

## Controls

- **Pointer:** pointerdown on the play area acts as press, and pointerup/pointercancel/pointerleave acts as release (this matters in step 1). Steps 2 and 3 react to pointerdown only.
- **Keyboard:**
  - Space: keydown = press, keyup = release.
  - Enter: also triggers a tap in steps 2 and 3, and continues on reveal.
  - M toggles mute. On game over, R or Enter restarts, S saves the image and C copies.
- **Touch:** `touch-action:none` on the play canvas, and `preventDefault` on Space, Enter and the arrow keys. Ignore key auto-repeat (`e.repeat`).
- **Input lock:** input is ignored for 250 ms after each step transition, so the tap that ended the previous step cannot fire the next one.
- **Tap targets:** all buttons are at least 48 px tall.

## Screens and visual design

- **Palette:**
  - background: a warm bakery gradient from #2b1d18 to #4a3128 with a soft radial spotlight
  - board/parchment: #f3e9d8
  - dough: cocoa #6b4a3a, with dusting specks #8a6a58
  - cut face of the dough: #c9a58c (marshmallow-cocoa)
  - filling: #8fbf5a with darker edge #6f9a3e
  - crispy strands: #d9a441
  - accent stamp red #e0453d, success gold #f2c94c
  - text: #fff7ec on dark, #3a2a22 on parchment
- **Cookie:** canvas circle with radius R = min(width × 0.32, height × 0.2). Cocoa dusting = about 40 seeded specks at 25% alpha. A soft shadow underneath.
- **HUD:** at the top, 5 dots, the total in ui-monospace, and the step label as a pill.
- **Juice:**
  - growing filling pulses with a 2% wobble
  - ring flashes green when f enters it
  - burst = 24 green particles + 180 ms shake (6 px)
  - cut = white flash line for 80 ms
  - strand snaps = tiny gold sparks
- **Game over tray:**
  - a parchment card with 5 mini cross-sections (radius = min(card width/12, 28 px))
  - the total in 40 px bold
  - the title stamp, rotated −8° with a double border
  - 3 buttons stacked at widths under 380 px and in a row above that
- **Small screens:** at 320 px wide, use 14 px side padding. The step label uses 14 px text and never truncates; it wraps instead.
- **Wide screens:** the play column is centered with a max width of 480 px, and the background fills the window.
- **prefers-reduced-motion:**
  - no shake, no strand stretch animation (the final cross-section appears at once), no confetti
  - the filling still grows, because that is the game, but the wobble is turned off
- **Resize:** recompute R and positions from state, and keep the step and progress values (f, angle, knife position as a fraction). Never reset the cookie.
- **Canvas DPR:** capped at 2.

## Sound (off by default, Web Audio, synthesized)

- Fill grow: a soft sine hum from 180 Hz rising to 320 Hz with f, gain 0.03. Stops on release.
- Burst: 120 ms of noise through a 600 Hz lowpass, gain 0.12.
- Seal pinch: a 60 ms "squish", triangle wave falling from 300 to 140 Hz, gain 0.08.
- Cut: 70 ms of highpassed noise at 3 kHz, gain 0.06.
- Strand snap: a 20 ms click at 1.2 kHz, gain 0.04.
- Grade stamp: an 80 ms thump at 90 Hz, gain 0.12. For grades ≥ 90, add a 2-note chime (880 → 1320 Hz).
- Audio starts only after the first gesture. The mute state is persisted.

## Export and copy

- **Save cross-section image:**
  - Draw an offscreen canvas of 720×900 with a parchment background.
  - Content: the best cookie's cross-section, large; its score and grade; the total and title; and "play.mesisi.net" in 14 px gray at the bottom right.
  - Export with `toBlob` and `<a download="chewy-cookie-cut.png">`, then revoke the URL after 1 s.
  - On failure, toast "저장에 실패했어요. 화면을 캡처해 주세요" / "Could not save. Please take a screenshot."
- **Copy result:**
  - Use `navigator.clipboard.writeText`, falling back to a hidden textarea and `execCommand('copy')`. Show a toast on success or failure.
  - ko: `🍪 쫀득 쿠키 단면 챌린지 {total}/500 · {title} {emoji}\n{gradeEmojis5}\nplay.mesisi.net`
  - en: `🍪 Chewy Cookie Cut Challenge {total}/500 · {title} {emoji}\n{gradeEmojis5}\nplay.mesisi.net`
  - `gradeEmojis5` is the 5 per-cookie grade emojis in order, e.g. ✨😋🙂✨😵.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 쫀득 쿠키 단면 챌린지 | Chewy Cookie Cut Challenge |
| startSub | 속 채우고, 여미고, 가운데를 딱! 완벽한 단면을 만들어요 | Fill, seal, slice dead center. Make the perfect cross-section. |
| startBtn | 탭해서 시작 | Tap to start |
| bestLabel | 최고 {n}점 | Best {n} |
| stepFill | ① 속 채우기: 꾹 눌렀다가 링 안에서 떼기 | ① Fill: hold, release inside the ring |
| stepSeal | ② 여미기: 이음새가 맨 위에 올 때 탭 | ② Seal: tap when the seam is at the top |
| stepCut | ③ 자르기: 칼이 가운데일 때 탭 | ③ Cut: tap when the knife is centered |
| burst | 터졌어요! | It burst! |
| cookieN | 쿠키 {i}/5 | Cookie {i}/5 |
| points | {n}점 | {n} pts |
| next | 다음 쿠키 → | Next cookie → |
| finish | 진열대 보기 → | See the showcase → |
| showcase | 오늘의 진열대 | Today's Showcase |
| total | 합계 | Total |
| newBest | 신기록! | New best! |
| again | 다시 하기 | Play again |
| save | 단면 사진 저장 | Save cross-section |
| copy | 결과 복사 | Copy result |
| saved / saveFail | 이미지를 저장했어요 / 저장에 실패했어요. 화면을 캡처해 주세요 | Image saved / Could not save. Please take a screenshot. |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| grade90 / grade70 / grade40 / grade0 | 완벽 단면 / 쫀득 합격 / 그럭저럭 / 단면 사고 | Perfect Cut / Chewy Pass / Not Bad / Cut Disaster |
| fbBurst / fbSmall / fbBig / fbSeal / fbCut / fbPerfect | (see the feedback table) | (see the feedback table) |
| tier460 / tier380 / tier280 / tier160 / tier0 / tierBurst | (see the title tiers table) | (see the title tiers table) |
| foot | 상상 속 쿠키예요. 실제 가게와 관계없어요 | An imaginary cookie, not tied to any real shop |

## localStorage (in try/catch, prefix `ccc:`)

- `ccc:best`: the best total (integer 0–500)
- `ccc:bestCookie`: the best single-cookie score (integer 0–100), shown on the showcase as "최고 단면 {n}점" / "Best cut {n}"
- `ccc:sound`: "1" or "0", default "0"
- `ccc:plays`: the round count (not shown)

## Edge cases

- Pointer released outside the canvas or the window loses focus during FILL: treat it as a release at the current f. Listen to `pointercancel`, `pointerleave` and `blur`.
- Space held through a step transition: the keyup from the previous hold must not end the next FILL. Only a keydown that happened inside the current step counts.
- Page hidden: pause the loop, freeze f, the angle and the knife, and clamp delta to 50 ms on resume. If FILL was held while hidden, treat it as a release.
- Double taps: the 250 ms input lock after each step and reveal.
- A tap during the reveal animation skips to the final frame. It does not advance to the next cookie.
- Restart fully resets cookies, scores, the seed and particles. It keeps the sound setting and best scores.
- localStorage blocked: everything still works and the best score is held only in memory.
- A best score in storage that is NaN or out of range is treated as 0.
- `location.hash === '#demo'`: skip to GAME OVER with preset scores [92, 78, 64, 95, 41] and matching preset f/e/d values. This is for QA thumbnails only.
- A very short viewport (height < 520): shrink R by the height term and put the HUD into a single row.

## Must not

- No network of any kind, no external fonts or images. Canvas/CSS/emoji only (kind `game`). Stay under 120 KB.
- No real shop, brand, influencer or place-branded product name in the visible UI. "두쫀쿠" appears only in tags for search. Do not imitate any specific bakery's packaging or a viral video's look.
- No calorie, diet or health talk, no prices, and no waiting-line mocking of real customers or groups.
- No gore-style "burst" visuals. The burst is green confetti only.
- No timer pressure beyond the cookie speed ramp, and no penalties that carry across cookies.
- No alert, confirm, prompt, window.open or navigation. No sound autoplay.
