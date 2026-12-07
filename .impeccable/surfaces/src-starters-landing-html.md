---
version: 1
slug: "src-starters-landing-html"
primary_target: "src/starters/landing.html"
related_targets: []
---

# Surface brief: the landing starter (Victor's personal website)

## Scope and mode

Persuade. The landing starter, `src/starters/landing.html`, is the template for Victor's personal website: a page people open from his link, in the same Exhibit world as his prototypes. Its content and wiring stay (the sections, the structured data, the profile links); its example text stays an example for Victor to replace. A website opens with no guide.

## Audience, job, constraints

- Audience: partners, clients and colleagues opening Victor's link, on a laptop or a phone, often before or after a meeting.
- Job: say in one viewport who Victor is and what he builds, prove it with the work itself, and lead to the work or to a conversation.
- Proof on hand: the thirteen prototypes on his website (twelve prototypes and one showcase, by topic), real and linked.
- Constraints: Fixed keeps the marks byte-identical (Vertex in the band, the themed copy's goal node `#c77d74`) and the "Built by" byline at the end of the page. WCAG 2.2 AA in both themes, offline from a vendored `vici/` copy, nothing third-party, British English and German. Hallmark audits the built page; its findings are fixed or answered.

## Chosen direction and memorable moment

Exhibit, the world Victor chose at Stop 1 on 3 December 2026, on the plan he approved at Stop 2. The memorable moment: a merlot cover that reads like a deck's title slide, its claim under the rose highlighter, beside Exhibit 1 of the work on white paper with the one showcase marked.

## Direction contract

THESIS: The personal site's first viewport is a consulting deck's title slide: one claim on the merlot field, two actions, and Exhibit 1 of the work beside it as the proof. It refuses the hello-portrait-and-three-cards template that 1.x shipped.

OWN-WORLD: Vertex's merlot `#250010` as the cover's field and the band; the goal node's rose as the highlighter on the claim's words and nowhere else on the cover; white paper for the exhibits; Source Serif 4 for the claim and headings, Source Sans 3 for everything else; square corners, hairline rules, numbered exhibit captions over an ink rule, a source line under every exhibit. Night: merlot-black paper, the same merlot cover.

STORY: In one viewport the visitor learns who Victor is and what he builds, sees the work itself, thirteen real prototypes by topic, and acts: sees the work or gets in touch. Below, the topics he wants to be found for, where he has worked, and how to reach him, then the byline.

FIRST VIEWPORT: At 1280 × 720: the 60 px band with Vertex and the name, the four sections and the theme. Below it, the merlot cover at 5/12: the claim in the serif at about 58 px, three lines or four, its words under the highlighter; one sentence of introduction; See the work (primary) and Get in touch. Beside it on paper at 7/12, Exhibit 1: the thirteen prototypes by topic in a ruled table, the showcase marked, its source line underneath. On a phone the cover comes first and the exhibit follows.

FORM: seed: none (pinned) "Landing: Persuade: the merlot cover with the claim and two actions, Exhibit 1 of the work, the byline; example text stays an example for Victor to replace; Hallmark audits it" (Plan, section 5, approved at Stop 2).

Signature interaction and motion grammar (code-led): nothing moves on its own, as in the prototypes; links underline on hover, buttons answer in 150–250 ms, and the highlighter is drawn, not animated, because no decision moved it.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved decisions

- Which prototype Exhibit 1 marks: Repack Pilot, the one showcase, as the Stop 1 specimen did, until Victor picks another.
- Victor's own topics and experience replace the examples.
