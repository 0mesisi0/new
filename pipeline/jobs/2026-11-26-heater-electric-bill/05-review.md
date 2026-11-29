# Review 2026-11-26-heater-electric-bill

## Blocking

1. **Typed usage can put the estimate in the wrong tier.** Entering `199` kWh silently becomes `200` kWh. In the November calculation, adding 1 kWh then shows ₩1,040 and a tier jump. With the usage entered, the estimate is ₩150 and stays in tier 1. Preserve whole-kWh values entered in the base field and use 10 kWh increments for its step buttons. [index.html](C:/work/haruhanpan/play/items/heater-electric-bill/index.html:509)
2. **The tier chart and numeric fields have low-contrast visual cues.** The gray and orange usage segments have about 1.44:1 and 1.73:1 contrast against the track, and the numeric input border has about 1.34:1 contrast against its fill. Use outlines, stronger colors, or patterns so users can distinguish the chart segments and identify the editable fields. [Tier chart](C:/work/haruhanpan/play/items/heater-electric-bill/index.html:119), [Numeric fields](C:/work/haruhanpan/play/items/heater-electric-bill/index.html:181), [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

## Improvements

1. **Commit preset changes when the user finishes typing.** Replacing the fan heater’s `2000` W with the same value digit by digit switches the selection to Custom because the intermediate values are treated as committed edits. Keep the live estimate and update the selected preset and saved custom values when the field is committed. [index.html](C:/work/haruhanpan/play/items/heater-electric-bill/index.html:619)
2. **Align the winter warning and marker with the calculation.** At `1,000.1` kWh, the surcharge badge appears even though billing rounds to `1,000` kWh and applies no surcharge. At `901` kWh, the 1,000 kWh marker is drawn at the end of a scale labeled `991 kWh`. Use billed usage for the badge and extend the scale to include 1,000 whenever the marker is visible. [index.html](C:/work/haruhanpan/play/items/heater-electric-bill/index.html:679)
3. **Make live results and the copy shortcut accessible.** Add a polite announcement for the settled monthly estimate. Provide a way to disable or remap the document-wide `C` shortcut so speech input cannot trigger a copy unexpectedly. [Result updates](C:/work/haruhanpan/play/items/heater-electric-bill/index.html:700), [Copy shortcut](C:/work/haruhanpan/play/items/heater-electric-bill/index.html:809), [WCAG character key shortcuts](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html)
4. **Finish interaction QA in the published iframe.** All 73 repository tests and the tariff self-check passed. Korean and English demo snapshots at 320 and 390 px showed 44 px or larger control boxes. Source inspection found localized UI and metadata, reduced-motion handling, no network or dialog calls, no `eval`, and `innerHTML` built from fixed strings. Browser approval restrictions blocked interaction checks, so keyboard focus under the sticky card, touch dragging, clipboard behavior, and maximum-value rendering still need a browser pass.

## Verdict

CHANGES