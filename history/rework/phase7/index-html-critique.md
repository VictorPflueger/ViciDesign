Method: Assessment A, sub-agent, Phase 7 (7 December 2026)

# Critique: Vici docs home (index.html), Assessment A (design review)

Inspected: file:///home/claude/vicidesign/index.html in Playwright/Chromium at 1280x800, 640x400 (200 % zoom equivalent), 390x844 (pre-captured), 375x812 and 320x568/812, light and dark (toggle and system preference), forced colours (light and dark). I tabbed through the page, opened search with `/` and the hero button, tried ten queries, used arrow keys, Enter and Esc, copied a starter and read back the clipboard, toggled the theme both ways and opened and closed the phone menu. Scripts and captures: /tmp/p7-home-a/. I did not run the detector.

## Design specificity verdict

**Specific: this could only be Vici.** The page uses its own signature parts: a merlot band, a serif claim with a hard-edged rose highlighter, numbered exhibits over ink rules with source lines, a rose row marking the point in Exhibit 1, square corners, hairlines and sentence-case labels. Even the home page's navigation is an exhibit ("Exhibit 2, 11 families of parts"), so the page practises the "consulting exhibit" it describes. Dark mode holds up. The band stays merlot, the point turns rose, and the highlighter reads as a dull rose band, not a glow.

The most generic part is the hero. A claim, a lead and two buttons (one primary, one ghost) are the stock docs-site hero, and on a 1280 px screen the right half of the first viewport is empty paper. Exhibit 2 marks no point, which weakens the exhibit language at the one place it is used for navigation.

## Nielsen heuristics

| # | Heuristic | Score | Key issue | Next point earned by |
|---|---|---|---|---|
| 1 | Visibility of system status | 3 | Copy says "Copied" for 1.6 s, but nothing announces it to a screen reader. The scrolling Exhibit 2 is an unnamed tab stop. The theme tooltip never reflects the state. | F4, F3, F9 -> 4 |
| 2 | Match between system and real world | 3 | Plain British English overall, but "Blocks" (a BEM term), "Opens with How the prototype works", and "press /" on a phone leak insider language. | F12, F18, F15 -> 4 |
| 3 | User control and freedom | 3 | Esc closes search and the menu, and focus returns to the opener. Once the theme is toggled, the page offers no way back to following the system. | F10 -> 4 |
| 4 | Consistency and standards | 2 | Under a light Windows contrast theme the logo, the wordmark and the header's search icon disappear, though PRODUCT.md promises Windows contrast themes. Exhibit 1 stacks on a phone but Exhibit 2 does not. Exhibit 2 has no point. | F1 -> 3; F2, F11, F9 -> 4 |
| 5 | Error prevention | 3 | There is little to get wrong. Copy cannot destroy anything. The only error path is search returning nothing for natural queries. | F6 -> 4 |
| 6 | Recognition rather than recall | 3 | Everything is visible and the `/` shortcut is shown, but the truncated class lists ("and 10 more") and the class names are not links. | F13 -> 4 |
| 7 | Flexibility and efficiency of use | 3 | The `/` shortcut, arrow keys in the results and one-click Copy all work. Search ranking and matching are naive ("stat" ranks States first; multi-word queries fail). | F7, F6 -> 4 |
| 8 | Aesthetic and minimalist design | 3 | The page is clean, but it offers three search entry points within two screens. On a phone, Exhibit 2 becomes a wall of code and the header takes two rows at 320 px. | F2, F8, F14, F17 -> 4 |
| 9 | Error recognition, diagnosis, recovery | 3 | The no-results state names the query and points to Classes A–Z and Tokens. It does not point to Getting started or suggest the other spelling. A failed copy shows only in the button label. | F6, F4 -> 4 |
| 10 | Help and documentation | 3 | The page is task-led (start from a starter, find a part) and search is one key away. After Copy it gives no next step, and "What changed" is undated and generic. | F5, F16, F6 -> 4 |
| **Total** | | **29/40** | **Good** (28–35) | |

## Cognitive load

Checklist:
- [x] **Single focus:** the claim, then two actions; each section has one job.
- [x] **Chunking:** this holds for the three sections. Exhibit 2 is chunked as one table but has 11 rows (see the decision points below).
- [x] **Grouping:** hairlines, ink rules and captions group it well.
- [x] **Visual hierarchy:** one serif claim, one filled button and one rose row.
- [x] **One thing at a time:** pass.
- [ ] **Minimal choices:** **fail.** Exhibit 2 shows 11 families at once, and the first viewport holds 4 header links, 3 search controls and 2 hero actions.
- [x] **Working memory:** pass. Nothing has to be carried from another screen, except what to do with a copied starter (F5).
- [ ] **Progressive disclosure:** **fail on phones.** Exhibit 2's code lists show in full at 320 to 390 px and make the table about 1,300 px tall. On desktop the truncation to five names plus "and N more" is a fair form of disclosure.

