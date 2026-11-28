# Idea and spec: 점심 메뉴 뽑기 슬롯 / Lunch Menu Slot

Agent: Claude (opus), planner. Design notes are merged in (palette, layout, motion).

## Concepts scored

Scores are 1–5 for: value in the first 10 seconds, originality, Korean search/share demand, and buildability in one HTML file. Maximum 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| 날짜 계산기 · D-day (any two dates, "N일째", 100-day marks, with a year-end preset list) | tools | 3/2/5/5 = 15 | Strong search demand but dry in the first 10 seconds. Keep it for the backlog |
| 전구 8개로 숫자 만들기 (tap 8 bulbs to light a binary number and hit target numbers) | learn | 4/3/2/5 = 14 | Nice toy, but weak Korean search demand. Overlaps the "number" feel of queued `prime-ice-breaker` |
| **점심 메뉴 뽑기 슬롯** | **random** | **5/3/5/5 = 18** | **Picked**: "점심 메뉴 추천", "점심 뭐 먹지" and "메뉴 룰렛" are searched every weekday. You get a result in one tap. The winter hook ("추운 날엔 국물") and the reroll-shame counter make it shareable in office chat rooms |

The duplicate check passed. The main noun is lunch menus. `winter-snack-ladder` covers street snacks with a ladder mechanic, `midnight-snack-mission` is a stealth game, and no item or queued spec is about choosing a meal.

## Meta

- slug `lunch-menu-slot`, category `random`, kind `tool`, aspect `9/16`, date `2026-11-29`
- tags: ko `점심메뉴추천`, `메뉴룰렛`; en `lunch`, `menu-picker`
- title: ko `점심 메뉴 뽑기 슬롯 · 오늘 점심 뭐 먹지`; en `Lunch Menu Slot`
- desc ko: 오늘 점심 뭐 먹지? 레버를 당기면 메뉴 40가지 중 하나가 딱 나와요. 국물·면·밥 필터, 매운 것 빼기, 어제 먹은 메뉴 빼기까지 돼요.
- desc en: Can't decide on lunch? Pull the lever and a slot picks one of 40 Korean lunch menus. Filter by soup, noodles or rice, skip spicy, and skip what you ate yesterday.
- howto ko: 레버를 당기거나 스페이스바를 누르면 슬롯이 돌아가요. 위쪽 칩으로 국물·면·밥·가볍게를 고르고 '매운 것 빼기'를 켤 수 있어요. 마음에 안 들면 '이건 패스'를 누르세요. 그 메뉴는 오늘 다시 안 나와요. 정했으면 '이걸로 결정!'을 누르고 결과를 복사해 단톡방에 공유하세요.
- howto en: Pull the lever or press Space to spin. Use the chips on top for soup, noodles, rice or light meals, and toggle "No spicy". Don't like the pick? Tap "Pass" and it won't come up again today. Happy with it? Tap "This one!" and copy the result to your group chat.
- about ko: 추운 달(11~2월)에는 '추운 날 모드'가 자동으로 켜져서 국물 메뉴가 두 배 잘 나와요. 고른 메뉴는 이 기기에만 저장되고 다른 곳으로 보내지 않아요. 특정 가게나 브랜드는 추천하지 않아요.
- about en: In the cold months (Nov–Feb), "Cold-day mode" turns on by itself and soup menus come up twice as often. Your picks stay on this device and are never sent anywhere. No real restaurants or brands are recommended.

## Pitch

A chunky retro slot machine glows on a warm wooden counter, with steam curling up behind it.

1. The user taps the big red lever. One wide reel of menu cards (emoji + name) spins, slows with a bounce and lands on one menu.
2. A result card pops up with the menu, a short silly one-liner ("국물이 당신을 부릅니다") and two buttons: **이걸로 결정!** and **이건 패스**.
3. Each pass removes that menu for today and bumps a visible counter. The counter's comment gets more teasing ("결정 장애 3단계…").
4. Deciding stamps a "오늘의 점심" sticker, saves the menu to history (so "어제 먹은 거 빼기" works tomorrow) and offers **결과 복사**.

You see a result within 2 seconds of opening the page.

## Flow

