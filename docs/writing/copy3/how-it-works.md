# How it works (how-it-works.html), round 3

Meta: see `shared.md`. White throughout.

---

## Hero

**H1:** From first tap to clear advice

**Lead:** Four steps, and every one happens inside the box. Nothing she says reaches the internet, because Jasmine never connects to it.

[RENDER: front view of the closed box, screen on "Start now".]

---

## The four steps

Layout: the steps sit on the left; on the right, one kiosk screen that advances on its own as the reader scrolls or every 4 seconds (pause on hover and focus; arrows under reduced motion). The numbers 1 to 4 stay because order matters here.

### 1. She answers

[SCREEN: Choose your language. Alt: "Screen: Choose your language, with buttons for Dari, Pashto and English."]

**Tap, speak or type.** She chooses Dari, Pashto or English, then answers with big buttons or in her own words. She does not need to read: every question is also spoken aloud. Female staff can show her how it works the first time.

### 2. Jasmine asks

[SCREEN: question, then severity. Alt: "Screen: How bad is it right now? A scale from 1 to 10."]

**2,208 questions. A 1 to 10 scale for how bad it is.** First it asks what kind of problem she has, her age, and whether she is pregnant, has just given birth or is breastfeeding. After every answer, the engine updates how likely each of its 50 conditions is and picks the question that best separates the leading ones.

It stops when one condition is clear, or after 25 questions. If nothing is clear by then, it says so and sends her to a health worker.

### 3. It checks for danger

[SCREEN: Checking for danger signs, blue box. Then the red "Go now" screen.]

**51 fixed rules, on every answer.** Danger questions come early and are always asked when they apply: bleeding in pregnancy, signs of pre-eclampsia, bleeding or fever after childbirth, a sudden severe headache, signs of stroke, thoughts of suicide. If a rule fires, the questions stop. She gets first aid and a plain instruction to go now.

The rules are plain code. The AI cannot lower them, skip them or argue with them.

[CHART: flow diagram as SVG. Her answer → 51 danger rules → if one fires: "Go now" (red). If none fires: engine, 50 conditions → "Care at home" (green) · "See a health worker" (amber) · "Go now" (red).]

### 4. It advises

[SCREEN: green "Care at home" result. Alt: "Screen: Care at home, with advice and the signs that mean she should come back."]

**Care at home. See a health worker. Go now.** She gets next steps in her language, from a fixed library of advice. Jasmine names no medicines and no doses. If she is pregnant or breastfeeding, it drops any advice that is unsafe for her, and where it matters, it lists the signs that mean she should get help.

---

## Inside the box

[RENDER: breakaway view, large, with labels: "Touchscreen, 10.1 inch, on an arm" · "Camera, on its own arm" · "Microphone, aimed at her" · "Speaker, behind the grille" · "NVIDIA Jetson Orin Nano" · "Battery backup".]

**H2:** Three pieces of software on one small computer

| Part | What it does |
| --- | --- |
| Speech recognition (Whisper, retrained) | Turns her spoken Dari or Pashto into text. |
| On-device AI (Qwen3-4B, fine-tuned) | Reads each answer, even a figurative one, as yes, no or unclear, in about 2 to 5 seconds. |
| Diagnosis engine and danger rules | Scores 50 conditions, runs 51 danger rules and picks the advice. Plain code. |

All three run on an NVIDIA Jetson Orin Nano, which NVIDIA rates at 7 to 25 watts. The box runs from one wall socket, and its battery backup keeps a health check going through a power cut.

Button: See the test results → /results.html

---

Next: Results → /results.html

## Stop-slop score

| Directness | Rhythm | Trust | Authenticity | Density | Total |
| --- | --- | --- | --- | --- | --- |
| 9 | 8 | 9 | 8 | 9 | 43/50 |
