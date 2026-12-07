# Gates: Vici 2.0, rebuilt from the ground up

OWNS: src/**, scripts/**, dist/**, integrations/**, assets/fonts/**, assets/docs/**, assets/icons/**, index.html, 404.html, changelog.html, search-index.json, start/**, guidelines/**, components/**, brand/**, starters/**, llms.txt, README.md, CHANGELOG.md, MIGRATION.md, PRODUCT.md, DESIGN.md, .impeccable/**, .claude-plugin/**, package.json, .github/**, V2_PLAN.md, REWORK.md, rework/**, history/**

Scope: Vici 2.0 meets the Definition of done in the ground-up brief: a new world Victor chose, the system, docs and starters rebuilt by its rules, Vici made to travel, and Victor's marks, byline and guide kept.

- [x] G0: this ledger states outcomes that can fail
  CHECK: node history/rework/gates/lint.mjs history/rework/GATES.md
  EXPECT: LINT OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=f90b5d5e68d7e9b8b5bf13ffff2d4780cdbcc3bc2520eacccdf9b26245ef57f0; exit=0; EXPECT=matched; output-sha256=386fec5952ec5e71ffaf6c1c2de9705f7c010dbff48d4763e6feae85b1410130; output-bytes=878; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G1: Victor chose the direction at the first stop, and REWORK.md records it as Impeccable's direction contract with the date
  EVIDENCE: Victor answered "Exhibit" to the Stop 1 question on 3 December 2026; REWORK.md (Decisions D1; Direction, "The direction contract (Exhibit, chosen 3 December 2026)") and .impeccable/surfaces/src-starters-app-html.md record the six blocks, the seed reference and the FINISH line

- [x] G2: Victor approved the plan at the second stop before anything was built, and REWORK.md records the approval and any changes he made
  EVIDENCE: Victor answered "Approve, all recommendations" to the Stop 2 question on 3 December 2026, before any build task; REWORK.md records it (Status, Plan header, Decisions D2-D10 answered, no changes)

- [x] G3: every decision Victor left open is answered or listed as open in REWORK.md
  CHECK: node history/rework/gates/records.mjs decisions
  EXPECT: DECISIONS ACCOUNTED FOR
  EVIDENCE: automatic-evidence=v1; definition-sha256=784a089f02ab59b1a77ac7c1daf9b3652246294321ee3d93d18dfe7906c3942c; exit=0; EXPECT=matched; output-sha256=72c32a53b98bc069d746b74df59d11db77639f73b9c44391c5ed1da3ea74b421; output-bytes=69; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G4: every file under assets/logo/ and assets/brand/ is byte-identical to main, none added or removed
  CHECK: node history/rework/gates/assets.mjs
  EXPECT: BRAND ASSETS IDENTICAL TO MAIN
  EVIDENCE: automatic-evidence=v1; definition-sha256=b814ead71844a1b70b91942cff831eee09137edc80c546dd29b281f019645623; exit=0; EXPECT=matched; output-sha256=0ad164664ebf3bca73f95c4e5f9ed99c1cf49fb44c0f15ea62fee4a47b44de33; output-bytes=175; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G5: Vertex's goal node renders #c77d74 wherever the themed copy appears, in light and dark, and every docs page and the landing starter show Vertex in the header
  CHECK: node history/rework/gates/render.mjs vertex
  EXPECT: VERTEX GOAL NODE OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=801755a4f938abcfbb2575f86fd17ddffaae126a8204e39d7d701a2c8eae1c77; exit=0; EXPECT=matched; output-sha256=a1ce2c07a2a0a2e8b3240656a8d5e9a7da9fea02ad7676b2a4c325cc19f4be6d; output-bytes=172; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G6: the repository's byline check passes on every docs page, every starter and the Streamlit helper
  CHECK: node scripts/check-byline.mjs
  EXPECT: BYLINE OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=d985f8b2ac86be8c91623310008fa4dbae66855713beea1e79dedd07102e1ac5; exit=0; EXPECT=matched; output-sha256=77ad675cdb6069cd592fdffad51a55861b8ea6b506468198f7df170a37927265; output-bytes=157; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G7: npm run check fails when the byline loses "Built by" or rel="author", and check-byline catches a Streamlit helper without the website link
  CHECK: node history/rework/gates/negative.mjs byline
  EXPECT: BYLINE NEGATIVE CONTROLS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=05cb7db7aa8e75ba5c53d4df7de282b107d55089d26a4f531fce1a2a262622ba; exit=0; EXPECT=matched; output-sha256=b1dc5c4f18dda429db3a2e732f563554ea8921c984124e67da2cb52c8b07e1fb; output-bytes=274; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G8: every docs page and starter shows a complete byline outside any dialog, in the footer, at the end of a sidebar, after the main content or under the header of a page that does not scroll, and the Streamlit helper's HTML has the same parts
  CHECK: node history/rework/gates/render.mjs byline
  EXPECT: BYLINE PRESENT EVERYWHERE
  EVIDENCE: automatic-evidence=v1; definition-sha256=94b29d8e5522c2819c67c78697dafac66a203421bd3902db0317f668f0236ac9; exit=0; EXPECT=matched; output-sha256=387afddab1dd6a9bff0e0b0b0e0d661b49eb9ff8c650c2b25ac7b623efc8ecff; output-bytes=130; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G9: the app, dashboard and blank starters open with a How it works guide that passes the content check and the browser test
  CHECK: node history/rework/gates/guide.mjs
  EXPECT: GUIDE STARTERS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=f6c2b988e495d29e4021ea2b9c51eaa4febf7591a7c8b6e2eb30c275ae012410; exit=0; EXPECT=matched; output-sha256=1b1fd67c720fe6ce948163e7241aaa787891379f3c81933b12c079b0d359e9b7; output-bytes=283; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G10: npm run check fails when a starter's guide is retitled off the pattern or removed, and the guide's browser test fails when the guide cannot open
  CHECK: node history/rework/gates/negative.mjs guide
  EXPECT: GUIDE NEGATIVE CONTROLS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=84a64a4b208b9747726f4f8e66ef8387536c1c40bf693b4c4fbf1122c97ddf01; exit=0; EXPECT=matched; output-sha256=e7042ae21662c6c797805d57701b7b2b941dc73ebcab6546cda38f731400dc43; output-bytes=195; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G11: no page or starter requests anything but local files, and a vendored copy of dist/ and assets/ renders offline with every font family loaded
  CHECK: node history/rework/gates/render.mjs third-party
  EXPECT: NO THIRD-PARTY REQUESTS
  EVIDENCE: automatic-evidence=v1; definition-sha256=888d8a9730597c653a025cdcc6aff3b70ced519777836f417c9c11add924e9c7; exit=0; EXPECT=matched; output-sha256=8391fc3683d51f9400e88eb11cc96c83d337113dad283b8a83a69edf1413a999; output-bytes=233; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G12: every font is a local WOFF2 under assets/fonts/ with a licence beside it that names the family and allows redistribution
  CHECK: node history/rework/gates/fonts.mjs
  EXPECT: FONTS SELF-HOSTED AND LICENSED
  EVIDENCE: automatic-evidence=v1; definition-sha256=c3ba30732b179b3f971a33dd1c013a0b62a021e1c8f85e0a2b482881b4a1859b; exit=0; EXPECT=matched; output-sha256=0a573bbf7e1eca476bc2556244b84d2ef723983b4f9391ee5837d9f3ec78237e; output-bytes=165; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G13: every requirement in the brief is listed in REWORK.md with a check that npm run check or check:render runs, or with reviewed evidence
  CHECK: node history/rework/gates/records.mjs requirements
  EXPECT: REQUIREMENTS MAPPED TO CHECKS
  EVIDENCE: automatic-evidence=v1; definition-sha256=c2d27ca24d5ea1b44948d278aa26d3973d2f631b3408d88227656bff645bf8ce; exit=0; EXPECT=matched; output-sha256=eea0390a26d0f48f937d69d81447892e082a418a051d7b45361f14b9f179791d; output-bytes=93; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G14: every 1.x check, class root and rule function has a fate in the inventory, every kept or changed rule names a check that runs, and every drop carries Victor's approval
  CHECK: node history/rework/gates/records.mjs inventory
  EXPECT: INVENTORY ACCOUNTED FOR
  EVIDENCE: automatic-evidence=v1; definition-sha256=3f25994cb0e0cfae3109b8ca958ec0c66a36fabf0e77a25a8e7ddf8438406dda; exit=0; EXPECT=matched; output-sha256=b55cd83a694243ddf1788ec6bb92d9a3fd7fa13412b6fd9d094d51102f5fd743; output-bytes=158; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G15: every generated file matches its sources
  CHECK: node scripts/build.mjs --check
  EXPECT: BUILD UP TO DATE
  EVIDENCE: automatic-evidence=v1; definition-sha256=40d58e0dd4bdc595b57a373768a461f57203917838c94dcb4e7fc22fc68fd809; exit=0; EXPECT=matched; output-sha256=944f655850b2a471572665797c6f8e248b00ad2ab42040cd5df0aba7656d254b; output-bytes=96; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G16: npm run check passes, every step of its chain
  CHECK: node history/rework/gates/chain.mjs check
  EXPECT: NPM RUN CHECK PASSED
  EVIDENCE: automatic-evidence=v1; definition-sha256=5e32f2e6dd223bbc254946f1b7c309c2c1ea2018d96e6f4d129785d88fb6b06c; exit=0; EXPECT=matched; output-sha256=e9ff81ca9211aefa3717c1c4a2abc0a0913f5ed89a2f31e01e572bacc83cfd5f; output-bytes=57; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G17: npm run check:render passes, every step of its chain
  CHECK: node history/rework/gates/chain.mjs render
  EXPECT: NPM RUN CHECK:RENDER PASSED
  EVIDENCE: automatic-evidence=v1; definition-sha256=1bcdc2d93ca81966699bf0d39a17f0f68f033c2d0d27dc777fb8d88ffcc9a643; exit=0; EXPECT=matched; output-sha256=d9cbcc2264540f7186500d3515eebe1a016e5782f41a4a21082893f6995706bd; output-bytes=71; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G18: the committed tree, exported fresh, rebuilds to its own generated files, so none was edited by hand
  CHECK: node history/rework/gates/fresh-build.mjs
  EXPECT: FRESH BUILD MATCHES
  EVIDENCE: automatic-evidence=v1; definition-sha256=2a9dbd9a16a68c0da3a7099ae427db1f6ef3dd9ebe4905bf4193bf5a3c127f91; exit=0; EXPECT=matched; output-sha256=38fad15a2f93badb572c0b342707d54f00e8b83a425fc64b847ca691021f89d8; output-bytes=173; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G19: every check script changed since main is listed in REWORK.md with its reason
  CHECK: node history/rework/gates/records.mjs changed-checks
  EXPECT: CHANGED CHECKS LISTED
  EVIDENCE: automatic-evidence=v1; definition-sha256=003c2e2caa69f5ad43be9385843a8f9820c84e2acc8e4d957e4d9c09806e5a67; exit=0; EXPECT=matched; output-sha256=0ef1dfa3d888a4fa1604e8bcff86df71742e96eea676245de63212c35fb82041; output-bytes=91; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G20: Impeccable's Design Health Score in Phase 7 beats the Phase 1 baseline on every reviewed page
  CHECK: node history/rework/gates/records.mjs health
  EXPECT: HEALTH SCORES BEAT BASELINE
  EVIDENCE: automatic-evidence=v1; definition-sha256=675fd1ba97df12139ec296c4a3738b248a39044e06dc4d0d828395658d8976d5; exit=0; EXPECT=matched; output-sha256=fd3dca582b4c555727b09ad9630890d969b662608ef897125218945fb8596492; output-bytes=233; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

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
  EVIDENCE: automatic-evidence=v1; definition-sha256=9cef03b9f15b638885ecb8478327109b55629e155cdba3d40a2fe470bcc5e794; exit=0; EXPECT=matched; output-sha256=268e3135b4cae900b0591a4b90572299c704f3b83e54925ad2d76240da61e724; output-bytes=601; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G24: every final score and verdict in REWORK.md came from running the named skill on the rendered pages during the final verification, as its summary there shows
  EVIDENCE: manual: history/REWORK.md, Phase 7 final, names the methods and commits (round 1 on d3427a4, round 2 on 0a60cc2); the reports are in history/rework/phase7/ (critique, audit, detector, jobs-heuristics and jobs-heuristics-round-2), each written by a sub-agent from Playwright renders of the built pages on 7 December 2026.

- [x] G25: Impeccable's finish reviewer said ship on the four specimens and the four Phase 7 surfaces, or its open items are listed
  CHECK: node history/rework/gates/records.mjs finish
  EXPECT: FINISH REVIEW ACCOUNTED FOR
  EVIDENCE: automatic-evidence=v1; definition-sha256=1920b17b659b5ca4eeaf866595ad8c41edcc2603af1ed05e785aca42912e4ea0; exit=0; EXPECT=matched; output-sha256=ec1237a19718fdab3096628e6c377fd412b2b8332a5bdb64f873bad786a3343e; output-bytes=87; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G26: every unslop checklist item on the four starters and the home page passes or is answered with an approved choice
  CHECK: node history/rework/gates/records.mjs unslop
  EXPECT: UNSLOP ACCOUNTED FOR
  EVIDENCE: automatic-evidence=v1; definition-sha256=7ae71c03aabbebdaf2a362c503e43978093743b53bf236b26143571b1096fd20; exit=0; EXPECT=matched; output-sha256=39b25813792d62c332e0f4663016ec4922fc5fd6a298e22b62164a9ccc3fb6da; output-bytes=110; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G27: every finding of Hallmark's audit of the landing starter is fixed or answered with an approved choice
  CHECK: node history/rework/gates/records.mjs hallmark
  EXPECT: HALLMARK ACCOUNTED FOR
  EVIDENCE: automatic-evidence=v1; definition-sha256=32dfff682a52da28bccfd9725992317c967edb7cd6cfeb1a26faa9cbf15c0927; exit=0; EXPECT=matched; output-sha256=99358f3074ad6b1c4b711d2684e09ca14595689453937a10e5b006ed0673f655; output-bytes=93; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G28: DESIGN.md and .impeccable/design.json are committed, and every frontmatter colour is a light-theme semantic token with its value
  CHECK: node history/rework/gates/artefacts.mjs design-md
  EXPECT: DESIGN.md MATCHES TOKENS
  EVIDENCE: automatic-evidence=v1; definition-sha256=0cbd10caa170bc4e2f2cd09f0f9b5c7fde883c578201316e8be0e4319f8a46d3; exit=0; EXPECT=matched; output-sha256=1a10ad69d6118ca0b49c0619ca00ae0dffc9d890fc039c3a637292adc7929eda; output-bytes=151; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G29: node scripts/build.mjs --check fails when DESIGN.md's token block drifts from the tokens
  CHECK: node history/rework/gates/negative.mjs design
  EXPECT: DESIGN.md DRIFT CAUGHT
  EVIDENCE: automatic-evidence=v1; definition-sha256=a6ef4e0cf49da81c171b38492718ebacd014bcf8d7aaaa0e3ffd216b2b8a8974; exit=0; EXPECT=matched; output-sha256=2df45464bce14f7b5d6136335cfb094bc7a3390ad38d66d2ca082068732b1db8; output-bytes=145; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [ ] G30: egm-review-loop leaves no blocker or major finding open on DESIGN.md, the migration guide and the Vici skill
  CHECK: node history/rework/gates/records.mjs egm
  EXPECT: EGM NO BLOCKER OR MAJOR OPEN
  EVIDENCE: pending

- [x] G31: the vici plugin validates: listed from integrations/claude/ in .claude-plugin/marketplace.json, one skill, no bin/
  CHECK: node history/rework/gates/artefacts.mjs plugin
  EXPECT: VICI PLUGIN VALID
  EVIDENCE: automatic-evidence=v1; definition-sha256=aaf07b983815dacc5a4183af1b2e971fd2e6ced70a350a7bbd5bc537979a18ba; exit=0; EXPECT=matched; output-sha256=4c6f2c8a3ff612e22dc181a14ec54790a34053b8d75952208cd4a46baccb2f89; output-bytes=209; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G32: the Vici skill's references are generated by the build, so a hand edit to one fails build --check
  CHECK: node history/rework/gates/negative.mjs skill
  EXPECT: SKILL REFERENCES GENERATED
  EVIDENCE: automatic-evidence=v1; definition-sha256=91a2e0d854571e228f157e65181790b29648aa3b8677b818657716d66f6053c1; exit=0; EXPECT=matched; output-sha256=2bd731d4dfa1437559fdc5c8761418ea319aa8177e75c94b01d723fdf4cd92df; output-bytes=141; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G33: the page a fresh agent built with nothing but the Vici skill passes the byline, guide and writing checks
  CHECK: node history/rework/gates/artefacts.mjs skill-test
  EXPECT: SKILL TEST PAGE PASSES
  EVIDENCE: automatic-evidence=v1; definition-sha256=22e46a407e10b7d37110ebd47543275effde68447000f0e1520f8ab67e735fa6; exit=0; EXPECT=matched; output-sha256=9ce5a8a006e093fa54bc5a1e56e285ecdc3419b2c37277e80313c19ade0e13af; output-bytes=116; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G34: the Design System artifact named Vici is published from the head of rework/ground-up, with its address in REWORK.md
  EVIDENCE: published on 4 December 2026 from rework/ground-up@a077aca, the head when it was built (the commits after it change only rework/ and REWORK.md, which the system does not read): https://claude.ai/artifact/T29TnLHZTD9qnSuk5KskLW, version 1796347345-c250, 183 files and 123 assets, looked at in the type's own viewer in light and dark; REWORK.md records the address and what the system holds (Travel, "The Design System artifact")

- [x] G35: the diagram-design profile is committed as integrations/diagram-design/vici.md and every colour in it is a token value
  CHECK: node history/rework/gates/artefacts.mjs diagram-profile
  EXPECT: DIAGRAM PROFILE MATCHES TOKENS
  EVIDENCE: automatic-evidence=v1; definition-sha256=fa5c9711a1d444ca570c6d5b9ea1660644b5ed4598d310adc05bad48dd856317; exit=0; EXPECT=matched; output-sha256=4c94a05b226afd542de24abc9a04504ace7abb818ad373e2be83f84340466e00; output-bytes=98; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G36: the frontend-slides test deck of three slides was built from DESIGN.md, and REWORK.md reports what carried over
  EVIDENCE: built on 4 December 2026 with frontend-slides from DESIGN.md and no style previews: a title, the claim "38 of 53 gates met before the release" over a numbered line chart of the recorded gate counts, and a close with the byline; one self-contained file kept outside the repository and sent to Victor in the chat; rendered at 1920 × 1080, 1280 × 720 and 390 × 844 without overflow, overlap or errors; REWORK.md reports what carried over (Travel, "The frontend-slides test")

- [x] G37: llms.txt is generated by the build, so a hand edit fails build --check
  CHECK: node history/rework/gates/negative.mjs llms
  EXPECT: LLMS.TXT GENERATED
  EVIDENCE: automatic-evidence=v1; definition-sha256=24d4b90471ed3d0f392b55a0f145ea96d170fc76549c176798a86387d2598e1b; exit=0; EXPECT=matched; output-sha256=8cdbb2c35a6a4b0b965dbddfcefae6cdf9a18af1b27a2076dea4dc5bb086dadd; output-bytes=85; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G38: the version reads 2.0.0 in package.json, dist, the plugin and every pinned address, and no page names Vici 1.x
  CHECK: node history/rework/gates/release.mjs version
  EXPECT: VERSION 2.0.0 EVERYWHERE
  EVIDENCE: automatic-evidence=v1; definition-sha256=756e6067bb6c25e6776c37e7bf76709c3ff85f7b89b0e389560366e88f9dc297; exit=0; EXPECT=matched; output-sha256=ee1ec6ed61426eab15a0057fe9150715dc740b4bb899a6dc8bf120a9bd39302e; output-bytes=128; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G39: CHANGELOG.md has a 2.0.0 entry that lists the breaking changes and links the migration guide
  CHECK: node history/rework/gates/release.mjs changelog
  EXPECT: CHANGELOG 2.0.0 OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=ff926ffe8aa4bb9068f69df932baa8fa37e852f002e4b2e1ac9238d6b37c149d; exit=0; EXPECT=matched; output-sha256=5d84e2590f1484c97bfdf8df75b30bc3791d53432d8360427a025da75f3518bb; output-bytes=99; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G40: the migration guide names every 1.x class and custom property that 2.0 removes or renames
  CHECK: node history/rework/gates/release.mjs migration
  EXPECT: MIGRATION COVERS EVERY REMOVED NAME
  EVIDENCE: automatic-evidence=v1; definition-sha256=127c2dda2c8b7b572b249db0f77a10ec3d644f47c018d7e14606de797860b279; exit=0; EXPECT=matched; output-sha256=9f5f586c9df98e2511781eaa7a035cad2ce8dc6abd3c6ff0c2639e6096a1f871; output-bytes=137; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G41: V2_PLAN.md, REWORK.md and rework/ live in history/ before the final runs
  CHECK: node history/rework/gates/artefacts.mjs history
  EXPECT: RECORDS IN HISTORY
  EVIDENCE: automatic-evidence=v1; definition-sha256=2b564f66929ae8f411b1cfaafe7fd5b447c7edf55596fd8d582ba51b22f38b9f; exit=0; EXPECT=matched; output-sha256=78416fe3ffa6b2bd7756eaeb651f60c7e3b1357c46636f7924959c6398a93866; output-bytes=70; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G42: the pull request from rework/ground-up is open against main, ready for review and not merged
  CHECK: node history/rework/gates/artefacts.mjs pr
  EXPECT: PULL REQUEST READY, NOT MERGED
  EVIDENCE: automatic-evidence=v1; definition-sha256=6414e90907c01e809953e9b21b800bf07e99b1a653f6c8699ed79662841c9d92; exit=0; EXPECT=matched; output-sha256=648b4c5289e673b6e738795c8173cc1e4d3d35601b7e46ee90ccf5a5b216da05; output-bytes=146; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G43: Victor saw screenshots in light and dark at every stop
  EVIDENCE: manual: Stop 1 and Stop 2 as recorded in history/REWORK.md (specimens with light and dark shots, rework/specimens/shots/); Stop 3 on 7 December 2026: before-and-after shots in light and dark in PR #58's body (history/rework/phase7/shots/) and attached to the project thread's Stop 3 message.

- [x] G44: no built page links to the published docs or to a root-absolute path, so the site works from disk and on GitHub Pages
  CHECK: node history/rework/gates/artefacts.mjs relative-links
  EXPECT: DOCS LINKS RELATIVE
  EVIDENCE: automatic-evidence=v1; definition-sha256=99f8e0baf63046345253c06d26b93994936843ba7597cd02f80d960c4d87204b; exit=0; EXPECT=matched; output-sha256=f2a752ae0219cdf23e0044baefe358b6a3330d08d1d6d999306b0f916d8c770a; output-bytes=103; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G45: the four specimens of the chosen direction, rebuilt on the real system, and the challenger's four are in rework/specimens/ with light and dark screenshots
  CHECK: node history/rework/gates/artefacts.mjs specimens
  EXPECT: SPECIMENS PRESENT
  EVIDENCE: automatic-evidence=v1; definition-sha256=13ecbd664db71bc13869e2e413cbe21590765e27dbb255f836699ff239021beb; exit=0; EXPECT=matched; output-sha256=a24ec9e08c5c10d3fad59377ec829ff8ee233b00c78242e5d0de4623db565945; output-bytes=133; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G46: nothing that Fixed keeps changed without Victor's approval: the marks, the byline's required parts and the guide's content and behaviour
  EVIDENCE: manual: Phase 7's commits (4e4d302, 261bbd5, 0a60cc2 and the round 2 fixes) touch no file in assets/brand marks or the byline's source; the guide changed only the app starter's column label ("At the start"), sample content, not the guide's parts or behaviour; check-byline and the guide behaviour test pass in npm run check and check:render.

- [x] G47: npm run check fails when a box outside the allowlist (radio dot, switch thumb, spinner) gets rounded corners, and check-shape replaced check-hex in the chain
  CHECK: node history/rework/gates/negative.mjs shape
  EXPECT: SHAPE NEGATIVE CONTROLS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=4892e404e67e6c0958d72b0b5138ed77b396ff3d70d43db783e8afb13528f026; exit=0; EXPECT=matched; output-sha256=a8a9e235aea3bf9b4221a7ca1bff0b81d0b595027c1dbe3f4bc209ffc73524dc; output-bytes=162; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G48: every exhibit on the docs pages and starters has a numbered caption, a source line and at most one point, and check-exhibit fails on a planted exhibit without its source
  CHECK: node history/rework/gates/negative.mjs exhibit
  EXPECT: EXHIBIT NEGATIVE CONTROLS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=3ff2474a2f973bd018d8f957034504e77b9412e744e6f18863e7f0f61f42a3a0; exit=0; EXPECT=matched; output-sha256=6ee456cb57267442577e6cf44a948c37c17fd05d0f3fc771f643b35d9ec16303; output-bytes=167; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G49: no visible text under 13 px on any docs page or starter, in light and dark, at 375 and 1280 px
  CHECK: node history/rework/gates/render.mjs text-floor
  EXPECT: TEXT FLOOR OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=bf3dcd56b315b4bf90d2fb68b1c342ccadb601d38123b0035d6e2b730e7e6a4e; exit=0; EXPECT=matched; output-sha256=6d031919111a96f70c21450007f36dae328feaa12827a4dcbc65315621129569; output-bytes=116; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G50: in the app starter a decision moves a key figure and draws the highlighter, chips filter the table, Review opens the case, Approve can be undone, and under reduced motion the mark appears without animation
  CHECK: node history/rework/gates/render.mjs app
  EXPECT: APP STARTER BEHAVES
  EVIDENCE: automatic-evidence=v1; definition-sha256=ac57723c3097b7a1fd4092ec1470ad14da6ce45155f6f9c308ea192b43b1069b; exit=0; EXPECT=matched; output-sha256=fc586b5088d631c9deee477bc40a4c6ce7276a9a527c8ae28a6ba82e47220f12; output-bytes=233; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G51: the website address appears in no source file but src/brand/profile.json
  CHECK: node history/rework/gates/profile.mjs
  EXPECT: ADDRESS ONLY IN PROFILE
  EVIDENCE: automatic-evidence=v1; definition-sha256=d85492e5e9b5e002ac0011f7cf83b1b72b4da78660b38682e03bda6fc80443f9; exit=0; EXPECT=matched; output-sha256=4979a2eb7f26a241ad4697e8c08142d7e5a9edfccec1e3e5ea01b257d6341adc; output-bytes=116; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

- [x] G52: every 1.x docs address resolves: the page is kept, or a redirect page leads to its successor
  CHECK: node history/rework/gates/artefacts.mjs addresses
  EXPECT: EVERY 1.X ADDRESS RESOLVES
  EVIDENCE: automatic-evidence=v1; definition-sha256=3e9ac6bd971c6bb777af8693a835b80d422941bac33efb3a31d2080a4e760625; exit=0; EXPECT=matched; output-sha256=7ef41f42f9863fc8ccd260de0813f81a4e939c2f5257a8ff24ac635339776227; output-bytes=77; shell=/bin/sh; cwd=/home/claude/vicidesign; path=1de66b9c98f8/16 entries

ABANDON: G30 Victor accepted the EGM loop at round 6 on 7 December 2026: every Blocker and Major of rounds 1 to 6 is fixed and none is open, but no document had two clean rounds in a row (rounds 4 to 6 each found new ones at the scope of the round before's fixes); reported at Stop 3, with the nits left open in rework/egm/.
ABANDON: G21 Two improvement rounds ran in Phase 7 (7 December 2026); both read NOT DONE (7/10) for the home page and Getting started, failing three steps or fewer to core value and proud to sign. The brief's Definition of done ends the loop after two rounds; the open rows are in history/REWORK.md, Phase 7 heuristic findings, and reported at Stop 3.
ABANDON: G22 Round 2 of the Phase 7 heuristics found one severity 3 (Getting started's terminal Copy overwrote a starter chosen in step 1, a regression of round 1's fix). It is fixed, but the loop ends after two rounds, so no third verdict confirmed it, and the record keeps the severity 3 row; the trunk test passes on every page type. Reported at Stop 3.
