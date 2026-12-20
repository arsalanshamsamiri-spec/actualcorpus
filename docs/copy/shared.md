# Shared copy: nav, footer, contact, meta, alt text, voice rules

Read this file first. Every page file assumes these rules.

## Owner decisions still open (resolve before launch)

These are the only bracketed items in the deck. Everything else is final copy.

1. **Contact email.** No email exists in the repo or project files (the live site shows `[your email]`). Every `{{CONTACT_EMAIL}}` below needs the real address. If the owner has none, point "Contact us" to the FAQ page's contact block and remove the mailto.
2. **Donate URL.** The HCB organization page is not set up yet. Every `{{HCB_DONATE_URL}}` should become the project's HCB donation page (it will look like `https://hcb.hackclub.com/donations/start/<org-slug>`). Until then, point the Donate button at `/donate.html` and the HCB link at `https://hcb.hackclub.com/`.
3. **Pilot date.** The live site and pitch deck say "December 2026". The two newest drafts (HEARD application, Dec 6, 2026; origin essay, Nov 24, 2026) say a supervised pilot in **Kabul in February 2027**, arranged through NGO contacts. The essay's own checklist marks that date as unverified. This deck uses **"planned for February 2027"** and never names a partner organization. Change one string if the owner says otherwise.
4. **Advisor names.** The project files name a mentor (Ms. Sima Yazdani, second author on the HEARD paper) and a clinical advisor (Dr. Hassan Ali, who checked the danger rules). `notes.md` gives a named and an unnamed version. Use the named version only after both agree to be listed.
5. **Founder name.** The brief says Arsalan Amiri (he/him), matching the HEARD paper. The pitch deck and one grant draft say "Donya". This deck uses Arsalan Amiri.

## Voice

- Plain, specific, calm. The reader is an investor or donor deciding in two minutes whether this is real.
- Facts carry the persuasion. Numbers stay exact: 86.7%, not "nearly 87%".
- Mix one long sentence with one or two short ones. No three short sentences in a row.
- Caveats stay, stated with confidence: "The translations are drafts. Native speakers review them next." Never apologetic, never buried.
- Sentence case for every heading and button. No title case.
- No em dashes or en dashes anywhere (use commas, colons, periods). No exclamation marks.
- No eyebrow or kicker labels above headings (craft-floor ban). The heading carries its own weight. Small data labels inside charts and stat tiles are fine.
- No section numbers (01 / 02) except the four how-it-works steps, where order is the point.

## One word per concept

| Concept | Always write | Never write |
| --- | --- | --- |
| The organization | Corpus Medtech (first mention), Corpus (after) | CorpusMed, Corpus AI |
| What she uses | the health check | the app, the bot, the AI |
| The physical device | the kiosk | station, terminal, unit (exception: "Jasmine, our first kiosk" on results and notes pages) |
| The three outcomes | care at home · see a health worker · go now | home remedy, urgent care, ER |
| The emergency logic | danger rules | red flags, safety checks |
| The small language model | the on-device AI | the LLM, the chatbot |
| Speech recognition | speech recognition (Whisper) | ASR, voice AI |
| The computer | NVIDIA Jetson Orin Nano | the Jetson (fine after first mention) |
| The languages | Dari, Pashto and English (that order, no Oxford comma) | Farsi, Persian |
| Test patients | simulated patients | test users, real patients |

Number formats: `$930`, `2,208`, `10,000`, `86.7%`, `96% to 22%` (use "to", not an arrow or dash). Months spelled out: "December 2024".

## Navigation

Logo: `Corpus Medtech` (links to `/`, aria-label "Corpus Medtech home").

Primary links, in order:
- About → `/about.html`
- How it works → `/how-it-works.html`
- What we built → `/results.html`
- Her language → `/language.html`
- Roadmap → `/next-steps.html` (label changes from "Next steps"; file name stays)
- Notes → `/notes.html`
- FAQ → `/faq.html`

Nav button (solid, right side): **Donate** → `/donate.html`

Mobile menu toggle: "Menu" / "Close menu" (aria-expanded on the button).

Skip link (first focusable element): "Skip to main content"

Optional dropdown group label if the designers keep one: "The project" (About, How it works, What we built, Her language).

## Next-page link (bottom of each inner page)

Pattern: `Next: {Page name}` with arrow icon drawn in SVG.

| Page | Next link |
| --- | --- |
| About | Next: How it works |
| How it works | Next: What we built |
| What we built | Next: Her language |
| Her language | Next: Roadmap |
| Roadmap | Next: Donate |
| Donate | Next: Questions and answers |
| Notes | Next: Questions and answers |
| FAQ | Next: About the project |

## Contact block (reused at the bottom of every page, above the footer)

Heading: **Help us put the first kiosk in a clinic**

Body: Corpus Medtech is raising money for its first pilot kiosk and the clinical review that must come before it. If you fund health work in Afghanistan, run a women's clinic, or speak Dari or Pashto and want to review the wording, we want to hear from you.

Buttons:
- Primary: **Donate to the pilot** → `/donate.html`
- Secondary: **Email the founder** → `mailto:{{CONTACT_EMAIL}}`

## Footer

Column 1 (wordmark + one line): Corpus Medtech. An offline women's health check for Afghanistan, in Dari, Pashto and English.

Column 2, "The project": About · How it works · What we built · Her language

Column 3, "Get involved": Roadmap · Donate · FAQ · Email us

