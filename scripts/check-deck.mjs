#!/usr/bin/env node
// Part of npm run check:render. The deck starter behaves as Build a presentation says a deck does
// (start/presentations.html: The tracker, Motion, Printing):
//   start     opened fresh, the first Tab reaches the skip link;
//   keys      the forward keys (→, ↓, Page Down, Space) and the back keys (←, ↑, Page Up, Shift+Space) move one
//             page, Home and End go to the ends; each lands the page right under the band, marks its step in the
//             tracker and puts its id in the address;
//   controls  a focused control keeps its keys: an arrow on a radio and Space on a disclosure move no page;
//   tracker   scrolling by hand marks the page in view;
//   fragment  the deck opened at #checks opens on that page;
//   still     with the clock run on 30 s and nobody touching it, nothing changes and no animation runs;
//   print     printing in the dark theme switches to light and back; printed, every deck page takes one sheet (as many sheets as pages) and its words fit on it;
//   fit       at 1920 × 1080 and 1280 × 720 every page fits the window under the band, and at 375 and 320 px the
//             deck doesn't scroll sideways.
// Seven planted mistakes come first, each a copy of the deck with one fault, and each must be caught: a key that
// skips a page, a key taken from a focused control, a tracker that sticks, a fragment that opens the cover, a timer
// that turns the page within 30 s, a deck that prints in the dark theme, and a page that prints on two sheets. Prints DECK OK.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, read } from './lib/files.mjs';

function loadPlaywright() {
  const require = createRequire(import.meta.url);
  const candidates = ['playwright', process.env.PLAYWRIGHT_MODULE].filter(Boolean);
  try { candidates.push(join(execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim(), 'playwright')); } catch { /* npm not available */ }
  for (const c of candidates) { try { return require(c); } catch { /* try next */ } }
  console.error('Playwright is not installed. Run: npm i -D playwright && npx playwright install chromium');
  process.exit(2);
}

const DECK = 'starters/deck.html';

// Where the deck stands: the page whose step the tracker marks, the address, and where each page's top sits.
const state = () => {
  const band = document.querySelector('.vc-header').offsetHeight;
  const steps = [...document.querySelectorAll('.deck-tracker .vc-step')];
  return {
    band,
    current: steps.findIndex((s) => s.classList.contains('vc-step--current')),
    marked: steps.filter((s) => s.querySelector('[aria-current="step"]')).length,
    hash: location.hash,
    ids: [...document.querySelectorAll('.deck-page')].map((p) => p.id),
    tops: [...document.querySelectorAll('.deck-page')].map((p) => Math.round(p.getBoundingClientRect().top)),
    atEnd: innerHeight + scrollY >= document.documentElement.scrollHeight - 2,
    scrollY: Math.round(scrollY),
  };
};

