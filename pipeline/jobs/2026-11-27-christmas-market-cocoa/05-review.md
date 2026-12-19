# Review 2026-11-27-christmas-market-cocoa

## Blocking

1. **The HUD covers the order at 320 × 390 CSS pixels.** In Chromium, the order card spans y = −4 to 50 while the HUD spans y = 0 to 48. The cocoa name, topping icons and mini fill line sit behind the HUD in both languages. The card is readable at 320 × 480. Reserve enough queue height for the order card on short screens. [Layout](/C:/work/haruhanpan/play/items/christmas-market-cocoa/index.html:20)
2. **The advertised keyboard shortcuts change with focus.** With Pour or the cup focused, Enter starts pouring instead of serving. With a cocoa button focused, Space bypasses the pour handler. Both behaviors were reproduced in Chromium. Route the gameplay shortcuts consistently while preserving keyboard access to the individual controls. [Keyboard handler](/C:/work/haruhanpan/play/items/christmas-market-cocoa/index.html:1264)
3. **Screen-reader users receive no announcement when the front order changes.** The order text and topping names appear in the accessibility tree, but the screen reader has no live notification when a customer is served or leaves. Announce the new cocoa type, target fill and topping counts once per customer. [Order updates](/C:/work/haruhanpan/play/items/christmas-market-cocoa/index.html:261)

## Improvements

1. Update `play/ITEMS.md` to include `games` in its category example. The item metadata follows the idea spec and the active category registry. [Item guide](/C:/work/haruhanpan/play/ITEMS.md:21) [Category registry](/C:/work/haruhanpan/play/src/site.mjs:13)
2. Add browser regression coverage for the short layout, focus-dependent shortcuts and touch cancellation. The 86 repository tests passed, and the sampled play controls met the 44 px target minimum. Source inspection found 56 paired Korean and English strings, reduced-motion handling, and no network calls, dialogs, `eval`, or `innerHTML`. Live multitouch and release outside the window remain unverified. [Pointer handling](/C:/work/haruhanpan/play/items/christmas-market-cocoa/index.html:1240)

## Verdict

CHANGES