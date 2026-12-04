#!/usr/bin/env node
// Runs Vici's checks on a page built with it, the same functions Vici's own build runs on its starters.
//
//   node check-page.mjs <page.html> [--vici <clone>] [--website] [--storage-allow <file>[,<file>…]]
//
// The clone. The checks live in a ViciDesign clone's scripts/lib/: the folder --vici names (also written
// --vici=<clone>), else the one in VICI_DIR, else ../ViciDesign beside the page's own folder, where the agent brief
// clones it. A folder is a clone when it holds scripts/lib/byline.mjs.
//
// What it reads. The page, outside its HTML comments, and the page's own files: the stylesheets (a <link> whose rel
// names stylesheet) and scripts (<script src>) it links by a relative path, then every stylesheet those files and the
// page's <style> elements reach by a relative @import, and every module the scripts and the page's inline scripts
// reach by an import or export from a path that starts with ./ or ../, file after file. It leaves out an address on
// another site, one that starts with /, and anything in a folder named vici/, which is Vici's own; and
// anything after ? or #. Each file is named by its path from the page's folder, without a leading ./. It doesn't open
// another page of the site or see what a script builds while it runs (a name such as 'vc-' + name, or a module it
// imports from a computed path): run it once for each HTML file, and search the scripts for names they put together.
// The names checks read a class attribute in double or single quotes; the other checks read attributes in double
// quotes, as Vici's markup writes them.
//
// What it runs, one line each:
//   linked files                   each file the page links or a file imports that isn't there
//   names from Vici 1.x            each 1.x class, custom property or sprite id (#vc-<icon> in a <use> or after .svg#)
//                                  the page or one of its own files uses, with what replaces it
//   names Vici <version> doesn't have  each other vc- class in the page's class attributes or styles, each --vc- custom
//                                  property its styles declare or anything reads with var(), and each sprite id, that
//                                  the clone's dist/vici.css lacks: a typo, or a name a replacement made up
//   byline, writing, AI notice, exhibits, counts   on every page
//   How it works guide             on every page but a website, which --website marks and which has none
//   storage                        on every page but a website: no script of the page's own (the page's inline scripts,
//                                  named by the page's file name, and the scripts it links and imports) uses IndexedDB,
//                                  the Cache API or cookies, and only the files --storage-allow names use local or session
//                                  storage (a prototype keeps its language choice there and nothing else). A file is named
//                                  as above, its path from the page's folder: --storage-allow js/lang.js matches
//                                  <script src="js/lang.js"> and <script src="./js/lang.js">, and a leading ./ in the
//                                  option is dropped too.
//   security policy                when the page carries a Content-Security-Policy meta tag outside a comment
//   risk matrix, horizon strip, framework view, ring, live-run dialog, drop zone, report
//                                  when a class attribute names the part (vc-risk, vc-horizon, vc-framework, vc-ring,
//                                  vc-live, vc-dropzone, vc-report) or one of its elements
//
// Output: "✓ <check>" when it passes; "✗ <check>:" followed by each problem on a line of its own, indented four spaces,
// a problem in one of the page's own files starting with the file's path; "? <check>: …" when the clone can't run the
// check (it lacks the file or the function, or the file fails to load, with the reason), which fails the page too. The
// last line reads PAGE OK, or "<n> check(s) failed".
// Exit status: 0 with PAGE OK; 1 when a check failed or couldn't run; 2, with a line on stderr, when no page is given,
// the page doesn't exist, --vici or --storage-allow has no value, or no clone is found.
import { readFileSync, existsSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const USAGE = 'usage: node check-page.mjs <page.html> [--vici <path to a ViciDesign clone>] [--website] [--storage-allow <file>[,<file>…]]';
const stop = (message) => { console.error(message); process.exit(2); };
const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const VALUED = ['--vici', '--storage-allow'];
/** The value of an option written "--name value" or "--name=value"; stops when it has none. */
const option = (name) => {
  const joined = args.find((a) => a.startsWith(`${name}=`));
  if (joined) return joined.slice(name.length + 1) || stop(`${name} needs a value. ${USAGE}`);
  const at = args.indexOf(name);
  if (at < 0) return undefined;
  const value = args[at + 1];
  return value && !value.startsWith('--') ? value : stop(`${name} needs a value. ${USAGE}`);
};
const page = args.find((a, i) => !a.startsWith('--') && !VALUED.includes(args[i - 1]));
if (!page) stop(USAGE);
if (!existsSync(page)) stop(`${page}: no such file`);
const website = flag('--website');
const storageAllow = (option('--storage-allow') || '').split(',').map((s) => s.trim().replace(/^(?:\.\/)+/, '')).filter(Boolean);
const clone = resolve(option('--vici') || process.env.VICI_DIR || join(dirname(resolve(page)), '..', 'ViciDesign'));
if (!existsSync(join(clone, 'scripts/lib/byline.mjs'))) {
  stop(`No ViciDesign clone at ${clone}. Clone the release beside the page's folder or pass --vici <path>.`);
}
const html = readFileSync(page, 'utf8');
const version = (() => { try { return JSON.parse(readFileSync(join(clone, 'package.json'), 'utf8')).version; } catch { return 'this clone'; } })();

// The page's own stylesheets and scripts: linked by a relative path, not from another site or from a vici/ folder,
// then every stylesheet they @import and every module they import, by a relative path too. Each is named by its path
// from the page's folder, without a leading ./.
const pageDir = dirname(resolve(page));
const markup = html.replace(/<!--[\s\S]*?-->/g, ' ');
const OWN = (src) => src && !/^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(src) && !/(?:^|\/)vici\//.test(src);
const named = (path) => relative(pageDir, path).split(sep).join('/');
const cssImports = (text) => [...text.replace(/\/\*[\s\S]*?\*\//g, ' ').matchAll(/@import\s+(?:url\(\s*)?["']?([^"')\s;]+)/gi)].map((m) => m[1]);
const jsImports = (text) => [...text.matchAll(/(?:\bimport\s*(?:[\w$*{}\s,]+\s*from\s*)?|\bexport\s*[\w$*{}\s,]+\s*from\s*|\bimport\s*\(\s*)["'](\.{1,2}\/[^"']+)["']/g)].map((m) => m[1]);
const ownFiles = [];
const missingFiles = [];
const seen = new Set();
/** Reads a file of the page's own and what it imports; `from` is the folder its address is relative to. */
function follow(src, from, by) {
  if (!OWN(src)) return;
  const path = resolve(from, src.split(/[?#]/)[0]);
  if (seen.has(path)) return;
  seen.add(path);
  if (!existsSync(path)) { missingFiles.push(`${named(path)}: ${by}, but there is no such file`); return; }
  const text = readFileSync(path, 'utf8');
  const css = /\.css$/i.test(path);
  ownFiles.push({ src: named(path), text, css, html: css ? `<style>${text}</style>` : `<script>${text}</script>` });
  for (const next of css ? cssImports(text) : jsImports(text)) follow(next, dirname(path), `${named(path)} imports it`);
}
for (const m of markup.matchAll(/<link\b[^>]*>/gi)) if (/\brel\s*=\s*["']?[^"'>]*\bstylesheet\b/i.test(m[0])) follow((m[0].match(/\bhref\s*=\s*["']?([^"'\s>]+)/i) || [])[1], pageDir, 'the page links it');
for (const m of markup.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
  const src = (m[1].match(/\bsrc\s*=\s*["']?([^"'\s>]+)/i) || [])[1];
  if (src) follow(src, pageDir, 'the page links it');
  else for (const next of jsImports(m[2])) follow(next, pageDir, 'the page imports it');
}
for (const m of markup.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) for (const next of cssImports(m[1])) follow(next, pageDir, 'the page imports it');

// The vc- classes in the page's class attributes, in double or single quotes.
const classes = [...html.replace(/<!--[\s\S]*?-->/g, ' ').matchAll(/(?<![\w-])class\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].flatMap((m) => (m[1] ?? m[2]).split(/\s+/));
const holds = (part) => classes.some((c) => c === part || c.startsWith(`${part}__`) || c.startsWith(`${part}--`));
const hasPolicy = /<meta\b[^>]*http-equiv\s*=\s*["']?Content-Security-Policy["']?(?=[\s/>])/i.test(html.replace(/<!--[\s\S]*?-->/g, ' '));

// Each check reads the page, and some the files it links: [name, file, function, applies?, run(check)].
const onPage = (check) => check(html);
const withFiles = (check) => [...check(html), ...ownFiles.flatMap((f) => check(f.html).map((p) => `${f.src}: ${p}`))];
let stylesheet = null;
const CHECKS = [
  ['names from Vici 1.x', 'migration.mjs', 'legacyNameProblems', true, withFiles],
  [`names Vici ${version} doesn't have`, 'migration.mjs', 'unknownNameProblems', true, (check) => {
    stylesheet ??= existsSync(join(clone, 'dist/vici.css')) ? readFileSync(join(clone, 'dist/vici.css'), 'utf8') : null;
    if (stylesheet === null) throw new Error('this clone has no dist/vici.css');
    return [...check(html, stylesheet), ...ownFiles.flatMap((f) => check(f.html, stylesheet).map((p) => `${f.src}: ${p}`))];
  }],
  ['byline', 'byline.mjs', 'bylineProblems', true, onPage],
  ['writing', 'writing.mjs', 'writingProblems', true, onPage],
  ['How it works guide', 'guide.mjs', 'guideProblems', !website, (check) => [
    ...check(html),
    ...(/\bdata-vc-guide\b/.test(html) ? [] : ['the page has no How it works guide (data-vc-guide): a prototype, demo, challenge or showcase adds one; only a website passes --website']),
  ]],
  ['AI notice', 'ai.mjs', 'aiNoticeProblems', true, onPage],
  ['exhibits', 'exhibit.mjs', 'exhibitProblems', true, onPage],
  ['counts', 'counts.mjs', 'countProblems', true, onPage],
  ['storage', 'storage.mjs', 'storageProblems', !website, (check) => check(
    { [basename(page)]: html, ...Object.fromEntries(ownFiles.filter((f) => !f.css).map((f) => [f.src, f.text])) },
    { allow: storageAllow },
  )],
  ['security policy', 'policy.mjs', 'policyProblems', hasPolicy, onPage],
  ['risk matrix', 'risk.mjs', 'riskMatrixProblems', holds('vc-risk'), onPage],
  ['horizon strip', 'horizon.mjs', 'horizonProblems', holds('vc-horizon'), onPage],
  ['framework view', 'framework.mjs', 'frameworkProblems', holds('vc-framework'), onPage],
  ['ring', 'ring.mjs', 'ringProblems', holds('vc-ring'), onPage],
  ['live-run dialog', 'live.mjs', 'liveDialogProblems', holds('vc-live'), onPage],
  ['drop zone', 'dropzone.mjs', 'dropzoneProblems', holds('vc-dropzone'), onPage],
  ['report', 'report.mjs', 'reportProblems', holds('vc-report'), onPage],
];

let failed = 0;
if (missingFiles.length) { failed++; console.log(`✗ linked files:\n${missingFiles.map((p) => `    ${p}`).join('\n')}`); }
else console.log('✓ linked files');
for (const [name, file, fn, applies, runCheck] of CHECKS) {
  if (!applies) continue;
  const path = join(clone, 'scripts/lib', file);
  if (!existsSync(path)) { console.log(`? ${name}: this clone has no scripts/lib/${file}; clone the release the page uses`); failed++; continue; }
  let check;
  try { check = (await import(pathToFileURL(path).href))[fn]; }
  catch (e) { console.log(`? ${name}: scripts/lib/${file} fails to load in this clone: ${String(e.message || e).split('\n')[0]}`); failed++; continue; }
  if (typeof check !== 'function') { console.log(`? ${name}: ${file} exports no ${fn}() in this clone`); failed++; continue; }
  let problems;
  try { problems = runCheck(check); }
  catch (e) { console.log(`? ${name}: ${String(e.message || e).split('\n')[0]}`); failed++; continue; }
  if (problems.length) { failed++; console.log(`✗ ${name}:\n${problems.map((p) => `    ${p}`).join('\n')}`); }
  else console.log(`✓ ${name}`);
}
console.log(failed ? `${failed} check(s) failed` : 'PAGE OK');
process.exit(failed ? 1 : 0);