/** The problems with the deck at url; an empty list means it passes. */
async function deckProblems(browser, url) {
  const out = [];
  const errors = [];
  const open = async (viewport, { clock = false, hash = '' } = {}) => {
    const context = await browser.newContext({ viewport, reducedMotion: 'no-preference' });
    const page = await context.newPage();
    page.on('pageerror', (e) => errors.push(String(e)));
    if (clock) await page.clock.install();
    await page.goto(url + hash, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    return { context, page };
  };
  const settle = (page) => page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  const at = (s, n, how) => {
    const want = `#${s.ids[n]}`;
    if (s.current !== n || (s.hash !== want && !(n === 0 && s.hash === '')) || s.marked !== 1) return `${how}: the tracker marks step ${s.current + 1} and the address says ${s.hash || '(nothing)'}, not step ${n + 1} and ${want}`;
    if (Math.abs(s.tops[n] - s.band) > 2 && !(n === s.ids.length - 1 && s.atEnd)) return `${how}: page ${n + 1} starts at ${s.tops[n]} px, not under the band at ${s.band} px`;
    return null;
  };

  // ------------------------------------------------------------- keys
  {
    const { context, page } = await open({ width: 1280, height: 720 });
    // Opened fresh, the first Tab reaches the skip link, so the band is reachable before the pages.
    await page.keyboard.press('Tab');
    const first = await page.evaluate(() => document.activeElement?.className || document.activeElement?.tagName);
    if (!/vc-skip-link/.test(first)) out.push(`opened fresh, the first Tab reaches ${first}, not the skip link`);
    await page.evaluate(() => document.activeElement?.blur());
    let n = 0;
    const s0 = await page.evaluate(state);
    const last = s0.ids.length - 1;
    const press = async (key, to) => {
      await page.keyboard.press(key);
      await settle(page);
      n = to;
      return at(await page.evaluate(state), n, `after ${key}`);
    };
    const forward = ['ArrowRight', 'ArrowDown', 'PageDown', 'Space'];
    for (let i = 1; i <= last; i += 1) {
      const p = await press(forward[(i - 1) % forward.length], i);
      if (p) { out.push(p); break; }
    }
    for (const [key, to] of [['ArrowLeft', last - 1], ['Shift+Space', last - 2], ['PageUp', last - 3], ['ArrowUp', last - 4], ['Home', 0], ['End', last], ['Home', 0]]) {
      const p = await press(key, to);
      if (p) { out.push(p); break; }
    }
    // ----------------------------------------------------------- controls keep their keys
    for (const [selector, key, what] of [['.theme-switch input', 'ArrowRight', 'an arrow on a focused radio'], ['.deck-page summary', 'Space', 'Space on a focused disclosure']]) {
      const control = page.locator(selector).first();
      if (!await control.count()) { out.push(`no ${selector} to test ${what} on`); continue; }
      await control.focus();
      await settle(page);
      const before = await page.evaluate(state);
      await page.keyboard.press(key);
      await settle(page);
      const after = await page.evaluate(state);
      if (after.current !== before.current || after.hash !== before.hash || Math.abs(after.scrollY - before.scrollY) > 40) out.push(`${what} moved the deck from step ${before.current + 1} to step ${after.current + 1}`);
    }
    // ----------------------------------------------------------- the tracker follows a scroll by hand
    await page.keyboard.press('Escape');
    for (const to of [4, 2]) {
      await page.evaluate((i) => { const p = document.querySelectorAll('.deck-page')[i]; scrollTo(0, p.offsetTop - document.querySelector('.vc-header').offsetHeight); }, to);
      await page.waitForTimeout(150);
      const p = at(await page.evaluate(state), to, `after scrolling to page ${to + 1}`);
      if (p) { out.push(p.replace(/^after scrolling/, 'the tracker sticks: after scrolling')); break; }
    }
    await context.close();
  }

  // ------------------------------------------------------------- the fragment
  {
    const { context, page } = await open({ width: 1280, height: 720 }, { hash: '#checks' });
    await settle(page);
    const s = await page.evaluate(state);
    const p = at(s, s.ids.indexOf('checks'), 'opened at #checks');
    if (p) out.push(p);
    await context.close();
  }

  // ------------------------------------------------------------- still for 30 s
  {
    const { context, page } = await open({ width: 1280, height: 720 }, { clock: true });
    await page.clock.runFor(1000);
    const before = await page.evaluate(state);
    await page.clock.runFor(30000);
    const after = await page.evaluate(state);
    const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
    if (JSON.stringify(after) !== JSON.stringify(before)) out.push(`left alone for 30 s the deck moved from step ${before.current + 1} (${before.hash}) to step ${after.current + 1} (${after.hash})`);
    if (running) out.push(`after 30 s ${running} animation(s) still run`);
    await context.close();
  }

  // ------------------------------------------------------------- print: one sheet per page
  {
    const { context, page } = await open({ width: 1280, height: 720 });
    const pages = (await page.evaluate(state)).ids.length;
    // Paper is light: in the dark theme, printing switches to light and gives the dark theme back afterwards.
    const themes = await page.evaluate(() => {
      const root = document.documentElement;
      root.dataset.theme = 'dark';
      dispatchEvent(new Event('beforeprint'));
      const during = root.dataset.theme;
      dispatchEvent(new Event('afterprint'));
      return [during, root.dataset.theme];
    });
    if (themes[0] !== 'light') out.push(`in the dark theme the deck prints in ${themes[0]}, not light`);
    if (themes[1] !== 'dark') out.push(`after printing the deck is in ${themes[1]}, not the dark theme it had`);
    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
    const sheets = (pdf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g) || []).length;
    if (sheets !== pages) out.push(`printed on ${sheets} sheets for ${pages} pages`);
    // A4 landscape less the deck's margins is 265 mm (1002 px) wide and 188 mm high: each page's words fit its sheet.
    await page.setViewportSize({ width: 1002, height: 710 });
    await page.emulateMedia({ media: 'print', colorScheme: 'light' });
    await settle(page);
    const over = await page.evaluate(() => [...document.querySelectorAll('.deck-page')].slice(0, -1)
      .map((p, i) => [i + 1, p.scrollHeight - p.clientHeight]).filter(([, d]) => d > 1));
    for (const [i, d] of over) out.push(`printed, page ${i}'s words run ${d} px past its sheet`);
    await context.close();
  }

  // ------------------------------------------------------------- fit on a desk, no sideways scroll on a phone
  for (const [width, height] of [[1920, 1080], [1280, 720], [375, 812], [320, 640]]) {
    const { context, page } = await open({ width, height });
    await settle(page);
    const r = await page.evaluate((desk) => {
      const band = document.querySelector('.vc-header').offsetHeight;
      const room = innerHeight - band;
      return {
        wide: document.documentElement.scrollWidth,
        tall: desk ? [...document.querySelectorAll('.deck-page')].map((p, i) => [i + 1, Math.round(p.getBoundingClientRect().height - room)]).filter(([, d]) => d > 1) : [],
      };
    }, width >= 1024);
    if (r.wide > width + 1) out.push(`at ${width} × ${height} the deck scrolls sideways: ${r.wide} px wide`);
    for (const [i, d] of r.tall) out.push(`at ${width} × ${height} page ${i} is ${d} px taller than the window under the band`);
    await context.close();
  }

  for (const e of errors) out.push(`page error: ${e}`);
  return out;
}

