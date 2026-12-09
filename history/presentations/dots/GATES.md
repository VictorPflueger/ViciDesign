# Gates: dots on the deck's stage

OWNS: src/starters/deck.html, scripts/check-deck.mjs, src/docs/pages/start/presentations.html, CHANGELOG.md, history/presentations/dots/**, and every file `node scripts/build.mjs` writes from them

Scope: Victor, 9 December 2026, after pull request 70 merged: "Can we add dots to the right side so a viewer can keep track on which page he is (& how many are left / how many are already done)? The current one should be a little bigger." Run from the repository root.

## The dots

- [x] D1: on the stage the deck shows one dot a slide down the right edge, the slides before the current one filled, the current one larger, each named, and a click on a dot goes to its slide; the read view shows none; the deck check holds all of it and first catches a planted mistake, dots that run a slide ahead
  CHECK: node scripts/check-deck.mjs
  EXPECT: DECK OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=7bf0bd856a581bf9757c1088beffcacb64cc67fb3d951933eec911b274c96b82; exit=0; EXPECT=matched; output-sha256=d94720d8346388b00cf36d407fe4f3ae2d0418c5d46bde17f6ffd526db3995da; output-bytes=1399; shell=/bin/sh; cwd=/home/user/ViciDesign; path=7d49f41a8ca8/16 entries

- [x] D2: the deck check's self-test includes the dots mistake and its summary names the dots
  CHECK: node -e "const s=require('fs').readFileSync('scripts/check-deck.mjs','utf8');const ok=s.includes(\"['dots that run a slide ahead'\")&&s.includes('Eleven planted mistakes caught first: dots')&&s.includes('a dot goes to its slide');console.log(ok?'GATE DOTSCHECK OK':'missing')"
  EXPECT: GATE DOTSCHECK OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=22fda0e5dbcb99d325811e4e9a5c8f041406f0be86c3ed7d86859c7825bc29ec; exit=0; EXPECT=matched; output-sha256=894a8202e56a0c3d17746adc764b777e12cec7f388a39efa57ee3b2058448821; output-bytes=18; shell=/bin/sh; cwd=/home/user/ViciDesign; path=7d49f41a8ca8/16 entries

- [x] D3: Build a presentation explains the dots (what each state means, built from the contents, up to 16 fit, none in read or print) and its miniature shows them
  CHECK: node -e "const s=require('fs').readFileSync('src/docs/pages/start/presentations.html','utf8');const ok=/column of dots runs down the right edge/.test(s)&&/up to 16 fit the stage/.test(s)&&/The read view has no dots/.test(s)&&/the dots down its right edge, three filled and the fourth larger/.test(s)&&(s.match(/box-sizing:border-box; border:2px/g)||[]).length===12;console.log(ok?'GATE DOTSPAGE OK':'missing')"
  EXPECT: GATE DOTSPAGE OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=b4aac3c5c8edc7cacb3165eecc8b8a5af40f2878776e4d75b16bfba7e0dc829f; exit=0; EXPECT=matched; output-sha256=c8ed45f9505de2a559f121f71a9bdfe45cb9fb70f92d34183e9db7f0dc85b8f2; output-bytes=17; shell=/bin/sh; cwd=/home/user/ViciDesign; path=7d49f41a8ca8/16 entries

- [x] D4: CHANGELOG's Unreleased deck entry names the dots and the check's eleven planted mistakes
  CHECK: node -e "const s=require('fs').readFileSync('CHANGELOG.md','utf8').split('\n## ')[1];const ok=/column of dots down the right edge/.test(s)&&/eleven planted mistakes/.test(s)&&!/ten planted mistakes/.test(s);console.log(ok?'GATE DOTSLOG OK':'missing')"
  EXPECT: GATE DOTSLOG OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=a779071fe8501a82194858cc7d80b5607a25861bbdf6b2b3e29d6e71be8c1434; exit=0; EXPECT=matched; output-sha256=9ccf10a5c33bda8c07e20b87006a3c563bdc25f0cce7bec49e355bee9a25c667; output-bytes=16; shell=/bin/sh; cwd=/home/user/ViciDesign; path=7d49f41a8ca8/16 entries

## The whole system

- [x] D5: the build is up to date
  CHECK: node scripts/build.mjs --check
  EXPECT: BUILD UP TO DATE
  EVIDENCE: automatic-evidence=v1; definition-sha256=40d58e0dd4bdc595b57a373768a461f57203917838c94dcb4e7fc22fc68fd809; exit=0; EXPECT=matched; output-sha256=8248cb555c0ad0fa6696ec727c913d23306443bea69db682c56db5ea4194744c; output-bytes=96; shell=/bin/sh; cwd=/home/user/ViciDesign; path=7d49f41a8ca8/16 entries

- [x] D6: npm run check passes
  CHECK: npm run check
  EXPECT: INTEGRATIONS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=de135333256144771f953b4705a9f95c6a3820ed44657956bfabce0dbe984247; exit=0; EXPECT=matched; output-sha256=95b089b6f641f30cb3074f3a59a21b32948eefb745a13d03b23c4902c147f77b; output-bytes=11131; shell=/bin/sh; cwd=/home/user/ViciDesign; path=7d49f41a8ca8/16 entries

- [x] D7: npm run check:render passes, the deck check included
  CHECK: npm run check:render
  EXPECT: DECK OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=a5f87168ff30d21ba30ce2209713b8c65a3cf403afd1cd3096d0b5a06c573fa8; exit=0; EXPECT=matched; output-sha256=0a6a0ba2b0cdf66236b89b00302ac3d771766e11fa6a42ea8492438c045d8741; output-bytes=11308; shell=/bin/sh; cwd=/home/user/ViciDesign; path=7d49f41a8ca8/16 entries

- [x] D8: the deck copied as a new deck still passes the vici skill's check-page.mjs with --website
  CHECK: node history/presentations/gates.mjs newdeck
  EXPECT: GATE NEWDECK OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=ca6dbf03f72ec9d237f39b939bc962fa50ee98a355aefbb9135a3a953e00d4f1; exit=0; EXPECT=matched; output-sha256=730f97e57aa52c47f2d3d211b1d15b390b59059ddcd867992cb8977f89748ec2; output-bytes=16; shell=/bin/sh; cwd=/home/user/ViciDesign; path=7d49f41a8ca8/16 entries

## Delivery

- [x] D9: screenshots of a slide with the dots at 1920 × 1080 and 1280 × 720 in both themes, the title slide on the merlot ground and the read view, on the private artifact; a pull request from claude/project-thread-2h67ns lists the change and these gates
  EVIDENCE: 11 screenshots (slides 1 and 6 at 1920 × 1080 and 1280 × 720 in both themes, a dot's name on hover at 1280 × 720 in both themes, the read view at 375 px) on the private artifact https://claude.ai/artifact/4ajykzVDjUHc13yzzqwm1W; pull request opened from claude/project-thread-2h67ns, linked in the thread, not merged.
