#!/usr/bin/env node
// The trunk test, made checkable. Steve Krug's trunk test asks of any page, landed on cold: what site is this,
// what page am I on, what are the major sections, what are my options at this level, where am I, and how can I
// search? This check answers each question in Chromium, from disk, on one page of each type: the home page, a
// page of each section, the A–Z index of classes and the 404 page.
//   1280 px, without interaction: Vertex in the band links home; one visible h1, named in the <title>; the band
//   shows the four sections; beside the content, the current section's pages (on the home page and the 404
//   page, links of their own); the current section and the current page carry aria-current; search is in the
//   band.
//   375 px, without interaction: Vertex links home; one visible h1; a strip under the band marks the page
//   (aria-current) and names its section; search is in the band. One tap on the band's menu button shows the
//   four sections and the section's pages, the current page marked; Escape closes it and gives focus back.
// Then search, at 1280 and 375 px: / and the band's button open it with the focus in its field; it finds a
// class, a token and a page by their names, each result an address that exists and that names what was
// searched; the arrow keys move the current result and Enter opens it; a query with no results says so and
// offers the A–Z index; Escape closes it and gives the focus back.
// A self-test first breaks a real page three ways (search taken out of the band, aria-current taken off, the
// menu button taken out) and must see the probe fail for each.
// Needs Playwright with Chromium, as check-render does.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { ROOT } from './lib/files.mjs';

function loadPlaywright() {
  const require = createRequire(import.meta.url);
  const candidates = ['playwright', process.env.PLAYWRIGHT_MODULE].filter(Boolean);
  try { candidates.push(join(execSync('npm root -g', { encoding: 'utf8' }).trim(), 'playwright')); } catch { /* npm not available */ }
  for (const c of candidates) { try { return require(c); } catch { /* try next */ } }
  console.error('Playwright is not installed. Run: npm i -D playwright && npx playwright install chromium');
  process.exit(2);
}
const { chromium } = loadPlaywright();

// One page of each type, and the section each belongs to.
const TYPES = [
  ['home', 'index.html', null],
  ['section', 'start/getting-started.html', 'Start'],
  ['section', 'guidelines/colour.html', 'Guidelines'],
  ['section', 'components/actions.html', 'Components'],
  ['section', 'brand/logo.html', 'Brand'],
  ['section', 'components/classes.html', 'Components'],
  ['404', '404.html', null],
];
const url = (rel) => pathToFileURL(join(ROOT, rel)).href;
const HOME = url('index.html');
const failures = [];

// ---------------------------------------------------------------- probes (run in the page)
function deskProbe({ kind, home }) {
  const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();
  const shown = (e) => !!e && e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && e.getBoundingClientRect().width > 0;
  const named = (e) => norm(e.getAttribute('aria-label') || (e.getAttribute('aria-labelledby') || '').split(/\s+/).map((id) => document.getElementById(id)?.textContent || '').join(' ') || e.textContent);
  const band = document.querySelector('body > header');
  const main = document.querySelector('main');
  if (!band || !main) return ['no band (a header at the top of the body) or no main'];
  const out = [];
  if (![...band.querySelectorAll('a[href]')].some((a) => a.href.split('#')[0] === home && a.querySelector('svg, img') && shown(a))) out.push('site: no link home with Vertex in the band');
  const h1s = [...document.querySelectorAll('h1')].filter(shown);
  if (h1s.length !== 1) out.push(`page: ${h1s.length} visible h1`);
  // The home page's name is the site's; every other page's title names its h1.
  else if (kind === 'home' ? !norm(document.title) : !norm(document.title).includes(norm(h1s[0].textContent))) out.push(`page: the title "${document.title}" does not name the h1 "${norm(h1s[0].textContent)}"`);
  const sections = [...(band.querySelector('nav')?.querySelectorAll('a[href]') || [])].filter(shown);
  if (sections.length !== 4) out.push(`sections: the band shows ${sections.length} section links, not 4`);
  if (kind === 'section') {
    const local = [...document.querySelectorAll('nav')].find((n) => !band.contains(n) && !main.contains(n) && shown(n) && [...n.querySelectorAll('a[href]')].filter(shown).length >= 2);
    if (!local) out.push('local: no list of the section\'s pages beside the content');
    if (!sections.some((a) => /^(page|true)$/.test(a.getAttribute('aria-current') || ''))) out.push('here: the band marks no current section');
    const here = local && [...local.querySelectorAll('a[aria-current="page"]')].find(shown);
    if (!here) out.push('here: the section\'s list marks no current page');
    else if (here.href.split('#')[0] !== location.href.split('#')[0]) out.push(`here: the list marks ${here.getAttribute('href')} as the current page`);
  } else if ([...main.querySelectorAll('a[href], button')].filter(shown).length < 2) out.push(`local: the ${kind} page offers fewer than two ways on`);
  if (kind === '404' && ![...document.querySelectorAll('[aria-current="page"]')].some((e) => shown(e) && !band.contains(e))) out.push('here: nothing marks the 404 page as the current page');
  if (![...band.querySelectorAll('button, a[href], input')].some((e) => shown(e) && /search/i.test(named(e)))) out.push('search: no search control in the band');
  return out;
}

