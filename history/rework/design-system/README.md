# The Design System artifact's generator

These scripts built the Design System artifact "Vici" (<https://claude.ai/artifact/T29TnLHZTD9qnSuk5KskLW>) from this repository, following the artifact type's instructions for building from code. Vici has no component library to run, so the artifact takes the type's read-only route: every component card shows a static preview, the docs' own example with its overlays drawn open.

## Run it

Build the site first (`npm run build`), have Playwright with Chromium, and run each step from this folder with the checkout's path:

1. `node extract.mjs <checkout> components/exhibits.html components/actions.html components/forms.html components/content.html components/navigation.html components/feedback.html components/overlays.html components/data.html components/framework.html components/guide.html components/report.html brand/profile-links.html guidelines/layout.html start/prototypes.html` reads every demo from the built pages into `demos.json`.
2. `node build.mjs <checkout> <branch>@<sha>` writes the system's files to `out/project`: `tokens.json`, the brand book, 22 docs sections, 68 cards and the cover, the fonts, the stylesheet, the scripts and the licences, and lists the assets to upload in `out/uploads.json`.
3. `node render-check.mjs <checkout>` renders every preview in light and dark as the type's frame does, with the type-style classes the page compiles, at 880 px (the cover at 960), and records errors, failed requests, overflow and heights in `out/render.json`.
4. `node set-heights.mjs` writes each measured height into its card's marker.
5. `node finalize.mjs <checkout> <branch>@<sha> "<name>"` puts each asset's upload address into the files and writes a first sync's index.
6. `node lint-text.mjs <checkout>` holds the brand book to Vici's writing rules, checks every `vc-` name it mentions, and fails a preview class that shares a name with a type style. It ends on TEXT OK.

`sheet.py` and `cover-shot.mjs` make contact sheets of the screenshots and a picture of the cover to look at.

## What is written by hand

`src/README.md` is the brand book, `src/cover.html` the cover, `src/asset-readmes.json` each asset group's note and `lib/usage.mjs` each token's usage note. The cover's classes start with `cv-`, because the page turns every type style into a class of the same name, `cover` among them.

## Uploads

`uploads/ids-*.txt` hold one line per uploaded asset: its id in the artifact's store, its source's sha256 and its stored size. The 123 assets are the logos, monograms, icons, portrait and marks, copied from `assets/` unchanged. The store rewrites an SVG's markup (a self-closing element is written out with its closing tag; the geometry and colours stay) and keeps the source's sha256, which matches these lines; PNG and JPEG files are stored byte for byte.

## Re-sync after a merge

Run the six steps at the new commit. Upload an asset whose sha256 has no line here and add its line. Publish only the files under `project/` that changed, then read the published index, change its `lastChange` and any asset records, and publish it last, as the type's `SKILL.md` says. Never publish the index `finalize.mjs` writes over the existing system: it is a first sync's index.