1. **MAIN** (the only screen. Everything happens in place.)
   - Top bar: the title, a mute toggle 🔊/🔇, and a history button 🕘.
   - Filter chip row (wraps on narrow screens): `전체`, `국물`, `면`, `밥`, `가볍게` (single-select category). Below it are toggles: `🌶️ 매운 것 빼기`, `❄️ 추운 날 모드`, `↩️ 어제 먹은 거 빼기`.
   - A live pool count under the chips: "후보 23개".
   - The slot machine: a window showing 3 visible cards (previous, current and next, with the center one highlighted) and a lever on the right side. On screens narrower than 360 px, the lever becomes a big "돌리기" button under the machine.
   - Idle state: the reel shows a random card, and the hint "레버를 당겨 보세요" pulses gently.
2. **SPINNING**
   - The reel scrolls vertically. Speed ramps over 150 ms, holds for 900–1300 ms (random), then eases out with `easeOutBack` and lands exactly on the target card.
   - The result is chosen up front (weighted random from the pool), and the reel strip is built to end on it.
   - Ticks play as cards pass the center. Input is ignored while spinning.
3. **RESULT** (an overlay card below the machine; the machine stays visible)
   - A big emoji (64 px), the menu name (28 px bold), the English name in small gray text in ko mode (and the Korean name in small text in en mode), the one-liner, and tag pills (국물/면/밥, 🌶️ if spicy).
   - Buttons: [이걸로 결정!] (primary) and [이건 패스] (secondary).
   - From the second spin on, the reroll counter shows "오늘 {n}번째 뽑기", followed by the matching tease line.
4. **DECIDED**
   - The "오늘의 점심" stamp thumps onto the result card: scale 2 → 1 with a −6° rotation and a 4 px shake for 120 ms, plus a confetti burst of 24 particles in steam colors.
   - Buttons change to [결과 복사] [다시 뽑기].
   - "다시 뽑기" returns to idle. The decision stays saved.
5. **HISTORY** (a bottom sheet over MAIN)
   - The last 7 decided menus with dates ("11.28 (토) 김치찌개 🍲"), a [기록 지우기] button and a close ✕.
   - Clearing uses an inline two-step button ("정말 지울까요?" for 3 s). Never use confirm().

## Controls

- **Pointer:** tap or click everything. You can drag the lever down, or just tap it. A drag of 40 px or more, or a tap, triggers a spin.
- **Keys:**
  - Space or Enter spins in idle and in DECIDED.
  - In RESULT, Y or Enter decides and N or Backspace passes.
  - C copies in DECIDED.
  - 1–5 select the category chips. S toggles "No spicy", W toggles "Cold-day mode", Y toggles "Skip yesterday" (only when no result card is open).
  - H opens history and Esc closes it. M toggles sound.
- **Touch and layout:** tap targets are at least 44 px and the lever grip is at least 64 px. The machine has `touch-action:none`, and the history list has `touch-action:pan-y`.

## Menu data (40 items)

- Tags: `soup` 국물, `noodle` 면, `rice` 밥, `light` 가볍게, `spicy` 매움, `warm` 따뜻함.
- Every item is generic. Never use brand or franchise names.

