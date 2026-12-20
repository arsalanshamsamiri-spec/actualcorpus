# Corpus Medtech site: design system (round 3)

This file is the rulebook for every page in `src/`. The landing page (`src/index.html`) is the reference build. The page template (`src/_template.html`) shows every component with comments. The stylesheet is `src/css/site.css`, the script is `src/js/site.js`.

If a rule here and the code disagree, the code in `site.css` wins and this file should be fixed.

## 1. The idea in one paragraph

A white stage. Jasmine is a white box photographed on pure white, so the page is pure white too and the product looks like it is standing on the page. Text is near-black. One red, taken from the cross in the logo, marks the single thing we want a visitor to do. Photographs of real health workers bring the colour and the people. The footer is the only black area. The tone is an Apple product page written by a serious global-health nonprofit: large calm type, a lot of air, exact numbers, no decoration.

## 2. What the owner asked for (do not break these)

1. White throughout. No black or dark sections above the footer. No theme switch.
2. No pink, cream, blush or beige anywhere: not in CSS, not in a photo's dominant colour.
3. No carpet, kilim, weave or textile pattern. No decorative texture of any kind.
4. Black footer with the logo, the same on every page.
5. The logo is the bold C with the red cross. Files are in `src/assets/brand/`.
6. Jasmine is one closed box. Only the screen, the camera and the microphone reach out, on arms. No exposed wires, no plywood. Use only the round 3 renders in `src/assets/renders3/`.
7. Kiosk screens advance by themselves. Never build 1 2 3 4 click tabs for screens.
8. Photographs are worldwide and about health care, and there are many of them.
9. Nothing about a pilot. Nothing about HCB or Hack Club.
10. The home page proof strip has exactly three items: accuracy, power, no internet.

## 3. Tokens

All tokens are CSS custom properties on `:root` in `site.css`. Use the tokens, never a raw hex value.

### Colour

| Token | Value | Use |
| --- | --- | --- |
| `--white` | `#fff` | Page background. The only page background. |
| `--ink` | `#0a0a0a` | Headings, strong text, dark buttons, chart bars |
| `--ink-2` | `#2e2e32` | Long body text and leads |
| `--muted` | `#5c5c61` | Captions, labels, secondary text (6.6:1 on white) |
| `--faint` | `#8e8e93` | Decoration only. Never text. |
| `--line` | `#e3e3e6` | Hairlines, card borders |
| `--line-strong` | `#c8c8cd` | Outlines of ghost buttons and inputs |
| `--surface` | `#f5f5f7` | Quiet grey tile behind a render, a chart or a language card |
| `--surface-2` | `#ececef` | Chart tracks, hover on light buttons |
| `--red` | `#c6151b` | The logo cross. See the red rule below. |
| `--red-hover` | `#a50f15` | Hover on the red button |
| `--green`, `--amber-fill`, `--blue` | kiosk colours | Only inside `.outcome` dots and the kiosk UI |
| `--footer-bg` | `#0a0a0a` | Footer only |

**The red rule.** Red appears in four places and nowhere else: the logo cross, the one primary button in view (`.btn--primary`), the single highlighted value in a chart (`.bar--accent`, `.meter--accent`), and the "next" dot on a timeline. Never red text, red headings, red borders, red backgrounds or red icons.

**Status colours.** Green, amber and red dots belong to the three outcomes (care at home, see a health worker, go now) and to the kiosk screens. Do not use them for anything else.

### Type

One family: **Archivo** (variable, self-hosted, weights 100 to 900, widths 62 to 125). Dari and Pashto use **Noto Naskh Arabic**, switched on by `lang="fa-AF"` or `lang="ps"` with `dir="rtl"`. The three `@font-face` rules at the top of `site.css` must stay.

