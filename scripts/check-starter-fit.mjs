#!/usr/bin/env node
// Part of npm run check:render. The starters fit the screens Victor's work is shown on (Plan, Task 19; review
// focus 3 and 5): every starter at 1280 × 720, a projector, and at 1024 × 768, an older projector or a small
// laptop, in English as published and in German, under reduced motion with the guide kept closed (?guide=0).
//
// Every starter: the band keeps one row of 60 px with everything in it on the band, the run's steps all show
// without scrolling, and the page doesn't scroll sideways.
// The app, dashboard and blank starters are single screens: the page itself doesn't scroll, the claim, the key
// figures, the decision bar and the byline stay in view, and where a decision waits, the exhibit it asks about
// shows in full above the decision bar (Build a prototype: every option shows in full above it at 1280 × 720).
// They are also measured at 1920 × 1080, where the brief tests a prototype too, and at every size the band's words
// start with the claim and end with the screen's body.
// The landing starter is a website, so its byline stays at the end of the page as Fixed asks; its cover's claim
// and both of its actions are in view. It is also measured on a wide screen (1920 × 1080) and a small phone (320 ×
// 640): the cover's words start where the band's words start and Exhibit 1 ends where they end, so on a wide
// screen the page holds the band's measure instead of running to the window's edges; and no name in Exhibit 1
// runs past two lines (Task 19, from Hallmark's audit: gates 44d and 49b).
//
// The deck starter is a presentation: at 1920 × 1080 and 1280 × 720 (its stage) its band keeps one row of 3 rem,
// at 1024 × 768 and 320 × 640 (its read view) one row of 60 px; the title slide's claim is in view, the title fills
// the stage or the window under the band, and nothing scrolls sideways. check-deck.mjs measures each slide.
//
// German is put into each starter before it is measured, by selector, as a German prototype writes it: the
// band's steps and So funktioniert's, the claim, the key figures, "Abbildung" captions and "Quelle" lines, the
// decision bar and "Erstellt von". A selector that matches a different number of elements than the German gives
// fails, so a starter can't change its structure without the German following it.
// Two planted mistakes on the app starter come first: a brand too long for the band, and a head so tall that it
// pushes the decision bar and the byline out of view. Prints STARTER FIT OK.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from './lib/files.mjs';

function loadPlaywright() {
  const require = createRequire(import.meta.url);
  const candidates = ['playwright', process.env.PLAYWRIGHT_MODULE].filter(Boolean);
  try { candidates.push(join(execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim(), 'playwright')); } catch { /* npm not available */ }
  for (const c of candidates) { try { return require(c); } catch { /* try next */ } }
  console.error('Playwright is not installed. Run: npm i -D playwright && npx playwright install chromium');
  process.exit(2);
}

const SIZES = [[1280, 720], [1024, 768]];
const SCREENS = ['app', 'dashboard', 'blank'];
const WEBSITES = ['landing'];
const WEBSITE_SIZES = [[1920, 1080], [320, 640]];
const DECKS = ['deck'];
const DECK_SIZES = [[1920, 1080], [1280, 720], [1024, 768], [320, 640]];
// The agent brief tests every prototype at 1920 × 1080 as well (Task 20's skill test found the band's words
// centred there while the screen ran to the window's edges).
const SCREEN_SIZES = [[1920, 1080]];

