# Idea and spec: 우유팩 헹구고 펴기 · 종이팩 분리배출 / Rinse & Flatten: Carton Sorting Rush

## Concepts scored

Each concept gets 1–5 for value in the first 10 seconds, originality, Korean search/share demand, and buildability in one HTML file. Maximum 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| **우유팩 헹구고 펴기**: a 60-second sink game. Pull the straw, rinse, cut open and flatten paper cartons, then flick each one into the 종이팩 bin or the 종이류 bin | **games** | **5/4/4/4 = 17** | **Picked.** Research #9 says separate 종이팩 collection is being tightened from 1/1, so people will search "우유팩 분리배출" in early January. The rinse-cut-flatten steps are a satisfying physical routine and a different subject from every existing item. |
| 새해 첫 사흘 연휴 뭐 하지? 뽑기: draw one plan each for 1/1–1/3 (stay in, go out, eat) | random | 4/3/3/5 = 15 | Close to `christmas-long-weekend` and `csat-after-plans` in feel. It would also be stale by 1/4. |
| 2038년 문제 실험실: watch a 32-bit Unix time counter overflow and wrap to 1901 | tech | 3/5/2/4 = 14 | Original, but there is little Korean demand. Keep it for a slow week. |

Duplicate check: `parcel-tape-peel` (queued) is about delivery boxes and packing tape. This item is about liquid paper cartons (우유팩, 주스팩, 두유 멸균팩) and the rinse/cut/dry routine that only cartons need. Cardboard appears here only as a "this goes in the other bin" distractor. Nothing on the list is about a sink, milk cartons or sorting by bin. The subject is not sheep, fortune or minimum wage, which are all covered.

## Meta

- slug `paper-carton-rinse`, category `games`, kind `game`, aspect `9/16`, date `2026-12-31`
- tags: ko `종이팩`, `우유팩`, `분리배출`; en `recycling`, `milk carton`, `sorting`
- title: ko `우유팩 헹구고 펴기 · 종이팩 분리배출`; en `Rinse & Flatten: Carton Sorting Rush`
- desc ko: 빨대 빼고, 헹구고, 가위로 자르고, 납작하게! 60초 동안 우유팩을 손질해서 종이팩 칸에, 신문·상자는 종이류 칸에 던져 넣는 싱크대 분리배출 게임이에요.
- desc en: Pull the straw, rinse, snip and flatten, then flick it in. Sort as many milk and juice cartons as you can in 60 seconds, without mixing them with regular paper.
- howto ko: 우유팩 위 아이콘 순서대로 손질하세요. 빨대는 탭, 💧 헹구기는 꾹 누르기, ✂️ 자르기는 위에서 아래로 쓸기, 📄 펴기는 탭. 다 되면 왼쪽(종이팩)으로, 신문·상자는 손질 없이 오른쪽(종이류)으로 휙 밀어요. 키보드: 스페이스 = 지금 단계(헹구기는 누르고 있기), ←/A = 종이팩, →/D = 종이류.
- howto en: Follow the step icons on each carton. Tap the straw, hold to 💧 rinse, swipe down to ✂️ cut, tap to 📄 flatten. Then flick it left into the carton bin. Newspapers and boxes need no prep: flick them right into the paper bin. Keys: Space does the current step (hold it to rinse), ←/A is the carton bin, →/D is the paper bin.
- about ko: 매일 같은 순서로 물건이 나와서 친구와 점수를 비교할 수 있어요. 종이팩은 비우고 헹군 뒤 펴서 말려 일반 종이와 따로 모으는 게 기본이에요. 지역마다 기준이 조금씩 다르니 우리 동네 안내도 확인해 주세요.
- about en: Everyone gets the same items in the same order each day, so you can compare scores. The basic routine for paper cartons is empty, rinse, open flat, dry, and keep them apart from regular paper. Rules vary by area, so check your local guidance.

## Pitch

It is a late-night kitchen sink with a warm under-cabinet light and mint tiles. Items drop onto the counter one at a time. Each carton shows a row of step chips (🥤 → 💧 → ✂️ → 📄) that tick green as you go:

