# Idea and spec: 글자수 세기 · 자소서 글자수 계산기 / Character Counter

## Concepts scored

Each concept is scored 1–5 on four things: value in the first 10 seconds, originality, Korean search/share demand, and how easily it builds as one HTML file. The maximum is 20.

| Concept | Category | Score | Verdict |
|---|---|---|---|
| **글자수 세기 · 자소서 글자수 계산기 / Character Counter** | **tools** | **5/2/5/5 = 17** | **Picked.** Koreans search for "글자수 세기" all year, and demand peaks during the winter job-application and portfolio season. No existing or queued item counts text. Original twists: a two-byte mode for Korean, a 원고지 count, and a target bar. |
| 눈 쌓인 소나무 털기 / Shake the Snowy Pine | cool | 5/4/2/4 = 15 | Satisfying to play, but low search demand. Keep it for the first real snowfall. |
| 새벽 3시 장애 당직 / 3 AM On-Call | games | 4/3/2/3 = 12 | Based on research item 4 (Night Shift). Too close to `popup-pileup` and `monday-alarm`, which also close or silence alerts. |

Research directions I dropped: the icy-commute game is the same subject as the queued `black-ice-commute`. The fake map card is the same as the queued `room-landmark-card`. The year-end tax checklist overlaps the five tax-credit items already built or queued.

## Meta

- slug `character-counter`, category `tools`, kind `tool`, aspect `3/4`, date `2026-11-29`
- tags: ko `글자수 세기`, `자소서`; en `character count`, `word count`
- title: ko `글자수 세기 · 자소서 글자수 계산기`; en `Character Counter (Korean & English)`
- desc ko: 자소서·리포트 글자수를 공백 포함/제외, 바이트, 원고지 매수까지 한 번에 세요. 목표 글자수를 정하면 남은 글자가 막대로 보여요.
- desc en: Count characters with and without spaces, bytes, words and manuscript pages as you type. Set a target and watch a bar show what's left.
- howto ko: 글을 붙여 넣거나 바로 쓰세요. 숫자는 입력하는 대로 바뀌어요. 위의 칩으로 목표 글자수(500·1000·1500·2000·직접 입력)와 기준(공백 포함/제외/바이트)을 고르면 남은 글자나 넘친 글자가 표시돼요.
- howto en: Paste or type your text and the numbers update as you go. Use the chips to pick a target (500, 1000, 1500, 2000 or custom) and a basis (with spaces, without spaces or bytes). The bar shows how much is left or how far over you are.
- about ko: 글은 이 기기 밖으로 나가지 않아요. 사이트마다 세는 방식이 달라서 바이트를 두 가지로 보여 줘요. UTF-8은 한글 한 글자를 3바이트로, 한글 2바이트 방식은 2바이트로 셉니다. 원고지 매수는 200자 원고지 기준의 단순 환산이에요.
- about en: Your text never leaves this device. Different sites count differently, so bytes appear two ways: UTF-8 (3 bytes per Hangul syllable) and a legacy two-byte mode (2 bytes per non-ASCII character). Manuscript pages are a simple conversion at 200 characters per page.

## Pitch

The screen looks like a calm sheet of manuscript paper with faint green 원고지 lines.

1. Type or paste into a big text area. Two large numbers, 공백 포함 and 공백 제외, update instantly.
2. A detail strip shows UTF-8 bytes, two-byte bytes, words (어절), lines, paragraphs and manuscript pages.
3. Pick a target such as 1000 자 (공백 포함). A progress bar fills toward it, turns amber at 90% and turns red when you go over, labelled "+37자 초과".
4. Land exactly on the target and a small stamp says "딱 맞췄어요!" with a short confetti pop. That is the toybox touch.

## Flow

This is a single-screen tool with no start or game-over screens.

1. **Load**
   - Restore the draft from storage if saving is on. Restore the target and basis.
   - Focus the text area only on desktop (pointer: fine), so phones don't pop up the keyboard right away.
2. **Edit**
   - Recount on every `input` event.
   - For texts over 20,000 characters, debounce the recount by 120 ms.
3. **Target**
   - Tapping a chip sets the target.
   - "직접 입력" reveals an inline number field (1–100000, Enter or blur to apply). Never use `prompt`.
   - The basis segmented control switches what the bar measures.
4. **Actions** (bottom bar): [복사] [공백 정리] [지우기].
   - **지우기** clears the text and shows the toast "지웠어요 · 되돌리기" for 6 s. Tapping 되돌리기 restores the text and cursor position. This prevents data loss without a confirm dialog.
   - **공백 정리** trims each line, collapses runs of spaces and tabs into one space, and collapses three or more blank lines into one. It also offers the toast "정리했어요 · 되돌리기".
   - **복사** copies the whole text.

