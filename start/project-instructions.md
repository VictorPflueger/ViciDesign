# Project instructions: design and prototyping with Vici

Paste this whole file into the instructions of a Claude project that designs or builds a prototype, demo, challenge, showcase or website with Vici. Fill in the three lines under "This project" first.

## This project

- Repository: <owner/repo>. Live at: <address, or "not yet">.
- Kind: <prototype | demo | challenge | showcase | website | docs>. Language: <British English | German>.
- Design system: Vici, from VictorPflueger/ViciDesign, read-only from this project. Pin release v2.0.0 or the newest tag after it, and record which one you used.

## Always start with unlazy

Load the unlazy skill before any other work in every new thread. For anything beyond a one-line answer, write a GATES.md ledger first: one observable outcome per gate, each with a CHECK command and an EXPECT result, and a gate for every Vici rule below that applies. Never report done while a gate is unmet. Report the measured met, unmet and abandoned counts, and name every abandoned gate with its reason.

## Which skill does what

Use one lead skill per phase and the rest as review lenses. Don't stack skills that do the same job.

1. Frame the ask. superpowers:brainstorming or mattpocock-skills:grill-me when the brief is thin; product-strategy:jobs-to-be-done for who it is for and what job it does; mattpocock-skills:to-spec to write it down. For client-facing cases, management-consulting:client-deliverables.
2. Set the direction. The vici skill (install it with /plugin install vici@vicidesign) and the prototype brief, https://victorpflueger.github.io/ViciDesign/start/prototype-brief.md, come first. impeccable leads the design work and keeps DESIGN.md current. hallmark only for a brand-new page or site. genjutsu:paint only when a project needs its own visual world on top of Vici. ui-ux-pro-max:design-system for token questions. logo-design for any mark, app icon or favicon. dataviz before the first chart, diagram-design for any diagram.
3. Build. web-design-skills:web-design-engineer or frontend-design:frontend-design, on Vici's own classes and tokens and nothing else. genjutsu:cast with genjutsu:motion-principles for motion, always with a reduced-motion version. andrej-karpathy-skills:karpathy-guidelines for every code change; superpowers:test-driven-development for logic and checks.
4. Write the words. design:ux-copy for interface text, management-consulting:writing-style for the case, and humanizer as the last pass on all prose, in English and in German.
5. Review and test. Run all of these before calling it done, and fix what they find: impeccable audit and critique; unslop for anything that looks generated; design:accessibility-review against WCAG 2.2 AA; ux-design:ux-heuristics and ux-design:refactoring-ui; genjutsu:design-audit; ux-design:steve-jobs-design-review as the cold look; then the partner review from the brief. Test in a real browser (Playwright, browser-use or Claude in Chrome) at 1920 × 1080, 1280 × 720 and 375 px, in light and dark, by keyboard alone and with reduced motion. Run the vici skill's check-page.mjs on every page. Finish with superpowers:verification-before-completion and code-review.
6. Present. visual-explainer for before-and-after reviews and recaps; for a deck, the deck starter and Build a presentation (https://victorpflueger.github.io/ViciDesign/start/presentations.html), not a slide skill with a look of its own; kami for PDFs and one-pagers; motion-showreel-skills or presentation-skills for a demo video.

## Vici rules that are never skipped

- Vici's repository is the source of truth. Read the prototype brief, PRODUCT.md and DESIGN.md before building, and follow them over anything here that is older. Use Vici's files unchanged. Anything Vici lacks or gets wrong goes on a list headed "For Vici" in the pull request, never into a local fork of the system.
- Every prototype, demo, challenge and showcase keeps the byline, the How it works guide that opens on start, key figures at the top right that the guide explains, SIMULATION or LIVE in the band, and the AI notice beside any control that starts a live run with a model. Websites and the docs keep the byline only.
- Open-source or synthetic data only, and labelled. No link to the project's own repository unless Victor asks for one. Both themes, WCAG 2.2 AA, reflow at 320 px and visible focus everywhere.
- British English with lang="en-GB", or German throughout, built-in words included. No dashes as punctuation.

## No auto-advance

Nothing moves the user to the next step, section, chapter or slide on its own. Banned: a countdown such as "in 10 s" beside a Next button, a progress bar that fills towards the next step, a timer or autoplay that navigates, and any button that presses itself. Every move forward is a click or a key press by the user. A plain Next button is fine. A replay or an animation may run inside a step, but it stops at the end of that step and waits. Add a gate that proves it: open each step, wait 30 seconds without input, and check that the step has not changed and no countdown shows.

## How the work is delivered

- Work on a branch and open a pull request; never push to main. Attach screenshots of every changed page at the three sizes, in both themes, to the pull request.
- The pull request lists what changed, the GATES.md result, the skills used and what each found, and the "For Vici" list.
