---
name: vici
description: Vici, Victor Pflüger's design system (VictorPflueger/ViciDesign). Use it to build, restyle, review or upgrade any prototype, demo, challenge, showcase, report or website for Victor, or any page that should look like Vici or carry his "Built by" byline; for Vici's vc- classes and --vc- tokens, its starters, the How it works guide and key figures; for charts and themes in Vici's palette (Streamlit, Power BI, Python, Tailwind); and for diagrams in Vici's diagram-design profile.
---

# Vici

Vici 2.0.0 is the design system of every prototype, demo, challenge, showcase and website Victor Pflüger builds: one stylesheet, an optional script, tokens, 86 icons, four starters and themes for Streamlit, Power BI, Python and Tailwind. It is plain HTML and CSS with nothing to install or build. Each page keeps its own copy of Vici in a `vici/` folder beside it, so it works offline and under a security policy that allows only its own files.

Every screen is a consulting exhibit: one claim as its title with its figure under the highlighter, numbered exhibits that prove it, grey with one point, a source line under each, and a decision bar where a person decides. White paper, merlot ink, a rose highlighter, Source Serif 4 for claims and figures, Source Sans 3 for everything else, square corners and hairline rules.

`<skill>` below is this skill's folder, the base directory named when the skill loads. Everything it points to is in `<skill>/references/`, written from the Vici 2.0.0 sources, so it matches the release below; [references/index.md](references/index.md) lists every file.

## Name the surface first

| Surface | Starter | Opens with a How it works guide | Key figures |
| --- | --- | --- | --- |
| Prototype: an agent works, a person decides | [references/starter-app.html](references/starter-app.html) | Yes, "How the prototype works" | Two to four |
| Demo of figures and charts | [references/starter-dashboard.html](references/starter-dashboard.html) | Yes, "How the demo works" | Two to four |
| Prototype you lay out yourself, under a strict security policy | [references/starter-blank.html](references/starter-blank.html) | Yes, "How the prototype works" | Two to four |
| Website, such as Victor's personal site | [references/starter-landing.html](references/starter-landing.html) | No, websites have none | None needed |

A challenge opens with "How the challenge works" and a showcase with "How the showcase works". A German page says "So funktioniert der Prototyp" (die Demo, die Challenge, der Showcase), labels its byline "Erstellt von" and captions its exhibits "Abbildung".

