# Assessment A: design review of the Vici documentation home page

Target: `index.html`, built from `src/docs/pages/index.html` inside `src/docs/layout.html`, styled by `dist/vici.css` and `src/docs/docs.css`. Viewed at http://127.0.0.1:8765/index.html. Line references point to the source files. In the generated `index.html`, the line number is the source line + 52.

What I did: viewed the page at 1280×800 and 375×812 in light and dark, plus 1920×1080 and 320 px wide. I clicked both hero buttons, the What's new link and the theme toggle. I tried both copy actions, including a forced clipboard failure. I opened the demo's How it works guide and clicked its navigation. I opened the phone drawer and closed it with Esc, and tabbed through the page from the top. Screenshots are in `/tmp/critique/index-html/A-*.png`.

## Design specificity verdict

The composition could belong to any product; the skin is Vici's own. Take away the merlot, Bricolage Grotesque and the hexagon details and what's left is the standard design-system landing page that many libraries ship: a sticky header with four section links and an icon theme toggle, a left-aligned display headline with a lead and one filled and one tinted button, an embedded product demo, a two-column "install in two lines" block with a code card, a long changelog and a byline footer. An unrelated product could reuse it by swapping the copy. Vici's character lives at 8–26 px: hexagonal list bullets (9×8 px), the hexagon-ended version tag, the hex-clipped portrait in the byline, hexagonal focus rings and active markers. These are applied with real discipline (buttons stay rectangles, as the Actions page specifies). The one authored, persuasive moment is the live Atlas starter with its working How it works guide, and it begins at the fold line (frame top about 787 px at 1280×800). The headline "Built in cells, not circles." promises a visual idea the first screen never shows: no cell appears at hero scale, and the right 37–46% of the hero is blank at 1280–1920 px. The biggest missed opportunity is the site's second job. It is meant to showcase Victor's work, yet it links to none of his six live prototypes, while a release log fills 64% of the page.

## Heuristic scores

| # | Heuristic | Score | Key issue and its next point |
|---|---|---|---|
| 1 | Visibility of system status | 2 | The install snippet's copy button shows nothing on success or failure. The embedded starter ignores the theme toggle, so two toggles show opposite states. F10, F16 -> 3 |
| 2 | Match between system and real world | 2 | 89% of the page's words are release notes, with 57 code identifiers. The badge says v1.0.0 above a "2.0 is in progress" line. "Browse components" opens Actions. F1, F6, F7 -> 3 |
| 3 | User control and freedom | 3 | Exits are good: sticky header, Esc closes the drawer and returns focus, theme persists. But the demo holds keyboard users for 42 stops and captures scrolling on phones. F11, F12 -> 4 |
| 4 | Consistency and standards | 2 | The home snippet uses `@main` where Getting started says to pin a tag. Snippet copy and icon copy give different feedback (three copy patterns on the site). Page and demo themes diverge. F2, F10, F16 -> 3 |
| 5 | Error prevention | 2 | The one snippet to copy is unpinned, puts a body element under "Two lines in your &lt;head&gt;", and no release tag matches what the docs teach. F2, F13, F14 -> 3 |
| 6 | Recognition rather than recall | 2 | The desktop home shows no map of the 30 doc pages. The agent brief, starters and integrations are buried in the log or absent. The snippet hides its version off-screen. F3, F8, F9, F15 -> 3 |
| 7 | Flexibility and efficiency of use | 2 | Copy accelerators and heading anchors exist. There is no search, no contents list for a 5,350 px page and no machine-readable entry for agents. F18, F35, F36 -> 3 |
| 8 | Aesthetic and minimalist design | 2 | The first 1,870 px are clean, then come 3,400 px of release log. The hero's right side is empty and the live example starts at the fold line. F1, F4, F5 -> 3 |
| 9 | Help users recognise, diagnose and recover from errors | 2 | A failed snippet copy is silent. The icon-copy failure toast names the problem but offers no way to recover. F17, F32 -> 3 |
| 10 | Help and documentation | 2 | The docs are rich, but not searchable and organised by feature. The task pages (build a prototype, present a prototype) aren't offered from the home. F3, F18, F8 -> 3 |
| | **Total** | **21/40** | **Acceptable (20–27)** |

All ten heuristics are scored. This page is the front door of a reference as well as a showcase, so H7 and H10 apply.

## Cognitive load

5 of 8 checklist items fail, which means high cognitive load. The load sits below 1,870 px. The hero, the demo and the install block are low-load on their own.

