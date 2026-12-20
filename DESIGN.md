# Corpus Medtech design system

One stylesheet (`src/css/site.css`), one script (`src/js/site.js`), plain HTML. No build step, no framework, no CDN. `src/` is the web root, so every path starts with `/`.

Start a new page from `src/_template.html`. It shows every component in place, with comments. This file is the reference for the rules and the class names.

## The idea: band cloth

The page is one long flat-woven cloth, like an Afghan kilim. It is made of full-width bands laid one under the other. The ground starts undyed white. Partway down, black weft rows enter in stepped rows (the weave) and the cloth is black from there to the footer. Red (madder, the old dye) is the one accent, and it means "act".

What follows from that:

- **White first, then black.** Every page opens on `data-theme="light"`. It may cross the weave once into `data-theme="dark"`. It never goes back to light after the weave. Short pages can skip the dark part and end with the red contact band and the black footer.
- **Bands, not boxes.** Content sits in full-width `.band` sections on a 12-column grid. Corners are square (`--radius-ui: 2px` on controls only). There are no card grids, no glass, no gradients on text, no drop shadows as decoration.
- **Red is for action.** Buttons, links, the "next" marker on a timeline, and the highlighted series in a chart. Nothing decorative is red. The brand mark is a stepped diamond, on purpose not a cross.
- **Facts are ruled rows.** Numbers go in a `.proof` line, a `.ledger`, or `.meters`, with the number and its noun at reading size. No big-number stat tiles.
- **No kicker lines.** Headings stand alone. Do not put a small uppercase label above a heading.
- **Blush** is a tint of the red and the colour of the kiosk's printed parts. Use it for at most one quiet band per page.

## Tokens

All tokens are CSS custom properties on `:root` in `site.css`.

### Colour primitives (do not use these directly in page markup; use the semantic tokens)

| Ramp | Steps | Use |
| --- | --- | --- |
| `--wool-0 … --wool-950` | 0, 50, 100, 200, 300, 400, 600, 700, 800, 850, 900, 950 | The one neutral ramp, warm white to walnut black |
| `--madder-300 … --madder-900` | 300, 400, 500, 600, 700, 900 | The accent |
| `--blush-100`, `--blush-200` | | Quiet band ground and tracks |
| `--app-teal`, `--app-paper`, `--app-go`, `--app-stop` | | The kiosk app's own colours. Only inside faux screens (`.kiosk`) and the three-answers chips |

### Semantic colour tokens (set per theme)

`--color-bg`, `--color-bg-sunk`, `--color-bg-raised`, `--color-text`, `--color-text-secondary`, `--color-border`, `--color-border-strong`, `--color-accent-solid`, `--color-accent-solid-hover`, `--color-text-on-accent`, `--color-accent-text`, `--color-focus`, `--color-image-outline`, `--shadow-raised`.

Chart tokens (read by the SVGs in `/assets/charts/`): `--chart-ink`, `--chart-muted`, `--chart-grid`, `--chart-context`, `--chart-accent`, `--chart-track`, `--chart-surface`, `--chart-on-accent`, `--chart-on-context`, `--f-sans`.

### Themes

Put `data-theme` on a band. Everything inside picks up the right colours. The header reads the theme of the band under it and changes with it.

| `data-theme` | Ground | Text | Use |
| --- | --- | --- | --- |
| `light` | wool-0 `#fdfcfa` | wool-900 | The top of every page |
| `blush` | blush-100 `#fde2e3` | wool-900 | One quiet band |
| `dark` | wool-950 `#0c0a08` | wool-0 | Everything after the weave, and the footer |
| `madder` | madder-600 `#b01e25` | wool-0 | The contact band only |

Measured contrast (WCAG): text on light 18.2, secondary text on light 7.0, red link on light 6.7, white on the red button 5.0 (dark theme) and 6.7 (light), secondary text on dark 10.6, red link on dark 8.8. All text on the built pages passes AA; this was checked in the browser, not by eye.

