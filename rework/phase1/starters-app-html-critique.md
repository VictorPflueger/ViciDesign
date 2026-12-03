# Assessment A: design review of the Vici app starter "Atlas"

Target: `starters/app.html` (source `src/starters/app.html`, styles `dist/vici.css`, script `dist/vici.js`), served at http://127.0.0.1:8765/starters/app.html. Viewed with Playwright at 1280×720, 1920×1080 and 375×812 in the light and dark themes, with the guide open (all four chapters) and closed, at 150 % zoom on a 720p screen, and under the strict content security policy the blank starter carries. I clicked every control. Line numbers refer to `src/starters/app.html` unless a file is named.

## Design specificity verdict

The skin is specific; the composition is not. Take away the merlot, the pastel families and the hexagons, and Atlas is the stock B2B admin template:

- a top bar with nav, bell and avatar
- a sidebar with Workspace and Admin groups
- a breadcrumb, H1 and two buttons
- an info banner and three KPI cards with sparklines
- tabs, filter chips and search
- a table with status tags, avatar owners and row buttons, then pagination

Relabel it "Support tickets" or "Fraud alerts" and not one box moves.

The skin really is Victor's. Chips, tags, avatars, the badge, radio, switch, slider thumb, pagination and nav markers and the guide rail are all flat-top cells. Add the Bricolage numerals, lilac kept for the agent, the SIMULATION tag and a guide with a timed talk track, and it is recognisably Vici from across a room.

The composition, though, says nothing about agents. The agent shows up as one banner, one sparkle icon and one lilac tag. The screen shows only what the agent could not do. It does not show what the agent compared, what it proposes or how sure it is. For a starter whose job is to seed agentic-AI prototypes, every prototype copied from it begins as a generic exceptions table.

## Heuristic scores

