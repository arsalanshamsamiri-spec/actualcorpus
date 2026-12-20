# Home (index.html)

Meta title: Corpus Medtech: an offline health check for Afghan women
Meta description: A private health check that tells Afghan women, in Dari or Pashto, whether a symptom can wait. Runs offline on one small computer. Built and tested.

Page plan: the first screens sit on white. The page turns black at "What we have built" (section 5) and stays black to the footer. Mark the switch with a slow background crossfade, not a hard cut.

---

## 1. Hero (white)

[RENDER: hero white. The full kiosk, three-quarter front view, on a pure white or very light warm-white background. Source: new render from the render agent, fallback `01_hero_front.png`.]

**H1:** Corpus tells an Afghan woman, in her own language, whether her symptom can wait.

**Subhead:** A private health check for the women's room of a clinic. She taps or speaks in Dari, Pashto or English, and it tells her to care for it at home, see a health worker, or go now. It runs on one small computer with no internet, so her answers never leave the room.

**Primary button:** Support the project → /donate.html
**Secondary button:** See how it works → /how-it-works.html

**Proof row** (four stat tiles under the buttons, label under number):
- 3 · languages
- 50 · conditions
- 51 · danger rules
- 0 · internet needed

Headline alternatives (for the lead to pick):
- A. *Corpus tells an Afghan woman, in her own language, whether her symptom can wait.* Promise plus audience plus news, 15 words. Recommended.
- B. *A health check that speaks Dari and Pashto and needs no internet.* Shorter; leads with the product, weaker on the outcome.
- C. *When there is no female doctor nearby, she can still ask.* Most emotional; least specific.

---

## 2. Why now (white)

[PHOTO: Kabul, wide view of the city in the valley with mountains behind. Caption: "Kabul. Afghan women's access to health care depends on how many female health workers they can reach."]

**H2:** Fewer women can train to care for women

Many women in Afghanistan will only see a female health worker, and there are too few of them. In December 2024 the Taliban barred women from training as nurses and midwives, which closed one of the last paths into medicine still open to them. The shortage will grow.

Picture a woman who starts bleeding in the fifth month of her pregnancy. The nearest female doctor may be a day's travel away, she may need a male relative to take her, and the trip costs money. So she waits, and no one can tell her whether waiting is safe.

Corpus gives her that answer in a few minutes, in private, before she decides whether to travel.

Link: Read why it exists → /about.html

---

## 3. What it is (white)