### Type

Two families, both self-hosted in `/assets/fonts/` under the SIL Open Font License.

- **Archivo** (variable: weight 100 to 900, width 62% to 125%). Headings use it heavy and semi-condensed. Text uses it at normal width.
- **Noto Naskh Arabic** for Dari and Pashto. Mark that text with `lang="fa"` (Dari) or `lang="ps"` (Pashto) and `dir="rtl"`; the font, line height and letter spacing switch on their own.

| Class | Token | Size | Use |
| --- | --- | --- | --- |
| `.display` | `--text-display` | 38 to 78px | The page's `h1` |
| `.h2` | `--text-h2` | 32 to 56px | Section headings |
| `.h3` | `--text-h3` | 21 to 26px | Sub-headings, row titles |
| `.lead` | `--text-lead` | 18 to 21px | One paragraph under an `h1` or `h2` |
| (body) | `--text-body` | 17px | Reading text |
| `.small` | `--text-small` | 15px | |
| `.caption` | `--text-caption` | 13px | Captions, fine print |
| `.label` | `--text-label` | 12px, uppercase | Footer column titles and timeline markers only |

Helpers: `.muted` (secondary colour), `.prose` (reading column, max 66 characters, spaced paragraphs, styled links and lists), `.text-link`, `.strong`, `.sr-only`.

Headings are sentence case. Numbers in tables and ledgers use tabular figures.

### Space, grid, edges

- Space scale: `--space-1` (4px) to `--space-10` (128px).
- `--band-pad`: the top and bottom padding of a band (64 to 136px).
- `--page-margin`: side margin (20 to 64px). `--wrap`: 82.5rem content width. `--edge`: the distance from the content column to the screen edge, used for bleeds.
- `--gap`: grid gutter.
- `--cell`: the integer unit every stepped edge is built from (12px, 18px from 40rem, 26px from 64rem).

### Motion

`--ease-out`, `--ease-expo`, `--ease-in-out`, `--dur-control` (180ms), `--dur-reveal` (700ms). Only `transform`, `opacity` and `clip-path` are animated. Everything respects `prefers-reduced-motion`: with it on, nothing moves and the weave shows fully woven.

## Layout classes

| Class | What it does |
| --- | --- |
| `.band` | A full-width section with band padding. Add `data-theme`. Modifiers: `.band--tight`, `.band--flush-top`, `.band--flush-bottom` |
| `.wrap` | The centred content column with side margins. One per band, directly inside it |
| `.grid` | 12 columns. Children span all 12 until 56rem, then use the column classes |
| `.col-1-5`, `.col-1-6`, `.col-1-7`, `.col-1-8` | Start at column 1, span 5 to 8 |
| `.col-6-12`, `.col-7-12`, `.col-8-12`, `.col-9-12` | Run from that column to the end |
| `.col-2-11`, `.col-3-10` | Centred spans |
| `.stack` | Vertical rhythm between children. `.stack-sm`, `.stack-lg` change the step |
| `.cluster` | A wrapping row, for buttons |
| `.section-head` | Heading plus lead, max 46rem |
| `.bleed-start`, `.bleed-end`, `.bleed-both` | Lets a figure run off the page edge while text stays in the margins. On small screens both become full width, and a plain `figcaption` inside gets the page margin |
| `.only-wide`, `.only-narrow` | Two renditions of the same content, switched at 40rem. Never show both |

The usual section shape is heading in `.col-1-5` and text or figure in `.col-7-12`.

## Components

### Header and navigation

`.site-header` (sticky), `.site-header__bar`, `.brand`, `.brand__mark`, `.brand__name`, `.brand__rest`, `.nav`, `.nav__list`, `.nav__link`, `.menu-toggle`, `.site-menu`, `.site-menu__list`, `.site-menu__link`, `.site-menu__foot`.

