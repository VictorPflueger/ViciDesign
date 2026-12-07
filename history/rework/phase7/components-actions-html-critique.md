Method: Assessment A, sub-agent, Phase 7 (7 December 2026)

# Critique: Components > Actions (components/actions.html)

Surface: docs page, mode Read. Inspected with Playwright from file:// at 1280x800, 375x812 and 320x640, light and dark (data-theme and the header toggle). I clicked every demo, the copy buttons, the toggles, the segmented control (arrow keys), the "/" search, the phone menu (it opens, focus lands on the current page, Esc closes it and focus returns to the toggle), and tabbed the whole page. Sources read: src/docs/pages/components/actions.html, dist/vici.js (copy, toggle), dist/vici.css (attention), src/docs/docs.css, PRODUCT.md, DESIGN.md (Overview, Colors, Typography, Layout, Buttons, Motion, Do's and Don'ts). Impeccable's detector was not run.

## Design specificity verdict

Authored, not interchangeable, in everything the page shows. The merlot band with the rose marker under "Components", the pale rose row for the current page in the sidebar, square ink buttons, Source Serif heads over Source Sans, and specimen copy from Victor's real prototypes ("All 745 duties", "Asked twice", "Approve merge / Keep both", "Download the dossier") are clearly Vici's. The dark theme has its own character: merlot-black paper, the primary turning to paper with ink words, a salmon danger. The frame around the demos is the generic part: a three-column docs layout (sidebar, column, "On this page") with tinted code panels, like every docs site. The page doesn't use Vici's own signature on itself. DESIGN.md says a docs page opens "with its title, a lede and numbered exhibits", and this page has no numbered exhibit, no source line and no highlighted point. The lede, "Buttons start things, links go places", is the best line on the page and the kind of sentence only this system writes.

## Nielsen heuristics

| # | Heuristic | Score | Key issue | Findings that earn the next point |
|---|-----------|-------|-----------|------------------------------------|
| 1 | Visibility of system status | 3 | Copy shows a check and "Copied" for 1.6 s. Toggles flip, and the scroll-spy and current page are clear. But the attention demo has already played by the time anyone scrolls to it, and three demos do nothing visible when clicked. | F6, F13, F14, F9 -> 4 |
| 2 | Match between system and real world | 3 | Plain British English with real specimen data. A few words assume the house vocabulary ("ink", "ground", "hairline", "float shadow"), and "Next: It prices" reads like a typo. | F19, F20 -> 4 |
| 3 | User control and freedom | 3 | Skip link, Esc on the menu with focus returned, prev/next at the foot. The attention motion can't be replayed, and the static choice demo can't be undone or redone. | F6, F14 -> 4 |
| 4 | Consistency and standards | 2 | The page contradicts itself and DESIGN.md: segmented options are said to be 40 px and measure 32. The icon-button demo leaves out the tooltip the page calls mandatory. A pressed toggle is identical to a primary. Only Button has a class table. "--secondary" and "--outline" are both outlines. | F1, F2, F3, F11, F15, F8 -> 3 |
| 5 | Error prevention | 2 | As reference for agents, the page lets them make the mistakes the system forbids. The one-filled-button rule is stated but not placed (decision bar, rows use secondary/ghost --sm). Danger has no confirm or undo guidance. The demos model a filter group with no selected state. | F1, F4, F5, F13 -> 3 |
| 6 | Recognition rather than recall | 3 | The Classes bar, TOC and "/" search help. But the code lines are cut off exactly where the taught attribute sits, and seven unlabelled icon buttons must be mapped by order to a prose list below them. | F7, F12 -> 4 |
| 7 | Flexibility and efficiency of use | 3 | "/" opens search, copy on every demo, skip link, TOC. Still missing: the h3 subsections have ids but appear neither in "On this page" nor with a visible anchor link, and an expert has no short "which button" path. | F4, F21 -> 4 |
| 8 | Aesthetic and minimalist design | 3 | Calm and square, one accent. The tinted code panel outweighs the rendered demo it introduces, and the header doubles to 92 px at 320 px. | F24, F17, F18 -> 4 |
| 9 | Help users recognise, diagnose, recover from errors | 3 | The page's one error path (copy) says "Copy failed" in words. The content stops at "Saving…": nothing on what a button shows when the action fails. | F23 -> 4 |
| 10 | Help and documentation | 3 | Searchable and task-shaped, with copyable code. Missing: a decision guide between the variants, class tables for four of five sections, and a link to the checks that enforce these rules. | F4, F11, F21 -> 4 |
| | **Total** | **28/40** | **Good (bottom of the band)** | |

