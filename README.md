# Yasar Arafat — portfolio

A bilingual, static portfolio for GitHub Pages. English pages live at the root;
Japanese pages live in `ja/`. Both share `css/portfolio.css` and `js/portfolio.js`.
There is no install or build step for the website.

Run a local preview from this directory:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Open <http://127.0.0.1:4173>. The contact form uses the existing Formspree endpoint.
The résumé's print button opens the browser's print/save-as-PDF dialog.

Impeccable is installed for Codex in `.agents/skills/impeccable`, with project
hooks in `.codex/hooks.json`. Its skill becomes available on the next turn;
approve its project hook in `/hooks` to enable automatic checks. For example:

```text
$impeccable polish the homepage
$impeccable audit the projects page
```

The detector can also run directly on Windows:

```powershell
.\.agents\skills\impeccable\scripts\impeccable.cmd detect index.html
```

The site uses self-hosted Bricolage Grotesque and Public Sans. Their SIL Open
Font Licenses are in `font/`. The header lettering is in `images/yasar-arafat.svg`.
The instrument viewer uses the two samples from `images/project/cross.jpeg`.
Each contour line traces the colors along a row of the saved input spectrogram.

The unused `images/tokyo-*.webp` assets are resized copies of Basile Morin’s
[Shinjuku photograph](https://commons.wikimedia.org/wiki/File:Yasukuni-dori_Avenue_at_night_with_vehicles_and_colorful_neon_street_signs,_Shinjuku,_Tokyo,_Japan.jpg),
licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
