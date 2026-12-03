#!/usr/bin/env node
// Oracles over files the rework delivers. Each mode prints its marker only when every assertion holds.
//   design-md        (G32) DESIGN.md and .impeccable/design.json are committed, and every colour in DESIGN.md's
//                          frontmatter is named after a light-theme semantic token and has its value
//   plugin           (G35) the vici plugin: .claude-plugin/marketplace.json lists it from integrations/claude/,
//                          its plugin.json names it, it holds exactly one skill with a name and a description,
//                          no bin/ folder, and `claude plugin validate` passes where the command exists
//   skill-test       (G37) the page a fresh agent built from the Vici skill alone passes the byline, guide and
//                          writing checks (bylineProblems, guideProblems, writingProblems)
//   diagram-profile  (G39) integrations/diagram-design/vici.md is committed and every colour in it is a token value
//   specimens        (G49) rework/specimens/manifest.json lists the four specimens of the chosen direction rebuilt
//                          on the real system with light and dark screenshots, and the challenger's four
//   history          (G45) V2_PLAN.md, REWORK.md and rework/ live under history/ and no longer at the root
//   pr               (G46) the pull request from rework/ground-up is open, ready for review and not merged
//   relative-links   (G48) no built page links to the docs' own host or to a root-absolute path
//   addresses        (G52) every page 1.x published (at the branch's base on main) still resolves: the file
//                          is kept, or it is a redirect page whose refresh target exists
import { readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, read, exists, git, run, finish, fail, sitePages } from './lib.mjs';

