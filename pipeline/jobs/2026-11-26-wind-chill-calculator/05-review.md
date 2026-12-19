# Review 2026-11-26-wind-chill-calculator

## Blocking

1. The outfit illustration is hidden from assistive technology, and the live result announces only the tier number and tagline. At level 6, “Your ears will complain” leaves out the hat and earmuffs. Add a localized description of the clothing shown at each tier so screen-reader users get the same recommendation.
2. The single-letter `U` and `C` shortcuts run with focus on the page body, any button, or either slider. This can trigger unit switching or copying during speech input. Preserve the shortcuts with an opt-out, a modifier, or a focus scope tied to the relevant control.

## Improvements

1. Improve selection contrast. The level 1 dot has about 1.8:1 contrast against white, and the selected wind preset’s background has about 1.04:1 contrast against the unselected background. Add a dark outline or another visible selection marker.
2. Include the current unit in the localized accessible name or description of the wind number box. Its current label, “Wind speed,” omits whether the value is in m/s or km/h.
3. Round converted values for display while retaining full precision for calculation. Entering `0.1 m/s` and switching units shows `0.36000000000000004` in the number box. Clarify the threshold in both metadata translations as well. The stated `1.3 m/s` is below the implemented cutoff of `4.8 km/h`.
4. Verify both languages at 320×480 and 390×480, including touch dragging, keyboard focus, and clipboard fallback inside the iframe. The headless browser could not create its temporary profile in the sandbox, and the approval request failed, so those checks remain unverified. The item validation suite passed all 79 tests. Static review confirmed Korean and English string coverage, the formula examples and cutoff cases, reduced-motion handling, and the absence of network calls, dialogs, `eval`, or `innerHTML` writes.

## Verdict

CHANGES