# Assessment A: design review of the Getting started page

Target: `start/getting-started.html` (source `src/docs/pages/start/getting-started.html`, layout `src/docs/layout.html`, styles `dist/vici.css` and `src/docs/docs.css`), served at http://127.0.0.1:8765/start/getting-started.html. I looked at full-page renders at 1280×800 and 375×812 in light and dark themes, plus 1100 and 320 px widths, keyboard order, focus, the demo's copy, the theme toggle and the mobile drawer. I also followed the page as a newcomer would, with throwaway pages under /tmp.

## Design specificity verdict

The composition is the standard documentation template: a top bar with logo, version tag and four section links; a left rail of icon-and-label links in titled groups; a centred column of H2 sections divided by hairlines; an "On this page" rail; previous and next cards; a footer. Docusaurus, Nextra, Starlight and Mintlify all ship this layout. An unrelated product could reuse it unchanged by swapping the colours and the display font. Vici's identity lives only in the skin and the small details, and there it is made with real care: merlot ink on a warm `#fbf7f5` ground, Bricolage Grotesque headings, hexagonal active markers in the header, rail and contents, a hexagonal focus ring on the icon buttons, the honeycomb stage behind the demo, and the hexagon-cropped portrait in the "Built by" byline. On a reading surface, the world should commit fully in the frame: the masthead, the section openers and, above all, the way code is set. Here the frame is generic. The code this page exists to hand over sits in plain pale boxes with no file label, no copy control and no highlighting, which makes them the least Vici-looking objects on the page. Cover the name and this is any product's docs in a wine colourway. The missed opportunity is specific to Vici. The page says "Plain HTML already looks right" but never shows the page you are about to make. Instead it shows a row of five unrelated components. The result could have been framed the way Victor's prototypes are framed: header, honeycomb, byline.

## Nielsen heuristics

All ten apply. This is a documentation (Read) surface, not a Persuade or Experience surface, so the mode rule allows no n/a.

| # | Heuristic | Score | Key issue and its next point |
|---|-----------|-------|------------------------------|
| 1 | Visibility of System Status | 3 | Where you are is shown three times, with hexagon markers in the header, rail and scroll-tracking contents, and the demo's copy confirms. Below 1280 px the in-page position disappears (F16). The page never shows what a working result looks like (F11). The theme tooltip doesn't reflect its state (F22). F16, F11, F22 -> 4 |
| 2 | Match Between System and Real World | 3 | Precise, mostly plain British English, roughly in install, example, next-steps order. But the "where to start" choice comes after the code (F10), one of three routes is a non-option with an elided path (F19), and internal names go unexplained (F23). F10, F19, F23 -> 4 |
| 3 | User Control and Freedom | 3 | Navigation is everywhere. Escape closes the mobile drawer and returns focus, and the theme and disclosure can be reversed. There is no contents list or back-to-top on phones and laptops (F16), and headings have no anchors (F21). F16, F21 -> 4 |
| 4 | Consistency and Standards | 2 | Only the demo's code gets Copy and highlighting (F1). Four places on the page describe the file set and disagree about it (F5). The demo contradicts its own paragraph (F14). The docs' own head doesn't follow the advice the page gives (F24). F1, F5, F14, F24 -> 3 |
| 5 | Error Prevention | 2 | The version pin is injected by the build and there is a relative-path warning. But the minimal page omits the mandatory byline (F2), the first route listed breaks prototypes' rules (F4), the key snippets must be selected by hand and are clipped (F1, F8), and copying the tree literally gives a 404 (F5). F2, F4, F1, F8, F6 -> 3 |
| 6 | Recognition Rather Than Recall | 2 | To use the CDN, the reader must carry the snippet from section 1 into the local-path page in section 2 (F7). Nothing says where `dist/` comes from (F3). F3, F7 -> 3 |
| 7 | Flexibility and Efficiency of Use | 2 | The skip link, contents and pager are good. The biggest shortcut for this page, Copy on the snippets, is missing (F1), and there is no search (F18) and no heading anchors (F21). F1, F18, F21 -> 3 |
| 8 | Aesthetic and Minimalist Design | 2 | Visually calm and well set, but informationally overloaded: about 45% of the article is reference or maintainer material (F13). The CSP detour sits inside the main step (F9). The only coloured emphasis lands on the least important note and glares in dark mode (F15). Nothing marks the main path (F20). F13, F9, F15, F20 -> 3 |
| 9 | Help Users Recognize, Diagnose, and Recover from Errors | 2 | "Copy failed" names the failure and `policyProblems(html)` diagnoses CSP problems. Nothing helps with an unstyled page, fallback fonts, a missing theme script or a missing CDN tag (F12). F12 -> 3 |
| 10 | Help and Documentation | 2 | Well written and well linked, but there is no site search (F18), no source for the files (F3), the next steps are buried mid-page (F10), and half the page is reference material (F13). F3, F10, F18 -> 3 |
| **Total** | | **23/40** | **Acceptable (20–27)** |