function phoneProbe({ kind, home, section }) {
  const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();
  const shown = (e) => !!e && e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && e.getBoundingClientRect().width > 0;
  const named = (e) => norm(e.getAttribute('aria-label') || (e.getAttribute('aria-labelledby') || '').split(/\s+/).map((id) => document.getElementById(id)?.textContent || '').join(' ') || e.textContent);
  const band = document.querySelector('body > header');
  if (!band) return { problems: ['no band'], menu: null };
  const out = [];
  if (![...band.querySelectorAll('a[href]')].some((a) => a.href.split('#')[0] === home && a.querySelector('svg, img') && shown(a))) out.push('site: no link home with Vertex in the band');
  const h1s = [...document.querySelectorAll('h1')].filter(shown);
  if (h1s.length !== 1) out.push(`page: ${h1s.length} visible h1`);
  if (kind !== 'home') {
    const here = [...document.querySelectorAll('[aria-current="page"]')].find((e) => shown(e) && !band.contains(e));
    if (!here) out.push('here: nothing under the band marks the current page');
    else if (section && !norm(here.closest('nav, ol, div')?.textContent || '').includes(section)) out.push(`here: the strip that marks the page does not name its section, ${section}`);
  }
  if (![...band.querySelectorAll('button, a[href], input')].some((e) => shown(e) && /search/i.test(named(e)))) out.push('search: no search control in the band');
  const menu = [...band.querySelectorAll('button[aria-expanded][aria-controls]')].find(shown);
  if (!menu) out.push('menu: no menu button (aria-expanded, aria-controls) in the band');
  return { problems: out, menu: menu ? menu.getAttribute('aria-controls') : null };
}

function menuProbe({ panelId, sectionHrefs, kind }) {
  const shown = (e) => !!e && e.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && e.getBoundingClientRect().width > 0;
  const panel = document.getElementById(panelId);
  if (!shown(panel)) return ['menu: the panel does not show after a tap'];
  const out = [];
  const links = [...panel.querySelectorAll('a[href]')].filter(shown).map((a) => a.href.split('#')[0]);
  const missing = sectionHrefs.filter((h) => !links.includes(h));
  if (missing.length) out.push(`menu: ${missing.length} of the four sections are not in it`);
  if (kind === 'section' && ![...panel.querySelectorAll('a[aria-current="page"]')].some((a) => shown(a) && a.href.split('#')[0] === location.href.split('#')[0])) out.push('menu: the section\'s pages do not mark the current page');
  return out;
}

// ---------------------------------------------------------------- helpers (Node)
async function open(browser, rel, width, height = 900) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(url(rel), { waitUntil: 'load' });
  return { context, page, errors };
}

function resolves(href) {
  if (!href.startsWith('file:')) return `${href} is not a page of the site`;
  const [path, hash] = href.split('#');
  const file = fileURLToPath(path);
  if (!existsSync(file)) return `${href} does not exist`;
  const html = readFileSync(file, 'utf8');
  if (hash && !html.includes(`id="${decodeURIComponent(hash)}"`)) return `${href}: no element with that id`;
  return html;
}

const results = (page) => page.$$eval('dialog[open] [role="option"]', (opts) => opts.map((o) => ({
  id: o.id,
  selected: o.getAttribute('aria-selected') === 'true',
  href: o.querySelector('a[href]')?.href || '',
  code: [...o.querySelectorAll('code')].map((c) => c.textContent.trim()),
  text: o.textContent.replace(/\s+/g, ' ').trim(),
})));

async function query(page, text) {
  const field = page.locator('dialog[open] input[type="search"]');
  await field.fill(text);
  await page.waitForFunction((t) => {
    const f = document.querySelector('dialog[open] input[type="search"]');
    const s = f && document.getElementById(f.getAttribute('aria-describedby') || '');
    return f && f.value === t && s && s.getAttribute('data-doc-query') === t;
  }, text, { timeout: 5000 }).catch(() => {});
  return results(page);
}

