#!/usr/bin/env node
// An unknown never looks like a finding (guidelines/data-viz.html#unknowns). Prototypes import provisionalProblems()
// from scripts/lib/provisional.mjs, and the vici skill's check-page.mjs runs it on every page. This check proves the
// function on planted pages, Sovereignty Assessment's own shapes among them, and on clean ones, then holds the
// starters and the pages that show the state to it.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, read } from './lib/files.mjs';
import { provisionalProblems } from './lib/provisional.mjs';

export { provisionalProblems };

const stat = (value, note, attrs = ' data-vc-provisional') => `<div class="vc-stat" data-vc-kpi="Weakest essential block"${attrs}><p class="vc-stat__label">Weakest essential block</p><p class="vc-stat__value">${value}</p><p class="vc-stat__note">${note}</p></div>`;
const planted = {
  'a provisional figure that says it only in its mark': stat('Level 2 of 4', 'Software platform under ELSTER'),
  'a provisional cell in a table with no word': '<table><tr><td data-vc-provisional>2</td></tr></table>',
  'a legend that mixes provisional and evidenced values': `${stat('Level 2 of 4, provisional', 'maker not determined')}<ul class="vc-legend"><li><span class="vc-legend__key"></span>Level 2</li></ul>`,
  'an unchecked part that reads passed': '<p data-vc-check="unchecked">eID servers: passed</p>',
  'an unchecked part that says nothing of it': '<li data-vc-check="unchecked">AusweisApp</li>',
  'a German unchecked part marked with a tick': '<li data-vc-check="unchecked">eID-Server ✓</li>',
};
const clean = {
  'a provisional figure that says so in its value': stat('Level 2 of 4, provisional', 'maker not determined'),
  'a provisional figure that says so in its note': stat('Level 2 of 4', 'provisional: maker not determined'),
  'a German provisional cell': '<table><tr><td data-vc-provisional>2, vorläufig</td></tr></table>',
  'a legend with a key of its own': `${stat('Level 2 of 4, provisional', 'maker not determined')}<ul class="vc-legend"><li><span class="vc-legend__key"></span>Level 2</li><li data-vc-provisional><span class="vc-legend__key"></span>provisional: at most level 2</li></ul>`,
  'an unchecked part that says so': '<p data-vc-check="unchecked">3 can\'t be checked: no source names their operator</p>',
  'a German unchecked part': '<li data-vc-check="unchecked">nicht prüfbar, Betreiber nicht ermittelt: eID-Server</li>',
  'a page without either': '<div class="vc-stat"><p class="vc-stat__value">77</p></div>',
};
const selfFailures = [];
for (const [name, html] of Object.entries(planted)) if (!provisionalProblems(html).length) selfFailures.push(`missed: ${name}`);
for (const [name, html] of Object.entries(clean)) {
  const p = provisionalProblems(html);
  if (p.length) selfFailures.push(`${name} was rejected: ${p.join('; ')}`);
}
if (selfFailures.length) {
  console.error(selfFailures.map((f) => `self-test failed: ${f}`).join('\n'));
  process.exit(1);
}
const np = Object.keys(planted).length;
const nc = Object.keys(clean).length;
console.log(`Self-test: ${np}/${np} planted pages caught, ${nc}/${nc} clean pages passed.`);

// The starters and the pages that show the state hold to it.
const failures = [];
const pages = ['starters/app.html', 'starters/dashboard.html', 'starters/blank.html', 'starters/landing.html', 'starters/deck.html', 'guidelines/data-viz.html', 'components/exhibits.html'];
for (const page of pages) {
  if (!existsSync(join(ROOT, page))) { failures.push(`${page} is missing: run node scripts/build.mjs first`); continue; }
  const html = read(page).replace(/<!--[\s\S]*?-->/g, ' ').replace(/<(pre|code)\b[\s\S]*?<\/\1>/g, ' ');
  for (const p of provisionalProblems(html)) failures.push(`${page}: ${p}`);
}
if (!/id="unknowns"/.test(read('guidelines/data-viz.html'))) failures.push('guidelines/data-viz.html: no rule with id="unknowns"');
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(`${pages.length} pages: every provisional value says so, and no part a check couldn't run on reads as passed.`);
console.log('UNKNOWNS OK');
