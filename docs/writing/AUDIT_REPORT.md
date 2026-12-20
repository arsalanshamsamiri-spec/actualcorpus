# Writing audit, round C

c-give-opus ran this audit on 20 December 2026, after all three round C page builders had finished (c-how-fable, c-results-fable and c-story-opus). Every page in `src/` was read against `docs/writing/AUDIT_CHECKLIST.md` and against the patterns in `docs/writing/NGO_STUDY.md`. Facts were checked against `docs/writing/copy3/shared.md` and against the project files in `/mnt/project-files/`: the reports, `jetson/README.md` and `heard/HEARD_paper.md`.

Only words were changed: text, alt text, aria-labels and meta tags. No layout, class or markup was touched on another agent's page.

## Summary

- 49 changes on 10 pages. Each one is logged below with its reason.
- **Tense.** This was the biggest theme.
  - `jetson/README.md` marks the Jetson setup as a draft and gives 2 to 5 seconds per answer only as an expected speed.
  - It lists two items as still to do: running Whisper on the Jetson, and recorded native-speaker audio for the questions.
  - Several pages said the software "runs" on the Jetson and that every question "is spoken aloud". Those lines now say "built to run", "estimated" and "will play aloud".
- **Language coverage.** The language page said every question is asked in Dari and Pashto, but its own chart showed 1,289 of 2,208. The text now matches the chart.
- **Unsourced claim.** The results page said "Most published systems..." with no source. It now cites the HEARD paper's review of 60 papers by name.
- **Smaller fixes.**
  - Alt text over 125 characters was shortened on six pages.
  - Slogan-style fragments on how-it-works became full sentences.
  - Credit lines for the Porto Alegre photos now use one format everywhere.

## Changes, page by page

### index.html

| Before | After | Why |
| --- | --- | --- |
| The AI on Jasmine has one job: it words the questions and turns her answers into data. | The AI on Jasmine has one job: it reads her answers and marks each one yes, no or unclear. | Fact consistency: 'one job' was followed by two jobs, and faq.html, about.html and results.html all say the on-device AI only reads answers as yes, no or unclear (copy3/shared.md facts table). |
| Everything below runs on one NVIDIA Jetson Orin Nano with the internet switched off. | Everything below is built to run on one NVIDIA Jetson Orin Nano with the internet switched off. | jetson/README.md marks the Jetson setup DRAFT and lists Whisper on the Jetson as still to do; the tests ran on a PC |
| the computer, a 10-inch touchscreen, | the computer, a 10.1-inch touchscreen, | Matches the parts list and how-it-works (10.1 inch) |
| >Jasmine in three numbers</h2> | >Jasmine at a glance</h2> | The third item is 'No internet', not a number; heading is read by screen readers |
| Too many women are a day's travel from someone who can tell them whether to worry | Too many women live hours from someone who can tell them whether to worry | 'A day's travel' has no source; the paragraph below says 'hours away', so the headline now matches it |

### about.html

| Before | After | Why |
| --- | --- | --- |
| A first answer helps only if nobody mistakes it for the last one. So here are both lists. | A first answer helps only if nobody mistakes it for the last one, so we list both what Jasmine is and what it is not. | Stop-slop: 'So here are' is a throat-clearing opener and a paragraph starting with So. The new line says what the two lists hold. |
| <p>What most women do now. Female doctors are scarce | <p>The usual choice today. Female doctors are scarce | Fact check: 'most women' is a statistic with no source. 'The usual choice' keeps the point without a number we cannot cite. |
| These photographs show real clinics and training schools. Jasmine has not been used in any of them. | These photographs show real clinics and training schools, and Jasmine has not been used in any of them. | Three short sentences in a row read as clipped; join the last two |

### how-it-works.html

