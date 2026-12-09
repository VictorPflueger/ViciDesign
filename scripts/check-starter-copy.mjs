#!/usr/bin/env node
// Part of npm run check:render. Getting started hands over a starter that passes every check (Plan, section 4).
// On the home page and on Getting started, Copy puts each of the five starters on the clipboard as it is in
// starters/, with its links pointing into vici/ instead of ../, and both pages hand over the same five copies.
// Each copy, saved as index.html beside a vici/ folder that holds dist/ and assets/, opens from disk without an
// error, a failed request or a request outside its folder, loads Source Sans 3 and Source Serif 4, and passes the
// byline, writing and AI-notice checks; the app, dashboard and blank starters also pass the guide's content check
// and its browser test (check-guide-render), the blank starter keeps its strict policy (policyProblems), and the
// deck passes the skill's own page check (check-page.mjs --website) with PAGE OK. The sed line
// that the brief and llms.txt give agents with a clone makes the same copy. Prints STARTER COPY OK.
import { createRequire } from 'node:module';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, read } from './lib/files.mjs';
import { bylineProblems } from './lib/byline.mjs';
import { guideProblems } from './lib/guide.mjs';
import { writingProblems } from './lib/writing.mjs';
import { aiNoticeProblems } from './lib/ai.mjs';
import { policyProblems } from './lib/policy.mjs';

// Finds Playwright locally, through PLAYWRIGHT_MODULE or in the global npm folder, as check-render does.
function loadPlaywright() {
  const require = createRequire(import.meta.url);
  const candidates = ['playwright', process.env.PLAYWRIGHT_MODULE].filter(Boolean);
  try { candidates.push(join(execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim(), 'playwright')); } catch { /* npm not available */ }
  for (const c of candidates) { try { return require(c); } catch { /* try next */ } }
  console.error('Playwright is not installed. Run: npm i -D playwright && npx playwright install chromium');
  process.exit(2);
}

const STARTERS = ['app', 'dashboard', 'blank', 'landing', 'deck'];
const PAGE_CHECKED = ['deck'];
const CHECK_PAGE = join(ROOT, 'integrations/claude/skills/vici/scripts/check-page.mjs');
const WITH_GUIDE = ['app', 'dashboard', 'blank'];
const PAGES = ['index.html', 'start/getting-started.html'];
const FAMILIES = ['Source Sans 3', 'Source Serif 4'];