Failures: 2, which the rubric rates as moderate.

Decision points with more than 4 options:
- Exhibit 2: **11** family links plus Classes A–Z, so 12 options (overloaded, 8+). They are ordered but not grouped. Grouping them as "Exhibit parts" (Exhibits, Data display, Framework view, Report, How it works guide) and "Interface parts" (the rest) would give two groups to scan.
- First viewport at 1280 px: **9 interactive targets** (brand, Start, Guidelines, Components, Brand, header search, theme, Get started, Search the docs). Two of them duplicate a third (search), so the real choice is about 7. That pushes the limit.
- Header nav: 4 sections, within limits.
- Exhibit 1: 4 starters × 2 actions (open, copy) = 8 targets, but the rose row picks one (App), which resolves the decision. This is good.

## Emotional journey

- **First seconds:** confidence. The claim is large, serif and opinionated, and the highlighter lands on "explain themselves". It reads like the cover of a consulting deck, which is the intent. A colleague judging Victor's work sees care straight away.
- **Middle:** satisfaction for builders. "Start from a starter" names the outcome, marks the recommended row and puts Copy right there. The tone shifts to a reference index at Exhibit 2, which looks dense and technical (monospace lists). For a partner or client that is the "this is a developer's thing" moment. For an agent it is reassuring.
- **Low point:** pressing Copy. The button says "Copied" and then nothing else happens. 33 KB of HTML sits on the clipboard, and the reader has to know they also need a `vici/` folder. Without further guidance, the moment of momentum stalls.
- **End:** "What changed" closes on history, not on action, and the byline footer signs it off. That is calm, but the page has no "you are ready, next: Getting started" moment at the bottom.

## Strengths

1. **The page is its own specimen.** Claim, highlighter, numbered exhibits with sources, a marked point row and the byline footer demonstrate the system rather than describe it. The forced-colours mark turns into a proper Mark background, and the dark theme keeps every pairing above AA (measured: point link 5.5:1 light and 7.6:1 dark; source line 5.8:1 light and 8.2:1 dark).
2. **The keyboard and dialog work is careful.** The skip link comes first. Focus rings are 2 px and visible on both the band and the paper. `/` opens search with focus in the field, a combobox with `aria-activedescendant` and a `role=status` count, and Esc returns focus to the opener. The phone menu moves focus to its first link and Esc closes it with `aria-expanded` kept in sync. The theme toggle uses `aria-pressed`.
3. **The starter table is a real fast path.** It recommends one starter (the rose App row), says what each opens with, and Copy delivers the whole page with its links rewritten into `vici/`; I verified this from the clipboard. It also collapses into readable stacked rows on a phone.

## Findings

