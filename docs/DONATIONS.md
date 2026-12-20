# Turning on donations

The donate page is built and live in a "donations open soon" state. Two settings switch it on. Both live in one file: `src/js/config.js`.

```js
window.CORPUS_CONFIG = {
  contactEmail: "",
  hcbDonateUrl: "",
  hcbPrefillAmount: true,
  hcbEmbed: false
};
```

You never need to edit a page. Change a value, commit, push, and Vercel redeploys.

## Step 1. Set the contact address (one minute, do it today)

Put the address you want donors and partners to write to between the quotes:

```js
contactEmail: "you@yourdomain.org",
```

What changes on the site:

| Place | Before | After |
| --- | --- | --- |
| Donate page, "How donations are handled" | "A contact address will be listed here" note | "Email to give before launch" button |
| Donate page, "Funding more than one kiosk?" | "A contact address is on its way" note | "Contact us about larger gifts" and "Offer clinical or language review" buttons, plus the address in text |
| FAQ page, bottom band | Short note with a Donate button | "Email the founder" button |
| FAQ page, review answer | "Offer clinical review" leads to the donate page's contact section | The same link opens an email |

Each button opens the visitor's mail app with a subject line filled in (Donation, Partnership, Review help, Clinical review, Question about Corpus), so you can tell the messages apart.

A typo such as a missing `@` is ignored and the site stays in the "no address yet" state. It never shows a broken link.

## Step 2. Open the HCB organization

HCB is Hack Club's fiscal sponsorship platform. The project runs under Hack Club's nonprofit, HCB holds the money, and you spend it through HCB.

1. Go to <https://hackclub.com/fiscal-sponsorship/> and apply. Hack Club reviews applications, so this step takes as long as their review takes.
2. Once approved, sign in at <https://hcb.hackclub.com/>. The link you shared earlier, `https://hcb.hackclub.com/users/auth?require_reload=true`, is this sign-in page. It is for you. It is not a page donors can use.
3. Open your organization and go to **Donations**. Turn donations on if HCB asks.
4. Copy the public donation link from the share options on that page. It has this shape:

   ```
   https://hcb.hackclub.com/donations/start/your-org-slug
   ```

   `your-org-slug` is the short name HCB gave the organization. It is the same word that appears in the address bar when you view the organization.

## Step 3. Paste the link into config.js

```js
hcbDonateUrl: "https://hcb.hackclub.com/donations/start/your-org-slug",
```

Commit and push. What changes on the site:

- Every **Donate** button on the donate page (header, hero, gift tiers, the red band at the bottom) opens your HCB page in a new tab.
- The gift tier buttons open HCB with the amount already filled in. "Donate $40" opens the form at $40.00. "Fund a full kiosk" opens it at $930.00.
- "Donations open soon" becomes "Donations are open" with a "Donate on HCB" button.
- "Corpus plans to be fiscally sponsored" becomes "Corpus is fiscally sponsored".
- The "Setup is in progress" lines become "Donations are handled through HCB, Hack Club's fiscal sponsorship platform."
- The status table shows Donation platform: Open.

Safety checks built into the file:

- Only an `https://` link is accepted.
- If you paste the sign-in link (`/users/auth`) by mistake, the site ignores it and stays in the "open soon" state. Open the browser console and you will see a note that says why.
- A link pasted without `https://` in front still works.

### Test it once

After the deploy, open `/donate.html`, press **Donate $15**, and check that HCB opens in a new tab with $15.00 in the amount box. Then press the plain **Donate** button and check that the form opens with no amount.

If the amount does not appear, set `hcbPrefillAmount: false`. Every button then opens the plain donation page, and the "amount filled in" wording on the page hides itself.

### How the amount prefill works

The site adds `?amount=` to the link, in cents. `$40` becomes `?amount=4000`.

