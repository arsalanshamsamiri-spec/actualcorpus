# Corpus Medtech website

Source of the live site at https://corpus-medtech.vercel.app/ — an offline women's health check for Afghanistan, in Dari, Pashto and English.

This is a plain static site (HTML, CSS, JS) with no build step. It was rebuilt in December 2026 for investors and donors: new design system (see `DESIGN.md`), Blender renders of the kiosk, licensed photographs of Afghanistan (credits in `src/assets/photos/credits.json` and on `/credits.html`), charts drawn from the project's own data (`src/assets/charts/charts.json` lists each chart's source), and a donation page prepared for HCB.

The original deployed site (Vercel deployment `dpl_3rr64xL3yaVJmYcGK6XBCBCV6qXv`) is the first commit in this repo's history.

## Two settings to fill in

Edit `src/js/config.js`:

- `contactEmail`: the address the Contact buttons should email.
- `hcbDonateUrl`: your HCB donation page, `https://hcb.hackclub.com/donations/start/<your-org>`. Until it is set, Donate buttons take people to the "Donations open soon" section. Setup steps: `docs/DONATIONS.md`.

Copy decks, open owner decisions and the brief used for the rebuild are in `docs/`.

## Layout

```
src/
  index.html, about.html, how-it-works.html, results.html, language.html,
  next-steps.html, notes.html, faq.html, donate.html, credits.html, 404.html
  css/   site.css (design system) + per-page stylesheets
  js/    site.js, config.js
  assets/renders, photos, charts, fonts
```

## Run locally

```
cd src && python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

If you connect this repo to the `corpus-medtech` Vercel project, set **Root Directory** to `src` (Framework: Other, no build command).
