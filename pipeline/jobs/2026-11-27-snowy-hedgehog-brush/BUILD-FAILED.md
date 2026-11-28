# Build failed

2026-11-28T18:10:52.894Z

```
npm test failed:
opper (3.8466ms)
✔ item bungeoppang-budget (3.5303ms)
✔ item cat-vs-keyboard (3.4112ms)
✔ item chicken-leg-war (2.8576ms)
✔ item christmas-cake-price-compare (2.3345ms)
✔ item christmas-cake-slices (2.5562ms)
✔ item christmas-long-weekend (3.2412ms)
✔ item clock-out (3.1697ms)
✔ item crank-carol-music-box (3.1117ms)
✔ item csat-after-plans (2.3282ms)
✔ item dns-address-trace (3.1746ms)
✔ item dongji-dumpling-puzzle (2.3753ms)
✔ item draft-detective (2.3689ms)
✔ item elevator-awkward (3.5802ms)
✔ item fish-cake-cart-asmr (2.787ms)
✔ item gift-wrap-sprint (2.5282ms)
✔ item holiday-gift-swap-prompts (2.5231ms)
✔ item hoppang-fortune (3.2276ms)
✔ item hotteok-flip (3.1802ms)
✔ item kimbap-roll-timing (2.5184ms)
✔ item knit-sweater-depiller (2.9338ms)
✔ item lost-glove-bureau (3.4697ms)
✔ item midnight-snack-mission (3.3072ms)
✔ item migratory-bird-formation (3.6261ms)
✔ item mini-curling (2.5894ms)
✔ item monday-alarm (3.6059ms)
✔ item new-year-countdown-clock (2.8197ms)
✔ item odd-bus-arrivals (2.934ms)
✔ item ondol-pipe-puzzle (2.3778ms)
✔ item overseas-shopping-cost-calculator (2.6467ms)
✔ item paper-smoother (3.1728ms)
✖ item pension-tax-credit-2026 (1.3245ms)
✔ item pocket-hand-warmer (3.3209ms)
✔ item popup-pileup (2.6259ms)
✔ item puffer-zip (2.3144ms)
✔ item ramen-wait (2.9801ms)
✔ item regex-playground (3.2992ms)
✔ item roast-sweet-potato (2.9236ms)
✔ item sauna-towel-hat-studio (2.341ms)
✔ item scarf-untangler (2.4234ms)
✔ item sheep-roundup-2027 (3.0957ms)
✔ item snow-duck-maker (2.8465ms)
✔ item snowflake-to-universe (3.7883ms)
✔ item snowplow-puzzle (2.6255ms)
✔ item snowprint-puzzle (2.4126ms)
✔ item snowy-hedgehog-brush (1.0287ms)
✔ item space-out-challenge (2.9686ms)
✔ item stacked-discount-calculator (2.144ms)
✔ item strike-ball-challenge (2.8795ms)
✔ item tangerine-peel-puzzle (2.2715ms)
✔ item thin-ice-puddle (2.9411ms)
✔ item times-tables-speedrun (2.2694ms)
✔ item trend-lifespan-fortune (3.0435ms)
✔ item twin-anmin (11.3366ms)
✔ item twin-daewon (13.1075ms)
✔ item winter-fireside-radio (3.4615ms)
✔ item winter-laundry-puzzle (2.6877ms)
✔ item winter-shadow-lab (2.2832ms)
✔ item winter-snack-ladder (3.0863ms)
✔ item winter-star-connect (3.45ms)
✔ item world-time-planner (3.1653ms)
✔ item year-end-date-picker (2.5964ms)
✔ item year-end-receipt (3.4707ms)
(node:18088) ExperimentalWarning: SQLite is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
✔ voter ids are stable, per item, and hide the IP (6.0087ms)
✔ like, switch, withdraw and repeat votes (2.5565ms)
✔ counts and top list (2.2143ms)
ℹ tests 70
ℹ suites 0
ℹ pass 69
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 312.9038

✖ failing tests:

test at test\items.test.mjs:15:3
✖ item pension-tax-credit-2026 (1.3245ms)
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
