(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---------- language ---------- */
  var FA = window.FA || {};
  var EN = {}, ENALT = {}, ENARIA = {};
  var enTitle = document.title;
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var k = el.getAttribute('data-i18n');
    if (!(k in EN)) EN[k] = el.textContent;
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
    ENALT[el.getAttribute('data-i18n-alt')] = el.getAttribute('alt');
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
    ENARIA[el.getAttribute('data-i18n-aria')] = el.getAttribute('aria-label');
  });
  var langBtns = document.querySelectorAll('.seg [data-lang]');

  function setLang(lang, persist) {
    var fa = lang === 'fa';
    root.lang = fa ? 'fa' : 'en';
    root.dir = fa ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      var txt = fa ? FA[k] : EN[k];
      if (txt != null) el.textContent = txt;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-alt');
      var t = fa ? FA[k] : ENALT[k];
      if (t != null) el.setAttribute('alt', t);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-aria');
      var t = fa ? FA[k] : ENARIA[k];
      if (t != null) el.setAttribute('aria-label', t);
    });
    document.title = fa ? 'مهتاب فرامرزپور، دکتری · مهندس منابع آب' : enTitle;
    langBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    if (persist) store('mf-lang', lang);
  }
  langBtns.forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); });
  });
  if (root.lang === 'fa') setLang('fa', false);

  /* ---------- theme ---------- */
  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    store('mf-theme', next);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', next === 'dark' ? '#061620' : '#f7f9fb');
  });

  /* ---------- footer year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- mobile nav ---------- */
  var burger = document.getElementById('burger');
  var links = document.getElementById('navLinks');
  function closeNav() { links.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', function (e) { if (e.target.closest('a')) closeNav(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeNav(); });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('#nav')) closeNav();
  });

  /* ---------- scroll: progress, nav, parallax ---------- */
  var nav = document.getElementById('nav');
  var bar = document.getElementById('progress');
  var para = document.getElementById('parallax');
  var ticking = false;
  function onScroll() {
    var h = document.documentElement.scrollHeight - innerHeight;
    var p = h > 0 ? Math.min(1, scrollY / h) : 0;
    bar.style.transform = 'scaleX(' + p + ')';
    nav.classList.toggle('scrolled', scrollY > 24);
    if (para && !reduce && scrollY < innerHeight * 1.2) {
      para.style.setProperty('--py', Math.round(scrollY * 0.07) + 'px');
    }
    ticking = false;
  }
  addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- reveal + count-up ---------- */
  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) return;
    if (reduce) { el.textContent = target; return; }
    var t0 = null, dur = 1100;
    el.textContent = '0';
    function step(ts) {
      if (t0 === null) t0 = ts;
      var k = Math.min(1, (ts - t0) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        var c = en.target.querySelector('[data-count]');
        if (c) countUp(c);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- active section highlight ---------- */
  var map = {};
  document.querySelectorAll('.nav__links a').forEach(function (a) { map[a.getAttribute('href')] = a; });
  var secs = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(map).forEach(function (k) { map[k].classList.remove('active'); map[k].removeAttribute('aria-current'); });
        var a = map['#' + en.target.id];
        if (a) { a.classList.add('active'); a.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(function (s) { so.observe(s); });
  }
})();