// [selector, German, 'html' to set the markup] — otherwise the element's own words are set and its child elements
// (icons, units, notes) stay.
const BAND = [['[data-vc-guide-open]', ["So funktioniert's"]]];
const BYLINE = [['.vc-byline__label', ['Erstellt von']]];
const GERMAN = {
  app: [
    ['.vc-header__brand', ['Frachtprüfung']],
    ['.vc-header .vc-step__label', ['Er liest', 'Er vergleicht', 'Du entscheidest']],
    ...BAND,
    ['h1.vc-claim', ['Treibstoffzuschläge machen <mark>21.300&nbsp;€</mark> der Mehrkosten aus.'], 'html'],
    ['h1.vc-claim + p', ['Ein KI-Agent hat 312 synthetische Frachtrechnungen mit ihren Verträgen abgeglichen. Ein Mensch entscheidet, was beanstandet wird.'], 'html'],
    ['.vc-stat__label', ['Zurückgeholt', 'Noch offen', 'Bis zur Entscheidung']],
    ['.vc-stat__value', ['12.400&nbsp;€', '10', '6']],
    ['.vc-stat__unit', ['von 14 Funden', 'min']],
    ['.vc-stat__note', ['von 48.200 € markiert', '35.800 € stehen aus', '3 Tage von Hand']],
    ['.vc-exhibit__no', ['Abbildung 3.1', 'Abbildung 3.2']],
    ['.vc-exhibit > figcaption', ['Markierte Mehrkosten nach Art der Gebühr, in Euro', 'Die 14 Markierungen des Agenten: was er verglichen hat, was er vorschlägt und wie sicher er ist']],
    ['.vc-bars__label', ['Treibstoffzuschlag', 'Wartezeit', 'Zusatzleistungen', 'Tarif über dem Vertrag']],
    ['.vc-bars__label small', ['Über den 8&nbsp;%, die die Verträge erlauben', 'Über die freien Stunden hinaus berechnet', 'Nicht im Vertrag vereinbart', 'Pro Kilometer oder pro Palette'], 'html'],
    ['.vc-bars__value', ['21.300 €', '14.900 €', '8.400 €', '3.600 €']],
    ['.vc-bars__axis > span', ['0', '10.000', '20.000', '30.000']],
    ['.vc-exhibit__source', ['Quelle: die 312 synthetischen Rechnungen des Beispiels, abgeglichen mit vier Frachtverträgen.', 'Quelle: wie Abbildung 3.1; Begründungen und Sicherheit des Agenten stammen aus dem aufgezeichneten Lauf.']],
    ['.vc-tabs__list [role="tab"]', ['Offen', 'Beanstandet']],
    ['main [role="group"] .vc-chip', ['Treibstoffzuschlag', 'Wartezeit', 'Zusatzleistungen', 'Tarif über dem Vertrag']],
    ['.vc-turn__title', ['Du bist dran']],
    ['.vc-turn__text > span', ['Treibstoffzuschläge beanstanden? Nur deine Entscheidung bewegt „Zurückgeholt“.']],
    ['.vc-turn > .vc-button:not([hidden])', ['21.300 € beanstanden', 'So lassen']],
    ...BYLINE,
    ['.vc-screen__foot > span', ['Beispieldaten: synthetische Rechnungen und ein wiederholter Lauf, kein Modell wird aufgerufen']],
  ],
  dashboard: [
    ['.vc-header__brand', ['Frachtprüfung']],
    ...BAND,
    ['h1.vc-claim', ['Spediteure haben diese Woche <mark>48.200&nbsp;€</mark> zu viel berechnet, der höchste Wert in zwölf Wochen.'], 'html'],
    ['h1.vc-claim + p', ['Eine Demo des Beispiels Frachtprüfung: zwölf Wochen synthetischer Frachtrechnungen, jede von einem KI-Agenten mit ihrem Vertrag abgeglichen.'], 'html'],
    ['.vc-stat__label', ['Geprüfte Rechnungen', 'Zurückgeholt', 'Bis zur Entscheidung']],
    ['.vc-stat__value', ['312', '12.400&nbsp;€', '6']],
    ['.vc-stat__unit', ['min']],
    ['.vc-stat__note', ['diese Woche', 'bisher beanstandet', '3 Tage von Hand']],
    ['.vc-exhibit__no', ['Abbildung 1', 'Abbildung 2', 'Abbildung 3', 'Abbildung 4']],
    ['.vc-exhibit > figcaption', ['Markierte Mehrkosten pro Woche, in Euro', 'Mehrkosten dieser Woche nach Art der Gebühr, in Euro', 'Rechnungen dieser Woche nach Frachtvertrag', 'Von der Rechnung zur Entscheidung, und wo die Zeit hingeht']],
    ['.vc-exhibit__source', [
      'Quelle: die synthetischen Rechnungen des Beispiels, Kalenderwochen 37 bis 48; die Markierungen des Agenten stammen aus aufgezeichneten Läufen.',
      'Quelle: die 312 synthetischen Rechnungen dieser Woche, abgeglichen mit vier Frachtverträgen.',
      'Quelle: wie Abbildung 2.',
      'Quelle: die Zeiten des wiederholten Laufs, der Median für eine markierte Rechnung.',
    ]],
    ...BYLINE,
    ['.vc-screen__foot > span', ['Beispieldaten: synthetische Rechnungen und wiederholte Läufe, kein Modell wird aufgerufen']],
  ],
  blank: [
    ['.vc-header__brand', ['Neuer Prototyp']],
    ...BAND,
    ['h1.vc-claim', ['Eine Aussage pro Bildschirm, <mark>ihre Zahl markiert</mark>.'], 'html'],
    ['h1.vc-claim + p', ['Hier ersetzen: ein Satz dazu, was der Prototyp tut und ob seine Daten echt sind.'], 'html'],
    ['.vc-exhibit__no', ['Abbildung 1']],
    ['.vc-exhibit > figcaption', ['Hier ersetzen: was die Abbildung zeigt, in ihrer Einheit']],
    ['.vc-exhibit__source', ['Quelle: hier ersetzen, woher die Zahlen kommen.']],
    ...BYLINE,
    ['.vc-screen__foot > span', ['Hier ersetzen: was simuliert ist']],
  ],
  landing: [
    ['.vc-header__nav a', ['Arbeiten', 'Themen', 'Werdegang', 'Kontakt']],
    ['h1.vc-claim', ['Agentic-AI-Prototypen, <mark>gebaut, um gezeigt zu werden</mark>.'], 'html'],
    ['h1.vc-claim + p', ['Ich bin Victor Pflüger, Berater für Data Science und KI.'], 'html'],
    ['h1.vc-claim ~ .vc-cluster .vc-button', ['Zu den Arbeiten', 'Kontakt aufnehmen']],
    ['.vc-exhibit__no', ['Abbildung 1']],
    ['.vc-exhibit > figcaption', ['Zwölf Prototypen und ein Showcase, nach Thema']],
  ],
  deck: [
    ['.vc-header__brand', ['Vici in zwölf Folien']],
    ['h1.vc-claim', ['Vici ist so gebaut, dass ein kalter Start in <mark>fünf Minuten</mark> zu einer Seite führt, die sichtbar Victors ist.'], 'html'],
    ['h2.vc-claim', [
      'Ein Stylesheet gestaltet <mark>151 Blöcke</mark>, vom Button bis zur Risikomatrix.',
      'Jeder Bildschirm macht <mark>eine Aussage</mark> und belegt sie mit höchstens zwei Abbildungen.',
      'Die Reviews von acht Prototypen haben Vici <mark>44-mal</mark> verändert.',
      'Ein Review macht aus <mark>dem, was ein Raum missverstand</mark>, eine Regel für jede Seite.',
      '<mark>40 Prüfungen</mark> halten Vici bei jedem Build an diese Regeln.',
      'Beide Themes halten alle <mark>186 Farbpaare</mark> lesbar.',
      'Derselbe Look erreicht <mark>sechs Orte</mark> jenseits der Webseite.',
      'Vici kam von der ersten Version zum neu gebauten 2.0 in <mark>42 Tagen</mark>.',
      'Eine Folie ist <mark>ein Abschnitt</mark> mit einer Aussage und ihrem Beleg.',
      'Beginne dein nächstes Deck mit dem <mark>Deck-Starter</mark>.',
    ], 'html'],
    ['main .vc-exhibit__source', [
      'Quelle: Vicis Repository am 9. Dezember 2026: Blöcke in DESIGN.md, src/icons/, src/docs/pages/ ohne die Startseite, integrations/, src/starters/ und die Themes in tokens.json.',
      'Quelle: dist/vici.min.css, dist/vici.js, dist/vici-theme.js und assets/fonts/, 1 kB = 1.000 Byte.',
      'Quelle: DESIGN.md, Überblick und Layout. Die Zahlen stammen aus dem Beispielfall des App-Starters, 312 synthetischen Frachtrechnungen; sie zeigen das Layout und messen nichts.',
      'Quelle: CHANGELOG.md, jeder Eintrag, der mit „From“ und einem Prototyp beginnt, 9. Dezember 2026.',
      'Quelle: CHANGELOG.md, Unreleased, Regeln aus den Reviews der Prototypen.',
      'Quelle: CHANGELOG.md, Unreleased, die Einträge aus Sovereignty Assessment 2.1.0 und Duty Radar 2.2.0.',
      'Quelle: scripts/check-deck.mjs, das seine Fehler in eine Kopie dieses Decks einbaut.',
      'Quelle: die 40 Dateien scripts/check-*.mjs, jede in npm run check oder npm run check:render, gruppiert nach der Regel in ihrer ersten Zeile.',
      'Quelle: src/tokens/tokens.json, gemessen von scripts/check-tokens.mjs nach der Kontrastdefinition der WCAG 2.2; 186 Paare am 9. Dezember 2026.',
      'Quelle: integrations/README.md und die sechs Ordner daneben.',
      'Quelle: scripts/check-integrations.mjs hält das Profil von diagram-design an den Tokens.',
      'Quelle: CHANGELOG.md; 42 Tage vom 23. Oktober bis zum 4. Dezember 2026.',
    ]],
    ['figure > figcaption > .vc-exhibit__no', ['Abbildung 2.1', 'Abbildung 2.2', 'Abbildung 3.1', 'Abbildung 4.1', 'Abbildung 4.2', 'Abbildung 6.1', 'Abbildung 6.2', 'Abbildung 7.1', 'Abbildung 8.1', 'Abbildung 8.2', 'Abbildung 9.1']],
    ...BYLINE,
  ],
};

