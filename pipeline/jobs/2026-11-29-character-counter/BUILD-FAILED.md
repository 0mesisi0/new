# Build failed

2026-11-28T18:52:58.895Z

```
npm test failed:
bble-wrap-popper (1.5918ms)
✔ item bungeoppang-budget (1.71ms)
✔ item cat-vs-keyboard (1.606ms)
✔ item character-counter (0.9445ms)
✔ item chicken-leg-war (1.5592ms)
✔ item christmas-cake-price-compare (1.6715ms)
✔ item christmas-cake-slices (1.465ms)
✔ item christmas-long-weekend (1.6589ms)
✔ item clock-out (1.7305ms)
✔ item crank-carol-music-box (1.8814ms)
✔ item csat-after-plans (1.3885ms)
✔ item dns-address-trace (1.1845ms)
✔ item dongji-dumpling-puzzle (1.3006ms)
✔ item draft-detective (1.4293ms)
✔ item elevator-awkward (1.3034ms)
✔ item fish-cake-cart-asmr (1.3164ms)
✔ item gift-wrap-sprint (1.3347ms)
✔ item holiday-gift-swap-prompts (1.2548ms)
✔ item hoppang-fortune (1.4498ms)
✔ item hotteok-flip (1.5612ms)
✔ item kimbap-roll-timing (1.1986ms)
✔ item knit-sweater-depiller (1.3976ms)
✔ item lost-glove-bureau (1.211ms)
✔ item midnight-snack-mission (1.319ms)
✔ item migratory-bird-formation (1.3585ms)
✔ item mini-curling (1.2926ms)
✔ item monday-alarm (1.6049ms)
✔ item new-year-countdown-clock (1.4073ms)
✔ item odd-bus-arrivals (1.4704ms)
✔ item ondol-pipe-puzzle (1.2721ms)
✔ item overseas-shopping-cost-calculator (1.8581ms)
✔ item paper-smoother (1.4849ms)
✖ item pension-tax-credit-2026 (0.9037ms)
✔ item pocket-hand-warmer (1.4994ms)
✔ item popup-pileup (1.3367ms)
✔ item puffer-zip (1.3213ms)
✔ item ramen-wait (1.2503ms)
✔ item regex-playground (1.3546ms)
✔ item roast-sweet-potato (1.3551ms)
✔ item sauna-towel-hat-studio (1.2367ms)
✔ item scarf-untangler (1.1477ms)
✔ item sheep-roundup-2027 (1.4415ms)
✔ item snow-duck-maker (1.5532ms)
✔ item snowflake-to-universe (1.6293ms)
✔ item snowplow-puzzle (1.1993ms)
✔ item snowprint-puzzle (1.46ms)
✔ item space-out-challenge (1.6932ms)
✔ item stacked-discount-calculator (1.2583ms)
✔ item strike-ball-challenge (1.6287ms)
✔ item tangerine-peel-puzzle (1.4122ms)
✔ item thin-ice-puddle (1.5375ms)
✔ item times-tables-speedrun (1.3223ms)
✔ item trend-lifespan-fortune (1.7543ms)
✔ item twin-anmin (5.5893ms)
✔ item twin-daewon (6.5028ms)
✔ item winter-fireside-radio (1.91ms)
✔ item winter-laundry-puzzle (1.5549ms)
✔ item winter-shadow-lab (1.371ms)
✔ item winter-snack-ladder (1.5744ms)
✔ item winter-star-connect (1.4097ms)
✔ item world-time-planner (1.466ms)
✔ item year-end-date-picker (1.3233ms)
✔ item year-end-receipt (1.7728ms)
(node:14760) ExperimentalWarning: SQLite is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
✔ voter ids are stable, per item, and hide the IP (5.9677ms)
✔ like, switch, withdraw and repeat votes (2.2921ms)
✔ counts and top list (2.1601ms)
ℹ tests 70
ℹ suites 0
ℹ pass 69
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 203.5277

✖ failing tests:

test at test\items.test.mjs:15:3
✖ item pension-tax-credit-2026 (0.9037ms)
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
