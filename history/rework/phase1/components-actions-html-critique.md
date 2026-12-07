# Assessment A: design review of the Actions page

**Target:** `/home/claude/vicidesign/components/actions.html` (source `src/docs/pages/components/actions.html`, layout `src/docs/layout.html`, styles `dist/vici.css` + `src/docs/docs.css`), served at http://127.0.0.1:8765/components/actions.html.

**What I checked:**
- Full-page and above-the-fold screenshots at 1280×800 and 375×812, in light and dark.
- Section crops at 2× in both themes.
- Hover, focus and copy states.
- A 95-press Tab walk.
- Reading the clipboard back after Copy.
- Toggles with a click and with Space; the segmented control with the arrow keys.
- Computed contrast for text and state indicators in both themes.
- The text of `<main>` and its accessibility snapshot, read with the code blocks closed.
- Reflow at 320 px and with text at 200 %.
- The mobile navigation drawer with the keyboard.

Screenshots are in `/tmp/critique/components-actions-html/a-shots/`.

## Design specificity verdict

The brand is in the colours and hexagons, but the layout is generic. Take away the merlot and blush palette, the honeycomb backdrop and the hexagon icon buttons, and this is the standard design-system docs template you see in shadcn/ui, Primer or Radix:
- a sidebar, the article and an "On this page" column;
- for each component, a heading, a paragraph, a demo card with a collapsed "HTML" section and a Copy button;
- then a Class/Effect table.

The Vici details are real and well made:
- a hexagonal focus ring on icon buttons;
- a hexagon spinner and a two-hexagon copy icon;
- hexagon markers in the header nav, sidebar and "On this page";
- hexagon-ended tags, Bricolage Grotesque headings and the "Built by" byline.

But they sit on the surface. The layout doesn't come from who uses Vici:
- It doesn't lead with the exact class strings an agent needs. They're folded away.
- No control is shown doing a job from one of Victor's prototypes.
- The sample text ("Continue to payment", "Toggle me", "contribution notes") could come from any SaaS kit.

An unrelated product could reuse this layout after changing the colours.

## Heuristic scores

| # | Heuristic | Score | Key issue and its next point |
|---|-----------|-------|------------------------------|
| 1 | Visibility of System Status | 3 | Works: Copy confirms with "Copied" and a check in the success colour, toggles and segments update, and "On this page" tracks the section. Gaps: the "Time range" button group shows no state when clicked; at 1280×800 the current sidebar item is off-screen; there's no in-page index below 1280 px; Copy isn't announced to screen readers. **F7, F19, F20, F33 -> 4** |
| 2 | Match Between System and Real World | 3 | The rules are plain and memorable ("Buttons start things, links go places"). Drift: one colour is called "base colour", "accent fill" and "merlot"; "underlined in merlot" is wrong in dark; the Icon button intro talks about internals; the sample text is off-domain; the toggle says "Preview on" even when off. **F8, F16, F17, F36, F38 -> 4** |
| 3 | User Control and Freedom | 3 | Skip link, free navigation, every demo state can be undone, and Esc closes the mobile drawer and returns focus. But the open drawer lets focus wander into the page behind its overlay. **F41 -> 4** |
| 4 | Consistency and Standards | 2 | Every demo card has the same layout and focus rings are consistent. Inconsistent: the class reference takes a different form in each section (table, prose list, nothing); full class names are mixed with bare modifiers; one colour has three names; the toggle demo breaks the toggle convention that the site's own theme button follows. **F2, F3, F8, F16 -> 3** (F18, F34, F40 -> 4) |
| 5 | Error Prevention | 2 | Good rules: always an `aria-label`, one primary action, 2–5 options for a segmented control, tabs or a select otherwise. Missing: how to choose a variant; when to use a button group rather than a segmented control; busy buttons can still be clicked; copied icon-button code breaks the page's own tooltip rule. **F4, F7, F9, F10 -> 3** (F5, F24–F27, F30 -> 4) |
| 6 | Recognition Rather Than Recall | 2 | `vc-icon-button`, `vc-segmented` and `vc-link--quiet` appear only inside collapsed code. The icon-button demos have no labels, modifiers are given as fragments, and long code lines hide the modifiers on phones. **F1, F3, F6, F13 -> 3** (F23 -> 4) |
| 7 | Flexibility and Efficiency of Use | 2 | Copy works without opening the code, and everything works from the keyboard. But there's no search, no way to copy one variant, and no heading anchors. **F12, F31, F32 -> 3** |
| 8 | Aesthetic and Minimalist Design | 3 | Calm and consistent, with good type and spacing. Noise: the honeycomb behind every demo; a 31-link sidebar that reuses nine icons; a dense Link paragraph; a maintainer note in the Icon button intro. **F39, F21, F22, F36, F37 -> 4** |
| 9 | Help Users Recognize, Diagnose, and Recover from Errors | 2 | The only error path is a failed copy. It shows "Copy failed" for 1.6 s and offers no next step. **F35 -> 3** |
| 10 | Help and Documentation | 2 | Rules sit next to the demos. But there's no search, components hide under category names, toggle and group have no heading, and most variants have no "when to use". **F1, F11, F12, F4, F5 -> 3** (F28, F43 -> 4) |
| **Total** | | **24/40** | **Acceptable (20–27)** |

