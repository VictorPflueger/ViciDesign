#!/usr/bin/env node
// The form rule: square corners. Fails on any rounded corner, round clip or mask, polygon or hexagon
// geometry, or round SVG primitive, outside the radio dot, the switch thumb and the spinner (decision D4) and
// the ring's orbit (DESIGN.md, Shapes), and on a radius token other than 0 (or round, 50 %). Files still waiting for their restyle may keep their
// 1.x hexagon geometry while they are listed in HEXAGON_PENDING (scripts/lib/shape.mjs). Flat grounds (R19):
// fails on a gradient that blends one colour into another (a hard stop, as the highlighter's band draws it,
// is allowed: decision D5), on a blur filter and on a glow. A self-test first proves the scanner catches
// planted violations and passes clean rules.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, listFiles, read, sitePages } from './lib/files.mjs';
import { shapeProblems, htmlShapeProblems, svgShapeProblems, radiusTokenProblems, stalePending, roundedValue, HEXAGON_PENDING } from './lib/shape.mjs';

// ------------------------------------------------------------------ self-test
const zero = { none: '0px', xs: '0px', md: '0px', round: '50%' };
const planted = [
  ['.a { border-radius: 12px; }', 'src/css/base.css'],
  ['.a { border-radius: 50%; }', 'src/css/base.css'],
  ['.a { border-top-left-radius: 4px; }', 'src/css/base.css'],
  ['.a { border-start-end-radius: 1px; }', 'src/css/base.css'],
  ['.a { border-radius: var(--vc-radius-round); }', 'src/css/base.css'],
  ['.a { --_r: var(--vc-radius-round); }', 'src/css/base.css'],
  ['.a { border-radius: max(4px, 1em); }', 'src/css/base.css'],
  ['@media (min-width: 40em) { @layer x { .deep .a:is(.b, .c) { border-radius: 2px 0 0 0; } } }', 'src/css/base.css'],
  ['.a { clip-path: circle(40%); }', 'src/css/base.css'],
  ['.a { clip-path: inset(0 round 8px); }', 'src/css/base.css'],
  ['.a { mask-image: radial-gradient(circle, #000 60%, transparent 61%); }', 'src/css/base.css'],
  ['.a { clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%); }', 'src/css/base.css'],
  ['.a { clip-path: var(--vc-hex); }', 'src/css/layout.css'],
  ['.a { clip-path: var(--vc-hex); }', 'src/docs/docs.css'],
  ['.a { aspect-ratio: 1.1547; }', 'src/css/utilities.css'],
  ['.vc-radio > input, .vc-button { border-radius: 50%; }', 'src/css/base.css'],
  // the ring's orbit is named alone: a box riding along with it, or a station's square, stays square
  ['.vc-ring__cells::before, .vc-ring__cell { border-radius: 50%; }', 'src/css/components/ring.css'],
  ['.vc-ring__cell::before { border-radius: var(--vc-radius-round); }', 'src/css/components/ring.css'],
  ['.vc-ring .vc-ring__cells::before { border-radius: 50%; }', 'src/css/components/ring.css'],
  // flat grounds (R19)
  ['.a { background: linear-gradient(90deg, var(--vc-bg-subtle) 0%, var(--vc-surface-hover) 45%, var(--vc-bg-subtle) 75%) 0 0 / 200% 100%; }', 'src/css/base.css'],
  ['.a { background: conic-gradient(from 0deg, transparent 0deg, currentColor 320deg); }', 'src/css/base.css'],
  ['.a { background-image: radial-gradient(circle at top, #fff, transparent 70%); }', 'src/css/base.css'],
  ['.a { background: linear-gradient(red, blue); }', 'src/css/base.css'],
  ['.a { background: linear-gradient(to right, red 10%, 40%, blue 60%); }', 'src/css/base.css'],
  ['.a { --_ground: linear-gradient(var(--vc-bg), var(--vc-bg-subtle)); }', 'src/css/base.css'],
  ['.a { backdrop-filter: saturate(1.4) blur(14px); }', 'src/css/base.css'],
  ['.a { filter: blur(2px); }', 'src/css/base.css'],
  ['.a { box-shadow: 0 0 24px var(--vc-accent); }', 'src/css/base.css'],
  ['.a { text-shadow: 0 0 8px #c77d74; }', 'src/css/base.css'],
];
for (const [css, file] of planted) {
  if (!shapeProblems(css, { file, radius: zero }).length) {
    console.error(`self-test failed: the scanner missed a planted violation in ${file}: ${css}`);
    process.exit(1);
  }
}
const plantedHtml = ['<span style="border-radius: 999px">pill</span>', '<svg><circle cx="5" cy="5" r="4"/></svg>', '<svg><rect width="20" height="10" rx="5"/></svg>', '<style>.x { clip-path: ellipse(50% 40%); }</style>'];
for (const html of plantedHtml) {
  if (!htmlShapeProblems(html, { file: 'page.html', radius: zero }).length) {
    console.error(`self-test failed: the scanner missed a planted violation in HTML: ${html}`);
    process.exit(1);
  }
}
if (!svgShapeProblems(".a { background: url(\"data:image/svg+xml,%3Csvg%3E%3Ccircle r='2'/%3E%3C/svg%3E\"); }".replace(/%3C/g, '<').replace(/%3E/g, '>')).length) {
  console.error('self-test failed: the scanner missed a circle in a data URI');
  process.exit(1);
}
if (!radiusTokenProblems({ none: '0px', md: '6px', round: '50%' }).length || !radiusTokenProblems({ none: '0px' }).length) {
  console.error('self-test failed: a rounded radius token or a missing round token passed');
  process.exit(1);
}
const clean = [
  ['.a { border-radius: 0; border-radius: var(--vc-radius-md); border-radius: var(--vc-radius-md) var(--vc-radius-md) 0 0; }', 'src/css/base.css'],
  ['.a { border-radius: calc(var(--vc-radius-md) - 2px); clip-path: inset(50%); border-radius: inherit; }', 'src/css/base.css'],
  ['.vc-radio > input { border-radius: var(--vc-radius-round); }', 'src/css/base.css'],
  [":where(input[type='radio']) { border-radius: 50%; }", 'src/css/base.css'],
  ['.vc-switch::after { border-radius: var(--vc-radius-round); } .vc-spinner { mask-image: radial-gradient(circle, transparent 55%, #000 56%); border-radius: 50%; }', 'src/css/base.css'],
  ['.vc-ring__cells::before { border-radius: var(--vc-radius-round); }', 'src/css/components/ring.css'],
  ['.a { content: "{"; background: url("data:image/svg+xml,%3Csvg%3E%3C/svg%3E"); }', 'src/css/base.css'],
  // hard stops: the highlighter (D5), a slider's fill, a striped track, a conic fill, a rail whose
  // direction is a variable, two stops of one colour, and a mask (it paints nothing)
  ['mark { background-image: linear-gradient(transparent 40%, var(--vc-highlight) 40% 88%, transparent 88%); }', 'src/css/base.css'],
  ['.a { background: linear-gradient(to right, var(--_fill) var(--_stop), var(--_track) var(--_stop)); }', 'src/css/base.css'],
  ['.a { background: repeating-linear-gradient(-60deg, var(--_fill) 0 6px, transparent 6px 12px); }', 'src/css/base.css'],
  ['.a { background: conic-gradient(var(--_fill) calc(clamp(0, var(--value, 0), 100) * 1%), var(--vc-track) 0); }', 'src/css/base.css'],
  ['.a { background: linear-gradient(var(--_rail, to right), var(--vc-text) calc(var(--vc-step-fill, 0) * 100%), var(--vc-border) 0); }', 'src/css/base.css'],
  ['.a { background: linear-gradient(var(--_c), var(--_c)) center / 100% 30% no-repeat; }', 'src/css/base.css'],
  ['.a { mask-image: linear-gradient(to right, #000 80%, transparent); box-shadow: 0 0 0 2px var(--vc-focus), inset 0 0 0 1px red, 0 14px 32px -8px rgb(0 0 0 / 0.2); }', 'src/css/base.css'],
];
for (const [css, file] of clean) {
  const p = shapeProblems(css, { file, radius: zero });
  if (p.length) {
    console.error(`self-test failed: the scanner flagged a legitimate rule: ${p[0]}`);
    process.exit(1);
  }
}
if (roundedValue('calc(var(--vc-radius-md) + 3px)', zero) === null) {
  console.error('self-test failed: calc(0px + 3px) passed as square');
  process.exit(1);
}
const selfTests = planted.length + plantedHtml.length + 4 + clean.length;

