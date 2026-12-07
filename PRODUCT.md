# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Only Victor Pflüger and the AI agents working for him build with Vici.

- Victor, a consultant for data science and AI at Detecon (Deutsche Telekom), builds agentic-AI prototypes, demos and challenges that partners and clients see in meetings or open from a link. He comes back to Vici after weeks on other work.
- AI agents (Claude) building for Victor. Every session starts cold, so they need exact tokens, class names, rules and copyable code.
- Colleagues, partners and clients never build with Vici; they judge Victor's work through his prototypes and through Vici's documentation. Partners also present his prototypes in meetings.

## Product Purpose

Vici is Victor's personal design system: one stylesheet, an optional script, tokens, icons, starters and generated themes for Power BI, Streamlit, Python and Tailwind. It makes his prototypes, demos, challenges and websites one family that is visibly his, and it carries the rules his prototypes' reviews taught him.

The documentation is the reference for building with Vici and, for colleagues, evidence of how Victor works.

Success: from a cold start, by an agent or by Victor, to a working page that is visibly Victor's, in five minutes.

## Positioning

A one-person system. Every surface built with it says Victor built it, and every prototype, demo, challenge and showcase opens with a guide that explains it and tells a presenter what to show, what to say and how long it takes. The behaviour that real prototype reviews taught it ships as rules the build checks: the AI notice before a live model run, keys and inputs kept for the session only, names instead of record ids, a count that opens what it counts, key figures that never contradict the screen, targets of at least 40 px, printable reports.

## Operating Context

- Prototypes are shown on projectors, laptops and phones, often presented by a partner; first-time viewers open them from a link.
- Plain HTML and CSS with an optional script: no framework, nothing to install or build for the people using it. Pages work from a vendored `vici/` copy and offline; loading Vici from jsDelivr stays an option where a page allows it.
- Some prototypes run under a content security policy that allows only their own files, so Vici loads nothing from a third-party host.
- Prototypes built on Vici keep a pinned copy in `vici/` and move to a new version later, in their own repositories.
- The sources live in `src/`; `node scripts/build.mjs` generates `dist/`, the documentation, the starters, the logos and the integrations, and `npm run check` and `npm run check:render` verify them. The docs run on GitHub Pages from `main` and from disk.
- The docs are in British English. A prototype is British English or German throughout.

## Capabilities and Constraints

- 1.x, as evidence of what Vici does: about fifty components, among them those built for prototypes (risk matrix, horizon strip, framework view, ring, drop zone, live-run dialog, report); 86 icons; light and dark themes; four starters (app, dashboard, landing, blank); integrations; 30 checks. The inventory is in `REWORK.md`.
- Requirements from how Vici is used: plain HTML and CSS with an optional script; fonts and icons self-hosted under licences that allow redistribution; WCAG 2.2 AA for every colour pair in every theme, checked by the build; full keyboard use, visible focus, reduced motion, Windows contrast themes and reflow at 320 px; light and dark themes; British English and German with every built-in word translatable; data first (tabular figures where numbers live, a chart palette colour-blind viewers can tell apart, every number with its unit); reports that print cleanly; every rule that can be checked has a check in `npm run check`.
- 2.0 is a major version: classes and tokens may be renamed, with a migration guide from 1.x.
- Generated files are never edited by hand. Documentation links stay relative.
- No new third-party requests, trackers or frameworks.
- The docs may link to the live prototypes but show no screenshots of them.
- Open: the personal site's move to its own domain (its address lives only in `src/brand/profile.json`); the monogram, one of five options.

## Brand Commitments

- Victor's marks are fixed. The files in `assets/logo/` (Vertex, the wordmarks and the monogram) and his portrait in `assets/brand/` change only when Victor redraws them, as he did for 2.0 (square nodes, Source Serif 4 wordmarks, 7 December 2026); nobody else redraws, recolours or crops a mark. The themed inline Vertex in page headers may take the theme's text colour, and its goal node keeps `#c77d74`. Vertex is drawn in merlot `#250010` with a rose goal node, so any palette has to sit well beside it.
- "Built by" on every surface. It says plainly that Victor built it, names him unmistakably, links to his LinkedIn and his website, both with `rel="author"`, and takes the addresses only from `src/brand/profile.json`. It sits at the end of a page: in the footer or at the bottom of an app's sidebar, or, in a single-screen app that doesn't scroll, in a strip under its header; never inside the guide or a dialog. A surface that can't hold links says "Built by Victor Pflüger" with the website address. Its look is open.
- The How it works guide opens every prototype, demo, challenge and showcase; websites, the Vici docs and the landing starter don't get one. Its content and behaviour are fixed (titles, chapters, the presenting chapter, copy rules, modal behaviour, once per tab, `?guide=0` and `?guide=present`, every built-in word translatable); its look, classes and markup are open.
- Vici is Victor's, not Detecon's or Telekom's: no magenta, and nothing that borrows their corporate design.
- Canonical profiles: `https://www.linkedin.com/in/victorpflueger` and `https://github.com/VictorPflueger`. A project built with Vici doesn't link to its own repository unless that is required.

## Evidence on Hand

- Vici 1.x as it stands, evidence of what Vici is for and not a model for what it becomes: hexagons in place of circles ("cells, not circles"), merlot `#250010` with eight pastel families, Bricolage Grotesque, Inter and JetBrains Mono, flat pastel grounds. Live at `https://victorpflueger.github.io/ViciDesign/`.
- The 2.0 diagnosis in `history/V2_PLAN.md` (Appendix A) and the Phase 1 baseline in `history/REWORK.md`.
- Victor's portfolio lists 13 prototypes on its Prototypes page (the site's address is `website` in `src/brand/profile.json`). Their public repositories, such as Duty Radar and Sovereignty Assessment, are the only source of specimen data. Dispatch Lab's guide is the reference for the How it works guide.
- Victor's portrait, the Vertex logo, the wordmarks and monograms; other brands' profile logos in `assets/marks/`.
- There are no testimonials, usage figures, clients or outside adopters. Nothing of the kind may be invented.

## Product Principles

1. Every surface says who built it.
2. Every prototype explains itself and tells a presenter how to show it.
3. A cold start, by an agent or by Victor, reaches a working page without guessing.
4. Rules are exact enough to check, and the build checks them.
5. Nothing loads from a third party, and plain HTML stays correct.

## Accessibility & Inclusion

WCAG 2.2 AA for every colour pair in every theme, verified by the build; full keyboard use; visible focus; reduced motion; Windows contrast themes; reflow at 320 px; text that grows with the reader's settings. Prototypes may be in English or German, so every built-in word is translatable.
