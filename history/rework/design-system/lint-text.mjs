// Holds the artifact's own prose to Vici's writing rules (writingProblems from the checkout) and checks that
// every vc- name it mentions in backticks exists: a token here, a class or custom property in bundle.css.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
const repo = process.argv[2];
process.chdir(repo); // the writing module reads its word list relative to the checkout
const { writingProblems } = await import(pathToFileURL(join(repo, 'scripts/lib/writing.mjs')).href);
const { markdownHtml } = await import(pathToFileURL(join(repo, 'scripts/lib/markdown.mjs')).href);
const OUT = fileURLToPath(new URL('out/project', import.meta.url));
const tokens = JSON.parse(readFileSync(join(OUT, 'tokens.json'), 'utf8'));
const css = readFileSync(join(OUT, 'components/bundle.css'), 'utf8');
const names = new Set([...tokens.color.tokens, ...tokens.spacing.tokens, ...tokens.radius.tokens, ...tokens.shadow.tokens, ...Object.values(tokens).filter((f) => f?.tokens && !f.themes).flatMap((f) => f.tokens)].map((t) => t.name));
const classes = new Set([...css.matchAll(/\.(vc-[\w-]+)/g)].map((m) => m[1]));
const props = new Set([...css.matchAll(/(--vc-[\w-]+)\s*:/g)].map((m) => m[1]));
const files = ['README.md', ...readdirSync(join(OUT, 'assets')).map((g) => `assets/${g}/README.md`)];
let bad = 0;
for (const f of files) {
  let text;
  try { text = readFileSync(join(OUT, f), 'utf8'); } catch { continue; }
  const html = markdownHtml(text.replace(/\{\{[^}]+\}\}/g, 'x'));
  const w = writingProblems(html);
  for (const p of w) { console.log(`${f}: writing: ${p}`); bad++; }
  for (const m of text.matchAll(/`([^`]*\bvc-[\w-]+[^`]*)`/g)) for (const n of m[1].matchAll(/(--)?\.?(vc-[\w-]+?)(\*)?(?=[^\w-]|$)/g)) {
    const name = n[2];
    if (n[3]) continue; // a prefix written with *
    const ok = names.has(name) || classes.has(name) || props.has(`--${name}`) || /^vc-[\w-]+--$/.test(name);
    if (!ok) { console.log(`${f}: unknown name ${n[0]} in \`${m[1]}\``); bad++; }
  }
}
// The page compiles a class per type style (.display, .cover, .note, …) into every preview frame, so a preview
// class of the same name takes that style's family and size.
const styleNames = new Set(tokens.type.groups.flatMap((g) => g.styles.map((s) => s.name)));
for (const card of readdirSync(join(OUT, 'components'))) {
  let html;
  try { html = readFileSync(join(OUT, 'components', card, 'preview.html'), 'utf8'); } catch { continue; }
  for (const m of html.matchAll(/class="([^"]*)"/g)) for (const c of m[1].split(/\s+/)) if (styleNames.has(c)) { console.log(`components/${card}/preview.html: class ${c} is also a type style the page turns into a class`); bad++; }
  for (const m of html.matchAll(/<style>([\s\S]*?)<\/style>/g)) for (const s of m[1].matchAll(/\.([A-Za-z][\w-]*)/g)) if (styleNames.has(s[1])) { console.log(`components/${card}/preview.html: selector .${s[1]} is also a type style`); bad++; }
}
console.log(bad ? `${bad} problem(s)` : 'TEXT OK');
