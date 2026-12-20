# Jasmine kiosk UI (`assets/ui/`)

The redesigned Jasmine touchscreen: black and white, with colour only on answer and status boxes.
Everything here is plain HTML, CSS and JavaScript. No build step, no dependencies.

Open `showcase.html` in a browser (served from `src/`) to see it running.

## What is in this folder

| File | What it is |
| --- | --- |
| `ui3-screens.css` | Styles for the seven kiosk screens (design size 1280 x 800). Every rule sits under `.ui3-screen`. |
| `ui3-screens.js` | Builds the screens and their scripted motion. Exposes `window.UI3`. |
| `showcase.css`, `showcase.js` | The drop-in component: device frame, live screens, step list, controls. Exposes `window.UI3Showcase`. |
| `showcase.html` | Demo page. Declares its own `@font-face` rules; the site does not need them again. |
| `screens/*.webp` | Every screen as a still, at 1280 x 800 (lossless) and 640 x 400. |
| `logo-mark.svg`, `logo-mark-white.svg` | The Corpus mark redrawn as SVG (black C or white C, red cross `#c6151b`). |

## Add the showcase to a page

The page must already declare the `Archivo` and `Noto Naskh Arabic` font families. `css/site.css` does.

```html
<link rel="stylesheet" href="/assets/ui/ui3-screens.css">
<link rel="stylesheet" href="/assets/ui/showcase.css">

<div class="ui3-showcase" data-ui3-showcase data-ui3-lang="fa">
  <img src="/assets/ui/screens/start-1280.webp"
       srcset="/assets/ui/screens/start-640.webp 640w, /assets/ui/screens/start-1280.webp 1280w"
       sizes="(min-width: 60rem) 60vw, 100vw" width="1280" height="800"
       alt="The Jasmine start screen: the Corpus mark, the name Jasmine and one button that says Start now.">
</div>

<script src="/assets/ui/ui3-screens.js" defer></script>
<script src="/assets/ui/showcase.js" defer></script>
```

The image is what a visitor sees before the script runs, or with JavaScript off. The script replaces it with the live screens once the fonts are in.

The component fills the width of its parent. In a container 1040px or wider it puts the step list beside the device. In anything narrower it stacks: device, seven progress bars, one caption, controls. It uses a container query, so it adapts to the column it is placed in and ignores the viewport.

### Options

Set these as attributes on the element, or pass them as the second argument of `UI3Showcase.mount(element, options)`.

| Attribute | Option | Default | Meaning |
| --- | --- | --- | --- |
| `data-ui3-lang` | `lang` | `fa` | Language of the screens: `fa` (Dari), `ps` (Pashto) or `en`. |
| `data-ui3-langs` | `langs` | `fa,ps,en` | Languages offered in the switch. An empty value hides the switch. |
| `data-ui3-hold` | `hold` | `3200` | Milliseconds each screen rests before its touch. |
| `data-ui3-label` | `label` | `A visit to Jasmine, screen by screen` | Accessible name of the component. |

### What it does

- It advances through seven steps by itself: start, language, her own words, one question, severity, danger check, result. Then it loops.
- The active step shows a progress line that fills while the screen is up, with a title, a caption and, for Dari and Pashto, an English gloss of the words on screen.
- It pauses while the mouse is over it, while keyboard focus is inside it, while it is scrolled out of view and while the tab is hidden. A pause always lands on a settled screen. A screen caught mid-change finishes arriving first.
- Previous, Pause or Play, and Next are real buttons with names. So are the seven steps and the language switch. All targets are at least 44px tall, except the three language buttons at 38px.
- With `prefers-reduced-motion: reduce` it never moves by itself. It shows settled screens, hides Play, and the visitor steps through with the buttons. Each change is an instant cut.
- A step change made by the visitor is announced through a polite live region. Changes made by autoplay are not announced.
- When Dari or Pashto is showing, a line under the device says the wording is a draft that a clinician and native speakers have not reviewed. Keep that line.

### Script API

```js
var show = UI3Showcase.mount(document.querySelector('.ui3-showcase'), { lang: 'en', hold: 2500 });
show.go(3);          // jump to step 4
show.next(); show.prev();
show.pause(); show.play();
show.setLang('ps');
show.index;          // current step, 0 to 6
show.destroy();      // puts the fallback image back
```

The element fires `ui3:step` on every step change, with `event.detail = { index, id, lang }`.

Elements with `data-ui3-showcase` mount themselves when the script loads. Call `UI3Showcase.mount` yourself for elements added later.

## Stills

`screens/<name>-1280.webp` and `screens/<name>-640.webp`:

- `start`, `language` (the same in every language)
- `voice-<lang>`, `question-<lang>`, `severity-<lang>`, `danger-<lang>`
- `result-go-<lang>` (red), `result-clinic-<lang>` (amber), `result-home-<lang>` (green)

`<lang>` is `fa`, `ps` or `en`.

To show stills in a row, such as the three results, use the `.ui3-shots` grid from `showcase.css`. `showcase.html` has a working example.

```html
<ul class="ui3-shots">
  <li><figure class="ui3-shot">
    <img src="/assets/ui/screens/result-home-en-1280.webp" width="1280" height="800" loading="lazy"
         alt="Green result screen: You can look after this at home.">
    <figcaption><strong>Look after it at home</strong>Green, with plain steps she can follow herself.</figcaption>
  </figure></li>
</ul>
```

## One live screen, without the component

```js
var scene = UI3.scene('question', 'fa', { noTap: true, noEnter: true });   // a 1280 x 800 element
container.appendChild(scene.el);
scene.update(scene.poster);                                                // draw its settled frame
```

Screen ids: `start`, `language`, `voice`, `question`, `severity`, `danger`, `result`. For `result`, pass `triage: 'home' | 'clinic' | 'go'`. Scale the element with a CSS transform to fit.

## Where the words come from

- Dari and Pashto strings are copied from the project files: `jetson/device/ui_strings.py`, `demo_site/app.js`, and `phase1_women/blocks.json` and `diseases.json`. None were written or translated for this UI. They are drafts.
- `phase1_women/advice.json` has advice and first-aid lines in English only. On a Dari or Pashto screen, a card holding one of those lines stays in English and carries a small "English" tag. The device falls back the same way.
- The example visit follows the danger rule `rf_preeclampsia_signs`. The green example is hand eczema and the amber one is a breast lump that needs checking, both from the same files.

## Rules the design keeps

- White ground, black ink. Green, amber, red and blue appear only on answer and status boxes.
- No pink anywhere. Coloured boxes are never faded or tinted, and their shadows are neutral grey. Screens change by sliding, because a half-faded red reads as pink.
- The motion is a pure function of a clock. `UI3.timeline(stage, lang).seek(ms)` draws any moment, so frames can be captured one by one and always come out the same.
- The screens are safe inside the site's global CSS. They were rendered with `css/site.css` loaded, including its `:lang(fa)` rule, and matched the clean render pixel for pixel.

Icons are from Lucide (ISC licence), embedded as path data in `ui3-screens.js`.