## Counting rules

Run every count on `t = text.replace(/\r\n?/g, '\n').normalize('NFC')`. NFC makes decomposed jamo pasted from macOS count as one syllable.

| Stat | Rule |
|---|---|
| 공백 포함 / With spaces | Grapheme count via `Intl.Segmenter(undefined,{granularity:'grapheme'})`. Fallback: `Array.from(t).length`. A newline counts as 1. |
| 공백 제외 / Without spaces | The same count on `t.replace(/\s/gu,'')`, which also removes U+3000 and NBSP. |
| 바이트 UTF-8 | `new TextEncoder().encode(t).length` |
| 바이트 한글 2 / 2-byte | Sum over code points: ≤ 0x7F counts 1, anything else counts 2. Emoji count per code point, not per grapheme. |
| 단어(어절) / Words | `t.trim().split(/\s+/u).filter(Boolean).length` |
| 줄 / Lines | `t === '' ? 0 : t.split('\n').length` |
| 문단 / Paragraphs | Blocks separated by one or more blank lines, ignoring empty blocks. |
| 원고지 / Manuscript pages | `Math.ceil(withSpaces / 200)` (0 when empty), shown as "약 N매". `// ponytail: simple conversion, no indent/line-break rules` |

- Bar value = the count on the chosen basis (`with`, `without`, `utf8` or `b2`), compared against the target.
- Progress p = value / target.
  - p < 0.9: green #3f8f6b
  - 0.9 ≤ p ≤ 1: amber #d99a2b
  - p > 1: red #d8473b, with the bar full and pulsing once
- Label: "{value} / {target}자 · {remaining}자 남음", or "+{n}자 초과" when over. In byte bases the unit is 바이트 / bytes.
- **Exact hit:** value === target and target > 0 fires the "딱 맞췄어요!" stamp and confetti once. It re-arms after the value changes away from the target.

## Controls

- **Pointer:** tap chips, the segmented control and the bottom-bar buttons. All are at least 44 px tall.
- **Keyboard:**
  - The text area uses native editing.
  - Tab moves through chips, basis, text area and buttons. Inside the text area Tab inserts nothing special (native focus move).
  - Esc blurs the text area.
  - There are no custom letter shortcuts, so they never conflict with typing.
  - On a focused button, Enter or Space activates it (native `<button>`).
- **Touch:** the text area has `touch-action: pan-y` and scrolls internally. The page itself never scrolls (`body{overflow:hidden; height:100dvh}`).

## Screen layout (column, max-width 640 px, centered)

1. **Header (48 px):** the title "글자수 세기" on the left and a save toggle 💾 on the right (aria-pressed).
2. **Big numbers (72 px):** two cards side by side.
   - 공백 포함 {n} and 공백 제外 → 공백 제외 {n}, in 32 px bold `ui-monospace` digits with a 12 px label.
   - Numbers use `toLocaleString()`.
3. **Detail strip:** one horizontally wrapping row of small pills: UTF-8 {n}B · 2바이트 {n}B · 어절 {n} · 줄 {n} · 문단 {n} · 원고지 약 {n}매.
   - On screens under 360 px wide or when `visualViewport.height` < 420 (keyboard open), collapse it to a "자세히 ▾" pill that toggles the row.
4. **Target row:**
   - chips [없음] [500] [1000] [1500] [2000] [직접 입력], scrollable horizontally inside the row
   - the basis segmented control [공백 포함 | 공백 제외 | UTF-8 | 2바이트]
   - the progress bar (10 px, rounded) and its label
   - When the target is 없음, hide the bar and label.
