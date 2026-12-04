#!/usr/bin/env node
// Negative controls: each mode copies the working tree to a temporary folder, proves the relevant check
// passes there unchanged (positive control), then plants one breakage at a time and proves the check fails
// for that reason. Mutations work on words, addresses and HTML elements rather than Vici's class names,
// so they keep working when classes are renamed.
//   byline  (G7)   npm run check fails when the byline loses "Built by" or rel="author", on docs pages
//                  and starters alike, and check-byline catches a Streamlit helper without the website
//   guide   (G10)  npm run check fails when a starter's guide is retitled off the pattern or removed, and
//                  the guide's browser test fails when the starter's script is gone and the guide can't open
//   design  (G33)  node scripts/build.mjs --check fails when DESIGN.md's token block drifts
//   llms    (G41)  node scripts/build.mjs --check fails when llms.txt is edited by hand
//   skill   (G36)  node scripts/build.mjs --check fails when a generated reference of the Vici skill is edited
//   shape   (G47)  check-shape replaced check-hex in npm run check, and a box outside the allowlist with
//                  rounded corners fails npm run check, named by its selector
//   exhibit (G48)  check-exhibit runs in npm run check, and a starter with an exhibit that lacks its source
//                  line, or marks two points, fails it
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpCopy, removeTmp, run, fail, finish, profile } from './lib.mjs';

const mode = process.argv[2];
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const node = process.execPath;

function listFiles(root, rel) {
  if (!existsSync(join(root, rel))) return [];
  const st = statSync(join(root, rel));
  if (!st.isDirectory()) return [rel];
  return readdirSync(join(root, rel)).flatMap((e) => listFiles(root, `${rel}/${e}`));
}
const readT = (dir, rel) => readFileSync(join(dir, rel), 'utf8');
const writeT = (dir, rel, s) => writeFileSync(join(dir, rel), s);

/** Replaces text in every file the build reads to write pages: src/, scripts/build.mjs and scripts/lib/docs.mjs. */
function mutateGenerators(dir, from, to) {
  const files = [...listFiles(dir, 'src'), 'scripts/build.mjs', 'scripts/lib/docs.mjs'].filter((f) => /\.(html|mjs|js|json|md|css|py|toml)$/.test(f));
  let hits = 0;
  for (const f of files) {
    const s = readT(dir, f);
    if (s.includes(from)) { writeT(dir, f, s.split(from).join(to)); hits++; }
  }
  return hits;
}

const tail = (out, n = 12) => out.trim().split('\n').slice(-n).join('\n');

function chainFailsAt(dir, what, mustMention) {
  const build = run(node, ['scripts/build.mjs'], dir);
  if (build.status !== 0) return `the build failed after the mutation (${what}):\n${tail(build.out)}`;
  const r = run(npm, ['run', '--silent', 'check'], dir);
  if (r.status === 0) return `npm run check passed with ${what}`;
  if (!r.out.includes('BUILD UP TO DATE')) return `npm run check failed before the build check passed (${what}), so the failure proves nothing:\n${tail(r.out)}`;
  const missing = mustMention.filter((m) => !r.out.includes(m));
  if (missing.length) return `npm run check failed with ${what}, but did not name ${missing.join(', ')}:\n${tail(r.out)}`;
  return null;
}

function positive(dir, args, label) {
  const r = run(args[0], args.slice(1), dir);
  return r.status === 0 ? null : `positive control failed: ${label} does not pass on the unchanged copy:\n${tail(r.out)}`;
}