## Cognitive load

The checklist has 3 failures, which the rubric rates as **moderate load (address soon)**.

| Check | Result | Why |
|-------|--------|-----|
| Single focus | Pass | The main column dominates; the sidebar and "On this page" recede. |
| Chunking | **Fail** | The icon-button row has 7 unlabelled demos. Five button variants share one row. The sidebar groups hold 7, 11 and 10 links. |
| Grouping | Pass | One card per component; each class table sits under its section. |
| Visual hierarchy | Pass, with a caveat | Headings and cards read clearly. But what the main users came for (class strings and code) is the least prominent thing on each card: a collapsed, 12 px uppercase "HTML" label. |
| One thing at a time | Pass | One component per section. |
| Minimal choices | **Fail** | Five button variants with one rule ("one primary action"). Five icon-button variants with none. |
| Working memory | **Fail** | You match 7 unlabelled icon demos to code lines by counting positions. To build a button you take fragments from a table that sits below the demos. |
| Progressive disclosure | Pass, but the wrong way round | The code people need is folded away, while the `::before`/`::after` note few people need is always shown. |

Choices with more than 4 visible options:
- **Button variant:** 5 (Primary, Secondary, Outline, Ghost, Danger). Guidance covers only Primary.
- **Icon-button style:** 5 variants plus 2 sizes, shown as 7 unlabelled hexagons.
- **Sidebar:** Start 7, Guidelines 11, Components 10. That's 31 links, all expanded.

Within the limit: header nav (4), "On this page" (4), link types (3), the States demo (4).

## Emotional journey

**Opening:** strong. A large Bricolage "Actions" heading and an intro that teaches in one line ("Buttons start things, links go places … one primary action"). The first demo card is visible without scrolling at 1280×800 and on a phone, so confidence comes early.

**Peak:** the hexagon icon buttons with their hexagonal focus ring, and the "Copied ✓" confirmation. Small moments that feel crafted and clearly Victor's.

**Low points:**
- The Icon button intro switches to maintainer talk (`::before` / `::after`).
- Seven unlabelled hexagons send you into collapsed code to count positions.
- The "Time range" group looks clickable and does nothing.
- Switching "Preview on" off leaves a button that still says "Preview on", a small dent in trust.
- The Link rules come as one dense paragraph.

**Ending:** one rule under the segmented control, the link to Forms, the byline. Calm but flat. There's no "which one should I use" summary, so the last impression is a row of demos rather than an answer.

There are no high-stakes moments on this page; Copy gives enough reassurance.

## Strengths

1. **Accessibility basics are done properly (verified).**
   - Every text pair reaches at least 5.5:1 in both themes; most are 7–19:1.
   - Every Tab stop shows focus, and icon buttons get a hexagonal ring.
   - There's a skip link; toggles work with Space and the segmented control with the arrow keys.
   - No sideways scrolling at 320 px or with 200 % text.
   - Overflowing code blocks can be scrolled from the keyboard (`tabindex="0"`).
2. **Copy works the way a builder needs.**
   - Copy is usable without opening the code.
   - It copies the exact markup without highlighting: the clipboard matched the demo line for line.
   - It confirms with "Copied" and a check in the success colour.
   - The markup teaches good defaults: `type="button"`, `aria-hidden` on icons, `aria-label` on icon buttons, and `role="radiogroup"` with real radio inputs.
