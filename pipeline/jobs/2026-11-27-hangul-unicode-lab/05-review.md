# Review 2026-11-27-hangul-unicode-lab

## Blocking

1. Inspect tells users to join any conjoining jamo in Fix, even when NFC leaves the input unchanged (`index.html:737`). For example, U+115F is correctly classified as jamo, but Fix cannot join it. Show the notice only when NFC actually composes a Hangul sequence.
2. When both clipboard methods fail on a result longer than 20,000 code points, the fallback selects the truncated preview and its ellipsis (`index.html:499`, `index.html:559`). Give users a selectable copy of the full normalized text so a manual copy preserves every filename.
3. The unfocused Fix and Inspect fields have very faint boundaries (`index.html:68–75`). The border is 1.20:1 against the bench and 1.33:1 against the field fill. Increase the boundary contrast to 3:1 so users can identify the editable areas.

## Improvements

1. Highlight NFC changes that preserve the character count or reorder combining marks (`index.html:441–497`). For example, `a\u0315\u0300` becomes `à\u0315` with no highlight. Mark the affected grapheme when individual code points cannot be aligned.
2. Complete browser verification at 320 px and 390 px wide in both languages. The sandbox blocked Chromium from creating its temporary directory, and the escalation request failed. Source review covered the keyboard and touch handlers, 44 px button sizing, focus styles, and reduced motion. All 91 repository tests and the 11,172-syllable self-check passed. The Korean and English string keys match, and the item source contains no network calls, dialogs, `eval`, or `innerHTML`.

## Verdict

CHANGES