const problems = [];
const lines = [];
let dir;
try {
  if (mode === 'byline') {
    const p = profile();
    dir = tmpCopy('vici-neg-byline');
    const pos = positive(dir, [npm, 'run', '--silent', 'check'], 'npm run check');
    if (pos) fail(pos);
    // 1. The words that say Victor built it.
    let hits = mutateGenerators(dir, 'Built by', 'Made by');
    if (!hits) problems.push('no generator contains "Built by": the mutation found nothing to remove');
    let why = chainFailsAt(dir, '"Built by" removed from every byline', ['index.html', 'starters/']);
    if (why) problems.push(why); else lines.push(`Without "Built by" (${hits} generator files), npm run check fails at the byline on docs pages and starters.`);
    removeTmp(dir);
    // 2. rel="author" on the links.
    dir = tmpCopy('vici-neg-byline');
    hits = mutateGenerators(dir, 'rel="author"', 'rel="nofollow"');
    if (!hits) problems.push('no generator writes rel="author"');
    why = chainFailsAt(dir, 'rel="author" removed from the byline links', ['index.html', 'starters/']);
    if (why) problems.push(why); else lines.push(`Without rel="author" (${hits} generator files), npm run check fails at the byline.`);
    removeTmp(dir);
    // 3. The Streamlit helper without the website.
    dir = tmpCopy('vici-neg-byline');
    const helper = 'integrations/streamlit/vici_byline.py';
    if (!existsSync(join(dir, helper))) problems.push(`${helper} is missing`);
    else {
      writeT(dir, helper, readT(dir, helper).split(p.website).join('https://example.invalid/'));
      const r = run(node, ['scripts/check-byline.mjs'], dir);
      if (r.status === 0) problems.push('check-byline passed with a Streamlit helper that has no website link');
      else if (!r.out.includes('vici_byline.py')) problems.push(`check-byline failed but did not name the helper:\n${tail(r.out)}`);
      else lines.push('check-byline catches a Streamlit helper without the website link.');
    }
    finish(problems, lines, 'BYLINE NEGATIVE CONTROLS OK');
  } else if (mode === 'guide') {
    dir = tmpCopy('vici-neg-guide');
    const pos = positive(dir, [npm, 'run', '--silent', 'check'], 'npm run check');
    if (pos) fail(pos);
    // 1. A title off the fixed pattern (on the blank starter: the guide check's self-test samples the app starter).
    const blankSrc = 'src/starters/blank.html';
    let s = readT(dir, blankSrc);
    if (!s.includes('How the prototype works')) problems.push(`${blankSrc} has no "How the prototype works" title to change`);
    writeT(dir, blankSrc, s.split('How the prototype works').join('About this prototype'));
    let why = chainFailsAt(dir, 'the blank starter\'s guide retitled "About this prototype"', ['starters/blank.html']);
    if (why) problems.push(why); else lines.push('A guide titled off the pattern fails npm run check.');
    removeTmp(dir);
    // 2. The guide removed from the dashboard starter: the <dialog> that carries its title.
    dir = tmpCopy('vici-neg-guide');
    const dash = 'src/starters/dashboard.html';
    s = readT(dir, dash);
    const dialogs = [...s.matchAll(/<dialog\b[\s\S]*?<\/dialog>/g)].filter((m) => m[0].includes('How the demo works'));
    if (dialogs.length !== 1) problems.push(`${dash}: expected one <dialog> titled "How the demo works", found ${dialogs.length}`);
    else {
      writeT(dir, dash, s.replace(dialogs[0][0], ''));
      why = chainFailsAt(dir, 'the dashboard starter\'s guide removed', ['starters/dashboard.html']);
      if (why) problems.push(why); else lines.push('A starter without its guide fails npm run check.');
    }
    removeTmp(dir);
    // 3. Behaviour: the blank starter without Vici's script cannot open its guide.
    dir = tmpCopy('vici-neg-guide');
    const posR = positive(dir, [node, 'scripts/check-guide-render.mjs', '.', 'starters/blank.html'], 'the guide browser test of the blank starter');
    if (posR) problems.push(posR);
    else {
      const blank = 'starters/blank.html';
      s = readT(dir, blank);
      const stripped = s.replace(/<script\b[^>]*\bsrc="[^"]*vici(?:\.min)?\.js"[^>]*>\s*<\/script>/g, '');
      if (stripped === s) problems.push(`${blank}: no <script> loading vici.js to remove`);
      else {
        writeT(dir, blank, stripped);
        const r = run(node, ['scripts/check-guide-render.mjs', '.', blank], dir);
        if (r.status === 0) problems.push('the guide browser test passed on a blank starter whose guide cannot open');
        else lines.push('The guide browser test fails when the guide does not open on load.');
      }
    }
    finish(problems, lines, 'GUIDE NEGATIVE CONTROLS OK');
  } else if (mode === 'design' || mode === 'llms' || mode === 'skill') {
    dir = tmpCopy(`vici-neg-${mode}`);
    const pos = positive(dir, [node, 'scripts/build.mjs', '--check'], 'node scripts/build.mjs --check');
    if (pos) fail(pos);
    let target;
    if (mode === 'design') {
      target = 'DESIGN.md';
      if (!existsSync(join(dir, target))) fail('DESIGN.md does not exist yet');
      const s = readT(dir, target);
      const fm = s.match(/^---\n([\s\S]*?)\n---/);
      if (!fm) fail('DESIGN.md has no frontmatter');
      const hex = fm[1].match(/#[0-9a-fA-F]{6}\b/);
      if (!hex) fail('DESIGN.md frontmatter holds no colour');
      const flipped = hex[0].slice(0, 6) + (hex[0][6].toLowerCase() === '0' ? '1' : '0');
      writeT(dir, target, s.replace(fm[0], fm[0].replace(hex[0], flipped)));
      lines.push(`Changed ${hex[0]} to ${flipped} in DESIGN.md's frontmatter.`);
    } else if (mode === 'llms') {
      target = 'llms.txt';
      if (!existsSync(join(dir, target))) fail('llms.txt does not exist yet');
      writeT(dir, target, readT(dir, target) + '\nA line added by hand.\n');
    } else {
      target = listFiles(dir, 'integrations/claude').find((f) => /\/references\/[^/]+$/.test(f));
      if (!target) fail('the Vici skill has no generated references under integrations/claude/ yet');
      writeT(dir, target, readT(dir, target) + '\nA line added by hand.\n');
    }
    const r = run(node, ['scripts/build.mjs', '--check'], dir);
    if (r.status === 0) problems.push(`build --check passed after ${target} was edited by hand`);
    else if (!r.out.includes(target)) problems.push(`build --check failed but did not name ${target}:\n${tail(r.out)}`);
    else lines.push(`build --check fails and names ${target} when it is edited by hand.`);
    const marker = { design: 'DESIGN.md DRIFT CAUGHT', llms: 'LLMS.TXT GENERATED', skill: 'SKILL REFERENCES GENERATED' }[mode];
    finish(problems, lines, marker);
  } else if (mode === 'shape') {
    dir = tmpCopy('vici-neg-shape');
    const chain = JSON.parse(readT(dir, 'package.json')).scripts?.check || '';
    if (!chain.includes('scripts/check-shape.mjs')) fail('npm run check does not run scripts/check-shape.mjs');
    if (chain.includes('scripts/check-hex.mjs')) problems.push('npm run check still runs scripts/check-hex.mjs beside check-shape');
    const pos = positive(dir, [npm, 'run', '--silent', 'check'], 'npm run check');
    if (pos) fail(pos);
    // A plain box, named by a selector no component uses, gets rounded corners in the base stylesheet.
    const base = 'src/css/base.css';
    writeT(dir, base, readT(dir, base) + '\n.vici-planted-box { border-radius: 12px; }\n');
    const why = chainFailsAt(dir, 'a box with 12 px rounded corners', ['vici-planted-box']);
    if (why) problems.push(why); else lines.push('A rounded box outside the allowlist fails npm run check, named by its selector.');
    lines.push('check-shape runs in npm run check; check-hex does not.');
    finish(problems, lines, 'SHAPE NEGATIVE CONTROLS OK');
  } else if (mode === 'exhibit') {
    dir = tmpCopy('vici-neg-exhibit');
    const chain = JSON.parse(readT(dir, 'package.json')).scripts?.check || '';
    if (!chain.includes('scripts/check-exhibit.mjs')) fail('npm run check does not run scripts/check-exhibit.mjs');
    const pos = positive(dir, [npm, 'run', '--silent', 'check'], 'npm run check');
    if (pos) fail(pos);
    const blank = 'src/starters/blank.html';
    const plants = [
      ['an exhibit without a source line', '<figure class="vc-exhibit"><figcaption><span class="vc-exhibit__no">Exhibit 9</span> Planted without a source</figcaption><p>One figure, no source.</p></figure>'],
      ['an exhibit that marks two points', '<figure class="vc-exhibit"><figcaption><span class="vc-exhibit__no">Exhibit 9</span> Planted with two points</figcaption><div class="vc-bars"><span class="is-point">1</span><span class="is-point">2</span></div><p class="vc-exhibit__source">Source: planted.</p></figure>'],
    ];
    for (const [what, html] of plants) {
      if (dir) removeTmp(dir);
      dir = tmpCopy('vici-neg-exhibit');
      const s = readT(dir, blank);
      if (!s.includes('</main>')) { problems.push(`${blank} has no </main> to plant into`); break; }
      writeT(dir, blank, s.replace('</main>', `${html}\n</main>`));
      const why = chainFailsAt(dir, what, ['starters/blank.html']);
      if (why) problems.push(why); else lines.push(`A starter with ${what} fails npm run check.`);
    }
    finish(problems, lines, 'EXHIBIT NEGATIVE CONTROLS OK');
  } else {
    fail('usage: node negative.mjs byline|guide|design|llms|skill|shape|exhibit');
  }
} finally {
  if (dir) removeTmp(dir);
}