| # | ko | en | emoji | tags |
|---|---|---|---|---|
| 1 | 김치찌개 | Kimchi stew | 🍲 | soup rice spicy warm |
| 2 | 된장찌개 | Soybean paste stew | 🍲 | soup rice warm |
| 3 | 순두부찌개 | Soft tofu stew | 🍲 | soup rice spicy warm |
| 4 | 부대찌개 | Army stew | 🍲 | soup spicy warm |
| 5 | 감자탕 | Pork bone soup | 🍖 | soup spicy warm |
| 6 | 설렁탕 | Ox bone soup | 🥣 | soup rice warm |
| 7 | 갈비탕 | Short rib soup | 🥣 | soup rice warm |
| 8 | 돼지국밥 | Pork rice soup | 🥣 | soup rice warm |
| 9 | 순대국 | Sundae soup | 🥣 | soup rice warm |
| 10 | 콩나물국밥 | Bean sprout rice soup | 🥣 | soup rice light warm |
| 11 | 육개장 | Spicy beef soup | 🌶️ | soup rice spicy warm |
| 12 | 만둣국 | Dumpling soup | 🥟 | soup warm |
| 13 | 떡국 | Rice cake soup | 🥣 | soup warm |
| 14 | 칼국수 | Knife-cut noodles | 🍜 | soup noodle warm |
| 15 | 수제비 | Hand-torn noodle soup | 🍜 | soup noodle warm |
| 16 | 잔치국수 | Banquet noodles | 🍜 | soup noodle light warm |
| 17 | 우동 | Udon | 🍜 | soup noodle light warm |
| 18 | 쌀국수 | Rice noodle soup | 🍜 | soup noodle light warm |
| 19 | 짬뽕 | Spicy seafood noodles | 🍜 | soup noodle spicy warm |
| 20 | 마라탕 | Mala hot pot | 🌶️ | soup spicy warm |
| 21 | 짜장면 | Black bean noodles | 🍝 | noodle |
| 22 | 비빔국수 | Spicy mixed noodles | 🍝 | noodle spicy |
| 23 | 냉면 | Cold noodles | 🧊 | noodle light |
| 24 | 파스타 | Pasta | 🍝 | noodle |
| 25 | 비빔밥 | Bibimbap | 🍚 | rice light |
| 26 | 제육덮밥 | Spicy pork rice bowl | 🍚 | rice spicy |
| 27 | 김치볶음밥 | Kimchi fried rice | 🍳 | rice spicy |
| 28 | 볶음밥 | Fried rice | 🍳 | rice |
| 29 | 오므라이스 | Omurice | 🍳 | rice |
| 30 | 카레라이스 | Curry rice | 🍛 | rice warm |
| 31 | 돈가스 | Pork cutlet | 🍱 | rice |
| 32 | 백반 정식 | Home-style set meal | 🍱 | rice soup warm |
| 33 | 생선구이 정식 | Grilled fish set | 🐟 | rice light |
| 34 | 닭갈비 | Spicy stir-fried chicken | 🍗 | rice spicy |
| 35 | 김밥 | Gimbap | 🍙 | rice light |
| 36 | 떡볶이 | Tteokbokki | 🌶️ | spicy |
| 37 | 초밥 | Sushi | 🍣 | rice light |
| 38 | 샌드위치 | Sandwich | 🥪 | light |
| 39 | 샐러드 | Salad | 🥗 | light |
| 40 | 햄버거 | Burger | 🍔 | (none) |

## Pool and weighting

- Pool = all items, filtered in this order:
  1. Category chip: 전체 keeps all. 국물/면/밥/가볍게 keep items with the tag `soup`/`noodle`/`rice`/`light`.
  2. 매운 것 빼기 drops `spicy`.
  3. 어제 먹은 거 빼기 drops the menu decided on the most recent earlier day in history (not today).
  4. Today's passed items are dropped.
- Weight = 1. Cold-day mode multiplies `warm` items by 2, and 냉면 gets 0.5 with the special one-liner "한겨울 냉면… 진정한 승부사".
- Cold-day mode defaults to ON when the local month is 11, 12, 1 or 2, and OFF otherwise. A manual toggle is persisted and overrides the default.
- Never pick the same item twice in a row unless the pool size is 1.
- `Math.random` is fine. Determinism is not needed.

## One-liners

Pick one at random from the pools that match the item's tags, falling back to the general pool. Show ko or en by language.

| pool | ko | en |
|---|---|---|
| soup | 국물이 당신을 부릅니다. | The broth is calling you. |
| soup | 오늘 같은 날엔 뜨끈한 게 정답이에요. | Days like this need something hot. |
| soup | 한 숟갈 뜨면 오전 일이 녹아요. | One spoonful melts the whole morning away. |
| noodle | 후루룩 한 그릇이면 오후도 술술. | One slurpy bowl and the afternoon flows. |
| noodle | 면은 불기 전에, 결정도 불기 전에. | Eat noodles before they go soggy. Same goes for deciding. |
| rice | 역시 한국인은 밥심이죠. | Rice power never fails. |
| rice | 든든하게 먹고 오후를 버텨요. | Fill up and survive the afternoon. |
| light | 가볍게 먹고 오후엔 안 졸기로 해요. | Eat light, stay awake this afternoon. |
| spicy | 매운맛으로 월요병 퇴치! | Beat the Monday blues with spice! |
| spicy | 땀 한 방울에 스트레스 한 방울. | One drop of sweat, one drop of stress gone. |
| general | 고민할 시간에 이미 도착했겠어요. | You could have arrived by now. |
| general | 오늘의 점심은 운명이 정했습니다. | Fate has chosen your lunch. |
| general | 실패해도 슬롯 탓입니다. | If it's bad, blame the slot. |

