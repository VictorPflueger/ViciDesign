---
version: 1
slug: "src-starters-app-html"
primary_target: "src/starters/app.html"
related_targets: ["src/starters/dashboard.html","src/starters/blank.html"]
---

# Surface brief: the prototype screen (app, dashboard and blank starters)

## Scope and mode

Operate. The first surface of Vici 2.0's new world: the working screen of an agentic-AI prototype, built from the app, dashboard and blank starters. The docs (Read), the landing (Persuade) and reports (Read, printed) follow in the same world with briefs of their own.

## Audience, job, constraints

- Audience: a partner presenting to a client's leadership on a projector or large screen in a lit room; later the same link opened alone on a laptop or a phone.
- Job: show what the agent does, what it is worth and which figure just moved, and hand the decision to a person.
- Constraints: Fixed keeps the marks byte-identical, the "Built by" byline at the end of every page, and the How it works guide's titles, chapters and behaviour. WCAG 2.2 AA in both themes, offline from a vendored `vici/` copy, nothing third-party, British English and German, tabular figures, every number with its unit, clean print.

## Chosen direction and memorable moment

Exhibit, chosen by Victor at Stop 1 on 3 December 2026. The memorable moment: a decision lands and the rose highlighter draws across the key figure that moved, while the same figure is the only marked element in the exhibit below.

## Direction contract

THESIS: Every Vici screen is a consulting exhibit: one claim as its title, one exhibit that proves it, the point marked and everything else grey, a source line underneath. It refuses the dashboard of equal tiles and the SaaS AI screen of dark sidebar, violet sparkle and glass cards.

OWN-WORLD: White paper; Vertex's merlot `#250010` as ink and as the tracker band; the goal node's rose `#c77d74` as the one highlighter (the claim's figure, the current step, the current row) and nowhere else; warm greys for everything that is not the point. Source Serif 4 for claims and figures, Source Sans 3 for interface and exhibits, Source Code Pro for code. Square corners, hairline rules, numbered exhibit captions over an ink rule, a source line under every exhibit. Night: merlot-black paper, rose point.

STORY: Across the room the viewer reads the claim and its marked figure, sees the one exhibit that proves it, trusts it because its source sits underneath, and sees that only the person's decision moves the key figures. Alone later, every count opens what it counts.

FIRST VIEWPORT: At 1280 × 720: the 60 px merlot band with the product's name, SIMULATION, the run's steps as the deck's tracker (rose underline on the current step), language, How it works and theme. Below, left, the action title in serif at about 36 px, two lines at most, its figure highlighted, one sentence of account under it; right, the key figures as serif numerals, label above, qualifier below. Then two exhibits side by side at 7:5, each captioned "Exhibit n.m" over an ink rule, the point in merlot, the rest grey, its source line under it. At the bottom the "Your turn" bar with the one primary action, then the byline strip.

FORM: Exhibit, the consulting exhibit page: first of seven on the ordered list (the roll, degraded, assigned the sixth, Abfahrt; Victor chose Exhibit). seed:a0b6b42433796f24

Signature interaction and motion grammar (code-led): the highlighter draws left to right across a figure that a decision changed (about 400 ms, ease-out) and nothing else moves on its own; interface transitions stay at 150–250 ms and only show state; under reduced motion every change appears at once with the mark in place.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved decisions (for the plan at Stop 2)

- Token and class names: keep `vc-*` or rename, with a migration guide either way.
- The colour-blind-safe chart palette beside one highlight: how many series before a chart becomes a table.
- How a dashboard with many figures keeps one point per exhibit.
- The report as a printed deck: page size, exhibit numbering, sources.
- German typography: quotation marks, number formats and hyphenation in claims.
