# Review 2026-11-26-card-deduction-calculator-2026

## Blocking

1. **The `C` and `R` shortcuts only work on their matching buttons.** With focus on the page, `C` does nothing and `R` never opens the inline reset confirmation. The brief requires both shortcuts outside input fields. Provide that behavior with a way to disable or remap the single-letter shortcuts. [index.html](C:/work/haruhanpan/play/items/card-deduction-calculator-2026/index.html:804)
2. **The spending track’s zones are hard to distinguish.** Green and gold have only 1.41:1 contrast against each other, and the two threshold grays have 1.19:1 contrast. Add distinct boundaries or patterns so users can read the track without relying on color alone. [index.html](C:/work/haruhanpan/play/items/card-deduction-calculator-2026/index.html:95)
3. **The spending form points to the wrong year after December 31.** The countdown correctly switches to “Calculated for 2026 spending,” while the form still asks for spending “this year” and the metadata repeats that wording. A January 2027 visitor can enter 2027 spending and get a result under the 2026 rules. Name 2026 explicitly in both languages. [index.html](C:/work/haruhanpan/play/items/card-deduction-calculator-2026/index.html:338) · [meta.json](C:/work/haruhanpan/play/items/card-deduction-calculator-2026/meta.json:15)

## Improvements

1. Make the December savings agree with the difference between the displayed before-and-after estimates. With salary `4,001`, credit spending `2,801`, and planned spending `100`, the debit tile shows ₩49,314 saved at 16.5%, while the displayed estimates differ by ₩49,315 after rounding. [index.html](C:/work/haruhanpan/play/items/card-deduction-calculator-2026/index.html:633)
2. Clarify what belongs in the culture field. The “gyms” label can lead users to include a full personal-training package. Ask them to use the eligible facility-use amount from their year-end statement. [index.html](C:/work/haruhanpan/play/items/card-deduction-calculator-2026/index.html:344) · [Enforcement Decree, Article 121-2](https://www.law.go.kr/LSW/lsSideInfoP.do?ancYnChk=0&chrClsCd=010202&docCls=jo&efYd=20260918&joBrNo=02&joNo=0121&lsiSeq=288915&urlMode=lsScJoRltInfoR)
3. Reconcile the copy format with the brief’s privacy goal. The required copy text includes the exact threshold, which reveals gross salary when multiplied by four. Tell users what the copy contains or revise the share format in the brief. [index.html](C:/work/haruhanpan/play/items/card-deduction-calculator-2026/index.html:717)
4. Finish interaction testing in the site iframe. Chromium snapshots covered both languages at 320, 360, and 390 px, and the item validator and all 10 calculator self-tests passed. Source inspection found no network or dialog calls, no `eval`, and only fixed field names interpolated into `innerHTML`. Browser permissions blocked interactive checks of keyboard input, touch dragging, clipboard behavior, and reduced-motion settings. [index.html](C:/work/haruhanpan/play/items/card-deduction-calculator-2026/index.html:431)

## Verdict

CHANGES