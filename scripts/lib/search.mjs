// The docs search and the A–Z index of classes, made from what the build has just written: the rendered pages,
// the stylesheet and the tokens. So neither can drift from the docs: a class no page shows yet is listed as such,
// and a page that starts showing a class becomes its place at the next build.

/** Every class the stylesheet defines, A to Z. */
export function cssClasses(css) {
  return [...new Set([...css.matchAll(/\.(vc-[a-z0-9_-]+)/g)].map((m) => m[1]))].sort();
}

/**
 * Where each class is shown. pages are { html, headings: [{ id, at }] } in the order of the navigation; html is a
 * page's rendered body and at is where its heading starts in it. A block's place is the section named after it
 * (vc-tooltip: #tooltip) on a page that names it, so a page that only uses it many times, as the byline's page uses
 * the tooltip, never takes over the page that documents it. A block whose name extends another block's
 * (vc-tooltip-anchor) is placed on the page with that block's section, at its own first mention there. Any other
 * block is placed on the page that names it most often (the earlier page wins a tie), at its first mention there.
 * A modifier or an element (a name with __ or --) is placed on its block's page where that page names it, else
 * where it is named most often, else with its block. Returns Map(class → { page, hash, count } or null); count is
 * how often that page names it.
 */
export function classPlaces(classes, pages) {
  const wanted = new Set(classes);
  const mentions = new Map();
  pages.forEach((page, i) => {
    for (const m of page.html.matchAll(/(?<![\w-])vc-[a-z0-9_-]*[a-z0-9]/g)) {
      if (!wanted.has(m[0])) continue;
      if (!mentions.has(m[0])) mentions.set(m[0], new Map());
      const byPage = mentions.get(m[0]);
      if (byPage.has(i)) byPage.get(i).count++;
      else byPage.set(i, { count: 1, first: m.index });
    }
  });
  const placeOf = (name) => {
    const byPage = mentions.get(name);
    if (!byPage) return null;
    // A page with a section named after the block documents it there (Overlays' Tooltip, Content's Card, Brand's
    // Byline), however often another page uses it; a block named after another one lives with it when it has no
    // section of its own (vc-tooltip-anchor with the tooltip).
    const parts = name.replace(/^vc-/, '').split('-');
    let id = '';
    let titled = [];
    for (let n = parts.length; n > 0 && !titled.length; n--) {
      id = parts.slice(0, n).join('-');
      titled = [...byPage.keys()].filter((i) => pages[i].headings.some((h) => h.id === id || h.id === `${id}-block`));
    }
    let best = null;
    for (const i of titled.length ? titled : byPage.keys()) {
      const hit = byPage.get(i);
      if (!best || hit.count > best.hit.count) best = { i, hit };
    }
    // Its own section by name; a block that lives with another one, at its first mention on that page.
    if (titled.length && id === parts.join('-')) {
      // a section named after the block, or after it with "block" (Content's Code block for vc-code)
      const own = pages[best.i].headings.find((h) => h.id === id) || pages[best.i].headings.find((h) => h.id === `${id}-block`);
      return { page: best.i, hash: own.id, count: best.hit.count };
    }
    const heading = pages[best.i].headings.filter((h) => h.at < best.hit.first).at(-1);
    return { page: best.i, hash: heading ? heading.id : '', count: best.hit.count };
  };
  // The first mention of a class on one page, under the section it falls in.
  const on = (name, i) => {
    const hit = mentions.get(name)?.get(i);
    if (!hit) return null;
    const heading = pages[i].headings.filter((h) => h.at < hit.first).at(-1);
    return { page: i, hash: heading ? heading.id : '', count: hit.count };
  };
  return new Map(classes.map((c) => {
    const block = c.replace(/(__|--).*$/, '');
    if (block === c) return [c, placeOf(c)];
    // A modifier or an element lives where its block is shown, when that page names it; otherwise where it is
    // named most often; otherwise where its block is.
    const home = placeOf(block);
    return [c, (home && on(c, home.page)) || placeOf(c) || home];
  }));
}

/** The id a token's row carries on the Tokens page: token-vc-band-height for --vc-band-height. */
export const tokenId = (name) => `token-${name.replace(/^--/, '')}`;

/**
 * The index the docs' search reads. pages are { path, title, section, description, headings: [{ id, text }] };
 * places come from classPlaces() over the same pages; tokens are { name, detail }. Each entry is
 * [kind, name, page, hash, detail]: kind p (page), s (section), c (class) or t (token), page an index into pages.
 * A class no page shows points to its row in the A–Z index; a token to its row on the Tokens page.
 */
export function searchIndex({ pages, classes, places, tokens }) {
  const at = new Map(pages.map((p, i) => [p.path, i]));
  for (const needed of ['components/classes.html', 'start/tokens.html']) if (!at.has(needed)) throw new Error(`search index: ${needed} is not among the pages`);
  const entries = [];
  pages.forEach((p, i) => {
    entries.push(['p', p.title, i, '', p.description || '']);
    for (const h of p.headings) entries.push(['s', h.text, i, h.id, '']);
  });
  for (const c of classes) {
    const place = places.get(c);
    entries.push(place ? ['c', c, place.page, place.hash, ''] : ['c', c, at.get('components/classes.html'), `class-${c}`, '']);
  }
  for (const t of tokens) entries.push(['t', t.name, at.get('start/tokens.html'), tokenId(t.name), t.detail]);
  return { pages: pages.map((p) => [p.title, p.path, p.section || '']), entries };
}

/** The index as a script: a page opened from disk can load a script but not fetch a JSON file. */
export function searchIndexScript(index) {
  return `/* The docs search index: every page, section, class and token. Generated by scripts/build.mjs; do not edit by hand. */\nwindow.ViciSearchIndex = ${JSON.stringify(index)};\n`;
}