## Cognitive load

Checklist (7 of 8 fail, two of them partly). That counts as high cognitive load.

- Single focus: **fail**. The cold-start task competes with maintainer commands, a brand and legal file inventory, design rationale and browser support (F13), and the CSP detour sits inside the main step (F9).
- Chunking (≤4 per group): **fail**. "Know the files" has 11 rows; the rail groups hold 7, 11 and 10 links; the contents list has 7 entries; "Left out on purpose" has 5 rows; the browser-support sentence lists 7 platform features.
- Grouping: **pass** visually (H2 and hairline sections, tables, callout), with semantic slips: the files table mixes usage files with brand and legal assets, and a header-logo instruction sits under "Start from a blank page".
- Visual hierarchy: **fail (partly)**. The headings are well differentiated, but nothing marks the main path. The blank-page block looks the same as the maintainer command block, and the only coloured emphasis is the font-privacy note, which is the brightest object on the page in dark mode.
- One thing at a time: **fail (partly)**. The start-point decision (blank page, starter or prototype brief) comes up after the reader has already copied the blank page.
- Minimal choices (≤4): **fail**. See the decision points below.
- Working memory: **fail**. The reader has to bridge the CDN snippet in section 1 and the local-path page in section 2, and `vici-theme.js` appears only inside the page code.
- Progressive disclosure: **fail**. Everything is expanded; only the demo's HTML is folded.

Decision points with more than 4 visible options:

- Left rail: 31 links, always expanded. Start has 7, Guidelines 11, Components 10, Brand 2, plus Overview. On the mobile drawer, Components and Brand are below the fold.
- "On this page": 7 entries.
- "Know the files": 11 rows to answer "which file do I need?", and the one file the minimal page adds, `vici-theme.js`, is not among them.
- After the minimal page, two paragraphs (source lines 65–66) offer about six routes: Starters (app, dashboard, landing, blank), Build a prototype, the blank starter, `policyProblems(html)` and the two-image logo pattern.
- "Left out on purpose": 5 rows.
- Keyboard: after the skip link there are 37 tab stops in the header and rail before the first content stop. The skip link, first in order, mitigates this.

## Emotional journey

- **Arrival: confident.** A big Bricolage "Getting started" and a lead that promises ease: no framework, no build step, one stylesheet.
- **First valley, still in the first viewport.** "Choose one of three sources." The first code block, the CDN pair, is cut off at `…/dist/v` at 1280 px and at `cdn.jsdeli` at 375 px, and it has no copy button. The first thing the reader is asked to take is clipped and has to be selected by hand.
- **Second valley.** "From GitHub Pages" turns out to be a route you shouldn't use, with an elided path. "As a local copy" says "copy `dist/` and `assets/fonts/`" without saying from where.
- **A moment of reassurance.** The privacy callout reads well, but in dark mode it is a pale-blue slab that out-shines the H1.
- **Muted peak.** "Start from a blank page" is the most valuable moment: the full 21-line page. But there is no copy button, no rendered result and no "you should now see…", so the promise "Plain HTML already looks right" is asserted rather than shown. A paragraph of CSP rules and a stray logo instruction follow immediately.
- **The one moment of delight.** The live demo on the honeycomb stage, where Copy turns into "Copied" with a tick.
- **Long descent.** From "Know the files" to the pager is 2,262 px of reference material at 1280 px (3,206 px at 375 px): eleven files including the portrait and the Invertocat, build commands, components left out, browser features.
- **End (peak-end).** The last thing read is a limitation: "the hexagon shapes and some interactive details may be missing". There is no "you now have a working page; next, …" block, and the pager offers only Build a prototype. The byline in the footer is a warm last touch, but it is small and below the fold.

