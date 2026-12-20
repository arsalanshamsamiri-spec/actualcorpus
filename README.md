# Corpus Medtech website

Source of the live site at https://corpus-medtech.vercel.app/ — an offline women's health check for Afghanistan, in Dari, Pashto and English.

This is a plain static site (HTML, CSS, JS, SVG) with no build step. The files in `src/` are the exact files of the current production deployment on Vercel (deployment `dpl_3rr64xL3yaVJmYcGK6XBCBCV6qXv`); each one was checked byte-for-byte against the deployment's file hashes.

## Layout

```
src/
  index.html, about.html, how-it-works.html, results.html,
  language.html, faq.html, next-steps.html, notes.html
  css/site.css, css/page.css
  js/site.js
  assets/*.svg
```

## Run locally

```
cd src && python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

If you connect this repo to the `corpus-medtech` Vercel project, set **Root Directory** to `src` (Framework: Other, no build command).