[RENDER: front view of the touchscreen showing the language screen. Composite `[SCREEN: 1_language]` onto the screen of `01_hero_front`, or use the render agent's screen-on version.]

**H2:** A kiosk in the women's room

Corpus is a touchscreen kiosk that sits in a clinic's private women's room. She does not need to read, type or own a phone. She answers with big picture buttons or in her own words, and the kiosk asks how bad each symptom is on a scale of 1 to 10.

At the end she gets one of three answers, with clear next steps in her language:

- **Care at home.** Fixed advice she can follow, with signs that mean she should come back.
- **See a health worker.** A referral, with what to tell them.
- **Go now.** First aid and a plain instruction to get help today.

---

## 4. How it works (white)

**H2:** Four steps, all on the device

1. **She answers.** She picks Dari, Pashto or English, then taps or speaks.
2. **It asks.** From a bank of 2,208 questions, it picks the one that tells it the most, then asks how bad the symptom is.
3. **It checks for danger.** 51 fixed danger rules run on every answer. If one fires, the interview stops and she is told to go now.
4. **It advises.** She gets care at home, see a health worker, or go now, with advice written in advance.

[SCREEN: 2_question, 3_severity, 4_alert, 5_result shown as a row of four phone-free screen crops, one under each step.]

Button: See how it works → /how-it-works.html

---

## 5. What we have built (theme turns black here)

**H2:** Built and tested on simulated patients

Everything runs on one NVIDIA Jetson Orin Nano, a computer about 10 centimetres across, with no connection to the internet. Founder Arsalan Amiri built and tested every part on simulated patients. Real patients come after clinical review.

Three result tiles:

**Speech recognition that understands Pashto**
Off the shelf, Whisper got 96% of Pashto words wrong. Retrained on about 100,000 Pashto clips, it gets 22% wrong. Dari errors fell from 55% to 17%.
[CHART: grouped bar, word error rate before and after retraining. Pashto 96% → 22%, Dari 55% → 17%. Footnote on chart: "Pashto before and after come from two public test sets (FLEURS, Common Voice). Details on the results page."]

**A diagnosis engine for 50 conditions**
On 10,000 simulated patients, it named the right condition first 86.7% of the time, and 96% of serious cases got the right level of urgency.
[CHART: two radial or bar meters, 86.7% and 96%.]

**An AI that reads her own words**
A small AI model runs on the kiosk and turns her answers into data. It handled all 50 hand-written test patients and read 97 of 97 severity answers, including number words in Dari and Pashto.
[CHART: 50/50 and 97/97 as filled dot grids.]

Button: Read the test results → /results.html

---

## 6. Safety (black)

[RENDER: `07_jetson_exploded`, the computer inside its printed case, on black.]

**H2:** Rules decide emergencies. The AI never does.

The AI on the kiosk only talks. It words the questions and turns her answers into data. Every emergency call comes from 51 danger rules written in plain code that the AI cannot override, and every piece of advice comes from a fixed library.

When the engine is not sure, it says so and sends her to a health worker. Before any woman relies on it, a doctor or midwife will review every rule and every line of advice, and native speakers will check the Dari and Pashto.

---

## 7. Her language (black)

**H2:** Asked the way she would ask it

Large quote carousel (one at a time, manual arrows, no autoplay):

> آیا درد ساعت به ساعت شدیدتر می شود؟ (Dari, `lang="fa"` `dir="rtl"`)
> آیا درد ساعت په ساعت سختیږي؟ (Pashto, `lang="ps"` `dir="rtl"`)
> Is the pain getting stronger, hour by hour? (English)

Caption: One of 2,208 questions. The Dari and Pashto are drafts until native speakers review them.

[PHOTO: Herat, the Friday Mosque (Masjid-i Jami) tilework, close detail. Caption: "Herat. Corpus is designed first for women in Afghan cities such as Kabul and Herat."]

Button: Hear the three languages → /language.html

---

## 8. Cost (black)

[RENDER: `04_side` or the render agent's side view, kiosk on black.]

**H2:** $930 in parts, then only electricity

One kiosk costs about $930: the computer, a 10-inch touchscreen, a speakerphone, a camera, backup power for power cuts, and basic clinical tools. It needs no internet plan, no cloud bill and no phone signal. Clinics and NGOs can buy it the way they buy other equipment, and women use it for free.

Button: See the roadmap → /next-steps.html

---

## 9. Roadmap teaser (black)

**H2:** One room first

A horizontal timeline, four stops, status dot on each:

- **Built** · Software and kiosk design, tested on simulated patients.
- **Next** · Clinician and native-speaker review, then a supervised pilot in a women's room at a health facility in Kabul, planned for February 2027.
- **Then** · NGO clinics that serve women and buy equipment with donor funding.
- **Later** · District health posts with no female doctor.

---

## 10. Who builds it (black)

[PHOTO: none of the founder exists in the files. Use `[RENDER: 06_camera_closeup]` or a workbench detail render. If the owner supplies a founder photo, use it here.]

**H2:** Started by a student after the December 2024 ban

Arsalan Amiri started Corpus Medtech after watching his grandmother react to the news that Afghan women could no longer train as nurses and midwives. He taught himself to retrain speech and language models, wrote the diagnosis engine and all 2,208 questions, and designed the kiosk and its 3D-printed parts. He has funded the work himself, with money from a job.

Link: Read the build notes → /notes.html

---

## 11. Final call to action (black)

**H2:** Fund the first kiosk

$930 builds one kiosk. Your gift pays for real parts, listed by price on the donate page, and for the review that must come before any woman uses it.

**Primary button:** Support the project → /donate.html
**Secondary button:** Read all questions → /faq.html

Small line under buttons: Donations will be handled through HCB, Hack Club's fiscal sponsorship platform. Setup is in progress.

---

## Stop-slop score

| Directness | Rhythm | Trust | Authenticity | Density | Total |
| --- | --- | --- | --- | --- | --- |
| 9 | 8 | 9 | 8 | 8 | 42/50 |

Revisions made to reach this score: cut "a game-changer for women's health" from an early hero draft; replaced a not-X-but-Y line ("It's not a doctor. It's a first answer.") with the direct claim in section 6; broke a run of three short sentences in section 2.
