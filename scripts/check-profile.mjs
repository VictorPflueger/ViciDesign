#!/usr/bin/env node
// R22: Victor's website address lives in src/brand/profile.json and nowhere else, so moving the site to a
// domain of its own is a one-line change. Everything the build writes takes the address from there (the
// docs, the starters it generates, the integrations), so the build's outputs are not sources; neither are
// the records of past work (the changelog and the rebuild's plan and records), which keep the addresses
// they had. Every other file in the repository's folder must not spell the address out, in any of
// the forms a person would write it: as stored, without its scheme, or without its index.html.
// A self-test first proves the search finds each form, including the address as the start of a longer
// path on the same site, and passes text that names other addresses.
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './lib/files.mjs';

const KEEP = 'src/brand/profile.json';
// Records of past work describe what was; they keep the addresses they had.
const RECORDS = /^(CHANGELOG\.md$|V2_PLAN\.md$|REWORK\.md$|rework\/|history\/)/;
const BINARY = /\.(png|jpe?g|gif|webp|ico|woff2?|ttf|otf|pdf|zip|pyc)$/i;

/** The forms the address can be written in: as stored, without its scheme, and without index.html or the final slash. */
export function addressForms(url) {
  const bare = url.replace(/^https?:\/\//, '');
  const site = bare.replace(/index\.html$/, '').replace(/\/$/, '');
  return [...new Set([url, bare, site])];
}

/** One line per place where a text of `files` (path → text) spells out `url` in any of its forms. */
export function addressProblems(files, url) {
  const forms = addressForms(url);
  const problems = [];
  for (const [path, text] of files) {
    text.split('\n').forEach((line, i) => {
      if (forms.some((f) => line.includes(f))) problems.push(`${path}:${i + 1} spells out the website address; take it from ${KEEP}`);
    });
  }
  return problems;
}

// ------------------------------------------------------------- self-test
const probe = 'https://example.org/me/index.html';
const planted = new Map([
  ['stored.md', `The site: ${probe}`],
  ['bare.html', '<a href="//example.org/me/">me</a>'],
  ['deeper.md', 'All my work: https://example.org/me/work.html'],
  ['clean.md', 'Elsewhere: https://example.org/other/ and https://example.com/me/'],
]);
const caught = addressProblems(planted, probe).map((p) => p.split(':')[0]);
if (caught.join() !== 'stored.md,bare.html,deeper.md') {
  console.error(`self-test failed: expected stored.md, bare.html and deeper.md to be caught, got ${caught.join(', ') || 'none'}`);
  process.exit(1);
}

// ------------------------------------------------------------- the repository
const website = JSON.parse(readFileSync(join(ROOT, KEEP), 'utf8')).website;
if (!website) { console.error(`${KEEP} has no website`); process.exit(1); }
const outputs = new Set(execFileSync(process.execPath, ['scripts/build.mjs', '--outputs'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).split('\n').filter(Boolean));
if (outputs.size < 50) { console.error(`node scripts/build.mjs --outputs listed ${outputs.size} files: expected the build's outputs`); process.exit(1); }
// Every file in the repository's folder, walked rather than asked of git, so the check runs in a copy without
// .git too. Left out: git's own folder, installed packages, Python's caches and the tools' scratch folders at
// the root (.unlazy, .superpowers and the like; .github stays in).
const walk = (rel) => readdirSync(join(ROOT, rel)).flatMap((entry) => {
  const path = rel ? `${rel}/${entry}` : entry;
  if (['.git', 'node_modules', '__pycache__'].includes(entry) || (!rel && entry.startsWith('.') && entry !== '.github')) return [];
  return statSync(join(ROOT, path)).isDirectory() ? walk(path) : [path];
});
const files = walk('').filter((p) => p !== KEEP && !RECORDS.test(p) && !BINARY.test(p) && !outputs.has(p));
const texts = new Map();
for (const p of files) {
  try { texts.set(p, readFileSync(join(ROOT, p), 'utf8')); } catch { /* deleted in the working tree */ }
}
const problems = addressProblems(texts, website);
if (problems.length) {
  console.error(problems.map((p) => `✗ ${p}`).join('\n'));
  console.error(`\n${problems.length} place(s) spell out ${website}`);
  process.exit(1);
}
console.log(`Self-test: the address caught as stored, without its scheme and as the start of a deeper path; other addresses pass.`);
console.log(`${texts.size} source files searched (${outputs.size} build outputs and the records left out): only ${KEEP} holds the website address.`);
console.log('PROFILE OK');
