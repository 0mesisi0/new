# Review 2026-11-27-icicle-chimes

## Blocking

1. A drag can keep melting an icicle after the pointer leaves its hit area. Once a hold starts, `pointermove` uses only the horizontal column, so dragging above the roof or below the tip can still ring and melt icicles. Keep the full hit area active during drags and clear the melt timer when the pointer leaves it. (`index.html:964–1001`)
2. The melt icons and keyboard focus outlines can blend into the snow cap. Against the specified snow color, the icon color is about 1.2:1 and the focus outline about 1.0:1. Give both a contrasting backing or edge so the controls and focus remain visible across the roof. (`index.html:50–58`, `index.html:94`)

## Improvements

1. Keep the toolbar and melt controls in separate rows at short viewport heights. At 320 × 390 CSS px, their boxes overlap, and the melt buttons intercept the lower portion of the toolbar’s 44 px targets. This finding is based on CSS inspection. (`index.html:29–42`, `index.html:60–79`, `index.html:161–162`)
2. Scope the single-letter shortcuts to the focused play controls or provide a way to turn them off. The document-wide handler currently accepts them from any focus position. (`index.html:1048–1064`)
3. Update `play/ITEMS.md` to list `cool` as a valid category. The idea spec and site configuration both use it, and `meta.json` passes the repository validator.

## Verdict

CHANGES