# Idea and spec: 새벽 3시 서버 당직 / 3 AM On-Call

## Concepts scored

Each concept is scored 1–5 on four things: value in the first 10 seconds, originality, Korean search/share demand, and how buildable it is as one HTML file. The maximum is 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 연말정산 D-day 체크리스트 (research direction) | info | 3/2/5/5 = 15 | Rejected. Same subject (연말정산) as the queued `card-deduction-calculator-2026`, `medical-expense-tax-credit-2026`, `monthly-rent-tax-credit-2026` and `hometown-donation-tax-credit-2026`. |
| 2027 달력 만들기: a printable monthly calendar with holidays and a custom cover line | tools | 4/3/5/4 = 16 | Keep for mid-December, when "2027 달력" searches peak. It also sits close to `annual-leave-bridge`, so its angle should stay "print/save a calendar", not "plan leave". |
| **새벽 3시 서버 당직 / 3 AM On-Call** | **games** | **5/4/3/5 = 17** | **Picked.** The subject (a night on-call shift watching servers) is new to the site. It is office-life humor that works in the first second: alerts pop up, you tap the matching fix. It takes the "incident response as a game" trend (research #4) and makes it a one-thumb arcade game with cute server characters. |

## Meta

- slug `three-am-on-call`, category `games`, kind `game`, aspect `9/16`, date `2026-11-29`
- tags: ko `서버`, `당직`, `장애대응`; en `on-call`, `server`, `incident`
- title: ko `새벽 3시 서버 당직`; en `3 AM On-Call`
- desc ko: 새벽 3시, 서버들이 하나씩 비명을 질러요. 과열엔 쿨링, 디스크엔 정리, 먹통엔 재시작! 아침 7시 교대까지 서버 여섯 대를 지켜 보세요.
- desc en: It's 3 AM and the servers start screaming one by one. Cool the hot ones, clean the full ones, restart the frozen ones, and hold on until the 7 AM shift.
- howto ko: 아래 도구(❄️ 쿨링, 🧹 정리, 🔄 재시작)를 고른 뒤, 알림이 뜬 서버를 누르세요. 알림 아이콘과 같은 도구라야 고쳐져요. 📢 테스트 알림은 건드리지 말고 그냥 두세요. 서버가 세 번 다운되면 끝이에요. 키보드: 1~3 도구, Q W E A S D 서버.
- howto en: Pick a tool at the bottom (❄️ Cool, 🧹 Clean, 🔄 Restart), then tap the server with the matching alert. Leave 📢 test alerts alone. Three server crashes and the night is over. Keys: 1-3 for tools, Q W E A S D for servers.
- about ko: 모든 서버와 알림은 지어낸 거예요. 실제 회사나 서비스와 관계없어요. 오늘 밤 당직 서는 모든 분께 조용한 밤이 오길.
- about en: All servers and alerts are made up and have nothing to do with any real company or service. Wishing every real on-call person a quiet night.

## Pitch

A dark server room at night. A small window shows the moon, and a wall clock reads 03:00. Six chubby server racks with LED "faces" hum quietly in a grid.

1. An alert balloon pops over one server (🔥, 💾 or 🐢) with a shrinking timer ring, and the server's face turns worried.
2. The player picks the matching tool from three big buttons at the bottom and taps the server. It goes *ding*, the face smiles and +100 floats up.
3. Alerts come faster and overlap. Fake 📢 "test alerts" teach restraint: the right move is to do nothing.
4. The clock runs from 03:00 to 07:00 in 120 seconds. Reaching 07:00 wins ("아침 교대 도착!"). Three crashes before that ends the run with an incident-report game-over card.

One run takes 2 minutes or less, and it is easy to retry.

## Flow

1. **START**
   - Title, a one-line how-to, and the three tool icons shown with their matching alert icons (🔥→❄️, 💾→🧹, 🐢→🔄, 📢→✋).
   - Best score, a big "당직 시작" button, and "탭해서 시작 / Tap to start" pulsing.
   - The servers idle in the background, with LEDs blinking slowly.
   - A mute toggle sits at the top right.
2. **PLAY**
   - HUD: the game clock (03:00 → 07:00), the score, the combo "×3", and 3 strike slots (empty ⬜, filled 💥).
   - A 6-server grid, and a tool bar at the bottom.
   - P or Escape pauses. Hiding the tab also pauses automatically.
3. **PAUSE**
   - A dim overlay with "일시정지 / Paused" and [계속 / Resume] [처음부터 / Restart].
4. **WIN** (the clock reaches 07:00 with fewer than 3 strikes)
   - All remaining alerts clear. The window sky fades from navy to dawn orange over 1.2 s, the sun rises, and a cartoon coffee cup ☕ slides in: "아침 교대 도착!"
   - Then the result card.
5. **GAME OVER** (the 3rd strike)
   - The screen shakes for 200 ms. All server LEDs go red, then dim.
   - A typewriter line: "장애 보고서 작성 중... / Writing the incident report..." (0.8 s).
   - Then the result card.
6. **RESULT CARD** (shared by WIN and GAME OVER)
   - Title tier with its emoji, then the score (big), and "최고 기록 {best}" with "NEW!" when it is a new best.
   - Stats: fixes, uptime %, max combo, and the time reached (e.g. "05:42").
   - Buttons: [다시 당직 서기 / Retry] (big, primary) and [결과 복사 / Copy result].
   - Input is ignored for 600 ms after the card appears, so a last frantic tap cannot restart the game.

## Game rules

### Timing

- Game clock: 03:00 + 2 game-minutes per real second, so 120 s of real time reaches 07:00.
- Progress p = elapsed / 120, clamped to [0, 1].

### Alert types

| id | icon | ko label | en label | color | correct tool | appears from |
|---|---|---|---|---|---|---|
| hot | 🔥 | 과열 | Overheat | #ff6b4a | ❄️ cool | 0 s |
| disk | 💾 | 디스크 꽉 참 | Disk full | #f5c542 | 🧹 clean | 0 s |
| hang | 🐢 | 응답 없음 | Not responding | #6aa8ff | 🔄 restart | 10 s |
| noise | 📢 | 테스트 알림 | Test alert | #b48cff | none (leave it) | 30 s |

- Every alert shows its icon and a short text label on the balloon, so it never relies on color alone.
- Spawn weights:
  - before 30 s: hot 1, disk 1, hang 1 (hang only once it has unlocked)
  - from 30 s: hot 1, disk 1, hang 1, noise 0.6

### Spawning

- Spawn interval = lerp(2.2 s, 0.8 s, p), with ±20% random jitter.
- Max concurrent alerts = 2 + floor(p × 3.99), which goes from 2 to 5.
- New alerts only go on idle servers, never on one that is alerting, down or rebooting. If no server is idle, the spawn is skipped.
- Alert lifetime T = lerp(6.0 s, 3.2 s, p), fixed when the alert spawns. A test alert always lasts 3.0 s.

### Applying a tool to a server

- **Correct tool on a real alert:**
  - +100 × combo, where combo starts at 1, goes up by 1 per fix, and is capped at 5.
  - If fixed within the first 40% of T: +50 "빠름! / Fast!"
  - The server plays a happy bounce.
- **Wrong tool on a real alert:**
  - The remaining time drops by 1.5 s, the server shakes (4 px, 150 ms), combo resets to 1, and the red text "그게 아니에요! / Wrong fix!" appears.
- **Any tool on a test alert:**
  - −100 (the score never goes below 0), and the server shows 😵 for 1 s.
  - The alert is removed, combo resets, and the text "테스트였어요… / That was a test…" appears. There is no strike.
- **Test alert left alone until it expires:** +50 "참을성 +50 / Patience +50", and combo is kept.
- **Tool on an idle, down or rebooting server:** nothing happens except a gray "멀쩡해요 / It's fine" or "재부팅 중 / Rebooting" text. No penalty.

### Crashes and the end of the run

- **A real alert times out:**
  - The server goes DOWN: X-eyes, a red LED, smoke puffs (CSS/canvas, 3 particles).
  - Strike +1 and combo resets.
  - The server stays DOWN for 1.5 s, then REBOOTING for 2.5 s (amber blinking at 2 Hz at most), then returns to IDLE.
- **Strikes:** at 3, the game is over. Each strike also darkens a screen vignette (alpha 0.15, then 0.3), as if the player's eyelids were drooping.
- **Win:**
  - Bonus +500, plus +200 for each strike slot still empty.
  - If the 3rd strike and 07:00 land in the same frame, the strike counts first, so the run is a loss.

### Score stats

- uptime % = 100 × (1 − Σ server down-or-rebooting seconds / (6 × elapsed seconds)), rounded to 1 decimal place.
- fixes = the number of correct fixes.
- maxCombo = the highest combo reached.

## Title tiers

| condition | ko | en | emoji |
|---|---|---|---|
| won with 0 strikes | 무장애 전설 | Zero-Incident Legend | 🏆 |
| won | 아침까지 버틴 당직자 | Made It to Morning | ☀️ |
| lost at or after 05:00 | 새벽의 투사 | Dawn Fighter | 🌙 |
| lost before 05:00 | 3시의 졸린 영웅 | Sleepy 3 AM Hero | 😪 |

## Controls

- **Pointer:**
  - Tap a tool button to select it. The selection stays until another tool is picked, and ❄️ is selected by default.
  - Tap a server to apply the selected tool.
  - Use `pointerdown` for instant response. Only the first active pointer counts for each tap.
- **Keyboard:**
  - 1/2/3 select ❄️/🧹/🔄.
  - Q W E A S D apply the selected tool to servers 1–6 in reading order (the same order in both layouts).
  - Arrow keys move a visible focus ring across the grid, and Space/Enter apply the tool to the focused server.
  - P/Escape pause. M toggles sound.
  - Enter/Space start the game on START and retry on RESULT (after the 600 ms lock).
- **Touch:**
  - The play area uses `touch-action: none`, and game keys and touches call `preventDefault`.
  - Tool buttons are at least 64 px tall. Server tiles are at least 88 px on their short side.

## Screens and layout

- **Root:** `100dvh` and no page scroll. The layout is recomputed on `resize`.
- **Portrait (w/h ≤ 1):**
  - The HUD is 56 px tall at the top.
  - The grid has 2 columns × 3 rows and fills the middle.
  - The tool bar is 88 px tall at the bottom, plus `env(safe-area-inset-bottom)`.
- **Landscape (w/h > 1):**
  - The grid is 3 columns × 2 rows.
  - The tool bar stays at the bottom, and the play column is centered with a max width of 720 px.
- **At 320 px wide:**
  - Server labels shrink to 12 px.
  - Alert balloons show the icon plus a short label, and the text wraps instead of being truncated.
- **Canvas:** one full-window canvas for the room, the servers and particles. DPR is capped at 2.
- **HTML overlays:** the HUD, the tool bar, START/PAUSE/RESULT and the toasts are DOM elements, for crisp text and accessibility.

## Visual design

- **Palette:**
  - room: a gradient from #0e1424 to #1b2540
  - server body #2b3756, edge #3a4870
  - idle LED #3ddc84, text #e8ecf5, dim text #8a93a8
  - primary button #ff8a3d
- **Server tile:**
  - A rounded rack with 3 vent lines and a name plate.
  - A 2-LED "face": the eyes are LEDs, with a small mouth arc.
  - The face changes with the state: idle shows a calm smile and slow blink, alert a worried look, fixed a joyful bounce, down X-eyes, and rebooting a spinner.
- **Server names** (cute, fictional):
  - ko: 콩떡-01, 찐빵-02, 만두-03, 김밥-04, 라면-05, 순두부-06
  - en: Mochi-01, Bun-02, Dumpling-03, Kimbap-04, Ramen-05, Tofu-06
- **Alert balloon:**
  - Sits above the server and shows the icon, the label and a circular timer ring around the icon that shrinks clockwise.
  - The ring turns red in the last 1 s, and the balloon pulses (scale 1 → 1.06, 2 Hz).
- **Room decor:**
  - A small window at the top with a moon and 20 slow stars, and a wall clock showing the game time.
  - A desk lamp glow at the bottom left. At WIN the window turns to dawn.
- **Juice:**
  - floating score text (rise 30 px and fade over 0.7 s)
  - a 6-particle green sparkle on each fix
  - shake on a wrong fix
  - a combo badge pop (scale 1.4 → 1)
  - a 200 ms screen shake on game over
- **Photosensitivity:** no full-screen flashes, and nothing blinks faster than 3 Hz.
- **prefers-reduced-motion:** no shakes, no balloon pulse and no dawn animation (the sky switches instantly). Floating text fades without rising.

## Sound (off by default; Web Audio only after a user gesture; mute toggle; setting persisted)

| event | sound |
|---|---|
| alert spawn | two 60 ms sine blips at 880 Hz, 80 ms apart, gain 0.05 |
| correct fix | sine 660 → 990 Hz over 120 ms, gain 0.08 |
| wrong fix / tool on test alert | 140 Hz square, 120 ms, gain 0.05 |
| server down | 90 Hz sine thud, 200 ms decay, gain 0.12 |
| patience bonus | soft 520 Hz triangle, 80 ms, gain 0.04 |
| win | C–E–G–C arpeggio on triangle waves, 4 × 120 ms |

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 새벽 3시 서버 당직 | 3 AM On-Call |
| startSub | 알림이 뜬 서버에 맞는 도구를 쓰세요. 아침 7시까지 버티면 승리! | Use the right tool on each alerting server. Last until 7 AM to win! |
| legend | 🔥→❄️ · 💾→🧹 · 🐢→🔄 · 📢→✋ 그냥 두기 | 🔥→❄️ · 💾→🧹 · 🐢→🔄 · 📢→✋ leave it |
| startBtn | 당직 시작 | Start shift |
| tapToStart | 탭해서 시작 | Tap to start |
| best | 최고 기록 {n} | Best {n} |
| toolCool / toolClean / toolRestart | 쿨링 / 정리 / 재시작 | Cool / Clean / Restart |
| alertHot / alertDisk / alertHang / alertNoise | 과열 / 디스크 꽉 참 / 응답 없음 / 테스트 알림 | Overheat / Disk full / Not responding / Test alert |
| fast | 빠름! | Fast! |
| wrong | 그게 아니에요! | Wrong fix! |
| wasTest | 테스트였어요… | That was a test… |
| patience | 참을성 +50 | Patience +50 |
| fine | 멀쩡해요 | It's fine |
| rebooting | 재부팅 중 | Rebooting |
| down | 다운! | Down! |
| paused / resume / restart | 일시정지 / 계속 / 처음부터 | Paused / Resume / Restart |
| win | 아침 교대 도착! | Morning shift is here! |
| writingReport | 장애 보고서 작성 중... | Writing the incident report... |
| score / newBest | 점수 / NEW! | Score / NEW! |
| statFixes / statUptime / statCombo / statTime | 해결 {n}건 / 가동률 {n}% / 최대 콤보 ×{n} / 도달 시각 {hh:mm} | Fixed {n} / Uptime {n}% / Max combo ×{n} / Reached {hh:mm} |
| retry | 다시 당직 서기 | Retry shift |
| copy / copied / copyFail | 결과 복사 / 복사했어요 / 복사하지 못했어요 | Copy result / Copied / Could not copy |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| tierLegend / tierMorning / tierDawn / tierSleepy | 무장애 전설 / 아침까지 버틴 당직자 / 새벽의 투사 / 3시의 졸린 영웅 | Zero-Incident Legend / Made It to Morning / Dawn Fighter / Sleepy 3 AM Hero |
| shareText | 🖥️ 새벽 3시 서버 당직 / {tier} {emoji} / 점수 {score} · 가동률 {uptime}% · {hh:mm}까지 버팀 / play.mesisi.net | 🖥️ 3 AM On-Call / {tier} {emoji} / Score {score} · Uptime {uptime}% · Lasted to {hh:mm} / play.mesisi.net |

The server names are listed under Visual design and live in the same dictionary.

## localStorage (in try/catch, prefix `oncall:`)

- `oncall:best`: the best score (integer string)
- `oncall:sound`: "1" or "0", default "0"
- `oncall:plays`: the number of runs started (not shown in the UI)

## Edge cases

- **Resize mid-run:** recompute the grid and tile rectangles from state without resetting timers. Server indexes keep their keys (Q–D) when the layout switches between 2×3 and 3×2.
- **Hidden tab:** auto-pause, and stay paused when the tab comes back (show the PAUSE overlay). Delta time is capped at 50 ms.
- **Several alerts expiring in one frame:** process each one, and stop at the 3rd strike. The rest do not add extra strikes past 3.
- **Retry or restart:** fully reset the clock, score, combo, strikes, all server states, the spawn timer, the vignette, the selected tool (back to ❄️) and the particles. Keep the sound setting.
- **Selection persistence:** tapping a tool during PAUSE or RESULT does nothing. The selection is kept across alerts.
- **Multi-touch:** a second finger tapping another server while the first is down still counts as its own tap. Ignore repeat events from a pointer that is already down.
- **Blocked localStorage:** everything still works, and the best score lives in memory for the session.
- **Language:** read `?lang`, fall back to `navigator.language`, and set `<html lang>` to match. Emoji stay the same in both languages.
- **`location.hash === '#demo'` (QA thumbnails only):** start PLAY right away at game time 04:30 (p = 0.375) with score 1,850, combo ×3 and 1 strike. Show three live alerts (🔥 on server 1, 💾 on server 4, 📢 on server 5), freeze their timers at 60%, and do not auto-advance into game over.

## Must not

- No network of any kind, no external fonts or assets. Everything is drawn with canvas, CSS or emoji. Stay under 120 KB.
- No real cloud providers, hosting brands, logos, product names or real-looking vendor error codes and dashboards. No look-alike of an existing incident or monitoring tool, or of the referenced "Night Shift" game.
- Do not mock developers, ops teams, bosses or any profession. The joke is the sleepy night shift itself, and the tone is warm.
- No flashing faster than 3 Hz, no full-screen strobe, and no loud or harsh alarm sounds. No sound autoplay.
- No alert, confirm, prompt, window.open or navigation away from the page.
- No timers based on the real wall clock. The 03:00–07:00 clock is game time only.