1. A milk carton lands with a wobble.
2. Hold it: a water meter fills, the carton sloshes, and drops fly off when you let go.
3. Swipe down the dashed line: snip, and the carton splits open.
4. Tap it: crunch, and it squashes flat with a squash-and-stretch pop.
5. Flick it left: it arcs into the 종이팩 bin, which pops +100 with a ding and a combo counter.

Newspapers, box flaps and notebooks also drop in. They need no prep, and they belong in the right-hand 종이류 bin. Sorting them wrong costs time. The round lasts 60 seconds and the item order is the same for everyone each day. The game-over card shows your score, cartons saved, a title and one real recycling tip.

## Flow

1. **START**
   - A title, a small idle animation (a carton bobbing on the counter with one drip) and the line "60초 동안 몇 개나 손질할 수 있을까?"
   - A big "시작하기" button and today's date chip "오늘의 싱크대 · 12.31".
   - Best score and today's best appear under the button when present.
   - Mute toggle at the top right.
2. **PLAY**
   - The first item of every round is always a 1L milk carton.
   - The 60 s timer starts on the first gesture on the first item, not when PLAY opens. A "준비되면 아무 단계나 시작!" hint pulses until then.
   - Ghost-hand hints (an animated finger plus a gesture arrow) show on the current step of the first 2 items in every round. If `pcr:hint` is set, they show on the first item only.
   - When an item is sorted, the next one drops in after 180 ms.
   - The HUD shows the time bar at the top, the score at top left, the combo at top right ("×3") and the mute toggle.
   - In the last 10 s the time bar turns red and pulses, with a soft tick every second if sound is on.
3. **GAME OVER**
   - When time hits 0, any item in mid-air finishes its arc and counts.
   - Then the card slides up:
     - score (counts up over 600 ms), best and today's best
     - "새 기록!" ribbon when a record is beaten
     - stats: cartons sorted, paper items sorted, mistakes and best combo
     - title + emoji stamp (thumps in)
     - one tip from the tip list (drawn by the daily seed and the round index)
   - Buttons: [다시 하기] (big, primary) and [결과 복사].

## Items

The deck is generated per day: seed = FNV-1a of `"pcr|" + YYYY-MM-DD` (local date), PRNG mulberry32. Draw 40 items. Item 1 is forced to `milk`. Weights: cartons 65%, paper 35%. Never put more than 3 paper items in a row. If a round goes past 40 items, keep drawing from the same PRNG.

| id | ko label | en label | bin | steps | look |
|---|---|---|---|---|---|
| milk | 우유팩 1L | Milk carton 1L | carton | rinse, cut, flatten | white gable-top with a blue band and a generic "우유 / MILK" word, no brand |
| milkS | 우유팩 200mL | Small milk carton | carton | straw, rinse, cut, flatten | short gable-top, straw stuck on top |
| juice | 주스팩 | Juice carton | carton | rinse, cut, flatten | orange gable-top with a simple fruit circle |
| soy | 두유 멸균팩 | Soy milk brick | carton | straw, rinse, cut, flatten | beige brick pack with a straw; the inner foil glints when cut |
| news | 신문지 | Newspaper | paper | none | folded gray sheet with squiggle "text" lines |
| boxflap | 상자 조각 | Box flap | paper | none | brown cardboard square with corrugation lines |
| note | 다 쓴 공책 | Used notebook | paper | none | spiral notebook, cover in a random pastel |

Hold time for rinse: 0.8 s for 1L items and 0.5 s for small ones. Progress adds up, so you can release and hold again.

## Step mechanics

The current step is the first unfinished chip. Gestures for other steps are ignored (the chip shakes once, no penalty).