- **Single focus: fail.** The page does three jobs at once: showcase, install and release log. The log takes 64% of the height at 1280 px and about three-quarters at 375 px. The demo adds a second navigation bar and a second theme toggle.
- **Chunking: fail.** Log groups hold 5–8 bullets (The guide component 8, Rules on other pages 7, Four new principles 5, Checks 5). One bullet carries 13 links (src:171).
- **Grouping: pass.** Sections are ruled off, groups have headings, and the table and icon grid are boxed.
- **Visual hierarchy: pass** at the fold (headline, lead, Get started). Below it, the 31 px h3s against 39 px h2s flatten the log (F26).
- **One thing at a time: pass.** The hero asks for one decision.
- **Minimal choices: fail.** The log shows 52 links and 22 copy tiles. The phone drawer opens 31 links.
- **Working memory: fail.** To choose a CDN URL, the reader has to reconcile four statements across two pages:
  - header: "v1.0.0"
  - hero: "Vici 2.0 is in progress, and these pages already follow it"
  - log: "the version number stays 1.0.0 until the 2.0.0 release"
  - Getting started: "Pin a release tag (for example @v1.0.0) for production"
- **Progressive disclosure: fail.** The full log, a six-row token table and all 22 new icons are expanded on the home page.

Decision points with more than 4 visible options:
- What's new as a whole: 12 sibling subsections, 45 bullets, 52 links, 57 code spans, 1,305 words (src:47–186).
- "Across the site", second bullet: 13 page links in one sentence (src:171).
- "Rules on other pages": 7 bullets, 9 links (src:134–144).
- "The guide component": 8 bullets, 6 links, about 14 API names (src:74–87).
- "Checks": 5 bullets, about 20 file and function names (src:157–165).
- "22 new icons": 22 copy tiles at once (src:119–121).
- Embedded starter: 42 keyboard stops. Its header alone has 8 controls and its sidebar has 7 links.
- Phone drawer on the home page: 31 links, with 7, 11 and 10 siblings in Start, Guidelines and Components (layout.html:44–48).

## Emotional journey

- **First 5 seconds: confident and warm.** A large Bricolage headline on linen and one obvious Get started. Two small doubts come straight away: "v1.0.0" sits next to "2.0 is in progress", and the headline's cells are nowhere to be seen.
- **Peak, on the second screen: the live Atlas starter.** Real figures, sparklines, hexagon badges, and a How it works guide that opens inside the frame and pages through four chapters. This is the moment the visitor sees it's real. But at 1280×800 it starts at the fold line, and on a phone it traps scrolling.
- **Dip at the one high-stakes action.** In "Two lines in your &lt;head&gt;", the copy button gives no visible sign, and the visible part of the URL stops before the version. The visitor gets no reassurance at the moment a builder came for.
- **Long valley.** 3,400 px of release notes on desktop (about 7,400 px on a phone), with file names and housekeeping. To anyone who isn't Victor or an agent, it reads as a development log.
- **End.** The last content is a bullet about SIMULATION labels, beside two empty columns. The 14 px byline is the final impression, so the ending undersells the peak.
- **Dark-theme visitors** who use the toggle meet a light app inside a dark page, with two toggles that disagree (F10).

## Strengths

1. **A working page instead of decoration.** The embedded starter (`starters/app.html?guide=0`) runs for real: three key figures with sparklines, hexagon badges, and a How it works guide that opens inside the frame with hexagon-numbered chapters, Back/Next and "1 of 4". It follows PRODUCT.md's principle 3 and shows the 2.0 rules (key figures at the top, the guide, the byline) in context rather than describing them.
2. **Accessibility craft above the usual standard.**
   - Every measured text pair reaches at least 6.97:1 in light and 10.78:1 in dark.
   - There's a skip link and a visible hexagonal focus ring.
   - The phone drawer moves focus to Overview, closes on Esc and returns focus to its toggle.
   - The overflowing code block and table are focusable scroll regions, and the page declares `lang="en-GB"`.
   - Icon copies are announced through a polite live region.
   - The page reflows at 320 px without page-level horizontal scrolling.
3. **Disciplined details.** The hexagon rule holds where it's easiest to forget: 9×8 px list bullets, the version tag, the byline portrait, focus rings and active markers. Buttons stay rectangles, exactly as the Actions page rules. The copy is precise British English: a no-break space keeps "circles" with "not", there are no em dashes, and the measurable claims are true (the stylesheet is 33,977 bytes gzipped; 90 icon selectors minus 4 size modifiers make 86 icons).

## Findings

