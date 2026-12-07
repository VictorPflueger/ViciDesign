#!/usr/bin/env node
// Runs Vici's checks on a page built with it, the same functions Vici's own build runs on its starters.
//
//   node check-page.mjs <page.html> [--vici <clone>] [--website] [--storage-allow <file>[,<file>…]]
//
// The clone. The checks live in a ViciDesign clone's scripts/lib/: the folder --vici names (also written
// --vici=<clone>), else the one in VICI_DIR, else ../ViciDesign beside the page's own folder, where the agent brief
// clones it. A folder is a clone when it holds scripts/lib/byline.mjs.
//
// What it reads. The page, an .html or .htm file, without its comments: its HTML comments, the /* */ comments in its
// <style> elements and style attributes, and the // and /* */ comments in its <script> elements, strings kept as they
// are. Every check gets the page so, and code commented out counts for none of them. The checks that read markup (the
// byline, writing, guide, exhibits, counts and the parts, and what finds a part) also leave out the code of its inline
// scripts, so a template in one is no markup; the names, auto-advance, storage, policy and AI notice checks read it. What a script
// writes into the page while it runs is read by none of them. Then the page's own files: the
// stylesheets (a <link> whose rel names stylesheet) and scripts (<script src>) it links by a relative path, then every
// stylesheet those files and the page's <style> elements reach by a relative @import, and every module the scripts and
// the page's inline scripts reach by an import, an export from or an import() whose path, in quotes or backquotes,
// starts with ./ or ../, file after file, each read without its comments too. It leaves out an address on another
// site, one that starts with /, and anything after ? or #. A file in a folder named vici/ is Vici's own: it is not
// read, but a link to one that isn't there is named (a link of any rel, a script or an image). Each file is named by
// its path from the page's folder, without a leading ./. It doesn't open another page of the site, a worker or a
// frame, or see what a script builds while it runs (a name such as 'vc-' + name, a class a template fills in such as
// `vc-icon--${icon}`, or a module it imports from a computed path): run it once for each HTML file, and read the
// scripts' vc- strings for names they put together.
// Quotes: the byline, writing, guide, exhibit and count checks read attributes in double quotes, as Vici's markup
// writes them; the other checks also read single quotes. So write a page's attributes in double quotes.
//
// What it runs, one line each, in this order:
//   Vici release                   when the page links a vici/ folder whose dist/tokens.json names a version: fails
//                                  unless the clone's package.json names the same, so the page is held to its own
//                                  release's rules
//   linked files                   each file the page links or a file imports that isn't there, or is a folder; a file
//                                  in vici/ too
//   names from Vici 1.x            each 1.x class, custom property or sprite id (#vc-<icon> in a <use> or after .svg#)
//                                  the page or one of its own files uses, with what replaces it
//   names Vici <version> doesn't have  each other vc- class in the page's class attributes, styles or scripts, each
//                                  --vc- custom property its styles declare, its scripts write out or anything reads
//                                  with var(), and each sprite id, that the clone's dist/vici.css lacks: a typo, or a
//                                  name a replacement made up. A script's whole names count, not one it finishes while
//                                  it runs. vc- and --vc- are Vici's: a page's own class or property under them is
//                                  reported too. The classes Vici reads without styling them pass: vc-logo,
//                                  vc-wordmark, vc-byline__label and the live-run dialog's vc-live__key, __research,
//                                  __forget and __start; and so does vc-theme, the key the theme is kept under.
//   byline, writing                on every page
//   How it works guide             on every page but a website, which --website marks and which has none
//   AI notice, exhibits, counts,   on every page; unknowns: every provisional value (data-vc-provisional) says so in words
//   unknowns                       and the legend keeps it apart, and no unchecked part (data-vc-check="unchecked") reads
//                                  as passed (guidelines/data-viz.html#unknowns)
//   short forms                    on every page: every short form, such as DVDV, written out where it first appears in the
//                                  page as served (guidelines/writing.html#short-forms-check); a prototype in steps also
//                                  calls shortFormProblems() on each step with its glossary
//   two panels                     where the page marks panels (data-vc-panel): each has its label (vc-panel-label), and
//                                  their relation is said once (data-vc-relation; components/guide.html#two-panels)
//   nothing moves on by itself     on every page and its own scripts: no Play or Pause button, pause icon, "Playing" bar,
//                                  countdown to the next step or code named for autoplay or auto-advance
//                                  (components/guide.html#no-auto-advance)
//   storage                        on every page but a website: no script of the page's own (the page's inline scripts,
//                                  named by the page's file name, and the scripts it links and imports) uses IndexedDB,
//                                  the Cache API or cookies, and only the files --storage-allow names use local or session
//                                  storage (a prototype keeps its language choice there and nothing else). A file is named
//                                  as above, its path from the page's folder: --storage-allow js/lang.js matches
//                                  <script src="js/lang.js"> and <script src="./js/lang.js">, and a leading ./ in the
//                                  option is dropped too; a module by its resolved path (./lang.js imported from
//                                  js/app.js is js/lang.js). Several files are separated by commas.
//   security policy                when the page carries a Content-Security-Policy meta tag outside a comment
//   risk matrix, horizon strip, framework view, ring, live-run dialog, drop zone, report
//                                  when a class attribute names the part (vc-risk, vc-horizon, vc-framework, vc-ring,
//                                  vc-live, vc-dropzone, vc-report) or one of its elements
// Only the two names checks, the auto-advance check and the storage check read the page's own files; the others read
// the page.
//
// Output: "✓ <check>" when it passes; "✗ <check>:" followed by each problem on a line of its own, indented four spaces,
// a problem in one of the page's own files starting with the file's path; "? <check>: …" when the clone can't run the
// check (it lacks the file or the function, as a clone of another release does, the file fails to load, or the check
// stops with an error), with the reason, which fails the page too. The last line reads PAGE OK, or "<n> check(s)
// failed".
// Exit status: 0 with PAGE OK; 1 when a check failed or couldn't run; 2, with a line on stderr, when no page or more
// than one is given, the page doesn't exist, is a folder or is no .html or .htm file, an option is unknown, --vici or
// --storage-allow has no value, --website has one, or no clone is found. A path in --vici or VICI_DIR is read from
// the folder the check runs in; the default clone from the page's folder.
import { readFileSync, existsSync, statSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const USAGE = 'usage: node check-page.mjs <page.html> [--vici <path to a ViciDesign clone>] [--website] [--storage-allow <file>[,<file>…]]';
const stop = (message) => { console.error(message); process.exit(2); };
const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const VALUED = ['--vici', '--storage-allow'];
for (const a of args.filter((x) => x.startsWith('--'))) {
  const name = a.split('=')[0];
  if (![...VALUED, '--website'].includes(name)) stop(`${a}: no such option. ${USAGE}`);
  if (name === '--website' && a !== name) stop(`--website takes no value. ${USAGE}`);
}
const pages = args.filter((a, i) => !a.startsWith('--') && !VALUED.includes(args[i - 1]));
if (pages.length > 1) stop(`One page at a time, not ${pages.length} (${pages.join(', ')}): run the check once for each HTML file. ${USAGE}`);
/** The value of an option written "--name value" or "--name=value"; stops when it has none. */
const option = (name) => {
  const joined = args.find((a) => a.startsWith(`${name}=`));
  if (joined) return joined.slice(name.length + 1) || stop(`${name} needs a value. ${USAGE}`);
  const at = args.indexOf(name);
  if (at < 0) return undefined;
  const value = args[at + 1];
  return value && !value.startsWith('--') ? value : stop(`${name} needs a value. ${USAGE}`);
};
const page = pages[0];
if (!page) stop(USAGE);
if (!existsSync(page)) stop(`${page}: no such file`);
if (statSync(page).isDirectory()) stop(`${page} is a folder: name the page's HTML file. ${USAGE}`);
if (!/\.html?$/i.test(page)) stop(`${page} is no HTML file: name the page's .html or .htm file. ${USAGE}`);
const website = flag('--website');
const storageAllow = (option('--storage-allow') || '').split(',').map((s) => s.trim().replace(/^(?:\.\/)+/, '')).filter(Boolean);
const clone = resolve(option('--vici') || process.env.VICI_DIR || join(dirname(resolve(page)), '..', 'ViciDesign'));
if (!existsSync(join(clone, 'scripts/lib/byline.mjs'))) {
  stop(`No ViciDesign clone at ${clone}. Clone the release beside the page's folder or pass --vici <path>.`);
}
// Every check reads the page without its comments, so code commented out during a move counts for none of them: its
// HTML comments, the comments in its <style> elements and style attributes (/* */) and in its <script> elements
// (// and /* */), strings kept as they are. The page's own files are read the same way (follow(), below).
// A slash opens a regular expression where an expression starts: at the start, after one of these characters, or
// after a keyword such as return or typeof, as the storage check reads it (scripts/lib/storage.mjs).
const REGEX_AFTER = /(?:^|[(,=:[!&|?{};+\-*%<>~^]|\breturn|\btypeof|\bcase|\bdo|\belse|\bin|\bof|\bvoid|\bdelete|\bnew|\bthrow|\byield|\bawait)\s*$/;
// Only the end of the code kept so far decides, so a long script isn't read again for every slash.
const startsExpression = (code) => { const t = code.trimEnd(); return REGEX_AFTER.test(t.length > 64 ? ` ${t.slice(-64)}` : t); };
const cssCode = (text) => text.replace(/\/\*[\s\S]*?\*\//g, ' ');
const markup = readFileSync(page, 'utf8')
  .replace(/<!--[\s\S]*?-->/g, ' ')
  .replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi, (m, open, code, close) => open + jsCode(code) + close)
  .replace(/(<style\b[^>]*>)([\s\S]*?)(<\/style>)/gi, (m, open, code, close) => open + cssCode(code) + close)
  .replace(/(\sstyle\s*=\s*)(["'])([\s\S]*?)\2/gi, (m, pre, quote, code) => pre + quote + cssCode(code) + quote);
// What the page's scripts write while it runs is no markup: the checks that read markup (byline, writing, guide,
// exhibits, counts and the parts) get the page with the code of its inline scripts left out, so a template in one
// counts for none of them. The names, auto-advance, storage, policy and AI notice checks read the scripts too.
const markupOnly = markup.replace(/(<script\b[^>]*>)[\s\S]*?(<\/script>)/gi, '$1 $2');
const version = (() => { try { return JSON.parse(readFileSync(join(clone, 'package.json'), 'utf8')).version; } catch { return null; } })();

// The page's own stylesheets and scripts: linked by a relative path, not from another site or from a vici/ folder,
// then every stylesheet they @import and every module they import, by a relative path too. Each is named by its path
// from the page's folder, without a leading ./.
const pageDir = dirname(resolve(page));
const RELATIVE = (src) => src && !/^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(src);
const IN_VICI = (src) => /(?:^|\/)vici\//.test(src);
const OWN = (src) => RELATIVE(src) && !IN_VICI(src);
const named = (path) => relative(pageDir, path).split(sep).join('/');
/** A script's code with its comments blanked: strings, template literals and regular expressions are kept as they are. */
function jsCode(text) {
  let out = '';
  for (let i = 0; i < text.length;) {
    const c = text[i];
    const n = text[i + 1];
    if (c === '/' && n === '/') { const end = text.indexOf('\n', i); i = end < 0 ? text.length : end; continue; }
    if (c === '/' && n === '*') { const end = text.indexOf('*/', i + 2); i = end < 0 ? text.length : end + 2; out += ' '; continue; }
    const quote = c === '"' || c === "'" || c === '`';
    // A regular expression may hold a quote, which then opens no string.
    const regex = c === '/' && startsExpression(out);
    if (!quote && !regex) { out += c; i++; continue; }
    let j = i + 1;
    for (let inClass = false; j < text.length; j++) {
      if (text[j] === '\\') { j++; continue; }
      if (regex && text[j] === '\n') break;
      if (regex && text[j] === '[') inClass = true;
      else if (regex && text[j] === ']') inClass = false;
      else if (text[j] === c && !inClass) break;
    }
    // A string or a regular expression is an operand, so a slash after it divides: it ends in a quote or a slash and
    // its flags, none of which REGEX_AFTER takes.
    out += text.slice(i, j + 1);
    i = j + 1;
  }
  return out;
}
const cssImports = (text) => [...text.replace(/\/\*[\s\S]*?\*\//g, ' ').matchAll(/@import\s+(?:url\(\s*)?["']?([^"')\s;]+)/gi)].map((m) => m[1]);
const jsImports = (text) => [...jsCode(text).matchAll(/(?:\bimport\s*(?:[\w$*{}\s,]+\s*from\s*)?|\bexport\s*[\w$*{}\s,]+\s*from\s*|\bimport\s*\(\s*)(["'`])(\.{1,2}\/[^"'`$]+)\1/g)].map((m) => m[2]);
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
  if (statSync(path).isDirectory()) { missingFiles.push(`${named(path)}: ${by}, but it is a folder`); return; }
  const text = readFileSync(path, 'utf8');
  const css = /\.css$/i.test(path);
  // Read without its comments, as the page is.
  const code = css ? cssCode(text) : jsCode(text);
  ownFiles.push({ src: named(path), code, css, html: css ? `<style>${code}</style>` : `<script>${code}</script>` });
  for (const next of css ? cssImports(text) : jsImports(text)) follow(next, dirname(path), `${named(path)} imports it`);
}
for (const m of markup.matchAll(/<link\b[^>]*>/gi)) if (/\brel\s*=\s*["']?[^"'>]*\bstylesheet\b/i.test(m[0])) follow((m[0].match(/\bhref\s*=\s*["']?([^"'\s>]+)/i) || [])[1], pageDir, 'the page links it');
for (const m of markup.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
  const src = (m[1].match(/\bsrc\s*=\s*["']?([^"'\s>]+)/i) || [])[1];
  if (src) follow(src, pageDir, 'the page links it');
  else for (const next of jsImports(m[2])) follow(next, pageDir, 'the page imports it');
}
for (const m of markup.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) for (const next of cssImports(m[1])) follow(next, pageDir, 'the page imports it');
// Vici's own files are not read, but a link of any rel, a script or an image in a vici/ folder that isn't there is
// named: a 1.x file 2.0 renamed or dropped, as a font a page still preloads.
for (const m of markup.matchAll(/<(link|script|img|source)\b[^>]*>/gi)) {
  const attribute = m[1].toLowerCase() === 'link' ? 'href' : 'src';
  const src = (m[0].match(new RegExp(`(?<![\\w-])${attribute}\\s*=\\s*["']?([^"'\\s>]+)`, 'i')) || [])[1];
  if (!RELATIVE(src) || !IN_VICI(src)) continue;
  const path = resolve(pageDir, src.split(/[?#]/)[0]);
  if (seen.has(path)) continue;
  seen.add(path);
  if (!existsSync(path)) missingFiles.push(`${named(path)}: the page links it, but Vici's folder has no such file (Move from 1.x lists the files 2.0 renamed or dropped)`);
}

// The vc- classes in the page's class attributes, in double or single quotes, outside its scripts.
const classes = [...markupOnly.matchAll(/(?<![\w-])class\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].flatMap((m) => (m[1] ?? m[2]).split(/\s+/));
const holds = (part) => classes.some((c) => c === part || c.startsWith(`${part}__`) || c.startsWith(`${part}--`));
// The policy check's own rule (policiesOf() in policy.mjs): http-equiv in matching quotes or none.
const hasPolicy = /<meta\b[^>]*http-equiv\s*=\s*(["']?)Content-Security-Policy\1(?=[\s/>])/i.test(markup);

// Each check reads the page, and some the files it links: [name, file, function, applies?, run(check)].
const onPage = (check) => check(markup);
const onMarkup = (check) => check(markupOnly);
const withFiles = (check) => [...check(markup), ...ownFiles.flatMap((f) => check(f.html).map((p) => `${f.src}: ${p}`))];
let stylesheet = null;
const CHECKS = [
  ['names from Vici 1.x', 'migration.mjs', 'legacyNameProblems', true, withFiles],
  [`names ${version ? `Vici ${version}` : 'this clone'} doesn't have`, 'migration.mjs', 'unknownNameProblems', true, (check) => {
    stylesheet ??= existsSync(join(clone, 'dist/vici.css')) ? readFileSync(join(clone, 'dist/vici.css'), 'utf8') : null;
    if (stylesheet === null) throw new Error('this clone has no dist/vici.css');
    return [...check(markup, stylesheet), ...ownFiles.flatMap((f) => check(f.html, stylesheet).map((p) => `${f.src}: ${p}`))];
  }],
  ['byline', 'byline.mjs', 'bylineProblems', true, onMarkup],
  ['writing', 'writing.mjs', 'writingProblems', true, onMarkup],
  ['How it works guide', 'guide.mjs', 'guideProblems', !website, (check) => [
    ...check(markupOnly),
    // The attribute itself: a header button's data-vc-guide-open is no guide.
    ...(/\sdata-vc-guide(?![\w-])/.test(markupOnly) ? [] : ['the page has no How it works guide (data-vc-guide): a prototype, demo, challenge or showcase adds one; only a website passes --website']),
  ]],
  ['AI notice', 'ai.mjs', 'aiNoticeProblems', true, onPage],
  ['exhibits', 'exhibit.mjs', 'exhibitProblems', true, onMarkup],
  ['counts', 'counts.mjs', 'countProblems', true, onMarkup],
  ['unknowns', 'provisional.mjs', 'provisionalProblems', true, onMarkup],
  ['short forms', 'shortforms.mjs', 'shortFormProblems', true, onMarkup],
  ['two panels', 'panels.mjs', 'panelProblems', /\sdata-vc-panel(?![\w-])/.test(markupOnly), onMarkup],
  ['nothing moves on by itself', 'advance.mjs', 'autoAdvanceProblems', true, withFiles],
  ['storage', 'storage.mjs', 'storageProblems', !website, (check) => check(
    { [basename(page)]: markup, ...Object.fromEntries(ownFiles.filter((f) => !f.css).map((f) => [f.src, f.code])) },
    { allow: storageAllow },
  )],
  ['security policy', 'policy.mjs', 'policyProblems', hasPolicy, onPage],
  ['risk matrix', 'risk.mjs', 'riskMatrixProblems', holds('vc-risk'), onMarkup],
  ['horizon strip', 'horizon.mjs', 'horizonProblems', holds('vc-horizon'), onMarkup],
  ['framework view', 'framework.mjs', 'frameworkProblems', holds('vc-framework'), onMarkup],
  ['ring', 'ring.mjs', 'ringProblems', holds('vc-ring'), onMarkup],
  ['live-run dialog', 'live.mjs', 'liveDialogProblems', holds('vc-live'), onMarkup],
  ['drop zone', 'dropzone.mjs', 'dropzoneProblems', holds('vc-dropzone'), onMarkup],
  ['report', 'report.mjs', 'reportProblems', holds('vc-report'), onMarkup],
];

// The release of the page's own copy of Vici: the version in dist/tokens.json of the vici/ folder its first link into
// one leads to. The clone's rules are that release's only when the two match.
const viciLink = [...markup.matchAll(/<(?:link|script)\b[^>]*>/gi)]
  .map((m) => (m[0].match(/(?<![\w-])(?:href|src)\s*=\s*["']?([^"'\s>]+)/i) || [])[1])
  .find((src) => RELATIVE(src) && IN_VICI(src));
const pageRelease = (() => {
  if (!viciLink) return null;
  const at = viciLink.search(/(?:^|\/)vici\//);
  const file = resolve(pageDir, at === 0 ? 'vici/' : `${viciLink.slice(0, at + 1)}vici/`, 'dist/tokens.json');
  try { return { version: JSON.parse(readFileSync(file, 'utf8')).version, file: named(file) }; } catch { return null; }
})();

let failed = 0;
if (pageRelease?.version && version) {
  if (pageRelease.version === version) console.log(`✓ Vici release ${version}`);
  else {
    failed++;
    console.log(`✗ Vici release:\n    the page's vici/ is Vici ${pageRelease.version} (${pageRelease.file}), the clone is ${version} (${clone}): check the page with a clone of its release (--vici), or bring its vici/ to ${version}`);
  }
}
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
