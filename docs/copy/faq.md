# faq.html: copy deck

Page job: answer the questions an investor, donor or clinician asks before they commit. Short answers first, detail second. Build as `<details>`/`<summary>` (native, keyboard-accessible, no JS needed). Every question gets an `id` so other pages can deep-link (for example `/faq.html#regulation`).

Theme: white hero, turns black at the "Money and cost" group.

## Meta (matches shared.md)

- Title: `Questions about Corpus Medtech: safety, cost, privacy`
- Description: `Answers for investors and donors: who checks the medical content, why it runs offline, what a kiosk costs, and what your money pays for.`

---

## 1. Hero (white)

H1: **Questions we get asked**

Subhead: Investors ask about safety and cost. Clinicians ask who checks the medicine. Here are the answers, with the limits stated plainly.

[PHOTO: Afghan landscape, wide and calm (for example the Bamyan valley or Panjshir river). Caption names the place. Alt: "The Bamyan valley in central Afghanistan."]

---

## 2. Safety (white)

H2: **Safety**

### Q: Does the AI decide whether something is an emergency? `id="emergencies"`

No. 51 danger rules, written in plain code, catch emergencies. The AI cannot override them.

The on-device AI has one narrow job. It reads answers a woman gives in her own words and marks each one yes, no or unclear. The danger rules and the diagnosis engine make every medical call from there. The advice she gets comes from a fixed library: no medicine names, no doses, and nothing that is unsafe in pregnancy or while breastfeeding.

### Q: Is it a replacement for a doctor? `id="doctor"`

No. The health check tells a woman one of three things: she can care at home, she should see a health worker, or she should go now. Its job is to get her to the right level of care sooner.

When the engine is not confident, it says so. If it has not reached 90% certainty after 25 questions, it tells her it is not sure and that she should see a health worker.

### Q: Who reviews the medical content? `id="review"`

A physician advisor has already checked the danger rules and their thresholds. That is a start, and it is not enough on its own.

Before any woman uses the kiosk, an Afghan doctor or midwife will review every danger rule and every piece of advice. Native Dari and Pashto speakers will review the wording, which is a draft today. Both reviews come before the pilot.

Button: `Offer clinical review` → mailto:{{CONTACT_EMAIL}}?subject=Clinical%20review

### Q: Has a regulator approved it? `id="regulation"`

No. Corpus is a research prototype, and we do not claim any regulatory approval. Every result on this site comes from simulated patients and public speech datasets. No real patient has used it.

Four steps come before patient use. A clinician signs off on the rules and advice. Native speakers review the language. Any testing with recorded speech goes through ethics (IRB) review. Then a supervised pilot runs in a clinic, with nurses and medical staff on hand.

### Q: How accurate is it? `id="accuracy"`

On 10,000 simulated patients, the engine ranked the right condition first 86.7% of the time. It sent 96% of serious cases to the right level of urgency. It got all 50 of 50 hand-written test patients right and read 97 of 97 severity answers correctly.

One limit matters. The same person wrote the rules, the test patients and the simulator's tables, so these numbers show the system follows its own design. Clinical review and real patients are how we find out whether the design is right.

Button: `See the full results` → /results.html

---

## 3. Privacy and design (white)

H2: **Privacy and design**

### Q: What happens to a woman's answers? `id="privacy"`

They stay on the kiosk. Finished checks are saved without names, and nothing is sent anywhere.

### Q: Why does it work offline? `id="offline"`

Two reasons. The kiosk works the same whether or not the clinic has internet, and a woman's answers never leave the room.

Speech recognition (Whisper), the on-device AI and the diagnosis engine all run on one NVIDIA Jetson Orin Nano. The kiosk needs electricity and nothing else. A backup battery (UPS) keeps it running through power cuts.

### Q: Which languages does it speak? `id="languages"`

Dari, Pashto and English. A woman can tap large buttons, type or speak. Speech recognition was retrained for Pashto and Dari: Pashto word error fell from 96% to 22%, and Dari from 55% to 17%.

