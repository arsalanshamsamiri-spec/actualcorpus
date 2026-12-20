# Give (donate.html), round 3

Page job: turn a visitor who believes in the project into a giver in under a minute. Tie every amount to a real part from the $930 budget (`hardware/buy_sheet_under_1k.csv`). Gifts are arranged by contacting us. Name no platform: no HCB, no Hack Club, no fiscal sponsor, no payment processor. Make no tax-deductibility claim. Meta: see `shared.md`. White throughout. The nav "Donate" button shows `aria-current="page"` here.

Link rule for this page: every give button opens `mailto:{{CONTACT_EMAIL}}` with a subject that names the gift. Until the owner supplies the address, every give button jumps to `#contact` on this page instead, so no button is dead.

---

## Hero

[RENDER: the closed Jasmine box, front three-quarter view, on white. Alt: "Render of Jasmine: a closed box with a speaker grille, and a touchscreen, camera and microphone on arms."]

**H1:** About $930 builds the first Jasmine

**Lead:** Jasmine is a private health check for women that speaks Dari, Pashto and English and needs no internet. The software works. Your gift buys the hardware, so a doctor, a midwife and native speakers can test it before any woman relies on it.

Buttons:
- Primary: **Contact us to give** → mailto:{{CONTACT_EMAIL}}?subject=Gift (fallback `#contact`)
- Secondary: **See what each gift buys** → `#gifts`

---

## Why give now

**H2:** Why your gift matters now

In 2023, a woman died from pregnancy or childbirth almost every two minutes, and WHO says most of those deaths could have been prevented. Where female health workers are scarce, a woman who starts bleeding in pregnancy often has no one to ask whether it is dangerous. In Afghanistan, since December 2024, women cannot even train to become one.

Jasmine asks her the questions a careful health worker would, in her own language. Then it tells her one of three things: care at home, see a health worker, or go now. 51 danger rules catch emergencies, and the AI cannot override them.

The software runs today, tested on 10,000 simulated patients. What it lacks is a real unit that a clinician can test.

[PHOTO: a midwife or community health worker with a mother and newborn, any region, consented agency photo. Caption names place and who.]

Button: See how it works → /how-it-works.html

---

## What a gift buys · anchor `#gifts`

**H2:** What your gift buys

Intro: Give any amount. These are real parts from the $930 budget, at the prices we planned for.

Gift cards (amount, item, one line, button). Button label on each: **Give $15**, **Give $25** and so on, each opening `mailto:{{CONTACT_EMAIL}}?subject=Gift%3A%20%2415%20thermometer` (subject names amount and item).

| Amount | Buys | Why it matters |
| --- | --- | --- |
| $15 | A digital thermometer | A measured fever is better evidence than a yes or no answer. |
| $25 | A private headset | She can hear the questions without anyone else in the room hearing them. |
| $40 | An upper-arm blood pressure cuff | A real reading helps catch pre-eclampsia and other danger signs. |
| $80 | Battery backup (UPS) | When clinic power cuts out, the health check keeps running. |
| $90 | The 10-inch touchscreen | Big buttons, and Dari and Pashto text that reads right to left. |
| $300 | The NVIDIA Jetson Orin Nano | The computer that runs speech recognition, the on-device AI and every danger rule. |
| $930 | A complete Jasmine | Everything above, plus the speaker, microphone, camera, enclosure, setup and shipping. |

Highlight the $930 card as the anchor: larger card, solid button **Fund a full Jasmine**.

---

## Where the money goes

**H2:** Where $930 goes

[CHART: stacked bar of the $930. Kiosk $740 · Setup and clinical tools $110 · Spares and shipping $80. Inside the $740, sorted: Jetson $300, touchscreen $90, speakerphone $80, battery backup $80, camera $60, mounts $30, SSD $25, enclosure $25, ring light $20, display cable $15, USB stick $10, plug adapter $5. Same data as `/next-steps.html#cost`.]

$740 builds the kiosk. $110 pays for setup and basic clinical tools. $80 covers shipping, price changes and broken parts.

One item was cut to stay under $1,000: a spare Jetson at $249. It comes next, so a clinic is never left without a working unit. After the parts are bought, Jasmine costs only electricity to run.

Button: See the full parts list → /next-steps.html#cost

---

## How to give · anchor `#contact`

**H2:** How to give

Contact us and tell us what you would like to fund. We will reply with how to send the gift and what it will pay for.

Button: **Contact us to give** → mailto:{{CONTACT_EMAIL}}?subject=Gift

Under the button, while no email exists: show the address in plain text once the owner supplies it. Until then, the line reads: "Email address coming soon." (Builder: never ship a button that goes nowhere. If the address is still missing at launch, hide the give buttons and show this line.)

What we will report back to givers (owner: keep only the promises you will honour):
- What we bought, with receipt amounts.
- When the first Jasmine is built, with photos.
- When the medical and language reviews are done.

---

## Larger gifts and partners

**H2:** Funding more than one?

Clinics and NGOs buy Jasmine, and women use it free. If you run a clinic, fund women's health or want to sponsor the next units, talk to us directly.

We also need help that money cannot buy: a doctor or midwife to review the medical content, and native Dari and Pashto speakers to review the wording.

Buttons:
- Primary: **Contact us about a partnership** → mailto:{{CONTACT_EMAIL}}?subject=Partnership
- Secondary: **Offer clinical or language review** → mailto:{{CONTACT_EMAIL}}?subject=Review%20help

---

## Final call

**H2:** Help build the first Jasmine

One unit, about $930 in parts, is what stands between working software and a device a clinician can test.

Buttons: Contact us to give → mailto:{{CONTACT_EMAIL}}?subject=Gift · Read common questions → /faq.html#give

Next: Questions and answers → /faq.html

## Removed from round 2

Every HCB and Hack Club line and link; "Donate on HCB"; "fiscally sponsored"; the `{{HCB_DONATE_URL}}` token; "The pilot is planned for a women's room at a clinic in Kabul in February 2027"; "shipping into Afghanistan" (now "shipping").

## Stop-slop score

| Directness | Rhythm | Trust | Authenticity | Density | Total |
| --- | --- | --- | --- | --- | --- |
| 9 | 8 | 9 | 8 | 9 | 43/50 |
