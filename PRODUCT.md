# Product

<!-- impeccable:product-schema 1 -->

Every fact below is inferred from the rebuild brief, the live site and the project files (December 2026). No interview took place; the owner should correct anything that is wrong.

## Platform

web

## Users

The website serves investors and donors who decide in a few minutes whether Corpus Medtech is real and worth funding. Secondary readers: NGO and clinic staff, and Dari or Pashto speakers who could review the wording. The kiosk itself serves women in Afghanistan who use it in a clinic's private women's room.

## Product Purpose

Corpus Medtech builds an offline women's health check (a triage kiosk) for Afghanistan in Dari, Pashto and English. A woman taps or speaks, and the kiosk tells her to care for a symptom at home, see a health worker, or go now. The site must earn a donation or a conversation about funding the first pilot kiosk.

## Positioning

The whole check runs on one NVIDIA Jetson Orin Nano with no internet, so her answers never leave the room. Fixed danger rules decide emergencies; the on-device AI only words questions and reads answers.

## Operating Context

Static site (HTML, CSS, vanilla JS, no build step) served from `src/` on Vercel. Donations will run through HCB (Hack Club's fiscal sponsorship platform); setup is in progress.

## Capabilities and Constraints

- Real numbers: 3 languages; 50 conditions; 51 danger rules; 2,208 questions; Pashto speech word error rate 96% to 22% after retraining, Dari 55% to 17%; 86.7% top-1 on 10,000 simulated patients; 96% of serious cases got the right urgency; 50 of 50 hand-written test patients; 97 of 97 severity answers. About $930 in parts per kiosk.
- Caveats that stay on the site: translations are drafts pending native-speaker review; a doctor or midwife will review the rules and advice before any real use; all testing so far used simulated patients; the kiosk is not deployed anywhere.
- Never invent numbers, partners, pilots, testimonials, team members, awards or prices.
- Open decisions for the owner: contact email, HCB donation URL, pilot date wording, whether advisors are named.

## Brand Commitments

Name: Corpus Medtech (Corpus after first mention). Founder: Arsalan Amiri. Voice: plain, confident, specific; no em dashes; sentence case. The page background starts white and turns black further down (owner's instruction).

## Evidence on Hand

CAD renders of the kiosk (`src/assets/renders/`), five real app screenshots, charts built from project data (`src/assets/charts/`), licensed photographs of Afghanistan with credits (`src/assets/photos/credits.json`). No founder photo, no testimonials, no partner logos, no deployment photos.

## Product Principles

1. Honesty builds trust: state what is tested, on whom, and what review comes next.
2. Her privacy and her language come first.
3. Rules decide emergencies; the AI never does.
4. Show the real thing: renders, screens, numbers.

## Accessibility & Inclusion

WCAG AA contrast, keyboard navigation, reduced-motion support. Dari and Pashto samples carry `lang` and `dir="rtl"`. Imagery of Afghan women stays respectful: no identifiable people in distress.