async function searchTest(browser, rel, width) {
  const label = `${rel} at ${width} px, search`;
  const { context, page, errors } = await open(browser, rel, width, width < 600 ? 812 : 900);
  const fail = (m) => failures.push(`${label}: ${m}`);
  page.setDefaultTimeout(4000);
  try {
    const button = page.locator('body > header').getByRole('button', { name: /search/i }).first();
    if (!(await button.count())) return fail('no search button in the band');
    // 1. The keyboard: / opens it, with the focus in its field.
    if (width >= 1024) {
      await page.locator('body').click({ position: { x: 5, y: 300 } }).catch(() => {});
      await page.keyboard.press('/');
      if (!(await page.waitForSelector('dialog[open] input[type="search"]', { timeout: 3000 }).catch(() => null))) return fail('/ opens no search with a field');
      if (!(await page.evaluate(() => document.activeElement?.matches('dialog[open] input[type="search"]')))) fail('/ opens search, but the focus is not in its field');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(80);
    }
    // 2. The mouse: the band's button opens it.
    await button.click();
    if (!(await page.waitForSelector('dialog[open] input[type="search"]', { timeout: 3000 }).catch(() => null))) return fail('the band\'s button opens no search with a field');
    if (!(await page.evaluate(() => document.activeElement?.matches('dialog[open] input[type="search"]')))) fail('the focus is not in the search field');
    // 3. A class, a token and a page, found by their names.
    for (const [q, kind, want] of [['vc-stat', 'class', 'vc-stat'], ['--vc-highlight', 'token', '--vc-highlight'], ['vc-button', 'class', 'vc-button'], ['colour', 'page', 'guidelines/colour.html']]) {
      const found = await query(page, q);
      if (!found.length) { fail(`"${q}" finds nothing`); continue; }
      const hit = kind === 'page' ? found.find((r) => r.href.split('#')[0] === url(want)) : found.find((r) => r.code.includes(want));
      if (!hit) { fail(`"${q}" does not find the ${kind} ${want} (got ${found.slice(0, 3).map((r) => r.text).join(' | ')})`); continue; }
      const html = resolves(hit.href);
      if (!html.startsWith('<')) fail(`"${q}": ${html}`);
      else if (kind !== 'page' && !html.includes(want)) fail(`"${q}" leads to ${hit.href}, which does not name ${want}`);
      if (!found[0].selected) fail(`"${q}": the first result is not the current one`);
    }
    // 4. The arrow keys move the current result; Enter opens it.
    const list = await query(page, 'vc-button');
    if (list.length >= 2) {
      await page.keyboard.press('ArrowDown');
      const moved = await results(page);
      const active = await page.evaluate(() => document.querySelector('dialog[open] input[type="search"]').getAttribute('aria-activedescendant'));
      if (!moved[1]?.selected || active !== moved[1].id) fail('ArrowDown does not make the second result the current one');
      await page.keyboard.press('ArrowUp');
      if (!(await results(page))[0]?.selected) fail('ArrowUp does not go back to the first result');
    } else fail('"vc-button" finds fewer than two results');
    // 5. No results: it says so and offers the A–Z index.
    await query(page, 'qqxzv');
    const empty = await page.evaluate(() => {
      const d = document.querySelector('dialog[open]');
      const f = d.querySelector('input[type="search"]');
      const status = document.getElementById(f.getAttribute('aria-describedby') || '');
      return {
        options: d.querySelectorAll('[role="option"]').length,
        says: status ? status.textContent.replace(/\s+/g, ' ').trim() : '',
        az: [...d.querySelectorAll('a[href]')].some((a) => /components\/classes\.html$/.test(a.href.split('#')[0]) && a.checkVisibility()),
      };
    });
    if (empty.options) fail(`"qqxzv" finds ${empty.options} results`);
    if (!/no results/i.test(empty.says) || !empty.says.includes('qqxzv')) fail(`with no results the search says "${empty.says}"`);
    if (!empty.az) fail('with no results the search does not offer the A–Z index');
    // 6. Escape closes it and gives the focus back to the button.
    await page.keyboard.press('Escape');
    await page.waitForTimeout(80);
    const closed = await page.evaluate(() => !document.querySelector('dialog[open]') && !!document.activeElement?.closest('body > header') && /search/i.test(document.activeElement.textContent + (document.activeElement.getAttribute('aria-label') || '')));
    if (!closed) fail('Escape does not close the search and give the focus back to its button');
    // 7. Enter opens the current result.
    await button.click();
    await page.waitForSelector('dialog[open] input[type="search"]', { timeout: 3000 }).catch(() => {});
    const top = (await query(page, '--vc-highlight'))[0];
    if (top) {
      await Promise.all([page.waitForEvent('load', { timeout: 5000 }).catch(() => null), page.keyboard.press('Enter')]);
      if (page.url() !== top.href) fail(`Enter opens ${page.url()}, not the current result ${top.href}`);
    }
    for (const e of errors) fail(`console: ${e}`);
  } catch (e) {
    fail(`stopped: ${e.message.split('\n')[0]}`);
  } finally {
    await context.close();
  }
}

