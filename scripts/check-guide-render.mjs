// Part of npm run check:render. Drives the How it works guide in a starter: auto-open, focus, chapter changes, Escape, reopen,
// reload, ?guide=0 and ?guide=present, and the phone layout. Prints GUIDE BEHAVIOUR OK. It reads the guide's own words
// (data-vc-guide-count, data-vc-guide-done and the chapters' data-vc-nav), so a guide in any language passes; a page
// without a guide fails in one line. An error in the browser's console on any tab it opens (the first, ?guide=0,
// ?guide=present, the phone and the dark theme) fails it too. --self-test proves all three first.
// A prototype served over http, whose modules do not run from a file, passes its address instead:
//   node scripts/check-guide-render.mjs http://localhost:8000/ [shots folder]
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { ROOT, read } from './lib/files.mjs';

// Finds Playwright locally, through PLAYWRIGHT_MODULE or in the global npm folder, as check-render does.
function loadPlaywright() {
  const require = createRequire(import.meta.url);
  const candidates = ['playwright', process.env.PLAYWRIGHT_MODULE].filter(Boolean);
  try { candidates.push(join(execSync('npm root -g', { encoding: 'utf8' }).trim(), 'playwright')); } catch { /* npm not available */ }
  for (const c of candidates) { try { return require(c); } catch { /* try next */ } }
  console.error('Playwright is not installed where this test finds it. Run: npm i -g playwright && npx playwright install chromium, or set PLAYWRIGHT_MODULE to the folder of an installed playwright package.');
  process.exit(2);
}
const { chromium } = loadPlaywright();
const args = process.argv.slice(2);
const isAddress = (s) => /^https?:\/\//i.test(s || '');
const [root = ROOT, page = 'starters/app.html', shots] = isAddress(args[0]) ? [ROOT, args[0], args[1]] : args;
const url = isAddress(page) ? page : pathToFileURL(join(root, page)).href;
const browser = await chromium.launch();

