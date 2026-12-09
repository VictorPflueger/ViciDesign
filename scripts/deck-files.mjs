#!/usr/bin/env node
// The two files a presentation is delivered as (start/presentations.html, Deliver it): one HTML file with Vici
// inside it, and the PDF handout printed from it.
//
//   node scripts/deck-files.mjs <deck.html> [out-dir | --tmp]
//
// npm run check:render runs it on the deck starter with --tmp, which writes into a new temporary folder.
//
// The HTML file inlines what the deck loads from its own folder: each stylesheet with the fonts and images it
// names as data: addresses, each script (a deferred one moves to the end of the body, where defer runs it), the
// favicon and every image. So it opens from a download or an attachment, offline, with no vici/ folder beside it.
// The PDF is that file printed by Chromium in the light theme, one A4 landscape sheet a slide, as the deck's print
// rules lay it out. Both are written to out-dir (the deck's folder unless given), named after the deck:
// deck.html gives deck.single.html and deck.pdf. It ends on FILES OK, and exits 1 when a file the deck links is
// missing or a relative address is left in the HTML file.
import { readFileSync, writeFileSync, existsSync, mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve, basename, extname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';

const [deckArg, outArg] = process.argv.slice(2);
if (!deckArg || !/\.html?$/.test(deckArg)) {
  console.error('Usage: node scripts/deck-files.mjs <deck.html> [out-dir]');
  process.exit(2);
}
const deck = resolve(deckArg);
if (!existsSync(deck)) { console.error(`No such file: ${deckArg}`); process.exit(2); }
const dir = dirname(deck);
const out = outArg === '--tmp' ? mkdtempSync(join(tmpdir(), 'vici-deck-')) : resolve(outArg || dir);
mkdirSync(out, { recursive: true });
const name = basename(deck, extname(deck));
const problems = [];

const MIME = { '.woff2': 'font/woff2', '.woff': 'font/woff', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.ico': 'image/x-icon' };
const local = (ref) => !/^(?:[a-z][a-z0-9+.-]*:|\/\/|#|\/)/i.test(ref);
const dataUrl = (file) => {
  if (!existsSync(file)) { problems.push(`missing: ${file}`); return ''; }
  return `data:${MIME[extname(file).toLowerCase()] || 'application/octet-stream'};base64,${readFileSync(file).toString('base64')}`;
};
// A script's text inside <script>: a "</script" in it, even in a comment, would end the element early.
const scriptText = (s) => s.replace(/<\/script/gi, '<\\/script');

let html = readFileSync(deck, 'utf8');

// Stylesheets: inline each, with the url()s it names read from the stylesheet's own folder.
html = html.replace(/<link\b[^>]*\brel="stylesheet"[^>]*>/g, (tag) => {
  const href = (tag.match(/\bhref="([^"]+)"/) || [])[1];
  if (!href || !local(href)) return tag;
  const file = resolve(dir, href.split(/[?#]/)[0]);
  if (!existsSync(file)) { problems.push(`missing: ${href}`); return tag; }
  const css = readFileSync(file, 'utf8').replace(/url\((['"]?)([^'")]+)\1\)/g, (m, q, ref) => (local(ref) ? `url('${dataUrl(resolve(dirname(file), ref.split(/[?#]/)[0]))}')` : m));
  return `<style>\n${css}\n</style>`;
});

// Scripts: inline each; a deferred one goes to the end of the body, in its order, as defer would run it.
const deferred = [];
html = html.replace(/<script\b([^>]*)\bsrc="([^"]+)"([^>]*)><\/script>\n?/g, (tag, a, src, b) => {
  if (!local(src)) return tag;
  const file = resolve(dir, src.split(/[?#]/)[0]);
  if (!existsSync(file)) { problems.push(`missing: ${src}`); return tag; }
  const code = `<script>\n${scriptText(readFileSync(file, 'utf8'))}\n</script>\n`;
  if (/\bdefer\b/.test(a + b)) { deferred.push(code); return ''; }
  if (/type="module"/.test(a + b)) problems.push(`a module can't be inlined as is: ${src}`);
  return code;
});
const end = html.lastIndexOf('</body>');
html = html.slice(0, end) + deferred.join('') + html.slice(end);

// The favicon and every image.
html = html.replace(/(<link\b[^>]*\brel="icon"[^>]*\bhref=")([^"]+)(")/g, (m, a, ref, b) => (local(ref) ? a + dataUrl(resolve(dir, ref)) + b : m));
html = html.replace(/(<img\b[^>]*\bsrc=")([^"]+)(")/g, (m, a, ref, b) => (local(ref) ? a + dataUrl(resolve(dir, ref)) + b : m));

// Nothing relative may be left but links to the deck's own slides.
const markup = html.replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>/g, '');   // scripts and styles may quote markup in comments
for (const m of markup.matchAll(/\b(?:src|href)="([^"]+)"/g)) if (local(m[1]) && !m[1].startsWith('data:')) problems.push(`left relative: ${m[1]}`);
if (problems.length) { problems.forEach((p) => console.log(`✗ ${p}`)); process.exit(1); }

const single = join(out, `${name}.single.html`);
writeFileSync(single, html);
console.log(`✓ ${single} (${Math.round(html.length / 1024)} kB)`);

// The PDF, printed from the single file in the light theme.
const req = createRequire(import.meta.url);
let playwright = null;
for (const c of ['playwright', process.env.PLAYWRIGHT_MODULE, (() => { try { return join(execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim(), 'playwright'); } catch { return null; } })()].filter(Boolean)) {
  try { playwright = req(c); break; } catch { /* next */ }
}
if (!playwright) { console.error('Playwright is not installed. Run: npm i -D playwright && npx playwright install chromium'); process.exit(2); }
const browser = await playwright.chromium.launch();
const page = await (await browser.newContext({ colorScheme: 'light' })).newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(pathToFileURL(single).href);
await page.evaluate(() => document.fonts.ready);
await page.emulateMedia({ media: 'print' });
const pdf = join(out, `${name}.pdf`);
await page.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true });
const slides = await page.locator('.deck-slide').count();
await browser.close();
if (errors.length) { errors.forEach((e) => console.log(`✗ script error in the single file: ${e}`)); process.exit(1); }
// One sheet a slide: count the PDF's pages in its own page objects.
const sheets = (readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page(?![a-z])/g) || []).length;
if (sheets !== slides) { console.log(`✗ the PDF has ${sheets} sheets for ${slides} slides`); process.exit(1); }
console.log(`✓ ${pdf} (${slides} slides, ${sheets} sheets)`);
console.log('FILES OK');
