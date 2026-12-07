// An unknown never looks like a finding (guidelines/data-viz.html#unknowns). A pure function, so a prototype's own
// tests can import it: import { provisionalProblems } from '<ViciDesign>/scripts/lib/provisional.mjs'.
//
// It reads a page and reports:
//   - a value marked provisional (data-vc-provisional) that doesn't say so in words: a value that missing information
//     sets reads "provisional" ("vorläufig") in its own text or, on a key figure (vc-stat), in the figure's note,
//     besides its mark, so colour or a dashed rule never carries it alone;
//   - a legend on a page that shows provisional values without a key of its own for them (a .vc-legend item marked
//     data-vc-provisional), so the legend keeps them apart from evidenced values;
//   - a part a check couldn't run on (data-vc-check="unchecked") that says it passed, or doesn't say that it can't be
//     checked ("can't be checked", "not checkable", "nicht prüfbar").
// The caller passes the page without its comments, as check-page.mjs does.

const text = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
const PROVISIONAL = /\b(provisional|provisionally|vorläufig\w*)\b/i;
const PASSED = /\b(passed|pass|ok|bestanden|geprüft: ok|in order|in ordnung)\b|✓/i;
const UNCHECKED = /(can't|cannot|can not|could not|couldn't) be checked|not checkable|unchecked|nicht prüfbar|nicht geprüft werden/i;

/** The element that starts at `at` in `html`, with what it holds: its whole markup. */
function elementAt(html, at) {
  const open = html.slice(at).match(/^<([a-z][\w-]*)\b[^>]*>/i);
  if (!open) return '';
  const tag = open[1].toLowerCase();
  if (/\/>$/.test(open[0]) || ['img', 'br', 'hr', 'input', 'meta', 'link', 'source', 'wbr'].includes(tag)) return open[0];
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
  re.lastIndex = at;
  let depth = 0;
  for (let m = re.exec(html); m; m = re.exec(html)) {
    if (m[1]) { depth -= 1; if (depth === 0) return html.slice(at, m.index + m[0].length); }
    else if (!/\/>$/.test(m[0])) depth += 1;
  }
  return html.slice(at);
}

/** Problems with a page's provisional values and unchecked parts; an empty list means none. */
export function provisionalProblems(html) {
  const out = [];
  const within = (cls) => [...html.matchAll(new RegExp(`<[a-z][\\w-]*\\b[^>]*class="[^"]*\\b${cls}\\b[^"]*"[^>]*>`, 'gi'))].map((m) => ({ at: m.index, el: elementAt(html, m.index) }));
  const stats = within('vc-stat');
  const legends = within('vc-legend');
  const inside = (list, at) => list.find((x) => x.at <= at && at < x.at + x.el.length);
  let marked = 0;
  for (const m of html.matchAll(/<([a-z][\w-]*)\b[^>]*\bdata-vc-provisional\b[^>]*>/gi)) {
    const el = elementAt(html, m.index);
    // A legend's own key for provisional values is the key the rule asks for, not a value.
    if (inside(legends, m.index)) continue;
    marked += 1;
    const stat = inside(stats, m.index);
    if (!PROVISIONAL.test(text(el)) && !(stat && PROVISIONAL.test(text(stat.el)))) out.push(`a provisional value says it only in its mark: "${text(el).slice(0, 60)}" needs "provisional" ("vorläufig") in its words`);
  }
  if (marked) {
    for (const { el } of legends) if (!/\bdata-vc-provisional\b/.test(el)) out.push(`a legend beside provisional values has no key of their own (an item with data-vc-provisional): "${text(el).slice(0, 60)}"`);
  }
  for (const m of html.matchAll(/<([a-z][\w-]*)\b[^>]*\bdata-vc-check="unchecked"[^>]*>/gi)) {
    const said = text(elementAt(html, m.index));
    if (PASSED.test(said)) out.push(`a part a check couldn't run on says it passed: "${said.slice(0, 60)}"`);
    else if (!UNCHECKED.test(said)) out.push(`a part a check couldn't run on doesn't say so: "${said.slice(0, 60)}" needs "can't be checked" ("nicht prüfbar")`);
  }
  return out;
}
