# Build failed

2026-11-28T18:05:43.005Z

```
npm test failed:
3.6382ms)
✔ item bungeoppang-budget (3.6503ms)
✔ item cat-vs-keyboard (3.6148ms)
✔ item chicken-leg-war (28.0311ms)
✔ item christmas-cake-price-compare (3.3937ms)
✔ item christmas-cake-slices (3.0838ms)
✔ item christmas-long-weekend (4.1745ms)
✔ item clock-out (4.3174ms)
✔ item crank-carol-music-box (3.7564ms)
✔ item csat-after-plans (2.9926ms)
✔ item dns-address-trace (3.3105ms)
✔ item dongji-dumpling-puzzle (3.0822ms)
✔ item draft-detective (3.0974ms)
✔ item elevator-awkward (3.2852ms)
✔ item fish-cake-cart-asmr (2.8101ms)
✔ item gift-wrap-sprint (2.7031ms)
✔ item holiday-gift-swap-prompts (2.4381ms)
✔ item hoppang-fortune (19.0598ms)
✔ item hotteok-flip (3.6756ms)
✔ item kimbap-roll-timing (2.5715ms)
✔ item knit-sweater-depiller (2.8446ms)
✔ item lost-glove-bureau (3.2508ms)
✔ item midnight-snack-mission (4.0506ms)
✔ item migratory-bird-formation (4.1186ms)
✔ item mini-curling (2.8414ms)
✔ item monday-alarm (3.4518ms)
✔ item new-year-countdown-clock (3.2892ms)
✔ item odd-bus-arrivals (3.1853ms)
✔ item ondol-pipe-puzzle (2.9056ms)
✔ item overseas-shopping-cost-calculator (2.8379ms)
✔ item paper-smoother (2.8402ms)
✖ item pension-tax-credit-2026 (18.3823ms)
✔ item pocket-hand-warmer (4.0954ms)
✔ item popup-pileup (2.8949ms)
✔ item puffer-zip (2.8504ms)
✔ item ramen-wait (3.5587ms)
✔ item regex-playground (4.125ms)
✔ item roast-sweet-potato (3.5109ms)
✔ item sauna-towel-hat-studio (3.1192ms)
✔ item scarf-untangler (2.7082ms)
✔ item sheep-roundup-2027 (3.6603ms)
✔ item snow-duck-maker (3.5582ms)
✔ item snowflake-to-universe (3.633ms)
✔ item snowplow-puzzle (2.8612ms)
✔ item snowprint-puzzle (2.5048ms)
✔ item snowy-hedgehog-brush (2.1376ms)
✔ item space-out-challenge (3.2574ms)
✔ item stacked-discount-calculator (2.5991ms)
✔ item strike-ball-challenge (3.0257ms)
✔ item tangerine-peel-puzzle (2.6868ms)
✔ item thin-ice-puddle (3.0142ms)
✔ item times-tables-speedrun (2.7705ms)
✔ item trend-lifespan-fortune (3.5333ms)
✔ item twin-anmin (10.9627ms)
✔ item twin-daewon (13.3233ms)
✔ item winter-fireside-radio (3.8775ms)
✔ item winter-laundry-puzzle (3.13ms)
✔ item winter-shadow-lab (2.1945ms)
✔ item winter-snack-ladder (3.2735ms)
✔ item winter-star-connect (3.2037ms)
✔ item world-time-planner (3.3253ms)
✔ item year-end-date-picker (2.8313ms)
✔ item year-end-receipt (3.6825ms)
(node:14316) ExperimentalWarning: SQLite is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
✔ voter ids are stable, per item, and hide the IP (6.2616ms)
✔ like, switch, withdraw and repeat votes (14.7319ms)
✔ counts and top list (2.0657ms)
ℹ tests 70
ℹ suites 0
ℹ pass 69
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 393.6805

✖ failing tests:

test at test\items.test.mjs:15:3
✖ item pension-tax-credit-2026 (18.3823ms)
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
