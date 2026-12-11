// Browser check of the real page. Usage:
//   node scripts/e2e.mjs                 -> starts its own server with the TEST DATA provider (CI)
//   BASE_URL=http://localhost:3100 LIVE=1 node scripts/e2e.mjs   -> drives an already running live server
// Screenshots and the collected results go to $QA_OUT (default qa-out/).
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const out = process.env.QA_OUT || 'qa-out';
mkdirSync(out, { recursive: true });
const live = process.env.LIVE === '1';
let base = process.env.BASE_URL;
let server;

if (!base) {
  base = 'http://localhost:3199';
  server = spawn('npx', ['next', 'start', '-p', '3199'], {
    env: { ...process.env, USE_FIXTURE_PROVIDER: '1', HOLIDAY_RADAR_DATA_DIR: mkdtempSync(join(tmpdir(), 'hr-e2e-')), NEXT_TELEMETRY_DISABLED: '1' },
    stdio: ['ignore', 'pipe', 'inherit'],
    detached: true, // own process group, so the next-server child is stopped too
  });
  await new Promise((ok, bad) => {
    server.stdout.on('data', (d) => /Ready|started|Local/i.test(String(d)) && ok());
    setTimeout(() => bad(new Error('server did not start')), 60_000);
  });
}

const fail = (m) => { throw new Error(m); };
const log = (...a) => console.log(...a);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
const summary = { base, live, runs: [] };

// The list shows 20 cards at a time; open them all so every shown result is checked.
async function showAll() {
  for (let i = 0; i < 100 && (await page.locator('button.more').count()); i++) await page.click('button.more');
}

async function runSearch(name) {
  await page.click('button.primary');
  await page.waitForSelector('[data-testid=status]');
  await page.waitForFunction(() => document.querySelector('[data-testid=status]')?.getAttribute('data-status') !== 'running', null, { timeout: 240_000 });
  const status = await page.getAttribute('[data-testid=status]', 'data-status');
  await showAll();
  const items = await page.$$eval('[data-testid=itinerary]', (els) => els.map((e) => ({
    airlines: e.dataset.airlines, nights: Number(e.dataset.nights), koreaArrival: e.dataset.koreaArrival, baggage: e.dataset.baggage,
    kind: e.dataset.kind, direct: e.dataset.direct === 'true', text: e.querySelector('.city')?.textContent + ' ' + e.querySelector('.price')?.textContent,
  })));
  const statusText = await page.textContent('[data-testid=status]');
  summary.runs.push({ name, status, count: items.length, url: page.url(), statusText, items: items.slice(0, 40) });
  log(`${name}: ${status}, ${items.length} itineraries, airlines=${[...new Set(items.flatMap((i) => i.airlines.split(',')))].join(' ')}`);
  return { status, items };
}

const check = (items, { deadline, minNights, baggageOnlyIncluded, direct }) => {
  for (const i of items) {
    if (i.koreaArrival > deadline) fail(`Korea arrival ${i.koreaArrival} after ${deadline}`);
    if (i.nights < minNights) fail(`${i.nights} nights < ${minNights}`);
    if (baggageOnlyIncluded && !['included', 'allowance_reported'].includes(i.baggage)) fail(`baggage ${i.baggage} shown with included-only filter`);
    if (direct && !i.direct) fail('non-direct shown with direct-only');
    if (live && i.kind === 'test') fail('test data in live mode');
    if (!live && i.kind !== 'test') fail('fixture mode must show test data');
  }
};

