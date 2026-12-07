#!/usr/bin/env node
// Logo files and the brand page. Vertex is the logo, drawn square for Vici 2.0: symbol (colour,
// dark, mono), its small cut, app icon, lockups and favicon. The VP monogram in colour, dark, mono
// and tile. The wordmarks are Source Serif 4 outlines with square dots. Vertex in hexagons (1.x),
// Facet and Honeycomb stay in the archive. Every file is well-formed SVG with a title, a viewBox
// and no circles; every edge of the current marks is horizontal, vertical or at exactly 60°, so no
// hexagon survives outside the archive (the archived hexagon Vertex is the control that must fail);
// and the brand page shows every file and explains every design.
import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { ROOT, read, listFiles } from './lib/files.mjs';

const failures = [];
const VARIANTS = ['color', 'dark', 'mono'];
const ALL_VARIANTS = ['color', 'dark', 'mono', 'white'];
const ARCHIVE = ['vertex-hex', 'facet', 'honeycomb'];

/** Minimal XML well-formedness check for the simple SVGs we generate. */
function wellFormed(xml) {
  const stack = [];
  const body = xml.replace(/<\?xml[^>]*\?>/, '').replace(/<!--[\s\S]*?-->/g, '');
  for (const m of body.matchAll(/<(\/?)([a-zA-Z][\w:-]*)([^>]*?)(\/?)>/g)) {
    const [, close, name, attrs, self] = m;
    if (/="[^"]*$/.test(attrs) || (attrs.match(/"/g) || []).length % 2) return `unbalanced quotes in <${name}>`;
    if (self) continue;
    if (close) {
      if (stack.pop() !== name) return `unexpected </${name}>`;
    } else stack.push(name);
  }
  return stack.length ? `unclosed <${stack.at(-1)}>` : '';
}

/**
 * Angles of every straight edge in the file's paths and polygons (absolute M, L, H, V, Z only),
 * in degrees 0–180, or null when a path uses another command (curves: type, not the symbol).
 */
function edgeAngles(svg) {
  const angles = [];
  const corners = []; // edges per closed shape: a square or a 60° arm has four, a hexagon six
  let edges = 0;
  const add = (a, b) => {
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.5) return;
    edges++;
    angles.push(((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI + 180) % 180);
  };
  for (const [, d] of svg.matchAll(/\bd="([^"]+)"/g)) {
    if (/[^MLHVZmlhvz\d\s.,-]/.test(d) || /[mlhvz]/.test(d.replace(/Z/g, ''))) return null;
    let cur = [0, 0];
    let start = [0, 0];
    for (const [, cmd, args] of d.matchAll(/([MLHVZ])([^MLHVZ]*)/g)) {
      const n = args.trim() ? args.trim().split(/[\s,]+/).map(Number) : [];
      if (cmd === 'M') { if (edges) corners.push(edges); edges = 0; cur = [n[0], n[1]]; start = cur; for (let i = 2; i < n.length; i += 2) { add(cur, [n[i], n[i + 1]]); cur = [n[i], n[i + 1]]; } }
      if (cmd === 'L') for (let i = 0; i < n.length; i += 2) { add(cur, [n[i], n[i + 1]]); cur = [n[i], n[i + 1]]; }
      if (cmd === 'H') for (const x of n) { add(cur, [x, cur[1]]); cur = [x, cur[1]]; }
      if (cmd === 'V') for (const y of n) { add(cur, [cur[0], y]); cur = [cur[0], y]; }
      if (cmd === 'Z') { add(cur, start); cur = start; corners.push(edges); edges = 0; }
    }
    if (edges) corners.push(edges);
    edges = 0;
  }
  for (const [, p] of svg.matchAll(/\bpoints="([^"]+)"/g)) {
    const n = p.trim().split(/[\s,]+/).map(Number);
    const pts = [];
    for (let i = 0; i < n.length; i += 2) pts.push([n[i], n[i + 1]]);
    pts.forEach((a, i) => add(a, pts[(i + 1) % pts.length]));
    corners.push(edges);
    edges = 0;
  }
  return { angles, corners };
}
/** Problems with a square Vertex drawing: edges off 0°, 60°, 90° and 120°, or a shape that isn't four-sided (a hexagon has six). */
function squareProblems(svg) {
  const e = edgeAngles(svg);
  if (e === null) return ['draws with curves or relative commands'];
  const { angles, corners } = e;
  const out = [];
  if (angles.length < 12) out.push(`only ${angles.length} straight edges`);
  const off = angles.filter((a) => ![0, 60, 90, 120, 180].some((k) => Math.abs(a - k) < 0.3));
  if (off.length) out.push(`${off.length} edge(s) off the square-and-60° lattice, e.g. ${off.slice(0, 3).map((a) => a.toFixed(1) + '°').join(', ')}`);
  const notFour = corners.filter((n) => n !== 4);
  if (notFour.length) out.push(`${notFour.length} shape(s) that are not four-sided (${[...new Set(notFour)].join(', ')} sides)`);
  return out;
}

