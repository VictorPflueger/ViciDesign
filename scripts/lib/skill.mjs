// The vici plugin: a Claude plugin in this repository with one skill, so every Claude session can build with Vici
// (Plan, Task 20). The build writes all of it, so none of it can drift from the system it teaches (G32):
//   .claude-plugin/marketplace.json             the marketplace, listing the plugin from ./integrations/claude
//   integrations/claude/.claude-plugin/plugin.json, README.md, LICENSE
//   integrations/claude/skills/vici/SKILL.md     from src/skill/SKILL.md, with the version and the addresses filled in
//   integrations/claude/skills/vici/scripts/     from src/skill/scripts/, as they are
//   integrations/claude/skills/vici/references/  every docs page as Markdown, the agent brief, the five starters as a
//                                                page copies them, DESIGN.md and the diagram-design profile
// check-docs holds the plugin to its shape and every link in it to a file and a section (pluginProblems,
// markdownLinkProblems).
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, posix } from 'node:path';

export const MARKETPLACE = '.claude-plugin/marketplace.json';
// Copies kept word for word, so they can be restored where they came from: their links lead from that place.
/** The diagram-design profile is copied word for word; DESIGN.md is copied with its links leading into the references. */
export const VERBATIM = ['diagram-design-vici.md'];
export const PLUGIN_DIR = 'integrations/claude';
export const SKILL_DIR = `${PLUGIN_DIR}/skills/vici`;
const REFS = `${SKILL_DIR}/references`;
const SOURCE_DIR = 'src/skill';

const PLUGIN = {
  name: 'vici',
  marketplace: 'vicidesign',
  description: "Vici, Victor Pflüger's design system: build prototypes, demos, challenges, showcases and websites with its stylesheet, tokens, components, byline and How it works guide.",
  keywords: ['design-system', 'vici', 'prototypes', 'html', 'css', 'tokens'],
};

// ------------------------------------------------------------------ HTML to Markdown
// The docs' pages are a small, well-formed subset of HTML. This reads them into a tree and writes the Markdown an agent
// reads: headings, paragraphs, lists, tables, code, links and emphasis. Controls, icons and decorative graphics carry
// no words for a reader and are left out; a demo arrives as <pre data-demo> and leaves as an HTML code block.

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const AUTO_CLOSE = { li: ['li'], dt: ['dt', 'dd'], dd: ['dt', 'dd'], tr: ['tr', 'td', 'th'], td: ['td', 'th'], th: ['td', 'th'], option: ['option'] };
const BLOCK = new Set(['address', 'article', 'aside', 'blockquote', 'caption', 'details', 'dialog', 'div', 'dl', 'dd', 'dt', 'fieldset', 'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'legend', 'li', 'main', 'menu', 'nav', 'ol', 'output', 'p', 'pre', 'search', 'section', 'summary', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'tr', 'ul']);
const SILENT = new Set(['button', 'datalist', 'input', 'option', 'script', 'select', 'style', 'svg', 'template', 'textarea']);
const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', rarr: '→', larr: '←', uarr: '↑', darr: '↓', times: '×', middot: '·', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', shy: '', thinsp: ' ', euro: '€', minus: '−', deg: '°' };

const decode = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, e) => {
  if (e[0] === '#') return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
  return e in ENTITIES ? ENTITIES[e] : all;
});

