#!/usr/bin/env node
// Callouts and alerts are ruled, not pastel (Vici 2.0, C07). A callout or an alert paints no ground of its
// own: it sits on the page's paper, so everything inside keeps the page's contrast in both themes, and its
// tone shows in its rule and its icon, never in a pastel fill. Renders the Feedback page in the light theme,
// the dark theme the system asks for and the dark theme the toggle sets, puts a callout of every tone and
// an alert of every tone on the page's ground and on the subtle ground of a section, and fails when one:
//   - paints a ground of its own (any background that is not transparent);
//   - has no rule: a callout needs a rule of at least 2 px across its top, an alert a full border;
//   - draws its rule or its icon below 3:1 against the ground (WCAG 1.4.11);
//   - lets the text inside fall below 7:1 (text), 4.5:1 (muted text and links) on that ground.
// Self-test: a callout planted with a pastel ground and a pale rule must be caught on both counts, so the
// check can fail. Needs Playwright with Chromium: `npm i -D playwright && npx playwright install chromium`.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from './lib/files.mjs';

function loadPlaywright() {
  const require = createRequire(import.meta.url);
  const candidates = ['playwright', process.env.PLAYWRIGHT_MODULE].filter(Boolean);
  try {
    candidates.push(join(execSync('npm root -g', { encoding: 'utf8' }).trim(), 'playwright'));
  } catch { /* npm not available */ }
  for (const c of candidates) {
    try { return require(c); } catch { /* try next */ }
  }
  console.error('Playwright is not installed. Run: npm i -D playwright && npx playwright install chromium');
  process.exit(2);
}

const { chromium } = loadPlaywright();

const KINDS = [
  { kind: 'callout', tones: ['', 'vc-callout--tip', 'vc-callout--note', 'vc-callout--caution', 'vc-callout--ai'] },
  { kind: 'alert', tones: ['', 'vc-alert--success', 'vc-alert--warning', 'vc-alert--danger', 'vc-alert--feature', 'vc-alert--neutral'] },
];
const GROUNDS = ['--vc-bg', '--vc-bg-subtle'];
const TEXT = [['--vc-text', 7], ['--vc-text-muted', 4.5], ['--vc-text-link', 4.5]];
const RUNS = [
  { label: 'light', scheme: 'light', attr: null },
  { label: 'dark (system)', scheme: 'dark', attr: null },
  { label: 'dark (toggle)', scheme: 'light', attr: 'dark' },
];

