# Build failed

2026-11-28T18:58:21.891Z

```
npm test failed:
rap-popper (1.8222ms)
✔ item bungeoppang-budget (1.7867ms)
✔ item cat-vs-keyboard (1.6615ms)
✔ item chicken-leg-war (1.6447ms)
✔ item christmas-cake-price-compare (1.6502ms)
✔ item christmas-cake-slices (1.6354ms)
✔ item christmas-long-weekend (1.7752ms)
✔ item clock-out (1.7071ms)
✔ item crank-carol-music-box (1.5767ms)
✔ item csat-after-plans (1.3777ms)
✔ item dns-address-trace (1.9186ms)
✔ item dongji-dumpling-puzzle (1.3114ms)
✔ item draft-detective (1.3081ms)
✔ item elevator-awkward (1.4488ms)
✔ item fish-cake-cart-asmr (1.7104ms)
✔ item frozen-pipe-drip (0.8485ms)
✔ item gift-wrap-sprint (1.3999ms)
✔ item holiday-gift-swap-prompts (1.6382ms)
✔ item hoppang-fortune (1.5013ms)
✔ item hotteok-flip (1.5074ms)
✔ item kimbap-roll-timing (1.2752ms)
✔ item knit-sweater-depiller (1.5509ms)
✔ item lost-glove-bureau (1.4207ms)
✔ item midnight-snack-mission (1.7615ms)
✔ item migratory-bird-formation (1.3453ms)
✔ item mini-curling (1.3449ms)
✔ item monday-alarm (1.4193ms)
✔ item new-year-countdown-clock (1.349ms)
✔ item odd-bus-arrivals (1.2719ms)
✔ item ondol-pipe-puzzle (1.1474ms)
✔ item overseas-shopping-cost-calculator (1.2389ms)
✔ item paper-smoother (1.7684ms)
✖ item pension-tax-credit-2026 (0.8083ms)
✔ item pocket-hand-warmer (1.432ms)
✔ item popup-pileup (1.4838ms)
✔ item puffer-zip (1.2838ms)
✔ item ramen-wait (1.4093ms)
✔ item regex-playground (1.5412ms)
✔ item roast-sweet-potato (1.4921ms)
✔ item sauna-towel-hat-studio (1.3043ms)
✔ item scarf-untangler (1.317ms)
✔ item sheep-roundup-2027 (1.4071ms)
✔ item snow-duck-maker (1.3157ms)
✔ item snowflake-to-universe (1.9112ms)
✔ item snowplow-puzzle (1.3116ms)
✔ item snowprint-puzzle (1.4924ms)
✔ item space-out-challenge (1.3584ms)
✔ item stacked-discount-calculator (1.2797ms)
✔ item strike-ball-challenge (1.4442ms)
✔ item tangerine-peel-puzzle (1.4975ms)
✔ item thin-ice-puddle (1.6829ms)
✔ item times-tables-speedrun (1.3517ms)
✔ item trend-lifespan-fortune (1.4192ms)
✔ item twin-anmin (5.5383ms)
✔ item twin-daewon (6.2012ms)
✔ item winter-fireside-radio (1.7064ms)
✔ item winter-laundry-puzzle (1.2534ms)
✔ item winter-shadow-lab (1.1198ms)
✔ item winter-snack-ladder (1.2562ms)
✔ item winter-star-connect (1.401ms)
✔ item world-time-planner (1.5051ms)
✔ item year-end-date-picker (1.506ms)
✔ item year-end-receipt (1.7056ms)
(node:44500) ExperimentalWarning: SQLite is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
✔ voter ids are stable, per item, and hide the IP (6.4056ms)
✔ like, switch, withdraw and repeat votes (2.1709ms)
✔ counts and top list (1.9717ms)
ℹ tests 70
ℹ suites 0
ℹ pass 69
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 204.1722

✖ failing tests:

test at test\items.test.mjs:15:3
✖ item pension-tax-credit-2026 (0.8083ms)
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