/** Drives the guide on the page at url and returns what failed. */
async function drive(url) {
const withGuide = (value) => { const u = new URL(url); u.searchParams.set('guide', value); return u.href; };
const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); };
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
// Every tab the test opens listens to the console, each error named by the tab it came from.
const errs = [];
const watch = (tab, label) => { tab.on('pageerror', (e) => errs.push(`${label}: ${e}`)); tab.on('console', (m) => { if (m.type() === 'error') errs.push(`${label}: ${m.text()}`); }); return tab; };
const p = watch(await ctx.newPage(), 'the first tab');
await p.goto(url); await p.waitForTimeout(300);
// The guide's own words, as vici.js reads them: the count, the last chapter's button and the How it works chapter's
// name in the rail, so a guide in any language passes.
const words = await p.evaluate(() => {
  const d = document.querySelector('dialog.vc-guide');
  if (!d) return null;
  const how = d.querySelector('[data-vc-chapter="how"]');
  // The parts the test drives, as components/guide.html gives the markup; a missing one is named instead of crashing.
  const parts = { '.vc-guide__count': d.querySelector('.vc-guide__count'), '[data-vc-guide-back]': d.querySelector('[data-vc-guide-back]'),
    '[data-vc-guide-next]': d.querySelector('[data-vc-guide-next]'), 'a [data-vc-guide-open] button': document.querySelector('[data-vc-guide-open]'),
    'the chapter data-vc-chapter="what"': d.querySelector('[data-vc-chapter="what"]'), 'the chapter data-vc-chapter="how"': how,
    'the chapter data-vc-chapter="present"': d.querySelector('[data-vc-chapter="present"]') };
  const missing = Object.entries(parts).filter(([, el]) => !el).map(([name]) => name);
  return { missing, count: d.getAttribute('data-vc-guide-count') || '{n} of {total}', done: d.querySelector('[data-vc-guide-next]')?.getAttribute('data-vc-guide-done') || 'Start',
    how: how ? how.getAttribute('data-vc-nav') || how.querySelector('h2, h3')?.textContent.trim() : null };
});
if (!words) { await Promise.all([ctx.close()]); return ['no How it works guide: the page has no dialog.vc-guide (a website has none: leave this test out for one)']; }
if (words.missing.length) { await Promise.all([ctx.close()]); return [`the guide lacks ${words.missing.join(', ')} (components/guide.html gives its markup)`]; }
const state = () => p.evaluate(() => {
  const d = document.querySelector('dialog.vc-guide'); const shown = [...d.querySelectorAll('.vc-guide__chapter')].filter((c) => !c.hidden);
  return { open: d.open, chapters: d.querySelectorAll('.vc-guide__chapter').length, shown: shown.map((c) => c.dataset.vcChapter), count: d.querySelector('.vc-guide__count').textContent,
    active: document.activeElement && (document.activeElement.matches('[data-vc-guide-next]') ? 'next' : document.activeElement.tagName + ':' + document.activeElement.textContent.trim().slice(0, 40)),
    back: d.querySelector('[data-vc-guide-back]').disabled, next: d.querySelector('[data-vc-guide-next]').textContent.trim(), rail: d.querySelectorAll('.vc-guide__rail .vc-step__button').length,
    current: d.querySelector('.vc-step__button[aria-current="step"]')?.textContent.trim(), live: d.querySelectorAll('[aria-live]').length };
});
let s = await state();
ok(s.open, 'does not open by itself on a fresh tab');
ok(s.shown.length === 1 && s.shown[0] === 'what', `first chapter not shown alone: ${s.shown}`);
ok(s.active === 'next', `focus not on Next at open: ${s.active}`);
ok(s.back === true, 'Back not disabled on chapter 1');
ok(s.count === words.count.replace('{n}', '1').replace('{total}', String(s.chapters)), `count reads "${s.count}"`);
ok(s.rail === s.chapters, 'rail does not list every chapter');
ok(s.live === 0, 'a live region is present');
if (shots) await p.screenshot({ path: join(shots, page.replace(/\W+/g, '_') + '-guide-1280.png') });
await p.keyboard.press('Enter'); await p.waitForTimeout(100);
s = await state();
ok(s.shown[0] === 'how', 'Next did not move to chapter 2');
ok(/^H3:/.test(s.active), `focus not on the new heading: ${s.active}`);
ok(s.back === false, 'Back still disabled on chapter 2');
ok(s.current && words.how && s.current.includes(words.how), `rail current is ${s.current}`);
await p.click('.vc-guide__rail .vc-step__button >> nth=-1'); await p.waitForTimeout(100);
s = await state();
ok(s.shown[0] === 'present', 'rail did not jump to the last chapter');
ok(s.next === words.done, `last chapter's button reads "${s.next}"`);
await p.keyboard.press('Escape'); await p.waitForTimeout(150);
s = await state();
ok(!s.open, 'Escape did not close the guide');
await p.click('[data-vc-guide-open]'); await p.waitForTimeout(150);
s = await state();
ok(s.open && s.shown[0] === 'what', 'header button did not reopen at chapter 1');
// Next through every chapter: the last press, on Start, closes the guide, however many chapters it has.
for (let i = 0; i < s.chapters; i++) await p.click('[data-vc-guide-next]');
await p.waitForTimeout(150);
s = await state();
ok(!s.open, 'the last button did not close the guide');
const focusAfter = await p.evaluate(() => document.activeElement && document.activeElement.hasAttribute('data-vc-guide-open'));
ok(focusAfter, 'focus did not return to the header button');
await p.reload(); await p.waitForTimeout(300);
s = await state();
ok(!s.open, 'opens again after a reload in the same tab');
const p2 = watch(await ctx.newPage(), '?guide=0'); await p2.goto(withGuide('0')); await p2.waitForTimeout(300);
ok(!(await p2.evaluate(() => document.querySelector('dialog.vc-guide').open)), '?guide=0 did not keep it closed');
const p3 = watch(await ctx.newPage(), '?guide=present'); await p3.goto(withGuide('present')); await p3.waitForTimeout(300);
ok(await p3.evaluate(() => { const d = document.querySelector('dialog.vc-guide'); return d.open && ![...d.querySelectorAll('.vc-guide__chapter')].find((c) => c.dataset.vcChapter === 'present').hidden; }), '?guide=present did not open at the presenting chapter');
const phone = await browser.newContext({ viewport: { width: 375, height: 760 } });
const p4 = watch(await phone.newPage(), 'the phone (375 × 760)'); await p4.goto(url); await p4.waitForTimeout(300);
// Measure once the dialog has finished its 340 ms opening animation, which scales it up from 97 %;
// measured mid-animation, it came out half a pixel narrow about one run in four.
await p4.evaluate(() => Promise.all(document.querySelector('dialog.vc-guide').getAnimations().map((a) => a.finished)));
const box = await p4.evaluate(() => { const r = document.querySelector('dialog.vc-guide').getBoundingClientRect(); return [r.width, r.height, document.documentElement.scrollWidth]; });
ok(box[0] >= 374 && box[1] >= 759, `not full screen at 375 px: ${box}`);
if (shots) { await p4.screenshot({ path: join(shots, page.replace(/\W+/g, '_') + '-guide-375.png') }); }
const dark = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'dark' });
const p5 = watch(await dark.newPage(), 'the dark theme'); await p5.goto(withGuide('present')); await p5.waitForTimeout(300);
if (shots) await p5.screenshot({ path: join(shots, page.replace(/\W+/g, '_') + '-guide-present-dark.png') });
ok(!errs.length, `console errors: ${errs.join(' | ')}`);
await Promise.all([ctx, phone, dark].map((c) => c.close()));
return fails;
}

