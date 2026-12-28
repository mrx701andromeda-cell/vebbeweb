/* Pola & Bahan (D069) — Vanilla JS Catalog Interaction & Bilingual Engine */
(function () {
  'use strict';

  var STORAGE_KEY = 'pola_bahan_lang';
  var WA_NUMBER = '6281311223344'; // Demo placeholder — replace in README_PANDUAN_PENGGANTIAN.md
  var DEFAULT_LANG = 'id';

  function getDict() { return window.PB_TRANSLATIONS || { id: {}, en: {} }; }
  function getLang() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      if (v === 'id' || v === 'en') return v;
    } catch (_) {}
    return DEFAULT_LANG;
  }
  function saveLang(lang) { try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {} }
  function t(key, lang) {
    var d = getDict();
    var l = lang || document.documentElement.getAttribute('lang') || DEFAULT_LANG;
    if (d[l] && d[l][key] !== undefined) return d[l][key];
    if (d[DEFAULT_LANG] && d[DEFAULT_LANG][key] !== undefined) return d[DEFAULT_LANG][key];
    return null;
  }

  function applyLanguage(lang) {
    var active = lang === 'en' ? 'en' : 'id';
    document.documentElement.setAttribute('lang', active);
    saveLang(active);

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var match = btn.getAttribute('data-lang-btn') === active;
      btn.classList.toggle('is-active', match);
      btn.setAttribute('aria-pressed', String(match));
    });
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n'), active);
      if (val !== null) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-placeholder'), active);
      if (val !== null) el.setAttribute('placeholder', val);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-alt'), active);
      if (val !== null) el.setAttribute('alt', val);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-aria'), active);
      if (val !== null) el.setAttribute('aria-label', val);
    });

    var pageKey = document.body.getAttribute('data-page');
    if (pageKey) {
      var tv = t('meta.' + pageKey + '.title', active);
      var dv = t('meta.' + pageKey + '.desc', active);
      if (tv) document.title = tv;
      var md = document.querySelector('meta[name="description"]');
      if (md && dv) md.setAttribute('content', dv);
      var ogt = document.querySelector('meta[property="og:title"]');
      if (ogt && tv) ogt.setAttribute('content', tv);
      var ogd = document.querySelector('meta[property="og:description"]');
      if (ogd && dv) ogd.setAttribute('content', dv);
    }

    var msg = t('common.waPrefill', active);
    if (msg) {
      document.querySelectorAll('[data-wa-link]').forEach(function (a) {
        a.setAttribute('href', 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg));
      });
    }
  }

  function initLang() {
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () { applyLanguage(btn.getAttribute('data-lang-btn')); });
    });
    applyLanguage(getLang());
  }

  function initHeader() {
    var header = document.querySelector('.site-header');
    var topBtn = document.querySelector('.back-top');
    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 360);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (topBtn) topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    var dds = document.querySelectorAll('.nav-dd');
    dds.forEach(function (dd) {
      var btn = dd.querySelector('.nav-dd-btn');
      if (!btn) return;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = dd.classList.contains('is-open');
        dds.forEach(function (o) { o.classList.remove('is-open'); var b = o.querySelector('.nav-dd-btn'); if (b) b.setAttribute('aria-expanded', 'false'); });
        dd.classList.toggle('is-open', !open);
        btn.setAttribute('aria-expanded', String(!open));
      });
    });
    document.addEventListener('click', function () {
      dds.forEach(function (o) { o.classList.remove('is-open'); var b = o.querySelector('.nav-dd-btn'); if (b) b.setAttribute('aria-expanded', 'false'); });
    });
  }

  function initDrawer() {
    var toggle = document.querySelector('.menu-toggle');
    var drawer = document.querySelector('.mobile-drawer');
    if (!toggle || !drawer) return;
    function setOpen(s) {
      drawer.classList.toggle('is-open', s);
      toggle.setAttribute('aria-expanded', String(s));
      document.body.style.overflow = s ? 'hidden' : '';
    }
    toggle.addEventListener('click', function () { setOpen(true); });
    var closeBtn = drawer.querySelector('.mobile-close');
    var backdrop = drawer.querySelector('.mobile-backdrop');
    if (closeBtn) closeBtn.addEventListener('click', function () { setOpen(false); });
    if (backdrop) backdrop.addEventListener('click', function () { setOpen(false); });
    drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false); });
  }

  function initCatalogFilter() {
    var grid = document.querySelector('[data-catalog-grid]');
    if (!grid) return;
    var cards = Array.from(grid.querySelectorAll('[data-category]'));
    var btns = document.querySelectorAll('[data-filter]');
    var search = document.getElementById('pb-search');
    var empty = document.getElementById('pb-empty');
    var activeCat = 'all';

    function run() {
      var q = search ? search.value.trim().toLowerCase() : '';
      var visible = 0;
      cards.forEach(function (card) {
        var cats = (card.getAttribute('data-category') || '').split(/\s+/);
        var matchCat = activeCat === 'all' || cats.indexOf(activeCat) !== -1;
        var text = (card.textContent || '').toLowerCase();
        var matchQ = !q || text.indexOf(q) !== -1;
        var show = matchCat && matchQ;
        card.classList.toggle('is-hidden', !show);
        if (show) visible++;
      });
      if (empty) empty.classList.toggle('is-visible', visible === 0);
    }

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCat = btn.getAttribute('data-filter');
        btns.forEach(function (b) {
          var act = b === btn;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-pressed', String(act));
        });
        run();
      });
    });
    if (search) search.addEventListener('input', run);
  }

  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (root) {
      var btns = root.querySelectorAll('[data-tab-target]');
      var panels = root.querySelectorAll('.tab-panel');
      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-tab-target');
          btns.forEach(function (b) {
            var a = b === btn;
            b.classList.toggle('is-active', a);
            b.setAttribute('aria-selected', String(a));
          });
          panels.forEach(function (p) { p.classList.toggle('is-active', p.id === id); });
        });
      });
    });
  }

  function initAccordion() {
    document.querySelectorAll('.accordion-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.accordion-item');
        if (!item) return;
        var open = item.classList.contains('is-open');
        var group = item.closest('.accordion');
        if (group) {
          group.querySelectorAll('.accordion-item').forEach(function (o) {
            o.classList.remove('is-open');
            var b = o.querySelector('.accordion-trigger');
            if (b) b.setAttribute('aria-expanded', 'false');
          });
        }
        item.classList.toggle('is-open', !open);
        btn.setAttribute('aria-expanded', String(!open));
      });
    });
  }

  function initSliders() {
    document.querySelectorAll('[data-slider]').forEach(function (slider) {
      var slides = Array.from(slider.querySelectorAll('.slide'));
      var dots = Array.from(slider.querySelectorAll('.dot'));
      var prev = slider.querySelector('[data-prev]');
      var next = slider.querySelector('[data-next]');
      var idx = 0;
      function show(n) {
        if (!slides.length) return;
        idx = (n + slides.length) % slides.length;
        slides.forEach(function (s, i) { s.classList.toggle('is-active', i === idx); });
        dots.forEach(function (d, i) { d.classList.toggle('is-active', i === idx); d.setAttribute('aria-pressed', String(i === idx)); });
      }
      if (prev) prev.addEventListener('click', function () { show(idx - 1); });
      if (next) next.addEventListener('click', function () { show(idx + 1); });
      dots.forEach(function (d, i) { d.addEventListener('click', function () { show(i); }); });
    });
  }

  function initLightbox() {
    var box = document.getElementById('pb-lightbox');
    if (!box) return;
    var items = Array.from(document.querySelectorAll('[data-lb-src]'));
    if (!items.length) return;
    var img = box.querySelector('#lb-img');
    var title = box.querySelector('#lb-title');
    var cap = box.querySelector('#lb-cap');
    var closeBtn = box.querySelector('#lb-close');
    var prevBtn = box.querySelector('#lb-prev');
    var nextBtn = box.querySelector('#lb-next');
    var idx = 0;

    function openAt(n) {
      idx = (n + items.length) % items.length;
      var el = items[idx];
      img.src = el.getAttribute('data-lb-src');
      var im = el.querySelector('img');
      img.alt = im ? im.alt : '';
      title.textContent = el.getAttribute('data-lb-title') || '';
      cap.textContent = el.getAttribute('data-lb-cap') || '';
      box.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
    function closeLb() { box.classList.remove('is-open'); document.body.style.overflow = ''; }
    items.forEach(function (el, i) { el.addEventListener('click', function () { openAt(i); }); });
    if (closeBtn) closeBtn.addEventListener('click', closeLb);
    if (prevBtn) prevBtn.addEventListener('click', function () { openAt(idx - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { openAt(idx + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (!box.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') openAt(idx - 1);
      if (e.key === 'ArrowRight') openAt(idx + 1);
    });
  }

  function initOrderForm() {
    var form = document.getElementById('pb-order-form');
    if (!form) return;
    var msg = document.getElementById('pb-form-msg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lang = document.documentElement.getAttribute('lang') || DEFAULT_LANG;
      var name = (form.querySelector('#ord-name').value || '').trim();
      var contact = (form.querySelector('#ord-contact').value || '').trim();
      var sku = (form.querySelector('#ord-sku').value || '').trim();
      var qty = (form.querySelector('#ord-qty').value || '').trim();
      var note = (form.querySelector('#ord-note').value || '').trim();

      if (!name || !contact || !sku) {
        msg.className = 'form-msg is-visible is-error';
        msg.textContent = t('form.err', lang);
        return;
      }
      var lines = lang === 'en'
        ? ['Hello Pola & Bahan, I would like to inquire about a product (demo):', 'Name: ' + name, 'Contact: ' + contact, 'SKU / Item: ' + sku, 'Qty / Meters: ' + (qty || '-'), 'Notes: ' + (note || '-')]
        : ['Halo Pola & Bahan, saya ingin menanyakan produk berikut (pesan demo):', 'Nama: ' + name, 'Kontak: ' + contact, 'SKU / Item: ' + sku, 'Jumlah / Meter: ' + (qty || '-'), 'Catatan: ' + (note || '-')];
      msg.className = 'form-msg is-visible';
      msg.innerHTML = '';
      var p = document.createElement('p');
      p.style.margin = '0 0 0.45rem';
      p.textContent = t('form.ok', lang);
      var a = document.createElement('a');
      a.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = t('form.openWa', lang);
      msg.appendChild(p);
      msg.appendChild(a);
    });
  }

  function initReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!nodes.length || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.1 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLang();
    initHeader();
    initDrawer();
    initCatalogFilter();
    initTabs();
    initAccordion();
    initSliders();
    initLightbox();
    initOrderForm();
    initReveal();
  });
})();
