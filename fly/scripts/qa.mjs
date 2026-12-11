// Headless check: runs the page against sample data and against the "not connected" state.
// Fails on console errors or missing UI. Screenshots go to $QA_OUT (default: qa-out/).
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const out = process.env.QA_OUT || 'qa-out';
mkdirSync(out, { recursive: true });

function serve(port, sample) {
  const env = { ...process.env, PORT: String(port), SAMPLE: sample ? '1' : '', TRAVELPAYOUTS_TOKEN: '' };
  const p = spawn(process.execPath, ['scripts/dev.mjs'], { env, stdio: ['ignore', 'pipe', 'inherit'] });
  return new Promise((ok) => p.stdout.once('data', () => ok(p)));
}

const fail = (msg) => { throw new Error(msg); };
const browser = await chromium.launch();
const servers = [await serve(8791, true), await serve(8792, false)];
try {
  for (const [name, viewport] of [['desktop', { width: 1200, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
    const page = await browser.newPage({ viewport });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

    // 1. Home with sample deals
    await page.goto('http://localhost:8791/');
    await page.waitForSelector('.deal button');
    await page.screenshot({ path: `${out}/${name}-home.png`, fullPage: true });

    // 2. Search by Korean city name
    await page.fill('input[name=to]', '다낭');
    await page.click('button.go');
    await page.waitForSelector('.day.low');
    await page.waitForSelector('.ticket');
    if (!page.url().includes('to=DAD')) fail('search did not resolve 다낭 to DAD');
    if ((await page.locator('#compare a').count()) !== 4) fail('compare links missing');

    // 3. Pick the cheapest day on the calendar
    await page.click('.day.best');
    await page.waitForSelector('.day.best.selected');
    await page.waitForSelector('.ticket .btn');
    await page.screenshot({ path: `${out}/${name}-results.png`, fullPage: true });

    // 4. Validation message
    await page.fill('input[name=to]', '없는도시');
    await page.click('button.go');
    if (!(await page.isVisible('#form-error'))) fail('validation error not shown');

    // 5. Not connected: notice + compare links still work
    await page.goto('http://localhost:8792/?from=ICN&to=NRT&depart=2099-01-15&return=2099-01-19');
    await page.waitForSelector('#notice:not([hidden])');
    if ((await page.locator('#compare a').count()) !== 4) fail('compare links missing when not connected');
    if (await page.isVisible('#calendar')) fail('calendar shown without data');
    await page.screenshot({ path: `${out}/${name}-not-connected.png`, fullPage: true });

    const real = errors.filter((e) => !/503|Service Unavailable/.test(e));
    if (real.length) fail(`${name} console errors:\n${real.join('\n')}`);
    await page.close();
    console.log(`ok ${name}`);
  }
} finally {
  await browser.close();
  servers.forEach((s) => s.kill());
}