| Before | After | Why |
| --- | --- | --- |
| She does not need to read: every question is also spoken aloud. | She does not need to read: each question will also play aloud, recorded by a native speaker. | Spoken questions are listed under 'Still to do' in jetson/README.md, so present tense overclaimed; recorded native speaker is the plan stated there |
| <p>Every question is spoken aloud, so she does not need to read.</p> | <p>Questions will play aloud through it, so she does not need to read.</p> | Same fact check as above: spoken questions are planned, not built |
| <strong>2,208 questions. A 1 to 10 scale for how bad it is.</strong> First it asks | <strong>It draws on 2,208 questions and asks her to rate each symptom from 1 to 10.</strong> First it asks | Two stacked fragments read like slide bullets; one full sentence carries both numbers |
| <strong>51 fixed rules, on every answer.</strong> | <strong>51 fixed rules run on every answer.</strong> | Fragment lacked a verb |
| <strong>Care at home. See a health worker. Go now.</strong> She gets next steps | <strong>Every result is one of three: care at home, see a health worker, or go now.</strong> She gets next steps | Three one-line fragments read as a slogan; the sentence says what they are |
| All three run on the Jetson with the internet switched off. | All three are built to run on the Jetson with the internet switched off. | jetson/README.md marks the Jetson setup DRAFT, gives 2 to 5 s as expected speed and lists Whisper on the Jetson as still to do; tests ran on a PC |
| as yes, no or unclear, in about 2 to 5 seconds. | as yes, no or unclear, in an estimated 2 to 5 seconds on the Jetson. | jetson/README.md marks the Jetson setup DRAFT, gives 2 to 5 s as expected speed and lists Whisper on the Jetson as still to do; tests ran on a PC; matches results.html wording |
| alt="Render of Jasmine's touchscreen seen close, between the microphone and the camera. The screen shows the start screen with one button that says Start now." | alt="Render of Jasmine's touchscreen close up, between the microphone and camera, showing one Start now button." | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |

### results.html

| Before | After | Why |
| --- | --- | --- |
| Every result runs on one small computer. (meta description, og and twitter, 3 places) | All of it is built to run on one small computer. | jetson/README.md marks the Jetson setup DRAFT, gives 2 to 5 s as expected speed and lists Whisper on the Jetson as still to do; tests ran on a PC |
| Most published systems treat what the AI heard as the truth. | Every diagnosis system in the 60 papers we reviewed, AMIE and MediQ included, treats what the AI heard as what she said. | 'Most published systems' was vague; the HEARD paper (heard/HEARD_paper.md, lines 43-44) says every conversational diagnosis system in its 60-paper review, AMIE and MediQ included, treats the parsed answer as the answer |
| Speech recognition, the on-device AI and the engine all run inside the box. | Speech recognition, the on-device AI and the engine are all built to run inside the box. | jetson/README.md marks the Jetson setup DRAFT and lists Whisper on the Jetson as still to do; matches this page's own lead ('built to run') |
| It runs inside the box, at an estimated 2 to 5 seconds per answer on the Jetson. | It is built to run inside the box, at an estimated 2 to 5 seconds per answer on the Jetson. | jetson/README.md marks the Jetson setup DRAFT and lists Whisper on the Jetson as still to do; matches this page's own lead ('built to run') |

### language.html

| Before | After | Why |
| --- | --- | --- |
| 2,208 questions in Dari, Pashto and English. She can tap or speak... (meta description, og and twitter, 3 places) | A health check in Dari, Pashto and English. She can tap or speak... | Contradicted the page's own chart: only 1,289 of 2,208 questions have Dari and Pashto text |
| Every question is asked in Dari, Pashto or English. She can tap or speak, and Dari and Pashto | She picks Dari, Pashto or English, and she can tap or speak. Dari and Pashto | Contradicted the page's own chart: only 1,289 of 2,208 questions have Dari and Pashto text |
| Jasmine asks out loud, shows big buttons, and listens when she answers in her own words. | Jasmine is designed to ask each question out loud, show big buttons, and listen when she answers in her own words. | Spoken questions are still to do in jetson/README.md |
| alt="Three community health workers stand smiling near Guiuan, Philippines. Their white shirts are printed with hygiene messages in the local language." | alt="Three smiling community health workers near Guiuan, Philippines, in shirts printed with hygiene messages." | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |
| alt="A lay midwife, known locally as a dai, demonstrates birthing techniques with a training model in Kandahar province, Afghanistan." | alt="A lay midwife, or dai, demonstrates birthing techniques with a training model in Kandahar province, Afghanistan." | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |
| alt="Screen: voice input in Pashto. A question at the top, and below it a sound wave around a round blue button that stops the recording." | alt="Screen: voice input in Pashto, with the question above a sound wave and a round blue stop button." | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |

