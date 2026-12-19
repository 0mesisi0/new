# Review 2026-11-26-windowsill-scallion

## Blocking

1. Keyboard focus falls back to the page body after planting and after selecting a talk phrase. Confirmed in Chromium at 320 px. When HOME appears or the care lock ends, move focus to an enabled control so keyboard users can continue from a visible focus indicator. [index.html](C:/work/haruhanpan/play/items/windowsill-scallion/index.html:615)
2. The next-generation name can exceed the eight-character limit. After harvesting a root named `Longname` for the third time, the English field contains `Longname #2`. The programmatic prefill bypasses `maxlength`, and planting saves the full value. Fit the base name and generation suffix within the limit. [index.html](C:/work/haruhanpan/play/items/windowsill-scallion/index.html:522)
3. Harvesting can use yesterday’s height and day count just after midnight. Leave HOME open across midnight and press `H` or tap the scissors before the next 30-second check. The cut is recorded before overnight growth is applied. Run the date rollover before checking harvest eligibility or calculating the result. [index.html](C:/work/haruhanpan/play/items/windowsill-scallion/index.html:629)
4. A 40 px swipe can harvest without touching a visible leaf. Near the top of a wilted plant, the tallest leaf bends away from the centerline, but the swipe still registers when it crosses that centerline within the height range. Use the displayed stem geometry for hit testing and retain the scissors button and `H` shortcut. [index.html](C:/work/haruhanpan/play/items/windowsill-scallion/index.html:1340)
5. The name field’s border has about 1.36:1 contrast against its fill. Darken the unfocused boundary so the field remains easy to identify before it receives focus. [index.html](C:/work/haruhanpan/play/items/windowsill-scallion/index.html:108)

## Improvements

1. Display the actual gain near the 30 cm cap. At 29.7 cm, care adds 0.3 cm while the floating label reports `+0.6 cm`. Format the applied gain in both languages. [index.html](C:/work/haruhanpan/play/items/windowsill-scallion/index.html:592)
2. Clarify the harvest and retirement instructions in both metadata locales. The root retires on its third harvest, and the scissors button provides a tap alternative to swiping. The current “regrows up to three times” wording can imply a fourth harvest. [meta.json](C:/work/haruhanpan/play/items/windowsill-scallion/meta.json:10)
3. Update the category list in `play/ITEMS.md`. The idea and item metadata agree on `weird`, and the item validator accepts it through the site’s category list. [ITEMS.md](C:/work/haruhanpan/play/ITEMS.md:21)
4. Add a hosted iframe regression check for touch swipes, clipboard fallback, and save reloads. The item validator passed, and the Korean and English demo controls fit at 320 and 390 px in Chromium. Source inspection found no network calls, native dialogs, `eval`, or user input passed to `innerHTML`. The browser checks used an inline page, so real touch and persistent storage remain unverified.

## Verdict

CHANGES