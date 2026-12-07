---
name: vici
description: Vici, Victor Pflüger's design system (VictorPflueger/ViciDesign). Use it to build, restyle, review or upgrade any prototype, demo, challenge, showcase, report or website for Victor, or any page that should look like Vici or carry his "Built by" byline; for Vici's vc- classes and --vc- tokens, its starters, the How it works guide and key figures; for charts and themes in Vici's palette (Streamlit, Power BI, Python, Tailwind); and for diagrams in Vici's diagram-design profile.
---

# Vici

Vici 2.0.0 is the design system of every prototype, demo, challenge, showcase and website Victor Pflüger builds: one stylesheet, a small script that sets the theme before the page is drawn, an optional script that runs the components, tokens, 86 icons, four starters and themes for Streamlit, Power BI, Python and Tailwind. It is plain HTML and CSS with nothing to install or build. A prototype keeps its own copy of Vici in a `vici/` folder beside it, so it works offline and under a security policy that allows only its own files.

Every screen is a consulting exhibit: a merlot band across the top (the brand, and on a prototype the run's steps, what its agent does from first to last), one claim as its title with its figure under the highlighter, numbered exhibits that prove it, grey with one point, a source line under each, and a decision bar where a person decides. White paper, merlot ink, a rose highlighter, Source Serif 4 for claims and figures, Source Sans 3 for the interface and exhibits, Source Code Pro for code, square corners and hairline rules.

`<skill>` below is this skill's folder, the base directory named when the skill loads; quote it in a command when its path holds a space. Its pages are in `<skill>/references/` ([references/index.md](references/index.md) lists them), its page check is `<skill>/scripts/check-page.mjs`, and the checks that script runs, the browser test and the themes are in a clone of the release, `../ViciDesign` (step 2). All of it is written from the Vici 2.0.0 sources.

## Name the surface first

| Surface | Starter | Opens with a How it works guide | Key figures |
| --- | --- | --- | --- |
| Prototype: an agent works, a person decides | [references/starter-app.html](references/starter-app.html) | Yes, "How the prototype works" | Two to four |
| Demo of figures and charts | [references/starter-dashboard.html](references/starter-dashboard.html) | Yes, "How the demo works" | Two to four |
| Prototype you lay out yourself, under a strict security policy | [references/starter-blank.html](references/starter-blank.html) | Yes, "How the prototype works" | Two to four |
| Website, such as Victor's personal site | [references/starter-landing.html](references/starter-landing.html) | No, websites have none | None needed |

A challenge or a showcase takes the starter of what it shows, the app starter when an agent works and a person decides, the dashboard starter for figures and charts, and opens with "How the challenge works" or "How the showcase works". A report is part of the prototype whose run ends in it, as [references/components-report.md](references/components-report.md) shows: its markup sits in that prototype's page and is checked with it. The file `Vici.report.html()` exports from it is no page to check: it carries its own styles and a policy that allows them, by design. Below, "prototype" covers prototypes, demos, challenges and showcases. A German page says "So funktioniert der Prototyp" (die Demo, die Challenge, der Showcase), labels its byline "Erstellt von" and captions its exhibits "Abbildung".

The agent brief, [references/brief.md](references/brief.md), is how a prototype is built: the reader it is for, the three things it keeps, its rules, its checks and the partner review. The steps below follow the brief's, with the places this skill keeps its files and the release they are pinned to; where a command here differs from the brief's, run this one.

An existing page, a file that is already there unless the person asked for a new one, keeps its content and its layout and skips steps 3 and 4: it gets the three lines of [references/start-getting-started.md#existing-page](references/start-getting-started.md#existing-page) in its head, the byline at its end and, for a prototype, two to four key figures at the top right, the one change to its layout, and a guide whose dialog comes before the byline in the markup. A page from Vici 1.x, which has no key figures yet, moves in this order: the migration guide's [Before you begin](references/start-migration.md#before-you-begin) (a clean folder, so that going back works); step 2 here, which replaces `vici/`; the migration guide's steps 2 to 5, from listing the 1.x names to taking faces and colours from the tokens; for a prototype, its key figures and, if it has none, a guide; steps 6 to 8 here; and the migration guide's last step, which commits the move.

The steps need git and Node.js 18 or later in a POSIX shell (on Windows, the Git Bash that comes with Git for Windows). Step 7 also needs, for a prototype, Playwright with Chromium (`npm i -g playwright && npx playwright install chromium`, which the guide test finds in npm's global folder), and Python 3 to serve a page whose scripts are modules or that fetches its own files.

## Build a page

1. For a prototype, read [references/brief.md](references/brief.md) in full before you write any markup. Done when you can name the brief's three things and the reader it builds for. A website skips this step.
2. Put Vici beside the page (the brief's step 1). In the page's folder, clone the release:

   ```sh
   git clone --depth 1 --branch v2.0.0 https://github.com/VictorPflueger/ViciDesign.git ../ViciDesign
   ```

   When the clone fails:
   - `../ViciDesign` is already a git clone: if `git -C ../ViciDesign status --porcelain` prints nothing, fetch this release into it with `git -C ../ViciDesign fetch --depth 1 origin tag v2.0.0 && git -C ../ViciDesign checkout v2.0.0`. If it lists changes, stop and tell the person: someone has edited that clone.
   - `../ViciDesign` exists without a `.git` folder: rename it `../ViciDesign-old` (`mv ../ViciDesign ../ViciDesign-old`), then clone.
   - git finds no tag `v2.0.0`: the release isn't tagged yet, so take `main` instead: `git clone --depth 1 https://github.com/VictorPflueger/ViciDesign.git ../ViciDesign`, or in a clone that is already there, `git -C ../ViciDesign fetch --depth 1 origin main && git -C ../ViciDesign checkout --detach FETCH_HEAD`.
   - There is no network: stop and tell the person, as Vici comes only from the release.

   Then `../ViciDesign/package.json` must read `"version": "2.0.0"`. If it reads another version, stop and tell the person which: this skill's pages and checks describe 2.0.0, and a clone of another release differs. Only then copy its two folders into the page's `vici/`, replacing whatever was there:

   ```sh
   mkdir -p vici && rm -rf vici/dist vici/assets && cp -R ../ViciDesign/dist ../ViciDesign/assets vici/
   ```

   Done when `vici/dist/tokens.json` reads `"version": "2.0.0"` and `vici/assets/fonts/` holds the fonts. A website that may load files from another server can link Vici from jsDelivr instead, as [references/start-getting-started.md#jsdelivr](references/start-getting-started.md#jsdelivr) shows: then it also points every other `vici/` address the starter holds (its favicon, the byline's portrait and LinkedIn mark, the contact section's mark) at the release on jsDelivr, as [references/brand-profile-links.md#byline-anywhere](references/brand-profile-links.md#byline-anywhere) does, or keeps a copy of `vici/assets/`; it still needs the clone for step 7.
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
   1. Give each key figure an id. Where the screen shows the value a decision replaced, write it in the markup first, struck through, at the start of the figure's value: `<p class="vc-stat__value"><s class="vc-stat__was">22,217</s>22,217</p>`.
   2. On each decision, call `Vici.figure(id, text)` (or pass the `.vc-stat` element): it sets the number, keeps the unit and the struck-through value in front, and draws the highlighter on the figure it changed. A second decision keeps the same `<s>`: to show the value before the last decision, rewrite the `<s>`'s words before the call.
   3. Undo calls `Vici.figure()` again with the value it restores, and with `{ mark: false }` once the figure is back where it started.

   The app starter writes no `<s>`: its figures are totals that each decision, and Undo, works out again from the rows. The guide explains every figure. Done when every decision, and every Undo, moves a key figure, and each struck-through value reads the value it replaced.
6. Keep the rules (the brief's steps 5 to 7): for a prototype, the brief's rules, words, icon, README and sizes; for every surface, the look in [references/design.md](references/design.md) and the words in [references/guidelines-writing.md](references/guidelines-writing.md). Done when every rule that applies holds on every screen.
7. Check the page (the brief's Check it) from its folder, once for each HTML file. Each page sits beside `vici/`, as the starters do, so the check finds the clone at `../ViciDesign`:

   ```sh
   node <skill>/scripts/check-page.mjs index.html
   ```

   Every check gets the page without its HTML comments, so markup commented out during a move counts for none of them, while names in a script's or a stylesheet's own comments still count. The two names checks and the storage check also read the page's own files: the stylesheets and scripts it links by a relative path, then what those `@import` and `import` by a relative path, file after file, outside their comments. A file in a `vici/` folder is Vici's and goes unread, but a link to one that isn't there is named. It prints one line for each check: a linked or imported file that is missing; the names from Vici 1.x it uses, each with what replaces it, sprite ids (`#vc-<icon>`) among them; the `vc-` names Vici 2.0.0 doesn't have, where `vc-` and `--vc-` are Vici's, so a page's own class or custom property under them is named too, and the classes Vici reads without styling them (`vc-logo`, `vc-wordmark`, `vc-byline__label`, and the live-run dialog's `vc-live__key`, `__research`, `__forget` and `__start`) pass; the byline, writing, guide, AI notice, exhibit and count checks; the storage rule on the page's own scripts; the policy check when the page carries a security policy; and the check of each part the page holds. A line that starts with `?` means the clone couldn't run that check (a file or a function it lacks, or one that stops with an error): the clone is not the release the page uses, and the page fails. It exits with 0 when its last line reads PAGE OK, with 1 when a check failed or couldn't run, and with 2 when no page or more than one is given, the page is missing or a folder, an option is unknown or lacks its value, or no clone is found; the script's header says the rest.

   Three options, and a variable:
   - `--website` marks a website, which has no guide: it skips the guide and storage checks, and nothing then checks what the website keeps (the landing starter keeps the reader's theme, `vc-theme`).
   - `--storage-allow <file>[,<file>…]` names the files that may use web storage, a prototype's language choice and nothing else. Name a file by its path from the page's folder, without `?…`, `#…` or a leading `./` (`js/lang.js` matches `src="./js/lang.js"`); a module by the path it resolves to (`./lang.js` imported from `js/app.js` is `js/lang.js`); and the page's own inline scripts by the page's file name (`index.html`).
   - `--vici <clone>` (or `--vici=<clone>`) names the clone, for a page whose folder doesn't sit beside `../ViciDesign`: a page in a subfolder passes `--vici ../../ViciDesign`, and a clone kept elsewhere its path. Without it the script takes the folder in `VICI_DIR`, else `../ViciDesign` beside the page's folder.

   What it can't see, and what to do instead: a file addressed from the site's root (`/css/site.css`) or on another site, whose names and storage calls go unread (link it by a relative path, or check it by hand); a module imported from a computed path (`import(path)`; write the path out); and a name a script puts together while it runs (`'vc-tag--' + tone`, `` `--vc-${ramp}-500` ``, `'#vc-' + icon`, a `.concat()` or a `.join()`). For names, this search is a first pass: it finds a `vc-` name followed by a quote and `+`, or by `${`, on the same line only, so read each script near every match, list every name each match can make from the values it takes, and look each one up in [references/start-migration.md#names](references/start-migration.md#names) or [references/components-classes.md](references/components-classes.md). Run it in the page's folder and in each `../` folder the page's files come from:

   ```sh
   grep -rnE "(--vc-|#vc-|(^|[^a-z0-9_-])vc-)[a-z0-9_-]*([\"'\`] *\+|\\$\{)" --include='*.js' --include='*.mjs' --include='*.css' --include='*.html' --exclude-dir=vici .
   ```

   A prototype also passes the brief's two checks of a run, as [references/brief.md#check-it](references/brief.md#check-it) gives their inputs, in a script of your own, kept outside the page's folder (beside it, such as `../check-run.mjs`, so the page never ships it and step 7's search doesn't read it): serve the page as below, open it in a fresh browser with Playwright, walk every step, then pass what is stored to `storedKeyProblems(keys, { prefix })` from `../ViciDesign/scripts/lib/storage.mjs` and each step's words to `recordIdProblems(text, ids)` from `../ViciDesign/scripts/lib/ids.mjs`. `prefix` is the lower-case word the prototype's language key starts with (`pestel` for `pestel.lang`), letters and digits only, starting with a letter, or the function stops with an error; a prototype without a language choice passes its own name so. `recordIdProblems()` skips ids shorter than three characters. An empty list proves nothing until a planted mistake is caught: in one run, plant a key from the test script itself (`page.evaluate(() => localStorage.setItem('planted', '1'))`, which a strict policy can't block) and see `storedKeyProblems()` name it, and pass `recordIdProblems()` an id the screen shows and see it named; then remove both plants. An ES module doesn't look in npm's global folder, so load Playwright there by its path:

   ```js
   import { createRequire } from 'node:module';
   import { execSync } from 'node:child_process';
   const { chromium } = createRequire(import.meta.url)(`${execSync('npm root -g').toString().trim()}/playwright`);
   ```

   A page whose scripts are modules, or that fetches its own files, doesn't run from disk: serve its folder in the background with `python3 -m http.server 8000 &` (`py -3 -m http.server 8000` on Windows without `python3`), use its address, such as `http://localhost:8000/index.html`, and stop the server with `kill %1` when you are done.

   Then, for a prototype, test the guide in a browser with `node ../ViciDesign/scripts/check-guide-render.mjs . index.html` (or with the page's address in place of `. index.html`), which ends on GUIDE BEHAVIOUR OK. It reads the guide's own words, so a German guide passes, and drives the chapters `what`, `how` and `present`, Back, Next, the count and the band's How it works button, as [references/components-guide.md](references/components-guide.md) gives their markup. It passes when the guide opens by itself with the focus on Next, Back disabled on the first chapter and no live region; Next moves the focus to the next chapter's heading; the rail jumps; Escape closes it and the band's button reopens it at the first chapter; Start on the last chapter closes it and gives the focus back to that button; a reload doesn't reopen it; `?guide=0` keeps it closed and `?guide=present` opens it at the presenting chapter; it fills a 375 × 760 screen; and no tab it opens logs an error in the browser's console. Without Playwright it exits with 2.

   Look at the page at 1920 × 1080 and 1280 × 720, in light and in dark, switched with the band's theme button: open it in a browser, or take screenshots with Playwright. A website is looked at the same way; its first view shows its cover, the opening section with its claim.

   Done when the page check ends on PAGE OK, nothing on screen is cut off or overlaps, and, for a prototype, the run's two checks return nothing once each has caught its plant and the guide test ends on GUIDE BEHAVIOUR OK.
8. For a prototype, review it cold, as the partner who presents it tomorrow, the way [references/brief.md](references/brief.md) ends: the One Thing, every step walked as the dumbest user possible, then a verdict with cut, fix and keep lists. Fix what is on the fix list and review again; what you can't fix yourself, such as the icon from Victor's website, goes to the person with the verdict. Done when the verdict reads ready, or the person has a verdict of not ready with its fix list.

## What every page keeps

Every surface ends with Victor's byline: "Built by", his portrait and name linking to LinkedIn and a globe linking to his website, both links with `rel="author"`. Copy it from a starter or from [references/brand-profile-links.md#byline-anywhere](references/brand-profile-links.md#byline-anywhere), because its addresses come from Victor's profile, `src/brand/profile.json` in the clone. A single screen that doesn't scroll carries it in the screen's foot, `.vc-screen__foot`, as the app starter does. A prototype, demo, challenge or showcase also opens with its How it works guide and shows two to four key figures at the top right that the guide explains, as the brief's "three things" set out.

The words are British English or German throughout, every number with its unit. Figures come from the page's own data, open source or synthetic and labelled so; a page links to its sources, its byline links to Victor's LinkedIn and website, and it never links to its own repository unless Victor asks for it.

## Your own CSS

Vici's classes already keep its look; a page's own rules keep it too when they take every colour, space and type size from a token (`var(--vc-space-4)`, `var(--vc-text-muted)`), keep corners square, draw rules as 1 px hairlines and 2 px for a state (the 2 px focus outline and the 3 px rose mark under a current step are Vici's own), give a shadow only to what floats above the page, colour one point per exhibit and leave the rest grey, keep text at 13 px or more and targets at 40 px (32 px for a small control on a dense screen), set labels in sentence case, and transition colour, opacity, shadow and transform, never a size or a position. Each theme sets every colour token, so a colour written out breaks one of them; space and type tokens are the same in both. The `vc-` prefix and the `--vc-` tokens are Vici's: name a page's own classes and custom properties without them, or step 7 reports them as names Vici doesn't have. [references/design.md](references/design.md) holds the whole look, its named rules and its don'ts.

Under the blank starter's strict security policy the browser runs no inline script and applies no `<style>` element, no style attribute and no event handler in the markup, and `connect-src 'none'` blocks every `fetch`, the page's own files included. So styles and scripts go in files of their own, data in a script file or an inline JSON block (`<script type="application/json">`), and a bar's `--value` is set from the page's script: `bar.style.setProperty('--value', '40')`. The policy check runs on any page with a policy. For scripts it reads `script-src`, and `default-src` only where `script-src` is unset, and the same for styles with `style-src`; it fails when the directive it reads lets in `'unsafe-inline'`, `'unsafe-eval'`, `'unsafe-hashes'`, `*`, `data:`, `blob:`, `http:` or `https:`, and when `default-src` lets one in, since every directive the policy leaves unset falls back to it. A named host such as `https://cdn.jsdelivr.net` passes. It also fails a policy in which scripts, or styles, have neither their own directive nor `default-src`; a second policy tag; a `javascript:` address; an inline script, except a data block (`application/json`, `application/ld+json` or `text/template`); a `<style>` element; a style attribute; and an event handler in the markup.

## Your own script

`vici.js` wires up the components it finds when the page loads. After your script inserts markup with Vici's components, call `Vici.init(parent)` on an element that holds it: it sets up what is inside the element it is given, not the element itself. `Vici.init()` scans the whole page, and calling it again is safe. What a click starts needs no call: opening and closing dialogs and the guide, the theme button, copying, dismissing, printing a report, pressing chips and toggle buttons, and the header's menu. A guide with `data-vc-guide` and `data-vc-guide-auto` opens by itself once per tab, and on every load when the browser blocks storage; `?guide=0` or `?guide=off` keeps it closed, and `?guide=present`, or any chapter's `data-vc-chapter` value or its number from 1, opens it at that chapter. The script's other calls, its events and what it drives are in [references/design.md#the-script](references/design.md#the-script).

A page's theme, at every load: a choice the reader made with the theme button wins, kept in local storage under `vc-theme`; then `data-vc-theme-default="light"` or `"dark"` on `<html>`, which only `vici-theme.js` reads, so it loads in the head without `defer`; then a `data-theme` written on `<html>`; then the operating system's. The starters leave the attribute out and follow the system, so set it to `light` on a prototype that will be shown on a projector.

## Upgrade a page to a newer Vici

This skill installs and checks Vici 2.0.0 only: step 2 stops on any other version. For a later release, the person updates the vici plugin from its marketplace, as [references/start-integrations.md#claude](references/start-integrations.md#claude) shows, and starts a new session, whose skill then copies that release in step 2 and checks the page with it in step 7. Across a major version, read that release's migration guide (`start/migration.html` in its clone) and its `CHANGELOG.md` first, because classes and tokens change names. A page built on 1.x moves in the order above, with the migration guide, [references/start-migration.md](references/start-migration.md): step 7's second check lists every 1.x name the page writes out, with what takes its place, and the migration guide lists them all.

## Charts, themes and diagrams

The Streamlit, Power BI, Python and Tailwind themes are files in the clone's `integrations/`, generated from the same tokens; [references/start-integrations.md](references/start-integrations.md) says how to use each. A chart starts grey and colours its one point, as [references/guidelines-data-viz.md](references/guidelines-data-viz.md) explains.

The diagram-design skill, a separate skill, draws Vici's diagrams with the profile in [references/diagram-design-vici.md](references/diagram-design-vici.md) when it is installed; without it, show the steps as a sequence exhibit. It comes from its own plugin; if it isn't among the session's skills, it isn't installed. It keeps its profiles in `~/.diagram-design/profiles/` and reads the one a project names in a `.diagram-design` file in the project's folder, and neither survives a new session here: when `~/.diagram-design/profiles/vici.md` is missing, restore both before drawing, the second line from the project's folder:

```sh
mkdir -p ~/.diagram-design/profiles && cp <skill>/references/diagram-design-vici.md ~/.diagram-design/profiles/vici.md
[ -e .diagram-design ] || printf 'profile: vici\n' > .diagram-design
```
