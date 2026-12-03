#!/usr/bin/env node
// Verifies the colour system: base colour, ramp completeness, pastel character and
// WCAG 2.2 contrast for every semantic pairing in both themes. Exit 1 on any failure.
import { loadTokens, flatten, resolvedTheme } from './lib/tokens.mjs';
import { contrast, hexToOklch, deltaOk, simulate } from './lib/color.mjs';
import { SEPARATION, DANGER_SUCCESS_LIGHTNESS_GAP } from './lib/separation.mjs';

const tokens = loadTokens();
const flat = flatten(tokens);
const failures = [];
const fail = (msg) => failures.push(msg);
const HEX = /^#[0-9a-f]{6}$/;

// 1. The Exhibit world's fixed colours: merlot #250010 is the ink and the band in both themes; the goal
//    node's rose #c77d74 is merlot 500 and the marker in both themes; the highlighter is merlot 200
//    (#f3cfc9); light paper is white and dark paper is #13060b.
if (flat['color.merlot.950']?.value !== '#250010') fail('color.merlot.950 must be #250010');
if (flat['color.merlot.500']?.value !== '#c77d74') fail("color.merlot.500 must be #c77d74, Vertex's goal node");
if (flat['color.merlot.200']?.value !== '#f3cfc9') fail('color.merlot.200 must be #f3cfc9, the highlighter');
if (flat['color.night.2']?.value !== '#250010') fail('color.night.2 (the dark band) must be #250010');
if (flat['color.night.1']?.value !== '#13060b') fail('color.night.1 (dark paper) must be #13060b');
for (const theme of ['light', 'dark']) {
  const t = resolvedTheme(tokens, theme);
  if (t.marker !== '#c77d74') fail(`${theme}: marker must be #c77d74, found ${t.marker}`);
  if (t.band !== '#250010') fail(`${theme}: band must be #250010, found ${t.band}`);
}
if (resolvedTheme(tokens, 'light').bg !== '#ffffff') fail('light: bg must be white paper (#ffffff)');
if (resolvedTheme(tokens, 'dark').bg !== '#13060b') fail('dark: bg must be dark paper (#13060b)');

// 2. Every chromatic family has the full 50-950 ramp, valid hex, monotonic lightness; the 1.x pastel
//    families are gone (D3).
const STEPS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'];
const FAMILIES = ['merlot', 'red', 'amber', 'green', 'blue'];
for (const fam of ['coral', 'apricot', 'honey', 'sage', 'teal', 'fjord', 'lilac']) {
  if (Object.keys(flat).some((k) => k.startsWith(`color.${fam}.`))) fail(`color.${fam} is a 1.x family that 2.0 removes`);
}
for (const fam of FAMILIES) {
  let prevL = Infinity;
  for (const s of STEPS) {
    const v = flat[`color.${fam}.${s}`]?.value;
    if (!v || !HEX.test(v)) { fail(`color.${fam}.${s} missing or not #rrggbb`); continue; }
    const [L] = hexToOklch(v);
    if (L >= prevL) fail(`color.${fam}.${s} is not darker than the previous step`);
    prevL = L;
  }
}
// 3. Quiet tints: the status families' step 100 (alert grounds) is light (L >= 0.92) and low in chroma
//    (C <= 0.06), so a notice never shouts louder than the exhibit's one point.
for (const fam of ['red', 'amber', 'green', 'blue']) {
  const v = flat[`color.${fam}.100`]?.value;
  if (!v) continue;
  const [L, C] = hexToOklch(v);
  if (L < 0.92 || C > 0.06) fail(`color.${fam}.100 ${v} is not a quiet tint (L=${L.toFixed(3)} C=${C.toFixed(3)})`);
}

// 4. Contrast requirements per theme. [foreground, [backgrounds], minimum ratio]
const TEXT = 4.5;
const UI = 3;
const RULES = [
  ['text', ['bg', 'bg-subtle', 'surface', 'surface-raised', 'surface-hover', 'surface-selected', 'highlight'], 7],
  ['text-muted', ['bg', 'bg-subtle', 'surface', 'surface-raised', 'surface-hover'], TEXT],
  ['text-subtle', ['bg', 'surface', 'surface-raised'], TEXT],
  ['text-link', ['bg', 'bg-subtle', 'surface', 'surface-raised'], TEXT],
  ['text-link-hover', ['bg', 'surface'], TEXT],
  ['text-inverse', ['surface-inverse'], TEXT],
  ['on-accent', ['accent', 'accent-hover', 'accent-pressed'], TEXT],
  ['on-band', ['band', 'band-hover'], 7],
  ['on-band-muted', ['band', 'band-hover'], TEXT],
  ['marker', ['band'], UI],
  ['point', ['bg', 'bg-subtle', 'surface', 'highlight'], TEXT],
  ['data-point', ['bg', 'surface'], UI],
  ['data-rest', ['bg', 'surface'], UI],
  ['accent-text', ['bg', 'surface', 'surface-raised'], TEXT],
  ['accent', ['bg', 'surface'], UI],
  ['border-strong', ['bg', 'surface', 'surface-raised'], UI],
  ['focus', ['bg', 'bg-subtle', 'surface', 'surface-raised'], UI],
  ['chart-axis', ['bg', 'surface'], TEXT],
  ['rating', ['bg', 'surface'], UI],
  ['knob', ['border-strong'], UI],
  ['platform-mark', ['bg', 'bg-subtle', 'surface', 'surface-raised', 'surface-hover'], UI],
];
for (const s of ['info', 'success', 'warning', 'danger', 'neutral']) {
  RULES.push([`${s}-text`, [`${s}-bg`, 'bg', 'surface'], TEXT]);
  RULES.push([`${s}-on-solid`, [`${s}-solid`], TEXT]);
}
for (let i = 1; i <= 6; i++) RULES.push([`data-${i}`, ['surface', 'bg'], UI]);
RULES.push(['seq-7', ['seq-1'], UI]);

