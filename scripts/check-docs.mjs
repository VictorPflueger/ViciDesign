#!/usr/bin/env node
// Documentation integrity: required guideline topics and sections exist, every page has the
// basic document metadata, ids are unique, and every internal link and anchor resolves. A moved page
// leaves a redirect page at its old address, and no page links to a moved address. Pages rebuilt for 2.0
// use only the classes and custom properties 2.0 ships. The docs
// pages and starters also keep to the Writing guideline's checkable rules: no eyebrows or aurora,
// no numbered headings with a middle dot, no list items that start with a bold label and a colon,
// no em dashes as punctuation, no stock words from src/docs/banned-words.json, no escaped quotes
// left in the text by a script and no text that shows on hover alone (a title on anything but a control, or a tooltip on an element that takes no focus). A self-test first proves that each of those rules catches a planted
// example and passes a clean one.
import { existsSync, mkdtempSync, mkdirSync, writeFileSync, copyFileSync, rmSync } from 'node:fs';
import { join, dirname, posix } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { ROOT, read, sitePages, redirectPages, listFiles } from './lib/files.mjs';
import { writingProblems, BANNED, RETIRED_CLASSES } from './lib/writing.mjs';
import { classPlaces } from './lib/search.mjs';
import { markdownHtml } from './lib/markdown.mjs';
import { PLUGIN_DIR, SKILL_DIR, VERBATIM, pluginProblems, markdownLinkProblems, markdownIds, placeholderProblems } from './lib/skill.mjs';
import { NAMES_1X, HOOKS, migrationEntries, migrationProblems, legacyNameProblems, shippedNames } from './lib/migration.mjs';

// ------------------------------------------------------------- writing rules
// Prototypes import the rule from scripts/lib/writing.mjs; this export stays for older imports.
export { writingProblems };

const PLANTED = {
  eyebrow: '<p class="vc-eyebrow">Guidelines</p><h1>Colour</h1>',
  aurora: '<section class="doc-hero vc-bg-aurora"><h1>Vici</h1></section>',
  'numbered heading': '<h3>1 · Cells, not circles</h3>',
  'bold label and colon': '<ul><li><strong>Performance:</strong> faster loading</li></ul>',
  'bold label, colon after it': '<ul><li><strong>Performance</strong>: faster loading</li></ul>',
  'bold label, token, colon': '<ul><li><strong>Canvas</strong> (<code>--vc-bg</code>): the page</li></ul>',
  'em dash': '<p>Built for speed — and for you.</p>',
  'stock word': '<p>A seamless way to build pages.</p>',
  'stock word, inflected': '<p>It streamlines the review.</p>',
  'stock phrase': '<p>In today’s world, pages matter.</p>',
  'escaped quote': "<p>There the globe links to the site\\'s own home page.</p>",
  'short form on hover': '<p>The duty sits in <abbr title="Bundesstatistikgesetz">BStatG</abbr>.</p>',
  'name on hover': '<ul><li><span title="Trade and services statistics">HdlDlStatG</span> 3</li></ul>',
  'tooltip on hover only': '<span class="vc-tooltip-anchor"><span class="lvl" aria-describedby="tip-lvl">3</span><span class="vc-tooltip" role="tooltip" id="tip-lvl">Open source from outside, run in the EU</span></span>',
};
const CLEAN = '<table class="vc-table" data-doc-banned><tr><td>seamless — robust</td><td><strong>Performance:</strong> x</td></tr></table>'
  + '<h3>Cells carry meaning</h3><ul><li><strong>Keep the same order everywhere.</strong> LinkedIn first.</li></ul>'
  + '<table><tr><td>4</td><td>—</td></tr></table><pre><code>a — b</code></pre><p>10–20&nbsp;px, a robustness test in a landscape layout.</p>'
  + '<button type="button" lang="de" title="Deutsch">DE</button><iframe src="a.html" title="The app starter"></iframe><p data-title="x">Trade and services statistics, HdlDlStatG</p>'
  + '<span class="vc-tooltip-anchor"><span class="vc-tag" tabindex="0" aria-describedby="tip-sim">SIMULATION</span><span class="vc-tooltip" role="tooltip" id="tip-sim">A replay of a recorded run</span></span>'
  + '<span class="vc-tooltip-anchor"><button type="button" class="vc-icon-button" aria-labelledby="tip-copy"></button><span class="vc-tooltip" role="tooltip" id="tip-copy">Copy link</span></span>';
const selfFailures = [];
for (const [name, html] of Object.entries(PLANTED)) if (!writingProblems(html).length) selfFailures.push(`missed the planted ${name}`);
const cleanProblems = writingProblems(CLEAN);
if (cleanProblems.length) selfFailures.push(`rejected clean text: ${cleanProblems.join('; ')}`);
if (selfFailures.length) {
  console.error(selfFailures.map((f) => `self-test failed: ${f}`).join('\n'));
  process.exit(1);
}

// ------------------------------------------------------------- pages
const failures = [];
const pages = sitePages();
const idsOf = new Map();
const ID = /\sid="([^"]+)"/g;

for (const page of pages) {
  const html = read(page);
  const ids = [...html.matchAll(ID)].map((m) => m[1]);
  const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
  if (dupes.length) failures.push(`${page}: duplicate id(s) ${[...new Set(dupes)].join(', ')}`);
  idsOf.set(page, new Set(ids));
  if (!/<html lang="(en-GB|de(-[A-Z]{2})?)"/.test(html)) failures.push(`${page}: <html> needs lang="en-GB" (or "de" for a German page)`);
  for (const problem of writingProblems(html)) failures.push(`${page}: ${problem}`);
  if (!/<title>[^<]+<\/title>/.test(html)) failures.push(`${page}: missing <title>`);
  if (!/<meta name="viewport"/.test(html)) failures.push(`${page}: missing viewport meta`);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) failures.push(`${page}: has ${h1} <h1> elements (expected 1)`);
}

// Required guideline topics, by page and section id.
const REQUIRED = {
  'guidelines/principles.html': ['the-idea', 'principles', 'one-claim', 'one-point', 'signed', 'explained', 'worth', 'ai'],
  'guidelines/writing.html': ['voice', 'claims-and-captions', 'headings-and-labels', 'short-forms', 'numbers-and-units', 'punctuation', 'patterns-vici-doesnt-use', 'stock-words', 'german'],
  'guidelines/colour.html': ['the-base-colour', 'the-two-roses', 'palette', 'colour-coding', 'status-separation', 'semantic-tokens', 'contrast', 'the-dark-theme'],
  'guidelines/typography.html': ['typefaces', 'which-face', 'type-scale', 'text-styles', 'capitals', 'numbers', 'typesetting-german'],
  // Form (2.0) takes over from Hexagon geometry and Elevation & surfaces, which moved there (MOVED below).
  'guidelines/form.html': ['corners', 'what-may-be-round', 'rules', 'surfaces', 'shadow', 'layers'],
  'guidelines/layout.html': ['the-screen', 'spacing-scale', 'containers-and-breakpoints', 'layout-primitives'],
  'guidelines/motion.html': ['the-highlighter', 'durations-and-easing', 'reduced-motion'],
  'guidelines/icons.html': ['the-set', 'using-icons', 'drawing-new-icons'],
  // Exhibits and charts keeps the address of 1.x's Data visualisation.
  'guidelines/data-viz.html': ['the-exhibit', 'one-point', 'forms', 'palettes', 'rules', 'two-scales'],
  'guidelines/accessibility.html': ['focus', 'keyboard-patterns', 'semantics-checklist'],
  'brand/logo.html': ['symbol', 'lockup', 'app-icon-and-favicon', 'wordmark', 'monogram', 'monogram-ligature', 'monogram-stem', 'monogram-cell', 'monogram-seal', 'monogram-initials', 'monogram-compare', 'usage', 'earlier-concepts'],
  'brand/profile-links.html': ['every-surface', 'byline', 'byline-several', 'byline-anywhere', 'in-footers-and-contact-sections', 'personal-site', 'other-brands-logos', 'link-rules', 'portrait'],
  'components/report.html': ['pages', 'printing', 'file', 'content', 'check'],
  'components/guide.html': ['title-pattern', 'chapters', 'copy-rules', 'content-format', 'german-example', 'behaviour', 'opening', 'presenting', 'key-figures', 'check'],
  // What every prototype, demo and tech showcase needs, with the agent brief.
  'start/prototypes.html': ['agent-brief', 'claude-project', 'audience', 'three-things', 'key-figures', 'page-structure', 'partner-review', 'before-you-share'],
  // The sections the How it works guide is built from.
  'components/actions.html': ['button', 'icon-button', 'link', 'segmented-control', 'attention'],
  'components/overlays.html': ['dialog', 'drawer', 'live-run', 'menu', 'popover', 'tooltip'],
  'components/navigation.html': ['band', 'side-navigation', 'footer', 'tabs', 'breadcrumb', 'pagination', 'stepper', 'carousel'],
  // The other families (D8: one page per family, code first), and the parts of the exhibit on a page of their own.
  'components/forms.html': ['field', 'text-input', 'textarea', 'select', 'combobox', 'checkbox', 'radio', 'switch', 'slider', 'chip', 'rating', 'drop-zone'],
  'components/content.html': ['card', 'accordion', 'list', 'divider', 'tag', 'badge', 'avatar', 'timeline', 'code-block'],
  'components/feedback.html': ['alert', 'callout', 'toast', 'progress-bar', 'spinner', 'skeleton', 'empty-state'],
  'components/data.html': ['table', 'count', 'sparkline', 'legend', 'chart-frame', 'risk-matrix', 'horizon'],
  'components/framework.html': ['areas', 'states', 'ring', 'pointing'],
  'components/exhibits.html': ['claim', 'mark', 'key-figures', 'exhibit', 'bars', 'decision-bar'],
  'start/getting-started.html': [],
  'start/theming.html': ['theme-islands', 'override-tokens'],
  'start/integrations.html': ['streamlit', 'power-bi', 'python-matplotlib-and-plotly', 'tailwind-css-v4'],
  'start/tokens.html': ['all-tokens'],
  // The migration guide: how a 1.x page moves, and every name 2.0 renames or removes (G40).
  'start/migration.html': ['before-you-begin', 'roll-back', 'what-looks-different', 'names', 'classes', 'custom-properties', 'colour-ramps', 'icons'],
  // The docs shell: a 404 page that offers search, and the A–Z index of classes that search offers when it finds nothing.
  '404.html': [],
  'components/classes.html': [],
  // The home page leads to the starters and the parts; the release log has a page of its own.
  'index.html': ['starters', 'parts'],
  'changelog.html': [],
};
for (const [page, ids] of Object.entries(REQUIRED)) {
  if (!idsOf.has(page)) { failures.push(`missing page ${page}`); continue; }
  for (const id of ids) if (!idsOf.get(page).has(id)) failures.push(`${page}: missing section #${id}`);
}

