// Two panels say what they are (components/guide.html#two-panels). A pure function, so a prototype's own tests can
// import it: import { panelProblems } from '<ViciDesign>/scripts/lib/panels.mjs'.
//
// Where a screen pairs a stage with a story, each panel carries data-vc-panel and a visible label of its own
// (vc-panel-label), and one sentence says once how the two relate (data-vc-relation). It reports a panel without its
// label, two panels with the same label, and a page with two panels or more that says how they relate never or more
// than once. The caller passes the page without its comments, as check-page.mjs does.

const text = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();

/** The element that starts at `at` in `html`, with what it holds: its whole markup. */
function elementAt(html, at) {
  const open = html.slice(at).match(/^<([a-z][\w-]*)\b[^>]*>/i);
  if (!open) return '';
  const tag = open[1].toLowerCase();
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
  re.lastIndex = at;
  let depth = 0;
  for (let m = re.exec(html); m; m = re.exec(html)) {
    if (m[1]) { depth -= 1; if (depth === 0) return html.slice(at, m.index + m[0].length); }
    else if (!/\/>$/.test(m[0])) depth += 1;
  }
  return html.slice(at);
}

/** Problems with a screen's panels; an empty list means each says what it is and their relation is said once. */
export function panelProblems(html) {
  const out = [];
  const panels = [...html.matchAll(/<([a-z][\w-]*)\b[^>]*\sdata-vc-panel(?![\w-])[^>]*>/gi)].map((m) => elementAt(html, m.index));
  const labels = [];
  for (const panel of panels) {
    const label = panel.match(/<([a-z][\w-]*)\b[^>]*class="[^"]*\bvc-panel-label\b[^"]*"[^>]*>([\s\S]*?)<\/\1>/i);
    const said = label ? text(label[2]) : '';
    if (!said) out.push(`a panel without a label of its own (vc-panel-label): "${text(panel).slice(0, 50)}"`);
    else if (labels.includes(said)) out.push(`two panels carry the same label, "${said}": each says what it is`);
    else labels.push(said);
  }
  if (panels.length >= 2) {
    const relations = [...html.matchAll(/<([a-z][\w-]*)\b[^>]*\sdata-vc-relation(?![\w-])[^>]*>/gi)].map((m) => text(elementAt(html, m.index)));
    if (!relations.filter(Boolean).length) out.push('two panels and no sentence that says how they relate (data-vc-relation), such as "Left, the result with its sources; right, what the agent did for it and what you do next."');
    else if (relations.length > 1) out.push(`the relation between the panels is said ${relations.length} times; say it once`);
  }
  return out;
}
