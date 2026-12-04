#!/usr/bin/env node
// Runs Vici's checks on a page built with it, the same functions Vici's own build runs on its starters:
//
//   node check-page.mjs <page.html> [--vici <path to a ViciDesign clone>] [--website]
//
// The checks live in the clone's scripts/lib/. Without --vici the clone is ../ViciDesign beside the page's folder,
// where the agent brief puts it. --website leaves out the How it works guide, which websites don't have. Every check
// that applies prints a line; the page passes when the last line reads PAGE OK. The first lists every name from Vici 1.x
// the page still uses, with what replaces it, for a page that moves to 2.0: in the page and in the stylesheets and
// scripts it links by a path beside it (not another site's, and not vici/, which is Vici's own), each under its file's
// name. A name a script puts together while it runs ('vc-' + name) isn't found: search the page's script for those.
// A clone without one of the checks prints a line starting with ? for it, and the page doesn't pass.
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
// The page's own stylesheets and scripts: linked by a path beside it, not from another site or from vici/.
const linked = [
  ...[...html.matchAll(/<link\b[^>]*>/gi)].filter((m) => /\brel\s*=\s*["']?stylesheet\b/i.test(m[0])).map((m) => (m[0].match(/\bhref\s*=\s*["']?([^"'\s>]+)/i) || [])[1]),
  ...[...html.matchAll(/<script\b[^>]*>/gi)].map((m) => (m[0].match(/\bsrc\s*=\s*["']?([^"'\s>]+)/i) || [])[1]),
].filter((src) => src && !/^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(src) && !/^(?:\.\/)?vici\//.test(src)).map((src) => src.split(/[?#]/)[0]);
const ownFiles = [...new Set(linked)].map((src) => {
  const path = join(dirname(resolve(page)), src);
  if (!existsSync(path)) return { src, missing: true };
  const text = readFileSync(path, 'utf8');
  return { src, html: /\.css$/i.test(src) ? `<style>${text}</style>` : `<script>${text}</script>` };
});

// [name, file, function, applies to this page?]
const CHECKS = [
  ['names from Vici 1.x', 'migration.mjs', 'legacyNameProblems', true],
  ['byline', 'byline.mjs', 'bylineProblems', true],
  ['writing', 'writing.mjs', 'writingProblems', true],
  ['How it works guide', 'guide.mjs', 'guideProblems', !flag('--website')],
  ['AI notice', 'ai.mjs', 'aiNoticeProblems', true],
  ['exhibits', 'exhibit.mjs', 'exhibitProblems', true],
  ['counts', 'counts.mjs', 'countProblems', true],
  ['security policy', 'policy.mjs', 'policyProblems', /<meta\b[^>]*http-equiv\s*=\s*["']?Content-Security-Policy/i.test(html)],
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
  let module;
  try { module = await lib(file); } catch { console.log(`? ${name}: this clone has no scripts/lib/${file}; clone the release the page uses`); failed++; continue; }
  const check = module[fn];
  if (typeof check !== 'function') { console.log(`? ${name}: ${file} exports no ${fn}() in this clone`); failed++; continue; }
  const problems = check(html);
  if (fn === 'legacyNameProblems') for (const f of ownFiles) problems.push(...(f.missing ? [`${f.src}: the page links it, but there is no such file`] : check(f.html).map((p) => `${f.src}: ${p}`)));
  if (fn === 'guideProblems' && !/\bdata-vc-guide\b/.test(html)) problems.push('a website has no guide: pass --website for one');
  if (problems.length) { failed++; console.log(`✗ ${name}:\n${problems.map((p) => `    ${p}`).join('\n')}`); }
  else console.log(`✓ ${name}`);
}
console.log(failed ? `${failed} check(s) failed` : 'PAGE OK');
process.exit(failed ? 1 : 0);