| step | pointer | key | feedback |
|---|---|---|---|
| straw 🥤 | tap the straw (hit box at least 44 px, padded around the straw) | Space | the straw pops off, spins and lands in a small cup by the sink; "뽁" |
| rinse 💧 | press and hold on the item | hold Space | a blue meter fills inside the carton, the carton wobbles ±4° and water particles spray from the faucet. On completion, a shake-out burst of 12 drops and a "쏴아" whoosh |
| cut ✂️ | swipe down over the item; the path must cover at least 55% of item height, with ±45° tolerance from vertical | Space | a dashed cut line follows the finger, then the carton splits into an opened panel shape; "싹둑" |
| flatten 📄 | tap the item | Space | squash (scaleY 0.3 → 1.1 → 1 over 220 ms) into a flat panel with fold lines; "와작" |
| sort ← / → | flick the item horizontally (velocity > 0.5 px/ms or distance > 25% of width), or tap a bin | ←/A, →/D | arc tween of 320 ms into the bin, and the bin lid bounces |

Sorting rules:

- **Correct bin and fully prepped (or paper):**
  - +100, plus a combo bonus of min(combo × 10, 100)
  - combo +1
  - the bin glows green and a "+N" pop-text appears
- **Carton into the carton bin, unprepped:**
  - no points, −2 s, combo reset
  - the carton bounces back out onto the counter, still unprepped, and stays as the current item
  - toast: "헹구고 펴야 종이팩으로 재활용돼요"
- **Wrong bin:**
  - −3 s, combo reset, the screen shakes 4 px for 120 ms and the bin flashes red
  - the item is removed (counted as a mistake)
  - toast:
    - a carton in the paper bin: "종이팩은 일반 종이와 따로 모아요"
    - paper in the carton bin: "신문·상자는 종이류 칸이에요"
- A paper item has no steps. Space on a paper item shakes the "손질 필요 없음 / No prep needed" chip.

Time never goes below 0. A penalty that crosses 0 ends the round.

## Title tiers (by cartons sorted correctly)

| cartons | ko | en | emoji |
|---|---|---|---|
| 0–4 | 헹굼 견습생 | Rinse Rookie | 💧 |
| 5–9 | 성실한 분리배출러 | Diligent Sorter | 🧺 |
| 10–14 | 종이팩 펴기 달인 | Carton Flattening Pro | 📦 |
| 15–19 | 우리 집 분리배출 반장 | Household Recycling Captain | ♻️ |
| 20+ | 종이팩 장인 | Carton Master | 🏆 |

Hidden tier: if there are 0 mistakes, 0 bounce-backs and at least 12 cartons, the title is "무결점 싱크대 / Spotless Sink" ✨.

## Tips (game over, one per round)

| ko | en |
|---|---|
| 종이팩은 내용물을 비우고 물로 헹군 뒤 펴서 말려요. | Empty, rinse, open flat and dry paper cartons. |
| 빨대와 비닐 포장은 떼서 따로 버려요. | Remove straws and plastic wrap and throw them out separately. |
| 종이팩은 신문·상자 같은 종이류와 섞지 말고 따로 모아요. | Keep cartons apart from newspapers and boxes. |
| 두유·주스 멸균팩도 종이팩으로 모아요. | Shelf-stable brick packs are collected as cartons, too. |
| 젖은 채로 모으면 냄새가 나요. 하루 말려서 내놓아요. | Wet cartons smell. Let them dry for a day first. |
| 지역마다 기준이 조금 달라요. 우리 동네 안내를 확인해 주세요. | Rules vary by area. Check your local guidance. |

Always show the last tip as a small footnote under the drawn tip, unless it is the drawn tip itself.

## Visual design

- **Palette:**
  - wall tile mint #cfeee6 with grout lines #b5dcd2
  - counter #f4efe6 with an edge in #d9cfbf
  - sink steel #9fb3bf
  - water #5ab8ff
  - carton bin teal #1fa38a, paper bin blue #3d7be0
  - ink #23303a
  - good #3fb27f, bad #e5534b, pop-text yellow #ffd45c
- **Layout (portrait):**
  - Top 8%: HUD.
  - Middle 52%: counter and sink, with the item centered, drawn at min(46vw, 34vh) height. The step chips sit in a pill row above the item.
  - Bottom 30%: two bins side by side, each at least 44% of the width and at least 120 px tall, with a big label and an icon (left: carton outline "종이팩"; right: newspaper "종이류").
  - Labels sit on the bins, so the game is never color-only.
