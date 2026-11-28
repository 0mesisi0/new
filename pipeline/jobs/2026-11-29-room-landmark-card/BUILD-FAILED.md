# Build failed

2026-11-28T23:04:38.949Z

```
npm test failed:
opper (3.7301ms)
✔ item bungeoppang-budget (3.0794ms)
✔ item cat-vs-keyboard (3.5598ms)
✔ item chicken-leg-war (2.533ms)
✔ item christmas-cake-price-compare (2.1741ms)
✔ item christmas-cake-slices (1.7652ms)
✔ item christmas-long-weekend (2.9142ms)
✔ item clock-out (3.2923ms)
✔ item crank-carol-music-box (2.3514ms)
✔ item csat-after-plans (2.3227ms)
✔ item dns-address-trace (2.2979ms)
✔ item dongji-dumpling-puzzle (1.9176ms)
✔ item draft-detective (2.1234ms)
✔ item elevator-awkward (1.3846ms)
✔ item fish-cake-cart-asmr (1.9827ms)
✔ item gift-wrap-sprint (2.214ms)
✔ item holiday-gift-swap-prompts (1.9366ms)
✔ item hoppang-fortune (3.3761ms)
✔ item hotteok-flip (2.2936ms)
✔ item kimbap-roll-timing (1.5881ms)
✔ item knit-sweater-depiller (2.7193ms)
✔ item lost-glove-bureau (2.1687ms)
✔ item midnight-snack-mission (2.5966ms)
✔ item migratory-bird-formation (2.2005ms)
✔ item mini-curling (1.8696ms)
✔ item monday-alarm (2.1256ms)
✔ item new-year-countdown-clock (2.8042ms)
✔ item odd-bus-arrivals (2.0887ms)
✔ item ondol-pipe-puzzle (1.9621ms)
✔ item overseas-shopping-cost-calculator (2.2157ms)
✔ item paper-smoother (3.0734ms)
✖ item pension-tax-credit-2026 (1.2255ms)
✔ item pocket-hand-warmer (2.3937ms)
✔ item popup-pileup (2.1761ms)
✔ item puffer-zip (2.2871ms)
✔ item ramen-wait (2.5846ms)
✔ item regex-playground (4.0347ms)
✔ item roast-sweet-potato (2.6672ms)
✔ item room-landmark-card (2.3979ms)
✔ item sauna-towel-hat-studio (2.2933ms)
✔ item scarf-untangler (1.8321ms)
✔ item sheep-roundup-2027 (2.6876ms)
✔ item snow-duck-maker (2.9372ms)
✔ item snowflake-to-universe (3.1236ms)
✔ item snowplow-puzzle (2.2348ms)
✔ item snowprint-puzzle (2.0415ms)
✔ item space-out-challenge (2.6728ms)
✔ item stacked-discount-calculator (1.89ms)
✔ item strike-ball-challenge (2.7213ms)
✔ item tangerine-peel-puzzle (1.8488ms)
✔ item thin-ice-puddle (2.3695ms)
✔ item times-tables-speedrun (1.9829ms)
✔ item trend-lifespan-fortune (2.7939ms)
✔ item twin-anmin (11.6675ms)
✔ item twin-daewon (12.7214ms)
✔ item winter-fireside-radio (3.3761ms)
✔ item winter-laundry-puzzle (2.4327ms)
✔ item winter-shadow-lab (1.8158ms)
✔ item winter-snack-ladder (3.4839ms)
✔ item winter-star-connect (3.8215ms)
✔ item world-time-planner (3.6043ms)
✔ item year-end-date-picker (2.4289ms)
✔ item year-end-receipt (4.2265ms)
(node:34096) ExperimentalWarning: SQLite is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
✔ voter ids are stable, per item, and hide the IP (6.0836ms)
✔ like, switch, withdraw and repeat votes (2.4544ms)
✔ counts and top list (1.9712ms)
ℹ tests 70
ℹ suites 0
ℹ pass 69
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 288.9371

✖ failing tests:

test at test\items.test.mjs:15:3
✖ item pension-tax-credit-2026 (1.2255ms)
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
