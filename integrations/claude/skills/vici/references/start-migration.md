<!-- Written by scripts/build.mjs from src/docs/pages/start/migration.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/start/migration.html -->

# Move from 1.x

2.0 keeps 526 of 1.x’s 603 classes, so most of a page moves as it is. Replace its copy of Vici, then the 1.x names the checks find, each with what takes its place.

On this page: [Before you begin](#before-you-begin) · [Move the page](#move-the-page) · [Go back to 1.x](#roll-back) · [What looks different](#what-looks-different) · [Every name 2.0 renames or removes](#names)

## Before you begin

The move ends when the page passes 2.0’s checks: its 1.x names replaced and the page held to 2.0’s rules, the same page in 2.0’s look. The steps run in a POSIX shell, such as bash or zsh, or on Windows the Git Bash that comes with Git for Windows, with git 2.23 or later and Node.js 18 or later; Python 3 serves a page that doesn’t run from disk in step 6. They move a page in a folder that holds its own copy of Vici in `vici/`, as [Get Vici](start-getting-started.md#get-vici) sets it up. Every page in that folder, and in its subfolders, shares its `vici/`, so they all move together.

What kind of page it is decides step 2’s `--website` and step 4’s guide and key figures. A website is a page people read, where no agent works and nothing is decided, such as the personal site of Victor Pflüger, who builds with Vici; it has no How it works guide. A prototype, demo, challenge or showcase is a screen where an agent works and a person decides, or a demo of figures (challenge and showcase are the names Victor’s site gives two kinds of prototype), and its How it works guide opens when the page loads. 1.x’s app, dashboard and blank starters made prototypes and demos, its landing starter a website; [Starters](start-starters.md) describes each kind.

Make the move one change you can read through and undo. From the page’s folder:

- In a git repository, `git status --porcelain --ignored .` lists each change on a line, and each ignored file on a line that starts with `!!`; when it prints nothing, git holds every file of the folder, `vici/` included. When it lists changes, commit them first, `vici/` with them: `git add -A . && git commit -m "Before the move to Vici 2.0" -- .`. When it lists ignored files under `vici/`, which git can’t bring back, copy that folder aside too, and keep the copy until the move no longer needs undoing: `cp -R vici "../$(basename "$PWD")-vici-1x"`. Ignored files elsewhere in the folder are the page’s own, and the move leaves them as they are.
- Outside git, copy the folder before you start: `cp -R . "../$(basename "$PWD")-1x"`.

Then put 2.0 in `../ViciDesign`, next to the page’s folder. It holds the new `dist/` and `assets/`, and the checks the steps run. Without a folder there, clone the release:

Terminal

```sh
git clone --depth 1 --branch v2.0.0 https://github.com/VictorPflueger/ViciDesign.git ../ViciDesign
```

With a clone of 1.x there whose `git -C ../ViciDesign status --porcelain` prints nothing, first note where it stands, to go back to it later: `git -C ../ViciDesign branch --show-current` prints its branch, or nothing when it has none, and `git -C ../ViciDesign rev-parse HEAD` its commit. Then fetch the release into it:

Terminal

```sh
git -C ../ViciDesign fetch --depth 1 origin tag v2.0.0
git -C ../ViciDesign checkout v2.0.0
```

When git finds no tag `v2.0.0`, the release isn’t tagged yet: take `main`, with `git clone --depth 1 https://github.com/VictorPflueger/ViciDesign.git ../ViciDesign`, or in a clone that is already there `git -C ../ViciDesign fetch --depth 1 origin main && git -C ../ViciDesign checkout --detach FETCH_HEAD`. A clone that `git -C ../ViciDesign status --porcelain` shows changes in has been edited by someone: leave it alone and clone the release into another folder, such as `../ViciDesign-2`. A `../ViciDesign` without a `.git` folder, such as an unpacked download, is renamed first (`mv ../ViciDesign ../ViciDesign-old`); then clone. If you fetched before noting where the clone stood, `git -C ../ViciDesign reflog` lists it: the commit on the line under the checkout of `v2.0.0`.

Name the clone once, as a full path in the variable `VICI_DIR`: every command below takes it from there, from any folder, and so does the check. Write the folder you cloned into in place of `../ViciDesign`, and set the variable again in each new terminal:

Terminal

```sh
export VICI_DIR="$(cd ../ViciDesign && pwd)"
node -p "require(process.env.VICI_DIR + '/package.json').version"
```

The second line reads the path from the variable, as the check does, so it works in Git Bash too, and must print `2.0.0`. If it prints another version, fetch the release again before you go on, or the checks run another release’s rules; when `main` isn’t `2.0.0` either, 2.0 isn’t released yet, so stop. If it prints an error instead of a version, `VICI_DIR` holds no clone: set it again from the clone’s folder.

The page links Vici in three lines in its head, and 2.0’s files keep their names, so the lines stay:

```html
<link rel="stylesheet" href="vici/dist/vici.min.css">
<script src="vici/dist/vici-theme.js"></script>
<script src="vici/dist/vici.js" defer></script>
```

A 1.x page that links `vici.css` instead works as it is. A page that links Vici from jsDelivr has no `vici/` to replace, though its own files take the backup above: change the release in its three lines to `@v2.0.0` (`@main` until the release is tagged), as [From jsDelivr](start-getting-started.md#jsdelivr) shows, put the release’s `vici-theme.js` line from there in place of a theme line of its own as step 1 describes it, remove its preloads and rules for 1.x’s faces as step 1 says, wherever they point, cdn.jsdelivr.net included, and go on at [step 2](#list-names).

## Move the page

1. **Replace vici/**

   From the page’s folder, swap 1.x’s two folders for 2.0’s. A 1.x copy may hold only some of their files; the copy brings them whole. The command changes nothing when `VICI_DIR` holds no clone, as in a new terminal where it isn’t set.

   Terminal

   ```
   [ -f "$VICI_DIR/dist/vici.css" ] && rm -rf vici/dist vici/assets && cp -R "$VICI_DIR/dist" "$VICI_DIR/assets" vici/
   ```

   Remove a line in the page’s head that preloads a font from `vici/assets/fonts/`: 2.0 ships none of 1.x’s font files, and its stylesheet loads its own. Remove the page’s own `@font-face` rules for Inter, Bricolage Grotesque, JetBrains Mono or Vici Mask, and a `<link>` or `@import` that loads one of them from a font service. Until step 3 the page shows 1.x’s names without their styles.

   A page that sets its theme in a line of script of its own, as 1.x’s app, dashboard and landing starters did, a `try` in its head that reads `localStorage.getItem('vc-theme')` (`grep -rn "vc-theme" --include='*.htm*' --exclude-dir=vici --exclude-dir=node_modules .` finds it in every page of the folder), puts `<script src="vici/dist/vici-theme.js"></script>` in that line’s place, `../vici/dist/vici-theme.js` in a subfolder. A theme the line forced goes on `<html>` as `data-vc-theme-default="light"` or `"dark"`, which `vici-theme.js` reads ([Theming](start-theming.md)). Left in a prototype, the line is the page’s own script using local storage, which the storage check in step 2 fails.

   Every file of 1.x’s `dist/` and `assets/` keeps its name in 2.0 but its fonts and their licences, which step 2’s line headed linked files names when the page still links one:

   **The files of 1.x that 2.0 no longer ships**

   | 1.x’s file in `vici/assets/fonts/` | In 2.0 |
   | --- | --- |
   | `inter-latin.woff2`, `inter-latin-ext.woff2`, `inter-italic-latin.woff2`, `inter-italic-latin-ext.woff2`, `OFL-Inter.txt` | Source Sans 3’s files (`source-sans-3-latin.woff2` and the others), which the stylesheet loads itself |
   | `bricolage-grotesque-latin.woff2`, `bricolage-grotesque-latin-ext.woff2`, `OFL-BricolageGrotesque.txt` | Source Serif 4’s files |
   | `jetbrains-mono-latin.woff2`, `jetbrains-mono-latin-ext.woff2`, `OFL-JetBrainsMono.txt` | Source Code Pro’s files |
   | `vici-mask.woff2` | Nothing: 2.0 draws its bullets as squares in the stylesheet |

   Remove a link to one of them, as above; no page links 2.0’s fonts itself.
<a id="list-names"></a>
2. **List the 1.x names**

   Run Vici’s checks from the page’s folder, once for each HTML file:

   Terminal

   ```sh
   node "$VICI_DIR/integrations/claude/skills/vici/scripts/check-page.mjs" index.html
   ```

   Three options go after the file’s name:

   - `--website` marks a website, which has no How it works guide: the check then skips the guide and the storage rule. A prototype, demo, challenge or showcase never takes it; one without a guide adds one, three chapters at least (what it does, how it works, how to present it), as [How it works guide](components-guide.md) shows.
   - `--storage-allow <file>` names the file of the page’s own that keeps a prototype’s language choice, the one that may use local or session storage, and only for that choice ([Nothing is kept](start-prototypes.md#nothing-kept)): its path from the page’s folder as its `src` writes it, such as `js/lang.js`, or the page’s own file name when an inline script of the page keeps it, which lets every inline script of the page use storage: remove the old theme line first (step 1), or move the language code into a file of its own. Several are separated by commas. A prototype that keeps no language choice takes none, and the old theme line is never named: `vici-theme.js` replaces it (step 1).
   - `--vici <folder>` names the clone for one run; the commands here leave it out, as the check takes the clone from `VICI_DIR`. Without either it takes `../ViciDesign` beside the page’s own folder, so a page in a subfolder needs `VICI_DIR` set. A path in either is read from the folder the check runs in, and a `VICI_DIR` that is set is used whatever it holds: a folder that is no clone stops the check with status 2, “No ViciDesign clone”.

   Every page counts: an HTML file a reader opens. `find . -name '*.htm*' -not -path '*/vici/*' -not -path '*/node_modules/*'` lists the HTML files of the folder and its subfolders. Leave out an HTML file that isn’t one, such as a search engine’s verification file or a redirect, which can’t hold a byline. A page in a subfolder runs the check from its own folder, its `--storage-allow` path written from there. For several pages at once, name them in a loop, one loop for each kind with the options it needs, and one for each subfolder, run from there. This one checks two prototypes whose language choice is kept in `js/lang.js`:

   Terminal

   ```
   for f in index.html report.html; do echo "== $f"; node "$VICI_DIR/integrations/claude/skills/vici/scripts/check-page.mjs" "$f" --storage-allow js/lang.js; done
   ```

   A loop of websites passes `--website` in place of `--storage-allow js/lang.js`, and a loop of prototypes that keep no language choice passes neither.

   The check reads the page and its own files without their comments, so code commented out counts for none of its checks: HTML comments, `/* */` in stylesheets and style attributes, and `//` and `/* */` in scripts. Its own files are the stylesheets and scripts the page links by a relative path, then the stylesheets those reach by `@import` and the modules they import, file after file, leaving out anything on another site. A file in `vici/` is Vici’s and goes unread, but a link to one that isn’t there is named. In each it reads class attributes, `<style>` and `<script>` elements, style attributes, every whole name written out, and the icon ids of the sprite, `vici/dist/vici-icons.svg`, such as `#vc-hexagon` in a `<use>` element’s `href` or a stylesheet’s `url()`. The byline, writing, guide, exhibit and count checks read attributes in double quotes only, so write the page’s in double quotes. It prints a heading for each check, `✓` when it passes, `✗` with each problem on a line of its own under it, a problem in one of the page’s own files starting with that file’s path, and `?` when the clone can’t run the check, with the reason after it: the clone lacks the check, so `VICI_DIR` is not the 2.0 release (check its version as [Before you begin](#before-you-begin) does, fetch the release, and run the check again), or the check stopped with an error on the page: fix what the reason names and run it again. A `?` fails the page too, so `PAGE OK` can’t come while one shows. The last line reads `PAGE OK`, or how many checks failed. The first line, headed Vici release, shows when the page links a `vici/` folder: it fails when that folder is another release than the clone, which step 1 prevents. Then linked files names a linked or imported file that is missing, names from Vici 1.x lists each 1.x name the page uses, with what takes its place, and names Vici 2.0.0 doesn’t have lists each `vc-` name that 2.0 doesn’t have; the byline, writing, guide, exhibit and count checks and the rest follow, which step 6 describes:

   ```
   ✗ names from Vici 1.x:
       uses .vc-tile from 1.x: 2.0 removes it; use a vc-card in a vc-grid, one card for each tile …
       uses the sprite id #vc-hexagon from 1.x: 2.0 renames it #vc-square
       page.css: uses --vc-coral-700 from 1.x: 2.0 renames it --vc-red-700
   ```

   The check exits with 0 when its last line reads `PAGE OK`, with 1 when a check failed or showed a `?`, and with 2 when the page or the clone is missing, the page is no HTML file, or an option is unknown. A storage failure that names the page’s own file comes from an inline script, often the line that set its theme, which step 1 replaces. The check reads every whole name, in scripts too, but can’t see a name a script puts together while it runs, such as `'vc-tag--' + colour`, `` `--vc-${ramp}-500` ``, `'#vc-' + icon` or `['vc-tag', tone].join('--')`, and leaves a class a template fills in, such as `` `vc-icon--${icon}` ``, alone as no whole name; nor does it read a file the page loads from its site’s root (`/css/…`) or from another site. Each name a script builds starts as a `vc-` string in it, so list the lines of the page’s scripts that hold one, read the `<script>` elements of its HTML files the same way, then search its scripts and data for 1.x’s colour and shape words as whole words, which a name can be built from. The words are a start, not every one a name was built from: the `vc-` lines and the values they take decide.

   Terminal

   ```
   grep -rn "vc-" --include='*.js' --include='*.mjs' --exclude-dir=vici --exclude-dir=node_modules .
   grep -rnwE "coral|honey|sage|fjord|apricot|teal|lilac|merlot|pastel|feature|hexagon|honeycomb|hex|tile|tint|cell|capsule" --include='*.js' --include='*.mjs' --include='*.json' --include='*.html' --exclude-dir=vici --exclude-dir=node_modules .
   ```

   For each line that builds a name, list every name it can make from the values it takes, and look each one up in [Every name 2.0 renames or removes](#names) and, for a name 2.0 should have, in [Classes A–Z](components-classes.md). A script that reads `vici/dist/tokens.json` by key meets the same renames: a ramp’s steps under `color` and a role under `light` and `dark` are named as their custom properties are, without `--vc-`. A file loaded from the root or another site, check by hand against the same tables.
3. **Replace each name**

   Change each name as the check says, by whole names and the longest first, `vc-hex-ring` before `vc-hex`. A class is a whole word in a class attribute or a selector; a custom property runs to its last letter or digit, so a whole name is one not followed by a letter, a digit or `-`: `--vc-accent-soft` is not inside `--vc-accent-soft-hover`, nor `--vc-ring` inside 2.0’s `--vc-ring-size`. An editor’s whole-word search treats `-` as a boundary, so search with that pattern instead, such as `grep -rnE --exclude-dir=vici -e "--vc-accent-soft([^a-z0-9-]|$)" .`. Never replace part of a name, such as `coral` or `hex`, which also stand in other names. When you run the check again, its line names Vici 2.0.0 doesn’t have lists any whole `vc-` name a replacement made up, in the page’s markup, styles and scripts, such as `vc-bg-grid`. [Every name 2.0 renames or removes](#names) lists them all, the icons under their own heading.

   In the page’s own stylesheets, a rule on a 1.x name changes with what it does:

   - A rule that drew 1.x’s look on a part, such as a hexagon’s clip, a tint, a rounding or a shadow, is removed, and 2.0’s stylesheet draws the part.
   - A rule that sizes or places the part moves to the class that replaces it, kept to the page’s own elements by a class of the page’s, such as `.team-grid.vc-grid`, so it doesn’t reach every `vc-grid` on the page.
   - A declaration of a Vici custom property on `:root`, `html` or `body`, such as `:root { --vc-feature-bg: #fff }`, is removed, renamed or not, so the page takes 2.0’s value; one on a class of the page’s own stays, renamed where its row says so, as it changes Vici’s look in that part only. Of 1.x’s knobs, the properties a page sets on a part, 2.0 renames 0 and removes 11, such as `--vc-ring-cell`; a declaration of a removed one is removed, with what its row puts in its place, whose value can mean something else (`--vc-grid-min` is a column’s least width, where `--vc-honeycomb-cell` was a cell’s size).

   On a page with a security policy, a replacement the tables write as a style attribute, such as `style="--value: 67.7"`, is set from the page’s script instead, `el.style.setProperty('--value', '67.7')`, as the policy refuses style attributes.

   The line names Vici 2.0.0 doesn’t have may list a `vc-` name the tables don’t hold. Tell its source in this order:

   1. A name a replacement made, such as `vc-bg-grid` from `vc-bg-honeycomb`: undo that replacement and apply the 1.x name’s row.
   2. A typo of a name 2.0 has, such as `vc-stat__vlaue`: write it as [Classes A–Z](components-classes.md) or [Tokens](start-tokens.md) gives it.
   3. A name of the page’s own, a class its stylesheets write a rule for, only its scripts use or nothing styles, or a custom property only the page sets: give it a prefix of the page’s own, such as the project’s, since `vc-` is Vici’s.
   4. Any other is a name from an earlier 1.x release, which its last release had already dropped. Find the rule that styled it in the page’s 1.x stylesheet, `git show HEAD:./vici/dist/vici.css` before the move’s commit, from the page’s folder, or `dist/vici.css` in the copy you made of the folder or of its `vici/`, or for a page on jsDelivr at the 1.x address it linked, and give the element the 2.0 class that [Classes A–Z](components-classes.md) lists for the part that rule drew.

   Remove a link to a file that is missing, such as a 1.x font, as step 1 says.
4. **Bring the byline and the guide to 2.0**

   Every page ends with Victor’s byline, `.vc-byline`; a page without one takes it from a starter, as [Profile links](brand-profile-links.md) shows. In a prototype, demo, challenge or showcase, the How it works guide, `<dialog class="vc-dialog vc-guide" data-vc-guide>`, is the last element of the page’s `<main>`, and the byline comes after `</main>`: on a page built on the screen’s frame, `vc-screen`, in its foot, `<footer class="vc-screen__foot">`; on any other page in its `<footer>`, or in a `<footer class="vc-footer">` added after `</main>` where it has none.

   - Move the whole dialog to the end of `<main>`, each of them where the page carries one guide per language, as [How it works guide](components-guide.md) shows. A byline inside `<main>`, or in a strip under the band (the merlot header, `vc-header`) before it, where 1.x’s single screens kept it, moves after `</main>`: a page without a guide may keep such a strip, but a guide must come before the byline. A page without a `<main>` wraps its content in one, the band staying before it and the byline after it. The screen’s frame, `vc-screen`, which keeps a single screen from scrolling at 1280 × 720, is new in 2.0, and a page that moves needn’t take it.
   - A prototype without a guide adds one, three chapters at least (what it does, how it works, how to present it), as [How it works guide](components-guide.md) shows. In a guide the page has, each chapter’s lead, the paragraph under its heading (`.vc-guide__lead`), is now one or two sentences.
   - A prototype or a demo shows two to four key figures, each a `.vc-stat` with `data-vc-kpi` in a `.vc-figures` row beside its claim, or beside the page’s title where it has no claim, and each with a row in the guide’s How it works chapter, as [Build a prototype](start-prototypes.md#key-figures) says. They are part of the move, though no check counts them. 1.x’s figures carry over: of its `vc-stat` elements and the tiles that held a figure, the two to four the guide explains become the key figures, and the rest stay figures in an exhibit.

   With scripting off, 2.0 shows the guide’s chapters where its markup stands, so they end the main content and the byline still ends the page. The check names a guide that comes after the page’s byline, a lead of more than two sentences and a key figure the guide gives no row.
5. **Take faces and colours from the tokens**

   Inter, Bricolage Grotesque and JetBrains Mono are gone. Where the page’s own CSS names one of them in a `font-family`, use `var(--vc-font-text)` for Inter, `var(--vc-font-display)` for Bricolage Grotesque and `var(--vc-font-mono)` for JetBrains Mono; Vici Mask, 1.x’s font of bullet shapes, is gone too: delete a `font-family` that names it, as 2.0 draws its bullets as squares in the stylesheet. A face named in a script, such as a chart’s settings, takes the family’s name in its place, in quotes, as a name that ends in a digit must be: `'Source Sans 3'`, `'Source Serif 4'` or `'Source Code Pro'`; a style attribute takes the token, `font-family: var(--vc-font-text)`. `grep -rniwE "Inter|Bricolage|JetBrains|Vici Mask" --include='*.css' --include='*.html' --include='*.js' --include='*.mjs' --include='*.json' --include='*.svg' --exclude-dir=vici --exclude-dir=node_modules .` finds them as whole words in any case, so `IntersectionObserver` doesn’t match.

   Then find the colours the page writes out, in its CSS, in style attributes, in an SVG’s `fill` and `stroke`, and in its scripts, such as a chart’s settings:

   Terminal

   ```
   grep -rnEi "#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|hwb\(|(ok)?lab\(|(ok)?lch\(|color-mix\(|\b(white|black)\b" --include='*.css' --include='*.html' --include='*.js' --include='*.mjs' --include='*.json' --include='*.svg' --exclude-dir=vici --exclude-dir=node_modules .
   ```

   It doesn’t find a colour named by another word, such as `red`: read the page’s own CSS for those.

   Each colour the page draws takes the token for its role, so it follows both themes. Other brands’ logos and Victor’s marks, which are files used as they are, photographs and colours in data the page doesn’t draw keep theirs. In inline SVG a colour takes its token through a class in the page’s CSS, such as `.chart .bar { fill: var(--vc-data-rest); }`, or `currentColor`; an SVG file the page shows with `<img>` or `url()` can’t read the tokens, so inline it to follow both themes or leave it as it is; and `<meta name="theme-color">`, which takes no token, stays. On a page with a security policy, which refuses style attributes, the page’s stylesheet sets them.

   **The token for each role a colour plays**

   | Role | Token |
   | --- | --- |
   | Words, quieter words, a source line or placeholder | `--vc-text`, `--vc-text-muted`, `--vc-text-subtle` |
   | A link, the focus ring | `--vc-text-link`, `--vc-focus` |
   | A rule, a hairline, a strong rule | `--vc-border`, `--vc-border-subtle`, `--vc-border-strong` |
   | The page’s ground (its white), a quiet ground | `--vc-bg`, `--vc-bg-subtle` |
   | A status: its ground, edge, words and solid | `--vc-danger-bg`, `--vc-danger-border`, `--vc-danger-text`, `--vc-danger-solid`, and the same for warning, success and info |
   | A chart: its point, the rest, its series | `--vc-data-point`, `--vc-data-rest`, `--vc-data-1` to `--vc-data-6` |

   [Colour](guidelines-colour.md) names the rest. A script reads a token with `getComputedStyle(document.documentElement).getPropertyValue('--vc-data-1')`, and reads it again when the theme changes: `vici.js` sends `vc:themechange` to `document` when the page’s theme is set, and a page that follows the system also listens to `matchMedia('(prefers-color-scheme: dark)')`, since a change of the system’s theme sends no event.
6. **Check the page**

   Run the checks again, for every HTML file, until each ends on `PAGE OK`. Beside the 1.x names, they hold the page to 2.0’s rules, and each failure names its rule: the byline ([Profile links](brand-profile-links.md)), the writing ([Writing](guidelines-writing.md)), the guide ([How it works guide](components-guide.md)), the AI notice ([Principles](guidelines-principles.md#ai)), exhibits ([Exhibits](components-exhibits.md)), counts ([Data display](components-data.md#count)), storage ([Nothing is kept](start-prototypes.md#nothing-kept)), the page’s security policy when it carries one in a `<meta>` tag (the Checks section of `$VICI_DIR/DESIGN.md`, under `policyProblems()`, says what it refuses; the blank starter on [Starters](start-starters.md) carries one) and each part the page holds (the page that shows it, which [Classes A–Z](components-classes.md) names). A rule the page broke in 1.x too is part of the move.

   Then look at it, from disk:

   1. At 1280 × 720 in light, then in dark: switch with the page’s theme button, or, on a page without one that loads `vici-theme.js`, run `localStorage.setItem('vc-theme', 'dark')` in the browser’s console and reload (`localStorage.removeItem('vc-theme')` puts it back); without `vici-theme.js`, emulate a dark system in the browser’s developer tools (in Chrome, Rendering, `prefers-color-scheme: dark`). A page whose scripts are modules, or that fetches its own files, doesn’t run from disk: serve the folder that holds `vici/`, on this computer only (`python3 -m http.server 8000 --bind 127.0.0.1`, or `py -3` in place of `python3` in Git Bash on Windows), and open the page by its path from there, such as `http://127.0.0.1:8000/sub/page.html`.
   2. In both themes the claims, key figures and headings `h1` to `h3` are in Source Serif 4, and the text, controls and headings `h4` to `h6` in Source Sans 3, every box has square corners (only the radio’s ring and dot, the switch’s knob, the spinner and the ring’s orbit are round) and no text runs out of its box.
   3. The browser’s console shows no error, and its network panel no failed request, where a leftover font preload or a 1.x file shows.
   4. At 375 px wide, nothing scrolls sideways but a table inside its wrapper, `.vc-table-wrap`.
   5. With scripting off (in Chrome’s developer tools, Disable JavaScript), the guide’s chapters end the main content and the byline ends the page.
   6. Each dialog, the guide, a menu and a toast open as they did, in both themes.
   7. Each part in [What looks different](#what-looks-different) looks as its row says. Where the page’s own CSS rounds a corner, sets capitals or letter spacing, puts a shadow on a box that doesn’t float or transitions a width, a height or an offset, it keeps 1.x’s look against 2.0’s rules: change it as [Form](guidelines-form.md), [Typography](guidelines-typography.md) and [Motion](guidelines-motion.md) say.
7. **Commit the move**

   Once every HTML file in the folder passes, commit the move as one change:

   Terminal

   ```sh
   git add -A . && git commit -m "Move to Vici 2.0" -- .
   ```

   The `-- .` commits this folder alone, whatever else is staged in the repository. Push or publish the commit as you do any other. Outside git, the move ends with step 6.

<a id="roll-back"></a>
## Go back to 1.x

How the page goes back depends on what [Before you begin](#before-you-begin) found. In a git repository, before you commit the move, two commands from the page’s folder put it back: the first restores every file the move changed in the folder; the second deletes every untracked file under the folder, the files 2.0 added to `vici/` among them, so look at what it lists first with `git clean -d -n .`. With an ignored `vici/`, put its copy back as well, as below.

Terminal

```sh
git restore --source=HEAD --staged --worktree .
git clean -d -f .
```

After the commit, `git revert MOVE` undoes it, where `MOVE` is the move’s commit, which holds the move alone as the folder was committed first; `git log -1 --format=%H -- .` prints it while it is the folder’s last commit. Push the revert as you pushed the move. If you copied an ignored `vici/` aside, put it back as well: `rm -rf vici && cp -R "../$(basename "$PWD")-vici-1x" vici`.

Outside git, put the copy you made back in place of the folder. Run it from the folder you copied, the page’s folder, never a subfolder; it changes nothing unless the copy is there:

Terminal

```
dir="$(basename "$PWD")" && [ -d "../$dir-1x" ] && cd .. && rm -rf "$dir" && mv "$dir-1x" "$dir" && cd "$dir"
```

Keep the copy of an ignored `vici/` until the move no longer needs undoing, as git can’t bring it back. Delete the folder’s copy outside git once every page passes and you have looked at it. The page uses only its own copy of Vici, so no other page changes. The clone holds 2.0 now: if you fetched the release into a clone of 1.x, check out what you noted before the fetch, its branch with `git -C ../ViciDesign checkout BRANCH`, or, when it had none, its commit in place of `BRANCH`; fetching the release moved neither. A page back on 1.x isn’t checked with 2.0’s `check-page.mjs`: against a 1.x clone its names checks print `?`, so it never ends on `PAGE OK`.

## What looks different

These parts keep their names and markup and look different in 2.0:

**Parts that change their look and keep their names**

| Part | In 2.0 |
| --- | --- |
| Typefaces | Source Serif 4 for headings, claims and key figures, Source Sans 3 for text and controls, Source Code Pro for code, in place of Bricolage Grotesque, Inter and JetBrains Mono. See [Typography](guidelines-typography.md). |
| Corners | Square, without hexagons, `vc-tabs--capsule` too, which keeps its name. Only the radio’s ring and dot, the switch’s knob, the spinner and the ring’s orbit are round. See [Form](guidelines-form.md). |
| Colour | White paper, merlot ink and warm greys, with the rose highlighter on the point, the one figure, row or chapter that proves what the screen says. The status colours are red, amber, green and blue. See [Colour](guidelines-colour.md). |
| `vc-header` | The merlot band, 60 px high. A `vc-stepper` on it is the run’s tracker, the steps of what the prototype’s agent does, the current one marked in rose, as [Band](components-navigation.md#band) shows. |
| `vc-stat` | A key figure without a box: its label, the number in the serif and a note. |
| `vc-card` | A ruled panel without a shadow. |
| `vc-callout`, `vc-alert` | Ruled in the colour of their status, on the page’s own ground. |
| `vc-tooltip` | A square label without a pointer. |
| `vc-tag--feature`, `vc-badge--feature`, `vc-alert--feature`, `vc-toast--feature` | The AI’s mark keeps its name and draws in the info colours. As in 1.x, its sparkle is an icon in the markup, `<span class="vc-icon vc-icon--sparkle" aria-hidden="true"></span>` in front of the word, as [Tag](components-content.md#tag) shows, so a page’s markup stays as it is. The AI callout is `vc-callout--ai`. |
| `vici.js` | Every 1.x call and `data-vc-` attribute works as before. `Vici.figure()`, which sets a key figure and draws its highlighter, is new. |
| The prototypes’ parts | The How it works guide opens under a merlot band; the framework view, the ring, the risk matrix, the horizon strip, the drop zone and the report are square and ruled, and the report prints as a deck on A4 landscape. Each keeps its markup, as [How it works guide](components-guide.md), [Framework view and ring](components-framework.md), [Data display](components-data.md), [Forms](components-forms.md) and [Report](components-report.md) show. |
| Charts | Grey, with one point in its own colour; six series at most, then a table. See [Exhibits and charts](guidelines-data-viz.md). |

2.0 also adds the parts of an exhibit: a claim (`.vc-claim`, the screen’s title sentence) with its figure marked, key figures, numbered exhibits with their sources, bars and the decision bar (`.vc-turn`), where a person decides. [Build a prototype](start-prototypes.md) shows a screen made of them, and the [changelog](https://victorpflueger.github.io/ViciDesign/changelog.html) lists every change.

<a id="names"></a>
## Every name 2.0 renames or removes

Every other class and custom property keeps its name. The tables are made from 1.x’s last stylesheet, the one on `main` before 2.0; a name that an earlier 1.x release had and its last one dropped isn’t in them. Names are written as a stylesheet writes them: a class with its dot (`.vc-card`, written `class="vc-card"` in the markup), a custom property with its two dashes, an icon in the sprite by its id (`#vc-square`). A ramp’s `*` stands for its steps from 50 to 950. A knob is a custom property that a page sets and Vici reads, such as `--vc-grid-min` on a `vc-grid`; the tables mark 1.x’s knobs, which Exhibit 1 counts apart from the other custom properties. The three classes 2.0 renames are icons, listed under Icons. The point, where an entry names it, is the one figure, row or chapter that proves what the screen says.

**Exhibit 1: 526 of 1.x’s 603 classes keep their names**

| Names | In 1.x | Kept | Renamed | Removed |
| --- | --- | --- | --- | --- |
| Classes | 603 | 526 | 3 | 74 |
| Custom properties | 409 | 289 | 57 | 63 |
| Knobs, which a page sets | 34 | 23 | 0 | 11 |

Source: `src/tokens/names-1x.json`, the names in 1.x’s last `dist/vici.css`, and `src/tokens/renamed.json`, against the stylesheet 2.0 ships.

### Classes

**Classes 2.0 removes**

| 1.x | Use instead |
| --- | --- |
| `.vc-avatar--apricot`, `.vc-avatar--coral`, `.vc-avatar--fjord`, `.vc-avatar--honey`, `.vc-avatar--lilac`, `.vc-avatar--sage`, `.vc-avatar--teal` | `.vc-avatar`, with the person’s name beside it |
| `.vc-bg-honeycomb` | A plain background, or `.vc-surface-subtle` for a grey ground |
| `.vc-capsule` | Remove the class, as every box in 2.0 is square; a word it held becomes a `.vc-tag`, a count a `.vc-badge` |
| `.vc-card--elevated` | `.vc-card`, a ruled panel; only what floats over the page has a shadow |
| `.vc-card--tinted` | `.vc-card--flat` for a grey ground; where the card held the screen’s point, `.vc-mark` on that figure |
| `.vc-cell` | The icon on its own: remove the element that carried the class and keep the `.vc-icon` inside it, sized with `.vc-icon--xs` to `.vc-icon--xl`; 2.0 sets no icon in a coloured shape |
| `.vc-cell--xs` | `.vc-icon--xs` on the icon |
| `.vc-cell--sm` | `.vc-icon--sm` on the icon |
| `.vc-cell--lg` | `.vc-icon--lg` on the icon |
| `.vc-cell--xl` | `.vc-icon--xl` on the icon |
| `.vc-cell--2xl` | `.vc-icon--xl` on the icon, or `--vc-icon-size: 5rem` on it for an icon as large as 1.x’s 2xl cell (80 px) |
| `.vc-cell--solid` | Remove it with the cell around the icon: the icon stands on its own, in the colour of its text |
| `.vc-cell--danger` | The icon on its own, with `.vc-tag--danger` beside it for a status in words, or `.vc-badge--danger` for a count |
| `.vc-cell--warning` | The icon on its own, with `.vc-tag--warning` beside it for a status in words, or `.vc-badge--warning` for a count |
| `.vc-cell--success` | The icon on its own, with `.vc-tag--success` beside it for a status in words, or `.vc-badge--success` for a count |
| `.vc-cell--info` | The icon on its own, with `.vc-tag--info` beside it for a status in words, or `.vc-badge--info` for a count |
| `.vc-cell--feature` | The icon on its own, with `.vc-tag--feature` beside it, the AI’s mark |
| `.vc-cell--merlot`, `.vc-cell--coral`, `.vc-cell--apricot`, `.vc-cell--honey`, `.vc-cell--sage`, `.vc-cell--teal`, `.vc-cell--fjord`, `.vc-cell--lilac` | The icon on its own, in the colour of its text, with the category named in words |
| `.vc-divider--hex` | `.vc-divider` |
| `.vc-hex`, `.vc-hex--pointy` | Remove the class, as every box in 2.0 is square; a portrait in it becomes a `.vc-avatar`, a count a `.vc-badge` |
| `.vc-hex-img` | Remove the class and show the image as it is; a person’s portrait goes in a `.vc-avatar` |
| `.vc-hex-ring` | `.vc-border` on the same box, a ruled edge |
| `.vc-honeycomb` | `.vc-grid`, which fits as many columns as the width allows, or `.vc-grid` with `.vc-grid--2`, `.vc-grid--3` or `.vc-grid--4` for that many columns, on the same list: 2.0 gives a list that is a `.vc-grid` no indent, markers or gap between items |
| `.vc-progress-hex` | A `.vc-progress-field`, the same role, aria values and `--value` (0 to 100) on its `.vc-progress`: `<div class="vc-progress-field"><span id="p1">Reading the laws</span><span class="vc-progress-field__value">21 of 31</span><div class="vc-progress" role="progressbar" aria-labelledby="p1" aria-valuenow="21" aria-valuemin="0" aria-valuemax="31" style="--value: 67.7"><span class="vc-progress__bar"></span></div></div>` |
| `.vc-progress-hex--sm` | `.vc-progress--sm` on a `.vc-progress` bar |
| `.vc-progress-hex--lg` | `.vc-progress--lg` on a `.vc-progress` bar |
| `.vc-progress-hex--success` | `.vc-progress--success` on a `.vc-progress` bar |
| `.vc-progress-hex--warning` | `.vc-progress--warning` on a `.vc-progress` bar |
| `.vc-progress-hex--danger` | `.vc-progress--danger` on a `.vc-progress` bar |
| `.vc-rounded` | Remove the class: every box in 2.0 is square |
| `.vc-shadow-sm`, `.vc-shadow-md` | `.vc-border`, a ruled edge in place of the shadow; a box that floats over the page, such as a menu, takes `.vc-shadow-lg` instead |
| `.vc-skeleton--hex` | `.vc-skeleton`, given a width and a height |
| `.vc-tag--merlot` | `.vc-tag--accent`, a tag with an ink outline; for a status, `.vc-tag--danger`, `.vc-tag--warning`, `.vc-tag--success` or `.vc-tag--info` instead |
| `.vc-tag--coral`, `.vc-tag--apricot`, `.vc-tag--honey`, `.vc-tag--sage`, `.vc-tag--teal`, `.vc-tag--fjord`, `.vc-tag--lilac` | `.vc-tag`, neutral by default, with the category in its word; for a status, `.vc-tag--danger`, `.vc-tag--warning`, `.vc-tag--success` or `.vc-tag--info` instead |
| `.vc-tile` | A `.vc-card` in a `.vc-grid`, one card for each tile (a list of tiles keeps its li elements, each holding its card, as 2.0 gives a list that is a `.vc-grid` no indent, markers or gap), its title inside the body: `<article class="vc-card"><div class="vc-card__body"><h3 class="vc-card__title">Title</h3><p>The tile’s words.</p></div></article>`; tiles that held figures become key figures in a `.vc-figures` row |
| `.vc-tile--solid`, `.vc-tile--ghost`, `.vc-tile--merlot`, `.vc-tile--coral`, `.vc-tile--apricot`, `.vc-tile--honey`, `.vc-tile--sage`, `.vc-tile--teal`, `.vc-tile--fjord`, `.vc-tile--lilac` | A `.vc-card` in a `.vc-grid`, one card for each tile, its title inside the body: `<article class="vc-card"><div class="vc-card__body"><h3 class="vc-card__title">Title</h3><p>The tile’s words.</p></div></article>`; tiles that held figures become key figures in a `.vc-figures` row |
| `.vc-tint-merlot`, `.vc-tint-coral`, `.vc-tint-apricot`, `.vc-tint-honey`, `.vc-tint-sage`, `.vc-tint-teal`, `.vc-tint-fjord`, `.vc-tint-lilac` | `.vc-surface-subtle` for a grey ground; where the tint marked the words that carry the screen’s point, `.vc-mark` on those words instead |

### Custom properties and knobs

**Custom properties 2.0 renames**

| 1.x | 2.0 |
| --- | --- |
| `--vc-feature-bg` | `--vc-info-bg` |
| `--vc-feature-border` | `--vc-info-border` |
| `--vc-feature-text` | `--vc-info-text` |
| `--vc-feature-solid` | `--vc-info-solid` |
| `--vc-feature-on-solid` | `--vc-info-on-solid` |
| `--vc-accent-soft-hover` | `--vc-surface-hover` |
| `--vc-on-accent-soft` | `--vc-text` |
| `--vc-night-feature` | `--vc-night-info` |
| `--vc-font-size-2xs` | `--vc-font-size-xs` |
| `--vc-ease-bounce` | `--vc-ease-standard` |

**Custom properties and knobs 2.0 removes**

| 1.x | Use instead |
| --- | --- |
| `--vc-data-7`, `--vc-data-8` | Six series at most: fold the seventh and eighth into one series named Other in `--vc-data-rest`; where each needs a colour of its own, show the values as a table instead |
| `--vc-data-pastel-1`, `--vc-data-pastel-2`, `--vc-data-pastel-3`, `--vc-data-pastel-4`, `--vc-data-pastel-5`, `--vc-data-pastel-6`, `--vc-data-pastel-7`, `--vc-data-pastel-8` | `--vc-bg-subtle` for a quiet ground; a chart is grey with one point |
| `--vc-hex`, `--vc-hex-ratio`, `--vc-hex-pointy` | Remove it: 2.0 has no hexagons, so a box keeps its own width and height |
| `--vc-honeycomb-pattern`, `--vc-honeycomb-pattern-size` | A plain background, or `.vc-surface-subtle` for a grey ground |
| `--vc-cell-2xs` | `--vc-space-2`, 8 px, 1.x’s size, for the width and height of a square box |
| `--vc-cell-xs` | `--vc-space-4`, 16 px, 1.x’s size, for the width and height of a square box |
| `--vc-cell-sm` | `--vc-space-6`, 24 px, 1.x’s size, for the width and height of a square box |
| `--vc-cell-md` | `--vc-control-sm`, 32 px, 1.x’s size, for the width and height of a square box |
| `--vc-cell-lg` | `--vc-control-md`, 40 px, 1.x’s size, for the width and height of a square box |
| `--vc-cell-xl` | `--vc-control-lg`, 48 px, the large control’s height, 8 px under 1.x’s 56 px (`--vc-space-16`, 64 px, is as near above it), for the width and height of a square box |
| `--vc-cell-2xl` | `--vc-space-20`, 80 px, 1.x’s size, for the width and height of a square box |
| `--vc-cell-3xl` | `--vc-space-32`, 128 px, the nearest to 1.x’s 120 px, for the width and height of a square box |
| `--vc-shadow-sm`, `--vc-shadow-md` | A ruled edge in place of the box-shadow that read it, `border: var(--vc-stroke-thin) solid var(--vc-border)`; what floats over the page takes `--vc-shadow-lg` |
| `--vc-progress-hex-size` | `.vc-progress--sm` or `.vc-progress--lg` for a thinner or a thicker bar |
| `--vc-spin` | Remove it: the spinner turns with rotate |
| `--vc-tracking-caps` | `--vc-tracking-normal`: labels are in sentence case, and a word written in capitals stays untracked |
| `--vc-capsule-height` (knob) | Remove it: 2.0 has no capsules |
| `--vc-honeycomb-cell` (knob), `--vc-honeycomb-cell-sm` (knob) | `--vc-grid-min` on a `.vc-grid` |
| `--vc-honeycomb-cols` (knob) | `.vc-grid--2`, `.vc-grid--3` or `.vc-grid--4` beside `.vc-grid` for that many columns; a single column is a `.vc-stack`; five or more, `--vc-grid-min` on the `.vc-grid`, which fits as many as the width allows |
| `--vc-honeycomb-cols-sm` (knob) | Remove it: `.vc-grid--2` to `.vc-grid--4` fold to two columns below 1024 px and to one below 640 px by themselves |
| `--vc-honeycomb-gap` (knob) | `--vc-grid-gap` on a `.vc-grid` |
| `--vc-ring` (knob) | Remove it: the hexagon ring is gone, and a box it framed takes `.vc-border`, a ruled edge |
| `--vc-ring-cell` (knob), `--vc-ring-cell-sm` (knob), `--vc-ring-gap` (knob) | Remove it: the ring (`.vc-ring`) sizes itself; set `--vc-ring-size` on it for its widest orbit, 16rem unless set |
| `--vc-skeleton-hex` (knob) | A width and a height on `.vc-skeleton` |
| `--vc-accent-soft` | The role for what it did: `--vc-highlight` behind the words or the row that carry the point; `--vc-surface-selected` for a selected row or item; `--vc-bg-subtle` for a soft fill of a button, chip, card, panel or drop zone, as the rose never fills one |
| `--vc-night-accent` | The role for what it did: `--vc-highlight` behind the words or the row that carry the point; `--vc-surface-selected` for a selected row or item; `--vc-bg-subtle` for a soft fill of a button, chip, card, panel or drop zone, as the rose never fills one; each role takes its night value itself |

### Colour ramps

**Colour ramps 2.0 renames or removes**

| 1.x | 2.0 |
| --- | --- |
| `--vc-coral-*` | `--vc-red-*`, the same steps from 50 to 950 |
| `--vc-honey-*` | `--vc-amber-*`, the same steps from 50 to 950 |
| `--vc-sage-*` | `--vc-green-*`, the same steps from 50 to 950 |
| `--vc-fjord-*` | `--vc-blue-*`, the same steps from 50 to 950 |
| `--vc-apricot-*`, `--vc-teal-*`, `--vc-lilac-*` | `--vc-data-1` to `--vc-data-6` for a chart’s series; for a category, a plain `.vc-tag`, neutral by default, named by its word; for a quiet ground, `--vc-bg-subtle`, with text in `--vc-text-muted` |

### Icons

**Icons 2.0 redraws under new names**

| 1.x | 2.0 |
| --- | --- |
| `.vc-icon--hexagon` `--vc-svg-hexagon` `#vc-hexagon` | `.vc-icon--square` `--vc-svg-square` `#vc-square` |
| `.vc-icon--honeycomb` `--vc-svg-honeycomb` `#vc-honeycomb` | `.vc-icon--grid` `--vc-svg-grid` `#vc-grid` |
| `.vc-icon--globe-hex` `--vc-svg-globe-hex` `#vc-globe-hex` | `.vc-icon--globe` `--vc-svg-globe` `#vc-globe` |
