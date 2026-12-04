<!-- Written by scripts/build.mjs from src/docs/pages/brand/profile-links.html; edit that, not this file. Published at https://victorpflueger.github.io/ViciDesign/brand/profile-links.html -->

# Byline and profile links

Every prototype, demo and website built with Vici, Victor's personal site and these docs included, says who built it in the same way: “Built by”, his name, his LinkedIn and his website, at the end of the page. Its look may change between versions; what it says, where it sits and where its addresses come from stay as they are.

On this page: [Every surface](#every-surface) · [Byline](#byline) · [In footers and contact sections](#in-footers-and-contact-sections) · [Other brands' logos](#other-brands-logos) · [Link rules](#link-rules) · [Portrait](#portrait)

## Every surface

Whatever it looks like, a byline keeps these on every surface:

**What every byline keeps**

| Part | Rule |
| --- | --- |
| Words | “Built by”, or “Erstellt von” on a German surface, then the name Victor Pflüger |
| Links | His LinkedIn profile and his website, both with `rel="author"` |
| Addresses | From `src/brand/profile.json` only. The build writes them into these docs, the starters and the Streamlit helper, so when the website moves to its own domain, one line changes |
| Place | The end of the page: the footer, the bottom of an app's sidebar, or the foot of a single screen that doesn't scroll (`vc-screen__foot`), as the app starter has it. A prototype from 1.x, such as Dispatch Lab, keeps it in a strip under its band, which the rule allows too. Never inside the How it works guide or a dialog |
| The website link | A globe, named “Victor Pflüger's website”, with the tooltip “Website” |
| Targets | Both links at least 40 px high and wide |
| Without links | A surface that can't hold links, such as a Power BI report, reads “Built by Victor Pflüger” followed by the website address |

`npm run check` fails when a docs page, a starter or the Streamlit helper has no byline, or when either link is missing. A prototype checks its own page with `bylineProblems(html)` from `scripts/lib/byline.mjs`.

## Byline

The byline reads “Built by”, then the portrait, the name and LinkedIn's logo as one link to LinkedIn, then a globe that links to the website. The first link gives one generous target and one clear name for screen readers, “Victor Pflüger on LinkedIn”. The portrait is a square avatar at `--xs`, 24 px.

```html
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
```

LinkedIn's logo is an image in black. In the dark theme, and on dark grounds such as the band or a brand footer, `.vc-platform-mark` shows it in white, as LinkedIn's own white file has it.

**The byline's parts**

| Class | What it holds |
| --- | --- |
| `.vc-byline` | The whole line, a paragraph at the end of the page |
| `.vc-byline__label` | “Built by”, or “Erstellt von” |
| `.vc-byline__person` | The portrait, the name and LinkedIn's logo: one link to LinkedIn, or plain text when each profile has a link of its own |
| `.vc-byline__name` | The name |
| `.vc-byline__links` | The profile links after the name, when there are several |
| `.vc-byline__icon` | A link that shows only a logo or the globe, with a 40 px target |

### With several profiles

When the byline links to more than one profile, the name stops being a link and each profile gets its own, the website included: as words where there's room, or as logos where there isn't. A logo link needs an `aria-label` that names the person and the platform, and a tooltip with the platform's name.

```html
<p class="vc-byline">
  <span class="vc-byline__label">Built by</span>
  <span class="vc-byline__person">
    <span class="vc-avatar vc-avatar--xs"><img src="vici/assets/brand/portrait-96.jpg" alt="" width="96" height="96"></span>
    <span class="vc-byline__name">Victor Pflüger</span>
  </span>
  <span class="vc-byline__links">
    <a href="https://www.linkedin.com/in/victorpflueger" rel="author">LinkedIn</a>
    <a href="https://github.com/VictorPflueger" rel="author">GitHub</a>
    <a href="https://victorpflueger.github.io/VIP/index.html" rel="author">Website</a>
  </span>
</p>
<p class="vc-byline">
  <span class="vc-byline__label">Built by</span>
  <span class="vc-byline__person">
    <span class="vc-avatar vc-avatar--xs"><img src="vici/assets/brand/portrait-96.jpg" alt="" width="96" height="96"></span>
    <span class="vc-byline__name">Victor Pflüger</span>
  </span>
  <span class="vc-byline__links">
    <span class="vc-tooltip-anchor">
      <a class="vc-byline__icon" href="https://www.linkedin.com/in/victorpflueger" rel="author" aria-label="Victor Pflüger on LinkedIn"><img class="vc-platform-mark" src="vici/assets/marks/linkedin.png" alt="" width="840" height="779"></a>
      <span class="vc-tooltip" aria-hidden="true">LinkedIn</span>
    </span>
    <span class="vc-tooltip-anchor">
      <a class="vc-byline__icon" href="https://github.com/VictorPflueger" rel="author" aria-label="Victor Pflüger on GitHub"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="vc-platform-mark" aria-hidden="true" focusable="false"><path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943"/></svg></a>
      <span class="vc-tooltip" aria-hidden="true">GitHub</span>
    </span>
    <span class="vc-tooltip-anchor">
      <a class="vc-byline__icon" href="https://victorpflueger.github.io/VIP/index.html" rel="author" aria-label="Victor Pflüger's website"><span class="vc-icon vc-icon--globe" aria-hidden="true"></span></a>
      <span class="vc-tooltip" aria-hidden="true">Website</span>
    </span>
  </span>
</p>
```

<a id="byline-anywhere"></a>
### Outside this site

A page outside these docs loads the byline's images from its own copy of Vici, the `vici/` folder that [Getting started](start-getting-started.md#get-vici) sets up, so the byline works offline and under a policy that allows only the page's own files. A starter copied from these docs already ends with it. On any other page, put this at the end:

index.html

```html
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
```

A page that may load files from another server can take the images from jsDelivr instead: replace `vici/` with `https://cdn.jsdelivr.net/gh/VictorPflueger/ViciDesign@v2.0.0/`, pinned to the release the page uses.

Streamlit apps don't load Vici's stylesheet, so `integrations/streamlit/vici_byline.py` writes the same byline with inline styles, its images from jsDelivr, pinned to the release. Copy it next to the app:

app.py

```python
import streamlit as st
from vici_byline import vici_byline

st.sidebar.markdown(vici_byline(), unsafe_allow_html=True)            # light theme
# st.sidebar.markdown(vici_byline(dark=True), unsafe_allow_html=True)  # dark theme
```

On a German app, `vici_byline(label="Erstellt von")` changes the words.

## In footers and contact sections

A website's footer lists the profiles by name under a heading, in the same order everywhere: LinkedIn, GitHub, then the personal site. The byline goes in the bottom row.

```html
<footer class="vc-footer vc-footer--brand">
  <div class="vc-container">
    <div class="vc-footer__grid">
      <div><p class="vc-footer__title">Vici</p><p style="margin:0">Victor Pflüger's design system for prototypes, demos and websites.</p></div>
      <div><p class="vc-footer__title">Elsewhere</p><ul><li><a href="https://www.linkedin.com/in/victorpflueger" rel="author">LinkedIn</a></li><li><a href="https://github.com/VictorPflueger" rel="author">GitHub</a></li><li><a href="https://victorpflueger.github.io/VIP/index.html" rel="author">Website</a></li></ul></div>
    </div>
    <div class="vc-footer__bottom">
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
  </div>
</footer>
```

### On the personal site

Victor's personal site carries the byline too, at the end of every page like any other surface; there the globe links to the site's own home page. Its footer also lists the profiles, and its contact section turns them into buttons. Those links, unlike the byline's, take `rel="me"` (see [Link rules](#link-rules)). A platform's logo goes on secondary or ghost buttons, where `.vc-platform-mark` picks black or white for the ground. A primary button would need the opposite colour, so primary buttons keep to words.

```html
<div class="vc-cluster">
  <a class="vc-button vc-button--secondary" href="https://www.linkedin.com/in/victorpflueger" rel="me"><img class="vc-platform-mark" src="vici/assets/marks/linkedin.png" alt="" width="840" height="779">LinkedIn</a>
  <a class="vc-button vc-button--secondary" href="https://github.com/VictorPflueger" rel="me"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="vc-platform-mark" aria-hidden="true" focusable="false"><path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943"/></svg>GitHub</a>
</div>
```

## Other brands' logos

A link to a profile may show the platform's logo, but the logo belongs to the platform, and its owner decides how it looks. Vici uses the owners' files exactly as they publish them; its square form and its palette apply to its own shapes only.

**The logos Vici links profiles with**

| Logo | Colours | Size | File |
| --- | --- | --- | --- |
| LinkedIn's [in] | Black or LinkedIn blue on light grounds, white on dark ones | At least 21 px high | `assets/marks/linkedin.png`, with `linkedin-white.png` and `linkedin-blue.png`: LinkedIn's own files from its [brand downloads](https://brand.linkedin.com/downloads), unchanged |
| GitHub's Invertocat | Black on light grounds, white on dark ones | 18 px: GitHub asks for its logo to be less prominent than your own name | `assets/marks/github.svg`, unchanged from GitHub's Octicons. Inline it as SVG and `--vc-platform-mark` picks black or white |
| Email and website | The text colour | Icon size | Vici's own `mail` and `globe` icons |

Do

- Use the platform's own file, unchanged.
- Keep it black on light grounds and white on dark ones. `.vc-platform-mark` does this for inline SVG and for image files.
- Show LinkedIn's at 21 px or more and GitHub's at 18 px, with space round it.
- Use it only to link to your own profile on that platform.

Don't

- Redraw a platform's logo, or put a Vici icon in its place.
- Colour it merlot or rose, or lay a gradient over it.
- Put it in a square, a circle or any frame of your own.
- Build it into a lockup with your name or logo.

## Link rules

These hold for every profile link, in a byline, a footer or a contact section:

**The link rules**

| Rule | What it means |
| --- | --- |
| Name the platform | The link text or its `aria-label` says whose profile it is and where: “Victor Pflüger on LinkedIn”. A logo alone isn't a name. |
| One link per destination | If the name and the logo go to the same profile, they're one link. Don't put two links to the same place side by side. |
| The same order everywhere | LinkedIn, GitHub, the personal site, then email or anything else. |
| Mark the relationship | On the personal site, links to Victor's own profiles take `rel="me"`: both pages belong to the same person, which is how profile verification works on Mastodon and in the IndieWeb. Anywhere else, such as a prototype, a dashboard or these docs, the page is his work rather than him, so a footer link takes `rel="author"`. The byline keeps `rel="author"` everywhere, the personal site included. |
| No link to the project's own repository | A prototype, dashboard or site built with Vici doesn't link to its own GitHub repository, unless people are meant to install it or contribute. Link to the GitHub profile instead. Links to other projects, such as the prototypes listed on the personal site, are fine. |
| Stay in the same tab | Unless leaving would lose work, as in a prototype with unsaved input. Then add `target="_blank"`, `noopener` in the link's `rel`, the external icon on word links, and “(opens in a new tab)” in the link's accessible name. |
| The canonical addresses | `https://www.linkedin.com/in/victorpflueger` and `https://github.com/VictorPflueger`, without tracking parameters. |
| The website's address | From `src/brand/profile.json`, which holds `https://victorpflueger.github.io/VIP/index.html`. Link to exactly this address, and change it only in that file when the site moves to its own domain. |

On a personal site, also list the profiles in the page's structured data, so search engines connect them to the name:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Victor Pflüger",
  "url": "https://victorpflueger.github.io/VIP/index.html",
  "sameAs": ["https://www.linkedin.com/in/victorpflueger", "https://github.com/VictorPflueger"]
}
</script>
```

## Portrait

- `assets/brand/portrait.jpg` is the original photo, 640 × 640 px, for large avatars such as a page's cover. `assets/brand/portrait-96.jpg` is a 96 px copy for the byline and small avatars, made by `scripts/brand/portrait.py`.
- To replace it, use another square photo of 640 px or more, so it stays sharp at the largest size, and run the script again. The avatar is square, so a square photo shows whole.
- The alt text is empty (`alt=""`) when the name is right next to the portrait, as in the byline. On its own, describe it: “Portrait of Victor Pflüger”.
- Without the photo, use his initials in an avatar, or the chosen monogram's tile once there is one (see [Monogram](brand-logo.md#monogram)).
- The portrait belongs to Victor Pflüger's personal brand and isn't covered by the MIT licence of the code.

```html
<span class="vc-avatar vc-avatar--2xl"><img src="vici/assets/brand/portrait.jpg" alt="Portrait of Victor Pflüger" width="640" height="640"></span>
<span class="vc-avatar vc-avatar--xl"><img src="vici/assets/brand/portrait.jpg" alt="Portrait of Victor Pflüger" width="640" height="640"></span>
<span class="vc-avatar vc-avatar--lg"><img src="vici/assets/brand/portrait-96.jpg" alt="Portrait of Victor Pflüger" width="96" height="96"></span>
<span class="vc-avatar vc-avatar--sm"><img src="vici/assets/brand/portrait-96.jpg" alt="Portrait of Victor Pflüger" width="96" height="96"></span>
<span class="vc-avatar vc-avatar--xs"><img src="vici/assets/brand/portrait-96.jpg" alt="Portrait of Victor Pflüger" width="96" height="96"></span>
```
