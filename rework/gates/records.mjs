#!/usr/bin/env node
// Oracles over the rework record (REWORK.md, later history/REWORK.md). Each mode reads one table, checks
// it against the repository where it can (git, package.json, the files named), and prints its marker only
// when every row holds. The table formats are defined in REWORK.md's "How the gates read this file".
//   decisions       (G3)  every decision is answered or listed as open
//   inventory       (G18) every 1.x check, component and rule function has a fate; kept rules name a wired
//                         check; every drop carries Victor's approval
//   requirements    (G17) every requirement from the brief is listed with a wired check or reviewed evidence
//   changed-checks  (G23) every check script changed since main is listed with its reason
//   health          (G24) the Phase 7 Design Health Score beats the Phase 1 baseline on every reviewed page
//   jobs            (G25) the Phase 7 steve-jobs-design-review verdict is INSANELY GREAT where one was taken
//   heuristics      (G26) Phase 7 ux-heuristics found nothing of severity 3 or 4, and the trunk test passed
//   finish          (G29) Impeccable's finish reviewer said ship on every surface, or its open items are listed
//   unslop          (G30) every unslop item on the starters and the home page passes or has an approved answer
//   hallmark        (G31) every Hallmark finding on the landing starter is fixed or has an approved answer
//   egm             (G30) egm-review-loop left no blocker or major finding open on its three documents, and
//                   converged on each: REWORK.md's EGM section says "- <document>: converged after round N"
import { read, exists, git, baseCommit, reworkTable, finish, fail, section, reworkPath } from './lib.mjs';

const mode = process.argv[2];
const problems = [];
const lines = [];
const low = (s) => (s || '').toLowerCase();
const empty = (s) => !s || /^[-—–\s]*$/.test(s);

const pkg = JSON.parse(read('package.json'));
const chains = `${pkg.scripts?.check || ''} ${pkg.scripts?.['check:render'] || ''}`;
/** A script is wired when a check chain runs it, or when a wired script imports it. */
function wired(path, seen = new Set()) {
  if (seen.has(path)) return false;
  seen.add(path);
  if (chains.includes(path)) return true;
  const base = path.split('/').pop();
  const importers = git(['ls-files', 'scripts']).split('\n').filter((f) => f.endsWith('.mjs') && f !== path && exists(f) && read(f).includes(base));
  return importers.some((f) => wired(f, seen));
}
const scriptsIn = (cell) => [...(cell || '').matchAll(/scripts\/[\w./-]+\.mjs/g)].map((m) => m[0]);

