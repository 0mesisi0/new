# Review 2026-11-27-itchy-back-rescue

## Blocking

1. **The speed display covers playable targets at 320 × 480.** The speed label and opaque gauge overlap the lower center of the spawn region. A blotch or lotion bottle can spawn behind them and remain interactive while partly hidden. Reserve space for the gauge outside the spawn region or move it clear of the back. `index.html:62`, `index.html:357`, `index.html:420`, `index.html:432`, `index.html:1268`
2. **The sound button intercepts gameplay shortcuts when focused.** Tab to the sound button during play and Space toggles sound instead of scratching. Tab to it while paused and Enter toggles sound instead of resuming. The key handler reproduced both cases in isolation. Give the play surface a focus target, return focus there after starting or resuming, and scope shortcut handling to the active screen while preserving native button activation. `index.html:477`, `index.html:499`, `index.html:814`

## Improvements

1. Increase the minimum text size on compact screens. At 320 × 480, the start hints and result stats render at 9.75 CSS px and the result footnote at 9 CSS px. The HUD stays at 14 px and buttons retain a 48 CSS px minimum.
2. Expose itch and lotion locations with localized text or announcements. The keyboard can move and scratch, but the canvas currently provides the only cues for locating targets. Keep the sound toggle’s accessible name stable and use `aria-pressed` to convey its state.
3. Preserve the survival goal in the English metadata description. The idea’s wording exceeds the 160-character item guideline, so shorten it while retaining the instruction to last as long as possible.
4. All 94 repository tests passed. Both language dictionaries contain the required strings. Source review found no network calls, dialogs, `eval`, or user-controlled `innerHTML`. The main button and speech-bubble color pairs exceeded 8:1 contrast, and reduced-motion mode replaces the OUCH flash with an outline and suppresses shake. Headless browser execution was unavailable, so rendered layout and native touch behavior remain unverified.

## Verdict

CHANGES