#!/usr/bin/env node
// Logo files and the brand page. Vertex is the logo, drawn square for Vici 2.0: symbol (colour,
// dark, mono), its small cut, app icon, lockups and favicon. The VP monogram in colour, dark, mono
// and tile. The wordmarks are Source Serif 4 outlines with square dots. Vertex in hexagons (1.x),
// Facet and Honeycomb stay in the archive. Every file is well-formed SVG with a title, a viewBox
// and no circles; every edge of the current marks is horizontal, vertical or at exactly 60°, so no
// hexagon survives outside the archive (the archived hexagon Vertex is the control that must fail);
// and the brand page shows every file and explains every design.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, read, listFiles } from './lib/files.mjs';

const failures = [];
const VARIANTS = ['color', 'dark', 'mono'];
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
const vertexFiles = [...VARIANTS.map((v) => `vertex/${v}.svg`), ...VARIANTS.map((v) => `vertex/small-${v}.svg`), 'vertex/tile.svg', 'favicon.svg'];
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
const leftovers = listFiles('assets/logo/monogram', (f) => f.endsWith('.svg')).filter((f) => !/monogram\/(color|dark|mono|tile)\.svg$/.test(f));
if (leftovers.length) failures.push(`monogram options left over: ${leftovers.join(', ')}`);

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
console.log('SQUARE VERTEX OK');
console.log('LOGO OK');
