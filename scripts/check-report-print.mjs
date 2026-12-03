#!/usr/bin/env node
// A report prints alone with its footer on every page, and leaves as a file of its own that loads nothing.
// Serves the site on a local port, opens the Report page in Chromium and:
//   - checks that the sheets stay light in the dark theme, on the page's own background, and that the print
//     copy stays hidden on screen; in print, that the root takes the light scheme, so the margins print white;
//   - prints the example through Vici.report.prepare() and reads the PDF: every page carries the footer's
//     start, "page i of n" and, when the report has a notice, the notice, and none carries the fixed footer
//     as well; removing the copy takes the footer's words off the root again;
//   - opens the file from Vici.report.html() with scripts off and the network shut, and fails when it asks
//     for anything, holds a script or a web font, or loses the report's look; then prints it and finds the
//     footer on every page there too;
//   - checks that every page of both prints is A4 landscape, as a deck prints.
// Self-tests: a report without the footer's words must fail the footer test, a portrait page the size test,
// and the bare markup without the file's styles must fail the look test. Needs Playwright with Chromium:
// `npm i -D playwright && npx playwright install chromium`.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { ROOT } from './lib/files.mjs';
import { pdfPageSizes, pdfPageTexts } from './lib/pdf.mjs';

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

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = join(ROOT, path.endsWith('/') ? `${path}index.html` : path);
  if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const url = `http://127.0.0.1:${server.address().port}/components/report.html`;

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const failures = [];
// NFKC, since a font without the web fonts may set "fl" as one ligature glyph, which the PDF reads back as "ﬂ".
const squeeze = (s) => String(s).replace(/\s+/g, '').normalize('NFKC');
const START = squeeze('Created with PESTEL Challenger\nhttps://victorpflueger.github.io/PESTEL-challenger/');
const NOTICE = 'Stopped at the budget cap: this report is incomplete.';

/** What each printed page says about its footer: the start, its own number of the count, the notice. */
function footerOf(pdf, { notice = '', fixed = '' } = {}) {
  const pages = pdfPageTexts(pdf).map(squeeze);
  const n = pages.length;
  const problems = [];
  if (n < 3) problems.push(`the example printed on ${n} page(s), expected 3 or more`);
  pages.forEach((text, i) => {
    const count = text.split(START).length - 1;
    if (count !== 1) problems.push(`page ${i + 1} of ${n} shows the footer's start ${count} times${i ? '' : `; it reads: ${text.slice(0, 160)}…`}`);
    if (!text.includes(squeeze(`Built by Victor Pflüger · page ${i + 1} of ${n}`))) problems.push(`page ${i + 1} of ${n} lacks "Built by Victor Pflüger · page ${i + 1} of ${n}"`);
    if (notice && !text.includes(squeeze(notice))) problems.push(`page ${i + 1} of ${n} lacks the notice`);
    if (fixed && text.includes(squeeze(fixed))) problems.push(`page ${i + 1} of ${n} prints the fixed footer beside the margin boxes`);
  });
  return { pages: n, problems };
}

