# Review 2026-11-26-snowy-lofi-radio

## Blocking

1. **Undo breaks keyboard focus in the saved-tracks drawer.** Activating Undo restores the track and drops focus to the page body while the drawer is still open. The Undo button also sits outside the `aria-modal` drawer, where assistive technology may skip it. Put Undo inside the drawer and move focus to the restored row after activation. [Toast and Undo](C:/work/haruhanpan/play/items/snowy-lofi-radio/index.html:166) · [Favorite deletion](C:/work/haruhanpan/play/items/snowy-lofi-radio/index.html:470)
2. **The documented arrow shortcuts stop working when the volume slider has focus.** After using the slider, ↑ and ↓ adjust by 1 instead of 5, and → adjusts the slider instead of skipping the track. Make the focused slider behavior and the documented shortcuts agree. [Keyboard handler](C:/work/haruhanpan/play/items/snowy-lofi-radio/index.html:1602)

## Improvements

1. Keep the full English station name readable at 320 px. Chromium clipped it at 320 × 480. At 320, 360, and 390 px, both languages kept scrolling inside the panel, and the measured controls met the 44 px minimum. [Station styling](C:/work/haruhanpan/play/items/snowy-lofi-radio/index.html:31)
2. Add `radio` to the category list in the authoring guide. The item metadata matches the brief, and the site already registers and validates `radio`. [Authoring guide](C:/work/haruhanpan/play/ITEMS.md:21) · [Site categories](C:/work/haruhanpan/play/src/site.mjs:21)
3. Complete device verification for touch playback, live audio, and the sleep-timer fade. The browser checks covered layout and scripted drawer interactions. All 81 repository tests passed, both dictionaries contain the same 53 keys, and source inspection found no network calls, native dialogs, `eval`, or unsafe HTML insertion.

## Verdict

CHANGES