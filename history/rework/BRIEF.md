ViciDesign, rebuilt from the ground up
Goal

Rebuild ViciDesign from first principles as its next major version: a new visual world, the system rebuilt around it, the documentation site and the four starters rebuilt by the system's own rules, and Vici made available to every future Claude session. Everything about the look is open, hexagons and merlot included. Only what's under Fixed stays. Treat today's look as evidence of what Vici is for, never as the model for what it becomes.

Use my installed skills where each is strongest (see Skills: who leads what), name the skill whenever you use one, and follow each skill's own process for its step unless this prompt overrides it.

This replaces the 2.0 plan in V2_PLAN.md. Its no-list no longer applies. Its findings, its byline and How it works sections and the work already merged are evidence to build on. Where this project's instructions, files or notes still say that hexagons, merlot or Inter must stay, this prompt overrides them.

About Vici and me
I'm a consultant for data science and AI at Detecon (Deutsche Telekom). I build agentic-AI prototypes, demos and challenges that partners and clients see in meetings or open from a link. Colleagues judge my work through them and through Vici's documentation. Vici is mine, not Detecon's or Telekom's: no magenta, and nothing that borrows their corporate design.
Vici is my personal design system: one stylesheet, an optional script, tokens, icons, starters and generated themes for Power BI, Streamlit, Python and Tailwind. Repository: https://github.com/VictorPflueger/ViciDesign (public; the docs run on GitHub Pages from main).
Only I and the AI agents working for me build with Vici. I come back to it after weeks on other work; agents start every session cold and need exact tokens, class names, rules and copyable code.
My portfolio site lists 13 prototypes: https://victorpflueger.github.io/VIP/prototypes.html. The prototypes built on Vici keep a pinned copy of it in a vici/ folder, so nothing you change here breaks them. They move to the new version later, in their own repositories. Don't touch them in this project.
Read in full: PRODUCT.md, V2_PLAN.md, README.md and the Unreleased part of CHANGELOG.md. Skim src/tokens/tokens.json, src/css/, src/js/vici.js, src/docs/pages/, src/starters/, scripts/ and integrations/ for their structure, and open a file when a step needs it.
Fixed
My logo and personal marks. The files in assets/logo/ (Vertex, the wordmarks and the five monograms) and my portrait in assets/brand/ stay byte-identical at their current paths. The build generates assets/logo/ from scripts/lib/logos.mjs and src/brand/wordmarks.json, so change those only where the themed copy below needs new token names, and diff assets/logo/ against main after every build. Never redraw, recolour or crop a mark. The themed inline copy of Vertex that the build puts in page headers may take the new theme's text colour; its goal node keeps #c77d74. A direction may choose which existing variant it uses (colour, dark, mono or tile) and has to look right beside it. Vertex is drawn in merlot #250010 with a pastel goal node, so a direction that leaves merlot must still sit well next to it.
"Built by" on every surface. Its look may change completely; today it shows my portrait in a hexagon, and the direction decides its new form. What stays: it says plainly that I built it, names me unmistakably, links to my LinkedIn and to my website, gives both links rel="author" and takes the addresses only from src/brand/profile.json. It sits at the end of a page, in the footer or at the bottom of an app's sidebar; a single-screen app that doesn't scroll may carry it in a strip under its header. Never inside the guide or a dialog. A surface that can't hold links says "Built by Victor Pflüger" with the website address. scripts/check-byline.mjs keeps failing the build when a docs page, a starter or the Streamlit helper integrations/streamlit/vici_byline.py lacks it. Section 2 of V2_PLAN.md has the details.
The How it works guide. Every prototype, demo, challenge and showcase opens with it. Websites and other pages don't: my personal site, the Vici docs and the landing starter. Its look, class names and markup may change completely; its content and behaviour stay as section 3 of V2_PLAN.md and src/docs/pages/components/guide.html define them: the titles "How the prototype works", "How the demo works", "How the challenge works" and "How the showcase works", with their German forms; chapters what first, how second and present last, three to eight in all; a presenting chapter of three to seven steps, each naming what to show, one sentence to say and its minutes; the copy rules; modal behaviour, focus, Escape, the chapter rail and the count; opening once per tab, with ?guide=0 and ?guide=present; every built-in word translatable. scripts/check-guide.mjs and scripts/check-guide-render.mjs keep enforcing it.
Open