if (mode === 'decisions') {
  const { rows } = reworkTable('Decisions');
  if (!rows.length) problems.push('the Decisions table has no rows');
  for (const r of rows) {
    const st = low(r.status);
    if (st.startsWith('answered')) { if (empty(r.answer)) problems.push(`${r.id}: answered without an answer`); }
    else if (!st.startsWith('open')) problems.push(`${r.id}: status "${r.status}" is neither answered nor open`);
  }
  const open = rows.filter((r) => low(r.status).startsWith('open')).length;
  finish(problems, `${rows.length} decisions: ${rows.length - open} answered, ${open} listed as open.`, 'DECISIONS ACCOUNTED FOR');
} else if (mode === 'inventory') {
  const { rows } = reworkTable('Inventory');
  const text = rows.map((r) => `${r.name} ${r.check} ${r.reason}`).join('\n');
  const covers = (name) => {
    if (text.includes(name)) return true;
    return [...text.matchAll(/\.?(vc-[\w-]*)\*/g)].some((m) => name.replace(/^\./, '').startsWith(m[1]));
  };
  for (const r of rows) {
    const fate = low(r.fate);
    if (!['keep', 'change', 'drop', 'new'].includes(fate)) problems.push(`${r.id}: fate "${r.fate}" is not keep, change, drop or new`);
    if (fate === 'drop' && !/approved/i.test(r.reason)) problems.push(`${r.id}: dropped without Victor's approval in its reason`);
    if (fate !== 'drop') for (const s of scriptsIn(r.check)) {
      if (!exists(s)) problems.push(`${r.id}: ${s} does not exist`);
      else if (!wired(s)) problems.push(`${r.id}: ${s} is not run by npm run check or check:render`);
    }
  }
  const base = baseCommit();
  const baseFiles = git(['ls-tree', '-r', '--name-only', base, '--', 'scripts']).split('\n');
  for (const f of baseFiles.filter((f) => /^scripts\/check-[\w-]+\.mjs$/.test(f))) if (!covers(f.split('/').pop().replace('.mjs', ''))) problems.push(`the 1.x check ${f} has no row`);
  const blocks = [...new Set([...git(['show', `${base}:dist/vici.css`]).matchAll(/\.vc-([a-z0-9-]+?)(?=__|--|[^a-z0-9-])/g)].map((m) => `vc-${m[1]}`))];
  for (const b of blocks) if (!covers(b)) problems.push(`the 1.x class root ${b} has no row`);
  const fns = new Set();
  for (const f of baseFiles.filter((f) => /^scripts\/lib\/[\w-]+\.mjs$/.test(f))) for (const m of git(['show', `${base}:${f}`]).matchAll(/export (?:async )?function (\w+Problems)\b/g)) fns.add(m[1]);
  for (const fn of fns) if (!covers(fn)) problems.push(`the 1.x rule ${fn}() has no row`);
  finish(problems, `${rows.length} inventory rows cover ${blocks.length} 1.x class roots, ${fns.size} rule functions and every 1.x check; kept rules name wired checks; drops are approved.`, 'INVENTORY ACCOUNTED FOR');
} else if (mode === 'requirements') {
  const { rows } = reworkTable('Requirements');
  const all = low(rows.map((r) => r.requirement).join('\n'));
  const NEEDED = ['framework', 'offline', 'third-party', 'self-hosted', 'wcag', 'keyboard', 'focus', 'reduced motion', 'contrast themes', '320', 'light and dark', 'british english', 'german', 'translatable', 'tabular figures', 'colour-blind', 'unit', 'print', 'npm run check'];
  for (const k of NEEDED) if (!all.includes(k)) problems.push(`no requirement mentions "${k}"`);
  for (const r of rows) {
    const s = scriptsIn(r.check);
    if (s.length) for (const f of s) { if (!exists(f)) problems.push(`${r.id}: ${f} does not exist`); else if (!wired(f)) problems.push(`${r.id}: ${f} is not run by npm run check or check:render`); }
    else if (!/review/i.test(r.check) || empty(r.evidence)) problems.push(`${r.id}: no check script and no reviewed evidence`);
  }
  finish(problems, `${rows.length} requirements, each with a wired check or reviewed evidence.`, 'REQUIREMENTS MAPPED TO CHECKS');
} else if (mode === 'changed-checks') {
  const base = baseCommit();
  const changed = new Set();
  for (const l of git(['diff', '--name-status', base, '--', 'scripts', 'package.json']).split('\n').filter(Boolean)) {
    const parts = l.split('\t');
    for (const p of parts.slice(1)) changed.add(p);
  }
  for (const f of git(['ls-files', '--others', '--exclude-standard', '--', 'scripts']).split('\n').filter(Boolean)) changed.add(f);
  const relevant = [...changed].filter((f) => /^scripts\/(check-[\w-]+|lib\/[\w-]+)\.mjs$/.test(f));
  if (changed.has('package.json')) {
    const old = JSON.parse(git(['show', `${base}:package.json`])).scripts || {};
    if (old.check !== pkg.scripts?.check || old['check:render'] !== pkg.scripts?.['check:render']) relevant.push('package.json');
  }
  const { rows } = reworkTable('Changed checks');
  for (const f of new Set(relevant)) {
    const row = rows.find((r) => r.check.includes(f) || r.check.includes(f.split('/').pop()));
    if (!row) problems.push(`${f} changed since main and is not listed`);
    else if (empty(row.reason)) problems.push(`${f} is listed without a reason`);
  }
  finish(problems, `${new Set(relevant).size} changed check file(s) since ${base.slice(0, 7)}, each listed with its reason.`, 'CHANGED CHECKS LISTED');
} else if (['health', 'jobs'].includes(mode)) {
  const before = reworkTable('Phase 1 baseline').rows;
  const after = reworkTable('Phase 7 final').rows;
  const match = (b) => after.find((a) => low(a.page) === low(b.page) || low(a.replaces) === low(b.page));
  const num = (s) => Number((s || '').match(/(\d+(?:\.\d+)?)\s*\/\s*40/)?.[1]);
  if (mode === 'health') {
    const scored = before.filter((b) => !Number.isNaN(num(b['design health score'])));
    if (scored.length < 4) problems.push(`the baseline scores ${scored.length} pages; Phase 1 reviews four`);
    for (const b of scored) {
      const a = match(b);
      if (!a) problems.push(`${b.page}: no Phase 7 row`);
      else if (Number.isNaN(num(a['design health score']))) problems.push(`${b.page}: no Phase 7 Design Health Score`);
      else if (!(num(a['design health score']) > num(b['design health score']))) problems.push(`${b.page}: ${a['design health score']} does not beat ${b['design health score']}`);
    }
    finish(problems, scored.map((b) => `${b.page}: ${b['design health score']} → ${match(b)?.['design health score']}`), 'HEALTH SCORES BEAT BASELINE');
  } else {
    const judged = before.filter((b) => !empty(b['jobs verdict']));
    if (judged.length < 2) problems.push(`the baseline has ${judged.length} Jobs verdicts; Phase 1 takes two`);
    for (const b of judged) {
      const a = match(b);
      if (!a || !/^INSANELY GREAT\b/.test((a['jobs verdict'] || '').trim())) problems.push(`${b.page}: the Phase 7 verdict is "${a?.['jobs verdict'] || 'missing'}"`);
    }
    finish(problems, judged.map((b) => `${b.page}: ${b['jobs verdict']} → ${match(b)?.['jobs verdict']}`), 'JOBS VERDICTS INSANELY GREAT');
  }
} else if (mode === 'heuristics') {
  const findings = reworkTable('Phase 7 heuristic findings').rows;
  for (const f of findings) if (/^[34]\b/.test((f.severity || '').trim())) problems.push(`severity ${f.severity}: ${f.issue}`);
  const trunk = reworkTable('Phase 7 trunk test').rows;
  if (trunk.length < 4) problems.push(`the trunk test covers ${trunk.length} page types`);
  for (const t of trunk) for (const k of ['1280 px', '375 px']) if (!/^pass/i.test(t[k] || '')) problems.push(`trunk test, ${t['page type']} at ${k}: "${t[k]}"`);
  finish(problems, `${findings.length} Phase 7 findings, none of severity 3 or 4; the trunk test passes on ${trunk.length} page types.`, 'NO SEVERITY 3 OR 4');
} else if (mode === 'finish') {
  const { rows } = reworkTable('Finish reviewer');
  const need = [['phase 4', 4], ['home', 1], ['getting started|start', 1], ['app starter', 1], ['landing', 1]];
  for (const [re, n] of need) {
    const got = rows.filter((r) => new RegExp(re, 'i').test(`${r.surface} phase ${r.phase}`)).length;
    if (got < n) problems.push(`the finish reviewer has ${got} row(s) for /${re}/, needs ${n}`);
  }
  for (const r of rows) if (!/^ship\b/i.test(r.verdict) && empty(r['open items'])) problems.push(`${r.surface}: verdict "${r.verdict}" without its open items listed`);
  finish(problems, `${rows.length} finish reviews: ${rows.filter((r) => /^ship\b/i.test(r.verdict)).length} ship, the rest with open items listed.`, 'FINISH REVIEW ACCOUNTED FOR');
} else if (mode === 'unslop') {
  const { rows } = reworkTable('Unslop');
  for (const p of ['home', 'app', 'dashboard', 'landing', 'blank']) if (!rows.some((r) => low(r.page).includes(p))) problems.push(`no unslop rows for ${p}`);
  for (const r of rows) if (!/^(pass|fixed)/i.test(r.result) && !/approved/i.test(r.answer)) problems.push(`${r.page}, ${r.item}: "${r.result}" without an approved answer`);
  finish(problems, `${rows.length} unslop items on the home page and the four starters pass or carry an approved answer.`, 'UNSLOP ACCOUNTED FOR');
} else if (mode === 'hallmark') {
  const { rows } = reworkTable('Hallmark');
  if (!rows.length) problems.push('no Hallmark audit rows (write "none" as the result if it found nothing)');
  for (const r of rows) if (!/^(fixed|none)/i.test(r.result) && !/approved/i.test(r.answer)) problems.push(`${r.finding}: "${r.result}" without an approved answer`);
  finish(problems, `${rows.length} Hallmark findings, each fixed or answered with an approved choice.`, 'HALLMARK ACCOUNTED FOR');
} else if (mode === 'egm') {
  const { rows } = reworkTable('EGM');
  for (const d of ['design.md', 'migration', 'skill']) if (!rows.some((r) => low(r.document).includes(d))) problems.push(`no EGM rows for ${d}`);
  for (const r of rows) if (/blocker|major/i.test(r.severity) && !/^(fixed|closed|resolved)/i.test(r.status)) problems.push(`${r.document}: ${r.severity} finding still ${r.status}: ${r.finding}`);
  // Fixing a round's findings doesn't end the loop: it converges after two clean rounds in a row, and the record says so.
  const egmText = section(read(reworkPath()), 'EGM') || '';
  for (const d of ['DESIGN.md', 'the migration guide', 'the Vici skill']) if (!new RegExp(`^- ${d.replace('.', '\\.')}: converged after round \\d+`, 'mi').test(egmText)) problems.push(`the EGM section doesn't say that the loop converged on ${d} ("- ${d}: converged after round N")`);
  finish(problems, `${rows.length} EGM rows across DESIGN.md, the migration guide and the Vici skill; no blocker or major open.`, 'EGM NO BLOCKER OR MAJOR OPEN');
} else {
  fail('usage: node records.mjs decisions|inventory|requirements|changed-checks|health|jobs|heuristics|finish|unslop|hallmark|egm');
}
