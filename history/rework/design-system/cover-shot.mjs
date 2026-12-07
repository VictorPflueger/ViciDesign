import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadPlaywright } from './lib/playwright.mjs';
const { chromium } = loadPlaywright();
const b = await chromium.launch();
for (const th of ['light', 'dark']) {
  const p = await b.newPage({ viewport: { width: 960, height: 288 } });
  await p.goto(pathToFileURL(resolve(`out/check/Cover-${th}.html`)).href);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
  await p.screenshot({ path: `shots/cover-${th}.png` });
  await p.close();
}
await b.close();
