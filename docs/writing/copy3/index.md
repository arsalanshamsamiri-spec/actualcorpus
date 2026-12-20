# Home (index.html), round 3

Meta: see `shared.md`. All sections sit on white. The footer is the only black area.

Order of the page, top to bottom: hero, three proof points, the problem (with a worldwide photo band), what Jasmine is, how it works (auto-advancing screens), results charts, safety, her language, cost, roadmap teaser, who builds it, final call.

---

## 1. Hero

[RENDER: animated hero. The Jasmine box, three-quarter front view, on pure white. Loop, about 12 to 16 seconds, always moving:
1. Slow turn of the closed box. Screen shows the start screen: logo, "Jasmine", button "Start now".
2. Breakaway: the box lid and front panel lift off, parts separate and hang in place with thin label lines: "Touchscreen" · "Camera, on its own arm" · "Microphone, on its own arm" · "Speaker, behind the grille" · "NVIDIA Jetson Orin Nano" · "Battery backup". Labels fade in one at a time.
3. Parts close back into the box.
4. The screen runs a short health check: language choice, one question, severity scale, "Checking for danger signs", a green "Care at home" result. Then back to "Start now".
Respect `prefers-reduced-motion`: show the closed box with the start screen, static.]

**H1:** The future of equal healthcare.

**Sub (two sentences, keep both):** In 2023, a woman died from pregnancy or childbirth almost every two minutes, mostly from causes that could have been prevented. Jasmine is a private health check that speaks her language and needs no internet.

Source note for the builder (put the citation on `/credits.html` and as a small superscript link on "2023"): WHO, *Maternal mortality* fact sheet, 7 April 2025. "A maternal death occurred almost every 2 minutes in 2023." https://www.who.int/news-room/fact-sheets/detail/maternal-mortality

**Primary button:** Give to Corpus → /donate.html
**Secondary button:** See how it works → /how-it-works.html

H1 alternatives (lead picks; A is recommended because the owner asked for it and the sub carries the specifics):
- A. *The future of equal healthcare.*
- B. *Equal healthcare, in one box.*
- C. *Every woman deserves a first answer.*

---

## 2. Three proof points

Three tiles in a row, large number, label under it, one line of detail. No fourth tile.

**86.7%**
Right condition named first
On 10,000 simulated patients across 50 conditions.

**7 to 25 W**
Power for its computer
NVIDIA's rated range for the Jetson Orin Nano. Runs from one wall socket, with battery backup.

**No internet**
Needed, ever
Every answer stays inside the box. No phone signal, no cloud, no data plan.

Small line under the tiles: Tested on simulated patients. A doctor or midwife reviews every rule before any woman uses Jasmine.

---

## 3. The problem

**H2:** Too many women are a day's travel from someone who can tell them whether to worry

The world is short of health workers. WHO projects a shortfall of 11 million by 2030, mostly in the same countries where women die most often in pregnancy and childbirth.

Afghanistan shows the gap at its sharpest. Many Afghan women will only see a female health worker, and in December 2024 women there were barred from training as nurses and midwives.

Picture a woman who starts bleeding in the fifth month of her pregnancy. The nearest female doctor may be hours away, the trip costs money, and she may need a relative to take her. So she waits. Nobody tells her whether waiting is safe.

Jasmine gives her that answer in a few minutes, in private, before she has to decide.

Link: Read why we started → /about.html

[PHOTO BAND: a horizontal strip of five to seven licensed photos of women's health care around the world, auto-scrolling slowly, pausing on hover and focus, static under reduced motion. Suggested subjects, each with a caption naming place and who:
- A midwife checking a pregnant woman's blood pressure at a rural health centre (East Africa). Caption: "Antenatal check, rural health centre, Uganda."
- Community health worker on a home visit (South Asia). Caption: "Community health worker on a home visit, Bangladesh."
- Nurse-midwives at a district hospital (Southern Africa). Caption: "Nurse-midwives, district hospital, Malawi."
- Women waiting outside a mobile clinic (Latin America). Caption: "Mobile clinic day, Guatemala."
- Female health workers in a clinic in Afghanistan or Pakistan, photographed by an agency with consent. Caption: "Female health workers, Herat, Afghanistan."
- A health post at dusk, building only, rural setting.
Adjust captions to match the real photos; never caption a place the photo does not show.]

