#!/usr/bin/env node
// G4: Victor's marks are untouched. Every file under assets/logo/ and assets/brand/ in the working tree is
// byte-identical to the same path on main (origin/main, or the ref in the first argument), and no file was
// added or removed. A self-test first proves the comparison catches a changed, an added and a removed file.
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, git, finish, fail } from './lib.mjs';

const REF = process.argv[2] || 'origin/main';
const DIRS = ['assets/logo', 'assets/brand'];

/** Differences between two maps of path → blob id. */
export function compare(expected, actual) {
  const problems = [];
  for (const [p, id] of expected) {
    if (!actual.has(p)) problems.push(`removed  ${p}`);
    else if (actual.get(p) !== id) problems.push(`changed  ${p}`);
  }
  for (const p of actual.keys()) if (!expected.has(p)) problems.push(`added    ${p}`);
  return problems;
}

// ------------------------------------------------------------------ self-test
const a = new Map([['x', '1'], ['y', '2'], ['z', '3']]);
const planted = compare(a, new Map([['x', '1'], ['y', '9'], ['w', '4']]));
if (planted.length !== 3 || compare(a, new Map(a)).length) fail(`self-test: expected 3 planted differences and none for a copy, got ${planted.length}`);

// ------------------------------------------------------------------ real files
let commit;
try { commit = git(['rev-parse', '--short', REF]); } catch { fail(`${REF} is not available: fetch it first (git fetch --depth=50 origin main)`); }
const expected = new Map(git(['ls-tree', '-r', REF, '--', ...DIRS]).split('\n').filter(Boolean).map((l) => {
  const [meta, path] = l.split('\t');
  return [path, meta.split(' ')[2]];
}));
if (expected.size < 10) fail(`${REF} lists only ${expected.size} files under ${DIRS.join(' and ')}: wrong ref or path`);

const files = [];
const walk = (rel) => {
  for (const e of readdirSync(join(ROOT, rel))) {
    const r = `${rel}/${e}`;
    if (statSync(join(ROOT, r)).isDirectory()) walk(r); else files.push(r);
  }
};
for (const d of DIRS) walk(d);
const ids = git(['hash-object', '--stdin-paths'], { input: files.join('\n') + '\n' }).split('\n');
const actual = new Map(files.map((f, i) => [f, ids[i]]));

finish(compare(expected, actual), [
  'Self-test caught a changed, an added and a removed file.',
  `${actual.size} files under ${DIRS.join(' and ')} match ${REF} (${commit}) byte for byte.`,
], 'BRAND ASSETS IDENTICAL TO MAIN');
