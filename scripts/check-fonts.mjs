#!/usr/bin/env node
// Typography: only the three OFL families of the Exhibit world (Source Serif 4, Source Sans 3, Source Code Pro),
// self-hosted as real WOFF2 files with their licences, each with a latin and a latin-ext face so German and other
// Latin-script names render in the face, and no font requested from a third-party host anywhere.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, listFiles, read, sitePages } from './lib/files.mjs';

const failures = [];
const FAMILIES = {
  'Source Serif 4': 'assets/fonts/OFL-SourceSerif4.txt',
  'Source Sans 3': 'assets/fonts/OFL-SourceSans3.txt',
  'Source Code Pro': 'assets/fonts/OFL-SourceCodePro.txt',
};
// The faces each family must have: a style, and the subsets every style needs.
const STYLES = { 'Source Serif 4': ['normal'], 'Source Sans 3': ['normal', 'italic'], 'Source Code Pro': ['normal'] };
const squash = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

const css = read('dist/vici.css');
const faces = [...css.matchAll(/@font-face\s*\{([^}]*)\}/g)].map((m) => m[1]);
if (faces.length < 3) failures.push(`expected @font-face rules for three families, found ${faces.length}`);
const seen = new Map(); // family -> Set of "style subset"
for (const face of faces) {
  const family = (face.match(/font-family:\s*'([^']+)'/) || [])[1];
  if (!FAMILIES[family]) { failures.push(`unexpected font family in @font-face: ${family}`); continue; }
  const style = (face.match(/font-style:\s*(\w+)/) || [])[1] || 'normal';
  const range = (face.match(/unicode-range:\s*([^;]+)/) || [])[1] || '';
  const subset = /U\+0100/i.test(range) ? 'latin-ext' : /U\+0000-00FF/i.test(range) ? 'latin' : 'other';
  if (!seen.has(family)) seen.set(family, new Set());
  seen.get(family).add(`${style} ${subset}`);
  const urls = [...face.matchAll(/url\('([^']+)'\)/g)].map((m) => m[1]);
  if (!urls.length) failures.push(`${family}: @font-face without a url()`);
  for (const url of urls) {
    if (/^(https?:)?\/\//.test(url)) { failures.push(`${family}: remote font source ${url}`); continue; }
    const file = join(ROOT, 'dist', url);
    if (!existsSync(file)) { failures.push(`${family}: missing file ${url}`); continue; }
    const magic = readFileSync(file).subarray(0, 4).toString('latin1');
    if (magic !== 'wOF2') failures.push(`${family}: ${url} is not a WOFF2 file`);
  }
}
for (const [family, licence] of Object.entries(FAMILIES)) {
  const got = seen.get(family);
  if (!got) { failures.push(`no @font-face for ${family}`); continue; }
  for (const style of STYLES[family]) for (const subset of ['latin', 'latin-ext']) {
    if (!got.has(`${style} ${subset}`)) failures.push(`${family}: no ${style} face for the ${subset} subset`);
  }
  if (!existsSync(join(ROOT, licence))) failures.push(`missing licence file ${licence}`);
  else {
    const text = read(licence);
    if (!/SIL Open Font License/.test(text)) failures.push(`${licence} is not the SIL Open Font License`);
    if (!squash(text).includes(squash(family))) failures.push(`${licence} does not name ${family}`);
  }
}

// The token stacks lead with the bundled families.
const tokens = JSON.parse(read('src/tokens/tokens.json'));
const fam = tokens.font.family;
if (fam.display.$value[0] !== 'Source Serif 4') failures.push('font.family.display must start with Source Serif 4');
if (fam.text.$value[0] !== 'Source Sans 3') failures.push('font.family.text must start with Source Sans 3');
if (fam.mono.$value[0] !== 'Source Code Pro') failures.push('font.family.mono must start with Source Code Pro');

// No third-party font hosts anywhere.
const THIRD_PARTY = /(fonts\.googleapis\.com|fonts\.gstatic\.com|use\.typekit\.net|fonts\.bunny\.net|fast\.fonts\.net|use\.fontawesome\.com)/i;
const files = [...sitePages(), ...listFiles('dist', (f) => /\.(css|js)$/.test(f)), ...listFiles('src', (f) => /\.(css|html|js)$/.test(f)), ...listFiles('assets/docs')];
for (const f of files) {
  const m = read(f).match(THIRD_PARTY);
  if (m) failures.push(`${f} references a third-party font host: ${m[0]}`);
}

if (failures.length) {
  console.error(failures.map((f) => '✗ ' + f).join('\n'));
  process.exit(1);
}
console.log(`${faces.length} @font-face rules, all self-hosted WOFF2 files: ${[...seen.keys()].join(', ')} (SIL OFL 1.1), each with latin and latin-ext faces.`);
console.log(`${files.length} files contain no third-party font requests.`);
console.log('FONTS OK');
