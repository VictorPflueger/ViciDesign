# vici, a Claude plugin

Vici is Victor Pflüger's design system for the prototypes, demos, challenges, showcases and websites he builds. This plugin gives Claude one skill, `vici`, so any session can build with Vici from a cold start: how to vendor a release into a page's `vici/` folder, the four starters, the agent brief, every token and class, each component's markup, the byline, the How it works guide and the checks a page runs before it is shared.

## Install

In Claude Code:

```sh
/plugin marketplace add VictorPflueger/ViciDesign
/plugin install vici@vicidesign
```

In Claude's apps, add the GitHub repository `VictorPflueger/ViciDesign` as a plugin marketplace and install `vici` from it.

## What is in it

- `skills/vici/SKILL.md`: when to use Vici and how to build a page with it, step by step.
- `skills/vici/references/`: the Vici 1.0.0 documentation as Markdown, the agent brief, the four starters as a page copies them, DESIGN.md and the diagram-design profile. `references/index.md` lists every file.
- `skills/vici/scripts/check-page.mjs`: runs Vici's checks on a page you built.

## Where it comes from

`node scripts/build.mjs` writes this whole folder from the repository: the skill from `src/skill/`, the references from the docs' sources, the starters and DESIGN.md. Edit those, never these files; `npm run check` fails when the two differ. The documentation is at https://victorpflueger.github.io/ViciDesign/.

Licence: the code, tokens, icons and docs are MIT; Victor Pflüger's name, portrait, logo, monogram and wordmarks are reserved. The terms are in `LICENSE`.