## Cognitive load

Checklist:
- [x] Single focus: one column of reading, with demos in boxes.
- [ ] Chunking: the Button section runs five variants, three sizes, four states, a choice, block and group demos and a seven-row table before the next h2. The icon-button demo puts seven controls in one row.
- [x] Grouping: each demo is boxed with its classes and code.
- [x] Visual hierarchy: clear h1 > h2 > h3, with one caveat. The code panel is visually heavier than the rendered result (F24).
- [x] One thing at a time: sections are sequential.
- [ ] Minimal choices: five button variants and seven icon-button forms, with no guide to choosing.
- [ ] Working memory: the icon-button variants are named only in the prose after the demo, so the reader holds seven icons in mind and maps them by order.
- [x] Progressive disclosure: the summary table comes after the demos, and the deeper rules are in DESIGN.md.

3 failures: moderate load.

Decision points with more than 4 options:
- Button variant: 5 (primary, secondary, outline, ghost, danger). There is no recommendation beyond "a view has one primary".
- Icon-button demo: 7 forms at once (bare, soft, solid, outline, sm, lg, floating).
- Sidebar: 12 siblings under Components, no grouping.
- Segmented control rule: "two to five options". The page sets 5 as the upper bound while the rubric's limit is 4. The text does point to a select beyond five.
- "On this page": exactly 5, borderline.

## Emotional journey

- Arrival: confident. The serif title and the one-line lede ("Buttons start things, links go places") set the tone of a careful author.
- First demo: reassuring. Five square buttons, honest labels, a crisp Copy that turns into a green check and "Copied".
- Button section, middle: it starts to feel long. Sizes, states, choice, groups and the table come one after another, and the code lines run off the panel exactly where aria-pressed and aria-busy start.
- States: a small delight. The toggles actually flip.
- Choice and groups: a small letdown. "Keep both" and "All 31 / With duties / Asked twice" look live and do nothing.
- Icon button: puzzling. Seven icons with no names under them, and hovering doesn't show the tooltip the paragraph above has just made mandatory.
- Attention, at the end: flat. The one motion the section describes played on page load, out of sight; what is left is a static rose box that looks almost exactly like the focus ring next to it.
- Exit: tidy prev/next and the byline.

## Strengths

1. Rules in prose that are exact enough to build from: 40/48/32 px, aria-busy with the label saying what happens, aria-pressed and what vici.js does with it, "use tabs when each option shows different content, and a select when there are more than five". This is the system's principle 4 working on the page.
2. Real specimen copy from Victor's prototypes instead of "Button 1 / Button 2". It teaches the voice as well as the class.
3. Solid mechanics at every width and in both themes: no horizontal overflow at 375 or 320, a visible 2 px focus on everything (rose on the band, claret on paper), a coherent dark theme, copy feedback in words plus a mark, and correct focus handling in the phone menu.

## Findings

