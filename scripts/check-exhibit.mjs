#!/usr/bin/env node
// Every exhibit has a numbered caption, a source line and at most one point (DESIGN.md's One Point Rule, the Exhibit direction):
// a figure.vc-exhibit names itself with a number in its caption ("Exhibit 1.2", "Abbildung 1.2"), says where its
// figures come from under it, and marks one thing at most, so the screen makes one claim per exhibit.
// Prototypes import exhibitProblems() from scripts/lib/exhibit.mjs and run it on each screen. This check proves
// the function on planted mistakes and clean samples in two languages, then holds every page and starter to it.
import { read, sitePages, ROOT } from './lib/files.mjs';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { exhibitProblems, exhibitsOf } from './lib/exhibit.mjs';

export { exhibitProblems };

const ok = (no, body, source) => `<figure class="vc-exhibit"><figcaption><span class="vc-exhibit__no">${no}</span> Net relief a year by option, in € million</figcaption>${body}<p class="vc-exhibit__source">${source}</p></figure>`;
const bars = '<div class="vc-bars"><div class="vc-bars__row is-point"><span>Merge</span><span>€1.51m</span></div><div class="vc-bars__row"><span>Keep both</span><span>€0</span></div></div>';
const clean = [
  ok('Exhibit 4.1', bars, 'Source: Duty Radar, replay of run R1; 22,217 businesses assumed to file both reports.'),
  ok('Abbildung 2', '<table class="vc-table"><tr class="is-point"><td>Zusammenlegen</td><td>1,51 Mio. €</td></tr><tr><td>Beide behalten</td><td>0 €</td></tr></table>', 'Quelle: Duty Radar, Lauf R1.'),
  ok('Exhibit 3', '<p>No point is marked: every row counts the same.</p>', 'Source: synthetic data, labelled as such.'),
  '<pre><code>&lt;figure class="vc-exhibit"&gt;&lt;/figure&gt;</code></pre><!-- <figure class="vc-exhibit"></figure> -->',
];
const planted = {
  'an exhibit without a caption number': `<figure class="vc-exhibit"><figcaption>Net relief a year</figcaption>${bars}<p class="vc-exhibit__source">Source: run R1.</p></figure>`,
  'a caption number without a digit': ok('Exhibit', bars, 'Source: run R1.'),
  'a caption number outside the caption': `<figure class="vc-exhibit"><span class="vc-exhibit__no">Exhibit 1</span><figcaption>Net relief</figcaption>${bars}<p class="vc-exhibit__source">Source: run R1.</p></figure>`,
  'an exhibit without a source line': `<figure class="vc-exhibit"><figcaption><span class="vc-exhibit__no">Exhibit 1</span> Net relief</figcaption>${bars}</figure>`,
  'an empty source line': ok('Exhibit 1', bars, ' '),
  'an exhibit that marks two points': ok('Exhibit 1', '<div class="vc-bars"><span class="is-point">1</span><span class="is-point">2</span></div>', 'Source: run R1.'),
  'an exhibit that is not a figure': `<div class="vc-exhibit"><figcaption><span class="vc-exhibit__no">Exhibit 1</span> Net relief</figcaption>${bars}<p class="vc-exhibit__source">Source: run R1.</p></div>`,
  'the second of two exhibits without its source': ok('Exhibit 1', bars, 'Source: run R1.') + `<figure class="vc-exhibit"><figcaption><span class="vc-exhibit__no">Exhibit 2</span> Cost</figcaption><p>€3.70m</p></figure>`,
};

const failures = [];
for (const html of clean) {
  const p = exhibitProblems(html);
  if (p.length) failures.push(`self-test: a clean sample fails: ${p.join('; ')}`);
}
if (exhibitsOf(clean.join('')).length !== 3) failures.push(`self-test: the clean samples hold 3 exhibits, found ${exhibitsOf(clean.join('')).length}`);
for (const [name, html] of Object.entries(planted)) if (!exhibitProblems(html).length) failures.push(`self-test: ${name} was not caught`);

let exhibits = 0;
for (const page of sitePages()) {
  const html = read(page);
  exhibits += exhibitsOf(html).length;
  for (const problem of exhibitProblems(html)) failures.push(`${page}: ${problem}`);
}
// The Exhibits page (Task 16) shows the component itself, so the docs always hold a worked example.
const EXHIBITS_PAGE = 'components/exhibits.html';
if (!existsSync(join(ROOT, EXHIBITS_PAGE))) failures.push(`${EXHIBITS_PAGE} is missing; it shows the exhibit and its parts`);
else if (!exhibitsOf(read(EXHIBITS_PAGE)).length) failures.push(`${EXHIBITS_PAGE} shows no exhibit`);

if (failures.length) {
  console.error(failures.map((f) => `✗ ${f}`).join('\n'));
  process.exit(1);
}
console.log(`${Object.keys(planted).length} planted mistakes caught and ${clean.length} clean samples passed, in English and German; ${exhibits} exhibit(s) on the pages, each with a numbered caption, a source line and at most one point.`);
console.log('EXHIBIT OK');