| # | Heuristic | Score | Key issue and its next point |
|---|-----------|-------|------------------------------|
| 1 | Visibility of system status | 2 | The page shows states that aren't true or answers nothing: the "Price mismatch" filter shows as on but filters nothing, an "Approved" toast sits over an unchanged row, and Review, search and nav do nothing. F2, F4, F5, F24, F25 -> 3 |
| 2 | Match between system and real world | 3 | The guide's language is plain, but the agent's work is invisible, the KPIs count the queue rather than the value, and "Value at risk" misuses a finance term. F1, F19, F20 -> 4 |
| 3 | User control and freedom | 3 | Every dialog has good exits, but Approve has no undo (toasts can't carry an action) and the banner the script needs can't be restored. F13, F17 -> 4 |
| 4 | Consistency and standards | 2 | The visual system is consistent, but the guide contradicts the screen (three reasons against five labels, lilac's meaning), the nav appears twice, and "PO suggested" sits in the Reason column. F9, F10, F18, F23 -> 3 |
| 5 | Error prevention | 1 | One click releases €48k beyond tolerance, talk-track step 3 undoes its own filter, an unnamed rule is accepted, and the page breaks under the documented strict policy. F6, F3, F30 -> 2 |
| 6 | Recognition rather than recall | 2 | The guide hides the screen it explains, the talk track exists only inside the modal, and the phone table hides the reason. F8, F14, F27 -> 3 |
| 7 | Flexibility and efficiency of use | 2 | Enter, arrow keys and a clicker can't step through the guide, and the queue has no bulk action. F15, F54 -> 3 |
| 8 | Aesthetic and minimalist design | 2 | Reasons are 11 px on a projector, generic SaaS furniture and a duplicated nav crowd a five-minute story, the table sits below the fold at 720p, and the KPI row is half empty at 1080p. F7, F21, F22, F26 -> 3 |
| 9 | Help users recognise, diagnose and recover from errors | 1 | No error is ever caught: an unnamed rule is reported "created" and search fails silently. The domain exceptions, by contrast, are diagnosed precisely ("Quantity 480/500"). F12, F25 -> 2 |
| 10 | Help and documentation | 3 | A strong, task-focused guide that is re-openable at any time, but not contextual: it never points into the live screen, and presenter help is modal-only. F8, F14, F44 -> 4 |
| | **Total** | **21/40** | **Acceptable** (20–27) |

## Cognitive load

The checklist fails 3 of 8 items, which is moderate.

| Item | Result | Evidence |
|------|--------|----------|
| Single focus | Fail | A five-minute story competes with: the header nav duplicated in the sidebar, the bell's red "3", the account menu, the Admin group, Export, a one-level breadcrumb and pagination to page 26. |
| Chunking | Pass | Groups of 3–4: KPIs, tabs, chips, header nav, guide chapters, talk-track steps. |
| Grouping | Pass | Filter row, KPI row and header actions are grouped clearly. |
| Visual hierarchy | Pass, with caveats | At page level the order is clear: H1, then KPI numbers, then table. Two caveats: the three KPI cards carry equal weight with no lead figure, and inside each row the reason is the smallest text (F7). |
| One thing at a time | Pass | The guide shows one chapter at a time, and the talk track is linear. |
| Minimal choices | Fail | See the decision points below. |
| Working memory | Fail | The guide describes figures hidden behind its own backdrop. The presenter must carry the four steps and their lines out of the modal (F8, F14). |
| Progressive disclosure | Pass | Guide chapters, tabs, the New rule drawer and the account popover. |

Decision points with more than 4 visible options:

- **Header bar:** 9 targets (Atlas, Exceptions, Suppliers, Agents, Reports, How it works, theme, bell, account); 10 on phones with the menu toggle.
- **Navigation as a whole:** 11 links (4 in the header, 7 in the sidebar) for 7 destinations, 4 of them duplicated, plus the breadcrumb.
- **Narrowing the one table:** 10 controls in three overlapping mechanisms: 3 tabs, 3 chips, search and 3 sortable column heads.
- **Sidebar on its own:** 7 links.
- **Pagination:** 6 targets (previous, 1, 2, 3, 26, next) for a sample of five rows.

## Emotional journey

1. **Arrival (neutral):** the link opens straight into a modal over a blurred app, so the first thing a viewer sees is a dialog, not the product. "How the prototype works" is clear and calm.
2. **Chapter 1 (small peak):** concrete numbers (470 checked, 342 matched, 128 left) give a real aha: the agent did three quarters of the work.
3. **Chapters 2–3 (valley):** the same template and the same numbers again, and one sentence repeated word for word. The screen they talk about stays hidden. It starts to read like a spec sheet.
4. **Chapter 4 (split):** for a presenter, the most useful chapter. For a client who opened the link, a pitch script addressed to someone else ("Show it in five minutes").
5. **"Start" (aesthetic peak):** a warm, polished screen. The hexagon details and big Bricolage numerals delight.
6. **First clicks (deepest valley):**
   - Review, Suppliers, search, page 2, the bell and Export all do nothing.
   - Approve says "released for payment", yet the row stays. That reads as "is it broken?" and then as distrust.
   - Following talk-track step 3 un-filters the list in front of the client.
7. **End (flat):** the climax, New rule, ends in a toast that fades after five seconds while nothing on the page changes. What lingers is the polish, not the agent's effect. The byline is at the very bottom, unseen in a meeting.

## Strengths

1. **The hexagon is a system, not a sticker.**
   - Flat-top cells everywhere: chips, reason tags, delta pills, owner avatars, the bell badge, the current page in pagination and nav, radio buttons, the switch and slider thumbs, guide rail markers and talk-track numbers.
   - It holds in both themes, and a matching hexagonal empty-state illustration ("Nothing assigned to you") carries it further.
   - With the merlot base and Bricolage numerals, the screen is identifiably Victor's.
2. **The guide's model and mechanics are right.**
   - Four chapters follow the mandate: what it does, how it works, why invoices stop, how to present.
   - The headings state the takeaway ("Three figures show what the agent took off your desk").
   - The talk track gives spoken lines with per-step timings that add up to five minutes.
   - It auto-opens once per tab, so a reload doesn't nag, and a permanent "How it works" button re-opens it.
   - `?guide=0` and `?guide=present` work, the strings are translatable, and on phones it becomes a full-screen sheet.
3. **Solid accessibility craft underneath.**
   - Skip link, visible focus rings, icon buttons named through their tooltips, `aria-sort` and `aria-pressed`.
   - Table wrappers become focusable regions only when they overflow, and tooltips close with Esc.
   - Toasts pause on hover and focus, and the backdrop closes a dialog only when the press began on it.
   - Every text pair I could measure reliably passes AA in both themes; the lowest is the sidebar section titles at 4.97:1.
   - The SIMULATION tag tells viewers honestly that the data isn't live.

## Findings

| ID | Severity | Heuristic | Location | What is wrong | Fix |
|----|----------|-----------|----------|---------------|-----|
| F1 | P1 | 2 Match | Main column, :92–200 | The screen shows only the agent's leftovers. No row shows the invoice compared with its PO, the agent's reasoning, a suggestion (except one tag), confidence, or any trace of the 06:00 run. A client asking "what did the agent actually do with this invoice?" can't answer from the screen, and every prototype copied from the starter inherits a generic table. | Make the agent's decision the unit of the screen. Each exception shows what the agent compared (invoice € against PO €, quantity against quantity), why it stopped, what it proposes (lilac) and how sure it is, with Accept suggestion and Overrule as the human step. Add a compact run strip: 470 in, 342 matched, 128 to people. |
| F2 | P1 | 1 Visibility | Chips :141–145; `src/js/vici.js:1208–1211` | "Price mismatch" loads pressed, yet the table lists Quantity, PO suggested, Missing PO and Duplicate? rows. Chips only flip `aria-pressed`, so pressing any of them changes nothing. The page shows a filter as on when nothing is filtered. | Load with no chip pressed (or with an "All" chip). Give rows `data-reason` and add a declarative chip-to-table filter to vici.js that hides non-matching rows and updates "Showing x of y". |
| F3 | P1 | 5 Error prevention | Talk-track step 3, :288, with :142 | Followed literally, "Filter by Price mismatch" deselects the pre-pressed chip, and the table doesn't change either way. The presenter's demo step fails in front of the client. | Start unfiltered (F2) and make the step produce a visible change: the rows collapse to the price rows and the count updates. Have the line say what to point at. |
| F4 | P1 | 1 Visibility | Review buttons :165–168 | Review, the action on four of five rows, does nothing. It is the natural click after "Here a person decides whether a price difference is acceptable". | Open a review drawer showing invoice against PO, the reason, the agent's suggestion, and Accept and Overrule. The drawer pattern already exists (`#new-rule`). |
| F5 | P1 | 1 Visibility | Approve :164 | The toast says "INV-20931 was released for payment", but the row stays in Open with its Approve button. The tab, sidebar and KPI counts stay at 128 and €418k, and the Resolved tab never lists it. The feedback contradicts the state. | On approve, fade the row out, decrement every count (128 to 127), cut Value at risk by €48k, and add "Approved by you · now" to Resolved. |
| F6 | P1 | 5 Error prevention | Approve :164 | One click releases a €48,210 invoice charging +6.2 %, three times the 2 % tolerance the New rule drawer proposes, with no confirmation and no undo. Only this row says Approve and the others say Review, with no visible reason. A finance audience reads this as weak controls, and later prototypes will copy the pattern. | Use Review on every row and approve inside the review panel, next to the evidence. Ask for confirmation above tolerance, then offer an Undo toast (F13). |
| F7 | P1 | 8 Aesthetic | Reason and owner cells :164–168; `src/css/components/content.css:343` (`.vc-tag--sm`, 11 px), `:459` (`.vc-avatar--xs`, 8.6 px initials) | The reason, which is the point of each row, is the smallest text on screen (11 px). Owner initials are 8.6 px. Column heads, row buttons, delta pills, "Showing 1–5 of 128" and the How it works button are 12 px. Projected at 1280×720, none of it can be read from the back of the room. | Use the default tag size (at least 13–14 px) in the Reason column and show owner names. Give prototypes a room scale (for example `data-vc-scale="room"`) that raises the base and meta sizes. |
| F8 | P2 | 6 Recognition | Guide :239–298, chapter 2 lead :259 | The guide explains a screen it covers. Chapter 2 says "The three figures at the top say how this morning went" while those figures sit blurred behind the modal, so the guide restates them in a table and viewers must map it onto the screen from memory. | Point at the live screen. On wide screens, dock the guide as a side panel and spotlight the element each chapter covers (the KPI row, the Reason column, New rule). At minimum, add a `figure` of the region; `overlays.css:253` already styles one. |
| F9 | P2 | 4 Consistency | Guide chapter 3 :270–280 vs table :164–168 and chips :142–144 | The guide says "Three reasons send an invoice to a person". The Reason column shows five labels: "Price +6.2 %", "Quantity 480/500", "PO suggested", "Missing PO" and "Duplicate?". "Duplicate?" is explained nowhere and has no chip. | Make them agree: drop Duplicate from the sample, or document it as a fourth reason with its own chip, worded as a reason ("Possible duplicate") rather than a question. |
| F10 | P2 | 4 Consistency | :166 | "PO suggested" sits in the Reason column, but it is the agent's proposed fix, not why the invoice stopped. It blurs the problem with the agent's answer, which is the very distinction an agentic-AI demo must show. | Give each row two separate elements: "Why it stopped" (a neutral or warning tag) and "Agent suggests" (lilac, with the sparkle). |
| F11 | P2 | 1 Visibility | Create rule :233; talk-track step 4 :289 | The talk track's longest step (2 min) ends with the drawer closing and a toast, "It applies from the next agent run", that fades after 5 s. Nothing on the page changes. The agent learning is claimed, not shown, so the demo's end falls flat. | After Create rule, show the effect: "This rule would have settled 23 of today's price exceptions", with those rows marked lilac and Auto-resolved previewing 72.8 % to 77.7 %. |
| F12 | P2 | 9 Error recovery | Name field :217, submit :233 | Create rule with an empty Name closes the drawer and reports "Rule created". The field has no `required` and there is no inline error. | Add `required` and an inline field error ("Name the rule, e.g. Freight within 2 %"). Keep the drawer open until the form is valid. |
| F13 | P2 | 3 Control | `Vici.toast`, `src/js/vici.js:132–201` | Toasts can't carry an action, so no consequential step in any prototype (approve, create, send) can offer Undo. | Add `action: { label, onClick }`. Keep a toast with an action open until it is used or closed, or for at least 10 s. |
| F14 | P2 | 6 Recognition | Guide chapter 4 :282–291; `src/js/vici.js:1115–1133` | The talk track exists only inside the modal. While presenting, a partner must remember four steps and their lines, or reopen the guide over the screen in front of the client. `?guide=present` exists, but nothing in the UI reveals it. | Add a presenter mode: a small non-modal step card ("Step 2 of 4", the line, what to click) docked in a corner, toggled by a key or by `?present`. Link to it from the "How to present" chapter. |
| F15 | P2 | 7 Flexibility | `src/js/vici.js:1087–1090` | After Next, focus jumps to the chapter heading, so a second Enter does nothing and it takes two Tabs to get back to Next. → / ← / PageDown / PageUp, which presentation clickers send, do nothing. | Keep focus on Next when Next was used, and move it to the heading only after a rail click. Handle → and PageDown (forward) and ← and PageUp (back) while the guide is open. |
| F16 | P2 | 8 Aesthetic | Guide chapters :245–281 (repeated sentence at :259 and :272) | Chapters 1–3 share one template: heading, lead, bordered table. The same numbers recur (128, 342, 72.8 %), and "The agent compares each invoice with its purchase order" appears in both chapter 2 and chapter 3. The guide reads like a spec sheet, and the energy drops after chapter 1. | One idea per chapter, each in its own form. Use a three-step flow for how it works (invoice and PO, then match or person). Show the reasons as tags styled exactly as on screen. Repeat no sentence and no number. |
| F17 | P2 | 3 Control | Banner :106–110; talk-track step 2 :287 | The agent-run banner can be dismissed and stays gone until reload, yet step 2 is "Read the lilac banner". One stray click while preparing breaks the script. | Make the run summary part of the page header and not dismissible, or let it collapse to a one-line chip that expands again. |
| F18 | P2 | 4 Consistency | :108, :287; dark theme | The banner says "Suggestions are marked in lilac". The talk track says "Lilac marks what the agent did: it matched 342 invoices". In the dark theme the "lilac" banner is dark violet (rgb 53 33 63). Lilac's meaning shifts, and the script leans on a colour name, which colour-blind presenters can't rely on. | Settle on one rule: lilac plus sparkle means the agent's work and suggestions. In the script, point at elements by name ("the agent's summary", "the sparkle tag"). |
| F19 | P2 | 2 Match | KPI :125–127; guide :278 | In finance, "Value at risk" is a statistical risk measure. Here it means "the amount on the open invoices", and a finance client will misread it. | Call it "Amount on hold" or "Open amount". |
| F20 | P2 | 2 Match | KPI row :112–131 | All three KPIs describe the queue: a count, a share and an amount. None states the value the agent creates, such as hours saved, time from receipt to decision or euros paid on time. A partner asked "what does this save us?" has nothing to point at. | Replace one KPI with a value KPI (for example "Hours saved this morning", marked as an estimate in a simulation) and explain it in the talk track. |
| F21 | P2 | 8 Aesthetic | Banner and KPI row :106–131 | At 1280×720 the first view ends at the table's column heads and a sliver of the first row. At 150 % zoom, which a presenter uses for the room, the table is entirely off screen. | Compress the top: fold the run summary into the title area and make the KPIs a compact strip without sparklines (or with 32 px ones), so five rows show at 720p. |
| F22 | P2 | 8 Aesthetic | :112; `src/css/layout.css:55` | `.vc-grid` uses `auto-fill`. At 1920×1080 the three KPI cards fill half the row and leave about 810 px empty on the right, which looks unfinished on a 1080p projector. | Use `vc-grid--3` (or `auto-fit`) for KPI rows, or make `auto-fit` the `.vc-grid` default. |
| F23 | P2 | 4 Consistency | Header nav :31–36; sidebar :71–80 | The header nav repeats the sidebar's Workspace group, and both mark Exceptions as current. That makes 11 links for 7 destinations and 4 extra tab stops. Without the skip link it takes 31 Tab presses to reach the first row action. | Keep one navigation. For app prototypes, keep the sidebar and leave the header to the brand, SIMULATION, How it works and theme. |
| F24 | P2 | 1 Visibility | Nav links :32–35 and :75–86; breadcrumb :96 | All nine nav links and the breadcrumb's "Workspace" use `href="#"`. A click does nothing except add "#" to the URL, so "show me Suppliers" stalls the meeting. | Remove destinations the prototype doesn't have, or render them `aria-disabled` with a "Not part of this prototype" tooltip. |
| F25 | P2 | 1 Visibility | Search :146–149 | "Search invoices" accepts input, filters nothing and has no "no results" state. | Wire it to the same row filter as F2 and add an empty-result row ("No invoice matches 'xyz' · Clear search"), or remove it from the sample. |
| F26 | P2 | 8 Aesthetic | Bell :43–49 | The bell does nothing, yet its red hexagonal "3" is the strongest colour accent in the header and pulls the eye to nothing. | Remove it from the starter, or let it carry the agent's run messages ("Agent run finished · 06:00"). |
| F27 | P2 | 6 Recognition | Table :151–171, below about 730 px | At 375 px the table is 697 px wide in a 341 px box. Reason, Owner and the action sit off screen with no scroll cue, so a phone viewer sees invoices without the reason or the next step. | Below about 600 px, render rows as cards: invoice and amount on line 1, reason tag and action on line 2. Alternatively, pin Reason beside Invoice. |
| F28 | P2 | 8 Aesthetic | Guide chapter 2 table :260–268 at 375 px | The "This morning" column is clipped ("72.", "€ 4"), so on a phone you can't read the very figures the chapter is about. | On small screens, stack each row: figure name and value on one line, the definition below. |
| F29 | P2 | 8 Aesthetic | `src/css/components/overlays.css:210`, `:313–332` | At 150 % zoom on a 1280×720 screen, the fixed `min(85vh, 46rem)` height leaves 218 of 352 px for the chapter, so chapter 2's table rows are hidden under the footer with no scroll cue. Below 900 px the rail also hides the chapter names. | At small heights let the guide take the full viewport (`max-height: 100dvh`), add a scroll shadow, and keep the current chapter's name visible. |
| F30 | P2 | 5 Error prevention | Inline script :11; `<style>` :13–22; `onclick` :164, :233; `style=` at :106, :112, :140, :146, :172, :209 and the generated sparklines; `src/docs/pages/start/starters.html:55` | Under the policy the blank starter carries (`script-src 'self'; style-src 'self'`):<ul><li>the app shell collapses: the sidebar stacks full width above the content, which loses its padding</li><li>the Approve and Create rule toasts silently don't fire</li><li>the theme pre-load is blocked</li></ul>The starters page understates this as "a few inline style attributes for page-specific spacing". | Move the shell CSS into a file, or into Vici as a documented app layout. Replace `onclick` with a data attribute or a script file. Correct the docs sentence. |
| F31 | P3 | 4 Consistency | Header button :38; chapter 2 :257–258 | "How it works" names both the whole guide (the header button) and chapter 2, and chapter 2 is about the three figures, not how it works. | Rename chapter 2 "The three figures". Let the flow from F16 carry "How it works". |
| F32 | P3 | 4 Consistency | :166, :190, :51–55 | The avatar menu signs the viewer in as Victor Pflüger (VP), and VP owns INV-20907, yet "Assigned to me" says "Nothing assigned to you". | List INV-20907 under Assigned to me with a badge of 1, or change the owner. |
| F33 | P3 | 4 Consistency | `src/css/components/navigation.css:25`; shell :15 | The header content is capped at 1400 px plus gutters while the shell is full-bleed. At 1920 the logo starts at x≈260 above a sidebar at x=0, and the header actions end about 230 px short of the content's right edge. | Set `--vc-header-max: none` for app layouts so header and content share edges. |
| F34 | P3 | 1 Visibility | Pagination :172–185 | Pagination promises 26 pages, but 2, 3, 26 and Next go nowhere. | Replace it in the sample with "5 of 128 · Show all", or wire it to swap row sets. |
| F35 | P3 | 1 Visibility | Export :101 | Export does nothing. | Remove it, or answer with "Export isn't part of this prototype". |
| F36 | P3 | 8 Aesthetic | Account menu :50–60 | Profile, Settings and Sign out are dead, and the menu casts every viewer as "Victor Pflüger", blurring the builder (byline) with the user persona. | Remove it, or give the persona a neutral name distinct from the builder. |
| F37 | P3 | 4 Consistency | Admin group :81–88; :20 | Data sources, Access and Settings are dead. Below 900 px they vanish, because the menu lists only the four header links, so the information architecture differs by device. | Remove Admin from the starter, or include it in the mobile menu. |
| F38 | P3 | 8 Aesthetic | Breadcrumb :95–97 | A one-level breadcrumb repeats the sidebar and the H1. | Drop it on top-level pages. |
| F39 | P3 | 8 Aesthetic | KPI row :112–131 at 375 px | Three full-width cards with large sparklines push the first invoice down to about y = 1370 px, 1.7 screens down. | On phones, show a three-up strip of numbers without sparklines. |
| F40 | P3 | 6 Recognition | `src/css/components/overlays.css:325–332` | Below 900 px (tablets, phones, zoomed laptops) the rail shows numbers only; the chapter names are visually hidden. | Show the current chapter's name next to the numbers. |
| F41 | P3 | 8 Aesthetic | `src/css/components/overlays.css:210` | The fixed height leaves the lower third or more of chapters 1–3 empty at both 1280×720 and 1920×1080. | Size the guide to its content with a minimum height, or use the space for the screen pointer from F8. |
| F42 | P3 | 1 Visibility | `src/js/vici.js:1068–1072`; `src/css/components/navigation.css:531–570` | Visited chapters look the same as unvisited ones. The stepper has a `vc-step--done` state, but the guide never sets it. | Set `vc-step--done` on every chapter before the current one. |
| F43 | P3 | 2 Match | Talk-track step 1 :286 | "Open the exception list" isn't an action, because the list is already open. | Make it a pointing instruction: "Point at Open exceptions: 128 of 470 were left for a person." |
| F44 | P3 | 10 Help | Guide chapter 4 :282–291 | The auto-opened guide walks every viewer, clients included, into "Show it in five minutes", a pitch script addressed to someone else. | Mark the chapter "For presenters" in the rail. End the viewer's path at chapter 3 with Start, and let presenters reach chapter 4 through the rail or `?guide=present`. |
| F45 | P3 | 4 Consistency | :108, :120, :164, :259, :264, :289 | One concept has five verbs: matched, resolved, auto-resolved, settled, released. The queue has three names: "left for review", "left for a person" and "exceptions". | Use one verb for the agent ("matched") and one noun for the queue everywhere, the toasts included. |
| F46 | P3 | 2 Match | KPI delta :116; guide :276 | The guide defines Open exceptions as the 128 invoices the agent left this morning, but the card says "+23 since Monday", which implies a backlog. | Pick one meaning: "Left for a person today" with a day-on-day delta, or "Open backlog" with this morning's 128 shown separately. |
| F47 | P3 | 1 Visibility | Resolved tab :137, list :195–198 | The tab has no count and lists two items while the banner claims 342 resolved this morning, and an approved invoice never appears in it. | Add a badge (342), group the agent's matches behind "Show", and append human approvals. |
| F48 | P3 | 6 Recognition | Owner avatars :164–168 | Owners appear as bare initials (AK, JS, MR, LB) with no name or tooltip. | Show the name beside the avatar, or add a tooltip. |
| F49 | P3 | 8 Aesthetic | Sparklines :117, :123, :129 | Three unrelated KPIs get three categorical colours (merlot, teal, amber) that mean nothing, and no sparkline gives its time range. The colours pull attention without saying anything. | Use one neutral series colour (the delta pill already carries good or bad) and label the range ("14 days"). |
| F50 | P3 | 2 Match | Tolerance output :221 | The slider's value reads "2", with no unit. | Output "2 %". |
| F51 | P3 | 2 Match | Switch :229 | "Let the agent suggest exceptions" is ambiguous: does the agent flag invoices, or propose fixes for them? | "Let the agent propose a fix when an invoice is outside this tolerance." |
| F52 | P3 | 7 Flexibility | New rule drawer :208–217 | Opening the drawer puts focus on the close button, not the Name field. | Add `autofocus` to `#rule-name`. |
| F53 | P3 | 8 Aesthetic | `src/css/components/navigation.css:18–26` (header inner) at 600–1000 px | At 150 % zoom (853 px) the header wraps into two rows (140 px), with the actions stranded at the right of row two and no menu toggle. | Collapse the nav into the menu toggle below about 1000 px, or keep the actions on row one. |
| F54 | P3 | 7 Flexibility | Table :152 | An exception queue has no multi-select or bulk action, although Vici already has `table[data-vc-select]` (`src/js/vici.js:548`). | Show row selection with "Assign" and "Accept agent suggestions" for the selected rows. |
| F55 | P3 | 4 Consistency | Deltas :116, :122, :128 | The modifier `vc-stat__delta--down` marks a rising, bad number (arrow up), and `--up` marks a falling, good one (arrow down). The names encode good or bad, not direction, so a cold-start agent copying the starter will mark falling numbers `--down`. | Name the modifiers by meaning in 2.0 (`--good` and `--bad`). The rename breaks existing pages, so it belongs in the major version. |
| F56 | P3 | Brand commitment | Byline :201–203; guide :239–298 | The guide, the first and often the only surface a viewer reads closely, carries no builder credit, and the byline sits below the fold at both 1280×720 and 1920×1080. | Put "Built by" in the guide footer, left of the count, or in the header's right cluster, and keep the page byline. |

Counts: P0 0 · P1 7 · P2 23 · P3 26.

## Persona red flags

**Jordan, first-time viewer who reads everything**

- Guide chapter 2 refers to "the three figures at the top", which are blurred behind the dialog (F8).
- Chapter 3 promises three reasons, but the table shows "Duplicate?" and "PO suggested" (F9, F10).
- The "Price mismatch" chip looks on while Quantity, Missing PO and Duplicate? rows are listed (F2).
- Clicking "Review" does nothing; clicking "Suppliers" does nothing except add "#" to the URL (F4, F24).
- "+4.1 pts", "Value at risk", "PO" and the initials AK, JS, MR and LB are unexplained on the screen (F19, F48).
- "Assigned to me" says nothing is assigned, although VP, the signed-in user, owns INV-20907 (F32).

**Sam, keyboard and screen-reader user**

- In the guide, Enter on Next moves focus to the heading, a second Enter does nothing, and it takes two Tabs to get back to Next (F15).
- The chips announce "pressed" for a filter that isn't applied (F2).
- The Approve toast (`role="status"`) announces "released for payment" while the row stays in Open (F5).
- Reason tags at 11 px and owner initials at 8.6 px are too small for low-vision users even at AA contrast (F7).
- The script and the banner rely on a colour name, "lilac" (F18).
- It takes 31 Tab presses to reach the first row action without the skip link, four of them through the duplicated header nav (F23).

**Casey, phone user with one hand free**

- At 375 px the table hides Reason, Owner and the action off screen with no cue (F27).
- The first invoice sits at about 1370 px, behind the banner and three tall KPI cards (F39).
- In guide chapter 2 the values are clipped ("72.", "€ 4"), and the rail shows numbers only (F28, F40).
- Row buttons are 32 px tall, the banner's dismiss is 32×28 and the sort buttons are 24 px tall, all under 44 px.
- The Admin links can't be reached on a phone (F37).

**Presenting partner, a project persona from PRODUCT.md.** Presents Victor's prototype to a client from a laptop mirrored to a projector, has read the guide once, uses a keyboard or clicker and zooms for the room.

- The talk track lives only in the modal, and `?guide=present` is invisible (F14).
- The clicker can't step through the guide (F15).
- Step 2, "Read the lilac banner": the banner can be dismissed and won't come back, and in the dark theme it isn't lilac (F17, F18).
- Step 3, "Filter by Price mismatch", un-filters the list (F3).
- Step 4, "Open New rule", ends with a toast and nothing else (F11).
- Off-script clicks all do nothing: Review, Suppliers, the bell, Export, page 2 (F4, F24, F26, F35, F34).
- Zooming to 150 % pushes the table out of the first view and clips the guide chapter (F21, F29).
- There is no reset. Approvals, dismissals and chip states persist until reload, and a reload doesn't reopen the guide.

**Client watching once on a projector, a project persona from PRODUCT.md.** Sits 4–8 m from a 1280×720 or 1920×1080 projection, has no accounts-payable or AI background, and judges seriousness from details.

- Reason tags (11 px) and owner initials (8.6 px) can't be read (F7).
- At 720p the opening view shows no invoice rows (F21). At 1080p the KPI row is half empty and the header doesn't line up with the content (F22, F33).
- The agent's result is a 14 px banner sentence, and three equal KPI cards in three sparkline colours offer no lead figure (F49).
- One click approves a €48,210 invoice at +6.2 %, which invites "where is the control?" (F6).
- The guide that opened from the link ends with a script for pitching to them (F44).
- They never see who built it: the guide has no credit and the byline is below the fold (F56).

## Provocative questions

1. If the agent is the product, why does the screen show only what the agent failed to do? What if every row were an agent decision (what it compared, what it suggests, how sure it is) and the person's job were to accept or overrule it?
2. Why is the guide a curtain over the prototype instead of a tour of it? If each chapter lit up the part of the live screen it describes, and "How to present" stayed docked as presenter notes, would you still need a modal?
3. Is Atlas designed for a desk or for a room? A five-minute meeting needs one figure readable from six metres and a visible before-and-after at the end. A desk needs pagination, admin and notifications. Which one is this starter for?

---

Evidence: screenshots in `/tmp/critique/starters-app-html/A-*.png`, covering the guide's four chapters and the closed page in both themes at three sizes, keyboard focus, account menu, tabs, Approve toast, New rule, the phone menu, 150 % zoom and the strict policy. Behaviour was checked with Playwright: chips, search, sort, Approve, Review, Export, pagination, nav, bell, tabs, banner dismissal, New rule with an empty name, guide keys and focus, and the strict policy.


---

# Assessment B: starters/app.html (detector and browser evidence)

## What was scanned

| Pass | Target | Output | Exit |
|---|---|---|---|
| CLI (static file) | `/home/claude/vicidesign/starters/app.html` | `B-detect.json` (27 findings) | 2 (findings) |
| URL, 1280x800 | `http://127.0.0.1:8765/starters/app.html` | `B-detect-1280.json` (11) | 2 |
| URL, 390x844 | same URL | `B-detect-390.json` (6) | 2 |
| Browser overlay, 1280x800 | same URL + `http://localhost:8400/detect.js` | `B-overlay-console.json`, `B-overlay.png`, `B-overlay-full.png` | ok |
| Supplementary overlay | same page with the guide dialog closed first; the same detect.js bytes injected from a local copy, because the live server had already stopped | `B-overlay-dialog-closed.png`, `B-overlay-dialog-closed-console.json` | ok |
| Verification (mine) | DOM measurements at 1280 and 390 + close-ups | `B-verify.json`, `B-verify-*.png` | ok |

- Engine: impeccable 4.13.1 with defaults (no project config, no DESIGN.md, no inline ignores).
- Overlay run: Playwright 1.63 Chromium, new page at 1280x800. Preflight passed (title set, read back and restored; inline `<script>` ran). detect.js was injected, followed by a 3 s wait. No page errors, no failed requests.
- **Context:** the "How the prototype works" guide (`dialog#guide`) opens automatically on load. Every scan therefore ran with the modal open over the dashboard. In `B-overlay.png` the overlay outlines and page bar sit under the modal backdrop; `B-overlay-dialog-closed.png` shows them on the dashboard.

## Counts by rule (antipattern id)

| Rule | Sev. | CLI | URL 1280 | URL 390 | Overlay | Locations |
|---|---|---|---|---|---|---|
| undersized-ui-text | warning | 0 | 5 | 0 (see note) | 5 | app.html:164-168, `span.vc-avatar--xs` "AK", "JS", "VP", "MR", "LB" at 8.64px. CSS: vici.css:3255 `font-size: calc(var(--_h) * 0.36)` with vici.css:3268 `--xs { --_h: 1.5rem }` |
| tight-leading | warning | 4 | 1 | 1 | 1 | app.html:259, 271, 284, 296 (`p.vc-guide__lead`; only :259 is visible). CSS: vici.css:5038 `line-height: var(--vc-leading-snug)` = 1.22 (vici.css:227) |
| low-contrast | warning | 5 | 2 | 2 | 2 | CLI: app.html:30 (SIMULATION tag), :116 (stat delta down), :122 (stat delta up), :165 (warning tag), :166 (feature tag), all reported "on #250010". URL/overlay: header `span.vc-badge--danger` "3" (app.html:48) "#ffffff on #fbf7f5 1.1:1"; guide step markers 2-4 "#5b4b4e on #8e7f80 2.1:1" (built at runtime by vici.js from the `data-vc-nav` chapters; CSS vici.css:4114-4143) |
| cramped-padding | warning | 5 | 0 | 0 | 0 | app.html:151, 260, 272, 285 (`.vc-table-wrap`), :220 (`dialog#new-rule`) |
| side-tab | warning | 2 | 0 | 0 | 0 | app.html:220 ("border-left: 1px + border-radius: 16px", the `#new-rule` drawer); line 0 (vici.css:2220-2225, invalid-field stripe) |
| organic-clip-path | warning | 7 | 1 | 1 | 1 | CLI: line 0 (vici.css:1377, 1395, 1439, 1445, 2445, 2456, 2615, 2621). URL: body-level; the rendered elements are the two `.vc-radio > input` hexagons in the closed drawer (app.html:238-239; vici.css:2445/2456) |
| overused-font | warning | 1 | 1 (Inter, 89%) | 1 | 1 | line 0 / body. vici.css:206 |
| cream-palette | warning | 1 | 1 | 1 | 1 | line 0 / body. `#fbf7f5` (vici.css:179/303) |
| monotonous-spacing | warning | 1 ("~4px used 16/24 (67%)") | 0 | 0 | 0 | line 0 |
| repeating-stripes-gradient | advisory | 1 | 0 | 0 | 0 | line 0. vici.css:1467, 4626 |

Totals: CLI 27, URL 1280 11, URL 390 6, overlay 11 finding lines on 9 elements. With the dialog closed: 9 lines on 7 elements, because the step-marker and lead findings belong to the dialog.

Note on 390: the avatars are still 8.64px at 390 (measured), but they sit at x=542 inside the horizontally scrolling table, beyond the 390px viewport. The mobile scan apparently does not reach them. This is a coverage gap, not a fix.

## Browser console (overlay, 1280x800, dialog open)

- Header: `[impeccable] 9 anti-patterns found` (9 elements, 11 lines).
- Lines:
  - low-contrast "1.1:1 (need 4.5:1), text #ffffff on #fbf7f5" (`header … span.vc-badge.vc-badge--danger` "3")
  - undersized-ui-text x5 "8.64px functional text "AK"/"JS"/"VP"/"MR"/"LB" (below 11px floor)"
  - low-contrast "2.1:1, text #5b4b4e on #8e7f80 (and 2 more)" (`span.vc-step__marker` "2")
  - tight-leading "line-height 1.22x (need >=1.3)" (`dialog#guide … p.vc-guide__lead`)
  - overused-font "inter (89% of text)"
  - cream-palette "rgb(251, 247, 245)"
  - organic-clip-path "clip-path: polygon() with 22 vertices approximating an organic contour" (body)
- Same set as the 1280 URL scan. No other impeccable messages.

## Verification in context

### Verified (true positives)
- **undersized-ui-text x5**: the owner initials are 8.64px semibold inside 28x24 hexagon avatars (`B-verify-table-avatars.png`, `B-overlay-dialog-closed.png`). The markup has no name, `title` or `aria-label` (`<span class="vc-avatar vc-avatar--xs …">AK</span>`), so these initials are the only owner information in the column, and a screen reader hears only "AK". Contrast is fine (about 13:1); the size is the problem, well below 11px.
- **tight-leading**: the lead is 18px with a 21.96px line height (1.22) and wraps to 3 lines in the guide's first chapter (`B-verify-guide-lead.png`). All four chapter leads share the rule. The CLI's four lines and the URL's one visible instance are the same issue.

### Accurate detection, design judgment
- **overused-font**: Inter is `--vc-font-text` (89% of this app's text), paired with Bricolage Grotesque headings. This is a brand decision.
- **cream-palette**: `#fbf7f5` page background (`--vc-bg`). Correct detection; the judgment is the design owner's.

### Likely false positives
- **low-contrast, danger badge (URL/overlay)**: the white "3" sits on the badge's `::after` hexagon fill `#954238`, which gives **6.74:1**. The detector took the `::before` separation ring (`#fbf7f5`, z-index -2) or the page as the background. It is clearly legible (`B-verify-header-badge.png`).
- **low-contrast, step markers 2-4 (URL/overlay)**: `#8e7f80` is an `evenodd` hexagon outline ring with a hollow middle. The digits sit on the rail background `#f3ebe7`, which gives **6.97:1** (`B-verify-step-markers.png`).
- **low-contrast x5 (CLI only)**: each element draws its pastel hexagon capsule on `::before` (z-index -1). Measured against those backgrounds:

  | Line | Element | Colours | Contrast |
  |---|---|---|---|
  | :30 | SIMULATION tag | `#453438` on `#f3ebe7` | 9.91:1 |
  | :116 | delta "+23 since Monday" | `#6f2e28` on `#ffe8e3` | 8.54:1 |
  | :122 | delta "+4.1 pts" | `#275033` on `#e4f2e5` | 7.95:1 |
  | :165 | warning tag | `#5c4000` on `#f5eed9` | 8.28:1 |
  | :166 | feature tag | `#523966` on `#f2e9fd` | 8.36:1 |

  The danger tags in the table (`#6f2e28` on `#ffe8e3`) are 8.54:1. The CLI used `#250010`, the text colour, as the background. The layout-aware scans do not report any of these (`B-verify-stat.png`, `B-verify-simulation-tag.png`).
- **cramped-padding x5 (CLI only)**:
  - :151 and :260: the cells inset the text 10-17px from the wrapper border.
  - :272 and :285: the same component in hidden chapters.
  - :220 (`#new-rule` drawer, opened for the check, `B-verify-drawer.png`): header, body and footer are padded 20-24px, and the text sits 25px from the left border and 23px from the top.
- **side-tab at :220 (CLI only)**: `#new-rule` is a right-anchored drawer (`vc-dialog--drawer`). It has `border: 0 0 0 1px` in neutral `#e7ddda` on its only exposed edge, and 16px radius on the left corners. That is the panel's edge, not an accent bar.
- **side-tab, line 0 (CLI only)**: the invalid-field error cue (vici.css:2220). No `aria-invalid="true"` element on this page.
- **organic-clip-path (CLI x7, URL x1)**: the only rendered polygons with 22 vertices are the two drawer radios: a hexagon ring plus a hexagon dot, drawn with `evenodd`, inside the closed `#new-rule` drawer. They are straight-edged hexagons, which the rule's own text exempts ("keep clip-path for … hexagons").
- **monotonous-spacing (CLI only)**: "16/24" exactly matches vici.css's 24 literal px spacing values outside `var()`/`calc()`/`clamp()`, 16 of them 2-6px. The token scale is not counted. Rendered page: 565 spacing values, 18 distinct, ~4px bucket 19% at 1280 (21% at 390).
- **repeating-stripes-gradient (advisory, CLI only)**: the indeterminate-progress state, not decoration. 0 such elements on this page.

## Skipped, failed, side effects
- No step failed. All scans completed with exit 2, and the overlay preflight and injection worked.
- The auto-opening guide modal means the at-rest scans mix dialog findings with dashboard findings. The supplementary closed-dialog overlay separates them.
- The detector does not judge layout, hierarchy or flow. In particular it does not assess whether the modal should open on first load. These findings are not a full verdict on the page.
- Side effect (same for all four targets): the live server created the empty folders `/home/claude/vicidesign/.impeccable/live/{sessions,annotations}`, which were not removed by `stop --keep-inject` and not deleted by me. No HTML was modified.
- Source stability: this page and `dist/vici.css`/`vici.js` were last modified at 12:19:01, before my first scan (12:44). Other repo changes during the session (`PRODUCT.md`, `REWORK.md`, `rework/`, `.impeccable/questions/`) came from other sessions.
