# Review 2026-11-27-glass-ornament-blower

## Blocking

1. **Enter hangs the ornament even when “Blow again” is focused.** In `index.html:998`, the document-level shortcut cancels native Enter activation on every decoration control except Sound. Tab to “Blow again” and press Enter, and the draft is saved to the tree. Enter also hangs the draft when a color or pattern button has focus. Preserve native Enter activation on focused buttons and use the hang shortcut when focus is outside them.

## Improvements

1. Give the focusable tree canvas an explicit focus ring and localized instructions for browsing ornaments with Left and Right. Its current accessible name identifies the tree, but gives no indication that arrow keys reveal each ornament’s grade.
2. Give the sound toggle a stable localized label and use `aria-pressed` to convey its state. The current combination can announce “Sound off, pressed” while sound is enabled.
3. Update the category list in `play/ITEMS.md`. The item’s `cool` category matches the idea brief and the site’s category definitions, and all 90 repository tests passed.
4. Complete the browser check at 320–390 px in both languages. The CSS specifies 48 px buttons, 44 px swatch faces, and the required two-row layout at 320 px. Primary button text computes to about 4.51:1 contrast, and the reduced-motion branches are present. Headless Chrome could not start under the sandbox, and escalation was rejected, leaving rendered layout and touch behavior unverified.
5. Keep the current localization and security coverage. Both dictionaries contain all 37 keys, every `data-text` key resolves in both languages, and the metadata is bilingual. Static review found no network calls, dialogs, `eval`, or `innerHTML`.

## Verdict

CHANGES