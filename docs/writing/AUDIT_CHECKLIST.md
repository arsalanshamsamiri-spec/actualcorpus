# Writing audit checklist (round 3)

Run this against every page in `src/` before handing off. Each line is pass or fail. A page ships only when every line passes. Source of the rules: `docs/writing/copy3/shared.md`, `docs/writing/NGO_STUDY.md`, the copywriting, copy-editing, stop-slop, humanizer, ogilvy and better-writing skills.

Fast greps (run from `src/`; every one should print nothing):

```sh
grep -n -i -E "pilot|hcb|hack ?club|fiscal spons|plywood|carpet|kilim|rug|weave" *.html
grep -n -P "\x{2014}|\x{2013}|&mdash;|&ndash;" *.html
grep -n -E "!(<|\s|$)" *.html | grep -v "<!--\|<!DOCTYPE"
grep -n -i -E "empower|transformat|transformative|seamless|innovative|cutting-edge|revolution|game.changer|leverage|holistic|impactful|stakeholder|ecosystem|unlock|life-saving|life-changing|world-class|journey" *.html
grep -n -i -E "pink|#f[0-9a-f]c[0-9a-f]{3}|blush|cream|ivory" css/*.css *.html
grep -n "{{" *.html
grep -n -i "96% to 22%\|96% → 22%\|96%→22%" *.html
grep -n -i -E "deployed|in use in|clinically (proven|validated)|proven to" *.html
```

The `{{` grep may list `{{CONTACT_EMAIL}}` only if the owner has not supplied the address and the fallback (`/donate.html#contact`) is wired. No other token may remain.

## 1. Facts

- [ ] Every number on the page appears in the "Facts allowed on the site" table in `copy3/shared.md`, with the same value and the same test named (for example "on 10,000 simulated patients").
- [ ] Pashto speech results read "96% to 42%" on the same test set and "22%" on unseen recordings. Never "96% to 22%" as one before and after.
- [ ] Power: only NVIDIA's 7 to 25 W range for the Jetson Orin Nano, attributed to NVIDIA. No whole-kiosk wattage. No comparison to light bulbs, phones or laptops.
- [ ] The WHO hero fact links to the source on `/credits.html` and reads "In 2023 ... almost every two minutes".
- [ ] No invented partners, clinics, cities as test sites, testimonials, quotes from women, dates, or advisor names.
- [ ] Status words are true: prototype, designed, tested on simulated patients. Never deployed, in use, proven, validated, approved.
- [ ] $930 total matches the parts table everywhere it appears (index, roadmap, donate, FAQ).
- [ ] The circularity limit (one person wrote rules, conditions and simulated patients) appears on the results page in body-size text.

## 2. Removed topics

- [ ] No pilot anywhere: no "pilot", no "February 2027", no "first kiosk in Kabul".
- [ ] No HCB, Hack Club or fiscal sponsorship. The donate page names no payment platform and makes no tax-deductibility claim.
- [ ] No carpet, kilim, rug or textile photo, caption or alt text.
- [ ] No plywood base, pole or board; Jasmine is one box with the screen, camera and microphone on arms.

## 3. Words

- [ ] Product is "Jasmine"; organisation is "Corpus Medtech" on first mention per page, "Corpus" after.
- [ ] One word per concept, per the table in `shared.md` (danger rules, simulated patients, care at home · see a health worker · go now, on-device AI).
- [ ] No banned words (see grep above).
- [ ] No em or en dashes. No exclamation marks.
- [ ] No "not X, but Y" or "It's not X. It's Y." constructions.
- [ ] No one-line closers that restate the paragraph ("Simple. Private. Safe.").
- [ ] No rhetorical-question openers ("What if...?") and no staged openers ("Here's the thing:").
- [ ] Triads only when there really are three things (three outcomes, three languages). No decorative lists of three adjectives.
- [ ] Adverbs ending in -ly: at most one per paragraph, and only when it carries meaning.

## 4. Rhythm

- [ ] Read each paragraph aloud. It has at least one sentence over 20 words and at least one under 10, unless it is a single sentence.
- [ ] No run of three short sentences (8 words or fewer) in a row. No run of three long ones (25 words or more).
- [ ] Paragraphs are 1 to 4 sentences. Body text lines stay under about 75 characters wide in the layout.

## 5. Headings, buttons, links

- [ ] Sentence case on every heading and button.
- [ ] No eyebrow or kicker labels above headings. No section numbers, except the four steps on the how-it-works page.
- [ ] Each H2 states a claim or names the section plainly. A reader who reads only the H2s gets the argument.
- [ ] Every button starts with a verb and says where it leads ("See the test results", "Contact us to give"). No "Learn more", "Click here", "Submit".
- [ ] Every link and button goes somewhere real. Click each one. Mailto links have a subject. If `{{CONTACT_EMAIL}}` is unknown, they go to `/donate.html#contact`.
- [ ] Every inner page ends with the "Next:" link from the table in `shared.md`.

## 6. The donor ask

- [ ] The home page offers "Give to Corpus" in the hero and again at the end.
- [ ] Every page above the footer has the contact block ("Help build the first Jasmine").
- [ ] Donate page: every amount maps to a real part from the buy sheet; the $930 card is the anchor; "How to give" says to contact us.
- [ ] No false urgency (no countdowns, no "only today", no match claims).

## 7. Images and captions

- [ ] Every photo has a caption naming the place (and who, when shown). Any fact in a caption is sourced on `/credits.html`.
- [ ] Every photo has a credits row: author, licence with link, source link, changes made.
- [ ] Renders are labelled as renders (alt text starts "Render of"; a caption or nearby line says they are renders of the design).
- [ ] Jasmine never appears composited into a real clinic photo.
- [ ] Alt text: one sentence, under 125 characters, no "image of". Decorative images use `alt=""`.
- [ ] Charts: alt text states the finding; the caption names the test and the source; the data is in a visible caption or table.

## 8. Meta and language

- [ ] `<title>` and meta description match `shared.md` (title under 60 characters, description 120 to 160).
- [ ] Dari text has `lang="fa-AF" dir="rtl"`; Pashto has `lang="ps" dir="rtl"`.
- [ ] Footer carries the safety line and the render line from `shared.md`, and no HCB line.

## 9. Final read

- [ ] Score the page on the stop-slop rubric (directness, rhythm, trust, authenticity, density, 1 to 10 each). Ship at 35 or above; below that, revise.
- [ ] Read the page as an investor with two minutes: by the end of the first screen you know what Jasmine is, who it is for, and one number that proves it works.