5. **Text area (flex 1):**
   - Paper background #fbfaf5 with a faint ruling of `repeating-linear-gradient` lines every 1.8 em in #3f8f6b at 12% alpha.
   - Font: system-ui, 16 px (at least 16 so iOS doesn't zoom), line-height 1.8.
   - Placeholder text.
6. **Bottom bar (56 px):** [복사] [공백 정리] [지우기], with 지우기 drawn as an outlined red button.
7. **Toast:** fixed above the bottom bar, auto-hides after 2.5 s (6 s for undo toasts), and has `aria-live="polite"`.

The big numbers also carry `aria-live="polite"`, throttled to once every 1 s for screen readers.

- **Palette:** background #f4f1ea, ink #24303f, muted #7b8594, green #3f8f6b, amber #d99a2b, red #d8473b, card #ffffff with a soft shadow.
- **Stamp:** a red double-bordered rounded rectangle rotated −8° over the text area that reads "딱 맞췄어요!". It scales 1.8 → 1 over 220 ms and fades out after 1.4 s. It also fires about 24 CSS confetti particles. With `prefers-reduced-motion`, show the stamp statically for 1.4 s with no confetti or pulse.
- **Sound:** none. ponytail: a text tool needs no audio.

## Strings

| key | ko | en |
|---|---|---|
| appTitle | 글자수 세기 | Character Counter |
| placeholder | 여기에 글을 쓰거나 붙여 넣으세요. 글은 이 기기 밖으로 나가지 않아요. | Type or paste your text here. It never leaves this device. |
| withSpaces | 공백 포함 | With spaces |
| withoutSpaces | 공백 제외 | Without spaces |
| utf8 | UTF-8 | UTF-8 |
| b2 | 2바이트 | 2-byte |
| words | 어절 | Words |
| lines | 줄 | Lines |
| paras | 문단 | Paragraphs |
| pages | 원고지 약 {n}매 | ~{n} manuscript pages |
| bytesUnit | 바이트 | bytes |
| charUnit | 자 | chars |
| details | 자세히 | Details |
| target | 목표 | Target |
| none | 없음 | None |
| custom | 직접 입력 | Custom |
| customPh | 목표 글자수 | Target length |
| left | {n}{unit} 남음 | {n} {unit} left |
| over | +{n}{unit} 초과 | {n} {unit} over |
| exact | 딱 맞췄어요! | Right on target! |
| copy | 복사 | Copy |
| tidy | 공백 정리 | Tidy spaces |
| clear | 지우기 | Clear |
| copied / copyFail | 복사했어요 / 복사하지 못했어요. 직접 선택해 복사해 주세요 | Copied / Could not copy. Please select and copy manually. |
| cleared | 지웠어요 | Cleared |
| tidied | 정리했어요 | Tidied |
| nothingToTidy | 정리할 공백이 없어요 | Nothing to tidy |
| undo | 되돌리기 | Undo |
| empty | 글이 비어 있어요 | The text is empty |
| saveOn / saveOff | 이 기기에 임시 저장 중 / 임시 저장 꺼짐 | Saving draft on this device / Draft saving off |
| saveOffNote | 공용 PC라면 꺼 두세요 | Turn this off on a shared computer |
| customInvalid | 1~100000 사이 숫자를 넣어 주세요 | Enter a number from 1 to 100000 |

## localStorage (in try/catch, prefix `cc:`)

- `cc:save`: "1" or "0", default "1". Turning it off immediately deletes `cc:draft`.
- `cc:draft`: the text, written with a 500 ms debounce, and only while saving is on.
- `cc:target`: a number, or "0" for none. The default is "0".
- `cc:basis`: "with", "without", "utf8" or "b2". The default is "with".

If a write throws (quota exceeded on very long text), show the toast saveOff once and keep working in memory.

## Edge cases

- **Empty text:** every count is 0, pages are 0, and no exact stamp fires even if the target is 0.
- **Emoji with skin tones or ZWJ sequences:** they count as 1 in the grapheme counts and per code point in the 2-byte count. This is documented in about.
- **No Intl.Segmenter** (old browsers): use the `Array.from` fallback with no error.
- **Pasting 200k+ characters:** debounced recount, no freeze, and the text area stays responsive. Don't limit length.
- **Undo after clear or tidy:** restores both the text and the selection. Starting to type again drops the undo snapshot.
- **Copy:** `navigator.clipboard.writeText`, falling back to a hidden textarea with `execCommand('copy')`. Empty text shows the toast `empty`.
- **Custom target:** reject non-numbers, 0, negatives or values over 100000 with the inline hint customInvalid, keeping the previous target. Decimals are floored.
- **Resize, rotation or keyboard open:** recompute the compact mode from `visualViewport` and never scroll the page.
- **Blocked storage:** everything works, and the save toggle shows off.
- **`location.hash === '#demo'`** (QA thumbnails only): prefill a 2-paragraph bilingual sample of about 480 characters, set the target to 500 with basis `with`, and don't save it to storage.
- **Language:** `?lang=` is respected, `<html lang>` is set, and number formatting follows the language.

## Must not

- No network of any kind, and no `fetch`, analytics or external fonts. The text never leaves the device.
- Don't name or imitate real job sites, word processors or exam rules. Don't claim "○○ 사이트 기준".
- Don't run spell checking, grammar checks or AI rewriting, and don't send text anywhere.
- No alert, confirm, prompt, window.open or navigation. No sound.
- Don't auto-focus the text area on touch devices. Never scroll the page itself.
- Never change the user's text without a matching undo (tidy and clear both need undo).