const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, colorScheme: 'dark' });
await page.goto(url, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
if (!(await page.evaluate(() => !!(window.Vici && Vici.report && document.getElementById('demo-report'))))) {
  console.error('components/report.html: no Vici.report or no #demo-report');
  await browser.close();
  server.close();
  process.exit(1);
}

// On screen: light sheets in the dark theme, and a print copy that stays out of sight.
const screen = await page.evaluate(() => {
  document.documentElement.setAttribute('data-theme', 'dark');
  const report = document.getElementById('demo-report');
  const sheet = report.querySelector('.vc-report__page');
  const title = report.querySelector('.vc-report__title');
  const undo = Vici.report.prepare(report);
  const box = document.querySelector('body > [data-vc-print]');
  const root = getComputedStyle(document.documentElement);
  const out = {
    pageBg: getComputedStyle(document.body).backgroundColor,
    reportBg: getComputedStyle(report).backgroundColor,
    sheetBg: getComputedStyle(sheet).backgroundColor,
    titleColor: getComputedStyle(title).color,
    copyShown: box ? getComputedStyle(box).display !== 'none' : null,
    copyIds: box ? box.querySelectorAll('[id$="-print"]').length : 0,
    marked: box ? box.hasAttribute('data-vc-margin-boxes') : false,
    words: root.getPropertyValue('--vc-report-footer-start').trim(),
  };
  undo();
  out.copyLeft = !!document.querySelector('[data-vc-print]');
  out.wordsLeft = getComputedStyle(document.documentElement).getPropertyValue('--vc-report-footer-start').trim();
  document.documentElement.removeAttribute('data-theme');
  return out;
});
if (screen.sheetBg !== 'rgb(255, 255, 255)') failures.push(`in the dark theme a sheet is ${screen.sheetBg}, not white`);
if (screen.reportBg !== 'rgba(0, 0, 0, 0)') failures.push(`in the dark theme the report paints ${screen.reportBg} behind its sheets, a light slab on the dark page, where the page's own background should show`);
if (screen.titleColor !== 'rgb(37, 0, 16)') failures.push(`in the dark theme the title is ${screen.titleColor}, not merlot`);
if (screen.pageBg === 'rgb(255, 255, 255)') failures.push('self-test: the dark theme did not take, so the light sheets prove nothing');
if (screen.copyShown !== false) failures.push(screen.copyShown === null ? 'Vici.report.prepare() made no copy at the end of body' : 'the print copy shows on screen');
if (!screen.copyIds) failures.push('the print copy kept the report\'s ids without a suffix');
if (!screen.marked) failures.push('in Chromium the print copy is not marked data-vc-margin-boxes');
if (!screen.words.startsWith('"Created with PESTEL Challenger')) failures.push(`the footer's words did not reach the root: ${screen.words || 'nothing'}`);
if (screen.copyLeft || screen.wordsLeft) failures.push('the function Vici.report.prepare() returned left the copy or the footer\'s words behind');

// In print nothing paints behind the pages: the report's ground stays on screen.
await page.evaluate(() => { window.__undo = Vici.report.prepare(document.getElementById('demo-report')); });
await page.emulateMedia({ media: 'print' });
const ground = await page.evaluate(() => [...document.querySelectorAll('body > [data-vc-print], body > [data-vc-print] .vc-report, body > [data-vc-print] .vc-report__page')]
  .map((el) => getComputedStyle(el).backgroundColor).filter((c) => c !== 'rgba(0, 0, 0, 0)' && c !== 'rgb(255, 255, 255)'));
await page.emulateMedia({ media: null });
await page.evaluate(() => window.__undo());
if (ground.length) failures.push(`in print something paints behind the pages: ${ground.join(', ')}`);

// In print the root takes the light scheme in the dark theme, set by the system or by data-theme: the page's
// margins print in the canvas colour of the root's scheme, black in the dark one, around every sheet.
for (const theme of [null, 'dark']) {
  const scheme = await page.evaluate((th) => {
    if (th) document.documentElement.setAttribute('data-theme', th);
    window.__undo = Vici.report.prepare(document.getElementById('demo-report'));
    return getComputedStyle(document.documentElement).colorScheme;
  }, theme);
  await page.emulateMedia({ media: 'print' });
  const printedScheme = await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme);
  await page.emulateMedia({ media: null });
  await page.evaluate(() => { window.__undo(); document.documentElement.removeAttribute('data-theme'); });
  const how = theme ? 'with data-theme="dark"' : 'with the system in dark mode';
  if (scheme !== 'dark') failures.push(`self-test: ${how} the root's scheme on screen is ${scheme}, not dark, so the print scheme proves nothing`);
  if (printedScheme !== 'light') failures.push(`${how}, the root keeps the scheme ${printedScheme} in print: the page's margins print black around every sheet`);
}

