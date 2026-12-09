#!/usr/bin/env node
// Part of npm run check:render. The deck starter behaves as Build a presentation says a deck does
// (start/presentations.html: Two views, Keys and builds, Motion, Printing):
//   start     opened fresh, the first Tab reaches the skip link;
//   view      slides where the window is at least 1280 × 720 px, read below that and with ?view=read, and V switches;
//   keys      on the stage the forward keys (→, ↓, Page Down, Space) bring in a slide's builds one at a time and then
//             the next slide, the back keys (←, ↑, Page Up, Shift+Space) take them away again, Home and End go to the
//             ends; one slide shows at a time, the others are hidden and inert, the band counts it, the address
//             holds its id and a polite live region names it;
//   dots      on the stage one dot a slide: those before the current one filled, the current one larger, each
//             named; a click on a dot goes to its slide; in the read view the dots hide;
//   controls  a focused control keeps its keys: an arrow on a radio moves no slide, Space on a card turns it;
//   contents  T opens the contents, and a link in it goes to its slide and puts the focus there;
//   wheel     a burst of wheel turns moves one step, not one a turn;
//   fragment  the deck opened at #checks opens on that slide;
//   still     with the clock run on 30 s and nobody touching it, nothing changes and no animation runs;
//   reduced   under reduced motion a build and the highlighter are simply there, with no transition;
//   read      in the read view the keys scroll a slide under the band and a scroll by hand moves the count;
//   print     printing in the dark theme switches to light and back; printed, every slide takes one sheet with its
//             builds in and both sides of a card, and its words fit on it;
//   fit       on the stage every slide fits at 1920 × 1080, 1440 × 900, 1366 × 768 and 1280 × 720 with all its builds,
//             the byline shows on the last; at 1100, 375 and 320 px wide nothing scrolls sideways.
// Eleven planted mistakes come first, each a copy of the deck with one fault, and each must be caught. Prints DECK OK.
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

// Where the deck stands: the view, the slides shown and inert, the builds in, the band's count, the address.
const state = () => {
  const slides = [...document.querySelectorAll('.deck-slide')];
  const shown = slides.map((s, i) => [i, getComputedStyle(s).visibility]).filter(([, v]) => v === 'visible').map(([i]) => i);
  const current = slides.findIndex((s) => s.classList.contains('is-current'));
  const s = slides[current];
  return {
    view: document.documentElement.dataset.deckView,
    ids: slides.map((x) => x.id),
    builds: slides.map((x) => x.querySelectorAll('[data-build]').length),
    current,
    shown,
    open: slides.filter((x, i) => i !== current && !x.inert).length,
    built: s ? [...s.querySelectorAll('[data-build]')].filter((b) => getComputedStyle(b).visibility === 'visible').length : -1,
    count: document.querySelector('[data-deck-at]')?.textContent,
    hash: location.hash,
    status: document.querySelector('[data-deck-status]')?.textContent || '',
    band: document.querySelector('.vc-header').offsetHeight,
    tops: slides.map((x) => Math.round(x.getBoundingClientRect().top)),
    atEnd: innerHeight + scrollY >= document.documentElement.scrollHeight - 2,
    // The dots: how many, which are done, which is current, the current one's size against the others', shown or not.
    dots: (() => {
      const d = [...document.querySelectorAll('.deck-dots a')];
      const size = (x) => parseFloat(getComputedStyle(x, '::before').width);
      const now = d.filter((y) => y.getAttribute('aria-current') === 'step').map(size);
      return {
        n: d.length,
        shown: d.length > 0 && getComputedStyle(document.querySelector('.deck-dots')).display !== 'none',
        done: d.map((x, i) => (x.classList.contains('is-done') ? i : -1)).filter((i) => i >= 0),
        current: d.map((x, i) => (x.getAttribute('aria-current') === 'step' ? i : -1)).filter((i) => i >= 0),
        bigger: now.length === 1 && d.every((x) => x.getAttribute('aria-current') === 'step' || size(x) < now[0]),
        named: d.every((x) => x.getAttribute('aria-labelledby') && document.getElementById(x.getAttribute('aria-labelledby'))?.textContent.trim()),
      };
    })(),
  };
};