| ID | Severity | Heuristic | Location | What is wrong | Fix |
|---|---|---|---|---|---|
| F1 | P1 | H8 | src/docs/pages/index.html:47–186 (#whats-new) | The release log takes 3,403 of 5,350 px at 1280 (64%), about three-quarters of 9,866 px at 375, and 1,305 of the 1,469 words in `main` (89%): 45 bullets, 52 links, 57 code spans. It buries the showcase, turns the home page into a development log for colleagues, and makes the page end on housekeeping. | Move the full log to its own page (for example "What's new in 2.0" in Start) and keep three plain lines on the home page with one link. Point the hero's status link there. End the home page on Victor's work and the byline. |
| F2 | P1 | H5 | src/docs/pages/index.html:38–39 | The only install snippet loads `@main`. That contradicts Getting started ("Pin a release tag … for production", start/getting-started.html:66) and PRODUCT.md (pages load Vici pinned to a release tag). By the page's own log, breaking removals land on main (`.vc-eyebrow`, `.vc-bg-aurora`), so anything an agent or Victor builds from this snippet changes under them. | Generate the snippet from the release in package.json (`@v{{version}}`). Add one line under it: "Pinned to v…; use @main only to try unreleased changes." |
| F3 | P1 | H6 | src/docs/pages/index.html (no such section; nearest is the slice at :17–26) | The site is meant to showcase Victor's work, but the home page links none of his six live prototypes. Dispatch Lab is named once, unlinked, inside a byline bullet (:93). Partners get no route to the prototypes or to how to present them. | Add a short "Built with Vici" list: each live prototype as a text link with a one-line purpose and "opens with How it works; add ?guide=present to present". No screenshots, as PRODUCT.md requires. Alternatively, one link to the prototypes overview on his site. |
| F4 | P2 | H8 | src/docs/pages/index.html:5–15 | "Built in cells, not circles." promises a visual idea that the hero never shows. Nothing hexagonal is larger than the 26 px logo and the tag's hexagonal ends, so the thesis stays invisible until the demo. | Let the hero carry a real element of the system at large scale, such as the live starter's key-figure row with its hexagonal badges and avatar, or the guide. Avoid decoration about hexagons. |
| F5 | P2 | H8 | src/docs/pages/index.html:5–26; src/docs/docs.css:610–618 | The live starter is the page's strongest evidence, but it begins at the fold line (frame top about 787 px at 1280×800 and about 805 px at 1920×1080). Meanwhile the right 37–46% of the hero is blank canvas at 1280–1920 px. | At 1024 px and wider, put the live starter (or its header and key-figure row) in the hero's right column, so the first screen shows a page built with Vici. |
| F6 | P2 | H2 | src/docs/layout.html:29, 64; src/docs/pages/index.html:13, 49–50 | The page tells three version stories. The header tag and footer say v1.0.0. The hero says 2.0 is in progress and the pages already follow it. The log says the number stays 1.0.0 until the release. The visitor has to work out what they're looking at. | Use one label everywhere. For example, the header tag says "2.0 preview" and links to the log page, and the footer says "Docs follow main (2.0 preview) · latest release v1.0.0". |
| F7 | P2 | H2 | src/docs/pages/index.html:11 | "Browse components" opens components/actions.html, which covers button, icon button, link and segmented control: one of ten component pages. No overview exists of the 40+ components the label promises. | Add a components index (one line and one small live sample per family) and point the button there. Otherwise, relabel the button to match its destination. |
| F8 | P2 | H6 | src/docs/pages/index.html:56 | "Build a prototype" is the brief written for agents (`prototype-brief.md`). From the home page it can only be reached through a log bullet about 2,100 px down. For Victor returning after weeks and for agents, it is the most direct route to a working page. | Offer it as an entry point right under the hero, next to Getting started: "Building a prototype? Start with the brief." |
| F9 | P2 | H6 | src/docs/pages/index.html (absent) | The page doesn't mention the integrations (Streamlit, Power BI, Python, Tailwind), though PRODUCT.md lists them as a core part of the product. The only trace is the "Streamlit helper" link inside a byline bullet (:94). | Name them once near the install block ("Also available as themes for Streamlit, Power BI, Python and Tailwind") with a link to start/integrations.html. |
| F10 | P2 | H1 | src/docs/pages/index.html:22; src/docs/layout.html:32–38; dist/vici.js (no `storage` listener) | The theme toggle changes the page but not the embedded starter. After toggling to dark, the Atlas frame stays light until reload, and the same happens in reverse. The result is a light app inside a dark page, with two toggles in opposite states. | In vici.js, listen for the `storage` event on `vc-theme` and apply it. Alternatively, post the theme to the frame when the toggle changes, or load the frame with `?theme=`. |
| F11 | P2 | H3 | src/docs/pages/index.html:21–24 | Keyboard users pass 42 focus stops inside the frame (its own skip link, header, sidebar, buttons, tabs, filters, table) before they reach "Open the app starter". The frame's skip link only skips within the frame. | Put a "Skip the live example" link before the frame, targeting #home-install. Alternatively, make the frame `inert` until the visitor presses a "Try the example" button. |
| F12 | P2 | H3 | src/docs/docs.css:625; src/docs/pages/index.html:22 | The frame scrolls inside the page: it is 576 px tall over a 1,174 px document on desktop, and 585 px (72% of a 375×812 screen) on a phone. Swipes over it scroll the demo, not the page. On a phone it shows only the header, the callout and part of one key figure. | On narrow screens, replace the frame with a short description and the "Open the app starter" link. Alternatively, size the frame to its first screen and turn inner scrolling off. |
| F13 | P2 | H5 | src/docs/pages/index.html:32, 38–41 | Under the heading "Two lines in your &lt;head&gt;", the snippet has a third line, `<button class="vc-button">Primary action</button>`, and the copy button copies all three. Pasted where the heading says, it puts a body element in the head. | Split it into a head block (the two lines, with the copy button) and a separate body example, or drop the button line. |
| F14 | P2 | H5 | src/docs/pages/index.html:13, 50; start/getting-started.html:66 | No release that can be pinned matches the docs. Getting started's production advice (`@v1.0.0`) gives a stylesheet without the 2.0 parts these pages teach and the new principles require (`vc-guide`, `data-vc-kpi`, `vc-stat__was`, the 22 new icons). `@main` keeps changing. The home page doesn't say which to choose. | Publish a pre-release tag (for example v2.0.0-beta.1) and use it on the home page and in Getting started. Otherwise, say plainly on the home page which tag has which features. |
| F15 | P2 | H6 | src/docs/pages/index.html:36–42 | The snippet is cut off. At 1280 px the `pre` is 826 px wide in a 586 px box, and at 375 px only `href="https://cdn.jsc` shows. The hidden part is exactly the version and the file name, and nothing signals that the block scrolls. | Break each tag over two lines (`<link rel="stylesheet"` then `href="…">`), or wrap long lines, or give the code column more width. |
| F16 | P2 | H1 | src/docs/pages/index.html:37; src/docs/docs.js:34–50; dist/vici.js:610–621 | A successful snippet copy changes nothing visible: no icon swap, no colour, no toast. Only the button's aria-label reads "Copied" for 1.6 s, and screen readers announce a name change on a focused control inconsistently. docs.js gives feedback to demo copy buttons (new label and icon) and to swatches and icon tiles (a toast), but the home snippet's `.vc-code__header` button matches neither, so the site has three copy patterns and this one falls through. | Give the snippet one of the existing patterns: a toast through the live region, or the demo buttons' check icon with a visible "Copied" label. Then settle on one copy pattern for the whole site. |
| F17 | P2 | H9 | src/docs/pages/index.html:37; dist/vici.js:615–616 | When the clipboard is blocked, the snippet button only sets `data-vc-copied="false"` and aria-label "Copy failed". The visitor sees nothing and assumes the copy worked. | Show the failure visibly, select the code for the visitor, and say how to finish: "Copy blocked. The code is selected: press Ctrl+C." |
| F18 | P2 | H10 | src/docs/docs.css:109–113; src/docs/layout.html:30 | There is no search anywhere, and the desktop home hides the sidebar. The 30 documentation pages can only be reached through four section links and links inside the log's prose. To find "stat card" or "byline", the visitor has to know they live under Data display and Brand. | Add a static search index built by scripts/build.mjs (no third party), or show a compact map of the four sections and their pages on the home page. |
| F19 | P3 | H4 | src/docs/layout.html:33–37 | In dark theme the toggle shows a sun with the tooltip "Dark theme". The aria-pressed pattern is right for screen readers, but sighted users read the icon as an action ("go light") and the tooltip as a state. | Keep the label but show the state in the icon (for example a filled moon when pressed). Alternatively, use action labels such as "Switch to light theme" without aria-pressed. |
| F20 | P3 | H4 | src/docs/layout.html:10–11; dist/vici.js (no theme-color handling) | The toggle doesn't update `<meta name="theme-color">`, so on phones the browser bar keeps the system colour when the visitor picks the other theme. | Update theme-color in the toggle handler. |
| F21 | P3 | H2 | src/docs/pages/index.html:21–23; src/docs/docs.css:624 | When scrolling, the site header (Start, Guidelines, Components, Brand, theme) sits directly above the Atlas header (Exceptions, Suppliers, Agents, Reports, theme), with only a 1 px frame between them. A first-timer can mistake the demo's navigation for the site's. | Label the example at its top edge ("Live: app starter") and give it a distinct surround, such as a sunken ground with inner padding. |
| F22 | P3 | H1 | starters/app.html (12 links with `href="#"`), embedded at src/docs/pages/index.html:22 | The section calls the starter "running live", but its header and sidebar links are `href="#"`. Clicking Suppliers, Agents or Reports does nothing. | Mark the placeholders in the slice (aria-disabled with a tooltip "Not part of the starter"), or say in the caption which parts respond. |
| F23 | P3 | H2 | src/docs/pages/index.html:20 | The caption says "the byline ends the page", but the byline sits below the 576 px frame. On a phone only one of the "three key figures" is visible. | Caption only what the frame shows. |
| F24 | P3 | H6 | src/docs/pages/index.html:149 | The dashboard, landing and blank starters, the fastest route to a working page, appear only in a log bullet. | List the four starters in one line near the install block. |
| F25 | P3 | H8 | src/docs/pages/index.html:38–41 (`.vc-code pre`) | The snippet is the most important code on the page, but it is set at 12.25 px, smaller than the 13.76 px inline code in the log. | Set it at least as large as the inline code. |
| F26 | P3 | H4 | src/docs/docs.css:629; dist/vici.css:1131–1135 | The home page's h3s get the base h3 style (display face, 31 px) because they aren't direct children of `.doc-article`. Every other page sets h3 to xl in the text face (docs.css:134–140). On the home page, the step from h2 at 39 px to h3 at 31 px is too small, so twelve log subheads compete with the section headings. | Style `.doc-news h3` and `.doc-news-wide h3` like `.doc-article > h3`. |
| F27 | P3 | H8 | src/docs/docs.css:627–628 | The log's CSS columns are badly unbalanced. The byline column ends 631 px above the guide-component column. At the end, the second and third columns stop 376 px and 446 px before the first, so two-thirds of the width is empty where the page finishes. | If the log stays, use one reading column with a contents list, or grid rows with aligned tops. |
| F28 | P3 | H8 | src/docs/docs.css:628, 631 | At 1280 px the "Status colours" heading starts 0 px below the last line of the column above, because the group's bottom margin is lost at the column end. Elsewhere, groups are 32 px apart. | Give `.doc-news + .doc-news-wide` a top margin. |
| F29 | P3 | H8 | src/docs/pages/index.html:102–115 | On a phone, the status-colours table is 651 px wide in a 341 px box. It cuts In 1.0, In 2.0 and Why mid-word ("Mer", "Sag", "Cor"), its rows are 86–147 px tall, and nothing signals that it scrolls. | Below 600 px, show each change as a stacked row: the token, then "Merlot 700 → Merlot 800", then the reason. |
| F30 | P3 | H8 | src/docs/pages/index.html:107–108; src/docs/docs.css:634 | In dark theme, the swatches of light-theme references (Merlot 800, Sage 900) nearly vanish on the dark canvas. | Show each swatch on a chip of its own theme's surface. |
| F31 | P3 | H8 | src/docs/docs.css:503 | The icon names under the tiles are 10.9 px mono. | Use at least 12 px. |
| F32 | P3 | H9 | src/docs/docs.js:49 | When the clipboard is blocked, the icon toast says "Copy failed. Your browser blocked the clipboard." but not how to get the class name another way. | Put the class name in selectable text in the toast, or add "Select the name under the icon and press Ctrl+C". |
| F33 | P3 | H2 | src/docs/pages/index.html:91, 141, 162, 171–172, 180–181 | The log includes internal housekeeping that a visitor can't use: script file lists, `V2_PLAN.md` and `PRODUCT.md` (neither linked nor published), "lose their numbered headings", "the page that was called Profile links", and sidebar ordering. | Keep these in CHANGELOG.md. The site's log should keep only changes a builder or visitor can see. |
| F34 | P3 | H2 | src/docs/pages/index.html:56, 76–77, 152 | Terms such as talk track, key figures, presenting path, byline and SIMULATION appear without definition, and the log carries 57 code identifiers in prose. Colleagues and partners can't read it. | Define the house terms once (inline or with a glossary link) and keep API names on the component pages. |
| F35 | P3 | H7 | src/docs/layout.html:56 (the home page renders no On this page) | The page is 5,350 px tall on desktop and 9,866 px on a phone, with 16 headings, but has no contents list and no back-to-top link. The twelve log anchors exist, but nothing lists them. | Add a contents list for the log, or move the log (F1). |
| F36 | P3 | H7 | src/docs/pages/index.html:28–45 | A cold-start agent gets no machine-readable entry from the home page: no link to `dist/tokens.json`, `dist/vici-tokens.css` or the raw agent brief. It has to crawl the HTML pages to collect tokens and rules. | Add one line under the install block: "For agents: tokens.json · vici-tokens.css · prototype-brief.md". |
| F37 | P3 | H8 | src/docs/layout.html:44–48 (the drawer on the home page below 1024 px) | The phone drawer lists 31 links, with 7, 11 and 10 siblings in Start, Guidelines and Components, beyond the four-sibling guidance. | Sub-group Guidelines (for example foundations, content, data) and Components (inputs, display, overlays), or collapse the groups by default. |
| F38 | P3 | H5 | src/docs/layout.html:63–64 (footer byline and licence links) | The website globe link and the licence link are 24×24 px. That meets the WCAG 2.2 AA minimum but is small for a thumb, and the globe sits next to the LinkedIn mark, which invites mis-taps. | Pad both to 44 px hit areas without changing how they look. |

Counts: P0 0, P1 3, P2 15, P3 20.

## Persona red flags

**Jordan, confused first-timer** (for example a colleague new to design systems)
- Takes the h1 "Built in cells, not circles." (src:7) literally and finds no cell on screen.
- Sees the header tag "v1.0.0" (layout.html:29) next to "Vici 2.0 is in progress, and these pages already follow it" (src:13) and can't tell which version this is.
- Clicks "Browse components" (src:11) expecting a gallery and lands on Actions, with four component types.
- Scrolls into the demo and takes the Atlas bar (Exceptions, Suppliers, Agents, Reports) for site navigation. Clicking Suppliers does nothing (`href="#"`).
- Clicks the copy button in the install block (src:37), sees no change, and clicks again.
- Meets `?guide=present`, `vc-guide__say`, `data-vc-kpi`, `--vc-step-fill`, "talk track" and "presenting path" with no explanation, and gives up in the log.

**Sam, screen reader and keyboard user**
- Has to pass 42 tab stops inside the frame (src:22) before reaching "Open the app starter". The frame's own "Skip to content" skips only within the frame.
- Copying the snippet (src:37) only swaps the focused button's aria-label to "Copied", which may never be announced. The icon tiles, by contrast, announce through a polite live region.
- A failed snippet copy is just as silent (label "Copy failed").
- What works for Sam: the skip link, a visible hexagonal focus ring, drawer focus management, focusable scroll regions for the code and the table, and contrast of at least 6.97:1.

**Casey, one-handed on a phone**
- The page is 9,866 px long (about 12 screens), about three-quarters of it release log, with no back-to-top link. The drawer toggle and the theme toggle sit in the top corners, out of thumb reach.
- The demo frame is 585 px tall (72% of the screen) and captures swipes. It shows the header, the callout and part of one key figure.
- The snippet shows only `href="https://cdn.jsc`; the version and file are off-screen.
- The status table is cut mid-word ("Mer", "Sag", "Cor"), with 86–147 px rows.
- The footer's website and licence links are 24×24 px.

**Cold-start agent** (Claude in a fresh session, reading index.html)
- The first copyable code (src:38–41) loads `@main`, unpinned, contrary to Getting started and PRODUCT.md. It also includes a `<button>` under a "&lt;head&gt;" heading. The agent will paste it as it is.
- The agent can't tell which version to target:
  - header: "v1.0.0"
  - status line: "2.0 in progress"
  - log: "version stays 1.0.0"
  - Getting started: "pin @v1.0.0"
- Yet the log says every prototype needs `vc-guide` and `data-vc-kpi`, which by the page's own account exist only on main.
- The brief written for agents (Build a prototype, `prototype-brief.md`) appears only inside the first log bullet (src:56). There's no "agents start here" link and no link to `dist/tokens.json` or `vici-tokens.css`.
- To extract the current rules, the agent has to read 1,305 words of change history, where current rules ("Every live run says it is an AI") sit among history ("the page that was called Profile links").
- What works for the agent: copy-exact class names on the icon tiles, stable heading ids.

**Colleague or partner judging Victor's work and presenting a prototype**
- Above the fold they see a generic docs hero with no example of his work. The badge says 1.0.0 while the line below says 2.0 is in progress, which reads as unfinished.
- The only work shown is a sample starter labelled SIMULATION. None of the six live prototypes is linked. Dispatch Lab is named once, unlinked, in a byline bullet (src:93).
- There's no route to learn how to present a prototype. The presenting chapter appears only as `?guide=present` in a log bullet (src:77).
- The page ends on "The app and blank starters show SIMULATION in their header…" next to two empty columns, and the 14 px byline is the last impression.
- What works for them: opening How it works in the demo is genuinely impressive.

## Provocative questions

1. 89% of this page's words are release notes. If the home page could hold one thing besides the hero (the log, the live starter, or Victor's six prototypes), which should it be, and why is it the log today?
2. If the hexagon disappeared tomorrow, would anything on this first screen still say Vici? What single visual idea would make it impossible for an unrelated product to reuse this composition, and could that idea be a working Vici page rather than words about one?
3. Which URL should a cold-start agent paste today: `@main`, which can change under it, or `@v1.0.0`, which lacks the guide every prototype must open with? If neither is right, is the problem the page or the release model?

