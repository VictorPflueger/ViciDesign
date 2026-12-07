# Jobs review, UX heuristics and trunk test, round 2: Vici docs (reviewer: jobs2)

## Method

- Rendered with Playwright/Chromium from file:// at 1280x800 and 375x812, in light and dark. Screenshots and scripts are in /tmp/jobs2/ and /tmp/p7-jobs2/.
- Clicked through as a visitor would:
  - Get started, which goes to start/getting-started.html.
  - Search with `/` and the phone's Search button. "vc-stat", "button", "starter" and "byline" all put the right hit first. "zzqx" gives "No results" and offers Classes A–Z and Tokens.
  - The theme toggle, which persists across a reload.
  - The phone menu.
  - Copy on the App starter. The clipboard gets 33.5 kB with 7 `vici/` links and 0 `../` links. The label changes to "Copied" and a live region announces it.
  - The terminal block's Copy.
- Followed the steps for real. I made a local copy of the repository at `../ViciDesign` (from `git archive HEAD`, standing in for the v2.0.0 clone), then in an empty folder ran `mkdir vici`, the `cp -R` and the `sed` line, and opened index.html with every network request blocked. The page shows Source Serif 4 and Source Sans 3 loaded, How the prototype works open, the byline present, and no failed requests or errors.
- Timing: under two minutes for a person, and four commands for an agent.
- Agent path: the home page and Getting started now link llms.txt, and the footer does on every page. llms.txt has the `sed` line. The brief, start/prototype-brief.md, has the full clone, mkdir and cp commands.

## Home (index.html)

**Verdict: NOT DONE (score 7/10)**. 5 of 7 rows pass.
**The One Thing:** send a newcomer, person or agent, to a starter that already carries the byline and the guide.
**Keeps its promise?** Mostly.
- The H1 now states the One Thing.
- Get started is the one filled button.
- An agent now has its way in ("An AI agent starts from llms.txt" in the lead and in the footer).
- But Exhibit 2 states a figure that another page contradicts (below).

| Row | Pass/Fail | Why |
|---|---|---|
| One Thing in one sentence | Pass | The H1 is the One Thing: "A prototype starts from the app starter, with its byline and its guide already in it." The highlighter marks "the app starter", and Exhibit 1's App row carries the same mark. |
| ≤3 steps to core value | **Fail** | From the home page, Copy gives the page but not `vici/`. The lead says "put Vici beside it" without saying how, so the visitor still has to go to Getting started for the clone and copy: home, then Get started, then the terminal block, then open, which is 4 or more steps. |
| Experienced cold | Pass | Done at both widths, in both themes, with real clicks. |
| Working demo on the real device | Pass | The starter, copied and given `vici/`, works offline from file:// on the first open. |
| Something removed this cycle | Pass | The hexagons and pastels of 1.x are gone, and "What changed" says so. Round 1's "signed" is gone from the hero. |
| Error/empty/edge states at hero quality | Pass | The 404 page offers search and the four sections. The empty search names the next step. Copy announces "Copied". (The phone drawer is still the weak spot: four tiles over an empty white panel.) |
| Proud to sign and use daily | **Fail** | Exhibit 2's total row reads "All: every class, its modifiers and parts included, on Classes A–Z: **76**". Classes A–Z says "**553** in all", and `dist/vici.css` really has 553 class selectors and 151 blocks. The 76 is the sum of the main classes listed per family. Vici's own rule is that key figures never contradict the screen, and the home page breaks it. Exhibit 2 still reads as an inventory of class names rather than a choice for the visitor. |

**Cut list:**
- Exhibit 2's "Classes" count column and its "All 76" row. The family name and its page link are what a visitor acts on; link Classes A–Z in the lead instead.

