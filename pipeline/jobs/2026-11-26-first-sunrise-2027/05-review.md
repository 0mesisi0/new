# Review 2026-11-26-first-sunrise-2027

## Blocking

1. **The `S` and `C` shortcuts only work when their corresponding buttons have focus.** In Chromium, pressing `S` on a focused ranking row left Sunrise selected. The handler also ignores `C` unless the Copy button has focus. Make both shortcuts work while users navigate the results, and preserve normal typing in the coordinate fields. [index.html](/C:/work/haruhanpan/play/items/first-sunrise-2027/index.html:700)
2. **The selected row is difficult to distinguish visually.** Its orange border has a 2.21:1 contrast ratio against the selected row’s fill, below the 3:1 threshold for a visual state indicator. Darken the border or add a high-contrast selection marker. [index.html](/C:/work/haruhanpan/play/items/first-sunrise-2027/index.html:122)

## Improvements

1. Keep the keyboard-focused spot focused when switching modes if that spot exists in both lists. Switching currently moves focus to the selected spot, which can interrupt browsing. [index.html](/C:/work/haruhanpan/play/items/first-sunrise-2027/index.html:589)
2. Restore the specified English metadata title, “First Sunrise 2027 – New Year Sunrise Times.” The current title repeats “Sunrise.” [meta.json](/C:/work/haruhanpan/play/items/first-sunrise-2027/meta.json:15)
3. Complete prepublish verification on a touch device and in the deployed iframe. All 69 item tests and the four solar reference assertions passed. Chromium checks at 320 × 480 and 390 × 480 in both languages found no page overflow or undersized controls. Source inspection found no network calls, dialogs, `eval`, or `innerHTML`. Touch swiping, deployed clipboard behavior, and the spec’s external checks against KASI figures and spot coordinates remain unverified.

## Verdict

CHANGES