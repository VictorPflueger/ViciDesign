// Nothing moves on by itself (components/guide.html#no-auto-advance): no step, section, chapter or slide of a page
// built with Vici opens without a click, a key or a clicker. A pure function, so a prototype's own tests can import it:
// import { autoAdvanceProblems } from '<ViciDesign>/scripts/lib/advance.mjs'.
//
// It reads a page, or one of its own scripts wrapped in <script>…</script>, and reports what such a walk is built from:
//   - a button whose words are only Play, Pause or Resume (Abspielen, Wiedergabe, Pausieren, Pause, Fortsetzen), the
//     control that starts or stops a walk through the steps; a start button that says what it starts, such as "Run the
//     simulation", passes;
//   - the pause icon (vc-icon--pause, a <use> of #vc-pause or a "pause" icon a script names), since a page that does
//     not move by itself has nothing to pause;
//   - a bar that says the page is playing ("Playing", "Spielt ab", "Wiedergabe läuft") or counts down to the next
//     step ("Next in 10 s", "in {n} s", "Weiter in 5 s"), or words that say it plays by itself;
//   - code or markup named for it: autoplay, auto-play, auto-advance, autoadvance, autoNext, autostep and the like.
// A <video> or <audio> element, with what it holds, is left out: its own Play is the visitor's.
// The caller passes the page or file without its comments, as check-page.mjs does, so code commented out counts for none.

const PLAY_WORDS = /^(?:play|pause|resume|playing|abspielen|wiedergabe|wiedergeben|pausieren|fortsetzen|weiter abspielen)$/i;
const words = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();

/** Problems with a page or script that moves on by itself; an empty list means nothing does. */
export function autoAdvanceProblems(html) {
  const out = new Set();
  const page = html.replace(/<(video|audio)\b[\s\S]*?<\/\1\s*>/gi, ' ');
  for (const m of page.matchAll(/<button\b[^>]*>([\s\S]*?)<\/button>/gi)) {
    const said = words(m[1]);
    if (PLAY_WORDS.test(said)) out.add(`a "${said}" button: nothing moves to the next step by itself, so there is nothing to play or pause; the person moves on with Next, a step, a key or a clicker`);
  }
  if (/\bvc-icon--pause\b|#vc-pause\b|["'`]pause["'`]\s*(?:[:?)\],]|$)/i.test(page)) out.add('a pause icon: a page that does not move on by itself has nothing to pause');
  // Strings a script writes into the bar, and the bar's own words.
  for (const m of page.matchAll(/(["'`>])\s*(Playing|Spielt ab|Wiedergabe läuft|Läuft automatisch)\b/g)) out.add(`"${m[2]}" in the page: it says the page moves on by itself`);
  for (const m of page.matchAll(/\b(?:next|weiter|nächster schritt|moves on|geht weiter)\b[^<>"'`\n]{0,60}?\bin\s+(?:\d+|\$\{[^}]+\}|\{[^}]+\})\s*(?:s|sec|seconds?|sek(?:unden)?)\b/gi)) out.add(`a countdown to the next step ("${m[0].trim()}")`);
  // Words that tell the visitor the page walks on: "It plays by itself and stops where you act".
  for (const m of page.matchAll(/\b(plays (?:on )?by itself|plays on its own|walks the steps by itself|spielt (?:von selbst|automatisch|selbstständig) ab)\b/gi)) out.add(`"${m[1]}": it says the page moves on by itself`);
  // A string that is only a countdown, as a script writes it beside Next: "in 10 s", `in ${left} s`.
  for (const m of page.matchAll(/(["'`])\s*(in\s+(?:\d+|\$\{[^}]+\})\s*(?:s|sek))\s*\1/gi)) out.add(`a countdown ("${m[2]}") beside the next step`);
  for (const m of page.matchAll(/\b(auto[-_]?(?:play(?:ing)?|advanc\w*|next|step\w*|walk\w*|skip\w*)|autoPlay|autoAdvance|autoNext|autoStep)\b/gi)) out.add(`"${m[1]}": nothing moves to the next step by itself`);
  return [...out];
}