| ID | Sev | Heuristic | Location | What | Fix |
|---|---|---|---|---|---|
| F1 | P1 | 4 Consistency and standards (Windows contrast themes) | Header: `.doc-brand svg` (Vertex and wordmark), `.doc-search-open .vc-icon` | Under forced colours with a light scheme, the band becomes white Canvas but the inline Vertex strokes, the wordmark fill and the mask-drawn search icon stay `rgb(250,245,245)`. The logo and wordmark are effectively invisible; only the goal node shows (capture: /tmp/p7-home-a/forced-light.png). PRODUCT.md requires Windows contrast themes. | In `@media (forced-colors: active)`, set the header logo's `stroke`/`fill` to `CanvasText` (the themed inline Vertex may take the text colour, and its goal node keeps `#c77d74`), and set `.vc-icon` to `background-color: CanvasText` (or `ButtonText` inside buttons). Add a check that renders the header under forced colours with a light scheme. |
| F2 | P2 | 8 Aesthetic and minimalist design / 4 Consistency | Exhibit 2 (`table.doc-parts`) at ≤ 375 px | The table's content is 374 px wide in a 343 px (375) or 288 px (320) wrapper, so the Blocks column is clipped and needs horizontal scrolling. Exhibit 1 gets a stacked phone layout and Exhibit 2 does not. "How it works guide" breaks into three lines in a 39 px column at 320 px. The table runs about 1,300 px tall. | Give Exhibit 2 the same phone layout as Exhibit 1: family link and count on one line, at most two class names below, and "and N more" as a link. Alternatively, hide the class column below 48em. |
| F3 | P2 | 1 Visibility of system status | Exhibit 2's `.vc-table-wrap` (tabindex="0") | The scroll container is a tab stop with no role and no name, so a screen reader lands on an unnamed group. It is also focusable on desktop, where nothing scrolls. | Add `role="region"` and `aria-labelledby` pointing to the figcaption. Only make it focusable when it overflows (vici.js can set tabindex after measuring), or remove the overflow with F2. |
| F4 | P2 | 1 Visibility of system status / 9 Error recovery | Exhibit 1 Copy buttons (`.doc-copy`) | The result is shown by swapping the label and `aria-label` to "Copied" or "Copy failed" for 1.6 s. The page has no live region outside the closed search dialog, so screen readers may not announce it, and the failure state disappears after 1.6 s with no explanation. | Announce through a polite live region ("App starter copied") and keep the failure message until the next action, with a reason ("Your browser blocked the clipboard: open the starter and save it"). |
| F5 | P2 | 10 Help and documentation | Exhibit 1 source line, Copy | After Copy the reader holds 33 KB of HTML and no instruction. "Copy gives a starter with its links into `vici/`" assumes the reader knows what `vici/` is and how to get it; the home page never says. | Rewrite the source line as an instruction: "Copy puts the whole page on your clipboard: save it as index.html beside a `vici/` copy of Vici ([Getting started](start/getting-started.html), step 1)." Optionally show the same sentence in a toast after a successful copy. |
| F6 | P2 | 9 Error recovery / 10 Help / 5 Error prevention | Search dialog (opened from home) | Search matches names only. "install" returns nothing, "primary button" returns nothing (multi-word queries fail), and "color" returns 2 results against 12 for "colour". The no-results text points only to Classes A–Z and Tokens. These are a cold-start agent's and a returning Victor's natural first queries. | Match each word of a query separately. Add aliases to the index (color/colour, gray/grey, install/setup/CDN/link to Getting started, primary to the default `vc-button`). Add Getting started to the no-results line. |
| F7 | P3 | 7 Flexibility and efficiency | Search ranking | "stat" lists four sections (States, States, Status colours, Empty state) before `vc-stat`, though the field's placeholder uses `vc-stat` as its example. Enter on "stat" goes to actions.html#states. | Rank a class whose name after `vc-` starts with the query, and an exact name match, above section titles that merely contain it. |
| F8 | P2 | 8 Aesthetic and minimalist design | Sticky header at 320 px | The band wraps to two rows (92 px). The search button and theme toggle drop under the logo, and on a 320×568 phone the sticky band takes 16 % of the screen on every scroll position. | At narrow widths, collapse the search button to its icon (40×40 with a tooltip and an accessible name) so the band keeps one 60 px row. |
| F9 | P3 | 4 Consistency / 1 Visibility | Theme toggle | The tooltip reads "Dark theme" in both themes. In dark mode the icon is a sun labelled "Dark theme", and nothing visual shows that the button is pressed. Screen readers get `aria-pressed`, but sighted users get mixed signals. | Give the pressed state a visible mark (the 2 px rule for state, or the rose marker), or have the tooltip read "Dark theme: on/off". |
| F10 | P3 | 3 User control and freedom | Theme toggle | The toggle cycles light and dark only and stores the choice. After one press, the docs no longer follow the system theme, and the page offers no way back (the Theming page describes "Light, dark or automatic"). | Add the automatic state (a three-way segmented control in a menu, or a "Follow the system" reset beside the toggle or on Theming). |
| F11 | P3 | 4 Consistency and standards | Exhibit 2 | DESIGN.md: "One point per exhibit." Exhibit 2 marks no row and its caption states a count, not a claim, so the exhibit form is used for a plain index. | Mark the family most readers need (for example Exhibits, Vici's signature, or Actions) with `is-point` and phrase the caption as a claim. Alternatively, present it as a plain index without the exhibit numbering. |
| F12 | P3 | 2 Match with the real world | Exhibit 2 headers | "Blocks" and "Its blocks, the most shown first" use the BEM term "block". Partners, clients and first-time readers will not know it, and "most shown" is unclear. | "Classes" and "Main classes, the most used first", or define "block" in the source line. |
| F13 | P3 | 6 Recognition rather than recall | Exhibit 2 class lists | Class names are not links, and "and 10 more" is not a link either, so the reader has to remember a name and search for it. | Link each class to its section on the family page, and link "and N more" to the family page. |
| F14 | P3 | 8 Aesthetic and minimalist design | Header search, hero "Search the docs", "press /" in Find a part | Within two screens there are three entry points to the same search. The hero's secondary action duplicates the always-visible header field. | Give the hero's second button a different job, such as "What changed in 2.0" for returning Victor or "Classes A–Z" for agents, and leave search to the band. |
| F15 | P3 | 2 Match with the real world | "Find a part" paragraph on phones | "press /" means nothing on a touch screen. | Show the `/` clause only under `(hover: hover) and (pointer: fine)`, or phrase it as "use Search in the band (or press /)". |
| F16 | P3 | 10 Help and documentation | "What changed" section | It describes the 2.0 look, with no version or date, and sits last. A returning Victor cannot tell what changed since his last visit. The version appears only in the footer. | Add the version and release date, and list the three latest changelog entries with dates above the link. |
| F17 | P3 | 8 Aesthetic and minimalist design | Phone menu (≤ 640 px) on home | The drawer holds only the four section tiles in a 2×2 grid, above about 600 px of empty panel. It repeats what a one-row band could show. | On home, list each section's pages in the drawer (as on inner pages), or show the four section links in the band or under the hero on phones. |
| F18 | P3 | 2 Match with the real world | Exhibit 1 "Opens with" column | The values ("How the prototype works") are guide titles in plain text. A first-time reader cannot tell they are a dialog that opens on load, and nothing links to the guide. | Link the value to the How it works guide page, or caption the column "Opens with the guide". |
| F19 | P3 | 8 Aesthetic and minimalist design / Targets | Copy buttons (32 px, `vc-button--sm`), brand link (82×26), table links (20 px tall) | DESIGN.md reserves the 32 px small size for "dense, data-heavy screens only". The docs home is not one, and Vici's own 40 px target rule is not met here. All targets do meet WCAG 2.2's 24 px rule through spacing. | Use the default 40 px button in Exhibit 1 (the rows are 50 px tall already) and pad the brand link to 40 px high. |

Counts: P0 0, P1 1, P2 6, P3 12 (19 findings).

## Persona red flags

**Jordan (confused first-timer, such as a partner or client opening the docs from a link)**
- "Blocks", `vc-` lists and "and 10 more" make Exhibit 2 read as developer internals (F12).
- After Copy, nothing tells Jordan what to do with the clipboard or what `vici/` is (F5).
- "Opens with How the prototype works" reads like a broken sentence until you know it is a title (F18).
- Search for "install" or "how do I start" returns nothing (F6). Jordan will press Get started instead, which works.

**Sam (screen reader, keyboard, Windows contrast theme)**
- In a light high-contrast theme the logo and wordmark vanish and the search icon disappears (F1).
- A focusable, unnamed scroll container in Exhibit 2 (F3).
- Copy success or failure may go unannounced (F4).
- Positive: skip link, visible 2 px focus everywhere, search dialog keyboard model, Esc returns focus, `aria-pressed` toggle.

**Casey (distracted mobile user)**
- At 320 px the sticky band is two rows and 16 % of the screen (F8).
- Exhibit 2's Blocks column is clipped and the table is a 1,300 px wall of code (F2).
- "press /" (F15). Copy targets are 32 px (F19).
- The menu drawer is mostly empty (F17).

**Victor, returning after weeks (from PRODUCT.md Users)**
- **Profile:** knows the concepts, has forgotten names and what changed. He wants the class or starter he half-remembers, and any changes since he last looked.
- **Red flags:** "What changed" has no date or version and summarises 2.0's look, not recent changes (F16). His half-remembered "primary button" or "color" search fails (F6). Once he has picked dark mode, the docs no longer follow his laptop's theme (F10).

**Cold-start AI agent (from PRODUCT.md Users)**
- **Profile:** reads the DOM, not the pixels. It needs exact class names, the install lines and copyable code, and it has no memory between sessions.
- **Red flags:** the home page never shows the two `<link>`/`<script>` lines, or how to obtain `vici/` (F5). Class names in Exhibit 2 are not links to their anchors (F13). Name-only search fails on "install" and multi-word queries (F6). On the positive side: semantic tables with `scope`, exhibit sources naming `dist/vici.css` and `starters/`, a counted total that sums correctly (2+6+15+15+11+7+6+8+1+3+2 = 76), and Copy returns a complete, valid starter.

## Provocative questions

1. The claim highlights "explain themselves", one of three equal promises, but DESIGN.md says the mark goes on the claim's figure or point. Is the guide really *the* point of Vici, or should the claim carry a figure ("to a working page in five minutes", PRODUCT.md's own success measure) and mark that?
2. PRODUCT.md's success test is "from a cold start to a working page in five minutes". Why doesn't the home page show the two lines that make a page Vici's and the one sentence on getting `vici/`, instead of sending everyone through Get started?
3. The hero leaves half of a 1280 px screen empty. Should the first viewport be an exhibit itself (a starter's claim and key figures, rendered live with the docs' own CSS), so the page proves "show what they are worth" above the fold?
4. Exhibit 2 is navigation dressed as an exhibit. Is a numbered exhibit without a point and a claim the right form for an index, or does it teach readers that exhibits can skip the rule?
5. Colleagues judge Victor through these docs. What does a partner see in the first 30 seconds beyond a stylesheet? Should one line link to the live prototypes, which PRODUCT.md allows?
