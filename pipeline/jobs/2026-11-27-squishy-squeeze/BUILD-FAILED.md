# Build failed

2026-11-28T18:12:50.019Z

```
npm test failed:
e-wrap-popper (2.134ms)
✔ item bungeoppang-budget (1.9946ms)
✔ item cat-vs-keyboard (1.6568ms)
✔ item chicken-leg-war (1.7108ms)
✔ item christmas-cake-price-compare (1.6423ms)
✔ item christmas-cake-slices (1.3433ms)
✔ item christmas-long-weekend (1.4699ms)
✔ item clock-out (1.511ms)
✔ item crank-carol-music-box (1.3208ms)
✔ item csat-after-plans (1.2202ms)
✔ item dns-address-trace (1.7061ms)
✔ item dongji-dumpling-puzzle (1.3429ms)
✔ item draft-detective (1.2913ms)
✔ item elevator-awkward (1.3844ms)
✔ item fish-cake-cart-asmr (1.2424ms)
✔ item gift-wrap-sprint (1.3387ms)
✔ item holiday-gift-swap-prompts (1.2923ms)
✔ item hoppang-fortune (1.3502ms)
✔ item hotteok-flip (1.2655ms)
✔ item kimbap-roll-timing (1.1569ms)
✔ item knit-sweater-depiller (1.2439ms)
✔ item lost-glove-bureau (1.5784ms)
✔ item midnight-snack-mission (1.2833ms)
✔ item migratory-bird-formation (1.2458ms)
✔ item mini-curling (1.1363ms)
✔ item monday-alarm (1.238ms)
✔ item new-year-countdown-clock (1.4138ms)
✔ item odd-bus-arrivals (1.388ms)
✔ item ondol-pipe-puzzle (1.3713ms)
✔ item overseas-shopping-cost-calculator (1.2253ms)
✔ item paper-smoother (1.2745ms)
✖ item pension-tax-credit-2026 (0.8047ms)
✔ item pocket-hand-warmer (1.7177ms)
✔ item popup-pileup (1.2911ms)
✔ item puffer-zip (1.3983ms)
✔ item ramen-wait (1.3611ms)
✔ item regex-playground (1.5839ms)
✔ item roast-sweet-potato (1.6716ms)
✔ item sauna-towel-hat-studio (1.4902ms)
✔ item scarf-untangler (1.3231ms)
✔ item sheep-roundup-2027 (1.3108ms)
✔ item snow-duck-maker (1.2922ms)
✔ item snowflake-to-universe (1.5451ms)
✔ item snowplow-puzzle (1.4901ms)
✔ item snowprint-puzzle (1.4066ms)
✔ item space-out-challenge (1.7311ms)
✔ item squishy-squeeze (0.8047ms)
✔ item stacked-discount-calculator (1.2267ms)
✔ item strike-ball-challenge (1.5169ms)
✔ item tangerine-peel-puzzle (1.3424ms)
✔ item thin-ice-puddle (1.242ms)
✔ item times-tables-speedrun (1.4204ms)
✔ item trend-lifespan-fortune (1.8059ms)
✔ item twin-anmin (5.3948ms)
✔ item twin-daewon (6.037ms)
✔ item winter-fireside-radio (1.6087ms)
✔ item winter-laundry-puzzle (1.274ms)
✔ item winter-shadow-lab (1.1258ms)
✔ item winter-snack-ladder (1.2807ms)
✔ item winter-star-connect (1.8874ms)
✔ item world-time-planner (1.4297ms)
✔ item year-end-date-picker (1.3946ms)
✔ item year-end-receipt (1.6543ms)
(node:28800) ExperimentalWarning: SQLite is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
✔ voter ids are stable, per item, and hide the IP (5.7905ms)
✔ like, switch, withdraw and repeat votes (2.1619ms)
✔ counts and top list (2.1065ms)
ℹ tests 70
ℹ suites 0
ℹ pass 69
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 202.5809

✖ failing tests:

test at test\items.test.mjs:15:3
✖ item pension-tax-credit-2026 (0.8047ms)
  AssertionError [ERR_ASSERTION]: en.title too long
      at TestContext.<anonymous> (file:///C:/work/haruhanpan/play/test/items.test.mjs:32:14)
      at Test.runInAsyncScope (node:async_hooks:228:14)
      at Test.run (node:internal/test_runner/test:1118:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:787:18)
      at Test.postRun (node:internal/test_runner/test:1247:19)
      at Test.run (node:internal/test_runner/test:1175:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:787:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

```
