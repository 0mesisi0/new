# Build failed

2026-11-28T18:19:26.199Z

```
npm test failed:
bubble-wrap-popper (1.5758ms)
✔ item bungeoppang-budget (1.5927ms)
✔ item cat-vs-keyboard (1.684ms)
✔ item chicken-leg-war (1.8482ms)
✔ item christmas-cake-price-compare (1.5626ms)
✔ item christmas-cake-slices (1.5679ms)
✔ item christmas-long-weekend (1.6664ms)
✔ item clock-out (1.762ms)
✔ item crank-carol-music-box (1.7021ms)
✔ item csat-after-plans (1.3283ms)
✔ item dns-address-trace (1.5951ms)
✔ item dongji-dumpling-puzzle (1.2496ms)
✔ item draft-detective (1.2313ms)
✔ item elevator-awkward (1.3861ms)
✔ item fish-cake-cart-asmr (1.3188ms)
✔ item gift-wrap-sprint (1.2173ms)
✔ item holiday-gift-swap-prompts (1.245ms)
✔ item hoppang-fortune (1.691ms)
✔ item hotteok-flip (1.477ms)
✔ item kimbap-roll-timing (1.3036ms)
✔ item knit-sweater-depiller (1.3093ms)
✔ item lost-glove-bureau (1.328ms)
✔ item midnight-snack-mission (1.5938ms)
✔ item migratory-bird-formation (1.4316ms)
✔ item mini-curling (1.4896ms)
✔ item monday-alarm (1.4045ms)
✔ item new-year-countdown-clock (1.5643ms)
✔ item odd-bus-arrivals (1.2534ms)
✔ item ondol-pipe-puzzle (1.4985ms)
✔ item overseas-shopping-cost-calculator (1.3076ms)
✔ item paper-smoother (1.647ms)
✖ item pension-tax-credit-2026 (0.8612ms)
✔ item pocket-hand-warmer (1.5958ms)
✔ item popup-pileup (1.403ms)
✔ item puffer-zip (1.2724ms)
✔ item ramen-wait (1.6339ms)
✔ item regex-playground (1.5245ms)
✔ item roast-sweet-potato (1.6548ms)
✔ item sauna-towel-hat-studio (1.2337ms)
✔ item scarf-untangler (1.2544ms)
✔ item sheep-roundup-2027 (1.4614ms)
✔ item snow-duck-maker (1.227ms)
✔ item snowflake-to-universe (1.4482ms)
✔ item snowplow-puzzle (1.1708ms)
✔ item snowprint-puzzle (1.1403ms)
✔ item space-out-challenge (1.4039ms)
✔ item stacked-discount-calculator (1.3306ms)
✔ item stove-lunchbox-stack (0.9349ms)
✔ item strike-ball-challenge (1.4127ms)
✔ item tangerine-peel-puzzle (1.4002ms)
✔ item thin-ice-puddle (1.4854ms)
✔ item times-tables-speedrun (1.3081ms)
✔ item trend-lifespan-fortune (1.7211ms)
✔ item twin-anmin (5.5262ms)
✔ item twin-daewon (6.4283ms)
✔ item winter-fireside-radio (1.8214ms)
✔ item winter-laundry-puzzle (1.413ms)
✔ item winter-shadow-lab (1.1883ms)
✔ item winter-snack-ladder (1.45ms)
✔ item winter-star-connect (1.5741ms)
✔ item world-time-planner (1.5695ms)
✔ item year-end-date-picker (1.5479ms)
✔ item year-end-receipt (1.6198ms)
(node:3884) ExperimentalWarning: SQLite is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
✔ voter ids are stable, per item, and hide the IP (5.704ms)
✔ like, switch, withdraw and repeat votes (2.2ms)
✔ counts and top list (2.2422ms)
ℹ tests 70
ℹ suites 0
ℹ pass 69
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 201.8804

✖ failing tests:

test at test\items.test.mjs:15:3
✖ item pension-tax-credit-2026 (0.8612ms)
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
