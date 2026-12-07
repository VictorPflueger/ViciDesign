// The docs of the Vici design system artifact: the README, the further sections (the docs pages as the
// build's Markdown references have them) and one card per component (its guidelines from the reference,
// its static preview from the docs' own demo, rendered on the built page). Reads the checkout only.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, posix } from 'node:path';

const PUBLISHED = 'https://victorpflueger.github.io/ViciDesign/';

export const SECTIONS = {
  'start-getting-started.md': 'docs/01-getting-started.md',
  'start-starters.md': 'docs/02-starters.md',
  'start-prototypes.md': 'docs/03-build-a-prototype.md',
  'brief.md': 'docs/04-agent-brief.md',
  'guidelines-principles.md': 'docs/05-principles.md',
  'guidelines-writing.md': 'docs/06-writing.md',
  'guidelines-colour.md': 'docs/07-colour.md',
  'guidelines-typography.md': 'docs/08-typography.md',
  'guidelines-form.md': 'docs/09-form.md',
  'guidelines-layout.md': 'docs/10-layout.md',
  'guidelines-motion.md': 'docs/11-motion.md',
  'guidelines-icons.md': 'docs/12-iconography.md',
  'guidelines-data-viz.md': 'docs/13-exhibits-and-charts.md',
  'guidelines-accessibility.md': 'docs/14-accessibility.md',
  'start-theming.md': 'docs/15-theming.md',
  'start-tokens.md': 'docs/16-tokens.md',
  'start-integrations.md': 'docs/17-integrations.md',
  'brand-logo.md': 'docs/18-logo.md',
  'brand-profile-links.md': 'docs/19-byline-and-profile-links.md',
  'components-classes.md': 'docs/20-classes-a-z.md',
  'diagram-design-vici.md': 'docs/21-diagram-profile.md',
  'start-licence.md': 'docs/22-licence.md',
};

// group, page (built), reference, and the cards it gives: [name, h2 ids with demos and guidelines, options]
const FAMILIES = [
  ['Exhibits', 'components/exhibits.html', 'components-exhibits.md', [['Claim', ['claim']], ['Highlighter', ['mark']], ['KeyFigures', ['key-figures']], ['Exhibit', ['exhibit']], ['Bars', ['bars']], ['DecisionBar', ['decision-bar']]]],
  ['Actions', 'components/actions.html', 'components-actions.md', [['Button', ['button']], ['IconButton', ['icon-button']], ['Link', ['link']], ['SegmentedControl', ['segmented-control']], ['Attention', ['attention']]]],
  ['Forms', 'components/forms.html', 'components-forms.md', [['Field', ['field']], ['TextInput', ['text-input']], ['Textarea', ['textarea']], ['Select', ['select']], ['Combobox', ['combobox']], ['Checkbox', ['checkbox']], ['Radio', ['radio']], ['Switch', ['switch']], ['Slider', ['slider']], ['Chip', ['chip']], ['Rating', ['rating']], ['DropZone', ['drop-zone']], ['Form', ['putting-it-together']]]],
  ['Content', 'components/content.html', 'components-content.md', [['Card', ['card']], ['Accordion', ['accordion']], ['List', ['list']], ['Divider', ['divider']], ['Tag', ['tag']], ['Badge', ['badge']], ['Avatar', ['avatar']], ['Timeline', ['timeline']], ['CodeBlock', ['code-block']]]],
  ['Navigation', 'components/navigation.html', 'components-navigation.md', [['Band', ['band']], ['SideNavigation', ['side-navigation']], ['Footer', ['footer']], ['Tabs', ['tabs']], ['Breadcrumb', ['breadcrumb']], ['Pagination', ['pagination']], ['Stepper', ['stepper']], ['Carousel', ['carousel']]]],
  ['Feedback', 'components/feedback.html', 'components-feedback.md', [['Alert', ['alert']], ['Callout', ['callout']], ['Toast', ['toast']], ['ProgressBar', ['progress-bar']], ['Spinner', ['spinner']], ['Skeleton', ['skeleton']], ['EmptyState', ['empty-state']]]],
  ['Overlays', 'components/overlays.html', 'components-overlays.md', [['Dialog', ['dialog'], { open: 'dialog' }], ['Drawer', ['drawer'], { open: 'dialog' }], ['LiveRunDialog', ['live-run'], { open: 'dialog' }], ['Menu', ['menu'], { open: 'popover' }], ['Popover', ['popover'], { open: 'popover' }], ['Tooltip', ['tooltip'], { open: 'tooltip' }]]],
  ['Data display', 'components/data.html', 'components-data.md', [['Table', ['table']], ['Sparkline', ['sparkline']], ['Count', ['count']], ['Legend', ['legend']], ['ChartFrame', ['chart-frame']], ['RiskMatrix', ['risk-matrix']], ['HorizonStrip', ['horizon']]]],
  ['Framework view', 'components/framework.html', 'components-framework.md', [['FrameworkView', ['areas', 'states', 'area-states'], { more: ['pointing', 'compact', 'check'] }], ['Ring', ['ring']]]],
  ['How it works guide', 'components/guide.html', 'components-guide.md', [['HowItWorksGuide', [null, 'title-pattern', 'chapters', 'copy-rules', 'content-format', 'behaviour', 'opening', 'presenting', 'key-figures', 'steps', 'check'], { open: 'dialog', intro: true }]]],
  ['Report', 'components/report.html', 'components-report.md', [['Report', ['pages'], { more: ['printing', 'file', 'content', 'check'], intro: true }]]],
  ['Brand', 'brand/profile-links.html', 'brand-profile-links.md', [['Byline', ['byline'], { first: ['every-surface'] }]]],
  ['Layout', 'guidelines/layout.html', 'guidelines-layout.md', [['Screen', ['layout-primitives'], { h3: ['Screen: a prototype on one screen'], first: ['the-screen'], readmeH3: true }], ['Layout', ['layout-primitives'], { h3: ['Stack: vertical rhythm', 'Cluster: things in a row that wrap', 'Grid: responsive columns', 'Split: side and main'], readmeH3: true }]]],
];

