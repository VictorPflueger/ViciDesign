#!/usr/bin/env node
// Nothing moves on by itself (components/guide.html#no-auto-advance). Prototypes import autoAdvanceProblems() from
// scripts/lib/advance.mjs, and the vici skill's check-page.mjs runs it on every page and its own scripts. This check
// proves the function on planted walks, the pattern Rebate Hunter 8 shipped among them, and on clean controls, then
// holds the starters and the guide page to the rule.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, read } from './lib/files.mjs';
import { autoAdvanceProblems } from './lib/advance.mjs';

export { autoAdvanceProblems };

const script = (code) => `<script>${code}</script>`;
const planted = {
  'a Play button before the stepper': '<button type="button" class="vc-button vc-button--secondary" id="play"><span class="vc-icon vc-icon--play" aria-hidden="true"></span><span id="play-text">Play</span></button>',
  'a German Abspielen button': '<button type="button" class="vc-button">Abspielen</button>',
  'a Pause button': '<button type="button" class="vc-button"><span class="vc-icon vc-icon--pause" aria-hidden="true"></span>Pause</button>',
  'the pause icon a script names': script('b.querySelector(".vc-icon").className = `vc-icon vc-icon--${state === "pause" ? "pause" : "play"}`;'),
  'a bar that says Playing': script('return { tone: "play", lead: "Playing.", text, actions: [] };'),
  'a countdown a script writes beside Next': script('const words = next?.ready ? `in ${left} s` : "";'),
  'a countdown in the bar': '<p class="move">Next, step 2: who really belongs to the supplier group. Next in 10 s</p>',
  'a German countdown': '<p class="move">Weiter in 5 Sekunden</p>',
  'a guide that says it plays by itself': '<p class="vc-guide__lead">It plays by itself and stops where you act; Space pauses while you talk.</p>',
  'a timer named for it': script('let autoAdvance = setTimeout(() => go(step + 1), 8000);'),
  'an autoplay attribute on the stepper': '<ol class="vc-stepper" data-autoplay>…</ol>',
};
const clean = {
  'a start button that says what it starts': '<button type="button" class="vc-button" id="start-sim"><span class="vc-icon vc-icon--play" aria-hidden="true"></span>Run the simulation</button>',
  'Next naming where it leads': '<button type="button" class="vc-button">Next: Check</button>',
  'a key figure measured in seconds': '<div class="vc-stat" data-vc-kpi="Detection → decision"><span class="vc-stat__value">42 s</span><span class="vc-stat__note">decided in 42 s</span></div>',
  'a guide that opens by itself': '<dialog class="vc-dialog vc-guide" id="guide" data-vc-guide data-vc-guide-auto></dialog>',
  'a replay of a recorded run': '<p>The agent\'s run is replayed from release 1.0.0; no model is called.</p>',
  'a video with its own controls': '<video controls autoplay muted><button>Play</button></video>',
  'the agent working inside a step': script('timer = setInterval(tick, 500); bar.textContent = "The agent is working.";'),
};
const selfFailures = [];
for (const [name, html] of Object.entries(planted)) if (!autoAdvanceProblems(html).length) selfFailures.push(`missed: ${name}`);
for (const [name, html] of Object.entries(clean)) {
  const p = autoAdvanceProblems(html);
  if (p.length) selfFailures.push(`${name} was rejected: ${p.join('; ')}`);
}
if (selfFailures.length) {
  console.error(selfFailures.map((f) => `self-test failed: ${f}`).join('\n'));
  process.exit(1);
}
const np = Object.keys(planted).length;
const nc = Object.keys(clean).length;
console.log(`Self-test: ${np}/${np} planted walks caught, ${nc}/${nc} clean controls passed.`);

// The starters are what a prototype starts from, so none of them may carry a walk; nor may the guide page, whose
// prose names what the rule bans only in <code> and in the rule itself, which are left out.
const failures = [];
const pages = ['starters/app.html', 'starters/dashboard.html', 'starters/blank.html', 'starters/landing.html', 'starters/deck.html'];
for (const page of pages) {
  if (!existsSync(join(ROOT, page))) { failures.push(`${page} is missing: run node scripts/build.mjs first`); continue; }
  for (const p of autoAdvanceProblems(read(page))) failures.push(`${page}: ${p}`);
}
const guide = 'components/guide.html';
if (!existsSync(join(ROOT, guide))) failures.push(`${guide} is missing: run node scripts/build.mjs first`);
else {
  const html = read(guide);
  const prose = html.replace(/<(pre|code)\b[\s\S]*?<\/\1>/g, ' ').replace(/<li id="no-auto-advance">[\s\S]*?<\/li>/, ' ');
  for (const p of autoAdvanceProblems(prose)) failures.push(`${guide}: ${p}`);
  if (!/id="no-auto-advance"/.test(html)) failures.push(`${guide}: no rule with id="no-auto-advance"`);
}
if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log(`${pages.length} starters and the guide page: nothing moves on by itself.`);
console.log('NO AUTO-ADVANCE OK');
