// Renders every card preview as the type's preview frame would (tokens.css compiled from tokens.json, then
// bundle.css, data-theme on <html>), in light and dark at 880 px (the cover at 960): console errors, failed requests,
// sideways overflow and the height, which goes into the marker. Writes shots/ and out/render.json.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { loadPlaywright } from './lib/playwright.mjs';
const { chromium } = loadPlaywright();
const repo = process.argv[2];
const only = process.argv[3];
const OUT = resolve('out/project');
const tokens = JSON.parse(readFileSync(join(OUT, 'tokens.json'), 'utf8'));
const uploads = JSON.parse(readFileSync('out/uploads.json', 'utf8'));

// tokens.css, laid out as the type's format.md describes its compiled form
const v = (x) => x.replace(/^\{(.+)\}$/, 'var(--$1)');
const first = tokens.color.themes[0].id;
let tcss = `/* Vici - compiled for the local render check */\n:root, [data-theme="${first}"] {\n`;
for (const t of tokens.color.tokens) tcss += `  --${t.name}: ${v(typeof t.value === 'string' ? t.value : t.value[first])};\n`;
for (const t of tokens.shadow.tokens) tcss += `  --${t.name}: ${t.value[first]};\n`;
tcss += '}\n';
for (const th of tokens.color.themes.slice(1)) {
  tcss += `[data-theme="${th.id}"] {\n`;
  for (const t of tokens.color.tokens) if (typeof t.value === 'object' && t.value[th.id]) tcss += `  --${t.name}: ${v(t.value[th.id])};\n`;
  for (const t of tokens.shadow.tokens) tcss += `  --${t.name}: ${t.value[th.id]};\n`;
  tcss += '}\n';
}
tcss += ':root {\n';
for (const fam of ['spacing', 'radius', ...Object.keys(tokens).filter((k) => tokens[k]?.tokens && !['color', 'spacing', 'radius', 'shadow'].includes(k))]) for (const t of tokens[fam].tokens) tcss += `  --${t.name}: ${t.value};\n`;
for (const [k, s] of Object.entries(tokens.type.families)) tcss += `  --font-${k}: ${s};\n`;
tcss += '}\n';
// the page also compiles a class per type style, and every preview gets it: a preview class of the same name is styled by it
for (const g of tokens.type.groups) for (const s of g.styles) {
  const decl = [`font-family: var(--font-${s.family || g.family})`, `font-size: ${s.fontSize}`];
  if (s.lineHeight !== undefined) decl.push(`line-height: ${s.lineHeight}`);
  if (s.fontWeight !== undefined) decl.push(`font-weight: ${s.fontWeight}`);
  if (s.letterSpacing !== undefined) decl.push(`letter-spacing: ${s.letterSpacing}`);
  if (s.fontStyle !== undefined) decl.push(`font-style: ${s.fontStyle}`);
  tcss += `.${s.name} { ${decl.join('; ')}; }\n`;
}
for (const f of tokens.type.fonts) tcss += `@font-face { font-family: "${f.family}"; src: url("${pathToFileURL(join(OUT, f.file)).href}") format("woff2"); font-weight: ${f.weight}; font-style: ${f.style}; unicode-range: ${f.unicodeRange}; }\n`;
mkdirSync('out/check', { recursive: true });
writeFileSync('out/check/tokens.css', tcss);

const assetUrl = (key) => { const u = uploads.find((x) => `${x.group}/${x.name}` === key); if (!u) throw new Error(`no upload ${key}`); return pathToFileURL(join(repo, u.from)).href; };
const browser = await chromium.launch();
const results = {};
mkdirSync('shots', { recursive: true });
const cards = readdirSync(join(OUT, 'components')).filter((c) => !c.includes('.') && (!only || only.split(',').includes(c)));
for (const card of cards) {
  let html;
  try { html = readFileSync(join(OUT, 'components', card, 'preview.html'), 'utf8'); } catch { continue; }
  const test = html.replace(/\{\{asset:([^}]+)\}\}/g, (a, k) => assetUrl(k))
    .replace('<head>', `<head>\n<link rel="stylesheet" href="${pathToFileURL(resolve('out/check/tokens.css')).href}">\n<link rel="stylesheet" href="${pathToFileURL(join(OUT, 'components/bundle.css')).href}">`);
  const r = { errors: [], failed: [], overflow: {}, height: {} };
  const width = card === 'Cover' ? 960 : 880; // the page lays the cover out at 960 and scales it down; cards fill the row
  for (const theme of ['light', 'dark']) {
    const file = resolve(`out/check/${card}-${theme}.html`);
    writeFileSync(file, test.replace(/<html lang="([^"]+)">/, `<html lang="$1" data-theme="${theme}">`));
    const page = await browser.newPage({ viewport: { width, height: 600 } });
    page.on('console', (m) => { if (m.type() === 'error') r.errors.push(`${theme}: ${m.text()}`); });
    page.on('pageerror', (e) => r.errors.push(`${theme}: ${e.message}`));
    page.on('requestfailed', (q) => r.failed.push(`${theme}: ${q.url().slice(-60)}`));
    await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(120);
    const m = await page.evaluate(() => ({ h: Math.ceil(Math.max(...[...document.querySelectorAll('body *')].map((e) => e.getBoundingClientRect().bottom + scrollY), 40)), w: document.documentElement.scrollWidth, fonts: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family) }));
    r.height[theme] = m.h; r.overflow[theme] = m.w > width ? m.w : 0; r.fonts = [...new Set(m.fonts)];
    await page.screenshot({ path: `shots/${card}-${theme}.png`, fullPage: true });
    await page.close();
  }
  results[card] = r;
}
await browser.close();
writeFileSync('out/render.json', JSON.stringify(results, null, 1));
for (const [c, r] of Object.entries(results)) {
  const bad = [r.errors.length && `${r.errors.length} errors`, r.failed.length && `${r.failed.length} failed`, (r.overflow.light || r.overflow.dark) && `overflow ${r.overflow.light}/${r.overflow.dark}`].filter(Boolean);
  console.log(`${c.padEnd(18)} h=${r.height.light}/${r.height.dark} fonts=${(r.fonts || []).length} ${bad.join(', ')}`);
}
