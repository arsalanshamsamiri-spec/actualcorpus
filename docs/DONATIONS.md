# Donations

As of December 2026 the site names no donation platform. Every "Support Jasmine" and gift button leads to the contact section on `/donate.html#contact`.

When a contact address exists, set it in `src/js/config.js`:

```js
window.CORPUS_CONFIG = { contactEmail: "you@example.org" };
```

The contact buttons then open an email with the right subject line (Donation, Partnership, Clinical review, Language review).

If you later set up a donation platform (for example HCB, Hack Club's fiscal sponsorship platform: donor pages look like `https://hcb.hackclub.com/donations/start/<org>`; it keeps a flat 7%), add the link to the donate page's buttons and say so on the page.