HCB's help pages do not document this. It comes from HCB's open source code (`hackclub/hcb` on GitHub: `app/controllers/concerns/donation_page_setup.rb` and the request tests in `spec/requests/donations_spec.rb`), which accepts an `amount` in cents on the donation start page, along with `message`, `monthly` and a few others. HCB could change it without notice, which is why the on/off switch exists. If HCB ever drops the parameter, the form simply opens without an amount.

## Optional. Show the HCB form inside the donate page

```js
hcbEmbed: true,
```

This places HCB's donation form in the "How donations are handled" section, under the "Donate on HCB" button. The buttons keep working either way. It uses the same embed HCB offers on your organization's Donations page:

```html
<iframe src="https://hcb.hackclub.com/donations/start/your-org-slug" style="border:none;" name="donateFrame" scrolling="yes" height="512px" width="512px" allowfullscreen></iframe>
```

Leave it `false` unless you want it. A new tab on HCB's own domain reads as more trustworthy to a first-time donor than a card form inside another site, and it is one less thing to break.

## Decisions only you can make

**The HCB fee.** Hack Club's fiscal sponsorship page lists a flat 7% fee on money raised (checked 20 December 2026). The gift tiers on the donate page match the parts list exactly: $15 thermometer, $300 computer, $930 full kiosk. After a 7% fee, $930 raised leaves about $865 for parts. Raising $1,000 leaves $930. The page makes no "every dollar goes to parts" claim, so nothing on it is false today. Once HCB confirms your fee, consider adding one sentence to "How donations are handled", for example: "HCB keeps 7% of each gift to cover card processing, accounting and legal work." Donors who look for this kind of line trust the page more when they find it.

**Tax deductibility.** The site says "Not claimed" and "We will not call a gift tax-deductible unless HCB confirms it for this project." Keep it that way until HCB tells you in writing what donors may be told. Then change the wording in `src/donate.html` (search for "Tax deductibility") and in the `donations` answer in `src/faq.html`.

**The reporting promises.** The donate page says you will report back on three things: the parts you bought with receipt amounts, the finished kiosk with photos, and the clinical and language reviews when each one is done. Those are commitments to donors. Remove any you do not intend to keep. HCB organizations can make their ledger public, which would cover the first one. If you turn that on, link to it.

**Other pages.** The Donate buttons on the other pages link to `/donate.html`, so they need no change. The footer line "Setup is in progress" on other pages is plain text. To make it update itself, add `data-hcb-status` to that element and load `/js/config.js` on the page. Otherwise edit the sentence by hand when donations open.

## Reference: the hooks config.js understands

Any page that loads `<script src="/js/config.js"></script>` can use these. Pages work without JavaScript too: the HTML ships in the "open soon, no address yet" state.

| Attribute | Goes on | What it does |
| --- | --- | --- |
| `data-donate` | a link | Opens the HCB page in a new tab when `hcbDonateUrl` is set. Until then the link keeps its own `href` (`#how-to-give` on the donate page). |
| `data-amount="40"` | a `data-donate` link | Dollar amount to fill in on HCB. |
| `data-contact` | a link | Becomes a `mailto:` link when `contactEmail` is set. |
| `data-subject="Partnership"` | a `data-contact` link | Subject line for the email. |
| `data-contact-email` | a link or span | Filled with the address. |
| `data-if="hcb"` | any element | Shown only when donations are open. Other values: `no-hcb`, `email`, `no-email`, `prefill`. List several, separated by spaces, to require all of them. Elements for a state that is off by default also carry the `hidden` attribute. |
| `data-hcb-status` | a text element | The "setup is in progress" sentence. Reworded once donations are open. |
| `data-hcb-embed` | an empty `div` | Receives HCB's form when `hcbEmbed` is `true`. |

The script also sets `data-donations="open"` or `"soon"` and `data-contact="email"` or `"none"` on the `<html>` element, for styling.

## Files

- `src/js/config.js`: the settings and the script that applies them.
- `src/donate.html`: the donation page.
- `src/faq.html`: the questions page. Its `donations` answer and bottom band react to the same settings.
- `src/css/donate-fable.css`: styles for the donate, FAQ and not-found pages.