Everything else about the look and the system: the form language (the hexagon can stay, change or go), the palette with merlot, the fonts with Inter, spacing, shape, elevation, motion, the icons, how components are built and named, the structure of the docs and the job of the home page. Renaming vc-* classes and tokens is allowed, because this is a major version with a migration guide.

Requirements that come from how Vici is used

Keep these unless you argue for a change in the plan and I approve it.

Plain HTML and CSS with an optional script. No framework, and nothing to install or build for the people using it. It works from a vendored vici/ copy and offline.
Vici itself loads nothing from a third-party host, because some prototypes run under a content security policy that allows only their own files. Fonts and icons are self-hosted under licences that allow redistribution, such as the OFL. Get font files from npm or GitHub (for example @fontsource packages); other hosts are usually blocked in this sandbox. Loading Vici from jsDelivr stays an option for pages that allow it.
WCAG 2.2 AA for every colour pair the system defines, in every theme, checked by the build; full keyboard use; visible focus; reduced motion; Windows contrast themes; reflow at 320 px.
Light and dark themes, because my prototypes are shown on projectors, laptops and phones.
British English and German, with every built-in word translatable.
Data first: tabular figures where numbers live, a chart palette that colour-blind viewers can tell apart, and every number with its unit.
Reports print cleanly.
Every rule that can be checked has a check in npm run check.
What carries over: behaviour my prototypes taught Vici

The checks in scripts/ and the Unreleased entries in CHANGELOG.md hold rules learned from reviews of real prototypes: the AI notice before a live model run, the content security policy in the blank starter, session-only storage of keys and inputs, the live-run dialog, names instead of ids, a count that opens what it counts, key figures that never contradict the screen, hover that only adds, targets of at least 40 px, the writing rules and printable reports. The components built for them (risk matrix, horizon strip, framework view, drop zone, ring and the rest) carry over too. Keep each rule and re-express it in the new world; drop one only with a written reason in the plan that I approve. The agent brief on Build a prototype (src/docs/pages/start/prototypes.html) carries over as well.

Some checks enforce today's look: scripts/check-hex.mjs, the hexagon and roundness tests in scripts/check-render.mjs, the merlot values that scripts/check-tokens.mjs and scripts/check-integrations.mjs expect, and the three families scripts/check-fonts.mjs requires. Where the approved direction retires such a rule, replace the check with one for the new rule and list it in the plan. That isn't weakening a check.

Skills: who leads what
impeccable is the lead designer from start to finish: context once per chat, init, its new-work flow for a replacement world with concept-seed, shape, its refine and fix commands while building (extract, typeset, layout, colorize, distill, clarify, harden, adapt, polish), critique and audit, detect on changed pages, its finish reviewer, and its documenter, which writes DESIGN.md. Read its craft floor before every UI edit, as it asks.
ux-design:web-typography chooses and pairs the faces, sets the type scale and loads the fonts; ux-design:refactoring-ui sets the spacing, colour and depth scales and the hierarchy of components.
ui-ux-pro-max supplies its design-system references for three token layers (primitive, semantic, component) and its --domain searches (ux, typography, color, chart) to widen options and check work. Never take a direction from its --design-system output: for a product like this it returns category defaults, such as a violet "AI-native" palette or an indigo hero-features-CTA page, the rut Impeccable's process exists to avoid. Never use --persist.
ux-design:microinteractions and ux-design:design-everyday-things define the states, feedback, affordances and motion of every component; data:data-visualization sets the chart palette and the data visualisation rules.
hallmark audits the landing starter, which Impeccable builds; unslop audits each finished starter and the docs home page and fixes what it finds.
ux-design:steve-jobs-design-review and ux-design:ux-heuristics give the verdicts before and after.
code-craftsmanship:technical-documentation shapes the docs, the changelog and the migration guide; humanizer goes over all prose before it ships.
mattpocock-skills:writing-for-agents and skill-creator write what agents read: the agent brief, llms.txt and the Vici skill.
diagram-design draws the docs' diagrams in a Vici profile; frontend-slides proves a deck can be built from DESIGN.md; egm-review-loop (EGM) reviews the key documents with fresh eyes.
superpowers:writing-plans writes the plan, andrej-karpathy-skills:karpathy-guidelines governs code changes, superpowers:verification-before-completion comes before every claim, and unlazy turns the Definition of done into gates.
When skills disagree

