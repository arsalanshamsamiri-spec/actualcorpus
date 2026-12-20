/* Jasmine screen showcase: the live kiosk screens in a device frame, advancing on their own.
   Needs ui3-screens.css, showcase.css and ui3-screens.js (window.UI3) loaded first.

   Markup:  <div class="ui3-showcase" data-ui3-showcase data-ui3-lang="fa">
              <img src="…/screens/start-1280.webp" width="1280" height="800" alt="…">   (shown until the script runs)
            </div>
   Options (data attributes, or the second argument of UI3Showcase.mount):
     data-ui3-lang="fa|ps|en"       language of the screens (default fa)
     data-ui3-langs="fa,ps,en"      languages offered in the switch; "" hides it (default all three)
     data-ui3-hold="3200"           milliseconds each screen rests before its touch
     data-ui3-label="…"             accessible name of the whole component

   Behaviour: advances by itself; pauses while the mouse is over it, while keyboard focus is inside it,
   while it is off screen and when the reader presses Pause. With prefers-reduced-motion it never moves:
   it shows settled screens and the reader steps through them with the buttons. */
(function (root) {
  'use strict';

  var NAMES = { fa: 'Dari', ps: 'Pashto', en: 'English' };
  var DRAFT = 'The Dari and Pashto wording is a draft. A clinician and native speakers have not reviewed it yet.';
  var uid = 0;

  function h(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  function mount(host, opts) {
    var UI3 = root.UI3;
    if (!UI3 || !host || host.__ui3) return host && host.__ui3;
    opts = opts || {};
    var d = host.dataset || {};
    var FLOW = UI3.FLOW, N = FLOW.length;
    var lang = opts.lang || d.ui3Lang || 'fa';
    var langsRaw = opts.langs != null ? opts.langs : (d.ui3Langs != null ? d.ui3Langs : 'fa,ps,en');
    var langs = (Array.isArray(langsRaw) ? langsRaw : String(langsRaw).split(',')).map(function (s) { return String(s).trim(); }).filter(function (s) { return NAMES[s]; });
    if (!NAMES[lang]) lang = 'fa';
    var hold = Math.max(0, +(opts.hold != null ? opts.hold : (d.ui3Hold != null ? d.ui3Hold : 3200)) || 0);
    var label = opts.label || d.ui3Label || 'A visit to Jasmine, screen by screen';
    var id = 'ui3-sc-' + (++uid);

    /* ---- build ---- */
    var fallback = [].slice.call(host.childNodes);
    var wrap = h('div', 'ui3-sc');
    wrap.setAttribute('role', 'group'); wrap.setAttribute('aria-roledescription', 'carousel'); wrap.setAttribute('aria-label', label);
    wrap.setAttribute('dir', 'ltr');

    var view = h('div', 'ui3-sc-view');
    var device = h('div', 'ui3-sc-device');
    var screen = h('div', 'ui3-sc-screen'); screen.setAttribute('role', 'img');
    var stage = h('div', 'ui3-sc-stage'); stage.setAttribute('aria-hidden', 'true');
    var poster = h('div', 'ui3-sc-poster');
    fallback.forEach(function (n) { poster.appendChild(n); });
    screen.appendChild(stage); screen.appendChild(poster); device.appendChild(screen); view.appendChild(device);
    var note = h('p', 'ui3-sc-note'); note.textContent = DRAFT; view.appendChild(note);

    var side = h('div', 'ui3-sc-side');
    var list = h('ol', 'ui3-sc-steps');
    var items = FLOW.map(function (f, i) {
      var li = h('li', 'ui3-sc-step');
      var b = h('button', 'ui3-sc-tab',
        '<span class="ui3-sc-track" aria-hidden="true"><i></i></span>' +
        '<span class="ui3-sc-num" aria-hidden="true">' + (i + 1) + '</span>' +
        '<span class="ui3-sc-title">' + esc(f.title) + '</span>' +
        '<span class="ui3-sc-sr">, screen ' + (i + 1) + ' of ' + N + '</span>');
      b.type = 'button';
      var cap = h('p', 'ui3-sc-cap', '<strong class="ui3-sc-cap-title">' + esc(f.title) + '</strong><span class="ui3-sc-cap-text">' + esc(f.caption) + '</span><span class="ui3-sc-gloss"></span>');
      cap.id = id + '-cap-' + i;
      li.appendChild(b); li.appendChild(cap); list.appendChild(li);
      b.addEventListener('click', function () { go(i, true); });
      return { li: li, btn: b, cap: cap, fill: b.querySelector('i'), gloss: cap.querySelector('.ui3-sc-gloss') };
    });
    side.appendChild(list);

    var ctrl = h('div', 'ui3-sc-ctrl');
    var nav = h('div', 'ui3-sc-nav');
    function navBtn(icon, name) {
      var b = h('button', 'ui3-sc-btn', UI3.icon(icon, 2)); b.type = 'button'; b.setAttribute('aria-label', name); nav.appendChild(b); return b;
    }
    var prevB = navBtn('chevron-left', 'Previous screen');
    var playB = navBtn('pause', 'Pause the walkthrough');
    var nextB = navBtn('chevron-right', 'Next screen');
    ctrl.appendChild(nav);
    var langBtns = {};
    if (langs.length > 1) {
      var seg = h('div', 'ui3-sc-lang'); seg.setAttribute('role', 'group'); seg.setAttribute('aria-label', 'Language of the screens');
      langs.forEach(function (l) {
        var b = h('button', 'ui3-sc-seg'); b.type = 'button'; b.textContent = NAMES[l];
        b.addEventListener('click', function () { setLang(l); });
        seg.appendChild(b); langBtns[l] = b;
      });
      ctrl.appendChild(seg);
    }
    side.appendChild(ctrl);

    var live = h('p', 'ui3-sc-sr'); live.setAttribute('aria-live', 'polite'); live.setAttribute('aria-atomic', 'true');
    wrap.appendChild(side); wrap.appendChild(view); wrap.appendChild(live);
    host.appendChild(wrap);
    host.classList.add('ui3-showcase');

    /* ---- state ---- */
    var mq = root.matchMedia ? root.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
    var still = !!mq.matches;           // reduced motion: never moves by itself
    var userPaused = false, hover = false, kbFocus = false, visible = true, ready = false;
    var tl = null, T = 0, cur = -1, last = null, raf = 0, drawnRest = -1;

    function build() {
      stage.textContent = '';
      tl = UI3.timeline(stage, lang, { hold: hold });
      drawnRest = -1;
      items.forEach(function (it, i) {
        var g = FLOW[i].gloss && FLOW[i].gloss[lang];
        it.gloss.textContent = g || ''; it.gloss.hidden = !g;
      });
      Object.keys(langBtns).forEach(function (l) { langBtns[l].setAttribute('aria-pressed', l === lang ? 'true' : 'false'); });
      note.hidden = lang === 'en';
      measure();
    }
    function indexAt(t) { for (var i = N - 1; i > 0; i--) if (t >= tl.scenes[i].t0) return i; return 0; }
    function hasRest(s) { return s.restTo > s.restFrom; }
    function resting(s, local) { return !hasRest(s) || (local >= s.restFrom && local <= s.restTo); }
    /* a settled moment of screen i: nothing mid-flight, the voice screen with its words in */
    function settled(i) {
      var s = tl.scenes[i];
      if (!hasRest(s)) return s.t0 + Math.min(s.poster, s.dur - 1);
      return s.t0 + (s.id === 'voice' ? Math.max(s.restFrom, Math.min(2300, s.restTo - 30)) : s.restFrom);
    }
    function running() { return ready && !still && !userPaused && !hover && !kbFocus && visible && !document.hidden; }

    function setStep(i) {
      cur = i;
      items.forEach(function (it, j) {
        it.li.classList.toggle('is-on', j === i); it.li.classList.toggle('is-done', j < i);
        if (j === i) it.btn.setAttribute('aria-current', 'step'); else it.btn.removeAttribute('aria-current');
        if (j !== i) it.fill.style.transform = '';
      });
      screen.setAttribute('aria-label', 'Jasmine screen ' + (i + 1) + ' of ' + N + ': ' + FLOW[i].title + '. ' + FLOW[i].caption);
      try { host.dispatchEvent(new CustomEvent('ui3:step', { detail: { index: i, id: FLOW[i].id, lang: lang } })); } catch (e) {}
    }
    function draw() {
      var i = indexAt(T), s = tl.scenes[i], local = T - s.t0;
      var rest = hasRest(s) && local >= s.restFrom && local <= s.restTo && s.id !== 'voice';
      if (!(rest && drawnRest === i)) tl.seek(T);       // a resting screen is drawn once, not sixty times a second
      drawnRest = rest ? i : -1;
      if (i !== cur) setStep(i);
      items[i].fill.style.transform = 'scaleX(' + (still ? 1 : Math.round(Math.min(1, local / s.len) * 1000) / 1000) + ')';
    }
    function tick(now) {
      raf = 0;
      var dt = last === null ? 0 : Math.min(now - last, 100); last = now;
      var s = tl.scenes[indexAt(T)], run = running();
      /* a pause lands on a settled frame: a screen caught mid-change finishes arriving first */
      if (run || (!still && !resting(s, T - s.t0))) { T = (T + dt) % tl.total; draw(); raf = root.requestAnimationFrame(tick); }
      else last = null;
    }
    function wake() { if (!raf && ready) { last = null; raf = root.requestAnimationFrame(tick); } }

    function announce() {
      var f = FLOW[cur], g = f.gloss && f.gloss[lang];
      live.textContent = 'Screen ' + (cur + 1) + ' of ' + N + ': ' + f.title + '. ' + f.caption + (g ? ' ' + g : '');
    }
    function go(i, byUser) {
      i = ((i % N) + N) % N;
      T = running() ? tl.scenes[i].t0 : settled(i);
      drawnRest = -1; draw();
      if (byUser) announce();
      wake();
    }
    function setPaused(p) {
      userPaused = !!p;
      playB.innerHTML = UI3.icon(userPaused ? 'play' : 'pause', 2);
      playB.setAttribute('aria-label', userPaused ? 'Play the walkthrough' : 'Pause the walkthrough');
      host.classList.toggle('is-paused', userPaused);
      wake();
    }
    function setLang(l) {
      if (!NAMES[l] || l === lang) return;
      var i = cur < 0 ? 0 : cur, s = tl.scenes[i], local = T - s.t0, wasRest = resting(s, local);
      lang = l; build();
      T = wasRest ? Math.min(tl.scenes[i].t0 + local, tl.scenes[i].t0 + tl.scenes[i].restTo) : settled(i);
      cur = -1; draw(); wake();
      live.textContent = 'Screens now in ' + NAMES[l] + '.';
    }
    function setStill(v) {
      still = !!v;
      host.classList.toggle('is-still', still);
      playB.hidden = still;
      if (ready) { if (still) { T = settled(cur < 0 ? 0 : cur); drawnRest = -1; draw(); } wake(); }
    }

    /* ---- wiring ---- */
    prevB.addEventListener('click', function () { go(cur - 1, true); });
    nextB.addEventListener('click', function () { go(cur + 1, true); });
    playB.addEventListener('click', function () { setPaused(!userPaused); });
    host.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { hover = true; } });
    host.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { hover = false; wake(); } });
    host.addEventListener('focusin', function () { var kb = false; try { kb = !!host.querySelector(':focus-visible'); } catch (e) { kb = true; } kbFocus = kb; });
    host.addEventListener('focusout', function (e) { if (!host.contains(e.relatedTarget)) { kbFocus = false; wake(); } });
    function onVis() { wake(); }
    document.addEventListener('visibilitychange', onVis);
    var io = null, ro = null;
    if (root.IntersectionObserver) {
      io = new root.IntersectionObserver(function (en) { visible = en[en.length - 1].isIntersecting; wake(); }, { threshold: 0.2 });
      io.observe(screen);
    }
    /* every caption gets the height of the tallest one, so the controls never move as the steps change */
    function measure() {
      host.classList.add('is-measuring');
      var m = 0, all = langs.indexOf(lang) < 0 ? langs.concat(lang) : langs;
      items.forEach(function (it, i) {                      // across every offered language, so the switch does not move either
        var was = it.gloss.textContent, wasHidden = it.gloss.hidden;
        all.forEach(function (l) {
          var g = FLOW[i].gloss && FLOW[i].gloss[l];
          it.gloss.textContent = g || ''; it.gloss.hidden = !g;
          m = Math.max(m, it.cap.offsetHeight);
        });
        it.gloss.textContent = was; it.gloss.hidden = wasHidden;
      });
      host.classList.remove('is-measuring');
      if (m) host.style.setProperty('--ui3-sc-cap-h', m + 'px');
    }
    function fit() { var w = screen.clientWidth; if (w) stage.style.transform = 'scale(' + (w / 1280) + ')'; measure(); }
    if (root.ResizeObserver) { ro = new root.ResizeObserver(fit); ro.observe(screen); } else root.addEventListener('resize', fit);
    function onMq(e) { setStill(e.matches); }
    if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq);

    /* ---- start once the type is in, so the first live frame matches the poster ---- */
    build(); fit(); setStill(still);
    function start() {
      if (ready) return;
      ready = true;
      T = still ? settled(0) : 0; draw();
      host.classList.add('is-ready'); measure();
      if (poster.parentNode) poster.parentNode.removeChild(poster);
      wake();
    }
    var fonts = document.fonts;
    if (fonts && fonts.load) {
      var need = [fonts.load('600 24px "Archivo"'), fonts.load('450 24px "Archivo"'), fonts.load('600 24px "Noto Naskh Arabic"', '\u062F\u0631\u06CC')];
      Promise.all(need).then(start, start);
      root.setTimeout(start, 3000);
    } else start();

    var api = {
      go: function (i) { go(i, false); }, next: function () { go(cur + 1, false); }, prev: function () { go(cur - 1, false); },
      play: function () { setPaused(false); }, pause: function () { setPaused(true); },
      setLang: setLang,
      get index() { return cur; }, get lang() { return lang; }, get paused() { return !running(); },
      /* for tests and frame capture: draw the walkthrough at a given millisecond */
      seek: function (ms) { T = ((ms % tl.total) + tl.total) % tl.total; drawnRest = -1; draw(); },
      get total() { return tl.total; },
      destroy: function () {
        if (raf) root.cancelAnimationFrame(raf);
        if (io) io.disconnect(); if (ro) ro.disconnect(); else root.removeEventListener('resize', fit);
        document.removeEventListener('visibilitychange', onVis);
        if (mq.removeEventListener) mq.removeEventListener('change', onMq); else if (mq.removeListener) mq.removeListener(onMq);
        host.removeChild(wrap); fallback.forEach(function (n) { host.appendChild(n); });
        host.classList.remove('is-ready', 'is-still', 'is-paused'); host.style.removeProperty('--ui3-sc-cap-h'); host.__ui3 = null;
      }
    };
    host.__ui3 = api;
    return api;
  }

  function auto() { [].forEach.call(document.querySelectorAll('[data-ui3-showcase]'), function (el) { mount(el); }); }
  root.UI3Showcase = { mount: mount, auto: auto };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', auto); else auto();
})(window);
