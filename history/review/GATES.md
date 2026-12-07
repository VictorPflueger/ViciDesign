# Gates: review and rework of Vici 2.0 after PR 58

OWNS: src/docs/**, src/starters/**, src/css/**, index.html, starters/**, start/**, components/**, guidelines/**, brand/**, dist/**, integrations/claude/skills/vici/references/**, llms.txt, CHANGELOG.md, changelog.html, assets/docs/**, history/review/**

Scope: fix what the review of Vici 2.0 found (home, landing and app starters, accessibility), with every existing check still green.

- [x] G1: the home page shows how to get vici/ (Get Vici first, clone and copy commands, the release ZIP, a link to Getting started) and its lede points there
  CHECK: node history/review/check.mjs home-get-vici
  EXPECT: HOME GET VICI OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=d53f472eddd11fccc7f94563ee19c2759504aadf926fd511dde85f388316c4b6; exit=0; EXPECT=matched; output-sha256=376e10b12f7af246aea12ef06b8a7f832bfb006d07dffea1a50cb3781089fde9; output-bytes=17; shell=/bin/sh; cwd=/home/user/vicidesign; path=6043f7cb0c32/16 entries

- [x] G2: the home lede keeps to 76 characters a line at 1280, 1440 and 1920 px
  CHECK: node history/review/check.mjs home-measure
  EXPECT: HOME MEASURE OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=630f358cc2e3517adae5f21f19bcfc17d14bd1f1b16f7c1825c8eacfde48ac7d; exit=0; EXPECT=matched; output-sha256=6a40872f37d9a6dc86dd0e462a148dbf9102b6cac42c048c70df087e77bae391; output-bytes=113; shell=/bin/sh; cwd=/home/user/vicidesign; path=6043f7cb0c32/16 entries

- [x] G3: the landing starter's claim is on the type ramp (6xl) and at most 64 px, near the brief's 58 px
  CHECK: node history/review/check.mjs landing-claim
  EXPECT: LANDING CLAIM OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=cd02ba19c600a817ec1dcccceded8abf3de3854bc7d0086cf1d14a6907ed1da7; exit=0; EXPECT=matched; output-sha256=d0967177a9e942574dcb879905f4a491e63283494ec303f8077cad395ad33434; output-bytes=119; shell=/bin/sh; cwd=/home/user/vicidesign; path=6043f7cb0c32/16 entries

- [x] G4: the landing starter's close actions all have a visible edge and every row of them starts on one left edge, on a phone too
  CHECK: node history/review/check.mjs landing-close
  EXPECT: LANDING CLOSE OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=e186923f38602b9069af417fa179699c61ae535768571ab0c843c6167c2d2c09; exit=0; EXPECT=matched; output-sha256=033ad9c48152c8dd9f633d1625203a914b97c74c5584937ef3c480c4bf10ac11; output-bytes=117; shell=/bin/sh; cwd=/home/user/vicidesign; path=6043f7cb0c32/16 entries

- [x] G5: in the app starter, no invoice name in Exhibit 3.2 wraps and the table does not overflow at 1200, 1280 and 1440 px
  CHECK: node history/review/check.mjs app-flags
  EXPECT: APP FLAGS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=83bd98dd9e2e26180fed13f20dcb695d883a998f421c1d7da1e30548d210bb2b; exit=0; EXPECT=matched; output-sha256=0bbc8d0f9c583ac52304f86f8cddb8121e2fee3b3e8761eb5a733e7f4abd3149; output-bytes=148; shell=/bin/sh; cwd=/home/user/vicidesign; path=6043f7cb0c32/16 entries

- [x] G6: axe finds no WCAG 2.2 AA or best-practice violation on any built page, light and dark, desktop and phone
  CHECK: node history/review/check.mjs axe index.html 404.html changelog.html brand/logo.html brand/profile-links.html components/actions.html components/classes.html components/content.html components/data.html components/exhibits.html components/feedback.html components/forms.html components/framework.html components/guide.html components/navigation.html components/overlays.html components/report.html guidelines/accessibility.html guidelines/colour.html guidelines/data-viz.html guidelines/elevation.html guidelines/form.html guidelines/hexagon.html guidelines/icons.html guidelines/layout.html guidelines/motion.html guidelines/principles.html guidelines/typography.html guidelines/writing.html start/getting-started.html start/integrations.html start/licence.html start/migration.html start/prototypes.html start/starters.html start/theming.html start/tokens.html starters/app.html starters/blank.html starters/dashboard.html starters/landing.html
  EXPECT: AXE OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=4df2ed3a7ab25f2bed788e2143dec3ab723dd1a05e9ace3dd6ff94972f45b274; exit=0; EXPECT=matched; output-sha256=0cda4f2f375483bf0746ab425a7266fff810fb0faadbf5772e355873fe856a8c; output-bytes=43; shell=/bin/sh; cwd=/home/user/vicidesign; path=6043f7cb0c32/16 entries

- [x] G7: every existing static check still passes
  CHECK: npm run check --silent
  EXPECT: INTEGRATIONS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=95e611a4cd4ad373bea3d58948cbe46b12efe2e75a06a9204f62441af714407a; exit=0; EXPECT=matched; output-sha256=bf99d50526605d824773a9e2f3ee2a41e64888be203bb762c1db822d23b3efff; output-bytes=9277; shell=/bin/sh; cwd=/home/user/vicidesign; path=6043f7cb0c32/16 entries

- [x] G8: every existing render check still passes
  CHECK: npm run check:render --silent && echo RENDER CHECKS PASSED
  EXPECT: RENDER CHECKS PASSED
  EVIDENCE: automatic-evidence=v1; definition-sha256=98d98324048c67df41551c3a29213f8b3316ed0961714fbaae3ae8c09389f310; exit=0; EXPECT=matched; output-sha256=98080cd2d0a61b1ad94edf6c53ded04a2acf74bdec0ccfec306453760d3d5acb; output-bytes=8949; shell=/bin/sh; cwd=/home/user/vicidesign; path=6043f7cb0c32/16 entries

- [x] G10: the numbers under a bars exhibit's track never touch or overlap, at any width the starters and the Exhibits page are shown at
  CHECK: node history/review/check.mjs bars-axis
  EXPECT: BARS AXIS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=37adcaacd4aafb36e369dee5254b2ad6bca3afb8f6100bfd2f2b06377c271a3b; exit=0; EXPECT=matched; output-sha256=fe9ae08eb2308ecb6c73bc42da4376261c45d7c09ef26f78d9286a6b4a949e66; output-bytes=56; shell=/bin/sh; cwd=/home/user/vicidesign; path=6043f7cb0c32/16 entries

- [ ] G9: the release tag v2.0.0 exists on GitHub, so the docs' clone command, ZIP link and jsDelivr lines work
  EVIDENCE: pending

ABANDON: G9 Victor decided on 7 December 2026 to leave the v2.0.0 tag for now, and GitHub refuses tags from this sandbox; until he creates the release on main, the clone command and the latest-release link 404.