// The home page says what Vici is and hands over the starters and the way into the parts; the release log lives on
// the changelog page, which has every version CHANGELOG.md has (Phase 1: the log was 89 % of the home's words).
const visibleWords = (html) => (html.match(/<main[\s\S]*?<\/main>/)?.[0] || '').replace(/<(script|style|template)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').split(/\s+/).filter(Boolean).length;
const HOME_WORDS = 450;
if (pages.includes('index.html')) {
  const home = read('index.html');
  const words = visibleWords(home);
  if (words > HOME_WORDS) failures.push(`index.html: ${words} words in its main content, more than ${HOME_WORDS}; the release log belongs on changelog.html`);
  const homeMain = home.match(/<main[\s\S]*?<\/main>/)?.[0] || '';
  for (const target of ['start/getting-started.html', 'starters/app.html', 'starters/dashboard.html', 'starters/blank.html', 'starters/landing.html', 'changelog.html', 'components/classes.html']) {
    if (!homeMain.includes(`href="${target}`)) failures.push(`index.html does not link to ${target} from its main content`);
  }
}
// A version is released with its entry: CHANGELOG.md has a section for the version package.json names.
const packageVersion = JSON.parse(read('package.json')).version;
if (!read('CHANGELOG.md').split('\n').some((line) => line.startsWith(`## ${packageVersion} `) || line === `## ${packageVersion}`)) failures.push(`CHANGELOG.md has no entry for ${packageVersion}, the version package.json names`);
if (pages.includes('changelog.html')) {
  const log = read('changelog.html');
  for (const m of read('CHANGELOG.md').matchAll(/^## (.+)$/gm)) {
    const version = m[1].trim().split(/\s/)[0];
    if (!new RegExp(`<h2[^>]*>[^<]*${version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(log)) failures.push(`changelog.html has no section for ${version}, which CHANGELOG.md lists`);
  }
}

// The search's sources. The A–Z index has a row for every class dist/vici.css defines, with an id search can
// link to; the tokens page names only custom properties dist/vici.css declares; the search index holds every
// docs page, every class and every token the tokens page lists, and each of its addresses resolves.
const css = read('dist/vici.css');
const cssClasses = [...new Set([...css.matchAll(/\.(vc-[a-z0-9_-]+)/g)].map((m) => m[1]))];
const declared = new Set([...css.matchAll(/(--vc-[a-z0-9-]+)\s*:/g)].map((m) => m[1]));
const knobsRead = new Set([...css.matchAll(/var\(\s*(--vc-[a-z0-9-]+)/g)].map((m) => m[1]));
if (idsOf.has('components/classes.html')) {
  const missing = cssClasses.filter((c) => !idsOf.get('components/classes.html').has(`class-${c}`));
  if (missing.length) failures.push(`components/classes.html: no row for ${missing.length} of the ${cssClasses.length} classes in dist/vici.css, such as ${missing.slice(0, 5).join(', ')}`);
  // Every class is shown on a page (D8): a row no page fills is a class nobody can look up, or one the stylesheet
  // no longer needs.
  const rows = [...read('components/classes.html').matchAll(/<tr id="class-([a-z0-9_-]+)"[^>]*>([\s\S]*?)<\/tr>/g)];
  if (rows.length !== cssClasses.length) failures.push(`components/classes.html: ${rows.length} rows read for ${cssClasses.length} classes, so check-docs no longer reads the A–Z's markup`);
  const unshown = rows.filter((m) => m[2].includes('No page shows it yet')).map((m) => m[1]);
  if (unshown.length) failures.push(`components/classes.html: no page shows ${unshown.length} of the classes in dist/vici.css: ${unshown.slice(0, 8).join(', ')}${unshown.length > 8 ? ' …' : ''}`);
  // A block with a section of its own (vc-tooltip, #tooltip on Overlays) is placed there in the A–Z and in search,
  // however often another page uses it: the byline's page uses the tooltip more often than Overlays does.
  const article = (page) => (read(page).match(/<article\b[\s\S]*<\/article>/) || [''])[0];
  const sectionsOf = new Map(pages.map((page) => [page, new Set([...article(page).matchAll(/<h[23]\b[^>]*\sid="([a-z0-9-]+)"/g)].map((m) => m[1]))]));
  for (const [, cls, cells] of rows) {
    if (/__|--/.test(cls)) continue;
    const id = cls.replace(/^vc-/, '');
    const own = pages.filter((page) => sectionsOf.get(page).has(id) && new RegExp(`(?<![\\w-])${cls}(?![\\w-])`).test(article(page)));
    const href = (cells.match(/href="(?:\.\.\/)?([^"#]+)#?([^"]*)"/) || []).slice(1);
    if (own.length && !own.some((page) => href[0] === page && href[1] === id)) failures.push(`components/classes.html: ${cls} points to ${href.join('#')}, not to the section that documents it, ${own.map((page) => `${page}#${id}`).join(' or ')}`);
  }
}
// The placing rule's own test: a page that uses a block more often loses to the page with the block's section, and a
// block whose name extends another's (vc-tip-anchor) follows that block to its page.
{
  const planted = classPlaces(['vc-tip', 'vc-tip-anchor', 'vc-other'], [
    { html: '<section id="uses"><p class="vc-tip vc-tip vc-tip vc-tip-anchor vc-tip-anchor vc-other vc-other"></p></section>', headings: [{ id: 'uses', at: 0 }] },
    { html: '<h2 id="tip">Tip</h2><p class="vc-tip"><span class="vc-tip-anchor vc-other"></span></p>', headings: [{ id: 'tip', at: 0 }] },
  ]);
  const at = (c) => `${planted.get(c)?.page}#${planted.get(c)?.hash}`;
  if (at('vc-tip') !== '1#tip' || at('vc-tip-anchor') !== '1#tip' || at('vc-other') !== '0#uses') {
    console.error(`self-test failed: the placing rule put vc-tip at ${at('vc-tip')}, vc-tip-anchor at ${at('vc-tip-anchor')} and vc-other at ${at('vc-other')}; expected 1#tip, 1#tip and 0#uses`);
    process.exit(1);
  }
}
const tokenRows = idsOf.has('start/tokens.html') ? [...new Set([...read('start/tokens.html').matchAll(/<th scope="row"><code>(--vc-[a-z0-9-]+)<\/code><\/th>/g)].map((m) => m[1]))] : [];
const undeclared = tokenRows.filter((t) => !declared.has(t));
if (undeclared.length) failures.push(`start/tokens.html names ${undeclared.length} custom properties that dist/vici.css does not declare, such as ${undeclared.slice(0, 5).join(', ')}`);

// Pages rebuilt for 2.0 speak 2.0 only: every vc- class in their markup and their code samples is one
// dist/vici.css defines, and every custom property they read with var() is declared there and is no 1.x name
// (src/tokens/renamed.json lists them; their aliases go before 2.0.0). The sections still to be rebuilt are
// listed with the task that rebuilds them; the list only shrinks, and is empty before 2.0.0. Task 19 rebuilt the
// last of them, the starters, so every page and starter is held to 2.0's names.
const REBUILD_PENDING = {};
// HOOKS (scripts/lib/migration.mjs) are the classes dist/vici.css doesn't style but Vici reads: the inline Vertex and
// wordmark the build writes into every page (the docs' own stylesheet sizes them), the byline's "Built by", and the
// live-run dialog's parts that check-live finds by class, shown on the Overlays page. check-page.mjs passes them too.
const renamed = JSON.parse(read('src/tokens/renamed.json'));
const own = (o) => Object.keys(o || {}).filter((k) => !k.startsWith('$'));
const oldProperties = new Set([...own(renamed.properties), ...own(renamed.removed)]);
const oldFamilies = [...own(renamed.families), ...own(renamed.removedFamilies)];
const isOldName = (p) => oldProperties.has(p) || oldFamilies.some((f) => p.startsWith(`--vc-${f}-`));
/** What in a page rebuilt for 2.0 isn't 2.0: a class dist/vici.css doesn't define, a custom property it doesn't
 *  declare, or a 1.x name it still declares as an alias. */
function namesProblems(html) {
  const out = [];
  const used = new Set([...html.matchAll(/(?<![\w-])class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)).filter((c) => c.startsWith('vc-')));
  const unknown = [...used].filter((c) => !cssClasses.includes(c) && !HOOKS.has(c));
  if (unknown.length) out.push(`uses ${unknown.length} class(es) dist/vici.css doesn't define: ${unknown.slice(0, 6).join(', ')}`);
  const reads = new Set([...html.matchAll(/var\(\s*(--vc-[a-z0-9-]+)/g)].map((m) => m[1]));
  const missing = [...reads].filter((p) => !declared.has(p));
  if (missing.length) out.push(`reads ${missing.length} custom propert(ies) dist/vici.css doesn't declare: ${missing.slice(0, 6).join(', ')}`);
  const old = [...reads].filter((p) => declared.has(p) && isOldName(p));
  if (old.length) out.push(`reads ${old.length} 1.x name(s) that 2.0 removes (src/tokens/renamed.json): ${old.slice(0, 6).join(', ')}`);
  return out;
}
// The rule's own test: a removed class, an undeclared property and a 1.x name are caught; 2.0's names and the hooks pass.
{
  const planted = { 'a removed class': '<span class="vc-tag vc-hex"></span>', 'an undeclared property': '<p style="color: var(--vc-no-such-token)">x</p>', 'a 1.x name': '<p style="background: var(--vc-lilac-200)">x</p>' };
  const missed = Object.entries(planted).filter(([, h]) => !namesProblems(h).length).map(([k]) => k);
  const clean = namesProblems('<p class="vc-lead">A <span class="vc-mark">mark</span></p><svg class="vc-logo"></svg><span class="vc-byline__label">Built by</span><p style="color: var(--vc-point)">x</p>');
  if (missed.length || clean.length) {
    console.error(`self-test failed: the 2.0 names rule ${missed.length ? `missed ${missed.join(', ')}` : ''}${clean.length ? `rejected clean markup: ${clean.join('; ')}` : ''}`);
    process.exit(1);
  }
}
let rebuilt = 0;
for (const page of pages) {
  if (Object.keys(REBUILD_PENDING).some((dir) => page.startsWith(dir))) continue;
  rebuilt++;
  for (const problem of namesProblems(read(page))) failures.push(`${page} ${problem}`);
}

// The move from 1.x (scripts/lib/migration.mjs). Every name 1.x shipped (src/tokens/names-1x.json) that 2.0 no longer
// ships has an entry in src/tokens/renamed.json with what replaces it; an entry names only 1.x names that 2.0 has
// dropped, and a rename points at a name 2.0 ships; the migration guide names every entry. legacyNameProblems() finds
// the 1.x names a page still uses, for a prototype that moves to 2.0 (the vici skill's check-page.mjs runs it).
const MIGRATION_GUIDE = 'start/migration.html';
{
  const names = { classes: ['vc-a', 'vc-a--x', 'vc-b', 'vc-c'], properties: ['--vc-p', '--vc-q', '--vc-old-50', '--vc-old-100'], knobs: ['--vc-k'] };
  const renamed = { families: { old: 'new' }, properties: { '--vc-p': '--vc-p2' }, removed: { '--vc-k': 'nothing' }, classes: { 'vc-a': 'vc-a2' }, removedClasses: { 'vc-a--x': 'a plain box' } };
  const shipped = { classes: new Set(['vc-a2', 'vc-b', 'vc-c']), properties: new Set(['--vc-p2', '--vc-q', '--vc-new-50', '--vc-new-100']) };
  const guide = '<code>.vc-a</code> <code>.vc-a--x</code> <code>--vc-p</code> <code>--vc-k</code> <code>--vc-old-*</code>';
  const run = (over = {}) => migrationProblems({ renamed, names, ...shipped, guide, ...over });
  const planted = {
    'a 1.x class gone without an entry': run({ classes: new Set(['vc-a2', 'vc-b']) }),
    'a 1.x name 2.0 still ships': run({ properties: new Set([...shipped.properties, '--vc-p']) }),
    'a rename to a name 2.0 lacks': run({ properties: new Set(['--vc-q', '--vc-new-50', '--vc-new-100']) }),
    'a ramp renamed to steps 2.0 lacks': run({ properties: new Set(['--vc-p2', '--vc-q', '--vc-new-50']) }),
    'an entry for a name 1.x never shipped': run({ renamed: { ...renamed, removedClasses: { ...renamed.removedClasses, 'vc-z': 'a plain box' } } }),
    'a name the guide leaves out': run({ guide: guide.replace('<code>.vc-a--x</code>', '') }),
    'a ramp the guide leaves out': run({ guide: guide.replace('<code>--vc-old-*</code>', '') }),
    'a replacement 2.0 lacks': run({ renamed: { ...renamed, removedClasses: { 'vc-a--x': 'vc-zz, a plain box' } } }),
    'a replacement property 2.0 lacks': run({ renamed: { ...renamed, removed: { '--vc-k': '--vc-zz to size it' } } }),
    'a class capitalised in the guide': run({ guide: `${guide} <td>Vc-a2, a plain box</td>` }),
  };
  const missed = Object.entries(planted).filter(([, found]) => !found.length).map(([k]) => k);
  const clean = run();
  const page1x = '<div class="vc-tile vc-tile--coral"><p style="color: var(--vc-coral-500)">x</p></div><style>.vc-hex { width: 2rem } :root { --vc-feature-bg: #fff; --vc-ring-cell: 6rem }</style><script>el.classList.add("vc-capsule"); getComputedStyle(el).getPropertyValue("--vc-data-7");</script>';
  const legacy = legacyNameProblems(page1x).join('\n');
  const legacyMissed = ['.vc-tile', '.vc-tile--coral', '--vc-coral-500', '.vc-hex', '--vc-feature-bg', '--vc-ring-cell', '.vc-capsule', '--vc-data-7'].filter((n) => !legacy.includes(`${n} `));
  const legacyClean = legacyNameProblems('<p class="vc-lead">A <span class="vc-mark">mark</span></p><style>.vc-card { border-color: var(--vc-red-500) }</style><p>1.x had <code>.vc-hex</code> and <code>--vc-coral-500</code>.</p>');
  if (missed.length || clean.length || legacyMissed.length || legacyClean.length) {
    console.error(`self-test failed: the rule for the move from 1.x ${[
      missed.length && `missed ${missed.join(', ')}`,
      clean.length && `rejected a clean record: ${clean.join('; ')}`,
      legacyMissed.length && `did not find ${legacyMissed.join(', ')} on a 1.x page`,
      legacyClean.length && `found 1.x names on a 2.0 page: ${legacyClean.join('; ')}`,
    ].filter(Boolean).join('; ')}`);
    process.exit(1);
  }
}
const shipped = shippedNames(css);
for (const problem of migrationProblems({ ...shipped, guide: pages.includes(MIGRATION_GUIDE) ? read(MIGRATION_GUIDE) : null })) failures.push(`the move from 1.x: ${problem}`);
if (!pages.includes(MIGRATION_GUIDE)) failures.push(`the move from 1.x: no migration guide at ${MIGRATION_GUIDE}`);
for (const page of pages) for (const problem of legacyNameProblems(read(page))) failures.push(`${page} still ${problem}`);

// Component pages lead with their code (Plan, section 4; D8): every demo on them shows its markup first, unfolded,
// under the classes it uses, and what it renders after it.
function codeFirstProblems(html) {
  const out = [];
  const starts = [...html.matchAll(/<div class="doc-demo[ "]/g)].map((m) => m.index);
  starts.forEach((at, i) => {
    const block = html.slice(at, starts[i + 1] ?? html.length);
    const code = block.indexOf('class="doc-demo__code');
    const preview = block.indexOf('class="doc-demo__preview');
    const codePart = code < 0 ? '' : block.slice(code, preview > code ? preview : undefined);
    if (code < 0) out.push(`demo ${i + 1} shows no code`);
    else if (preview >= 0 && preview < code) out.push(`demo ${i + 1} shows what it renders before its code`);
    else if (/<details[\s>]/.test(codePart)) out.push(`demo ${i + 1} folds its code away`);
    else if (!/class="doc-demo__classes"[\s\S]*?<code>vc-/.test(codePart)) out.push(`demo ${i + 1} doesn't name the classes its code uses`);
  });
  return out;
}
// The rule's own test: a demo that renders first, one that folds its code, one without code and one that doesn't
// name its classes are caught; a demo that leads with its code and names its classes passes.
{
  const code = '<div class="doc-demo__code"><p class="doc-demo__classes"><code>vc-button</code></p><pre><code>x</code></pre></div>';
  const preview = '<div class="doc-demo__preview"><button class="vc-button">Go</button></div>';
  const planted = {
    'a demo that renders first': `<div class="doc-demo">${preview}${code}</div>`,
    'folded code': `<div class="doc-demo">${code.replace('<pre>', '<details><summary>HTML</summary><pre>')}${preview}</div>`,
    'no code': `<div class="doc-demo">${preview}</div>`,
    'no class string': `<div class="doc-demo">${code.replace('<p class="doc-demo__classes"><code>vc-button</code></p>', '')}${preview}</div>`,
  };
  const missed = Object.entries(planted).filter(([, h]) => !codeFirstProblems(h).length).map(([k]) => k);
  const clean = codeFirstProblems(`<div class="doc-demo doc-demo--stack">${code}${preview}</div>`);
  if (missed.length || clean.length) {
    console.error(`self-test failed: the code-first rule ${missed.length ? `missed ${missed.join(', ')}` : ''}${clean.length ? `rejected a demo that leads with its code: ${clean.join('; ')}` : ''}`);
    process.exit(1);
  }
}
let componentDemos = 0;
for (const page of pages.filter((p) => p.startsWith('components/') && p !== 'components/classes.html')) {
  const html = read(page);
  const demos = (html.match(/<div class="doc-demo[ "]/g) || []).length;
  componentDemos += demos;
  if (!demos) failures.push(`${page}: shows no code; a component page leads with its code (D8)`);
  for (const problem of codeFirstProblems(html)) failures.push(`${page}: ${problem}`);
}

// Moved pages. A 1.x address whose page moved keeps a redirect page, which the build writes from
// src/docs/redirects.json: it sends the reader on at once (a refresh after 0 seconds, which WCAG allows) to a
// page that exists, at a section it has, and links there for a browser that doesn't follow the refresh. It is
// a page like the others, signed and in the Writing guideline's words, but no search, list or link leads to it:
// every link goes to the successor. The moves of the plan's page map (REWORK.md, Plan section 4) are required.
const MOVED = { 'guidelines/hexagon.html': 'guidelines/form.html', 'guidelines/elevation.html': 'guidelines/form.html' };
const REDIRECTS = 'src/docs/redirects.json';
const moves = existsSync(join(ROOT, REDIRECTS)) ? Object.fromEntries(Object.entries(JSON.parse(read(REDIRECTS))).filter(([k]) => !k.startsWith('$'))) : {};
for (const [from, to] of Object.entries(MOVED)) if ((moves[from]?.to || '').split('#')[0] !== to) failures.push(`${REDIRECTS} does not move ${from} to ${to}`);
/** What a redirect page lacks: a refresh after 0 seconds to url, a link there, noindex, the page's basics and the
 *  Writing guideline's words. Its byline is check-byline's to judge, as on every other page. */
function redirectProblems(html, url) {
  const out = [];
  if (!html.includes(`<meta http-equiv="refresh" content="0; url=${url}">`)) out.push(`no refresh after 0 seconds to ${url}`);
  if (!html.includes(`href="${url}"`)) out.push(`no link to ${url} for a browser that doesn't follow the refresh`);
  if (!html.includes('<meta name="robots" content="noindex">')) out.push('no <meta name="robots" content="noindex">, which keeps search engines out');
  if (!/<html lang="en-GB"/.test(html) || !/<title>[^<]+<\/title>/.test(html) || (html.match(/<h1[\s>]/g) || []).length !== 1) out.push('a redirect page needs lang="en-GB", a title and one h1');
  return [...out, ...writingProblems(html)];
}
// The rule's own test: a redirect page without its link, one that waits before it refreshes and one that search
// engines may index are caught.
{
  const url = 'form.html#corners';
  const good = `<html lang="en-GB"><head><meta http-equiv="refresh" content="0; url=${url}"><meta name="robots" content="noindex"><title>Moved</title></head><body><h1>Moved</h1><a href="${url}">Go to Form</a></body></html>`;
  const planted = { 'no link': good.replace(`<a href="${url}">Go to Form</a>`, ''), 'a refresh that waits': good.replace('content="0; url', 'content="5; url'), 'no noindex': good.replace('<meta name="robots" content="noindex">', '') };
  const missed = Object.entries(planted).filter(([, h]) => !redirectProblems(h, url).length).map(([k]) => k);
  const clean = redirectProblems(good, url);
  if (missed.length || clean.length) {
    console.error(`self-test failed: the redirect rule ${missed.length ? `missed ${missed.join(', ')}` : ''}${clean.length ? `rejected a complete redirect page: ${clean.join('; ')}` : ''}`);
    process.exit(1);
  }
}
const redirects = redirectPages();
for (const [from, entry] of Object.entries(moves)) {
  if (!redirects.includes(from)) { failures.push(`${from}: no redirect page at the moved address (${REDIRECTS})`); continue; }
  const [toPath, toHash] = (entry.to || '').split('#');
  const url = posix.relative(posix.dirname(from), toPath) + (toHash ? `#${toHash}` : '');
  for (const problem of redirectProblems(read(from), url)) failures.push(`${from}: ${problem}`);
  if (!idsOf.has(toPath)) failures.push(`${from} moves to ${toPath}, which is not a page`);
  else if (toHash && !idsOf.get(toPath).has(toHash)) failures.push(`${from} moves to ${entry.to}, which has no section #${toHash}`);
}
for (const from of redirects) if (!moves[from]) failures.push(`${from} redirects, but ${REDIRECTS} doesn't list it`);
const INDEX = 'assets/docs/search-index.js';
let indexed = 0;
if (!existsSync(join(ROOT, INDEX))) failures.push(`${INDEX} is missing, so the docs search has nothing to read`);
else {
  const text = read(INDEX);
  let index = null;
  try { index = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)); } catch (e) { failures.push(`${INDEX} holds no object the search can read: ${e.message}`); }
  if (index) {
    const where = (e) => index.pages[e[2]];
    for (const e of index.entries) {
      const page = where(e);
      if (!page) { failures.push(`${INDEX}: ${e[1]} points to no page`); continue; }
      if (!idsOf.has(page[1])) failures.push(`${INDEX}: ${e[1]} points into ${page[1]}, which is not a page`);
      else if (e[3] && !idsOf.get(page[1]).has(e[3])) failures.push(`${INDEX}: ${e[1]} points to ${page[1]}#${e[3]}, which does not exist`);
    }
    const named = new Set(index.entries.map((e) => e[1]));
    const pageEntries = new Set(index.entries.filter((e) => e[0] === 'p').map((e) => where(e)?.[1]));
    // Every docs page but the 404 page, which documents nothing.
    const docsPages = pages.filter((p) => p !== '404.html' && !p.startsWith('starters/') && read(p).includes('<meta name="generator" content="vici-build">'));
    for (const [what, list] of [['docs pages', docsPages.filter((p) => !pageEntries.has(p))], ['classes', cssClasses.filter((c) => !named.has(c))], ['tokens', tokenRows.filter((t) => !named.has(t))]]) {
      if (list.length) failures.push(`${INDEX}: ${list.length} ${what} are not in it, such as ${list.slice(0, 5).join(', ')}`);
    }
    indexed = index.entries.length;
  }
}

// What agents read first: llms.txt and the prototype brief (start/prototype-brief.md). llms.txt opens with Vici's name
// and a summary and lists every docs page and starter. In both, every address under the docs' own (package.json's
// homepage) resolves to a file and, where it names one, a section; every vc- class they name is in dist/vici.css,
// every --vc- property is declared there or read there as a knob, every Vici.* call is one dist/vici.js offers; and every check function the
// brief names is exported by a file it names on the same line. So neither can send an agent to something that isn't there.
const DOCS = JSON.parse(read('package.json')).homepage || '';
if (!/^https:\/\/.+\/$/.test(DOCS)) failures.push(`package.json: homepage must be the docs' address, ending in a slash, not "${DOCS}"`);
const classSet = new Set(cssClasses);
const STORAGE_KEYS = new Set(['vc-theme']); // the theme's key in local storage, named in the brief; not a class
const viciApi = read('dist/vici.js').split('window.Vici = {')[1] || '';
/** What in an agent's text (llms.txt, the brief) points at nothing: dead addresses under the docs, unknown classes, properties, calls and check functions. */
function agentTextProblems(f, text, { ids = idsOf, exists = (rel) => existsSync(join(ROOT, rel)), lib = (rel) => read(`scripts/lib/${rel}`) } = {}) {
  const out = [];
  let count = 0;
  for (const m of text.matchAll(/https?:\/\/[^\s)<>"'`]+/g)) {
    const u = m[0].replace(/[.,;:]+$/, '');
    if (!DOCS || !u.startsWith(DOCS)) continue;
    count++;
    const [path, hash] = u.slice(DOCS.length).split('#');
    const target = path || 'index.html';
    if (!exists(target)) out.push(`${f}: ${u} leads to no file`);
    else if (hash && !(ids.get(target) || new Set()).has(hash)) out.push(`${f}: ${u} leads to no section #${hash}`);
  }
  for (const c of new Set([...text.matchAll(/(?<![\w-])vc-[a-z0-9]+(?:(?:--|-|__)[a-z0-9]+)*/g)].map((m) => m[0]))) {
    // A hook (HOOKS) is a class Vici reads without styling it: real, though dist/vici.css doesn't define it.
    // A retired class the writing check refuses (RETIRED_CLASSES) is named to say so.
    if (!classSet.has(c) && !STORAGE_KEYS.has(c) && !HOOKS.has(c) && !(c in RETIRED_CLASSES)) out.push(`${f} names ${c}, which dist/vici.css doesn't define`);
  }
  // A knob is a property the stylesheet reads without declaring it (--vc-gutter), so a page sets it; a family written
  // with a placeholder (--vc-svg-<name>, --vc-leading-*) names the properties that start with it, at least one.
  for (const p of new Set([...text.matchAll(/--vc-[a-z0-9-]+/g)].map((m) => m[0]))) {
    const known = p.endsWith('-') ? [...declared, ...knobsRead].some((d) => d.startsWith(p)) : declared.has(p) || knobsRead.has(p);
    if (!known) out.push(`${f} names ${p}, which dist/vici.css neither declares nor reads`);
  }
  for (const call of new Set([...text.matchAll(/\bVici\.([a-z]\w*(?:\.[a-z]\w*)*)/g)].map((m) => m[1]))) {
    if (call.split('.').some((part) => !new RegExp(`\\b${part}:`).test(viciApi))) out.push(`${f} names Vici.${call}, which dist/vici.js doesn't offer`);
  }
  for (const l of text.split('\n')) {
    const libs = [...l.matchAll(/scripts\/lib\/([\w-]+\.mjs)/g)].map((m) => m[1]).filter((name) => exists(`scripts/lib/${name}`));
    for (const fn of new Set([...l.matchAll(/\b(\w+Problems)\(/g)].map((m) => m[1]))) {
      if (!libs.some((name) => new RegExp(`export (?:async )?function ${fn}\\b`).test(lib(name)))) out.push(`${f}: ${fn}() is exported by no file its line names`);
    }
  }
  return { problems: out, count };
}
// The rule's own test: one planted mistake of each kind is caught, and a clean line passes.
{
  const plant = {
    'a dead address': `${DOCS}start/no-such-page.html`,
    'a dead section': `${DOCS}start/getting-started.html#no-such-section`,
    'an unknown class': 'Wrap it in vc-no-such-box.',
    'an unknown property': 'Set --vc-no-such-token.',
    'a family that names nothing': 'Each icon is --vc-no-such-<name>.',
    'an unknown call': 'Call Vici.nothing() first.',
    'a function its file lacks': 'noSuchProblems(html) from ../ViciDesign/scripts/lib/guide.mjs returns an empty list.',
  };
  const missed = Object.entries(plant).filter(([, t]) => !agentTextProblems('planted', t).problems.length).map(([k]) => k);
  const clean = agentTextProblems('clean', `See ${DOCS}start/getting-started.html#get-vici: vc-stat, vc-button--secondary, the hook vc-byline__label and --vc-highlight; set --vc-grid-min; --vc-svg-<name> and --vc-leading-*; Vici.figure() and Vici.report.print; vc-theme stays; guideProblems(html) from ../ViciDesign/scripts/lib/guide.mjs.`).problems;
  if (missed.length || clean.length) {
    console.error(`self-test failed: the agent-text rule ${missed.length ? `missed ${missed.join(', ')}` : ''}${clean.length ? `rejected clean text: ${clean.join('; ')}` : ''}`);
    process.exit(1);
  }
}
// The Vici skill (integrations/claude/skills/vici/SKILL.md) and DESIGN.md, the design contract agents and tools read,
// are held to the same rule as llms.txt and the brief.
const agentFiles = ['llms.txt', 'start/prototype-brief.md', 'start/project-instructions.md', `${SKILL_DIR}/SKILL.md`, 'DESIGN.md'];
let agentLinks = 0;
for (const f of agentFiles) {
  if (!existsSync(join(ROOT, f))) { failures.push(`${f} is missing`); continue; }
  const { problems, count } = agentTextProblems(f, read(f));
  failures.push(...problems);
  agentLinks += count;
}
if (existsSync(join(ROOT, 'llms.txt'))) {
  const llms = read('llms.txt');
  if (!/^# Vici\n\n> \S/.test(llms)) failures.push('llms.txt does not open with "# Vici" and a summary in a blockquote');
  const listed = new Set([...llms.matchAll(/\]\((https?:\/\/[^)]+)\)/g)].filter((m) => m[1].startsWith(DOCS)).map((m) => m[1].slice(DOCS.length).split('#')[0] || 'index.html'));
  const unlisted = pages.filter((p) => p !== 'index.html' && p !== '404.html' && (p.startsWith('starters/') || read(p).includes('<meta name="generator" content="vici-build">')) && !listed.has(p));
  if (unlisted.length) failures.push(`llms.txt does not list ${unlisted.length} page(s), such as ${unlisted.slice(0, 5).join(', ')}`);
}

// The vici plugin (scripts/lib/skill.mjs): the marketplace lists it from ./integrations/claude, plugin.json names it
// with the package's version, it holds one skill and no bin/ folder. Every relative link in its Markdown (the skill,
// its README and its references) leads to a file of the plugin and to a section there. The skill and the README
// keep the Writing guideline's checkable rules, as the pages do. A self-test first plants a dead link and a dead
// section and passes a clean pair.
{
  const planted = new Map([
    ['s/a.md', '# A\n\nSee [b](b.md#two), [the starter](c.html), [here](#a), [nothing](d.md) and [no section](b.md#three).\n\n```md\n[in code](e.md)\n```'],
    ['s/b.md', '# B\n\n## Two\n\n<a id="kept"></a>\nText.'],
  ]);
  const found = markdownLinkProblems(planted, (rel) => rel === 's/c.html').problems;
  const want = ['s/a.md: d.md leads to no file', 's/a.md: b.md#three leads to no section #three'];
  if (found.join('|') !== want.join('|') || !markdownIds(planted.get('s/b.md')).has('kept')) {
    console.error(`self-test failed: the plugin's link rule found ${found.length ? found.join('; ') : 'nothing'}, expected ${want.join('; ')}`);
    process.exit(1);
  }
}
const pluginVersion = JSON.parse(read('package.json')).version;
failures.push(...pluginProblems(ROOT, pluginVersion));
// The verbatim copy (the diagram-design profile) keeps the links of the place it came from; references/design.md is
// DESIGN.md with its links led into the references, so it is checked like the rest.
const pluginMarkdown = new Map(existsSync(join(ROOT, PLUGIN_DIR)) ? listFiles(PLUGIN_DIR, (r) => r.endsWith('.md') && !VERBATIM.some((v) => r === `${SKILL_DIR}/references/${v}`)).map((r) => [r, read(r)]) : []);
const pluginLinks = markdownLinkProblems(pluginMarkdown, (rel) => existsSync(join(ROOT, rel)));
failures.push(...pluginLinks.problems);
// No build placeholder reaches the plugin: an agent copies a reference's code as it stands, so a {{root}} left in it
// is an image or a link that leads nowhere. A self-test first plants one in a code block and passes the guide's
// single-brace words.
{
  const planted = new Map([['s/a.md', '# A\n\n```html\n<img src="{{root}}assets/brand/portrait.jpg" alt="">\n```'], ['s/b.md', '# B\n\nThe count reads `{n} of {total}`.']]);
  const found = placeholderProblems(planted);
  if (found.length !== 1 || !found[0].startsWith('s/a.md: 1 build placeholder')) {
    console.error(`self-test failed: the placeholder rule found ${found.length ? found.join('; ') : 'nothing'}, expected one placeholder in s/a.md`);
    process.exit(1);
  }
}
const pluginTexts = new Map(existsSync(join(ROOT, PLUGIN_DIR)) ? listFiles(PLUGIN_DIR, (r) => /\.(md|html|json|mjs)$/.test(r)).map((r) => [r, read(r)]) : []);
failures.push(...placeholderProblems(pluginTexts));
for (const f of [`${SKILL_DIR}/SKILL.md`, `${PLUGIN_DIR}/README.md`].filter((x) => pluginMarkdown.has(x))) {
  const prose = pluginMarkdown.get(f).replace(/^---\n[\s\S]*?\n---\n/, '').replace(/^(```|~~~~)[\s\S]*?^\1/gm, '');
  for (const p of writingProblems(markdownHtml(prose))) failures.push(`${f}: ${p}`);
}

// The skill's check-page.mjs, run as an agent runs it, on planted pages in a folder of their own. A 1.x name in the
// page's own linked stylesheet or script is listed under that file's name, as one in the page is: a page that moves
// to 2.0 keeps most of its own CSS and script beside it. Links to other sites and into vici/ are not read. A class in
// single quotes is read, and a name neither 1.x nor this Vici has (what a careless find-and-replace makes) is named.
// A prototype's own script that uses web storage fails unless --storage-allow names its file. A part's check runs
// only where the page holds the part. A security policy written with single quotes gets the policy check and one in
// a comment doesn't; a missing page or a --vici without its path stops with status 2; and a clone without one of the
// checks says so in a line instead of stopping with a stack trace. A sprite id is a name too, 1.x's or one this Vici
// lacks; a stylesheet reached by @import and a module reached by import are the page's own files; --storage-allow
// matches a file with or without a leading ./; and a page in a subfolder leaves ../vici/ and commented-out links
// unread and names a missing linked file on a line of its own. Every check reads the page without its comments, a
// class a template builds is no name, options and pages are checked, imports in comments are no imports, and a file
// missing from vici/ is named (Task 22, EGM round 4). A template in an inline script is no markup, and a regular
// expression after a keyword such as return is one (round 6).
let checkPageRuns = 0;
{
  const script = join(ROOT, SKILL_DIR, 'scripts/check-page.mjs');
  const dir = mkdtempSync(join(tmpdir(), 'vici-check-page-'));
  const run = (args) => {
    checkPageRuns++;
    try { return { out: execFileSync(process.execPath, [script, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }), err: '', status: 0 }; }
    catch (e) { return { out: e.stdout || '', err: e.stderr || '', status: e.status }; }
  };
  const expect = (what, result, test) => { if (!test(result)) failures.push(`${SKILL_DIR}/scripts/check-page.mjs, ${what}:\n${result.out}${result.err ? `\nstderr: ${result.err.trim().split('\n')[0]}` : ''}`); };
  try {
    writeFileSync(join(dir, 'page.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta http-equiv='Content-Security-Policy' content="default-src 'self'">
<title>Planted</title><link rel="stylesheet" href="vici/vici.css"><link rel="stylesheet" href="https://example.com/x.css">
<link rel="stylesheet" href="page.css"><script src="page.js" defer></script></head><body><p>A page.</p></body></html>`);
    writeFileSync(join(dir, 'page.css'), '.total { color: var(--vc-coral-500); }\n');
    writeFileSync(join(dir, 'page.js'), "document.querySelector('main').classList.add('vc-tile');\n");
    // Vici's own folder exists beside the pages, so a link into it is there; a 1.x name inside proves it goes unread.
    mkdirSync(join(dir, 'vici/dist'), { recursive: true });
    writeFileSync(join(dir, 'vici/vici.css'), '.vc-tile { color: var(--vc-coral-500); }\n');
    writeFileSync(join(dir, 'vici/dist/vici.min.css'), '.vc-tile { color: var(--vc-coral-500); }\n');
    writeFileSync(join(dir, 'vici/dist/vici.js'), "document.body.classList.add('vc-tile');\n");
    const page = join(dir, 'page.html');
    const full = run([page, '--vici', ROOT, '--website']);
    const want = [/^ {4}page\.css: uses --vc-coral-500 from 1\.x: 2\.0 renames it --vc-red-500$/m, /^ {4}page\.js: uses \.vc-tile from 1\.x: 2\.0 removes it/m, /^[✓✗] security policy/m];
    const missed = want.filter((w) => !w.test(full.out));
    if (missed.length || /example\.com|vici\.css/.test(full.out) || full.err) failures.push(`${SKILL_DIR}/scripts/check-page.mjs on a planted page: ${missed.length ? `no line matching ${missed.join(', ')}` : ''}${full.err ? ` stderr: ${full.err.trim().split('\n')[0]}` : ''}${/example\.com|vici\.css/.test(full.out) ? ' it read a link to another site or into vici/' : ''}\n${full.out}`);
    const thin = join(dir, 'thin-clone');
    mkdirSync(join(thin, 'scripts/lib'), { recursive: true });
    copyFileSync(join(ROOT, 'scripts/lib/byline.mjs'), join(thin, 'scripts/lib/byline.mjs'));
    const old = run([page, '--vici', thin, '--website']);
    if (!/^\? names from Vici 1\.x: /m.test(old.out) || old.err) failures.push(`${SKILL_DIR}/scripts/check-page.mjs with a clone that lacks a check: ${old.err ? `stopped with ${old.err.trim().split('\n')[0]}` : `no "? names from Vici 1.x:" line\n${old.out}`}`);
    // A part check speaks only where the page holds the part; the clone can be named as --vici=<path>.
    expect('a page without a risk matrix still gets its line, or --vici=<path> is not read', run([page, `--vici=${ROOT}`, '--website']),
      (r) => /^[✓✗] security policy/m.test(r.out) && !/risk matrix|horizon strip|framework view|drop zone|^[✓✗] ring/m.test(r.out));
    // A class in single quotes is read, and a name neither 1.x nor this Vici has (what a careless replace makes) is named.
    writeFileSync(join(dir, 'names.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Names</title>
<link rel="stylesheet" href="names.css"></head><body><main><section class='vc-tile'><p class="vc-bg-grid">A page.</p></section></main></body></html>`);
    writeFileSync(join(dir, 'names.css'), '.box { gap: var(--vc-grid-cols); }\n');
    expect('a single-quoted 1.x class or a name this Vici lacks goes unnamed', run([join(dir, 'names.html'), '--vici', ROOT, '--website']),
      (r) => /^ {4}uses \.vc-tile from 1\.x/m.test(r.out) && /^ {4}uses \.vc-bg-grid, which this Vici doesn't have$/m.test(r.out) && /^ {4}names\.css: uses --vc-grid-cols, which this Vici doesn't have$/m.test(r.out));
    // A prototype's own script that keeps something in web storage fails, unless --storage-allow names its file.
    writeFileSync(join(dir, 'kept.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Kept</title>
<script src="kept.js" defer></script></head><body><main><p>A page.</p></main></body></html>`);
    writeFileSync(join(dir, 'kept.js'), "localStorage.setItem('kept.key', 'sk-123');\n");
    expect('a script that keeps a key in local storage passes', run([join(dir, 'kept.html'), '--vici', ROOT]), (r) => /^ {4}kept\.js uses localStorage/m.test(r.out));
    expect('--storage-allow does not let the named file through', run([join(dir, 'kept.html'), '--vici', ROOT, '--storage-allow', 'kept.js']), (r) => /^✓ storage$/m.test(r.out));
    // A prototype without a guide is told to add one, not to call itself a website.
    expect('a prototype without a guide is pointed at --website', run([join(dir, 'kept.html'), '--vici', ROOT]),
      (r) => /adds one/.test(r.out) && !/pass --website for one/.test(r.out));
    // A policy in a comment is no policy; a missing page and a --vici without its path stop with status 2.
    writeFileSync(join(dir, 'quiet.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Quiet</title>
<!-- <meta http-equiv="Content-Security-Policy" content="default-src 'self'"> --></head><body><main><p>A page.</p></main></body></html>`);
    expect('a commented-out policy gets the policy check', run([join(dir, 'quiet.html'), '--vici', ROOT, '--website']), (r) => !/security policy/.test(r.out));
    expect('a missing page does not stop with status 2', run([join(dir, 'missing.html'), '--vici', ROOT]), (r) => r.status === 2 && /no such file|not found|doesn't exist/i.test(r.err));
    expect('--vici without its path does not stop with status 2', run([page, '--vici']), (r) => r.status === 2);
    // An icon from the sprite is named by its id, in the markup's <use> and in a stylesheet's url(): a 1.x id draws
    // nothing in 2.0, and nothing else shows it.
    writeFileSync(join(dir, 'sprite.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Sprite</title>
<link rel="stylesheet" href="sprite.css"></head><body><main><p>A page.<svg aria-hidden="true"><use href="vici/dist/vici-icons.svg#vc-hexagon"></use></svg>
<svg aria-hidden="true"><use xlink:href="vici/dist/vici-icons.svg#vc-sparkles"></use></svg></p></main></body></html>`);
    writeFileSync(join(dir, 'sprite.css'), '.mark { background: url("vici/dist/vici-icons.svg#vc-honeycomb"); }\n');
    expect('a 1.x sprite id, or one this Vici lacks, goes unnamed', run([join(dir, 'sprite.html'), '--vici', ROOT, '--website']),
      (r) => /^ {4}uses the sprite id #vc-hexagon from 1\.x: 2\.0 renames it #vc-square$/m.test(r.out)
        && /^ {4}sprite\.css: uses the sprite id #vc-honeycomb from 1\.x: 2\.0 renames it #vc-grid$/m.test(r.out)
        && /^ {4}uses the sprite id #vc-sparkles, which this Vici doesn't have$/m.test(r.out) && !/\.vc-honeycomb/.test(r.out));
    // A stylesheet reached by @import and a module reached by import, from a linked file or an inline module, are
    // read as the page's own files, for the names and the storage rule.
    mkdirSync(join(dir, 'js/lib'), { recursive: true });
    writeFileSync(join(dir, 'mod.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Modules</title>
<link rel="stylesheet" href="mod.css"><script type="module" src="js/app.js"></script>
<script type="module">import './js/inline.js';</script></head><body><main><p>A page.</p></main></body></html>`);
    writeFileSync(join(dir, 'mod.css'), '@import url("more.css");\n.x { color: var(--vc-text); }\n');
    writeFileSync(join(dir, 'more.css'), '.y { color: var(--vc-coral-500); }\n');
    writeFileSync(join(dir, 'js/app.js'), "import { tile } from './lib/tile.js';\nexport { tile };\n");
    writeFileSync(join(dir, 'js/lib/tile.js'), "export const tile = 'vc-tile';\nlocalStorage.setItem('mod.key', 'x');\n");
    writeFileSync(join(dir, 'js/inline.js'), "document.body.classList.add('vc-honeycomb');\n");
    expect('a stylesheet reached by @import or a module reached by import goes unread', run([join(dir, 'mod.html'), '--vici', ROOT]),
      (r) => /^ {4}more\.css: uses --vc-coral-500 from 1\.x/m.test(r.out) && /^ {4}js\/lib\/tile\.js: uses \.vc-tile from 1\.x/m.test(r.out)
        && /^ {4}js\/inline\.js: uses \.vc-honeycomb from 1\.x/m.test(r.out) && /^ {4}js\/lib\/tile\.js uses localStorage/m.test(r.out));
    // --storage-allow names a file as the page's src does, with or without a leading ./ on either side.
    writeFileSync(join(dir, 'lang.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Lang</title>
<script src="./js/lang.js" defer></script></head><body><main><p>A page.</p></main></body></html>`);
    writeFileSync(join(dir, 'js/lang.js'), "localStorage.setItem('lang.lang', 'de');\n");
    expect('--storage-allow js/lang.js does not match src="./js/lang.js"', run([join(dir, 'lang.html'), '--vici', ROOT, '--storage-allow', 'js/lang.js']), (r) => /^✓ storage$/m.test(r.out));
    expect('--storage-allow ./js/lang.js does not match src="./js/lang.js"', run([join(dir, 'lang.html'), '--vici', ROOT, '--storage-allow', './js/lang.js']), (r) => /^✓ storage$/m.test(r.out));
    // A page in a subfolder: ../vici/ is Vici's own, a link in a comment is no link, and a linked file that is
    // missing gets a line of its own.
    mkdirSync(join(dir, 'sub'), { recursive: true });
    writeFileSync(join(dir, 'sub/deep.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Deep</title>
<link rel="stylesheet" href="../vici/dist/vici.min.css"><script src="../vici/dist/vici.js" defer></script>
<!-- <script src="old.js"></script> --><script src="gone.js" defer></script></head><body><main><p>A page.</p></main></body></html>`);
    expect('a page in a subfolder reads ../vici/ or a link in a comment, or names a missing file under another check', run([join(dir, 'sub/deep.html'), '--vici', ROOT, '--website']),
      (r) => /^✗ linked files:\n {4}gone\.js: the page links it, but there is no such file$/m.test(r.out) && !/old\.js|vici\.js|vici\.min\.css/.test(r.out) && /^✓ names from Vici 1\.x$/m.test(r.out));
    // Task 22, EGM round 4. Every check reads the page without its HTML comments: markup commented out during a move
    // is no use of a name, and a byline or a guide that stands only in a comment is none (skill-4-1, mig-4-9).
    const byline = (read('starters/blank.html').match(/<p class="vc-byline"[\s\S]*?<\/p>/) || [''])[0];
    if (!byline) failures.push('check-docs: starters/blank.html has no byline for the planted runs of check-page.mjs');
    writeFileSync(join(dir, 'commented.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Commented</title></head><body><main><p>A page.</p>
<!-- <div class="vc-tile vc-bg-grid">Old markup kept for reference.</div> --></main>
<!-- ${byline} --></body></html>`);
    expect('markup in a comment counts as a use of its names, or a byline in a comment passes', run([join(dir, 'commented.html'), '--vici', ROOT, '--website']),
      (r) => /^✓ names from Vici 1\.x$/m.test(r.out) && /^✓ names Vici [\w.]+ doesn't have$/m.test(r.out) && /^✗ byline:/m.test(r.out));
    // The guide test asks for the attribute data-vc-guide itself, not a button's data-vc-guide-open, and not a guide in a comment.
    writeFileSync(join(dir, 'guideless.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Guideless</title></head><body>
<header><button type="button" class="vc-button" data-vc-guide-open="guide">How it works</button></header><main><p>A page.</p></main>
<!-- <dialog class="vc-dialog vc-guide" id="guide" data-vc-guide><h2>How the prototype works</h2></dialog> -->
${byline}</body></html>`);
    expect('a guide only in a comment, or a button that opens one, counts as a guide', run([join(dir, 'guideless.html'), '--vici', ROOT]),
      (r) => /^✗ How it works guide:\n(?: {4}.*\n)*? {4}the page has no How it works guide \(data-vc-guide\)/m.test(r.out));
    // A class a template builds (`vc-icon--${icon}`, 'vc-tag--' + status) is no whole name: no check names it (mig-4-1).
    writeFileSync(join(dir, 'tpl.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Template</title>
<script type="module" src="tpl.js"></script></head><body><main><p>A page.</p></main></body></html>`);
    writeFileSync(join(dir, 'tpl.js'), "const icon = 'check'; const status = 'success';\n"
      + "document.querySelector('main').insertAdjacentHTML('beforeend', `<span class=\"vc-icon vc-icon--${icon}\"></span>`\n"
      + "  + '<span class=\"vc-tag vc-tag--' + status + '\">Done</span>');\n");
    expect('a class a template builds is reported as a name this Vici lacks', run([join(dir, 'tpl.html'), '--vici', ROOT, '--website']),
      (r) => /^✓ names Vici [\w.]+ doesn't have$/m.test(r.out) && !/\$\{|vc-tag--'/.test(r.out));
    // One page at a time, known options only, and a file, not a folder: anything else stops with status 2 (skill-4-11).
    expect('an unknown option does not stop with status 2', run([page, '--vici', ROOT, '--websites']), (r) => r.status === 2 && /--websites/.test(r.err));
    expect('--website with a value does not stop with status 2', run([page, '--vici', ROOT, '--website=yes']), (r) => r.status === 2 && /--website/.test(r.err));
    expect('a second page does not stop with status 2', run([page, join(dir, 'names.html'), '--vici', ROOT]), (r) => r.status === 2 && /one page/i.test(r.err));
    expect('a folder given as the page does not stop with status 2', run([dir, '--vici', ROOT]), (r) => r.status === 2 && /folder/i.test(r.err));
    // An import in a comment is no import, and an import() with a backquoted path is followed (skill-4-12).
    writeFileSync(join(dir, 'cmt.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Comments</title>
<script type="module" src="js/cmt.js"></script></head><body><main><p>A page.</p></main></body></html>`);
    writeFileSync(join(dir, 'js/cmt.js'), "// import './gone.js';\n/* import { old } from './old.js'; */\nconst quote = /'/g;\n"
      + "export const lazy = () => import(`./lazy.js`);\nexport const url = 'https://example.org/a.js'; // import './later.js';\n");
    writeFileSync(join(dir, 'js/lazy.js'), "document.body.classList.add('vc-honeycomb');\n");
    expect('an import in a comment is followed, or a backquoted import() is not', run([join(dir, 'cmt.html'), '--vici', ROOT, '--website']),
      (r) => /^✓ linked files$/m.test(r.out) && /^ {4}js\/lazy\.js: uses \.vc-honeycomb from 1\.x/m.test(r.out));
    // A file the page links in Vici's own folder is not read, but one that isn't there is named, as a 1.x font a page
    // still preloads is (mig-4-7).
    writeFileSync(join(dir, 'vicifiles.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Vici files</title>
<link rel="preload" href="vici/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="vici/dist/vici.min.css"><script src="vici/dist/vici.js" defer></script></head><body><main><p>A page.</p></main></body></html>`);
    expect('a missing file in vici/ goes unnamed, or a file there is read', run([join(dir, 'vicifiles.html'), '--vici', ROOT, '--website']),
      (r) => /^✗ linked files:\n {4}vici\/assets\/fonts\/inter-latin\.woff2: the page links it, but/m.test(r.out) && !/vici\.min\.css|vici\.js/.test(r.out) && /^✓ names from Vici 1\.x$/m.test(r.out));
    // Task 22, EGM round 5. Comments count for nothing in the page's own code either: a name in a stylesheet's or a
    // script's comment, block or line, inline or in a linked file, is no use of it (skill-5-10, mig-5-8).
    writeFileSync(join(dir, 'quietcode.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Quiet code</title>
<link rel="stylesheet" href="quietcode.css"><script src="quietcode.js" defer></script>
<style>/* .vc-hex { clip-path: none; } */ .note { color: var(--vc-text); }</style>
<script>// document.body.classList.add('vc-honeycomb');
/* el.style.color = 'var(--vc-coral-500)'; */</script></head><body><main><p>A page.</p></main></body></html>`);
    writeFileSync(join(dir, 'quietcode.css'), '/* .vc-tile { color: var(--vc-coral-500); } */\n.ok { color: var(--vc-text); }\n');
    writeFileSync(join(dir, 'quietcode.js'), "// document.body.classList.add('vc-tile');\n/* el.style.setProperty('--vc-grid-span', '2'); */\nconst ok = 1; // vc-stat__vlaue\n");
    expect('a name in a comment of the page\'s own code counts as a use', run([join(dir, 'quietcode.html'), '--vici', ROOT, '--website']),
      (r) => /^✓ names from Vici 1\.x$/m.test(r.out) && /^✓ names Vici [\w.]+ doesn't have$/m.test(r.out));
    // A whole name in the page's own script code is a name too: a class it adds or looks for and a custom property it
    // sets that this Vici lacks are named, while a name the script finishes as it runs, a sprite id and Vici's
    // storage key are not (skill-5-7, mig-5-17).
    writeFileSync(join(dir, 'scriptnames.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Script names</title>
<script src="scriptnames.js" defer></script></head><body><main><p>A page.</p></main></body></html>`);
    writeFileSync(join(dir, 'scriptnames.js'), "const tone = 'info'; const icon = 'check'; const box = document.querySelector('.vc-card');\n"
      + "box.classList.add('vc-stat__vlaue');\nbox.style.setProperty('--vc-grid-span', '2');\n"
      + "box.className = 'vc-tag vc-tag--' + tone;\nbox.innerHTML = `<span class=\"vc-icon vc-icon--${icon}\"></span>`;\n"
      + "const kept = localStorage.getItem('vc-theme'); const sprite = 'vici/dist/vici-icons.svg#vc-check';\n");
    expect('a whole name in a script that this Vici lacks goes unnamed, or a name the script finishes is named', run([join(dir, 'scriptnames.html'), '--vici', ROOT, '--website']),
      (r) => /^ {4}scriptnames\.js: uses \.vc-stat__vlaue, which this Vici doesn't have$/m.test(r.out)
        && /^ {4}scriptnames\.js: uses --vc-grid-span, which this Vici doesn't have$/m.test(r.out)
        && !/vc-tag--|vc-icon--|vc-theme|\.vc-check|\.vc-card\b/.test(r.out));
    // The page's own copy of Vici and the clone are one release: a page whose vici/dist/tokens.json names another
    // version would be held to rules that aren't its own, so the check says so and fails (skill-5-20).
    mkdirSync(join(dir, 'rel/vici/dist'), { recursive: true });
    writeFileSync(join(dir, 'rel/page.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Release</title>
<link rel="stylesheet" href="vici/dist/vici.min.css"></head><body><main><p>A page.</p></main></body></html>`);
    writeFileSync(join(dir, 'rel/vici/dist/vici.min.css'), '');
    writeFileSync(join(dir, 'rel/vici/dist/tokens.json'), '{ "version": "1.0.0" }');
    const cloneVersion = JSON.parse(read('package.json')).version;
    const v = cloneVersion.replace(/\./g, '\\.');
    expect('a page whose vici/ is another release than the clone passes', run([join(dir, 'rel/page.html'), '--vici', ROOT, '--website']),
      (r) => r.status === 1 && new RegExp(`^✗ Vici release:\\n {4}the page's vici/ is Vici 1\\.0\\.0 \\(vici/dist/tokens\\.json\\), the clone is ${v}`, 'm').test(r.out));
    writeFileSync(join(dir, 'rel/vici/dist/tokens.json'), JSON.stringify({ version: cloneVersion }));
    expect('a page whose vici/ is the clone\'s release is held to another', run([join(dir, 'rel/page.html'), '--vici', ROOT, '--website']),
      (r) => new RegExp(`^✓ Vici release ${v}$`, 'm').test(r.out));
    // A page is an HTML file: anything else stops with status 2 instead of being read as a script (skill-5-21).
    writeFileSync(join(dir, 'notes.txt'), 'localStorage is never used here.\n');
    expect('a page that is no HTML file does not stop with status 2', run([join(dir, 'notes.txt'), '--vici', ROOT]), (r) => r.status === 2 && /HTML/.test(r.err));
    // Task 22, EGM round 6. What a page's script writes while it runs is no markup: a template in an inline script
    // is read by none of the checks that read markup, so its part's check doesn't run on it and its title on a list
    // item fails no writing rule (skill-6-2). The names checks still read the script.
    writeFileSync(join(dir, 'templates.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Templates</title></head><body><main><p>A page.</p><div id="areas"></div></main>
<script>const areas = [{ status: 'watch', name: 'Cost', source: 'ai' }];
document.getElementById('areas').innerHTML = areas.map((area) => \`<div class="vc-framework"><section class="vc-framework__area" data-status="\${area.status}" data-source="\${area.source}"><li class="vc-item" title="\${area.name}">\${area.name}</li></section></div>\`).join('');
document.body.classList.add('vc-tile');</script></body></html>`);
    expect('a template in an inline script is read as markup by the part and writing checks, or its names go unread', run([join(dir, 'templates.html'), '--vici', ROOT, '--website']),
      (r) => !/framework view/.test(r.out) && /^✓ writing$/m.test(r.out) && /^ {4}uses \.vc-tile from 1\.x/m.test(r.out));
    // A regular expression after return, typeof or another keyword is read as one, as the storage check reads it, so
    // a quote inside it opens no string and a name in the comment after it counts for nothing (skill-6-20).
    writeFileSync(join(dir, 'keyword.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Keyword</title>
<script src="keyword.js" defer></script></head><body><main><p>A page.</p></main></body></html>`);
    writeFileSync(join(dir, 'keyword.js'), "function quoted(s) { return /'/.test(s); }\n// document.body.classList.add('vc-tile');\nconst kind = typeof /\"/;\n");
    expect('a name in a comment after a regular expression that follows return counts as a use', run([join(dir, 'keyword.html'), '--vici', ROOT, '--website']),
      (r) => /^✓ names from Vici 1\.x$/m.test(r.out) && /^✓ names Vici [\w.]+ doesn't have$/m.test(r.out));
    // A link that leads to a folder is named under linked files, and the run still ends on its count (skill-5-24, skill-6-19).
    mkdirSync(join(dir, 'styles'), { recursive: true });
    writeFileSync(join(dir, 'folderlink.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Folder link</title>
<link rel="stylesheet" href="styles/"></head><body><main><p>A page.</p></main></body></html>`);
    expect('a link to a folder stops the script, or goes unnamed', run([join(dir, 'folderlink.html'), '--vici', ROOT, '--website']),
      (r) => r.status === 1 && !r.err && /^✗ linked files:\n {4}styles: the page links it, but it is a folder$/m.test(r.out) && /check\(s\) failed$/.test(r.out.trim()));
  } finally { rmSync(dir, { recursive: true, force: true }); }
}

// Links and anchors.
let links = 0;
for (const page of pages) {
  // code samples and comments mention example URLs that are not meant to resolve
  const html = read(page).replace(/<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>|<!--[\s\S]*?-->/g, '');
  for (const m of html.matchAll(/\s(href|src)="([^"]+)"/g)) {
    const url = m[2];
    if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(url) || url === '#') continue;
    links++;
    const [withQuery, hash] = url.split('#');
    const path = withQuery.split('?')[0];
    const target = path ? posix.normalize(posix.join(posix.dirname(page), path)) : page;
    if (moves[target]) { failures.push(`${page}: links to ${url}, an address that moved; link to ${moves[target].to}`); continue; }
    if (path && !existsSync(join(ROOT, target))) { failures.push(`${page}: broken link ${url}`); continue; }
    if (hash && target.endsWith('.html')) {
      const ids = idsOf.get(target);
      if (!ids) { failures.push(`${page}: link into a non-site page ${url}`); continue; }
      if (!ids.has(hash)) failures.push(`${page}: missing anchor ${url}`);
    }
  }
}

if (failures.length) {
  console.error(failures.map((f) => '✗ ' + f).join('\n'));
  console.error(`\n${failures.length} documentation problem(s)`);
  process.exit(1);
}
console.log(`${pages.length} pages checked: metadata, unique ids, one h1 each, ${Object.keys(REQUIRED).length} required topics present.`);
console.log(`${componentDemos} demos on the component pages lead with their code, unfolded, under the classes they use (4 planted mistakes caught first).`);
const pending = Object.entries(REBUILD_PENDING).map(([dir, task]) => `${dir} (${task})`);
console.log(`${rebuilt} pages and starters rebuilt for 2.0 use only classes and custom properties 2.0 ships (3 planted names caught first); ${pending.length ? `still to rebuild: ${pending.join(', ')}` : 'none is left to rebuild'}.`);
console.log(`The move from 1.x: the ${NAMES_1X.classes.length} classes, ${NAMES_1X.properties.length} custom properties and ${NAMES_1X.knobs.length} knobs of 1.x ship in 2.0 or have an entry in src/tokens/renamed.json; its ${migrationEntries().length} entries name only 1.x names 2.0 dropped, and replacements 2.0 ships; ${MIGRATION_GUIDE} names every one, and no page uses a 1.x name (10 planted mistakes in a record and its guide, and a page with 8 names from 1.x, caught first).`);
console.log(`${redirects.length} moved addresses keep a redirect page to their successor (3 planted mistakes caught first), and no page links to one.`);
console.log(`Search: ${indexed} entries, every address resolving, with every docs page, all ${cssClasses.length} classes and ${tokenRows.length} tokens; the A–Z index has a row for each class; the tokens page names only declared properties.`);
console.log(`${links} internal links and anchors resolve.`);
console.log(`llms.txt, the prototype brief, the project instructions, the Vici skill and DESIGN.md: ${agentLinks} addresses under ${DOCS} resolve, and every class, property, Vici call and check function they name exists; llms.txt lists every docs page and starter.`);
console.log(`The vici plugin: listed from ./${PLUGIN_DIR}, version ${pluginVersion}, one skill, no bin/; ${pluginLinks.count} links in its ${pluginMarkdown.size} Markdown files lead to a file and a section (a planted dead link and a dead section caught first); no build placeholder is left in its ${pluginTexts.size} text files (a planted {{root}} caught first); the skill and its README keep the writing rules; its check-page.mjs, in ${checkPageRuns} planted runs, lists the 1.x names in a page and its own linked stylesheet and script (a class in single quotes too) and in what they @import and import, names a class, custom property or sprite id the clone's Vici doesn't have, holds a prototype's own scripts to the storage rule unless --storage-allow names the file (a leading ./ either way), leaves ../vici/ and commented-out links unread and names a missing linked file on its own line, runs a part's check only where the page holds the part, checks a security policy written in single quotes and none in a comment, reads --vici=<path>, stops with status 2 on a missing page, a --vici without its path, an unknown option, a second page or a folder, says in a line when the clone lacks a check, reads the page without its comments (markup, a byline and a guide in one count for nothing, a button's data-vc-guide-open is no guide), leaves a class a template builds alone, follows no import in a comment but a backquoted import(), names a missing file in vici/ without reading the files there, reads no template in an inline script as markup, and takes a regular expression after return for one.`);
console.log(`Writing rules hold on every page: ${Object.keys(PLANTED).length} planted patterns caught and clean text passed first, ${BANNED.length} stock words checked.`);
console.log('DOCS OK');