try {
  await page.goto(base);
  if (!(await page.isChecked('input[name=origin][value=PUS]'))) fail('Gimhae is not the default origin');

  // 1. Acceptance example, all destinations, plus the two open-jaw examples.
  await page.fill('input[name=start]', '2026-12-22');
  await page.fill('input[name=deadline]', '2027-01-03');
  await page.fill('input[name=minNights]', '5');
  await page.fill('input[name=adults]', '2');
  await page.fill('input[name=children]', '1');
  await page.selectOption('select[name=age0]', '8');
  await page.click('button.chip:has-text("타이베이 인 · 가오슝 아웃")');
  await page.click('button.chip:has-text("구마모토 인 · 후쿠오카 아웃")');
  const r1 = await runSearch('example-all-destinations');
  if (r1.status !== 'done' || !r1.items.length) fail('no results for the example');
  check(r1.items, { deadline: '2027-01-03', minNights: 5 });
  const airlines = new Set(r1.items.flatMap((i) => i.airlines.split(',')));
  if (airlines.size < 2) fail(`only ${airlines.size} airline(s)`);
  if (!(await page.isVisible('[data-testid=city-summary]'))) fail('city summary missing');
  if (!r1.items.some((i) => i.text.includes('아웃'))) log('note: no open-jaw itinerary survived the filters');
  await page.click('text=조회한 노선·날짜와 누락 보기');
  await page.screenshot({ path: `${out}/1-example.png`, fullPage: true });

  // Seller links for the cheapest result (one provider call).
  const sellerBtn = page.locator('[data-testid=itinerary] button.ghost').first();
  if (await sellerBtn.count()) {
    await sellerBtn.click();
    await page.waitForSelector('.sellers', { timeout: 10_000 });
    await page.waitForFunction(() => !document.querySelector('.sellers')?.textContent?.includes('조회 중'), null, { timeout: 90_000 });
    summary.sellers = await page.locator('.sellers').first().textContent();
    log('sellers:', summary.sellers?.slice(0, 160));
  }

  // Sort tabs.
  await page.click('button[role=tab]:has-text("숙박 긴 순")');
  await showAll();
  const nights = await page.$$eval('[data-testid=itinerary]', (els) => els.map((e) => Number(e.dataset.nights)));
  if (nights.some((n, i) => i && n > nights[i - 1])) fail('nights sort is not descending');
  await page.click('button[role=tab]:has-text("항공+숙소 합계 순")');
  if (!(await page.isVisible('[data-testid=total-note]'))) fail('hotel-total note missing');
  if (await page.locator('[data-testid=itinerary]').count()) fail('hotel-total ranking mixed in unpriced hotels');
  await page.click('button[role=tab]:has-text("항공권 순")');

  // 2. Change inputs: one destination, at least 8 nights, only fares with checked bags included.
  await page.click('button.chip:has-text("타이베이 인 · 가오슝 아웃")');
  await page.click('button.chip:has-text("구마모토 인 · 후쿠오카 아웃")');
  await page.click('button.chip:has-text("후쿠오카")');
  await page.fill('input[name=minNights]', '8');
  await page.selectOption('select[name=baggage]', 'included_only');
  const r2 = await runSearch('fukuoka-8n-bags-included');
  check(r2.items, { deadline: '2027-01-03', minNights: 8, baggageOnlyIncluded: true });
  if (!page.url().includes('nights=8') || !page.url().includes('bag=included_only')) fail('URL did not follow the new inputs');
  await page.screenshot({ path: `${out}/2-fukuoka-bags.png`, fullPage: true });

  // 3. Earlier Korea-arrival deadline, direct only, any baggage.
  await page.fill('input[name=deadline]', '2026-12-30');
  await page.fill('input[name=minNights]', '5');
  await page.selectOption('select[name=baggage]', 'any');
  await page.check('input[name=directOnly]');
  const r3 = await runSearch('fukuoka-deadline-1230-direct');
  check(r3.items, { deadline: '2026-12-30', minNights: 5, direct: true });
  await page.screenshot({ path: `${out}/3-deadline-direct.png`, fullPage: true });

  if (errors.length) fail(`console errors:\n${errors.join('\n')}`);
  log('e2e ok');
} finally {
  writeFileSync(`${out}/summary.json`, JSON.stringify(summary, null, 1));
  await browser.close();
  if (server) process.kill(-server.pid, 'SIGTERM');
}
