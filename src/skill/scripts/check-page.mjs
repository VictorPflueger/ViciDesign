#!/usr/bin/env node
// Runs Vici's checks on a page built with it, the same functions Vici's own build runs on its starters:
//
//   node check-page.mjs <page.html> [--vici <path to a ViciDesign clone>] [--website]
//
// The checks live in the clone's scripts/lib/. Without --vici the clone is ../ViciDesign beside the page's folder,
// where the agent brief puts it. --website leaves out the How it works guide, which websites don't have. Every check
// that applies prints a line; the page passes when the last line reads PAGE OK. The first lists every name from Vici 1.x
// the page still uses, with what replaces it, for a page that moves to 2.0.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => { const at = args.indexOf(name); return at >= 0 ? args[at + 1] : undefined; };
const page = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--vici');
if (!page) {
  console.error('usage: node check-page.mjs <page.html> [--vici <path to a ViciDesign clone>] [--website]');
  process.exit(2);
}
const clone = resolve(option('--vici') || process.env.VICI_DIR || join(dirname(resolve(page)), '..', 'ViciDesign'));
if (!existsSync(join(clone, 'scripts/lib/byline.mjs'))) {
  console.error(`No ViciDesign clone at ${clone}. Clone the release beside the page's folder or pass --vici <path>.`);
  process.exit(2);
}
const html = readFileSync(page, 'utf8');
const lib = (file) => import(pathToFileURL(join(clone, 'scripts/lib', file)).href);

// [name, file, function, applies to this page?]
const CHECKS = [
  ['names from Vici 1.x', 'migration.mjs', 'legacyNameProblems', true],
  ['byline', 'byline.mjs', 'bylineProblems', true],
  ['writing', 'writing.mjs', 'writingProblems', true],
  ['How it works guide', 'guide.mjs', 'guideProblems', !flag('--website')],
  ['AI notice', 'ai.mjs', 'aiNoticeProblems', true],
  ['exhibits', 'exhibit.mjs', 'exhibitProblems', true],
  ['counts', 'counts.mjs', 'countProblems', true],
  ['security policy', 'policy.mjs', 'policyProblems', /<meta\b[^>]*http-equiv="Content-Security-Policy"/i.test(html)],
  ['risk matrix', 'risk.mjs', 'riskMatrixProblems', true],
  ['horizon strip', 'horizon.mjs', 'horizonProblems', true],
  ['framework view', 'framework.mjs', 'frameworkProblems', true],
  ['ring', 'ring.mjs', 'ringProblems', true],
  ['live-run dialog', 'live.mjs', 'liveDialogProblems', true],
  ['drop zone', 'dropzone.mjs', 'dropzoneProblems', true],
  ['report', 'report.mjs', 'reportProblems', /\bclass="[^"]*\bvc-report\b/.test(html)],
];

let failed = 0;
for (const [name, file, fn, applies] of CHECKS) {
  if (!applies) continue;
  const check = (await lib(file))[fn];
  if (typeof check !== 'function') { console.log(`? ${name}: ${file} exports no ${fn}() in this clone`); failed++; continue; }
  const problems = check(html);
  if (fn === 'guideProblems' && !/\bdata-vc-guide\b/.test(html)) problems.push('a website has no guide: pass --website for one');
  if (problems.length) { failed++; console.log(`✗ ${name}:\n${problems.map((p) => `    ${p}`).join('\n')}`); }
  else console.log(`✓ ${name}`);
}
console.log(failed ? `${failed} check(s) failed` : 'PAGE OK');
process.exit(failed ? 1 : 0);
