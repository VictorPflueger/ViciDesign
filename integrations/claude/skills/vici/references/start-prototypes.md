<!-- Written by scripts/build.mjs from src/docs/pages/start/prototypes.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/start/prototypes.html -->

# Build a prototype

Victor's prototypes, demos, challenges and showcases are made for one moment: a partner shows one to a customer who has never seen it. This page is the brief for the agent that builds it, and the review it must pass.

On this page: [The brief for agents](#agent-brief) · [Instructions for a Claude project](#claude-project) · [Who it's for](#audience) · [Three things every prototype has](#three-things) · [Key figures](#key-figures) · [The screen, from top to bottom](#page-structure) · [Nothing is kept](#nothing-kept) · [The partner review](#partner-review) · [Before you share it](#before-you-share)

<a id="agent-brief"></a>
## The brief for agents

Give the agent this brief with the task: paste it into the first message, or send it the address of the plain-text copy. It holds the rules on this page in short form, with the commands that set up the folder, and links to the details.

The brief, word for word, is [brief.md](brief.md).

<a id="claude-project"></a>
## Instructions for a Claude project

The brief covers one build. A Claude project that designs and builds with Vici over many threads gets these instructions as well: paste them into the project's instructions and fill in its three lines. They start every thread with the unlazy skill, name the one skill that leads each phase from framing to presenting and the skills that review the result, repeat the Vici rules that are never skipped, and ban steps that move on by themselves.

project-instructions.md

[Open the file](https://victorpflueger.github.io/ViciDesign/start/project-instructions.md)

**Read the instructions (40 lines)**

```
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
```

<a id="audience"></a>
## Who it's for

Build for the dumbest user possible: someone who knows nothing about the subject, has no interest in it and no time to work it out. That is the customer in the meeting, and sometimes the partner presenting too. At every step, without help, they can say what the prototype is doing, what it is worth and which key figure just moved.

A step that leaves one of these open needs a clearer label, a key figure or a sentence in the guide, or it goes. Keep the prototype lean, cut whatever the story doesn't need, and keep the case intact: the evidence behind every figure stays one click away. When the case needs more detail than a customer can take in, add a Customer view and a Full view, switched in the band.

<a id="three-things"></a>
## Three things every prototype has

However lean a prototype gets, it keeps these three. They are on the keep list of every partner review.

**What every prototype, demo, challenge and showcase has**

| What | Rule |
| --- | --- |
| [Byline](brand-profile-links.md) | “Built by”, with Victor's portrait and name linking to LinkedIn and a globe linking to his website, both with `rel="author"`. It ends the page; a single screen that doesn't scroll carries it in the screen's foot, `vc-screen__foot`. |
| [Talk track](components-guide.md) | A How it works guide that says what the prototype does and how it works, gives every key figure a table row in its How it works chapter, and ends with the presenter's script of three to seven timed steps. The How it works button in the band reopens it. |
| [Key figures](components-guide.md#key-figures) | Two to four `vc-stat` figures in a `vc-figures` row, each marked with `data-vc-kpi`, at the top right beside the claim, that show what the case is worth. |

The talk track opens by itself when the prototype starts, so whoever only gets the link still understands what they are looking at. [Dispatch Lab](https://victorpflueger.github.io/mobilitychallenge/?map=koeln&run=optimized&step=0) is the model: its guide walks through the challenge in seven chapters before the first click.

## Key figures

A customer should see at once what the case is worth. Show two to four key figures at the top right, chosen from these or defined for the case. The talk track explains each one in its How it works chapter, in a table row: the figure's name as on the screen, what it measures and its value.

**Key figures to choose from**

| Key figure | Example |
| --- | --- |
| Money gained, lost or saved | €48,200 in overcharges recovered |
| Lead time | 2 days from order to delivery, instead of 9 |
| Detection to decision | 6 min from spotting a problem to deciding what to do, instead of 3 days |
| Session cost | €0.38 measured in a live run; in a simulated one “A live run would cost ≈ €0.38” over “this replay: €0” |
| People affected | 1,240 passengers rebooked |
| Against a benchmark | −64 % labour per 1,000 units, against packing by hand |
| Score | 87 of 100 for the run |

- Each figure is a `vc-stat` in the `vc-figures` row with its name in `data-vc-kpi`, and the guide check fails when the How it works chapter has no row for it.
- A decision moves a figure through `Vici.figure(el, text)`, which sets its value and draws the highlighter across it, so the room sees the change happen. The presenter's script points at the figure as it moves.
- Where the numbers come from and what is simulated go in a chapter of their own, such as “What is real”.
- The figures answer first: before anything runs, they show what the case puts at stake, such as “€10,293 at stake a year”, rather than a row of zeros. A figure that counts what the run does starts from a value that reads, such as “0 of 23”. See [Key figures](components-guide.md#key-figures).
- A figure computed from part of the data says so in its value, such as “77 on 5 of 6 layers”, so nobody reads it as final; a figure that needs all the data shows “…” until it is in.

<a id="page-structure"></a>
## The screen, from top to bottom

A prototype's screen is a consulting exhibit: one claim as its title, the exhibits that prove it, the point marked and everything else grey, a source under each. Victor's prototypes follow one layout, so a partner who has presented one finds their way around the next:

1. The band: the name with its icon, SIMULATION or LIVE in capitals, the run's steps with the current one marked, How it works and the theme toggle. A prototype in two languages adds the switch between them.
2. The claim: one sentence in the serif that says what the screen shows, its figure under the highlighter, and under it one sentence on what the prototype does and whether its data is real.
3. The key figures, at the top right beside the claim.
4. The exhibits, in the order of the story. Each has its number and caption over an ink rule, one point and the rest grey, and its source line. What the AI generated, suggested or summarised carries the AI's mark, the info colour and the sparkle, and nothing the agent prepares leaves the page until a person approves it. Records appear by name, never by the ids of the data, as [Names, not record ids](guidelines-writing.md#names-not-ids) sets out, and short forms and names the room doesn't know get their words, as [Short forms and unfamiliar names](guidelines-writing.md#short-forms) sets out. Where a live run with a model can start, “You are interacting with an AI system” stands beside the control and stays while the run lasts, as [Every live run says it is an AI](guidelines-principles.md#ai) sets out. Where the run starts by itself when the guide closes, that control says live in its name, such as “Run it live”, and stands after the steps, where nobody takes it for the way to start.
5. The decision bar, wherever the story waits for a person: “Your turn”, what to decide in words and what that changes, and the one primary action. It stays in view however long the exhibits grow, and never covers what it asks about: at a decision, every option, doing nothing included, shows in full above it at 1280 × 720. The page never moves on to the next step by itself: no Play button, autoplay or countdown, as [Presenting step by step](components-guide.md#no-auto-advance) sets out.
6. Where a run ends in a document, a [report](components-report.md) to download: it prints as a deck on A4 landscape with the prototype's footer on every page, and leaves as an HTML file of its own.
7. The byline at the end of the page. A single screen that doesn't scroll carries it in its foot, `vc-screen__foot`, instead.

```html
<header class="vc-header" style="position:relative">
  <div class="vc-header__inner" style="padding-inline:var(--vc-space-4); column-gap:var(--vc-space-3)">
    <span class="vc-header__brand"><span class="vc-icon vc-icon--truck" aria-hidden="true"></span>Freight audit</span>
    <span class="vc-tag vc-tag--lg">SIMULATION</span>
    <ol class="vc-stepper" aria-label="The run"><li class="vc-step"><span class="vc-step__marker">1</span><span class="vc-step__label">Check</span></li><li class="vc-step vc-step--current" aria-current="step"><span class="vc-step__marker">2</span><span class="vc-step__label">Decide</span></li></ol>
    <div class="vc-header__actions">
      <button type="button" class="vc-button vc-button--secondary vc-button--sm" data-vc-guide-open="freight-guide"><span class="vc-icon vc-icon--info" aria-hidden="true"></span>How it works</button>
      <span class="vc-tooltip-anchor">
        <button type="button" class="vc-icon-button" data-vc-theme-toggle aria-labelledby="freight-theme"><span class="vc-icon vc-icon--moon vc-when-light" aria-hidden="true"></span><span class="vc-icon vc-icon--sun vc-when-dark" aria-hidden="true"></span></button>
        <span class="vc-tooltip vc-tooltip--bottom" role="tooltip" id="freight-theme">Dark theme</span>
      </span>
    </div>
  </div>
</header>
<section style="display:flex; flex-wrap:wrap; align-items:end; justify-content:space-between; gap:var(--vc-space-6); padding:var(--vc-space-5) var(--vc-space-6); border-bottom:var(--vc-stroke-thin) solid var(--vc-border-subtle)" aria-label="This step">
  <div style="flex:1 1 20rem">
    <h3 class="vc-claim">Fuel surcharges make up <mark>€21,300</mark> of the overcharges.</h3>
    <p class="vc-text-muted" style="margin:var(--vc-space-3) 0 0">An AI agent checked 312 synthetic carrier invoices against their contracts. A person decides what to dispute.</p>
  </div>
  <div class="vc-figures">
    <div class="vc-stat" data-vc-kpi="Money recovered"><span class="vc-stat__label">Money recovered</span><span class="vc-stat__value">€12,400</span><span class="vc-stat__note">of €48,200 flagged</span></div>
    <div class="vc-stat" data-vc-kpi="Detection to decision"><span class="vc-stat__label">Detection to decision</span><span class="vc-stat__value">6<span class="vc-stat__unit">min</span></span><span class="vc-stat__note">3&nbsp;days by hand</span></div>
    <div class="vc-stat" data-vc-kpi="Session cost"><span class="vc-stat__label">A live run would cost</span><span class="vc-stat__value">≈ €0.38</span><span class="vc-stat__note">this replay: €0</span></div>
  </div>
</section>
<div style="padding:var(--vc-space-6)">
  <figure class="vc-exhibit">
    <figcaption><span class="vc-exhibit__no">Exhibit 2.1</span> Overcharges flagged by kind of charge, in euros</figcaption>
    <div class="vc-bars" style="--vc-bars-ticks: 3" role="img" aria-label="Overcharges flagged: fuel surcharge €21,300, waiting time €14,900, extra services €8,400, rates above the contract €3,600">
      <div class="vc-bars__row is-point"><span class="vc-bars__label">Fuel surcharge<small>Above the 8&nbsp;% the contracts allow</small></span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 71"></span></span><span class="vc-bars__value">€21,300</span></div>
      <div class="vc-bars__row"><span class="vc-bars__label">Waiting time<small>Billed past the free hours</small></span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 49.7"></span></span><span class="vc-bars__value">€14,900</span></div>
      <div class="vc-bars__row"><span class="vc-bars__label">Extra services<small>Not in the contract</small></span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 28"></span></span><span class="vc-bars__value">€8,400</span></div>
      <div class="vc-bars__row"><span class="vc-bars__label">Rate above the contract<small>Per kilometre or per pallet</small></span><span class="vc-bars__track"><span class="vc-bars__bar" style="--value: 12"></span></span><span class="vc-bars__value">€3,600</span></div>
      <div class="vc-bars__axis" aria-hidden="true"><span>0</span><span>10,000</span><span>20,000</span><span>30,000</span></div>
    </div>
    <p class="vc-exhibit__source">Source: the sample's 312 synthetic invoices and the four carrier contracts they are checked against; the agent's flags are replayed from a recorded run.</p>
  </figure>
</div>
<div class="vc-turn" role="region" aria-label="Your turn">
  <p class="vc-turn__text"><strong class="vc-turn__title">Your turn</strong>Dispute the fuel surcharges? Only your decision moves Money recovered.</p>
  <button type="button" class="vc-button">Dispute €21,300</button>
  <button type="button" class="vc-button vc-button--secondary">Leave them</button>
</div>
<dialog class="vc-dialog vc-guide" id="freight-guide" aria-labelledby="freight-guide-title" data-vc-guide data-vc-guide-count="{n} of {total}">
  <header class="vc-dialog__header">
    <h2 class="vc-dialog__title" id="freight-guide-title">How the prototype works</h2>
    <button type="button" class="vc-icon-button" data-vc-close aria-label="Close"><span class="vc-icon vc-icon--close" aria-hidden="true"></span></button>
  </header>
  <div class="vc-guide__chapters">
    <section class="vc-guide__chapter" data-vc-chapter="what" data-vc-nav="What it does">
      <h3>Finds <mark>€48,200</mark> that carriers charged too much</h3>
      <p class="vc-guide__lead">Freight audit is a sample prototype. An AI agent compares each carrier invoice with its contract and flags every charge the contract doesn't cover.</p>
      <div class="vc-table-wrap"><table class="vc-table vc-table--compact">
        <caption>This week's run</caption>
        <tbody>
          <tr><th scope="row">Invoices checked</th><td class="vc-num">312</td></tr>
          <tr><th scope="row">Flagged by the agent</th><td class="vc-num">14</td></tr>
          <tr><th scope="row">Overcharges flagged</th><td class="vc-num">€48,200</td></tr>
        </tbody>
      </table></div>
    </section>
    <section class="vc-guide__chapter" data-vc-chapter="how" data-vc-nav="How it works">
      <h3>Three figures follow every decision</h3>
      <p class="vc-guide__lead">The agent flags each overcharge and says why, with the AI's mark. Nothing is disputed until a person approves it, and the figures at the top right move with every decision.</p>
      <div class="vc-table-wrap"><table class="vc-table vc-table--compact">
        <caption>Key figures</caption>
        <thead><tr><th scope="col">Figure</th><th scope="col">What it measures</th><th scope="col" class="vc-num">This run</th></tr></thead>
        <tbody>
          <tr><th scope="row">Money recovered</th><td>Overcharges a person approved, out of all the agent flagged</td><td class="vc-num">€12,400</td></tr>
          <tr><th scope="row">Detection to decision</th><td>From the invoice arriving to an approved dispute; 3&nbsp;days by hand</td><td class="vc-num">6&nbsp;min</td></tr>
          <tr><th scope="row">Session cost</th><td>What a live run of this case would cost in model fees; this replay costs nothing</td><td class="vc-num">≈ €0.38</td></tr>
        </tbody>
      </table></div>
    </section>
    <section class="vc-guide__chapter" data-vc-chapter="real" data-vc-nav="What is real">
      <h3>Synthetic invoices, a recorded agent, real rules</h3>
      <p class="vc-guide__lead">This run replays answers the agent gave before, so it calls no model and costs nothing.</p>
      <div class="vc-table-wrap"><table class="vc-table vc-table--compact">
        <caption>What is real</caption>
        <tbody>
          <tr><th scope="row">Invoices and contracts</th><td>Synthetic</td></tr>
          <tr><th scope="row">The agent's answers</th><td>Replayed from a recorded run</td></tr>
          <tr><th scope="row">Contract rules and sums</th><td>Real</td></tr>
        </tbody>
      </table></div>
    </section>
    <section class="vc-guide__chapter" data-vc-chapter="present" data-vc-nav="How to present">
      <h3>Show it in four minutes</h3>
      <p class="vc-guide__lead">Three steps, four minutes in all. Start on this screen.</p>
      <ol class="vc-guide__path">
        <li><strong>Point at the claim and the key figures.</strong> “These three figures move as we work: money recovered, time to a decision and the cost of this run.” <span class="vc-guide__time">1 min</span></li>
        <li><strong>Read Exhibit 2.1.</strong> “The agent found €21,300 in fuel surcharges above the 8&nbsp;% the contracts allow.” <span class="vc-guide__time">2 min</span></li>
        <li><strong>Dispute the surcharges.</strong> “A person decides, and Money recovered goes up.” <span class="vc-guide__time">1 min</span></li>
      </ol>
    </section>
  </div>
  <footer class="vc-dialog__footer vc-guide__footer">
    <span class="vc-guide__count"></span>
    <button type="button" class="vc-button vc-button--ghost" data-vc-guide-back><span class="vc-icon vc-icon--chevron-left" aria-hidden="true"></span>Back</button>
    <button type="button" class="vc-button" data-vc-guide-next data-vc-guide-done="Start">Next<span class="vc-icon vc-icon--chevron-right" aria-hidden="true"></span></button>
  </footer>
</dialog>
<div class="vc-cluster vc-cluster--between" style="padding:var(--vc-space-2) var(--vc-space-6); border-top:var(--vc-stroke-thin) solid var(--vc-border-subtle)">
  <p class="vc-byline">
  <span class="vc-byline__label">Built by</span>
  <a class="vc-byline__person" href="https://www.linkedin.com/in/victorpflueger" rel="author">
    <span class="vc-avatar vc-avatar--xs"><img src="vici/assets/brand/portrait-96.jpg" alt="" width="96" height="96"></span>
    <span class="vc-byline__name">Victor Pflüger</span>
    <img class="vc-platform-mark" src="vici/assets/marks/linkedin.png" alt="" width="840" height="779">
    <span class="vc-visually-hidden"> on LinkedIn</span>
  </a>
  <span class="vc-tooltip-anchor">
    <a class="vc-byline__icon" href="https://victorpflueger.github.io/VIP/index.html" rel="author" aria-label="Victor Pflüger's website"><span class="vc-icon vc-icon--globe" aria-hidden="true"></span></a>
    <span class="vc-tooltip" aria-hidden="true">Website</span>
  </span>
</p>
</div>
```

The first view of a single-screen prototype on its sample data, with its guide behind How it works; the [app starter](starter-app.html) is this prototype in full. It replays a recorded run and calls no model, so it needs no AI notice. In a prototype the claim is the page's `h1`, the guide also carries `data-vc-guide-auto` so it opens when the prototype starts, and a decision moves the key figures through `Vici.figure()`. Outside this site, the byline loads its images from the prototype's own copy: see [the byline's markup for other sites](brand-profile-links.md#byline-anywhere).

<a id="nothing-kept"></a>
## Nothing is kept

A prototype that runs live takes an API key, and people type or upload their own material into it. All of that, and everything the agents make from it, lives in the page's memory only. It never goes to local storage, session storage, IndexedDB, the Cache API or a cookie, never into a URL, a log or an export, and it is gone when the tab closes or reloads. A result leaves the page only as a download the person starts, and while there is one they haven't downloaded, the browser warns before the page closes.

Three keys may persist. None of them holds anything a person entered.

**What a prototype may keep in the browser**

| Key | Where | What it holds |
| --- | --- | --- |
| `vc-theme` | Local storage | The theme the visitor chose with the band's toggle, shared by every Vici page on the site |
| `<prefix>.lang` | Local storage | The prototype's language choice, under its own prefix such as `pestel.lang`, because Victor's sites share one origin |
| `vc-guide:…` | Session storage | Vici's note that the guide has opened in this tab, so it opens once |

The person hands the key over in the [live-run dialog](components-overlays.md#live-run). Hold it in one variable of one module and show it masked, with a “Forget key” button beside it. Keep the field outside any form, with `autocomplete="off"`, `data-1p-ignore` and `data-lpignore="true"` so password managers leave it alone, and remove anything shaped like a key from error messages and downloads.

```html
<div class="vc-field">
  <label class="vc-label" for="demo-key">API key</label>
  <div class="vc-input-group">
    <input class="vc-input" id="demo-key" type="password" autocomplete="off" spellcheck="false" data-1p-ignore data-lpignore="true" placeholder="Any test value, never a real key" aria-describedby="demo-key-help" data-doc-key>
    <button type="button" class="vc-icon-button" aria-label="Show key" aria-pressed="false" data-doc-key-show><span class="vc-icon vc-icon--eye" aria-hidden="true"></span></button>
  </div>
  <p class="vc-help" id="demo-key-help">It stays in this tab's memory and is gone when you close or reload it.</p>
</div>
<div class="vc-cluster">
  <button type="button" class="vc-button vc-button--sm" data-doc-key-hold>Hold in memory</button>
  <button type="button" class="vc-button vc-button--secondary vc-button--sm" data-doc-key-forget>Forget key</button>
</div>
<p class="vc-help" aria-live="polite" data-doc-key-state>Nothing held.</p>
```

What you hold lives in a variable of this page's script and nowhere else, so a reload forgets it. Type a test value, never a real key.

Check it twice. `storageProblems(sources, { allow })` reads the prototype's scripts and finds storage outside the modules allowed it, usually the theme script and the one that remembers the language, and any IndexedDB, cache or cookie at all. `storedKeyProblems(keys, { prefix })` reads what the page left behind after a full run against a stand-in for the model. Read it in a fresh browser context, since all of Victor's sites share one origin.

<a id="partner-review"></a>
## The partner review

Before a prototype goes to a customer, Victor reviews it the way a partner of a consultancy would, and an agent runs the same review on its own work before calling it done. It takes the view of the dumbest user possible, in this order:

1. Name the One Thing: one sentence on what the prototype shows the customer, with the key figure that proves it. If it takes two sentences, it is two prototypes, or the case isn't clear yet.
2. Open it cold, in a new browser tab at 1280 × 720, with nobody explaining it. Note what the guide and the first screen make clear in the first ten seconds, and what they don't.
3. Walk every step and say at each one what the prototype is doing, what it is worth and which key figure just moved. A step where one of the three is missing goes on the fix list, and so does any point where the page waits and you could miss what to press, and any word you would have to look up.
4. Count the steps until a key figure first moves. Every step that doesn't move the story goes on the cut list.
5. Check that the case survives the cuts: each figure comes from the prototype's own data, its evidence is one click away, and whatever is simulated or synthetic says so.
6. Check the three things: the byline, the talk track that opens on start and explains every key figure, and the key figures at the top right.
7. Look at the screens nobody demos: loading, an empty state, a failed live run, the other theme, 1920 × 1080 and the page opened from a file.
8. Present it once along the guide's script, with a timer. The steps take the time the guide says they take.

The review ends with a verdict and three lists:

```
Partner review: <name>
Verdict: ready or not ready
The One Thing: <one sentence, with the key figure that proves it>
Keeps its promise: yes or no, with the evidence
Cut list: what goes, and why the case survives without it
Fix list: ranked; what, where and the direction of the fix
Keep list: the byline, the talk track, the key figures and whatever else must not be cut
```

There is no “almost ready”. A prototype with anything left on its fix list is not ready.

<a id="before-you-share"></a>
## Before you share it

A prototype runs Vici's own checks over its pages, from the clone of the [ViciDesign repository](https://github.com/VictorPflueger/ViciDesign) beside it (see [Get Vici](start-getting-started.md#get-vici)). Each returns the rules a page breaks, and an empty list when it keeps them.

**Checks a prototype runs**

| What it checks | Run |
| --- | --- |
| The guide follows the standard and names every key figure | `guideProblems(html)` from `scripts/lib/guide.mjs` |
| The byline is complete, with both links | `bylineProblems(html)` from `scripts/lib/byline.mjs` |
| The text avoids the [patterns Vici doesn't use](guidelines-writing.md#patterns-vici-doesnt-use) | `writingProblems(html)` from `scripts/lib/writing.mjs` |
| A page that can start a live run with a model says “You are interacting with an AI system” | `aiNoticeProblems(html)` from `scripts/lib/ai.mjs` |
| Every exhibit has its number in its caption and a source line, and marks one point at most | `exhibitProblems(html)` from `scripts/lib/exhibit.mjs` |
| Each [count](components-data.md#count) is a button with its number and opens a set that is on the page | `countProblems(html)` from `scripts/lib/counts.mjs` |
| The screen names records in words, never by the ids of the data | `recordIdProblems(text, ids)` from `scripts/lib/ids.mjs` |
| The key and everything a person enters stay in memory: storage only in the modules allowed it, and only the three keys after a run | `storageProblems(sources, { allow })` and `storedKeyProblems(keys, { prefix })` from `scripts/lib/storage.mjs` |
| The page runs under a strict security policy: no inline script, style or event handler | `policyProblems(html)` from `scripts/lib/policy.mjs` |
| A [risk matrix](components-data.md#risk-matrix) puts each cell in its band and each issue in its cell, names the bands in words and offers the numbers as a table | `riskMatrixProblems(html)` from `scripts/lib/risk.mjs` |
| A [horizon strip](components-data.md#horizon) names every lane and every marker in words, keeps an issue in one lane and offers the numbers as a table | `horizonProblems(html)` from `scripts/lib/horizon.mjs` |
| Every item in a [framework view](components-framework.md) shows its state with a mark and a word | `frameworkProblems(html)` from `scripts/lib/framework.mjs` |
| A [ring](components-framework.md#ring) has a name, its centre first and six named stations, each state with a mark and a word | `ringProblems(html)` from `scripts/lib/ring.mjs` |
| A [live-run dialog](components-overlays.md#live-run) has its parts in order, a key field that forms and password managers leave alone, one setting chosen, a cap in view, the box unticked and a disabled start button with the AI notice beside it | `liveDialogProblems(html)` from `scripts/lib/live.mjs` |
| A [drop zone](components-forms.md#drop-zone) keeps its file input in the tab order with the zone as its label, names what it accepts, carries its notice and names every file and why one is refused | `dropzoneProblems(html)` from `scripts/lib/dropzone.mjs` |
| A [report](components-report.md) names its language, keeps the light theme, opens with its cover, ranks every page one level below the title, holds nothing a printed page can't use, and carries its fixed footer and the byline | `reportProblems(html)` from `scripts/lib/report.mjs` |
| The page uses no class or custom property of Vici 1.x, and each one it still uses comes with what takes its place, as [Move from 1.x](start-migration.md) lists them | `legacyNameProblems(html)` from `scripts/lib/migration.mjs` |
| The guide opens, moves and closes as it should in a browser | `node scripts/check-guide-render.mjs <folder> <page>`, or the address where the prototype is served |

check-vici.mjs, in the prototype's folder

```js
import { readFileSync } from 'node:fs';
import { guideProblems } from '../ViciDesign/scripts/lib/guide.mjs';
import { bylineProblems } from '../ViciDesign/scripts/lib/byline.mjs';
import { writingProblems } from '../ViciDesign/scripts/lib/writing.mjs';
import { aiNoticeProblems } from '../ViciDesign/scripts/lib/ai.mjs';
import { exhibitProblems } from '../ViciDesign/scripts/lib/exhibit.mjs';
import { countProblems } from '../ViciDesign/scripts/lib/counts.mjs';

const html = readFileSync('index.html', 'utf8');
const problems = [guideProblems, bylineProblems, writingProblems, aiNoticeProblems, exhibitProblems, countProblems].flatMap((check) => check(html));
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('Vici checks passed');
```

The checks find broken rules. Only the partner review finds a prototype that keeps every rule and still doesn't make its case, so run it last.