- **Landscape or wide:** a centered 9:16 column with a max width of 480 px. The tile pattern fills the whole window.
- **Drawing:** a single canvas plus a DOM HUD. All art is canvas paths. No images. Cartons get a 2 px ink outline and a soft drop shadow.
- **Juice:**
  - wobble on landing
  - water particles (up to 80 alive)
  - squash and stretch on flatten
  - arc and lid bounce on sort
  - combo text that grows at 5 and 10
  - steam-free "✨" sparkle on Spotless
- **320 px wide:** the HUD font is 14 px, chips are 28 px circles and bin labels wrap to 2 lines.
- **prefers-reduced-motion:** no screen shake or wobble, 10 water particles at most, and the arc is replaced by a 150 ms fade.

## Sound (off by default, Web Audio after the first gesture)

- Water: white-noise buffer through a bandpass at 1.2 kHz, gain 0.05 while rinsing.
- Snip: two 15 ms noise bursts through a highpass at 4 kHz.
- Crunch: 60 ms noise through a lowpass at 900 Hz, plus a 120 Hz sine thump.
- Pop (straw): a sine sweep from 600 to 1,200 Hz over 60 ms.
- Ding: a triangle wave at 880 Hz then 1,320 Hz, 70 ms each, gain 0.06.
- Buzz: a square wave at 140 Hz for 160 ms, gain 0.05.
- Tick (last 10 s): a 20 ms click at 2 kHz.
- M toggles mute. The setting is persisted.

## Controls summary

- **Pointer:** tap, hold, swipe and flick on the item; tap a bin to sort. Only one active pointer is used and extra touches are ignored. The play area has `touch-action:none`, with `preventDefault` on pointerdown and touchmove.
- **Keys:**
  - Space: current step (hold to rinse)
  - ←/A: carton bin; →/D: paper bin
  - Enter: starts from START and GAME OVER
  - R: retry on GAME OVER
  - C: copy result on GAME OVER
  - M: mute
- Ignore key auto-repeat: track Space with keydown/keyup state.
- Call `preventDefault` on Space, the arrows, A and D.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 우유팩 헹구고 펴기 | Rinse & Flatten |
| subTitle | 종이팩 분리배출 60초 챌린지 | 60-second carton sorting challenge |
| startLine | 60초 동안 몇 개나 손질할 수 있을까? | How many cartons can you prep in 60 seconds? |
| todayChip | 오늘의 싱크대 · {m}.{d} | Today's sink · {m}/{d} |
| startBtn | 시작하기 | Start |
| best / todayBest | 최고 기록 {n} / 오늘 최고 {n} | Best {n} / Today's best {n} |
| readyHint | 준비되면 아무 단계나 시작! | Start any step when ready! |
| stepStraw / stepRinse / stepCut / stepFlat | 빨대 빼기 / 헹구기 / 자르기 / 펴기 | Pull straw / Rinse / Cut / Flatten |
| hintStraw | 빨대를 탭! | Tap the straw! |
| hintRinse | 꾹 누르고 있기 | Press and hold |
| hintCut | 위에서 아래로 쓱 | Swipe down |
| hintFlat | 탭해서 납작하게 | Tap to flatten |
| hintSort | 왼쪽 종이팩 칸으로 휙! | Flick it left into the carton bin! |
| hintPaper | 손질 없이 오른쪽 종이류 칸으로! | No prep: flick it right into the paper bin! |
| noPrep | 손질 필요 없음 | No prep needed |
| binCarton / binPaper | 종이팩 / 종이류 | Cartons / Paper |
| toastUnprepped | 헹구고 펴야 종이팩으로 재활용돼요 | Rinse and flatten it first so it can be recycled |
| toastCartonWrong | 종이팩은 일반 종이와 따로 모아요 | Cartons go apart from regular paper |
| toastPaperWrong | 신문·상자는 종이류 칸이에요 | Newspapers and boxes go in the paper bin |
| combo | 콤보 ×{n} | Combo ×{n} |
| timeUp | 시간 끝! | Time's up! |
| score | 점수 | Score |
| newRecord | 새 기록! | New record! |
| statCartons / statPaper / statMiss / statCombo | 종이팩 {n}개 / 종이류 {n}개 / 실수 {n}번 / 최고 콤보 {n} | Cartons {n} / Paper {n} / Mistakes {n} / Best combo {n} |
| tipHead | 오늘의 분리배출 팁 | Today's recycling tip |
| again / copy | 다시 하기 / 결과 복사 | Play again / Copy result |
| copied / copyFail | 복사했어요 / 복사하지 못했어요 | Copied / Could not copy |
| soundOn / soundOff | 소리 켜기 / 소리 끄기 | Sound on / Sound off |
| itemNames | (see the Items table) | (see the Items table) |
| titles | (see the Title tiers table) | (see the Title tiers table) |
| tips | (see the Tips table) | (see the Tips table) |
| shareText | 🥛 우유팩 헹구고 펴기 {m}.{d} / {score}점 · 종이팩 {n}개 / {emoji} {title} / play.mesisi.net | 🥛 Rinse & Flatten {m}/{d} / {score} pts · {n} cartons / {emoji} {title} / play.mesisi.net |