The desktop row shows from 66rem. Below that the Menu button opens `#site-menu`. The Donate button stays in the bar at every width. Mark the current page with `aria-current="page"` in both lists. Without JavaScript the links wrap under the brand and the Menu button is hidden.

### Buttons and links

- `.btn .btn--solid`: the one primary action in a view.
- `.btn .btn--line`: secondary.
- `.btn--sm`, `.btn--block`: size modifiers.
- `.link-arrow`: a standalone text link with an arrow.
- Arrow icon: `<svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg>`. Symbols `#i-arrow`, `#i-out` (external link) and `#i-mark` (brand) are defined once at the top of `body`.

All targets are at least 44px tall. Focus shows a 2px ring in the theme's focus colour.

### Facts

- `.proof` with `.proof__item`: one ruled line of four short facts. `<b>` holds the number.
- `.ledger` with `.ledger__row`, `.ledger__key`, `.ledger__value`, `.ledger__note`: ruled rows. Default is three columns from 44rem (key, value, note). `.ledger__row--pair` puts key left and value right with the note underneath. `.ledger__row--total` for a sum.
- `.meters` with `.meter`, `.meter__label`, `.meter__value`: a share out of 100. Set the fill with `style="--v:86.7%"`.
- `.stat` with `.stat__value`, `.stat__label`: one figure inline with its unit, inside running content. Do not line several up as tiles.
- `.card`: a raised surface for a rare aside. Never nest cards, never build a grid of them.

### Pictures

```html
<figure class="figure">
  <div class="figure__frame ratio-3x2" data-reveal>
    <img src="/assets/photos/name.webp" width="1800" height="1200" loading="lazy" decoding="async" alt="What it shows.">
  </div>
  <figcaption>Caption in one sentence. <span class="credit">Photo: Name, <a href="/credits.html">CC BY-SA 4.0</a></span></figcaption>
</figure>
```

- Ratios: `.ratio-3x2`, `.ratio-4x5`, `.ratio-16x9`, `.ratio-21x9`, `.ratio-1x1`. `.figure--bare` drops the hairline outline.
- `.photo-band` with `.photo-band__frame`: a full-bleed photograph with the caption inside the margins.
- `.gallery`: a sideways scroller of figures. Give it `data-scroll-x role="group"` and an `aria-label`.
- Every `img` has `width`, `height` and `alt`. Everything below the first screen has `loading="lazy"`.
- Renders are always captioned as renders. No picture may suggest the kiosk is in use in a clinic.
- Every photograph needs a row in `/assets/photos/credits.json` and on `/credits.html`.

### Charts

The SVGs in `/assets/charts/` are made to be inlined, so they take the theme's colours and the site font. Use the plain file on light and blush bands and the `-dark` file on dark bands.

```html
<figure class="chart">
  <div class="chart__scroll" data-scroll-x role="group" aria-label="Chart. Scrolls sideways on small screens.">
    <svg viewBox="0 0 640 330" role="img" class="cc" ...> ... </svg>   <!-- pasted, without width and height -->
  </div>
  <figcaption>What it shows and where the numbers come from.</figcaption>
</figure>
```

Below 40rem the chart keeps a readable width and scrolls sideways inside its frame. If the key number sits at the right end of a chart, give small screens an `.only-narrow` ledger instead and mark the chart `.only-wide` (the homepage cost section does this). `.chart--framed` puts the chart on a raised surface.

### Timeline

`.timeline` with `.timeline__stop`, `.timeline__when`, `.timeline__what`. `data-state="done"` fills the marker, `data-state="next"` makes it red. Add `.timeline--across` for four stops in a row on wide screens.

### FAQ

Native `<details class="faq__item">` with `<summary class="faq__q">` and `<div class="faq__a">`, inside `.faq`. Works without script.

### The weave

The white-to-black transition. Use it once per page, between the last light band and the first dark band. Copy the markup from `_template.html` exactly: `.weave` with `data-weave`, one `.weave__pick`, six `.weave__row` with `--i` and `--n`, and one `.weave__row--full`. The script sets `--p` from 0 to 1 as it scrolls into view; without script or with reduced motion it is fully woven.

