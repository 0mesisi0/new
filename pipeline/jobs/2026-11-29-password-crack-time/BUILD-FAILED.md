# Build failed

2026-11-28T19:08:25.465Z

```
npm test failed:
ap-popper (1.0747ms)
✔ item bungeoppang-budget (1.2233ms)
✔ item cat-vs-keyboard (1.031ms)
✔ item chicken-leg-war (0.9772ms)
✔ item christmas-cake-price-compare (0.9369ms)
✔ item christmas-cake-slices (0.9653ms)
✔ item christmas-long-weekend (1.0756ms)
✔ item clock-out (1.0892ms)
✔ item crank-carol-music-box (0.9786ms)
✔ item csat-after-plans (0.8359ms)
✔ item dns-address-trace (1.266ms)
✔ item dongji-dumpling-puzzle (0.9339ms)
✔ item draft-detective (0.874ms)
✔ item elevator-awkward (0.9622ms)
✔ item fish-cake-cart-asmr (0.8291ms)
✔ item gift-wrap-sprint (0.8504ms)
✔ item holiday-gift-swap-prompts (1.0655ms)
✔ item hoppang-fortune (1.0113ms)
✔ item hotteok-flip (0.931ms)
✔ item kimbap-roll-timing (0.7997ms)
✔ item knit-sweater-depiller (0.839ms)
✔ item lost-glove-bureau (0.8196ms)
✔ item midnight-snack-mission (0.9247ms)
✔ item migratory-bird-formation (0.816ms)
✔ item mini-curling (0.8229ms)
✔ item monday-alarm (0.9017ms)
✔ item new-year-countdown-clock (0.8681ms)
✔ item odd-bus-arrivals (0.7998ms)
✔ item ondol-pipe-puzzle (0.8971ms)
✔ item overseas-shopping-cost-calculator (0.8186ms)
✔ item paper-smoother (0.9083ms)
✔ item password-crack-time (1.1742ms)
✖ item pension-tax-credit-2026 (0.7904ms)
✔ item pocket-hand-warmer (0.8161ms)
✔ item popup-pileup (0.801ms)
✔ item puffer-zip (0.7968ms)
✔ item ramen-wait (0.8867ms)
✔ item regex-playground (1.3767ms)
✔ item roast-sweet-potato (0.9613ms)
✔ item sauna-towel-hat-studio (0.8246ms)
✔ item scarf-untangler (0.7532ms)
✔ item sheep-roundup-2027 (0.9094ms)
✔ item snow-duck-maker (0.8931ms)
✔ item snowflake-to-universe (0.9925ms)
✔ item snowplow-puzzle (0.7748ms)
✔ item snowprint-puzzle (0.9478ms)
✔ item space-out-challenge (0.8954ms)
✔ item stacked-discount-calculator (0.7372ms)
✔ item strike-ball-challenge (0.8921ms)
✔ item tangerine-peel-puzzle (0.8436ms)
✔ item thin-ice-puddle (1.1093ms)
✔ item times-tables-speedrun (0.8394ms)
✔ item trend-lifespan-fortune (0.9117ms)
✔ item twin-anmin (4.7952ms)
✔ item twin-daewon (5.6478ms)
✔ item winter-fireside-radio (1.0275ms)
✔ item winter-laundry-puzzle (0.8173ms)
✔ item winter-shadow-lab (0.7488ms)
✔ item winter-snack-ladder (0.8988ms)
✔ item winter-star-connect (1.1485ms)
✔ item world-time-planner (0.9561ms)
✔ item year-end-date-picker (0.8125ms)
✔ item year-end-receipt (1.1153ms)
(node:22764) ExperimentalWarning: SQLite is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
✔ voter ids are stable, per item, and hide the IP (5.6837ms)
✔ like, switch, withdraw and repeat votes (2.2079ms)
✔ counts and top list (2.1289ms)
ℹ tests 70
ℹ suites 0
ℹ pass 69
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 165.4801

✖ failing tests:

test at test\items.test.mjs:15:3
✖ item pension-tax-credit-2026 (0.7904ms)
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
