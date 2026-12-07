#!/usr/bin/env node
// The icon rule (Plan, Task 8): the 86 icons in src/icons are drawn with a ruler on a 24 px grid, with one
// stroke of 1.6, flat ends and mitred corners; straight segments only (nothing round, decision D4), every
// point on the half-pixel grid inside the live area 2–22, solid marks closed and in currentColor, and no
// hexagon (decision D3). square, grid and globe replace 1.x's hexagon, honeycomb and globe-hex. The sprite
// (dist/vici-icons.svg) and the stylesheet (dist/vici.css) carry the same set, and every glyph the build
// draws into the stylesheet (the select's chevron) uses the same stroke, ends and corners. A self-test
// first proves the rules catch planted mistakes and pass clean drawings.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, listFiles, read } from './lib/files.mjs';
import { ICON, ICON_ATTR_STRING, ICON_COUNT, RENAMED_ICONS, iconProblems, iconSetProblems, spriteProblems, stylesheetIconProblems } from './lib/icons.mjs';

// ------------------------------------------------------------------ self-test
const svg = (body, root = ICON_ATTR_STRING) => `<svg xmlns="http://www.w3.org/2000/svg" ${root}>\n  ${body}\n</svg>`;
const planted = [
  ['a circle', svg('<circle cx="12" cy="12" r="8"/>')],
  ['an arc', svg('<path d="M4 12 A8 8 0 0 1 20 12"/>')],
  ['a curve', svg('<path d="M4 12 C4 6 20 6 20 12"/>')],
  ['a relative curve', svg('<path d="M4 12 q8 -8 16 0"/>')],
  ['the 1.x hexagon', svg('<path d="M21 12 L16.5 19.79 L7.5 19.79 L3 12 L7.5 4.21 L16.5 4.21 Z"/>')],
  ['a hexagon on the grid', svg('<path d="M20 12 L16 19 H8 L4 12 L8 5 H16 Z"/>')],
  ['a hexagon drawn without Z', svg('<path d="M20 12 L16 19 H8 L4 12 L8 5 H16 L20 12"/>')],
  ['a point off the grid', svg('<path d="M4.25 12 H19"/>')],
  ['a point outside the live area', svg('<path d="M1 12 H23"/>')],
  ['the 1.x stroke', svg('<path d="M5 12 H19"/>', ICON_ATTR_STRING.replace('"1.6"', '"1.75"'))],
  ['round ends', svg('<path d="M5 12 H19"/>', ICON_ATTR_STRING.replace('"butt"', '"round"'))],
  ['round corners', svg('<path d="M5 12 H19"/>', ICON_ATTR_STRING.replace('"miter"', '"round"'))],
  ['a stroke of its own', svg('<path d="M5 12 H19" stroke-width="2"/>')],
  ['an open solid mark', svg('<path d="M11 11 H13 V13" fill="currentColor" stroke="none"/>')],
  ['a solid mark with a stroke', svg('<path d="M11 11 H13 V13 H11 Z" fill="currentColor"/>')],
  ['a rectangle element', svg('<rect x="3" y="3" width="18" height="18"/>')],
  ['a foreign colour', svg('<path d="M5 12 H19" stroke="#c77d74"/>')],
];
const clean = [
  ['a square', svg('<path d="M3 3 H21 V21 H3 Z"/>')],
  ['a tick and a dot', svg('<path d="M4.5 12.5 L9.5 17.5 L19.5 7.5"/>\n  <path d="M11 16 H13 V18 H11 Z" fill="currentColor" stroke="none"/>')],
  ['a box in oblique view', svg('<path d="M4 8 H16 V20 H4 Z M4 8 L8 4 H20 L16 8 M16 20 L20 16 V4"/>')],
  ['an eye of 45° lines', svg('<path d="M2.5 12 L7 7.5 H17 L21.5 12 L17 16.5 H7 Z"/>')],
  ['relative segments', svg('<path d="m3 3 h18 v18 h-18 z"/>')],
];
const misses = planted.filter(([, s]) => !iconProblems('planted', s).length).map(([what]) => what);
const flagged = clean.map(([what, s]) => [what, iconProblems('clean', s)]).filter(([, p]) => p.length);
const setMisses = [
  ['85 icons', iconSetProblems(Array.from({ length: ICON_COUNT - 1 }, (_, i) => `i${i}`).concat(Object.values(RENAMED_ICONS)).slice(0, ICON_COUNT - 1))],
  ['a 1.x name', iconSetProblems(Array.from({ length: ICON_COUNT - 3 }, (_, i) => `i${i}`).concat(['hexagon', 'grid', 'globe']))],
].filter(([, p]) => !p.length).map(([what]) => what);
const spriteMiss = !spriteProblems('<svg><symbol id="vc-a" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12 H19"/></symbol></svg>', ['a', 'b']).length;
const cssMiss = !stylesheetIconProblems(":root { --vc-svg-hexagon: url(\"data:image/svg+xml,<svg stroke-width='2' stroke-linecap='round'>\"); } .vc-icon--hexagon { }", ['square']).length;
if (misses.length || flagged.length || setMisses.length || spriteMiss || cssMiss) {
  for (const m of misses) console.error(`self-test failed: the rules passed ${m}`);
  for (const [what, p] of flagged) console.error(`self-test failed: the rules flagged ${what}: ${p[0]}`);
  for (const m of setMisses) console.error(`self-test failed: the set check passed ${m}`);
  if (spriteMiss) console.error('self-test failed: the sprite check passed a symbol with the 1.x stroke and a missing icon');
  if (cssMiss) console.error('self-test failed: the stylesheet check passed a 1.x icon name and a round glyph');
  process.exit(1);
}
const selfTests = planted.length + clean.length + 4;

// ------------------------------------------------------------------ the set
const failures = [];
const files = listFiles('src/icons', (f) => f.endsWith('.svg')).sort();
const names = files.map((f) => f.split('/').pop().slice(0, -4));
failures.push(...iconSetProblems(names));
for (const f of files) failures.push(...iconProblems(f.split('/').pop().slice(0, -4), read(f)));

const decode = (s) => { try { return decodeURIComponent(s.replace(/%(?![0-9a-f]{2})/gi, '%25')); } catch { return s; } };
for (const f of ['dist/vici-icons.svg', 'dist/vici.css']) if (!existsSync(join(ROOT, f))) failures.push(`${f} is missing: run node scripts/build.mjs`);
if (existsSync(join(ROOT, 'dist/vici-icons.svg'))) failures.push(...spriteProblems(read('dist/vici-icons.svg'), names));
if (existsSync(join(ROOT, 'dist/vici.css'))) failures.push(...stylesheetIconProblems(decode(read('dist/vici.css')), names));

if (failures.length) {
  console.error(failures.slice(0, 80).map((f) => '✗ ' + f).join('\n'));
  if (failures.length > 80) console.error(`…and ${failures.length - 80} more`);
  console.error(`\n${failures.length} icon-rule violation(s)`);
  process.exit(1);
}
console.log(`Self-test: ${selfTests} planted and clean samples judged right.`);
console.log(`${names.length} icons on a ${ICON.size} px grid with one ${ICON.stroke} stroke, flat ends (${ICON.linecap}) and mitred corners (${ICON.linejoin}): straight segments only, every point on the half-pixel grid inside ${ICON.live.join('–')}, no hexagon; ${Object.values(RENAMED_ICONS).join(', ')} replace ${Object.keys(RENAMED_ICONS).join(', ')}.`);
console.log('The sprite and the stylesheet carry the same set, and every glyph the build draws uses the same stroke.');
console.log('ICONS OK');