Precedence, highest first: (1) Fixed, the requirements and the carried-over rules, and accessibility never loses; (2) the direction I choose, recorded as Impeccable's direction contract; (3) DESIGN.md, once written; (4) each skill's defaults, bans and checklists. A ban on a font, italics, capitals or gradients gives way to a choice I approved; record each such override in REWORK.md.

One design contract. DESIGN.md at the repository root, in the DESIGN.md format Impeccable writes, with its sidecar .impeccable/design.json; commit both. Its documenter writes it at the end of Phase 4 from the built world. Then add a check to node scripts/build.mjs --check that verifies its frontmatter, which carries the light theme, against src/tokens/tokens.json; name the frontmatter colours after the semantic tokens so the check can map them. No skill writes a second contract: no ui-ux-pro-max MASTER.md, and no Hallmark brand spec.
One interview and one direction round, both Impeccable's. This prompt is the approved brief. For superpowers, its brainstorming design doc is the direction contract plus REWORK.md, its hard gate is my approval of the plan at Stop 2, and plans go in REWORK.md instead of docs/superpowers/. Unslop and Hallmark work inside the locked direction; neither opens a direction round of its own.
Hallmark audits, never builds. A Hallmark build brings its own scaffold (tokens.css, base.css) and stamps beside Vici's stylesheet. Run /hallmark audit starters/landing.html on the built landing starter only; it changes no files. Fix what it finds in the page's own CSS, and answer in REWORK.md a finding that conflicts with an approved choice. Its 80-word and hero rules don't apply to docs pages.
Unslop in polish mode. It fixes what its audit finds on screens built in the new world and keeps the world.
EGM refuses the Skill tool. Find egm-review-loop's SKILL.md in the egm plugin folder, follow it in this chat and dispatch its reviewers from here. It has no in-thread fallback: without subagents, skip it and tell me.
When a skill asks

Answer these yourself; ask me only what this prompt leaves open.

