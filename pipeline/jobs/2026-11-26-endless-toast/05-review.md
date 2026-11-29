# Review 2026-11-26-endless-toast

## Blocking

1. **Presenter controls are clipped in the published mobile iframe.** The site’s stage sizing gives a 320 × 568 phone an iframe about 235 × 418 px. At that iframe size, Chromium showed only 6 px of the English Close button and 13 px of Next. Make the presenter fit the iframe and keep the full 44 px targets visible. [Presenter layout](C:/work/haruhanpan/play/items/endless-toast/index.html:88), [Site stage sizing](C:/work/haruhanpan/play/src/style.css:56)
2. **Feed Enter opens a card the user has scrolled past.** Focus card #1, press PageDown twice, then press Enter. Card #3 is nearest the top, but the handler lets the still-focused #1 button open. Move focus to the feed when its scroll shortcuts run so Enter follows the visible card. In presenter mode, Space and Enter also activate whichever button has focus. Clarify that scope in both languages if native button activation is intentional. [Keyboard handler](C:/work/haruhanpan/play/items/endless-toast/index.html:1386)
3. **Milestones shift the seed away from the displayed card number.** The spec seeds card `n` with `n`, but displayed card #51 uses ordinal 50, and the offset grows at each milestone. Use the displayed number in the seed, or specify that displaced toasts keep a separate ordinal and define how that ordinal behaves at tier boundaries. [Card generation](C:/work/haruhanpan/play/items/endless-toast/index.html:762), [Seed specification](C:/work/haruhanpan/pipeline/jobs/2026-11-26-endless-toast/02-idea.md:64)

## Improvements

1. Announce the new toast number and call when the presenter advances so screen-reader users get feedback while focus stays on a navigation button. [Presenter update](C:/work/haruhanpan/play/items/endless-toast/index.html:1212)
2. Add `weird` to the category list in `ITEMS.md`. The item’s metadata follows the idea spec, and the site and validator already accept the category. [Item guide](C:/work/haruhanpan/play/ITEMS.md:21), [Site categories](C:/work/haruhanpan/play/src/site.mjs:15)
3. Add an iframe-sized interaction check. All 71 repository tests passed, and direct Chromium checks at 320 and 390 px wide by 480 px tall showed readable Korean and English layouts with 44 px controls. The static review covered bilingual strings, contrast, focus, reduced-motion rules, network and native-dialog APIs, `eval`, and escaping of stored text. Native touch gestures, clipboard behavior, and reduced-motion emulation still need a browser pass.

## Verdict

CHANGES