## Strengths

1. **The signature reaches the small details with precision.** Hexagon markers mark the active item in the header, the rail and the contents (crisp at 4× zoom, 9×7.8 px in the contents). The icon buttons get a hexagonal focus ring, the byline's portrait is cropped as a hexagon, the callout carries a hexagon icon cell, and the demo sits on a honeycomb stage. "Cells, not circles" holds down to the smallest marker.
2. **The accessibility basics are solid.** Every text pair I measured is at least 5.49:1 in the light theme and at least 8.04:1 in the dark theme. A 2 px focus outline is visible everywhere. The skip link is the first tab stop. Opening the mobile drawer moves focus to the current page; Escape closes it and returns focus to the toggle. Code and tables that overflow are made keyboard-focusable automatically (`dist/vici.js:419–437`). The theme toggle uses a stable label with `aria-pressed`.
3. **What the page does say is true.** I copied its 21-line page into the documented folder layout. It rendered fully styled on the first try in both themes, with Bricolage Grotesque and Inter loaded, merlot buttons, the operating system's theme followed, and zero console errors. The CDN tag is injected by the build (`@v<!-- @version -->`), so it can't drift from the release. The demo's Copy has a clipboard fallback and visible success and failure states.

## Findings

| ID | Sev | Heuristic | Location | What is wrong | Fix |
|----|-----|-----------|----------|---------------|-----|
| F1 | P1 | 7, 5, 4 | `src/docs/pages/start/getting-started.html:19–20` (CDN pair) and `:44–64` (minimal page); compare built `start/getting-started.html:128` | The two snippets this page exists to hand over have no Copy control and no highlighting, while the demo's HTML below has both. The page's main action is selecting by hand, inside a horizontal scroller on mobile. | Give every code block in the prose the demo's copy control (a `data-vc-copy` button bound to the block's id) and the same token highlighting. Better still, set them as a labelled file block (`index.html`, `<head>`). |
| F2 | P1 | 5 | `getting-started.html:44–64` ("This is the smallest complete page") | The minimal page has no "Built by" byline. PRODUCT.md makes the byline non-negotiable on every surface, Build a prototype's review checks it with `bylineProblems(html)`, and the blank starter carries it (`starters/blank.html:48`). An agent that follows this page produces a page that fails the project's own check. | Add the byline to the minimal page. Alternatively, label the block "structure only; ship from the blank starter" and link the starter right there. |
| F3 | P1 | 10, 6 | `getting-started.html:26` ("copy `dist/` and `assets/fonts/` into your project"); meta description at `:7` | Nothing says where the files come from: no repository URL, clone command or archive. The page's own description promises "a clone of the repository" and never gives it. The only repository link on the whole site is on Build a prototype. A cold start has to infer the repository from the jsDelivr path. | Add the repository URL and one exact command, e.g. a shallow clone of the release tag, plus the copy commands. Or link a release archive. |
| F4 | P1 | 5, 2 | `getting-started.html:14–26` (route order: CDN first) | The first route listed, the third-party CDN, is the wrong default for Victor's main output. The agent brief that links here (`start/prototype-brief.md:21`) requires a pinned copy in `vici/` and "no third-party request", and some prototypes run under a CSP that would block jsDelivr. The page never says which route suits which work, and a cold-start agent takes the first one. | Open the section with a rule: "Prototypes and demos: local copy in `vici/` (required). Websites: pinned CDN or local copy." Put the local copy first. |
| F5 | P2 | 4, 5 | CDN snippet `:19–20`; tree `:27–32`; minimal page `:51`; files table `:81–99` | The page describes the file set four ways. The CDN snippet and the tree have no `vici-theme.js`, the minimal page loads it, and the files table doesn't list it. Copying only the files the tree names gives a 404 on `vici/dist/vici-theme.js` (verified). | Keep one canonical list and add `vici-theme.js` to the tree, the table and the CDN snippet. Generate all of them from one source in `build.mjs`. |
| F6 | P2 | 5, 4 | Tree `:27–32` vs `start/prototype-brief.md:21` | The local-copy tree leaves out `assets/brand/portrait-96.jpg` and `assets/marks/`. The byline needs them, and the brief that sends agents to this page for this step requires them. Followed alone, this page gives broken byline images. | List the byline assets in the tree, marked "needed for the byline". |
| F7 | P2 | 6, 7 | `:50–52` (local paths only) | The complete page exists only with local paths. A CDN user has to merge section 1 into section 2 and rewrite three paths. Because the CDN snippet has no theme script, the dark-mode flash the page warns about comes back. | Offer the complete page in two variants, CDN and local copy, each ready to paste, for example as tabs. |
| F8 | P2 | 5, 8 | `.doc-article > pre` (`docs.css:289–290`); first viewport at 1280 and 375 px | Long code lines don't wrap. In the first viewport the CDN `href` is cut off at `…/dist/v` at 1280 px and at `cdn.jsdeli` at 375 px, so the URL the reader must take is not fully visible. | Wrap prose code with `white-space: pre-wrap; overflow-wrap: anywhere` (as `.doc-brief__text pre` already does), or break the attributes onto their own lines. |
| F9 | P2 | 8, 2 | `:66` ("With a content security policy…") | An advanced CSP paragraph with six code chips and a script path sits inside the main step. It ends with an unrelated instruction for the header logo and an unlinked "Victor's website works this way." | Move CSP into its own short section after the basics (or onto Build a prototype). Move the logo instruction to Brand → Logo, and link or drop the website reference. |
| F10 | P2 | 10, 2 | `:65` | The fastest route to a working, on-brand page is the Starters, which already have the header, guide and byline, or the prototype brief. It is mentioned in a prose paragraph after the blank-page code, so the reader copies the bare page first. | Put "Pick your starting point" before the code: blank page, starter or prototype brief, one line each. |
| F11 | P2 | 1, 8 | `:43–64` | The page never shows the result. "Plain HTML already looks right" is claimed, but the minimal page is not rendered, and there is no step to check it worked (headings in Bricolage, merlot buttons, theme follows the system). | Render the minimal page in a `doc-demo` frame next to its code, and add a two-line "Check" step. |
| F12 | P2 | 9 | Whole page; `assets/docs/docs.js:39` ("Copy failed") | Nothing helps with the predictable failures: fonts fall back because the relative path broke, the page is unstyled because of a wrong `href`, the theme script returns 404, the CDN tag is missing, or a CSP blocks something. "Copy failed" names the failure but gives no way to recover. | Add a short "If it doesn't look right" list of symptom, cause and fix. Change the failed state to "Copy failed: select the code and press Ctrl+C". |
| F13 | P2 | 8, 10 | `:81–125` ("Know the files", "Change the system", "Left out on purpose", "Browser support") | About 45% of the article's height (2,262 px at 1280; 3,206 px at 375) is reference and maintainer material the cold start doesn't need: build and palette commands, the portrait, LinkedIn's and GitHub's logos, the licence of a "Vici Mask" font. | Keep this page to install → page → check → next. Move the files, maintenance, omissions and support sections to a Reference page, or fold them into closed `<details>`. |
| F14 | P2 | 4, 8 | `:69–76` ("Use the components" demo) | The paragraph names `.vc-card`, `.vc-card__title` and `.vc-card--elevated`, but the demo below contains no card. It is a grab bag (Save changes, Preview, a "VP" avatar, an "AI draft" tag, a badge "3") rather than a real composition (Product Principle 3). | Demo a small real composition that uses the BEM parts the paragraph names, for example a card with title, body and actions, or the minimal page's header and byline. |
| F15 | P2 | 8, 4 | `:34–40` callout; `dist/vici.css:4392` and `:4440` (pastel in both themes, fjord-100) | In the dark theme the note callout stays `#e1f0ff` on `#250010` and becomes the brightest object on the page, above the H1 and the code. A secondary privacy reassurance gets the page's strongest emphasis. This is a documented decision, but its effect here works against the hierarchy. | In dark mode, use a night-tinted fill with a pastel hexagon cell or rule, as the alerts do with `--vc-info-bg`. Or keep pastel slabs for the one thing a reader must not miss. |
| F16 | P2 | 1, 3, 6 | `docs.css:572–581` (`.doc-toc` hidden below 1280 px) | Phones and laptop widths from 1024 to 1279 px (checked at 1100) get no in-page contents and no position indicator on a page 5,400 to 7,400 px tall, and there is no back-to-top. | Below 1280 px, show "On this page" as a disclosure under the lead or as a sticky collapsible bar. |
| F17 | P2 | 8, 4 | "Know the files" table at 375 px; `docs.css:358` (`white-space: nowrap` on first-column code) | On phones the table is 415 px wide in a 341 px wrapper. The description column is cut mid-word ("Everything: fonts, tok…") with no scroll shadow or hint. | Below 480 px, stack rows as a definition list, or let file names break at `/` and add an overflow shadow. |
| F18 | P2 | 7, 10 | Header (`src/docs/layout.html:21–41`) | The documentation has no search across its 31 pages. "Where's the byline markup?" or "what about CSP?" means scanning the rail. | Add a static client-side index generated by `build.mjs`, which keeps the zero-third-party rule. |
| F19 | P3 | 2, 8 | `:22–23` ("From GitHub Pages") | Presented as one of three equal sources, then discouraged in the same paragraph. It gives only an elided path (`…/ViciDesign/dist/vici.min.css`) that can't be copied. | Demote it to a one-line note under the CDN route, with the full URL, so the choice is two routes. |
| F20 | P3 | 8 | `:14`, `:42`, `:68` and the `<pre>` blocks | All seven H2s carry equal weight with the same hairline, and the primary code block looks the same as the maintainer commands block (`:103–105`). Nothing marks the main path. | Number the first steps (1 Link, 2 Paste the page, 3 Check) and give the primary blocks a labelled file bar that reference blocks don't get. |
| F21 | P3 | 7, 3 | All 11 `h2`/`h3` | No heading has a self-link. Below 1280 px the contents are hidden too, so there is no visible way to grab a link to "Start from a blank page". | Add hover and focus `#` anchors to headings. |
| F22 | P3 | 1, 4 | `src/docs/layout.html:37` (`#doc-tip-theme`) | The theme toggle's tooltip reads "Dark theme" in both states. In dark mode a mouse user hovers a sun and reads "Dark theme". The `aria-pressed` pattern is correct for screen readers; the visible text doesn't show the state. | Keep the accessible name stable but show the state visibly ("Dark theme: on"), or keep the tooltip visual-only with the action ("Switch to light theme"). |
| F23 | P3 | 2 | `:92`, `:93`, `:95` | Internal names go unexplained: "Vici Mask font", "Vertex logo", "lockups", "the monogram options and the archived concepts", "Invertocat". | Define or link each to Brand → Logo, or drop the brand inventory from this page (see F13). |
| F24 | P3 | 4 | `src/docs/layout.html:13`, `:15` | The docs head loads `vici.css` and uses an inline theme script, while the page prescribes `vici.min.css`, `vici-theme.js` and no inline scripts under a CSP. An agent reading the source sees a pattern different from the one it is told to use. | Load `vici-theme.js` in the layout so the site follows its own advice. |
| F25 | P3 | 2, 4 | `:45` (`<html lang="en">`) | The site is British English and some prototypes are German, but the template says `en`. | Use `lang="en-GB"` with a note: "use `de` for German prototypes". |
| F26 | P3 | 1, 2 | `:43` and the minimal page | `vici-theme.js` is said to apply "a saved theme before the first paint", but the minimal page has no toggle, so nothing is ever saved, and `data-vc-theme-default` isn't mentioned. | Add the toggle button to the minimal page, or say "follows the system until you add the toggle (see Theming)". |
| F27 | P3 | 7 (Casey) | Demo Copy (72×32), byline website link (24×24), header icon buttons (46×40) | Targets meet the WCAG 2.2 AA minimum of 24 px but fall short of a 44 px comfortable thumb target on the controls a phone reader uses. | Enlarge hit areas to 44×44 with padding or a pseudo-element, without changing the drawn size. |
| F28 | P3 | 8 | `dist/vici.css:1265–1268` (`:not(pre) > code { display: inline-block }`) | Inline-block code chips allow line breaks next to punctuation. At 375 px a line starts with ", so pin the CDN…"; at 1280 px an opening "(" is left at the end of a line before the `script-src` chip. | Keep inline code inline (`box-decoration-break: clone` is already set), or wrap chip plus punctuation in a no-break span when the page is built. |
| F29 | P3 | Cognitive load | Left rail (`start/getting-started.html:46–50`) | 31 links are always expanded, with 7, 11 and 10 siblings per group. On a getting-started page this is a wall of options, and Components and Brand sit below the fold in the mobile drawer. | Expand only the current group and collapse the others into their titles. |
| F30 | P3 | 8, 10 | `:124–125` and the pager (built `:179`) | The page ends on a limitation ("hexagon shapes … may be missing") and the pager offers only "Build a prototype". There is no closing block that confirms success or offers the next step for a website or dashboard. | End with "You're set" and three next steps (prototype brief, starters, components), and move browser support to Reference. |
| F31 | P3 | 4 (Sam) | `:82–99` table without `<caption>`; `dist/vici.js:424–431` | Unlike "Left out on purpose", "Know the files" has no caption. When it scrolls on mobile, vici.js makes it a focusable box with no name, so screen readers announce an unnamed stop. | Add a caption, visually hidden if necessary. |
| F32 | P3 | 1 (Sam) | `dist/vici.js:614–616` | Copy confirmation only swaps the focused button's `aria-label` to "Copied" and has no live region, so it may not be announced. Not verified with a screen reader here. | Also announce through the existing polite toast region, or a visually hidden `role="status"`. |