| Class or element | Size | Weight | Notes |
| --- | --- | --- | --- |
| `.display` | `clamp(2.5rem, 1.1rem + 5.2vw, 5rem)` | 700, width 104% | Home hero only |
| `h1`, `.h1` | `clamp(2.25rem, 1.3rem + 3.6vw, 4rem)` | 700 | One per page |
| `h2`, `.h2` | `clamp(1.875rem, 1.25rem + 2.5vw, 3.25rem)` | 700 | Section headline |
| `h3`, `.h3` | `clamp(1.3125rem, 1.15rem + .6vw, 1.625rem)` | 650 | Card and step titles |
| `h4`, `.h4` | `1.125rem` | 650 | Small titles |
| `.lead` | `clamp(1.125rem, 1.02rem + .45vw, 1.375rem)` | 400 | One or two per section at most |
| body | `1.0625rem` / 1.6 | 400 | |
| `.small` | `.9375rem` | | |
| `.caption`, `figcaption` | `.8125rem` | | Muted |

Rules: sentence case everywhere. No uppercase, no letter-spaced small labels, no label above a heading. Tracking never tighter than -0.04em. Body text stays within 66 characters (`.prose` or `.max-prose`). Headings use `text-wrap: balance`, paragraphs `pretty`. Numbers in tables and charts use tabular figures.

### Space, shape, motion

- Section rhythm: `.section` uses `--section` (`clamp(4.5rem, 3rem + 6.5vw, 8.5rem)`) top and bottom. Space inside a section comes from `.section-head`, `.stack`, `.grid` gaps and the `mt-*` helpers. Do not invent margins.
- Width: `.wrap` is 76rem plus gutters. `.wrap--narrow` 46rem. `.wrap--wide` 92rem.
- Radii: `--r-md` (1.25rem) for photos and cards, `--r-lg` (1.75rem) for tiles and chart cards, `--r-pill` for buttons. Renders on white have no radius because they have no frame.
- No shadows on cards, photos or renders. The only shadow is under the mobile menu and inside the kiosk UI component.
- Motion tokens: `--ease-out`, `--ease-in-out`, `--ease-reveal`, `--t-fast` (.16s), `--t-med` (.28s), `--t-slow` (.8s). Never `transition: all`. Hover effects sit inside `@media (hover:hover) and (pointer:fine)`. Buttons press to `scale(.97)`.

## 4. Page skeleton

Every page has, in this order: skip link, the SVG sprite (logo symbol and icons), `header.site-header`, `div.site-menu`, `main#main`, `footer.site-footer`, then `/js/config.js` and `/js/site.js` with `defer`. Copy these blocks from `_template.html` unchanged. In the header and mobile menu, add `aria-current="page"` to the current page's link.

Inner pages run: `.page-hero`, then sections, then the contact block (`section.cta`), then the next-page link (`a.next-page`), all inside `main`.

Anchor links: the only scroll offset is `scroll-padding-top` on `html`. Never add `scroll-margin-top` to a target; stacking the two was the old scroll bug.

## 5. Components

Markup for each one is in `_template.html`. Summary:

| Component | Classes | Notes |
| --- | --- | --- |
| Layout | `.wrap`, `.section` (`--tight`, `--rule`, `--flush-top`, `--flush-bottom`), `.section-head` (`--center`), `.section-foot`, `.stack`, `.grid` (`--2`, `--3`, `--4`), `.split` (`--text-wide`, `--media-wide`, `--reverse`, `--top`) | `.split` stacks under 60rem |
| Buttons | `.btn` + `.btn--primary` (red), `.btn--dark`, `.btn--ghost`, `.btn--light` (footer only), sizes `.btn--sm`, `.btn--lg`; `.btn-row` (`--center`) | One `.btn--primary` per screenful. Ghost and dark buttons carry the arrow icon; the red one does not. |
| Text link | `.link-arrow` with a `<span>` and the `#i-arrow` icon | For "read more" links inside text |
| Source marker | `a.src` with a `<sup>` | Links a quoted fact to `/credits.html#sources` |
| Home hero | `.hero`, `.film` | Home page only |
| Page hero | `.page-hero` (`--center`), `.page-hero__media` | One `h1`, one `.lead`, optional buttons and one image |
| Stats | `.stat-strip` > `.stat` (`__value`, `__label`, `__detail`) | Two to four. Wrap units in `<small>`. |
| Steps | `ol.steps` (`--row`) > `li.step` | Numbers come from CSS. Use only where order matters. |
| Outcomes | `ul.outcomes` (`--row`) > `.outcome--home`, `--worker`, `--now` | Always all three, in this order |
| Render on white | `figure.render` | Non-alpha file, no frame |
| Render, large | `.render.render--bleed` with `--bleed-x`, `--bleed-t`, `--bleed-b` | `-alpha` file only. Lets the product grow past its column. |
| Markers | `.hotspots` > `.hotspot` (`--x`, `--y`), with `ol.legend` | Markers are `aria-hidden`; the legend carries the words |
| Render tiles | `.bento` > `.tile` (`.span-2`, `.span-4`, `.span-6`), `.tile--bleed`, `.tile--bleed-bottom`, `.tile--text` | See the render rules below |
| Photo | `figure.figure` > `.photo` (+ `.ratio-*`) + `figcaption` + `.credit` | |
| Photo layouts | `.photo-pair`, `.mosaic` (`--4`, `--6`), `.photo-band`, `.photo-wide` (`--inset`) | `.photo-band` and `.photo-wide` sit outside `.wrap` |
| Charts | `.chart-card`, `.meter`, `.bars` > `.bar` (`--before`, `--accent`), `.dotgrid`, `.stackbar` + `.stackbar-legend`, `.table` in `.table-wrap` | HTML and CSS only. No chart images, no chart library. |
| Kiosk screens | `.ui3-showcase[data-ui3-showcase]` | From `/assets/ui/`, see its README. Needs its own two CSS files and two scripts. |
| Language cards | `ul.lang-cards` > `.lang-card` | Dari, Pashto, English, in that order |
| Timeline | `ol.timeline` (`--row`) > `.timeline__stop` (`.is-done`, `.is-next`) | No dates |
| Questions | `.faq` > `details` | Works with no script |
| Card | `.card`, `a.card`, `.card__price` | Never a card inside a card or inside a tile |
| Note | `.note`, `.note--line` | For limits that must be read |
| Contact block | `section.cta` | Same copy on every inner page |
| Next page | `a.next-page` | Last element in `main` |
| Footer | `footer.site-footer` | Identical everywhere |

Script hooks (`site.js`): `data-reveal` (fade up once, order with `style="--i:1"`), `data-grow` (chart bars grow once), `data-words` (word-by-word reveal, one headline per page, plain text only), `data-film`, `data-photo-band`, `data-nav-toggle`. All of them leave the content visible when the script does not run, and all stop under `prefers-reduced-motion`.

## 6. Renders

Files and alt texts are listed in `src/assets/renders3/renders.json`.

- A render is a picture of the product. It never gets a border, a shadow, a rounded photo frame or a photo credit.
- On white: use the plain file. On a grey tile: use the `-alpha` file.
- Whole-product views (hero, hero-left, front, side, rear, top, exploded) can float: `.render`, `.render--bleed` or a padded `.tile`.
- Close-ups (speaker-grille, camera, microphone, camera-mic, the screen views) are cut off by their own frame. That cut edge must touch the edge of its container: use `.tile--bleed` when the cut is at the top, `.tile--bleed-bottom` when it is at the bottom or sides. Never float a close-up in the middle of a tile.
- Alt text starts with "Render of". Kiosk screen images start with "Screen:".
- Never place Jasmine inside a photograph of a real clinic.
- The hero film (`hero-loop*.webm/.mp4`) is for the home page. Other pages use stills, or `screen-loop*` with the same `[data-film]` pattern and a visible pause button.

## 7. Photographs

