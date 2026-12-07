Method: Assessment A, sub-agent, Phase 7 (7 December 2026)

# Critique: Getting started (start/getting-started.html), Read mode

Inspected with Playwright from file:// at 1280x800, 375x812 (touch) and 320x640, light and dark. I tabbed through the page, opened search with `/` and the button and tried ten queries, pressed the starter Copy and the code Copy and read the clipboard, switched the theme and reloaded, and opened and closed the phone menu. Sources read: src/docs/pages/start/getting-started.html, the built page, assets/docs/docs.js (copy and search), assets/docs/starters.js, llms.txt, PRODUCT.md and DESIGN.md (Overview, Navigation, Exhibit, Do's and Don'ts, Using Vici, Targets). The detector was not run. Screenshots are in /tmp/p7-start-a/.

## Design specificity verdict

This page was written for Vici; another design system could not use it unchanged. The page's main action is set as Exhibit 1, with a numbered caption over an ink rule, a source line under it and the App row as the one point under the rose highlighter. The lead marks its point, "signed and explains itself". The steps carry Vici's own promises: the byline, the guide, offline use and the `vici/` folder. The troubleshooting table is written from what Victor actually sees ("Black text in the browser's own serif, blue links"), not as a generic FAQ. The merlot band, the square cells, the serif headings and the sans running text are all on brand, and dark mode keeps the band.

Where it falls back to generic docs:
- The hero is a title ("Getting started"), not a claim.
- The four numbered steps in a two-column list are the shape of any docs site.
- Below Exhibit 1 the page is a standard reference: code blocks and plain tables.

Missed opportunity: the page never states its own promise (PRODUCT.md: "a working page that is visibly Victor's, in five minutes") as the claim with its figure marked. "Five minutes" is the figure the Exhibit grammar exists for.

Verdict: specific and authored, with a generic lower half.

## Nielsen heuristics

| # | Heuristic | Score | Key issue | Findings that earn the next point |
|---|---|---|---|---|
| 1 | Visibility of system status | 3 | Copy says "Copied" with a tick for 1.6 s, and the current page is marked in the band, the sidebar and the breadcrumb. But the table of contents marks "Get Vici" as current while the reader is on the steps, and a copy is announced only by swapping the button's name. | F9, F13 -> 4 |
| 2 | Match between system and real world | 3 | The British English is plain and task-worded. "Exhibit 1", "byline", "the guide's order" and "band" are Vici's own words, used without a gloss on the page where a newcomer starts. | F17 -> 4 |
| 3 | User control and freedom | 3 | Search and the menu close with Esc and give the focus back, and there is a skip link. The theme toggle switches only between light and dark: once pressed, the reader cannot go back to following the system on this page. | F16 -> 4 |
| 4 | Consistency and standards | 2 | The page disagrees with its own sources: browser support "from 2024" against DESIGN.md's "2023 on", an unpinned clone beside pinned jsDelivr lines, the lead's three steps against the list's four, and the starters linking `vici.css` while the head lines link `vici.min.css`. Exhibit 1 turns into cards on a phone; the other tables don't. | F3, F4, F5, F11, F12, F14 -> 3 |
| 5 | Error prevention | 3 | Copyable commands and the "without `defer`" notes prevent mistakes. The clone isn't pinned to a release, and the `cp -R` line fails in Windows PowerShell. | F3, F6 -> 4 |
| 6 | Recognition rather than recall | 3 | Step 1 sends the reader down to Exhibit 1; step 2 sends them past it to Get Vici. The steps and the exhibit are missing from "On this page". | F2, F9 -> 4 |
| 7 | Flexibility and efficiency of use | 3 | `/` opens search, everything can be copied, and there are other routes (ZIP, jsDelivr, a page you already have). There is no one-step route for an agent or a terminal user, and no download. | F1, F10 -> 4 |
| 8 | Aesthetic and minimalist design | 3 | Calm and well ruled in both themes. The code clips mid-path at 1280, the tables squeeze and clip on a phone, and plain tables and Exhibit 1 have mismatched captions. | F7, F8, F14 -> 4 |
| 9 | Recognise, diagnose, recover from errors | 3 | "If it doesn't look right" is a real symptom, cause and fix table. Search's empty state offers Classes A–Z and Tokens. Missing: copy failing (a blocked clipboard), a wrong folder layout, and "No results" with no hint about why. | F15 -> 4 |
| 10 | Help and documentation | 3 | Search finds names only. "install", "setup", "cdn", "offline", "troubleshoot" and "date picker" all return nothing, though the page answers each one. | F10 -> 4 |
| **Total** | | **29/40** | **Good** | |