let pairs = 0;
let minSeen = Infinity;
for (const theme of ['light', 'dark']) {
  const t = resolvedTheme(tokens, theme);
  for (const [fg, bgs, min] of RULES) {
    for (const bg of bgs) {
      if (!t[fg] || !t[bg]) { fail(`${theme}: missing token ${!t[fg] ? fg : bg}`); continue; }
      const r = contrast(t[fg], t[bg]);
      pairs++;
      minSeen = Math.min(minSeen, r / min);
      if (r + 1e-9 < min) fail(`${theme}: ${fg} ${t[fg]} on ${bg} ${t[bg]} = ${r.toFixed(2)}:1 (needs ${min}:1)`);
    }
  }
}

// 5. Categorical chart colours (data-1..6) stay apart for normal vision and under protan, deutan
//    and tritan simulation (minimum OKLab distance; tritan weighted because it is rarer).
const MIN_DELTA = 0.08;
for (const theme of ['light', 'dark']) {
  const t = resolvedTheme(tokens, theme);
  const series = [1, 2, 3, 4, 5, 6].map((i) => t[`data-${i}`]);
  for (const mode of ['normal', 'protan', 'deutan', 'tritan']) {
    const sim = series.map((c) => (mode === 'normal' ? c : simulate(c, mode)));
    const weight = mode === 'tritan' ? 1.6 : 1;
    for (let i = 0; i < sim.length; i++) {
      for (let j = i + 1; j < sim.length; j++) {
        const d = deltaOk(sim[i], sim[j]) * weight;
        if (d < MIN_DELTA) fail(`${theme}: data-${i + 1} and data-${j + 1} are too close under ${mode} vision (ΔOK ${d.toFixed(3)})`);
      }
    }
  }
}

// 6. Status colours stay apart from the brand and from each other, so an error never reads as
//    brand text, a primary button never reads as a danger fill, and danger and success differ
//    for colour-blind readers too (ΔOK in OKLab; lightness in OKLCH).
let separations = 0;
for (const theme of ['light', 'dark']) {
  const t = resolvedTheme(tokens, theme);
  for (const [a, b, min, cvd] of SEPARATION) {
    const d = deltaOk(t[a], t[b]);
    separations++;
    if (d < min) fail(`${theme}: ${a} ${t[a]} and ${b} ${t[b]} are too close (ΔOK ${d.toFixed(3)}, needs ${min})`);
    if (cvd) for (const mode of ['protan', 'deutan']) {
      const s = deltaOk(simulate(t[a], mode), simulate(t[b], mode));
      if (s < min) fail(`${theme}: ${a} and ${b} are too close under ${mode} vision (ΔOK ${s.toFixed(3)}, needs ${min})`);
    }
  }
  const gap = Math.abs(hexToOklch(t['danger-solid'])[0] - hexToOklch(t['success-solid'])[0]);
  if (gap < DANGER_SUCCESS_LIGHTNESS_GAP) fail(`${theme}: danger-solid and success-solid differ by only ${gap.toFixed(3)} in lightness (needs ${DANGER_SUCCESS_LIGHTNESS_GAP})`);
}

// 7. No dangling custom properties: every var(--vc-…) that the stylesheet or the docs stylesheet reads is
//    declared somewhere in them, so a renamed token can't leave a component without its colour.
//    Today's tree passes this; it guards every rename that follows.
{
  const { readFileSync } = await import('node:fs');
  const { fileURLToPath } = await import('node:url');
  const root = fileURLToPath(new URL('..', import.meta.url));
  const sheets = ['dist/vici.css', 'src/docs/docs.css'].map((f) => readFileSync(root + f, 'utf8')).join('\n');
  const declared = new Set([...sheets.matchAll(/(--vc-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
  // A var() with a fallback (var(--vc-x, 2rem)) is an option the page may set; only a bare var() must resolve.
  const used = new Set([...sheets.matchAll(/var\(\s*(--vc-[a-z0-9-]+)\s*\)/g)].map((m) => m[1]));
  const dangling = [...used].filter((n) => !declared.has(n)).sort();
  for (const n of dangling) fail(`${n} is read with var() but declared nowhere`);
  console.log(`${used.size} custom properties read, all declared.`);
}

if (failures.length) {
  console.error(failures.map((f) => '✗ ' + f).join('\n'));
  console.error(`\n${failures.length} token check(s) failed`);
  process.exit(1);
}
console.log(`${pairs} contrast pairs checked across light and dark; weakest pair has ${(minSeen).toFixed(2)}× its minimum.`);
console.log(`${separations} status separations checked: danger stays apart from the brand, and danger and success stay apart under protan and deutan vision.`);
console.log('TOKENS OK');
