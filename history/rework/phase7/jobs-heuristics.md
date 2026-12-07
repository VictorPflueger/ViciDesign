# Jobs review + UX heuristics + trunk test: Vici docs (reviewer: jobs)

Method: Playwright/Chromium, file:// URLs, 1280x800 and 375x812, light and dark. Clicked Get started, Search the docs, `/` search ("button" gave 12 results; "zzqx" gave a helpful empty state), the theme toggle, Copy on the App starter (the button reads "Copied") and the phone menu. Then followed Getting started for real: pasted the copied App starter as index.html in an empty folder, copied dist/ and assets/ into vici/ and opened it. The guide opened, Source Serif 4 loaded, there were no failed requests and the byline was present. The promise works for a person with a clipboard and git. Scripts and shots: /tmp/p7-jobs/.

## Home (index.html)

**Verdict: NOT DONE (score 7/10)**: 5 of 7 rows pass.
**The One Thing:** send a newcomer to a starter that is already signed and explains itself.
**Keeps its promise?** For Victor, mostly: Get started is the one filled button and goes straight to the steps. For a cold AI agent, no. Nothing on the home page points to llms.txt, the agent brief or the one-line copy command (see Getting started).

| Row | Pass/Fail | Why |
|---|---|---|
| One Thing in one sentence | Pass | The H1 and the lead say it, Get started is the only primary action and Exhibit 1 lists the starters right below it. |
| ≤3 steps to core value | **Fail** | Home, then Get started, then Copy, then paste into an editor and save, then clone the repo, mkdir and cp, then open. That is 5–6 actions, and one of them needs a terminal and git. There is no one-click "starter + vici/" download. |
| Experienced cold | Pass | Done at both widths and in both themes. |
| Working demo on the real device | Pass | The copied starter works offline from file:// on the first open. |
| Something removed this cycle | Pass | The hexagons and pastels of 1.x are gone and 74 classes were removed. "What changed" says so. |
| Error/empty/edge states at hero quality | Pass | The 404 page offers search and the four sections. The empty search says what to do next. Copy confirms with "Copied". The phone drawer is the weak spot: four tiles over an empty panel. |
| Proud to sign and use daily | **Fail** | A third of the audience (agents) has no way in from here. The hero's "signed" makes you stop and think (signed how? It means the byline). Exhibit 2's Blocks column and its run of `vc-` names read as inventory, not as a choice for the visitor. |

Cut list: Exhibit 2's "Blocks" count column (the family name and its page link are what a visitor acts on). The second search entry in the hero is a candidate too, since the header search is always there and `/` works.
Fix list (ranked): 1) Add an agent line to the home page and Getting started: "Building with an agent? Point it at llms.txt" with the link. 2) Offer a one-step "Download starter with vici/" (a zip, or a file with `download`) next to Copy, so getting started needs no git. 3) Rephrase "signed" as "carry your byline". 4) Fill the home page's phone drawer with Getting started, Classes A–Z and Changelog under the four sections.
Back of the fence: llms.txt is linked only from changelog.html. The changelog itself is reachable only from the home page's last paragraph: it is not in the header, the drawer or the footer.

**Heuristics score: 8/10.** Failed diagnostic rows: "Does anything make me think huh?" ("signed", the inventory table), which is minor. "Is the main action obvious?" holds for people but only partly for agents: minor here, major on Getting started.

## Getting started (start/getting-started.html)

**Verdict: NOT DONE (score 7/10)**: 5 of 7 rows pass.
**The One Thing:** take a cold builder from nothing to a working, signed page in four steps.
**Keeps its promise?** For a person, yes: I did it in about two minutes, and the troubleshooting table matches the real failure modes. For an agent, no. It can't press Copy. The page's only hint is "Source: `starters/`. Copy gives a starter with its links into `vici/`". An agent that copies starters/app.html gets `href="../dist/vici.css"`, which gives an unstyled page. The one-line `sed` command that solves this exists only in llms.txt.