3. **The brand is applied with restraint and by rule.**
   - Buttons stay "calm rectangles". Hexagons appear only where the system says: icon buttons, the focus ring, the spinner, nav markers, tags and the copy icon.
   - Rules are written as short decisions: "two to five options … tabs when each option shows different content, and a select when there are more than five".

## Findings

| ID | Sev | Heuristic | Location | What is wrong | Fix |
|----|-----|-----------|----------|---------------|-----|
| F1 | P1 | 6 Recognition | actions.html:126–143, 145–155, 157–179 (`.doc-demo__code details`, closed by default) | The class names `vc-icon-button`, `vc-segmented` and `vc-link--quiet` don't appear anywhere in the visible text, only inside collapsed code. Verified: `main.innerText` and the accessibility snapshot contain none of them. An agent reading the page through a text or accessibility tool, or Victor skimming, can't get these classes without opening each code block. | Name the base class and its required attributes in each section's first sentence and in a reference table (see F2). Consider opening the code by default on component pages. |
| F2 | P2 | 4 Consistency | actions.html:112–124 (table), 143 (prose list), 145–155, 157–180 | The class reference takes a different form for each component: a Class/Effect table for Button, a prose list for Icon button, nothing for Link or Segmented control. | One "Classes" table per component, with the same columns in the same place: full class, effect, required attributes (`aria-label`, `role`, `name`), and whether vici.js is needed. |
| F3 | P2 | 6 Recognition | actions.html:117–120, 143 | Modifiers are written as fragments (`--secondary`, `--sm`, `--soft`, `--floating`), so readers have to assemble `vc-button vc-button--secondary` themselves. The same table also lists full names (`.vc-button`, `.vc-button-group`). | Write full class names (`.vc-button--secondary`) and say the modifier goes alongside the base class. |
| F4 | P2 | 5 Error prevention | actions.html:63–74; table row 117 ("Emphasis variants") | Five button variants and one rule ("one primary action"). Nothing says when Secondary, Outline or Ghost is right, or that Danger needs a confirmation step. | One line per variant saying what it's for, e.g. "Ghost: toolbar and low-emphasis actions. Danger: destructive actions, behind a confirmation dialog (link to Overlays)." |
| F5 | P2 | 5 Error prevention | actions.html:127, 143 | Five icon-button variants and two sizes with no usage guidance. `--floating` (3.5 rem with a shadow) isn't explained, and its name suggests a fixed position it doesn't have. | Add when-to-use for each variant. Say that `--floating` only sets size and shadow, and show where it goes. |
| F6 | P2 | 6 Recognition | actions.html:128–135 | Seven unlabelled hexagons. To match each to its class you count positions in the collapsed code. Two of them (default "Search" and `--sm` "Close") have no visible hexagon until hovered, so they read as bare icons. | Caption each demo with its modifier, or split them into labelled "Variants" and "Sizes" rows. |
| F7 | P2 | 5 Error prevention | actions.html:100–104 (`.vc-button-group`, `aria-label="Time range"`) | The group demo (Day/Week/Month) reads as a pick-one control but has no selected state: clicking "Week" changes nothing (verified). The segmented control further down does this job properly, and nothing links the two, so an agent may copy the group for a time-range picker. | Change the demo to related actions (e.g. "Export: CSV · Excel · PDF") and add the rule: "To pick one option, use the segmented control." |
| F8 | P2 | 4 Consistency / 2 Match | actions.html:89–90 | The "Preview on" toggle keeps its label when switched off (verified: "Preview on" with `aria-pressed="false"`), so both the screen and a screen reader say "Preview on … not pressed". "Toggle me" is placeholder text that agents will copy. The site's own theme button does this right: its name stays the same and `aria-pressed` carries the state (vici.js:47–58). | Use labels that don't change ("Preview", "Show grid"), and add the rule: "the label says what it does; `aria-pressed` says whether it's on." |
| F9 | P2 | 5 Error prevention | actions.html:88, 95; vici.css:1890–1895 | The busy button stays enabled and focusable (it only gets `cursor: progress`), so repeat clicks submit again. Most screen readers don't announce `aria-busy` on a button. | Recommend `aria-disabled="true"` while busy (already styled at vici.css:1884) plus a polite live region ("Saving…", "Saved"), and put both in the demo code. |
| F10 | P2 | 5 Error prevention | actions.html:128–135, 143 | This page and guidelines/icons.html both say icon-only buttons get a tooltip, but none of the seven demo buttons has one. The code agents copy breaks the rule. | Wrap the demos in `.vc-tooltip-anchor` + `.vc-tooltip`, as the header's theme button does (layout.html:32–38). |
| F11 | P2 | 10 Help | actions.html:8, 59, 85–110, 184 | Toggle buttons and button groups are listed in the page's meta description but have no heading of their own. They sit inside "States" and "Full width and groups", which aren't in "On this page". The intro names neither of them, nor the segmented control. Looking for "toggle" by name finds nothing on screen. | Give Toggle button and Button group their own headings that appear in "On this page", and name every component in the intro. |
| F12 | P2 | 7 Flexibility / 10 Help | layout.html:21–52 (no search); sidebar, actions.html:49 | There's no search anywhere in the docs, and the sidebar lists categories (Actions, Content, Data display), not components. To find "segmented control" you have to guess it lives under Actions rather than Forms or Navigation. | Add a simple search that runs in the page, or an A–Z component index (name, class, link to its page) generated from the same source as the pages. List the components under each category. |
| F13 | P2 | 6 Recognition | actions.html:70–179 (`pre`); docs.css:228–237 | Five of the seven code blocks are wider than their box even at 1280 px. The icon-button code is 1,281 px wide in a 670 px box, so the `aria-label`s are off-screen. At 375 px every icon-button line is cut at `class="vc-icon-button vc-`, so all seven lines look the same. | Put one attribute per line in the demo code, or wrap long lines (`white-space: pre-wrap`) with a hanging indent. |
| F14 | P2 | 4 Standards (WCAG 1.4.11) | vici.css:2102–2107; actions.html:160–169 | The selected segment's background contrasts with the control's background by only 1.18:1 in light and 1.10:1 in dark. In dark, the selected label (15.5:1) is barely brighter than the others (12.5:1), so the state relies on a faint background, a 1 px pale edge and the font weight. | Give the selected segment an indicator of at least 3:1 (an edge or bar in the accent text colour, or the soft accent background), at least in dark. |
| F15 | P2 | 4 Standards (WCAG 1.4.11/1.4.1) | vici.css:2051–2057; actions.html:151 | The quiet link's only sign that it's a link is an underline at 40 % strength: 2.72:1 against the background in light, drawn over the honeycomb in the demo. | Raise the underline to at least 3:1 (around a 60–70 % mix, or the subtle text colour token). |
| F16 | P3 | 2 Match / 4 Consistency | actions.html:63, 116, 146 | One colour has three names: "base colour" (no token has that name), "accent fill" (the token is `--vc-accent`) and "merlot". "Base colour" can be read as the page background. | Name the token (`--vc-accent`) and use one word for it everywhere. |
| F17 | P3 | 2 Match | actions.html:146 | "Links in running text are underlined in merlot" is wrong in dark, where links and their underlines are blush (verified). | Use wording that holds in both themes: "underlined in the link colour (`--vc-text-link`)". |
| F18 | P3 | 4 Consistency | actions.html:69 | The Danger demo is labelled "Delete" while the others carry their variant names, which suggests there's a "delete" variant. | Label it "Danger", and use "Delete report" in a usage example. |
| F19 | P3 | 1 Status | layout.html:44–52; docs.css:31–39 | At 1280×800 the current page, "Actions", sits below the visible part of the sidebar (item top 885 px, sidebar bottom 801 px, not scrolled), so the left nav doesn't show where you are. | On load, scroll the current item into view in the sidebar (`block: 'center'`), or collapse the groups other than the current one. |
| F20 | P3 | 1 Status | docs.css:572–581 | "On this page" only appears from 1280 px wide. On tablets, small laptops and phones, a 3,400–4,300 px page has no in-page index and no sign of where you are. | Below 1280 px, add a compact "On this page" line or menu under the intro. |
| F21 | P3 | 8 Minimalist (cognitive load) | actions.html:46–50 | The sidebar shows 31 links, all expanded, in groups of 7, 11 and 10: well past the rubric's limit of 4 per level. | Collapse the groups other than the current one, and split Guidelines into sub-groups. |
| F22 | P3 | 8 Minimalist / 6 Recognition | actions.html:46–50 | Nine icons are each used for two or three different pages (drop: Theming and Colour; layers: Integrations, Elevation and Overlays; zap: Motion and Actions; chart: Data visualisation and Data display; plus five more pairs), so the icons add noise rather than help recognition. | Give each page its own icon, or drop the icons. |
| F23 | P3 | 6 Recognition | actions.html:112–124 | The Button class table comes after four demo cards, about 1,000 px below the section intro. | Put the reference directly under the intro (see F2). |
| F24 | P3 | 5 Error prevention | actions.html:76–83, 116–121 | Nothing says the modifiers can be combined (does `--sm` work with `--outline` or `--toggle`?), and every size demo is Primary. | Say that variant, size and `--block` can be combined freely, and show one combined demo. |
| F25 | P3 | 5 Error prevention | actions.html:76–83 | The icon comes first in "Small" and "Medium" and last in "Large", with no rule for which goes where. | Add one line: the icon goes before the label for an action; an arrow goes after it for moving forward. |
| F26 | P3 | 5 Error prevention | actions.html:63 | The text recommends `<a class="vc-button">` for navigation but never shows it, so the attributes (`href`, no `type`) are left to guess. | Add one link-styled button to the first demo. |
| F27 | P3 | 5 Error prevention | actions.html:87; vici.css:1883–1889 | Only `disabled` is shown. `aria-disabled="true"` is styled but not documented, and the page doesn't say that a disabled button can't be reached with Tab or show why it's off. | Document both, and when to choose `aria-disabled` (it keeps focus; pair it with the reason). |
| F28 | P3 | 10 Help | actions.html:151 | Nothing says when to use `.vc-link--quiet`, and its name appears only in the collapsed code. | Add one line saying where a quiet link belongs (e.g. metadata rows, table cells). |
| F29 | P3 | 4 Standards (Sam) | actions.html:146, 150 | The external-link icon is hidden from screen readers (`aria-hidden`) and has no text alternative, so the "leaves the site" signal the page asks for only reaches sighted users. | Add visually hidden text ("external site") to the pattern and the demo code. |
| F30 | P3 | 5 Error prevention | actions.html:160–169 | Both segmented controls have only an `aria-label`; copied as they are, they produce controls with no visible label. | Show a visible label (connected with `aria-labelledby`) in one demo. |
| F31 | P3 | 7 Flexibility | actions.html:74, 83, 94, 110, 142, 155, 179 (`data-vc-copy`) | Copy takes the whole set (all five buttons, all seven icon buttons). There's no way to copy one variant or one class, and the class names in the table can't be copied with a click. | Let a click on a demo copy its single line, or add a copy button per row; make the table's class names copyable. |
| F32 | P3 | 7 Flexibility | actions.html:62, 126, 145, 157 | Headings have ids but no visible anchor link, so a link to a section has to be guessed. | Show a hexagon "#" link beside each section heading on hover and focus. |
| F33 | P3 | 1 Status (Sam) | vici.js:610–622; docs.js:34–51 | After copying, the button's text and `aria-label` change for 1.6 s, but there's no live region, so many screen readers won't announce "Copied". | Announce the result through a polite live region. |
| F34 | P3 | 4 Consistency (Sam) | actions.html:70–179 | Seven buttons named "Copy code" and seven code sections named "HTML". In a screen reader's list of buttons or headings they're indistinguishable. | Name each after its demo: "Copy button variants", "HTML for icon buttons". |
| F35 | P3 | 9 Error recovery | docs.js:38–45 | If copying fails, "Copy failed" shows for 1.6 s and then disappears. The code is still folded away and there's no next step. | On failure, open the code, select it, say "Press Ctrl+C", and keep the message until the next action. |
| F36 | P3 | 2 Match / 8 Minimalist | actions.html:127 | The Icon button intro explains internals ("`::before` paints the cell and `::after` draws the hexagonal focus ring"). That's for maintainers; the rule a builder needs is only implied. | State the rule: "Don't add `overflow: hidden`, `clip-path` or `::before`/`::after` styles to it." |
| F37 | P3 | 8 Minimalist | actions.html:146 | The Link rules are two long sentences carrying three rules and two exceptions; hard to scan. | Three short rules, each next to its demo. |
| F38 | P3 | 2 Match (specificity) | actions.html:90, 99, 148, 151 | The sample text is generic and unrelated to Victor's work ("Continue to payment", "contribution notes", "Toggle me", "Quiet link"), though Vici is for dashboards, procurement tools and AI-agent prototypes. | Use labels from Victor's prototypes ("Run analysis", "Export to Excel", "Approve claim"). |
| F39 | P3 | 8 Minimalist | docs.css:164–175 | Every demo sits on the honeycomb pattern: decoration about Vici rather than the plain surfaces the controls usually sit on. Ghost and quiet styles compete with its lines, and the pattern shows through the disabled button (45 % opacity). | Show components on a plain surface (keep the pattern for showcase areas), or add a plain/pattern switch. |
| F40 | P3 | 4 Standards (brand) | vici.css:6664 (`--vc-svg-honeycomb`); actions.html:163 | At segment size (15.4 px) each of the "Waffle" icon's three hexagons is about 5 px across with a 1.1 px rounded stroke. At 1× they read as three small rings, which goes against "cells, not circles". The drawing is also off-centre (it spans x 3.8–17.1 and y 4.4–17.6 of 24). | Redraw it with fewer, larger cells, centred, and check it at 16 px on a 1× screen. |
| F41 | P3 | 3 User control | docs.js:10–30 | The mobile drawer doesn't keep focus inside it. After its last link, Tab moves into the page behind its overlay while the drawer stays open (verified: focus reached "View all reports"). | Make the page behind it `inert` while the drawer is open, or close the drawer when focus leaves it. |
| F42 | P3 | 8 Minimalist / edge case | vici.css:3590–3602; layout.html:21–41 | At 320 px with 200 % text, the header wraps to three rows (about 225 px, a third of the screen) and stays pinned at the top while you scroll. | Stop pinning the header (or keep it to one row) when it wraps. |
| F43 | P3 | 10 Help | actions.html:57–60 | Someone landing here fresh learns only in passing that toggles need vici.js. Nothing says what to load, links to Getting started or the agent brief (start/prototype-brief.md), or says what changed in 1.0 for someone coming back. | Add one line under the intro: "Needs vici.css; toggles need vici.js · Getting started · What changed". |
| F44 | P3 | 7 Flexibility (Casey) | docs.css:238–242 | The Copy button is 32 px tall on phones. That passes the WCAG 2.5.8 minimum (24 px) but is below the usual 44 px touch target. | Give it a 44 px touch area on touch screens. |