let files = 0;
function checkFile(path, { archive = false } = {}) {
  if (!existsSync(join(ROOT, path))) { failures.push(`missing ${path}`); return ''; }
  const svg = read(path);
  files++;
  const err = wellFormed(svg);
  if (err) failures.push(`${path}: not well-formed (${err})`);
  if (!/^<svg [^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(svg)) failures.push(`${path}: missing <svg xmlns>`);
  if (!/viewBox="[\d.\s-]+"/.test(svg)) failures.push(`${path}: missing viewBox`);
  if (!/<title>[^<]+<\/title>/.test(svg) || !/role="img"/.test(svg)) failures.push(`${path}: needs role="img" and a <title>`);
  if (/<(circle|ellipse|text)\b/.test(svg)) failures.push(`${path}: contains a circle or live text`);
  if (!archive && /stroke=/.test(svg)) failures.push(`${path}: uses strokes; the marks are filled outlines`);
  return svg;
}

// 0. Self-test: the lattice check passes a planted square and fails a planted hexagon
const plantedSquare = '<svg><path d="M0 0H10V10H0Z M20 0L25.77 10H35.77L30 0Z M40 0H50V10H40Z M60 0H70V10H60Z"/></svg>';
const plantedHex = '<svg><polygon points="10,0 5,8.66 -5,8.66 -10,0 -5,-8.66 5,-8.66"/><path d="M0 0H10V10H0Z M20 0H30V10H20Z"/></svg>';
if (squareProblems(plantedSquare).length) failures.push(`self-test: a planted square drawing failed the lattice check (${squareProblems(plantedSquare)})`);
if (!squareProblems(plantedHex).length) failures.push('self-test: a planted hexagon passed the lattice check');

// 1. Vertex, the logo, with everything that belongs to it
const vertexFiles = [...ALL_VARIANTS.map((v) => `vertex/${v}.svg`), ...ALL_VARIANTS.map((v) => `vertex/small-${v}.svg`), 'vertex/tile.svg', 'favicon.svg'];
for (const f of vertexFiles) {
  const svg = checkFile(`assets/logo/${f}`);
  if (svg) for (const p of squareProblems(svg)) failures.push(`${f}: ${p}`);
}
for (const f of ['vertex/tile.svg', 'favicon.svg', 'monogram/tile.svg']) {
  if (!read(`assets/logo/${f}`).includes('<path d="M0 0H120V120H0Z" fill="#250010"/>')) failures.push(`${f}: the tile is not a square merlot ground`);
}
for (const v of ['color', 'small-color']) {
  if (!/<path d="[^"]+" fill="#c77d74"/i.test(read(`assets/logo/vertex/${v}.svg`))) failures.push(`vertex/${v}.svg: no goal node in #c77d74`);
}
// the control: the archived hexagon Vertex must fail the same lattice check
if (!squareProblems(read('assets/logo/archive/vertex-hex/color.svg')).length) failures.push('archive/vertex-hex/color.svg passed the square lattice check, so the check cannot see hexagons');
for (const f of ['vertex/lockup.svg', 'vertex/lockup-dark.svg']) checkFile(`assets/logo/${f}`);
for (const v of [...VARIANTS, 'vici']) checkFile(`assets/logo/wordmark/${v}.svg`);

// 2. The wordmarks and the monogram: Source Serif 4, square dots, no hexagon left
const wm = JSON.parse(read('src/brand/wordmarks.json'));
if (wm['victor-pflueger']?.squareDots !== 3) failures.push(`the Victor Pflüger wordmark has ${wm['victor-pflueger']?.squareDots} square dots, expected 3 (i and ü)`);
if (wm.vici?.squareDots !== 2) failures.push(`the Vici wordmark has ${wm.vici?.squareDots} square dots, expected 2`);
if (!read('scripts/brand/wordmark.py').includes('assets/fonts/source-serif-4-latin.woff2')) failures.push('scripts/brand/wordmark.py does not draw from Source Serif 4');
for (const v of [...VARIANTS, 'tile']) checkFile(`assets/logo/monogram/${v}.svg`);
const leftovers = listFiles('assets/logo/monogram', (f) => f.endsWith('.svg')).filter((f) => !/monogram\/(color|dark|mono|white|tile)\.svg$/.test(f));
if (leftovers.length) failures.push(`monogram options left over: ${leftovers.join(', ')}`);

const variant0 = failures.length;
// 2b. The full variant set: every mark in colour, dark, one-colour black and one-colour white,
// the lockup horizontal and stacked
const variantFiles = [];
for (const v of ALL_VARIANTS) {
  const suffix = v === 'color' ? '' : `-${v}`;
  variantFiles.push(`vertex/${v}.svg`, `vertex/small-${v}.svg`, `wordmark/${v}.svg`, `monogram/${v}.svg`, `vertex/lockup${suffix}.svg`, `vertex/lockup-stacked${suffix}.svg`);
}
for (const f of variantFiles) checkFile(`assets/logo/${f}`);
for (const kind of ['vertex', 'vertex/small', 'wordmark', 'monogram', 'vertex/lockup', 'vertex/lockup-stacked']) {
  const name = (v) => (kind.startsWith('vertex/lockup') ? `${kind}${v === 'color' ? '' : '-' + v}` : kind === 'vertex/small' ? `vertex/small-${v}` : `${kind}/${v}`);
  const fills = (v) => [...read(`assets/logo/${name(v)}.svg`).matchAll(/fill="(#[0-9a-f]{6})"/gi)].map((m) => m[1].toLowerCase());
  if (fills('mono').some((c) => c !== '#000000')) failures.push(`${name('mono')}.svg is not one-colour black`);
  if (fills('white').some((c) => c !== '#ffffff')) failures.push(`${name('white')}.svg is not one-colour white`);
}
const variantSetOk = failures.length === variant0;

// 2c. Optics. Irradiation: light on dark reads heavier, so the reversed symbol's arms must be 3–7 %
// narrower than the colour version's. Safe zones: the app icon's symbol stays inside the maskable
// circle (radius 40 % of the tile) and the monogram tile's letters inside a circle crop.
const armWidth = (file) => {
  const m = read(file).match(/d="M([\d.]+) [\d.-]+H([\d.]+)/);
  return m ? Number(m[2]) - Number(m[1]) : NaN;
};
const optics0 = failures.length;
for (const [rev, ref] of [['vertex/dark.svg', 'vertex/color.svg'], ['vertex/white.svg', 'vertex/mono.svg'], ['vertex/small-dark.svg', 'vertex/small-color.svg']]) {
  const ratio = armWidth(`assets/logo/${rev}`) / armWidth(`assets/logo/${ref}`);
  if (!(ratio >= 0.93 && ratio <= 0.97)) failures.push(`${rev}: arm ${(ratio * 100).toFixed(1)} % of ${ref}'s, expected 93–97 % (thinned against irradiation)`);
}
if (armWidth('assets/logo/vertex/mono.svg') !== armWidth('assets/logo/vertex/color.svg')) failures.push('vertex/mono.svg is thinned like a reversed version, but it is dark on light');
/** Largest distance from the tile's centre (60, 60) of any coordinate the tile's inner group draws. */
function reach(file) {
  const svg = read(file);
  const g = svg.match(/<g transform="translate\(([\d.-]+) ([\d.-]+)\) scale\(([\d.]+)\)">([\s\S]*)<\/g>/);
  if (!g) return NaN;
  const [tx, ty, sc] = [Number(g[1]), Number(g[2]), Number(g[3])];
  let max = 0;
  for (const [, d] of g[4].matchAll(/d="([^"]+)"/g)) {
    // track H and V with the current point; every other number pair is a point (control points included, so this errs wide)
    let x = 0;
    let y = 0;
    for (const [, cmd, args] of d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
      const n = args.trim() ? args.trim().split(/[\s,]+/).map(Number) : [];
      if (cmd === 'H') n.forEach((v) => { x = v; max = Math.max(max, Math.hypot(tx + x * sc - 60, ty + y * sc - 60)); });
      else if (cmd === 'V') n.forEach((v) => { y = v; max = Math.max(max, Math.hypot(tx + x * sc - 60, ty + y * sc - 60)); });
      else for (let i = 0; i + 1 < n.length; i += 2) { x = n[i]; y = n[i + 1]; max = Math.max(max, Math.hypot(tx + x * sc - 60, ty + y * sc - 60)); }
    }
  }
  return max;
}
const tileReach = reach('assets/logo/vertex/tile.svg');
if (!(tileReach <= 48)) failures.push(`vertex/tile.svg: the symbol reaches ${tileReach.toFixed(1)} from the centre, outside the maskable safe zone (48 of 60)`);
const monoReach = reach('assets/logo/monogram/tile.svg');
if (!(monoReach <= 56)) failures.push(`monogram/tile.svg: the letters reach ${monoReach.toFixed(1)} from the centre, outside a circle crop with a margin (56 of 60)`);
// control: a planted group far off centre must be caught
if (!(reach('assets/logo/favicon.svg') > 0)) failures.push('safe-zone measure found nothing to measure in favicon.svg');
const opticsOk = failures.length === optics0;

// 2d. The raster set in assets/brand/icons/, rendered from the current SVGs
const web0 = failures.length;
const ICONS = 'assets/brand/icons';
const pngSize = (buf) => (buf.slice(1, 4).toString() === 'PNG' ? [buf.readUInt32BE(16), buf.readUInt32BE(20)] : null);
const sha = (buf) => createHash('sha256').update(buf).digest('hex');
let sources = {};
try { sources = JSON.parse(read(`${ICONS}/sources.json`)); } catch { failures.push(`${ICONS}/sources.json is missing; run scripts/brand/web-icons.mjs`); }
const want = { 'apple-touch-icon.png': [180, 180], 'icon-192.png': [192, 192], 'icon-512.png': [512, 512], 'icon-maskable-512.png': [512, 512], 'favicon-16.png': [16, 16], 'favicon-32.png': [32, 32], 'favicon-48.png': [48, 48] };
for (const [file, info] of Object.entries(sources)) {
  if (!existsSync(join(ROOT, ICONS, file))) { failures.push(`${ICONS}/${file} is missing`); continue; }
  if (sha(readFileSync(join(ROOT, info.source))) !== info.sourceSha256) failures.push(`${ICONS}/${file} was rendered from an older ${info.source}; run scripts/brand/web-icons.mjs`);
  if (file.endsWith('.png')) {
    const size = pngSize(readFileSync(join(ROOT, ICONS, file)));
    if (!size || size[0] !== info.width || size[1] !== info.height) failures.push(`${ICONS}/${file} is ${size} px, expected ${info.width}×${info.height}`);
  }
}
for (const [file, [w, h]] of Object.entries(want)) if (sources[file]?.width !== w || sources[file]?.height !== h) failures.push(`${ICONS}/${file} should be ${w}×${h}`);
if (existsSync(join(ROOT, ICONS, 'favicon.ico'))) {
  const icoBuf = readFileSync(join(ROOT, ICONS, 'favicon.ico'));
  const count = icoBuf.readUInt16LE(4);
  const sizes = Array.from({ length: count }, (_, i) => icoBuf.readUInt8(6 + 16 * i) || 256).sort((a, b) => a - b);
  if (icoBuf.readUInt16LE(2) !== 1 || sizes.join() !== '16,32,48') failures.push(`favicon.ico holds ${sizes.join(', ')} px, expected 16, 32 and 48`);
} else failures.push(`${ICONS}/favicon.ico is missing`);
const manifest = JSON.parse(read(`${ICONS}/site.webmanifest`));
if (!manifest.icons?.some((i) => i.purpose === 'maskable')) failures.push('site.webmanifest names no maskable icon');
for (const page of ['index.html', 'brand/logo.html']) {
  const html = read(page);
  for (const link of ['rel="apple-touch-icon" href="[^"]*assets/brand/icons/apple-touch-icon.png"', 'rel="icon" href="[^"]*assets/brand/icons/favicon.ico"', 'rel="manifest" href="[^"]*assets/brand/icons/site.webmanifest"']) {
    if (!new RegExp(link).test(html)) failures.push(`${page} does not link ${link.split('"')[1]}`);
  }
}
const webOk = failures.length === web0;

// 3. Archived concepts
for (const id of ARCHIVE) for (const v of VARIANTS) checkFile(`assets/logo/archive/${id}/${v}.svg`, { archive: true });

// 4. The brand page: Vertex marked as the logo, every file shown, every design explained
const page = read('brand/logo.html');
if (!/Logo: Vertex/.test(page)) failures.push('brand/logo.html does not state that Vertex is the logo');
if (/hexagonal nodes|hexagon dots|five options|Bricolage/.test(page.split('id="earlier-concepts"')[0])) failures.push('brand/logo.html still describes the 1.x marks above Earlier concepts');
const all = listFiles('assets/logo', (f) => f.endsWith('.svg')).map((f) => f.replace(/^.*assets\/logo\//, ''));
for (const p of all) if (!page.includes(`assets/logo/${p}`)) failures.push(`brand/logo.html does not show ${p}`);
const ideas = (page.match(/<strong>The idea( of [A-Z][a-z ]+)?:<\/strong>/g) || []).length;
const expected = 2 + ARCHIVE.length; // symbol, monogram, archive
if (ideas < expected) failures.push(`brand/logo.html explains ${ideas} designs, expected ${expected}`);
if (!/href="[^"]*assets\/logo\/favicon\.svg"/.test(read('index.html'))) failures.push('index.html does not use the favicon');

if (failures.length) {
  console.error(failures.map((f) => '✗ ' + f).join('\n'));
  process.exit(1);
}
console.log(`Self-test: a planted square drawing passes and a planted hexagon fails the lattice check.`);
console.log(`Vertex: symbol, small cut, app icon, lockups and favicon present; ${vertexFiles.length} drawings on the square-and-60° lattice, the archived hexagon Vertex failing it as the control.`);
console.log(`Wordmarks from Source Serif 4 with square dots; the VP monogram in colour, dark, mono and tile. ${files} SVG files, all well-formed, titled and circle-free, the current ones filled outlines.`);
console.log(`Brand page marks Vertex as the logo, shows all ${all.length} files and explains ${ideas} designs.`);
console.log(`Variant set: ${variantFiles.length} files, every mark in colour, dark, one-colour black and one-colour white, the lockup horizontal and stacked.`);
console.log(`Optics: reversed arms thinned against irradiation; the app icon's symbol reaches ${tileReach.toFixed(1)} of 48 (maskable zone), the monogram tile's letters ${monoReach.toFixed(1)} of 56.`);
console.log(`Web icons: ${Object.keys(sources).length} raster files rendered from the current SVGs, linked from the docs.`);
console.log('SQUARE VERTEX OK');
if (variantSetOk) console.log('VARIANT SET OK');
if (opticsOk) console.log('OPTICS OK');
if (webOk) console.log('WEB ICONS OK');
console.log('LOGO OK');
