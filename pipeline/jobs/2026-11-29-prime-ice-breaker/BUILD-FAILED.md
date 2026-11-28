# Build failed

2026-11-28T19:12:22.687Z

```
npm test failed:
-wrap-popper (1.0935ms)
✔ item bungeoppang-budget (1.0616ms)
✔ item cat-vs-keyboard (1.055ms)
✔ item chicken-leg-war (1.0049ms)
✔ item christmas-cake-price-compare (0.9332ms)
✔ item christmas-cake-slices (0.9137ms)
✔ item christmas-long-weekend (1.1031ms)
✔ item clock-out (1.1691ms)
✔ item crank-carol-music-box (1.1529ms)
✔ item csat-after-plans (0.814ms)
✔ item dns-address-trace (1.354ms)
✔ item dongji-dumpling-puzzle (0.9497ms)
✔ item draft-detective (0.7946ms)
✔ item elevator-awkward (0.9023ms)
✔ item fish-cake-cart-asmr (0.8131ms)
✔ item gift-wrap-sprint (0.7775ms)
✔ item holiday-gift-swap-prompts (0.8088ms)
✔ item hoppang-fortune (0.9738ms)
✔ item hotteok-flip (0.9124ms)
✔ item kimbap-roll-timing (0.8217ms)
✔ item knit-sweater-depiller (0.846ms)
✔ item lost-glove-bureau (0.8119ms)
✔ item midnight-snack-mission (0.93ms)
✔ item migratory-bird-formation (0.8563ms)
✔ item mini-curling (0.8173ms)
✔ item monday-alarm (0.9045ms)
✔ item new-year-countdown-clock (0.8944ms)
✔ item odd-bus-arrivals (0.8015ms)
✔ item ondol-pipe-puzzle (1.0838ms)
✔ item overseas-shopping-cost-calculator (0.9053ms)
✔ item paper-smoother (0.935ms)
✖ item pension-tax-credit-2026 (0.7921ms)
✔ item pocket-hand-warmer (1.1008ms)
✔ item popup-pileup (0.7594ms)
✔ item prime-ice-breaker (0.8041ms)
✔ item puffer-zip (0.8126ms)
✔ item ramen-wait (0.8404ms)
✔ item regex-playground (1.0402ms)
✔ item roast-sweet-potato (0.9577ms)
✔ item sauna-towel-hat-studio (0.8091ms)
✔ item scarf-untangler (0.7658ms)
✔ item sheep-roundup-2027 (0.8851ms)
✔ item snow-duck-maker (0.8683ms)
✔ item snowflake-to-universe (0.9961ms)
✔ item snowplow-puzzle (0.7676ms)
✔ item snowprint-puzzle (0.9052ms)
✔ item space-out-challenge (0.8967ms)
✔ item stacked-discount-calculator (0.7184ms)
✔ item strike-ball-challenge (0.8965ms)
✔ item tangerine-peel-puzzle (0.8514ms)
✔ item thin-ice-puddle (0.8651ms)
✔ item times-tables-speedrun (0.7686ms)
✔ item trend-lifespan-fortune (1.1928ms)
✔ item twin-anmin (4.9612ms)
✔ item twin-daewon (5.7649ms)
✔ item winter-fireside-radio (1.0009ms)
✔ item winter-laundry-puzzle (0.8316ms)
✔ item winter-shadow-lab (0.7987ms)
✔ item winter-snack-ladder (0.9176ms)
✔ item winter-star-connect (0.9788ms)
✔ item world-time-planner (0.9172ms)
✔ item year-end-date-picker (1.0029ms)
✔ item year-end-receipt (1.204ms)
(node:33020) ExperimentalWarning: SQLite is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
✔ voter ids are stable, per item, and hide the IP (6.3115ms)
✔ like, switch, withdraw and repeat votes (2.1998ms)
✔ counts and top list (1.3415ms)
ℹ tests 70
ℹ suites 0
ℹ pass 69
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 168.0988

✖ failing tests:

test at test\items.test.mjs:15:3
✖ item pension-tax-credit-2026 (0.7921ms)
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