Severity counts: P0 0 · P1 1 · P2 14 · P3 29.

## Persona red flags

**Alex, the impatient power user**
- No search and no keyboard shortcut. Finding a component by name means opening category pages (F12).
- 38 Tab stops (brand, 4 header links, the theme button, 31 sidebar links) before the first demo, unless he uses the skip link.
- One click per code block to read its classes, and no "show all code" (F1).
- Copy grabs the whole set, so trimming is manual (F31). No heading anchors to share (F32).
- Code lines run past the box even at 1280 px (F13).

**Sam, who uses a screen reader and the keyboard**
- What works: the skip link, visible focus on every Tab stop, Space on toggles, arrow keys in the segmented control, and Esc on the drawer returns focus.
- "Preview on, toggle button, not pressed" after switching it off (F8).
- "Copied" isn't announced (F33). Seven buttons all say "Copy code" and seven code sections all say "HTML" (F34).
- External links don't say they leave the site (F29).
- `aria-busy` isn't announced, and the busy button can still be pressed (F9).
- With low vision: the selected segment is 1.10:1 in dark (F14), and the quiet link's underline is 2.72:1 in light (F15).
- On a phone, focus leaves the drawer for the page behind it (F41).

**Riley, the stress tester**
- The "Time range" group looks interactive and silently does nothing (F7).
- Switching "Preview on" off leaves a label that contradicts the state (F8).
- In dark, the Link rules are wrong ("underlined in merlot") (F17).
- On a phone with 200 % text, a three-row header stays pinned at the top (F42).
- With the clipboard blocked: "Copy failed" for 1.6 s and nothing else (F35).