| Row | Pass/Fail | Why |
|---|---|---|
| One Thing in one sentence | Pass | The lead says it: "Copy a starter, open it, replace its content". |
| ≤3 steps to core value | **Fail** | There are 4 numbered steps. Step 2 is really three terminal commands found in a later section (Get Vici). Step 1 points down to Exhibit 1, and step 2 jumps further down to Get Vici: the steps read out of order. |
| Experienced cold | Pass | Done. |
| Working demo on the real device | Pass | Following the steps verbatim produced a working, themed, signed page with its guide open. |
| Something removed this cycle | Pass | "What Vici leaves out" is a no list in public: no custom select, date picker, data grid or mega menu. |
| Error/empty/edge states at hero quality | Pass | "If it doesn't look right" maps each symptom to its cause and fix. The 404 page and the empty search are good. |
| Proud to sign and use daily | **Fail** | The agent path is missing (above). Small plywood: at the top of the page, "On this page" marks "Get Vici" as current while the reader is on the steps, which have no entry. The git clone line is cut off at 1280 px inside its scroll box. |

Cut list: none needed. The page is already lean; repeating Exhibit 1 from the home page is justified because Copy lives here.
Fix list (ranked): 1) In step 1, add the agent's way: "Agent or terminal: `sed 's#="\.\./#="vici/#g' ../ViciDesign/starters/app.html > index.html`", and link llms.txt. 2) Put the Get Vici terminal block inside step 2 (or step 2 inside it), so steps 1–3 read top to bottom without jumping. 3) Offer a one-click "Download with vici/" so the git step becomes optional. 4) Give the steps an "On this page" entry ("Four steps"), so the table of contents isn't wrong at the top. 5) Let the long clone line wrap, or show the repository URL on its own line.
Back of the fence: the starters' own `../dist/` links are invisible to a human, who only uses Copy, and fatal to an agent. The Copy button returns to "Copy" quickly, and nothing else announces success: no live region was found. A screen-reader user only gets the label change.