A page that already exists gets the three lines of [references/start-getting-started.md#existing-page](references/start-getting-started.md#existing-page) in its head, the byline at its end and, if it is a prototype, a guide; from there the steps below apply as they do to a starter.

## Build a page

1. For a prototype, demo, challenge or showcase, read [references/brief.md](references/brief.md) in full before you write any markup. It is the procedure, step by step, each step ending on the state that shows it is done; the steps here add where this skill keeps what the brief names. Done when you can name the brief's three things and the reader it builds for.
2. Put Vici beside the page. In the page's folder, from the release this skill was written from (the brief's step 1, pinned to that release):

   ```sh
   git clone --depth 1 --branch v2.0.0 https://github.com/VictorPflueger/ViciDesign.git ../ViciDesign
   mkdir vici && cp -R ../ViciDesign/dist ../ViciDesign/assets vici/
   ```

   When git finds no tag `v2.0.0`, clone without `--branch` and check that `../ViciDesign/package.json` reads `"version": "2.0.0"`. The clone also holds the checks of step 6. A page that may load files from another server can link Vici from jsDelivr instead, as [references/start-getting-started.md#jsdelivr](references/start-getting-started.md#jsdelivr) shows; a prototype keeps its own copy. Done when `vici/dist/vici.css` and `vici/assets/fonts/` sit beside the page.
3. Copy the surface's starter: `cp <skill>/references/starter-app.html index.html`. Its links already lead into `vici/`. Done when the page opens from disk with its byline and, for a prototype, its guide.
4. Lay the screen out top to bottom as [references/start-prototypes.md#page-structure](references/start-prototypes.md#page-structure) shows: the band, the claim with its key figures, the exhibits, the decision bar, the byline. Take each part's markup from the component pages, which give the code first:

   | Part | Reference |
   | --- | --- |
   | Claim, highlighter, key figures, exhibit, bars, decision bar | [references/components-exhibits.md](references/components-exhibits.md) |
   | Band and the run's steps, tabs, side navigation, footer | [references/components-navigation.md](references/components-navigation.md) |
   | Buttons, toggles, segmented control | [references/components-actions.md](references/components-actions.md) |
   | Fields, chips, checkboxes, switches, drop zone | [references/components-forms.md](references/components-forms.md) |
   | Tables, counts that open what they count, sparklines, risk matrix, horizon strip | [references/components-data.md](references/components-data.md) |
   | Cards, tags, badges, timelines (a sequence exhibit), lists | [references/components-content.md](references/components-content.md) |
   | Alerts, callouts with the AI's mark, toasts, progress, empty states | [references/components-feedback.md](references/components-feedback.md) |
   | Dialogs, drawers, menus, tooltips, the live-run dialog | [references/components-overlays.md](references/components-overlays.md) |
   | How it works guide: titles, chapters, markup, two languages | [references/components-guide.md](references/components-guide.md) |
   | Framework view and ring | [references/components-framework.md](references/components-framework.md) |
   | Report, printed as a deck on A4 landscape | [references/components-report.md](references/components-report.md) |
   | The byline's markup for any page | [references/brand-profile-links.md#byline-anywhere](references/brand-profile-links.md#byline-anywhere) |

   Look a class up in [references/components-classes.md](references/components-classes.md), which names the page that shows it, and a token in [references/start-tokens.md](references/start-tokens.md). Done when the first view at 1280 × 720 shows the band, the claim with its figure, the key figures, the first exhibit and the decision bar.
5. Keep the rules: the brief's step 5 for a prototype, the look in [references/design.md](references/design.md) and the words in [references/guidelines-writing.md](references/guidelines-writing.md) for every surface. Done when every rule that applies holds on every screen.
6. Check the page from its folder:

   ```sh
   node <skill>/scripts/check-page.mjs index.html
   ```

   It lists any name from Vici 1.x the page still uses and runs the byline, writing, guide, AI notice, exhibit and count checks, and the check of each part the page uses, from the clone in `../ViciDesign`; `--vici <path>` points at another clone and `--website` leaves out the guide. Then test the guide in a browser with `node ../ViciDesign/scripts/check-guide-render.mjs . index.html`, and look at the page at 1920 × 1080 and 1280 × 720 in both themes. Done when the last line reads PAGE OK and nothing on screen is cut off or overlaps.
7. Review it cold, as the partner who presents it tomorrow, the way [references/brief.md](references/brief.md) ends: the One Thing, every step walked as the dumbest user possible, then a verdict with cut, fix and keep lists. Done when the verdict reads ready.

## What every page keeps

Every surface ends with Victor's byline: "Built by", his portrait and name linking to LinkedIn and a globe linking to his website, both links with `rel="author"`. Copy it from a starter or from [references/brand-profile-links.md#byline-anywhere](references/brand-profile-links.md#byline-anywhere), because its addresses come from Vici's profile. A single-screen app that doesn't scroll carries it in the strip under the band. A prototype, demo, challenge or showcase also opens with its How it works guide and shows two to four key figures at the top right that the guide explains, as the brief's "three things" set out.

The words are British English or German throughout, every number with its unit. Figures come from the page's own data, open source or synthetic and labelled so; a page links to its sources and to Victor's other work, and its own repository stays unlinked unless people are meant to install from it.

## Your own CSS

Vici's classes already keep its look; a page's own rules keep it too when they take every value from a token (`var(--vc-space-4)`, `var(--vc-text-muted)`), keep corners square, draw rules as 1 px hairlines, give a shadow only to what floats above the page, colour one point per exhibit and leave the rest grey, keep text at 13 px or more and targets at 40 px or more, set labels in sentence case, and transition colour, opacity and transform only. Both themes, light and dark, read every token, so a value written out breaks one of them. [references/design.md](references/design.md) holds the whole look, its named rules and its don'ts.

## Upgrade a page to a newer Vici

Replace `vici/dist/` and `vici/assets/` with the folders of the newer release, then run step 6 again. A page built on 1.x moves as [references/start-migration.md](references/start-migration.md) sets out: step 6's first check lists every 1.x name the page still uses with what takes its place, and the guide lists them all. Across a later major version, read that release's migration guide and `CHANGELOG.md` in its clone first, because classes and tokens change names.

## Charts, themes and diagrams

The Streamlit, Power BI, Python and Tailwind themes are files in the clone's `integrations/`, generated from the same tokens; [references/start-integrations.md](references/start-integrations.md) says how to use each. A chart starts grey and colours its one point, as [references/guidelines-data-viz.md](references/guidelines-data-viz.md) explains.

The diagram-design skill draws Vici's diagrams with the profile in [references/diagram-design-vici.md](references/diagram-design-vici.md). To restore it in a new session, copy it to its library and name it in the project:

```sh
mkdir -p ~/.diagram-design/profiles && cp <skill>/references/diagram-design-vici.md ~/.diagram-design/profiles/vici.md
printf 'profile: vici\n' > .diagram-design
```
