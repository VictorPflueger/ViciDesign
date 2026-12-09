<!-- Written by scripts/build.mjs from the docs and the repository; edit that, not this file. -->

# The Vici skill's references

Vici 2.0.0. Every file here is written by the build from the repository, so it matches the release this plugin came with.

| File | What it holds |
| --- | --- |
| [brief.md](brief.md) | The agent brief: who a prototype is for, the three things it keeps, how to build it step by step, the checks and the partner review |
| [design.md](design.md) | DESIGN.md, the design contract: colours, type, layout, depth, shapes and components in the Exhibit world, and the named rules |
| [starter-app.html](starter-app.html) | The app starter, its links pointing into vici/ beside the page |
| [starter-dashboard.html](starter-dashboard.html) | The dashboard starter, its links pointing into vici/ beside the page |
| [starter-blank.html](starter-blank.html) | The blank starter, its links pointing into vici/ beside the page |
| [starter-landing.html](starter-landing.html) | The landing starter, its links pointing into vici/ beside the page |
| [starter-deck.html](starter-deck.html) | The deck starter, its links pointing into vici/ beside the page |
| [start-getting-started.md](start-getting-started.md) | Start, Getting started: Copy a starter, put Vici beside it in a vici/ folder, open it and replace its content. Or add Vici to a page you already have. |
| [start-starters.md](start-starters.md) | Start, Starters: Five whole pages to start from: an app prototype, a demo of figures, a blank prototype under a strict security policy, a personal website and a presentation. What each holds, and what to keep and what to replace. |
| [start-prototypes.md](start-prototypes.md) | Start, Build a prototype: The brief for an agent that builds a prototype, demo, challenge or showcase for Victor, the instructions for a Claude project that builds with Vici, and the rules behind them: who it is for, the byline, the talk track, key figures, the screen as an exhibit from top to bottom, what is never kept, the partner review and the checks. |
| [start-presentations.md](start-presentations.md) | Start, Build a presentation: How a presentation is built with Vici: one web page that you present one slide at a time, that people read as a page and that prints as a handout. Its two views, anatomy, layouts, keys and builds, interaction, motion, printing, words, how to start one from the deck starter, how to check it, and how to deliver it as an HTML file and a PDF. |
| [start-theming.md](start-theming.md) | Start, Theming: Light and dark themes, the theme toggle, theme islands such as the band, and how to override tokens without fighting the cascade. |
| [start-integrations.md](start-integrations.md) | Start, Integrations: Vici's palette and type in Streamlit, Power BI, Python charts, Tailwind CSS and design tools, generated from the same tokens, grey with one point; and the vici plugin, which teaches Claude to build with Vici. |
| [start-tokens.md](start-tokens.md) | Start, Token reference: Every design token as a CSS custom property with its value, generated from src/tokens/tokens.json at build time: primitives, the two themes and the component values. |
| [start-migration.md](start-migration.md) | Start, Move from 1.x: Move a page built on Vici 1.x to 2.0: replace its copy of Vici, then the 1.x names the checks find, each with what takes its place. Every class and custom property 2.0 renames or removes is listed here. |
| [start-licence.md](start-licence.md) | Start, Licence: What you may do with Vici: MIT for the code, tokens, icons and docs; Victor Pflüger's name, portrait, logo and monogram reserved; the fonts under the SIL Open Font License; other brands' logos belong to them. |
| [guidelines-principles.md](guidelines-principles.md) | Guidelines, Concept & principles: The idea behind Vici, every screen a consulting exhibit, and the principles every component and every prototype follows. |
| [guidelines-writing.md](guidelines-writing.md) | Guidelines, Writing: How Vici's pages, prototypes and guides are worded: voice, claims and captions, headings and labels, numbers and units, punctuation, German, and the patterns Vici leaves out. |
| [guidelines-colour.md](guidelines-colour.md) | Guidelines, Colour: White paper, merlot ink, one rose highlighter for the point and warm greys for the rest; the palette, colour coding, semantic tokens for light and dark, and measured contrast. |
| [guidelines-typography.md](guidelines-typography.md) | Guidelines, Typography: Source Serif 4 for claims, headings and figures, Source Sans 3 for everything a person reads to work a screen, Source Code Pro for code; the type scale, text styles and numbers. |
| [guidelines-form.md](guidelines-form.md) | Guidelines, Form: Square corners, rules in a few fixed weights and one shadow for what floats: the shapes of Vici, and the four parts that stay round. |
| [guidelines-layout.md](guidelines-layout.md) | Guidelines, Layout & spacing: How a screen reads from top to bottom, the 4 px grid and its spacing scale, containers and breakpoints, and the layout primitives: stack, cluster, grid, split and the screen. |
| [guidelines-motion.md](guidelines-motion.md) | Guidelines, Motion: One motion of Vici's own, the highlighter drawn across a figure a decision moved; transitions of 150 to 250 ms that show state; and nothing that moves under reduced motion. |
| [guidelines-icons.md](guidelines-icons.md) | Guidelines, Iconography: An original set of line icons ruled on a 24 px grid with one 1.6 px stroke, used as CSS classes, a sprite or inline SVG. |
| [guidelines-data-viz.md](guidelines-data-viz.md) | Guidelines, Exhibits and charts: How a screen proves its claim: numbered exhibits with a source line, grey with one point, the form that fits each question, and six colour-blind-safe series for when categories need telling apart. |
| [guidelines-accessibility.md](guidelines-accessibility.md) | Guidelines, Accessibility: WCAG 2.2 AA as the floor: contrast, the text floor and the form checked by the build, visible focus on every control, keyboard patterns per component, semantics and motion. |
| [components-exhibits.md](components-exhibits.md) | Components, Exhibits: The parts of a Vici screen: the claim with its figure under the highlighter, key figures, numbered exhibits, bars and the decision bar. |
| [components-actions.md](components-actions.md) | Components, Actions: Buttons, icon buttons, toggle buttons, button groups, links, the segmented control and the attention cue. |
| [components-forms.md](components-forms.md) | Components, Forms: Fields, text inputs, textarea, select, combobox, date and file inputs, checkbox, radio, switch, slider, chips, rating and the drop zone. |
| [components-content.md](components-content.md) | Components, Content: Cards, accordion, lists, list groups, dividers, tags, badges, avatars with presence, timelines and code blocks. |
| [components-navigation.md](components-navigation.md) | Components, Navigation: The band with its sections and the run's tracker, side navigation, footer, tabs, breadcrumb, pagination, stepper and carousel. |
| [components-feedback.md](components-feedback.md) | Components, Feedback: Alerts and banners, callouts, toasts, progress bars, the spinner, skeletons and empty states. |
| [components-overlays.md](components-overlays.md) | Components, Overlays: Modal dialog and drawer on native <dialog>, menus and popovers on the Popover API, and accessible tooltips. |
| [components-data.md](components-data.md) | Components, Data display: Ruled tables with sorting, sticky headers and selection; counts that open what they count; sparklines; legends; chart frames; a risk matrix of impact and likelihood, and a horizon strip of when its issues arrive. |
| [components-guide.md](components-guide.md) | Components, How it works guide: The standard talk track: the short guide that opens with every prototype, demo, challenge and showcase and says what it does, how it works and how to present it. Title, chapters, copy rules, markup, two languages, behaviour, opening, the presenting chapter, key figures and presenting step by step. |
| [components-framework.md](components-framework.md) | Components, Framework view: The areas of a strategy framework, such as a SWOT's four fields, a PESTEL's six factors or a canvas's nine blocks, and the items in them, each with a mark and a word for its state. |
| [components-report.md](components-report.md) | Components, Report: The document a run ends in: a cover and pages that read as sheets on screen, print on A4 landscape with the prototype's footer on every page and leave as an HTML file of their own. |
| [components-classes.md](components-classes.md) | Components, Classes A–Z: Every class in dist/vici.css, A to Z, with the page and section that show it. |
| [brand-logo.md](brand-logo.md) | Brand, Logo: Vertex is Victor Pflüger's logo. Which file to use where, the symbol, lockup, app icon, favicon, wordmarks and monogram, and the rules for using them. |
| [brand-profile-links.md](brand-profile-links.md) | Brand, Byline and profile links: How every prototype, demo and website built with Vici says that Victor Pflüger built it. The “Built by” byline and its markup for any page, where it goes, profile links in footers and contact sections, a Streamlit helper, other brands' logos, the link rules and the portrait. |
| [diagram-design-vici.md](diagram-design-vici.md) | The diagram-design skill's profile for Vici (integrations/diagram-design/vici.md) |
