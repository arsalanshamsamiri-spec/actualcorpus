/* Corpus Medtech site settings.
   This is the one file to edit when the contact address is ready. */

window.CORPUS_CONFIG = {
  /* The address people should write to. Example: "hello@example.org"
     Leave "" until there is one. Contact and give buttons then lead to /donate.html#contact,
     which says the address is coming soon. */
  contactEmail: ""
};

/* ------------------------------------------------------------------
   Nothing below needs editing. It reads the setting above and updates
   any page that loads this file. Pages work without it: the HTML ships
   in the "no email yet" state.

   Hooks a page can use:
     <a data-contact [data-subject="..."]>  Contact link. When contactEmail is set it becomes a mailto link.
     data-if="email | no-email"             Shown only in that state.
     data-contact-email                     Filled with the contact address (and made a mailto if it is a link).
   ------------------------------------------------------------------ */
(function () {
  'use strict';

  var cfg = window.CORPUS_CONFIG || {};

  function readEmail(value) {
    var v = String(value || '').trim().replace(/^mailto:/i, '');
    if (!v) return '';
    if (/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(v)) return v;
    if (window.console && console.warn) console.warn('[Corpus config] contactEmail does not look like an email address, so it was ignored.');
    return '';
  }

  var email = readEmail(cfg.contactEmail);
  var state = { email: !!email, 'no-email': !email };

  /* Set at once, so a stylesheet can react to the state before the page paints. */
  document.documentElement.setAttribute('data-contact', email ? 'email' : 'none');

  function mailHref(subject) {
    return 'mailto:' + email + (subject ? '?subject=' + encodeURIComponent(subject) : '');
  }

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  function apply() {
    each('[data-if]', function (el) {
      var wanted = el.getAttribute('data-if').split(/\s+/).filter(Boolean);
      el.hidden = !wanted.every(function (token) { return state[token] === true; });
    });

    if (!email) return;
    each('a[data-contact]', function (a) {
      a.href = mailHref(a.getAttribute('data-subject'));
    });
    each('[data-contact-email]', function (el) {
      el.textContent = email;
      if (el.tagName === 'A') el.href = mailHref(el.getAttribute('data-subject'));
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
})();
