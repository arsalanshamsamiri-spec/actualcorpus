# How it works (how-it-works.html)

Meta title: How the Corpus health check works
Meta description: She answers by tapping or speaking. It asks what matters most, checks 51 danger rules, and tells her: care at home, see a health worker, or go now.

Theme: white through step 2; black from step 3 ("It checks for danger") to the end.

---

## Hero (white)

**H1:** From first tap to clear advice

**Lead:** Four steps, and every one happens on the kiosk. Nothing she says goes to the internet, because the kiosk never connects to it.

[RENDER: kiosk front view on white, screen showing `[SCREEN: 1_language]`.]

---

## 1. She answers (white)

[SCREEN: 1_language. Alt: "Screenshot: the first screen asks her to choose Dari, Pashto or English."]

**H2:** She answers

**Lead line:** Tap, speak or type.

She picks Dari, Pashto or English, then answers with big picture buttons or in her own words. She does not need to read. Female staff can show her how it works the first time, and the spoken questions help women who cannot read the screen.

---

## 2. It asks (white)

[SCREEN: 2_question and 3_severity side by side. Alt for 3_severity: "Screenshot: a 1 to 10 scale asks how bad the symptom is, in Dari."]

**H2:** It asks the question that tells it most

**Lead line:** 2,208 questions. A 1 to 10 scale for how bad it is.

First it asks what kind of problem she has, her age, and whether she is pregnant, has just given birth or is breastfeeding. Then, after every answer, the engine recalculates how likely each of its 50 conditions is and picks the next question that best separates the leading ones. It asks how bad each symptom is on a scale of 1 to 10.

It stops when one condition is clear, or after 25 questions. If nothing is clear by then, it tells her so and sends her to a health worker.

---

## 3. It checks for danger (theme turns black)

[SCREEN: 4_alert, on black. Alt: "Screenshot: an emergency alert tells her to go for help now."]

**H2:** It checks for danger on every answer

**Lead line:** 51 fixed rules. Every answer.

Danger questions come early and are always asked when they apply: bleeding in pregnancy, signs of pre-eclampsia, bleeding or fever after childbirth, a sudden severe headache, stroke signs, thoughts of suicide. If a danger rule fires, the interview stops. She gets first aid and a plain instruction to go now.

The rules are written in plain code. The AI cannot lower them, skip them or argue with them.

[CHART: simple flow diagram. Answer → danger rules (51) → if fired: "Go now" with first aid. If not: engine (50 conditions) → care at home / see a health worker / go now. Draw as SVG, three end states colored with the site's outcome colors.]

---

## 4. It advises (black)

[SCREEN: 5_result. Alt: "Screenshot: a care-at-home result with advice in her language."]

**H2:** It advises

**Lead line:** Care at home. See a health worker. Go now.

She gets clear next steps in her language, taken from a fixed library of advice. The kiosk names no medicines and no doses. When she is pregnant or breastfeeding, it drops any advice that is unsafe for her. Where it matters, the advice also tells her which signs mean she should get help.

---

## Inside the kiosk (black)

[RENDER: `07_jetson_exploded` large, with four callout labels pointing to parts.]

**H2:** Three pieces of software, one small computer

| Part | What it does |
| --- | --- |
| Speech recognition (Whisper, retrained) | Turns her spoken Dari or Pashto into text. |
| On-device AI (Qwen3-4B, fine-tuned) | Reads each answer, even a figurative one, as yes, no or unclear. Takes about 2 to 5 seconds per answer on the kiosk. |
| Diagnosis engine and danger rules | Scores 50 conditions, runs 51 danger rules, and picks the advice. Written in plain code. |

All three run on an NVIDIA Jetson Orin Nano with no internet. A battery backup keeps an interview running through a power cut.

[RENDER callouts, short labels: "Touchscreen, 10.1 inch" · "Camera and ring light" · "Microphone, aimed at her" · "Speakerphone" · "Jetson Orin Nano in a printed case".]

Button: Read the test results → /results.html

---

Next: What we built → /results.html

---

## Stop-slop score

| Directness | Rhythm | Trust | Authenticity | Density | Total |
| --- | --- | --- | --- | --- | --- |
| 9 | 8 | 9 | 8 | 9 | 43/50 |

Revision: replaced "seamlessly guides her through" with the actual sequence of questions; cut a closer ("Simple, private, safe.") that only restated the section.