Count: 4 × P1, 14 × P2, 14 × P3; no P0.

## Persona red flags

**Alex, the impatient power user**
- No Copy on the CDN pair or the minimal page (F1). The URL has to be drag-selected out of a 783 px-wide line inside a 670 px scroller (F8).
- No search (F18) and no heading anchors (F21).
- On a 1100 px laptop there are no contents (F16), so reaching the pager means scrolling past 2,262 px of reference material (F13).

**Jordan, the confused first-timer**
- "Choose one of three sources" (`:15`) comes before Jordan has seen what a page looks like.
- "Copy `dist/` and `assets/fonts/`" (`:26`) has no source (F3).
- The CSP paragraph (`:66`) is all jargon: `script-src 'self'; style-src 'self'`, `policyProblems(html)` from `scripts/lib/policy.mjs`. "BEM-style parts and modifiers" (`:69`) and "Vici Mask font" (`:95`) go unexplained.
- The Pages path is elided (`:23`).
- No picture of the result (F11) and no help when it looks wrong (F12).

**Casey, the distracted mobile user**
- The first code block is clipped at `cdn.jsdeli` at the bottom of the first screen, with no copy button (F1, F8).
- "Know the files" is cut mid-word with no scroll hint (F17).
- There is no "On this page" on a 7,371 px page (F16). The minimal page only starts at 1,808 px, on the third screen.
- Copy is 72×32 and the byline's website link is 24×24 (F27).

