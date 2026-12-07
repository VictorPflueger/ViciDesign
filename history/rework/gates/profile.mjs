#!/usr/bin/env node
// G51: Victor's website address lives only in src/brand/profile.json. Every other source (src/, scripts/,
// package.json, README.md, PRODUCT.md and DESIGN.md) must take it from there, so no source spells it out.
// Generated files (dist/, the built pages, the integrations) are made from profile.json and are not sources;
// the rebuild's records (REWORK.md, V2_PLAN.md, rework/, history/) are not sources either.
// A self-test first proves the search finds the address with and without its scheme and file name.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, read, git, finish, fail, profile } from './lib.mjs';

const SOURCES = ['src', 'scripts', 'package.json', 'README.md', 'PRODUCT.md', 'DESIGN.md'];
const KEEP = 'src/brand/profile.json';

/** The forms an address can be spelled in: as stored, without its scheme, and without a trailing index.html or slash. */
export function addressForms(url) {
  const bare = url.replace(/^https?:\/\//, '');
  const short = bare.replace(/\/index\.html$/, '').replace(/\/$/, '');
  return [...new Set([url, bare, short])].filter((s) => s.length > 8);
}

/** The files among `texts` (a map of path to content) that spell out any form of `url`. */
export function spelledOut(texts, url) {
  const forms = addressForms(url);
  return [...texts].filter(([, s]) => forms.some((f) => s.includes(f))).map(([p]) => p);
}

// ------------------------------------------------------------------ self-test
const probe = 'https://example.org/site/index.html';
const planted = new Map([['a', `see ${probe}`], ['b', 'example.org/site/ is mine'], ['c', 'example.org/site'], ['d', 'example.org/other']]);
const found = spelledOut(planted, probe);
if (found.join() !== 'a,b,c') fail(`self-test: expected a,b,c to spell the address out, got ${found.join(',') || 'none'}`);

// ------------------------------------------------------------------ the tree
const website = profile().website;
if (!website) fail('src/brand/profile.json has no website');
const files = git(['ls-files', '--', ...SOURCES.filter((p) => existsSync(join(ROOT, p)))])
  .split('\n')
  .filter(Boolean)
  .filter((p) => p !== KEEP && !/\.(png|jpe?g|webp|woff2?|ico|pdf|zip)$/i.test(p));
const texts = new Map(files.map((p) => [p, read(p)]));
const hits = spelledOut(texts, website);
const problems = hits.map((p) => `${p} spells out the website address; take it from ${KEEP}`);
finish(problems, `${files.length} source files searched for ${addressForms(website).length} forms of the address; only ${KEEP} holds it.`, 'ADDRESS ONLY IN PROFILE');