function attrsOf(text) {
  const out = {};
  for (const m of text.matchAll(/([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) out[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? '');
  return out;
}

/** HTML as a tree of { tag, attrs, children } and { text } nodes; text keeps its entities until it is written out. */
export function parseHtml(html) {
  const root = { tag: '#root', attrs: {}, children: [] };
  const stack = [root];
  const re = /<!--[\s\S]*?-->|<\/([a-zA-Z][\w:-]*)\s*>|<([a-zA-Z][\w:-]*)((?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>|([^<]+|<)/g;
  for (const m of html.matchAll(re)) {
    if (m[0].startsWith('<!--')) continue;
    if (m[1]) {
      const at = stack.map((n) => n.tag).lastIndexOf(m[1].toLowerCase());
      if (at > 0) stack.length = at;
      continue;
    }
    if (m[2]) {
      const tag = m[2].toLowerCase();
      while (AUTO_CLOSE[tag] && AUTO_CLOSE[tag].includes(stack.at(-1).tag)) stack.pop();
      const node = { tag, attrs: attrsOf(m[3]), children: [] };
      stack.at(-1).children.push(node);
      if (!m[4] && !VOID.has(tag)) stack.push(node);
      continue;
    }
    stack.at(-1).children.push({ text: m[5] });
  }
  return root;
}

const classOf = (n) => ` ${n.attrs?.class || ''} `;
const hasClass = (n, c) => classOf(n).includes(` ${c} `);
const isSilent = (n) => SILENT.has(n.tag) || 'hidden' in n.attrs || n.attrs['aria-hidden'] === 'true' || hasClass(n, 'vc-visually-hidden');
const textContent = (n) => (n.text !== undefined ? decode(n.text) : n.children.map(textContent).join(''));
const squash = (s) => s.replace(/[ \t\n\r\f]+/g, ' ');

/** A heading's address as GitHub and most Markdown readers make it from its words. */
export function headingSlug(text) {
  return text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
}

function guessLanguage(code) {
  if (/^\s*</.test(code)) return 'html';
  if (/^\s*(git|mkdir|cp|cd|npm|npx|node|sed|python3?|pip)\s/m.test(code)) return 'sh';
  if (/^\s*\[[\w.-]+\]\s*$/m.test(code)) return 'toml';
  if (/^\s*(from|import) [\w.]+ import\b|^\s*def \w+\(/m.test(code)) return 'python';
  if (/(^|\n)\s*(const|let|var|import|export|function)\b|\bVici\.\w+\(|\bdocument\.\w+/.test(code)) return 'js';
  if (/^\s*(@[\w-]+|[.:#\w[\]*-][^{]*)\{[\s\S]*:[\s\S]*\}/m.test(code)) return 'css';
  return '';
}

/**
 * The Markdown of an HTML fragment. `link(href)` maps an address (null keeps the words alone), `asset(src)` an image's
 * source, and `anchors` names the ids that links reach: each gets an <a id> before its block, unless it is a heading
 * whose words already make that address.
 */
export function htmlMarkdown(html, { link = (h) => h, asset = (s) => s, anchors = new Set() } = {}) {
  const anchorFor = (n, slugText) => {
    const id = n.attrs?.id;
    if (!id || !anchors.has(id) || (slugText !== undefined && headingSlug(slugText) === id)) return '';
    return `<a id="${id}"></a>\n`;
  };

  function inline(n) {
    if (n.text !== undefined) return squash(decode(n.text));
    if (isSilent(n)) return '';
    const inner = () => n.children.map(inline).join('');
    const wrap = (mark, s) => {
      const t = s.trim();
      if (!t) return s;
      return `${s.match(/^ */)[0]}${mark}${t}${mark}${s.match(/ *$/)[0]}`;
    };
    switch (n.tag) {
      case 'br': return '\n';
      case 'img': {
        const src = n.attrs.src ? asset(n.attrs.src) : '';
        return n.attrs.alt && src ? `![${n.attrs.alt}](${src})` : '';
      }
      case 'code': case 'kbd': case 'samp': {
        const t = squash(textContent(n)).trim();
        if (!t) return '';
        return t.includes('`') ? `\`\` ${t} \`\`` : `\`${t}\``;
      }
      case 'strong': case 'b': return wrap('**', inner());
      case 'em': case 'i': case 'cite': case 'dfn': return wrap('*', inner());
      case 's': case 'del': return wrap('~~', inner());
      case 'a': {
        const words = inner().trim() || n.attrs['aria-label'] || '';
        const href = n.attrs.href ? link(n.attrs.href) : null;
        return href && words ? `[${words}](${href})` : words;
      }
      case 'span': return hasClass(n, 'vc-exhibit__no') ? `${inner().trim()}:` : inner();
      default: return BLOCK.has(n.tag) ? ` ${blocks(n).join(' ')} ` : inner();
    }
  }

  const cleanInline = (s) => s.replace(/ *\n */g, '\n').replace(/ {2,}/g, ' ').trim();

  function list(n) {
    let i = Number(n.attrs.start || 1);
    const items = [];
    for (const li of n.children.filter((c) => c.tag === 'li')) {
      const marker = n.tag === 'ol' ? `${i++}.` : '-';
      const inner = blocks(li, { inList: true });
      if (!inner.length) continue;
      const pad = ' '.repeat(marker.length + 1);
      items.push(`${anchorFor(li)}${marker} ${inner.join('\n\n').split('\n').map((l, j) => (j && l ? pad + l : l)).join('\n')}`);
    }
    return items.length ? [items.join('\n')] : [];
  }

  function table(n) {
    let caption = '';
    let headRow = null;
    const rows = [];
    const walk = (x, inHead) => {
      for (const c of x.children || []) {
        if (c.tag === 'caption') caption = cleanInline(c.children.map(inline).join(''));
        else if (c.tag === 'tr') { if (inHead && !headRow) headRow = c; else rows.push(c); }
        else if (['thead', 'tbody', 'tfoot'].includes(c.tag)) walk(c, c.tag === 'thead');
      }
    };
    walk(n, false);
    const cells = (tr) => tr.children.filter((c) => c.tag === 'td' || c.tag === 'th')
      .map((c) => blocks(c, { inCell: true }).join(' ').replace(/\n+/g, ' ').replace(/\|/g, '\\|').trim());
    if (!headRow && rows.length && rows[0].children.filter((c) => c.tag === 'td' || c.tag === 'th').every((c) => c.tag === 'th')) headRow = rows.shift();
    let head = headRow ? cells(headRow) : (rows.length ? cells(rows.shift()) : []);
    let body = rows.map(cells);
    // A column with no words in any row, such as one of copy buttons, goes.
    const columns = Math.max(head.length, ...body.map((r) => r.length));
    const kept = [...Array(columns).keys()].filter((i) => [head, ...body].some((r) => (r[i] || '').trim()));
    head = kept.map((i) => head[i] || '');
    body = body.map((r) => kept.map((i) => r[i] || ''));
    const width = kept.length;
    if (!width) return [];
    const pad = (r) => [...r, ...Array(width - r.length).fill('')];
    const out = [`| ${pad(head).join(' | ')} |`, `|${' --- |'.repeat(width)}`, ...body.map((r) => `| ${pad(r).join(' | ')} |`)];
    return [caption && `**${caption}**`, `${anchorFor(n)}${out.join('\n')}`].filter(Boolean);
  }

  function block(n, ctx) {
    if (isSilent(n)) return [];
    const level = n.tag.match(/^h([1-6])$/)?.[1];
    if (level) {
      const t = cleanInline(n.children.map(inline).join(''));
      if (!t) return [];
      return [ctx.inList || ctx.inCell ? `**${t}**` : `${anchorFor(n, t)}${'#'.repeat(Number(level))} ${t}`];
    }
    switch (n.tag) {
      case 'p': case 'figcaption': case 'summary': case 'legend': case 'caption': case 'dt': {
        const t = cleanInline(n.children.map(inline).join(''));
        if (!t) return [];
        const bold = ['figcaption', 'summary', 'legend', 'caption'].includes(n.tag) && !ctx.inCell;
        return [`${anchorFor(n)}${bold ? `**${t}**` : t}`];
      }
      case 'ul': case 'ol': case 'menu': return list(n);
      case 'table': return table(n);
      case 'pre': {
        const code = textContent(n).replace(/^\n/, '').replace(/\s+$/, '');
        if (!code) return [];
        const fence = code.includes('```') ? '~~~~' : '```';
        const lang = 'data-demo' in n.attrs ? 'html' : guessLanguage(code);
        return [`${anchorFor(n)}${fence}${lang}\n${code}\n${fence}`];
      }
      case 'hr': return ['---'];
      case 'blockquote': return [blocks(n, ctx).join('\n\n').split('\n').map((l) => `> ${l}`.trimEnd()).join('\n')];
      case 'dl': {
        const out = [];
        for (const c of n.children.filter((x) => x.tag === 'dt' || x.tag === 'dd')) {
          const t = cleanInline(c.children.map(inline).join(''));
          if (!t) continue;
          if (c.tag === 'dt') out.push(`- ${t}`);
          else if (out.length) out[out.length - 1] += `: ${t}`;
          else out.push(`- ${t}`);
        }
        return out.length ? [out.join('\n')] : [];
      }
      default: {
        const inner = blocks(n, ctx);
        const a = anchorFor(n);
        if (a && inner.length) inner[0] = a + inner[0];
        return inner;
      }
    }
  }

  function blocks(node, ctx = {}) {
    const out = [];
    let words = [];
    const flush = () => { const t = cleanInline(words.join('')); if (t) out.push(t); words = []; };
    for (const child of node.children) {
      if (child.text === undefined && BLOCK.has(child.tag)) { flush(); out.push(...block(child, ctx)); }
      else words.push(inline(child));
    }
    flush();
    return out;
  }

  return blocks(parseHtml(html)).join('\n\n');
}

// ------------------------------------------------------------------ the plugin's files
/** A page's body with the docs' own furniture put into words: what a button or a strip shows on the site, the
 *  reference says in text, and what only works on the site (copying, jumping between letters) goes. */
function skillHtml(html) {
  return html
    // The Build a prototype page shows the brief in full; the skill keeps it once, in brief.md.
    .replace(/<div class="doc-brief">[\s\S]*?<\/details>\s*<\/div>\s*<\/div>/, '<p>The brief, word for word, is <a href="{{root}}start/prototype-brief.md">brief.md</a>.</p>')
    // A ramp of swatches, each a button that copies its value: its steps and values in a line.
    .replace(/(?:<button type="button" class="doc-swatch"[^>]*>[\s\S]*?<\/button>\s*)+/g, (run) => `<p>${[...run.matchAll(/doc-swatch__step">([^<]*)<\/span><span class="doc-swatch__hex">([^<]*)</g)].map((m) => `${m[1]} <code>#${m[2]}</code>`).join(', ')}</p>`)
    // The icon gallery, each icon a button that copies its class: the classes.
    .replace(/<div class="doc-icon-grid">([\s\S]*?)<\/div>/g, (all, inner) => `<p>${[...inner.matchAll(/data-vc-copy="vc-icon (vc-icon--[\w-]+)"/g)].map((m) => `<code>${m[1]}</code>`).join(', ')}</p>`)
    // The A–Z's strip of letters repeats On this page; the starters' "Opens with" label shows only on a phone.
    .replace(/<nav class="doc-letters"[\s\S]*?<\/nav>/g, '')
    .replace(/<span class="doc-starters__label">[^<]*<\/span>/g, '');
}

const refName = (pagePath) => `${pagePath.replace(/\.html$/, '').split('/').join('-')}.md`;
const generatedNote = (source, docsUrl, published) => `<!-- Written by scripts/build.mjs from ${source}; edit that, not this file.${published ? ` Published at ${docsUrl}${published}` : ''} -->`;

/**
 * Every file of the vici plugin, as [path, content] pairs. Takes the docs' pages after rendering (each with `plain`,
 * its body with every widget filled in and every demo as its code), the starters as a page copies them, the agent
 * brief's source, and the repository's facts.
 */
export function pluginFiles({ root, version, docsUrl, repo, profile, pages, starterCopies, briefSource, designSource = null, vendorDir = 'vici/' }) {
  const read = (rel) => readFileSync(join(root, rel), 'utf8');
  const out = [];
  const included = pages.filter((p) => p.meta.section && !p.redirect && typeof p.plain === 'string');
  const byPath = new Map(included.map((p) => [p.path, p]));

  // Where an address in a page leads from the skill: a page the skill holds, a starter, the brief, or the published docs.
  const target = (path, hash) => {
    const at = hash ? `#${hash}` : '';
    if (byPath.has(path)) return refName(path) + at;
    const starter = path.match(/^starters\/([\w-]+)\.html$/);
    if (starter) return `starter-${starter[1]}.html`;
    if (path === 'start/prototype-brief.md') return 'brief.md';
    return docsUrl + path + at;
  };
  // An address in a page: {{root}} and relative ones resolve against the page's folder; the others stay as written.
  const sitePath = (href, page) => {
    if (href.startsWith('{{root}}')) return href.slice(8);
    if (/^([a-z]+:|#|\/)/i.test(href)) return null;
    return posix.normalize(posix.join(posix.dirname(page.path), href));
  };
  const linkFor = (page) => (href) => {
    const path = sitePath(href, page);
    if (path === null) return href;
    const [file, hash] = path.split('#');
    return target(file || 'index.html', hash);
  };
  // An image in the prose shows on the published docs; a demo's images keep {{root}} as vici/ in its code.
  const assetFor = (page) => (src) => { const path = sitePath(src, page); return path === null ? src : docsUrl + path; };

  // The sections links reach in each reference, so each gets an address in the Markdown.
  const anchors = new Map(included.map((p) => [refName(p.path), new Set(p.toc.map((t) => t.id))]));
  const reach = (file, hash) => { if (hash && anchors.has(file)) anchors.get(file).add(hash); };
  for (const p of included) {
    for (const m of p.plain.matchAll(/href="([^"]*)"/g)) {
      const href = m[1];
      if (href.startsWith('#')) { reach(refName(p.path), href.slice(1)); continue; }
      const path = sitePath(href, p);
      if (path === null) continue;
      const [file, hash] = path.split('#');
      if (byPath.has(file)) reach(refName(file), hash);
    }
  }
  for (const m of briefSource.matchAll(/\{\{docs\}\}([\w./-]*\.html)#([\w-]+)/g)) if (byPath.has(m[1])) reach(refName(m[1]), m[2]);
  // DESIGN.md links the docs pages by their path from the repository's root, as the published site has them.
  const designText = designSource ?? read('DESIGN.md');
  const DESIGN_LINK = /\]\(((?:start|guidelines|components|brand)\/[\w-]+\.html)(?:#([\w-]+))?\)/g;
  for (const m of designText.matchAll(DESIGN_LINK)) if (byPath.has(m[1])) reach(refName(m[1]), m[2]);
  const skillSource = read(`${SOURCE_DIR}/SKILL.md`);
  for (const m of skillSource.matchAll(/references\/([\w.-]+\.md)#([\w-]+)/g)) reach(m[1], m[2]);

  // The docs, page by page.
  for (const p of included) {
    const file = refName(p.path);
    // What is left of {{root}} after the links and images stands in a demo's code: a page's copy keeps Vici in vici/.
    let md = htmlMarkdown(skillHtml(p.plain), { link: linkFor(p), asset: assetFor(p), anchors: anchors.get(file) }).replace(/\{\{root\}\}/g, vendorDir);
    const toc = p.toc.filter((t) => t.text).map((t) => `[${t.text}](#${t.id})`);
    if (toc.length > 1) {
      // On this page, after the page's title and its lede.
      const parts = md.split('\n\n');
      const at = parts.findIndex((b) => b.startsWith('# '));
      const after = at >= 0 && parts[at + 1] && !/^[#|`>-]/.test(parts[at + 1]) ? at + 2 : at + 1;
      parts.splice(after, 0, `On this page: ${toc.join(' · ')}`);
      md = parts.join('\n\n');
    }
    out.push([`${REFS}/${file}`, `${generatedNote(`src/docs/pages/${p.path}`, docsUrl, p.path)}\n\n${md}\n`]);
  }

  // The agent brief, its addresses leading into these references.
  const brief = briefSource
    .replace(/\{\{docs\}\}([\w./-]*\.html)(?:#([\w-]+))?/g, (all, path, hash) => target(path, hash))
    .replace(/\{\{docs\}\}/g, docsUrl)
    .replace(/\{\{version\}\}/g, version);
  out.push([`${REFS}/brief.md`, `${generatedNote('src/docs/prototype-brief.md', docsUrl, 'start/prototype-brief.md')}\n\n${brief.trim()}\n`]);

  // The five starters, as a page copies them: their links lead into vici/ beside the page.
  for (const [name, html] of Object.entries(starterCopies)) out.push([`${REFS}/starter-${name}.html`, html]);

  // The design contract, its links to the docs leading into these references, and the diagram-design profile as it is.
  out.push([`${REFS}/design.md`, designText.replace(DESIGN_LINK, (all, path, hash) => `](${target(path, hash)})`)]);
  out.push([`${REFS}/${VERBATIM[0]}`, read('integrations/diagram-design/vici.md')]);

  // What each reference holds.
  const rows = [
    ['brief.md', 'The agent brief: who a prototype is for, the three things it keeps, how to build it step by step, the checks and the partner review'],
    ['design.md', 'DESIGN.md, the design contract: colours, type, layout, depth, shapes and components in the Exhibit world, and the named rules'],
    ...Object.keys(starterCopies).map((name) => [`starter-${name}.html`, `The ${name} starter, its links pointing into vici/ beside the page`]),
    ...included.map((p) => [refName(p.path), `${p.meta.section}, ${p.meta.title}: ${p.meta.description || ''}`.trim()]),
    ['diagram-design-vici.md', "The diagram-design skill's profile for Vici (integrations/diagram-design/vici.md)"],
  ];
  out.push([`${REFS}/index.md`, `${generatedNote('the docs and the repository', docsUrl)}\n\n# The Vici skill's references\n\nVici ${version}. Every file here is written by the build from the repository, so it matches the release this plugin came with.\n\n| File | What it holds |\n| --- | --- |\n${rows.map(([f, what]) => `| [${f}](${f}) | ${what.replace(/\|/g, '\\|')} |`).join('\n')}\n`]);

  // The skill itself, its scripts, and the plugin around it.
  const fill = (text) => text.replace(/\{\{version\}\}/g, version).replace(/\{\{docs\}\}/g, docsUrl).replace(/\{\{repo\}\}/g, repo);
  out.push([`${SKILL_DIR}/SKILL.md`, fill(skillSource)]);
  const scripts = join(root, SOURCE_DIR, 'scripts');
  if (existsSync(scripts)) for (const f of readdirSync(scripts).sort()) if (statSync(join(scripts, f)).isFile()) out.push([`${SKILL_DIR}/scripts/${f}`, read(`${SOURCE_DIR}/scripts/${f}`)]);
  out.push([`${PLUGIN_DIR}/README.md`, fill(read(`${SOURCE_DIR}/README.md`))]);
  out.push([`${PLUGIN_DIR}/LICENSE`, read('LICENSE')]);
  const author = { name: profile.name, url: profile.github };
  out.push([`${PLUGIN_DIR}/.claude-plugin/plugin.json`, `${JSON.stringify({ name: PLUGIN.name, version, description: PLUGIN.description, author, homepage: docsUrl, repository: repo, license: 'SEE LICENSE IN LICENSE', keywords: PLUGIN.keywords }, null, 2)}\n`]);
  out.push([MARKETPLACE, `${JSON.stringify({
    name: PLUGIN.marketplace,
    owner: author,
    metadata: { description: `${profile.name}'s design system Vici, as a Claude plugin.` },
    plugins: [{ name: PLUGIN.name, source: `./${PLUGIN_DIR}`, description: PLUGIN.description, category: 'design', keywords: PLUGIN.keywords }],
  }, null, 2)}\n`]);
  return out;
}

// ------------------------------------------------------------------ checks
/** Problems with the plugin's shape on disk: the marketplace lists vici from ./integrations/claude, plugin.json names
 *  it with the package's version, it holds one skill with a name and a description, and no bin/ folder. */
export function pluginProblems(root, version) {
  const out = [];
  const json = (rel) => { try { return JSON.parse(readFileSync(join(root, rel), 'utf8')); } catch (e) { out.push(`${rel}: ${existsSync(join(root, rel)) ? e.message : 'missing'}`); return null; } };
  const market = json(MARKETPLACE);
  const entry = market?.plugins?.find((p) => p.name === PLUGIN.name);
  if (market && !entry) out.push(`${MARKETPLACE} lists no plugin named ${PLUGIN.name}`);
  if (entry && entry.source !== `./${PLUGIN_DIR}`) out.push(`${MARKETPLACE} takes ${PLUGIN.name} from ${entry.source}, not ./${PLUGIN_DIR}`);
  const plugin = json(`${PLUGIN_DIR}/.claude-plugin/plugin.json`);
  if (plugin && plugin.name !== PLUGIN.name) out.push(`plugin.json names ${plugin.name}`);
  if (plugin && plugin.version !== version) out.push(`plugin.json reads ${plugin.version}, package.json ${version}`);
  const skills = join(root, PLUGIN_DIR, 'skills');
  const found = existsSync(skills) ? readdirSync(skills).filter((d) => existsSync(join(skills, d, 'SKILL.md'))) : [];
  if (found.length !== 1) out.push(`the plugin holds ${found.length} skills, not one`);
  for (const d of found) {
    const fm = readFileSync(join(skills, d, 'SKILL.md'), 'utf8').match(/^---\n([\s\S]*?)\n---\n/);
    if (!fm || !/^name: \S/m.test(fm[1]) || !/^description: \S/m.test(fm[1])) out.push(`skills/${d}/SKILL.md has no name or no description in its front matter`);
  }
  if (existsSync(join(root, PLUGIN_DIR, 'bin'))) out.push(`${PLUGIN_DIR}/bin exists; the plugin puts nothing on the PATH`);
  return out;
}

/** Build placeholders ({{root}}, {{docs}}, {{version}} and the like) left in the plugin's files: `files` maps each path
 *  to its text. An agent copies a reference's code as it stands, so a placeholder there is a path or an address that
 *  leads nowhere. The guide's own words, such as "{n} of {total}", take single braces and pass. */
export function placeholderProblems(files) {
  const out = [];
  for (const [path, text] of files) {
    const hits = [...text.matchAll(/\{\{\s*[\w.-]+\s*\}\}/g)];
    if (hits.length) out.push(`${path}: ${hits.length} build placeholder(s) left, such as ${hits[0][0]}`);
  }
  return out;
}

/** The ids a Markdown file can be reached at: its headings' addresses and its <a id> anchors. */
export function markdownIds(text) {
  const ids = new Set();
  const plain = text.replace(/^(```|~~~~)[\s\S]*?^\1/gm, '');
  for (const m of plain.matchAll(/^#{1,6}\s+(.+)$/gm)) ids.add(headingSlug(m[1].replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*`~]/g, '')));
  for (const m of plain.matchAll(/<a id="([^"]+)"><\/a>/g)) ids.add(m[1]);
  return ids;
}

/**
 * Problems with the relative links in Markdown files: `files` maps each path (relative to the same root) to its text.
 * A link must lead to a file in the map or on disk (`exists`), and its #section to a heading or anchor of that file.
 */
export function markdownLinkProblems(files, exists = () => false) {
  const out = [];
  let count = 0;
  for (const [path, text] of files) {
    const plain = text.replace(/^(```|~~~~)[\s\S]*?^\1/gm, '').replace(/`[^`\n]*`/g, '');
    for (const m of plain.matchAll(/\]\(([^)\s]+)\)/g)) {
      const href = m[1];
      if (/^(https?:|mailto:)/.test(href)) continue;
      count++;
      const [rel, hash] = href.split('#');
      const to = rel ? posix.normalize(posix.join(posix.dirname(path), rel)) : path;
      if (rel && !files.has(to) && !exists(to)) { out.push(`${path}: ${href} leads to no file`); continue; }
      if (hash && files.has(to) && !markdownIds(files.get(to)).has(hash)) out.push(`${path}: ${href} leads to no section #${hash}`);
    }
  }
  return { problems: out, count };
}
