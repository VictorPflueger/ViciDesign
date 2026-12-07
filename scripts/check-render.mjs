#!/usr/bin/env node
// Renders every documentation page and starter in Chromium (light and dark at 1280 px, light at
// 375 px and 320 px) and fails on console errors, failed requests, horizontal overflow on phones, a rounded
// corner or round clip on any element or pseudo-element outside the radio dot, the switch thumb, the
// spinner and the ring's orbit (the form rule, also checked in the sources by check-shape), visible text
// under 13 px, a risk matrix or horizon strip that grows wider once its numbers are open, or fonts that did
// not load. Under Windows contrast themes (forced colours) the highlighter keeps its mark: a marked word
// keeps a Mark background or an underline. A second pass at 1920 and 2560 px fails when the docs content drifts away from the sidebar,
// On this page runs past the window, the page block is off centre or anything overflows
// (scripts/lib/layout-probe.mjs). The band (header and tracker) is rendered from a fixture in three themes: merlot,
// 60 px, readable, its current section and step marked in rose along its bottom edge.
// The exhibit components (claim, key figures, exhibit, bars, decision bar) are rendered from a fixture too, and
// printed to PDF without background graphics: the highlighter, the bars and the point row must print. The How
// it works guide is opened from a fixture: its header is the band, the chapter on show under the highlighter.
// Vici.figure() is run from a fixture, and the same page is opened with the script off and with storage blocked.
// Needs Playwright with Chromium: `npm i -D playwright && npx playwright install chromium`.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, sitePages } from './lib/files.mjs';
import { wideLayoutProblems } from './lib/layout-probe.mjs';
import { pdfColours } from './lib/pdf.mjs';

// Finds Playwright locally, through PLAYWRIGHT_MODULE or in the global npm folder
// (the same helper as in VictorPflueger/PROC-Rebate-Hunter's test harness).
function loadPlaywright() {
  const require = createRequire(import.meta.url);
  const candidates = ['playwright', process.env.PLAYWRIGHT_MODULE].filter(Boolean);
  try {
    candidates.push(join(execSync('npm root -g', { encoding: 'utf8' }).trim(), 'playwright'));
  } catch { /* npm not available */ }
  for (const c of candidates) {
    try { return require(c); } catch { /* try next */ }
  }
  console.error('Playwright is not installed. Run: npm i -D playwright && npx playwright install chromium');
  process.exit(2);
}

const { chromium } = loadPlaywright();

const pages = sitePages();
const failures = [];
let shapesChecked = 0;
let textChecked = 0;
let renders = 0;

