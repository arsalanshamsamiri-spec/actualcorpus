/* Corpus Medtech site settings.
   This is the one file to edit when the donation page or the contact address is ready.
   Step-by-step instructions: docs/DONATIONS.md in the repository. */

window.CORPUS_CONFIG = {
  /* The address people should write to. Example: "hello@example.org"
     Leave "" until there is one. Pages then show a short note instead of an email button. */
  contactEmail: "",

  /* The project's HCB donation link. Example: "https://hcb.hackclub.com/donations/start/your-org"
     Leave "" until the HCB organization is open. Donate buttons then lead to "How donations are handled". */
  hcbDonateUrl: "",

  /* true: a gift button such as "Donate $40" opens HCB with $40 filled in.
     false: every button opens the plain donation page. */
  hcbPrefillAmount: true,

  /* true: also show HCB's donation form inside the donate page, under "How donations are handled". */
  hcbEmbed: false
};

/* ------------------------------------------------------------------
   Nothing below needs editing. It reads the settings above and updates
   any page that loads this file. Pages work without it: the HTML ships
   in the "donations open soon, no email yet" state.

   Hooks a page can use:
     <a data-donate [data-amount="40"]>   Donate link. When hcbDonateUrl is set it opens HCB in a new tab.
     <a data-contact [data-subject="…"]>  Contact link. When contactEmail is set it becomes a mailto link.
     data-if="hcb | no-hcb | email | no-email | prefill"   Shown only in that state. List several to require all.
     data-contact-email                   Filled with the contact address.
     data-hcb-status                      The "setup is in progress" line. Reworded once donations are open.
     data-hcb-embed                       Empty container for HCB's embedded donation form.
   ------------------------------------------------------------------ */
(function () {
  'use strict';

  var cfg = window.CORPUS_CONFIG || {};
  var HCB_HOST = 'hcb.hackclub.com';
  var warn = function (msg) { if (window.console && console.warn) console.warn('[Corpus config] ' + msg); };

  function readEmail(value) {
    var v = String(value || '').trim().replace(/^mailto:/i, '');
    if (!v) return '';
    if (/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(v)) return v;
    warn('contactEmail does not look like an email address, so it was ignored.');
    return '';
  }

  function readDonateUrl(value) {
    var v = String(value || '').trim();
    if (!v) return null;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(v)) v = 'https://' + v;
    var url;
    try { url = new URL(v); } catch (e) { warn('hcbDonateUrl is not a valid link, so it was ignored.'); return null; }
    if (url.protocol !== 'https:') { warn('hcbDonateUrl must start with https://, so it was ignored.'); return null; }
    if (url.hostname === HCB_HOST && /^\/(users|login|my)(\/|$)/.test(url.pathname)) {
      warn('hcbDonateUrl points at the HCB sign-in pages, not a donation page, so it was ignored. It should look like https://' + HCB_HOST + '/donations/start/your-org');
      return null;
    }
    if (url.hostname !== HCB_HOST || !/^\/donations\/start\/[^/]+\/?$/.test(url.pathname)) {
      warn('hcbDonateUrl is in use, but it does not look like https://' + HCB_HOST + '/donations/start/your-org. Amounts will not be filled in.');
    }
    return url;
  }

  var email = readEmail(cfg.contactEmail);
  var donateUrl = readDonateUrl(cfg.hcbDonateUrl);
  var isHcbForm = !!donateUrl && donateUrl.hostname === HCB_HOST && /^\/donations\/start\/[^/]+\/?$/.test(donateUrl.pathname);
  var prefill = isHcbForm && cfg.hcbPrefillAmount !== false;

  /* HCB reads ?amount= in cents and accepts 100 to 99,999,999 (hackclub/hcb, donation_page_setup.rb). */
  function donateHref(dollars) {
    var url = new URL(donateUrl.href);
    var amount = Number(dollars);
    if (prefill && isFinite(amount) && amount >= 1 && amount <= 999999) {
      url.searchParams.set('amount', String(Math.round(amount * 100)));
    }
    return url.href;
  }

  function mailHref(subject) {
    return 'mailto:' + email + (subject ? '?subject=' + encodeURIComponent(subject) : '');
  }

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  var state = { hcb: !!donateUrl, 'no-hcb': !donateUrl, email: !!email, 'no-email': !email, prefill: prefill };

  /* Set at once, before the page paints, so a stylesheet can hide the "open soon" text without a flash. */
  var root = document.documentElement;
  root.setAttribute('data-donations', donateUrl ? 'open' : 'soon');
  root.setAttribute('data-contact', email ? 'email' : 'none');

  function apply() {
    each('[data-if]', function (el) {
      var wanted = el.getAttribute('data-if').split(/\s+/).filter(Boolean);
      el.hidden = !wanted.every(function (token) { return state[token] === true; });
    });

    if (donateUrl) {
      var host = donateUrl.hostname;
      each('a[data-donate]', function (a) {
        a.href = donateHref(a.getAttribute('data-amount'));
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.removeAttribute('aria-current');
        var use = a.querySelector('use');
        if (use) use.setAttribute('href', '#i-out');
        if (!a.querySelector('[data-new-tab-hint]')) {
          var hint = document.createElement('span');
          hint.className = 'sr-only';
          hint.setAttribute('data-new-tab-hint', '');
          hint.textContent = ' (opens ' + host + ' in a new tab)';
          a.appendChild(hint);
        }
      });
      each('[data-hcb-status]', function (el) {
        el.textContent = 'Donations are handled through HCB, Hack Club\u2019s fiscal sponsorship platform.';
      });
      if (cfg.hcbEmbed === true && isHcbForm) {
        each('[data-hcb-embed]', function (box) {
          if (box.querySelector('iframe')) return;
          var frame = document.createElement('iframe');
          frame.src = donateUrl.href;
          frame.name = 'donateFrame';
          frame.title = 'Donate to Corpus Medtech on HCB';
          frame.loading = 'lazy';
          frame.setAttribute('allowfullscreen', '');
          box.appendChild(frame);
          box.hidden = false;
        });
      }
    }

    if (email) {
      each('a[data-contact]', function (a) {
        a.href = mailHref(a.getAttribute('data-subject'));
      });
      each('[data-contact-email]', function (el) {
        el.textContent = email;
        if (el.tagName === 'A') el.href = mailHref(el.getAttribute('data-subject'));
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();

  /* Smooth in-page jumps start with the visitor's first click, tap or key press. Until then
     the browser's own jump applies, so arriving from another page at /donate.html#contact
     lands on the section at once. The stylesheet does the rest. */
  function glide() { root.setAttribute('data-glide', ''); }
  window.addEventListener('pointerdown', glide, { capture: true, once: true, passive: true });
  window.addEventListener('keydown', glide, { capture: true, once: true, passive: true });
})();
