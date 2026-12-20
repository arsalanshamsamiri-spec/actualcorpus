# Shared copy (round 3): voice, words, nav, footer, meta, kiosk screen text

Read this file first. Every page file in `copy3/` assumes it. It replaces `docs/copy/shared.md`.

Round 3 changes, from the owner's feedback (BRIEF2): the device is **Jasmine**, one box with the touchscreen, camera and microphone on arms. Pages are white throughout with a black footer. No pink, no cream, no carpet or textile imagery. Nothing about a pilot. Nothing about HCB, Hack Club or fiscal sponsorship. The donate page asks people to contact us.

## Open items for the owner

1. **Contact email.** None exists in the repo or project files. Every `{{CONTACT_EMAIL}}` needs the real address before launch. Until then, builders should point "Contact us" buttons at `/donate.html#contact` and show the line "Email address coming soon" there, so no button is dead.
2. **Advisor names.** Use the unnamed versions in `notes.md` until both advisors agree in writing to be listed.
3. **Founder photo.** None exists. Use a render, never a stock face.

## Voice

- Plain, specific, calm. The reader is an investor or donor deciding in two minutes whether this is real.
- Lead with the woman and the problem, then the machine, then the proof. Founder story sits on the notes page, with one line on the home page.
- Facts carry the persuasion. Numbers stay exact (86.7%, not "nearly 87%") and every number names its test: "on 10,000 simulated patients".
- Vary rhythm on purpose. A long sentence that carries the detail, then a short one that lands it. Never three short sentences in a row, never three long ones.
- State limits plainly and with confidence: "Jasmine is a prototype. A doctor or midwife reviews every rule before any woman uses it." Never apologise, never bury a caveat in a footnote.
- Sentence case for every heading and button. No title case.
- No em dashes or en dashes (use commas, colons, periods). No exclamation marks. No "not X, but Y" constructions. No one-line closers that restate the paragraph.
- No eyebrow or kicker labels above headings and no section numbers (craft floor). The only numbers are the steps on the how-it-works page, where order matters. Small labels inside stat tiles and charts are fine.
- Never invent a number, partner, quote, testimonial or date. If a fact is not in `docs/copy/`, `/mnt/project-files/` or a source cited in these files, it does not go on the site.

## Banned words (from the NGO study, `docs/writing/NGO_STUDY.md`)

empower, empowering, transform, transformative, revolutionary, game-changer, cutting-edge, innovative, seamless, leverage, holistic, impactful, stakeholders, ecosystem, unlock, life-changing, life-saving (name the condition instead), world-class, solution (when it means "the kiosk"), journey, pilot (removed until one exists), HCB, Hack Club, fiscal sponsor.

## One word per concept

| Concept | Always write | Never write |
| --- | --- | --- |
| The organization | Corpus Medtech (first mention on a page), Corpus (after) | CorpusMed, Corpus AI |
| The device and its software together | Jasmine (first mention: "Jasmine, our health check kiosk") | the app, the bot, the station, the terminal, the unit |
| The act of using it | the health check | the consultation, the diagnosis session |
| The physical object, when the shape matters | the kiosk, the box | the board, the stand, the pole (the old design) |
| The three outcomes | care at home · see a health worker · go now | home remedy, urgent care, ER |
| The emergency logic | danger rules | red flags, safety checks |
| The small language model | the on-device AI | the LLM, the chatbot |
| Speech recognition | speech recognition (Whisper) | ASR, voice AI |
| The computer | NVIDIA Jetson Orin Nano (first mention), the Jetson (after) | the brain, the chip |
| The languages | Dari, Pashto and English (that order, no Oxford comma) | Farsi, Persian |
| Test patients | simulated patients | test users, patients (alone), real patients |
| Status | prototype; designed; tested on simulated patients | deployed, in use, proven, clinically validated |

Number formats: `$930`, `2,208`, `10,000`, `86.7%`, `7 to 25 watts`, `96% to 42%` (use "to", never an arrow or dash in body text). Months spelled out: "December 2024".

## Facts allowed on the site (source of truth)