**A cold-start AI agent asked for a segmented control** (from PRODUCT.md: every session starts cold; needs exact class names and copyable code)
- Reading the page as text or through the accessibility tree, it doesn't find `vc-segmented`, `vc-icon-button` or `vc-link--quiet` (F1).
- It gets fragments (`--soft`, `--sm`) and has to guess the base class (F3). "Base colour" matches no token (F16).
- It copies literally:
  - icon buttons without tooltips (F10);
  - a toggle labelled "Toggle me" or with a state label (F8);
  - a busy button that submits again (F9);
  - segmented controls with no visible label (F30);
  - possibly a button group with no state as a period picker (F7).
- Looking for "toggle" or "segmented" in the sidebar, it finds only category names (F11, F12). Nothing says that modifiers combine (F24).

**Victor, back after weeks away** (from PRODUCT.md)
- The sidebar doesn't show "Actions" without scrolling (F19). On a laptop narrower than 1280 px there's no "On this page" (F20).
- He has to re-learn which hexagon is `--soft` and which is `--outline` by counting (F6), and which variant to use (F4, F5).
- Nothing tells him what changed since he last looked (F43).
- The demos don't look like his work ("Continue to payment", "Toggle me") (F38).

## Provocative questions

1. Agents and Victor come here for exact markup, yet the code is the only thing on the page that starts hidden. What if each section led with the class string and code, and used the live demo as its illustration?
2. Vici promises work that is visibly Victor's, but this page uses the most common docs layout on the web. What if Actions showed one real toolbar from Rebate Hunter or Navigator, with every control in it labelled with its class?
3. Should "Actions" be a category at all? Nobody searches for "Actions"; they search for "toggle" or "segmented control". Would one page per component plus a generated A–Z class index (from the data that already builds the tables) serve agents better than ten category pages?