## Run notes

- This is Assessment A only. I did not run the detector, read nothing from earlier critiques, and edited nothing in the repository.

---

# Assessment B: index.html (detector and browser evidence)

## What was scanned

| Pass | Target | Output | Exit |
|---|---|---|---|
| CLI (static file) | `/home/claude/vicidesign/index.html` | `B-detect.json` (38 findings) | 2 (findings) |
| URL, 1280x800 | `http://127.0.0.1:8765/index.html` | `B-detect-1280.json` (31) | 2 |
| URL, 390x844 | same URL | `B-detect-390.json` (29) | 2 |
| Browser overlay, 1280x800 | same URL + `http://localhost:8400/detect.js` | `B-overlay-console.json`, `B-overlay.png` (viewport), `B-overlay-full.png` (full page) | ok |
| Verification (mine) | DOM measurements at 1280 and 390 + close-ups | `B-verify.json`, `B-verify-*.png` | ok |

- Engine: impeccable 4.13.1 with defaults. The repo has no `.impeccable/config*.json`, no `DESIGN.md` and no inline `impeccable-disable` comments, so nothing was suppressed.
- Overlay run: Playwright 1.63 Chromium, new page at 1280x800. Preflight passed: `document.title` set, read back and restored; an appended inline `<script>` ran. detect.js was injected as a script tag, followed by a 3 s wait. There were no page errors and no failed requests.
- Line 0 in the CLI output means the finding is stylesheet-level and has no HTML line. I traced those to `dist/vici.css` and `assets/docs/docs.css` by hand.

