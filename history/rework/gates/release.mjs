#!/usr/bin/env node
// Release oracles for 2.0.0.
//   version    (G42) package.json, dist/tokens.json, dist/vici.js and the vici plugin read 2.0.0, every pinned
//                    jsDelivr address is @v2.0.0, and no built page, README, llms.txt, integration, DESIGN.md or
//                    skill file still names a Vici 1.x version (CHANGELOG, the migration guide and history/ may)
//   changelog  (G43) CHANGELOG.md has a 2.0.0 entry that lists its breaking changes and links the migration guide
//   migration  (G44) the migration guide names every class and custom property of 1.x that 2.0 no longer ships,
//                    one by one or through a prefix written with a trailing * (".vc-tint-*", "--vc-merlot-*")
import { read, exists, git, baseCommit, finish, fail, sitePages } from './lib.mjs';

const mode = process.argv[2];
const problems = [];
const V = '2.0.0';

/** The files under rel that the repository ships: tracked, or new and not ignored, so a local cache (__pycache__/) is left out. */
function shipped(rel) {
  if (!exists(rel)) return [];
  return git(['ls-files', '-co', '--exclude-standard', '--', rel]).split('\n').filter((f) => f && exists(f));
}
function migrationGuide(pages) {
  return ['MIGRATION.md', ...pages.filter((p) => /migrat/i.test(p))].find((p) => exists(p));
}

if (mode === 'version') {
  const pkg = JSON.parse(read('package.json'));
  if (pkg.version !== V) problems.push(`package.json reads ${pkg.version}`);
  if (exists('dist/tokens.json')) { const t = JSON.parse(read('dist/tokens.json')); if (t.version && t.version !== V) problems.push(`dist/tokens.json reads ${t.version}`); }
  if (!/version\s*[:=]\s*['"]2\.0\.0['"]/.test(read('dist/vici.js'))) problems.push('dist/vici.js does not set its version to 2.0.0');
  const pj = 'integrations/claude/.claude-plugin/plugin.json';
  if (!exists(pj)) problems.push(`${pj} is missing`); else if (JSON.parse(read(pj)).version !== V) problems.push(`${pj} reads ${JSON.parse(read(pj)).version}`);
  const pages = await sitePages();
  const guide = migrationGuide(pages);
  const files = [...pages, 'README.md', 'llms.txt', 'DESIGN.md', ...shipped('integrations'), ...shipped('dist').filter((f) => /\.(css|js|json)$/.test(f))]
    .filter((f) => exists(f) && f !== guide && !/\.(png|jpe?g|woff2?)$/.test(f));
  let pins = 0;
  for (const f of new Set(files)) {
    const s = read(f);
    for (const m of s.matchAll(/ViciDesign@(v?[\w.-]+)/g)) { pins++; if (m[1] !== `v${V}`) problems.push(`${f}: pinned to @${m[1]}`); }
    for (const m of s.matchAll(/\bVici(?: Design System)?\s+v?(1\.\d+\.\d+)\b/g)) problems.push(`${f}: names Vici ${m[1]}`);
  }
  if (!pins) problems.push('no pinned jsDelivr address found: wrong files or pattern');
  finish(problems, `package.json, dist and the plugin read ${V}; ${pins} pinned addresses read @v${V}; no page names Vici 1.x.`, 'VERSION 2.0.0 EVERYWHERE');
} else if (mode === 'changelog') {
  const log = read('CHANGELOG.md');
  const m = log.match(/^## \[?2\.0\.0\]?[^\n]*\n([\s\S]*?)(?=^## )/m);
  if (!m) fail('CHANGELOG.md has no 2.0.0 entry');
  if (!/breaking/i.test(m[1])) problems.push('the 2.0.0 entry has no breaking changes section');
  if (!/\]\([^)]*migrat[^)]*\)/i.test(m[1])) problems.push('the 2.0.0 entry does not link the migration guide');
  if (m[1].trim().split('\n').length < 10) problems.push('the 2.0.0 entry is shorter than ten lines');
  finish(problems, `CHANGELOG.md 2.0.0: ${m[1].trim().split('\n').length} lines, breaking changes listed, migration guide linked.`, 'CHANGELOG 2.0.0 OK');
} else if (mode === 'migration') {
  const pages = await sitePages();
  const guide = migrationGuide(pages);
  if (!guide) fail('no migration guide (MIGRATION.md or a docs page named migrat…)');
  const text = read(guide);
  const base = baseCommit();
  const names = (css) => ({
    classes: new Set([...css.matchAll(/\.(vc-[a-z0-9_-]+)/g)].map((x) => `.${x[1]}`)),
    props: new Set([...css.matchAll(/(--vc-[a-z0-9-]+)\s*:/g)].map((x) => x[1])),
  });
  const old = names(git(['show', `${base}:dist/vici.css`]));
  const now = names(read('dist/vici.css'));
  const prefixes = [...text.matchAll(/(\.vc-[\w-]*|--vc-[\w-]*)\*/g)].map((x) => x[1]);
  const covered = (n) => text.includes(n) || prefixes.some((p) => n.startsWith(p));
  const removed = [...[...old.classes].filter((c) => !now.classes.has(c)), ...[...old.props].filter((p) => !now.props.has(p))];
  const missing = removed.filter((n) => !covered(n));
  for (const n of missing.slice(0, 40)) problems.push(`${guide} does not name ${n}`);
  if (missing.length > 40) problems.push(`…and ${missing.length - 40} more`);
  finish(problems, `${guide} names all ${removed.length} classes and custom properties of 1.x that 2.0 removes or renames.`, 'MIGRATION COVERS EVERY REMOVED NAME');
} else {
  fail('usage: node release.mjs version|changelog|migration');
}
