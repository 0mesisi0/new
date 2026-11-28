# Build failed

2026-11-28T23:09:41.679Z

```
npm test failed:
bble-wrap-popper (1.0978ms)
✔ item bungeoppang-budget (1.0701ms)
✔ item cat-vs-keyboard (1.2019ms)
✔ item chicken-leg-war (1.0853ms)
✔ item christmas-cake-price-compare (1.1867ms)
✔ item christmas-cake-slices (0.9697ms)
✔ item christmas-long-weekend (1.0431ms)
✔ item clock-out (1.1223ms)
✔ item crank-carol-music-box (1.0179ms)
✔ item csat-after-plans (0.8351ms)
✔ item dns-address-trace (1.2445ms)
✔ item dongji-dumpling-puzzle (0.8661ms)
✔ item draft-detective (0.8301ms)
✔ item elevator-awkward (0.9151ms)
✔ item fish-cake-cart-asmr (0.8265ms)
✔ item gift-wrap-sprint (0.7941ms)
✔ item holiday-gift-swap-prompts (0.8157ms)
✔ item hoppang-fortune (0.9802ms)
✔ item hotteok-flip (0.9354ms)
✔ item kimbap-roll-timing (0.8158ms)
✔ item knit-sweater-depiller (1.0409ms)
✔ item lost-glove-bureau (0.9682ms)
✔ item midnight-snack-mission (0.9314ms)
✔ item migratory-bird-formation (0.8193ms)
✔ item mini-curling (0.8138ms)
✔ item monday-alarm (0.8851ms)
✔ item new-year-countdown-clock (0.9262ms)
✔ item odd-bus-arrivals (0.7754ms)
✔ item ondol-pipe-puzzle (0.8338ms)
✔ item overseas-shopping-cost-calculator (0.8715ms)
✔ item paper-smoother (0.8955ms)
✖ item pension-tax-credit-2026 (0.7982ms)
✔ item pocket-hand-warmer (1.3291ms)
✔ item popup-pileup (1.001ms)
✔ item puffer-zip (0.7975ms)
✔ item ramen-wait (0.8459ms)
✔ item regex-playground (0.9783ms)
✔ item roast-sweet-potato (1.3743ms)
✔ item rush-hour-exit (0.8396ms)
✔ item sauna-towel-hat-studio (0.7821ms)
✔ item scarf-untangler (0.7363ms)
✔ item sheep-roundup-2027 (0.885ms)
✔ item snow-duck-maker (0.8843ms)
✔ item snowflake-to-universe (1.2942ms)
✔ item snowplow-puzzle (0.7678ms)
✔ item snowprint-puzzle (0.946ms)
✔ item space-out-challenge (0.8853ms)
✔ item stacked-discount-calculator (0.7398ms)
✔ item strike-ball-challenge (0.8862ms)
✔ item tangerine-peel-puzzle (0.828ms)
✔ item thin-ice-puddle (0.8581ms)
✔ item times-tables-speedrun (0.7711ms)
✔ item trend-lifespan-fortune (1.1709ms)
✔ item twin-anmin (5.4908ms)
✔ item twin-daewon (5.5474ms)
✔ item winter-fireside-radio (1.0048ms)
✔ item winter-laundry-puzzle (0.813ms)
✔ item winter-shadow-lab (0.7851ms)
✔ item winter-snack-ladder (0.902ms)
✔ item winter-star-connect (0.9789ms)
✔ item world-time-planner (0.9242ms)
✔ item year-end-date-picker (0.815ms)
✔ item year-end-receipt (1.1357ms)
(node:43552) ExperimentalWarning: SQLite is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
✔ voter ids are stable, per item, and hide the IP (5.8739ms)
✔ like, switch, withdraw and repeat votes (2.24ms)
✔ counts and top list (2.3293ms)
ℹ tests 70
ℹ suites 0
ℹ pass 69
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 167.6775

✖ failing tests:

test at test\items.test.mjs:15:3
✖ item pension-tax-credit-2026 (0.7982ms)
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