const fails = [];
const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const tmp = mkdtempSync(join(tmpdir(), 'vici-deck-'));
try {
  const deck = read(DECK);
  cpSync(join(ROOT, 'dist'), join(tmp, 'dist'), { recursive: true });
  cpSync(join(ROOT, 'assets'), join(tmp, 'assets'), { recursive: true });
  mkdirSync(join(tmp, 'starters'));
  // Each planted mistake: [what, the text it changes, what it puts there, what the check must say].
  const planted = [
    ['a key that skips a page', 'else if (FORWARD.includes(e.key)) to = current + 1;', 'else if (FORWARD.includes(e.key)) to = current + 2;', /after (ArrowRight|ArrowDown|PageDown|Space): the tracker marks/],
    ['a key taken from a focused control', "if (e.target.closest?.(CONTROL) || document.querySelector('dialog[open]')) return;", "if (document.querySelector('dialog[open]')) return;", /moved the deck/],
    ['a tracker that sticks', "addEventListener('scroll', () => mark(inView()), { passive: true });", '', /the tracker sticks/],
    ['a fragment that opens the cover', 'if (start > 0) go(start); else mark(inView());', 'go(0);', /opened at #checks/],
    ['a timer that turns the page', 'if (start > 0) go(start); else mark(inView());', 'if (start > 0) go(start); else mark(inView());\n      setTimeout(() => go(current + 1), 20000);', /left alone for 30 s/],
    ['a deck that prints in the dark theme', "document.documentElement.dataset.theme = 'light'; });", "});", /prints in dark, not light/],
    ['a page that prints on two sheets', 'height: 186mm;', 'height: 300mm;', /printed on \d+ sheets/],
  ];
  for (const [what, from, to, expect] of planted) {
    if (deck.split(from).length !== 2) { fails.push(`self-test: the deck no longer holds the text the mistake "${what}" changes: ${from}`); continue; }
    const file = join(tmp, 'starters', `planted-${planted.findIndex((p) => p[0] === what)}.html`);
    writeFileSync(file, deck.replace(from, to));
    const problems = await deckProblems(browser, pathToFileURL(file).href);
    if (!problems.some((p) => expect.test(p))) fails.push(`self-test: missed ${what}${problems.length ? ` (it said: ${problems.join('; ')})` : ''}`);
  }
  if (!fails.length) {
    const problems = await deckProblems(browser, pathToFileURL(join(ROOT, DECK)).href);
    fails.push(...problems.map((p) => `${DECK}: ${p}`));
  }
} finally {
  await browser.close();
  rmSync(tmp, { recursive: true, force: true });
}

if (fails.length) {
  console.error(fails.map((f) => `✗ ${f}`).join('\n'));
  console.error(`\n${fails.length} problem(s) with the deck`);
  process.exit(1);
}
console.log('Seven planted mistakes caught first: a key that skips a page, a key taken from a focused control, a tracker that sticks, a fragment that opens the cover, a timer that turns the page within 30 s, a deck that prints in the dark theme and a page that prints on two sheets.');
console.log(`${DECK}: the first Tab reaches the skip link; every key moves one page and lands it under the band with its step marked and its id in the address; a focused radio and disclosure keep their keys; a scroll by hand moves the mark; #checks opens on its page; left alone for 30 s nothing changes and no animation runs; printed in light from the dark theme and back, one sheet for each page with its words on it; every page fits the window at 1920 × 1080 and 1280 × 720, and nothing scrolls sideways at 375 and 320 px.`);
console.log('DECK OK');
