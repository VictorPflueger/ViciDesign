#!/usr/bin/env node
// The runnable gates of history/presentations/GATES.md. Each subcommand measures its outcome from the repository
// itself and prints its GATE … OK token only when every assertion passed; otherwise it lists what failed and exits 1.
// Run from the repository's root: node history/presentations/gates.mjs <subcommand>
import { existsSync, readdirSync, readFileSync, statSync, mkdtempSync, cpSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { HOOKS } from '../../scripts/lib/migration.mjs';   // vc- names Vici's widgets write as hooks, which the stylesheet leaves unstyled

const ROOT = process.cwd();
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const has = (p) => existsSync(join(ROOT, p));
const fails = [];
const ok = (cond, what) => { if (!cond) fails.push(what); };
const strip = (html) => html.replace(/<!--[\s\S]*?-->/g, ' ');
const text = (html) => html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
const deckSrc = () => read('src/starters/deck.html');
const sections = (html) => [...strip(html).matchAll(/<section class="deck-slide[^"]*"[\s\S]*?<\/section>/g)].map((m) => m[0]);
// The layouts Build a presentation lists; a slide names one in data-layout.
const LAYOUTS = ['title', 'exhibit', 'two-exhibits', 'cards', 'timeline', 'code', 'quote', 'statement', 'close'];
const files = (dir, test) => readdirSync(join(ROOT, dir), { recursive: true }).filter((f) => test(String(f))).length;

const gates = {
  starter() {
    ok(has('src/starters/deck.html'), 'src/starters/deck.html is missing');
    ok(/name: 'deck', label: 'Deck'/.test(read('scripts/lib/docs.mjs')), "STARTER_ROWS has no { name: 'deck', label: 'Deck' }");
    ok(has('starters/deck.html'), 'the build did not publish starters/deck.html');
    ok(has('integrations/claude/skills/vici/references/starter-deck.html'), "the skill's references/starter-deck.html is missing");
    ok(/starters\/deck\.html/.test(read('llms.txt')), 'llms.txt has no line for starters/deck.html');
    return 'STARTER';
  },

  anatomy() {
    const html = deckSrc();
    const s = sections(html);
    ok(s.length === 12, `${s.length} slides, not 12`);
    ok(/deck-slide--ground/.test(s[0] || '') && /\bvc-band\b/.test(s[0] || '') && /data-layout="title"/.test(s[0] || ''), 'the first slide is not the title on the merlot ground (vc-band, deck-slide--ground, data-layout="title")');
    ok(/data-layout="close"/.test(s[s.length - 1] || ''), 'the last slide is not the close (data-layout="close")');
    s.forEach((sec, i) => {
      const n = i + 1;
      ok(/role="group"/.test(sec) && /aria-roledescription="slide"/.test(sec), `slide ${n} is not a group described as a slide`);
      const label = (sec.match(/aria-labelledby="([^"]+)"/) || [])[1];
      ok(label && new RegExp(`id="${label}"`).test(sec), `slide ${n} is not named by an element inside it`);
      const layout = (sec.match(/data-layout="([^"]+)"/) || [])[1];
      ok(LAYOUTS.includes(layout), `slide ${n}'s layout ${layout || '(none)'} is not one Build a presentation lists`);
      const claims = [...sec.matchAll(/<h([12]) class="vc-claim[^"]*"[^>]*>([\s\S]*?)<\/h\1>/g)];
      if (layout === 'quote') ok(/<blockquote>/.test(sec) && /<figcaption>[^<]*<a href=/.test(sec), `slide ${n}, a quote, has no blockquote with a linked source`);
      else {
        ok(claims.length === 1, `slide ${n} has ${claims.length} claims, not one`);
        ok(claims[0] && /<mark>[^<]+<\/mark>/.test(claims[0][2]), `slide ${n}'s claim has no mark`);
      }
      const figs = [...sec.matchAll(/<figure class="vc-exhibit[^"]*"[^>]*>([\s\S]*?)<\/figure>/g)];
      ok(figs.length <= 2, `slide ${n} has ${figs.length} exhibits, more than two`);
      figs.forEach((f, j) => {
        ok(new RegExp(`vc-exhibit__no">Exhibit ${n}\\.${j + 1}<`).test(f[1]), `slide ${n}, exhibit ${j + 1} is not numbered Exhibit ${n}.${j + 1}`);
        ok(/vc-exhibit__source">Source: /.test(f[1]), `slide ${n}, exhibit ${j + 1} has no source line`);
      });
      ok((sec.match(/data-build/g) || []).length <= 5, `slide ${n} has more than five builds`);
      ok(new RegExp(`deck-slide__no">${n} of ${s.length}<`).test(sec), `slide ${n} does not say "${n} of ${s.length}" at its foot`);
    });
    const used = new Set(s.map((sec) => (sec.match(/data-layout="([^"]+)"/) || [])[1]));
    const unused = LAYOUTS.filter((l) => !used.has(l) && l !== 'statement');
    ok(!unused.length, `no slide shows the layout(s) ${unused.join(', ')}`);
    ok(/<h1 class="vc-claim/.test(s[0] || ''), "the title's claim is not the page's h1");
    const contents = (html.match(/<ol class="deck-contents">([\s\S]*?)<\/ol>/) || [])[1] || '';
    const links = [...contents.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    const ids = s.map((sec) => (sec.match(/ id="([^"]+)"/) || [])[1]);
    ok(JSON.stringify(links) === JSON.stringify(ids), `the contents link ${links.join(', ')}, not the slides ${ids.join(', ')}`);
    ok(new RegExp(`of ${s.length}</p>`).test(html.split('<main')[0]), `the band does not count ${s.length} slides`);
    const built = read('starters/deck.html');
    const after = built.slice(built.lastIndexOf('</main>'));
    ok(/class="vc-byline"/.test(after), 'no byline after the slides');
    ok((after.match(/rel="author"/g) || []).length >= 2, "the byline doesn't carry both rel=\"author\" links");
    ok(!/class="[^"]*\bvc-guide\b|data-vc-guide/.test(strip(built)), 'the deck carries a How it works guide');
    ok(!/class="[^"]*\bvc-figures\b/.test(strip(built)), 'the deck carries key figures');
    return 'ANATOMY';
  },

  figures() {
    const t = text(strip(deckSrc()));
    const need = (re, what) => ok(re.test(t), `the deck doesn't say ${what}`);
    // DESIGN.md's Blocks table: one row per block.
    const design = read('DESIGN.md');
    const blocks = (design.split('### Blocks')[1] || '').split(/\n### /)[0].split('\n').filter((l) => /^\| `\.vc-/.test(l)).length;
    need(new RegExp(`\\b${blocks} blocks\\b`), `${blocks} blocks (DESIGN.md, Blocks)`);
    need(new RegExp(`\\b${files('src/icons', (f) => f.endsWith('.svg'))} icons\\b`), 'the number of icons in src/icons/');
    need(new RegExp(`\\b${files('src/docs/pages', (f) => f.endsWith('.html') && f !== 'index.html')} pages\\b`), 'the number of documentation pages');
    const integrations = readdirSync(join(ROOT, 'integrations')).filter((d) => statSync(join(ROOT, 'integrations', d)).isDirectory()).length;
    need(new RegExp(`\\b${integrations} integrations\\b`), `${integrations} integrations`);
    ok(integrations === 6, `${integrations} integrations, not the six places the claim names`);
    need(new RegExp(`\\b${files('src/starters', (f) => f.endsWith('.html'))} starters\\b`), 'the number of starters');
    const kB = (p) => Math.round(statSync(join(ROOT, p)).size / 1000);
    need(new RegExp(`Stylesheet Minified ${kB('dist/vici.min.css')} kB`), `the minified stylesheet's ${kB('dist/vici.min.css')} kB`);
    need(new RegExp(`Script Optional ${kB('dist/vici.js')} kB`), `the script's ${kB('dist/vici.js')} kB`);
    const fonts = Math.round(readdirSync(join(ROOT, 'assets/fonts')).filter((f) => f.endsWith('.woff2')).reduce((n, f) => n + statSync(join(ROOT, 'assets/fonts', f)).size, 0) / 1000);
    need(new RegExp(`Fonts 8 files, 3 faces ${fonts} kB`), `the fonts' ${fonts} kB`);
    // CHANGELOG.md: every entry that starts "From" a prototype, by prototype.
    const from = read('CHANGELOG.md').split('\n').filter((l) => l.startsWith('- From '));
    need(new RegExp(`\\b${from.length} times\\b`), `${from.length} times (CHANGELOG.md, From entries)`);
    need(new RegExp(`\\b${from.length} changes\\b`), `${from.length} changes in the count`);
    const by = {};
    for (const l of from) { const name = l.replace(/^- From (the )?/, '').replace(/ \d[\d.]*.*$/, ''); by[name] = (by[name] || 0) + 1; }
    for (const [name, n] of Object.entries(by)) need(new RegExp(`${name.replace(/ /g, '\\s+')}( [^0-9]*)? ${n} changes?\\b`), `${name} ${n} change(s)`);
    const checks = files('scripts', (f) => /^check-.*\.mjs$/.test(f));
    need(new RegExp(`\\b${checks} checks\\b`), `${checks} checks (scripts/check-*.mjs)`);
    const pkg = JSON.parse(read('package.json')).scripts;
    const run = `${pkg.check} ${pkg['check:render']}`;
    for (const f of readdirSync(join(ROOT, 'scripts')).filter((x) => /^check-.*\.mjs$/.test(x))) ok(run.includes(`scripts/${f}`) || readdirSync(join(ROOT, 'scripts')).some((g) => g !== f && g.endsWith('.mjs') && read(`scripts/${g}`).includes(f)), `scripts/${f} runs in neither npm run check nor npm run check:render`);
    const tok = spawnSync(process.execPath, ['scripts/check-tokens.mjs'], { encoding: 'utf8', cwd: ROOT });
    const pairs = (`${tok.stdout}${tok.stderr}`.match(/(\d+) contrast pairs/) || [])[1];
    ok(pairs, 'check-tokens.mjs printed no count of contrast pairs');
    need(new RegExp(`\\b${pairs} colour pairs\\b`), `${pairs} colour pairs (check-tokens.mjs)`);
    ok(/in five minutes/.test(read('PRODUCT.md')), "PRODUCT.md no longer promises five minutes");
    const date = (v) => new Date(`${(read('CHANGELOG.md').match(new RegExp(`^## ${v.replace(/\./g, '\\.')} \\((\\d+ \\w+ \\d{4})\\)`, 'm')) || [])[1]} UTC`);
    const days = Math.round((date('2.0.0') - date('1.0.0')) / 86400000);
    ok(days > 0, 'CHANGELOG.md gives no dates for 1.0.0 and 2.0.0');
    need(new RegExp(`\\b${days} days\\b`), `${days} days from 1.0.0 to 2.0.0 (CHANGELOG.md)`);
    const kept = read('CHANGELOG.md').match(/keeps (\d+) of 1\.x's (\d+) classes/);
    ok(kept, "CHANGELOG.md no longer says how many of 1.x's classes 2.0 keeps");
    if (kept) need(new RegExp(`${kept[1]} of 1\\.x's ${kept[2]} classes`), `${kept[1]} of 1.x's ${kept[2]} classes`);
    ok(/Every surface built with it says Victor built it, /.test(read('PRODUCT.md')) && /Every surface built with it says Victor built it …/.test(read('src/starters/deck.html')), 'PRODUCT.md no longer holds the sentence slide 11 quotes');
    need(/five minutes/, 'five minutes');
    return 'FIGURES';
  },

  hygiene() {
    const built = strip(read('starters/deck.html'));
    const css = read('dist/vici.css');
    const used = new Set([...built.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)).filter((c) => c.startsWith('vc-')));
    for (const c of used) ok(HOOKS.has(c) || new RegExp(`\\.${c.replace(/[-_]/g, (x) => `\\${x}`)}(?![\\w-])`).test(css), `.${c} is not in dist/vici.css`);
    const style = (built.match(/<style>([\s\S]*?)<\/style>/) || [])[1] || '';
    const own = [...style.matchAll(/\.([a-z][\w-]*)/g)].map((m) => m[1]).filter((c) => !c.startsWith('vc-') && !/^(woff2|svg|css|html|js|mjs|\d)/.test(c));
    ok(own.length > 0, "found none of the deck's own classes");
    // The deck's CSS may arrange Vici's blocks, but every vc- name it writes is one the stylesheet already has.
    for (const m of style.matchAll(/\.(vc-[\w-]+)/g)) ok(new RegExp(`\\.${m[1].replace(/[-_]/g, (x) => `\\${x}`)}(?![\\w-])`).test(css), `the deck's own CSS names .${m[1]}, a vc- name the stylesheet doesn't have`);
    ok(!/<(link|script|img|iframe|source)\b[^>]+(href|src)="(https?:)?\/\//i.test(built), 'the deck loads something from another host');
    ok(!/@import\s+url\(\s*["']?https?:/i.test(built), 'the deck imports CSS from another host');
    ok(!/reveal\.js|gsap|impress\.js|swiper|scrollreveal|aos\.js|frontend-slides/i.test(built), 'the deck names a slide or animation library');
    return 'HYGIENE';
  },

  motion() {
    // Motion only when the presenter moves: Vici's durations and curves, nothing on a timer or the scroll, and a
    // reduced-motion version; a stagger of 40 ms a row is the one literal time.
    const src = strip(deckSrc());
    const style = (src.match(/<style>([\s\S]*?)<\/style>/) || [])[1] || '';
    const script = [...src.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n').replace(/\/\/.*$/gm, '');
    ok(!/scroll-behavior:\s*smooth/.test(style), 'the deck scrolls smoothly');
    ok(!/scroll-snap/.test(style), 'the deck snaps its scroll');
    ok(!/@keyframes|animation\s*:/.test(style), 'the deck has keyframes or animations of its own');
    ok(!/setTimeout|setInterval|requestAnimationFrame|IntersectionObserver|animation-timeline/.test(script + style), 'the deck has a timer, an interval or a scroll-driven reveal');
    ok(!/behavior:\s*'smooth'/.test(script), 'the deck jumps smoothly');
    ok(/behavior:\s*'instant'/.test(script), 'the deck does not jump instantly');
    for (const t of style.matchAll(/transition(?:-delay)?:\s*([^;]+);/g)) {
      const times = [...t[1].matchAll(/(\d+(?:\.\d+)?)(ms|s)\b/g)].map((m) => [Number(m[1]) * (m[2] === 's' ? 1000 : 1), m[0]]);
      for (const [ms, raw] of times) ok(ms === 0 || (ms % 40 === 0 && ms <= 280 && /transition-delay/.test(t[0])), `a transition takes ${raw}, not a Vici duration token (${t[0].trim()})`);
      if (/transition:/.test(t[0]) && !/none/.test(t[1])) ok(/var\(--vc-duration-/.test(t[1]), `a transition without a Vici duration: ${t[0].trim()}`);
    }
    ok(/@media \(prefers-reduced-motion: reduce\)[\s\S]*?transition: none !important/.test(style), 'no reduced-motion version that stills the slides, builds and cards');
    ok(!/count-?up|countUp/i.test(script), 'the deck counts figures up');
    return 'MOTION';
  },

  words() {
    const american = /\b(color|colors|behavior|center|centered|organize|organized|gray|favorite|analyze|license|labeled|canceled)\b/i;
    for (const p of ['src/starters/deck.html', 'src/docs/pages/start/presentations.html']) {
      const raw = strip(read(p));
      const prose = text(raw.replace(/<(code|pre)\b[\s\S]*?<\/\1>/g, ' '));
      ok(!/\s[—–]\s|\w—\w|\s-\s/.test(prose), `${p} uses a dash as punctuation`);
      const m = prose.match(american);
      ok(!m, `${p} spells ${m && m[0]} the American way`);
      for (const h of raw.matchAll(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/g)) {
        const words = text(h[1]).trim().split(' ').slice(1).filter((w) => /^[A-Z][a-z]/.test(w));
        const proper = /^(Vici|Victor|Exhibit|WCAG|PDF|Space|Home|End|Page|Up|Down|Shift|Claude|GitHub|Pages|Power|BI|Python|Streamlit|Tailwind|Source|Serif|Sans|Night|Light|Fuel|Esc|Enter|A4|Build|Copy|December|Prototype)$/;
        const odd = words.filter((w) => !proper.test(w.replace(/['’]s$/, '').replace(/[^A-Za-z0-9]/g, '')));
        ok(odd.length === 0, `${p}: heading not in sentence case: ${text(h[1]).trim()}`);
      }
    }
    return 'WORDS';
  },

  interactions() {
    const s = strip(deckSrc());
    const found = {
      'tabs or segmented control': /class="vc-tabs|class="vc-segmented/.test(s),
      'contents': /<dialog class="vc-dialog" id="contents"/.test(s),
      'a card that turns over': /class="flip" aria-pressed=/.test(s),
      'dialog or drawer': /<dialog class="vc-(dialog|drawer)/.test(s),
      'a count that opens what it counts': /class="vc-count" data-vc-open="[^"]+"/.test(s),
    };
    const n = Object.values(found).filter(Boolean).length;
    ok(n >= 4, `${n} of the five interaction patterns, not four or more (missing: ${Object.entries(found).filter(([, v]) => !v).map(([k]) => k).join(', ')})`);
    console.log(`Patterns used: ${Object.entries(found).filter(([, v]) => v).map(([k]) => k).join(', ')}`);
    return 'INTERACTIONS';
  },

  wiring() {
    const pkg = JSON.parse(read('package.json')).scripts;
    ok(/node scripts\/check-deck\.mjs/.test(pkg['check:render'] || ''), 'npm run check:render does not run check-deck.mjs');
    ok(has('scripts/check-deck.mjs'), 'scripts/check-deck.mjs is missing');
    return 'WIRING';
  },

  newdeck() {
    // A new deck as the skill's steps 2 and 3 make one: the starter beside a vici/ copy, links pointed into it.
    const dir = mkdtempSync(join(tmpdir(), 'gate-newdeck-'));
    try {
      cpSync(join(ROOT, 'dist'), join(dir, 'vici/dist'), { recursive: true });
      cpSync(join(ROOT, 'assets'), join(dir, 'vici/assets'), { recursive: true });
      writeFileSync(join(dir, 'index.html'), read('starters/deck.html').replace(/(\s(?:href|src)=")\.\.\//g, '$1vici/'));
      const r = spawnSync(process.execPath, [join(ROOT, 'integrations/claude/skills/vici/scripts/check-page.mjs'), join(dir, 'index.html'), '--website', '--vici', ROOT], { encoding: 'utf8' });
      ok(r.status === 0 && /PAGE OK/.test(r.stdout), `check-page.mjs --website on a new deck: ${`${r.stdout}${r.stderr}`.trim().split('\n').slice(-6).join(' | ')}`);
    } finally { rmSync(dir, { recursive: true, force: true }); }
    return 'NEWDECK';
  },

  page() {
    const p = 'src/docs/pages/start/presentations.html';
    ok(has(p), `${p} is missing`);
    const src = read(p);
    ok(/^nav: Build a presentation$/m.test(src), 'its nav is not "Build a presentation"');
    ok(/^icon: megaphone$/m.test(src), 'its icon is not megaphone');
    const order = (f) => Number((read(`src/docs/pages/start/${f}`).match(/^order: (\d+)$/m) || [])[1]);
    ok(order('presentations.html') === order('prototypes.html') + 1, 'it is not ordered right after Build a prototype');
    const starts = readdirSync(join(ROOT, 'src/docs/pages/start')).filter((f) => f.endsWith('.html')).map(order);
    ok(new Set(starts).size === starts.length, 'two Start pages share an order');
    for (const id of ['what', 'views', 'anatomy', 'layouts', 'keys', 'interaction', 'motion', 'printing', 'words', 'start', 'check']) ok(new RegExp(`<h2 id="${id}"`).test(src), `no section #${id}`);
    ok(/<h2 id="printing">[^<]*sharing/i.test(src), 'printing and sharing are not one section');
    ok(/\{\{root\}\}starters\/deck\.html/.test(src), 'it does not link starters/deck.html');
    ok(/<!-- demo[^>]*-->[\s\S]*?class="vc-header[\s\S]*?class="vc-claim/.test(src), 'no miniature built from Vici components');
    ok(!/<img\b|\.png|\.jpe?g|\.webp/i.test(src), 'it shows an image or screenshot');
    for (const l of LAYOUTS) ok(new RegExp(`<td><code>${l}</code></td>`).test(src), `the layouts table does not list ${l}`);
    ok(has('start/presentations.html'), 'the build did not publish start/presentations.html');
    ok(has('integrations/claude/skills/vici/references/start-presentations.md'), "the skill's start-presentations.md is missing");
    return 'PAGE';
  },

  skill() {
    const skill = read('src/skill/SKILL.md');
    const row = skill.split('\n').find((l) => /^\|\s*Presentation/i.test(l)) || '';
    ok(row, 'SKILL.md has no Presentation row in its surface table');
    ok(/starter-deck\.html/.test(row), 'the Presentation row does not name the deck starter');
    ok(/\|\s*No, a presentation has none\s*\|\s*None\s*\|/.test(row), 'the Presentation row does not say it has no guide and no key figures');
    ok(/five starters/.test(skill), 'SKILL.md does not say five starters');
    ok(/--website[\s\S]{0,400}presentation|presentation[\s\S]{0,400}--website/.test(skill), 'SKILL.md does not run the check with --website for a presentation');
    const left = [];
    const walk = (dir) => { for (const f of readdirSync(join(ROOT, dir), { recursive: true })) { const p = join(dir, String(f)); if (statSync(join(ROOT, p)).isFile() && /\.(mjs|md|html|json|js)$/.test(p) && /four starters/i.test(read(p))) left.push(p); } };
    walk('src'); walk('scripts');
    for (const f of ['DESIGN.md', 'README.md']) if (/four starters/i.test(read(f))) left.push(f);
    ok(!left.length, `"four starters" is left in ${left.join(', ')}`);
    const product = read('PRODUCT.md').split('\n').filter((l) => /four starters/i.test(l));
    ok(product.every((l) => /1\.x|inventory/i.test(l)), "PRODUCT.md mentions four starters outside its 1.x inventory");
    return 'SKILL';
  },

  instructions() {
    const s = read('src/docs/project-instructions.md');
    const present = s.split('\n').find((l) => /^\d+\. Present\./.test(l)) || '';
    ok(present, 'no Present item');
    ok(/deck starter/.test(present) && /Build a presentation/.test(present), 'Present does not name the deck starter and Build a presentation');
    ok(!/frontend-slides|ui-ux-pro-max:slides/.test(s), 'the instructions still name frontend-slides or ui-ux-pro-max:slides');
    return 'INSTRUCTIONS';
  },

  changelog() {
    const c = read('CHANGELOG.md');
    const unreleased = (c.split(/^## \[?Unreleased\]?.*$/m)[1] || '').split(/^## /m)[0];
    ok(unreleased, 'CHANGELOG.md has no Unreleased section');
    ok(/Build a presentation/.test(unreleased) && /deck starter/.test(unreleased), 'Unreleased has no entry for Build a presentation and the deck starter');
    ok(JSON.parse(read('package.json')).version === '2.0.0', "package.json's version is no longer 2.0.0");
    return 'CHANGELOG';
  },

  design() {
    const d = read('DESIGN.md');
    const surface = d.split('\n').find((l) => /^- \*\*Surface:\*\*/.test(l)) || '';
    ok(/presentation/i.test(surface), 'Terms: Surface does not name a presentation');
    const starter = d.split('\n').find((l) => /^- \*\*Starter:\*\*/.test(l)) || '';
    ok(/five/i.test(starter) && /deck/i.test(starter), 'Terms: Starter does not name five starters with the deck');
    return 'DESIGN';
  },
};

const name = process.argv[2];
if (!gates[name]) { console.error(`Usage: node history/presentations/gates.mjs <${Object.keys(gates).join('|')}>`); process.exit(2); }
const token = gates[name]();
if (fails.length) { console.error(fails.map((f) => `✗ ${f}`).join('\n')); process.exit(1); }
console.log(`GATE ${token} OK`);