### next-steps.html

| Before | After | Why |
| --- | --- | --- |
| All of it runs on one small computer. All of it has been tested on simulated patients. | All of it is built to run on one small computer, and all of it has been tested on simulated patients. | jetson/README.md marks the Jetson setup DRAFT, gives 2 to 5 s as expected speed and lists Whisper on the Jetson as still to do; tests ran on a PC; also joins two sentences that opened the same way |
| Cristine Rochol/PMPA, Attribution</a> | Cristine Rochol/PMPA, free licence</a> | Same credit format as index, about, how-it-works and donate; 'Attribution' alone reads as a missing word |
| Nothing is for sale yet. No clinic has bought or used Jasmine. | Nothing is for sale yet, and no clinic has bought or used Jasmine. | Three short sentences in a row read as clipped; join the last two |
| alt="Render of Jasmine seen from the front left: one closed white box with a touchscreen, a microphone and a camera on flexible necks, and a round speaker grille." | alt="Render of Jasmine from the front left: one white box with a speaker grille, a touchscreen, microphone and camera." | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |
| alt="Isatu Jalloh and Adama Samura, two health workers in green scrubs, take a break at a treatment centre in Makeni, Sierra Leone." | alt="Health workers Isatu Jalloh and Adama Samura, in green scrubs, on a break at a treatment centre in Makeni, Sierra Leone." | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |
| alt="Render of Jasmine opened up: the shell with the screen, microphone and camera raised above the speaker, the computer, the battery pack and the power supply." | alt="Render of Jasmine opened up: the shell raised above the speaker, computer, battery pack and power supply." | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |

### notes.html

| Before | After | Why |
| --- | --- | --- |
| alt="Render of the round speaker grille on the front of the box: black perforated metal with the speaker and its green light ring behind it." | alt="Render of the round black speaker grille on the front of the box, with the speaker and its green light ring behind it." | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |
| alt="Render of the top of Jasmine: the touchscreen in the middle, the microphone on a flexible neck to the left and the camera on a matching neck to the right." | alt="Render of the top of Jasmine: the touchscreen between the microphone on the left and the camera on the right." | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |
| alt="A lay midwife, known locally as a dai, demonstrates birthing techniques with a training model in Kandahar province, Afghanistan." | alt="A lay midwife, or dai, demonstrates birthing techniques with a training model in Kandahar province, Afghanistan." | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |
| alt="Screen: Jasmine asks in Dari how bad the symptom is, from 1 (very little) to 10 (the worst), with ten numbered buttons shaded from green to red, a Not sure button and a button to say the answer aloud." | alt="Screen: the 1 to 10 severity scale in Dari, ten buttons shaded green to red, with Not sure and a voice button." | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |
| alt="Render of Jasmine with its white shell lifted off. Below it: the speaker, the small computer, the battery pack and the power supply, above the black base tray." | alt="Render of Jasmine with its shell lifted off, showing the speaker, computer, battery pack and power supply on the base tray." | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |

### faq.html

| Before | After | Why |
| --- | --- | --- |
| Here are our answers, limits included. | We answer both here, limits included. | Stop-slop: "Here are" is a throat-clearing construction. Fixed in my own page source. |
| Speech recognition, the on-device AI and the diagnosis engine all run on one NVIDIA Jetson Orin Nano inside the box (visible answer and FAQPage JSON-LD) | Speech recognition, the on-device AI and the diagnosis engine are all built to run on one NVIDIA Jetson Orin Nano inside the box | jetson/README.md marks the Jetson setup DRAFT and lists Whisper on the Jetson as still to do |
| Render of Jasmine from the side: the box with its cooling slots, the screen tilted back on its arm, the microphone and camera necks behind each other. | Render of Jasmine from the side: the box with its cooling slots, the screen tilted back, and the microphone and camera. | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |
| Render of Jasmine's touchscreen showing a result: a red box reading 'Go to a health worker or hospital now', with a possible cause and what to do below it. | Render of Jasmine's screen showing a red result, 'Go to a health worker or hospital now', with a possible cause below. | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |
| Render of Jasmine with its white shell lifted off. Below it, in the air: the speaker, the small computer, the battery pack and the power supply, above the black base tray. | Render of Jasmine with its shell lifted off, showing the speaker, computer, battery pack and power supply on the base tray. | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |
| Render of Jasmine's touchscreen asking a yes or no question in Dari, with a green Yes box, a red No box and a grey Not sure box. | Render of Jasmine's screen asking a yes or no question in Dari, with Yes, No and Not sure boxes. | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |

### donate.html

| Before | After | Why |
| --- | --- | --- |
| It reads each question aloud from behind the grille. | It sits behind the grille and will play each question aloud. | Spoken questions are still to do in jetson/README.md |
| Photo: Cristine Rochol / PMPA | Photo: Cristine Rochol/PMPA, free licence | Same credit format as index, about and how-it-works |
| Render of Jasmine from the front: the touchscreen above a white box, the speaker grille centred, the microphone on the left and the camera on the right. | Render of Jasmine from the front: the touchscreen above a white box with a speaker grille, microphone left, camera right. | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |
| Render of Jasmine opened up: the shell with screen, microphone and camera raised above the speaker, computer, battery pack and power supply. | Render of Jasmine opened up: the shell raised above the speaker, computer, battery pack and power supply. | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |
| Render of Jasmine's touchscreen asking 'Is this the worst headache you have ever had?' with a green Yes box, a red No box and a grey Not sure box. | Render of Jasmine's screen asking 'Is this the worst headache you have ever had?' with Yes, No and Not sure boxes. | AUDIT_CHECKLIST 7: alt text is one sentence under 125 characters |

### credits.html

| Before | After | Why |
| --- | --- | --- |
| handled by the on-device AI, 2 to 5 seconds per answer. | handled by the on-device AI, at an estimated 2 to 5 seconds per answer on the Jetson. | jetson/README.md gives 2 to 5 s as expected speed, not measured; matches results.html |

## Final score per page

The scores use the stop-slop rubric: five dimensions, 10 points each, 50 in total. They describe each page after the fixes above. Sentence averages come from `/tmp/c-give/rhythm.py`, which counts every paragraph, list item and caption. Captions and card labels pull the averages down, so body prose on most pages runs 14 to 18 words a sentence. The NGO study puts the best health NGOs at 17 to 22 (`NGO_STUDY.md`, section 3).

| Page | Directness | Rhythm | Trust | Authenticity | Density | Total /50 | Avg words per sentence | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| index.html | 9 | 8 | 9 | 8 | 8 | 42 | 10.6 | Hero and proof strip follow copy3. The test claims now say "built to run on" the Jetson. |
| about.html | 9 | 8 | 9 | 8 | 8 | 42 | 10.0 | Strong is / is not lists. "Many wait days or skip care" is soft and has no source, so it was left soft rather than given a number. |
| how-it-works.html | 9 | 8 | 9 | 8 | 8 | 42 | 11.7 | Step leads are now sentences. Spoken questions are described as planned. |
| results.html | 9 | 8 | 10 | 9 | 8 | 44 | 12.2 | The circularity limit sits in body text, as the checklist requires. The HEARD claim now names the paper's review. |
| language.html | 9 | 8 | 9 | 8 | 8 | 42 | 10.8 | Text and chart now agree on translation coverage (1,289 of 2,208). |
| next-steps.html | 9 | 8 | 9 | 8 | 8 | 42 | 10.8 | Dateless roadmap, with "Nothing is for sale" stated plainly. |
| notes.html | 9 | 8 | 9 | 9 | 8 | 43 | 10.6 | Strongest voice on the site. It admits the NC-DRD failure. |
| faq.html | 9 | 8 | 9 | 8 | 9 | 43 | 12.5 | The 12 answers match the FAQPage JSON-LD word for word (checked again after the fix). |
| donate.html | 9 | 8 | 9 | 8 | 8 | 42 | 11.3 | Every gift maps to a part from the buy sheet. There is no payment page and no platform named. |
| credits.html | 8 | 8 | 10 | 8 | 7 | 41 | 16.5 | Reference page. Rows are dense by design. |
| 404.html | 9 | 8 | 9 | 8 | 8 | 42 | 11.1 | Short and useful, with six onward links. |