## Counts by rule (antipattern id)

| Rule | Sev. | CLI | URL 1280 | URL 390 | Overlay | Locations |
|---|---|---|---|---|---|---|
| undersized-ui-text | warning | 22 | 22 | 22 | 22 | index.html:173 (the whole icon grid is on one line): captions "building" … "truck", `button.doc-icon > span`. CSS: docs.css:503 `font-size: 0.68rem` (10.88px) |
| organic-clip-path | warning | 7 | 0 | 0 | 0 | line 0. Traced to the 22-vertex `polygon(evenodd, …)` rules at vici.css:1377, 1395, 1439, 1445, 2445, 2456, 2615, 2621 |
| cramped-padding | warning | 4 | 0 | 0 | 0 | index.html:80 (`section.doc-home-section`, "home-install"), :99 (`#whats-new`), :154 (`.vc-table-wrap`), :248 (`.vc-footer__bottom`) |
| overused-font | warning | 1 | 1 (Inter, 82% of text) | 1 | 1 | line 0 / body. vici.css:206 `--vc-font-text: Inter`, @font-face at vici.css:29-53 |
| cream-palette | warning | 1 | 1 | 1 | 1 | line 0 / body. `rgb(251,247,245)` = `--vc-neutral-50` (vici.css:179), used as `--vc-bg` (vici.css:303) |
| monotonous-spacing | warning | 1 ("~4px used 21/29 times (72%)") | 0 | 0 | 0 | line 0 |
| side-tab | warning | 1 | 0 | 0 | 0 | line 0. vici.css:2220-2225 (invalid field: `box-shadow: inset 3px 0 0` danger) |
| repeating-stripes-gradient | advisory | 1 | 0 | 0 | 0 | line 0. vici.css:1467 (`progress:indeterminate`), vici.css:4626 (reduced-motion indeterminate bar) |
| line-length | warning | 0 | 2 | 0 | 2 | index.html:153 ("Six colour references changed…"), index.html:172 ("They were drawn for the prototypes…"). CSS: docs.css:632 `.doc-news-wide > p { max-width: 44rem }` |
| straggler | advisory | 0 | 5 | 5 | 5 | 1280: index.html:120 "approval.", :131 "Behaviour.", :191 "language.", :194 "utilities.", :201 "figures.". 390: :109 "rejects.", :110 "there.", :120, :131, :191 |

