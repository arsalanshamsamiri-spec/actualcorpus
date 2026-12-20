# Corpus Medtech website

Source of the live site at https://corpus-medtech.vercel.app/ — an offline women's health check for Afghanistan, in Dari, Pashto and English.

This is a plain static site (HTML, CSS, JS) with no build step. It was rebuilt in December 2026 for investors and donors: new design system (see `DESIGN.md`), Blender renders and a hero film of the one-box Jasmine kiosk (`src/assets/renders3/`), the redesigned kiosk app UI (`src/assets/ui/`), licensed healthcare photographs from around the world (`src/assets/photos3/credits.json`, listed on `/credits.html`), and copy rewritten after a study of 50 NGO sites (`docs/writing/`). The Blender model is in the project files under `cad/v3/`.

The original deployed site (Vercel deployment `dpl_3rr64xL3yaVJmYcGK6XBCBCV6qXv`) is the first commit in this repo's history.

## One setting to fill in

Edit `src/js/config.js` and set `contactEmail`. Until then, contact and give buttons lead to the contact section of the donate page. See `docs/DONATIONS.md`.

Copy decks, open owner decisions and the brief used for the rebuild are in `docs/`.

## Layout

```
src/
  index.html, about.html, how-it-works.html, results.html, language.html,
  next-steps.html, notes.html, faq.html, donate.html, credits.html, 404.html
  css/   site.css (design system)
  js/    site.js, config.js
  assets/brand, renders3, photos3, ui, fonts
```

## Run locally

```
cd src && python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

If you connect this repo to the `corpus-medtech` Vercel project, set **Root Directory** to `src` (Framework: Other, no build command).
