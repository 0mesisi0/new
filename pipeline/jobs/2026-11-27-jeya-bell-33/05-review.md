# Review 2026-11-27-jeya-bell-33

## Blocking

1. At 320 × 480, the sound button overlaps the final word `치기` in the Korean title. Reserve space for the button so the full title stays readable. [Start layout](C:/work/haruhanpan/play/items/jeya-bell-33/index.html:64)
2. **Ring again** resets the visual hum but leaves the previous run’s bell voices playing. The finale note schedules oscillators for up to 45 seconds, so it can carry into the next run. Fade out and stop the old voices on restart. [Restart](C:/work/haruhanpan/play/items/jeya-bell-33/index.html:276) · [Bell envelopes](C:/work/haruhanpan/play/items/jeya-bell-33/index.html:972)
3. The nonvisual hum cue comes too late to start a Deep Ring that lands inside the gold window. The cue fires about 1.28 seconds after impact. The minimum Deep Ring hold plus swing takes another 0.99 seconds, landing at 2.27 seconds after the window closes at 2.22. Add an earlier pull cue and explain the sequence in both languages. [Timing cues](C:/work/haruhanpan/play/items/jeya-bell-33/index.html:433)

## Improvements

1. Give the wish field a persistent bilingual label and a higher-contrast border. The English placeholder exceeds its available width at 320 px. [Wish field](C:/work/haruhanpan/play/items/jeya-bell-33/index.html:25)
2. Update `play/ITEMS.md` to list `cool`. The metadata matches the idea brief and passes the repository validator. [Item guide](C:/work/haruhanpan/play/ITEMS.md)
3. Add a device check for native touch capture, reduced motion, and result export. All 95 repository tests and five game self-checks passed. Chromium checks covered both languages at 320, 360, and 390 px, confirmed 48 px buttons, and exercised keyboard and touch handlers with synthetic events. Source review found no network calls, dialogs, `eval`, or `innerHTML`.

## Verdict

CHANGES