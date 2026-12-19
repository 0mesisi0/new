# Review 2026-11-26-snow-crystal-lab

## Blocking

1. **The cloud-pad marker has low contrast in the default zone.** Its `#7fb4ff` ring matches the dendrite background, and its white center has only 2.13:1 contrast against that background. Add a dark outer stroke so the marker stays visible in every zone. [index.html](/C:/work/haruhanpan/play/items/snow-crystal-lab/index.html:764)
2. **Closing the collection loses the keyboard user’s place.** With focus on the cloud pad, press `D`, then `Esc`. Focus moves to the Collection button, so pressing `Enter` immediately reopens the sheet. Restore focus to the element that was focused when the sheet opened. [index.html](/C:/work/haruhanpan/play/items/snow-crystal-lab/index.html:834)
3. **Map labels are hard to read at 390 px.** The English “Needle zone” is squeezed to 38% of its natural width and the Korean equivalent to 51%. Use shorter map labels in both languages or hide individual labels when they cannot fit. Keep the full names in the live readout. [index.html](/C:/work/haruhanpan/play/items/snow-crystal-lab/index.html:730)

## Improvements

1. Make the `A`, `S`, `D`, and `Esc` shortcuts discoverable in both languages. The pad’s keyboard help currently covers only the arrow keys and Shift. [index.html](/C:/work/haruhanpan/play/items/snow-crystal-lab/index.html:190)
2. Skip canvas redraws while the scene is static under reduced motion. The animation loop currently repaints the idle and finished scenes every frame, even though the background flakes are stationary. [index.html](/C:/work/haruhanpan/play/items/snow-crystal-lab/index.html:1007)

All 77 item validation tests passed. Chromium checks covered both languages at 320 and 390 px, 44 px button heights, and keyboard event handling. Source inspection covered pointer capture, reduced motion, both string dictionaries, and PNG export. Touch gestures and the downloaded PNG remain unverified end to end. The browser recorded no HTTP requests during the checks, and the source contains no native dialog calls, `eval`, or `innerHTML` assignments.

## Verdict

CHANGES