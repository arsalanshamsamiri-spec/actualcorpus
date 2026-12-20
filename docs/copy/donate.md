# donate.html: copy deck (new page)

Page job: turn a visitor who believes in the project into a donor in under a minute. Tie every amount to a real part from the $930 budget (hardware/buy_sheet_under_1k.csv). Be plain about how the money is handled and what is not set up yet.

Theme: white hero, turns black at "Where the money goes". Nav "Donate" button shows the current-page state here (`aria-current="page"`).

## Meta (matches shared.md)

- Title: `Donate to Corpus Medtech: fund the first pilot kiosk`
- Description: `$930 builds one offline health check kiosk for Afghan women. See exactly what each gift buys, from a $15 thermometer to the $300 computer.`

## Link tokens used on this page

- `{{HCB_DONATE_URL}}`: the project's HCB donation page once it exists (it will look like `https://hcb.hackclub.com/donations/start/<org-slug>`). Until then, the Donate buttons point to `#how-to-give` on this page, and that section's email link is the live route.
- `{{CONTACT_EMAIL}}`: the founder's email (see shared.md).

Build note: every gift card links to `{{HCB_DONATE_URL}}`. If HCB's donation page accepts a prefilled amount, append it per card; otherwise all cards use the same link. Do not guess the parameter name. External links open in the same tab with a visible "(opens hcb.hackclub.com)" hint in the button's accessible name, for example `aria-label="Donate on HCB, Hack Club's donation platform"`.

---

## 1. Hero (white)

[RENDER: 01_hero_front, the kiosk on a white background. Alt: "3D render of the Corpus kiosk: a touchscreen on a stand with a camera and ring light above it."]

H1: **$930 puts the first kiosk in a clinic**

Subhead: Corpus is an offline health check for Afghan women, in Dari, Pashto and English. The software works. Your gift buys the hardware that lets a doctor, a midwife and native speakers test it before any woman relies on it.

Buttons:
- Primary: `Donate` → {{HCB_DONATE_URL}} (fallback `#how-to-give`)
- Secondary: `Contact us for larger gifts / partnerships` → mailto:{{CONTACT_EMAIL}}?subject=Partnership

Small line under buttons: Donations are handled through HCB, Hack Club's fiscal sponsorship platform. Setup is in progress.

---

## 2. Why give now (white)

H2: **Why your gift matters now**

[PHOTO: Afghan women in a street or market, seen from behind or at a distance, faces not identifiable, dignified. Caption: "Herat." Alt: "Women walking through a market street in Herat." Use only if the licence allows and no one is shown in distress. Fallback: Herat Citadel or Friday Mosque tilework.]

In December 2024, Afghan women were barred from training as nurses and midwives. Many women will only see a female health worker, and there are too few of them. A woman who starts bleeding in pregnancy often has no one to ask whether it is dangerous.

Corpus asks her the questions a careful health worker would, in her own language. Then it tells her one of three things: care at home, see a health worker, or go now. 51 danger rules catch emergencies, and the AI cannot override them.

The software runs today, on a desk. It has been tested on 10,000 simulated patients. What it lacks is a real kiosk that a clinician can test.

Button: `See how it works` → /how-it-works.html

---

## 3. What a gift buys (theme turns black) `id="gifts"`

H2: **What your gift buys**

Intro: Give any amount. These are real parts from the kiosk's $930 budget, at the prices we planned for.

Gift cards (each card: amount, item, one line on why it matters, `Donate` button):

| Amount | Buys | Why it matters |
|---|---|---|
| $15 | A digital thermometer | A measured fever is better evidence than a yes or no answer. |
| $25 | A private headset | She can listen to the questions without others in the room hearing. |
| $40 | An upper-arm blood pressure cuff | A real reading helps catch pre-eclampsia and other danger signs. |
| $80 | Backup battery power (UPS) | Clinic power cuts out. This keeps the kiosk running mid-check. |
| $90 | The 10-inch touchscreen | Big buttons, and right-to-left Dari and Pashto text that reads clearly. |
| $300 | The NVIDIA Jetson Orin Nano | The computer that runs the speech recognition, the on-device AI and every danger rule. |
| $930 | A complete kiosk | Everything above, plus the microphone, camera, stand, setup tools and shipping. |

