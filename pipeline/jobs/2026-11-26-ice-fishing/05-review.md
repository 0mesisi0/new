# Review 2026-11-26-ice-fishing

## Blocking

1. **The focused mute button can strike or reel instead of toggling sound.** Tab to mute during play and press Enter or Space during a strike or reel. The global handler suppresses native button activation and routes the key to fishing. Give focused buttons priority and keep `M` available throughout the round. [Keyboard handler](/C:/work/haruhanpan/play/items/ice-fishing/index.html:516)
2. **The countdown slows down below 20 fps.** The frame loop caps elapsed time at 50 ms before subtracting it from the round timer or adding it to overtime. At 10 fps, a 60-second round takes about 120 visible seconds and the 8-second overtime can take about 16. Track visible elapsed time for both deadlines and keep the cap for physics. [Frame loop](/C:/work/haruhanpan/play/items/ice-fishing/index.html:1306)
3. **The urgent timer drops to about 2.9:1 contrast.** The last-ten-seconds animation fades the entire clock to 55% opacity, including its 18 px text. Keep the text and its background opaque and pulse a border or another separate indicator. [Clock styles](/C:/work/haruhanpan/play/items/ice-fishing/index.html:22)

## Improvements

1. Remove decorative canvas motion in reduced-motion mode. The CSS animations and screen shake are disabled, but the catch still spins through a full turn and the snapped line still whips. A static catch pose would preserve the feedback. [Line animation](/C:/work/haruhanpan/play/items/ice-fishing/index.html:1195) · [Catch animation](/C:/work/haruhanpan/play/items/ice-fishing/index.html:1286)
2. Add localized keyboard hints in the game itself. The aim and reel hints describe touch, while the keyboard controls are documented in the surrounding page’s metadata. Include arrows or W/S for aiming and Space or Enter for striking and reeling. [Game strings](/C:/work/haruhanpan/play/items/ice-fishing/index.html:120) · [Item metadata](/C:/work/haruhanpan/play/items/ice-fishing/meta.json)
3. Update the category list in `play/ITEMS.md`. The item’s `games` category matches the idea, the site registry, and the validator. [Item guide](/C:/work/haruhanpan/play/ITEMS.md:21) · [Category registry](/C:/work/haruhanpan/play/src/site.mjs:13)
4. Add a native touch smoke test for dragging, striking, canceling a hold, and copying from the site iframe. Browser layout checks at 320 and 390 px showed 48 px buttons, and simulated input covered keyboard aiming, pointer cancellation, and multi-touch filtering. Native touch and clipboard behavior remain unverified. Both locales contain the requested strings, all 74 repository tests passed, and the source check found no network calls, dialogs, `eval`, or `innerHTML`.

## Verdict

CHANGES