`.weave--small` is the two-row stepped edge above and below the contact band. Set `--weave-to` to the colour of the band it leads into.

### Contact band and next-page link

- `.cta-band` on `data-theme="madder"`, with `.cta-band__title`, `.cta-band__body`, `.cta-band__fine`. The same block closes every page (copy it from the template). The FAQ page must give its copy `id="contact"`, because the footer's Contact link points to `/faq.html#contact`.
- `.next-page`: one large link to the next page, above the contact band.
- `.page-hero`: the top band of an inner page (`h1.display` plus one `.lead`).

### Credits

`.credits` with `.credits__row` (three cells: what, who, licence).

### Footer

`.site-footer` with `.site-footer__grid`, `.site-footer__about`, `.site-footer__title`, `.site-footer__links`, `.site-footer__legal`, `.site-footer__wordmark`. It lists every page, Donate and Credits. Copy it unchanged.

### Homepage-only pieces

`.hero`, `.hero__grid`, `.hero__copy`, `.hero__actions`, `.hero__media`, `.hero__proof`; `.outcomes` (the three answers); `.steps` with `.step` and `.stage` (four steps driving one faux screen); `.kiosk` and the `.ks-*` parts (a faux kiosk screen drawn in HTML, sized by its own `--u` unit); `.voices` (one question in three languages); `.results` and `.result` (rows of text plus chart).

## Behaviour (`site.js`)

Everything is progressive enhancement. With script off, all content is visible and every link works.

| Hook | What happens |
| --- | --- |
| `.menu-toggle` + `#site-menu` | Opens the mobile menu. Sets `aria-expanded`, traps Tab, closes on Escape or link click, makes the page behind inert |
| `[data-theme]` on bands | The header takes the theme of the band under it. `html[data-page-theme]` and the browser's theme colour follow |
| `[data-weave]` | Sets `--p` (0 to 1) while the weave scrolls through the screen |
| `[data-scroll-x]` | A sideways scroller gets `tabindex="0"` only while it overflows |
| `[data-switcher]` | Shows one `[data-switch-panel]` at a time. Buttons come from `[data-switch-for="panel-id"]` elements, or are generated into `[data-switch-tabs="class"]` from each panel's `data-switch-label`. Buttons carry `aria-pressed` |
| `[data-reveal]` | A curtain in the ground colour draws back off the element once, when it enters the screen. `data-reveal="end"` draws back the other way. Use on a few large pictures only; the element needs `position:relative` and `overflow:hidden` (`.figure__frame` and `.photo-band__frame` have both) |
| `[data-word-reveal]` | Words of one short heading rise in one after another, once. One per page at most |
| `[data-enter]` | Hero entrance on load (homepage). Values: none (rise), `fade`, `mask` |
| `[data-year]` | Filled with the current year |

Do not hide a picture with `clip-path` before it is revealed. A fully clipped element never reports as visible to the observer, and a fully clipped lazy image never loads. The reveal is a cover (`::before`) for that reason.

## Rules for content

- Use only facts from the project files. Never invent numbers, partners, pilots, quotes, team members, awards or prices.
- Keep the caveats: translations are drafts until native speakers review them, and a doctor or midwife will review the rules before any real use. The footer carries the safety line on every page.
- No em dashes. No "not X but Y". Plain, confident sentences of varied length.
- Every link and button goes somewhere real. No `href="#"`, no placeholder boxes.

## Open items the system is waiting on

- Final renders (`/assets/renders/`) and photographs (`/assets/photos/` plus `credits.json`). Until they land, pages use stand-in renders from `/assets/img/`, each marked with a `TODO(assets)` HTML comment.
- A contact address. Until the owner gives one, the contact band's second button links to the FAQ.
- The HCB donation link, for `/donate.html`.
