# Results (results.html), round 3

Meta: see `shared.md`. White throughout. This is the data page: charts carry it, prose stays short. Every chart caption names the test and the source.

---

## Hero

**H1:** What Jasmine can do today

**Lead:** Every result here was measured on one NVIDIA Jetson Orin Nano with the internet off, using public speech datasets or simulated patients. Real patients come only after clinical review.

Stat row, three tiles (the same three proof points as the home page):
- **86.7%** right condition named first, 10,000 simulated patients
- **7 to 25 W** NVIDIA's rated power range for the Jetson Orin Nano
- **No internet** needed for any of it

---

## The engine · anchor `#engine`

**H2:** A diagnosis engine for 50 conditions

The engine is a probability model in plain code. After each answer it updates how likely each of the 50 conditions is and chooses the next question. On 10,000 simulated patients it named the right condition first 86.7% of the time, and sent 96% of serious cases to the right level of urgency.

[CHART: two horizontal meters. "Right condition named first: 86.7%". "Serious cases at the right urgency: 96%". Caption: "10,000 simulated patients. Corpus Medtech engine tests."]

[CHART: 50 conditions as a block grid: 40 home care (grey), 10 serious (red: 4 emergency, 3 urgent, 3 clinic). Ring of 51 small ticks around it labelled "danger rules, checked on every answer".]

**Limit (show as a visible note, same size as body text):** One person wrote the rules, the conditions and the simulated patients. These numbers show the engine does what it was designed to do. They do not show it is clinically right. That needs test cases written by doctors, which is the next step.

---

## Speech · anchor `#speech`

**H2:** Teaching speech recognition Pashto

Off the shelf, OpenAI's Whisper got 96% of Pashto words wrong, far too many to use. Arsalan retrained the small Whisper model on about 100,000 Pashto clips from Mozilla Common Voice, on one home PC, at about four hours per run. On the same public test set, FLEURS, Pashto word errors fell from 96% to 42%. On Pashto recordings the model had never heard, from Common Voice, it got 22% wrong. Dari errors fell from 55% to 17%.

[CHART: grouped bars, word error rate, y-axis 0 to 100%, "lower is better".
- Pashto, FLEURS: stock 96.3%, retrained 42.4%
- Pashto, unseen Common Voice recordings: retrained 22.2%
- Dari, FLEURS: stock 54.7%, retrained 16.6%
Labels show rounded numbers. Caption: "Word error rate on public test sets. Google FLEURS; Mozilla Common Voice held-out clips."]

42% is still a lot of wrong words. That is why the AI never decides what is wrong with her, and why the next section exists.

---

## On-device AI · anchor `#ai`

**H2:** An AI that reads her own words

A woman may not answer yes or no. She may say her heart is on fire, or that she is fine, thank God. A small language model, Qwen3-4B fine-tuned for this job and run through llama.cpp, reads each answer as yes, no or unclear. It runs inside the box and takes about 2 to 5 seconds per answer.

It handled all 50 hand-written test patients correctly, and read 97 of 97 severity answers, number words in Dari and Pashto included.

[CHART: two dot grids. 50 of 50 filled, "hand-written test patients handled correctly". 97 of 97 filled, "severity answers read correctly".]

---

## HEARD research · anchor `#heard`

**H2:** Measuring when Jasmine mishears

Speech recognition still makes mistakes, and so does the AI that reads the answers. On figurative Pashto, the listener heard about one in five answers that meant "no" as "yes". Most published systems treat what the AI heard as the truth. Arsalan's research project, HEARD (Hearing-Error-Aware Robust Decisions for Spoken Triage), treats it as a noisy signal with measured error rates.

He measured those errors on 4,782 real Dari, Pashto and English answer sentences, then built them into the engine and the way it chooses questions. On simulated Pashto patients, missed serious cases fell from 12.5% to 0.5%, and the right first diagnosis rose from 76.6% to 89.4%, with no bigger model.

[CHART: before and after bars, "missed serious cases, Pashto, lower is better". Sentence listener 12.5% to 0.5%. Qwen listener 9.3% to 0.7%. Second chart: right first diagnosis 76.6% to 89.4%. Caption: "Simulated patients. HEARD research paper, November 2026."]

One part did not work, and the paper says so. In a 6,000-patient replication, a second method, NC-DRD, did not beat the best existing rule. The next fix is in the listener itself: better training data and better question wording.

---

## The kiosk

[RENDER gallery, 2 x 2, all on white: closed box front; breakaway view; speaker grille close-up; camera arm close-up. Caption: "Renders of the Jasmine design. The first unit has not been built yet."]

**H2:** Jasmine, designed down to the last part

Every part of Jasmine is modelled in CAD. One closed box holds the computer, speaker, battery backup and cables. The 10.1-inch touchscreen sits at eye height for a seated woman, and the camera and microphone each reach toward her on their own arm. The speaker sits behind a grille on the front face. No wire shows.

---

## Where things stand

**H2:** Done, and next

| Done | Next |
| --- | --- |
| Speech recognition retrained for Pashto and Dari | Tests on recorded speech from Afghan women, after ethics review |
| Engine with 50 conditions and 51 danger rules | A doctor or midwife reviews every rule and line of advice |
| On-device AI tested on 50 hand-written patients | Native speakers review the Dari and Pashto |
| HEARD research paper (November 2026) | Test cases written by doctors |
| Kiosk design and parts list | Build the first Jasmine (about $930) |

Buttons: Give to Corpus → /donate.html · See the roadmap → /next-steps.html

---

Next: Language → /language.html

## Removed from round 2

"Pashto 96% to 22%" from the round 2 deck (it mixed two test sets; the live site already fixed this, and copy3 keeps the fix); "Supervised pilot, planned for February 2027"; pole and printed-bracket description of the old design.

## Stop-slop score

| Directness | Rhythm | Trust | Authenticity | Density | Total |
| --- | --- | --- | --- | --- | --- |
| 9 | 8 | 10 | 8 | 9 | 44/50 |