Caption under the band (sourced, keep): About 92% of maternal deaths in 2023 happened in low and lower-middle income countries. Source: WHO, 2025.

---

## 4. What Jasmine is

[RENDER: front view of the closed box on white. The speaker grille is visible on the front face. Touchscreen on its arm at eye height for a seated woman, camera and microphone on their own arms.]

**H2:** A health check that fits in one box

Jasmine is a kiosk for a clinic's women's room. Every part that does the work lives inside one closed box: the computer, the speaker, the battery backup and the cables. Only three things reach out on arms, because they need to face her: the touchscreen, the camera and the microphone. You can see the speaker behind a grille on the front, and you cannot see a single wire.

She does not need to read, type or own a phone. She taps big buttons or answers out loud, in Dari, Pashto or English. At the end she gets one of three answers, with next steps written in her language:

- **Care at home.** Advice she can follow, and the signs that mean she should come back.
- **See a health worker.** Where to go, and what to tell them.
- **Go now.** First aid, and a plain instruction to get help today.

[RENDER callouts on hover or tap, short labels: "Touchscreen, 10.1 inch" · "Camera, on its own arm" · "Microphone, aimed at her" · "Speaker, behind the grille" · "Computer and battery, sealed inside".]

---

## 5. How it works

**H2:** Four steps, all inside the box

[SCREENS: auto-advancing sequence of the round 3 kiosk screens (text in `shared.md`), about 4 seconds each, with a thin progress bar under the active step. Pause on hover and focus. Under `prefers-reduced-motion`, stop and show previous and next arrows. No 1 2 3 4 tabs to click.]

1. **She answers.** She chooses Dari, Pashto or English, then taps or speaks.
2. **Jasmine asks.** From 2,208 questions it picks the one that tells it the most, and asks how bad each symptom is from 1 to 10.
3. **It checks for danger.** 51 fixed danger rules run on every answer. If one fires, the questions stop and she is told to go now.
4. **It advises.** Care at home, see a health worker, or go now, with advice written in advance.

Button: See how it works → /how-it-works.html

---

## 6. What it can do today

**H2:** Built, and tested on simulated patients

Everything below runs on one NVIDIA Jetson Orin Nano with the internet switched off. Founder Arsalan Amiri built and tested each part. Real patients come only after clinical review.

Three chart cards:

**It finds the right condition**
On 10,000 simulated patients, Jasmine named the right condition first 86.7% of the time. It sent 96% of serious cases to the right level of urgency.
[CHART: two horizontal meters on white, 86.7% and 96%. Caption: "10,000 simulated patients, 50 conditions."]

**It understands Pashto**
Off the shelf, the Whisper speech model got 96% of Pashto words wrong. After retraining on about 100,000 Pashto clips, it got 42% wrong on the same public test, and 22% on recordings it had never heard. Dari errors fell from 55% to 17%.
[CHART: grouped bars, word error rate, lower is better. Pashto: 96% before, 42% after (same test, FLEURS). Pashto on unseen Common Voice recordings: 22%. Dari: 55% before, 17% after (FLEURS). Caption: "Word error rate. Public test sets FLEURS and Common Voice."]

**It reads her own words**
A small AI on the box turns spoken answers into yes, no or unclear. It handled all 50 hand-written test patients and read 97 of 97 severity answers, number words in Dari and Pashto included.
[CHART: dot grids, 50 of 50 and 97 of 97, filled in black with one accent row.]

Button: See the test results → /results.html

---

