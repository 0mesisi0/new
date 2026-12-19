# Review 2026-11-27-black-ice-commute

## Blocking

1. Space can toggle sound instead of walking. Tab to the mute button, then start by pressing the playfield. The `pointerdown` handler prevents the default focus change, so mute retains focus and consumes Space during play. Move focus into the playfield when the run starts and verify that Space walks after a pointer start or retry. `index.html:937–974`
2. Ice balance behaves differently from the spec. Releasing immediately replaces speed-dependent instability with forced recovery, even while the player is sliding quickly. Holding also caps how fast the lean can grow after the red warning. Both changes affect when the player falls. Implement the specified balance rule or update the spec and retune the game around the revised behavior. `index.html:398–429`
3. The English bus is missing its localized wordmark. Korean draws `하루`, while English draws a symbol because `strings.en.busBrand` is absent. Add the English wordmark to the dictionary. `index.html:95–119, 703–711`

## Improvements

1. Increase the contrast and size of the canvas labels. At a 480 px game height, `Sanded` renders at 9 px over a dotted surface, and the bus-stop label renders at roughly 7–8 px. A solid backing and a larger minimum size would help at 320 px wide. `index.html:637–642, 671–674`
2. Show the Space shortcut on the start screen in both languages. The in-game instruction explains holding and releasing, while the keyboard shortcut appears in the surrounding item metadata.
3. Finish browser verification at 320–390 px in both languages. All 81 item validation tests passed. Source and simulated-input checks covered the compact HUD, focus styling, 44 px mute and 56 px primary targets, reduced-motion settings, and pointer release handling. The source contains no network calls, dialogs, `eval`, or `innerHTML`. Headless Chrome access was blocked, so rendered layout and native touch behavior remain unverified.

## Verdict

CHANGES