Column 4, "Read": Notes from the build · Photo credits (`/about.html#credits` or wherever the credits section lives)

Bottom row:
- `© 2026 Corpus Medtech`
- Safety line (always present, small): "Corpus is a research prototype. It is not for patient use until a doctor or midwife has reviewed its rules and advice."
- Donations line: "Donations will be handled through HCB, Hack Club's fiscal sponsorship platform. Setup is in progress."

## Meta titles and descriptions

Titles stay under 60 characters. Descriptions stay between 120 and 160 characters.

| Page | `<title>` | `<meta name="description">` |
| --- | --- | --- |
| index | Corpus Medtech: an offline health check for Afghan women | A private health check that tells Afghan women, in Dari or Pashto, whether a symptom can wait. Runs offline on one small computer. Built and tested. |
| about | About Corpus Medtech: why Afghan women need this | Since December 2024, Afghan women cannot train as nurses or midwives. Corpus puts a private, offline health check in the women's room of a clinic. |
| how-it-works | How the Corpus health check works | She answers by tapping or speaking. It asks what matters most, checks 51 danger rules, and tells her: care at home, see a health worker, or go now. |
| results | What we built: Corpus Medtech test results | Speech recognition retrained for Pashto and Dari, a 50-condition engine tested on 10,000 simulated patients, and an AI that runs with no internet. |
| language | Built for her language: Dari, Pashto and English | 2,208 questions in Dari, Pashto and English. She can tap, type or speak, and the device understands number words in Dari and Pashto. |
| next-steps | Roadmap and funding: Corpus Medtech | One kiosk costs $930 in parts and then only electricity. See what is built, what the pilot needs, and how funding moves Corpus into clinics. |
| notes | Notes from the build: Corpus Medtech | How one student built an offline women's health check: teaching Whisper Pashto, measuring when the AI mishears, and why rules decide emergencies. |
| faq | Questions about Corpus Medtech: safety, cost, privacy | Answers for investors and donors: who checks the medical content, why it runs offline, what a kiosk costs, and what your money pays for. |
| donate | Donate to Corpus Medtech: fund the first pilot kiosk | $930 builds one offline health check kiosk for Afghan women. See exactly what each gift buys, from a $15 thermometer to the $300 computer. |

Open Graph: reuse the title and description. `og:image` = the white hero render (`/assets/renders/hero-white.jpg` or the file the render agent ships), 1200 x 630. `og:type` = website.

## Image and chart conventions

Marker format used in every page file:

- `[PHOTO: subject]` licensed photograph (Wikimedia Commons CC0 / CC BY / CC BY-SA / public domain, Unsplash, Pexels). Record source, author and license in `src/assets/photos/credits.json`.
- `[RENDER: subject]` CAD render. Existing renders live in `/mnt/project-files/cad/renders/` (`01_hero_front`, `02_patient_eye`, `03_rear`, `04_side`, `05_top`, `06_camera_closeup`, `07_jetson_exploded`, `08_speaker_closeup`, `09_camera_tilted`, `10_mic_closeup`, `11_joint_closeup`) plus whatever the render agent produces.
- `[SCREEN: subject]` real app screenshot from `/mnt/project-files/website/upload_images/` (`1_language`, `2_question`, `3_severity`, `4_alert`, `5_result`).
- `[CHART: subject]` a chart built from project data. The data to plot is given in the marker.

Image rules:
- Never show the kiosk inside a real clinic photo. It has not been deployed. Renders sit on plain or studio backgrounds.
- Afghanistan photos show places, daily life, landscape and architecture. No identifiable women in distress, no patients, no children in need. Women may appear only at a distance or from behind, in ordinary daily life.
- Every photo gets a caption. Captions name the place and add one fact (Ogilvy: captions get read twice as often as body copy).

## Alt text conventions

- Say what is in the picture and why it is there, in one sentence, under 125 characters.
- Renders: start with "Render of", so no one mistakes a model for a deployed device. Example: `Render of the Corpus kiosk: a 10-inch touchscreen on a stand, with a camera and ring light above it.`
- Screenshots: start with "Screenshot:" and quote the on-screen text that matters. Example: `Screenshot: the first screen asks her to choose Dari, Pashto or English.`
- Photos: place first, then subject. Example: `Kabul, seen from a hillside, with the city spread across the valley floor.`
- Charts: the alt text states the finding, and the full numbers go in a visible data table or `<figcaption>`. Example: `Bar chart: Pashto word error fell from 96% to 22% after retraining.`
- Decorative shapes and background textures: `alt=""` and `aria-hidden="true"`.
- Never use "image of" or "picture of".

## Buttons and links: master list

| Label | Goes to | Where |
| --- | --- | --- |
| Support the project | /donate.html | home hero |
| See how it works | /how-it-works.html | home hero |
| Donate | /donate.html | nav |
| Donate to the pilot | /donate.html | contact block |
| Donate on HCB | {{HCB_DONATE_URL}} | donate page |
| Email the founder | mailto:{{CONTACT_EMAIL}} | contact block |
| Contact us about larger gifts | mailto:{{CONTACT_EMAIL}}?subject=Partnership | donate page |
| Read the test results | /results.html | home, about |
| Read why it exists | /about.html | home |
| Hear the three languages | /language.html | home |
| See the roadmap | /next-steps.html | home |
| See what $930 buys | /donate.html#gifts | roadmap |
| Read all questions | /faq.html | home |
| Read the build notes | /notes.html | home |