/** Puts the German into the page; returns a problem when a selector's count doesn't match. */
function germanise(list) {
  for (const [sel, values, mode] of list) {
    const els = [...document.querySelectorAll(sel)];
    if (els.length !== values.length) return `German: "${sel}" matches ${els.length} element(s), the German has ${values.length}`;
    els.forEach((el, i) => {
      if (mode === 'html') { el.innerHTML = values[i]; return; }
      // Its own words: the first of its own text nodes takes the German, the others empty; child elements stay.
      const own = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim());
      const holder = document.createElement('span');
      holder.innerHTML = values[i];
      const text = holder.textContent;
      if (own.length) { own[0].textContent = (/^\s/.test(own[0].textContent) ? ' ' : '') + text; own.slice(1).forEach((n) => { n.textContent = ''; }); }
      else el.append(text);
    });
  }
  document.documentElement.lang = 'de';
  return null;
}

/** What doesn't fit, measured in the page. */
function measure(kind) {
  const out = [];
  const vh = window.innerHeight;
  const vw = document.documentElement.clientWidth;
  const doc = document.documentElement;
  const shows = (el) => el && el.getClientRects().length > 0 && el.checkVisibility();
  const inView = (el, name) => {
    if (!shows(el)) { out.push(`${name} doesn't show`); return; }
    const r = el.getBoundingClientRect();
    if (r.top < -0.5 || r.bottom > vh + 0.5 || r.left < -0.5 || r.right > vw + 0.5) out.push(`${name} runs from ${Math.round(r.top)} to ${Math.round(r.bottom)} px down and ${Math.round(r.left)} to ${Math.round(r.right)} px across, out of the ${vw} × ${vh} window`);
  };
  if (doc.scrollWidth > vw + 1) out.push(`the page scrolls sideways: ${doc.scrollWidth} px wide in a ${vw} px window`);
  // The band: one row, everything in it on it, every step showing.
  const band = document.querySelector('header.vc-header, [role="banner"]');
  if (!band) out.push('no band (header.vc-header)');
  else {
    const b = band.getBoundingClientRect();
    // On a deck's stage the band is 3 rem high, a share of the stage as the slides are.
    const stage = kind === 'deck' && document.documentElement.dataset.deckView === 'slides';
    const row = stage ? 3 * parseFloat(getComputedStyle(document.documentElement).fontSize) : 60;
    if (b.height > row + 0.5) out.push(`the band wraps: it is ${Math.round(b.height)} px high, not one row of ${Math.round(row)} px`);
    for (const el of band.querySelectorAll('*')) {
      if (el.closest('[role="tooltip"], .vc-tooltip, [popover], .vc-visually-hidden') || !shows(el)) continue;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      if (r.left < b.left - 1 || r.right > b.right + 1 || r.top < b.top - 1 || r.bottom > b.bottom + 1) {
        out.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.') || '(no class)'} "${(el.textContent || '').trim().slice(0, 24)}" sticks out of the band`);
        break;
      }
    }
    for (const steps of band.querySelectorAll('.vc-stepper')) {
      if (steps.scrollWidth > steps.clientWidth + 1) out.push(`the run's steps don't all show: ${steps.scrollWidth} px of steps in ${steps.clientWidth} px`);
    }
  }
  const claim = document.querySelector('h1');
  inView(claim, 'the claim (h1)');
  if (kind === 'screen') {
    if (doc.scrollHeight > vh + 1) out.push(`the page scrolls: it is ${doc.scrollHeight} px high in a ${vh} px window`);
    // The band's words start where the claim starts and end where the screen's body ends, at every width.
    const inner = document.querySelector('.vc-header__inner');
    const body = document.querySelector('.vc-screen__body');
    if (inner && claim && body) {
      const r = inner.getBoundingClientRect();
      const s = getComputedStyle(inner);
      const left = r.left + parseFloat(s.paddingLeft);
      const right = r.right - parseFloat(s.paddingRight);
      const c = claim.getBoundingClientRect();
      const b = body.getBoundingClientRect();
      const end = b.right - parseFloat(getComputedStyle(body).paddingRight);
      if (Math.abs(c.left - left) > 1) out.push(`the claim starts at ${Math.round(c.left)} px, the band's words at ${Math.round(left)} px`);
      if (Math.abs(end - right) > 1) out.push(`the screen's body ends at ${Math.round(end)} px, the band's words at ${Math.round(right)} px`);
    }
    const figures = document.querySelector('.vc-figures');
    if (figures) inView(figures, 'the key figures');
    inView(document.querySelector('.vc-byline'), 'the byline');
    const turn = [...document.querySelectorAll('[role="region"]')].find((r) => /^(your turn|du bist dran)$/i.test((r.getAttribute('aria-label') || '').trim()));
    if (turn) {
      inView(turn, 'the decision bar');
      const first = document.querySelector('main figure.vc-exhibit');
      if (first) {
        const t = turn.getBoundingClientRect();
        const r = first.getBoundingClientRect();
        if (r.top < -0.5 || r.bottom > t.top + 0.5) out.push(`the exhibit the decision asks about runs from ${Math.round(r.top)} to ${Math.round(r.bottom)} px, not in full above the decision bar at ${Math.round(t.top)} px`);
      }
    }
  } else if (kind === 'deck') {
    // The title slide's claim is in view, and the title fills the stage, or in the read view on a desk the window
    // under the band (on a phone a slide is as long as its words).
    const cover = claim && claim.closest('section');
    const foot = document.documentElement.dataset.deckView === 'slides' ? document.body.getBoundingClientRect().bottom : vh;
    if (cover && vw >= 768 && Math.abs(cover.getBoundingClientRect().bottom - foot) > 1) out.push(`the title slide ends at ${Math.round(cover.getBoundingClientRect().bottom)} px, not at the foot of the ${document.documentElement.dataset.deckView === 'slides' ? 'stage' : 'window'} at ${Math.round(foot)} px`);
  } else {
    const inner = document.querySelector('.vc-header__inner');
    if (inner && claim) {
      const r = inner.getBoundingClientRect();
      const s = getComputedStyle(inner);
      const left = r.left + parseFloat(s.paddingLeft);
      const right = r.right - parseFloat(s.paddingRight);
      const c = claim.getBoundingClientRect();
      if (Math.abs(c.left - left) > 1) out.push(`the claim starts at ${Math.round(c.left)} px, the band's words at ${Math.round(left)} px`);
      const exhibit = document.querySelector('main figure.vc-exhibit');
      const e = exhibit?.getBoundingClientRect();
      if (e && Math.abs(e.right - right) > 1) out.push(`Exhibit 1 ends at ${Math.round(e.right)} px, the band's words at ${Math.round(right)} px`);
    }
    for (const a of document.querySelectorAll('main figure.vc-exhibit td a')) {
      const lines = a.getClientRects().length;
      if (lines > 2) out.push(`"${a.textContent.trim()}" in Exhibit 1 runs to ${lines} lines`);
    }
    const cover = claim && (claim.closest('section, header, main') || claim.parentElement);
    const actions = cover ? [...cover.querySelectorAll('a.vc-button, button.vc-button')] : [];
    if (actions.length < 2) out.push(`the cover holds ${actions.length} action(s), not two`);
    actions.forEach((a, i) => inView(a, `the cover's action ${i + 1} ("${a.textContent.trim()}")`));
  }
  return out;
}

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const failures = [];
let renders = 0;

