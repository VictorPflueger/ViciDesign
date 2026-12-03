# Gates: Vici 2.0, rebuilt from the ground up

OWNS: src/**, scripts/**, dist/**, integrations/**, assets/fonts/**, assets/docs/**, assets/icons/**, index.html, 404.html, start/**, guidelines/**, components/**, brand/**, starters/**, llms.txt, README.md, CHANGELOG.md, MIGRATION.md, PRODUCT.md, DESIGN.md, .impeccable/**, .claude-plugin/**, package.json, .github/**, V2_PLAN.md, REWORK.md, rework/**, history/**

Scope: Vici 2.0 meets the Definition of done in the ground-up brief: a new world Victor chose, the system, docs and starters rebuilt by its rules, Vici made to travel, and Victor's marks, byline and guide kept.

- [ ] G0: this ledger states outcomes that can fail
  CHECK: node rework/gates/lint.mjs rework/GATES.md
  EXPECT: LINT OK
  EVIDENCE: pending

- [ ] G1: Victor chose the direction at the first stop, and REWORK.md records it as Impeccable's direction contract with the date
  EVIDENCE: pending

- [ ] G2: Victor approved the plan at the second stop before anything was built, and REWORK.md records the approval and any changes he made
  EVIDENCE: pending

- [ ] G3: every decision Victor left open is answered or listed as open in REWORK.md
  CHECK: node rework/gates/records.mjs decisions
  EXPECT: DECISIONS ACCOUNTED FOR
  EVIDENCE: pending

- [ ] G4: every file under assets/logo/ and assets/brand/ is byte-identical to main, none added or removed
  CHECK: node rework/gates/assets.mjs
  EXPECT: BRAND ASSETS IDENTICAL TO MAIN
  EVIDENCE: pending

- [ ] G5: Vertex's goal node renders #c77d74 wherever the themed copy appears, in light and dark, and every docs page and the landing starter show Vertex in the header
  CHECK: node rework/gates/render.mjs vertex
  EXPECT: VERTEX GOAL NODE OK
  EVIDENCE: pending

- [ ] G6: the repository's byline check passes on every docs page, every starter and the Streamlit helper
  CHECK: node scripts/check-byline.mjs
  EXPECT: BYLINE OK
  EVIDENCE: pending

- [ ] G7: npm run check fails when the byline loses "Built by" or rel="author", and check-byline catches a Streamlit helper without the website link
  CHECK: node rework/gates/negative.mjs byline
  EXPECT: BYLINE NEGATIVE CONTROLS OK
  EVIDENCE: pending

- [ ] G8: every docs page and starter shows a complete byline outside any dialog, in the footer, at the end of a sidebar, after the main content or under the header of a page that does not scroll, and the Streamlit helper's HTML has the same parts
  CHECK: node rework/gates/render.mjs byline
  EXPECT: BYLINE PRESENT EVERYWHERE
  EVIDENCE: pending

- [ ] G9: the app, dashboard and blank starters open with a How it works guide that passes the content check and the browser test
  CHECK: node rework/gates/guide.mjs
  EXPECT: GUIDE STARTERS OK
  EVIDENCE: pending

- [ ] G10: npm run check fails when a starter's guide is retitled off the pattern or removed, and the guide's browser test fails when the guide cannot open
  CHECK: node rework/gates/negative.mjs guide
  EXPECT: GUIDE NEGATIVE CONTROLS OK
  EVIDENCE: pending

- [ ] G11: no page or starter requests anything but local files, and a vendored copy of dist/ and assets/ renders offline with every font family loaded
  CHECK: node rework/gates/render.mjs third-party
  EXPECT: NO THIRD-PARTY REQUESTS
  EVIDENCE: pending

- [ ] G12: every font is a local WOFF2 under assets/fonts/ with a licence beside it that names the family and allows redistribution
  CHECK: node rework/gates/fonts.mjs
  EXPECT: FONTS SELF-HOSTED AND LICENSED
  EVIDENCE: pending

- [ ] G13: every requirement in the brief is listed in REWORK.md with a check that npm run check or check:render runs, or with reviewed evidence
  CHECK: node rework/gates/records.mjs requirements
  EXPECT: REQUIREMENTS MAPPED TO CHECKS
  EVIDENCE: pending

- [ ] G14: every 1.x check, class root and rule function has a fate in the inventory, every kept or changed rule names a check that runs, and every drop carries Victor's approval
  CHECK: node rework/gates/records.mjs inventory
  EXPECT: INVENTORY ACCOUNTED FOR
  EVIDENCE: pending

- [ ] G15: every generated file matches its sources
  CHECK: node scripts/build.mjs --check
  EXPECT: BUILD UP TO DATE
  EVIDENCE: pending

- [ ] G16: npm run check passes, every step of its chain
  CHECK: node rework/gates/chain.mjs check
  EXPECT: NPM RUN CHECK PASSED
  EVIDENCE: pending

- [ ] G17: npm run check:render passes, every step of its chain
  CHECK: node rework/gates/chain.mjs render
  EXPECT: NPM RUN CHECK:RENDER PASSED
  EVIDENCE: pending

- [ ] G18: the committed tree, exported fresh, rebuilds to its own generated files, so none was edited by hand
  CHECK: node rework/gates/fresh-build.mjs
  EXPECT: FRESH BUILD MATCHES
  EVIDENCE: pending

- [ ] G19: every check script changed since main is listed in REWORK.md with its reason
  CHECK: node rework/gates/records.mjs changed-checks
  EXPECT: CHANGED CHECKS LISTED
  EVIDENCE: pending

- [ ] G20: Impeccable's Design Health Score in Phase 7 beats the Phase 1 baseline on every reviewed page
  CHECK: node rework/gates/records.mjs health
  EXPECT: HEALTH SCORES BEAT BASELINE
  EVIDENCE: pending

- [ ] G21: the Phase 7 steve-jobs-design-review verdict for the home page and Getting started is INSANELY GREAT
  CHECK: node rework/gates/records.mjs jobs
  EXPECT: JOBS VERDICTS INSANELY GREAT
  EVIDENCE: pending

- [ ] G22: Phase 7 ux-heuristics finds nothing of severity 3 or 4, and its trunk test passes on every page type
  CHECK: node rework/gates/records.mjs heuristics
  EXPECT: NO SEVERITY 3 OR 4
  EVIDENCE: pending

- [ ] G23: the structural trunk test passes on one page of each type at 1280 and 375 px
  CHECK: node rework/gates/render.mjs trunk
  EXPECT: TRUNK OK ON EVERY PAGE TYPE
  EVIDENCE: pending

- [ ] G24: every final score and verdict in REWORK.md came from running the named skill on the rendered pages during the final verification, as its summary there shows
  EVIDENCE: pending

- [ ] G25: Impeccable's finish reviewer said ship on the four specimens and the four Phase 7 surfaces, or its open items are listed
  CHECK: node rework/gates/records.mjs finish
  EXPECT: FINISH REVIEW ACCOUNTED FOR
  EVIDENCE: pending

- [ ] G26: every unslop checklist item on the four starters and the home page passes or is answered with an approved choice
  CHECK: node rework/gates/records.mjs unslop
  EXPECT: UNSLOP ACCOUNTED FOR
  EVIDENCE: pending

- [ ] G27: every finding of Hallmark's audit of the landing starter is fixed or answered with an approved choice
  CHECK: node rework/gates/records.mjs hallmark
  EXPECT: HALLMARK ACCOUNTED FOR
  EVIDENCE: pending

- [ ] G28: DESIGN.md and .impeccable/design.json are committed, and every frontmatter colour is a light-theme semantic token with its value
  CHECK: node rework/gates/artefacts.mjs design-md
  EXPECT: DESIGN.md MATCHES TOKENS
  EVIDENCE: pending

- [ ] G29: node scripts/build.mjs --check fails when DESIGN.md's token block drifts from the tokens
  CHECK: node rework/gates/negative.mjs design
  EXPECT: DESIGN.md DRIFT CAUGHT
  EVIDENCE: pending

- [ ] G30: egm-review-loop leaves no blocker or major finding open on DESIGN.md, the migration guide and the Vici skill
  CHECK: node rework/gates/records.mjs egm
  EXPECT: EGM NO BLOCKER OR MAJOR OPEN
  EVIDENCE: pending

- [ ] G31: the vici plugin validates: listed from integrations/claude/ in .claude-plugin/marketplace.json, one skill, no bin/
  CHECK: node rework/gates/artefacts.mjs plugin
  EXPECT: VICI PLUGIN VALID
  EVIDENCE: pending

- [ ] G32: the Vici skill's references are generated by the build, so a hand edit to one fails build --check
  CHECK: node rework/gates/negative.mjs skill
  EXPECT: SKILL REFERENCES GENERATED
  EVIDENCE: pending

- [ ] G33: the page a fresh agent built with nothing but the Vici skill passes the byline, guide and writing checks
  CHECK: node rework/gates/artefacts.mjs skill-test
  EXPECT: SKILL TEST PAGE PASSES
  EVIDENCE: pending

- [ ] G34: the Design System artifact named Vici is published from the head of rework/ground-up, with its address in REWORK.md
  EVIDENCE: pending

- [ ] G35: the diagram-design profile is committed as integrations/diagram-design/vici.md and every colour in it is a token value
  CHECK: node rework/gates/artefacts.mjs diagram-profile
  EXPECT: DIAGRAM PROFILE MATCHES TOKENS
  EVIDENCE: pending

- [ ] G36: the frontend-slides test deck of three slides was built from DESIGN.md, and REWORK.md reports what carried over
  EVIDENCE: pending

- [ ] G37: llms.txt is generated by the build, so a hand edit fails build --check
  CHECK: node rework/gates/negative.mjs llms
  EXPECT: LLMS.TXT GENERATED
  EVIDENCE: pending

- [ ] G38: the version reads 2.0.0 in package.json, dist, the plugin and every pinned address, and no page names Vici 1.x
  CHECK: node rework/gates/release.mjs version
  EXPECT: VERSION 2.0.0 EVERYWHERE
  EVIDENCE: pending

- [ ] G39: CHANGELOG.md has a 2.0.0 entry that lists the breaking changes and links the migration guide
  CHECK: node rework/gates/release.mjs changelog
  EXPECT: CHANGELOG 2.0.0 OK
  EVIDENCE: pending

- [ ] G40: the migration guide names every 1.x class and custom property that 2.0 removes or renames
  CHECK: node rework/gates/release.mjs migration
  EXPECT: MIGRATION COVERS EVERY REMOVED NAME
  EVIDENCE: pending

- [ ] G41: V2_PLAN.md, REWORK.md and rework/ live in history/ before the final runs
  CHECK: node rework/gates/artefacts.mjs history
  EXPECT: RECORDS IN HISTORY
  EVIDENCE: pending

- [ ] G42: the pull request from rework/ground-up is open against main, ready for review and not merged
  CHECK: node rework/gates/artefacts.mjs pr
  EXPECT: PULL REQUEST READY, NOT MERGED
  EVIDENCE: pending

- [ ] G43: Victor saw screenshots in light and dark at every stop
  EVIDENCE: pending

- [ ] G44: no built page links to the published docs or to a root-absolute path, so the site works from disk and on GitHub Pages
  CHECK: node rework/gates/artefacts.mjs relative-links
  EXPECT: DOCS LINKS RELATIVE
  EVIDENCE: pending

- [ ] G45: the four specimens of the chosen direction, rebuilt on the real system, and the challenger's four are in rework/specimens/ with light and dark screenshots
  CHECK: node rework/gates/artefacts.mjs specimens
  EXPECT: SPECIMENS PRESENT
  EVIDENCE: pending

- [ ] G46: nothing that Fixed keeps changed without Victor's approval: the marks, the byline's required parts and the guide's content and behaviour
  EVIDENCE: pending
