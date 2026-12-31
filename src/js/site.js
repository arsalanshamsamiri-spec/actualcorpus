/* Corpus Medtech: shared behaviour for every page. No dependencies, no build step.
   Every feature is optional: pages read and work with this file missing.

   Hooks
     [data-nav-toggle] + #site-menu   mobile menu
     [data-film]                      hero film (loads the video, pause control, chapters)
     [data-photo-band]                moving strip of photos
     [data-reveal]                    fade up once when scrolled into view (--i sets the order)
     [data-grow]                      chart bars grow once when scrolled into view
     [data-words]                     staggered word reveal for one headline
*/
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var reduced = function () { return !!(reduceQuery && reduceQuery.matches); };
  var finePointer = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)').matches : true;
  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); };

  /* Header hairline once the page has scrolled ----------------------------- */
  var header = $('.site-header');
  if (header) {
    var setScrolled = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    setScrolled();
    window.addEventListener('scroll', setScrolled, { passive: true });
  }

  /* Mobile menu ------------------------------------------------------------ */
  var toggle = $('[data-nav-toggle]');
  var menu = $('#site-menu');
  if (toggle && menu) {
    var label = $('[data-nav-label]', toggle);
    var behind = $$('main, .site-footer');
    var setMenu = function (open, returnFocus) {
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      if (label) label.textContent = open ? 'Close menu' : 'Menu';
      doc.body.classList.toggle('is-menu-open', open);
      behind.forEach(function (el) { if (open) el.setAttribute('inert', ''); else el.removeAttribute('inert'); });
      if (open) { var first = $('a', menu); if (first) first.focus({ preventScroll: true }); }
      else if (returnFocus) toggle.focus({ preventScroll: true });
    };
    toggle.addEventListener('click', function () { setMenu(menu.hidden, true); });
    doc.addEventListener('keydown', function (e) {
      if (menu.hidden) return;
      if (e.key === 'Escape') { setMenu(false, true); return; }
      if (e.key !== 'Tab') return;
      /* Keep focus inside the header and the open menu. */
      var items = $$('a[href], button:not([disabled])', header).concat($$('a[href], button:not([disabled])', menu))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false, false); });
    if (window.matchMedia) {
      var wide = window.matchMedia('(min-width: 68rem)');
      var onWide = function () { if (wide.matches && !menu.hidden) setMenu(false, false); };
      if (wide.addEventListener) wide.addEventListener('change', onWide); else if (wide.addListener) wide.addListener(onWide);
    }
  }

  /* Scroll reveals --------------------------------------------------------- */
  $$('[data-words]').forEach(function (el) {
    /* Split a plain-text headline into words. The full text stays readable to assistive tech. */
    if (el.children.length) return;
    var text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.textContent = '';
    text.split(/\s+/).forEach(function (word, i, all) {
      var span = doc.createElement('span');
      span.className = 'w';
      span.setAttribute('aria-hidden', 'true');
      span.style.setProperty('--i', i);
      span.textContent = word;
      el.appendChild(span);
      if (i < all.length - 1) el.appendChild(doc.createTextNode(' '));
    });
  });

  var revealEls = $$('[data-reveal], [data-grow], [data-words]');
  if (revealEls.length) {
    if (!('IntersectionObserver' in window) || reduced()) {
      revealEls.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var revealIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          revealIO.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealEls.forEach(function (el) { revealIO.observe(el); });
      /* Safety net: never leave content hidden if the observer does not fire. */
      window.addEventListener('load', function () {
        setTimeout(function () {
          revealEls.forEach(function (el) {
            var r = el.getBoundingClientRect();
            if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-in');
          });
        }, 1200);
      });
    }
  }

  /* Hero device fade-in ------------------------------------------------------ */
  $$('.hero-device').forEach(function (h) {
    var img = $('img', h);
    var go = function () { requestAnimationFrame(function () { h.classList.add('is-in'); }); };
    if (img && !img.complete) { img.addEventListener('load', go); img.addEventListener('error', go); } else go();
  });

  /* Story: switch the sticky view to the step in the middle of the screen ---- */
  $$('[data-story]').forEach(function (story) {
    var steps = $$('[data-story-step]', story);
    var imgs = $$('.story__img', story);
    var current = 0;
    var show = function (n) {
      if (n < 0 || n === current) return;
      current = n;
      steps.forEach(function (s, i) { s.classList.toggle('is-on', i === n); });
      imgs.forEach(function (im, i) { im.classList.toggle('is-on', i === n); });
    };
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) show(steps.indexOf(e.target)); });
    }, { rootMargin: '-48% 0px -48% 0px' });
    steps.forEach(function (s) { io.observe(s); });
  });

  /* Hero film -------------------------------------------------------------- */
  $$('[data-film]').forEach(function (film) {
    var video = $('video', film);
    if (!video) return;
    var toggleBtn = $('[data-film-toggle]', film);
    var toggleText = toggleBtn ? $('.visually-hidden', toggleBtn) : null;
    var chapters = $$('[data-film-chapter]', film);
    var caption = $('[data-film-caption]', film);
    var starts = chapters.map(function (c) { return parseFloat(c.getAttribute('data-film-chapter')) || 0; });
    var total = parseFloat(film.getAttribute('data-film-length')) || 12.5;
    var loaded = false, userPaused = false, inView = true, raf = 0, activeIndex = -1;

    var conn = navigator.connection || {};
    var small = window.innerWidth < 768 || conn.saveData === true;

    function load() {
      if (loaded) return;
      loaded = true;
      var suffix = small ? '-sm' : '';
      [['webm', 'video/webm'], ['mp4', 'video/mp4']].forEach(function (pair) {
        var src = video.getAttribute('data-' + pair[0] + suffix) || video.getAttribute('data-' + pair[0]);
        if (!src) return;
        var s = doc.createElement('source');
        s.src = src; s.type = pair[1];
        video.appendChild(s);
      });
      video.load();
    }
    function play() {
      load();
      var p = video.play();
      if (p && p.catch) p.catch(function () { setState(false); });
    }
    function setState(playing) {
      film.classList.toggle('is-playing', playing);
      if (playing) film.classList.add('has-started');
      if (toggleBtn) toggleBtn.setAttribute('aria-label', playing ? 'Pause the film' : 'Play the film');
      if (toggleText) toggleText.textContent = playing ? 'Pause the film' : 'Play the film';
      cancelAnimationFrame(raf);
      if (playing) tick(); else paint();
    }
    function paint() {
      var t = video.currentTime || 0;
      var idx = 0;
      chapters.forEach(function (c, i) {
        var from = starts[i], to = i + 1 < starts.length ? starts[i + 1] : total;
        var p = Math.max(0, Math.min(1, (t - from) / (to - from)));
        var bar = $('i', c);
        if (bar) bar.style.setProperty('--p', p.toFixed(3));
        if (t >= from) idx = i;
      });
      if (idx !== activeIndex) {
        activeIndex = idx;
        chapters.forEach(function (c, i) {
          c.classList.toggle('is-active', i === idx);
          if (i === idx) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current');
        });
        if (caption && chapters[idx]) caption.textContent = chapters[idx].getAttribute('data-caption') || '';
      }
    }
    function tick() { paint(); raf = requestAnimationFrame(tick); }

    video.addEventListener('playing', function () { setState(true); });
    video.addEventListener('pause', function () { setState(false); });
    video.addEventListener('seeked', paint);

    if (toggleBtn) toggleBtn.addEventListener('click', function () {
      if (video.paused) { userPaused = false; play(); }
      else { userPaused = true; video.pause(); }
    });
    chapters.forEach(function (c, i) {
      c.addEventListener('click', function () {
        load();
        var seek = function () { try { video.currentTime = starts[i] + 0.05; } catch (e) {} film.classList.add('has-started'); paint(); };
        if (video.readyState >= 1) seek(); else video.addEventListener('loadedmetadata', seek, { once: true });
        /* Choosing a part is a request to watch it, except under reduced motion, where it only shows that frame. */
        userPaused = false; play();
      });
    });

    paint();
    /* The films always play on their own (owner's call); the Pause button stops them. */
    if (true) {
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          inView = entries[0].isIntersecting;
          if (inView && !userPaused) play();
          else if (!inView && !video.paused) video.pause();
        }, { threshold: 0.15 }).observe(film);
      } else { play(); }
      doc.addEventListener('visibilitychange', function () {
        if (doc.hidden) { if (!video.paused) video.pause(); }
        else if (inView && !userPaused) play();
      });
    }
  });

  /* Photo band ------------------------------------------------------------- */
  $$('[data-photo-band]').forEach(function (band) {
    var track = $('.photo-band__track', band);
    var btn = $('[data-band-toggle]', band);
    if (!track || reduced() || !finePointer) return;   /* touch and reduced motion keep the swipeable row */
    var items = $$('.photo-band__item', track);
    if (items.length < 3) return;
    var speed = parseFloat(band.getAttribute('data-speed')) || 34;   /* px per second */

    items.forEach(function (item) {
      var clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      $$('a', clone).forEach(function (a) { a.setAttribute('tabindex', '-1'); });
      $$('img', clone).forEach(function (img) { img.setAttribute('alt', ''); });
      track.appendChild(clone);
    });
    function measure() {
      var firstClone = track.children[items.length];
      var shift = firstClone.offsetLeft - items[0].offsetLeft;
      band.style.setProperty('--band-shift', shift + 'px');
      band.style.setProperty('--band-time', (shift / speed).toFixed(1) + 's');
    }
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
    band.classList.add('is-running');

    var userPaused = false, hover = false, focus = false, offscreen = false;
    var label = btn ? $('[data-band-label]', btn) : null;
    function sync() {
      band.classList.toggle('is-paused', userPaused || hover || focus || offscreen);
      if (btn) btn.setAttribute('aria-pressed', String(userPaused));
      if (label) label.textContent = userPaused ? 'Play photos' : 'Pause photos';
    }
    track.addEventListener('mouseenter', function () { hover = true; sync(); });
    track.addEventListener('mouseleave', function () { hover = false; sync(); });
    track.addEventListener('focusin', function () { focus = true; sync(); });
    track.addEventListener('focusout', function () { focus = false; sync(); });
    if (btn) btn.addEventListener('click', function () { userPaused = !userPaused; sync(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { offscreen = !entries[0].isIntersecting; sync(); }).observe(band);
    }
    sync();
  });
})();
