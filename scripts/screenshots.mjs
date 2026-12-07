import { existsSync } from 'node:fs';
import { chromium } from 'playwright-core';
import process from 'node:process';

const candidates = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
];

const executablePath = candidates.find((candidate) => candidate && existsSync(candidate));

if (!executablePath) {
  console.error('Chrome/Edge not found. Set CHROME_PATH to a Chromium executable.');
  process.exit(1);
}

const baseUrl = process.env.BASE_URL ?? 'http://127.0.0.1:4173/';
const browser = await chromium.launch({ executablePath, headless: true });

const desktop = await browser.newContext({
  viewport: { width: 1810, height: 1050 },
  deviceScaleFactor: 1,
});
const page = await desktop.newPage();
await page.goto(baseUrl, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(900);
await page.screenshot({ path: 'screenshot-home.png' });

const results = [];
const links = await page.locator('header nav[aria-label="Основная навигация"] a').all();
for (const link of links) {
  const label = (await link.textContent())?.trim();
  await link.click();
  await page.waitForTimeout(450);
  const url = page.url();
  const h1 = (await page.locator('main h1').textContent())?.trim();
  const active = (
    await page
      .locator('header nav[aria-label="Основная навигация"] a[aria-current="page"]')
      .textContent()
  )?.trim();
  results.push({ label, url, h1, active });
  if (label === 'Объекты') {
    await page.screenshot({ path: 'screenshot-objects.png' });
  }
}
console.log(JSON.stringify(results, null, 2));

const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 1,
  isMobile: true,
  hasTouch: true,
});
const mobilePage = await mobile.newPage();
await mobilePage.goto(baseUrl, { waitUntil: 'networkidle' });
await mobilePage.evaluate(() => document.fonts.ready);
await mobilePage.waitForTimeout(900);
await mobilePage.screenshot({ path: 'screenshot-mobile.png', fullPage: true });
await mobilePage.getByRole('button', { name: 'Открыть меню' }).click();
await mobilePage.waitForTimeout(250);
await mobilePage.screenshot({ path: 'screenshot-mobile-menu.png' });

await browser.close();