/** The problems with the deck at url; an empty list means it passes. */
async function deckProblems(browser, url) {
  const out = [];
  const errors = [];
  const open = async (viewport, { clock = false, hash = '', motion = 'no-preference' } = {}) => {
    const context = await browser.newContext({ viewport, reducedMotion: motion });
    const page = await context.newPage();
    page.on('pageerror', (e) => errors.push(String(e)));
    if (clock) await page.clock.install();
    await page.goto(url + hash, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    return { context, page };
  };
  const settle = async (page) => {
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    await page.waitForTimeout(320);   // past the slowest transition, 250 ms
  };
  // On the stage: is slide n current with b builds in, alone, its neighbours inert, counted and in the address?
  const onStage = (s, n, b, how) => {
    if (s.current !== n || s.shown.length !== 1 || s.shown[0] !== n) return `${how}: slide ${s.current + 1} is current and ${s.shown.map((i) => i + 1).join(', ') || 'none'} show, not slide ${n + 1} alone`;
    if (s.built !== b) return `${how}: slide ${n + 1} shows ${s.built} of its builds, not ${b}`;
    if (s.open) return `${how}: ${s.open} hidden slide(s) are not inert`;
    if (s.count !== String(n + 1)) return `${how}: the band counts slide ${s.count}, not ${n + 1}`;
    if (s.hash !== `#${s.ids[n]}` && !(n === 0 && s.hash === '')) return `${how}: the address says ${s.hash || '(nothing)'}, not #${s.ids[n]}`;
    const d = s.dots;
    if (!d.shown || d.n !== s.ids.length) return `${how}: ${d.shown ? d.n : 'no'} dots show for ${s.ids.length} slides`;
    if (d.current.length !== 1 || d.current[0] !== n) return `${how}: the dots mark slide ${d.current.map((i) => i + 1).join(', ') || 'none'} as current, not ${n + 1}`;
    if (d.done.length !== n || d.done.some((i) => i >= n)) return `${how}: the dots fill ${d.done.length} slide(s) as done, not the ${n} before slide ${n + 1}`;
    if (!d.bigger) return `${how}: the current dot is not larger than the others`;
    if (!d.named) return `${how}: a dot has no name`;
    return null;
  };

  // ------------------------------------------------------------- start, keys and builds on the stage
  {
    const { context, page } = await open({ width: 1280, height: 720 });
    await page.keyboard.press('Tab');
    const first = await page.evaluate(() => document.activeElement?.className || document.activeElement?.tagName);
    if (!/vc-skip-link/.test(first)) out.push(`opened fresh, the first Tab reaches ${first}, not the skip link`);
    await page.evaluate(() => document.activeElement?.blur());
    let s = await page.evaluate(state);
    if (s.view !== 'slides') out.push(`at 1280 × 720 the deck shows ${s.view}, not slides`);
    const last = s.ids.length - 1;
    // Every step forward: each build of a slide, then the next slide with none in.
    const steps = [];
    for (let n = 0; n <= last; n += 1) for (let b = n ? 0 : 0; b <= s.builds[n]; b += 1) if (n || b) steps.push([n, b]);
    const forward = ['ArrowRight', 'ArrowDown', 'PageDown', 'Space'];
    let problem = null;
    for (let i = 0; i < steps.length && !problem; i += 1) {
      const key = forward[i % forward.length];
      await page.keyboard.press(key);
      await settle(page);
      problem = onStage(await page.evaluate(state), ...steps[i], `after ${key}`);
    }
    if (problem) out.push(problem);
    s = await page.evaluate(state);
    if (!problem && !/^Slide 12 of 12: /.test(s.status)) out.push(`at the last slide the live region says "${s.status}", not "Slide 12 of 12: …"`);
    // Back: the builds of a slide go first, one at a time; going back to a slide brings it with all its builds in.
    problem = null;
    const back = ['ArrowLeft', 'Shift+Space', 'PageUp', 'ArrowUp'];
    const backSteps = [[last - 1, s.builds[last - 1]]];
    for (let b = s.builds[last - 1] - 1; b >= 0; b -= 1) backSteps.push([last - 1, b]);
    backSteps.push([last - 2, s.builds[last - 2]]);
    for (let i = 0; i < backSteps.length && !problem; i += 1) {
      await page.keyboard.press(back[i % back.length]);
      await settle(page);
      problem = onStage(await page.evaluate(state), ...backSteps[i], `after ${back[i % back.length]}`);
    }
    if (problem) out.push(problem);
    for (const [key, n] of [['Home', 0], ['End', last], ['Home', 0]]) {
      await page.keyboard.press(key);
      await settle(page);
      const p = onStage(await page.evaluate(state), n, key === 'End' ? (await page.evaluate(state)).builds[n] : 0, `after ${key}`);
      if (p) { out.push(p); break; }
    }

    // ----------------------------------------------------------- controls keep their keys
    await page.evaluate(() => { location.hash = ''; });
    await page.keyboard.press('Home');
    const goTo = async (id) => {
      await page.keyboard.press('Home');
      for (let i = 0; i < 60 && (await page.evaluate(state)).ids[(await page.evaluate(state)).current] !== id; i += 1) await page.keyboard.press('ArrowRight');
      await settle(page);
    };
    await goTo('themes');
    const radio = page.locator('.theme-switch input').first();
    await radio.focus();
    const before = await page.evaluate(state);
    await page.keyboard.press('ArrowRight');
    await settle(page);
    const after = await page.evaluate(state);
    if (after.current !== before.current || after.built !== before.built) out.push(`an arrow on a focused radio moved the deck from slide ${before.current + 1} to slide ${after.current + 1}`);
    await page.locator('#main').focus();
    await goTo('lessons');
    const card = page.locator('.flip').first();
    await card.focus();
    const cardBefore = await page.evaluate(state);
    await page.keyboard.press('Space');
    await settle(page);
    const cardAfter = await page.evaluate(state);
    if (cardAfter.current !== cardBefore.current) out.push(`Space on a focused card moved the deck from slide ${cardBefore.current + 1} to slide ${cardAfter.current + 1}`);
    if (await card.getAttribute('aria-pressed') !== 'true') out.push('Space on a focused card did not turn it');
    else if (await page.locator('.flip').first().locator('.flip__face--back').evaluate((e) => getComputedStyle(e).visibility) !== 'visible') out.push('a turned card does not show its back');

    // ----------------------------------------------------------- the contents
    await page.locator('#main').focus();
    await page.keyboard.press('t');
    await settle(page);
    if (!await page.evaluate(() => document.getElementById('contents').open)) out.push('T does not open the contents');
    else {
      await page.locator('#contents a').nth(5).click();
      await settle(page);
      const c = await page.evaluate(() => ({ ...((() => { const sl = [...document.querySelectorAll('.deck-slide')]; return { current: sl.findIndex((x) => x.classList.contains('is-current')) }; })()), focus: document.activeElement?.id, open: document.getElementById('contents').open }));
      if (c.open || c.current !== 5 || c.focus !== 'checks') out.push(`the contents' sixth link leaves slide ${c.current + 1} current with the focus on ${c.focus || 'nothing'}, not slide 6 with the focus on it`);
    }

    // ----------------------------------------------------------- a dot goes to its slide
    await page.locator('.deck-dots a').nth(8).click();
    await settle(page);
    {
      const p = onStage(await page.evaluate(state), 8, 0, 'after a click on the ninth dot');
      const focus = await page.evaluate(() => document.activeElement?.id);
      if (p) out.push(p);
      else if (focus !== (await page.evaluate(state)).ids[8]) out.push(`after a click on the ninth dot the focus is on ${focus || 'nothing'}, not the slide`);
    }

    // ----------------------------------------------------------- a burst of wheel turns moves one step
    await page.keyboard.press('Home');
    await settle(page);
    await page.mouse.move(640, 400);
    for (let i = 0; i < 10; i += 1) await page.mouse.wheel(0, 60);
    await settle(page);
    const w = await page.evaluate(state);
    if (w.current !== 1 || w.built !== 0) out.push(`ten quick wheel turns moved the deck to slide ${w.current + 1} with ${w.built} build(s) in, not one step to slide 2`);

    // ----------------------------------------------------------- V switches to read and back
    await page.locator('#main').focus();
    await page.keyboard.press('v');
    await settle(page);
    if ((await page.evaluate(state)).view !== 'read') out.push('V does not switch the stage to the read view');
    await page.keyboard.press('v');
    await settle(page);
    if ((await page.evaluate(state)).view !== 'slides') out.push('V does not switch the read view back to slides');
    await context.close();
  }

  // ------------------------------------------------------------- the view by window and address
  for (const [viewport, hash, want] of [[{ width: 1279, height: 800 }, '', 'read'], [{ width: 1100, height: 800 }, '', 'read'], [{ width: 1920, height: 1080 }, '?view=read', 'read'], [{ width: 1920, height: 1080 }, '', 'slides']]) {
    const { context, page } = await open(viewport, { hash });
    const v = (await page.evaluate(state)).view;
    if (v !== want) out.push(`at ${viewport.width} × ${viewport.height}${hash ? ` with ${hash}` : ''} the deck shows ${v}, not ${want}`);
    await context.close();
  }

  // ------------------------------------------------------------- the fragment
  {
    const { context, page } = await open({ width: 1280, height: 720 }, { hash: '#checks' });
    await settle(page);
    const s = await page.evaluate(state);
    const p = onStage(s, s.ids.indexOf('checks'), 0, 'opened at #checks');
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
    if (JSON.stringify(after) !== JSON.stringify(before)) out.push(`left alone for 30 s the deck moved from slide ${before.current + 1} to slide ${after.current + 1}`);
    if (running) out.push(`after 30 s ${running} animation(s) still run`);
    await context.close();
  }

  // ------------------------------------------------------------- reduced motion: a build is simply there
  {
    const { context, page } = await open({ width: 1280, height: 720 }, { motion: 'reduce' });
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    const r = await page.evaluate(() => {
      const b = document.querySelector('.deck-slide.is-current [data-build]');
      const timing = [b, b.querySelector('.vc-bars__bar')].filter(Boolean).map((e) => getComputedStyle(e).transitionDuration).join(', ');
      return { opacity: getComputedStyle(b).opacity, timing, drawn: document.querySelectorAll('.deck-slide.is-current mark').length && [...document.querySelectorAll('.deck-slide.is-current mark')].every((m) => getComputedStyle(m).animationName === 'none') };
    });
    // Vici's own reduced-motion rule cuts every transition to 0.01 ms, a single frame.
    const longest = Math.max(...r.timing.split(/,\s*/).map((t) => parseFloat(t) * (t.endsWith('ms') ? 1 : 1000)));
    if (r.opacity !== '1' || longest > 0.01) out.push(`under reduced motion a build comes in at opacity ${r.opacity} with transitions of ${r.timing}`);
    if (!r.drawn) out.push('under reduced motion the highlighter is drawn instead of simply there');
    await context.close();
  }

  // ------------------------------------------------------------- read: keys scroll, a scroll by hand counts
  {
    const { context, page } = await open({ width: 1100, height: 800 });
    const at = (s, n, how) => {
      if (s.count !== String(n + 1)) return `${how}: the band counts slide ${s.count}, not ${n + 1}`;
      if (Math.abs(s.tops[n] - s.band) > 2 && !s.atEnd) return `${how}: slide ${n + 1} starts at ${s.tops[n]} px, not under the band at ${s.band} px`;
      return null;
    };
    for (const [key, n] of [['ArrowRight', 1], ['PageDown', 2], ['ArrowLeft', 1]]) {
      await page.keyboard.press(key);
      await settle(page);
      const p = at(await page.evaluate(state), n, `in the read view after ${key}`);
      if (p) { out.push(p); break; }
    }
    await page.evaluate(() => { const p = document.querySelectorAll('.deck-slide')[4]; scrollTo(0, p.offsetTop - document.querySelector('.vc-header').offsetHeight); });
    await settle(page);
    const p = at(await page.evaluate(state), 4, 'in the read view after scrolling to slide 5');
    if (p) out.push(p);
    if ((await page.evaluate(state)).dots.shown) out.push('the dots show in the read view, where the page scrolls');
    await context.close();
  }

  // ------------------------------------------------------------- print: one sheet per slide
  {
    const { context, page } = await open({ width: 1280, height: 720 });
    const slides = (await page.evaluate(state)).ids.length;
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
    if (sheets !== slides) out.push(`printed on ${sheets} sheets for ${slides} slides`);
    // A4 landscape less the deck's margins is 265 mm (1002 px) wide and 186 mm high: each slide's words fit its sheet.
    await page.setViewportSize({ width: 1002, height: 710 });
    await page.emulateMedia({ media: 'print', colorScheme: 'light' });
    await settle(page);
    const paper = await page.evaluate(() => ({
      over: [...document.querySelectorAll('.deck-slide')].slice(0, -1).map((p, i) => [i + 1, p.scrollHeight - p.clientHeight]).filter(([, d]) => d > 1),
      overlap: [...document.querySelectorAll('.flip')].filter((f) => { const [a, b] = [...f.querySelectorAll('.flip__face')].map((x) => x.getBoundingClientRect()); return a && b && a.bottom > b.top + 1; }).length,
      hidden: [...document.querySelectorAll('.deck-slide, [data-build], .flip__face')].filter((e) => getComputedStyle(e).visibility !== 'visible' || getComputedStyle(e).opacity !== '1').length,
    }));
    for (const [i, d] of paper.over) out.push(`printed, slide ${i}'s words run ${d} px past its sheet`);
    if (paper.overlap) out.push(`printed, ${paper.overlap} card(s) print one side over the other`);
    if (paper.hidden) out.push(`printed, ${paper.hidden} slide(s), build(s) or card side(s) stay hidden`);
    await context.close();
  }

  // ------------------------------------------------------------- fit on the stage, no sideways scroll in read
  for (const [width, height] of [[1920, 1080], [1440, 900], [1366, 768], [1280, 720], [1100, 800], [375, 812], [320, 640]]) {
    const { context, page } = await open({ width, height });
    await settle(page);
    const r = await page.evaluate(() => {
      const stage = document.documentElement.dataset.deckView === 'slides';
      const slides = [...document.querySelectorAll('.deck-slide')];
      const tall = [];
      if (stage) slides.forEach((s, i) => {
        s.querySelectorAll('[data-build]').forEach((b) => b.classList.add('is-built'));
        if (s.scrollHeight > s.clientHeight + 1) tall.push([i + 1, s.scrollHeight - s.clientHeight]);
      });
      const body = document.body.getBoundingClientRect();
      return { stage, tall, wide: document.documentElement.scrollWidth, out: stage && (body.right > innerWidth + 1 || body.bottom > innerHeight + 1) };
    });
    if (r.wide > width + 1) out.push(`at ${width} × ${height} the deck scrolls sideways: ${r.wide} px wide`);
    if (r.out) out.push(`at ${width} × ${height} the stage runs past the window`);
    for (const [i, d] of r.tall) out.push(`at ${width} × ${height} slide ${i} with its builds in is ${d} px taller than the stage`);
    if (r.stage && width === 1280) {
      await page.keyboard.press('End');
      await settle(page);
      if (await page.locator('.deck-foot .vc-byline').evaluate((e) => getComputedStyle(e).visibility) !== 'visible') out.push('on the stage the last slide shows no byline');
    }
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
    ['a key that skips a slide', 'else if (FORWARD.includes(key)) to = 1;', 'else if (FORWARD.includes(key)) to = 2;', /after (ArrowRight|ArrowDown|PageDown|Space): slide/],
    ['a key taken from a focused control', 'if (control) return;   // a control keeps its keys', '', /on a focused (radio|card) moved the deck/],
    ['a slide that skips its builds', 'if (d > 0 && n < builds(s).length) return setBuilt(s, n + 1);', '', /after (ArrowRight|ArrowDown|PageDown|Space): slide \d+ (is current|shows)/],
    ['hidden slides left open to the keyboard', 's.inert = slidesView() && n !== i;', 's.inert = false;', /hidden slide\(s\) are not inert/],
    ['a wheel turn for every step', 'if (free) step(e.deltaY > 0 ? 1 : -1);', 'step(e.deltaY > 0 ? 1 : -1);', /ten quick wheel turns/],
    ['slides on a window too small for them', "matchMedia('(min-width: 1280px) and (min-height: 720px)')", "matchMedia('(min-width: 1024px)')", /at 1100 × 800 the deck shows slides/],
    ['a fragment that opens the first slide', "const start = Math.max(0, slides.findIndex((s) => `#${s.id}` === location.hash));", 'const start = 0;', /opened at #checks/],
    ['a timer that turns the slide', '      setView();\n      if (slidesView())', "      setView();\n      setTimeout(() => step(1), 20000);\n      if (slidesView())", /left alone for 30 s/],
    ['a deck that prints in the dark theme', "root.dataset.theme = 'light'; });", '});', /prints in dark, not light/],
    ['dots that run a slide ahead', "a.classList.toggle('is-done', n < i);", "a.classList.toggle('is-done', n <= i);", /the dots fill \d+ slide\(s\) as done/],
    ['a slide that prints on two sheets', 'height: 186mm !important;', 'height: 300mm !important;', /printed on \d+ sheets/],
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
console.log('Eleven planted mistakes caught first: dots that run a slide ahead, a key that skips a slide, a key taken from a focused control, a slide that skips its builds, hidden slides left open to the keyboard, a wheel turn for every step, slides on a window too small for them, a fragment that opens the first slide, a timer that turns the slide within 30 s, a deck that prints in the dark theme and a slide that prints on two sheets.');
console.log(`${DECK}: the first Tab reaches the skip link; slides at 1280 × 720 and above, read below and with ?view=read, V switching; every key brings in one build or one slide, alone, its neighbours inert, counted, in the address, named in the live region and marked by the dots (those before filled, the current one larger); a focused radio keeps its arrow and Space turns a card; T opens the contents and a link goes to its slide; a dot goes to its slide; the dots hide in read; ten wheel turns move one step; #checks opens on its slide; left alone for 30 s nothing changes; under reduced motion a build is simply there; in read the keys and a scroll by hand move the count; printed in light from the dark theme and back, one sheet for each slide with every build in and both sides of each card one under the other; every slide fits the stage from 1280 × 720 to 1920 × 1080, the byline shows on the last, and nothing scrolls sideways at 1100, 375 and 320 px.`);
console.log('DECK OK');