## Checks run after the last edit

- Checklist greps from `src/`:
  - No hits for pilot, HCB, Hack Club, fiscal sponsorship, plywood, carpet, kilim or weave. The only "rug" hit is the word "drug" inside a Wikimedia URL on credits.html.
  - No em or en dashes, no exclamation marks, no banned words and no `{{` tokens.
  - No "96% to 22%", and none of deployed, in use in, proven or validated.
  - "pink" and similar colour words: one hit, `css/pages-opus.css:30` (`[data-theme="blush"]`). No page links that stylesheet.
- No "not X, but Y" constructions in body text. No paragraph has more than one -ly adverb.
- Alt text: every render alt starts "Render of" and every kiosk screen alt starts "Screen:". After the cuts above, every alt is under 125 characters.
- Buttons all start with a verb. The exceptions are the "Donate" nav button and the topic pills on the credits page ("Sources", "Photographs", "Software", "Fonts"), which are navigation.
- Playwright pass on all 11 pages at 1440 and 390 px wide, with and without reduced motion:
  - No console errors, no failed requests and no broken images.
  - The only overflow flag is the home page hero film at 390 px. The film stage clips it, and the page's scroll width stays at 390, so nothing scrolls sideways.
- Contact wiring on index, faq, donate and 404, tested with and without an email in `js/config.js`. Every mailto gets the right subject, and every `data-if` block shows and hides correctly.

## Left as written, on purpose

- "Jasmine speaks Dari, Pashto and English" (titles and leads on several pages). Here "speaks" means the language of the screen and its answers. The spoken-question claims were the literal ones, and those were fixed.
- Present-tense design descriptions, such as "Jasmine asks", "the Jetson runs the speech model, the AI and the danger rules" and "the computer that runs every part". These describe the design, and every page also says Jasmine is a prototype, tested on simulated patients only. The claims about where tests ran were the ones that overstated, and those were fixed.
- "Many Afghan women will only see a female health worker" (index, about). It comes from copy3 and has no number in it.

## For the lead and the owner

1. **Some page generators would undo these fixes.**
   - Most changed pages are generated by scripts in `/tmp/` that belong to other agents: `/tmp/cstory/next.py`, `notes.py` and `credits.py`, plus the builders in `/tmp/l3/`, `/tmp/build/`, `/tmp/pages_build/` and `/tmp/cr/`.
   - Re-running any of them rebuilds its page from the old text and drops the edits above.
   - If a page has to be rebuilt, re-apply its rows from the tables above. The rows are also in `/tmp/c-give/audit.jsonl`, and `python3 /tmp/c-give/fix.py page "before" "after" "why"` re-applies one at a time.
   - donate.html and faq.html are safe: their fixes went into `/tmp/c-give/donate.py` and `faq.py`.
2. **Contact email.** `src/js/config.js` has `contactEmail: ""`. Until it is filled in, every give button goes to an on-page contact section, which says the address is coming soon.
3. **The promises to givers on donate.html need the owner's confirmation.** A code comment marks the list: receipts, a note when the first Jasmine is built (with photos), and a note when the reviews are done. Delete any promise the owner will not keep.
4. **Advisor wording.** notes.html says a physician advisor "checked the danger rules and their thresholds", and about.html says the same "during development". The footer and other pages say no doctor or midwife has reviewed the rules and advice. Both come from copy3, and they can be read together (an informal check during development, then a full review to come). Even so, the owner should confirm the advisor's role in their own words.
5. **Spoken questions.** The site now says the questions "will play aloud, recorded by a native speaker", following the plan in `jetson/README.md`. If the recordings already exist, these lines can go back to the present tense.
6. **Orphaned files.** `src/css/donate-fable.css` and `src/css/pages-opus.css` are linked from no page. pages-opus.css contains the only "blush" selector on the site. `docs/DONATIONS.md` still describes HCB.
7. **Photo repeats across pages.** Two are left: afghanistan-dai-teaches-villagers (language and notes) and afghanistan-midwife-teaching-women (index and language).