const browser = await chromium.launch();
// Windows contrast themes: the browser drops background colours and gradients, and the highlighter is a background.
// A marked word must keep its mark, as a Mark background or an underline. The control, a span with a plain
// highlighter background, shows the test can fail: forced colours take its background away.
let forcedMarks = 0;
{
  const dir = mkdtempSync(join(tmpdir(), 'vici-forced-'));
  const css = pathToFileURL(join(ROOT, 'dist/vici.css')).href;
  writeFileSync(join(dir, 'marks.html'), `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>Marks</title><link rel="stylesheet" href="${css}"></head><body><main><h1>Relief of <mark>€1.51m</mark> a year</h1><p>The cap is <span class="vc-mark">22,217</span> cases; <span id="control" style="background-color: #f3cfc9">not marked</span>.</p><span id="probe" style="forced-color-adjust: none; background-color: Mark; color: MarkText">probe</span></main></body></html>`);
  try {
    for (const forcedColors of ['none', 'active']) {
      const context = await browser.newContext({ viewport: { width: 800, height: 400 }, forcedColors });
      const page = await context.newPage();
      await page.goto(pathToFileURL(join(dir, 'marks.html')).href, { waitUntil: 'load' });
      const r = await page.evaluate(() => {
        const look = (el) => { const s = getComputedStyle(el); return { bg: s.backgroundColor, image: s.backgroundImage, line: s.textDecorationLine }; };
        const mark = look(document.getElementById('probe'));
        const kept = (l) => l.bg === mark.bg || /underline/.test(l.line);
        return { marks: [...document.querySelectorAll('mark, .vc-mark')].map(look), control: look(document.getElementById('control')), kept: [...document.querySelectorAll('mark, .vc-mark')].map((e) => kept(look(e))), controlKept: kept(look(document.getElementById('control'))) };
      });
      await context.close();
      if (r.marks.length !== 2) failures.push(`forced colours ${forcedColors}: the fixture holds ${r.marks.length} marks, not 2`);
      if (forcedColors === 'none') {
        r.marks.forEach((m, i) => { if (!/gradient/.test(m.image)) failures.push(`the highlighter (${i ? '.vc-mark' : 'mark'}) draws no band: background-image ${m.image}`); });
      } else {
        r.kept.forEach((k, i) => { if (!k) failures.push(`under forced colours the highlighter (${i ? '.vc-mark' : 'mark'}) loses its mark: ${JSON.stringify(r.marks[i])}`); else forcedMarks++; });
        if (r.controlKept) failures.push('forced-colours self-test: a plain background kept its colour, so the test cannot tell a lost mark');
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// A search field's clear button is the set's close icon in the muted text colour, not the browser's blue cross: a
// browser surface carries the design too. Chromium has no computed style for that part, so the test reads the
// field's pixels (its screenshot decoded in the page) and counts blue ones. A plain input[type=search] beside it is
// the control that keeps the browser's blue cross, so the test can fail. Only the light theme: in the dark one the
// browser's cross is grey, so the control could not show the test failing; the rule is the same in both themes.
let searchClear = 0;
{
  const dir = mkdtempSync(join(tmpdir(), 'vici-search-'));
  const css = pathToFileURL(join(ROOT, 'dist/vici.css')).href;
  writeFileSync(join(dir, 'search.html'), `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>Search</title><link rel="stylesheet" href="${css}"></head><body><main><h1>Search</h1><p><input class="vc-input" id="field" type="search" value="vc-stat" aria-label="Search" style="width: 16rem"></p><p><input id="control" type="search" value="vc-stat" aria-label="Plain search" style="width: 16rem"></p></main></body></html>`);
  const blue = (page, png) => page.evaluate(async (b64) => {
    const img = new Image();
    img.src = `data:image/png;base64,${b64}`;
    await img.decode();
    const c = document.createElement('canvas');
    c.width = img.width;
    c.height = img.height;
    const g = c.getContext('2d');
    g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data;
    let n = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i + 2] > d[i] + 50 && d[i + 2] > d[i + 1] + 30) n++;
    return n;
  }, png.toString('base64'));
  try {
    for (const colorScheme of ['light']) {
      const context = await browser.newContext({ viewport: { width: 600, height: 300 }, colorScheme });
      const page = await context.newPage();
      await page.goto(pathToFileURL(join(dir, 'search.html')).href, { waitUntil: 'load' });
      // Only the field's end, where the clear button sits: the value's glyphs can carry coloured fringes where a
      // browser anti-aliases text by subpixel (Chromium 141 on CI did), which aren't the clear button.
      const end = async (sel) => {
        const box = await page.locator(sel).boundingBox();
        return page.screenshot({ clip: { x: box.x + box.width - 48, y: box.y, width: 48, height: box.height } });
      };
      await page.locator('#field').hover();
      const field = await blue(page, await end('#field'));
      await page.locator('#control').hover();
      const control = await blue(page, await end('#control'));
      await context.close();
      if (field > 0) failures.push(`search field (${colorScheme}): ${field} blue pixels, the browser's own clear button, not the set's close icon`);
      else searchClear++;
      if (control === 0) failures.push(`search field self-test (${colorScheme}): a plain search field shows no blue clear button, so the test cannot tell`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// The band (Vici 2.0's header and tracker): merlot #250010 and 60 px high in both themes; its words, its
// keyboard focus and its selection readable on the merlot; the current section and the current step marked
// with the rose #c77d74 along the band's bottom edge, the others unmarked. A band painted white is the
// control that shows the colour test can fail; the unmarked items show the mark test can.
let bandRuns = 0;
{
  const dir = mkdtempSync(join(tmpdir(), 'vici-band-'));
  const css = pathToFileURL(join(ROOT, 'dist/vici.css')).href;
  writeFileSync(join(dir, 'band.html'), `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>Band</title><link rel="stylesheet" href="${css}"></head><body>
<header class="vc-header" id="header"><div class="vc-header__inner"><a class="vc-header__brand" href="#top" id="brand">Duty Radar</a>
<nav class="vc-header__nav" aria-label="Sections"><a href="#a" aria-current="page" id="nav-current">Start</a><a href="#b" id="nav-other">Guidelines</a></nav>
<svg viewBox="0 0 10 10" width="20" height="20" aria-hidden="true"><path id="band-mark" d="M1 1 L9 9" fill="none" stroke-width="2" style="stroke:var(--vc-text)"/><path id="band-mark-planted" d="M1 9 L9 1" fill="none" stroke-width="2" style="stroke:#faf5f5"/></svg><span class="vc-icon vc-icon--search" id="band-icon" aria-hidden="true" style="color: var(--vc-on-band)"></span><div class="vc-header__actions"><button type="button" class="vc-icon-button" id="band-button" aria-label="Theme"><span class="vc-icon vc-icon--moon" aria-hidden="true"></span></button></div></div></header>
<div class="vc-band" id="band"><ol class="vc-stepper" aria-label="Run"><li class="vc-step vc-step--done"><span class="vc-step__marker">1</span><span class="vc-step__label">The target</span></li><li class="vc-step vc-step--current" aria-current="step" id="step-current"><span class="vc-step__marker">2</span><span class="vc-step__label" id="step-label">It reads</span></li><li class="vc-step" id="step-next"><span class="vc-step__marker">3</span><span class="vc-step__label">It prices</span></li></ol><span id="band-text">Selected words</span></div>
<div class="vc-band" id="planted" style="background: #fff"></div>
<main><h1>Page</h1><nav class="vc-sidenav" aria-label="Section"><ul><li><a href="#c" aria-current="page" id="side-current">Getting started</a></li><li><a href="#d" id="side-other">Theming</a></li></ul></nav>
<span id="hl" style="forced-color-adjust: none; background-color: Highlight">probe</span></main></body></html>`);
  const MERLOT = 'rgb(37, 0, 16)';
  const ROSE = 'rgb(199, 125, 116)';
  try {
    for (const run of [{ label: 'light', scheme: 'light' }, { label: 'dark', scheme: 'dark' }, { label: 'dark (toggle)', scheme: 'light', attr: 'dark' }, { label: 'forced colours', scheme: 'light', forced: true }]) {
      const context = await browser.newContext({ viewport: { width: 1280, height: 600 }, colorScheme: run.scheme, forcedColors: run.forced ? 'active' : 'none' });
      const page = await context.newPage();
      await page.goto(pathToFileURL(join(dir, 'band.html')).href, { waitUntil: 'load' });
      if (run.attr) await page.evaluate((a) => document.documentElement.setAttribute('data-theme', a), run.attr);
      // Keyboard focus on the band's button, as a person's Tab reaches it.
      for (let i = 0; i < 8 && !(await page.evaluate(() => document.activeElement?.id === 'band-button')); i++) await page.keyboard.press('Tab');
      const r = await page.evaluate(([MERLOT, ROSE, forced]) => {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 1;
        const g = canvas.getContext('2d', { willReadFrequently: true });
        const rgb = (c) => { g.clearRect(0, 0, 1, 1); g.fillStyle = '#000'; g.fillStyle = c; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data]; };
        const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
        const lum = ([r, gr, b]) => 0.2126 * lin(r) + 0.7152 * lin(gr) + 0.0722 * lin(b);
        const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
        const $ = (id) => document.getElementById(id);
        const problems = [];
        const merlot = rgb(MERLOT);
        // Under forced colours the merlot and the rose are gone: the marks must take the system's Highlight.
        const MARK = forced ? getComputedStyle($('hl')).backgroundColor : ROSE;
        const mark = (el) => ['::before', '::after'].some((p) => {
          const s = getComputedStyle(el, p);
          return s.content !== 'none' && s.display !== 'none' && s.backgroundColor === MARK && parseFloat(s.height) >= 3 && s.position === 'absolute' && parseFloat(s.bottom) === 0;
        }) || (getComputedStyle(el).borderBottomColor === MARK && parseFloat(getComputedStyle(el).borderBottomWidth) >= 3);
        for (const [id, band] of [['nav-current', 'header'], ['step-current', 'band']]) {
          if (!mark($(id))) problems.push(`#${id} carries no ${forced ? 'Highlight' : 'rose'} mark of 3 px along its bottom`);
          const a = $(id).getBoundingClientRect();
          const b = $(band).getBoundingClientRect();
          if (Math.abs(a.bottom - b.bottom) > 1) problems.push(`#${id} ends ${Math.round(b.bottom - a.bottom)} px above the band's bottom edge, so its mark is not on the edge`);
        }
        for (const id of ['nav-other', 'step-next']) if (mark($(id))) problems.push(`#${id} is not current but carries the mark`);
        // The page on show in a side navigation carries the highlighter across its row (Highlight under forced colours).
        const rowBg = (id) => getComputedStyle($(id)).backgroundColor;
        if (forced ? rowBg('side-current') !== MARK : (rowBg('side-current') === rowBg('side-other') || /, 0\)$/.test(rowBg('side-current')))) problems.push(`the side navigation's current page is painted ${rowBg('side-current')}, the others ${rowBg('side-other')}: it carries no highlighter`);
        // Under forced colours the band loses its merlot for Canvas, so a mark or an icon drawn in the band's light
        // words (Vertex, the wordmark, the search icon) must take the system's text colour; a stroke planted in the
        // light words' literal colour shows the test can fail.
        if (forced) {
          const ground = rgb(getComputedStyle($('header')).backgroundColor);
          const drawn = [['the band\'s mark (stroke var(--vc-text))', getComputedStyle($('band-mark')).stroke], ['the band\'s icon (color var(--vc-on-band))', getComputedStyle($('band-icon')).backgroundColor]];
          for (const [what, c] of drawn) if (ratio(rgb(c), ground) < 3) problems.push(`under forced colours ${what} is ${c} on the band's ${getComputedStyle($('header')).backgroundColor}: ${ratio(rgb(c), ground).toFixed(2)}:1, needs 3:1`);
          if (ratio(rgb(getComputedStyle($('band-mark-planted')).stroke), ground) >= 3) problems.push('forced-colours self-test: a stroke planted in the band\'s light words still reads on the band, so the test cannot tell');
          return problems;
        }
        for (const id of ['header', 'band']) {
          const el = $(id);
          const bg = getComputedStyle(el).backgroundColor;
          if (bg !== MERLOT) problems.push(`#${id} is painted ${bg}, not merlot ${MERLOT}`);
          const h = Math.round(el.getBoundingClientRect().height);
          if (h !== 60) problems.push(`#${id} is ${h} px high, not the band's 60 px`);
        }
        if (getComputedStyle($('planted')).backgroundColor === MERLOT) problems.push('self-test: a band painted white still reads as merlot, so the colour test proves nothing');
        for (const [id, min] of [['brand', 7], ['nav-other', 4.5], ['step-label', 4.5], ['band-text', 7]]) {
          const c = ratio(rgb(getComputedStyle($(id)).color), merlot);
          if (c < min) problems.push(`#${id}'s words are ${c.toFixed(2)}:1 on the band, need ${min}:1`);
        }
        const active = document.activeElement;
        if (active?.id !== 'band-button') problems.push('Tab never reached the band\'s button');
        else {
          const s = getComputedStyle(active);
          if (s.outlineStyle === 'none' || parseFloat(s.outlineWidth) < 2) problems.push(`the band's button shows no focus ring (${s.outlineStyle} ${s.outlineWidth})`);
          else if (ratio(rgb(s.outlineColor), merlot) < 3) problems.push(`the focus ring on the band is ${ratio(rgb(s.outlineColor), merlot).toFixed(2)}:1, needs 3:1`);
        }
        const sel = getComputedStyle($('band-text'), '::selection');
        const sb = rgb(sel.backgroundColor);
        if (ratio(sb, merlot) < 3) problems.push(`selected words on the band show a selection of ${ratio(sb, merlot).toFixed(2)}:1 against it, need 3:1`);
        if (ratio(rgb(sel.color), sb) < 4.5) problems.push(`selected words on the band are ${ratio(rgb(sel.color), sb).toFixed(2)}:1 on their selection, need 4.5:1`);
        return problems;
      }, [MERLOT, ROSE, !!run.forced]);
      await context.close();
      bandRuns++;
      for (const p of r) failures.push(`the band [${run.label}]: ${p}`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// The run's steps on the band, on a phone (Task 11's finish review): the steps scroll sideways inside the
// band with the step on show in view, also once the run moves on, and nothing makes the page wider than the
// window. On a desk every step shows, unscrolled. vici.js keeps the step on show in view, so the fixture loads it.
// In German at 1024 px (Task 19, review focus 3) the five steps, the language switch and So funktioniert's don't
// fit beside each other: the band keeps its one row of 60 px with its actions on it, and the steps scroll inside
// it as on a phone, where 1.x's band wrapped its actions onto a second row.
let trackerRuns = 0;
{
  const dir = mkdtempSync(join(tmpdir(), 'vici-tracker-'));
  const css = pathToFileURL(join(ROOT, 'dist/vici.css')).href;
  const js = pathToFileURL(join(ROOT, 'dist/vici.js')).href;
  const STEPS = { en: ['The target', 'It reads', 'Asked twice', 'It prices', 'You decide'], de: ['Das Ziel', 'Er liest', 'Doppelt gefragt', 'Er bepreist', 'Du entscheidest'] };
  const GUIDE = { en: 'How it works', de: "So funktioniert's" };
  for (const lang of ['en', 'de']) {
    const steps = STEPS[lang]
      .map((name, i) => `<li class="vc-step${i === 3 ? ' vc-step--current' : ''}" id="step-${i + 1}"${i === 3 ? ' aria-current="step"' : ''}><span class="vc-step__marker">${i + 1}</span><span class="vc-step__label">${name}</span></li>`)
      .join('');
    writeFileSync(join(dir, `tracker-${lang}.html`), `<!DOCTYPE html><html lang="${lang === 'de' ? 'de' : 'en-GB'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Tracker</title><link rel="stylesheet" href="${css}"><script src="${js}" defer></script></head><body>
<header class="vc-header" id="band"><div class="vc-header__inner"><span class="vc-header__brand">Duty Radar</span><span class="vc-tag vc-tag--lg">SIMULATION</span><ol class="vc-stepper" aria-label="The run" id="run">${steps}</ol>
<div class="vc-header__actions" id="actions"><div class="vc-button-group" role="group" aria-label="Language"><button type="button" class="vc-button vc-button--secondary vc-button--sm" aria-pressed="${lang === 'en'}">EN</button><button type="button" class="vc-button vc-button--secondary vc-button--sm" aria-pressed="${lang === 'de'}" lang="de">DE</button></div><button type="button" class="vc-button vc-button--secondary vc-button--sm">${GUIDE[lang]}</button><button type="button" class="vc-icon-button" aria-label="Theme"><span class="vc-icon vc-icon--moon" aria-hidden="true"></span></button></div></div></header><main class="vc-container"><p>The step on show.</p></main></body></html>`);
  }
  const settle = (page) => page.evaluate(() => document.fonts.ready.then(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))));
  const inView = (id) => {
    const run = document.getElementById('run').getBoundingClientRect();
    const step = document.getElementById(id).getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    return step.left >= run.left - 1 && step.right <= run.right + 1 && step.left >= -1 && step.right <= vw + 1 ? '' : `${id} runs from ${Math.round(step.left)} to ${Math.round(step.right)} px, outside the steps' ${Math.round(run.left)} to ${Math.round(run.right)} px in a ${vw} px window`;
  };
  try {
    for (const [width, lang] of [[1280, 'en'], [390, 'en'], [320, 'en'], [1024, 'de']]) {
      const context = await browser.newContext({ viewport: { width, height: 600 } });
      const page = await context.newPage();
      await page.goto(pathToFileURL(join(dir, `tracker-${lang}.html`)).href, { waitUntil: 'load' });
      await settle(page);
      const problems = await page.evaluate((lang) => {
        const out = [];
        const vw = document.documentElement.clientWidth;
        const run = document.getElementById('run');
        if (document.documentElement.scrollWidth > vw + 1) out.push(`the page is ${document.documentElement.scrollWidth} px wide in a ${vw} px window`);
        if (lang === 'en' && vw >= 1000 && run.scrollLeft !== 0) out.push('on a desk the steps are scrolled');
        if (lang === 'de') {
          // The fixture must not fit, or the one row proves nothing.
          if (run.scrollWidth <= run.clientWidth + 1) out.push('self-test: the German steps fit at 1024 px, so the band was never short of room');
          const band = document.getElementById('band').getBoundingClientRect();
          const actions = document.getElementById('actions').getBoundingClientRect();
          if (band.height > 60.5) out.push(`the band wraps: it is ${Math.round(band.height)} px high, not one row of 60 px`);
          if (actions.top < band.top - 0.5 || actions.bottom > band.top + 60.5) out.push(`the actions run from ${Math.round(actions.top)} to ${Math.round(actions.bottom)} px, off the band's row`);
        }
        return out;
      }, lang);
      const first = await page.evaluate(inView, 'step-4');
      if (first) problems.push(`the step on show: ${first}`);
      // The run moves on: the next step becomes the one on show and comes into view
      await page.evaluate(() => {
        const [now, next] = [document.getElementById('step-4'), document.getElementById('step-5')];
        now.classList.remove('vc-step--current');
        now.removeAttribute('aria-current');
        next.classList.add('vc-step--current');
        next.setAttribute('aria-current', 'step');
      });
      await settle(page);
      const moved = await page.evaluate(inView, 'step-5');
      if (moved) problems.push(`after the run moves on: ${moved}`);
      await context.close();
      trackerRuns++;
      for (const p of problems) failures.push(`the run's steps on the band [${width}px]: ${p}`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// The exhibit components (Vici 2.0's screen): the claim in the serif with its figure under the highlighter, key
// figures in serif numerals, an exhibit with its caption over an ink rule, bars in grey with the one point in the
// point colour, a table whose point row carries the highlighter, a source line and the decision bar. Rendered from
// a fixture in light and dark at 1280 px and on a 320 px phone: nothing overflows, no text under 13 px, the point
// and the rest keep their colours. The rest's bars are the control: they must not take the point colour.
let exhibitRuns = 0;
{
  const dir = mkdtempSync(join(tmpdir(), 'vici-exhibit-'));
  const css = pathToFileURL(join(ROOT, 'dist/vici.css')).href;
  writeFileSync(join(dir, 'exhibit.html'), `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Exhibit</title><link rel="stylesheet" href="${css}"></head><body><main class="vc-container">
<h1 class="vc-claim" id="claim">Merging the two reports saves businesses <mark id="claim-mark">up to €1.51m a year</mark>.</h1>
<div class="vc-figures" id="figures"><div class="vc-stat" data-vc-kpi="Asked twice"><p class="vc-stat__label">Asked twice</p><p class="vc-stat__value" id="figure-value">203<span class="vc-stat__unit">of 745</span></p><p class="vc-stat__note">duties in clusters</p></div><button type="button" class="vc-stat" id="figure-button" data-vc-kpi="Relief" aria-controls="exhibit"><span class="vc-stat__label">Relief at stake a year</span><span class="vc-stat__value">€1.51m</span><span class="vc-stat__note">assumed: 22,217 file both</span></button></div>
<figure class="vc-exhibit" id="exhibit"><figcaption id="caption"><span class="vc-exhibit__no">Exhibit 4.1</span>Net relief a year by option, in € million</figcaption>
<div class="vc-bars" role="img" aria-label="Net relief a year by option"><div class="vc-bars__row is-point"><span class="vc-bars__label" id="bar-label">Merge<small id="bar-note">The production survey's own report is repealed; its data travels with the monthly trade and services report.</small></span><span class="vc-bars__track"><span class="vc-bars__bar" id="bar-point" style="--value: 100"></span></span><span class="vc-bars__value" id="value-point">€1.51m</span></div>
<div class="vc-bars__row"><span class="vc-bars__label">Register lookup</span><span class="vc-bars__track"><span class="vc-bars__bar" id="bar-rest" style="--value: 96.3"></span></span><span class="vc-bars__value" id="value-rest">€1.45m</span></div>
<div class="vc-bars__row"><span class="vc-bars__label">Keep both<small>Nothing changes.</small></span><span class="vc-bars__track" id="track-zero"><span class="vc-bars__bar" style="--value: 0"></span></span><span class="vc-bars__value">€0</span></div>
<div class="vc-bars__axis" id="axis" aria-hidden="true"><span>0</span><span>0.5</span><span>1.0</span><span>1.5</span></div></div>
<p class="vc-exhibit__source" id="source">Source: the federal compliance-cost method, February 2026.</p></figure>
<figure class="vc-exhibit"><figcaption><span class="vc-exhibit__no">Exhibit 4.2</span>Two reports</figcaption><table class="vc-table"><tbody><tr><td>Who files</td><td>Businesses</td></tr><tr class="is-point" id="row-point"><td>Asked in both</td><td>Turnover</td></tr></tbody></table><p class="vc-exhibit__source">Source: the laws as published.</p></figure>
<figure class="vc-exhibit"><figcaption><span class="vc-exhibit__no">Exhibit 4.3</span>From law to decision, and where the time goes</figcaption><ol class="vc-timeline"><li id="seq-rest"><span class="vc-timeline__date" id="seq-rest-time">2&nbsp;s</span><p class="vc-timeline__title">The agent reads the sentence</p></li><li class="is-point" id="seq-point"><span class="vc-timeline__date" id="seq-point-time">5&nbsp;min</span><p class="vc-timeline__title" id="seq-point-title">A person decides</p></li></ol><p class="vc-exhibit__source">Source: a replayed run.</p></figure>
</main><div class="vc-turn" role="region" aria-label="Your turn" id="turn"><p class="vc-turn__text"><strong class="vc-turn__title">Your turn</strong>Choose what goes into the dossier.</p><button type="button" class="vc-button" id="chosen" aria-pressed="true"><span class="vc-icon vc-icon--check vc-button__check" aria-hidden="true"></span>Approve merge</button><button type="button" class="vc-button vc-button--secondary" id="not-chosen" aria-pressed="false"><span class="vc-icon vc-icon--check vc-button__check" aria-hidden="true"></span>Keep both</button></div></body></html>`);
  try {
    for (const run of [{ width: 1280, scheme: 'light' }, { width: 1280, scheme: 'dark' }, { width: 320, scheme: 'light' }]) {
      const context = await browser.newContext({ viewport: { width: run.width, height: 900 }, colorScheme: run.scheme });
      const page = await context.newPage();
      await page.goto(pathToFileURL(join(dir, 'exhibit.html')).href, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const r = await page.evaluate(() => {
        const $ = (id) => document.getElementById(id);
        const probe = (v) => { const s = document.createElement('span'); s.style.color = `var(${v})`; document.body.append(s); const c = getComputedStyle(s).color; s.remove(); return c; };
        const problems = [];
        const vw = document.documentElement.clientWidth;
        if (document.documentElement.scrollWidth > vw + 1) problems.push(`the page is ${document.documentElement.scrollWidth} px wide in a ${vw} px window`);
        for (const el of document.querySelectorAll('body *')) {
          if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || !el.checkVisibility()) continue;
          const size = parseFloat(getComputedStyle(el).fontSize);
          if (size < 13) problems.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} is set at ${size} px`);
        }
        const serif = (el) => /Source Serif 4/.test(getComputedStyle(el).fontFamily);
        if (!serif($('claim'))) problems.push('the claim is not set in Source Serif 4');
        if (!serif($('figure-value'))) problems.push('a key figure is not set in Source Serif 4');
        if (!/tabular-nums/.test(getComputedStyle($('figure-value')).fontVariantNumeric)) problems.push('a key figure has no tabular figures');
        if (!/gradient/.test(getComputedStyle($('claim-mark')).backgroundImage)) problems.push('the claim\'s figure carries no highlighter');
        const cap = getComputedStyle($('caption'));
        if (cap.borderBottomStyle === 'none' || cap.borderBottomColor !== probe('--vc-text')) problems.push(`the caption stands over no ink rule (${cap.borderBottomStyle} ${cap.borderBottomColor})`);
        const point = probe('--vc-data-point');
        const rest = probe('--vc-data-rest');
        if (getComputedStyle($('bar-point')).backgroundColor !== point) problems.push(`the point's bar is ${getComputedStyle($('bar-point')).backgroundColor}, not the point colour ${point}`);
        if (getComputedStyle($('bar-rest')).backgroundColor !== rest) problems.push(`the rest's bar is ${getComputedStyle($('bar-rest')).backgroundColor}, not the grey ${rest}`);
        if (getComputedStyle($('bar-rest')).backgroundColor === point) problems.push('control: the rest\'s bar takes the point colour');
        const bp = $('bar-point').getBoundingClientRect();
        const br = $('bar-rest').getBoundingClientRect();
        const track = $('bar-point').parentElement.getBoundingClientRect();
        if (!(bp.width > 0 && Math.abs(bp.width - track.width) <= 1)) problems.push(`the point's bar at 100 fills ${Math.round(bp.width)} of ${Math.round(track.width)} px of its track`);
        if (!(br.width < bp.width && br.width > bp.width * 0.9)) problems.push(`the rest's bar at 96.3 is ${Math.round(br.width)} px against the point's ${Math.round(bp.width)} px`);
        if (getComputedStyle($('value-point')).color !== probe('--vc-point')) problems.push('the point\'s value is not in the point colour');
        if (getComputedStyle($('value-rest')).color === probe('--vc-point')) problems.push('control: the rest\'s value takes the point colour');
        const cell = getComputedStyle($('row-point').firstElementChild).backgroundColor;
        const hl = (() => { const s = document.createElement('span'); s.style.backgroundColor = 'var(--vc-highlight)'; document.body.append(s); const c = getComputedStyle(s).backgroundColor; s.remove(); return c; })();
        if (cell !== hl) problems.push(`the table's point row is painted ${cell}, not the highlighter ${hl}`);
        if (getComputedStyle($('turn')).borderTopStyle === 'none') problems.push('the decision bar has no rule above it');
        // Key figures in a row, a button among them, are kept apart by hairlines. A figure that starts a row (the
        // first, or one that wraps on a phone) has no hairline before it and no inset: its words line up with the row's.
        const figs = [...$('figures').children];
        const rowLeft = Math.min(...figs.map((f) => f.getBoundingClientRect().left));
        const contentLeft = (f) => { const range = document.createRange(); range.selectNodeContents(f.querySelector('.vc-stat__label')); return range.getBoundingClientRect().left; };
        figs.forEach((f, i) => {
          const st = getComputedStyle(f);
          const rule = st.borderInlineStartStyle !== 'none' && parseFloat(st.borderInlineStartWidth) >= 1;
          const startsRow = Math.abs(f.getBoundingClientRect().left - rowLeft) <= 1;
          if (startsRow && rule) problems.push(`key figure ${i + 1} starts a row with a hairline before it`);
          if (startsRow && contentLeft(f) - rowLeft > 1) problems.push(`key figure ${i + 1} starts a row ${Math.round(contentLeft(f) - rowLeft)} px in from the row's edge`);
          if (!startsRow && !rule) problems.push(`key figure ${i + 1} has no hairline before it`);
        });
        if (figs.length < 2) problems.push('self-test: the fixture needs two key figures');
        // A sequence's point: the step that proves the claim has its square in the point colour and its time in the
        // point's words; the other steps keep the timeline's outline (the control).
        const mark = (id) => getComputedStyle($(id), '::after').backgroundColor;
        if (mark('seq-point') !== point) problems.push(`the sequence's point step has its square in ${mark('seq-point')}, not the point colour ${point}`);
        if (mark('seq-rest') === point) problems.push('control: a step that is not the point has its square in the point colour');
        if (getComputedStyle($('seq-point-time')).color !== probe('--vc-point')) problems.push("the sequence's point step has its time out of the point colour");
        if (getComputedStyle($('seq-rest-time')).color === probe('--vc-point')) problems.push('control: a step that is not the point has its time in the point colour');
        // Read across a lit room (Task 11's finish review): a bar's note, a key figure's note and the axis
        // numbers at 14 px or more, notes with lines at least 1.35 apart; the caption and a bar's label at least 1.3.
        const leading = (el) => parseFloat(getComputedStyle(el).lineHeight) / parseFloat(getComputedStyle(el).fontSize);
        for (const [name, el, min] of [['a bar\'s note', $('bar-note'), 1.35], ['a key figure\'s note', document.querySelector('.vc-stat__note'), 1.35], ['an axis number', $('axis').firstElementChild, 0]]) {
          const size = parseFloat(getComputedStyle(el).fontSize);
          if (size < 14) problems.push(`${name} is set at ${size} px, under 14`);
          if (min && !(leading(el) >= min - 0.005)) problems.push(`${name}'s lines are ${leading(el).toFixed(2)} apart, under ${min}`);
        }
        for (const [name, el] of [['the caption', $('caption')], ['a bar\'s label', $('bar-label')]]) {
          if (!(leading(el) >= 1.295)) problems.push(`${name}'s lines are ${leading(el).toFixed(2)} apart, under 1.3`);
        }
        // Each axis number centred on its tick: n + 1 numbers at 0, 1/n ... 1 of the track's width
        const zero = $('track-zero').getBoundingClientRect();
        const numbers = [...$('axis').children];
        numbers.forEach((label, i) => {
          const range = document.createRange();
          range.selectNodeContents(label);
          const box = range.getBoundingClientRect();
          const off = box.left + box.width / 2 - (zero.left + (i * zero.width) / (numbers.length - 1));
          if (Math.abs(off) > 1.5) problems.push(`the axis number ${label.textContent} sits ${off.toFixed(1)} px off its tick`);
        });
        if (/repeating-/.test(getComputedStyle($('track-zero')).backgroundImage)) problems.push('the track draws its ticks as a repeating gradient, which stops a tick short');
        // A pressed button shows its check, so the choice reads in a mark and not in the fill alone; one not pressed doesn't
        const shows = (el) => el.checkVisibility() && el.getBoundingClientRect().width > 0;
        if (!shows($('chosen').querySelector('.vc-button__check'))) problems.push('the pressed button shows no check');
        if (shows($('not-chosen').querySelector('.vc-button__check'))) problems.push('control: a button not pressed shows the check');
        return problems;
      });
      // The track's hairlines, as painted: n + 1 of them, the first at its start and the last at its end
      const track = page.locator('#track-zero');
      const width = (await track.boundingBox()).width;
      const lines = await page.evaluate(async (b64) => {
        const img = new Image();
        img.src = `data:image/png;base64,${b64}`;
        await img.decode();
        const c = document.createElement('canvas');
        c.width = img.width;
        c.height = img.height;
        const g = c.getContext('2d');
        g.drawImage(img, 0, 0);
        const row = Math.floor(img.height / 2);
        const d = g.getImageData(0, row, img.width, 1).data;
        const ref = Math.round(img.width / 6) * 4;
        const runs = [];
        for (let x = 0; x < img.width; x++) {
          if (Math.abs(d[x * 4] - d[ref]) + Math.abs(d[x * 4 + 1] - d[ref + 1]) + Math.abs(d[x * 4 + 2] - d[ref + 2]) <= 9) continue;
          if (runs.length && runs[runs.length - 1].end === x - 1) runs[runs.length - 1].end = x;
          else runs.push({ start: x, end: x });
        }
        return runs.map((run) => (run.start + run.end + 1) / 2);
      }, (await track.screenshot()).toString('base64'));
      const ticks = [0, 1, 2, 3].map((i) => (i < 3 ? (i * width) / 3 + 0.5 : width - 0.5));
      if (lines.length !== ticks.length || ticks.some((t, i) => Math.abs(lines[i] - t) > 1.5)) {
        r.push(`the track paints hairlines at ${lines.map((x) => x.toFixed(1)).join(', ')} px, not at its ${ticks.length} ticks ${ticks.map((x) => x.toFixed(1)).join(', ')} px`);
      }
      await context.close();
      exhibitRuns++;
      for (const p of r) failures.push(`the exhibit components [${run.scheme} ${run.width}px]: ${p}`);
    }
    // Under forced colours the bars lose their grey and point colour with the background: each bar is drawn in
    // CanvasText and the point's in Highlight, so lengths and the one point survive. The zero bar is the control.
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: 'light', forcedColors: 'active' });
      const page = await context.newPage();
      await page.goto(pathToFileURL(join(dir, 'exhibit.html')).href, { waitUntil: 'load' });
      const r = await page.evaluate(() => {
        const probe = (c) => { const s = document.createElement('span'); s.style.cssText = `forced-color-adjust:none;background-color:${c}`; document.body.append(s); const v = getComputedStyle(s).backgroundColor; s.remove(); return v; };
        const bg = (id) => getComputedStyle(document.getElementById(id)).backgroundColor;
        const problems = [];
        if (bg('bar-point') !== probe('Highlight')) problems.push(`the point's bar is ${bg('bar-point')}, not Highlight`);
        if (bg('bar-rest') !== probe('CanvasText')) problems.push(`the rest's bar is ${bg('bar-rest')}, not CanvasText`);
        if (bg('bar-rest') === bg('bar-point')) problems.push('the point\'s bar is drawn like the rest');
        return problems;
      });
      await context.close();
      exhibitRuns++;
      for (const p of r) failures.push(`the exhibit components [forced colours]: ${p}`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// The screen (Task 19): a prototype's single screen as vc-screen lays it out. At 1280 × 720 and 1024 × 768 the band,
// the claim with its key figures, the decision bar and the foot with the byline stay in view while the exhibits
// scroll inside the screen's body, which vici.js makes reachable by keyboard without taking main's role; from
// 1200 px two exhibits stand side by side at 7:5 (one above the other below that), a lone one the body's width. Narrower than 1000 px or lower than 600 px
// the screen flows as a page: the document scrolls, the body doesn't, and the foot comes last. Words hidden for screen
// readers far down the exhibits are positioned boxes; they stay inside the body rather than lengthening the page.
let screenRuns = 0;
{
  const dir = mkdtempSync(join(tmpdir(), 'vici-screen-'));
  const css = pathToFileURL(join(ROOT, 'dist/vici.css')).href;
  const js = pathToFileURL(join(ROOT, 'dist/vici.js')).href;
  const stat = (label, value, note) => `<div class="vc-stat" data-vc-kpi="${label}"><p class="vc-stat__label">${label}</p><p class="vc-stat__value">${value}</p><p class="vc-stat__note">${note}</p></div>`;
  writeFileSync(join(dir, 'screen.html'), `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Screen</title><link rel="stylesheet" href="${css}"><script src="${js}" defer></script></head><body class="vc-screen" id="screen">
<a class="vc-skip-link" href="#main">Skip to content</a>
<header class="vc-header" id="band"><div class="vc-header__inner"><span class="vc-header__brand">Freight audit</span><span class="vc-tag vc-tag--lg">SIMULATION</span><div class="vc-header__actions"><button type="button" class="vc-button vc-button--secondary vc-button--sm">How it works</button></div></div></header>
<main class="vc-screen__main" id="main">
<section class="vc-screen__head" id="head" aria-label="This step"><div><h1 class="vc-claim">Fuel surcharges make up <mark>€21,300</mark> of the overcharges.</h1><p>An AI agent checked 312 synthetic carrier invoices against their contracts.</p></div>
<div class="vc-figures" id="figures">${stat('Money recovered', '€12,400', 'of €48,200 flagged')}${stat('Left to decide', '10', 'of 14 flags')}${stat('Detection to decision', '6&nbsp;min', '3 days by hand')}</div></section>
<div class="vc-screen__body" id="body"><figure class="vc-exhibit" id="ex1"><figcaption><span class="vc-exhibit__no">Exhibit 3.1</span>Overcharges flagged by kind of charge</figcaption><div style="height: 300px"></div><p class="vc-exhibit__source">Source: a sample.</p></figure>
<figure class="vc-exhibit" id="ex2"><figcaption><span class="vc-exhibit__no">Exhibit 3.2</span>The agent's flags</figcaption><div style="height: 900px"></div><p class="vc-exhibit__source">Source: a sample.<button type="button" class="vc-button vc-button--sm">Approve<span class="vc-visually-hidden"> the dispute far down the list</span></button></p></figure></div>
<div class="vc-turn" role="region" aria-label="Your turn" id="turn"><p class="vc-turn__text"><strong class="vc-turn__title">Your turn</strong>Dispute the fuel surcharges?</p><button type="button" class="vc-button">Dispute €21,300</button></div>
</main>
<footer class="vc-screen__foot" id="foot"><p>Built by Victor Pflüger</p><span>Sample data</span></footer>
</body></html>`);
  const runs = [
    { width: 1280, height: 720, fits: true }, { width: 1024, height: 768, fits: true },
    { width: 390, height: 844, fits: false }, { width: 1280, height: 560, fits: false },
  ];
  try {
    for (const run of runs) {
      const context = await browser.newContext({ viewport: { width: run.width, height: run.height } });
      const page = await context.newPage();
      await page.goto(pathToFileURL(join(dir, 'screen.html')).href, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready.then(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))));
      const problems = await page.evaluate((run) => {
        const out = [];
        const $ = (id) => document.getElementById(id);
        const box = (id) => $(id).getBoundingClientRect();
        const doc = document.documentElement;
        const vh = window.innerHeight;
        const vw = doc.clientWidth;
        if (doc.scrollWidth > vw + 1) out.push(`the page is ${doc.scrollWidth} px wide in a ${vw} px window`);
        const body = $('body');
        if (run.fits) {
          if (doc.scrollHeight > vh + 1) out.push(`the page scrolls: it is ${doc.scrollHeight} px high in a ${vh} px window`);
          for (const id of ['band', 'head', 'turn', 'foot']) {
            const b = box(id);
            if (b.top < -0.5 || b.bottom > vh + 0.5) out.push(`#${id} runs from ${Math.round(b.top)} to ${Math.round(b.bottom)} px, out of the ${vh} px window`);
          }
          if (Math.abs(box('foot').bottom - vh) > 1) out.push(`the foot ends at ${Math.round(box('foot').bottom)} px, not at the window's foot (${vh} px)`);
          if (box('turn').bottom > box('foot').top + 0.5) out.push('the decision bar overlaps the foot');
          if (!(body.scrollHeight > body.clientHeight + 1)) out.push('self-test: the exhibits are short enough to fit, so the body never had to scroll');
          else if (getComputedStyle(body).overflowY === 'visible') out.push('the exhibits overflow the screen\'s body instead of scrolling inside it');
          if (body.getAttribute('tabindex') !== '0') out.push('the scrolling body is not reachable by keyboard (no tabindex="0")');
          if ($('main').hasAttribute('role')) out.push(`main took the role "${$('main').getAttribute('role')}"`);
          const [a, b] = [box('ex1'), box('ex2')];
          if (run.width >= 1200) {
            if (Math.abs(a.top - b.top) > 1) out.push('the two exhibits don\'t stand side by side');
            else if (Math.abs(a.width / b.width - 1.4) > 0.08) out.push(`the exhibits stand at ${(a.width / b.width).toFixed(2)} : 1, not 7 : 5`);
          } else if (!(b.top >= a.bottom - 1 && Math.abs(a.width - b.width) <= 1)) out.push('below 1200 px the two exhibits don\'t stand one above the other at the body\'s width');
          const left = box('figures').left;
          if (left < box('head').left + box('head').width / 2) out.push('the key figures don\'t stand on the right of the claim');
        } else {
          if (!(doc.scrollHeight > vh + 1)) out.push('self-test: the screen fits, so the flowing layout is never tested');
          if (body.scrollHeight > body.clientHeight + 1 && getComputedStyle(body).overflowY !== 'visible') out.push('the body scrolls inside the page where the screen should flow');
          if (box('foot').top < box('turn').bottom - 0.5) out.push('the foot does not come after the decision bar');
        }
        return out;
      }, run);
      // A lone exhibit takes the body's width
      if (run.fits && run.width === 1280) {
        const lone = await page.evaluate(() => {
          document.getElementById('ex2').remove();
          const body = document.getElementById('body');
          const s = getComputedStyle(body);
          const inner = body.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
          return Math.abs(document.getElementById('ex1').getBoundingClientRect().width - inner) <= 1 ? '' : `a lone exhibit is ${Math.round(document.getElementById('ex1').getBoundingClientRect().width)} px wide in a body of ${Math.round(inner)} px`;
        });
        if (lone) problems.push(lone);
      }
      await context.close();
      screenRuns++;
      for (const p of problems) failures.push(`the screen [${run.width} × ${run.height}]: ${p}`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// Sticky heads and tooltips (Task 19, from Hallmark's audit of the landing starter, gates 56 and 17). A table's
// head sticks under the band, not beneath it, where the page scrolls under a sticky band; inside a scrolling wrapper
// it sticks to the wrapper's top. A tooltip shown by the keyboard opens at once, while one shown by the pointer
// waits a moment, so a pointer passing over a row of buttons doesn't flash their labels.
let stickyRuns = 0;
{
  const dir = mkdtempSync(join(tmpdir(), 'vici-sticky-'));
  const css = pathToFileURL(join(ROOT, 'dist/vici.css')).href;
  const js = pathToFileURL(join(ROOT, 'dist/vici.js')).href;
  const rows = Array.from({ length: 60 }, (_, i) => `<tr><td>Lane ${i + 1}</td><td>€${(i + 1) * 100}</td></tr>`).join('');
  const table = (id) => `<table class="vc-table"><thead><tr><th scope="col" id="${id}">Lane</th><th scope="col">Amount</th></tr></thead><tbody>${rows}</tbody></table>`;
  writeFileSync(join(dir, 'sticky.html'), `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sticky</title><link rel="stylesheet" href="${css}"><script src="${js}" defer></script></head><body>
<header class="vc-header" id="band"><div class="vc-header__inner"><a class="vc-header__brand" href="#">Band</a><div class="vc-header__actions"><span class="vc-tooltip-anchor"><button type="button" class="vc-icon-button" id="tip-button" aria-labelledby="tip"><span class="vc-icon vc-icon--moon" aria-hidden="true"></span></button><span class="vc-tooltip vc-tooltip--bottom" role="tooltip" id="tip">Dark theme</span></span></div></div></header>
<main class="vc-container"><h1>Tables</h1><div id="bare">${table('bare-head')}</div><h2>In a wrapper</h2><div class="vc-table-wrap" id="wrap" style="max-height: 12rem">${table('wrap-head')}</div></main></body></html>`);
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    const page = await context.newPage();
    await page.goto(pathToFileURL(join(dir, 'sticky.html')).href);
    await page.waitForFunction(() => document.getElementById('tip').hasAttribute('popover'));
    const problems = [];
    const heads = await page.evaluate(() => {
      const out = [];
      const band = document.getElementById('band');
      const bare = document.getElementById('bare');
      window.scrollTo(0, bare.getBoundingClientRect().top + window.scrollY + 900);
      const head = document.getElementById('bare-head').getBoundingClientRect();
      const bandBottom = band.getBoundingClientRect().bottom;
      if (Math.abs(head.top - bandBottom) > 1) out.push(`a table's head sticks at ${Math.round(head.top)} px, the band ends at ${Math.round(bandBottom)} px`);
      window.scrollTo(0, 0);
      const wrap = document.getElementById('wrap');
      wrap.scrollTop = 200;
      const wrapHead = document.getElementById('wrap-head').getBoundingClientRect();
      if (Math.abs(wrapHead.top - wrap.getBoundingClientRect().top) > 1) out.push(`in a scrolling wrapper the head sticks ${Math.round(wrapHead.top - wrap.getBoundingClientRect().top)} px below the wrapper's top`);
      return out;
    });
    problems.push(...heads);
    // the keyboard: the brand, then the button
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    const focused = await page.evaluate(() => document.activeElement?.id);
    if (focused !== 'tip-button') problems.push(`the fixture's second Tab reached ${focused || 'nothing'}, not the button`);
    await page.waitForTimeout(30);
    if (!(await page.evaluate(() => document.getElementById('tip').matches(':popover-open')))) problems.push('a tooltip shown by the keyboard is still closed after 30 ms');
    await page.evaluate(() => document.activeElement.blur());
    await page.mouse.move(5, 700);
    await page.waitForTimeout(50);
    const box = await page.locator('#tip-button').boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.waitForTimeout(30);
    if (await page.evaluate(() => document.getElementById('tip').matches(':popover-open'))) problems.push('a tooltip shown by the pointer opens within 30 ms, so passing over a row of buttons flashes them');
    await page.waitForTimeout(300);
    if (!(await page.evaluate(() => document.getElementById('tip').matches(':popover-open')))) problems.push('a tooltip shown by the pointer never opens');
    await context.close();
    stickyRuns++;
    for (const p of problems) failures.push(`sticky heads and tooltips: ${p}`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// A list laid out as a grid (Task 22, EGM round 3): 1.x's honeycomb was a list, and the migration guide moves it to a
// vc-grid on that list, so a list that is a vc-grid or vc-grid-12 has no indent, no markers and no gap above its
// items, and a grid of three stands in one row. A list with a class of its own keeps the base's indent, markers and
// gap: it is the control, which shows the measures can see what the reset takes away.
let listGridRuns = 0;
{
  const dir = mkdtempSync(join(tmpdir(), 'vici-list-grid-'));
  const css = pathToFileURL(join(ROOT, 'dist/vici.css')).href;
  const items = '<li>Duty Radar</li><li>Rebate Hunter</li><li>Repack Pilot</li>';
  writeFileSync(join(dir, 'lists.html'), `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>Lists</title><link rel="stylesheet" href="${css}"></head><body><main class="vc-container">
<ul class="vc-grid vc-grid--3" id="grid">${items}</ul><ol class="vc-grid-12" id="grid12">${items}</ol><ul class="x-list" id="control">${items}</ul></main></body></html>`);
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
    const page = await context.newPage();
    await page.goto(pathToFileURL(join(dir, 'lists.html')).href);
    const r = await page.evaluate(() => Object.fromEntries(['grid', 'grid12', 'control'].map((id) => {
      const list = document.getElementById(id);
      const items = [...list.children];
      return [id, {
        indent: items[0].getBoundingClientRect().left - list.getBoundingClientRect().left,
        marker: getComputedStyle(items[0]).listStyleType,
        tops: items.map((li) => Math.round(li.getBoundingClientRect().top)),
        gaps: items.map((li) => parseFloat(getComputedStyle(li).marginTop)),
      }];
    })));
    await context.close();
    const problems = [];
    if (!(r.control.indent > 1) || r.control.marker === 'none' || !r.control.gaps.slice(1).every((g) => g > 0)) {
      problems.push(`self-test: a list with a class of its own should keep the base's indent, markers and gap (${JSON.stringify(r.control)})`);
    }
    for (const [id, name] of [['grid', 'vc-grid'], ['grid12', 'vc-grid-12']]) {
      if (r[id].indent > 0.5) problems.push(`a list that is a ${name} indents its first item by ${r[id].indent.toFixed(1)} px`);
      if (r[id].marker !== 'none') problems.push(`a list that is a ${name} keeps the browser's ${r[id].marker} markers`);
      if (r[id].gaps.some((g) => g !== 0)) problems.push(`a list that is a ${name} keeps a gap above its items (${r[id].gaps.join(', ')} px)`);
    }
    if (new Set(r.grid.tops).size !== 1) problems.push(`a list that is a vc-grid of three stands its items at ${r.grid.tops.join(', ')} px, not in one row`);
    listGridRuns++;
    for (const p of problems) failures.push(`lists as grids: ${p}`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// The How it works guide's look (Task 7): its header is the merlot band in every theme, its title and its close
// button's focus ring readable on it; the rail lists the chapters as rows of at least 40 px, and the chapter on
// show carries the highlighter across its row while the others don't; on a phone the rail is a strip of numbered
// squares, 40 px each way, the one on show filled with the highlighter. Under forced colours the chapter on show
// takes the Highlight colour. vici.js builds the rail, so the fixture loads it and opens the guide.
let guideRuns = 0;
{
  const dir = mkdtempSync(join(tmpdir(), 'vici-guide-'));
  const css = pathToFileURL(join(ROOT, 'dist/vici.css')).href;
  const js = pathToFileURL(join(ROOT, 'dist/vici.js')).href;
  const chapter = (id, nav, h) => `<section class="vc-guide__chapter" data-vc-chapter="${id}" data-vc-nav="${nav}"><h3>${h}</h3><p class="vc-guide__lead">One sentence of lead.</p></section>`;
  writeFileSync(join(dir, 'guide.html'), `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Guide</title><link rel="stylesheet" href="${css}"><script src="${js}" defer></script></head><body><main><h1>Screen</h1></main>
<dialog class="vc-dialog vc-guide" id="guide" aria-labelledby="guide-title" data-vc-guide data-vc-guide-count="{n} of {total}">
<header class="vc-dialog__header"><h2 class="vc-dialog__title" id="guide-title">How the prototype works</h2><button type="button" class="vc-icon-button" id="guide-close" data-vc-close aria-label="Close"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button></header>
<div class="vc-guide__chapters">${chapter('what', 'What it does', 'Shows what the agent does')}${chapter('how', 'How it works', 'Three figures show what it is worth')}${chapter('present', 'How to present', 'Show it in five minutes')}</div>
<footer class="vc-dialog__footer vc-guide__footer"><span class="vc-guide__count"></span><button type="button" class="vc-button vc-button--ghost" data-vc-guide-back>Back</button><button type="button" class="vc-button" data-vc-guide-next data-vc-guide-done="Start">Next</button></footer></dialog>
<span id="hl" style="forced-color-adjust: none; background-color: Highlight">probe</span></body></html>`);
  const MERLOT = 'rgb(37, 0, 16)';
  try {
    for (const run of [{ label: 'light', scheme: 'light' }, { label: 'dark', scheme: 'dark' }, { label: 'dark (toggle)', scheme: 'light', attr: 'dark' }, { label: 'phone', scheme: 'light', width: 375 }, { label: 'forced colours', scheme: 'light', forced: true }]) {
      const context = await browser.newContext({ viewport: { width: run.width || 1280, height: 800 }, colorScheme: run.scheme, forcedColors: run.forced ? 'active' : 'none', reducedMotion: 'reduce' });
      const page = await context.newPage();
      await page.goto(pathToFileURL(join(dir, 'guide.html')).href, { waitUntil: 'load' });
      if (run.attr) await page.evaluate((a) => document.documentElement.setAttribute('data-theme', a), run.attr);
      await page.evaluate(() => { window.Vici.guide.open('guide', 'how'); });
      await page.evaluate(() => document.fonts.ready);
      // Keyboard focus on the close button, as a person's Tab reaches it inside the open guide.
      for (let i = 0; i < 12 && !(await page.evaluate(() => document.activeElement?.id === 'guide-close')); i++) await page.keyboard.press('Tab');
      // Under reduced motion every change still runs a transition of 0.01 ms (base.css): let it end.
      await page.waitForTimeout(100);
      const r = await page.evaluate(([MERLOT, run]) => {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 1;
        const g = canvas.getContext('2d', { willReadFrequently: true });
        const rgb = (c) => { g.clearRect(0, 0, 1, 1); g.fillStyle = '#000'; g.fillStyle = c; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data]; };
        const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
        const lum = ([r, gr, b]) => 0.2126 * lin(r) + 0.7152 * lin(gr) + 0.0722 * lin(b);
        const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
        const probe = (v) => { const s = document.createElement('span'); s.style.backgroundColor = `var(${v})`; document.querySelector('#guide').append(s); const c = getComputedStyle(s).backgroundColor; s.remove(); return c; };
        const problems = [];
        const dlg = document.getElementById('guide');
        if (!dlg.open) return ['the guide did not open'];
        const buttons = [...dlg.querySelectorAll('.vc-guide__rail .vc-step__button')];
        if (buttons.length !== 3) return [`the rail holds ${buttons.length} chapter buttons, not 3`];
        const current = buttons[1];
        if (current.getAttribute('aria-current') !== 'step') problems.push('the chapter on show is not the rail\'s current step');
        // the chapter's lead, a sentence that wraps, with its lines at least 1.3 apart (Task 11's finish review)
        const lead = getComputedStyle(dlg.querySelector('.vc-guide__lead'));
        if (!(parseFloat(lead.lineHeight) / parseFloat(lead.fontSize) >= 1.295)) problems.push(`the chapter's lead has its lines ${(parseFloat(lead.lineHeight) / parseFloat(lead.fontSize)).toFixed(2)} apart, under 1.3`);
        const bg = (el) => getComputedStyle(el).backgroundColor;
        if (run.forced) {
          const HL = getComputedStyle(document.getElementById('hl')).backgroundColor;
          if (bg(current) !== HL && bg(current.querySelector('.vc-step__marker')) !== HL) problems.push(`under forced colours the chapter on show is painted ${bg(current)}, not Highlight ${HL}`);
          return problems;
        }
        const head = dlg.querySelector('.vc-dialog__header');
        if (bg(head) !== MERLOT) problems.push(`the guide's header is painted ${bg(head)}, not merlot ${MERLOT}`);
        if (head.getBoundingClientRect().height < 59.5) problems.push(`the guide's header is ${Math.round(head.getBoundingClientRect().height)} px high, under the band's 60 px`);
        const title = ratio(rgb(getComputedStyle(dlg.querySelector('.vc-dialog__title')).color), rgb(MERLOT));
        if (title < 7) problems.push(`the guide's title is ${title.toFixed(2)}:1 on the merlot, needs 7:1`);
        const close = document.getElementById('guide-close');
        if (document.activeElement !== close) problems.push('Tab never reached the guide\'s close button');
        else {
          const s = getComputedStyle(close);
          if (s.outlineStyle === 'none' || parseFloat(s.outlineWidth) < 2) problems.push(`the close button on the band shows no focus ring (${s.outlineStyle} ${s.outlineWidth})`);
          else if (ratio(rgb(s.outlineColor), rgb(MERLOT)) < 3) problems.push(`the close button's focus ring is ${ratio(rgb(s.outlineColor), rgb(MERLOT)).toFixed(2)}:1 on the merlot, needs 3:1`);
        }
        const hl = probe('--vc-highlight');
        if (run.width) {
          for (const b of buttons) {
            const m = b.querySelector('.vc-step__marker').getBoundingClientRect();
            if (m.width < 39.5 || m.height < 39.5) problems.push(`on a phone a chapter's square is ${Math.round(m.width)} × ${Math.round(m.height)} px, under 40 px`);
          }
          if (bg(current.querySelector('.vc-step__marker')) !== hl) problems.push(`on a phone the square of the chapter on show is ${bg(current.querySelector('.vc-step__marker'))}, not the highlighter ${hl}`);
          if (bg(buttons[0].querySelector('.vc-step__marker')) === hl) problems.push('on a phone a chapter not on show carries the highlighter');
        } else {
          for (const b of buttons) if (b.getBoundingClientRect().height < 39.5) problems.push(`a chapter row in the rail is ${Math.round(b.getBoundingClientRect().height)} px high, under 40 px`);
          if (bg(current) !== hl) problems.push(`the chapter on show is painted ${bg(current)}, not the highlighter ${hl}`);
          if (bg(buttons[0]) === hl || bg(buttons[2]) === hl) problems.push('a chapter not on show carries the highlighter');
        }
        return problems;
      }, [MERLOT, run]);
      await context.close();
      guideRuns++;
      for (const p of r) failures.push(`the guide [${run.label}]: ${p}`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// Behaviour (Task 9, review focus 4). Vici.figure(el, text) sets a key figure, puts the highlighter on it and
// draws it left to right for --vc-highlight-duration, keeping a unit that stands beside the number; under reduced
// motion the mark is there at once and still; { mark: false } sets the figure without a mark. With the script
// off, figures and marks still show, the guide's chapters stand in the page with its controls hidden, and the
// theme follows the system; with the script on and the guide closed, the guide stays out of the page (the
// control). With storage blocked, the page runs without errors, the guide opens and the theme toggle works.
let behaviourRuns = 0;
{
  const dir = mkdtempSync(join(tmpdir(), 'vici-behaviour-'));
  const css = pathToFileURL(join(ROOT, 'dist/vici.css')).href;
  const js = pathToFileURL(join(ROOT, 'dist/vici.js')).href;
  const themeJs = pathToFileURL(join(ROOT, 'dist/vici-theme.js')).href;
  const chapter = (id, nav, h) => `<section class="vc-guide__chapter" data-vc-chapter="${id}" data-vc-nav="${nav}"><h3>${h}</h3><p class="vc-guide__lead">One sentence of lead.</p></section>`;
  writeFileSync(join(dir, 'figures.html'), `<!DOCTYPE html><html lang="en-GB" data-vc-theme-default="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Figures</title><link rel="stylesheet" href="${css}"><script src="${themeJs}"></script><script src="${js}" defer></script></head><body>
<div class="vc-band"><span>Duty Radar</span><button type="button" class="vc-icon-button" id="theme" data-vc-theme-toggle aria-label="Dark theme" aria-pressed="false"><span class="vc-icon vc-icon--moon" aria-hidden="true"></span></button></div>
<main class="vc-container" id="main"><h1 class="vc-claim">Merging the two reports saves <mark id="claim-mark">up to €1.51m a year</mark>.</h1>
<div class="vc-figures"><div class="vc-stat" data-vc-kpi="Relief" id="relief"><p class="vc-stat__label">Relief</p><p class="vc-stat__value" id="relief-value">€1.51m<span class="vc-stat__unit">a year</span></p></div><div class="vc-stat" data-vc-kpi="Cases" id="cases"><p class="vc-stat__label">Cases</p><p class="vc-stat__value"><s class="vc-stat__was" id="cases-was">22,217</s>22,217</p></div><div class="vc-stat" data-vc-kpi="At stake" id="stake"><p class="vc-stat__label">At stake</p><p class="vc-stat__value" id="stake-value"><span class="vc-stat__unit vc-stat__unit--before" id="stake-unit">up to</span>€1.51m</p></div></div></main>
<dialog class="vc-dialog vc-guide" id="guide" aria-labelledby="guide-title" data-vc-guide data-vc-guide-auto data-vc-guide-count="{n} of {total}">
<header class="vc-dialog__header"><h2 class="vc-dialog__title" id="guide-title">How the prototype works</h2><button type="button" class="vc-icon-button" id="guide-close" data-vc-close aria-label="Close"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button></header>
<div class="vc-guide__chapters">${chapter('what', 'What it does', 'Shows what the agent does')}${chapter('how', 'How it works', 'Three figures show what it is worth')}${chapter('present', 'How to present', 'Show it in five minutes')}</div>
<footer class="vc-dialog__footer vc-guide__footer" id="guide-footer"><span class="vc-guide__count"></span><button type="button" class="vc-button vc-button--ghost" data-vc-guide-back>Back</button><button type="button" class="vc-button" data-vc-guide-next data-vc-guide-done="Start">Next</button></footer></dialog>
<footer class="vc-footer"><p>Built by the fixture</p></footer></body></html>`);
  const url = pathToFileURL(join(dir, 'figures.html')).href;
  const visible = () => (id) => { const e = document.getElementById(id); if (!e) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
  try {
    // 1. With motion allowed: the figure, its mark, the unit, the flag, and a 400 ms draw from zero width.
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'no-preference' });
      const page = await context.newPage();
      await page.goto(url + '?guide=0', { waitUntil: 'load' });
      const r = await page.evaluate(() => {
        const out = [];
        if (!window.Vici || typeof window.Vici.figure !== 'function') return ['Vici.figure is not a function'];
        const relief = document.getElementById('relief');
        window.Vici.figure(relief, '€2.10m');
        const value = document.getElementById('relief-value');
        const mark = value.querySelector('mark');
        if (!mark) return ['Vici.figure put no <mark> in the figure'];
        if (mark.textContent !== '€2.10m') out.push(`the mark reads "${mark.textContent}", not "€2.10m"`);
        const unit = value.querySelector('.vc-stat__unit');
        if (!unit || unit.textContent !== 'a year') out.push('the unit beside the number is gone');
        if (value.textContent.replace(/\s+/g, '') !== '€2.10mayear') out.push(`the figure reads "${value.textContent}"`);
        if (!relief.hasAttribute('data-vc-changed')) out.push('the changed figure lacks data-vc-changed');
        const want = parseFloat(getComputedStyle(mark).getPropertyValue('--vc-highlight-duration'));
        const anims = mark.getAnimations();
        if (!anims.length) out.push('the highlighter is not drawn: the mark has no animation');
        else {
          const timing = anims[0].effect.getTiming();
          if (!(want > 0) || Math.abs(Number(timing.duration) - want) > 1) out.push(`the highlighter draws for ${timing.duration} ms, not --vc-highlight-duration (${want} ms)`);
          const first = anims[0].effect.getKeyframes()[0] || {};
          if (!/^0(%|px)?\b/.test(String(first.backgroundSize || ''))) out.push(`the highlighter does not start at zero width (first keyframe: ${first.backgroundSize})`);
        }
        return out;
      });
      for (const p of r) failures.push(`Vici.figure: ${p}`);
      await page.waitForTimeout(600);
      const after = await page.evaluate(() => {
        const mark = document.querySelector('#relief-value mark');
        return mark ? { size: getComputedStyle(mark).backgroundSize, running: mark.getAnimations().length } : null;
      });
      if (!after || after.size !== '100% 100%' || after.running) failures.push(`Vici.figure: once drawn, the highlighter should span the figure (${after && after.size}, ${after && after.running} animation(s) left)`);
      const r2 = await page.evaluate(() => {
        const out = [];
        if (typeof window.Vici?.figure !== 'function') return out;
        window.Vici.figure('cases', '22,400');
        window.Vici.figure('cases', '22,560');
        const cases = document.getElementById('cases');
        if (!cases.querySelector('.vc-stat__value mark')) out.push('an id did not reach its figure');
        // The old value a page strikes through stays in front of the new one, however often the figure moves.
        const was = document.getElementById('cases-was');
        if (!was || was.parentElement !== cases.querySelector('.vc-stat__value') || cases.querySelector('.vc-stat__value').firstElementChild !== was) out.push('the struck-through old value (s.vc-stat__was) is gone or no longer in front');
        if (cases.querySelector('.vc-stat__value').textContent !== '22,21722,560') out.push(`a figure with its old value reads "${cases.querySelector('.vc-stat__value').textContent}", not the old value and then 22,560`);
        // A claim's figure is its own mark: setting it leaves one mark with the new words, drawn again.
        window.Vici.figure('claim-mark', 'up to €2.10m a year');
        const claim = document.querySelector('h1.vc-claim');
        const marks = claim.querySelectorAll('mark');
        if (marks.length !== 1) out.push(`setting a claim's mark left ${marks.length} marks in the claim, not one`);
        else {
          if (marks[0].textContent !== 'up to €2.10m a year') out.push(`the claim's mark reads "${marks[0].textContent}"`);
          if (marks[0].id !== 'claim-mark') out.push('the claim\'s mark lost its id, so the page can no longer reach it');
          if (!marks[0].getAnimations().length) out.push('the claim\'s new mark is not drawn');
        }
        window.Vici.figure('stake', '€2.10m');
        const stake = document.getElementById('stake-value');
        if (stake.firstElementChild?.id !== 'stake-unit' || stake.textContent.replace(/\s+/g, '') !== 'upto€2.10m') out.push(`a unit before the number did not stay in front: "${stake.textContent}"`);
        const unit = document.getElementById('stake-unit');
        const before = getComputedStyle(unit);
        if (parseFloat(before.marginInlineStart) !== 0 || !(parseFloat(before.marginInlineEnd) > 0)) out.push(`a unit before the number keeps its space on the wrong side (${before.marginInlineStart} before, ${before.marginInlineEnd} after)`);
        const relief = document.getElementById('relief');
        window.Vici.figure(relief, '€1.51m', { mark: false });
        const value = document.getElementById('relief-value');
        if (value.querySelector('mark')) out.push('{ mark: false } left a mark');
        if (relief.hasAttribute('data-vc-changed')) out.push('{ mark: false } left data-vc-changed');
        if (value.textContent.replace(/\s+/g, '') !== '€1.51mayear') out.push(`{ mark: false } left the figure reading "${value.textContent}"`);
        return out;
      });
      for (const p of r2) failures.push(`Vici.figure: ${p}`);
      await context.close();
      behaviourRuns++;
    }
    // 2. Under reduced motion: the mark is there at once and still.
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
      const page = await context.newPage();
      await page.goto(url + '?guide=0', { waitUntil: 'load' });
      const r = await page.evaluate(() => {
        if (typeof window.Vici?.figure !== 'function') return null;
        window.Vici.figure(document.getElementById('relief'), '€2.10m');
        const mark = document.querySelector('#relief-value mark');
        return mark ? { anims: mark.getAnimations().length, size: getComputedStyle(mark).backgroundSize } : null;
      });
      if (!r) failures.push('Vici.figure under reduced motion: no mark');
      else if (r.anims || r.size !== '100% 100%') failures.push(`Vici.figure under reduced motion: the mark should be in place and still (${r.anims} animation(s), background-size ${r.size})`);
      await context.close();
      behaviourRuns++;
    }
    // 3. Script off, the system in dark: figures, marks and the guide's content show; its controls don't.
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, javaScriptEnabled: false, colorScheme: 'dark' });
      const page = await context.newPage();
      await page.goto(url, { waitUntil: 'load' });
      const r = await page.evaluate((isVisible) => {
        const vis = eval(isVisible);
        const out = [];
        for (const id of ['relief-value', 'claim-mark', 'guide-title']) if (!vis(id)) out.push(`#${id} does not show`);
        const mark = document.getElementById('claim-mark');
        if (!/linear-gradient/.test(getComputedStyle(mark).backgroundImage)) out.push('the claim\'s mark lost its highlighter');
        const chapters = [...document.querySelectorAll('.vc-guide__chapter > h3')];
        const shown = chapters.filter((h) => { const b = h.getBoundingClientRect(); return b.width > 0 && b.height > 0; }).length;
        if (shown !== chapters.length) out.push(`${shown} of the guide's ${chapters.length} chapters show`);
        for (const id of ['guide-footer', 'guide-close']) if (vis(id)) out.push(`#${id} shows, though it does nothing without the script`);
        const main = document.getElementById('main');
        const guide = document.getElementById('guide');
        if (guide.getBoundingClientRect().top < main.getBoundingClientRect().bottom - 1) out.push('the guide does not stand after the main content');
        const bg = getComputedStyle(document.body).backgroundColor;
        if (bg !== 'rgb(19, 6, 11)') out.push(`with the system in dark the page is ${bg}, not the dark paper`);
        return out;
      }, `(${visible.toString()})()`);
      for (const p of r) failures.push(`script off: ${p}`);
      await context.close();
      behaviourRuns++;
    }
    // 4. The control: with the script on and the guide closed, the guide is not in the page.
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      const page = await context.newPage();
      await page.goto(url + '?guide=0', { waitUntil: 'load' });
      if (await page.evaluate(() => { const r = document.getElementById('guide').getBoundingClientRect(); return r.width > 0 && r.height > 0; })) failures.push('script on, guide closed: the guide still stands in the page');
      // How the guide closed (Task 22, EGM round 4, design-4-10): it ends on Start with "done", and each later opening
      // starts without that value, so Escape, or a page's own close() without a value, reports "". A dialog keeps its
      // returnValue across showModal(): Chromium clears it on Escape, other browsers and close() don't. The first
      // close is the control that the event carries a value at all.
      await page.evaluate(() => {
        const dlg = document.getElementById('guide');
        window.__closes = [];
        dlg.addEventListener('vc:guideclose', (e) => window.__closes.push(e.detail.returnValue));
        window.Vici.guide.open('guide');
        const next = dlg.querySelector('[data-vc-guide-next]');
        for (let i = 0; i < 3; i++) next.click();
      });
      await page.waitForTimeout(100);
      const reopened = await page.evaluate(() => { window.Vici.guide.open('guide'); return document.getElementById('guide').returnValue; });
      await page.waitForTimeout(100);
      await page.keyboard.press('Escape');
      await page.waitForTimeout(150);
      await page.evaluate(() => { window.Vici.guide.open('guide'); document.getElementById('guide').close(); });
      await page.waitForTimeout(100);
      const closes = await page.evaluate(() => window.__closes);
      if (reopened !== '') failures.push(`the reopened guide still carries the returnValue "${reopened}" from its last close`);
      if (closes.join('|') !== 'done||') failures.push(`the guide's close events reported ${JSON.stringify(closes)}, not "done", then "" for Escape and "" for close()`);
      await context.close();
      behaviourRuns++;
    }
    // 5. Storage blocked: no errors, the guide opens on load, the theme toggle works for the visit.
    {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
      await context.addInitScript(() => {
        for (const name of ['localStorage', 'sessionStorage']) {
          Object.defineProperty(window, name, { configurable: true, get() { throw new DOMException('The operation is insecure.', 'SecurityError'); } });
        }
      });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
      await page.goto(url, { waitUntil: 'load' });
      await page.waitForTimeout(150);
      const r = await page.evaluate(() => {
        const out = [];
        let blocked = false;
        try { window.localStorage.getItem('x'); } catch { blocked = true; }
        if (!blocked) out.push('the fixture failed to block storage');
        if (!document.getElementById('guide').open) out.push('the guide did not open on load');
        document.getElementById('guide-close').click();
        document.getElementById('theme').click();
        if (document.documentElement.getAttribute('data-theme') !== 'dark') out.push('the theme toggle did not switch to dark');
        if (document.getElementById('theme').getAttribute('aria-pressed') !== 'true') out.push('the theme toggle is not pressed');
        if (typeof window.Vici?.figure !== 'function') out.push('Vici.figure is not a function');
        else {
          window.Vici.figure(document.getElementById('relief'), '€2.10m');
          if (!document.querySelector('#relief-value mark')) out.push('Vici.figure put no mark');
        }
        return out;
      });
      for (const p of [...r, ...errors.map((e) => `page error: ${e}`)]) failures.push(`storage blocked: ${p}`);
      await context.close();
      behaviourRuns++;
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// Print (review focus 2): a browser drops backgrounds when a page prints without its background graphics,
// and the highlighter, the bars and the table's point row are backgrounds. Printed to PDF with backgrounds
// off, as a person prints from the dialog's default, the exhibit keeps them: the claim's highlighter, the
// point's bar, the rest's bars and the point row are found in the PDF, each in a colour the fixture gives it
// alone. The control prints the same page with every element set back to the browser's economy, and must
// find none of them, so the test can fail.
let printParts = 0;
{
  const dir = mkdtempSync(join(tmpdir(), 'vici-print-'));
  const css = pathToFileURL(join(ROOT, 'dist/vici.css')).href;
  const PARTS = { "claim's highlighter": '#112233', "point's bar": '#223344', "rest's bars": '#334455', 'point row': '#445566' };
  const [hl, point, rest, row] = Object.values(PARTS);
  writeFileSync(join(dir, 'print.html'), `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><title>Print</title><link rel="stylesheet" href="${css}"></head><body><main class="vc-container">
<h1 class="vc-claim" style="--vc-highlight: ${hl}">Merging the two reports saves <mark>up to €1.51m a year</mark>.</h1>
<figure class="vc-exhibit" style="--vc-data-point: ${point}; --vc-data-rest: ${rest}"><figcaption><span class="vc-exhibit__no">Exhibit 1</span>Net relief a year by option, in € million</figcaption>
<div class="vc-bars" role="img" aria-label="Net relief a year by option"><div class="vc-bars__row is-point"><span class="vc-bars__label">Merge</span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 100"></span></span><span class="vc-bars__value">€1.51m</span></div><div class="vc-bars__row"><span class="vc-bars__label">Register lookup</span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 96.3"></span></span><span class="vc-bars__value">€1.45m</span></div></div>
<p class="vc-exhibit__source">Source: the federal compliance-cost method, February 2026.</p></figure>
<figure class="vc-exhibit" style="--vc-highlight: ${row}"><figcaption><span class="vc-exhibit__no">Exhibit 2</span>Two reports</figcaption><table class="vc-table"><tbody><tr><td>Who files</td><td>Businesses</td></tr><tr class="is-point"><td>Asked in both</td><td>Turnover</td></tr></tbody></table><p class="vc-exhibit__source">Source: the laws as published.</p></figure>
</main></body></html>`);
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(pathToFileURL(join(dir, 'print.html')).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const kept = pdfColours(await page.pdf({ printBackground: false }));
    for (const [part, hex] of Object.entries(PARTS)) {
      if (kept.has(hex)) printParts++;
      else failures.push(`printed without background graphics, the ${part} did not print (${hex} is not in the PDF): give it print-color-adjust: exact`);
    }
    await page.addStyleTag({ content: '*, *::before, *::after { -webkit-print-color-adjust: economy !important; print-color-adjust: economy !important; }' });
    const lost = pdfColours(await page.pdf({ printBackground: false }));
    const still = Object.entries(PARTS).filter(([, hex]) => lost.has(hex)).map(([part]) => part);
    if (still.length) failures.push(`print self-test: with every element set to economy, the PDF still holds the ${still.join(', ')}, so the test cannot tell a lost background`);
    await context.close();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

// Words vici.js writes itself come from the page, so a page in another language has none of Vici's English (Plan, Q12):
// a carousel's dots are named from data-vc-carousel-dot on the carousel ("Folie {n} von {total}"), and a copy button,
// for the 1.6 s it says how the copy went, from data-vc-copy-done and data-vc-copy-failed. Without them the dots read
// "Show slide 1 of 2" and the button "Copied" or "Copy failed". A drop zone writes a file's size in the language of the
// page or the zone ("1,5 MB" in German, "1.5 MB" in English). And a toggle button or chip that is aria-disabled stays as
// it is when a keyboard presses it, as a disabled one does; the plain toggle beside it is the control.
let wordRuns = 0;
{
  const dir = mkdtempSync(join(tmpdir(), 'vici-words-'));
  const css = pathToFileURL(join(ROOT, 'dist/vici.css')).href;
  const js = pathToFileURL(join(ROOT, 'dist/vici.js')).href;
  const carousel = (id, attr) => `<section class="vc-carousel" id="${id}" aria-roledescription="carousel" aria-label="Slides" data-vc-carousel${attr}><div class="vc-carousel__track" tabindex="0"><article class="vc-carousel__slide" aria-roledescription="slide">A</article><article class="vc-carousel__slide" aria-roledescription="slide">B</article></div><div class="vc-carousel__controls"><div class="vc-carousel__dots"></div></div></section>`;
  const copy = (id, attr) => `<button type="button" class="vc-icon-button" id="${id}" aria-label="Kopieren"${attr}><span class="vc-icon vc-icon--copy" aria-hidden="true"></span></button>`;
  const zone = (id, attr) => `<div class="vc-dropzone" id="${id}" data-vc-dropzone${attr}><input class="vc-dropzone__input" id="${id}-input" type="file"><label class="vc-dropzone__target" for="${id}-input"><span class="vc-dropzone__title">Dateien</span></label><ul class="vc-dropzone__files" aria-label="Dateien"></ul></div>`;
  const toggle = (id, attr) => `<button type="button" class="vc-button vc-button--toggle" id="${id}" aria-pressed="false"${attr}>Filter</button>`;
  writeFileSync(join(dir, 'words.html'), `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>Wörter</title><link rel="stylesheet" href="${css}"><script src="${js}" defer></script></head><body><main class="vc-container">
${carousel('de', ' data-vc-carousel-dot="Folie {n} von {total}"')}${carousel('en', '')}
${copy('done', ' data-vc-copy-done="Kopiert" data-vc-copy-failed="Nicht kopiert"')}${copy('failed', ' data-vc-copy-done="Kopiert" data-vc-copy-failed="Nicht kopiert"')}${copy('plain', '')}${copy('plain-failed', '')}
${zone('zone-de', '')}${zone('zone-en', ' lang="en-GB"')}${toggle('held', ' aria-disabled="true"')}${toggle('free', '')}
</main></body></html>`);
  try {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await context.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (t) => (t === 'fail' ? Promise.reject(new Error('refused')) : Promise.resolve()) } });
      document.execCommand = () => false;
    });
    const page = await context.newPage();
    await page.goto(pathToFileURL(join(dir, 'words.html')).href, { waitUntil: 'load' });
    const r = await page.evaluate(async () => {
      const dots = (id) => [...document.querySelectorAll(`#${id} .vc-carousel__dots button`)].map((b) => b.getAttribute('aria-label'));
      const name = async (id, text) => { const b = document.getElementById(id); await window.Vici.copy(text, b); return b.getAttribute('aria-label'); };
      const size = (id) => {
        const input = document.getElementById(`${id}-input`);
        const files = new DataTransfer();
        files.items.add(new File([new Uint8Array(1572864)], 'bericht.pdf'));
        input.files = files.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
        return document.querySelector(`#${id} .vc-dropzone__meta`)?.textContent;
      };
      return { de: dots('de'), en: dots('en'), done: await name('done', 'x'), failed: await name('failed', 'fail'), plain: await name('plain', 'x'), plainFailed: await name('plain-failed', 'fail'), zoneDe: size('zone-de'), zoneEn: size('zone-en') };
    });
    for (const id of ['held', 'free']) { await page.focus(`#${id}`); await page.keyboard.press('Enter'); }
    Object.assign(r, await page.evaluate(() => ({ held: document.getElementById('held').getAttribute('aria-pressed'), free: document.getElementById('free').getAttribute('aria-pressed') })));
    const want = { de: ['Folie 1 von 2', 'Folie 2 von 2'], en: ['Show slide 1 of 2', 'Show slide 2 of 2'], done: 'Kopiert', failed: 'Nicht kopiert', plain: 'Copied', plainFailed: 'Copy failed', zoneDe: '1,5 MB', zoneEn: '1.5 MB', held: 'false', free: 'true' };
    for (const [k, v] of Object.entries(want)) {
      wordRuns++;
      if (JSON.stringify(r[k]) !== JSON.stringify(v)) failures.push(`words vici.js writes: ${k} reads ${JSON.stringify(r[k])}, not ${JSON.stringify(v)}`);
    }
    await context.close();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const runs = [
  { width: 1280, scheme: 'light' },
  { width: 1280, scheme: 'dark' },
  { width: 375, scheme: 'light' },
  { width: 320, scheme: 'light' },   // WCAG 1.4.10 reflow: 320 CSS px without sideways scrolling
];

for (const run of runs) {
  const context = await browser.newContext({ viewport: { width: run.width, height: 900 }, colorScheme: run.scheme });
  const page = await context.newPage();
  let errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('requestfailed', (r) => errors.push(`request failed: ${r.url()}`));

  for (const p of pages) {
    errors = [];
    const label = `${p} [${run.scheme} ${run.width}px]`;
    await page.goto(pathToFileURL(join(ROOT, p)).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    // The numbers behind a risk matrix or a horizon strip are measured open: an opened table must
    // scroll in its wrap, never widen its figure or the page.
    const closed = await page.evaluate(() => [...document.querySelectorAll('.vc-risk, .vc-horizon')].map((f) => Math.max(f.scrollWidth, f.clientWidth)));
    await page.evaluate(() => { for (const d of document.querySelectorAll('details.vc-risk__numbers')) d.open = true; });
    await page.waitForTimeout(60);
    renders++;
    for (const e of errors) failures.push(`${label}: ${e}`);

    const result = await page.evaluate((closed) => {
      const out = { overflow: [], round: [], shapes: 0, small: [], text: 0, fonts: {} };
      // 1. horizontal overflow on narrow screens (ignore content inside scroll containers)
      const vw = document.documentElement.clientWidth;
      const scrollsX = (el) => {
        for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
          const o = getComputedStyle(a).overflowX;
          if (o === 'auto' || o === 'scroll' || o === 'hidden' || o === 'clip') return true;
        }
        return false;
      };
      if (document.documentElement.scrollWidth > vw + 1) {
        for (const el of document.body.querySelectorAll('*')) {
          const r = el.getBoundingClientRect();
          if (r.width && r.right > vw + 1 && !scrollsX(el) && getComputedStyle(el).position !== 'fixed') {
            out.overflow.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} → ${Math.round(r.right)}px`);
            if (out.overflow.length > 4) break;
          }
        }
        if (!out.overflow.length) out.overflow.push(`document scrollWidth ${document.documentElement.scrollWidth} > ${vw}`);
      }
      // 2. the form rule, rendered: no element or pseudo-element has a rounded corner or a round clip, except the
      //    radio dot, the switch thumb and the spinner (decision D4) and the ring's orbit (DESIGN.md, Shapes)
      const roundAllowed = (el, pseudo) => el.matches('input[type="radio"], .vc-radio > input, .vc-spinner, .vc-switch__thumb')
        || (!!pseudo && el.matches('.vc-radio, .vc-radio > input, .vc-spinner'))
        || (pseudo === '::after' && el.matches('.vc-switch'))
        || (pseudo === '::before' && el.matches('.vc-ring__cells'));
      const CORNERS = ['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomLeftRadius', 'borderBottomRightRadius'];
      for (const el of document.querySelectorAll('body *')) {
        if (el instanceof SVGElement) continue;
        if (!el.getClientRects().length) continue;
        for (const pseudo of [null, '::before', '::after']) {
          const cs = getComputedStyle(el, pseudo);
          if (pseudo && (cs.content === 'none' || cs.display === 'none')) continue;
          out.shapes++;
          const radius = Math.max(...CORNERS.map((k) => parseFloat(cs[k]) || 0));
          const roundClip = /circle|ellipse|round/.test(cs.clipPath);
          if ((radius > 0 || roundClip) && !roundAllowed(el, pseudo)) {
            out.round.push(`${el.tagName.toLowerCase()}${[...el.classList].map((c) => '.' + c).join('')}${pseudo || ''} (${radius > 0 ? `radius ${cs.borderTopLeftRadius}` : `clip ${cs.clipPath.slice(0, 40)}`})`);
          }
        }
      }
      // 3. the text floor: no visible text under 13 px
      for (const el of document.querySelectorAll('body *')) {
        if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
        if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
        const r = el.getBoundingClientRect();
        if (r.width <= 1 || r.height <= 1) continue; // visually hidden text is not seen
        out.text++;
        const size = parseFloat(getComputedStyle(el).fontSize);
        if (size < 13) out.small.push(`${el.tagName.toLowerCase()}${[...el.classList].map((c) => '.' + c).join('')} at ${size}px ("${el.textContent.trim().slice(0, 24)}")`);
      }
      // 4. opening a risk matrix's or a horizon strip's numbers leaves the figure as wide as it was:
      //    the table scrolls in its wrap and the grid above it stays where it was
      out.wide = [...document.querySelectorAll('.vc-risk, .vc-horizon')]
        .map((f, i) => [f, closed[i]])
        .filter(([f, before]) => f.getClientRects().length && f.scrollWidth > before + 1)
        .map(([f, before]) => `${f.tagName.toLowerCase()}.${[...f.classList].join('.')} lays out ${f.scrollWidth}px, ${before}px closed`);
      // 5. fonts
      out.fonts = {
        display: document.fonts.check('600 32px "Source Serif 4"'),
        text: document.fonts.check('400 16px "Source Sans 3"'),
      };
      return out;
    }, closed);

    if (run.width <= 375) for (const o of result.overflow) failures.push(`${label}: horizontal overflow ${o}`);
    for (const r of result.round.slice(0, 3)) failures.push(`${label}: renders round: ${r}`);
    if (result.small.length) failures.push(`${label}: ${result.small.length} text element(s) under 13 px, such as ${result.small.slice(0, 3).join('; ')}`);
    for (const w of result.wide.slice(0, 3)) failures.push(`${label}: its numbers widen the figure: ${w}`);
    if (!result.fonts.display || !result.fonts.text) failures.push(`${label}: fonts not loaded ${JSON.stringify(result.fonts)}`);
    shapesChecked += result.shapes;
    textChecked += result.text;
  }
  await context.close();
}

// Wide screens: the docs content stays beside the sidebar inside a centred page block.
let wideRenders = 0;
for (const width of [1920, 2560]) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await context.newPage();
  for (const p of pages) {
    await page.goto(pathToFileURL(join(ROOT, p)).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    wideRenders++;
    for (const problem of await page.evaluate(wideLayoutProblems)) failures.push(`${p} [${width}px]: ${problem}`);
  }
  await context.close();
}
await browser.close();

if (failures.length) {
  console.error(failures.slice(0, 60).map((f) => '✗ ' + f).join('\n'));
  console.error(`\n${failures.length} rendering problem(s)`);
  process.exit(1);
}
if (shapesChecked === 0 || textChecked === 0) {
  console.error('No elements were measured: the shape and text tests could not run.');
  process.exit(1);
}
console.log(`${renders} renders (${pages.length} pages × light, dark, 375 px, 320 px): no console errors, no failed requests, no phone overflow; opening the numbers widens no risk matrix or horizon strip; fonts loaded.`);
console.log(`${shapesChecked} rendered boxes and pseudo-elements: square, round only for the radio dot, the switch thumb, the spinner and the ring's orbit; ${textChecked} text elements at 13 px or more.`);
console.log(`Under forced colours ${forcedMarks} highlighted words keep their mark; a plain highlight loses it.`);
console.log(`Search fields: the clear button is the set's close icon (${searchClear} render), not the browser's blue cross, which a plain search field keeps.`);
console.log(`The band in ${bandRuns - 1} themes: merlot and 60 px high; its words, focus ring and selection readable on it; the current section and step marked in rose along its bottom edge, the others not; a band painted white is caught. Under forced colours the marks and the side navigation's current page take the Highlight colour.`);
console.log(`The run's steps on the band in ${trackerRuns} renders (1280, 390 and 320 px, and German at 1024 px): on a phone they scroll inside the band with the step on show in view, also after the run moves on, and the page stays as wide as the window; on a desk none is scrolled; where German steps don't fit at 1024 px the band keeps one row with its actions and the steps scroll inside it.`);
console.log(`The screen in ${screenRuns} renders: at 1280 × 720 and 1024 × 768 the band, the claim with its key figures, the decision bar and the foot stay in view while the exhibits scroll inside the body, which is reachable by keyboard and leaves main its role; two exhibits at 7 : 5 from 1200 px and one above the other at 1024 px, a lone one the body's width; at 390 × 844 and 1280 × 560 the screen flows as a page.`);
console.log(`The guide in ${guideRuns} renders (light, dark, toggled dark, a phone, forced colours): its header the merlot band with its title and focus ring readable on it, chapter rows of 40 px with the one on show under the highlighter, 40 px squares on a phone, Highlight under forced colours.`);
console.log(`Behaviour in ${behaviourRuns} runs: Vici.figure() sets a key figure and draws its highlighter left to right for --vc-highlight-duration, keeps its unit and the old value struck through in front, redraws a claim's own mark without nesting another, and places the mark at once under reduced motion; with the script off the figures, marks and the guide's chapters show and the theme follows the system, while a scripted page keeps the closed guide out; with storage blocked the guide opens and the theme toggle works.`);
console.log(`Printed without background graphics, the exhibit keeps ${printParts} of its parts that are backgrounds (the claim's highlighter, the point's and the rest's bars, the point row); with economy forced, the control loses them.`);
console.log(`The exhibit components in ${exhibitRuns} renders (light and dark at 1280 px, a 320 px phone): claim and key figures in the serif, the caption over an ink rule, the point's bar and value in the point colour and the rest in grey, the table's point row under the highlighter, a sequence's point step with its square and its time in the point colour, key figures in a row kept apart by hairlines while one that starts a row has none and no inset, no overflow, nothing under 13 px; notes and axis numbers at 14 px or more, notes 1.35 apart, captions and bar labels 1.3; every axis number centred on its tick and the track painting all of its ticks, the last at its end; a pressed button's check shown and one not pressed hidden.`);
console.log(`${wideRenders} wide renders (${pages.length} pages × 1920 and 2560 px): the content sits beside the sidebar, On this page fits, the page block is centred.`);
console.log(`Sticky heads and tooltips in ${stickyRuns} render: under a sticky band a table's head sticks at the band's foot, inside a scrolling wrapper at the wrapper's top; a tooltip opens at once for the keyboard and after a moment for the pointer.`);
console.log(`Lists as grids in ${listGridRuns} render: a list that is a vc-grid or vc-grid-12 has no indent, markers or gap above its items, and three stand in one row; a list with a class of its own keeps them (the control).`);
console.log(`Words vici.js writes, in ${wordRuns} cases: a carousel's dots and a copy button's name after a copy come from the page's own data-vc-carousel-dot, data-vc-copy-done and data-vc-copy-failed, and read in English without them; a drop zone writes a file's size in the page's language; an aria-disabled toggle stays as it is when pressed.`);
console.log('RENDER OK');
