#!/usr/bin/env node
// Two panels say what they are (components/guide.html#two-panels). Prototypes import panelProblems() from
// scripts/lib/panels.mjs, and the vici skill's check-page.mjs runs it on every page that has panels. This check proves
// the function on planted screens, Sovereignty Assessment's own among them, and on clean ones, then holds the guide
// page's example to it.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, read } from './lib/files.mjs';
import { panelProblems } from './lib/panels.mjs';

export { panelProblems };

const panel = (label, body = '<p>…</p>') => `<section data-vc-panel>${label === null ? '' : `<p class="vc-panel-label">${label}</p>`}${body}</section>`;
const relation = '<p data-vc-relation>Left, the result with its sources; right, what the agent did for it and what you do next.</p>';
const planted = {
  'a stage without its label': panel(null) + panel('What the agent does') + relation,
  'an empty label': panel('') + panel('What the agent does') + relation,
  'two panels with the same label': panel('Result') + panel('Result') + relation,
  'two labelled panels whose relation is never said': panel('Result') + panel('What the agent does'),
  'the relation said twice': panel('Result', relation) + panel('What the agent does', relation),
};
const clean = {
  'two labelled panels and their relation once': panel('Result', relation) + panel('What the agent does'),
  'the same in German': panel('Ergebnis', '<p data-vc-relation>Links steht das Ergebnis mit seinen Belegen, rechts, was der Agent dafür getan hat und was Sie als Nächstes tun.</p>') + panel('So geht der Agent vor'),
  'one panel with its label': panel('Result'),
  'a page without panels': '<main><p>One screen.</p></main>',
};
const selfFailures = [];
for (const [name, html] of Object.entries(planted)) if (!panelProblems(html).length) selfFailures.push(`missed: ${name}`);
for (const [name, html] of Object.entries(clean)) {
  const p = panelProblems(html);
  if (p.length) selfFailures.push(`${name} was rejected: ${p.join('; ')}`);
}
if (selfFailures.length) {
  console.error(selfFailures.map((f) => `self-test failed: ${f}`).join('\n'));
  process.exit(1);
}
const np = Object.keys(planted).length;
const nc = Object.keys(clean).length;
console.log(`Self-test: ${np}/${np} planted screens caught, ${nc}/${nc} clean screens passed.`);

const failures = [];
const guide = 'components/guide.html';
if (!existsSync(join(ROOT, guide))) failures.push(`${guide} is missing: run node scripts/build.mjs first`);
else {
  const html = read(guide);
  if (!/id="two-panels"/.test(html)) failures.push(`${guide}: no rule with id="two-panels"`);
  const example = (html.match(/<div class="doc-panels"[\s\S]*?<\/div>\s*<\/div>/) || [''])[0];
  if (!example) failures.push(`${guide}: no example of two panels (div.doc-panels)`);
  for (const p of panelProblems(example)) failures.push(`${guide}, the example: ${p}`);
}
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log('The guide page shows two panels, each with its label, and their relation said once.');
console.log('TWO PANELS OK');
