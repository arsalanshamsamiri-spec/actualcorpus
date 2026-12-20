# What we built (results.html)

Meta title: What we built: Corpus Medtech test results
Meta description: Speech recognition retrained for Pashto and Dari, a 50-condition engine tested on 10,000 simulated patients, and an AI that runs with no internet.

Theme: hero on white, everything from "Speech" down on black. This is the data page: charts carry it, prose stays short.

---

## Hero (white)

**H1:** What we have built so far

**Lead:** Everything runs on one small computer, an NVIDIA Jetson Orin Nano, with no connection to the internet. Each result below comes from public datasets or simulated patients. Real patients come after clinical review.

Stat row (four tiles, large numerals):
- 96% → 22% · Pashto word errors
- 86.7% · right condition first
- 96% · serious cases at the right urgency
- 50/50 · hand-written test patients

[RENDER: hero white, kiosk three-quarter view. Reuse home hero or `05_top`.]

---

## Speech (black) · anchor `#speech`

**H2:** Teaching speech recognition Pashto

Could a standard model understand Afghan women speaking Pashto? Off the shelf, OpenAI's Whisper got 96% of Pashto words wrong, far too many to use. Arsalan retrained the small Whisper model on about 100,000 Pashto clips from Mozilla Common Voice, on his own home PC, at about four hours per training run. Word errors on held-out Pashto clips fell to 22%. For Dari they fell from 55% to 17%.

[CHART: grouped bars, word error rate (lower is better), y-axis 0 to 100%.
- Pashto: stock 96.3%, retrained 22.2%
- Dari: stock 54.7%, retrained 16.6%
Bar labels show the rounded numbers (96%, 22%, 55%, 17%).]

Chart note (small text under the chart, keep it): The Pashto figures come from two public test sets: 96.3% for the stock model on Google FLEURS and 22.2% for the retrained model on held-out Common Voice clips. On FLEURS alone, the retrained model scores 42.4%, so the gain there is 96% to 42%. Dari figures are both on FLEURS.

---

## Engine (black) · anchor `#engine`

[CHART: horizontal meters or two donut charts.
- Right condition named first: 86.7%
- Serious cases sent to the right urgency: 96%
Caption: "10,000 simulated patients."]

**H2:** A diagnosis engine for 50 conditions

The engine is a probability model in plain code. After each answer it updates how likely each of the 50 conditions is and picks the next question. On 10,000 simulated patients it named the right condition first 86.7% of the time, and 96% of serious cases got the right level of urgency.

[CHART: diagram, "50 conditions, 51 danger rules". Two blocks: 40 home-care conditions (light) and 10 serious conditions (strong color). Ring of 51 small marks around them labelled "danger rules, checked on every answer". Data: 40 home_care, 10 serious (4 emergency, 3 urgent, 3 clinic).]

Honest limit (set as a visible note, not a footnote): The same person wrote the rules, the conditions and the simulated patients. These numbers show the engine does what it was designed to do. They do not yet show it is clinically right; that needs test cases written by doctors, which is the next step.

---

## On-device AI (black) · anchor `#ai`

[CHART: two dot grids. 50 of 50 dots filled, label "hand-written test patients handled correctly". 97 of 97 dots filled, label "severity answers read correctly".]

**H2:** An AI that reads her own words

A woman may not answer "yes" or "no". She may say her heart is on fire, or that she is fine, thank God. A small language model, Qwen3-4B fine-tuned for this job and shrunk to run through llama.cpp, reads each answer as yes, no or unclear. It runs on the kiosk itself and takes about 2 to 5 seconds per answer.

It handled all 50 hand-written test patients correctly. It also read 97 of 97 severity answers, including number words in Dari and Pashto.

---

## HEARD research (black) · anchor `#heard`

**H2:** Measuring when the kiosk mishears

Speech recognition still makes mistakes, and so does the AI that reads the answers. Arsalan tested the listener on figurative Pashto and found it heard about one in five answers that meant "no" as "yes". Published research systems treat what the AI heard as the truth. His research project, HEARD (Hearing-Error-Aware Robust Decisions for Spoken Triage), treats it as a measured, noisy signal instead.

He measured the listener's errors on 4,782 real Dari, Pashto and English answer sentences, then built those error rates into the engine and the way it chooses questions.

[CHART: before and after bars, "missed serious cases" (lower is better).
- Pashto, sentence listener: 12.5% → 0.5%
- Pashto, Qwen listener: 9.3% → 0.7%
Second small chart: top-1 diagnosis 76.6% → 89.4%.
Caption: "Simulated patients. HEARD research paper, November 2026."]

On simulated patients, HEARD cut missed serious cases in Pashto from 12.5% to 0.5%, and the right first diagnosis rose from 76.6% to 89.4%, with no bigger model.

One part did not work, and the paper says so: in a 6,000-patient replication, the new question-choosing rule did not beat the best existing one. The next fix is in the listener itself, with better training data and question wording.

---

## The kiosk (black)

[RENDER: gallery of four, 2 x 2: `01_hero_front`, `06_camera_closeup`, `10_mic_closeup`, `08_speaker_closeup`. Caption: "Renders of the Jasmine kiosk design. Not yet built in a clinic."]

**H2:** Jasmine, our first kiosk, fully designed

Arsalan modelled every part of the first kiosk, named Jasmine, in CAD. A 10.1-inch touchscreen sits at eye height for a seated woman. A camera inside a ring light rides on a pan-tilt head that can point at a face, a hand or a child on a lap. A microphone faces her, and every cable runs down the back of the pole so nothing dangles in view.

Eleven parts are 3D-printed in PETG, about 330 grams in all, chosen over cheaper plastic because the computer runs warm and Kabul summers are hot. The design files, print files and parts list are ready to build.

---

## Status (black)

**H2:** Where the results stand

| Done | Next |
| --- | --- |
| Speech recognition retrained for Pashto and Dari | Tests on recorded speech from Afghan women, with ethics review |
| Engine, 50 conditions, 51 danger rules | Doctor or midwife review of every rule and line of advice |
| On-device AI tested on 50 hand-written patients | Native-speaker review of the Dari and Pashto |
| HEARD research paper written (November 2026) | Supervised pilot, planned for February 2027 |
| Kiosk CAD and parts list | Build the first kiosk ($930) |

Buttons: Fund the first kiosk → /donate.html · See the roadmap → /next-steps.html

---

Next: Her language → /language.html

---

## Stop-slop score

| Directness | Rhythm | Trust | Authenticity | Density | Total |
| --- | --- | --- | --- | --- | --- |
| 9 | 8 | 10 | 8 | 8 | 43/50 |

Revision: first draft opened the speech section with "Here's the challenge:"; cut. Replaced "groundbreaking research" with the measured numbers. Kept the negative result and the circularity note; both raise trust with a technical reader.