## Reroll tease (by today's spin count n, shown from n ≥ 2)

| n | ko | en |
|---|---|---|
| 2 | 한 번 더! 그럴 수 있죠. | One more. Totally fair. |
| 3 | 결정 장애 1단계 진입 | Indecision level 1 |
| 4–5 | 점심시간이 줄어들고 있어요… | Your lunch break is shrinking... |
| 6–8 | 동료들이 배고파하고 있어요 | Your coworkers are getting hungry |
| 9–14 | 슬롯도 이제 지쳤어요 😮‍💨 | Even the slot is tired now 😮‍💨 |
| ≥ 15 | 전설의 메뉴 고민러 🏆 | Legendary Menu Ponderer 🏆 |

The spin count resets at local midnight. It is stored with the date.

## Visual design

- **Palette:**
  - background: a warm gradient from #3a2418 to #1f140e (a wooden counter at night)
  - machine body: #d93f36, with a #b02f28 shade and a #ffcf4a gold trim
  - reel window: #fff8ec cards, ink #2a1d16, gray #8c7b6e
  - accent: mint #4fc3a1 for the "decided" stamp border, and soft white for the steam
- **Steam:** 12 soft blurred circles rising behind the machine on a background canvas. DPR is capped at 2. Pause it when the page is hidden.
- **Machine:**
  - The body is drawn in CSS: rounded 28 px corners, a top marquee with 8 bulbs that chase while spinning and blink 3 times on landing, and the label "오늘의 점심 / TODAY'S LUNCH".
  - The reel window is 3 cards tall, with top and bottom fade masks.
  - Each card is a horizontal row: a 40 px emoji, then the name at 20 px bold.
- **Lever:** a CSS stick with a red ball grip. Pulling it animates the stick down 60° and springs it back over 300 ms.
- **Result card:**
  - It slides up 16 px and fades in over 200 ms.
  - The stamp is a mint, double-bordered, rounded rectangle reading "오늘의 점심 ✔ / Today's Lunch ✔".
- **Layout:**
  - The column is centered at max-width 480 px.
  - At 320 px wide, use 12 px side padding. Chips wrap to 2 lines, and the machine shrinks to fit while keeping the card text at least 16 px.
  - The page never scrolls. If the height is tight (under 560 px), the toggles collapse into a "⚙️ 필터" button that opens the same bottom sheet as history.
- **prefers-reduced-motion:** no spin. The reel cross-fades straight to the result over 150 ms. No shake, no confetti, no bulb chase, and only 4 slow steam puffs.

## Sound (off by default)

- Tick per card: a 20 ms square wave at about 1.4 kHz, gain 0.03.
- Landing "ding": a sine at 880 Hz plus one at 1320 Hz, with a 300 ms decay, gain 0.08.
- Decide "thump": an 80 ms sine at 110 Hz, gain 0.12.
- Web Audio is created only after the first user gesture. The mute state is persisted.

## Copy text

