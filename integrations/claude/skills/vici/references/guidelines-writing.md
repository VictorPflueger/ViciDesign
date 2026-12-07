<!-- Written by scripts/build.mjs from src/docs/pages/guidelines/writing.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/guidelines/writing.html -->

# Writing

How Vici's pages, prototypes and guides are worded. The rules are for Victor and for the agents that build with him, and the build checks the ones it can.

On this page: [Voice](#voice) · [Claims and captions](#claims-and-captions) · [Headings and labels](#headings-and-labels) · [Names, not record ids](#names-not-ids) · [Short forms and unfamiliar names](#short-forms) · [Numbers and units](#numbers-and-units) · [Punctuation](#punctuation) · [Patterns Vici doesn't use](#patterns-vici-doesnt-use) · [German](#german)

## Voice

Write like a colleague explaining work they did: plain words, short sentences and the specific thing. If a sentence would fit any product, rewrite it until it fits only this one.

Do

Shows the 128 invoices the agent couldn't match

A number and a noun from the prototype. Nobody could put this heading on another product.

Don't

Turn your invoices into insight

It would fit any product, so it tells the reader nothing about this one.

- The docs site is in British English: colour, licence, organise, grey.
- A prototype speaks its audience's language, British English or German, from the guide to the error messages. See [German](#german).
- Address the reader as “you”. In these docs that is whoever builds with Vici; in a prototype, the person using it.
- Use the active voice and say who does what: “The agent matched 342 invoices”, not “342 invoices were matched”.
- Contractions are fine: isn't, you'll, doesn't.
- Cut words that change nothing: simply, just, really, in order to, please note.
- Mark what a model wrote with the AI's mark, the info colour and the sparkle, as the AI notice's tag AI and the AI callout draw it, so readers know which content is generated.

## Claims and captions

A screen built as an exhibit has three kinds of text that other pages lack: the claim over it, a caption on each exhibit and a source line under each. Each has one job.

**The words of an exhibit**

| Part | Its job | Example |
| --- | --- | --- |
| Claim | Says what is true, in one sentence with its figure, on two lines at most. The words that carry the figure go in `<mark>`. | Merging the two reports saves businesses up to €1.51m a year. |
| Caption | Says what the exhibit shows, and in which unit, after its number; the claim says what it proves. | Exhibit 4.1 Net relief a year by option, in € million |
| Source | Says where the figures come from and as of when, after “Source:”. A figure that rests on an assumption says which. | Source: the federal compliance-cost method (Destatis guide, February 2026) |

Do

Merging the two reports saves businesses up to €1.51m a year.

A claim: what is true, with the figure that proves it.

Don't

Relief by option

A topic. The room has to work out from the chart what it is meant to see.

- The claim and its exhibits agree: the figure under the highlighter is the exhibit's point, and the key figures never contradict the screen.
- Number exhibits by step on a screen with steps, as 4.1 and 4.2 on step 4; elsewhere 1, 2 and 3. A German page writes “Abbildung” for “Exhibit” and “Quelle” for “Source”.
- Every value carries its unit, on the value itself or once for all in the caption, as in “in € million”.

## Headings and labels

Readers scan before they read, so headings and labels carry the page. Each one names its subject in a few plain words.

- Write headings, buttons, tabs, menu items and table headers in sentence case. Where a style shows capitals, such as an avatar's initials, CSS sets them; see [Typography](guidelines-typography.md#capitals).
- A page's title, its navigation label and the links to it use the same words.
- A heading names what follows. No questions (“Why Vici?”), puns or taglines.
- A lead is one or two sentences, at most 40 words, and says what the page or section helps you do.
- Buttons start with a verb and say what happens: “Export CSV”, “Save changes”. Places are nouns: “Settings”, “Reports”. “How it works” is the one fixed exception, because it opens the guide on every prototype.
- Links name where they go: “the accessibility rules”, not “learn more” or “click here”.
- Errors say what happened and what to do next: “The file is larger than 20 MB. Choose a smaller file or compress it.”
- Empty states say what is missing and what comes next: “No invoices need a person today. New ones arrive after the morning run.”

<a id="names-not-ids"></a>
## Names, not record ids

A prototype's data gives every record an id: vendor 10003, agreement RA-CISCO, company code CC-1000. The visitor knows those things by name, so the screen says Meraki, the Cisco agreement and Frankfurt. The ids stay in the data, the engine, the tools and the logs.

Do

Splunk bills on its own account, so the year-end report never counts it

A name the room knows, and what follows from it.

Don't

Vendor 10005 has no KONZS for RA-CISCO

Three ids and a field name. Only the person who built the data can read it.

- One module turns ids into names, places and words, and everything that writes the screen goes through it, the agent's words and its drafts included. A new screen then can't forget to.
- Several names in one breath take their short form: “Meraki, Acacia and Splunk”, not three legal names. Where two short forms would clash, keep the word that tells them apart.
- A draft for someone who works in another system names what to change in words: “set the Cisco group key”, not “KONZS = CISCO”.
- A prototype's tests run `recordIdProblems(text, ids)` from `scripts/lib/ids.mjs` over the text of every screen, with the ids of its own data. Each id that still reaches the screen comes back as a problem.

<a id="short-forms"></a>
## Short forms and unfamiliar names

A prototype's subject brings its own short forms and names: BStatG and MiLoAufzV for two laws, PflichtenLichten for a federal plan, Z1 for a reason code. Whoever works with them reads them at a glance. The room reads them once, from a distance, and stops there.

Do

The trade and production reports ask for the same 4 items

The reports in words, where everyone in the room can read them.

Don't

§ 11 HdlDlStatG and § 9 ProdGewStatG overlap, reason Z1

Two short titles and a code. Only someone who works with these laws can read it.

- A short form the room can't expand doesn't carry a screen. Name the thing in words on the element itself: a projector and a touch screen show no hover, and a visitor who doesn't know to point never finds it. Duty Radar's law map writes “Trade and services statistics” on the row and HdlDlStatG beside it where the window has room.
- Hover only adds: a second name, a source, a hint that repeats what the screen already says. A `title` on anything that isn't a control shows on hover alone, so `writingProblems(html)` reports it, as it reports a tooltip on an element that takes no focus. In Sovereignty Assessment's domain review, what a level and a critical block meant stood in small type and behind hover, and the reviewer found neither: the key now stands under the score at the story's size.
- Where the short form is the evidence, as in a citation, it stays on the screen beside the name in words and links to the source: “Trade and services statistics, § 11 HdlDlStatG”.
- A name the room has never heard says what it is in plain words where it first appears: “PflichtenLichten is the federal and state governments' plan to take duties off businesses.”
- A code from the data's own vocabulary, such as a reason code, reads as its words: “because both ask for the same data”, not “Z1”. The code stays in the data and the logs, as record ids do.
- A check holds a page to this. A prototype keeps a glossary of every short form and unfamiliar name its screens show, each with its long form and a source, and writes each one out where it first appears on a step: “DVDV (Deutsches Verwaltungsdiensteverzeichnis: the directory through which administrations find each other)”. `shortFormProblems(html, glossary)` from `scripts/lib/shortforms.mjs` reports a short form that isn't written out where it first appears, or that the glossary lacks; EU, USA, KI, AI, IT and the legal forms pass, as do a word set in capitals and a unit. Call it on each step's markup; the vici skill's `check-page.mjs` runs it on the page as served.

## Numbers and units

Numbers are often the point of a Vici page, so they are written the same way everywhere.

**Number formats in English and German**

| What | English | German |
| --- | --- | --- |
| Thousands and decimals | 12,450.5 | 12.450,5 |
| Percentages | 72.8 % | 72,8 % |
| Units | 16 px, 20 MB, 5 min | 16 px, 20 MB, 5 min |
| Money | €1,250 | 1.250 € |
| Dates in text | 19 November 2026 | 19. November 2026 |
| Dates in tables | 19 Nov 2026 | 19.11.2026 |
| Times | 14:30 | 14:30 Uhr |
| Ranges | 10–20 px | 10–20 px |
| Negative numbers | −3.2 % | −3,2 % |

- Use figures for anything counted or measured: 3 suppliers, 128 invoices, 5 min. In running prose, one to nine can be words when nothing is measured, as in “two options”.
- Every number carries its unit, on the element or in a legend in words: “745 duties”, “€1.51m a year”, “12 reports a year”. A bare 6 beside a name leaves the room to guess what it counts, so a column of counts names its unit in its heading or its legend, as Duty Radar's law map does with “Duties: found in each law”.
- Put a no-break space (`&nbsp;`) between a number and its unit, the percent sign included, so the two never wrap apart. This follows SI usage, and German style asks for it too.
- Round to what the reader needs, and keep the same number of decimals within a column: 72.8 %, not 72.8125 %.
- A figure that rests on part of the data, or on a side the sources leave open, says so in words beside it: “77 on 5 of 6 layers”, “level 2, one side not in the sources”. A question mark after a number (“2?”) leaves the reader to guess what is missing.
- Set columns of numbers, counters and anything that updates in tabular figures. Vici's table cells with `.vc-num`, stats and badges already use them; elsewhere add `.vc-tabular`.
- Use the minus sign (−) for negative numbers and the multiplication sign for dimensions: 640 × 640 px.
- Keep ISO dates (2026-11-19) for exports, file names and code.

## Punctuation

- Use curly quotation marks in prose: “double”, with ‘single’ inside. Code keeps straight quotes. German uses „these“; see [Typesetting German](guidelines-typography.md#typesetting-german).
- Don't use dashes as punctuation in English sentences. A comma, a colon, brackets or a full stop does the job. The en dash joins ranges: 10–20 px, P0–P3.
- Leave exclamation marks out of interface text.
- Leave out the serial comma (red, green and blue) unless the sentence would be misread without it.

## Patterns Vici doesn't use

These patterns make a page look generated. Each has a plainer alternative, and `npm run check` fails on the ones it can find in the docs and starters. A prototype runs the same patterns over its pages with `writingProblems(html)` from `scripts/lib/writing.mjs`.

**Patterns and what to write instead**

| Pattern | Example | Instead | Checked |
| --- | --- | --- | --- |
| An eyebrow or kicker: a small capitalised label above a heading | GUIDELINES above “Colour” | Nothing. The navigation already says where you are. If the label carried information, such as a date or a status, put it after the heading as a caption or a tag. | Yes |
| Fragments stapled together with middle dots | “Fast · Simple · Yours” | A sentence. Middle dots are fine between metadata, as in “12 Nov · 4 min read”, and in page titles. | No |
| Numbered headings that aren't steps | “1 · Cells, not circles” | Plain headings. Number only a real sequence, with an ordered list or the [stepper](components-navigation.md#stepper). | Yes |
| List items that start with a bold label and a colon | “**Performance:** faster loading” | A sentence, or a table when every item pairs a term with its meaning. | Yes |
| Dashes as all-purpose punctuation | “Built for speed — and for you” | A comma, a colon, brackets or a full stop. | Em dashes |
| Happy talk and hero clichés | “Welcome to…”, “Hello, I'm…”, “Why Vici?” | Start with what the page is for. | No |
| Groups of three, and “not just X, it's Y” | “Fast, flexible and fun” | The one claim that is true, with its evidence. | No |
| Decorative icon grids | Three icons in squares over three short blurbs | Icons only where they help someone find or recognise something; see [Shapes carry meaning](guidelines-form.md#shapes-carry-meaning). | No |
| Stock words | seamless, robust, leverage | The words in the table below. | Yes |

### Stock words

These words turn up in generated text far more often than in people's writing, and most say nothing that a plainer word wouldn't. The check reads the same list as this table.

**Words Vici's pages leave out**

| Instead of | Write |
| --- | --- |
| leverage, utilise, utilize | use |
| seamless, effortless | say what is quicker or gone: “one click”, “no sign-in” |
| robust, powerful, cutting-edge, state-of-the-art, world-class, best-in-class, next-level, game-changing | say what it handles: “10,000 rows”, “works offline” |
| empower, elevate, supercharge, unleash, revolutionise, revolutionize | say what the reader can now do |
| streamline | say what got shorter or faster |
| delve, deep dive, dive into | look at, read, cover |
| crucial, pivotal | important, or say why it matters |
| comprehensive, holistic | complete, or say what it covers |
| furthermore, moreover, additionally | also, or start a new sentence |
| synergy, paradigm | say what works together, or what changed |
| testament, tapestry, vibrant, stunning, breathtaking, nestled, boasts, plethora, myriad | leave it out and describe the thing |
| in today's, it's worth noting, it is important to note, at its core | start with the point |
| landscape, journey, realm, ecosystem (when figurative) | when figurative, name the thing: the market, the process, the field |

## German

Some prototypes and demos are in German. A German surface is German throughout: the guide, buttons, table headers, errors and the byline. Product names and established terms, such as Dashboard or Agentic AI, stay as they are.

- Set `lang="de"` on `<html>`, or on the element when a German part sits inside an English page.
- Prefer labels that address no one: “Bericht exportieren”. Where a sentence has to address the reader, use “Sie”.
- Write buttons as infinitives or short commands without a pronoun: “Exportieren”, “Weiter”.
- Join compounds, and hyphenate around English parts: “Lieferantenrabatt”, “Agentic-AI-Showcase”.
- Numbers and dates follow the German column of the [number formats](#numbers-and-units). Quotation marks, dashes and hyphenation are covered in [Typesetting German](guidelines-typography.md#typesetting-german).

**Built-in words in English and German**

| Where | English | German |
| --- | --- | --- |
| Guide title | How the prototype works | So funktioniert der Prototyp |
| Guide button | How it works | So funktioniert's |
| Guide footer | Back, Next, Start | Zurück, Weiter, Starten |
| Guide count, `data-vc-guide-count` | {n} of {total} | {n} von {total} |
| Name of the guide's list of chapters, `data-vc-guide-rail` | Chapters | Kapitel |
| Close button | Close | Schließen |
| Exhibit caption | Exhibit 4.1 | Abbildung 4.1 |
| Source line | Source: | Quelle: |
| Byline | Built by | Erstellt von |
| Byline, LinkedIn link | Victor Pflüger on LinkedIn | Victor Pflüger auf LinkedIn |
| Byline, website link | Victor Pflüger's website | Website von Victor Pflüger |

The guide titles for demos, challenges and showcases are on the [How it works guide](components-guide.md#title-pattern) page.
