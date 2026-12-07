Method: Assessment A, sub-agent, Phase 7 (7 December 2026)

# Critique: app starter (Freight audit), starters/app.html, Operate mode

Inspected with Playwright (Chromium, file://) at 1280x720, 1920x1080 and 375x812, light and dark; guide walked by mouse and keyboard (also ?guide=present); chips, tabs (arrow keys), Review drawer, row Approve, Dispute, Leave them, Undo chain, key-figure buttons, empty To decide list, theme toggle and reload all exercised. Evidence: /tmp/p7-app-a/*.png and the scripts beside them. The detector was not run.

## Design specificity verdict

**Authored, not interchangeable.** This screen could only be Vici's: one serif claim with its figure under the rose highlighter, three key figures in serif numerals, two numbered exhibits with source lines, a grey bar chart with one merlot point bar, a merlot band carrying the run's three steps as a tracker with the rose marker, a blush "Your turn" bar with the single filled action, and a byline in the foot. It refuses the SaaS AI look (no dark sidebar, no violet sparkle, no glass cards); even the AI's reason sits in a quiet callout. The "consulting exhibit" idea comes through on a projector-size screen. The specificity drops after the first decision: the interaction layer (tabs with count badges, a chip filter, a drawer, a table of Review/Approve rows) is generic admin-table UI. It works, but none of it carries the Exhibit idea. After a decision the claim and Exhibit 3.1 do not react (only the key figures get the highlighter). At 1920 a large blank band between the claim and the figures, plus the empty space under Exhibit 3.1, makes it read as a page that is not finished.

## Nielsen heuristics

| # | Heuristic | Score | Key issue | Next point from |
|---|-----------|-------|-----------|-----------------|
| 1 | Visibility of system status | 3 | Key figures redraw under the highlighter and the ask reports each decision, but a bar decision taken while a chip filter is on moves rows nobody can see, and the guide's "Now" column stays at the starting values | F1, F6, F9 -> 4 |
| 2 | Match between system and real world | 2 | "Money recovered" counts disputes a person approved, not money back. "Approve" beside an invoice reads as "approve for payment" in accounts payable | F2, F3 -> 3 |
| 3 | User control and freedom | 3 | Multi-level Undo, Esc and Close everywhere; but no way to set aside or withdraw one flag (Undo only works last-in, first-out) | F7, F8 -> 4 |
| 4 | Consistency and standards | 2 | One action, four names (Dispute / Approve / Approve the dispute / Disputed / recovered); "Leave them" records a decision yet leaves the rows in To decide; the guide says "three figures follow every decision" while one never moves | F3, F5, F10 -> 3 |
| 5 | Error prevention | 2 | The bar's bulk Dispute ignores the active filter and sweeps in a Medium flag whose own reason doubts it, with no review step | F6, F11, F20 -> 3 |
| 6 | Recognition rather than recall | 3 | Labels everywhere. On a phone the "How sure" column is hidden and the guide's rail drops to bare numbers | F14, F17 -> 4 |
| 7 | Flexibility and efficiency | 2 | A bulk bar action, chips, tabs with arrow keys and counts that open their tab are good. The guide won't advance on Enter, Space after the first press, arrows or PageDown (presentation clickers). No shortcuts for Approve or Review | F12, F18 -> 3 |
| 8 | Aesthetic and minimalist design | 3 | Disciplined and quiet. But at 1280x720 Exhibit 3.2 shows about 2.5 rows in an inner scroll region, and at 1920 there is dead space | F13, F15, F21, F16 -> 4 |
| 9 | Recognise, diagnose, recover from errors | 2 | Few error paths exist, but the end states say nothing: an empty To decide shows bare column headings, and after a bar decision the bar goes dead with only Undo | F4, F7 -> 3 |
| 10 | Help and documentation | 3 | A strong guide with a presenting script and a "How it works" button always in the band, but its figures go stale and "How sure" has no explanation on the screen | F1, F19 -> 4 |
| **Total** | | **25/40** | **Acceptable** (upper edge; the visuals are Good, the decision model drags it down) | |

## Cognitive load

Checklist:
- [x] Single focus: the claim and the decision bar dominate.
- [x] Chunking: three key figures, four bars, four chips, two tabs.
- [x] Grouping: the exhibits, the figures and the bar are clearly bounded.
- [x] Visual hierarchy: claim, then figures, then exhibits, then the one filled button.
- [ ] One thing at a time: **fails.** Two decision systems run at once: the bar's bulk "Dispute €21,300 / Leave them" and the per-row Review/Approve, with the chip filter and tabs on top. They interact in ways the screen does not show (F6, F5).
- [ ] Minimal choices: **fails.** The table offers 20 visible actions (Review and Approve on each of 10 rows) plus four chips, two tabs and two bar buttons.
- [x] Working memory: the Review drawer repeats the row's facts; the ask restates the last decision.
- [ ] Progressive disclosure: **partial fail.** All 10 flags with both actions are shown at once instead of the 5 fuel flags the claim is about. "How sure" is hidden on phones but shown on desktop (F14).

**3 failures: moderate load.**

Decision points with more than 4 options:
- Exhibit 3.2's To decide table: 20 row actions (10 x Review/Approve). This is the main overload.
- The Exhibit 3.2 control strip: 4 chips + 2 tabs = 6 controls stacked above the table, before any row.
- The header on a phone: How it works, theme, and a sideways-scrolling stepper cut mid-word.
- The guide, at 4 chapters, and the bar, at 2 + Undo, are within limits.

## Emotional journey

- **Arrival (guide):** confident and calm. The merlot header, "Finds €48,200 billed beyond the contracts" and the tidy rail feel professional. A presenter reaching "How to present" feels looked after: four steps, timed, with words to say.
- **First screen:** a strong moment. The claim reads across a room; the fuel bar matches the highlighted figure. Trust is high, helped by SIMULATION in the band and the "no model is called" foot line.
- **Exploring flags:** mild friction. Ten rows of equal weight, with a ghost "Review" that looks like a label. At 720 px high only about 2.5 rows show inside an inner scroll area.
- **The decision:** satisfying. "Dispute €21,300" moves Money recovered to €33,700 with the highlighter drawn across it, the peak the presenting script is built around.
- **After the decision:** a let-down. The bar empties to a lone Undo, five flags still wait with no ask, and a sharp partner or CFO in the room can catch "Money recovered" being €33,700 when nothing has been recovered. Approving everything ends on a table of headings and no rows. The ending is the weakest part of the run.

## Strengths

1. **The first viewport is a real exhibit.** One claim with its figure marked, three key figures, Exhibit 3.1 whose point bar is the claimed figure, and sources under both exhibits. On a projector it reads from the back of the room (1280x720 and 1920x1080, light and dark).
2. **Decisions are safe and legible.** Nothing is sent ("Nothing is sent." after every decision). Undo is multi-level and returns focus sensibly. Focus moves to the next flag after an approval. Key figures redraw under the highlighter, and the ask is a polite live region.
3. **The guide is presenter-grade.** The chapters are What it does / How it works / What is real / How to present. The presenting path has timed steps and quoted lines that match the screen ("Money recovered goes to €33,700" holds even if the presenter approved Hamburg to Munich in the drawer first). ?guide=present opens on that chapter. Focus returns to the opener on Esc.

## Findings

| ID | P | Heuristic | Where | What | Fix |
|----|---|-----------|-------|------|-----|
| F1 | P1 | H1 Visibility / H10 Help | Guide, "How it works" chapter, Key figures table, "Now" column | The "Now" values are static text (€12,400, 10 of 14, 6 min). After any decision, reopening the guide shows figures that contradict the screen (tested: screen €48,200 / 0 of 14, guide €12,400 / 10 of 14). This breaks the product's own commitment that key figures "never contradict the screen", and a presenter often reopens the guide mid-meeting | Have the page's script mirror each `data-vc-kpi` value into the matching row on `vc:guidechange` and after each `update()`. Or drop the "Now" column and describe the starting value ("starts at €12,400") |
| F2 | P1 | H2 Match | Key figure "Money recovered" (and the guide's script line "Money recovered goes to €33,700") | It counts overcharges approved for dispute. No money has been recovered: the screen itself says "Nothing is sent". In front of a finance audience the headline figure overclaims and undermines trust in the exhibit | Rename to "Disputed" or "Approved for dispute", with a note such as "of €48,200 flagged". If recovery is the point, show "Expected recovery" and say so in the note. Update the guide's row and the script line |
| F3 | P1 | H2 Match / H4 Consistency | Exhibit 3.2 row buttons "Approve"; drawer "Approve the dispute"; bar "Dispute €21,300"; tab "Disputed" | The same act has four visible names. Sighted users see a bare "Approve" beside an invoice (the "Your decision" header and "the dispute of …" are visually hidden), which in accounts payable means approve for payment, the opposite intent | Use one verb everywhere: "Dispute" on the row (with the amount in the visually hidden text), "Dispute this charge" in the drawer, "Disputed" on the tab |
| F4 | P2 | H9 Recovery | Exhibit 3.2, To decide tab when empty | After the last flag is decided, the tab shows column headings over nothing and the badge reads 0. There is no message and no pointer to the Disputed tab or to a next step. The run has no ending | Hide the table and show an empty state: "All 14 flags decided. €48,200 disputed; see Disputed" with a link to the tab. Better, have the turn bar announce the end of the run |
| F5 | P2 | H4 Consistency / H1 | Turn bar "Leave them" | After Leave them the ask reads "Left as billed: the fuel surcharges", but the five fuel rows stay in To decide with live Approve buttons, "Left to decide" stays at 10 and the bar's buttons vanish. The decision is recorded in words only, and the screen contradicts it | Move left-as-billed rows out of To decide (a third "Left as billed" tab or state, or a struck/muted row state) and count them as decided in "Left to decide" |
| F6 | P2 | H5 Error prevention / H1 | Turn bar "Dispute €21,300" while a chip filter is on | With "Waiting time" pressed, pressing Dispute moves the five hidden fuel rows. The visible table does not change; only the figures move. The person acts on rows they cannot see | When a chip filter is on, either clear it and show the fuel rows before acting, or scope the bar to the filter ("Dispute the 2 waiting-time flags, €6,900"). The bar's ask could also name the rows it will move |
| F7 | P2 | H3 Control / H9 | Turn bar after a bar decision | After Dispute or Leave, both buttons hide for good (while that decision stays in history) and only Undo remains. Five flags (waiting time, extra services, rate) are still undecided, but "Your turn" asks nothing. The decision surface goes dead mid-run | Advance the ask to the next group ("Dispute the waiting-time charges? €6,900 on 2 invoices") or to a closing summary; keep one primary action in the bar at all times |
| F8 | P2 | H3 Control | Exhibit 3.2 rows, Review drawer, Disputed tab | There is no per-flag "leave as billed" (only the fuel group can be left, from the bar) and no per-flag withdrawal in Disputed. Undo is strictly last-in, first-out, so withdrawing an early dispute means undoing every later one. "Left to decide" can only reach 0 by disputing everything | Add "Leave as billed" beside Dispute in each row and in the drawer, and "Withdraw" on Disputed rows. Keep Undo for the last action |
| F9 | P2 | H1 Visibility | Tab badges "To decide 10" / "Disputed 4" under a chip filter | With a filter on, the badges keep their unfiltered totals (10 while 2 rows show), so the count no longer counts what is shown | Show "2 of 10" while a filter is on, or label the filter state above the table ("Showing waiting time: 2 of 10") with a "Show all" action |
| F10 | P2 | H4 Consistency | Guide chapter 2 heading "Three figures follow every decision"; key figure "Detection to decision 6 min" | Detection to decision never changes after any decision. The guide's claim is false for one of its three figures | Change the heading to "Two figures follow every decision", or explain that the third is the run's median, which decisions here don't move |
| F11 | P2 | H5 Error prevention | Turn bar "Dispute €21,300" (bulk) | The bulk dispute includes Cologne to Dresden (Medium), whose own reason says part of the charge fell under the old 10 % cap, so part of the €2,300 is likely not disputable. A one-press bulk action sweeps in a flag the agent itself doubts, without showing it | Exclude Medium/Low flags from the bulk action, or name them in the ask ("4 High flags €19,000; Cologne to Dresden needs a look") and offer the bulk on the high-confidence set |
| F12 | P2 | H7 Flexibility | Guide footer, keyboard | After the first Next, focus moves to the chapter heading, so pressing Enter or Space again does nothing. Advancing takes two Tabs per chapter. ArrowRight and PageDown (what presentation clickers send) do nothing | Let ArrowRight/PageDown and ArrowLeft/PageUp change chapter while the guide is open. Or keep focus on Next and announce the new chapter through the dialog's live heading |
| F13 | P2 | H8 Aesthetic / H1 | 1280x720 (projector-class laptop), Exhibit 3.2 | The screen fits the window, so the flags table scrolls inside `.vc-screen__body`, which is 371 px high. About 2.5 rows show, the third is cut mid-name, and the invoice column wraps "Hamburg to / Munich" onto two lines. Most of the exhibit is off-screen during a presentation | At 1280 wide, give the invoice column room (shorter "What it compared" or drop "How sure" to a badge) so rows are one line. Consider letting the page scroll under a sticky turn bar instead of an inner scroll region at heights under 800 px |
| F14 | P2 | H6 Recognition | 375x812, Exhibit 3.2 | On a phone the "What it compared" and "How sure" columns are hidden. The confidence that should shape each decision only appears inside Review, while Approve sits right there | Keep "How sure" as a small tag under the invoice name on a phone (High / Medium / Low), since it is a single word |
| F15 | P2 | H8 Aesthetic / Mobile | 375x812, the turn bar | The "Your turn" bar sits at the end of the page, about 2,090 px down below fourteen rows. A partner showing the prototype on a phone has to scroll past the whole table to reach the decision, and after scrolling back up loses it again | Make the turn bar sticky at the bottom on narrow screens (it is already compact), or show only the five fuel flags first on a phone with "Show all 10" |
| F16 | P3 | H8 Aesthetic | 1920x1080, screen head and Exhibit 3.1 | A wide blank band between the claim (left) and the key figures (far right), and an empty block under Exhibit 3.1 about 400 px tall. On a large projector the screen looks underfilled | Cap the screen head's width or bring the figures next to the claim at wide sizes. Let Exhibit 3.1 grow (taller bars, or the tick labels larger) or give the split 1:1 above 1600 px |
| F17 | P3 | H6 Recognition | 375x812, guide rail | Below 900 px the chapter rail becomes squares numbered 1 to 4 with no names, so the presenter can't see where "How to present" is without opening each | Give the squares their `aria-label` names visibly on a phone (a short label under each), or show the current chapter's rail name next to the squares |
| F18 | P3 | H7 Flexibility | Exhibit 3.2, row actions | 20 buttons in a table and no faster path: no keyboard shortcut (for example D on a focused row), and no "dispute all High" | Add row focus with keyboard shortcuts for Review and Dispute, or a "Dispute all High-confidence" bulk action |
| F19 | P3 | H10 Help | Exhibit 3.2 "How sure" column | "High / Medium / Low" is not explained on the screen or in the guide (what threshold, from what?) | Add one line to the guide's how chapter, or a tooltip on the column header: "How sure the agent is that the contract was breached" |
| F20 | P2 | H5 Error prevention (mis-taps) | Row buttons Review and Approve (`vc-button--sm`) and the chips | They are 32 px high, under the 40 px target that PRODUCT.md's positioning lists as a checked rule. On a phone these are the primary actions, stacked 4 px apart | Use the default 40 px button size in the table on screens under 48 em (the media query already restyles them there), and give the chips 40 px |
| F21 | P2 | H8 Aesthetic / H6 | 375x812, header band | The stepper scrolls sideways inside the band and opens cut mid-word ("pares  3 You decide"), so "It reads" and "It compares" are off-screen and the clipped fragment looks broken | On a phone show only the current step ("Step 3 of 3: You decide"), or scroll the stepper so whole steps show, with a fade edge |
| F22 | P3 | H4 Consistency | Key figures | "Money recovered" and "Left to decide" are buttons that open a tab; "Detection to decision" is identical but inert. Nothing shows which figures can be pressed until hover | Give the pressable figures a resting affordance (a small chevron or underlined label), as the guide says "press one to see what it counts" |
| F23 | P3 | H8 Aesthetic | Exhibit 3.2 rows, "Review" ghost button | At rest, Review is bare text next to the outlined Approve and reads as a label, not a control | Use a tertiary button with an icon (a magnifier or the "open" chevron) or underline it at rest |
| F24 | P3 | H1 Visibility / focus | Closing the auto-opened guide with Escape or Start | Focus lands on BODY (the guide had no opener), so the next Tab starts at the skip link and the presenter loses their place | When the auto-opened guide closes, move focus to `#main` (or the claim), as the skip link would |
| F25 | P3 | H2 Match | Chip group `aria-label="Show one kind of charge"` | The chips are multi-select (two kinds can be pressed together), but the label says "one" | Rename the label to "Show kinds of charge", or make the chips single-select |
| F26 | P3 | H8 Aesthetic | Review drawer | The caption ("Fuel surcharge") floats indented above the facts table, and the lower half of the drawer is empty on desktop. Approve sits at the far bottom right, away from the facts | Put the kind as a tag under the title and the actions directly under the reason, or use a centred dialog on desktop |
| F27 | P3 | H8 Aesthetic | Exhibit 3.1 caption "…by kind of charge, in euros" | The values already carry €, so "in euros" is redundant. The axis (0 / 10,000 / 20,000 / 30,000) has no unit | Drop "in euros" from the caption and write the axis as "€0 … €30,000", or keep the caption and drop € from the values |

Counts: P0 0, P1 3, P2 14, P3 10 (27 findings).

## Persona red flags

**Alex (impatient power user)**
- The guide opens by itself on first load; it can be closed with Esc and skipped with ?guide=0, but advancing it takes Tab, Tab, Enter per chapter (F12).
- 20 row buttons with no keyboard shortcuts and no "dispute all High" (F18).
- The bulk Dispute silently ignores the chip filter Alex just set (F6).

**Sam (keyboard and screen reader)**
- Visible row buttons say "Approve" while the accessible name says "Approve the dispute of …": sighted keyboard users get the ambiguous word (F3).
- The scroll region `.vc-screen__body` takes focus (good, it is scrollable) and draws a full-width focus rule. Workable, but it adds a tab stop between the key figures and the chips.
- After an auto-opened guide closes, focus is on BODY (F24).
- Positive: every row button names its invoice, the ask is a polite live region, tabs follow arrow keys, the drawer returns focus.

**Casey (distracted mobile user)**
- The decision bar is 2,000 px down the page (F15). Row targets are 32 px (F20). The stepper is clipped mid-word (F21). "How sure" is hidden (F14). Nothing survives a reload; acceptable for a demo, but a partner interrupted mid-demo starts over.

**Riley (stress tester)**
- Leave them leaves the rows in To decide (F5); filtered bulk dispute (F6); stale guide figures (F1); empty To decide with no message (F4); "Three figures follow every decision", but one never moves (F10).

**Project persona: the partner presenting it ("Katrin", a Detecon partner showing Victor's prototype to a logistics client's CFO)**
- *Profile:* not the builder; follows the guide's presenting chapter word for word on a 1280x720 projector or a laptop; the audience knows freight invoices.
- *Red flags:* she says "Money recovered goes to €33,700" and the CFO asks when the money arrived (F2). The screen shows about 2.5 flags at 720 px, so step 2 ("Five invoices…") points at rows the room can't see (F13). Her clicker's PageDown doesn't move the guide (F12). After step 4 the bar offers only Undo, with nothing to say next (F7). If she reopens the guide to answer a question, the "Now" figures contradict the screen (F1).

**Project persona: a cold-start AI agent building a new prototype from this starter**
- *Profile:* copies the file and adapts it from the comments and DESIGN.md.
- *Red flags:* the decision model that will be copied has no per-item reject or withdraw (F8), so every derived prototype inherits a "dispute everything" flow. The static "Now" column in the guide will be copied with new numbers that also go stale (F1). The filter/bulk-action interplay is not commented, so the agent will not know it is a trap (F6). The inline style comments do explain the split and the phone layout well, and the source comments explain the script's ordering with vici.js, which helps.

## Provocative questions

- What if the screen's one decision were the claim's decision only: the five fuel flags, shown as the exhibit, with the other nine flags one tab away? Would the 20-button table still be needed in a meeting?
- If "Your turn" is the heart of every Vici prototype, why can it go silent? What would a turn bar that always holds the next question, through to a closing "Run complete" summary, look like?
- Should a decision redraw the exhibit, not just the figures: the fuel bar struck through or split into disputed and left, so the claim's own exhibit tells the story of the decision?
- Is "Money recovered" the figure the client wants to see move, or is it "€ disputed vs € left as billed"? Which would survive the CFO's first question?
- Would this screen be better as a page that scrolls under a sticky bar than as a fixed screen with an inner scroll region, since projectors at 720 px are the stated use?
