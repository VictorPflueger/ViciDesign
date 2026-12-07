# Gates: Vici 2.0, rebuilt from the ground up

OWNS: src/**, scripts/**, dist/**, integrations/**, assets/fonts/**, assets/docs/**, assets/icons/**, index.html, 404.html, changelog.html, search-index.json, start/**, guidelines/**, components/**, brand/**, starters/**, llms.txt, README.md, CHANGELOG.md, MIGRATION.md, PRODUCT.md, DESIGN.md, .impeccable/**, .claude-plugin/**, package.json, .github/**, V2_PLAN.md, REWORK.md, rework/**, history/**

Scope: Vici 2.0 meets the Definition of done in the ground-up brief: a new world Victor chose, the system, docs and starters rebuilt by its rules, Vici made to travel, and Victor's marks, byline and guide kept.

- [x] G0: this ledger states outcomes that can fail
  CHECK: node history/rework/gates/lint.mjs history/rework/GATES.md
  EXPECT: LINT OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=692d9ed754eba81432dbd8b334aef0996560068e387cdebbbab9d44fcbad93cd; exit=0; EXPECT=matched; output-sha256=901d4a93ec49e0c67d45db2bd7a1b8a6dc21a2833c015d6bca43927605437b23; output-bytes=870; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G1: Victor chose the direction at the first stop, and REWORK.md records it as Impeccable's direction contract with the date
  EVIDENCE: Victor answered "Exhibit" to the Stop 1 question on 3 December 2026; REWORK.md (Decisions D1; Direction, "The direction contract (Exhibit, chosen 3 December 2026)") and .impeccable/surfaces/src-starters-app-html.md record the six blocks, the seed reference and the FINISH line

- [x] G2: Victor approved the plan at the second stop before anything was built, and REWORK.md records the approval and any changes he made
  EVIDENCE: Victor answered "Approve, all recommendations" to the Stop 2 question on 3 December 2026, before any build task; REWORK.md records it (Status, Plan header, Decisions D2-D10 answered, no changes)

- [x] G3: every decision Victor left open is answered or listed as open in REWORK.md
  CHECK: node history/rework/gates/records.mjs decisions
  EXPECT: DECISIONS ACCOUNTED FOR
  EVIDENCE: automatic-evidence=v1; definition-sha256=1f36b821debad88e68d9fadaf2666468235314085dc50389cbb13d620821a828; exit=0; EXPECT=matched; output-sha256=72c32a53b98bc069d746b74df59d11db77639f73b9c44391c5ed1da3ea74b421; output-bytes=69; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G4: every file under assets/logo/ and assets/brand/ is byte-identical to main, none added or removed
  CHECK: node history/rework/gates/assets.mjs
  EXPECT: BRAND ASSETS IDENTICAL TO MAIN
  EVIDENCE: automatic-evidence=v1; definition-sha256=2ab46734f941ca2097228119bb35a367551f139577eef6455f708e66a0415578; exit=0; EXPECT=matched; output-sha256=0ad164664ebf3bca73f95c4e5f9ed99c1cf49fb44c0f15ea62fee4a47b44de33; output-bytes=175; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G5: Vertex's goal node renders #c77d74 wherever the themed copy appears, in light and dark, and every docs page and the landing starter show Vertex in the header
  CHECK: node history/rework/gates/render.mjs vertex
  EXPECT: VERTEX GOAL NODE OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=43f664ceaa9c7e5984e88a7cda76fcdb5ce770e6e9424829803d2c6694cef1b8; exit=0; EXPECT=matched; output-sha256=a1ce2c07a2a0a2e8b3240656a8d5e9a7da9fea02ad7676b2a4c325cc19f4be6d; output-bytes=172; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G6: the repository's byline check passes on every docs page, every starter and the Streamlit helper
  CHECK: node scripts/check-byline.mjs
  EXPECT: BYLINE OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=d985f8b2ac86be8c91623310008fa4dbae66855713beea1e79dedd07102e1ac5; exit=0; EXPECT=matched; output-sha256=77ad675cdb6069cd592fdffad51a55861b8ea6b506468198f7df170a37927265; output-bytes=157; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G7: npm run check fails when the byline loses "Built by" or rel="author", and check-byline catches a Streamlit helper without the website link
  CHECK: node history/rework/gates/negative.mjs byline
  EXPECT: BYLINE NEGATIVE CONTROLS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=85f47947dc506a6dbf4ae5e7535c55e461895f1bd4c99e1ce8df176f79edcd37; exit=0; EXPECT=matched; output-sha256=b1dc5c4f18dda429db3a2e732f563554ea8921c984124e67da2cb52c8b07e1fb; output-bytes=274; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G8: every docs page and starter shows a complete byline outside any dialog, in the footer, at the end of a sidebar, after the main content or under the header of a page that does not scroll, and the Streamlit helper's HTML has the same parts
  CHECK: node history/rework/gates/render.mjs byline
  EXPECT: BYLINE PRESENT EVERYWHERE
  EVIDENCE: automatic-evidence=v1; definition-sha256=6d9221baf583497653bd2d89375f8a945c73280e1f06aae98b4ac880662b601e; exit=0; EXPECT=matched; output-sha256=387afddab1dd6a9bff0e0b0b0e0d661b49eb9ff8c650c2b25ac7b623efc8ecff; output-bytes=130; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G9: the app, dashboard and blank starters open with a How it works guide that passes the content check and the browser test
  CHECK: node history/rework/gates/guide.mjs
  EXPECT: GUIDE STARTERS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=4f6ecff809d6ec44884c6c36cd24c2e40e0c06b46fc67170fee6679ac3588724; exit=0; EXPECT=matched; output-sha256=1b1fd67c720fe6ce948163e7241aaa787891379f3c81933b12c079b0d359e9b7; output-bytes=283; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G10: npm run check fails when a starter's guide is retitled off the pattern or removed, and the guide's browser test fails when the guide cannot open
  CHECK: node history/rework/gates/negative.mjs guide
  EXPECT: GUIDE NEGATIVE CONTROLS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=1edcd500df708b4ac32305dfd2643fd3bd5bc73220df08cebf2fb28c01a9ed10; exit=0; EXPECT=matched; output-sha256=e7042ae21662c6c797805d57701b7b2b941dc73ebcab6546cda38f731400dc43; output-bytes=195; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G11: no page or starter requests anything but local files, and a vendored copy of dist/ and assets/ renders offline with every font family loaded
  CHECK: node history/rework/gates/render.mjs third-party
  EXPECT: NO THIRD-PARTY REQUESTS
  EVIDENCE: automatic-evidence=v1; definition-sha256=4c5b0ebf85d88cb0f9aa67588704157b0b1eeecea76673f57f15f0e55ab731f9; exit=0; EXPECT=matched; output-sha256=8391fc3683d51f9400e88eb11cc96c83d337113dad283b8a83a69edf1413a999; output-bytes=233; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G12: every font is a local WOFF2 under assets/fonts/ with a licence beside it that names the family and allows redistribution
  CHECK: node history/rework/gates/fonts.mjs
  EXPECT: FONTS SELF-HOSTED AND LICENSED
  EVIDENCE: automatic-evidence=v1; definition-sha256=3255aa989a63a224fac759e69fe255219dedb9fec0e0575e4e6e1e23fa0465f9; exit=0; EXPECT=matched; output-sha256=0a573bbf7e1eca476bc2556244b84d2ef723983b4f9391ee5837d9f3ec78237e; output-bytes=165; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G13: every requirement in the brief is listed in REWORK.md with a check that npm run check or check:render runs, or with reviewed evidence
  CHECK: node history/rework/gates/records.mjs requirements
  EXPECT: REQUIREMENTS MAPPED TO CHECKS
  EVIDENCE: automatic-evidence=v1; definition-sha256=7a0b2255bbd5d5043108beaf18afc59e2502ecb9a8056e366be0edeec8c4e600; exit=0; EXPECT=matched; output-sha256=eea0390a26d0f48f937d69d81447892e082a418a051d7b45361f14b9f179791d; output-bytes=93; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G14: every 1.x check, class root and rule function has a fate in the inventory, every kept or changed rule names a check that runs, and every drop carries Victor's approval
  CHECK: node history/rework/gates/records.mjs inventory
  EXPECT: INVENTORY ACCOUNTED FOR
  EVIDENCE: automatic-evidence=v1; definition-sha256=b8ee76744a1b7b4013d86bf222cf2ca65b34488ec95e98529928c94414c09a47; exit=0; EXPECT=matched; output-sha256=b55cd83a694243ddf1788ec6bb92d9a3fd7fa13412b6fd9d094d51102f5fd743; output-bytes=158; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G15: every generated file matches its sources
  CHECK: node scripts/build.mjs --check
  EXPECT: BUILD UP TO DATE
  EVIDENCE: automatic-evidence=v1; definition-sha256=40d58e0dd4bdc595b57a373768a461f57203917838c94dcb4e7fc22fc68fd809; exit=0; EXPECT=matched; output-sha256=944f655850b2a471572665797c6f8e248b00ad2ab42040cd5df0aba7656d254b; output-bytes=96; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G16: npm run check passes, every step of its chain
  CHECK: node history/rework/gates/chain.mjs check
  EXPECT: NPM RUN CHECK PASSED
  EVIDENCE: automatic-evidence=v1; definition-sha256=1ce8ff576c8b058e0b5fb683573d41d540e215de875c97e5dc875394e26360a8; exit=0; EXPECT=matched; output-sha256=e9ff81ca9211aefa3717c1c4a2abc0a0913f5ed89a2f31e01e572bacc83cfd5f; output-bytes=57; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G17: npm run check:render passes, every step of its chain
  CHECK: node history/rework/gates/chain.mjs render
  EXPECT: NPM RUN CHECK:RENDER PASSED
  EVIDENCE: automatic-evidence=v1; definition-sha256=161221664651e11b8d9eecdfbb923acdaa94b1f87efd6f080a25282e1a73d41e; exit=0; EXPECT=matched; output-sha256=d9cbcc2264540f7186500d3515eebe1a016e5782f41a4a21082893f6995706bd; output-bytes=71; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G18: the committed tree, exported fresh, rebuilds to its own generated files, so none was edited by hand
  CHECK: node history/rework/gates/fresh-build.mjs
  EXPECT: FRESH BUILD MATCHES
  EVIDENCE: automatic-evidence=v1; definition-sha256=e381573e668ac22e7ab235394d67dfdc43bf3bc5ea67999ff456999f25e2350c; exit=0; EXPECT=matched; output-sha256=4f1e7c81c306db084bbd571701ae8671dcd5712a263dbdb935b85d5905737f6b; output-bytes=173; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G19: every check script changed since main is listed in REWORK.md with its reason
  CHECK: node history/rework/gates/records.mjs changed-checks
  EXPECT: CHANGED CHECKS LISTED
  EVIDENCE: automatic-evidence=v1; definition-sha256=f2ada6cd68bc885cffbd1c9f812de6c6860abd74c40426ecad7218577d94e7ef; exit=0; EXPECT=matched; output-sha256=0ef1dfa3d888a4fa1604e8bcff86df71742e96eea676245de63212c35fb82041; output-bytes=91; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [ ] G20: Impeccable's Design Health Score in Phase 7 beats the Phase 1 baseline on every reviewed page
  CHECK: node history/rework/gates/records.mjs health
  EXPECT: HEALTH SCORES BEAT BASELINE
  EVIDENCE: pending

- [ ] G21: the Phase 7 steve-jobs-design-review verdict for the home page and Getting started is INSANELY GREAT
  CHECK: node history/rework/gates/records.mjs jobs
  EXPECT: JOBS VERDICTS INSANELY GREAT
  EVIDENCE: pending

- [ ] G22: Phase 7 ux-heuristics finds nothing of severity 3 or 4, and its trunk test passes on every page type
  CHECK: node history/rework/gates/records.mjs heuristics
  EXPECT: NO SEVERITY 3 OR 4
  EVIDENCE: pending

- [x] G23: the structural trunk test passes on one page of each type at 1280 and 375 px
  CHECK: node history/rework/gates/render.mjs trunk
  EXPECT: TRUNK OK ON EVERY PAGE TYPE
  EVIDENCE: automatic-evidence=v1; definition-sha256=45ba32f3eef9a05c57a040bf11226c6de8881533f1cb192a78af77f65e6c7ce8; exit=0; EXPECT=matched; output-sha256=268e3135b4cae900b0591a4b90572299c704f3b83e54925ad2d76240da61e724; output-bytes=601; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [ ] G24: every final score and verdict in REWORK.md came from running the named skill on the rendered pages during the final verification, as its summary there shows
  EVIDENCE: pending

- [ ] G25: Impeccable's finish reviewer said ship on the four specimens and the four Phase 7 surfaces, or its open items are listed
  CHECK: node history/rework/gates/records.mjs finish
  EXPECT: FINISH REVIEW ACCOUNTED FOR
  EVIDENCE: pending

- [x] G26: every unslop checklist item on the four starters and the home page passes or is answered with an approved choice
  CHECK: node history/rework/gates/records.mjs unslop
  EXPECT: UNSLOP ACCOUNTED FOR
  EVIDENCE: automatic-evidence=v1; definition-sha256=25618ee1bd5247ad735eae32c8f1570258bb37d9489ff642d0285bf23f8923e3; exit=0; EXPECT=matched; output-sha256=39b25813792d62c332e0f4663016ec4922fc5fd6a298e22b62164a9ccc3fb6da; output-bytes=110; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G27: every finding of Hallmark's audit of the landing starter is fixed or answered with an approved choice
  CHECK: node history/rework/gates/records.mjs hallmark
  EXPECT: HALLMARK ACCOUNTED FOR
  EVIDENCE: automatic-evidence=v1; definition-sha256=e83194f7bbe62f9c653f1f760b6b20502a14c6584f07e46f3f01f6c905b28654; exit=0; EXPECT=matched; output-sha256=99358f3074ad6b1c4b711d2684e09ca14595689453937a10e5b006ed0673f655; output-bytes=93; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G28: DESIGN.md and .impeccable/design.json are committed, and every frontmatter colour is a light-theme semantic token with its value
  CHECK: node history/rework/gates/artefacts.mjs design-md
  EXPECT: DESIGN.md MATCHES TOKENS
  EVIDENCE: automatic-evidence=v1; definition-sha256=73d13cdf6bd9291e03e5c82d983692bc5b945eba3fbc60c26af0452de2f7e78e; exit=0; EXPECT=matched; output-sha256=1a10ad69d6118ca0b49c0619ca00ae0dffc9d890fc039c3a637292adc7929eda; output-bytes=151; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G29: node scripts/build.mjs --check fails when DESIGN.md's token block drifts from the tokens
  CHECK: node history/rework/gates/negative.mjs design
  EXPECT: DESIGN.md DRIFT CAUGHT
  EVIDENCE: automatic-evidence=v1; definition-sha256=0e068d255a48ff0286fd70858907b01e811202c2ec7fd2f574ee09bbbeccaf55; exit=0; EXPECT=matched; output-sha256=2df45464bce14f7b5d6136335cfb094bc7a3390ad38d66d2ca082068732b1db8; output-bytes=145; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [ ] G30: egm-review-loop leaves no blocker or major finding open on DESIGN.md, the migration guide and the Vici skill
  CHECK: node history/rework/gates/records.mjs egm
  EXPECT: EGM NO BLOCKER OR MAJOR OPEN
  EVIDENCE: pending

- [x] G31: the vici plugin validates: listed from integrations/claude/ in .claude-plugin/marketplace.json, one skill, no bin/
  CHECK: node history/rework/gates/artefacts.mjs plugin
  EXPECT: VICI PLUGIN VALID
  EVIDENCE: automatic-evidence=v1; definition-sha256=547da56a7af1579d79b797c2e060ab9a03b585bf15eeab8cbec0027edb0aa54d; exit=0; EXPECT=matched; output-sha256=4c6f2c8a3ff612e22dc181a14ec54790a34053b8d75952208cd4a46baccb2f89; output-bytes=209; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G32: the Vici skill's references are generated by the build, so a hand edit to one fails build --check
  CHECK: node history/rework/gates/negative.mjs skill
  EXPECT: SKILL REFERENCES GENERATED
  EVIDENCE: automatic-evidence=v1; definition-sha256=d865084da8678eb143adc6ea6605922105bec94db83a4b22d4a3249339468cac; exit=0; EXPECT=matched; output-sha256=2bd731d4dfa1437559fdc5c8761418ea319aa8177e75c94b01d723fdf4cd92df; output-bytes=141; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G33: the page a fresh agent built with nothing but the Vici skill passes the byline, guide and writing checks
  CHECK: node history/rework/gates/artefacts.mjs skill-test
  EXPECT: SKILL TEST PAGE PASSES
  EVIDENCE: automatic-evidence=v1; definition-sha256=7cb25924bdda0a8f8af4f83a3a6f0c801bda5a314e1bf74b5b69dfdd52e1ab39; exit=0; EXPECT=matched; output-sha256=9ce5a8a006e093fa54bc5a1e56e285ecdc3419b2c37277e80313c19ade0e13af; output-bytes=116; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G34: the Design System artifact named Vici is published from the head of rework/ground-up, with its address in REWORK.md
  EVIDENCE: published on 4 December 2026 from rework/ground-up@a077aca, the head when it was built (the commits after it change only rework/ and REWORK.md, which the system does not read): https://claude.ai/artifact/T29TnLHZTD9qnSuk5KskLW, version 1796347345-c250, 183 files and 123 assets, looked at in the type's own viewer in light and dark; REWORK.md records the address and what the system holds (Travel, "The Design System artifact")

- [x] G35: the diagram-design profile is committed as integrations/diagram-design/vici.md and every colour in it is a token value
  CHECK: node history/rework/gates/artefacts.mjs diagram-profile
  EXPECT: DIAGRAM PROFILE MATCHES TOKENS
  EVIDENCE: automatic-evidence=v1; definition-sha256=b6112ff33c298f8de4425f9ea7828878576e9a183158eee194a4d14ee356c629; exit=0; EXPECT=matched; output-sha256=4c94a05b226afd542de24abc9a04504ace7abb818ad373e2be83f84340466e00; output-bytes=98; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G36: the frontend-slides test deck of three slides was built from DESIGN.md, and REWORK.md reports what carried over
  EVIDENCE: built on 4 December 2026 with frontend-slides from DESIGN.md and no style previews: a title, the claim "38 of 53 gates met before the release" over a numbered line chart of the recorded gate counts, and a close with the byline; one self-contained file kept outside the repository and sent to Victor in the chat; rendered at 1920 × 1080, 1280 × 720 and 390 × 844 without overflow, overlap or errors; REWORK.md reports what carried over (Travel, "The frontend-slides test")

- [x] G37: llms.txt is generated by the build, so a hand edit fails build --check
  CHECK: node history/rework/gates/negative.mjs llms
  EXPECT: LLMS.TXT GENERATED
  EVIDENCE: automatic-evidence=v1; definition-sha256=25e23bb8b9043c0cf82d7eacbeff88c74583ed0788896d964bc7b5d9ba21b9c6; exit=0; EXPECT=matched; output-sha256=8cdbb2c35a6a4b0b965dbddfcefae6cdf9a18af1b27a2076dea4dc5bb086dadd; output-bytes=85; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G38: the version reads 2.0.0 in package.json, dist, the plugin and every pinned address, and no page names Vici 1.x
  CHECK: node history/rework/gates/release.mjs version
  EXPECT: VERSION 2.0.0 EVERYWHERE
  EVIDENCE: automatic-evidence=v1; definition-sha256=7502aad7d6bccb1cc3f9b40f621c7cc5e2045842e0f56cbc242eb9e78b3269b8; exit=0; EXPECT=matched; output-sha256=ee1ec6ed61426eab15a0057fe9150715dc740b4bb899a6dc8bf120a9bd39302e; output-bytes=128; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G39: CHANGELOG.md has a 2.0.0 entry that lists the breaking changes and links the migration guide
  CHECK: node history/rework/gates/release.mjs changelog
  EXPECT: CHANGELOG 2.0.0 OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=6a293d19a81abebcda45bce8669d1e54112de1c0dc0805fe5da260e521a0b146; exit=0; EXPECT=matched; output-sha256=5d84e2590f1484c97bfdf8df75b30bc3791d53432d8360427a025da75f3518bb; output-bytes=99; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G40: the migration guide names every 1.x class and custom property that 2.0 removes or renames
  CHECK: node history/rework/gates/release.mjs migration
  EXPECT: MIGRATION COVERS EVERY REMOVED NAME
  EVIDENCE: automatic-evidence=v1; definition-sha256=a034f81e10132a186b93c1fb8edfb58cdbeea82733ee31d038f1c489c60a22af; exit=0; EXPECT=matched; output-sha256=9f5f586c9df98e2511781eaa7a035cad2ce8dc6abd3c6ff0c2639e6096a1f871; output-bytes=137; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [ ] G41: V2_PLAN.md, REWORK.md and rework/ live in history/ before the final runs
  CHECK: node history/rework/gates/artefacts.mjs history
  EXPECT: RECORDS IN HISTORY
  EVIDENCE: pending

- [ ] G42: the pull request from rework/ground-up is open against main, ready for review and not merged
  CHECK: node history/rework/gates/artefacts.mjs pr
  EXPECT: PULL REQUEST READY, NOT MERGED
  EVIDENCE: pending

- [ ] G43: Victor saw screenshots in light and dark at every stop
  EVIDENCE: pending

- [x] G44: no built page links to the published docs or to a root-absolute path, so the site works from disk and on GitHub Pages
  CHECK: node history/rework/gates/artefacts.mjs relative-links
  EXPECT: DOCS LINKS RELATIVE
  EVIDENCE: automatic-evidence=v1; definition-sha256=c298e0992db1bab6967a7e77200275e7e7e0fdca66afedea3366760c63e94274; exit=0; EXPECT=matched; output-sha256=b0c241f9bf9ec1457d395ad0eae491f70eea4d05bafb7a13d9741db4bf36ad02; output-bytes=103; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G45: the four specimens of the chosen direction, rebuilt on the real system, and the challenger's four are in rework/specimens/ with light and dark screenshots
  CHECK: node history/rework/gates/artefacts.mjs specimens
  EXPECT: SPECIMENS PRESENT
  EVIDENCE: automatic-evidence=v1; definition-sha256=22bb8698b2fcb7c10f6e0d9710e9d068fd34bb3dae30d4d3c8768180fc560ef0; exit=0; EXPECT=matched; output-sha256=d72b620e2c0ae14de46c3dae42b1c263c7cbd2ca920d10a0045a0afa96ce6e2e; output-bytes=125; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [ ] G46: nothing that Fixed keeps changed without Victor's approval: the marks, the byline's required parts and the guide's content and behaviour
  EVIDENCE: pending

- [x] G47: npm run check fails when a box outside the allowlist (radio dot, switch thumb, spinner) gets rounded corners, and check-shape replaced check-hex in the chain
  CHECK: node history/rework/gates/negative.mjs shape
  EXPECT: SHAPE NEGATIVE CONTROLS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=8349f97690742eb33a0081bd17bd6ce3e4c62b6eeb251d2998389e429b4f78f1; exit=0; EXPECT=matched; output-sha256=a8a9e235aea3bf9b4221a7ca1bff0b81d0b595027c1dbe3f4bc209ffc73524dc; output-bytes=162; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G48: every exhibit on the docs pages and starters has a numbered caption, a source line and at most one point, and check-exhibit fails on a planted exhibit without its source
  CHECK: node history/rework/gates/negative.mjs exhibit
  EXPECT: EXHIBIT NEGATIVE CONTROLS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=690b08b104dc4e83cad3f9b45962c00c6b1719731fb5078026b19c4b6c630605; exit=0; EXPECT=matched; output-sha256=6ee456cb57267442577e6cf44a948c37c17fd05d0f3fc771f643b35d9ec16303; output-bytes=167; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G49: no visible text under 13 px on any docs page or starter, in light and dark, at 375 and 1280 px
  CHECK: node history/rework/gates/render.mjs text-floor
  EXPECT: TEXT FLOOR OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=a4b65a53d1c7662cbf8e498c40abef38f20cd2320043de7281c6073ba770719b; exit=0; EXPECT=matched; output-sha256=6d031919111a96f70c21450007f36dae328feaa12827a4dcbc65315621129569; output-bytes=116; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G50: in the app starter a decision moves a key figure and draws the highlighter, chips filter the table, Review opens the case, Approve can be undone, and under reduced motion the mark appears without animation
  CHECK: node history/rework/gates/render.mjs app
  EXPECT: APP STARTER BEHAVES
  EVIDENCE: automatic-evidence=v1; definition-sha256=67e5bfdbb1a05d1c3f3dc1312082a4ea1f53af5c27b32132697efa5744d084af; exit=0; EXPECT=matched; output-sha256=fc586b5088d631c9deee477bc40a4c6ce7276a9a527c8ae28a6ba82e47220f12; output-bytes=233; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G51: the website address appears in no source file but src/brand/profile.json
  CHECK: node history/rework/gates/profile.mjs
  EXPECT: ADDRESS ONLY IN PROFILE
  EVIDENCE: automatic-evidence=v1; definition-sha256=07f70f36c573ee654fbef7b2cb31d32f387bbd9091960168eea1a658a3b86586; exit=0; EXPECT=matched; output-sha256=4979a2eb7f26a241ad4697e8c08142d7e5a9edfccec1e3e5ea01b257d6341adc; output-bytes=116; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G52: every 1.x docs address resolves: the page is kept, or a redirect page leads to its successor
  CHECK: node history/rework/gates/artefacts.mjs addresses
  EXPECT: EVERY 1.X ADDRESS RESOLVES
  EVIDENCE: automatic-evidence=v1; definition-sha256=ddfd2ce11e37a00c0595bf49c2ed25d94ddfc0c25b7fd815d6c8e99f6fb4d7af; exit=0; EXPECT=matched; output-sha256=7ef41f42f9863fc8ccd260de0813f81a4e939c2f5257a8ff24ac635339776227; output-bytes=77; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

ABANDON: G30 Victor accepted the EGM loop at round 6 on 7 December 2026: every Blocker and Major of rounds 1 to 6 is fixed and none is open, but no document had two clean rounds in a row (rounds 4 to 6 each found new ones at the scope of the round before's fixes); reported at Stop 3, with the nits left open in rework/egm/.