Impeccable's init, critique and shape: answer from this prompt and Phase 1; shape's confirmation comes to me with the plan at Stop 2.
Impeccable's finish reviewer judges the four specimens in Phase 4, and in Phase 7 the docs home page, Getting started or its successor, the app starter and the landing starter. After its second rebuild verdict, or a round that fixes nothing, end that review loop, list what's open in REWORK.md and continue.
Impeccable's documenter: overwrite at the end of Phase 4, because the world is new; refresh in Phase 6.
unslop: just do it. Its direction is the locked one, so skip its direction stop.
superpowers:writing-plans: execute inline with superpowers:executing-plans, in the clone on rework/ground-up with no extra worktree. Its ledger under .superpowers/ doesn't survive a new chat, so copy each Task N: complete line into the status in REWORK.md; a new chat resumes from those lines and git log. When finishing-a-development-branch asks, keep the branch and the draft pull request; never merge.
egm-review-loop, with full file as the target each time: DESIGN.md and the Vici skill get the reviewers comprehension and codebase_details with the re-implementation-standard; the migration guide gets comprehension and implementation_readiness with the implementation-readiness-standard; the context is src/tokens/tokens.json, dist/ and DESIGN.md. The configuration is confirmed; answer "auto accept" at its decision gates. Nits may stay open; list them.
diagram-design: approve the extracted Vici tokens yourself, set Font source: system and inline the SVG so the page's own fonts apply, save the profile as vici, and verify each diagram yourself in a screenshot.
The Design System type: bring in the tokens, fonts, logos, icons and the docs as its README, with components as static previews, named "Vici", built from the head of rework/ground-up. Re-sync it after I merge.
frontend-slides: a speaking deck of three slides about Vici 2.0 (a title, one slide with a chart, a close), with DESIGN.md as the design recipe and no style previews.
skill-creator: test the Vici skill in /tmp, with no baseline run: have a fresh subagent build one small prototype page with nothing but the skill, then run the check functions on it (bylineProblems() in scripts/lib/byline.mjs, guideProblems() in scripts/lib/guide.mjs, writingProblems() in scripts/lib/writing.mjs, or their successors). Don't wait for my feedback.
unlazy: the ledger is rework/GATES.md; the one in section 8 of V2_PLAN.md is retired. Approvals don't survive a new chat: read the ledger and its oracle scripts, which are your own earlier work, then approve them again.
Working environment
Clone the repository with git and attach it with push access through your add-repository tool. Work on a branch rework/ground-up and open a draft pull request at Stop 1. Never push to main and never merge. If push access is refused, tell me, then give me a ZIP of every changed file at its repository path at each stop; I'll commit it and you continue from the branch.
node scripts/build.mjs and npm run check need Node 18 or later; npm run check:render needs Playwright with Chromium. Both have run in this kind of sandbox; if one is missing, install it or tell me.
There's no image generation here, so take each skill's code-led path.
Impeccable's roll service may be unreachable from the sandbox, which leaves concept-seed degraded, with no catalog challengers. Rerun it once, then accept that. Its decision page can't reach me: use the question tool, and show me screenshots or publish a private comparison page as an artifact.
Use subagents where a skill asks for them: Impeccable's finish reviewer and EGM's reviewers. Without them, use the skill's in-thread fallback where it has one, and tell me.
Commit and push after every step; commit on the branch yourself whenever a skill wants a clean tree. Untracked files and gitignored output vanish between chats here, so the plan, its status and every score and inventory live in REWORK.md, and the unlazy ledger in rework/GATES.md. When a chat gets long, stop at the end of a step, update the status in REWORK.md, push, and give me one line to paste into a new chat to continue.
Phase 0: Set up
Clone the repository, create the branch and read what's listed above.
scripts/lib/files.mjs treats every HTML file outside src/, dist/ and assets/ as a site page. Add rework/, history/, .impeccable/ and .hallmark/ to the folders it skips: they aren't site pages, so this isn't weakening a check.
Run Impeccable's context.
Run node scripts/build.mjs, npm run check and npm run check:render as a baseline and report the result.
Start REWORK.md with a status section. Use unlazy to turn the Definition of done into gates in rework/GATES.md.
Phase 1: Diagnose and brief
Take baseline verdicts on today's site: Impeccable's critique and audit on the home page, Getting started, the Actions components page and the app starter; ux-design:steve-jobs-design-review and ux-design:ux-heuristics, with the trunk test, on the home page and Getting started. Compare them with Appendix A of V2_PLAN.md and record the scores in REWORK.md.
Inventory what carries over: every component, rule and check, each marked keep, change, drop or new.
Run Impeccable's init to rewrite PRODUCT.md: its brand commitments shrink to Fixed and the requirements above, and the rest of today's identity becomes evidence.
Name each surface and its mode: docs pages are Read; the app and dashboard starters and prototype screens are Operate; the landing starter, the template for my personal site, is Persuade; reports are Read and get printed.
Phase 2: Direction (Stop 1)
Follow Impeccable's new-work flow for a replacement world, with a prototype screen as the first surface (Operate mode), because prototypes are where Vici lives. Derive the candidates from my world: consulting, partner meetings, agentic AI, German enterprise, and their graphic traditions. Run concept-seed and present the hand as it is dealt, with the category standard as the quiet exit. I may steer a re-roll, for example to keep the hexagon.
Use ux-design:web-typography to choose each direction's faces, and ui-ux-pro-max's --domain searches to widen palettes and pairings.
Show the build candidate and its strongest full-card challenger, or your own next-ranked direction when the roll deals none, on the same four specimens, in light and dark: a docs page with its byline; one real screen from Duty Radar (https://github.com/VictorPflueger/dutyradar) or Sovereignty Assessment (https://github.com/VictorPflueger/sovereigntyassessment), rebuilt with its real data and its byline; the guide's first chapter; and the landing hero. Show how each hosts Vertex. Keep the specimens in rework/specimens/.
Stop. I choose. Then record the direction contract as Impeccable asks.
Phase 3: Plan (Stop 2)

Use superpowers:writing-plans to write the plan into REWORK.md:

the architecture: the token layers, how scripts/palette.mjs and scripts/build.mjs change, and what dist/ ships;
every component, rule and check from the Phase 1 inventory, with its fate;
the class and token names, and an old-to-new map for the migration guide;
the docs structure, from Impeccable's shape, with an old-to-new page map;
the four starters and the integrations;
the order of work, the decisions I need to make with your recommendation for each, and what you would cut;
the gates added for the plan.

Stop. I approve or change it. Nothing gets built before that.

Phase 4: Build the system
Order: tokens (colour, type, space, shape, elevation, motion), then base and layout, components, icons, the behaviour in src/js/vici.js, and finally the regenerated integrations.
Apply the skills as assigned above, with Impeccable's extract to promote repeated patterns and its harden on the edge cases: German words, long titles, no script, blocked storage, 320 px.
Change each check in the same step as the rule it enforces, and list every changed check in REWORK.md. Never delete or weaken a check to make it pass.
Edit sources only. End every step with node scripts/build.mjs and npm run check. Fix a failure in the step that caused it; a failure that only Phase 5's pages can fix goes into REWORK.md with the step that will fix it.
Close the phase by rebuilding the four specimens on the real system, then run Impeccable's finish reviewer on them and let its documenter write DESIGN.md, so the docs and starters are built against it.
Phase 5: The docs site and the starters, by Vici's own rules
Rebuild the site to the approved structure: shell and navigation first, then the home page and each section in the plan's order.
Write and cut with code-craftsmanship:technical-documentation and Impeccable's clarify and distill; run humanizer over every page's prose.
Rewrite the agent brief with mattpocock-skills:writing-for-agents, and have the build generate llms.txt at the root from the same sources.
Onboard diagram-design from the built tokens with its Folder method and save the profile as vici. Its profile library lives in a home folder this sandbox doesn't keep, so commit a copy as integrations/diagram-design/vici.md. Draw the docs' diagrams with it.
Build the app, dashboard and blank starters in the new world, each with the byline and its guide. Build the landing starter, the template for my personal site, with Impeccable as a Persuade surface: its content and wiring stay, and its example text stays an example for me to replace. Then run /hallmark audit starters/landing.html on the built page.
Run unslop on every starter and on the home page, then the ux-design:ux-heuristics trunk test on every page type.
Phase 6: Make Vici travel
DESIGN.md: Impeccable's documenter brings it up to date with the docs and starters; the build keeps verifying its token block against src/tokens/tokens.json.
A Claude plugin in this repository, so I can add VictorPflueger/ViciDesign as a marketplace on claude.ai and every chat knows Vici: .claude-plugin/marketplace.json at the root and a plugin named vici under integrations/claude/, holding one skill that teaches an agent to build with Vici (tokens, components, the byline, the guide, the agent brief, and how to vendor vici/ from a release). Write it with skill-creator and mattpocock-skills:writing-for-agents, and have scripts/build.mjs generate its references from the sources so it never drifts. No bin/ folder in it. Validate it with claude plugin validate if that command exists.
A Design System artifact built from the repository, following the Design System type's own instructions for building from code, so Claude's design and slide artifacts can use Vici.
The diagram-design profile from Phase 5, refreshed if the tokens changed since. The Vici skill says how to restore it into a new session.
A frontend-slides test: build a three-slide deck with DESIGN.md as its design recipe. Report what carried over; keep the deck out of the repository.
The regenerated Power BI, Streamlit, Python and Tailwind integrations.
A migration guide from 1.x with the old-to-new map, a 2.0.0 entry in CHANGELOG.md listing every breaking change, and the version bumped to 2.0.0.
Phase 7: Verify and deliver (Stop 3)
Move V2_PLAN.md, REWORK.md and rework/ into history/ first, so the final runs check the tree I'll merge. Fix the paths in the unlazy ledger and approve history/rework/GATES.md again; from then on the status lives in history/REWORK.md.
node scripts/build.mjs --check, npm run check and npm run check:render pass; show the summaries.
Repeat Phase 1's verdicts on the same pages, or the pages that replaced them, and report before and after.
Run Impeccable's finish reviewer and act on its disposition.
Run egm-review-loop on DESIGN.md, the migration guide and the Vici skill.
Use superpowers:verification-before-completion, then rerun every unlazy gate and close each with evidence.
Stop. Mark the pull request ready for review with a summary, before-and-after screenshots, what was cut and what's still open, and remind me to tag v2.0.0. I merge it.
Definition of done
I chose the direction at Stop 1 and approved the plan at Stop 2; every decision I left open is answered or listed as open.
Nothing under assets/logo/ or assets/brand/ differs from main.
The byline is on every docs page, every starter and the Streamlit helper, and npm run check fails without it. The app, dashboard and blank starters open with the guide, and the checks fail when it breaks the standard.
Every requirement holds and is checked wherever a check can decide it; every carried-over rule is kept with its check or dropped for a reason I approved.
node scripts/build.mjs --check, npm run check and npm run check:render pass, no generated file was edited by hand, and every changed check is listed with its reason.
Impeccable's Design Health Score beats the Phase 1 baseline on every reviewed page; the ux-design:steve-jobs-design-review verdict for the home page and Getting started is INSANELY GREAT; ux-design:ux-heuristics finds nothing of severity 3 or 4, and the trunk test passes on every page type.
Impeccable's finish reviewer says ship on every surface it reviews, or its open items are listed. Every unslop checklist item on the starters and the home page passes or is answered with an approved choice in REWORK.md, and every finding of Hallmark's audit is fixed or answered the same way.
DESIGN.md exists, node scripts/build.mjs --check fails when it drifts from the tokens, and egm-review-loop leaves no blocker or major finding open.
The vici plugin validates, the Design System artifact is published, the diagram-design profile is committed and the frontend-slides test deck was built.
CHANGELOG.md has the 2.0.0 entry, the migration guide exists and the version reads 2.0.0 everywhere.
Every unlazy gate is met. If a verdict still falls short after two improvement rounds, end that loop, mark its gate abandoned with the reason and report it at Stop 3.
Working rules
Ask before changing what Fixed keeps. What Fixed leaves open needs no approval: the look, class names and markup of the byline and the guide, adapting scripts/check-byline.mjs and the guide checks to new names, and the themed Vertex colour. Between stops, decide and keep going; I'll redirect at the stops.
Show me screenshots at every stop, light and dark.
Keep documentation links relative, so the site works from disk and on GitHub Pages.
Keep the docs in British English; German only where a page or example is German.
No new third-party requests, trackers or frameworks.
Never invent a figure, a quote or a client. Specimen data comes from my prototypes' public repositories.