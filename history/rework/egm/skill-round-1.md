# Goldfish review report: the Vici skill, round 1

- **Target:** `src/skill/SKILL.md` (generated into `integrations/claude/skills/vici/SKILL.md`), the whole file, with its script `src/skill/scripts/check-page.mjs`.
- **Reviewers:** egm-comprehension and egm-codebase-details, re-implementation standard. Both completed.
- **Context:** `src/tokens/tokens.json`, `dist/`, `DESIGN.md`.
- **Round result:** not clean (one Blocker, sixteen Majors). Decision gate: auto accept.
- **Note:** written after the round from the resolution notes. The reviewers' own reports were not kept, so the findings are grouped by subject and not attributed to a reviewer.

## Findings and resolution

| Id | Severity | Finding | Category | Resolution |
|---|---|---|---|---|
| skill-1-1 | Blocker | "A single-screen app carries [the byline] in the strip under the band" is wrong: the app starter puts it in the screen's foot. An agent following the skill builds the wrong screen. | PROPOSE FIX | Fixed: `.vc-screen__foot`, as the app starter does. |
| skill-1-2 | Major | Step 6 says the check lists every 1.x name, but it read only the HTML file. | PROPOSE FIX | Fixed in `check-page.mjs` (linked stylesheets and scripts beside the page, test first) and in step 6's words. |
| skill-1-3 | Major | "Source Sans 3 for everything else" is wrong: code is in Source Code Pro. | PROPOSE FIX | Fixed. |
| skill-1-4 | Major | "Both themes read every token" is wrong: the themes set the colour tokens; space and type tokens are the same in both. | PROPOSE FIX | Fixed: "each theme sets every colour token". |
| skill-1-5 | Major | The policy check isn't listed among the checks, and nothing says that the blank starter's policy blocks style attributes, so a bar's `--value` written in the markup silently fails. | PROPOSE FIX | Fixed: step 6 lists the policy check; Your own CSS says to set `--value` with `style.setProperty()` under that policy. `check-page.mjs` also runs the policy check for a policy written in single quotes now (test first). |
| skill-1-6 | Major | "Done when the last line reads PAGE OK" is weaker than the brief, whose checks include storage and record ids that `check-page.mjs` doesn't run. | PROPOSE FIX | Fixed: PAGE OK covers the markup; a prototype also passes the brief's storage and record-id checks, linked. |
| skill-1-7 | Major | The toolchain is unstated: git, Node.js 18 or later, Playwright with Chromium for the guide test. | PROPOSE FIX | Fixed. |
| skill-1-8 | Major | The guide test hard-codes English ("1 of N", "How it works", "Start"), so a German guide fails it; it crashes on a page without a guide; module pages need http; its pass line is unnamed. | PROPOSE FIX | Fixed in `check-guide-render.mjs`: it reads the guide's own words and fails in one line without a guide, with a `--self-test` in `check:render` (test first); step 6 names GUIDE BEHAVIOUR OK and the address for a page served over http. |
| skill-1-9 | Major | The clone's life cycle: a `../ViciDesign` already there, the version to check, `mkdir` failing on an existing `vici/`. | PROPOSE FIX | Fixed: fetch the release into an existing clone, check `package.json` either way, `mkdir -p`. |
| skill-1-10 | Major | Step 3 copies the starter over `index.html`, so an existing page is overwritten. | PROPOSE FIX | Fixed: a new page only, never over an existing `index.html`; an existing page skips step 3. |
| skill-1-11 | Major | Challenges, showcases and reports have no starter or place in the table, and "prototype" is used for all four surfaces without saying so. | PROPOSE FIX | Fixed: a challenge or showcase takes the starter of what it shows; a report is what a run ends in; "prototype" covers the four. |
| skill-1-12 | Major | Which wins where the skill and the brief differ is unstated. | PROPOSE FIX | Fixed: the brief wins. |
| skill-1-13 | Major | The screen's frame (`vc-screen`) has no row in step 4's table, though every single-screen prototype uses it. | PROPOSE FIX | Fixed: a row linking Layout's Screen section. |
| skill-1-14 | Major | Nothing says that markup inserted by a script needs `Vici.init()`, that the guide opens once per tab, or how a page sets its first theme. | PROPOSE FIX | Fixed: a section "Your own script". |
| skill-1-15 | Major | Your own CSS is inaccurate against the system: "every value from a token", 1 px rules only, 40 px targets without the 32 px small size, and no shadow transitions. | PROPOSE FIX | Fixed: colour, space and type size from tokens; Vici's own 2 px and 3 px marks; 32 px on a dense screen; colour, opacity, shadow and transform, never a size or position. |
| skill-1-16 | Major | diagram-design is presented as part of the skill; it is a separate skill that may not be installed. | PROPOSE FIX | Fixed: a separate skill, with what to do without it. |
| skill-1-17 | Major | "links ... to Victor's other work" is unclear: which links, where. | PROPOSE FIX | Fixed: the page links its sources; its byline links Victor's LinkedIn and website. |
| skill-1-18 | Nit | `check-page.mjs`'s `VICI_DIR` and exit code are undocumented. | PROPOSE FIX | Fixed in step 6. |
| skill-1-19 | Nit | The 1.x "lilac" wording survives in the guide's German example and in a check's message. | PROPOSE FIX | Fixed in `components/guide.html` and `scripts/lib/live.mjs`. |
| skill-1-20 | Nit | The AI notice has no link to its markup. | DECLINE | Open: the feedback components row covers it. |
| skill-1-21 | Nit | `vici-theme.js` isn't named in the skill. | DECLINE | Open: the starters and the existing-page lines carry it. |
| skill-1-22 | Nit | The generated SKILL.md doesn't say it is generated. | DECLINE | Open: the build's check fails any hand edit to the generated copy. |
