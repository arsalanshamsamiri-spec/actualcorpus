/* Corpus Medtech site behaviour. No dependencies.
   1 menu  2 header and page theme follow the section under the bar  3 the weave
   4 switchers (steps, voices)  5 reveals  6 footer year
   Everything on the page reads and works without this file. */
(() => {
  'use strict';
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const header = $('.site-header');

  /* 1. Mobile menu: a disclosure that behaves like a dialog while it is open */
  const toggle = $('.menu-toggle');
  const menu = $('#site-menu');
  if (toggle && menu) {
    const label = $('.menu-toggle__label', toggle);
    const others = $$('main, .site-footer');
    const setOpen = (open, returnFocus = true) => {
      toggle.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Close' : 'Menu';
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.hidden = !open;
      document.body.classList.toggle('menu-open', open);
      others.forEach((el) => { el.inert = open; });
      if (open) {
        const first = $('a', menu);
        if (first) first.focus({ preventScroll: true });
      } else if (returnFocus) {
        toggle.focus({ preventScroll: true });
      }
    };
    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
    toggle.addEventListener('click', () => setOpen(!isOpen()));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen()) setOpen(false);
    });
    /* Keep Tab inside the bar and the open panel */
    menu.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const links = $$('a, button', menu);
      const last = links[links.length - 1];
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); toggle.focus(); }
      if (e.shiftKey && document.activeElement === links[0]) { e.preventDefault(); toggle.focus(); }
    });
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false, false); });
    window.matchMedia('(min-width: 66rem)').addEventListener('change', (e) => { if (e.matches && isOpen()) setOpen(false, false); });
  }

  /* 2. The bar and the page take the theme of the section under the bar */
  const themed = $$('main [data-theme], .site-footer[data-theme]');
  const metaTheme = $('meta[name="theme-color"]:not([media])');
  const barColors = { light: '#fdfcfa', blush: '#fde2e3', dark: '#0c0a08', madder: '#b01e25' };
  let currentTheme = '';
  const applyTheme = (theme) => {
    if (!theme || theme === currentTheme) return;
    currentTheme = theme;
    if (header) header.dataset.theme = theme;
    if (menu) menu.dataset.theme = theme === 'madder' ? 'dark' : theme;
    root.dataset.pageTheme = theme === 'dark' || theme === 'madder' ? 'dark' : 'light';
    if (metaTheme) metaTheme.setAttribute('content', barColors[theme] || barColors.light);
  };
  const readTheme = () => {
    const probe = (header ? header.offsetHeight : 64) + 1;
    let theme = themed.length ? themed[0].dataset.theme : 'light';
    for (const el of themed) {
      const r = el.getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) { theme = el.dataset.theme; break; }
    }
    applyTheme(theme);
  };

  /* 3. The weave: black weft rows cross the cloth as the band travels up the screen */
  const weaves = $$('[data-weave]');
  const readWeave = () => {
    if (reduceMotion.matches) return;
    const vh = window.innerHeight;
    weaves.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) return;
      /* 0 when the band's top meets the bottom of the screen, 1 when its foot reaches 45% up */
      const start = vh;
      const end = vh * 0.55 - r.height;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
      el.style.setProperty('--p', p.toFixed(4));
    });
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; readTheme(); readWeave(); });
  };
  if (themed.length || weaves.length) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    reduceMotion.addEventListener('change', () => {
      if (reduceMotion.matches) weaves.forEach((el) => el.style.removeProperty('--p'));
      else readWeave();
    });
    readTheme();
    readWeave();
  }

  /* 3b. Sideways scrollers (gallery, charts on small screens) take keyboard focus only while they overflow */
  const scrollers = $$('[data-scroll-x]');
  const readScrollers = () => scrollers.forEach((el) => {
    if (el.scrollWidth > el.clientWidth + 1) el.tabIndex = 0;
    else el.removeAttribute('tabindex');
  });
  if (scrollers.length) {
    readScrollers();
    window.addEventListener('resize', readScrollers, { passive: true });
    window.addEventListener('load', readScrollers, { once: true });
  }

  /* 4. Switchers: a group of pressed buttons that shows one panel at a time.
        Without this script every panel is simply visible, one after another. */
  $$('[data-switcher]').forEach((group) => {
    const panels = $$('[data-switch-panel]', group);
    if (panels.length < 2) return;
    let buttons = $$('[data-switch-for]', group).map((head) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = head.className;
      btn.dataset.switchFor = head.dataset.switchFor;
      while (head.firstChild) btn.appendChild(head.firstChild);
      head.replaceWith(btn);
      return btn;
    });
    const tabs = $('[data-switch-tabs]', group);
    if (!buttons.length && tabs) {
      buttons = panels.map((panel) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = tabs.dataset.switchTabs || '';
        btn.dataset.switchFor = panel.id;
        btn.textContent = panel.dataset.switchLabel || panel.id;
        tabs.appendChild(btn);
        return btn;
      });
      tabs.hidden = false;
    }
    if (!buttons.length) return;
    const select = (id) => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.switchFor === id)));
      panels.forEach((p) => { p.hidden = p.id !== id; });
    };
    buttons.forEach((b) => {
      b.setAttribute('aria-controls', b.dataset.switchFor);
      b.addEventListener('click', () => select(b.dataset.switchFor));
    });
    group.classList.add('is-enhanced');
    select(panels[0].id);
  });

  /* 5. Reveals, each once */
  const revealEls = $$('[data-reveal]');
  const wordEls = $$('[data-word-reveal]');
  const splitWords = (el) => {
    const text = el.textContent || '';
    el.textContent = '';
    el.setAttribute('aria-label', text.trim().replace(/\s+/g, ' '));
    let i = 0;
    text.split(/(\s+)/).forEach((part) => {
      if (!part.trim()) { if (part) el.appendChild(document.createTextNode(' ')); return; }
      const word = document.createElement('span');
      word.className = 'word-reveal__word';
      word.setAttribute('aria-hidden', 'true');
      word.style.setProperty('--word-index', i++);
      word.textContent = part;
      el.appendChild(word);
    });
  };
  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    revealEls.concat(wordEls).forEach((el) => el.classList.add('is-ready', 'is-visible'));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -10% 0px' });
    revealEls.forEach((el) => io.observe(el));
    /* Nothing may stay masked if the observer never reports (print preview, odd embeds) */
    window.addEventListener('load', () => setTimeout(() => {
      revealEls.forEach((el) => { if (el.getBoundingClientRect().bottom < 0) el.classList.add('is-visible'); });
    }, 0), { once: true });
    const startWords = () => wordEls.forEach((el) => { splitWords(el); el.classList.add('is-ready'); io.observe(el); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(startWords); else startWords();
  }

  /* 6. Footer year */
  $$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
})();