**The cold-start agent (Claude, from PRODUCT.md Users).** Starts every session without memory, reads the source in DOM order, runs the first complete snippet literally and can't ask anyone.
- The minimal page has no byline (F2), so its output fails `bylineProblems(html)`.
- The first route is the CDN, though the brief that links here forbids third-party requests (F4).
- The file list differs between the CDN snippet, the tree, the minimal page, the table and the brief: `vici-theme.js`, `assets/brand/`, `assets/marks/` (F5, F6).
- No repository URL to fetch `dist/` from (F3).
- The pointer to Starters, which already pass the review, comes after the code (F10).
- The demo's paragraph names card classes the demo doesn't contain (F14).

**Victor, returning after weeks away (from PRODUCT.md Users).** Knows Vici exists, has forgotten the specifics, and wants the snippet plus the rules he set himself.
- The page doesn't restate his own non-negotiables for a new surface: byline, local copy in `vici/`, no third-party requests (F2, F4).
- He has to re-derive which route a prototype uses (F4) and which files to copy (F5, F6).
- In a browser window narrower than 1280 px the contents are gone (F16), and there is no search for "byline" or "CSP" (F18).
- He has to scroll past maintainer commands he wrote himself to reach the next step (F13, F30).

## Provocative questions

1. Success is defined as "a working, on-brand page within five minutes". The starter that already passes the review is one click away. Why does this page give a bare page with no header and no byline? Should Getting started simply be "pick a starter, copy this folder, open `index.html`"?
2. Vici's identity is "cells, not circles", yet the code you take away is set in the most generic form on the page. What would a Vici-native code block look like: a labelled file tab, a hexagon copy cell, the rendered result on the honeycomb stage beside it?
3. If agents are first-class readers, should the canonical getting-started facts (routes, files, rules) live in one machine-readable source that renders this page, the brief and the files table? Then the five file lists that disagree today could not drift apart again.