const PREVIEW_CSS = `body { margin: 0; }
/* The docs' demo frame, so a preview reads as it does on the Components page. */
.ds-part + .ds-part { border-top: 1px solid var(--vc-border-subtle); }
.ds-part__label { margin: 0; padding: var(--vc-space-4) var(--vc-space-6) 0; font-size: var(--vc-font-size-xs); font-weight: var(--vc-weight-semibold); line-height: 1.45; color: var(--vc-text-muted); }
.ds-demo { display: flex; flex-wrap: wrap; align-items: center; gap: var(--vc-space-4); padding: var(--vc-space-8) var(--vc-space-6); background-color: var(--vc-bg); color: var(--vc-text); }
.ds-part__label + .ds-demo { padding-top: var(--vc-space-5); }
.ds-demo--stack { flex-direction: column; align-items: stretch; }
.ds-demo--start { align-items: flex-start; }
.ds-demo--center { justify-content: center; }
.ds-demo--block { display: block; }
.ds-demo--roomy { padding-block: calc(var(--vc-space-8) * 2); }
.ds-demo--flush { padding: 0; display: block; }
.ds-demo--narrow > * { max-width: 26rem; }`;

const STATIC_CSS = {
  dialog: `/* Static rendering: each dialog is drawn open in the page, where a script would open it on top. */
dialog.ds-static { position: relative; inset: auto; margin: var(--vc-space-6) auto 0; max-height: none; animation: none; }
dialog.ds-static.vc-dialog--drawer { height: auto; margin-inline: auto 0; }
.ds-demo > dialog.ds-static { flex-basis: 100%; }`,
  popover: `/* Static rendering: the popover is drawn open under its trigger, where the browser would lift it into the top layer. */
.ds-static { position: relative; animation: none; }
.ds-demo > .ds-static { flex-basis: 100%; max-width: 22rem; margin-inline: auto; }`,
  tooltip: `/* Static rendering: the tooltip is shown, as on hover or keyboard focus. */
.vc-tooltip.ds-shown { opacity: 1; visibility: visible; translate: -50% 0; transition: none; }`,
};
const DOC_CSS = {
  'doc-span-grid': `.doc-span-grid { --vc-grid-gap: var(--vc-space-2); }
.doc-span-grid > * { padding: var(--vc-space-2); background: var(--vc-bg-subtle); border: 1px solid var(--vc-border-subtle); font-variant-numeric: tabular-nums; text-align: center; }`,
  'doc-turn': `.doc-turn { display: grid; gap: var(--vc-space-4); }
.doc-turn__actions { display: flex; flex-wrap: wrap; gap: var(--vc-space-3); margin: 0; }`,
};