Button: `Hear how it listens` → /language.html

---

## 4. Why this problem (white)

H2: **Why women, and why Afghanistan**

[PHOTO: Kabul street or market, wide, people small in frame and not identifiable. Caption: "Kabul." Alt: "A busy street in Kabul seen from above."]

### Q: Why women's health first? `id="women"`

Many women in Afghanistan will only see a female health worker, and there are too few of them. In December 2024, women were barred from training as nurses and midwives, so the gap will grow.

The 50 conditions in the health check are women's health problems. Ten are serious, including possible ectopic pregnancy, bleeding in later pregnancy, pre-eclampsia and heavy bleeding after childbirth. For those, waiting can be deadly.

### Q: Why Afghanistan? `id="afghanistan"`

The need is sharp and specific. A woman who starts bleeding in pregnancy often has no one to ask whether it is dangerous. The trip to a doctor can take a day and may need a male relative.

Dari and Pashto are also poorly served by speech technology. Stock Whisper had a 96% word error rate on Pashto. Building for Afghanistan meant fixing that first.

### Q: Where will it be tested first? `id="pilot"`

In a women's private room at a health facility in Kabul. The supervised pilot is planned for February 2027, with nurses and medical staff overseeing it.

Owner check: matches the "planned for February 2027" decision in shared.md. Change the date here if the owner confirms December 2026 instead.

---

## 5. Money and cost (theme turns black)

H2: **Money and cost**

### Q: How much does one kiosk cost? `id="cost"`

About $930 in parts. $740 is the kiosk itself: the NVIDIA Jetson Orin Nano, a touchscreen, a speakerphone, a webcam, backup power, a stand and a case. $110 covers setup and basic clinical tools: a blood pressure cuff, a thermometer and a headset. $80 covers shipping and spare parts.

After that, it runs on electricity.

Button: `See the full parts list` → /next-steps.html#cost

### Q: What does my money buy? `id="money"`

The first complete kiosk for the pilot. Today the software runs on a desk. The hardware turns it into something an Afghan clinician and native speakers can review and test before it reaches a patient.

Gifts are tied to real parts. $40 buys the blood pressure cuff. $300 buys the NVIDIA Jetson Orin Nano that runs everything.

Button: `See what a gift buys` → /donate.html#gifts

### Q: How will Corpus pay for itself? `id="model"`

Clinics and NGOs buy the kiosk. Women use it free. Donors and grants fund the first kiosks. A yearly support plan for clinics could come later.

The pilot sets the pace. These are targets, and real clinic results will decide how fast more kiosks follow.

Button: `See the roadmap` → /next-steps.html

### Q: How are donations handled? `id="donations"`

Corpus plans to take donations through HCB, Hack Club's fiscal sponsorship platform (hcb.hackclub.com). Setup is in progress. Until it is live, write to us and we will tell you how to give.

Button: `Go to the donate page` → /donate.html

Owner check: no tax-deductibility claim is made anywhere. Add one only if HCB confirms it for this project.

---

## 6. Closing CTA (black)

H2: **Still have a question?**

Body: Write to the founder. He answers every email himself.

Owner check: keep "He answers every email himself" only if true. Otherwise cut the sentence.

Buttons:
- Primary: `Email the founder` → mailto:{{CONTACT_EMAIL}}?subject=Question%20about%20Corpus
- Secondary: `Donate to the pilot` → /donate.html

Next-page link: `Next: About the project` → /about.html (arrow drawn in SVG, per shared.md)

---

## Stop-slop score

| Dimension | Score | Note |
|---|---|---|
| Directness | 9 | Every answer opens with yes, no or the number. |
| Rhythm | 8 | Short verdicts followed by one longer explaining sentence. |
| Trust | 9 | Regulation, circularity and draft-language limits stated without hedging. |
| Authenticity | 8 | Answers use the project's own facts and wording. |
| Density | 9 | No filler questions. |
| **Total** | **43/50** | |
