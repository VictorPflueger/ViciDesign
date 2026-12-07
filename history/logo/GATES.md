# Gates: Square Vertex, Victor's marks drawn for Vici 2.0

OWNS: scripts/lib/logos.mjs, scripts/brand/**, scripts/check-logo.mjs, scripts/check-docs.mjs, src/brand/wordmarks.json, src/docs/pages/brand/**, src/docs/pages/start/licence.html, assets/logo/**, README.md, PRODUCT.md, CHANGELOG.md, history/logo/**, and the files the build regenerates from them

Scope: every logo in assets/logo/ is redrawn in the direction Victor chose on 7 December 2026 (A, Square Vertex), the docs describe it, and the system's checks pass.

- [x] G1: Victor chose the direction from three concepts before anything was built
  EVIDENCE: three concepts (A Square Vertex, B Highlighted V, C Vi with the point) shown as a concept sheet in the project thread; Victor picked "A · Square Vertex" on the decision card on 7 December 2026, 13:09 UTC, before the branch was created

- [x] G2: the current marks (symbol, small cut, app icon, favicon) are drawn only from four-sided shapes on the square-and-60° lattice, the brand page shows every file, and the check fails on a planted hexagon and on the archived hexagon Vertex
  CHECK: node scripts/check-logo.mjs
  EXPECT: SQUARE VERTEX OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=cb39f98ea2086a8c202962c43f71ec9ad0aaa4636aff6a42e8338a3249d3a215; exit=0; EXPECT=matched; output-sha256=9658c551c88ec1108408360454fa8d48dc026753fe71c9a695ffce4de0c7741c; output-bytes=544; shell=/bin/sh; cwd=/home/user/vicidesign; path=e6ab1b120421/16 entries

- [x] G3: the generated files are what the sources write (no stale or hand-edited logo)
  CHECK: node scripts/build.mjs --check
  EXPECT: BUILD UP TO DATE
  EVIDENCE: automatic-evidence=v1; definition-sha256=40d58e0dd4bdc595b57a373768a461f57203917838c94dcb4e7fc22fc68fd809; exit=0; EXPECT=matched; output-sha256=bb9adb47e22eb103c91a05946b69f36dfc8e7789765896a833297bb8a542c368; output-bytes=96; shell=/bin/sh; cwd=/home/user/vicidesign; path=e6ab1b120421/16 entries

- [x] G4: the whole static suite passes
  CHECK: npm run check
  EXPECT: INTEGRATIONS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=de135333256144771f953b4705a9f95c6a3820ed44657956bfabce0dbe984247; exit=0; EXPECT=matched; output-sha256=7181f918a02008d8ec7b92933bbffd0ac3beff5636b486558b74cf516531e148; output-bytes=9953; shell=/bin/sh; cwd=/home/user/vicidesign; path=e6ab1b120421/16 entries

- [x] G5: the rendered suite passes with the new band mark
  CHECK: NODE_PATH=/opt/node22/lib/node_modules npm run check:render
  EXPECT: GUIDE BEHAVIOUR OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=7ca85fc40932b2dfb6cde9558296417454d0b5deb4e7813dbecf68ad21ebd519; exit=0; EXPECT=matched; output-sha256=487218baa36448aa10ab8c45368acd1fcf3e91171e043e5cb1687e39b4267335; output-bytes=9556; shell=/bin/sh; cwd=/home/user/vicidesign; path=e6ab1b120421/16 entries

- [x] G6: the marks were rendered and looked at: the size ladder, the pixel test, one colour, reversed, the docs band light and dark, the Logo page
  EVIDENCE: logo-design preview_sheet.py on vertex/color, vertex/small-color and monogram/color, screenshotted and read; the regular cut loses its counters at 16 px, which is why the small cut exists and draws the favicon and the 26 px band mark (changed after seeing the band); svg_audit.py scores 99/100 for every Vertex file, the monogram's only warning is the typeface's own V angles; brand/logo.html, index.html (dark) and starters/landing.html screenshotted with Playwright and read
