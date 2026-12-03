// DESIGN.md, Vici's one design contract (the brief): Impeccable's documenter writes it from the built world,
// in the DESIGN.md format, and its frontmatter carries the light theme's colours, each named after its
// semantic token (bg, text, accent, band, point, highlight, marker …). `node scripts/build.mjs --check` holds
// that block to src/tokens/tokens.json, so the contract can never describe colours the system doesn't ship.

/** The colours in DESIGN.md's frontmatter as [name, value] pairs, or null without frontmatter or a colors block. */
export function designColours(md) {
  const fm = md.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) return null;
  const block = fm[1].match(/^colors:[ \t]*\r?\n((?:[ \t]+.*(?:\r?\n|$))+)/m);
  if (!block) return null;
  return [...block[1].matchAll(/^[ \t]+([\w-]+):[ \t]*["']?(#[0-9a-fA-F]{3,8})["']?/gm)].map((m) => [m[1], m[2].toLowerCase()]);
}

/** Problems with DESIGN.md (its text, or null when the file is missing) against the light theme's roles. */
export function designMdProblems(md, light) {
  if (md == null) return ["DESIGN.md is missing: Impeccable's documenter writes it from the built world"];
  if (!/^---\r?\n[\s\S]*?\r?\n---/.test(md)) return ['DESIGN.md has no frontmatter'];
  const colours = designColours(md);
  if (!colours) return ['DESIGN.md: the frontmatter has no colors block'];
  const problems = [];
  if (colours.length < 4) problems.push(`DESIGN.md: the frontmatter names ${colours.length} colours; name the light theme's main roles`);
  for (const [name, hex] of colours) {
    if (!(name in light)) problems.push(`DESIGN.md: colors.${name} is not a light-theme semantic token; name each colour after its token`);
    else if (String(light[name]).toLowerCase() !== hex) problems.push(`DESIGN.md: colors.${name} is ${hex}, the token is ${String(light[name]).toLowerCase()}`);
  }
  return problems;
}
