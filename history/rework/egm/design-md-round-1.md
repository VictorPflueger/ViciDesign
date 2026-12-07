# Goldfish review report: DESIGN.md, round 1

- **Target:** `DESIGN.md` (copied verbatim into the plugin as `references/design.md`), the whole file.
- **Reviewers:** egm-comprehension and egm-codebase-details, re-implementation standard. Both completed.
- **Context:** `src/tokens/tokens.json`, `dist/`, `DESIGN.md`.
- **Round result:** not clean (ten Majors). Decision gate: auto accept.
- **Note:** written after the round from the resolution notes. The reviewers' own reports were not kept, so the findings are grouped by subject and not attributed to a reviewer.

## Findings and resolution

| Id | Severity | Finding | Category | Resolution |
|---|---|---|---|---|
| design-1-1 | Major | Targets: "every control and link is at least 40 px" contradicts the 32 px small controls, and several controls are smaller than 40 px. | PROPOSE FIX | Fixed in the text: 40 px by default, 48 px large, 32 px small for dense screens only; the controls under 40 px (close buttons of alerts, toasts and dialogs, a tag's remove button, the rating, the footer's links) are named as an open item for a later release. |
| design-1-2 | Major | The frontmatter's components differ from the CSS: secondary, ghost and chip are transparent, not paper; the secondary's hover is `surface-hover`; a tag is `neutral-bg` with `neutral-text`. | PROPOSE FIX | Fixed, with `surface-hover`, `neutral-bg` and `neutral-text` added to the colours (held to the tokens by the build). |
| design-1-3 | Major | "Label/Mono Font: Source Code Pro" reads as if labels were mono; table cells are 400, not the label's 600. | PROPOSE FIX | Fixed: "Mono Font", for code only; table cells are body text at 400. |
| design-1-4 | Major | Night values missing or incomplete for the primary's states, disabled words, the inverse surface and the band's hover. | PROPOSE FIX | Fixed: pressed `#f2bdb8`, disabled `#716163`, inverse `#f3eceb` with `#250010`, band hover `#350f1f`. |
| design-1-5 | Major | The Paint Only Rule says no transition moves a size, but the accordion transitions `block-size`, and `check-craft` let it through. | PROPOSE FIX | Fixed in code: `check-craft` catches `block-size`, `inline-size` and their bounds (planted samples first); the accordion opens at once and its words fade in. |
| design-1-6 | Major | "Under reduced motion every change appears at once" is wrong for the spinner and the attention outline. | PROPOSE FIX | Fixed: the spinner turns slowly (2.4 s a turn); the attention outline shows settled. |
| design-1-7 | Major | Tooltip timing is wrong: 100 ms with the script, 120 ms with the stylesheet alone; it closes 150 ms after the pointer leaves, and on Escape or use. | PROPOSE FIX | Fixed. |
| design-1-8 | Major | The guide's opening rules are incomplete: only a guide with `data-vc-guide-auto` opens by itself, `?guide=off` and chapter ids or numbers work too, and the session key is unnamed. | PROPOSE FIX | Fixed. |
| design-1-9 | Major | Nothing tells a re-implementer what a page takes: the files, the head lines, the naming, `tokens.json`, themes and theme islands, the script's calls and events, what works without the script. | PROPOSE FIX | Fixed: a section "Using Vici", linked from the overview, which also states the version. |
| design-1-10 | Major | Three words `vici.js` writes are fixed English ("Show slide N of M", "Copied", "Copy failed"), against Q12. | PROPOSE FIX | Fixed in code: `data-vc-carousel-dot`, `data-vc-copy-done` and `data-vc-copy-failed` (browser test first in `check-render`); documented on Navigation and Content. |
| design-1-11 | Nit | Disabled opacity (45 %) and `.vc-button--toggle` are unstated. | PROPOSE FIX | Fixed in Buttons. |
| design-1-12 | Nit | Anatomy lines for the signature components (claim, key figure, bars, the decision bar) are thin for a re-implementation. | DECLINE | Open: the component pages give the markup first. |
| design-1-13 | Nit | Some values are missing: the scrim (55 %), the band control's edge (32 % mix), link hover, focus geometry exceptions, per-component motion, the lede (1.125 rem). | DECLINE | Open. |
| design-1-14 | Nit | The night status on-solid values and the data series' names are not listed. | DECLINE | Open: `dist/tokens.json` carries them. |
| design-1-15 | Nit | The cover title's size lives in the landing starter's CSS, not a token. | DECLINE | Open. |
| design-1-16 | Nit | The Two Roses Rule doesn't name its exception for the current row. | DECLINE | Open. |
| design-1-17 | Nit | Filter chips are page code; the caution callout uses `warning-text`; forced colours and print get one line each. | DECLINE | Open. |
| design-1-18 | Nit | No glossary (run, tracker, Vertex, starter), page types, check paths or reference paths. | DECLINE | Open. |
