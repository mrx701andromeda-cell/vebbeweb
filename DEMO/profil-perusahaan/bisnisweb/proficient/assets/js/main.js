/* ==========================================================================
   NUSAFORMA — Vanilla JS Interactivity Engine (D049)
   Bilingual ID/EN | Mobile Drawer | Detail Tabs | Portfolio Filter | Lightbox
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'nusaforma_lang';
  var WA_NUMBER = '6281100000490';
  var I18N = window.NUSAFORMA_I18N || { id: {}, en: {} };
  var currentLang = 'id';

  function readLang() {
    try {
      var s = window.localStorage.getItem(STORAGE_KEY);
      if (s === 'id' || s === 'en') return s;
    } catch (e) { /* ignore */ }
    return 'id';
  }
  function saveLang(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  }
  function t(key) {
    var d = I18N[currentLang] || I18N.id || {};
    return Object.prototype.hasOwnProperty.call(d, key) ? d[key] : (I18N.id[key] || '');
  }

  function updateWaLinks() {
    var base = t('wa_prefill_base');
    document.querySelectorAll('[data-wa-link]').forEach(function (el) {
      var extra = el.getAttribute('data-wa-extra') || '';
      var msg = extra ? base + ' — ' + extra : base;
      el.setAttribute('href', 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg));
    });
  }

  function applyLang(lang) {
    if (lang !== 'id' && lang !== 'en') lang = 'id';
    currentLang = lang;
    saveLang(lang);
    document.documentElement.setAttribute('lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (v) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-placeholder'));
      if (v) el.setAttribute('placeholder', v);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-aria'));
      if (v) el.setAttribute('aria-label', v);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-alt'));
      if (v) el.setAttribute('alt', v);
    });

    var pageKey = document.body.getAttribute('data-page');
    if (pageKey) {
      var ttl = t('meta_' + pageKey + '_title');
      var desc = t('meta_' + pageKey + '_desc');
      if (ttl) document.title = ttl;
      var md = document.querySelector('meta[name="description"]');
      if (md && desc) md.setAttribute('content', desc);
    }

    document.querySelectorAll('.lang-btn').forEach(function (b) {
      var active = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    updateWaLinks();
    refreshLightboxCaption();
  }

  function initLang() {
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
    });
  }

  function initScroll() {
    var header = document.querySelector('.site-header');
    var topBtn = document.querySelector('.fab-top');
    function onScroll() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle('is-scrolled', y > 14);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 380);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (topBtn) {
      topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    }
  }

  function initDrawer() {
    var toggle = document.querySelector('.nav-toggle');
    var drawer = document.querySelector('.mobile-drawer');
    var backdrop = document.querySelector('.drawer-backdrop');
    var closeBtn = document.querySelector('.drawer-close');
    if (!toggle || !drawer || !backdrop) return;
    function open() {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      document.body.classList.add('drawer-open');
      toggle.setAttribute('aria-expanded', 'true');
      if (closeBtn) closeBtn.focus();
    }
    function close() {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      document.body.classList.remove('drawer-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
    toggle.addEventListener('click', open);
    backdrop.addEventListener('click', close);
    if (closeBtn) closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) close();
    });
  }

  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.1 });
    els.forEach(function (el) { io.observe(el); });
  }

  function initDetailTabs() {
    var btns = document.querySelectorAll('[data-detail-tab]');
    var panels = document.querySelectorAll('[data-detail-panel]');
    if (!btns.length || !panels.length) return;
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-detail-tab');
        btns.forEach(function (b) {
          var act = b === btn;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-selected', act ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          p.classList.toggle('is-hidden', p.getAttribute('data-detail-panel') !== target);
        });
      });
    });
  }

  function initPortfolioFilter() {
    var btns = document.querySelectorAll('[data-port-filter]');
    var cards = document.querySelectorAll('[data-port-cat]');
    if (!btns.length || !cards.length) return;
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-port-filter');
        btns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        cards.forEach(function (c) {
          c.classList.toggle('is-hidden', cat !== 'all' && c.getAttribute('data-port-cat') !== cat);
        });
      });
    });
  }

  function initFaq() {
    document.querySelectorAll('.faq-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq-item');
        if (!item) return;
        var next = !item.classList.contains('is-open');
        item.classList.toggle('is-open', next);
        btn.setAttribute('aria-expanded', next ? 'true' : 'false');
      });
    });
  }

  /* Lightbox 12 Plates */
  var lbEl, lbImg, lbTitle, lbCap, lbCounter, lbIdx = 0;
  var PLATES = [
    { file: '01-hq-atrium.webp', tKey: 'pl_01_t', cKey: 'pl_01_c' },
    { file: '02-studio-team.webp', tKey: 'pl_02_t', cKey: 'pl_02_c' },
    { file: '03-boardroom-fitout.webp', tKey: 'pl_03_t', cKey: 'pl_03_c' },
    { file: '04-modular-workspace.webp', tKey: 'pl_04_t', cKey: 'pl_04_c' },
    { file: '05-scale-model.webp', tKey: 'pl_05_t', cKey: 'pl_05_c' },
    { file: '06-tower-lobby.webp', tKey: 'pl_06_t', cKey: 'pl_06_c' },
    { file: '07-cobalt-wall-detail.webp', tKey: 'pl_07_t', cKey: 'pl_07_c' },
    { file: '08-team-model-detail.webp', tKey: 'pl_08_t', cKey: 'pl_08_c' },
    { file: '09-acoustic-panel-detail.webp', tKey: 'pl_09_t', cKey: 'pl_09_c' },
    { file: '10-focus-pods-detail.webp', tKey: 'pl_10_t', cKey: 'pl_10_c' },
    { file: '11-drafting-detail.webp', tKey: 'pl_11_t', cKey: 'pl_11_c' },
    { file: '12-lobby-lighting-detail.webp', tKey: 'pl_12_t', cKey: 'pl_12_c' }
  ];

  function imgBase() {
    var p = window.location.pathname || '';
    return (p.indexOf('/pages/') !== -1 || p.indexOf('\\pages\\') !== -1) ? '../assets/images/' : './assets/images/';
  }
  function refreshLightboxCaption() {
    if (!lbEl || !lbEl.classList.contains('is-open')) return;
    var pl = PLATES[lbIdx];
    if (!pl) return;
    if (lbTitle) lbTitle.textContent = t(pl.tKey);
    if (lbCap) lbCap.textContent = t(pl.cKey);
    if (lbCounter) lbCounter.textContent = String(lbIdx + 1).padStart(2, '0') + ' / 12';
  }
  function openLb(i) {
    if (!lbEl || !lbImg) return;
    lbIdx = ((i % PLATES.length) + PLATES.length) % PLATES.length;
    lbImg.setAttribute('src', imgBase() + PLATES[lbIdx].file);
    lbImg.setAttribute('alt', t(PLATES[lbIdx].tKey));
    lbEl.classList.add('is-open');
    document.body.classList.add('lightbox-open');
    refreshLightboxCaption();
  }
  function closeLb() {
    if (!lbEl) return;
    lbEl.classList.remove('is-open');
    document.body.classList.remove('lightbox-open');
  }
  function initLightbox() {
    lbEl = document.getElementById('lightbox');
    if (!lbEl) return;
    lbImg = document.getElementById('lightbox-img');
    lbTitle = document.getElementById('lightbox-title');
    lbCap = document.getElementById('lightbox-caption');
    lbCounter = document.getElementById('lightbox-counter');
    document.querySelectorAll('[data-lightbox-index]').forEach(function (tr) {
      tr.addEventListener('click', function () { openLb(Number(tr.getAttribute('data-lightbox-index')) || 0); });
    });
    lbEl.querySelector('.lightbox-close').addEventListener('click', closeLb);
    lbEl.querySelector('.lightbox-prev').addEventListener('click', function () { openLb(lbIdx - 1); });
    lbEl.querySelector('.lightbox-next').addEventListener('click', function () { openLb(lbIdx + 1); });
    lbEl.addEventListener('click', function (e) { if (e.target === lbEl) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (!lbEl.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') openLb(lbIdx - 1);
      if (e.key === 'ArrowRight') openLb(lbIdx + 1);
    });
  }

  function initInquiry() {
    var form = document.getElementById('nf-inquiry-form');
    if (!form) return;
    var errEl = document.getElementById('nf-inq-error');
    var sumEl = document.getElementById('nf-inq-summary');
    var sumText = document.getElementById('nf-inq-summary-text');
    var sumWa = document.getElementById('nf-inq-summary-wa');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('nf-name') || {}).value.trim();
      var contact = (document.getElementById('nf-contact') || {}).value.trim();
      var service = (document.getElementById('nf-service') || {}).value;
      var notes = (document.getElementById('nf-notes') || {}).value.trim();
      if (!name || !contact) {
        errEl.textContent = t('inq_err');
        errEl.classList.remove('is-hidden');
        sumEl.classList.add('is-hidden');
        return;
      }
      errEl.classList.add('is-hidden');
      var lines = currentLang === 'en'
        ? ['Nusaforma — Project Inquiry (Demo)', 'Name: ' + name, 'Contact: ' + contact, 'Service: ' + service, 'Notes: ' + (notes || '-')]
        : ['Nusaforma — Permintaan Proyek (Demo)', 'Nama: ' + name, 'Kontak: ' + contact, 'Layanan: ' + service, 'Catatan: ' + (notes || '-')];
      var payload = lines.join('\n');
      sumText.textContent = payload;
      sumWa.setAttribute('href', 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(payload));
      sumEl.classList.remove('is-hidden');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLang();
    initScroll();
    initDrawer();
    initReveal();
    initDetailTabs();
    initPortfolioFilter();
    initFaq();
    initLightbox();
    initInquiry();
    applyLang(readLang());
  });
})();