## Cognitive load

Checklist:
- [x] **Single focus:** one reading path, with a clear lead and steps.
- [ ] **Chunking:** fails. The sidebar shows 8 sibling links. "What `vici/` holds" has 9 rows at the same weight.
- [x] **Grouping:** steps, the exhibit and the sections are ruled and spaced clearly.
- [x] **Visual hierarchy:** the h1, the lead, the steps, then Exhibit 1. The highlighted App row says what to pick.
- [ ] **One thing at a time:** fails. Step 1 sends the reader to Exhibit 1 below, then back up to step 2, which links on to Get Vici further down. The procedure is spread over three places.
- [x] **Minimal choices:** 4 starters with one recommended; 3 ways to get Vici.
- [ ] **Working memory:** fails. Step 1 ("save it as `index.html` in an empty folder") has to be remembered while the reader goes to Get Vici, whose commands start "From your page's folder". On a phone the troubleshooting fix is off-screen to the right of its symptom.
- [x] **Progressive disclosure:** mostly passes. Reference material (vici/ contents, what Vici leaves out, browser support) sits after the task, though it lengthens the first page.

3 failures: moderate load.

Decision points with more than 4 options:
- Sidebar on desktop and the phone menu: 8 pages under Start, plus 4 sections.
- "What `vici/` holds": 9 rows.
- "On this page": 5 entries.
- The keyboard path: 16 tab stops (band, search, theme, 8 sidebar links) before the first content link. The skip link covers this.

## Emotional journey

- **Opening:** confident and reassuring. "Signed and explains itself from the first minute", marked with the highlighter, is a good promise.
- **Steps:** short and calm.
- **Valley 1:** pressing Copy gives "Copied", then nothing. Where is the file? The reader has to open an editor, paste 33 KB and save it, and the flow says nothing about that.
- **Valley 2:** the terminal block. On a Windows laptop (Victor at Detecon) the `cp -R` line fails, and the clone line is cut off at "../ViciDes" on desktop.
- **Valley 3:** on a phone the troubleshooting answers are off-screen.
- **Recovery:** "If it doesn't look right" is the emotional peak of the lower half. It names exactly what a broken page looks like.
- **Ending:** flat. "Browser support" and a pager. The byline closes the page, but there is no "you now have a working, signed page; next, Build a prototype" moment. By the peak-end rule the page ends on a compatibility note, not on success.

## Strengths

1. Exhibit 1 is the main action shown in the system's own grammar: numbered caption, a source line, one recommended row in rose, a Copy for each row. On a phone it becomes readable cards that keep "Opens with" as a label.
2. The troubleshooting table is concrete and visual ("An empty square where the portrait should be"). It diagnoses by what the reader sees, which is rare and genuinely useful to Victor coming back after weeks.
3. Keyboard and theme basics are solid. Every stop has a visible 2 px focus ring in light and dark and on the band. Search opens on `/` and gives the focus back on Esc. The theme survives a reload. There are no console errors, and nothing spills past 320 px.

## Findings