The set is `src/assets/photos3/` (80 photos). `credits.json` holds alt text, author, licence and a `usage_note` for each. The older Afghanistan set in `src/assets/photos/` may be used sparingly.

- Always in a `.photo` frame with a caption and a credit link to `/credits.html#photos`.
- Caption pattern: **Place.** Who or what. Example: "**Olinda, Brazil.** A nurse checks a pregnant woman at an antenatal care day."
- Credit pattern: "Photo: author, licence". Short forms DFAT and DFID are fine; the full line is on the credits page.
- These are real people in real programmes. No caption may suggest that Jasmine is used where the photo was taken. Where a group of photos could be read that way, say so in plain words (see the line under the portrait grid on the home page).
- Refugee-setting photos get neutral captions: place and role only.
- Nine photos have pink clothing (flagged in `usage_note`). Keep them out of heroes, bands and any large slot. Prefer not to use them.
- Crop faces with `object-position`. Check every crop in a screenshot.
- Use many photos, but give each a job: a band after the problem, a wide photo between two dense sections, a pair beside a point about people, a portrait grid near the ask.

## 8. Words on the page

Copy comes from `docs/writing/copy3/`. Do not rewrite it while building. The design rules that touch copy:

- No label above a heading, no section numbers (steps are the exception), no title case.
- No em dashes or en dashes, no exclamation marks, no "not X but Y".
- Numbers stay exact and name their test.
- Banned words are listed in `shared.md`; "pilot", "HCB" and "Hack Club" must not appear anywhere, including alt text, comments and meta tags.
- The red button says "Support Jasmine". The header button says "Donate".

## 9. Accessibility floor

- One `h1`; headings in order. Each `section` is labelled by its heading (`aria-labelledby`).
- Text contrast is at least 4.5:1. The tokens above already pass on white and on `--surface`.
- Every interactive target is at least 44 by 44 CSS pixels.
- Focus is always visible (2px ink outline, white in the footer). Do not remove outlines.
- Anything that moves for more than five seconds has a visible pause control (the film, the photo band, the kiosk screens).
- Under `prefers-reduced-motion` nothing autoplays and nothing slides in.
- Charts carry `role="img"` and an `aria-label` that states the finding, and the same numbers are visible as text.
- Images: `width`, `height`, `alt`, `decoding="async"`, and `loading="lazy"` unless it is the first image on the page.
- The page must not scroll sideways at 390px or at 1440px.

## 10. Checks before you hand a page over

1. Screenshots at 1440 by 900 and 390 by 844, full page, looked at.
2. No console errors, no 404s, no horizontal overflow.
3. Every link and button goes somewhere real. Every `#anchor` exists on its target page.
4. The fast greps at the top of `docs/writing/AUDIT_CHECKLIST.md` print nothing for the page (banned words, dashes, warm colour names, old-design words).
5. Reduced-motion pass: content visible, nothing autoplaying.
6. Keyboard pass: skip link, menu opens and closes with Escape, focus never lost.

## 11. Files

| Path | What it is |
| --- | --- |
| `src/css/site.css` | The whole design system. Pages do not need another stylesheet. |
| `src/js/site.js` | Menu, film, photo band, reveals |
| `src/js/config.js` | Contact address setting; upgrades `a[data-contact]` to a mailto link |
| `src/_template.html` | Every component, with comments |
| `src/assets/brand/` | `logo-mark.svg`, `logo-mark-white.svg`, `logo.svg`, `logo-white.svg` (mark and wordmark), `favicon.svg`, `apple-touch-icon.png`, `icon-512.png` |
| `src/assets/renders3/` | Renders and films, with `renders.json` |
| `src/assets/photos3/` | Photographs, with `credits.json` |
| `src/assets/ui/` | Kiosk screens and the auto-advancing walkthrough |
| `src/assets/fonts/` | Archivo and Noto Naskh Arabic, with their licences |

`/credits.html` must provide the anchors `#photos`, `#renders` and `#sources`. Pages across the site link to them.
