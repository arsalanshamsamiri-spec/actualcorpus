# notes.html: copy deck

Page job: show the person behind the work and the problems he solved. Investors back founders; this page is where they meet him. Theme: white hero, turns black at "Notes from the build".

## Meta (matches shared.md)

- Title: `Notes from the build: Corpus Medtech`
- Description: `How one student built an offline women's health check: teaching Whisper Pashto, measuring when the AI mishears, and why rules decide emergencies.`

---

## 1. Hero (white)

H1: **Why this exists, and how it got built**

Subhead: Corpus started with a news story and a grandmother's anger. It grew into a year of training models, writing danger rules and printing parts at home.

[PHOTO: Afghan landscape or Kabul old city at dusk, wide, no people in distress. Caption: "Kabul. The first kiosk is planned for a clinic here." Alt: "Hillside houses in Kabul at dusk."]

Owner check: the Kabul caption depends on the pilot location staying Kabul. If unsure, use "Kabul, Afghanistan." alone.

---

## 2. The start

H2: **December 2024**

In December 2024, the Taliban barred Afghan women from training as nurses and midwives. It closed one of the last paths into medicine still open to them.

When the news broke, Arsalan Amiri's grandmother cursed at the screen. He went home angry.

The anger turned into a question he could work on. If fewer women can become health workers, fewer women can see one. Could a machine in a clinic's women's room at least tell a woman, in her own language, whether her symptom can wait?

He had built AI projects before: a webcam eye-tracker, a touchless keyboard, a voice assistant for his home. This was the first one where a wrong answer could hurt someone. So the medical calls live in plain-code rules that the AI cannot override.

[PHOTO: Afghan textile or embroidery detail, close crop, warm colour. Decorative, alt="".]

Owner check: the eye-tracker, keyboard and voice assistant come from the origin essay. The essay's own notes say the technical details of those projects are unconfirmed, so this copy names the projects only.

---

## 3. Notes from the build (theme turns black)

H2: **Notes from the build**

Intro: Three problems that took the longest. Each one changed how the kiosk works.

### Note 1

[CHART: Whisper word error, before vs after. Two grouped bars per language. Pashto 96% → 22%, Dari 55% → 17%. Same data as results.html#speech.]

H3: **Getting Whisper to understand Pashto**

Meta line: Speech · 5 min read

Out of the box, Whisper got almost every Pashto word wrong. Its word error rate was 96%. A woman could speak a full sentence and the kiosk would get almost none of it.

Arsalan fine-tuned Whisper-small on about 100,000 Pashto clips from Common Voice, plus FLEURS. Each training run took about four hours on a home PC with one RTX 4080 Super. After retraining, Pashto word error fell to 22% and Dari fell from 55% to 17%.

22% is still far from perfect. That gap is why the AI never decides what is wrong with her. It only listens, and the next note explains what happens when it mishears.

Footnote (small): Pashto figures compare the stock model on FLEURS with the fine-tuned model on held-out Common Voice clips. On FLEURS alone, Pashto fell from 96% to 42%. Dari figures are both on FLEURS.

Button: `See the speech results` → /results.html#speech

### Note 2

[SCREEN: 3_severity.png, the 1 to 10 severity scale in Dari. Alt: "Kiosk screen in Dari asking how bad a symptom is, with buttons from 1 to 10."]

H3: **Teaching the kiosk to ask how bad it hurts**

Meta line: Questions · 3 min read

A symptom on its own says little. Mild cramps and cramps that stop a woman from standing up lead to different advice. So the kiosk asks how bad each symptom is, on a scale of 1 to 10.

She can tap a number. She can also say it. People answer in number words, in Dari or Pashto, and the kiosk has to turn those words into the right number every time.

In testing, it read 97 of 97 severity answers correctly, number words included.

Button: `See the questions she answers` → /language.html

### Note 3

[CHART: Missed serious cases in Pashto, standard question order vs HEARD. 12.5% → 0.5% with the sentence listener; 9.3% → 0.7% with the Qwen listener. Label "simulated patients" on the chart.]

H3: **Measuring when the kiosk mishears**

Meta line: Research · 6 min read

A small AI model on the kiosk reads each spoken answer as yes, no or unclear. On 4,782 real answer sentences, it still made mistakes. About one in five figurative answers that meant "no" came through as "yes".

Arsalan could not make the listener perfect. He could measure how it fails. HEARD (Hearing-Error-Aware Robust Decisions for Spoken Triage) treats the listener as a noisy channel with known error rates, then picks questions that hold up against those errors.

On simulated Pashto patients, HEARD cut missed serious cases from 12.5% to 0.5%. Top-1 accuracy rose from 76.6% to 89.4%.

One idea did not work. A second method, NC-DRD, failed to beat the best existing rule when re-run on 6,000 simulated patients. The paper reports that result too.

Button: `Read the HEARD results` → /results.html#heard

Owner check: the brief's earlier site listed "Why we dropped the translator" as a note. No project file explains that decision, so this deck leaves it out. If you want it back, send three or four sentences on what the translator was and why it went, and it can slot in as Note 4.

---

## 4. Who builds it

H2: **Who is behind Corpus**

### Founder card

[PHOTO: founder portrait, only if the owner supplies one. If none, omit the image and keep the text card. No stock face.]

H3: **Arsalan Amiri, founder**

Arsalan is a student. He wrote the knowledge base, fine-tuned the speech and language models, built the HEARD method and designed the kiosk's 3D-printed parts. He has funded the work himself, with money from a job.

### Advisors (use only with their written consent)

Named version:

- **Ms. Sima Yazdani**, mentor. Second author on the HEARD paper.
- **Dr. Hassan Ali**, physician. Checked the danger rules and their thresholds.

Unnamed version (default until consent is confirmed):

- A research mentor who co-authored the HEARD paper.
- A physician who checked the danger rules and their thresholds.

### Open roles

H3: **Two seats we need to fill**

Body: Corpus needs two kinds of people before any woman uses it.

- **Clinical reviewer.** An Afghan doctor or midwife to review every danger rule and every piece of advice.
- **Language reviewers.** Native Dari and Pashto speakers to correct the question and advice wording, which is a draft today.

Buttons:
- `Offer clinical review` → mailto:{{CONTACT_EMAIL}}?subject=Clinical%20review
- `Offer language review` → mailto:{{CONTACT_EMAIL}}?subject=Language%20review

Optional disclosure line (owner decides): "Arsalan used AI coding assistants while writing software for Corpus. He checked every result reported on this site."

Owner check: the disclosure line is optional. Keep it only if it is true and you want it public.

---

## 5. Closing CTA

H2: **Help put the first kiosk in a clinic**

Body: One kiosk costs about $930 in parts. That covers the computer, screen, microphone, backup power, basic clinical tools and spares.

Buttons:
- Primary: `Donate to the pilot` → /donate.html
- Secondary: `Read common questions` → /faq.html

Next-page link: `Next: Questions and answers` → /faq.html (arrow drawn in SVG, per shared.md)

---

## Stop-slop score

| Dimension | Score | Note |
|---|---|---|
| Directness | 9 | Leads each note with the problem. |
| Rhythm | 9 | "She cursed at the screen. He went home angry." sits next to long technical sentences. |
| Trust | 9 | Negative NC-DRD result and Pashto test-set footnote kept. |
| Authenticity | 8 | Story from the founder's essay; no invented scenes. |
| Density | 8 | Each paragraph carries a fact or a number. |
| **Total** | **43/50** | |