| ID | Sev | Heuristic | Location | What | Fix |
|---|---|---|---|---|---|
| F1 | P1 | 7 Flexibility / Principle 3 | Steps 1–2 and Exhibit 1 | A cold-start agent, or Victor in a terminal, has no command-line route to a starter on this page. "Press Copy" is the only way, and `starters/*.html` in a clone link `../dist/`, not `vici/`. The `sed 's#="\.\./#="vici/#g'` line exists only in llms.txt. | Add a "From a terminal" block beside Exhibit 1, or in step 1: clone, `mkdir vici`, `cp`, then the `sed` line that writes `index.html`, all in one copyable block. |
| F2 | P2 | 6 Recognition / cognitive load | `ol.doc-steps` → Exhibit 1 → `#get-vici` | The procedure is split across three places. Step 1 points down to Exhibit 1, step 2 links further down to Get Vici, and the reader scrolls back and forth carrying the folder layout in mind. | Put the starter table inside step 1 and the clone commands inside step 2, or put Exhibit 1 above the steps so that step 1 reads "above". |
| F3 | P2 | 4 Consistency, 5 Error prevention | `#get-vici` terminal block | `git clone --depth 1` with no `--branch v2.0.0` takes whatever `main` holds. The jsDelivr lines and DESIGN.md's Using Vici pin v2.0.0, and the prose promises "the version the page was built with". | Add `--branch v2.0.0`, written by the build from the version as the jsDelivr lines are. |
| F4 | P2 | 4 Consistency | `#browser-support` | "From 2024 on" contradicts DESIGN.md (Using Vici, Browsers: "the evergreen ones from 2023 on"). An agent reading both cannot tell which is right. | Take one figure from one source and have the build write it into both. |
| F5 | P3 | 4 Consistency | `.vc-lead` | The lead lists three steps ("Copy a starter, open it, replace its content") above a list of four. It leaves out "Put Vici beside it", the step that most often breaks. | Make the lead match the four steps, or say "Four steps:". |
| F6 | P2 | 5 Error prevention | Terminal block | `cp -R a b vici/` fails in Windows PowerShell (Copy-Item takes several sources only with commas), and the label "Terminal" doesn't say which shell. Victor works on a corporate laptop. | Label the block "macOS, Linux or Git Bash", or add a PowerShell variant: `Copy-Item -Recurse ../ViciDesign/dist, ../ViciDesign/assets vici/`. |
| F7 | P2 | 8 Aesthetic | Code blocks at 1280 px (`#get-vici-commands`, `#cdn-lines`) | Long lines clip with no visible cue: "../ViciDes", and the jsDelivr lines are cut before the file name. Those last words are what tell the three lines apart. | Wrap long lines (`white-space: pre-wrap; overflow-wrap: anywhere`) or break the jsDelivr URLs, or show a scroll edge or shadow when a block overflows. |
| F8 | P2 | 8 Aesthetic, 6 Recognition | "What `vici/` holds" and "If it doesn't look right" tables at 375 and 320 px | They scroll sideways with no cue. The "Fix" and "What it is" columns, which hold the answers, start off-screen, and "What you see" breaks one or two words to a line. Exhibit 1 on the same page becomes cards. | Use the card layout Exhibit 1 uses (each row stacked: symptom, why, fix), or turn the tables into description lists below 48em. |
| F9 | P3 | 1 Visibility, 6 Recognition | `.doc-toc` | "On this page" starts at Get Vici. The four steps and Exhibit 1, the core of the page, aren't in it (`data-toc="false"`), and "Get Vici" is marked current while the reader is at the top. | Add one "Four steps" entry (or "Steps and starters") at the top of the contents, and mark nothing current until a listed section scrolls in. |
| F10 | P2 | 10 Help, 7 Flexibility | Search dialog | The index matches names only. "install", "setup", "cdn", "offline", "troubleshoot" and "date picker" return "No results", although this page answers each, and "A custom date picker" is a row heading on it. | Add keywords or synonyms to the entries in the search index (install/setup → Getting started; cdn → From jsDelivr; troubleshoot → If it doesn't look right), and index row headings of the "leaves out" table. |
| F11 | P3 | 4 Consistency | Head lines block vs starters | "Add Vici" links `vici/dist/vici.min.css`, but every copied starter links `vici/dist/vici.css`. A reader comparing the two wonders which is right. | Use the same file in both, or say in the vici/ table which one the starters use and why. |
| F12 | P3 | 4 Consistency | Table captions | Exhibit 1 has a numbered caption over an ink rule. "What `vici/` holds" and the troubleshooting caption are small grey captions set 16 px in from the table's edge. "vici/" is code in one caption and plain text in the other. | Align plain table captions with the table's edge, and set `vici/` as code in both. |
| F13 | P3 | 1 Visibility (Sam) | Copy buttons | The result is shown in the button's text and its `aria-label` swaps to "Copied" for 1.6 s. No live region announces it, so some screen readers say nothing. | Announce the result through a polite live region (the search status already is one), or `Vici.toast` with `role="status"`. |
| F14 | P2 | 8 Aesthetic, Casey | Starter Copy buttons on a phone | The page's main action is `vc-button--sm`, 71x32 px. DESIGN.md keeps the small size for "dense, data-heavy screens only" and asks for 40 px targets. | Use the default 40 px size for the Copy buttons at least below 48em. |
| F15 | P3 | 9 Recovery | `#troubleshooting` | The table leaves out the failures this page's own flow causes: Copy failed (a blocked clipboard), a starter saved outside the folder that holds `vici/`, and a file saved as `.txt` or with the wrong encoding. | Add those rows, and in step 1 say what to do if Copy fails (open the starter and use View source, or use the terminal route in F1). |
| F16 | P3 | 3 Control | Theme toggle in the band | The toggle offers light and dark only. After one press the reader can't go back to the system theme, though `data-vc-theme-set="system"` exists. Its tooltip also stays "Dark theme" while dark is on and the sun is shown. | Add "Use system theme" (a menu, or a third state), and give the tooltip the action, "Light theme", while dark is on. |
| F17 | P3 | 2 Match (Jordan) | Step 4 and the lead | "The byline", "the guide's order" and "Exhibit 1" are used before they are explained. Step 4 assumes the reader knows the guide has chapters in a fixed order. | Gloss them on first use ("the byline, the 'Built by' line at the foot", "the How it works guide's chapters: …") and link the byline to Profile links. |
| F18 | P3 | 8 Aesthetic | Band at 320 px | The band wraps to two rows, 92 px, and stays sticky: 14 % of a 640 px window is band. | Below 360 px, fold the search button's label down to its icon so the band keeps one 60 px row. |
| F19 | P3 | 8 Aesthetic | Lead `<mark>` in dark | The night highlighter is rgb(87,51,51) behind near-white text and reads as a muddy brown band, not as rose. The mark on the page's one point almost disappears in dark. | Check the night `highlight` token against the band and the page ground so it reads as rose, as DESIGN.md's night theme describes. |
| F20 | P3 | 1 Visibility, Sam | `pre` blocks that overflow | `#get-vici-commands` and `#cdn-lines` get `tabindex="0"` but no role or name, so a screen reader announces an unnamed focus stop. | Give each one `role="region"` and an `aria-label` from its header ("Terminal commands", "jsDelivr lines"), as the script does for other scrolling wrappers. |
| F21 | P3 | Emotional journey | End of article | The page ends on Browser support. There is no "you now have a signed, working page" moment and no explicit next step besides the pager. | Move Browser support and What Vici leaves out above a closing "Next: Build a prototype" line, or end the steps section with a check of what you should now see. |
| F22 | P3 | Specificity | `.doc-hero` | The h1 is a label, not a claim. The product's own figure, a working page that is visibly Victor's in five minutes, isn't stated. | Make the lead the claim, with "five minutes" under the highlighter, if the build can stand behind it. |

Counts: P0 0, P1 1, P2 9, P3 12.

## Persona red flags

- **Alex (power user):** `/` opens search, which is good, but searching "install" or "cdn" finds nothing (F10). The clone line is cut off on screen, though Copy works (F7). Getting a starter means copy, open an editor, paste and save as, with no download and no one-line command (F1). Sixteen tab stops come before content, though the skip link works.
- **Jordan (first-timer):** reads "Press Copy beside one in Exhibit 1", presses it, sees "Copied", and isn't told to open a text editor (F15). Meets "byline" and "the guide's order" without a gloss (F17). The terminal block assumes git and a Unix shell; the ZIP alternative is in the paragraph after it, not before.
- **Sam (screen reader, keyboard):** focus is visible everywhere. "Copied" is announced only through a name change on the focused button (F13). The overflowing `pre` blocks are unnamed tab stops (F20). The steps are h2s inside an `ol`, so the heading list reads "Copy a starter, Put Vici beside it, Open it…" level with "Get Vici". That works, but it's a flat outline.
- **Casey (phone):** the Copy buttons are 32 px (F14). The troubleshooting fixes are off-screen to the right (F8). At 320 px the sticky band takes 92 px (F18). Copying a 33 KB starter to a phone's clipboard has little use, and the page doesn't say this is a desktop task.
- **Victor, returning after weeks (PRODUCT.md Users):** wants the three commands and the head lines, and gets them with Copy. He may run the unpinned clone and silently pick up a newer Vici than he expects (F3). On his Windows laptop the `cp -R` fails (F6). He then checks the year in Browser support and finds it disagrees with DESIGN.md (F4).
- **Cold-start AI agent (PRODUCT.md Users):** fetches this page as HTML and cannot press Copy. `starters/app.html` from a clone links `../dist/`, and only llms.txt holds the `sed` that rewrites it (F1). The agent gets conflicting facts: browser year (F4), pinned against unpinned source (F3), `vici.css` against `vici.min.css` (F11). An agent that reads only this page, and not llms.txt, will likely build a page whose links break.

## Provocative questions

1. If the product's measure is "a working page in five minutes from a cold start", why does the fastest route for the agent, its main builder, live only in llms.txt and not on the page called Getting started?
2. Would one terminal block (clone at a tag, `mkdir vici`, `cp`, `sed` a starter into `index.html`) make Exhibit 1's Copy buttons a convenience rather than the only way in?
3. Should Getting started be a deck page that ends on success, "Your page, signed, in five minutes", rather than a reference page that ends on browser support?
4. Should one source write the version and the browser baseline into this page, DESIGN.md and llms.txt, so the three stop drifting apart?
5. Is "What Vici leaves out" a getting-started topic at all, or does it belong to Components?
