# Review 2026-11-27-geminid-wish-catch

## Blocking

1. Meteors can be catchable behind the HUD at mobile widths. At 320 × 480, a valid meteor can have its bright head offscreen while its remaining trail passes behind the score box. The hit test still awards points for tapping that box. Keep catchable trails visible or exclude HUD-covered portions from hit testing.
2. Empty taps in the bottom 64 px of the sky skip the combo reset. A tap at `(160, 465)` in a 320 × 480 viewport preserved a five-catch combo and left `emptyTaps` unchanged. Count taps on exposed sky as misses, including beside the footer controls.
3. The wish field truncates before trimming. Pasting four leading spaces followed by 20 digits leaves only 16 digits on the result card. Trim before applying the 20-code-point limit so whitespace cannot consume the wish allowance.

## Improvements

1. Add a brief Korean and English control hint on the start screen. The current subtitle explains tapping, and the metadata explains keyboard timing and decoys. Players opening the game directly would benefit from seeing those rules before the round.
2. Align the on-screen result and PNG. The visible result uses a responsive HTML card with a flat title stamp, while the export uses the specified 360 × 560 canvas with a rotated stamp. Share the visual treatment while preserving the accessible result text.
3. Verify both languages in a browser at 320–390 px wide, including focus, touch, reduced motion, and PNG download. All 89 repository tests passed. Static checks found Korean and English coverage, 48 px button heights, visible focus styles, and no network calls, dialogs, `eval`, or `innerHTML`. The browser launch required a temporary profile, and its approval request failed, so the live checks remain unverified.

## Verdict

CHANGES