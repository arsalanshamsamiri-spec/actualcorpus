# Notes from the build (notes.html), round 3

Page job: show the person behind the work and the problems he solved. Investors back founders. Meta: see `shared.md`. White throughout.

---

## Hero

**H1:** Why this exists, and how it got built

**Lead:** Corpus started with a news story and a grandmother's anger. It grew into a year of training models, writing danger rules and designing a box.

[RENDER: close-up of the speaker grille and the camera arm. No founder photo exists.]

---

## The start

**H2:** December 2024

In December 2024, the Taliban barred Afghan women from training as nurses and midwives. It closed one of the last paths into medicine still open to them.

When the news broke, Arsalan Amiri's grandmother cursed at the screen. He went home angry.

The anger turned into a question he could work on. If fewer women can become health workers, fewer women can see one. Could a machine in a clinic's women's room at least tell a woman, in her own language, whether her symptom can wait?

He had built AI projects before: a webcam eye-tracker, a touchless keyboard, a voice assistant for his home. This was the first one where a wrong answer could hurt someone, so the medical calls live in plain-code rules that the AI cannot override.

(Round 2 placed an Afghan textile photo here. Removed: no carpet or textile imagery.)

---

## Notes from the build

**H2:** Three problems that took the longest

Each one changed how Jasmine works.

### Note 1

[CHART: Whisper word error before and after. Pashto 96% to 42% (FLEURS), 22% on unseen Common Voice recordings; Dari 55% to 17%.]

**H3:** Getting Whisper to understand Pashto
Meta line: Speech · 5 min read

Out of the box, Whisper got almost every Pashto word wrong: a 96% word error rate. A woman could speak a full sentence and the machine would catch almost none of it.

Arsalan fine-tuned Whisper-small on about 100,000 Pashto clips from Common Voice, plus FLEURS. Each training run took about four hours on a home PC with one RTX 4080 Super. On the same public test, Pashto errors fell to 42%; on recordings the model had never heard, they fell to 22%. Dari fell from 55% to 17%.

That is still far from perfect. It is the reason the AI never decides what is wrong with her. Note 3 explains what happens when it mishears.

Button: See the speech results → /results.html#speech

### Note 2

[SCREEN: severity scale in Dari.]

**H3:** Teaching Jasmine to ask how bad it hurts
Meta line: Questions · 3 min read

A symptom on its own says little. Mild cramps and cramps that stop a woman from standing up lead to different advice, so Jasmine asks how bad each symptom is, on a scale of 1 to 10.

She can tap a number or say it. People answer in number words, in Dari or Pashto, and the machine has to turn those words into the right number every time. In testing it read 97 of 97 severity answers correctly.

Button: See the questions she answers → /language.html

### Note 3

[CHART: missed serious cases in Pashto, standard question order versus HEARD. 12.5% to 0.5% (sentence listener), 9.3% to 0.7% (Qwen listener). Label "simulated patients".]

**H3:** Measuring when Jasmine mishears
Meta line: Research · 6 min read

A small AI model reads each spoken answer as yes, no or unclear. On 4,782 real answer sentences it still made mistakes: about one in five figurative answers that meant "no" came through as "yes".

Arsalan could not make the listener perfect. He could measure how it fails. HEARD (Hearing-Error-Aware Robust Decisions for Spoken Triage) treats the listener as a noisy channel with known error rates, then picks questions that hold up against those errors. On simulated Pashto patients it cut missed serious cases from 12.5% to 0.5%, and the right first diagnosis rose from 76.6% to 89.4%.

One idea failed. A second method, NC-DRD, did not beat the best existing rule when re-run on 6,000 simulated patients. The paper reports that result too.

Button: Read the HEARD results → /results.html#heard

---

## Who builds it

**H2:** Who is behind Corpus

**Arsalan Amiri, founder.** Arsalan is a student. He wrote the knowledge base, fine-tuned the speech and language models, built the HEARD method and designed Jasmine. He has paid for the work himself, with money from a job.

Advisors (unnamed until both agree in writing to be listed):
- A research mentor who co-authored the HEARD paper.
- A physician who checked the danger rules and their thresholds.

**H3:** Two seats we need to fill

Corpus needs two kinds of people before any woman uses Jasmine.
- **Clinical reviewer.** A doctor or midwife, ideally Afghan, to review every danger rule and piece of advice.
- **Language reviewers.** Native Dari and Pashto speakers to correct the wording, which is a draft today.

Buttons: Offer clinical review → mailto:{{CONTACT_EMAIL}}?subject=Clinical%20review · Offer language review → mailto:{{CONTACT_EMAIL}}?subject=Language%20review

---

## Closing

**H2:** Help build the first Jasmine

About $930 in parts covers the computer, screen, speaker and microphone, battery backup, basic clinical tools and spares.

Buttons: Give to Corpus → /donate.html · Read common questions → /faq.html

Next: Questions and answers → /faq.html

## Stop-slop score

| Directness | Rhythm | Trust | Authenticity | Density | Total |
| --- | --- | --- | --- | --- | --- |
| 9 | 9 | 9 | 8 | 8 | 43/50 |