Totals: CLI 38, URL 1280 31, URL 390 29, overlay 31 finding lines on 30 elements.

## Browser console (overlay, 1280x800)

- Header: `[impeccable] 30 anti-patterns found`. The header counts elements; body carries 2 findings, so there are 31 lines.
- Lines: straggler x5 ("approval.", "Behaviour.", "language.", "utilities.", "figures."); line-length x2 ("~90 chars on 2 of 2 rendered lines", "~93 chars on 2 of 3"); undersized-ui-text x22 ("10.88px functional text "building" (below 11px floor)" … "truck"); overused-font "Primary font: inter (82% of text)"; cream-palette "cream/beige page background rgb(251, 247, 245)".
- Same set as the 1280 URL scan. There were no other impeccable messages: no "scan failed" and no "detector core unavailable".
- `B-overlay.png` shows the page-level bar (OVERUSED FONT, CREAM / BEIGE PALETTE) over the sticky site header. The per-element outlines are further down the page; see `B-overlay-full.png`.

## Verification in context

### Verified (true positives)
- **undersized-ui-text x22**: the icon-name captions are 10.88px JetBrains Mono at 8.2:1 contrast. Each sits inside a 113x78 button labelled `aria-label="Copy class for building"` etc. (`B-verify-icon-grid.png`). The caption is the only visible name of each icon, so it is functional text. It is real but marginal: 0.12px under the 11px floor, from docs.css:503 `0.68rem`. Same at 390.
- **line-length x2 (1280 only)**: I measured characters per rendered line. index.html:153 runs 91 / 87, and index.html:172 runs 88 / 95 / 19. Cause: `max-width: 44rem` (704px) for 16px Inter (docs.css:632). Not present at 390.
- **straggler x5 (advisory)**: confirmed in the DOM. Each listed `<li>` ends with a single word on its last line, and `text-wrap` is `wrap` (`B-verify-straggler.png` shows "approval."). Cosmetic.