| ID | Sev | Heuristic | Location | What | Fix |
|----|-----|-----------|----------|------|-----|
| F1 | P1 | 4 Consistency / 5 Error prevention | Segmented control, paragraph 1 ("Each option is a 40 px target") | Measured options are 32 px high (Bars 82x32, Table 88x32, EN 49x32, DE 48x32), and DESIGN.md's Buttons entry also says 32 px. The page states a false target size on the one point PRODUCT.md lists as a checked rule ("targets of at least 40 px"), and agents will repeat it. | Either make the options 40 px (container 48 px with its 4 px inset) or change the sentence to 32 px and add the segmented control to DESIGN.md's list of open items under Targets. |
| F2 | P2 | 4 Consistency | Icon button demo and its copied code | The text says an icon button "always needs an aria-label, and a tooltip that shows the same name". The demo's seven buttons have no tooltip (hover and focus show nothing), so the copied code violates the page's own rule. | Wrap each demo button in .vc-tooltip-anchor with a .vc-tooltip, as the header's theme and menu buttons already do. |
| F3 | P2 | 4 Consistency | States demo, "Show sources" (pressed toggle), next to the Button demo's primary | A pressed outline toggle fills with ink and paper words, indistinguishable from the primary. On a screen whose rule is one filled button, a pressed toggle becomes a second filled shape, and the page doesn't say whether that is allowed. | Say in the States paragraph how pressed toggles relate to the one-filled-action rule. Or give a pressed --outline toggle its own look (ink edge with a check, or the blush pressed ground) so only the primary is a solid ink block. |
| F4 | P2 | 5 Error prevention / 10 Help | Lede and Button paragraph 1 | "A view has one primary action" is the only placement guidance. The page omits where the primary lives (the decision bar), that row decisions use --secondary/--ghost at --sm, and whether a danger fill counts as a filled shape. An agent can't place buttons correctly from this page alone. | Add a short "Which button" list after the first demo: primary once, in the decision bar; secondary for the alternative; ghost or --sm secondary on table rows; outline for low-emphasis tools; danger only after or inside a confirmation. |
| F5 | P2 | 5 Error prevention | Button demo, "Delete" (--danger) | Danger is shown as a lone "Delete" with only "for what destroys". Nothing says to confirm or offer undo, or how it relates to dialogs. | One sentence linking to the confirm dialog in Overlays (or to an undo toast in Feedback), and say the label should name the object ("Delete the run"). |
| F6 | P2 | 1 Visibility / 3 Control | Attention demo | The 600 ms closing-in motion runs once on page load (`animation: … 1 both`), so a reader scrolling down sees only the settled outline. The only motion the section describes can't be seen or replayed. | In docs.js, add the class when the demo enters view, or add a ghost "Play again" in the demo bar that removes and re-adds .vc-attention. |
| F7 | P2 | 6 Recognition | Code panels of States, Choice, Icon button, Link and Segmented demos at 1280 px | Long lines are cut at the panel's edge just before the attribute each section teaches (`aria-pres…`, `aria-busy=…`, `aria-label="New…`, `vc-button__check`). The reader has to scroll each line sideways. | Break attributes onto separate lines in the demo sources, or wrap demo code with a hanging indent. |
| F8 | P2 | 4 Consistency | Classes bar at 375 and 320 px | Class names break at their hyphens ("vc-icon-button-" / "-outline", "vc-icon-button--" / "floating"), showing names that don't exist. | Keep each class chip whole (`white-space: nowrap` on .doc-demo__classes code) and let the chips wrap as units. |
| F9 | P2 | 1 Visibility (Sam) | Every Copy button | Success reaches assistive tech only through a changed aria-label on the focused button. There is no live region, and many screen readers don't announce a label change, so Sam gets no confirmation. | Announce "Copied" or "Copy failed" through a polite live region (the docs already have a role="status" for search). |
| F10 | P3 | 6 Recognition (Sam) | All nine Copy buttons | All nine are named "Copy code", so a screen reader's button list can't tell them apart. | Name each after its section ("Copy the Button code") or tie it to its heading with aria-describedby. |
| F11 | P2 | 4 Consistency / 10 Help | Icon button, Link, Segmented control, Attention | Only Button has a Class / Effect table. Icon-button modifiers are a prose paragraph after the demo, and the other three sections have none. | Give every section the same compact class table. |
| F12 | P2 | 6 Recognition | Icon button demo | Seven unlabelled icons. The reader learns which is --soft, --solid or --floating only by counting along the prose list below. | Put a .vc-caption with the modifier under each demo button, or fold them into the class table with a sample in each row. |
| F13 | P2 | 4 Consistency / 5 Error prevention | Full width and groups, "Laws shown" group | "All 31 / With duties / Asked twice" reads as a filter but has no selected state, and clicking changes nothing. It teaches a filter group that never says which filter is on. | Make the group a set of --toggle buttons with one aria-pressed="true" (the page releasing the others), or use the segmented control here and say a button group is for related actions, not a choice. |
| F14 | P3 | 1 Visibility | "A choice that shows it was made" demo | "Keep both" has aria-pressed but no --toggle, so clicking does nothing, although it sits beside a pressed twin and invites a try. | Make the demo interactive (toggle with the other released) or caption it "static: the page sets aria-pressed". |
| F15 | P2 | 4 Consistency / 2 Match | Button variant names | "--secondary" is the ink outline and "--outline" the grey hairline, so both are outlines and the name doesn't say which is quieter. Victor returning after weeks will mix them up. | 2.0 allows renames: call the hairline one "--tertiary" or "--quiet", or at least add a line on when to choose each. |
| F16 | P2 | 4 Consistency (Sam) | Attention demo while "Keep both" has focus | The rose attention outline (2 px, offset 3) and the claret focus ring (2 px, offset 2) are near twins side by side, so a keyboard user can't tell at a glance which button has focus. | Make the attention mark clearly different from focus (for example the 3 px marker as an underline bar, or a wider offset in the lighter rose), and say in the text how the two differ. |
| F17 | P3 | 8 Aesthetic | Docs header at 320 px | The band wraps to two rows (92 px). Search and the theme toggle drop below the brand, breaking the 60 px band rule (site-wide). | At ≤360 px collapse Search to its icon button so the band stays one 60 px row. |
| F18 | P3 | 8 Aesthetic | Button group at 320 px | The group stretches and wraps each label ("All / 31", "With / duties"), splitting the figure from its word. | `white-space: nowrap` on group labels, letting the group wrap or scroll as a whole. |
| F19 | P3 | 2 Match | Sizes demo, "Next: It prices" | A chapter name from a prototype, unexplained, which reads as a typo. | "Next: Pricing" or "Next: the price", or name the source prototype in the text. |
| F20 | P3 | 2 Match (Sam) | Segmented "EN" / "DE" | Bare abbreviations with no full name or lang, so a screen reader spells "E N" and "D E". | `<abbr title>` or visually-hidden "English" / "Deutsch" with lang="de" on the German option. |
| F21 | P3 | 10 Help / 7 Flexibility | Whole page | Nothing says which `npm run check` checks enforce these rules (one filled action, targets, tooltips), so a cold-start agent learns the rules but not what fails the build. | One "Checked by …" line per section, linking to DESIGN.md's Checks. |
| F22 | P3 | 4 Consistency | Page structure | DESIGN.md says a docs page opens with numbered exhibits. This page has none, so the system's signature never appears on its own reference page. | Number the demos as exhibits ("Exhibit 2.1 Button variants") with a one-line source or note, or amend DESIGN.md to exempt component pages. |
| F23 | P3 | 9 Error recovery | States section | The busy state stops at "Saving…": nothing on what the button and page show when the action fails. | One sentence: the label returns, the button re-enables, and an alert near it says what failed (link to Feedback). |
| F24 | P3 | 8 Aesthetic | Every demo | The tinted code panel sits above and outweighs the white demo, so the result being taught comes second visually. Code-first suits agents, but humans scanning for the look hit code walls. | Keep code first but quieter (lighter tint, collapsed past N lines), or let the rendered row lead with the code directly under it. |