## Notes on evidence

- Screenshots are in `/tmp/critique/start-getting-started-html/`: `desktop-{light,dark}-{fold,full}.png` and `mobile-{light,dark}-{fold,full}.png`.
- The newcomer test pages and close-up crops are in `/tmp/critique-a-work/` (e.g. `newcomer-A-full-copy-light.png`, `mobile-table.png`, `zoom-theme-focus.png`).
- Not verified:
  - Whether the jsDelivr tag `v1.0.0` resolves. I made no outbound request; only the local-copy route was tested end to end.
  - Screen-reader announcements. No screen reader was run.

---

# Assessment B: start/getting-started.html (detector and browser evidence)

## What was scanned

| Pass | Target | Output | Exit |
|---|---|---|---|
| CLI (static file) | `/home/claude/vicidesign/start/getting-started.html` | `B-detect.json` (16 findings) | 2 (findings) |
| URL, 1280x800 | `http://127.0.0.1:8765/start/getting-started.html` | `B-detect-1280.json` (5) | 2 |
| URL, 390x844 | same URL | `B-detect-390.json` (2) | 2 |
| Browser overlay, 1280x800 | same URL + `http://localhost:8400/detect.js` | `B-overlay-console.json`, `B-overlay.png`, `B-overlay-full.png` | ok |
| Verification (mine) | DOM measurements at 1280 and 390 + close-ups | `B-verify.json`, `B-verify-*.png` | ok |