**Fix list (ranked):**
1. Fix or cut the 76. Either drop the column, or label it honestly ("Main classes", total 76) and say "553 classes in all on Classes A–Z".
2. Give the home page's lead the one-command path, or a link to it: "Copy a starter and run the three commands in Getting started". The home page then promises something the visitor can do from there.
3. Fill the home page's phone drawer under the four tiles, with Getting started, Classes A–Z, Changelog and llms.txt, so it isn't an empty white panel.

**Back of the fence:**
- The home page's phone drawer is empty.
- Search and the Previous link on Getting started call the home page "Overview", a name that appears nowhere on the home page itself.

**Heuristics score: 9/10.** There is no issue of severity 3 or more. One diagnostic row fails: "Does anything make me stop and think 'huh?'", because of the 76 against the 553.

## Getting started (start/getting-started.html)

**Verdict: NOT DONE (score 7/10)**. 5 of 7 rows pass.
**The One Thing:** take a cold builder, person or agent, from nothing to a working page that carries the byline and the guide, in four steps.
**Keeps its promise?** Yes on the happy path. Following the terminal block verbatim gives a working, themed, signed prototype with its guide open, offline. But the page leads with the longer path, and its two paths collide (below).

| Row | Pass/Fail | Why |
|---|---|---|
| One Thing in one sentence | Pass | The lead: "Four steps: copy a starter, put Vici beside it, open it and replace its content." |
| ≤3 steps to core value | **Fail** | A 3-action path exists: copy the terminal block, paste it in an empty folder, open index.html. But the page presents it as an aside: step 1 says "In a terminal, the last command of step 2 writes the app starter for you instead". What the page leads with is the editor path: press Copy in Exhibit 1 further down, paste into an editor, save, then a terminal for step 2, then open. That is 5–6 actions in two tools, and step 1 sends the reader down to Exhibit 1 and forward to step 2. |
| Experienced cold | Pass | Done. |
| Working demo on the real device | Pass | Verified offline: guide open, fonts loaded, byline present, 0 failed requests. |
| Something removed this cycle | Pass | "What Vici leaves out" is a no list in public. |
| Error/empty/edge states at hero quality | Pass | "If it doesn't look right" maps each symptom to its cause and fix. The empty search and the 404 page are good. |
| Proud to sign and use daily | **Fail** | (a) **The two paths collide.** The terminal block's Copy copies all five lines, including `sed … app.html > index.html`. A reader who follows step 1 with Dashboard, Blank or Landing and then pastes step 2 has their index.html silently replaced by the app starter. The `# Without step 1` comment doesn't stop a shell. (b) "On this page" still marks "Get Vici" as current while the reader is on the steps, which have no entry (unchanged from round 1). (c) At 375 px the block's five commands wrap into 11 lines with no hanging indent, so the URL and the comment's tail ("links led into vici/") look like commands of their own; at 1280 px the clone line breaks too. (d) The page says llms.txt has "the same commands", but llms.txt has only the `sed` line; the clone and copy are in the prototype brief. (e) "its links led into vici/" is an odd phrase ("pointed"). |

**Cut list:**
- The `sed` line and its comment from step 2's block. One block, one job.
- The editor-paste instructions as the lead path.

**Fix list (ranked):**
1. Make one path the default and split the two:
   - Step 1 becomes "Get Vici and the app starter": the clone, mkdir, cp and `sed`.
   - The other starters get "for another starter, change `app` to `dashboard`, `blank` or `landing`".
   - Exhibit 1's Copy stays as the no-terminal alternative, and its paragraph says to run the block without the last line.
   - The steps then read top to bottom with no forward reference, and nothing overwrites.
2. Give the steps an "On this page" entry ("Four steps"), so the rail isn't wrong at the top.
3. Set the terminal block so that wrapped lines hang (an indent on continuation, or `white-space: pre` with a scroll on the phone), so each command reads as one line.
4. Either put the clone and cp lines into llms.txt's Starters line, or change "with the same commands" to "with the starter command, and the brief has the rest".
5. Change "led into" to "pointed into". Keep the PowerShell `Copy-Item` code from breaking the sentence at ". Without git" (end the sentence before the code block, or put it in a block of its own).