/** The starter as published in starters/, with every link that climbs out of starters/ pointing into vici/. */
const expectedCopy = (published) => published.replace(/(\s(?:href|src)=")\.\.\//g, '$1vici/');

const fails = [];
const lines = [];
const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const tmp = mkdtempSync(join(tmpdir(), 'vici-starter-copy-'));
try {
  // ------------------------------------------------------------- 1. Copy on the two pages
  const copies = new Map(); // page → Map(starter → text)
  for (const pagePath of PAGES) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    // The page's Copy goes through navigator.clipboard; record what it writes instead of touching the real clipboard.
    await context.addInitScript(() => {
      const written = [];
      window.__copied = written;
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (text) => { written.push(String(text)); return Promise.resolve(); } } });
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(pathToFileURL(join(ROOT, pagePath)).href, { waitUntil: 'load' });
    const got = new Map();
    for (const name of STARTERS) {
      const button = page.getByRole('button', { name: new RegExp(`^copy the ${name} starter$`, 'i') });
      const count = await button.count();
      if (count !== 1) { fails.push(`${pagePath}: ${count} buttons named "Copy the ${name} starter", expected 1`); continue; }
      // Hold the button itself: while it says it copied, its name is "Copied" and the locator no longer finds it.
      const handle = await button.elementHandle();
      const before = await page.evaluate(() => window.__copied.length);
      await handle.click();
      await page.waitForFunction((n) => window.__copied.length > n, before, { timeout: 3000 }).catch(() => {});
      const text = await page.evaluate((n) => window.__copied[n] ?? null, before);
      const state = await handle.getAttribute('data-vc-copied');
      if (text == null) { fails.push(`${pagePath}: Copy the ${name} starter put nothing on the clipboard`); continue; }
      if (state !== 'true') fails.push(`${pagePath}: Copy the ${name} starter does not show that it copied (data-vc-copied="${state}")`);
      got.set(name, text);
    }
    if (errors.length) fails.push(`${pagePath}: script errors: ${errors.join(' | ')}`);
    copies.set(pagePath, got);
    await context.close();
  }

  // ------------------------------------------------------------- 2. What was copied
  const [first, second] = PAGES.map((p) => copies.get(p));
  for (const name of STARTERS) {
    const text = first.get(name) ?? second.get(name);
    if (text == null) continue;
    if (first.has(name) && second.has(name) && first.get(name) !== second.get(name)) fails.push(`the home page and Getting started copy different ${name} starters`);
    const published = read(`starters/${name}.html`);
    const want = expectedCopy(published);
    // The brief and llms.txt give agents a clone's way to the same copy: sed 's#="\.\./#="vici/#g' starters/<name>.html
    if (published.split('="../').join('="vici/') !== want) fails.push(`the ${name} starter's copy differs from what the sed line in the brief and llms.txt makes`);
    if (text !== want) {
      const at = [...text].findIndex((ch, i) => ch !== want[i]);
      fails.push(`the ${name} starter's copy is not starters/${name}.html with its links into vici/; first difference at character ${at}: ${JSON.stringify(text.slice(Math.max(0, at - 30), at + 30))}`);
      continue;
    }
    if (/\s(?:href|src)="\.\.\//.test(text)) fails.push(`the ${name} starter's copy still links out of its folder with ../`);
    if (!/\s(?:href|src)="vici\/dist\/vici(?:\.min)?\.css"/.test(text)) fails.push(`the ${name} starter's copy does not link vici/dist/vici.css`);

    // ----------------------------------------------------------- 3. The copy beside a vici/ folder, from disk
    const dir = join(tmp, name);
    cpSync(join(ROOT, 'dist'), join(dir, 'vici/dist'), { recursive: true });
    cpSync(join(ROOT, 'assets'), join(dir, 'vici/assets'), { recursive: true });
    writeFileSync(join(dir, 'index.html'), text);
    const base = pathToFileURL(dir).href + '/';
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    const outside = [];
    const failed = [];
    const errors = [];
    page.on('request', (r) => { const u = r.url(); if (!/^(data|blob|about):/.test(u) && !u.startsWith(base)) outside.push(u); });
    page.on('requestfailed', (r) => failed.push(`${r.url().replace(base, '')} (${r.failure()?.errorText})`));
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(`${base}index.html?guide=0`, { waitUntil: 'load' });
    const loaded = await page.evaluate(async () => { await document.fonts.ready; return [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/["']/g, '')); });
    await context.close();
    for (const u of outside) fails.push(`the ${name} starter's copy requests ${u}, outside its folder`);
    for (const f of failed) fails.push(`the ${name} starter's copy: failed request ${f}`);
    for (const e of errors) fails.push(`the ${name} starter's copy: ${e}`);
    for (const family of FAMILIES) if (!loaded.includes(family)) fails.push(`the ${name} starter's copy did not load ${family} from vici/assets/fonts/`);

    // ----------------------------------------------------------- 4. The checks a prototype runs
    const checks = { byline: bylineProblems(text), writing: writingProblems(text), 'AI notice': aiNoticeProblems(text) };
    if (WITH_GUIDE.includes(name)) checks.guide = guideProblems(text);
    if (name === 'blank') {
      checks.policy = policyProblems(text);
      if (!/http-equiv="Content-Security-Policy"/i.test(text)) checks.policy.push('the strict content security policy is gone');
    }
    for (const [check, problems] of Object.entries(checks)) for (const p of problems) fails.push(`the ${name} starter's copy fails the ${check} check: ${p}`);
    if (PAGE_CHECKED.includes(name)) {
      const r = spawnSync(process.execPath, [CHECK_PAGE, join(dir, 'index.html'), '--website', '--vici', ROOT], { encoding: 'utf8' });
      if (r.status !== 0 || !/PAGE OK/.test(r.stdout)) fails.push(`the ${name} starter's copy fails the skill's page check:\n${`${r.stdout}${r.stderr}`.trim().split('\n').slice(-8).join('\n')}`);
    }
    if (WITH_GUIDE.includes(name)) {
      const r = spawnSync(process.execPath, [join(ROOT, 'scripts/check-guide-render.mjs'), dir, 'index.html'], { encoding: 'utf8' });
      if (r.status !== 0) fails.push(`the ${name} starter's copy fails the guide's browser test:\n${`${r.stdout}${r.stderr}`.trim().split('\n').slice(-6).join('\n')}`);
    }
    lines.push(`${name}: copied from ${PAGES.filter((p) => copies.get(p).has(name)).join(' and ')}; opens from disk beside vici/ with ${FAMILIES.join(' and ')} and passes ${Object.keys(checks).join(', ')}${WITH_GUIDE.includes(name) ? ' and the guide\'s browser test' : ''}${PAGE_CHECKED.includes(name) ? ' and the skill\'s page check with --website' : ''}.`);
  }
} finally {
  await browser.close();
  rmSync(tmp, { recursive: true, force: true });
}

if (fails.length) {
  console.error(fails.map((f) => `✗ ${f}`).join('\n'));
  console.error(`\n${fails.length} problem(s) with the starters' Copy`);
  process.exit(1);
}
for (const l of lines) console.log(l);
console.log('STARTER COPY OK');