- Engine: impeccable 4.13.1 with defaults (no project config, no DESIGN.md, no inline ignores).
- Overlay run: Playwright 1.63 Chromium, new page at 1280x800. Preflight passed (title set, read back and restored; inline `<script>` ran). detect.js was injected, followed by a 3 s wait. No page errors, no failed requests.
- Line 0 means a stylesheet-level finding; I traced those by hand.

## Counts by rule (antipattern id)

| Rule | Sev. | CLI | URL 1280 | URL 390 | Overlay | Locations |
|---|---|---|---|---|---|---|
| line-length | warning | 0 | 3 | 0 | 3 | getting-started.html:114 (p 7, "With a content security policy…"), :131 (p 9, "Headings, paragraphs…"), :154 (p 10, "The generated files are committed…"). CSS: docs.css:142-146 `.doc-article > p { max-width: 44rem }` |
| overused-font | warning | 1 | 1 (Inter, 66% of text) | 1 | 1 | line 0 / body. vici.css:206 |
| cream-palette | warning | 1 | 1 | 1 | 1 | line 0 / body. `#fbf7f5` = `--vc-neutral-50` (vici.css:179/303) |
| low-contrast | warning | 1 ("2.0:1, #523966 on #250010") | 0 | 0 | 0 | getting-started.html:122 (`.vc-tag--feature` "AI draft") |
| cramped-padding | warning | 3 | 0 | 0 | 0 | :134 and :162 (`.vc-table-wrap`), :187 (`.vc-footer__bottom`) |
| organic-clip-path | warning | 7 | 0 | 0 | 0 | line 0. vici.css:1377, 1395, 1439, 1445, 2445, 2456, 2615, 2621 |
| monotonous-spacing | warning | 1 ("~4px used 21/29 (72%)") | 0 | 0 | 0 | line 0 |
| side-tab | warning | 1 | 0 | 0 | 0 | line 0. vici.css:2220-2225 (invalid-field stripe) |
| repeating-stripes-gradient | advisory | 1 | 0 | 0 | 0 | line 0. vici.css:1467, 4626 (indeterminate progress) |

Totals: CLI 16, URL 1280 5, URL 390 2, overlay 5 finding lines on 4 elements.