## 7. Safety

[RENDER: the breakaway view, still frame, with the Jetson and battery labelled.]

**H2:** Fixed rules decide every emergency

The AI on Jasmine has one job: it words the questions and turns her answers into data. Emergencies are decided by 51 danger rules written in plain code, and the AI cannot lower, skip or overrule them. All advice comes from a library written in advance. Jasmine names no medicines and no doses.

When the engine is unsure, it says so and sends her to a health worker. Before any woman relies on Jasmine, a doctor or midwife will review every rule and every line of advice, and native speakers will check the Dari and Pashto.

---

## 8. Her language

**H2:** Asked the way she would ask it

Three cards side by side (stack on mobile), each labelled with its language:

> آیا درد ساعت به ساعت شدیدتر می شود؟ (Dari, `lang="fa-AF"` `dir="rtl"`)
> آیا درد ساعت په ساعت سختیږي؟ (Pashto, `lang="ps"` `dir="rtl"`)
> Is the pain getting stronger, hour by hour? (English)

Caption: One of 2,208 questions. The Dari and Pashto are drafts until native speakers review them.

Button: Hear it in three languages → /language.html

---

## 9. Cost

[RENDER: side view of the closed box, on white.]

**H2:** About $930 in parts. After that, only electricity.

One Jasmine costs about $930 to build: the computer, a 10-inch touchscreen, a speaker and microphone, a camera, battery backup for power cuts, and basic clinical tools such as a thermometer and a blood pressure cuff. It needs no internet plan and no cloud bill. A clinic can run it from one wall socket, and the women who use it pay nothing.

[CHART: one horizontal stacked bar. Kiosk $740 · Setup and clinical tools $110 · Spares and shipping $80. Total $930.]

Button: See what each gift buys → /donate.html#gifts

---

## 10. Roadmap teaser

**H2:** What comes next

A horizontal timeline with four stops. Status dot on each, no dates.

- **Built.** Software, speech recognition and the kiosk design, tested on simulated patients.
- **Next.** A doctor or midwife reviews every rule and line of advice. Native speakers review the Dari and Pashto.
- **Then.** Build the first Jasmine and test it with recorded speech, after ethics review.
- **Later.** Clinics that serve women where female health workers are scarce.

Button: See the roadmap → /next-steps.html

---

## 11. Who builds it

[RENDER: close-up of the speaker grille or camera arm. No founder photo exists; do not use a stock face.]

**H2:** Started by a student after the December 2024 ban

Arsalan Amiri started Corpus Medtech after watching his grandmother react to the news that Afghan women could no longer train as nurses and midwives. He taught himself to retrain speech and language models, wrote the diagnosis engine and all 2,208 questions, and designed the kiosk. He has paid for the work himself, with money from a job.

Link: Read the build notes → /notes.html

---

## 12. Final call

**H2:** Help build the first Jasmine

About $930 builds one. Your gift pays for real parts, listed by price, and for the medical review that comes before any woman uses it.

**Primary button:** Give to Corpus → /donate.html
**Secondary button:** Read common questions → /faq.html

(No platform line under the buttons. HCB line removed.)

---

## Removed from round 2

Afghan carpet and kilim imagery and captions; the Kabul city photo as the only problem image; "planned for February 2027" and every pilot line; the HCB line; the four-tile proof row (3 languages, 50 conditions, 51 danger rules, 0 internet); the black theme switch; "plywood base".

## Stop-slop score

| Directness | Rhythm | Trust | Authenticity | Density | Total |
| --- | --- | --- | --- | --- | --- |
| 9 | 9 | 9 | 8 | 8 | 43/50 |

Revisions: cut "Rules decide emergencies. The AI never does." (a contrast pair) for "Fixed rules decide every emergency"; replaced "life-saving answers" with the three named outcomes; the problem section first had three short sentences in a row ("So she waits. Nobody tells her. She decides alone."), cut to two.
