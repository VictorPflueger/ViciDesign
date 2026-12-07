#!/usr/bin/env node
// G14: fonts are self-hosted under licences that allow redistribution. Every @font-face in dist/vici.css
// loads a local WOFF2 file under assets/fonts/ that exists, and every family has a licence file in
// assets/fonts/ that names it and is the SIL Open Font License, the Apache License or the MIT licence;
// a family Vici draws itself (scripts/brand/) falls under the repository's own LICENSE.
import { readdirSync, readFileSync } from 'node:fs';
import { join, normalize } from 'node:path';
import { ROOT, read, exists, finish, fail } from './lib.mjs';

if (!exists('dist/vici.css')) fail('dist/vici.css is missing');
const css = read('dist/vici.css');
const faces = [...css.matchAll(/@font-face\s*{([^}]*)}/g)].map((m) => ({
  family: m[1].match(/font-family:\s*["']?([^;"']+)["']?/)?.[1]?.trim(),
  urls: [...m[1].matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)].map((u) => u[1]),
}));
if (!faces.length) fail('dist/vici.css declares no @font-face');

const problems = [];
const fontsDir = 'assets/fonts';
const licences = readdirSync(join(ROOT, fontsDir)).filter((f) => /\.(txt|md)$/i.test(f)).map((f) => ({ f, text: readFileSync(join(ROOT, fontsDir, f), 'utf8') }));
const brandScripts = exists('scripts/brand') ? readdirSync(join(ROOT, 'scripts/brand'), { withFileTypes: true }).filter((d) => d.isFile()).map((d) => read(`scripts/brand/${d.name}`)).join('\n') : '';
const families = new Map();
for (const face of faces) {
  if (!face.family) { problems.push('an @font-face without a family'); continue; }
  if (!face.urls.length) problems.push(`${face.family}: an @font-face without a url()`);
  for (const u of face.urls) {
    if (/^(https?:)?\/\//.test(u)) { problems.push(`${face.family}: loads ${u} from another host`); continue; }
    const file = normalize(join('dist', u)).split('\\').join('/');
    if (!file.startsWith(`${fontsDir}/`)) problems.push(`${face.family}: ${u} is not under ${fontsDir}/`);
    else if (!exists(file)) problems.push(`${face.family}: ${file} does not exist`);
    else if (!file.endsWith('.woff2')) problems.push(`${face.family}: ${file} is not WOFF2`);
    families.set(face.family, [...(families.get(face.family) || []), file]);
  }
}
const FREE = /SIL Open Font License|Apache License|MIT License/i;
const squash = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
for (const [family, files] of families) {
  const lic = licences.find((l) => squash(l.text).includes(squash(family)) && FREE.test(l.text));
  const own = files.every((f) => brandScripts.includes(f.split('/').pop()));
  if (!lic && !own) problems.push(`${family}: no licence in ${fontsDir}/ that names it and allows redistribution`);
}
finish(problems, `${faces.length} @font-face rules, ${families.size} families, all local WOFF2 files with a redistributable licence: ${[...families.keys()].join(', ')}.`, 'FONTS SELF-HOSTED AND LICENSED');