## Browser console (overlay, 1280x800)

- Header: `[impeccable] 4 anti-patterns found` (4 elements, 5 lines).
- Lines:
  - line-length "~88 chars on 3 of 11 rendered lines" (`main#main > article.doc-article > p`, y≈2124)
  - line-length "~90 chars on 2 of 3" (y≈2772)
  - line-length "~89 chars on 2 of 3" (y≈3954)
  - overused-font "Primary font: inter (66% of text)"
  - cream-palette "rgb(251, 247, 245)"
- Same set as the 1280 URL scan. No other impeccable messages.
- `B-overlay.png` shows the page-level bar over the sticky header. The paragraph outlines are below the fold (see `B-overlay-full.png`).

## Verification in context

### Verified (true positives)
- **line-length x3 (1280 only)**: the article column is 672px wide, and `.doc-article > p` is capped at 44rem rather than in ch. My per-line count on the rendered page:
  - :114 has 7 lines, four of them 83-89 chars.
  - :131 runs 85 / 89 / 20.
  - :154 runs 84 / 91 / 37.
  - The problem is wider than the count: 13 article paragraphs have at least one line over 80 chars (max 91), and 7 have two or more. The detector charged only 3; its character estimate differs from mine, for example around inline code.
  - At 390 no paragraph exceeds 80 chars.

### Accurate detection, design judgment
- **overused-font**: Inter is `--vc-font-text`, 66% of the text here. Headings use Bricolage Grotesque, code uses JetBrains Mono. This is a brand decision.
- **cream-palette**: `#fbf7f5` is the system's `--vc-bg` (warm neutral 50). The detection is correct; the judgment belongs to the design owner.

### Likely false positives
- **low-contrast at :122 (CLI only)**: the "AI draft" tag's text `#523966` sits on its own `::before` hexagon capsule `#f2e9fd` (z-index -1), which gives **8.36:1** (`B-verify-tag-feature.png`). The CLI resolved the background as `#250010`, the merlot text colour, so it misread the pseudo-element. The URL scans and overlay do not report it.
- **cramped-padding x3 (CLI only)**:
  - :134 and :162: the table wrappers have no padding, but the cells inset the text 10-17px from the border (`B-verify-table-wrap.png`).
  - :187: docs.css:607 sets `border-top: 0; padding-top: 0` on the docs footer row, overriding vici.css:3826, so there is no visible boundary (`B-verify-footer-bottom.png`).
  - None of these appears in the layout-aware scans.
- **organic-clip-path x7 (CLI only)**: these are concentric straight-edged hexagon rings (`evenodd`) for radio and slider states, which the rule's own text exempts ("keep clip-path for … hexagons"). None is rendered on this page: 0 checked radios, and the largest rendered polygon is a 15-vertex icon-button ring.
- **monotonous-spacing (CLI only)**: the count matches literal px spacing values in vici.css and docs.css outside `var()`/`calc()`/`clamp()` (24 + 4 values, about 20 of them 2-6px). The token scale (`--vc-space-*`, 4 to 128px) is not counted. Rendered page: 741 spacing values, 17 distinct, ~4px bucket 16% at 1280 (15% at 390).
- **side-tab (CLI only)**: the invalid-field error cue (vici.css:2220). No `aria-invalid="true"` element exists on this page, so it is not rendered. It is a state indicator, not a decorative tab.
- **repeating-stripes-gradient (advisory, CLI only)**: the indeterminate-progress state, a functional "working, amount unknown" signal. It is not rendered here.

## Skipped, failed, side effects
- No step failed. All scans completed with exit 2, and the overlay preflight and injection worked.
- The detector does not judge layout, hierarchy or brand fit. These findings are not a full verdict on the page.
- Side effect (same for all four targets): the live server created the empty folders `/home/claude/vicidesign/.impeccable/live/{sessions,annotations}`, which were not removed by `stop --keep-inject` and not deleted by me. No HTML was modified.
- Source stability: this page, `dist/vici.css`/`vici.js` and `assets/docs/docs.css`/`docs.js` were last modified at 12:19:01, before my first scan (12:44). Other repo changes during the session (`PRODUCT.md`, `REWORK.md`, `rework/`, `.impeccable/questions/`) came from other sessions.
