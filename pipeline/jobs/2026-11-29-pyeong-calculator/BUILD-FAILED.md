# Build failed

2026-11-28T19:15:22.841Z

```
npm test failed:
wrap-popper (1.079ms)
✔ item bungeoppang-budget (1.1043ms)
✔ item cat-vs-keyboard (1.0198ms)
✔ item chicken-leg-war (0.9634ms)
✔ item christmas-cake-price-compare (0.9168ms)
✔ item christmas-cake-slices (0.946ms)
✔ item christmas-long-weekend (1.0478ms)
✔ item clock-out (1.0803ms)
✔ item crank-carol-music-box (1.0017ms)
✔ item csat-after-plans (0.9094ms)
✔ item dns-address-trace (1.3303ms)
✔ item dongji-dumpling-puzzle (0.9651ms)
✔ item draft-detective (0.8249ms)
✔ item elevator-awkward (1.0689ms)
✔ item fish-cake-cart-asmr (1.0535ms)
✔ item gift-wrap-sprint (0.7764ms)
✔ item holiday-gift-swap-prompts (0.7968ms)
✔ item hoppang-fortune (0.953ms)
✔ item hotteok-flip (0.9308ms)
✔ item kimbap-roll-timing (0.7998ms)
✔ item knit-sweater-depiller (0.8653ms)
✔ item lost-glove-bureau (0.8278ms)
✔ item midnight-snack-mission (0.9371ms)
✔ item migratory-bird-formation (0.8528ms)
✔ item mini-curling (0.7976ms)
✔ item monday-alarm (0.8959ms)
✔ item new-year-countdown-clock (0.9004ms)
✔ item odd-bus-arrivals (0.8028ms)
✔ item ondol-pipe-puzzle (0.8692ms)
✔ item overseas-shopping-cost-calculator (0.8017ms)
✔ item paper-smoother (0.9058ms)
✖ item pension-tax-credit-2026 (0.9335ms)
✔ item pocket-hand-warmer (1.3744ms)
✔ item popup-pileup (0.7756ms)
✔ item puffer-zip (0.7901ms)
✔ item pyeong-calculator (0.75ms)
✔ item ramen-wait (0.862ms)
✔ item regex-playground (0.9974ms)
✔ item roast-sweet-potato (0.9851ms)
✔ item sauna-towel-hat-studio (0.7805ms)
✔ item scarf-untangler (0.7482ms)
✔ item sheep-roundup-2027 (0.9131ms)
✔ item snow-duck-maker (0.8592ms)
✔ item snowflake-to-universe (1.0443ms)
✔ item snowplow-puzzle (0.7599ms)
✔ item snowprint-puzzle (0.9207ms)
✔ item space-out-challenge (0.9123ms)
✔ item stacked-discount-calculator (0.7297ms)
✔ item strike-ball-challenge (0.9001ms)
✔ item tangerine-peel-puzzle (1.2182ms)
✔ item thin-ice-puddle (0.9102ms)
✔ item times-tables-speedrun (0.7787ms)
✔ item trend-lifespan-fortune (1.1483ms)
✔ item twin-anmin (5.0015ms)
✔ item twin-daewon (5.3963ms)
✔ item winter-fireside-radio (1.0598ms)
✔ item winter-laundry-puzzle (0.976ms)
✔ item winter-shadow-lab (0.7862ms)
✔ item winter-snack-ladder (0.9361ms)
✔ item winter-star-connect (1.0091ms)
✔ item world-time-planner (0.9814ms)
✔ item year-end-date-picker (0.8048ms)
✔ item year-end-receipt (1.1482ms)
(node:15900) ExperimentalWarning: SQLite is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
✔ voter ids are stable, per item, and hide the IP (5.9584ms)
✔ like, switch, withdraw and repeat votes (2.1735ms)
✔ counts and top list (2.1093ms)
ℹ tests 70
ℹ suites 0
ℹ pass 69
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 167.0748

✖ failing tests:

test at test\items.test.mjs:15:3
✖ item pension-tax-credit-2026 (0.9335ms)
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
