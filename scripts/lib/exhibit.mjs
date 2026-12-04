// Every exhibit has a numbered caption, a source line and at most one point (DESIGN.md's One Point Rule) as a pure function, so a
// prototype's own tests can import it: import { exhibitProblems } from '<ViciDesign>/scripts/lib/exhibit.mjs'.
// scripts/check-exhibit.mjs runs it with a self-test over every page and starter.
//
// An exhibit is an element with the class vc-exhibit. It must be a <figure> whose <figcaption> holds a
// .vc-exhibit__no with a number in it ("Exhibit 4.1", "Abbildung 2"), with a .vc-exhibit__source that says
// something, and with one element at most that carries the class is-point.

const attr = (attrs, name) => (attrs.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];
const classesOf = (attrs) => (attr(attrs, 'class') || '').split(/\s+/).filter(Boolean);
const words = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;|&#\d+;/gi, ' ').replace(/\s+/g, ' ').trim();

/** The element that starts at index i (its opening tag matched by m) up to its own closing tag. */
function elementAt(page, m) {
  const tag = m[1].toLowerCase();
  const open = new RegExp(`<${tag}\\b[^>]*>|</${tag}\\s*>`, 'gi');
  open.lastIndex = m.index + m[0].length;
  let depth = 1;
  for (let x = open.exec(page); x; x = open.exec(page)) {
    depth += x[0][1] === '/' ? -1 : 1;
    if (!depth) return page.slice(m.index, x.index + x[0].length);
  }
  return page.slice(m.index);
}

/** The page's exhibits, as { tag, html, caption }; comments, scripts, styles and code samples are left out. */
export function exhibitsOf(html) {
  const page = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|pre|code)\b[\s\S]*?<\/\1>/gi, '');
  const out = [];
  for (const m of page.matchAll(/<([a-z][\w-]*)\b([^>]*)>/gi)) {
    if (!classesOf(m[2]).includes('vc-exhibit')) continue;
    const el = elementAt(page, m);
    const caption = (el.match(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i) || [])[1] ?? null;
    out.push({ tag: m[1].toLowerCase(), html: el, caption });
  }
  return out;
}

/** The elements inside html that carry the class name, with their text. */
function withClass(html, name) {
  const out = [];
  for (const m of html.matchAll(/<([a-z][\w-]*)\b([^>]*)>/gi)) if (classesOf(m[2]).includes(name)) out.push(words(elementAt(html, m)));
  return out;
}

/** Problems with the page's exhibits; empty when each is a figure with its number, its source and one point at most. */
export function exhibitProblems(html) {
  const out = [];
  exhibitsOf(html).forEach((e, i) => {
    const name = `exhibit ${i + 1}${e.caption ? ` ("${words(e.caption).slice(0, 40)}")` : ''}`;
    if (e.tag !== 'figure') out.push(`${name} is a <${e.tag}>, not a <figure>: its caption names it only in a figure`);
    if (e.caption === null) out.push(`${name} has no <figcaption>`);
    const numbers = e.caption === null ? [] : withClass(e.caption, 'vc-exhibit__no');
    if (!numbers.length) out.push(`${name} has no number in its caption (.vc-exhibit__no inside the figcaption, as "Exhibit 1.2")`);
    else if (!numbers.some((n) => /\d/.test(n))) out.push(`${name}'s caption number "${numbers[0]}" holds no digit`);
    const sources = withClass(e.html, 'vc-exhibit__source');
    if (!sources.length) out.push(`${name} has no source line (.vc-exhibit__source): say where its figures come from`);
    else if (!sources.some(Boolean)) out.push(`${name}'s source line is empty`);
    const points = withClass(e.html, 'is-point').length;
    if (points > 1) out.push(`${name} marks ${points} points (.is-point): an exhibit marks one at most`);
  });
  return out;
}
