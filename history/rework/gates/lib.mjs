// Shared helpers for the rework gate oracles (rework/GATES.md). Nothing here passes a gate by itself:
// each oracle measures one outcome from the repository and prints its marker only after every
// assertion holds. Node built-ins only; the render oracles also load Playwright as scripts/check-render.mjs does.
import { existsSync, readFileSync, mkdtempSync, mkdirSync, copyFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync, spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { createRequire } from 'node:module';

const here = dirname(fileURLToPath(import.meta.url));

/** The repository root: the nearest folder above this script with package.json and .git. */
export const ROOT = (() => {
  for (let d = here; d !== dirname(d); d = dirname(d)) {
    if (existsSync(join(d, 'package.json')) && existsSync(join(d, '.git'))) return d;
  }
  throw new Error('repository root not found above ' + here);
})();

export const read = (rel, root = ROOT) => readFileSync(join(root, rel), 'utf8');
export const exists = (rel, root = ROOT) => existsSync(join(root, rel));

/** The rework record: REWORK.md at the root, or history/REWORK.md after Phase 7. */
export function reworkPath() {
  const found = ['REWORK.md', 'history/REWORK.md'].find((p) => exists(p));
  if (!found) fail('REWORK.md not found at the root or in history/');
  return found;
}

/** Prints every problem and exits 1; never prints a marker. */
export function fail(...problems) {
  const list = problems.flat().filter(Boolean);
  console.error(list.map((p) => `✗ ${p}`).join('\n'));
  console.error(`\n${list.length} problem(s)`);
  process.exit(1);
}

/** Exits 1 when problems is non-empty, otherwise prints the summary lines and the marker. */
export function finish(problems, lines, marker) {
  if (problems.length) fail(problems);
  for (const l of [].concat(lines)) if (l) console.log(l);
  console.log(marker);
}

/** Runs git in the repository and returns trimmed stdout. */
export function git(args, opts = {}) {
  return execFileSync('git', args, { cwd: opts.cwd || ROOT, encoding: opts.encoding || 'utf8', maxBuffer: 256 * 1024 * 1024, input: opts.input }).toString().trim();
}

/** The commit this branch started from: the merge base of HEAD and origin/main. */
export function baseCommit() {
  try { return git(['merge-base', 'HEAD', 'origin/main']); } catch { fail('origin/main is not available: fetch it first (git fetch --depth=50 origin main)'); }
}

/** Runs a command and returns { status, out } with stdout and stderr combined. */
export function run(cmd, args, cwd = ROOT, extraEnv = {}) {
  const r = spawnSync(cmd, args, { cwd, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, env: { ...process.env, ...extraEnv } });
  return { status: r.status, out: `${r.stdout || ''}${r.stderr || ''}`, error: r.error };
}

/**
 * Copies the working tree (tracked files and untracked ones that aren't ignored) into a new temporary
 * folder, so a negative control can mutate it without touching the repository. Returns its path.
 */
const tmpDirs = new Set();
process.on('exit', () => { for (const d of tmpDirs) rmSync(d, { recursive: true, force: true }); });

/** A new empty temporary folder, removed when the oracle exits. */
export function tmpDir(label = 'vici-gate') {
  const dir = mkdtempSync(join(tmpdir(), `${label}-`));
  tmpDirs.add(dir);
  return dir;
}

export function tmpCopy(label = 'vici-gate') {
  const dir = tmpDir(label);
  const files = git(['ls-files', '-z', '-co', '--exclude-standard']).split('\0').filter(Boolean);
  for (const f of files) {
    if (!existsSync(join(ROOT, f))) continue; // deleted in the working tree
    mkdirSync(dirname(join(dir, f)), { recursive: true });
    copyFileSync(join(ROOT, f), join(dir, f));
  }
  return dir;
}

export const removeTmp = (dir) => { tmpDirs.delete(dir); rmSync(dir, { recursive: true, force: true }); };

/** Text of the section under a markdown heading (## or ###), up to the next heading of the same or a higher level. */
export function section(md, heading) {
  const lines = md.split('\n');
  const want = heading.trim().toLowerCase();
  const start = lines.findIndex((l) => /^#{2,4}\s/.test(l) && l.replace(/^#+\s*/, '').trim().toLowerCase() === want);
  if (start < 0) return null;
  const level = lines[start].match(/^#+/)[0].length;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    const m = lines[i].match(/^(#+)\s/);
    if (m && m[1].length <= level) { end = i; break; }
  }
  return lines.slice(start + 1, end).join('\n');
}

/** The first markdown table in text, as rows keyed by lower-case header names. */
export function table(text) {
  if (!text) return null;
  const lines = text.split('\n');
  const first = lines.findIndex((l) => l.trim().startsWith('|'));
  if (first < 0) return null;
  const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  const head = cells(lines[first]).map((h) => h.toLowerCase());
  const rows = [];
  for (let i = first + 2; i < lines.length && lines[i].trim().startsWith('|'); i++) {
    const c = cells(lines[i]);
    rows.push(Object.fromEntries(head.map((h, j) => [h, c[j] ?? ''])));
  }
  return { head, rows };
}

/** The table under a heading of the rework record; fails when the heading or its table is missing. */
export function reworkTable(heading) {
  const path = reworkPath();
  const t = table(section(read(path), heading));
  if (!t) fail(`${path}: no table under the heading "${heading}"`);
  return t;
}

/** Victor's profile, the one source of his addresses. */
export const profile = () => JSON.parse(read('src/brand/profile.json'));

/** Generated pages and starters, as the repository's own checks list them. */
export async function sitePages() {
  const m = await import(pathToFileURL(join(ROOT, 'scripts/lib/files.mjs')).href);
  return m.sitePages();
}

/** Loads Playwright: locally, through PLAYWRIGHT_MODULE, or from the global npm folder. */
export function playwright() {
  const require = createRequire(import.meta.url);
  const candidates = ['playwright', process.env.PLAYWRIGHT_MODULE].filter(Boolean);
  try { candidates.push(join(execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim(), 'playwright')); } catch { /* no npm */ }
  for (const c of candidates) { try { return require(c); } catch { /* next */ } }
  fail('Playwright is not installed (npm i -g playwright && npx playwright install chromium)');
}

export const fileUrl = (rel, root = ROOT) => pathToFileURL(join(root, rel)).href;