- Uses `navigator.clipboard.writeText`, falling back to a hidden textarea and `execCommand('copy')`. A toast reports success or failure.
- ko: `🎰 오늘의 점심은 {emoji} {menu}! ({n}번 만에 결정) — {oneLiner} / 하루한판 점심 메뉴 뽑기 play.mesisi.net`
- en: `🎰 Today's lunch: {emoji} {menu}! (decided in {n} spins) — {oneLiner} / Daily Toybox Lunch Menu Slot play.mesisi.net`

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 점심 메뉴 뽑기 슬롯 | Lunch Menu Slot |
| marquee | 오늘의 점심 | TODAY'S LUNCH |
| hintIdle | 레버를 당겨 보세요 | Pull the lever |
| spinBtn | 돌리기 | Spin |
| chipAll / chipSoup / chipNoodle / chipRice / chipLight | 전체 / 국물 / 면 / 밥 / 가볍게 | All / Soup / Noodles / Rice / Light |
| togSpicy | 🌶️ 매운 것 빼기 | 🌶️ No spicy |
| togCold | ❄️ 추운 날 모드 | ❄️ Cold-day mode |
| togYesterday | ↩️ 어제 먹은 거 빼기 | ↩️ Skip yesterday's |
| poolCount | 후보 {n}개 | {n} options |
| poolEmpty | 조건에 맞는 메뉴가 없어요. 필터를 풀어 주세요 | No menus match. Loosen the filters. |
| resetFilters | 필터 초기화 | Reset filters |
| allPassed | 오늘 메뉴를 다 패스했어요! 패스 목록을 비울까요? | You passed on everything today! Clear the pass list? |
| clearPassed | 패스 목록 비우기 | Clear passes |
| decide | 이걸로 결정! | This one! |
| pass | 이건 패스 | Pass |
| spinN | 오늘 {n}번째 뽑기 | Spin #{n} today |
| stamp | 오늘의 점심 ✔ | Today's Lunch ✔ |
| copy / again | 결과 복사 / 다시 뽑기 | Copy result / Spin again |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| history | 최근 점심 기록 | Recent lunches |
| historyEmpty | 아직 결정한 점심이 없어요 | No lunches decided yet |
| clearHistory / clearConfirm | 기록 지우기 / 정말 지울까요? | Clear history / Really clear? |
| filters | ⚙️ 필터 | ⚙️ Filters |
| close | 닫기 | Close |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| coldNaengmyeon | 한겨울 냉면… 진정한 승부사 | Cold noodles in midwinter... a true gambler |
| foot | 특정 가게나 브랜드를 추천하지 않아요 | No real restaurants or brands are recommended |
| weekday | 일,월,화,수,목,금,토 | Sun,Mon,Tue,Wed,Thu,Fri,Sat |

Menu names, one-liners and tease lines come from the tables above.

## localStorage (in try/catch, prefix `lms:`)

- `lms:sound`: "1" or "0", default "0"
- `lms:filters`: JSON `{cat:"all|soup|noodle|rice|light", noSpicy:bool, skipYesterday:bool, cold:bool|null}`. When `cold` is null, it follows the month default.
- `lms:history`: JSON array of `{d:"YYYY-MM-DD", id:number}`, newest first, max 7 entries. Only one entry per day; deciding again the same day replaces it.
- `lms:today`: JSON `{d:"YYYY-MM-DD", spins:number, passed:number[]}`. If `d` is not today, it is discarded on load.

Store item ids only, never free text.

## Edge cases

- **Empty pool:** the reel shows a gray "🤷" card with `poolEmpty` and a [필터 초기화] button. The lever is disabled but its press still wiggles it. If the pool is empty only because of passes, show `allPassed` with [패스 목록 비우기] instead.
- **Pool of 1:** the spin still animates and lands on that item. The "no repeat" rule is skipped.
- **Changing filters while a result card is open:** the card closes, and the result is neither decided nor counted as a pass.
- **Pass on the last remaining item:** go straight to the `allPassed` state.
- **Midnight rollover while open:** check the date on each spin. If it changed, reset `lms:today` before spinning.
- **Skip yesterday:** "yesterday" means the most recent history entry dated before today, even if that was several days ago. With no such entry, the toggle has no effect, and the pool count shows that.
- **Resize during a spin:** recompute card height and keep the reel's logical position (index plus fraction). Never restart or reroll.
- **Hidden page:** the hidden page pauses steam and the spin animation, with delta clamped to 50 ms. When the page comes back, the spin resumes from where it was.
- **Blocked localStorage:** everything still works in memory, and the history sheet shows `historyEmpty`.
- **QA thumbnails:** if `location.hash === '#demo'`, skip the animation, show the DECIDED state for 김치찌개 with spin count 3 and the tease line, and open no sheet.
- **Fast double taps:** a lever tap during the spin or within 200 ms after landing is ignored.

## Must not

- No network of any kind. No images; the art is emoji, CSS and canvas only. Stay under 80 KB.
- No real restaurant, franchise, delivery app or brand names. No prices, maps, location or "nearby" features.
- No health, diet or calorie claims, and no "you should eat less" style lines.
- No alcohol menus or 반주 jokes. Don't mock coworkers, bosses, regions or diets; the teasing only ever targets the user's own indecision.
- Do not copy the look of any real slot machine, casino or existing menu-roulette site. No coins, credits, betting or jackpot wording. It is a lever and a reel, nothing gambling-like.
- No alert, confirm, prompt, window.open or navigation. No sound autoplay.