| Fact | Source |
| --- | --- |
| A woman died from pregnancy or childbirth almost every two minutes in 2023 (about 260,000 deaths); most could have been prevented; about 92% of these deaths happened in low and lower-middle income countries | WHO, Maternal mortality fact sheet, 7 April 2025, https://www.who.int/news-room/fact-sheets/detail/maternal-mortality |
| The world faces a projected shortfall of 11 million health workers by 2030, mostly in low and lower-middle income countries; women make up 67% of the health and social workforce | WHO, Health workforce topic page, https://www.who.int/health-topics/health-workforce |
| In December 2024 the Taliban barred Afghan women from training as nurses and midwives | round 2 deck (`docs/copy/about.md`) and project files |
| 50 conditions (40 home care, 10 serious), 51 danger rules, 2,208 questions, three languages | project files, round 2 deck |
| 86.7% right condition named first, 96% of serious cases at the right urgency, on 10,000 simulated patients | project files |
| Pashto word errors 96% to 42% on the same public test set (FLEURS); 22% on Pashto recordings the model never trained on (Common Voice); Dari 55% to 17% (FLEURS) | project files, BRIEF2 |
| Whisper-small retrained on about 100,000 Pashto clips, about four hours per run on one home PC | project files |
| On-device AI (Qwen3-4B, fine-tuned, run through llama.cpp): 50 of 50 hand-written test patients, 97 of 97 severity answers, about 2 to 5 seconds per answer | project files |
| HEARD: 4,782 real answer sentences; missed serious cases in Pashto 12.5% to 0.5% (sentence listener) and 9.3% to 0.7% (Qwen listener); right first diagnosis 76.6% to 89.4%; NC-DRD did not beat the best existing rule in a 6,000-patient replication | HEARD paper, November 2026 |
| NVIDIA Jetson Orin Nano power modes: 7 to 25 watts | NVIDIA Jetson Orin Nano specifications (cite NVIDIA on the page) |
| About $930 in parts per kiosk ($740 kiosk, $110 setup and clinical tools, $80 spares and shipping) | `/mnt/project-files/hardware/buy_sheet_under_1k.csv`, round 2 deck |
| Battery backup (UPS) keeps a health check running through a power cut | buy sheet (APC Back-UPS) |

Do not state a total wattage for the whole kiosk. Nothing has measured it. "Runs from one wall socket, with battery backup" is allowed.

## Navigation

Logo: the round 3 logo (bold black C with a red cross) plus the word `Corpus Medtech`. Links to `/`. `aria-label="Corpus Medtech home"`.

Primary links, in order:
- About → `/about.html`
- How it works → `/how-it-works.html`
- Results → `/results.html`
- Language → `/language.html`
- Roadmap → `/next-steps.html`
- Notes → `/notes.html`
- FAQ → `/faq.html`

Nav button (solid, logo red or black): **Donate** → `/donate.html`

Mobile menu toggle: "Menu" / "Close menu" (with `aria-expanded`). Skip link: "Skip to main content".

## Contact block (bottom of every page, above the footer, on white)

Heading: **Help build the first Jasmine**

Body: Corpus Medtech is raising money to build the first kiosk and pay for the medical review that comes before any woman uses it. If you fund women's health, run a clinic, or speak Dari or Pashto, we would like to hear from you.

Buttons:
- Primary: **Give to Corpus** → `/donate.html`
- Secondary: **Contact the founder** → `mailto:{{CONTACT_EMAIL}}` (fallback `/donate.html#contact`)

## Next-page link (bottom of each inner page)

Pattern: `Next: {page name}` with an SVG arrow.

| Page | Next link |
| --- | --- |
| About | Next: How it works |
| How it works | Next: Results |
| Results | Next: Language |
| Language | Next: Roadmap |
| Roadmap | Next: Give |
| Donate | Next: Questions and answers |
| Notes | Next: Questions and answers |
| FAQ | Next: About Corpus |
| Credits | Next: Home |

## Footer (black, keep)

Column 1: logo, then one line: **Corpus Medtech builds Jasmine, a private health check for women that runs with no internet.**

Column 2, heading "Project": About · How it works · Results · Language

Column 3, heading "Get involved": Roadmap · Give · FAQ · Contact

Column 4, heading "Read": Notes from the build · Photo and data credits (`/credits.html`)

Bottom row:
- `© 2026 Corpus Medtech`
- Safety line (always present): "Jasmine is a research prototype. It is not for patient use until a doctor or midwife has reviewed its rules and advice."
- Render line: "Images of Jasmine are computer renders of the design."

Remove from the footer: the HCB donations line.

## Meta titles and descriptions

Titles under 60 characters. Descriptions 120 to 160 characters.

| Page | `<title>` | `<meta name="description">` |
| --- | --- | --- |
| index | Corpus Medtech: Jasmine, a health check for women | Jasmine is a private health check for women. It speaks Dari, Pashto and English, runs with no internet, and tells her whether a symptom can wait. |
| about | About Corpus Medtech and Jasmine | Too few women can see a female health worker. Jasmine gives a woman a first answer in her own language, in private, with no internet needed. |
| how-it-works | How Jasmine works: four steps, all on the device | She taps or speaks. Jasmine asks what matters most, checks 51 danger rules, and tells her: care at home, see a health worker, or go now. |
| results | Results: what Jasmine can do today | Tested on 10,000 simulated patients: 86.7% right condition first. Pashto speech errors cut from 96% to 42%. Every result runs on one small computer. |
| language | Language: Jasmine speaks Dari, Pashto and English | 2,208 questions in Dari, Pashto and English. She can tap or speak, and the on-device AI reads number words in Dari and Pashto. |
| next-steps | Roadmap: from prototype to clinic | What is built, what comes next, and what it costs. One Jasmine is about $930 in parts, then only electricity. |
| notes | Notes from the build: Corpus Medtech | How one student built a women's health check that runs offline: teaching Whisper Pashto, measuring when the AI mishears, and why rules decide emergencies. |
| faq | Questions about Jasmine: safety, cost, privacy | Who checks the medical content, why Jasmine runs offline, what it costs, what it can and cannot do, and how to give. |
| donate | Give to Corpus Medtech: fund the first Jasmine | About $930 builds one Jasmine. See what each gift pays for, from a $15 thermometer to the $300 computer, and contact us to give. |
| credits | Photo and data credits: Corpus Medtech | Credits and licences for every photograph on this site, plus the sources behind each number we quote. |

