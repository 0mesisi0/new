# Review 2026-11-27-feed-sack-sledding

## Blocking

1. **Keyboard shortcuts stop working when a button has focus.** The key handler returns before processing shortcuts on any focused button. Tab to Start and Arrow Up and W do nothing. Focus the sound button during play and the jump keys stop working. Game Over automatically focuses Retry, which disables the advertised R and C shortcuts on arrival. Preserve native Enter and Space button activation while handling the other game shortcuts. [index.html](/C:/work/haruhanpan/play/items/feed-sack-sledding/index.html:727)
2. **The speed cap cancels jumps at top speed on flat ground.** At 950 wu/s, a flat-ground jump initially sets `vy` to −430, but the limiter keeps `vx` at 950 and clamps `vy` to zero. The simulation reproduced this. Preserve upward velocity while capping total speed so players can still jump over obstacles. [index.html](/C:/work/haruhanpan/play/items/feed-sack-sledding/index.html:419)
3. **The QA demo can crash before performing its required flip.** The autopilot looks for a narrow launch window on a steep downhill segment. In fixed-step simulations seeded for December 20 and 21, 2026, it hit an obstacle before attempting a flip. Use a reachable jump window and verify that the demo clears obstacles and completes its flip across daily seeds. [index.html](/C:/work/haruhanpan/play/items/feed-sack-sledding/index.html:524)

## Improvements

1. Give the start title a solid high-contrast backing. Its dark fill measures about 2.7:1 against the sky near the text, below 3:1 for large headings before accounting for the white shadow. [index.html](/C:/work/haruhanpan/play/items/feed-sack-sledding/index.html:39)
2. Align the clean-landing reward with the pitch and metadata. An aligned landing without a flip can award 10 points, while the speed boost requires a counted flip. Either grant the boost on the advertised landing or update the descriptions in both languages. [index.html](/C:/work/haruhanpan/play/items/feed-sack-sledding/index.html:465)
3. Update `ITEMS.md` to list `games` as a valid category. The item matches the idea and the site’s category registry, and its targeted repository test passes. [ITEMS.md](/C:/work/haruhanpan/play/ITEMS.md:19) · [site.mjs](/C:/work/haruhanpan/play/src/site.mjs:13)
4. Add browser coverage for both languages at 320–390 px, including touch cancellation, visible keyboard focus, and reduced motion. Source review confirmed 48 px minimum button targets, bilingual copy, reduced-motion rules, and the absence of network calls, dialogs, `eval`, and unsafe HTML insertion. Browser execution was blocked, so mobile rendering and native touch behavior remain unverified.

## Verdict

CHANGES