async function render(starter, [width, height], lang, plant) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(`${pathToFileURL(join(ROOT, 'starters', `${starter}.html`)).href}?guide=0`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const problems = [];
  if (lang === 'de') {
    const why = await page.evaluate(germanise, GERMAN[starter]);
    if (why) problems.push(why);
  }
  if (plant) await page.evaluate(plant);
  await page.evaluate(() => document.fonts.ready.then(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))));
  problems.push(...await page.evaluate(measure, SCREENS.includes(starter) ? 'screen' : DECKS.includes(starter) ? 'deck' : 'website'));
  // STARTER_FIT_SHOTS=<folder> keeps a screenshot of each render, to see what doesn't fit.
  if (process.env.STARTER_FIT_SHOTS && !plant) await page.screenshot({ path: join(process.env.STARTER_FIT_SHOTS, `${starter}-${width}x${height}-${lang}.png`) });
  problems.push(...errors.map((e) => `page error: ${e}`));
  await context.close();
  return problems;
}

try {
  // The test's own test: two planted mistakes on the app starter must be caught.
  const planted = [
    ['a brand too long for the band', /band wraps|sticks out of the band|steps don't all show/, () => {
      const brand = document.querySelector('.vc-header__brand');
      if (brand) brand.append(' and a much longer name that no band of sixty pixels has room for at all');
    }],
    ['a head that pushes the decision bar and the byline out of view', /out of the .* window|page scrolls|not in full above/, () => {
      const claim = document.querySelector('h1');
      const tall = document.createElement('div');
      tall.style.height = '480px';
      if (claim) claim.after(tall);
    }],
    ['a band whose words stop short of the screen\'s edges', /the band's words at/, () => {
      const inner = document.querySelector('.vc-header__inner');
      if (inner) inner.style.maxWidth = '900px';
    }],
  ];
  for (const [what, expect, plant] of planted) {
    const found = await render('app', SIZES[0], 'en', plant);
    if (!found.some((p) => expect.test(p))) failures.push(`self-test: ${what} was not caught (found: ${found.join('; ') || 'nothing'})`);
  }
  for (const starter of [...SCREENS, ...WEBSITES, ...DECKS]) {
    for (const size of DECKS.includes(starter) ? DECK_SIZES : WEBSITES.includes(starter) ? [...SIZES, ...WEBSITE_SIZES] : [...SIZES, ...SCREEN_SIZES]) {
      for (const lang of ['en', 'de']) {
        const problems = await render(starter, size, lang);
        renders++;
        for (const p of problems) failures.push(`starters/${starter}.html at ${size[0]} × ${size[1]}, ${lang === 'de' ? 'German' : 'English'}: ${p}`);
      }
    }
  }
} finally {
  await browser.close();
}

if (failures.length) {
  console.error(failures.map((f) => `✗ ${f}`).join('\n'));
  console.error(`\n${failures.length} problem(s)`);
  process.exit(1);
}
console.log(`Three planted mistakes caught first: a brand too long for the band, a head that pushes the decision bar and the byline out of view, and a band whose words stop short of the screen's edges.`);
console.log(`${renders} renders of the five starters at 1280 × 720 and 1024 × 768 in English and German, of the app, dashboard and blank starters also at 1920 × 1080, of the landing and the deck at 1920 × 1080 and 320 × 640: the band one row of 60 px (on the deck's stage one row of 3 rem) with every step showing and nothing sticking out; the app, dashboard and blank starters fit their screen with the claim, the key figures, the decision bar and the byline in view, the exhibit the decision asks about in full above the bar, and the band's words starting with the claim and ending with the screen's body; the landing's claim and both actions in view, its cover's words and Exhibit 1 within the band's measure and no name in Exhibit 1 past two lines; the deck's title filling its stage or the window under the band; nothing scrolls sideways.`);
console.log('STARTER FIT OK');
