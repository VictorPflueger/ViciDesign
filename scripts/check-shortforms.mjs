#!/usr/bin/env node
// Short forms are checked (guidelines/writing.html#short-forms). Prototypes import shortFormProblems() from
// scripts/lib/shortforms.mjs, and the vici skill's check-page.mjs runs it on every page, with the prototype's glossary
// where --glossary names one. This check proves the function on planted pages, Sovereignty Assessment's own short forms
// among them, and on clean ones, then holds the starters to it.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, read } from './lib/files.mjs';
import { shortFormProblems } from './lib/shortforms.mjs';

export { shortFormProblems };

const GLOSSARY = [{ term: 'DVDV' }, { term: 'PKI' }, { term: 'SDK', forms: ['SDK', 'SDKs'] }, { term: 'BStatG' }];
const planted = {
  'a short form never written out': ['<p>FIT-Connect re-uses the DVDV for routing.</p>', null],
  'a law\'s short title': ['<p>Both reports fall under BStatG.</p>', null],
  'a short form written out only later on the page': ['<p>The DVDV routes.</p><p>DVDV (Deutsches Verwaltungsdiensteverzeichnis) is a directory.</p>', null],
  'a short form in brackets with one word only': ['<p>The SDK (Java) comes through Maven Central.</p>', null],
  'a short form the glossary lacks': ['<p>The ZaPuK (Zielarchitektur für Postfach- und Kommunikationslösungen) is planned.</p>', GLOSSARY],
  'a mixed-case short form': ['<p>Sign in with your eID.</p>', null],
};
const clean = {
  'written out after its first use': ['<p>The service re-uses the DVDV (Deutsches Verwaltungsdiensteverzeichnis: the directory of administrations). The DVDV routes.</p>', GLOSSARY],
  'written out before it': ['<p>The Deutsches Verwaltungsdiensteverzeichnis (DVDV) routes; the DVDV is run by the ITZBund (Informationstechnikzentrum Bund).</p>', null],
  'a plural of a listed form': ['<p>Java SDKs (software development kits: ready-made building blocks)</p>', GLOSSARY],
  'the brief\'s allowed forms': ['<p>Run in the EU and the USA by a GmbH and an AG; IT and AI.</p>', null],
  'a quotation and code left verbatim': ['<p>The source says <q>Betrieb durch das ITZBund</q>; see <code>BLOCK_FIELDS</code>.</p>', null],
  'a marked title left verbatim': ['<p><span data-vc-verbatim>BMDS, Deutschland-Stack</span> is the source.</p>', null],
  'numbers and units': ['<p>16 MB in 5 min at 1280 × 720.</p>', null],
};
const selfFailures = [];
for (const [name, [html, g]] of Object.entries(planted)) if (!shortFormProblems(html, g).length) selfFailures.push(`missed: ${name}`);
for (const [name, [html, g]] of Object.entries(clean)) {
  const p = shortFormProblems(html, g);
  if (p.length) selfFailures.push(`${name} was rejected: ${p.join('; ')}`);
}
if (selfFailures.length) {
  console.error(selfFailures.map((f) => `self-test failed: ${f}`).join('\n'));
  process.exit(1);
}
const np = Object.keys(planted).length;
const nc = Object.keys(clean).length;
console.log(`Self-test: ${np}/${np} planted pages caught, ${nc}/${nc} clean pages passed.`);

const failures = [];
const pages = ['starters/app.html', 'starters/dashboard.html', 'starters/blank.html', 'starters/deck.html'];
for (const page of pages) {
  if (!existsSync(join(ROOT, page))) { failures.push(`${page} is missing: run node scripts/build.mjs first`); continue; }
  for (const p of shortFormProblems(read(page).replace(/<!--[\s\S]*?-->/g, ' '))) failures.push(`${page}: ${p}`);
}
if (!/id="short-forms-check"/.test(read('guidelines/writing.html'))) failures.push('guidelines/writing.html: no rule with id="short-forms-check"');
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(`${pages.length} starters: every short form written out where it first appears.`);
console.log('SHORT FORMS OK');