**Heuristics score: 7/10.** One major issue (severity 3: the agent can't complete the core task from this page) and one minor failed row (the "huh" moments from the out-of-order steps and the wrong current item in the TOC).

## Findings

| Issue | Heuristic | Severity | Where | Fix |
|---|---|---|---|---|
| An agent starting cold can't follow Getting started: Copy is a button, starters/ files link `../dist/`, and the sed one-liner lives only in llms.txt | Help and documentation; Match with real world (the agent is a real user) | 3 | start/getting-started.html step 1, Exhibit 1 source line | Put the sed one-liner and a link to llms.txt in step 1 |
| llms.txt is linked only from the changelog | Recognition over recall; Help and documentation | 3 | index.html, getting-started.html, footer | Link it from the home page, Getting started and the footer |
| Getting a working page needs a clipboard and an editor, then git and a terminal (5–6 actions) | Flexibility and efficiency; Don't make me think | 2 | Getting started steps 1–2 | Offer a one-click download of the starter with vici/ |
| Steps point down the page (Exhibit 1, then Get Vici) instead of being complete in place | Recognition over recall | 2 | Getting started steps 1–2 | Put the Get Vici commands into step 2 |
| "On this page" marks "Get Vici" as current while the reader is on the steps | Visibility of system status | 1 | Getting started, right rail at the top of the page | Add a "Four steps" entry, or mark nothing until the first heading |
| The git clone command is cut off at 1280 px (it scrolls sideways) | Aesthetic and minimalist design | 1 | Getting started, Terminal block | Wrap it, or break it before `../ViciDesign` |
| The hero's "signed" is ambiguous (it means carrying the byline) | Match with real world | 1 | Home H1 | "…prototypes that carry your byline, explain themselves…" |
| Exhibit 2's Blocks count and `vc-` name lists read as inventory | Aesthetic and minimalist design | 1 | Home, Find a part | Drop the Blocks column; keep the family and what it is for |
| The phone drawer on the home page holds only four tiles in an otherwise empty panel; the changelog is in no menu | Consistency and standards; Recognition over recall | 2 | Home 375 px menu, changelog.html | Add Getting started, Classes A–Z and Changelog to the drawer and footer |
| Copy confirmation is brief and visual only (the label changes; no live region found) | Visibility of system status | 1 | Copy buttons in Exhibit 1 | Announce "Copied" through a polite live region and hold it for about 2 s |
| On a phone, the app starter's stepper is scrolled so step 2 shows as "pares" | Visibility of system status | 1 | starters/app.html?guide=0 at 375 px | Show only the current step with "3 of 3", or wrap the stepper under the brand |

## Trunk test

Six questions: site / page / major sections / options here / where I am / search.

| Page type | 1280 px | 375 px (menu open too) | What answers the six questions |
|---|---|---|---|
| Home (index.html) | pass | pass | Vertex + "Vici" (aria "Vici, home") / H1 claim and title "Vici Design System" / header nav Start, Guidelines, Components, Brand (in the drawer on a phone) / Get started, Search the docs, Exhibits 1–2 / the home page is implied by the claim (no breadcrumb, correctly) / the header search box with `/`, plus the hero button. Phone menu: four section tiles only, sparse but correct. |
| Docs, Start (start/getting-started.html) | pass | pass | Brand / H1 "Getting started" and the title / header nav with Start underlined / sidebar of the Start pages and "On this page" / Start marked current, sidebar item highlighted, breadcrumb "Start > Getting started" (phone) / header search. Phone menu: section tiles with Start filled, then the Start pages with Getting started highlighted. |
| Docs, Guidelines (guidelines/layout.html) | pass | pass | As above: Guidelines current, "Layout & spacing" highlighted in a 10-item sidebar, breadcrumb "Guidelines > Layout & spacing", the "On this page" table of contents, search. |
| Docs, Components (components/exhibits.html) | pass | pass | Components current, Exhibits highlighted in a 12-item sidebar (including Classes A–Z), breadcrumb, table of contents (Claim, Highlighter…), search. |
| Docs, Brand (brand/logo.html) | pass | pass | Brand current, Logo highlighted, breadcrumb "Brand > Logo", table of contents (Which file to use…), search. |
| A–Z index (components/classes.html) | pass | pass | H1 "Classes A–Z", Components current, sidebar item highlighted, breadcrumb, letter bar A–P as local navigation, search. |
| Changelog (changelog.html) | pass | pass (weak) | Brand / H1 "Changelog" / header nav / options: the version headings only, with no local table of contents / breadcrumb "Vici > Changelog" and no section highlighted, which is correct because it sits outside the sections, but no menu leads to it / search. |
| 404 (404.html) | pass | pass | Brand / H1 "Page not found" with a plain cause / nav, plus "Or start from a section" with each section's pages / Search the docs (filled) / breadcrumb "Vici > Page not found" / search in both the header and the body. |
| Prototype screen (starters/app.html?guide=0) | pass (search n/a) | pass (search n/a) | Product name "Freight audit" plus a SIMULATION tag / H1 claim / stepper "1 It reads, 2 It compares, 3 You decide" / the decision bar (Dispute €21,300, Leave them), chips, tabs, How it works / "You decide" underlined (aria-current=step) / no search, which is right for a one-screen prototype. On a phone the stepper is scrolled to "…pares 3 You decide". |
| Website (starters/landing.html) | pass (search n/a) | pass (search n/a) | Name "Victor Pflüger" with Vertex / H1 "Agentic-AI prototypes, built to be shown." / nav Work, Topics, Experience, Contact (menu button on a phone opens a band dropdown) / See the work, Get in touch / one page, so no "you are here" is needed / no search, which is right for a one-page site. |

Overall: every docs page passes the trunk test at both widths. The navigation is good. The real gaps are the agent's way in and steps-to-value, not orientation.