Highlight the $930 card as the anchor (larger card, solid button `Fund a full kiosk`). The other cards use `Donate $15`, `Donate $25` and so on.

Owner check: the thermometer, cuff and headset are "clinical add-ons" in the budget. The kiosk works without them; the pilot is better with them. Copy above stays accurate either way.

---

## 4. Where the money goes (black)

H2: **Where $930 goes**

[CHART: Donut or stacked bar of the $930 budget. Kiosk $740, setup and clinical tools $110, shipping and spares $80. Inside the $740: NVIDIA Jetson Orin Nano $300, touchscreen $90, speakerphone $80, backup power $80, webcam $60, stand $30, SSD $25, Jetson case $25, ring light $20, display adapter $15, USB stick $10, plug adapter $5. Same data as next-steps.html#cost.]

Body: $740 builds the kiosk. $110 pays for setup and basic clinical tools. $80 covers shipping into Afghanistan, price changes and broken parts.

We cut one item to stay under $1,000: a spare NVIDIA Jetson Orin Nano at $249. It comes next, once the first kiosk proves itself, so a clinic is never left without one.

After the parts are bought, the kiosk costs only electricity to run.

Button: `See the full parts list` → /next-steps.html#cost

---

## 5. How your gift is handled (black) `id="how-to-give"`

H2: **How donations are handled**

Corpus plans to be fiscally sponsored through Hack Club. Donations will go through HCB, Hack Club's fiscal sponsorship platform at [hcb.hackclub.com](https://hcb.hackclub.com/). HCB holds the funds, and spending runs through its accounts.

Setup is in progress. Until the HCB page is live, email us and we will tell you how to give today.

Button: `Email to give before launch` → mailto:{{CONTACT_EMAIL}}?subject=Donation

What we will report back:
- What we bought, with the receipt amounts.
- When the kiosk is built, with photos.
- When the clinical and language reviews are done.

Owner checks for this section:
1. "HCB holds the funds, and spending runs through its accounts" describes how HCB fiscal sponsorship works in general. Keep it once the project's HCB account is open.
2. The three reporting promises above are commitments. Keep only the ones the owner will honour.
3. Make no tax-deductibility claim until HCB confirms it for this project. None appears in this copy.
4. If the HCB organization makes its ledger public, add: "Every transaction is public on our HCB page." with a link. Do not add it before.

---

## 6. Larger gifts and partners (black)

H2: **Funding more than one kiosk?**

Body: Clinics and NGOs buy the kiosk, and women use it free. If you run a clinic, fund health work in Afghanistan or want to sponsor the next kiosks, talk to us directly.

We also need two kinds of help that money cannot buy: an Afghan doctor or midwife to review the medical content, and native Dari and Pashto speakers to review the wording.

Buttons:
- Primary: `Contact us for larger gifts / partnerships` → mailto:{{CONTACT_EMAIL}}?subject=Partnership
- Secondary: `Offer clinical or language review` → mailto:{{CONTACT_EMAIL}}?subject=Review%20help

---

## 7. Final CTA (black)

H2: **Help put the first kiosk in a clinic**

Body: The pilot is planned for a women's room at a clinic in Kabul in February 2027. It needs one kiosk.

Buttons:
- Primary: `Donate` → {{HCB_DONATE_URL}} (fallback `#how-to-give`)
- Secondary: `Read common questions` → /faq.html#donations

Next-page link: `Next: Questions and answers` → /faq.html (arrow drawn in SVG, per shared.md)

---

## Stop-slop score

| Dimension | Score | Note |
|---|---|---|
| Directness | 9 | Amount and item lead every card. |
| Rhythm | 8 | "It needs one kiosk." closes a longer line. |
| Trust | 9 | HCB status, cut item and owner checks stated openly. No tax claim. |
| Authenticity | 8 | Every item and price from the budget sheet. |
| Density | 9 | No filler; each section has a job. |
| **Total** | **43/50** | |