### Accurate detection, design judgment
- **overused-font**: Inter is the text face (`--vc-font-text`), 82% of rendered text. It is deliberately paired with Bricolage Grotesque (display) and JetBrains Mono. This is a brand decision, not a defect.
- **cream-palette**: the page background is `#fbf7f5` (`--vc-neutral-50`), the light end of the system's warm, merlot-tinted neutral ramp. The detection is correct; whether it reads as reflexive "cream" is a judgment call.

### Likely false positives
- **organic-clip-path x7 (CLI only)**: every 22-vertex polygon is a set of concentric straight-edged hexagons drawn with `evenodd`: the radio checked dot, radio and slider focus rings (vici.css:1377-1448, 2445-2460, 2615-2624). The rule's own text says to "keep clip-path for geometry (cut corners, diagonals, hexagons)". None of these is rendered on this page at rest: no checked native radio, no focused slider. The largest rendered polygon is the 15-vertex icon-button ring.
- **cramped-padding x4 (CLI only)**:
  - :80 and :99: the sections have `padding-block: clamp(3rem, 6vw, 5rem)` (docs.css:619). Text sits 75-76px below the 1px border-top at 1280 and 47px at 390. The static pass seems not to resolve `clamp()`/`vw`.
  - :154: the table wrapper has no padding, but cell padding insets the text 14-17px from its border (`B-verify-table-wrap.png`).
  - :248: `.doc-footer .vc-footer__bottom { padding-top: 0; border-top: 0 }` (docs.css:607) overrides vici.css:3826, so no visible boundary exists (`B-verify-footer-bottom.png`).
  - None of the four appears in the layout-aware URL scans.
