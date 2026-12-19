# Review 2026-11-27-hometown-donation-tax-credit-2026

## Blocking

1. Invalid donation input leaves a stale estimate. Enter `500000`, then replace it with `abc`. The result and copied summary still use ₩500,000. Apply the spec’s zero fallback to invalid donation input while keeping the validation message visible. [Input handling](C:/work/haruhanpan/play/items/hometown-donation-tax-credit-2026/index.html:704)
2. The compact comparison table makes individual data cells clickable even though they are only about one line tall. At 320–390 px wide and 760 px tall, those cells fall short of the required 44 px tap target. Keep activation on the full-size amount buttons or give the clickable cells a 44 px hit area. [Table styles](C:/work/haruhanpan/play/items/hometown-donation-tax-credit-2026/index.html:159) · [Click handlers](C:/work/haruhanpan/play/items/hometown-donation-tax-credit-2026/index.html:694)
3. The document-wide `C` shortcut can overwrite the clipboard from unrelated controls and has no way to disable or remap it. Scope `C` to the focused Copy button or provide a shortcut setting. [Keyboard handler](C:/work/haruhanpan/play/items/hometown-donation-tax-credit-2026/index.html:796) · [WCAG 2.1.4](https://www.w3.org/WAI/WCAG21/Understanding/character-key-shortcuts.html)

## Improvements

1. Label the comparison as using standard rates before any personal tax cap. Label the displayed cost and gain as estimates at the maximum gift value when the gift is enabled. The main estimate and comparison can otherwise show different credits for the same donation without explaining why. [Result rendering](C:/work/haruhanpan/play/items/hometown-donation-tax-credit-2026/index.html:574) · [Ministry of the Interior and Safety](https://www.mois.go.kr/frt/sub/a06/b06/hometownLovedonation/screen.do)
2. Clarify the deadline in both languages. The badge stays open through device-local midnight, while the official Hometown Love e-Um portal lists 23:30 as the end of its daily donation window. Distinguish the December 31 tax-year date from the payment cutoff. [Deadline logic](C:/work/haruhanpan/play/items/hometown-donation-tax-credit-2026/index.html:505) · [Official portal](https://www.ilovegohyang.go.kr/main.html)
3. Use an outline or another stronger visual cue for selected chips. The selected and default fills have about 1.14:1 contrast against each other, making selection hard to distinguish. [Chip styles](C:/work/haruhanpan/play/items/hometown-donation-tax-credit-2026/index.html:83)
4. Update the spec’s 2027 proposal wording to match the verified December 2 Assembly vote already reflected in both languages. Align the English metadata title with the calculator title and include the ₩5 million and ₩20 million presets in both metadata instructions. [Metadata](C:/work/haruhanpan/play/items/hometown-donation-tax-credit-2026/meta.json:7) · [Assembly vote record](https://watch.peoplepower21.org/BillDetail/2223419)
5. Complete the browser check at 320 and 390 px for overflow, focus visibility, slider dragging, touch scrolling, and clipboard behavior inside the iframe. Chrome could not launch in the sandbox, and the escalation request failed. All 92 repository tests and the calculator self-test passed. Source review confirmed Korean and English string-key coverage and reduced-motion handling, and found no network calls, dialogs, `eval`, or user-input `innerHTML`.

## Verdict

CHANGES