---

# Assessment B: components/actions.html (detector and browser evidence)

## What was scanned

| Pass | Target | Output | Exit |
|---|---|---|---|
| CLI (static file) | `/home/claude/vicidesign/components/actions.html` | `B-detect.json` (15 findings) | 2 (findings) |
| URL, 1280x800 | `http://127.0.0.1:8765/components/actions.html` | `B-detect-1280.json` (3) | 2 |
| URL, 390x844 | same URL | `B-detect-390.json` (2) | 2 |
| Browser overlay, 1280x800 | same URL + `http://localhost:8400/detect.js` | `B-overlay-console.json`, `B-overlay.png`, `B-overlay-full.png` | ok |
| Verification (mine) | DOM measurements at 1280 and 390 + close-ups | `B-verify.json`, `B-verify-*.png` | ok |

- Engine: impeccable 4.13.1 with defaults (no project config, no DESIGN.md, no inline ignores).
- Overlay run: Playwright 1.63 Chromium, new page at 1280x800. Preflight passed (title set, read back and restored; inline `<script>` ran). detect.js was injected, followed by a 3 s wait. No page errors, no failed requests.

## Counts by rule (antipattern id)

| Rule | Sev. | CLI | URL 1280 | URL 390 | Overlay | Locations |
|---|---|---|---|---|---|---|
| em-dash-overuse | advisory | 1 ("53 em-dashes") | 1 ("14 em-dashes") | 1 (14) | 1 | line 0 / body |
| line-length | warning | 0 | 1 | 0 | 1 | actions.html:146 (p 5, "Links in running text are underlined…"). CSS: docs.css:142-146 `max-width: 44rem` |
| cream-palette | warning | 1 | 1 | 1 | 1 | line 0 / body. `#fbf7f5` = `--vc-neutral-50` (vici.css:179/303) |
| overused-font | warning | 1 | 0 | 0 | 0 | line 0. vici.css:206 (the URL engine did not flag Inter on this code-heavy page) |
| cramped-padding | warning | 2 | 0 | 0 | 0 | actions.html:112 (`.vc-table-wrap`), :190 (`.vc-footer__bottom`) |
| organic-clip-path | warning | 7 | 0 | 0 | 0 | line 0. vici.css:1377, 1395, 1439, 1445, 2445, 2456, 2615, 2621 |
| monotonous-spacing | warning | 1 ("~4px used 21/29 (72%)") | 0 | 0 | 0 | line 0 |
| side-tab | warning | 1 | 0 | 0 | 0 | line 0. vici.css:2220-2225 (invalid-field stripe) |
| repeating-stripes-gradient | advisory | 1 | 0 | 0 | 0 | line 0. vici.css:1467, 4626 (indeterminate progress) |

