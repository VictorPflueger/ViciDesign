---
version: 1
slug: "src-docs-layout-html"
primary_target: "src/docs/layout.html"
related_targets: ["src/docs/docs.css","src/docs/docs.js","src/docs/pages/index.html"]
---

# Surface brief: the documentation site (shell, home and every docs page)

## Scope and mode

Read. Every page of the Vici docs, from the shell (`src/docs/layout.html`, `docs.css`, `docs.js`) to the home page and the section pages, rebuilt in the Exhibit world after the system (Phase 5). The prototype screen (Operate) has its own brief; the landing starter (Persuade) and reports (Read, printed) get theirs.

## Audience, job, constraints

- Audience: Victor, coming back after weeks on other work, and AI agents that start every session cold; a partner or colleague sometimes reads a guideline to judge how Victor works.
- Job: look up a rule, a class or a token and copy it. From any page, search finds a class or a token in one step; Getting started hands over a starter that passes every check; each component page leads with its class string and code.
- Constraints: Fixed keeps the marks byte-identical, the "Built by" byline at the end of every page and Vertex's goal node `#c77d74`. Relative links only, so the site works from disk and on GitHub Pages. WCAG 2.2 AA in both themes, full keyboard use, visible focus, reduced motion, forced colours, reflow at 320 px, no text under 13 px. British English (`en-GB`). Nothing third-party; the search index is a static file the build writes.

## Chosen direction and memorable moment

Exhibit, chosen by Victor at Stop 1 and recorded in the prototype screen's brief and DESIGN.md. Docs pages are exhibits: an action title, numbered exhibits with captions, sources where a figure has one. The memorable moment: press `/`, type `vc-stat` or `--vc-highlight`, and land on the section that documents it, the result you chose under the highlighter as the current row.

## Layout and states (Plan section 4, approved at Stop 2)

- Band (merlot, 60 px): Vertex and the wordmark (home), the four sections (Start, Guidelines, Components, Brand) with the rose mark under the current one, search, theme.
- Left: the current section's pages only, the section's name over an ink rule, the page on show under the highlighter. Right, from 1200 px: On this page. Footer: the byline.
- Phone: the band keeps Vertex, search and theme; under it a strip names the section and the page, and the section's pages sit behind a menu button that also reaches the other sections.
- Search: a dialog over the page; results as rows between hairlines, each with its kind (page, section, class, token) and where it lives; the current result under the highlighter; no results says so and offers the A–Z index of classes.
- 404: says the page was not found, offers search and the four sections. Moved addresses keep a redirect page that links to the new one.

## Open decisions

- None for the shell. Component pages are family pages, code first, with a generated A–Z class index (D8).
