# TekDraw_Website

TekDraw — Your Technical Drawing Solutions (tekdraw.com)

A multi-page site for TekDraw Solutions, a Tekla steel detailing studio in Dhaka. Pages: home,
services hub, structural steel detailing, miscellaneous steel detailing (stairs, platforms, rails),
PEB detailing, sample sheets, process, pricing, FAQ and contact. All drawings are illustrative
samples with placeholder values.

Each page is a folder with an `index.html` (for example
`services/structural-steel-detailing/index.html` serves
`/services/structural-steel-detailing/`). All pages share `styles.css` and `site.js` in the
repository root. When adding a page, give it a unique title, meta description and canonical, link
it from the nav or footer, and add it to `sitemap.xml` and `llms.txt`.

## Deploying on Vercel

The site is static HTML, CSS, fonts, and images. Vercel can serve it with no framework and no build step.

1. Import this GitHub repository in the Vercel dashboard.
2. Leave the framework preset on **Other**. Leave the build command empty. If Vercel asks for an output directory, use `.` (the repository root). There is no `public` folder and no install step.
3. Deploy. Production should track the `main` branch.
4. In the project, open **Settings → Domains**, add `tekdraw.com`, and follow the DNS records Vercel shows at the registrar. Add `www.tekdraw.com` as well if that host should redirect to the apex.

`https://tekdraw.com` then serves this page. The share preview is `og/tekdraw-preview.png`, a square image of the vertical logo on white with extra margin, so a thumbnail crop still shows the whole mark.

## Local preview

From this folder:

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173`.

## Brand files

Logo files are used as supplied. Do not redraw or recolor them.

- `brand/TekDraw-Text-Final.svg` — wordmark on the page, without the standalone icon
- `brand/TekDraw-H-Final.svg` — horizontal lockup, icon beside the wordmark (used in the header, title block and footer)
- `brand/TekDraw-V-Final.svg` — vertical lockup, icon above the wordmark

Favicons, `site.webmanifest`, and the Apple touch icon are in the site root and linked from `index.html`. Montserrat (latin, SIL Open Font License) is self-hosted in `fonts/`.

## Drawings

`assets/services/` and `assets/sheets/` hold the illustrative line drawings (SVG). Replace the sample sheets with real, client-approved sheets before launch.