Copy uses `navigator.clipboard.writeText`, falling back to a hidden textarea and `execCommand('copy')`, with a toast either way.

## localStorage (in try/catch, prefix `pcr:`)

- `pcr:best`: best score of all time (integer)
- `pcr:day`: the `YYYY-MM-DD|score` pair for today's best. Ignore it if the date differs from today.
- `pcr:sound`: "1" or "0", default "0"
- `pcr:hint`: "1" after the first completed round, which shortens the ghost hints to the first item

Nothing else is stored.

## Edge cases

- **Timer and hidden page:** the timer counts only when the page is visible. On `visibilitychange` to hidden, pause the timer, release any rinse hold and stop the water sound. Clamp delta time to 50 ms.
- **Pointer interruptions:** `pointercancel`, losing pointer capture or leaving the window during a hold or swipe cancels that gesture. Rinse progress is kept.
- **Ambiguous gestures:**
  - A swipe that is mostly horizontal counts as a flick, even during the cut step. That means sorting early, which follows the bounce-back rules.
  - A vertical swipe during a step that is not "cut" is ignored.
  - Tap vs hold: a press shorter than 180 ms with less than 10 px of movement is a tap. A hold over 180 ms starts rinsing only when rinse is the current step.
- **Resize:** recompute the layout and redraw from state. An in-flight arc retargets to the bin's new position. A swipe in progress is cancelled.
- **Timing at round end:** a penalty that crosses 0 ends the round at once. An arc already in flight when time runs out still scores.
- **Restart:** fully resets score, combo, the deck index (back to item 1 of today's deck), particles, toasts and the timer. The sound setting is kept.
- **Date change mid-session:** the deck stays the same until the next round starts, then reseeds. `pcr:day` compares against the date when the round started.
- **Bounce-back loop:** a carton that bounces back keeps its finished chips. It can bounce any number of times, and each bounce is −2 s.
- **Blocked localStorage:** the game still runs. Best scores then last only for the session.
- **QA thumbnails:** if `location.hash === '#demo'`, skip START and show PLAY with the timer frozen at 0:41, score 1,240, combo ×4 and a 1L milk carton mid-rinse (meter 60%, water particles visible), with the ghost hint hidden.

## Must not

- No network of any kind, no raster images and no external fonts. One `index.html` under 150 KB.
- No real brands, logos or product names on the cartons. Do not copy the look of official government recycling bins, posters or symbols. A simple ♻️ emoji is fine.
- Do not state the 2027 policy change as a fact in the UI: research confidence is medium. Present the tips as general routine, and always offer "check your local guidance".
- No shaming or scolding copy. Mistakes get a friendly explanation, never "you're bad at recycling".
- No real people, no fortune claims and no money or exchange-rate claims (no "N cartons = 1 toilet roll" math).
- No alert, confirm, prompt, window.open or navigation. No sound autoplay.