// ---------------------------------------------------------------- run
const browser = await chromium.launch();
let checked = 0;
try {
  // Self-test: the probes fail on a page broken three ways.
  const sample = 'guidelines/colour.html';
  if (existsSync(join(ROOT, sample))) {
    const sectionHome = HOME;
    const breaks = [
      ['search taken out of the band', 1280, () => document.querySelectorAll('body > header button, body > header input').forEach((e) => { if (/search/i.test(e.textContent + (e.getAttribute('aria-label') || ''))) e.remove(); }), /^search:/],
      ['aria-current taken off', 1280, () => document.querySelectorAll('[aria-current]').forEach((e) => e.removeAttribute('aria-current')), /^here:/],
      ['the menu button taken out', 375, () => document.querySelectorAll('body > header button[aria-expanded]').forEach((e) => e.remove()), /^menu:/],
    ];
    for (const [what, width, breakIt, expect] of breaks) {
      const { context, page } = await open(browser, sample, width, width < 600 ? 812 : 900);
      await page.evaluate(breakIt);
      const problems = width < 600
        ? (await page.evaluate(phoneProbe, { kind: 'section', home: sectionHome, section: 'Guidelines' })).problems
        : await page.evaluate(deskProbe, { kind: 'section', home: sectionHome });
      await context.close();
      if (!problems.some((p) => expect.test(p))) failures.push(`self-test: with ${what} the probe did not fail (${problems.join('; ') || 'no problems'})`);
    }
  } else failures.push(`self-test: ${sample} is missing`);

  for (const [kind, rel, section] of TYPES) {
    if (!existsSync(join(ROOT, rel))) { failures.push(`${rel}: missing (a page of type ${kind})`); continue; }
    // 1280 px
    {
      const { context, page, errors } = await open(browser, rel, 1280);
      for (const p of await page.evaluate(deskProbe, { kind, home: HOME })) failures.push(`${rel} at 1280 px: ${p}`);
      for (const e of errors) failures.push(`${rel} at 1280 px: console: ${e}`);
      await context.close();
    }
    // 375 px
    {
      const { context, page } = await open(browser, rel, 375, 812);
      const { problems, menu } = await page.evaluate(phoneProbe, { kind, home: HOME, section });
      for (const p of problems) failures.push(`${rel} at 375 px: ${p}`);
      if (menu) {
        const sectionHrefs = await page.evaluate(() => [...document.querySelectorAll('body > header nav a[href]')].map((a) => a.href.split('#')[0]));
        const button = page.locator(`body > header button[aria-controls="${menu}"]`).first();
        await button.click();
        await page.waitForTimeout(120);
        if ((await button.getAttribute('aria-expanded')) !== 'true') failures.push(`${rel} at 375 px: the menu button does not say it is expanded`);
        for (const p of await page.evaluate(menuProbe, { panelId: menu, sectionHrefs, kind })) failures.push(`${rel} at 375 px: ${p}`);
        await page.keyboard.press('Escape');
        await page.waitForTimeout(120);
        const back = await page.evaluate((id) => document.activeElement?.getAttribute('aria-controls') === id && document.activeElement.getAttribute('aria-expanded') === 'false', menu);
        if (!back) failures.push(`${rel} at 375 px: Escape does not close the menu and give the focus back to its button`);
      }
      await context.close();
    }
    checked++;
  }
  for (const width of [1280, 375]) await searchTest(browser, 'guidelines/colour.html', width);
} finally {
  await browser.close();
}

if (failures.length) {
  console.error(failures.slice(0, 80).map((f) => '✗ ' + f).join('\n'));
  console.error(`\n${failures.length} trunk test problem(s)`);
  process.exit(1);
}
console.log('Self-test: the probe fails without search in the band, without aria-current and without a menu button on a phone.');
console.log(`${checked} page types at 1280 and 375 px: site, page, sections, the section's pages, you are here and search, the menu one tap away on a phone.`);
console.log('Search at 1280 and 375 px: / and the band\'s button open it; it finds a class, a token and a page; arrows and Enter work; no results offers the A–Z index; Escape gives the focus back.');
console.log('TRUNK OK');
