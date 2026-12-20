# Corpus Medtech website rebuild: shared brief for every agent

## Who and what
Corpus Medtech is a student-built, offline women's health check (triage kiosk) for Afghanistan, in Dari, Pashto and English. It runs on an NVIDIA Jetson Orin Nano with no internet. The student behind it is Arsalan Amiri (he/him). The site must be ready to share with **investors and donors** this week.

Live site: https://corpus-medtech.vercel.app/ . Its exact source is in the git repo at `/home/user/actualcorpus/src/` (static HTML/CSS/JS, no build step, served from `src/` as the web root). Work in that folder. Do NOT run git commit/push; the lead (me) commits.

## The owner's request, verbatim
> first, i want you to pull as many images as possible. this should be of afghanistan and stuff, and put it where they. make sense. second, you have all of our data, make a bunch of graphs and stuff. third, fix alll the writing. vary long and puncy sentences. i am trying to do the least amout of work to start sharing with investors. make sure all the clicks work. a bunch of the buttons are not functional. add a dontation page. also, make the first backround color white, then black. right now it starts on black and then goes to white. for the donation page, i am probably going to use this https://hcb.hackclub.com/users/auth?require_reload=true so prep it for that. remember, you have the renders, so you can fill up a lot of the site rgith now. make sure everyting works. make it perfect!!! lots of images, professional, ready to get funded from investors. use THESE SKILLS. READ THEM COMPLETELY, TWICE. ... USE ONE OF THE FABLE AGENTS TO MAKE NEW, BETTER, RENDERS.
> MAKE SURE THE AGENTS READ THE SKILL COMPLETELY

## Skills: mandatory reading BEFORE any work
Skill root: `/root/.claude/skills/synced/912f3cfc-6898-4942-a5f4-8b0785e9cf9a_96090708-791f-4151-9faf-ab12f80e3dd9/`
(six bundles: skills-main-design-1, -design-2, -design-3, -hyperframes, -stageshow, -stageshow-examples. Each sub-skill's instructions are in `SUBSKILL.md`; where a file says SKILL.md, read SUBSKILL.md.)

1. **Core set: every agent reads these completely, twice** (read once, then read again before you start building):
   - the six bundle index files `skills-main-*/SKILL.md`
   - `skills-main-design-1/impeccable/SUBSKILL.md` and `skills-main-design-1/impeccable/reference/craft-floor.md`
   - `skills-main-design-2/frontend-design/SUBSKILL.md`
   - `skills-main-design-2/landing-page/SUBSKILL.md`
   - `skills-main-design-2/stop-slop/SUBSKILL.md`
2. **Your shard: read every file listed in your shard file completely** (`/tmp/brief/shard_N.txt`, N given in your prompt). Together the 8 shards cover every .md/.txt file in all six skills, so between all agents the skills are read completely. Read your shard in full even where it is not about your task.
3. **Your task skills:** read in full (twice) the sub-skills named in your task below, including any reference files they tell you to load for this kind of work.
In your final report, list the files you read.

## Hard rules
- Facts: use only facts from the project files and the current site. Never invent numbers, partners, pilots, testimonials, team members, awards or prices. Project files: `/mnt/project-files/` (a network mount: always use a trailing slash on its path, never search the whole folder recursively, read-only for you; copy what you need).
- Key real numbers already public on the site: 3 languages; 50 conditions; 51 danger rules; 2,208 questions; Pashto Whisper word error rate 96% -> 22% after retraining; Dari 55% -> 17%; engine top-1 86.7% on 10,000 simulated patients; 96% of serious cases got the right urgency; 50/50 hand-written test patients; 97/97 severity answers. Runs on NVIDIA Jetson Orin Nano, offline. Translations are drafts pending native-speaker review; a doctor or midwife will review rules before any real use. Keep these caveats: honesty builds investor trust.
- Images: only properly licensed images (Wikimedia Commons with CC0/CC BY/CC BY-SA/public domain, Unsplash, Pexels). Record source URL, author, license for every photo in `src/assets/photos/credits.json`, and the site shows a Credits section. No images implying the device is deployed somewhere it is not. Respectful imagery of Afghan women (no pity-porn, no identifiable vulnerable people in distress).
- Copy style: plain, confident, investor-ready. Vary long sentences with short punchy ones. Follow stop-slop (no em dashes, no "not X but Y", no filler adverbs).
- Page background: the site must START WHITE (first screen white/light) and turn BLACK further down (the reverse of the current site).
- Every link and button must work. No dead `#` links, no placeholder boxes like "Image: the kiosk" left anywhere.
- Static HTML/CSS/vanilla JS only (no framework, no build step). Fast: compress images (WebP or JPEG, max ~2400px wide, hero < 400KB, others < 200KB), `loading="lazy"` below the fold, width/height attributes.
- Accessible: alt text, focus states, keyboard nav, reduced-motion support, AA contrast.
- Leave a short report as your final message: what you made, file paths, anything unfinished.

## Round 2 notes (read these too)
- Round 1 is done. Read `/home/user/actualcorpus/DESIGN.md` and `src/_template.html` completely before building; reuse the design system's classes. The homepage `src/index.html` is the reference for quality and style.
- Assets ready: renders `src/assets/renders/renders.json` (use these, NOT the stand-ins in src/assets/img/; use the `-alpha` variants or blend modes so no white/black rectangle shows on the off-white/near-black page), photos `src/assets/photos/credits.json` (40 Afghanistan photos + 6 kiosk app screenshots, each with alt, theme, suggested_use and credit_line), charts `src/assets/charts/charts.json` (10 charts, light + dark versions, use source_public for captions; markup pattern in charts/preview.html; charts.css), copy deck `/tmp/brief/copy/*.md` (one file per page + shared.md; follow it, fill gaps in the same voice).
- Accuracy fixes that apply everywhere: the Pashto "96% to 22%" compares two test sets. Say: "Pashto word errors fell from 96% to 42% on the same test set, and to 22% on recordings it never trained on." Dari: 55% to 17% (same test set) is fine. Translations: Dari and Pashto text exists for 1,289 of the 2,208 questions so far (drafts awaiting native-speaker review); don't claim all 2,208 are translated.
- CSS ownership: do NOT edit `src/css/site.css` (shared). Put page-specific styles in your own file `src/css/<your-agent-name>.css` and link it only from your pages. Do not edit pages owned by another agent.
- Config: contact email and the HCB donation link are not known yet. Create/keep ONE config: `src/js/config.js` (owned by the donate agent) exporting `window.CORPUS_CONFIG = { contactEmail: "", hcbDonateUrl: "" }`. Contact buttons point to `/donate.html#contact` (a working section with a contact block) and donate buttons to `/donate.html`; the donate page's JS upgrades its buttons to the HCB URL when it is set. No dead links anywhere.
- Every photo used must appear on `/credits.html` (the credits agent fills the Photographs band from credits.json).
- Verify your pages with Playwright (server: `cd /home/user/actualcorpus/src && python3 -m http.server <port>`; pick a port from your agent's range: home-opus 8801, pages-opus 8802, donate-fable 8803) at 1440 and 390 widths, look at the screenshots, click every link and button, fix, re-check. Stop your server when done.