Totals: CLI 15, URL 1280 3, URL 390 2, overlay 3 finding lines on 2 elements.

## Browser console (overlay, 1280x800)

- Header: `[impeccable] 2 anti-patterns found` (2 elements, 3 lines).
- Lines:
  - line-length "~91 chars on 2 of 6 rendered lines" (`article.doc-article > p`, y≈2364)
  - em-dash-overuse "14 em-dashes in body text" (body)
  - cream-palette "rgb(251, 247, 245)" (body)
- Same set as the 1280 URL scan. No other impeccable messages. The visual-contrast pass ran one analysis and added no finding.
- `B-overlay.png` shows the page-level bar (EM-DASH OVERUSE, CREAM / BEIGE PALETTE) over the sticky header.

## Verification in context

### Verified (true positives)
- **line-length x1 (1280 only)**: actions.html:146 renders 82 / 85 / 80 / 89 / 11 chars per line. It is the only paragraph with two or more lines over 80 chars, but six article paragraphs have at least one line of 84-91 chars. The cause is the `44rem` (not ch) measure on a 672px column. Not present at 390.

### Accurate detection, design judgment
- **cream-palette**: `#fbf7f5` page background (`--vc-bg`). Correct detection; the judgment is the design owner's.
- **overused-font (CLI only)**: Inter is the text face, but this page is dominated by mono code and demos, and the URL engine did not flag it. It is a brand decision either way.