const mode = process.argv[2];
const problems = [];
const tracked = (rel) => { try { git(['ls-files', '--error-unmatch', rel]); return true; } catch { return false; } };
const hexes = (s) => [...s.matchAll(/#[0-9a-fA-F]{6}\b/g)].map((m) => m[0].toLowerCase());
function tokenValues(obj, out = new Set()) {
  if (typeof obj === 'string') { for (const h of hexes(obj)) out.add(h); }
  else if (obj && typeof obj === 'object') for (const v of Object.values(obj)) tokenValues(v, out);
  return out;
}
const firstExisting = (...paths) => paths.find((p) => exists(p));

if (mode === 'design-md') {
  if (!exists('DESIGN.md')) fail('DESIGN.md does not exist');
  for (const f of ['DESIGN.md', '.impeccable/design.json']) if (!exists(f) || !tracked(f)) problems.push(`${f} is not committed`);
  const fm = read('DESIGN.md').match(/^---\n([\s\S]*?)\n---/);
  if (!fm) fail('DESIGN.md has no frontmatter');
  const block = fm[1].match(/^colors:\n((?:[ \t]+.*\n?)+)/m);
  if (!block) fail('DESIGN.md frontmatter has no colors');
  const colours = [...block[1].matchAll(/^[ \t]+([\w-]+):\s*["']?(#[0-9a-fA-F]{3,8})["']?/gm)].map((m) => [m[1], m[2].toLowerCase()]);
  if (colours.length < 4) problems.push(`DESIGN.md frontmatter names ${colours.length} colours`);
  const tokens = JSON.parse(read('dist/tokens.json'));
  const light = tokens.light || tokens.themes?.light || tokens.semantic?.light;
  if (!light) fail('dist/tokens.json has no light theme map');
  const val = (v) => (typeof v === 'string' ? v : v?.value || v?.$value || '').toLowerCase();
  for (const [name, hex] of colours) {
    if (!(name in light)) problems.push(`colors.${name} is not a light-theme semantic token`);
    else if (val(light[name]) !== hex) problems.push(`colors.${name} is ${hex}, the token is ${val(light[name])}`);
  }
  finish(problems, `DESIGN.md: ${colours.length} frontmatter colours, each a light-theme semantic token with its value; DESIGN.md and its sidecar are committed.`, 'DESIGN.md MATCHES TOKENS');
} else if (mode === 'plugin') {
  if (!exists('.claude-plugin/marketplace.json')) fail('.claude-plugin/marketplace.json does not exist');
  let market;
  try { market = JSON.parse(read('.claude-plugin/marketplace.json')); } catch (e) { fail(`marketplace.json is not valid JSON: ${e.message}`); }
  const entry = (market.plugins || []).find((p) => p.name === 'vici');
  if (!entry) fail('marketplace.json lists no plugin named "vici"');
  const src = typeof entry.source === 'string' ? entry.source : entry.source?.path || '';
  const dir = src.replace(/^\.\//, '').replace(/\/$/, '');
  if (dir !== 'integrations/claude') problems.push(`the vici plugin's source is "${src}", not ./integrations/claude`);
  if (!exists(`${dir}/.claude-plugin/plugin.json`)) fail(`${dir}/.claude-plugin/plugin.json does not exist`);
  const plugin = JSON.parse(read(`${dir}/.claude-plugin/plugin.json`));
  if (plugin.name !== 'vici') problems.push(`plugin.json names "${plugin.name}"`);
  const skillsDir = join(ROOT, dir, 'skills');
  const skills = existsSync(skillsDir) ? readdirSync(skillsDir).filter((d) => existsSync(join(skillsDir, d, 'SKILL.md'))) : [];
  if (skills.length !== 1) problems.push(`the plugin holds ${skills.length} skills, not one`);
  for (const s of skills) {
    const md = read(`${dir}/skills/${s}/SKILL.md`).match(/^---\n([\s\S]*?)\n---/);
    if (!md || !/^name:\s*\S/m.test(md[1]) || !/^description:\s*\S/m.test(md[1])) problems.push(`skills/${s}/SKILL.md lacks a name or a description in its frontmatter`);
  }
  if (existsSync(join(ROOT, dir, 'bin'))) problems.push(`${dir}/bin exists`);
  const lines = [`marketplace.json lists vici from ./${dir}; plugin.json names vici; one skill (${skills.join(', ')}); no bin/.`];
  const which = run('sh', ['-c', 'command -v claude'], ROOT);
  if (which.status === 0 && which.out.trim()) {
    for (const target of ['.', dir]) {
      const r = run('claude', ['plugin', 'validate', target], ROOT);
      if (/unknown command|not a command|did you mean/i.test(r.out)) { lines.push('`claude plugin validate` does not exist in this CLI; structural validation only.'); break; }
      if (r.status !== 0) problems.push(`claude plugin validate ${target} exited ${r.status}: ${r.out.trim().split('\n').slice(-5).join(' / ')}`);
      else lines.push(`claude plugin validate ${target} passed.`);
    }
  } else lines.push('The claude CLI is not installed here; structural validation only.');
  finish(problems, lines, 'VICI PLUGIN VALID');
} else if (mode === 'skill-test') {
  const dir = firstExisting('rework/skill-test', 'history/rework/skill-test');
  if (!dir) fail('no rework/skill-test/ folder with the page the fresh agent built');
  const pages = readdirSync(join(ROOT, dir)).filter((f) => f.endsWith('.html'));
  if (!pages.length) fail(`${dir} holds no HTML page`);
  const lib = async (file, fn) => {
    const m = await import(pathToFileURL(join(ROOT, 'scripts/lib', file)).href).catch(() => null);
    if (!m || typeof m[fn] !== 'function') fail(`scripts/lib/${file} exports no ${fn}(); point this oracle at its successor`);
    return m[fn];
  };
  const checks = { byline: await lib('byline.mjs', 'bylineProblems'), guide: await lib('guide.mjs', 'guideProblems'), writing: await lib('writing.mjs', 'writingProblems') };
  for (const p of pages) {
    const html = read(`${dir}/${p}`);
    for (const [name, fn] of Object.entries(checks)) {
      const out = fn(html);
      if (out.length) problems.push(`${dir}/${p}: ${name}: ${out.slice(0, 5).join('; ')}`);
    }
  }
  finish(problems, `${pages.length} page(s) a fresh agent built from the Vici skill pass the byline, guide and writing checks.`, 'SKILL TEST PAGE PASSES');
} else if (mode === 'diagram-profile') {
  const f = 'integrations/diagram-design/vici.md';
  if (!exists(f)) fail(`${f} does not exist`);
  if (!tracked(f)) problems.push(`${f} is not committed`);
  const used = [...new Set(hexes(read(f)))];
  if (used.length < 3) problems.push(`${f} names ${used.length} colours`);
  const values = tokenValues(JSON.parse(read('dist/tokens.json')));
  for (const h of used) if (!values.has(h)) problems.push(`${f}: ${h} is not a token value`);
  finish(problems, `${f}: ${used.length} colours, all token values.`, 'DIAGRAM PROFILE MATCHES TOKENS');
} else if (mode === 'specimens') {
  const dir = firstExisting('rework/specimens', 'history/rework/specimens');
  if (!dir || !exists(`${dir}/manifest.json`)) fail('rework/specimens/manifest.json does not exist');
  const m = JSON.parse(read(`${dir}/manifest.json`));
  const KINDS = ['docs', 'screen', 'guide', 'hero'];
  const at = (f) => `${dir}/${f}`;
  for (const [who, system] of [[m.direction, true], [m.challenger, false]]) {
    if (!who) { problems.push(`the manifest names no ${system ? 'chosen direction' : 'challenger'}`); continue; }
    for (const k of KINDS) {
      const s = (m.specimens || []).find((x) => x.direction === who && x.kind === k && (!system || x.system));
      if (!s) { problems.push(`${who}: no ${k} specimen${system ? ' rebuilt on the system' : ''}`); continue; }
      for (const f of [s.html, s.light, s.dark]) if (!f || !exists(at(f))) problems.push(`${who}, ${k}: ${f || 'a file'} is missing`);
      if (system && s.html && exists(at(s.html)) && !/href="[^"]*dist\/vici(\.min)?\.css"/.test(read(at(s.html)))) problems.push(`${who}, ${k}: ${s.html} does not load dist/vici.css`);
    }
  }
  finish(problems, `${dir}: the four specimens of ${m.direction} on the real system and of ${m.challenger}, each in light and dark.`, 'SPECIMENS PRESENT');
} else if (mode === 'history') {
  for (const f of ['history/V2_PLAN.md', 'history/REWORK.md', 'history/rework/GATES.md']) if (!exists(f)) problems.push(`${f} is missing`);
  for (const f of ['V2_PLAN.md', 'REWORK.md', 'rework']) if (exists(f)) problems.push(`${f} is still at the root`);
  finish(problems, 'V2_PLAN.md, REWORK.md and rework/ are in history/.', 'RECORDS IN HISTORY');
} else if (mode === 'pr') {
  // REST, not GraphQL: Claude Code sessions reach GitHub's REST API only.
  const r = run('gh', ['api', 'repos/VictorPflueger/ViciDesign/pulls?head=VictorPflueger:rework/ground-up&state=all&per_page=10'], ROOT);
  if (r.status !== 0) fail(`gh api failed: ${r.out.trim().split('\n').slice(0, 3).join(' ')}`);
  const prs = JSON.parse(r.out.slice(r.out.indexOf('[')));
  if (prs.length !== 1) fail(`${prs.length} pull requests from rework/ground-up`);
  const pr = prs[0];
  if (pr.state !== 'open') problems.push(`pull request #${pr.number} is ${pr.state}`);
  if (pr.merged_at) problems.push(`pull request #${pr.number} was merged`);
  if (pr.draft) problems.push(`pull request #${pr.number} is still a draft`);
  if (pr.base?.ref !== 'main') problems.push(`pull request #${pr.number} targets ${pr.base?.ref}`);
  finish(problems, `Pull request #${pr.number} (${pr.html_url}) is open against main and ready for review.`, 'PULL REQUEST READY, NOT MERGED');
} else if (mode === 'relative-links') {
  const pages = await sitePages();
  let relative = 0;
  for (const p of pages) {
    const html = read(p);
    // An anchor whose visible text is the address itself names where the docs live; that may stay absolute.
    const mentions = new Set([...html.matchAll(/<a\b[^>]*\shref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)]
      .filter((m) => m[2].replace(/<[^>]+>/g, '').includes('victorpflueger.github.io/ViciDesign')).map((m) => m.index));
    for (const m of html.matchAll(/<(?:a|link|script|img|source|iframe)\b[^>]*?\s(?:href|src)="([^"]*)"/g)) {
      const u = m[1];
      if (mentions.has(m.index)) continue;
      if (/^https?:\/\/victorpflueger\.github\.io\/ViciDesign\b/i.test(u)) problems.push(`${p}: links to the published docs: ${u}`);
      else if (/^\/(?!\/)/.test(u)) problems.push(`${p}: root-absolute link ${u}`);
      else if (!/^(https?:|mailto:|data:|#|\/\/)/.test(u)) relative++;
    }
  }
  if (!relative) problems.push('no relative links found: wrong pages or pattern');
  finish(problems, `${pages.length} pages: ${relative} relative links, none to the docs' own host or a root-absolute path.`, 'DOCS LINKS RELATIVE');
} else if (mode === 'addresses') {
  const base = git(['merge-base', 'HEAD', 'origin/main']);
  const SKIPPED = /^(src|dist|assets|node_modules|rework|history|\.impeccable|\.hallmark|\.unlazy|\.git)\//;
  const old = git(['ls-tree', '-r', '--name-only', base]).split('\n').filter((p) => p.endsWith('.html') && !SKIPPED.test(p));
  if (old.length < 30) fail(`only ${old.length} pages found at ${base.slice(0, 7)}: wrong base or pattern`);
  let kept = 0, redirected = 0;
  for (const p of old) {
    if (!exists(p)) { problems.push(`${p} is gone and has no redirect page`); continue; }
    const refresh = read(p).match(/<meta\s+http-equiv=["']refresh["']\s+content=["']\s*\d+\s*;\s*url=([^"']+)["']/i);
    if (!refresh) { kept++; continue; }
    const target = join(p, '..', refresh[1].split('#')[0]);
    if (!exists(target)) problems.push(`${p} redirects to ${refresh[1]}, which does not exist`);
    else if (!read(p).includes(`href="${refresh[1]}"`)) problems.push(`${p} redirects without a link to ${refresh[1]} for readers without refresh`);
    else redirected++;
  }
  finish(problems, `${old.length} addresses from ${base.slice(0, 7)}: ${kept} kept, ${redirected} redirected.`, 'EVERY 1.X ADDRESS RESOLVES');
} else {
  fail('usage: node artefacts.mjs design-md|plugin|skill-test|diagram-profile|specimens|history|pr|relative-links|addresses');
}