**Back of the fence:**
- The rail's current item is wrong at the top of the page.
- The phone rendering of the terminal block.
- The Previous link's label "Overview".

**Heuristics score: 7/10.**
- One severity-3 issue, the paste that overwrites the reader's chosen starter (error prevention), costs 2.
- The "huh" row costs 1: the forward reference to step 2 and the wrong current item in the rail.
- Everything else passes: search is in the header and on `/` with good results, the breadcrumb shows on the phone, the side navigation marks the current page, the theme persists, and Copy is announced.

## Findings

| Issue | Heuristic | Severity | Where | Fix |
|---|---|---|---|---|
| The terminal block's Copy includes `sed … > index.html`. After step 1 with any starter other than App, pasting step 2 silently replaces the reader's index.html with the app starter. | Error prevention | 3 | start/getting-started.html, step 2 Terminal block | Take `sed` out of the block. Make "clone + copy + sed with `app`/`dashboard`/`blank`/`landing`" the one default path, and make editor paste the alternative. |
| Step 1 sends the reader down to Exhibit 1 and forward to "the last command of step 2". The faster 3-action path is hidden as an aside, and the numbered order makes it 5–6 actions in two tools. | Recognition rather than recall; Don't make me think | 2 | Getting started, steps 1–2 | Reorder as in fix 1, so the steps are complete in place, top to bottom. |
| Home Exhibit 2's "All: every class, its modifiers and parts included: 76" contradicts Classes A–Z's "553 in all". | Consistency and standards (and Vici's own key-figure rule) | 2 | index.html, Exhibit 2 total row | Drop the count column, or label it "Main classes" and state 553 for all. |
| "An AI agent starts from llms.txt … with the same commands", but llms.txt has only the `sed` line, not the clone, mkdir or cp. | Help and documentation; Match with real world | 2 | Getting started, Get Vici; llms.txt Starters line | Add the three setup lines to llms.txt, or reword the claim and point to the brief. |
| At 375 px the five commands wrap into 11 lines with no hanging indent, so the URL and the comment's tail read as commands. At 1280 px the clone line breaks too. | Aesthetic and minimalist design; Recognition | 2 | Getting started, Terminal block (phone especially) | Hanging indent for wrapped lines, or no wrap with horizontal scroll on the phone. |
| "On this page" marks "Get Vici" current while the reader is on the four steps (unchanged from round 1). | Visibility of system status | 1 | Getting started, right rail at the top of the page | Add a "Four steps" entry, or mark nothing until the first heading. |
| The phone drawer on home, the changelog and the 404 page is four tiles over an empty white panel. | Aesthetic and minimalist design; Recognition | 1 | index.html, changelog.html and 404.html at 375 px, menu open | List Getting started, Classes A–Z, Changelog and llms.txt under the tiles. |
| The home page is called "Overview" in search and the Previous link but nowhere on the home page. | Consistency and standards | 1 | Getting started's Previous link; search results | Use "Home", or title the home page "Overview" somewhere visible. |
| "its links led into vici/"; PowerShell code breaks the sentence so that a line starts ". Without git" | Match with real world (copy) | 1 | Getting started, step 2 | "pointed into"; end the sentence before the code. |
| The table links (starter names, family names) are 20 px tall at 375 px. The row spacing meets WCAG 2.5.8, but they fall short of the 40 px Vici sets for prototypes. | Accessibility (target size) | 1 | Home Exhibits 1 and 2, Getting started Exhibit 1 | Let the link fill the row's height on touch widths. |

## Trunk test

The six questions: site, page, sections, options, where am I, search.

| Page type | 1280 px | 375 px (with menu open) | What answers the six questions |
|---|---|---|---|
| Home (index.html) | pass | pass: the drawer has the four section tiles and nothing else, and none is marked, which is right for the home page | **Site:** Vertex and the "Vici" wordmark. **Page:** the claim H1 and the title "Vici Design System". **Sections:** Start, Guidelines, Components and Brand in the band; on the phone, in the drawer. **Options:** Get started (primary), Search the docs, Copy on each starter. **Where am I:** the home page, reached from the logo; no section marked. **Search:** the band's search field with `/`, plus the hero button. |
| Docs, Start (start/getting-started.html) | pass | pass | **Site:** the logo. **Page:** the H1 "Getting started" and the title. **Sections:** the band with Start underlined. **Options:** the side navigation, the "On this page" rail, Copy buttons, Previous/Next. **Where am I:** Start underlined, Getting started filled in the side navigation; on the phone, the breadcrumb Start › Getting started and, in the drawer, Start tile filled and Getting started marked. **Search:** the band (a "Search" button on the phone). The rail's current item is wrong at the top: see the findings. |
| Docs, Guidelines (guidelines/layout.html) | pass | pass | As above: Guidelines underlined, Layout & spacing filled; on the phone, the breadcrumb Guidelines › Layout & spacing and the drawer's Guidelines tile plus its list. |
| Docs, Components (components/exhibits.html) | pass | pass | As above: Components underlined, Exhibits filled; on the phone, the breadcrumb and the drawer. |
| Docs, Brand (brand/logo.html) | pass | pass | As above: Brand underlined, Logo filled (2-item section); on the phone, the breadcrumb Brand › Logo. |
| A–Z index (components/classes.html) | pass | pass | **Page:** the H1 "Classes A–Z", with "553 in all". **Where am I:** Components underlined, Classes A–Z filled; on the phone, the breadcrumb and the drawer. **Options:** a letter jump grid and the A–W rail. **Search:** the band. |
| Changelog (changelog.html) | pass | pass: the drawer is only the four tiles, but the breadcrumb answers "where" | **Site:** the logo. **Page:** the H1 "Changelog". **Sections:** the band, with none marked (it sits outside the four). **Where am I:** the breadcrumb Vici › Changelog at both widths. **Search:** the band. |
| 404 (404.html) | pass | pass | **Page:** the H1 "Page not found". **Where am I:** the breadcrumb Vici › Page not found. **Options:** Search the docs (primary), then "Or start from a section" with the four sections and their contents. **Search:** the band and the button. |
| Prototype screen (starters/app.html?guide=0) | pass | pass | **Site:** the "Freight audit" name in the band, with SIMULATION. **Page:** the claim H1. **Sections:** the run's steps 1 It reads, 2 It compares, 3 You decide. **Options:** the decision bar (Dispute €21,300 / Leave them), Review/Approve, filters, How it works. **Where am I:** step 3 underlined, with aria-current="step"; on the phone, the steps that aren't current show their number alone and the current one its name. **Search:** none, which is right for a single-screen prototype. There is no menu by design: the band is the whole navigation. |
| Website (starters/landing.html) | pass | pass | **Site:** Vertex and "Victor Pflüger". **Page:** the hero H1. **Sections:** Work, Topics, Experience and Contact in the band; on the phone, a dropdown under the menu button. **Options:** See the work, Get in touch. **Where am I:** a one-page site; the anchors carry no current mark, which is acceptable for one page. **Search:** none, which is right for a one-page site. |

## Since round 1

Fixed:
- llms.txt is linked from home, Getting started and every footer.
- The terminal one-liner is on the page.
- The clone line wraps instead of being cut off.
- Copy is announced through a live region.
- "signed" is gone from the hero.

Still open:
- The rail's current item on Getting started.
- The empty phone drawer.
- Exhibit 2 as an inventory.

New:
- The terminal block's last line overwrites the starter chosen in step 1.
- Home's 76 contradicts Classes A–Z's 553.