// ------------------------------------------------------------------ real files
const failures = [];
const tokens = JSON.parse(read('src/tokens/tokens.json'));
const radius = Object.fromEntries(Object.entries(tokens.radius).filter(([k]) => !k.startsWith('$')).map(([k, v]) => [k, String(v.$value ?? v)]));
failures.push(...radiusTokenProblems(radius));

const cssFiles = [...listFiles('src', (f) => f.endsWith('.css')), ...listFiles('integrations', (f) => f.endsWith('.css'))];
const decode = (s) => { try { return decodeURIComponent(s.replace(/%(?![0-9a-f]{2})/gi, '%25')); } catch { return s; } };
for (const f of cssFiles) {
  const css = read(f);
  failures.push(...shapeProblems(css, { file: f, radius }));
  failures.push(...svgShapeProblems(decode(css), { file: f }));
}
// The built stylesheet adds what the build generates (icons, theme assets) to the sources above.
for (const f of ['dist/vici.css'].filter((x) => existsSync(join(ROOT, x)))) failures.push(...svgShapeProblems(decode(read(f)), { file: f }));
const svgFiles = [...listFiles('src/icons', (f) => f.endsWith('.svg')), ...listFiles('assets/logo', (f) => f.endsWith('.svg')), 'dist/vici-icons.svg'];
for (const f of svgFiles) failures.push(...svgShapeProblems(read(f), { file: f }));
const pages = [...sitePages(), ...listFiles('src/docs', (f) => f.endsWith('.html')), ...listFiles('src/starters', (f) => f.endsWith('.html'))];
for (const f of pages) failures.push(...htmlShapeProblems(read(f), { file: f, radius }));
failures.push(...stalePending(read, (f) => existsSync(join(ROOT, f))));

if (failures.length) {
  console.error(failures.slice(0, 80).map((f) => '✗ ' + f).join('\n'));
  if (failures.length > 80) console.error(`…and ${failures.length - 80} more`);
  console.error(`\n${failures.length} shape-rule violation(s)`);
  process.exit(1);
}
const waiting = Object.keys(HEXAGON_PENDING).length;
console.log(`Self-test: ${selfTests} planted and clean samples judged right.`);
console.log(`Scanned ${cssFiles.length} CSS, ${svgFiles.length} SVG and ${pages.length} HTML files: square corners; round only for the radio dot, the switch thumb, the spinner and the ring's orbit; radius tokens 0.`);
console.log('Flat grounds: no gradient blends one colour into another (hard stops only, as the highlighter draws), no blur filter, no glow.');
console.log(`${waiting} file(s) still carry 1.x hexagon geometry until their restyle (HEXAGON_PENDING).`);
console.log('SHAPE OK');