// --self-test: the test reads the guide's own words, so a guide in another language passes, and a page with no guide,
// or a guide without one of the parts it drives, fails in a line. It drives the app starter in German (its count, its
// last button and a chapter's name in the rail changed), the same starter without its guide, one without the guide's
// count and one that logs an error on a phone only, from copies that load the starter's files.
if (args[0] === '--self-test') {
  const dir = mkdtempSync(join(tmpdir(), 'vici-guide-'));
  const base = read('starters/app.html').replace('<head>', `<head><base href="${pathToFileURL(join(ROOT, 'starters'))}/">`);
  const german = base.replace('data-vc-guide-count="{n} of {total}"', 'data-vc-guide-count="{n} von {total}"')
    .replace('data-vc-guide-done="Start"', 'data-vc-guide-done="Los geht’s"').replace('data-vc-nav="How it works"', 'data-vc-nav="So funktioniert’s"');
  const none = base.replace(/<dialog\b[^>]*\bvc-guide\b[\s\S]*?<\/dialog>/, '').replace(/<button\b[^>]*data-vc-guide-open[^>]*>[\s\S]*?<\/button>/, '');
  const countless = base.replace('<span class="vc-guide__count"></span>', '');
  // An error that only the phone's tab meets: every tab the test opens listens to the console (Task 22, EGM round 4).
  writeFileSync(join(dir, 'phone.js'), "if (window.innerWidth < 500) console.error('planted: an error on a phone only');\n");
  const phoneError = base.replace('</head>', `<script src="${pathToFileURL(join(dir, 'phone.js'))}"></script></head>`);
  const problems = [];
  if (german === base || !/<dialog\b[^>]*\bvc-guide\b/.test(base) || /<dialog\b[^>]*\bvc-guide\b/.test(none) || countless === base || phoneError === base) problems.push('the app starter no longer has the words or the guide the self-test changes');
  writeFileSync(join(dir, 'de.html'), german); writeFileSync(join(dir, 'none.html'), none); writeFileSync(join(dir, 'countless.html'), countless); writeFileSync(join(dir, 'phone.html'), phoneError);
  try {
    const de = await drive(pathToFileURL(join(dir, 'de.html')).href);
    if (de.length) problems.push(`the guide in German failed: ${de.join('; ')}`);
    let without;
    try { without = await drive(pathToFileURL(join(dir, 'none.html')).href); } catch (e) { without = [`stopped with ${String(e).split('\n')[0]}`]; }
    if (without.length !== 1 || !/no How it works guide/.test(without[0])) problems.push(`a page without a guide gave ${without.length ? without.join('; ') : 'no failure'}, not one line saying there is no How it works guide`);
    let partial;
    try { partial = await drive(pathToFileURL(join(dir, 'countless.html')).href); } catch (e) { partial = [`stopped with ${String(e).split('\n')[0]}`]; }
    if (partial.length !== 1 || !/\.vc-guide__count/.test(partial[0])) problems.push(`a guide without its count gave ${partial.length ? partial.join('; ') : 'no failure'}, not one line naming the missing part`);
    const phone = await drive(pathToFileURL(join(dir, 'phone.html')).href);
    if (!phone.some((f) => /console errors: .*planted: an error on a phone only/.test(f))) problems.push(`an error in the phone's tab alone went unseen: ${phone.length ? phone.join('; ') : 'the guide passed'}`);
  } finally { rmSync(dir, { recursive: true, force: true }); await browser.close(); }
  if (problems.length) { console.error(problems.map((f) => '✗ self-test: ' + f).join('\n')); process.exit(1); }
  console.log('The guide test reads the guide\'s own words (a German guide passes), says in a line when a page has no guide or the guide lacks a part, and hears an error on any of its tabs (one on a phone only caught).');
  console.log('GUIDE BEHAVIOUR OK');
  process.exit(0);
}

const fails = await drive(url);
await browser.close();
if (fails.length) { console.error(fails.map((f) => '✗ ' + f).join('\n')); process.exit(1); }
console.log(`${page}: opens once per tab, focus and keyboard behave, ?guide=0 and ?guide=present work, full screen on a phone`);
console.log('GUIDE BEHAVIOUR OK');
