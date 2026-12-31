/*! Jasmine kiosk UI: screens and their small scripted interactions.
 *  Corpus Medtech. Icons: Lucide (ISC licence). No dependencies.
 *
 *  UI3.scene(id, lang, opts) -> { id, el, dur, poster, tapAt, title, caption, update(ms) }
 *  Every visual state is a pure function of the scene's local time in milliseconds,
 *  so a scene can be played in real time or stepped frame by frame.
 *
 *  Dari (fa) and Pashto (ps) strings are the project's own DRAFT strings
 *  (jetson/device/ui_strings.py, demo_site/app.js, phase1_women/blocks.json, diseases.json).
 *  They await review by native speakers. Advice lines exist in English only for now,
 *  so they fall back to English, as they do on the device.
 */
(function (root) {
  'use strict';

  var ICON = {"arrow-right":"<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />","arrow-left":"<path d=\"m12 19-7-7 7-7\" /> <path d=\"M19 12H5\" />","bed":"<path d=\"M2 4v16\" /> <path d=\"M2 8h18a2 2 0 0 1 2 2v10\" /> <path d=\"M2 17h20\" /> <path d=\"M6 8v9\" />","check":"<path d=\"M20 6 9 17l-5-5\" />","chevron-left":"<path d=\"m15 18-6-6 6-6\" />","chevron-right":"<path d=\"m9 18 6-6-6-6\" />","circle-help":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\" /> <path d=\"M12 17h.01\" />","globe":"<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" />","hospital":"<path d=\"M12 6v4\" /> <path d=\"M14 14h-4\" /> <path d=\"M14 18h-4\" /> <path d=\"M14 8h-4\" /> <path d=\"M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2\" /> <path d=\"M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18\" />","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />","keyboard":"<path d=\"M10 8h.01\" /> <path d=\"M12 12h.01\" /> <path d=\"M14 8h.01\" /> <path d=\"M16 12h.01\" /> <path d=\"M18 8h.01\" /> <path d=\"M6 8h.01\" /> <path d=\"M7 16h10\" /> <path d=\"M8 12h.01\" /> <rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\" />","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />","mic":"<path d=\"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z\" /> <path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" /> <line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\" />","pause":"<rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\" /> <rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\" />","play":"<polygon points=\"6 3 20 12 6 21 6 3\" />","rotate-ccw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" />","send":"<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\" /> <path d=\"m21.854 2.147-10.94 10.939\" />","square":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />","stethoscope":"<path d=\"M11 2v2\" /> <path d=\"M5 2v2\" /> <path d=\"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1\" /> <path d=\"M8 15a6 6 0 0 0 12 0v-3\" /> <circle cx=\"20\" cy=\"10\" r=\"2\" />","triangle-alert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" />","wifi-off":"<path d=\"M12 20h.01\" /> <path d=\"M8.5 16.429a5 5 0 0 1 7 0\" /> <path d=\"M5 12.859a10 10 0 0 1 5.17-2.69\" /> <path d=\"M19 12.859a10 10 0 0 0-2.007-1.523\" /> <path d=\"M2 8.82a15 15 0 0 1 4.177-2.643\" /> <path d=\"M22 8.82a15 15 0 0 0-11.288-3.764\" /> <path d=\"m2 2 20 20\" />","x":"<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />"};
  var uid = 0;

  function ic(name, sw) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 2) +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[name] + '</svg>';
  }

  /* The Corpus mark: a bold C with a red cross on its left stroke. */
  function logo(fg) {
    var id = 'ui3-cut-' + (++uid);
    return '<svg viewBox="0 0 300 300" aria-hidden="true"><defs><mask id="' + id + '" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="300">' +
      '<rect width="300" height="300" fill="#fff"/><path d="M150 104.5H300V195.5H150Z" fill="#000"/>' +
      '<path d="M49 78H107V121H150V179H107V222H49V179H6V121H49Z" fill="#000"/></mask></defs>' +
      '<path fill="' + (fg || '#0a0a0a') + '" fill-rule="evenodd" mask="url(#' + id + ')" d="M285 150C285 248.73 242.88 293.5 150 293.5C57.12 293.5 15 248.73 15 150C15 51.27 57.12 6.5 150 6.5C242.88 6.5 285 51.27 285 150ZM222.5 150C222.5 212.61 199.88 241 150 241C100.12 241 77.5 212.61 77.5 150C77.5 87.39 100.12 59 150 59C199.88 59 222.5 87.39 222.5 150Z"/>' +
      '<path fill="#c6151b" d="M58 87H98V130H141V170H98V213H58V170H15V130H58Z"/></svg>';
  }

  /* ---------- words ---------- */
  var S = {
    product: { en: 'Jasmine' },
    tagline: { en: 'Women\u2019s health check' },
    start: { en: 'Start now' },
    offline: { en: 'Works without internet' },
    private: { en: 'Your answers stay on this device' },
    choose: { fa: 'زبان خود را انتخاب کنید', ps: 'خپله ژبه وټاکئ', en: 'Choose your language' },
    name: { fa: 'دری', ps: 'پښتو', en: 'English' },
    nameLatin: { fa: 'Dari', ps: 'Pashto', en: 'English' },
    opening: { en: 'What is wrong today? Tell me in your own words.', fa: 'امروز چه مشکلی دارید؟ با زبان خودتان بگویید.', ps: 'نن څه ستونزه لرئ؟ په خپله ژبه یې ووایئ.' },
    yes: { en: 'Yes', fa: 'بلی', ps: 'هو' },
    no: { en: 'No', fa: 'نخیر', ps: 'نه' },
    not_sure: { en: 'Not sure', fa: 'نمی‌دانم', ps: 'نه پوهېږم' },
    speak: { en: 'Speak', fa: 'گپ بزنید', ps: 'خبرې وکړئ' },
    type: { en: 'Type', fa: 'بنویسید', ps: 'ولیکئ' },
    send: { en: 'Send', fa: 'بفرستید', ps: 'ولېږئ' },
    start_over: { en: 'Start over', fa: 'از نو شروع', ps: 'له سره پیل' },
    or_say_it: { en: 'Or say it in your own words', fa: 'یا با زبان خودتان بگویید', ps: 'یا یې په خپله ژبه ووایئ' },
    listening: { en: 'Listening... tap again to stop', fa: 'گوش می‌دهم... برای توقف دوباره بزنید', ps: 'اورم... د درولو لپاره بیا ټک وکړئ' },
    thinking: { en: 'One moment...', fa: 'یک لحظه...', ps: 'یوه شېبه...' },
    question: { en: 'Is this the worst headache you have ever had?', fa: 'آیا این بدترین سردردی است که تا حال داشته‌ای؟', ps: 'ایا دا تر ټولو بد سر درد دی چې تا تر اوسه لرلی؟' },
    severity: { en: 'How bad is it? Tap a number from 1 (very little) to 10 (the worst).', fa: 'چقدر شدید است؟ یک عدد از ۱ (خیلی کم) تا ۱۰ (بدترین حالت) را بزنید.', ps: 'څومره سخت دی؟ له ۱ (ډېر لږ) تر ۱۰ (تر ټولو بد) پورې یوه شمېره ووهئ.' },
    sev_low: { en: 'very little', fa: 'خیلی کم', ps: 'ډېر لږ' },
    sev_high: { en: 'the worst', fa: 'بدترین', ps: 'تر ټولو بد' },
    alert: { en: 'I advise you to find a health worker and get help now. This could be dangerous.', fa: 'به شما توصیه می‌کنم همین حالا نزد کارمند صحی بروید و کمک بگیرید. این می‌تواند خطرناک باشد.', ps: 'تاسو ته سپارښتنه کوم چې همدا اوس روغتیايي کارکوونکي ته ورشئ او مرسته ترلاسه کړئ. دا ښايي خطرناک وي.' },
    continue_q: { en: 'Do you still want to continue with the questions?', fa: 'آیا هنوز هم می‌خواهید سوال‌ها را ادامه بدهید؟', ps: 'ایا لا هم غواړئ پوښتنې ته دوام ورکړئ؟' },
    aid: { en: 'If the patient is pregnant, have them lie on their left side while you get help.' },
    possible: { en: 'Possible cause', fa: 'علت احتمالی', ps: 'احتمالي لامل' },
    advice: { en: 'What to do', fa: 'چه باید کرد', ps: 'څه وکړئ' },
    draft: { en: 'DRAFT - not for patient use. A health worker should confirm this.', fa: 'پیش‌نویس - برای مریض استفاده نشود. کارمند صحی باید این را تایید کند.', ps: 'مسوده - د ناروغ لپاره نه. روغتیايي کارکوونکی باید دا تایید کړي.' },
    said: { en: 'My head hurts very badly and it will not stop.' }
  };

  var RESULT = {
    home: {
      icon: 'house',
      banner: { en: 'You can look after this at home.', fa: 'می‌توانید این را در خانه تداوی کنید.', ps: 'تاسو کولای شئ دا په کور کې درملنه کړئ.' },
      cause: { en: 'Hand eczema from water and detergent', fa: 'اگزمای دست (از آب و پودر کالاشویی)', ps: 'د لاسونو اکزیما (له اوبو او پوډر څخه)' },
      advice: [
        { en: 'Wear gloves for washing clothes and dishes when possible.', fa: 'وقت شستن کالا و ظرف، اگر ممکن باشد، دستکش بپوشید.', ps: 'د کالیو او لوښو مینځلو پر مهال، که کېدای شي، دستکشې واغوندئ.' },
        { en: 'Rub plain oil or petroleum jelly into the hands after washing and at night.', fa: 'بعد از شستن و هنگام شب، روغن ساده یا وازلین را به دست‌ها بمالید.', ps: 'له مینځلو وروسته او د شپې، ساده غوړي یا واسلین په لاسونو وموږئ.' },
        { en: 'If it is not better within a week, or it gets worse, please see a health worker.', fa: 'اگر در یک هفته بهتر نشد یا بدتر شد، لطفاً نزد کارمند صحی بروید.', ps: 'که په یوه اونۍ کې ښه نه شو یا بدتر شو، مهرباني وکړئ روغتیايي کارکوونکي ته ورشئ.' }
      ]
    },
    clinic: {
      icon: 'stethoscope',
      banner: { en: 'Please see a health worker in the next few days.', fa: 'لطفاً در چند روز آینده نزد کارمند صحی بروید.', ps: 'مهرباني وکړئ په راتلونکو څو ورځو کې روغتیايي کارکوونکي ته ورشئ.' },
      cause: { en: 'Breast lump that needs checking (possible cancer)', fa: 'غده پستان که باید معاینه شود', ps: 'د تي غوټه چې باید معاینه شي' },
      advice: [
        { en: 'Most breast lumps are not cancer, but every lump that does not go away must be checked. Finding cancer early saves lives.' },
        { en: 'This needs to be checked by a health worker within the next 2 weeks. It is not an emergency, but please do not leave it.' }
      ]
    },
    go: {
      icon: 'hospital',
      banner: { en: 'Go to a health worker or hospital now.', fa: 'همین حالا نزد کارمند صحی یا شفاخانه بروید.', ps: 'همدا اوس روغتیايي کارکوونکي یا روغتون ته ورشئ.' },
      cause: { en: 'Pre-eclampsia (high blood pressure of pregnancy)', fa: 'پره‌اکلامپسی (فشار خون بالای بارداری)', ps: 'پری اکلامپسیا (د امیندوارۍ لوړ فشار)' },
      advice: [
        { en: 'These can be signs of high blood pressure of pregnancy, which can cause fits. The patient needs a blood pressure check at a hospital now.' },
        { en: 'If the patient is pregnant, have them lie on their left side while you get help.' }
      ]
    }
  };

  /* Severity ramp, green to red, tuned in OKLCH so black numerals stay readable on every step. */
  var RAMP = ['#2c9a4b', '#57a83f', '#7db636', '#a4c22c', '#d1c519', '#f1b700', '#f39500', '#ee7a1a', '#e85d2c', '#dc3027'];

  var LANGTAG = { en: 'en', fa: 'fa-AF', ps: 'ps-AF' };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function pick(o, lang) { var l = o[lang] ? lang : 'en'; return { s: o[l], l: l, fb: l !== lang }; }
  /* One piece of text, marked with its own language and direction. */
  function t(tag, cls, o, lang, inner) {
    var p = pick(o, lang), ar = p.l !== 'en';
    return '<' + tag + ' class="' + cls + (ar ? ' ui3-ar' : '') + '" lang="' + LANGTAG[p.l] + '" dir="' + (ar ? 'rtl' : 'ltr') + '">' +
      (inner === undefined ? esc(p.s) : inner) + '</' + tag + '>';
  }
  var TAG = '<span class="ui3-tag" lang="en">English</span>';
  function sentences(s) { var i = s.indexOf('. '); return i < 0 ? [s] : [s.slice(0, i + 1), s.slice(i + 2)]; }

  function bar(lang, p) {
    return '<div class="ui3-bar"><div class="ui3-brand">' + logo() + '<span>Jasmine</span></div>' +
      '<div class="ui3-progress" style="--ui3-p:' + p + '"><i></i></div>' +
      '<div class="ui3-tools">' + t('span', 'ui3-pill ui3-pill--line', S.name, lang, ic('globe') + esc(S.name[lang])) +
      t('span', 'ui3-pill', S.start_over, lang, ic('rotate-ccw') + esc(pick(S.start_over, lang).s)).replace('ui3-pill', 'ui3-pill ui3-over') +
      '</div></div>';
  }
  function more(lang) {
    return '<div class="ui3-more" data-in>' + t('span', 'ui3-pill ui3-pill--line', S.or_say_it, lang, ic('mic') + esc(pick(S.or_say_it, lang).s)) + '</div>';
  }
  function foot(lang) { return t('div', 'ui3-foot', S.draft, lang).replace('<div ', '<div data-in '); }

  /* ---------- markup for each screen ---------- */
  var BUILD = {
    start: function () {
      return '<div class="ui3-start"><div class="ui3-start-mark">' + logo() + '</div>' +
        '<div class="ui3-start-name">Jasmine</div><div class="ui3-start-sub">' + esc(S.tagline.en) + '</div>' +
        '<div class="ui3-start-btn" data-tap="go"><span>' + S.start.en + '</span><b>' + ic('arrow-right', 2.4) + '</b></div>' +
        '<div class="ui3-start-langs"><span class="ui3-ar" lang="fa-AF">دری</span><i></i><span class="ui3-ar" lang="ps-AF">پښتو</span><i></i><span>English</span></div></div>' +
        '<div class="ui3-start-base"><span><i class="ui3-dot"></i>' + S.offline.en + '</span><span>Corpus Medtech</span></div>';
    },
    language: function () {
      function card(l) {
        return '<div class="ui3-lang" data-tap="' + l + '" data-in>' + t('strong', '', S.name, l) + '<small>' + S.nameLatin[l] + '</small><em>' + ic('check', 2.6) + '</em></div>';
      }
      return '<div class="ui3-bar"><div class="ui3-brand">' + logo() + '<span>Jasmine</span></div></div>' +
        '<div class="ui3-main"><div class="ui3-choose" data-in>' + t('div', '', { fa: S.choose.fa }, 'fa') + t('div', '', { ps: S.choose.ps }, 'ps') + t('div', '', { en: S.choose.en }, 'en') + '</div>' +
        '<div class="ui3-langs">' + card('fa') + card('ps') + card('en') + '</div></div>';
    },
    voice: function (lang) {
      var bars = '';
      for (var i = 0; i < 60; i++) bars += '<i' + (i > 24 && i < 35 ? ' class="is-gap"' : '') + '></i>';
      var said = lang === 'en' ? '<div class="ui3-said" dir="ltr">' + S.said.en.split(' ').map(function (w) { return '<span>' + w + ' </span>'; }).join('') + '</div>' : '';
      return bar(lang, 0.12) + '<div class="ui3-main"><div class="ui3-zone ui3-zone--voice' + (lang === 'en' ? '' : ' ui3-zone--plain') + '">' + t('div', 'ui3-q', S.opening, lang).replace('<div ', '<div data-in ') + '</div>' +
        '<div class="ui3-voice' + (said ? '' : ' ui3-voice--plain') + '" data-in>' + said + '<div class="ui3-wave">' + bars + '</div>' +
        '<div class="ui3-mic" data-tap="mic">' + ic('mic').replace('<svg ', '<svg class="ui3-micic" ') + '<svg class="ui3-stop" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" fill="currentColor"/></svg></div>' +
        '<div class="ui3-vlabel-wrap">' + t('div', 'ui3-vlabel ui3-l-idle', S.speak, lang) + t('div', 'ui3-vlabel ui3-l-live', S.listening, lang) +
        t('div', 'ui3-vlabel ui3-l-think', S.thinking, lang, esc(pick(S.thinking, lang).s.replace('...', '')) + '<span class="ui3-dots"><i></i><i></i><i></i></span>') + '</div>' +
        '<div class="ui3-vside">' + t('span', 'ui3-pill', S.type, lang, ic('keyboard') + esc(pick(S.type, lang).s)) + '</div>' +
        '<div class="ui3-vside ui3-vside--end">' + t('span', 'ui3-pill ui3-pill--ink ui3-send', S.send, lang, esc(pick(S.send, lang).s) + ic('send')) + '</div>' +
        '</div></div>';
    },
    question: function (lang) {
      function a(k, cls, icon) { return '<div class="ui3-ans ui3-ans--' + cls + '" data-tap="' + cls + '" data-in><b>' + ic(icon, 2.4) + '</b>' + t('span', '', S[k], lang) + '</div>'; }
      return bar(lang, 0.42) + '<div class="ui3-main"><div class="ui3-zone ui3-zone--q">' + t('div', 'ui3-q', S.question, lang).replace('<div ', '<div data-in ') + '</div>' +
        '<div class="ui3-answers">' + a('yes', 'yes', 'check') + a('no', 'no', 'x') + a('not_sure', 'unsure', 'circle-help') + '</div>' + more(lang) + '</div>';
    },
    severity: function (lang) {
      var steps = '';
      for (var i = 1; i <= 10; i++) steps += '<div class="ui3-step" data-tap="' + i + '" data-in style="background:' + RAMP[i - 1] + '">' + i + '</div>';
      return bar(lang, 0.6) + '<div class="ui3-main"><div class="ui3-zone ui3-zone--sev">' + t('div', 'ui3-q ui3-q--sm', S.severity, lang).replace('<div ', '<div data-in ') + '</div>' +
        '<div class="ui3-scale">' + steps + '</div>' +
        '<div class="ui3-ends" data-in>' + t('span', '', S.sev_low, lang) + t('span', '', S.sev_high, lang) + '</div>' +
        '<div class="ui3-more" data-in>' + t('span', 'ui3-pill', S.not_sure, lang) + t('span', 'ui3-pill ui3-pill--line', S.or_say_it, lang, ic('mic') + esc(pick(S.or_say_it, lang).s)).replace('<span ', '<span style="margin-inline-start:12px" ') + '</div></div>';
    },
    danger: function (lang) {
      var parts = sentences(pick(S.alert, lang).s), o = {}, al = pick(S.aid, lang).l;
      function p(s) { o = {}; o[lang] = s; return t('p', '', o, lang); }
      return bar(lang, 0.82) + '<div class="ui3-main"><div class="ui3-alert" data-in="pop"><b>' + ic('triangle-alert', 2.3) + '</b><div>' + p(parts[0]) + (parts[1] ? p(parts[1]) : '') + '</div></div>' +
        '<div class="ui3-aid" data-in dir="' + (al === 'en' ? 'ltr' : 'rtl') + '"><b>' + ic('bed') + '</b><div>' + t('h6', '', S.advice, al, esc(pick(S.advice, al).s) + (al !== lang ? TAG : '')) + t('p', '', S.aid, al) + '</div></div>' +
        '<div class="ui3-cont" data-in>' + t('p', '', S.continue_q, lang) + '<div>' + t('span', 'ui3-btn ui3-btn--ink', S.yes, lang).replace('<span ', '<span data-tap="yes" ') + t('span', 'ui3-btn', S.no, lang).replace('<span ', '<span data-tap="no" ') + '</div></div>' +
        foot(lang) + '</div>';
    },
    result: function (lang, opts) {
      var r = RESULT[opts.triage || 'go'], fb = r.advice.some(function (a) { return pick(a, lang).fb; }), al = fb ? 'en' : lang;
      return bar(lang, 1) + '<div class="ui3-main"><div class="ui3-banner ui3-banner--' + (opts.triage || 'go') + '" data-in="pop"><b>' + ic(r.icon, 2.2) + '</b>' + t('p', '', r.banner, lang) + '</div>' +
        '<div class="ui3-cards"><div class="ui3-card" data-in>' + t('h6', '', S.possible, lang) + t('div', 'ui3-cause', r.cause, lang) + '</div>' +
        '<div class="ui3-card" data-in dir="' + (al === 'en' ? 'ltr' : 'rtl') + '">' + t('h6', '', S.advice, al, esc(pick(S.advice, al).s) + (fb && lang !== 'en' ? TAG : '')) +
        '<ul class="ui3-list">' + r.advice.map(function (a) { return t('li', '', a, al, ic('check', 2.4) + '<span>' + esc(pick(a, al).s) + '</span>'); }).join('') + '</ul></div></div>' +
        foot(lang) + '</div>';
    }
  };

  /* ---------- timing ---------- */
  var META = {
    start:    { dur: 1200, tap: ['go', 640], poster: 300, p: 0 },
    language: { dur: 1400, tap: [null, 850], poster: 700, p: 0 },
    voice:    { dur: 2500, tap: ['mic', 560], tap2: ['mic', 1950], poster: 1500, p: .12 },
    question: { dur: 1500, tap: ['yes', 900], poster: 800, p: .42 },
    severity: { dur: 1600, tap: ['9', 950], poster: 850, p: .6 },
    danger:   { dur: 1900, tap: ['no', 1340], poster: 1150, p: .82 },
    result:   { dur: 2400, tap: [null, 1700], poster: 1400, p: 1 }
  };
  var W = 1280, MOVE = 560;

  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }
  function easeOut(x) { x = clamp(x); return 1 - Math.pow(1 - x, 3); }
  function easeOut4(x) { x = clamp(x); return 1 - Math.pow(1 - x, 4); }
  function easeInOut(x) { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function r3(x) { return Math.round(x * 1000) / 1000; }
  function lerp(a, b, k) { return a + (b - a) * k; }

  /* Layout box of a node inside its screen, read from offsets so transforms never disturb it. */
  function box(el, rootEl) {
    var x = 0, y = 0, w = el.offsetWidth, h = el.offsetHeight;
    if (w === undefined) { var r = el.getBoundingClientRect(), rr = rootEl.getBoundingClientRect(), k = rootEl.offsetWidth / rr.width; return [(r.left - rr.left) * k, (r.top - rr.top) * k, r.width * k, r.height * k]; }
    while (el && el !== rootEl) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; }
    return [x, y, w, h];
  }

  var REST = { inK: 1, outK: 0, sign: 1, prev: null, fly: null };

  function scene(id, lang, opts) {
    opts = opts || {}; lang = lang || 'en';
    var m = META[id], el = document.createElement('div');
    el.className = 'ui3-screen'; el.setAttribute('data-screen', id);
    var rtl = lang !== 'en' && id !== 'start' && id !== 'language';
    el.setAttribute('dir', rtl ? 'rtl' : 'ltr'); el.setAttribute('lang', id === 'start' || id === 'language' ? 'en' : LANGTAG[lang]);
    el.innerHTML = BUILD[id](lang, opts) + '<div class="ui3-taps"><i class="ui3-tap"></i><i class="ui3-tap"></i></div>';

    var q = function (s) { return el.querySelector(s); }, qa = function (s) { return [].slice.call(el.querySelectorAll(s)); };
    var ins = id === 'start' ? qa('.ui3-start-sub,.ui3-start-btn,.ui3-start-langs,.ui3-start-base') : qa('[data-in]');
    var taps = qa('.ui3-tap'), barEl = q('.ui3-bar'), brand = q('.ui3-brand'), prog = q('.ui3-progress'), progFill = q('.ui3-progress i');
    var tools = qa('.ui3-tools > *');
    var mark = q('.ui3-start-mark'), name = q('.ui3-start-name');
    var tapName = id === 'language' ? lang : id === 'result' ? null : m.tap[0];
    var target = id === 'result' ? q('.ui3-bar .ui3-over') : q('[data-tap="' + tapName + '"]');
    /* opts.hold: extra milliseconds the screen rests before its touch (the listening state, on the voice screen) */
    var hold = opts.hold || 0;
    var tapAt = opts.noTap ? 1e9 : m.tap[1] + (m.tap2 ? 0 : hold), tap2At = m.tap2 && !opts.noTap ? m.tap2[1] + hold : 1e9;
    var choices = id === 'language' || id === 'question' || id === 'severity' ? qa('[data-tap]') : [];
    var bars = qa('.ui3-wave i'), words = qa('.ui3-said span'), dots = qa('.ui3-dots i');

    function ripple(node, ms, at) {
      var k = (ms - at) / 560;
      if (k < 0 || k >= 1 || !target) { node.style.opacity = 0; return; }
      var b = box(target, el);
      node.style.left = (b[0] + b[2] / 2) + 'px'; node.style.top = (b[1] + b[3] / 2) + 'px';
      node.style.opacity = r3(k < .12 ? k / .12 : 1 - easeInOut((k - .12) / .88));
      node.style.transform = 'scale(' + r3(.42 + .78 * easeOut(k)) + ')';
    }
    function pressScale(ms, at) {
      var d = ms - at;
      if (d < 0 || d > 340) return 1;
      return d < 100 ? 1 - .04 * easeOut(d / 100) : .96 + .04 * easeOut((d - 100) / 240);
    }

    /* ms: this screen's own clock. tr: how it is arriving or leaving (see timeline). */
    function update(ms, tr) {
      tr = tr || REST;
      var i, k, n, sign = tr.sign, on = clamp((ms - tapAt - 90) / 150), still = !!opts.noEnter;
      var push = sign * W * ((1 - tr.inK) - tr.outK);            // the body rides with the screen change
      var ps = pressScale(ms, tapAt) * pressScale(ms, tap2At);

      /* parts trail in behind the body, the way it slid. Nothing fades: a half-faded red reads as pink. */
      for (i = 0; i < ins.length; i++) {
        n = ins[i];
        var isStep = n.className.indexOf('ui3-step') >= 0;
        var delay = isStep ? 40 + i * 22 : Math.min(i, 4) * 60;
        k = still || tr.prev === null ? 1 : easeOut4((ms - delay) / 640);
        var x = push + (1 - k) * 120 * sign, y = 0, sc = n.getAttribute('data-in') === 'pop' ? .95 + .05 * k : 1;
        if (n === target) {
          sc *= ps;
          if (id === 'severity') { sc *= 1 + .07 * easeOut(on); y = -8 * easeOut(on); }
          if (id === 'question') { sc *= 1 + .02 * easeOut(on); y = -4 * easeOut(on); }
        }
        n.style.transform = 'translate3d(' + r3(x) + 'px,' + r3(y) + 'px,0) scale(' + r3(sc) + ')';
      }
      if (target && ins.indexOf(target) < 0) target.style.transform = 'scale(' + r3(ps) + ')';
      for (i = 0; i < choices.length; i++) choices[i].style.setProperty('--ui3-on', choices[i] === target ? r3(on) : 0);

      /* the top bar stays put while bodies change under it */
      if (barEl) {
        barEl.style.visibility = tr.outK > 0 ? 'hidden' : '';   // never 'visible': that would show through a hidden screen
        var fresh = tr.prev === 'start' || tr.prev === 'language', a = fresh ? easeOut((ms - 380) / 320) : 1;
        if (prog) {
          prog.style.opacity = r3(a);
          var from = tr.prev && META[tr.prev] ? META[tr.prev].p : m.p;
          progFill.style.width = r3(lerp(from, m.p, easeInOut(ms / 700)) * 100) + '%';
        }
        for (i = 0; i < tools.length; i++) tools[i].style.opacity = r3(a);
        /* while the big mark travels, the bar's own mark waits and its name fades in beside the landing spot */
        brand.firstChild.style.opacity = tr.fly ? 0 : 1;
        brand.lastChild.style.opacity = tr.fly ? r3(easeOut((tr.fly.t - .82) / .18)) : 1;
        brand.style.transform = tr.brandDx ? 'translate3d(' + r3(tr.brandDx * (1 - easeInOut(ms / MOVE))) + 'px,0,0)' : 'none';
      }
      /* the big mark and name travel to and from the bar's brand, as one object */
      if (mark) {
        var f = tr.fly, kk = f ? f.k : 0;
        if (f) {
          var mb = box(mark, el), nb = box(name, el);
          var s1 = f.mark[2] / mb[2];
          mark.style.transform = 'translate3d(' + r3((f.mark[0] - mb[0]) * kk) + 'px,' + r3((f.mark[1] - mb[1]) * kk) + 'px,0) scale(' + r3(lerp(1, s1, kk)) + ')';
          name.style.opacity = r3(1 - easeOut(f.t / .4));
          name.style.transform = 'translate3d(0,' + r3(-26 * easeOut(f.t / .4)) + 'px,0)';
        } else { mark.style.transform = name.style.transform = 'none'; name.style.opacity = 1; }
      }

      if (id === 'voice') {
        var lt = ms - tapAt - 90, dt = ms - tap2At - 90, live = clamp(lt / 160) * (1 - clamp(dt / 160)), done = clamp(dt / 160), box_ = q('.ui3-voice');
        box_.style.setProperty('--ui3-on', r3(live));
        q('.ui3-l-idle').style.opacity = r3(1 - clamp(lt / 140));
        q('.ui3-l-live').style.opacity = r3(clamp((lt - 60) / 160) * (1 - clamp(dt / 120)));
        q('.ui3-l-think').style.opacity = r3(clamp((dt - 60) / 160));
        q('.ui3-send').style.setProperty('--ui3-on', r3(clamp(lt / 160)));
        var env = easeOut(lt / 260) * (1 - easeOut(dt / 260));
        for (i = 0; i < bars.length; i++) {
          var a1 = .5 + .5 * Math.sin(lt * .0105 + i * 1.31), c1 = .5 + .5 * Math.sin(lt * .0061 + i * .47 + 1.7), e1 = .5 + .5 * Math.sin(lt * .0023 + i * .19);
          bars[i].style.height = r3(6 + env * (8 + 86 * a1 * c1 * (.35 + .65 * e1)) * (.35 + .65 * Math.sin(Math.PI * (i + .5) / 60))) + 'px';
        }
        var mic = q('.ui3-mic');
        [0, .5].forEach(function (ph, j) {
          var u = ((lt / 1400 + ph) % 1 + 1) % 1;
          mic.style.setProperty('--ui3-r' + (j + 1), r3(1 + .55 * easeOut(u))); mic.style.setProperty('--ui3-o' + (j + 1), r3(.22 * (1 - u) * live));
        });
        for (i = 0; i < words.length; i++) words[i].style.opacity = r3(easeOut((lt - 160 - i * 112) / 200));
        for (i = 0; i < dots.length; i++) dots[i].style.opacity = r3(.25 + .75 * Math.pow(.5 + .5 * Math.sin(dt * .012 - i * .9), 2));
      }
      ripple(taps[0], ms, tapAt - 30);
      ripple(taps[1], ms, tap2At - 30);
    }

    var api = { id: id, lang: lang, el: el, dur: m.dur + hold, poster: m.poster, tapAt: tapAt, restFrom: 1000, restTo: (m.tap2 ? tap2At : tapAt) - 120, update: update, rtl: rtl,
      brandBox: function () {
        if (!brand) return null;
        var b = box(brand, el), nm = box(brand.querySelector('span'), el);   // offsets only, so a moving brand measures the same
        return { mark: [b[0], b[1] + (b[3] - 38) / 2, 38, 38], name: nm };
      } };
    return api;
  }

  /* A whole visit on one clock. seek(T) draws any moment; nothing depends on what was drawn before.
     opts.hold: extra milliseconds each screen rests before its touch (0 for the film, more for a slideshow). */
  function timeline(stage, lang, opts) {
    opts = opts || {};
    var rtl = lang !== 'en';
    var list = (opts.order || FLOW.map(function (f) { return f.id; })).map(function (id) { return scene(id, id === 'start' ? 'en' : lang, opts); });
    var total = 0;
    stage.style.background = '#fff';
    list.forEach(function (s) { s.t0 = total; s.len = s.dur; total += s.len; s.el.style.background = 'transparent'; stage.appendChild(s.el); });
    var n = list.length;

    function draw(s, ms, tr, z) { s.el.style.visibility = 'visible'; s.el.style.zIndex = z; s.update(Math.min(ms, s.dur), tr); }

    function seek(T) {
      T = ((T % total) + total) % total;
      var i, s, local;
      for (i = 0; i < n; i++) list[i].el.style.visibility = 'hidden';
      for (i = n - 1; i >= 0; i--) if (T >= list[i].t0) break;
      s = list[i]; local = T - s.t0;

      /* the loop closes: Start over sends the mark back to the middle and the first screen returns */
      var back = T - (total - MOVE);
      if (back >= 0 && list[0].id === 'start') {
        var kb = easeOut4(back / MOVE), bs = rtl ? 1 : -1, first = list[0], bb = s.brandBox();
        draw(s, local, { inK: 1, outK: kb, sign: -bs, prev: 'x', fly: bb ? { t: 1 - back / MOVE } : null }, 1);
        draw(first, 0, { inK: kb, outK: 0, sign: bs, prev: 'x', fly: bb ? { mark: bb.mark, k: 1 - easeInOut(back / MOVE), t: 1 - back / MOVE } : null }, 2);
        return i;
      }
      var k = i > 0 ? easeOut4(local / MOVE) : 1, sign = rtl && i > 1 ? -1 : 1;
      var prev = i > 0 ? list[i - 1] : null, tr = { inK: k, outK: 0, sign: sign, prev: prev ? prev.id : (opts.loop === false ? null : 'x'), fly: null };
      if (i === 0) tr.prev = null;
      if (prev && k < 1) {
        var out = { inK: 1, outK: k, sign: sign, prev: 'x', fly: null };
        if (prev.id === 'start') {
          var b = s.brandBox(); tr.fly = { t: local / MOVE };  // this screen's brand waits for the travelling mark
          out.fly = { mark: b.mark, k: easeInOut(local / MOVE), t: local / MOVE };
        }
        else {                                               // the brand crosses over when the layout turns right to left
          var pb = prev.brandBox(), cb = s.brandBox();
          if (pb && cb) tr.brandDx = pb.mark[0] - cb.mark[0];
        }
        draw(prev, prev.dur, out, 1);
      } else if (prev && prev.id !== 'start') {
        var pb2 = prev.brandBox(), cb2 = s.brandBox();
        if (pb2 && cb2 && local < MOVE + 200) tr.brandDx = pb2.mark[0] - cb2.mark[0];
      }
      draw(s, local, tr, 2);
      return i;
    }
    return { seek: seek, total: total, scenes: list, MOVE: MOVE };
  }

  /* The order a visit runs in, with the words the website puts under each screen. */
  var FLOW = [
    { id: 'start', title: 'Start', caption: 'One button starts the visit. Jasmine needs no account and no internet connection.' },
    { id: 'language', title: 'Language', caption: 'The patient picks Dari, Pashto or English. Every screen after this one follows that choice.' },
    { id: 'voice', title: 'In their own words', caption: 'The patient says what is wrong, out loud or by typing. Jasmine listens on the device.',
      gloss: { fa: 'Dari on screen: \u201cWhat is wrong today? Tell me in your own words.\u201d', ps: 'Pashto on screen: \u201cWhat is wrong today? Tell me in your own words.\u201d' } },
    { id: 'question', title: 'One question at a time', caption: 'Each screen asks one thing. Three big boxes answer it: yes, no, not sure.',
      gloss: { fa: 'Dari on screen: \u201cIs this the worst headache you have ever had?\u201d', ps: 'Pashto on screen: \u201cIs this the worst headache you have ever had?\u201d' } },
    { id: 'severity', title: 'How bad is it', caption: 'The patient taps a number from 1 to 10. The colours run from green to red, so the scale works without reading.',
      gloss: { fa: 'Dari on screen: \u201cHow bad is it? Tap a number from 1 (very little) to 10 (the worst).\u201d', ps: 'Pashto on screen: \u201cHow bad is it? Tap a number from 1 (very little) to 10 (the worst).\u201d' } },
    { id: 'danger', title: 'Danger check', caption: 'Jasmine checks for danger signs as the answers come in. When a danger rule fires, the screen turns red and tells the patient to get help now.',
      gloss: { fa: 'Dari on screen: \u201cI advise you to find a health worker and get help now. This could be dangerous.\u201d', ps: 'Pashto on screen: \u201cI advise you to find a health worker and get help now. This could be dangerous.\u201d' } },
    { id: 'result', title: 'Result', caption: 'The visit ends with one of three answers: look after it at home, see a health worker, or go now.',
      gloss: { fa: 'Dari on screen: \u201cGo to a health worker or hospital now.\u201d', ps: 'Pashto on screen: \u201cGo to a health worker or hospital now.\u201d' } }
  ];

  root.UI3 = { scene: scene, timeline: timeline, FLOW: FLOW, META: META, logo: logo, icon: ic };
})(window);
