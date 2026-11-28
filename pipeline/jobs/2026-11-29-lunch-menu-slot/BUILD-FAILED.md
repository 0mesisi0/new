# Build failed

2026-11-28T19:03:11.826Z

```
npm test failed:
e-wrap-popper (1.8555ms)
✔ item bungeoppang-budget (1.6625ms)
✔ item cat-vs-keyboard (1.6259ms)
✔ item chicken-leg-war (1.5457ms)
✔ item christmas-cake-price-compare (1.4628ms)
✔ item christmas-cake-slices (1.6668ms)
✔ item christmas-long-weekend (1.5813ms)
✔ item clock-out (1.7464ms)
✔ item crank-carol-music-box (1.6252ms)
✔ item csat-after-plans (1.3561ms)
✔ item dns-address-trace (1.8194ms)
✔ item dongji-dumpling-puzzle (1.3684ms)
✔ item draft-detective (1.4038ms)
✔ item elevator-awkward (1.5042ms)
✔ item fish-cake-cart-asmr (1.5067ms)
✔ item gift-wrap-sprint (1.4594ms)
✔ item holiday-gift-swap-prompts (1.5173ms)
✔ item hoppang-fortune (1.5287ms)
✔ item hotteok-flip (1.3747ms)
✔ item kimbap-roll-timing (1.1702ms)
✔ item knit-sweater-depiller (1.3664ms)
✔ item lost-glove-bureau (1.3378ms)
✔ item lunch-menu-slot (0.9453ms)
✔ item midnight-snack-mission (1.4165ms)
✔ item migratory-bird-formation (1.4378ms)
✔ item mini-curling (1.423ms)
✔ item monday-alarm (1.588ms)
✔ item new-year-countdown-clock (1.3104ms)
✔ item odd-bus-arrivals (1.4486ms)
✔ item ondol-pipe-puzzle (1.2384ms)
✔ item overseas-shopping-cost-calculator (1.4282ms)
✔ item paper-smoother (2.0984ms)
✖ item pension-tax-credit-2026 (0.8273ms)
✔ item pocket-hand-warmer (1.4284ms)
✔ item popup-pileup (1.2742ms)
✔ item puffer-zip (1.3742ms)
✔ item ramen-wait (1.4611ms)
✔ item regex-playground (1.5696ms)
✔ item roast-sweet-potato (1.3721ms)
✔ item sauna-towel-hat-studio (1.3747ms)
✔ item scarf-untangler (1.4201ms)
✔ item sheep-roundup-2027 (1.3857ms)
✔ item snow-duck-maker (1.4466ms)
✔ item snowflake-to-universe (1.371ms)
✔ item snowplow-puzzle (1.1008ms)
✔ item snowprint-puzzle (1.4252ms)
✔ item space-out-challenge (1.4346ms)
✔ item stacked-discount-calculator (1.2149ms)
✔ item strike-ball-challenge (1.4259ms)
✔ item tangerine-peel-puzzle (1.263ms)
✔ item thin-ice-puddle (1.5303ms)
✔ item times-tables-speedrun (1.505ms)
✔ item trend-lifespan-fortune (1.6461ms)
✔ item twin-anmin (5.6221ms)
✔ item twin-daewon (7.0092ms)
✔ item winter-fireside-radio (1.9271ms)
✔ item winter-laundry-puzzle (1.5807ms)
✔ item winter-shadow-lab (1.4314ms)
✔ item winter-snack-ladder (1.682ms)
✔ item winter-star-connect (1.7325ms)
✔ item world-time-planner (1.528ms)
✔ item year-end-date-picker (1.4245ms)
✔ item year-end-receipt (1.8016ms)
(node:18384) ExperimentalWarning: SQLite is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
✔ voter ids are stable, per item, and hide the IP (6.4279ms)
✔ like, switch, withdraw and repeat votes (2.1246ms)
✔ counts and top list (1.4821ms)
ℹ tests 70
ℹ suites 0
ℹ pass 69
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 204.5643

✖ failing tests:

test at test\items.test.mjs:15:3
✖ item pension-tax-credit-2026 (0.8273ms)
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