// In print: the footer on every page, with the notice when there is one, and the fixed footer hidden.
// The fixed footer's first part ("Created with … · address") appears nowhere else, so it marks a fixed footer
// that printed; the PDF may give its parts apart, so the whole footer would be a weaker probe.
const fixed = await page.evaluate(() => document.querySelector('#demo-report .vc-report__footer').firstElementChild.textContent);
async function printed(prepare) {
  await page.evaluate(prepare);
  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
  await page.evaluate(() => window.__undo());
  return pdf;
}
const plainPdf = await printed(() => { window.__undo = Vici.report.prepare(document.getElementById('demo-report')); });
const plain = footerOf(plainPdf, { fixed });
failures.push(...plain.problems);
// A report prints as a deck: every page A4 landscape, 297 by 210 mm (842 by 595 points).
const landscape = (pdf, what) => pdfPageSizes(pdf).forEach(([w, h], i, all) => {
  if (!(Math.abs(w - 841.9) < 2 && Math.abs(h - 595.3) < 2)) failures.push(`${what}page ${i + 1} of ${all.length} is ${Math.round(w)} × ${Math.round(h)} pt, not A4 landscape (842 × 595)`);
});
landscape(plainPdf, '');
// Self-test: a page in portrait must fail the size test.
{
  const before = failures.length;
  const portrait = await page.pdf({ format: 'A4', printBackground: true });
  landscape(portrait, 'self-test, ');
  if (failures.length === before) failures.push('self-test: a portrait A4 page passed the landscape test');
  else failures.splice(before);
}
const noticed = footerOf(await printed(() => {
  const r = document.getElementById('demo-report');
  r.setAttribute('data-vc-notice', 'Stopped at the budget cap: this report is incomplete.');
  window.__undo = Vici.report.prepare(r);
  r.removeAttribute('data-vc-notice');
}), { notice: NOTICE, fixed });
failures.push(...noticed.problems.map((p) => `with a notice: ${p}`));
// Chromium 131 to 147 print margin boxes but cannot answer @supports at-rule(): Vici.report.prepare() marks the
// copy from the browser's version instead. In such a Chromium the prints above already took that path; in a newer
// one, it is taken here, with CSS.supports unable to answer and the @supports at-rule() rules taken away.
const marked = await page.evaluate(() => {
  const asks = CSS.supports.bind(CSS);
  CSS.supports = (...a) => (/at-rule\(/.test(String(a[0])) ? false : asks(...a));
  const undo = Vici.report.prepare(document.getElementById('demo-report'));
  const mark = document.querySelector('body > [data-vc-print]').hasAttribute('data-vc-margin-boxes');
  undo();
  CSS.supports = asks;
  return mark;
});
if (!marked) failures.push('with CSS.supports unable to answer at-rule(), Vici.report.prepare() did not mark the copy from the browser\'s version');
const atRule = await page.evaluate(() => CSS.supports('at-rule(@bottom-left)'));
if (atRule) {
  const unasked = footerOf(await printed(() => {
    let dropped = 0;
    const drop = (list, owner) => {
      for (let i = list.length - 1; i >= 0; i--) {
        const rule = list[i];
        if (rule instanceof CSSSupportsRule && /at-rule\(/.test(rule.conditionText)) { owner.deleteRule(i); dropped += 1; }
        else if (rule.cssRules) drop(rule.cssRules, rule);
      }
    };
    for (const sheet of document.styleSheets) { try { drop(sheet.cssRules, sheet); } catch { /* another origin */ } }
    window.__dropped = dropped;
    const asks = CSS.supports.bind(CSS);
    CSS.supports = (...a) => (/at-rule\(/.test(String(a[0])) ? false : asks(...a));
    window.__undo = Vici.report.prepare(document.getElementById('demo-report'));
    CSS.supports = asks;
  }), { fixed });
  failures.push(...unasked.problems.map((p) => `without @supports at-rule(): ${p}`));
  if (!(await page.evaluate(() => window.__dropped))) failures.push('self-test: found no @supports at-rule() rule to take away');
  await page.reload({ waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
}
const bare = footerOf(await printed(() => {
  const r = document.getElementById('demo-report').cloneNode(true);
  r.id = 'demo-report-bare';
  for (const a of ['data-vc-footer-start', 'data-vc-footer-end', 'data-vc-footer-of']) r.removeAttribute(a);
  document.body.appendChild(r);
  window.__undo = Vici.report.prepare(r);
  r.remove();
}));
if (!bare.problems.length) failures.push('self-test: a report without the footer\'s words passed the footer test');

// A file of its own: loads nothing, keeps the look, prints with the footer.
const made = await page.evaluate(() => {
  const r = document.getElementById('demo-report');
  const look = (el) => { const s = getComputedStyle(el); return [s.fontSize, s.fontWeight, s.color, s.backgroundColor].join(' '); };
  return {
    file: Vici.report.html(r),
    bareMarkup: r.outerHTML,
    look: {
      title: look(r.querySelector('.vc-report__title')),
      tag: look(r.querySelector('.vc-tag--feature')),
      icon: look(r.querySelector('.vc-report__brand .vc-icon')),
      table: look(r.querySelector('.vc-table th')),
      'page heading': look(r.querySelectorAll('.vc-report__page')[1].firstElementChild),
    },
  };
});
const file = made.file;
const kb = Math.round(Buffer.byteLength(file) / 1024);
if (!file.startsWith('<!DOCTYPE html>')) failures.push('the file does not start with <!DOCTYPE html>');
if (!/http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:"/.test(file)) failures.push('the file lacks its policy that loads nothing');
if (/<script\b/i.test(file)) failures.push('the file holds a script');
if (/@font-face/i.test(file)) failures.push('the file holds a web font rule');
if (/data-vc-print/.test(file)) failures.push('the file holds the print copy\'s rules');
if (kb > 160) failures.push(`the file weighs ${kb} KB; keep it under 160 KB`);
const images = [...file.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
if (!images.length) failures.push('the file lost the byline\'s pictures');
for (const img of images) if (!/\ssrc="data:image\//.test(img)) failures.push(`a picture in the file is not data: ${img.slice(0, 80)}`);

const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 720 } });
const asked = [];
await ctx.route('**/*', (route) => { asked.push(route.request().url()); route.abort(); });
async function openFile(html) {
  const p = await ctx.newPage();
  await p.setContent(html, { waitUntil: 'load' });
  const look = await p.evaluate(() => {
    const r = document.querySelector('.vc-report');
    const firsts = [...r.querySelectorAll('.vc-report__page')].slice(1).map((pg) => pg.querySelector('h1, h2, h3, h4, h5, h6')?.tagName);
    const lk = (el) => { const s = getComputedStyle(el); return [s.fontSize, s.fontWeight, s.color, s.backgroundColor].join(' '); };
    return {
      title: lk(r.querySelector('.vc-report__title')),
      tag: lk(r.querySelector('.vc-tag--feature')),
      icon: lk(r.querySelector('.vc-report__brand .vc-icon')),
      table: lk(r.querySelector('.vc-table th')),
      'page heading': lk(r.querySelectorAll('.vc-report__page')[1].firstElementChild),
      headings: `${document.querySelectorAll('h1').length} ${document.querySelector('h1')?.classList.contains('vc-report__title')} ${[...new Set(firsts)].join(' ')}`,
    };
  });
  return { p, look };
}
const opened = await openFile(file);
if (asked.length) failures.push(`the file asked for ${asked.length} thing(s), such as ${asked[0]}`);
for (const [part, value] of Object.entries(made.look)) {
  if (opened.look[part] !== value) failures.push(`the file's ${part} looks different: ${opened.look[part]} instead of ${value}`);
}
if (opened.look.headings !== '1 true H2') failures.push(`in the file the title is not the one h1 with every page opening on an h2: ${opened.look.headings}`);
// A file has no script: only a browser that answers @supports at-rule() keeps its fixed footer out. And it
// holds the margin boxes only where the browser that made it writes a page rule's margin rules out; where it
// can't, the file prints its fixed footer on every page instead.
const asks = await opened.p.evaluate(() => CSS.supports('at-rule(@bottom-left)'));
const filePdf = await opened.p.pdf({ preferCSSPageSize: true, printBackground: true });
const boxes = /@bottom-right/.test(file);
const filePrint = boxes ? footerOf(filePdf, { fixed: asks ? fixed : '' }) : { pages: pdfPageTexts(filePdf).length, problems: [] };
landscape(filePdf, 'the file, printed: ');
if (!boxes) pdfPageTexts(filePdf).map(squeeze).forEach((text, i, all) => { if (!text.includes(squeeze(fixed))) filePrint.problems.push(`page ${i + 1} of ${all.length} has no footer: the file holds no margin boxes, and its fixed footer did not print`); });
failures.push(...filePrint.problems.map((p) => `the file, printed: ${p}`));
const control = await openFile(`<!DOCTYPE html><html lang="en-GB"><body>${made.bareMarkup}</body></html>`);
if (Object.entries(made.look).every(([part, value]) => control.look[part] === value)) failures.push('self-test: the bare markup without the file\'s styles passed the look test');

await browser.close();
server.close();

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(`Printed the example on ${plain.pages} pages with the footer and "page i of n" on each, once more with the notice on each${atRule ? ' and once without @supports at-rule()' : ''}, never with the fixed footer beside it, and the file of its own (${kb} KB) on ${filePrint.pages} pages with its footer ${boxes ? 'in the margin boxes' : 'fixed, since this browser writes no margin rules out'}: it asked for nothing, made the title its one h1 and kept the look of the title, a page heading, the AI tag, the brand's icon and the table. Every page printed on A4 landscape, as a deck. Light sheets on the dark page in the dark theme, and in print the light scheme, so the margins print white; the print copy stays hidden on screen and leaves no trace.`);
console.log('REPORT PRINT OK');