- **monotonous-spacing (CLI only)**: the tally matches literal px spacing values in the stylesheets outside `var()`/`calc()`/`clamp()`. vici.css has exactly 24 such values, 16 of them 2-6px; docs.css adds 4. These are 1-6px nudges. Real spacing runs through the `--vc-space-*` scale (4 to 128px), which the tally skips. On the rendered page at 1280 there are 695 non-zero spacing values with 19 distinct sizes, and the ~4px bucket is 24% (18% at 390). Not reported by the URL scans.
- **side-tab (CLI only)**: this is the invalid-field style (vici.css:2220: danger border plus an inset 3px left stripe), a functional error-state cue, not a decorative card tab. No `aria-invalid="true"` element exists on this page, so nothing is rendered. Whether to keep the stripe is for the design owner to decide; the rule suggests a full border, tint or icon instead.
- **repeating-stripes-gradient (advisory, CLI only)**: these are the indeterminate-progress stripes. The comment at vici.css:4619-4620 says the reduced-motion version means "working, amount unknown". That is a state, not decoration, and there are 0 indeterminate progress elements on this page.

## Skipped, failed, side effects
- No step failed. Every scan completed with exit 2, and the overlay preflight and injection worked.
- The detector does not judge layout, hierarchy or brand fit. These findings are not a full quality verdict on the page.
- Side effect: the live server created the empty folders `/home/claude/vicidesign/.impeccable/live/sessions` (12:45:58, at start) and `.../annotations` (12:47:37). `stop --keep-inject` left them in place. I did not delete them: deleting would be a repo edit, and a parallel assessment may use them. Git does not track empty folders. No HTML file was modified (checked with mtime/grep).
- Source stability: the four targets and `dist/vici.css`, `dist/vici.js`, `assets/docs/docs.css` and `assets/docs/docs.js` were last modified at 12:19:01, before my first scan at 12:44, so the evidence matches the sources. Other repo files changed during this session from other sessions, not mine: `PRODUCT.md` (12:49), `REWORK.md` (12:59), `rework/` (30 files), and `.impeccable/questions/` (12:50-12:51, a self-gitignored runtime folder; my last detector call ended at 12:50:16). I listed only their names and did not open them.
- For supporting evidence only, I ran the CLI on `dist/vici.css` and `assets/docs/docs.css` directly to locate stylesheet lines. Those extra results are not counted here.
