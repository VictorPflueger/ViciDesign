# Gates: Square Vertex measured against modern logo standards, and reworked where it fell short

OWNS: scripts/lib/logos.mjs, scripts/brand/**, scripts/check-logo.mjs, src/brand/**, src/docs/**, assets/logo/**, assets/brand/icons/**, history/logo/**, CHANGELOG.md, and the files the build regenerates from them

Scope: the audit in history/logo/AUDIT.md scores the set with the logo-design critique, test sheet and library, the brand skill's usage rules, design critique and accessibility review, and every shortfall it lists is fixed in the files or the docs, or handed to Victor with a reason.

- [x] G1: the audit exists, scores all ten logo-design dimensions and lists every finding with its fix or hand-off
  CHECK: node history/logo/audit-check.mjs
  EXPECT: AUDIT COMPLETE
  EVIDENCE: automatic-evidence=v1; definition-sha256=6030f5e520c944ba964de3ec0060e728bfc032000eedb698e37a5f87a62bc8aa; exit=0; EXPECT=matched; output-sha256=2fd6b8de50a02f72f700f6260a42c1b1d09b55ab72952e94bc94c80067e99503; output-bytes=103; shell=/bin/sh; cwd=/home/user/vicidesign; path=de5b9e9dfebd/16 entries

- [x] G2: the full variant set exists: horizontal and stacked lockups, symbol, wordmark and monogram each in colour, dark, one-colour black and one-colour white
  CHECK: node scripts/check-logo.mjs
  EXPECT: VARIANT SET OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=a3a13c0fa169497597d0d138618aa39e8c5a6fa98b4d182d08687deadd68f85c; exit=0; EXPECT=matched; output-sha256=84b3f4fd63b2764c56a8272e2c22023b94d24a13517538c0df28ffba36723f7b; output-bytes=938; shell=/bin/sh; cwd=/home/user/vicidesign; path=de5b9e9dfebd/16 entries

- [x] G3: the reversed versions are optically thinned against irradiation, and the symbol and the app icon stay inside the circle and maskable safe zones
  CHECK: node scripts/check-logo.mjs
  EXPECT: OPTICS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=8b5bc446126a4015d4092781140721a8a5680bbaaf3b09a406e53adf065438d3; exit=0; EXPECT=matched; output-sha256=84b3f4fd63b2764c56a8272e2c22023b94d24a13517538c0df28ffba36723f7b; output-bytes=938; shell=/bin/sh; cwd=/home/user/vicidesign; path=de5b9e9dfebd/16 entries

- [x] G4: the web icon set (favicon.ico with 16, 32 and 48, apple-touch-icon 180, icons 192 and 512, a maskable 512) exists at the right pixel sizes, was rendered from the current SVGs, and the docs pages link the touch icon
  CHECK: node scripts/check-logo.mjs
  EXPECT: WEB ICONS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=cb0a4977796dcdd08d6c11f5add5878c301e654ea7dece34b52e029e9df5036b; exit=0; EXPECT=matched; output-sha256=84b3f4fd63b2764c56a8272e2c22023b94d24a13517538c0df28ffba36723f7b; output-bytes=938; shell=/bin/sh; cwd=/home/user/vicidesign; path=de5b9e9dfebd/16 entries

- [x] G5: the whole static suite passes
  CHECK: npm run check
  EXPECT: INTEGRATIONS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=de135333256144771f953b4705a9f95c6a3820ed44657956bfabce0dbe984247; exit=0; EXPECT=matched; output-sha256=596bc1132cdc9accd2ee95de9a634b4f8c56bf4476c9f4da7eb82da760860a5b; output-bytes=10551; shell=/bin/sh; cwd=/home/user/vicidesign; path=de5b9e9dfebd/16 entries

- [x] G6: the rendered suite passes
  CHECK: NODE_PATH=/opt/node22/lib/node_modules npm run check:render
  EXPECT: GUIDE BEHAVIOUR OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=7ca85fc40932b2dfb6cde9558296417454d0b5deb4e7813dbecf68ad21ebd519; exit=0; EXPECT=matched; output-sha256=b33733c5c9e27c99daa0d769a16aa5ce9a734502bf8d918af62941a625a7715b; output-bytes=9556; shell=/bin/sh; cwd=/home/user/vicidesign; path=de5b9e9dfebd/16 entries

- [x] G7: the reworked marks were rendered and looked at on the logo-design test sheet and the Logo page
  EVIDENCE: every current SVG on one sheet (colour, dark, black, white, horizontal and stacked lockups, tiles); the stacked lockup and the monogram tile at 24, 32 and 64 px (the stop now reads at 24); the PNG set (apple-touch-icon, favicon 16 and 32, monogram 512, lockup 1200) composited and read; brand/logo.html screenshotted full page with Playwright and read: the four-colourway plates, stacked plates, raster table and head snippet render; the app icon's smaller symbol checked against the maskable circle by check-logo (47.8 of 48)
