// llms.txt (llmstxt.org): the docs as an agent reads them first. What Vici is, what every page built with it keeps,
// the five starters, then every docs page as a link with its description, grouped by section. It is written from the
// same front matter and starter files the site is built from, so it follows the pages, and its addresses are absolute,
// under the docs' address (package.json's homepage), because an agent reads it away from the site.
// The build writes it to the root; build --check fails when it is edited by hand (gate G37).

const NUMBER_WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const inWords = (n) => NUMBER_WORDS[n] ?? String(n);

/**
 * The text of llms.txt.
 * @param {object} o
 * @param {string} o.docsUrl  the docs' address, ending in a slash
 * @param {string} o.version  Vici's version, from package.json
 * @param {string} o.repo     the repository's address
 * @param {string[]} o.sections  the docs' sections, in order
 * @param {{path: string, meta: {title: string, description?: string, section?: string}}[]} o.pages  every page to list, in order
 * @param {{name: string, label: string, file: string, purpose: string, guide: string}[]} o.starters  the starters, in order
 * @param {number} o.icons  how many icons the set holds
 * @param {string} o.vendorDir  the folder a page keeps Vici in
 */
export function renderLlms({ docsUrl, version, repo, sections, pages, starters, icons, vendorDir }) {
  if (!/^https:\/\/.+\/$/.test(docsUrl || '')) throw new Error(`llms.txt: the docs' address must be an https address ending in a slash, not "${docsUrl}"`);
  const url = (path) => docsUrl + (path === 'index.html' ? '' : path);
  const line = (title, path, text) => `- [${title}](${url(path)})${text ? `: ${text}` : ''}`;
  const sentence = (s) => (/[.!?]$/.test(s) ? s : `${s}.`);
  const out = [];
  out.push('# Vici', '');
  out.push(`> Vici is Victor Pflüger's design system for the prototypes, demos, challenges and websites he builds: one stylesheet, an optional script, tokens, ${icons} icons, ${inWords(starters.length)} starters and themes for Power BI, Streamlit, Python and Tailwind. It is plain HTML and CSS with nothing to install, and every page keeps its own copy of Vici beside it. Version ${version}.`, '');
  out.push('Every page built with Vici keeps these:', '');
  out.push(`- Vici in a \`${vendorDir}\` folder beside the page: \`dist/\` and \`assets/\` from ${repo}, copied unchanged.`);
  out.push('- Victor\'s byline at the end of the page: "Built by", his name linking to LinkedIn and a globe linking to his website, both links with `rel="author"`.');
  out.push('- A prototype, demo, challenge or showcase opens with its How it works guide.');
  out.push('- Class names start with `vc-`, custom properties with `--vc-`.', '');
  out.push(`To build a prototype, demo, challenge or showcase, read the brief first: ${url('start/prototype-brief.md')}`, '');
  out.push(`For a Claude project that designs and builds with Vici, the project instructions say which skill leads each phase: ${url('start/project-instructions.md')}`, '');

  out.push('## Get Vici', '');
  out.push('In a terminal, in an empty folder for the page:', '');
  out.push('```sh', `git clone --depth 1 --branch v${version} https://github.com/VictorPflueger/ViciDesign.git ../ViciDesign`, `mkdir ${vendorDir.replace(/\/$/, '')}`, `cp -R ../ViciDesign/dist ../ViciDesign/assets ${vendorDir}`, '```', '');

  out.push('## Starters', '');
  out.push(`Each starter is a whole page. From a clone of the repository beside your page, this copies one with its links into \`${vendorDir}\`: \`sed 's#="\\.\\./#="${vendorDir}#g' ../ViciDesign/starters/app.html > index.html\``, '');
  for (const s of starters) out.push(line(s.label, `starters/${s.file}`, `${sentence(s.purpose)} ${s.guide ? `Opens with ${s.guide}.` : "No guide: websites don't get one."}`));
  out.push('');

  for (const section of sections) {
    const list = pages.filter((p) => p.meta.section === section);
    if (!list.length) continue;
    out.push(`## ${section}`, '');
    for (const p of list) out.push(line(p.meta.title, p.path, p.meta.description || ''));
    out.push('');
  }
  const rest = pages.filter((p) => !p.meta.section && p.path !== 'index.html');
  if (rest.length) {
    out.push('## Optional', '');
    for (const p of rest) out.push(line(p.meta.title, p.path, p.meta.description || ''));
    out.push('');
  }
  return `${out.join('\n').trimEnd()}\n`;
}
