// The little Markdown the repository's own notes use, as HTML: headings (#, ##, ###), paragraphs, lists whose items
// run on over indented lines, inline code, links and bold. Enough for CHANGELOG.md, which the docs publish as the
// changelog page; anything else stays text, escaped.

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** One line of Markdown text as HTML: `code`, [text](address) and **bold**; everything else escaped. */
export function inlineHtml(text) {
  const parts = text.split(/(`[^`]+`)/);
  return parts.map((part) => {
    if (/^`[^`]+`$/.test(part)) return `<code>${esc(part.slice(1, -1))}</code>`;
    return esc(part)
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (all, label, href) => `<a href="${href}">${label}</a>`)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }).join('');
}

/** A Markdown text as HTML blocks. */
export function markdownHtml(text) {
  const out = [];
  let para = [];
  let list = null; // the items of the list being read, each an array of lines
  const flushPara = () => { if (para.length) out.push(`<p>${inlineHtml(para.join(' '))}</p>`); para = []; };
  const flushList = () => { if (list) out.push(`<ul>\n${list.map((item) => `<li>${inlineHtml(item.join(' '))}</li>`).join('\n')}\n</ul>`); list = null; };
  for (const raw of text.replace(/\r\n/g, '\n').split('\n')) {
    const line = raw.trimEnd();
    const heading = line.match(/^(#{1,3})\s+(.*)$/);
    if (heading) {
      flushPara(); flushList();
      out.push(`<h${heading[1].length}>${inlineHtml(heading[2])}</h${heading[1].length}>`);
    } else if (/^[-*]\s+/.test(line)) {
      flushPara();
      if (!list) list = [];
      list.push([line.replace(/^[-*]\s+/, '')]);
    } else if (!line.trim()) {
      flushPara(); flushList();
    } else if (list && /^\s+/.test(line)) {
      list[list.length - 1].push(line.trim());
    } else {
      flushList();
      para.push(line.trim());
    }
  }
  flushPara(); flushList();
  return out.join('\n');
}