/** Measures every tone on every ground in the page; planted adds the self-test's pastel callout. */
function measure([KINDS, GROUNDS, TEXT, attr, planted]) {
  if (attr) document.documentElement.setAttribute('data-theme', attr);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  const rgba = (c) => { g.clearRect(0, 0, 1, 1); g.fillStyle = '#000'; g.fillStyle = c; g.fillRect(0, 0, 1, 1); return [...g.getImageData(0, 0, 1, 1).data]; };
  const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const lum = ([r, gr, b]) => 0.2126 * lin(r) + 0.7152 * lin(gr) + 0.0722 * lin(b);
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const transparent = (c) => /^rgba\(.*,\s*0\)$/.test(c.replace(/\s+/g, ' ')) || c === 'transparent';
  const out = { problems: [], pairs: 0, lowest: Infinity };
  const check = (label, value, min) => { out.pairs++; out.lowest = Math.min(out.lowest, value); if (value < min) out.problems.push(`${label} is ${value.toFixed(2)}:1, needs ${min}:1`); };
  const samples = [];
  for (const { kind, tones } of KINDS) for (const tone of tones) samples.push({ kind, tone, html: kind === 'callout'
    ? `<div class="vc-callout ${tone}"><span class="vc-callout__cell" aria-hidden="true"><span class="vc-icon vc-icon--info"></span></span><div class="vc-callout__body"><p class="vc-callout__title">Title</p><p>Body <a href="#x">link</a></p></div></div>`
    : `<div class="vc-alert ${tone}" role="status"><span class="vc-icon vc-icon--info" aria-hidden="true"></span><div class="vc-alert__body"><p class="vc-alert__title">Title</p><p>Body <a href="#x">link</a></p></div></div>` });
  if (planted) samples.push({ kind: 'callout', tone: 'planted', html: '<div class="vc-callout" style="background-color: #fbe8e5; border-top: 2px solid #f3eceb"><span class="vc-callout__cell" aria-hidden="true"><span class="vc-icon vc-icon--info"></span></span><div class="vc-callout__body"><p class="vc-callout__title">Title</p><p>Body</p></div></div>' });
  for (const ground of GROUNDS) {
    const section = document.createElement('section');
    section.style.background = `var(${ground})`;
    section.style.padding = '16px';
    document.body.append(section);
    const groundColour = rgba(getComputedStyle(section).backgroundColor);
    for (const s of samples) {
      section.innerHTML = s.html;
      const box = section.firstElementChild;
      const cs = getComputedStyle(box);
      const name = `.vc-${s.kind}${s.tone ? ' ' + s.tone.replace(/^vc-[a-z]+--/, '--') : ''} on ${ground}`;
      if (!transparent(cs.backgroundColor) || cs.backgroundImage !== 'none') out.problems.push(`${name} paints a ground of its own (${cs.backgroundColor}${cs.backgroundImage !== 'none' ? ', ' + cs.backgroundImage.slice(0, 40) : ''}): callouts and alerts are ruled, not pastel`);
      const sides = s.kind === 'callout' ? ['Top'] : ['Top', 'Right', 'Bottom', 'Left'];
      const minWidth = s.kind === 'callout' ? 2 : 1;
      for (const side of sides) {
        const width = parseFloat(cs[`border${side}Width`]);
        if (cs[`border${side}Style`] === 'none' || width < minWidth) { out.problems.push(`${name} has no ${minWidth} px rule on its ${side.toLowerCase()} side`); continue; }
        check(`${name}: its ${side.toLowerCase()} rule`, ratio(rgba(cs[`border${side}Color`]), groundColour), 3);
      }
      const icon = box.querySelector('.vc-icon');
      check(`${name}: its icon`, ratio(rgba(getComputedStyle(icon).backgroundColor), groundColour), 3);
      const probe = document.createElement('span');
      box.querySelector('p:last-child').append(probe);
      for (const [token, min] of TEXT) {
        probe.style.color = `var(${token})`;
        check(`${name}: ${token}`, ratio(rgba(getComputedStyle(probe).color), groundColour), min);
      }
    }
    section.remove();
  }
  return out;
}

const browser = await chromium.launch();
const failures = [];
let pairs = 0;
let lowest = Infinity;
for (const run of RUNS) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: run.scheme });
  const page = await context.newPage();
  await page.goto(pathToFileURL(join(ROOT, 'components/feedback.html')).href, { waitUntil: 'load' });
  const r = await page.evaluate(measure, [KINDS, GROUNDS, TEXT, run.attr, false]);
  for (const p of r.problems) failures.push(`${run.label}: ${p}`);
  pairs += r.pairs;
  lowest = Math.min(lowest, r.lowest);
  // Self-test, once: the planted pastel callout with a pale rule is caught for both.
  if (run.label === 'light') {
    const t = await page.evaluate(measure, [[], ['--vc-bg'], TEXT, null, true]);
    const caught = t.problems.filter((p) => p.includes('planted'));
    if (!caught.some((p) => p.includes('paints a ground')) || !caught.some((p) => p.includes('top rule'))) failures.push(`self-test: a pastel callout with a pale rule was not caught on both counts (${caught.join('; ') || 'nothing caught'})`);
  }
  await context.close();
}
await browser.close();

if (failures.length) {
  console.error(failures.map((f) => `✗ ${f}`).join('\n'));
  console.error(`\n${failures.length} problem(s)`);
  process.exit(1);
}
const tones = KINDS.reduce((n, k) => n + k.tones.length, 0);
console.log(`${tones} callout and alert tones on ${GROUNDS.length} grounds in ${RUNS.length} themes: none paints a ground of its own; ${pairs} rules, icons and text pairs measured, the lowest at ${lowest.toFixed(2)}:1. A planted pastel callout with a pale rule is caught.`);
console.log('CALLOUT INK OK');
