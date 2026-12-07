// Short forms are checked (guidelines/writing.html#short-forms). A pure function, so a prototype's own tests can
// import it: import { shortFormProblems } from '<ViciDesign>/scripts/lib/shortforms.mjs'.
//
// shortFormProblems(html, glossary, { allow }) reads a page, or one step of it, and reports every short form the room
// can't expand: a word with two capitals or more, such as DVDV, BStatG, IT.NRW or eID, that
//   - isn't written out where it first appears: right after it, in brackets, its long form or a few words of two or
//     more ("DVDV (Deutsches Verwaltungsdiensteverzeichnis)"), or right before it, the long form with the short one in
//     brackets ("Deutsches Verwaltungsdiensteverzeichnis (DVDV)");
//   - or, when a glossary is given, isn't in it: glossary is a list of terms, or of entries { term, forms }, the
//     prototype's list of every short form and unfamiliar name with its long form and source.
// allow lists what passes without either: by default the brief's EU, USA, KI, AI, IT and the legal forms (GmbH, AG, SE,
// KG), and the names everyone knows that a byline and a page's links carry (LinkedIn, GitHub). A word set in capitals
// (SIMULATION) and a unit (MB, GHz) are no short forms. Code, preformatted text, quotations (q, blockquote, cite) and
// anything marked data-vc-verbatim stand as a source writes them and are left out. A page in steps is checked step by
// step: pass each step's markup. The caller passes the page without its comments, as check-page.mjs does.

export const SHORT_FORM_ALLOW = ['EU', 'USA', 'US', 'UK', 'KI', 'AI', 'IT', 'GmbH', 'AG', 'SE', 'KG', 'OK', 'LinkedIn', 'GitHub', 'YouTube', 'PowerPoint'];
const TOKEN = /(?<![\p{L}\p{N}])[\p{L}\p{N}][\p{L}\p{N}.&-]*[\p{L}\p{N}](?![\p{L}\p{N}])/gu;
const caps = (w) => (w.match(/[A-ZÄÖÜ]/g) || []).length;

/** The page's words in reading order, without what a source writes verbatim. */
function visibleText(html) {
  return html
    .replace(/<(script|style|pre|code|svg|q|blockquote|cite)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<([a-z][\w-]*)\b[^>]*\bdata-vc-verbatim\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ');
}

/** Problems with the short forms on a page or a step; an empty list means every one is written out (and listed). */
export function shortFormProblems(html, glossary = null, { allow = SHORT_FORM_ALLOW } = {}) {
  const out = [];
  const text = visibleText(html);
  const allowed = new Set(allow);
  const listed = glossary ? new Set(glossary.flatMap((e) => (typeof e === 'string' ? [e] : [e.term, ...(e.forms || [])]))) : null;
  const seen = new Set();
  for (const m of text.matchAll(TOKEN)) {
    const word = m[0].replace(/[.-]+$/, '');
    if (caps(word) < 2 || word.length > 24 || allowed.has(word) || seen.has(word)) continue;
    if (/^\d|^[A-ZÄÖÜ0-9-]+\d$/.test(word) && caps(word) < 3) continue;
    // A word set in capitals, such as a SIMULATION badge, is no short form; nor are units: 20 MB, 5 GHz, 3 MWh.
    if (/^\p{Lu}{8,}$/u.test(word) || /^(?:[kMGTP]?B|[kMG]?Hz|[kMGT]?Wh?|[kMG]?bit)$/.test(word)) continue;
    seen.add(word);
    const after = text.slice(m.index + m[0].length, m.index + m[0].length + 160);
    const before = text.slice(Math.max(0, m.index - 160), m.index);
    // Written out: "SF (long form …)" or "SF: long form" in brackets after it, or "long form (SF)".
    const writtenAfter = /^[\p{L}\p{N}-]*\s?\(([^()]{3,})\)/u.exec(after);
    const outAfter = writtenAfter && writtenAfter[1].trim().split(/\s+/).length >= 2;
    const outBefore = /(\p{L}[\p{L}\p{N}-]*\s+){1,}\p{L}[\p{L}\p{N}-]*\s?\($/u.test(before) && /^\)/.test(after);
    if (!outAfter && !outBefore) out.push(`short form "${word}" isn't written out where it first appears ("${text.slice(Math.max(0, m.index - 20), m.index + m[0].length + 30).trim()}")`);
    if (listed && !listed.has(word)) out.push(`short form "${word}" isn't in the glossary`);
  }
  return out;
}
