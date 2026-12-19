# Review 2026-11-27-korean-age-calculator-2027

## Blocking

1. **Stale results still look current.** Enter `19950314`, then replace it with `20230231`. The calculator keeps the previous ages and disables Copy, but the result text stays at full opacity. Pressing Escape also leaves the old result visible with no error message. Implement the specified stale treatment and add a Korean and English status that identifies the values as the last valid result. Keep the text readable when dimming the card. [index.html:165](/C:/work/haruhanpan/play/items/korean-age-calculator-2027/index.html:165)
2. **Keyboard focus jumps out of visual order.** After Remember, Tab reaches Copy and Reset at the bottom of the result, then jumps back up through the three information toggles. In a short card, this can scroll past the age details and then back up. Align the DOM and visual order while preserving the required relative order of the primary controls. [index.html:350](/C:/work/haruhanpan/play/items/korean-age-calculator-2027/index.html:350)

## Improvements

1. Distinguish the selected reference date from today in the birthday and newborn messages. For example, choosing March 14, 2027 as the reference date for a March 14 birth displays “It’s your birthday today!” even when that date is in the future. [index.html:712](/C:/work/haruhanpan/play/items/korean-age-calculator-2027/index.html:712)
2. Reconcile the fixed January 1, 2027 promise in both metadata descriptions with the rolling projection. A 2027 reference date produces a January 1, 2028 projection, as the calculation spec requires. [meta.json:9](/C:/work/haruhanpan/play/items/korean-age-calculator-2027/meta.json:9) · [index.html:565](/C:/work/haruhanpan/play/items/korean-age-calculator-2027/index.html:565)
3. Complete browser verification at 320, 360, and 390 px. Automatic approval failed for the temporary Chrome profile, so the layout, touch targets, focus visibility, contrast, native date picker, and reduced-motion styling received source review only. All 96 repository tests and `#test` passed. A Node harness verified both language dictionaries, the specified paste formats, leap-day results, storage behavior, and the clipboard payload. Source inspection found no external requests, dialogs, `eval`, or `innerHTML`.

## Verdict

CHANGES