### Likely false positives
- **em-dash-overuse (advisory, all passes)**: the rendered page contains **0** em-dashes (U+2014) and 0 en-dashes. The rule counts `--` as an em-dash. All 14 hits on the live page are BEM modifier names shown as code: `--secondary`, `--outline`, `--ghost`, `--danger`, `--sm`, `--lg`, `--block`, `--toggle`, `--soft`, `--solid`, `--floating`. Six of them are in paragraph or list text as inline code; the rest are in tables (`B-verify-table-wrap.png`). The CLI's 53 is exactly the number of `--` in the source text, 39 of them inside the collapsed `<pre><code>` HTML samples.
- **cramped-padding x2 (CLI only)**:
  - :112: the table wrapper has no padding, but the cells inset the text, 13px from the left border. The compact header row ("CLASS / EFFECT") starts its line box 6px below the top border. That is tighter than the rule's 8px guidance but not "flush / no inset", and it looks fine in the close-up.
  - :190: docs.css:607 removes the footer row's border and padding, so there is no visible boundary.
  - The URL scans report neither.
- **organic-clip-path x7 (CLI only)**: hexagon rings drawn with `evenodd`, which the rule exempts. This page has 2 checked radios, but they are `.vc-segmented` inputs, which are excluded from the native-radio hexagon rule. No rendered element carries a polygon of 22 or more vertices; the largest are 15-vertex rings on icon buttons and the spinner.
- **monotonous-spacing (CLI only)**: the count matches literal px values in the stylesheets outside `var()`/`calc()`/`clamp()`, not rendered rhythm. Rendered page: 780 spacing values, 16 distinct, ~4px bucket 19% at 1280 and 390.
- **side-tab (CLI only)**: the invalid-field error cue (vici.css:2220). No `aria-invalid="true"` element on this page, so it is not rendered.
- **repeating-stripes-gradient (advisory, CLI only)**: the indeterminate-progress state, not decoration. Not rendered here.

## Skipped, failed, side effects
- No step failed. All scans completed with exit 2, and the overlay preflight and injection worked.
- The detector does not judge layout, hierarchy, component quality or brand fit. These findings are not a full verdict on the page.
- Side effect (same for all four targets): the live server created the empty folders `/home/claude/vicidesign/.impeccable/live/{sessions,annotations}`, which were not removed by `stop --keep-inject` and not deleted by me. No HTML was modified.
- Source stability: this page, `dist/vici.css`/`vici.js` and `assets/docs/docs.css`/`docs.js` were last modified at 12:19:01, before my first scan (12:44). Other repo changes during the session (`PRODUCT.md`, `REWORK.md`, `rework/`, `.impeccable/questions/`) came from other sessions.