export async function buildDocs({ repo, OUT, write, report, tokens, uploads, refLabel }) {
  const R = (p) => readFileSync(join(repo, p), 'utf8');
  const REF = (f) => R(`integrations/claude/skills/vici/references/${f}`).replace(/^<!-- Written by scripts\/build\.mjs[^\n]*-->\n\n?/, '');
  const demos = JSON.parse(readFileSync('demos.json', 'utf8'));
  report.unlinked = [];
  const uploadKey = new Set(uploads.map((u) => `${u.group}/${u.name}`));
  const assetFor = (kind, rest) => {
    const key = kind === 'brand' ? `Portrait/${rest}` : kind === 'marks' ? `Marks/${rest}` : rest.startsWith('monogram/') ? `Monograms/${rest.slice(9)}` : `Logos/${rest}`;
    return uploadKey.has(key) ? `{{asset:${key}}}` : null;
  };

  // ---------------------------------------------------------------- the cards and where each anchor lives
  const cards = [];
  for (const [group, page, ref, list] of FAMILIES) for (const [name, h2, opts = {}] of list) cards.push({ name, group, page, ref, h2, opts });
  const pageOfRef = Object.fromEntries(FAMILIES.map(([, page, ref]) => [ref, page]));
  const anchorCard = new Map(); // `${page}#${id}` → card
  for (const [, page] of FAMILIES) {
    const heads = demos[page].heads;
    let h2 = null;
    const builtHtml = R(page);
    for (const h of heads) {
      if (h.level === 2) h2 = h.id;
      const card = cards.find((c) => c.page === page && (c.h2.includes(h2) || c.opts.more?.includes(h2) || c.opts.first?.includes(h2)))
        || (page === 'guidelines/layout.html' && h.level === 3 ? cards.find((c) => c.page === page && c.opts.h3?.includes(h.text)) : null);
      if (card && h.id) anchorCard.set(`${page}#${h.id}`, card);
    }
    // ids that are not headings: the card of the nearest h2 before them
    for (const m of builtHtml.matchAll(/\sid="([^"]+)"/g)) {
      const key = `${page}#${m[1]}`;
      if (anchorCard.has(key)) continue;
      const before = builtHtml.slice(0, m.index);
      const lastH2 = [...before.matchAll(/<h2[^>]*\sid="([^"]+)"/g)].pop()?.[1];
      const card = cards.find((c) => c.page === page && (c.h2.includes(lastH2) || c.opts.more?.includes(lastH2) || c.opts.first?.includes(lastH2)));
      if (card) anchorCard.set(key, card);
    }
  }
  const cardPath = (c) => `components/${c.name}/README.md`;
  const cardFor = (ref, hash) => {
    const page = pageOfRef[ref];
    const c = (hash && anchorCard.get(`${page}#${hash}`)) || cards.find((x) => x.page === page);
    return c ? cardPath(c) : null;
  };

  // ---------------------------------------------------------------- links
  const rel = (from, to) => {
    const [p, h] = to.split('#');
    const r = posix.relative(posix.dirname(from), p) || posix.basename(p);
    return h ? `${r}#${h}` : r;
  };
  function rewrite(md, from, ownRef) {
    return md.replace(/(!?)\[((?:[^\]\\]|\\.)*)\]\(([^)\s]+)\)/g, (all, bang, text, url) => {
      if (/^https?:/.test(url)) {
        const m = url.match(/^https:\/\/victorpflueger\.github\.io\/ViciDesign\/assets\/(logo|brand|marks)\/(.+)$/);
        const a = m && assetFor(m[1], m[2]);
        return a ? `${bang}[${text}](${a})` : all;
      }
      if (/^mailto:/.test(url)) return all;
      const [path, hash] = url.split('#');
      if (!path) { // an anchor on the same page
        if (ownRef && pageOfRef[ownRef] && from.startsWith('components/')) { const t = cardFor(ownRef, hash); return t ? `${bang}[${text}](${rel(from, t)})` : text; }
        return all;
      }
      let target = null;
      if (Object.values(SECTIONS).includes(path) || /^components\/\w+\/README\.md$/.test(path)) target = path + (hash ? `#${hash}` : '');
      else if (SECTIONS[path]) target = SECTIONS[path] + (hash ? `#${hash}` : '');
      else if (pageOfRef[path]) target = cardFor(path, hash);
      else if (path === 'design.md' || path === 'index.md') target = 'README.md';
      else if (/^starter-\w+\.html$/.test(path)) return `${bang}[${text}](${PUBLISHED}starters/${path.slice(8)})`;
      if (!target) { report.unlinked.push(`${from}: ${url}`); return bang ? all : text; }
      return `${bang}[${text}](${rel(from, target)})`;
    });
  }

  // ---------------------------------------------------------------- sections
  for (const [ref, path] of Object.entries(SECTIONS)) {
    let md = REF(ref);
    if (ref === 'diagram-design-vici.md') md = md.replace(/^# Style Guide$/m, '# Diagram profile');
    write(path, rewrite(md, path, ref));
  }

  // ---------------------------------------------------------------- component guidelines
  const sectionOf = (md, heading) => {
    const lines = md.split('\n');
    const start = lines.findIndex((l) => l.trim() === `## ${heading}`);
    if (start < 0) throw new Error(`no "## ${heading}" in the reference`);
    let end = lines.length;
    for (let i = start + 1; i < lines.length; i++) if (/^#{1,2} /.test(lines[i]) && !inFence(lines, i)) { end = i; break; }
    return lines.slice(start + 1, end).join('\n').replace(/\n*<a id="[^"]+"><\/a>\s*$/, '').trim();
  };
  const subOf = (md, heading) => { // a ### block
    const lines = md.split('\n');
    const start = lines.findIndex((l) => l.trim() === `### ${heading}`);
    if (start < 0) throw new Error(`no "### ${heading}" in the reference`);
    let end = lines.length;
    for (let i = start + 1; i < lines.length; i++) if (/^#{1,3} /.test(lines[i]) && !inFence(lines, i)) { end = i; break; }
    return lines.slice(start + 1, end).join('\n').trim();
  };
  const introOf = (md) => {
    const lines = md.split('\n');
    const first = lines.findIndex((l) => /^## /.test(l));
    return lines.slice(lines.findIndex((l) => /^# /.test(l)) + 1, first).join('\n').replace(/^On this page:.*$/m, '').trim();
  };
  const demote = (s) => s.replace(/^(#{3,5}) /gm, (m, h) => `${h.slice(1)} `);
  const headText = (page, id) => demos[page].heads.find((h) => h.id === id)?.text;

  for (const c of cards) {
    const md = REF(c.ref);
    let body = '';
    if (c.opts.readmeH3) {
      const firsts = (c.opts.first || []).map((id) => sectionOf(md, headText(c.page, id)));
      const subs = c.opts.h3.map((h) => (c.opts.h3.length > 1 ? `## ${h}\n\n` : '') + subOf(md, h));
      body = [...firsts, ...subs].join('\n\n');
      if (c.name === 'Layout') body = `The four layout primitives place what a page holds: a stack for vertical rhythm, a cluster for things in a row that wrap, a grid for responsive columns and a split for a side and a main part.\n\n${body}`;
    } else {
      const ids = [...(c.opts.first || []), ...c.h2.filter(Boolean), ...(c.opts.more || [])];
      const parts = [];
      if (c.opts.intro) parts.push(introOf(md));
      for (const id of ids) {
        const text = headText(c.page, id);
        if (!text) throw new Error(`${c.name}: no heading ${id} on ${c.page}`);
        const s = sectionOf(md, text);
        parts.push(ids.length > 1 || c.opts.intro ? `## ${text}\n\n${s}` : demote(s));
      }
      body = parts.join('\n\n');
    }
    const readme = rewrite(`# ${c.name}\n\n${body.trim()}\n`.replace(/\n{3,}/g, '\n\n'), cardPath(c), c.ref);
    write(cardPath(c), readme);
    tokens.meta.components[c.name] = `src/docs/pages/${c.page}#${c.h2.find(Boolean) || ''}`.replace(/#$/, '');
  }

  // ---------------------------------------------------------------- component previews
  const fixHtml = (html) => html
    .replace(/(src|href)="((?:\.\.\/)*)assets\/(logo|brand|marks)\/([^"]+)"/g, (all, attr, up, kind, rest) => { const a = assetFor(kind, rest); return a ? `${attr}="${a}"` : all; })
    .replace(/href="(?!https?:|mailto:|#|\{\{)[^"]*"/g, 'href="#"');
  for (const c of cards) {
    const list = demos[c.page].demos.filter((d) => {
      if (c.opts.h3) return d.h2?.id === 'layout-primitives' && c.opts.h3.includes(d.h3?.text);
      return c.h2.includes(d.h2 ? d.h2.id : null);
    });
    if (!list.length) throw new Error(`${c.name}: no demos`);
    const css = [PREVIEW_CSS];
    if (c.opts.open) css.push(STATIC_CSS[c.opts.open]);
    for (const [cls, rule] of Object.entries(DOC_CSS)) if (list.some((d) => d.html.includes(cls))) css.push(rule);
    let prev = null;
    const parts = list.map((d, i) => {
      const source = { dialog: d.dialogOpen, popover: d.popoverOpen, tooltip: d.tooltipShown }[c.opts.open] || d.html;
      const html = fixHtml(source.trim());
      const label = d.h3?.text || (i > 0 && d.h2 && d.h2.id !== list[0].h2?.id ? d.h2.text : null);
      const labelHtml = label && label !== prev && list.length > 1 ? `<p class="ds-part__label">${label}</p>\n` : '';
      prev = label || prev;
      const opts = d.options.filter((o) => o !== 'code-first' && o !== 'plain');
      return `<section class="ds-part">\n${labelHtml}<div class="${['ds-demo', ...opts.map((o) => `ds-demo--${o}`)].join(' ')}">\n${html}\n</div>\n</section>`;
    });
    const lang = /lang="de"/.test(list.map((d) => d.html).join('')) ? 'en-GB' : 'en-GB';
    const doc = `<!-- @dsCard group="${c.group}" height=120 -->
<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<title>${c.name}</title>
<style>
${css.join('\n')}
</style>
</head>
<body>
<!-- A static rendering of the docs' own example (${c.page}); with vici.js on a page, it behaves as the docs describe. -->
${parts.join('\n')}
</body>
</html>
`;
    write(`components/${c.name}/preview.html`, doc);
  }

  // ---------------------------------------------------------------- the cover, written last from what is built
  write('components/Cover/preview.html', readFileSync('src/cover.html', 'utf8'));

  // ---------------------------------------------------------------- the README
  const readme = readFileSync('src/README.md', 'utf8').replace('{{ref}}', refLabel);
  write('README.md', rewrite(readme, 'README.md', null));
  write('tokens.json', JSON.stringify(tokens, null, 2) + '\n');
  writeFileSync('out/cards.json', JSON.stringify(cards.map((c) => ({ name: c.name, group: c.group, page: c.page })), null, 1));
  report.counts.cards = cards.length;
  report.counts.sections = Object.keys(SECTIONS).length;
}

function inFence(lines, i) {
  let n = 0;
  for (let j = 0; j < i; j++) if (/^```/.test(lines[j])) n++;
  return n % 2 === 1;
}