## Persona red flags

**Alex (impatient power user):** "/" search and the TOC are fast. But the h3 subsections (Sizes, States, Choice, Groups) have ids yet no visible anchor link and no entry in "On this page", and there is no one-screen "which variant" table, so Alex scrolls the long Button section to find the --sm rule for table rows. Truncated code lines force a horizontal scroll to read aria attributes.

**Sam (keyboard and screen reader):** The tab order is clean and focus is always visible. Red flags: the attention outline next to the focus ring makes focus ambiguous (F16); copy success is not announced (F9); nine identical "Copy code" buttons (F10); "EN/DE" spelled out letter by letter (F20); and the icon-button demo teaches tooltip-less icon buttons (F2), so sighted keyboard users of pages built from it get no names.

**Casey (mobile):** No horizontal overflow at 375 or 320, and the menu works. But at 320 the band doubles to 92 px (F17), class chips break into non-existent names (F8), the button group's labels split (F18), and code panels need sideways scrolling on every line.

**Victor, returning after weeks:** He remembers "the outline one" and picks --outline when he meant the ink-edged --secondary (F15). He reads "Each option is a 40 px target" and trusts it in a review where a partner measures 32 px (F1). He wants the "one filled button in the decision bar" rule here and has to open DESIGN.md (F4).

**Cold-start AI agent:** It copies demo code verbatim, so it ships icon buttons without tooltips (F2), a filter group with no pressed state (F13) and a Delete with no confirmation (F5), and it states 40 px segmented targets as fact (F1). It finds no pointer to which checks will fail its page (F21), and no class table for four of five sections (F11).

## Provocative questions

1. If a pressed toggle looks exactly like the primary, what does "one filled action per screen" actually mean, and should the build count pressed toggles?
2. Should the docs, Vici's evidence of how Victor works, use the Exhibit on themselves: each demo a numbered exhibit with its point highlighted (the variant to use, the others grey)?
3. Is code-first the right order for human readers, or should agents get the code (they read the HTML anyway) while humans see the result first?
4. Is the attention cue the system's only "draw the eye" motion, and if so, why does its own docs page hide it?
5. Does Vici need five button variants? What would break if outline and ghost merged?
