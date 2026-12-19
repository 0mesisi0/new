# Review 2026-11-27-garaetteok-slicer

## Blocking

1. **An automatic cut can score a Perfect and unlock Ruler-Straight.** [`index.html:307`](/C:/work/haruhanpan/play/items/garaetteok-slicer/index.html:307) clamps the automatic cut to the remaining log length before grading it. I reproduced this in both locales by making 14 exact cuts and waiting. The last 22 units scored a fifteenth Perfect, added 250 points, and cost no life. Force the Too Thick grade when the automatic cut fires and clamp only the amount of rice cake consumed.
2. **The screen-reader timing cue arrives too late to play reliably.** [`index.html:299`](/C:/work/haruhanpan/play/items/garaetteok-slicer/index.html:299) adds “Slice now!” to a polite live region only once the Perfect window opens. At top speed that window lasts about 52 ms, which can expire before the announcement begins. Provide an adjustable or advance timing cue that gives players time to respond using the keyboard.
3. **Tab can leave the pause and result overlays.** [`index.html:435`](/C:/work/haruhanpan/play/items/garaetteok-slicer/index.html:435) and [`index.html:492`](/C:/work/haruhanpan/play/items/garaetteok-slicer/index.html:492) move focus into the overlays, but neither overlay wraps Tab or Shift+Tab. In the embedded game, focus can move into the host page while the overlay remains open, so resume and retry shortcuts stop reaching the game. Keep focus within the active overlay and return it to the play area on resume or retry.

## Improvements

1. Increase contrast for the cut guide and empty bowl pips. The dashed guide measures about 2.4–2.9:1 against the board palette at full opacity. The empty pips measure about 1.4:1 against the bright counter color. Both communicate gameplay state.
2. Add the chop keys to the bilingual start instructions and provide an on-screen pause control for touch players. The current start copy explains the goal, and manual pause requires P or Escape.
3. Update the category example in [`play/ITEMS.md:21`](/C:/work/haruhanpan/play/ITEMS.md:21) to match the site category list. [`meta.json:4`](/C:/work/haruhanpan/play/items/garaetteok-slicer/meta.json:4) uses `games`, which matches the idea brief and passes the repository validator.
4. Complete the visual and input checks in Chromium at 320×480 and 390 px wide. All 88 repository tests passed. Source inspection confirmed paired Korean and English strings, 48 px minimum button heights, the specified reduced-motion branches, and no network calls, browser-dialog APIs, `eval`, or `innerHTML`. The sandbox blocked Chromium’s temporary profile, and the approval request failed, so clipping, touch behavior, and focus appearance remain unverified in the browser.

## Verdict

CHANGES