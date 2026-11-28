# Build failed

2026-11-28T18:50:29.659Z

```
npm test failed:
p-popper (1.6489ms)
✔ item bungeoppang-budget (1.9408ms)
✔ item capybara-yuzu-bath (1.5999ms)
✔ item cat-vs-keyboard (2.0438ms)
✔ item chicken-leg-war (1.9014ms)
✔ item christmas-cake-price-compare (1.6114ms)
✔ item christmas-cake-slices (1.416ms)
✔ item christmas-long-weekend (1.6362ms)
✔ item clock-out (1.7403ms)
✔ item crank-carol-music-box (1.9528ms)
✔ item csat-after-plans (1.4182ms)
✔ item dns-address-trace (1.4275ms)
✔ item dongji-dumpling-puzzle (1.4117ms)
✔ item draft-detective (1.3671ms)
✔ item elevator-awkward (1.3301ms)
✔ item fish-cake-cart-asmr (1.4981ms)
✔ item gift-wrap-sprint (1.3663ms)
✔ item holiday-gift-swap-prompts (1.5114ms)
✔ item hoppang-fortune (1.4642ms)
✔ item hotteok-flip (1.4426ms)
✔ item kimbap-roll-timing (1.3692ms)
✔ item knit-sweater-depiller (1.4744ms)
✔ item lost-glove-bureau (1.4558ms)
✔ item midnight-snack-mission (1.4843ms)
✔ item migratory-bird-formation (1.4454ms)
✔ item mini-curling (1.1906ms)
✔ item monday-alarm (1.4986ms)
✔ item new-year-countdown-clock (1.5134ms)
✔ item odd-bus-arrivals (1.4773ms)
✔ item ondol-pipe-puzzle (1.2273ms)
✔ item overseas-shopping-cost-calculator (1.6491ms)
✔ item paper-smoother (1.5604ms)
✖ item pension-tax-credit-2026 (1.1867ms)
✔ item pocket-hand-warmer (1.4096ms)
✔ item popup-pileup (1.2522ms)
✔ item puffer-zip (1.2417ms)
✔ item ramen-wait (1.3732ms)
✔ item regex-playground (1.5442ms)
✔ item roast-sweet-potato (1.4587ms)
✔ item sauna-towel-hat-studio (1.291ms)
✔ item scarf-untangler (1.3582ms)
✔ item sheep-roundup-2027 (1.3165ms)
✔ item snow-duck-maker (1.3061ms)
✔ item snowflake-to-universe (2.128ms)
✔ item snowplow-puzzle (1.4178ms)
✔ item snowprint-puzzle (1.362ms)
✔ item space-out-challenge (1.2593ms)
✔ item stacked-discount-calculator (1.1851ms)
✔ item strike-ball-challenge (1.3087ms)
✔ item tangerine-peel-puzzle (1.3816ms)
✔ item thin-ice-puddle (1.6201ms)
✔ item times-tables-speedrun (1.3055ms)
✔ item trend-lifespan-fortune (1.4197ms)
✔ item twin-anmin (5.8233ms)
✔ item twin-daewon (6.1431ms)
✔ item winter-fireside-radio (1.5415ms)
✔ item winter-laundry-puzzle (1.5747ms)
✔ item winter-shadow-lab (1.1568ms)
✔ item winter-snack-ladder (1.6866ms)
✔ item winter-star-connect (1.7873ms)
✔ item world-time-planner (1.6064ms)
✔ item year-end-date-picker (1.5455ms)
✔ item year-end-receipt (1.5359ms)
(node:37068) ExperimentalWarning: SQLite is an experimental feature and might change at any time
(Use `node --trace-warnings ...` to show where the warning was created)
✔ voter ids are stable, per item, and hide the IP (5.8138ms)
✔ like, switch, withdraw and repeat votes (2.1924ms)
✔ counts and top list (2.158ms)
ℹ tests 70
ℹ suites 0
ℹ pass 69
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 205.0342

✖ failing tests:

test at test\items.test.mjs:15:3
✖ item pension-tax-credit-2026 (1.1867ms)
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