Open Graph: reuse title and description. `og:image` = the white hero render of the round 3 box, 1200 x 630. `og:type` = website.

## Kiosk screen text (for every screen render and the hero animation)

Style: white screen, black text, one rounded card at a time, colour only on answer and status boxes. Logo top left on every screen.

| Screen | English text | Notes |
| --- | --- | --- |
| Start (hero) | Logo, then **Jasmine**, then button **Start now** | Small line under the button: "Private. Nothing leaves this box." |
| Language | **Choose your language** · buttons: دری · پښتو · English | Each button shows its own script. |
| Question | **Is the pain getting stronger, hour by hour?** · buttons: Yes · No · Not sure · mic button "Speak your answer" | Dari version: آیا درد ساعت به ساعت شدیدتر می شود؟ Pashto: آیا درد ساعت په ساعت سختیږي؟ |
| Severity | **How bad is it right now?** · scale 1 to 10 · end labels "Mild" and "Worst" | |
| Danger check | **Checking for danger signs** · small line "51 rules, checked on every answer" | Neutral blue box. |
| Result, home | **Care at home** (green box) · "You can look after this at home. Come back if the pain gets worse or you have a fever." | Example only; real advice comes from the fixed library. |
| Result, health worker | **See a health worker** (amber box) · "Please see a health worker in the next few days. Tell them about your pain and how long it has lasted." | Example only. |
| Result, go now | **Go now** (red box) · "Get help today. Ask someone to take you to a clinic now." | Example only. |

Status colours: green care at home, amber see a health worker, red go now, blue checking. Never pink.

## Image and chart conventions

Markers used in the page files:
- `[PHOTO: subject]` licensed photograph (public domain, CC0, CC BY, CC BY-SA). Record title, author, licence and source link in `src/assets/photos/credits.json` and on `/credits.html`.
- `[RENDER: subject]` round 3 render of the Jasmine box.
- `[SCREEN: subject]` round 3 kiosk screen, using the text table above.
- `[CHART: subject]` chart built from the data in the marker. Every chart has a visible caption that names the test and the source.

Photo rules:
- Worldwide and health-focused: midwives, community health workers, clinics, maternal care, health posts, across Africa, South Asia, Latin America, the Middle East and Central Asia.
- No carpets, rugs, kilims or textiles. No pink-dominant images.
- Never show Jasmine inside a real clinic photo. It has not been placed in one. Renders sit on white.
- No identifiable people in distress. No patients mid-procedure. Prefer health workers at work and people photographed with consent (agency and NGO press libraries on Commons often state this).
- Every photo gets a caption. Pattern: **place, then who, then one sourced fact or nothing.** Example: "Nurse-midwives at a district hospital, Malawi." Never write a caption fact you cannot cite on `/credits.html`.

Alt text:
- One sentence, under 125 characters, says what is shown.
- Renders start with "Render of". Screens start with "Screen:". Charts state the finding.
- Decorative images: `alt=""` and `aria-hidden="true"`.
- Never "image of" or "picture of".

## Button and link master list

Every button below must go somewhere real. Verb first, sentence case, the label says where it leads.

| Label | Goes to | Where |
| --- | --- | --- |
| See how it works | /how-it-works.html | home hero |
| Give to Corpus | /donate.html | home hero, contact block, many pages |
| Donate | /donate.html | nav |
| Contact the founder | mailto:{{CONTACT_EMAIL}} (fallback /donate.html#contact) | contact block |
| Contact us to give | mailto:{{CONTACT_EMAIL}}?subject=Gift (fallback /donate.html#contact) | donate page |
| See the test results | /results.html | home, about, how it works |
| Read why we started | /about.html | home |
| Hear it in three languages | /language.html | home |
| See the roadmap | /next-steps.html | home, results |
| See what each gift buys | /donate.html#gifts | roadmap, home |
| Read the build notes | /notes.html | home |
| Read common questions | /faq.html | home, donate |
| Offer clinical review | mailto:{{CONTACT_EMAIL}}?subject=Clinical%20review | roadmap, notes |
| Offer language review | mailto:{{CONTACT_EMAIL}}?subject=Language%20review | language, notes |
| See photo credits | /credits.html | footer, about |
