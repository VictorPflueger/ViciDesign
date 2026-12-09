---
name: vici
description: Vici, Victor Pflüger's design system (VictorPflueger/ViciDesign). Use it to build, restyle, review or upgrade any prototype, demo, challenge, showcase, report, presentation or website for Victor, or any page that should look like Vici or carry his "Built by" byline; for Vici's vc- classes and --vc- tokens, its starters, the How it works guide and key figures; for charts and themes in Vici's palette (Streamlit, Power BI, Python, Tailwind); and for diagrams in Vici's diagram-design profile.
---

# Vici

Vici {{version}} is the design system of every prototype, demo, challenge, showcase and website Victor Pflüger builds: one stylesheet, a small script that sets the theme before the page is drawn, an optional script that runs the components, tokens, 86 icons, five starters and themes for Streamlit, Power BI, Python and Tailwind. It is plain HTML and CSS with nothing to install or build. A prototype keeps its own copy of Vici in a `vici/` folder beside it, so it works offline and under a security policy that allows only its own files.

Every screen is a consulting exhibit: a merlot band across the top (the brand, and on a prototype the run's steps, what its agent does from first to last), one claim as its title with its figure under the highlighter, numbered exhibits that prove it, grey with one point, a source line under each, and a decision bar where a person decides. White paper, merlot ink, a rose highlighter, Source Serif 4 for claims and figures, Source Sans 3 for the interface and exhibits, Source Code Pro for code, square corners and hairline rules.

`<skill>` below is this skill's folder, the base directory named when the skill loads; quote it in a command when its path holds a space. Its pages are in `<skill>/references/` ([references/index.md](references/index.md) lists them), its page check is `<skill>/scripts/check-page.mjs`, and the checks that script runs, the browser test and the themes are in a clone of the release, `../ViciDesign` (step 2). All of it is written from the Vici {{version}} sources.

## Name the surface first

| Surface | Starter | Opens with a How it works guide | Key figures |
| --- | --- | --- | --- |
| Prototype: an agent works, a person decides | [references/starter-app.html](references/starter-app.html) | Yes, "How the prototype works" | Two to four |
| Demo of figures and charts | [references/starter-dashboard.html](references/starter-dashboard.html) | Yes, "How the demo works" | Two to four |
| Prototype you lay out yourself, under a strict security policy | [references/starter-blank.html](references/starter-blank.html) | Yes, "How the prototype works" | Two to four |
| Website, such as Victor's personal site | [references/starter-landing.html](references/starter-landing.html) | No, websites have none | None needed |
| Presentation: a deck presented one slide at a time, read as a page and printed as a handout | [references/starter-deck.html](references/starter-deck.html) | No, a presentation has none | None |

A challenge or a showcase takes the starter of what it shows, the app starter when an agent works and a person decides, the dashboard starter for figures and charts, and opens with "How the challenge works" or "How the showcase works". A presentation with a what-if that moves key figures is a showcase too. A report is part of the prototype whose run ends in it, as [references/components-report.md](references/components-report.md) shows: its markup sits in that prototype's page and is checked with it, and the byline on its last page is the report's, not the page's. The file `Vici.report.html()` exports from it is no page to check: it carries its own styles and a policy that allows them, by design. Below, "prototype" covers prototypes, demos, challenges and showcases. A website is a page people read, where no agent works and nothing is decided, such as Victor's personal site. A page that is neither takes the row it is closest to: one where a person decides with figures is a prototype, one to read is a website. The rows are HTML pages: a Streamlit app or a Power BI report takes Vici's theme, and in Streamlit its byline helper, from [Charts, themes and diagrams](#charts-themes-and-diagrams), since the starters and step 7's checks are for HTML; the helper is `vici_byline()` in the clone's `integrations/streamlit/`, as [references/start-integrations.md](references/start-integrations.md) shows. To review a page without changing it, make step 2's clone but not its copy, so nothing in the page's folder changes: check a 2.x page with a clone of its own release, named with `--vici`, and a 1.x page with this one, whose names lines are then the list its move works through. Run step 7, then step 8, whose verdict and fix list go to the person unfixed. A German page says "So funktioniert der Prototyp" (die Demo, die Challenge, der Showcase), labels its byline "Erstellt von", writes the AI notice "Sie interagieren mit einem KI-System" and captions its exhibits "Abbildung".

The agent brief, [references/brief.md](references/brief.md), is how a prototype is built: the reader it is for, the three things it keeps, its rules, its checks and the partner review. The steps below follow the brief's, with the places this skill keeps its files and the release they are pinned to; where a command here differs from the brief's, run this one. A page from Vici 1.x runs the migration guide's commands instead, as the next paragraphs say.

An existing page, a file that is already there unless the person asked for a new one, keeps its content and its layout: it runs steps 1 and 2, skips steps 3 and 4, and runs steps 5 to 8. It gets the three lines of [references/start-getting-started.md#existing-page](references/start-getting-started.md#existing-page) in its head, the byline at its end and, for a prototype, two to four key figures at the top right, the one change to its layout, and a guide whose dialog comes before the page's byline in the markup. Its words keep their meaning: where step 7's writing check fails a sentence, rewrite it to pass, and ask the person before a change that alters what it says.

First read the release an existing page holds: the `version` in its `vici/dist/tokens.json`, or for a page that links Vici from jsDelivr, the release in its addresses (`@v{{version}}`).

- Without Vici, a page that links neither a `vici/` folder nor jsDelivr, it goes on with step 1 and step 2, which gives it its `vici/`.
- On {{version}} or an earlier 2.x release, it goes on with step 1 and step 2, which replaces its `vici/`. A page that links Vici from jsDelivr has no `vici/` to replace: in step 2 it changes the release in every `@v…` address to `@v{{version}}` instead of copying, and step 7 checks it as a page without a `vici/`.
- On a release newer than {{version}}, stop and tell the person: this skill is older than the page ([Upgrade a page to a newer Vici](#upgrade-a-page-to-a-newer-vici)).
- On 1.x, or with a `vici/` whose `dist/tokens.json` is missing or names no version, which only a copy of 1.x can be, it moves by the migration guide, [references/start-migration.md](references/start-migration.md), with the guide's commands. A prototype reads the brief first (step 1). Then the guide runs from [Before you begin](references/start-migration.md#before-you-begin) to its step 6 in place of steps 2, 3 and 4 here and of step 7's page check: its step 4 adds the key figures and the guide, step 5 here makes the decisions move the figures, and its step 6 checks the rules of step 6 here. The guide's check, `check-page.mjs` in the clone's `integrations/claude/skills/vici/scripts/`, is this skill's own script. Once the guide's step 6 ends on PAGE OK, the rest of step 7 here runs (the run's two checks, the guide's browser test and the look at both sizes), then step 8, and the guide's step 7 commits the move.

The steps need git and Node.js 18 or later in a POSIX shell (on Windows, the Git Bash that comes with Git for Windows). Step 7 also needs, for a prototype, Playwright with Chromium (`npm i -g playwright && npx playwright install chromium`, which the guide test finds in npm's global folder, or at the path in `PLAYWRIGHT_MODULE`), and Python 3 to serve a page whose scripts are modules or that fetches its own files.

## Build a page

1. For a prototype, read [references/brief.md](references/brief.md) in full before you write any markup. Done when you can name the brief's three things and the reader it builds for. A website skips this step.
2. Put Vici beside the page (the brief's step 1). In the page's folder, or for a site of several pages in the folder that holds them all, once (a page in a subfolder shares that `vici/` and that clone), clone the release:

   ```sh
   git clone --depth 1 --branch v{{version}} {{repo}}.git ../ViciDesign
   ```

   When the clone fails:
   - `../ViciDesign` is already a git clone: if `git -C ../ViciDesign status --porcelain` prints nothing, fetch this release into it with `git -C ../ViciDesign fetch --depth 1 origin tag v{{version}} && git -C ../ViciDesign checkout v{{version}}`. If it lists changes, stop and tell the person: someone has edited that clone.
   - `../ViciDesign` exists without a `.git` folder: rename it `../ViciDesign-old` (`mv ../ViciDesign ../ViciDesign-old`), then clone.
   - git finds no tag `v{{version}}`: the release isn't tagged yet, so take `main` instead: `git clone --depth 1 {{repo}}.git ../ViciDesign`, or in a clone that is already there, `git -C ../ViciDesign fetch --depth 1 origin main && git -C ../ViciDesign checkout --detach FETCH_HEAD`.
   - There is no network: stop and tell the person, as Vici comes only from the release.

   Then `../ViciDesign/package.json` must read `"version": "{{version}}"`. If it reads another version, stop and tell the person which: this skill's pages and checks describe {{version}}, and a clone of another release differs. Only then copy its two folders into the page's `vici/`, replacing whatever was there:

   ```sh
   mkdir -p vici && rm -rf vici/dist vici/assets && cp -R ../ViciDesign/dist ../ViciDesign/assets vici/
   ```

   Done when `vici/dist/tokens.json` reads `"version": "{{version}}"` and `vici/assets/fonts/` holds the fonts. A website that may load files from another server can link Vici from jsDelivr instead, as [references/start-getting-started.md#jsdelivr](references/start-getting-started.md#jsdelivr) shows: then it also points every other `vici/` address the starter holds (its favicon, the byline's portrait and LinkedIn mark, the contact section's mark) at the release on jsDelivr, as [references/brand-profile-links.md#byline-anywhere](references/brand-profile-links.md#byline-anywhere) does, or keeps a copy of `vici/assets/`; it still needs the clone for step 7.
3. For a new page, copy the surface's starter (the brief's step 2), such as `cp <skill>/references/starter-app.html index.html`, never over a file that is already there: when the file exists, it is an existing page (above), or ask the person which they mean. Its links already lead into `vici/`. Write the page's attributes in double quotes, as the starters do: the byline, writing, guide, exhibit and count checks read only those. Done when the page opens from disk with its byline and, for a prototype, its guide.
4. Lay the page out top to bottom (the brief's step 3), a prototype's screen as [references/start-prototypes.md#page-structure](references/start-prototypes.md#page-structure) shows: the band, the claim with its key figures, the exhibits, the decision bar where the story waits for a person, the byline. Take each part's markup from the component pages, which give the code first:

   | Part | Reference |
   | --- | --- |
   | The screen's frame: the band, a head with the claim, a body whose exhibits scroll, a foot with the byline (`vc-screen`) | [references/guidelines-layout.md#screen](references/guidelines-layout.md#screen) |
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

   Look a class up in [references/components-classes.md](references/components-classes.md), which names the page that shows it, and a token in [references/start-tokens.md](references/start-tokens.md). Done when, at 1280 × 720, a prototype's first view shows the band, the claim with its figure, the key figures, the first exhibit and the decision bar if the screen asks for a decision, and a website's first view shows its cover with its claim.
5. For a prototype, let decisions move the key figures (the brief's step 4), as [references/components-exhibits.md](references/components-exhibits.md) shows:
   1. Give each key figure an id.
   2. On each decision that changes what a key figure counts, call `Vici.figure(id, text)` (or pass the `.vc-stat` element): it sets the number, keeps the unit, and draws the highlighter on the figure it changed. A decision that leaves things as they are, such as the app starter's Leave them, changes no figure.
   3. Where the screen also shows the value a decision replaced, struck through in front of the new one, the page's script writes it before that call: the first time it puts an `<s class="vc-stat__was">` holding the old value at the start of the figure's value, and after that it rewrites that element's words. `Vici.figure()` keeps the `<s>` in front, and the stylesheet draws it struck through with an arrow to the new value, so a figure has no `<s>` until a value has moved. After a decision: `<p class="vc-stat__value"><s class="vc-stat__was">€14,146</s>€1,644</p>`.
   4. Undo calls `Vici.figure()` with the value it restores, which draws the highlighter as any change does; when Undo brings the figure back to where it started, the page's script removes the `<s>`.

   The app starter writes no `<s>`: its figures are totals that each decision that moves rows, and its Undo, work out again from the rows. The guide explains every figure. Done when every decision that changes what a key figure counts, and its Undo, moves that figure, and a struck-through value, where the screen shows one, reads the value it replaced.
6. Keep the rules (the brief's steps 5 to 7): for a prototype, the brief's rules, words, icon, README and sizes; for every surface, the look in [references/design.md](references/design.md) and the words in [references/guidelines-writing.md](references/guidelines-writing.md). Done when every rule that applies holds on every screen.
7. Check the page (the brief's Check it) from its folder, once for each HTML file. Each page sits beside `vici/`, as the starters do, so the check finds the clone at `../ViciDesign`:

   ```sh
   node <skill>/scripts/check-page.mjs index.html
   ```

   What it reads and prints:
   - Every check reads the page without its comments (HTML comments, `/* */` in stylesheets and style attributes, `//` and `/* */` in scripts), so code commented out during a move counts for none of them. The checks that read markup (the byline, writing, guide, exhibit, count and part checks) also leave out the code of the page's inline scripts, so a template in one is no markup to them.
   - The two names checks and the storage check also read the page's own files, without their comments: the stylesheets and scripts it links by a relative path, then what those files, its inline scripts and its `<style>` elements `@import` and `import` by a relative path, file after file. A file in a `vici/` folder is Vici's and goes unread, but a link, script or image into `vici/` that isn't there is named.
   - The byline, writing, guide, exhibit and count checks read attributes written in double quotes only, and so does the report check for its byline; the other checks also read single quotes. So write the page's attributes in double quotes, as step 3 says.
   - One line for each check, in this order: Vici release, when the page links a `vici/` folder whose `dist/tokens.json` names a version, which fails unless the clone is that release; linked files, a stylesheet or script of the page's own, or a file one imports, that is missing or a folder (an image, font or preload of its own that is missing isn't named here, but the browser's console shows it); the names from Vici 1.x the page uses, each with what replaces it, sprite ids (`#vc-<icon>`) among them; the `vc-` names Vici {{version}} doesn't have, in the page's markup, styles and scripts; the byline, writing, guide, AI notice, exhibit and count checks; the storage rule on the page's own scripts; the policy check when the page carries a security policy; and the check of each part the page holds. `vc-` and `--vc-` are Vici's, so a page's own class or custom property under them is named too; the classes Vici reads without styling them (`vc-logo`, `vc-wordmark`, `vc-byline__label`, and the live-run dialog's `vc-live__key`, `__research`, `__forget` and `__start`) and Vici's storage key `vc-theme` pass.
   - `✓` marks a check that passed, and `✗` one that failed, with its problems on the lines under it, a problem in one of the page's own files starting with that file's path. A line that starts with `?` means the clone couldn't run that check: it lacks the check's file or function, as a clone of another release does, the file fails to load, or the check stopped with an error, given after the `?`. A `?` fails the page too. The last line reads PAGE OK, or how many checks failed.
   - It exits with 0 when its last line reads PAGE OK, with 1 when a check failed or couldn't run, and with 2, its reason on stderr, when no page or more than one is given, the page is missing, a folder or no `.html` or `.htm` file, an option is unknown, lacks its value or, for `--website`, has one, or no clone is found.

   Three options, and a variable:
   - `--website` marks a website or a presentation, which has no guide: it skips the guide and storage checks, and nothing then checks what the page keeps (the landing and deck starters keep the reader's theme, `vc-theme`). Check a presentation with it:

     ```sh
     node <skill>/scripts/check-page.mjs index.html --website
     ```

     How a presentation is built, its two views, layouts, keys and builds, printing and the rest, is in [references/start-presentations.md](references/start-presentations.md).

     Deliver a presentation as two files, always: the deck as one HTML file and its PDF handout, together in the same reply, with a link where the deck is published. Once the page check ends on PAGE OK, write both from the deck's folder:

     ```sh
     node ../ViciDesign/scripts/deck-files.mjs index.html
     ```

     It writes `index.single.html`, with Vici's stylesheet, fonts, scripts and images inside it so it opens with no `vici/` folder, and `index.pdf`, printed from that file in the light theme, one A4 landscape sheet a slide. It ends on FILES OK. How and why is in [references/start-presentations.md#deliver](references/start-presentations.md#deliver).
   - `--storage-allow <file>[,<file>…]` (or `--storage-allow=<file>…`) names the files that may use web storage, a prototype's language choice and nothing else. Name a file by its path from the page's folder, without `?…`, `#…` or a leading `./` (`js/lang.js` matches `src="./js/lang.js"`); a module by the path it resolves to (`./lang.js` imported from `js/app.js` is `js/lang.js`); and the page's own inline scripts by the page's file name (`index.html`).
   - `--vici <clone>` (or `--vici=<clone>`) names the clone, for a page whose folder doesn't sit beside `../ViciDesign`: a page in a subfolder, checked from its own folder, passes `--vici ../../ViciDesign`, and a clone kept elsewhere its path. Without it the script takes the folder in `VICI_DIR`, else `../ViciDesign` beside the page's folder. A path in `--vici` or `VICI_DIR` is read from the folder you run the check in.

   What it can't see, and what to do instead:
   - A file addressed from the site's root (`/css/site.css`) or on another site, whose names and storage calls go unread: link it by a relative path, or check it by hand.
   - A module imported from a computed path (`import(path)`): write the path out. A worker, a service worker or a frame the page starts, and a script loaded with `importScripts()`, go unread: check their storage calls by hand.
   - Web storage in an event handler in the markup (`onclick="…"`) or a `javascript:` address: the storage check reads `<script>` elements and script files only. Move such code into a script file, as a page under a security policy must.
   - What a script writes into the page while it runs: no check here sees it. Where a prototype's script builds its exhibits, key figures, parts or words, its run script (below) also passes the page as each step leaves it (`await page.content()`) to the same functions in the clone, such as `exhibitProblems()` from `scripts/lib/exhibit.mjs`, `countProblems()` from `scripts/lib/counts.mjs`, `bylineProblems()` from `scripts/lib/byline.mjs` and `writingProblems()` from `scripts/lib/writing.mjs`.
   - A name a script puts together while it runs (`'vc-tag--' + tone`, `` `--vc-${ramp}-500` ``, `'#vc-' + icon`, `['vc-tag', tone].join('--')`): the names checks read whole names only. Each such name starts as a `vc-` string in the script, so read every line of the page's scripts that holds one, list every name it can make from the values it takes, and look each one up in [references/start-migration.md#names](references/start-migration.md#names), or for a name {{version}} should have, a class in [references/components-classes.md](references/components-classes.md), a custom property in [references/start-tokens.md](references/start-tokens.md) and an icon in [references/guidelines-icons.md](references/guidelines-icons.md). In the page's folder, and in any other folder that holds the page's own scripts (never the folder above it, which holds the clone), this lists the script files' lines; read the `<script>` elements of each HTML file the same way:

   ```sh
   grep -rn "vc-" --include='*.js' --include='*.mjs' --exclude-dir=vici --exclude-dir=node_modules .
   ```

   A prototype also passes the brief's two checks of a run, as [references/brief.md#check-it](references/brief.md#check-it) gives their inputs, in a script of your own, kept outside the page's folder (beside it, such as `../check-run.mjs`, so the page never ships it and step 7's search doesn't read it): open the page from disk, or from a server as below when it doesn't run from disk, in a fresh browser with Playwright, walk every step, then pass what is stored to `storedKeyProblems(keys, { prefix })` from the clone's `scripts/lib/storage.mjs` and each step's words to `recordIdProblems(text, ids)` from its `scripts/lib/ids.mjs`. An import is read from the importing file's own folder, so `../check-run.mjs`, beside the page's folder and the clone, imports them so:

   ```js
   import { storedKeyProblems } from './ViciDesign/scripts/lib/storage.mjs';
   import { recordIdProblems } from './ViciDesign/scripts/lib/ids.mjs';
   ```

   `prefix` is the lower-case word the prototype's language key starts with (`pestel` for `pestel.lang`), letters and digits only, starting with a letter, or `storedKeyProblems()` (`scripts/lib/storage.mjs`) stops with an error; a prototype without a language choice passes its own name written so, such as `freightaudit`. The ids check skips ids shorter than three characters. An empty list proves nothing until a planted mistake is caught: in one run, plant a key from the test script itself (`page.evaluate(() => localStorage.setItem('planted', '1'))`, which a strict policy can't block) and see `storedKeyProblems()` name it, and give `recordIdProblems()` (`scripts/lib/ids.mjs`) an id the screen shows and see it named; then remove both plants. An ES module doesn't look in npm's global folder, so load Playwright there by its path:

   ```js
   import { createRequire } from 'node:module';
   import { execSync } from 'node:child_process';
   const { chromium } = createRequire(import.meta.url)(`${execSync('npm root -g').toString().trim()}/playwright`);
   ```

   A page whose scripts are modules, or that fetches its own files, doesn't run from disk: serve its folder in the background and keep the server's process id, with `python3 -m http.server 8000 & echo $! > ../server.pid` (`py -3` in place of `python3` in Git Bash on Windows without `python3`), on another port such as 8001 when 8000 is taken; use its address, such as `http://localhost:8000/index.html`, and stop the server with `kill "$(cat ../server.pid)"` when you are done.

   Then, for a prototype, test the guide in a browser with `node ../ViciDesign/scripts/check-guide-render.mjs . index.html` (or with the page's address in place of `. index.html`), which ends on GUIDE BEHAVIOUR OK. It reads the guide's own words, so a German guide passes, and drives the chapters `what`, `how` and `present`, Back, Next, the count and the band's How it works button, as [references/components-guide.md](references/components-guide.md) gives their markup. It passes when, among what its header lists, the guide opens by itself with the focus on Next, Back disabled on the first chapter and no live region; Next moves the focus to the next chapter's heading, its `h3`; the rail jumps; Escape closes it and the band's button reopens it at the first chapter; Start on the last chapter closes it and gives the focus back to that button; a reload doesn't reopen it; `?guide=0` keeps it closed and `?guide=present` opens it at the presenting chapter; it fills a 375 × 760 screen; and no tab it opens logs an error in the browser's console. It drives the page's first guide; with a guide per language the content check reads both. Without Playwright it exits with 2.

   Look at the page at 1920 × 1080 and 1280 × 720, in light and in dark, switched with the band's theme button: open it in a browser, or take screenshots with Playwright. A website is looked at the same way; its first view shows its cover, the opening section with its claim.

   Done when the page check ends on PAGE OK, nothing on screen is cut off or overlaps, and, for a prototype, the run's two checks return nothing once each has caught its plant and the guide test ends on GUIDE BEHAVIOUR OK.
8. For a prototype, review it cold, as the partner who presents it tomorrow, the way [references/brief.md](references/brief.md) ends: the One Thing, every step walked as the dumbest user possible, then a verdict with cut, fix and keep lists. Fix what is on the fix list and review again; what you can't fix yourself, such as the icon from Victor's website, goes to the person with the verdict. Done when the verdict reads ready, or the person has a verdict of not ready with its fix list.

## What every page keeps

Every surface ends with Victor's byline, a `<p class="vc-byline">`: "Built by", his portrait and name linking to LinkedIn and a globe linking to his website, named for screen readers, both links with `rel="author"`. A surface that can't hold links, such as a Power BI report, says "Built by Victor Pflüger" with the address of his website instead, as [references/brand-profile-links.md](references/brand-profile-links.md) shows. Copy the byline from a starter or from [references/brand-profile-links.md#byline-anywhere](references/brand-profile-links.md#byline-anywhere), because its addresses come from Victor's profile, `src/brand/profile.json` in the clone. A single screen that doesn't scroll carries it in the screen's foot, `.vc-screen__foot`, as the app starter does. A prototype, demo, challenge or showcase also opens with its How it works guide and shows two to four key figures at the top right that the guide explains, as the brief's "three things" set out.

Nothing moves on by itself. No step, section, chapter or slide opens without a click, a key or a clicker: no Play, Pause or Replay button that walks the steps, no autoplay, no countdown such as "Next in 10 s" and no timer that presses Next. Where the story waits, the bar's primary action names the next step, such as "Next: Check". `check-page.mjs` reports a walk, as [references/components-guide.md#no-auto-advance](references/components-guide.md#no-auto-advance) sets out.

The words are British English or German throughout, every number with its unit. Figures come from the page's own data, open source or synthetic and labelled so; a page links to its sources, its byline links to Victor's LinkedIn and website, and it never links to its own repository unless Victor asks for it.

## Your own CSS

Vici's classes already keep its look; a page's own rules keep it too when they take every colour from a colour role and every space and type size from a token (`var(--vc-text-muted)`, `var(--vc-space-4)`), keep corners square, draw a rule as 1 px of `--vc-border` and a hairline as 1 px of `--vc-border-subtle`, and 2 px for a state (the 2 px focus outline and the 3 px rose mark under a current step are Vici's own), give a shadow only to what floats above the page, colour one point per exhibit and leave the rest grey, keep text at 13 px or more and targets at 40 px (32 px for a small control on a dense screen), set labels in sentence case, and transition colour, opacity, shadow and transform, never a size or a position. Each theme sets its own value of every colour role (`--vc-text`, `--vc-point`, `--vc-border` and the rest), so a colour written out, or taken from a ramp such as `--vc-merlot-800`, stays the same in both themes and breaks one of them; the ramps and the space and type tokens are the same in both. The `vc-` prefix and the `--vc-` tokens are Vici's: name a page's own classes and custom properties without them, or step 7 reports them as names Vici doesn't have. [references/design.md](references/design.md) holds the whole look, its named rules and its don'ts.

Under the blank starter's strict security policy the browser runs no inline script and applies no `<style>` element, no style attribute and no event handler in the markup, and `connect-src 'none'` blocks every `fetch`, the page's own files included. So styles and scripts go in files of their own, data in a script file or an inline JSON block (`<script type="application/json">`), and a bar's `--value` is set from the page's script: `bar.style.setProperty('--value', '40')`. The policy check runs on any page with a policy. For scripts it reads `script-src`, and `default-src` only where `script-src` is unset, and the same for styles with `style-src`; it fails when the directive it reads lets in `'unsafe-inline'`, `'unsafe-eval'`, `'unsafe-hashes'`, `*`, `data:`, `blob:`, `http:` or `https:`, and when `default-src` lets one in, since every directive the policy leaves unset falls back to it. A named host such as `https://cdn.jsdelivr.net` passes. For Vici to draw, a policy also needs `img-src 'self' data:`, as the blank starter's has: every icon and the select's chevron are SVG masks in `data:` addresses, and without it they don't draw, which no check catches. It also fails a policy in which scripts, or styles, have neither their own directive nor `default-src`; a second policy tag; a `javascript:` address; an inline script, except a data block (`application/json`, `application/ld+json` or `text/template`); a `<style>` element; a style attribute; and an event handler in the markup.

## Your own script

`vici.js` wires up the components it finds when the page loads. After your script inserts markup with Vici's components, call `Vici.init(parent)` on an element that holds it: it sets up what is inside the element it is given, not the element itself. `Vici.init()` scans the whole page. Calling it again is safe but for one thing: it sets every `[data-vc-indeterminate]` checkbox in its scope back to mixed, undoing the reader's choice, so pass the new markup alone. What a click starts needs no call: opening and closing dialogs and the guide, the theme button, copying, dismissing, printing a report, pressing chips and toggle buttons, and the header's menu. A guide with `data-vc-guide` and `data-vc-guide-auto` opens by itself once per tab, and on every load when the browser blocks storage; `?guide=0` or `?guide=off` keeps it closed, and `?guide=present`, or any chapter's `data-vc-chapter` value or its number from 1, opens it at that chapter. The script's other calls, its events and what it drives are in [references/design.md#the-script](references/design.md#the-script).

A page's theme, at every load, with `vici-theme.js` in its head without `defer`: a choice the reader made with the theme button wins, kept in local storage under `vc-theme`; then `data-vc-theme-default="light"` or `"dark"` on `<html>`, which only `vici-theme.js` reads; then a `data-theme` written on `<html>`; then the operating system's. Without `vici-theme.js`, `vici.js` applies a stored choice only where `<html>` carries no `data-theme`. The starters leave both attributes out and follow the system, so set `data-vc-theme-default="light"` on a prototype that will be shown on a projector.

## Upgrade a page to a newer Vici

This skill installs and checks Vici {{version}} only: step 2 stops on any other version. For a later release, the person brings the vici plugin to that release where they added it ([references/start-integrations.md#claude](references/start-integrations.md#claude) shows how it is added) and starts a new session, whose skill then copies that release in step 2 and checks the page with it in step 7. Across a major version, read that release's migration guide (`start/migration.html` in its clone) and its `CHANGELOG.md` first, because classes and tokens change names. A page built on 1.x moves in the order above, with the migration guide, [references/start-migration.md](references/start-migration.md): step 7's check names from Vici 1.x lists every 1.x name the page writes out, with what takes its place, and the migration guide lists them all.

## Charts, themes and diagrams

The Streamlit, Power BI, Python and Tailwind themes are files in the clone's `integrations/`, generated from the same tokens; [references/start-integrations.md](references/start-integrations.md) says how to use each. A chart starts grey and colours its one point, as [references/guidelines-data-viz.md](references/guidelines-data-viz.md) explains.

The diagram-design skill, a separate skill, draws Vici's diagrams with the profile in [references/diagram-design-vici.md](references/diagram-design-vici.md) when it is installed; without it, show the steps as a sequence exhibit. It comes from its own plugin; if it isn't among the session's skills, it isn't installed. It keeps its profiles in `~/.diagram-design/profiles/` and reads the one a project names in a `.diagram-design` file in the project's folder, the folder of the page the diagram is for; a new session in the cloud starts without both. Before drawing, restore each that is missing: the first line restores the profile, the second, run from the page's folder, names it there:

```sh
[ -e ~/.diagram-design/profiles/vici.md ] || { mkdir -p ~/.diagram-design/profiles && cp <skill>/references/diagram-design-vici.md ~/.diagram-design/profiles/vici.md; }
[ -e .diagram-design ] || printf 'profile: vici\n' > .diagram-design
```
