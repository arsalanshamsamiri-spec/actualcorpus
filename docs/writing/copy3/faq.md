# Questions and answers (faq.html), round 3

Page job: answer what an investor, donor or clinician asks before they commit. Each answer opens with yes, no or the number, then one or two sentences of detail. Build as `<details>`/`<summary>`. Every question has an `id` for deep links. Meta: see `shared.md`. White throughout.

---

## Hero

**H1:** Questions we get asked

**Lead:** Investors ask about safety and cost. Clinicians ask who checks the medicine. Here are the answers, limits included.

---

## Safety

### Does the AI decide whether something is an emergency? `id="emergencies"`
No. 51 danger rules, written in plain code, catch emergencies, and the AI cannot override them.

The on-device AI has one narrow job: it reads answers a woman gives in her own words and marks each one yes, no or unclear. The danger rules and the diagnosis engine make every medical call. Advice comes from a fixed library, with no medicine names, no doses, and nothing unsafe in pregnancy or while breastfeeding.

### Does Jasmine replace a doctor? `id="doctor"`
No. Jasmine tells a woman one of three things: care for it at home, see a health worker, or go now. Its job is to get her to the right level of care sooner.

When the engine is unsure, it says so. If it has not reached 90% certainty after 25 questions, it tells her and sends her to a health worker.

### Who reviews the medical content? `id="review"`
A physician advisor has checked the danger rules and their thresholds. That is a start, and it is not enough on its own.

Before any woman uses Jasmine, a doctor or midwife will review every danger rule and every piece of advice, and native Dari and Pashto speakers will review the wording.

Button: Offer clinical review → mailto:{{CONTACT_EMAIL}}?subject=Clinical%20review

### Has a regulator approved it? `id="regulation"`
No. Jasmine is a research prototype, and we claim no regulatory approval. Every result on this site comes from simulated patients and public speech datasets. No patient has used it.

Three steps come before any patient use: a clinician signs off on the rules and advice, native speakers review the language, and any study with recorded speech passes an ethics review first.

### How accurate is it? `id="accuracy"`
86.7%. On 10,000 simulated patients, the engine named the right condition first 86.7% of the time and sent 96% of serious cases to the right level of urgency. It handled all 50 hand-written test patients and read 97 of 97 severity answers.

One limit matters. The same person wrote the rules, the test patients and the simulator's tables, so these numbers show the system follows its own design. Clinical review, and test cases written by doctors, will show whether the design is right.

Button: See the test results → /results.html

---

## Privacy and the box

### What happens to a woman's answers? `id="privacy"`
They stay inside the box. Finished checks are saved without names, and nothing is sent anywhere.

### Why does it work offline? `id="offline"`
So it works in any clinic, and so her answers never leave the room. Speech recognition, the on-device AI and the diagnosis engine all run on one NVIDIA Jetson Orin Nano inside the box.

### How much power does it need? `id="power"`
NVIDIA rates the Jetson Orin Nano, the computer that runs everything, at 7 to 25 watts depending on its power mode. Jasmine runs from one wall socket, and a battery backup keeps a health check going through a power cut. The whole box has not been measured yet, because the first unit is not built.

### What is inside the box? `id="hardware"`
The computer, the speaker, the battery backup and every cable. Only the touchscreen, the camera and the microphone come out of the box, each on an arm, because they need to face her. The speaker sits behind a grille on the front.

### Which languages does it speak? `id="languages"`
Dari, Pashto and English. She can tap large buttons, type or speak. On the same public test, Pashto word errors fell from 96% to 42% after retraining, and Dari errors from 55% to 17%.

Button: Hear it in three languages → /language.html

---

## Why this problem

### Why women's health first? `id="women"`
Because so many of these deaths can be prevented. In 2023, a woman died from pregnancy or childbirth almost every two minutes, and WHO says most of those deaths could have been prevented.

The 50 conditions in Jasmine are women's health problems. Ten are serious, including possible ectopic pregnancy, bleeding in later pregnancy, pre-eclampsia and heavy bleeding after childbirth.

### Why start with Afghanistan? `id="afghanistan"`
The need is sharp and specific. Many Afghan women will only see a female health worker, and since December 2024 women there cannot train as nurses or midwives.

Dari and Pashto are also poorly served by speech technology. Stock Whisper got 96% of Pashto words wrong. Building for Afghanistan meant fixing that first.

### Has Jasmine been used in a clinic? `id="status"`
No. Jasmine is a prototype tested on simulated patients. The next steps are medical review, language review and building the first unit.

Button: See the roadmap → /next-steps.html

---

## Money

### How much does one Jasmine cost? `id="cost"`
About $930 in parts: $740 for the kiosk itself, $110 for setup and basic clinical tools, and $80 for spares and shipping. After that, it runs on electricity.

Button: See the full parts list → /next-steps.html#cost

### What does my money buy? `id="money"`
The first complete Jasmine, and the review that comes before any woman uses it. Gifts map to real parts: $40 buys the blood pressure cuff, and $300 buys the computer that runs everything.

Button: See what each gift buys → /donate.html#gifts

### How will Corpus pay for itself? `id="model"`
Clinics and NGOs buy Jasmine, and women use it free. Donors and grants fund the first units. A yearly support plan for clinics could come later. These are targets; nothing is for sale yet.

### How do I give? `id="give"`
Contact us. We arrange each gift directly with the giver for now, and we will tell you exactly what it pays for.

Button: Contact us to give → mailto:{{CONTACT_EMAIL}}?subject=Gift

(No tax-deductibility claim anywhere. No platform named.)

---

## Closing

**H2:** Still have a question?

Write to the founder.

Buttons: Contact the founder → mailto:{{CONTACT_EMAIL}}?subject=Question%20about%20Jasmine · Give to Corpus → /donate.html

Next: About Corpus → /about.html

## Removed from round 2

"Where will it be tested first?" (pilot, February 2027); "How are donations handled?" (HCB); the Bamyan and Kabul photo slots (use worldwide health photos or none).

## Stop-slop score

| Directness | Rhythm | Trust | Authenticity | Density | Total |
| --- | --- | --- | --- | --- | --- |
| 9 | 8 | 10 | 8 | 9 | 44/50 |
