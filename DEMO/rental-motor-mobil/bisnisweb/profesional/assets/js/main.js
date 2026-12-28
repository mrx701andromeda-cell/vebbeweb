/* ==========================================================================
   ARAH MOBILITY — Vanilla JS Interactive & Bilingual Engine (D064)
   No external dependencies · Car-Only Rental Demo (Mobil Saja)
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'arah_mobility_lang';
  var DEFAULT_LANG = 'id';
  var WA_NUMBER = '6281398765432';
  var currentLang = DEFAULT_LANG;
  var lightboxItems = [];
  var lightboxIndex = 0;

  function dict() {
    var all = window.AM_TRANSLATIONS || {};
    return all[currentLang] || all[DEFAULT_LANG] || {};
  }

  function t(key) {
    var d = dict();
    return Object.prototype.hasOwnProperty.call(d, key) ? d[key] : '';
  }

  function getSavedLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'id' || saved === 'en') return saved;
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function saveLang(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function setMeta(selector, value) {
    if (!value) return;
    var el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
  }

  function applyLanguage(lang) {
    currentLang = (lang === 'en') ? 'en' : 'id';
    document.documentElement.setAttribute('lang', currentLang);
    saveLang(currentLang);

    // Language switch buttons
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    // Dynamic page SEO metadata
    var page = document.body.getAttribute('data-page') || 'home';
    var seoTitle = t('seo.' + page + '.title');
    var seoDesc = t('seo.' + page + '.desc');
    if (seoTitle) {
      document.title = seoTitle;
      setMeta('meta[property="og:title"]', seoTitle);
      setMeta('meta[name="twitter:title"]', seoTitle);
    }
    if (seoDesc) {
      setMeta('meta[name="description"]', seoDesc);
      setMeta('meta[property="og:description"]', seoDesc);
      setMeta('meta[name="twitter:description"]', seoDesc);
    }
    setMeta('meta[property="og:locale"]', currentLang === 'en' ? 'en_US' : 'id_ID');

    // Text nodes
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n'));
      if (val) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-placeholder'));
      if (val) el.setAttribute('placeholder', val);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-aria'));
      if (val) el.setAttribute('aria-label', val);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-alt'));
      if (val) el.setAttribute('alt', val);
    });

    // WhatsApp prefilled message
    var waMsg = t('common.waMessage') || 'Halo Arah Mobility, saya ingin menanyakan ketersediaan sewa mobil.';
    var waUrl = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(waMsg);
    document.querySelectorAll('[data-wa-link]').forEach(function (a) {
      a.setAttribute('href', waUrl);
    });

    // Refresh lightbox caption if open
    var lb = document.getElementById('am-lightbox');
    if (lb && lb.classList.contains('is-open')) renderLightbox();
  }

  function initLangSwitch() {
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-lang-btn'));
      });
    });
  }

  function initActiveNav() {
    var page = document.body.getAttribute('data-page') || 'home';
    document.querySelectorAll('[data-nav-page]').forEach(function (el) {
      var list = (el.getAttribute('data-nav-page') || '').split(',');
      var active = list.indexOf(page) !== -1;
      el.classList.toggle('is-active', active);
      if (active && el.tagName === 'A') el.setAttribute('aria-current', 'page');
    });
  }

  function initHeaderAndDrawer() {
    var header = document.querySelector('.site-header');
    var topBtn = document.querySelector('.back-to-top');
    window.addEventListener('scroll', function () {
      var y = window.scrollY || 0;
      if (header) header.classList.toggle('is-scrolled', y > 16);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 360);
    }, { passive: true });

    if (topBtn) {
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Desktop dropdown toggle for click/touch
    document.querySelectorAll('.nav-dropdown').forEach(function (dd) {
      var btn = dd.querySelector('.nav-dropdown-btn');
      if (!btn) return;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = dd.classList.contains('is-open');
        document.querySelectorAll('.nav-dropdown.is-open').forEach(function (other) {
          other.classList.remove('is-open');
          var b = other.querySelector('.nav-dropdown-btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
        dd.classList.toggle('is-open', !open);
        btn.setAttribute('aria-expanded', !open ? 'true' : 'false');
      });
    });

    document.addEventListener('click', function () {
      document.querySelectorAll('.nav-dropdown.is-open').forEach(function (dd) {
        dd.classList.remove('is-open');
        var b = dd.querySelector('.nav-dropdown-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
    });

    // Mobile drawer
    var openBtn = document.querySelector('.mobile-toggle');
    var closeBtn = document.querySelector('.drawer-close');
    var drawer = document.getElementById('mobile-drawer');
    var backdrop = document.querySelector('.mobile-backdrop');

    function setDrawer(open) {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (openBtn) openBtn.addEventListener('click', function () { setDrawer(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
    if (backdrop) backdrop.addEventListener('click', function () { setDrawer(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        setDrawer(false);
        closeLightbox();
      }
    });
  }

  function initFilters() {
    document.querySelectorAll('[data-filter-group]').forEach(function (bar) {
      var group = bar.getAttribute('data-filter-group');
      var buttons = bar.querySelectorAll('[data-filter-value]');
      var items = document.querySelectorAll('[data-filter-item="' + group + '"]');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var val = btn.getAttribute('data-filter-value');
          buttons.forEach(function (b) {
            var act = b === btn;
            b.classList.toggle('is-active', act);
            b.setAttribute('aria-pressed', act ? 'true' : 'false');
          });
          items.forEach(function (item) {
            var cats = (item.getAttribute('data-category') || '').split(',');
            var show = val === 'all' || cats.indexOf(val) !== -1;
            item.classList.toggle('is-hidden', !show);
          });
        });
      });
    });
  }

  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (wrap) {
      var buttons = wrap.querySelectorAll('[data-tab-target]');
      var panels = wrap.querySelectorAll('[data-tab-panel]');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = btn.getAttribute('data-tab-target');
          buttons.forEach(function (b) {
            var act = b === btn;
            b.classList.toggle('is-active', act);
            b.setAttribute('aria-selected', act ? 'true' : 'false');
          });
          panels.forEach(function (p) {
            p.classList.toggle('is-active', p.getAttribute('data-tab-panel') === target);
          });
        });
      });
    });
  }

  function initAccordion() {
    document.querySelectorAll('.accordion-item').forEach(function (item) {
      var trigger = item.querySelector('.accordion-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function () {
        var open = item.classList.contains('is-open');
        item.classList.toggle('is-open', !open);
        trigger.setAttribute('aria-expanded', !open ? 'true' : 'false');
      });
    });
  }

  function initSliders() {
    document.querySelectorAll('[data-slider]').forEach(function (shell) {
      var slides = shell.querySelectorAll('.slide-item');
      var dots = shell.querySelectorAll('.slider-dot');
      var prev = shell.querySelector('[data-slider-prev]');
      var next = shell.querySelector('[data-slider-next]');
      var idx = 0;

      function show(i) {
        if (!slides.length) return;
        idx = (i + slides.length) % slides.length;
        slides.forEach(function (s, n) { s.classList.toggle('is-active', n === idx); });
        dots.forEach(function (d, n) {
          d.classList.toggle('is-active', n === idx);
          d.setAttribute('aria-selected', n === idx ? 'true' : 'false');
        });
      }

      if (prev) prev.addEventListener('click', function () { show(idx - 1); });
      if (next) next.addEventListener('click', function () { show(idx + 1); });
      dots.forEach(function (d, n) { d.addEventListener('click', function () { show(n); }); });

      // Basic touch swipe
      var startX = 0;
      shell.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
      shell.addEventListener('touchend', function (e) {
        var dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 48) show(dx < 0 ? idx + 1 : idx - 1);
      }, { passive: true });
    });
  }

  function ensureLightboxEl() {
    var lb = document.getElementById('am-lightbox');
    if (lb) return lb;
    lb = document.createElement('div');
    lb.id = 'am-lightbox';
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML =
      '<div class="lightbox-dialog">' +
      '  <div class="lightbox-media">' +
      '    <button type="button" class="lightbox-close" aria-label="Tutup">&times;</button>' +
      '    <button type="button" class="lightbox-nav lightbox-prev" aria-label="Sebelumnya">&#8249;</button>' +
      '    <img src="" alt="" />' +
      '    <button type="button" class="lightbox-nav lightbox-next" aria-label="Berikutnya">&#8250;</button>' +
      '  </div>' +
      '  <div class="lightbox-caption">' +
      '    <div class="lightbox-top">' +
      '      <span class="lightbox-title"></span>' +
      '      <span class="lightbox-counter"></span>' +
      '    </div>' +
      '    <p class="body-muted" style="color:#c6cdc9;font-size:0.86rem;"></p>' +
      '  </div>' +
      '</div>';
    document.body.appendChild(lb);

    lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
    lb.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    lb.querySelector('.lightbox-prev').addEventListener('click', function () { stepLightbox(-1); });
    lb.querySelector('.lightbox-next').addEventListener('click', function () { stepLightbox(1); });
    return lb;
  }

  function renderLightbox() {
    var lb = document.getElementById('am-lightbox');
    if (!lb || !lightboxItems.length) return;
    var item = lightboxItems[lightboxIndex];
    var img = lb.querySelector('img');
    img.src = item.src;
    img.alt = t(item.titleKey) || item.titleFallback || '';
    lb.querySelector('.lightbox-title').textContent = t(item.titleKey) || item.titleFallback || '';
    lb.querySelector('.lightbox-caption p').textContent = t(item.descKey) || item.descFallback || '';
    lb.querySelector('.lightbox-counter').textContent = (lightboxIndex + 1) + ' / ' + lightboxItems.length;
  }

  function stepLightbox(delta) {
    if (!lightboxItems.length) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    renderLightbox();
  }

  function closeLightbox() {
    var lb = document.getElementById('am-lightbox');
    if (!lb) return;
    lb.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function initLightbox() {
    var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-src]'));
    if (!triggers.length) return;
    lightboxItems = triggers.map(function (el) {
      return {
        src: el.getAttribute('data-lightbox-src'),
        titleKey: el.getAttribute('data-lightbox-title-key') || '',
        descKey: el.getAttribute('data-lightbox-desc-key') || '',
        titleFallback: el.querySelector('img') ? el.querySelector('img').getAttribute('alt') : '',
        descFallback: ''
      };
    });

    triggers.forEach(function (el, idx) {
      el.addEventListener('click', function () {
        ensureLightboxEl();
        lightboxIndex = idx;
        renderLightbox();
        document.getElementById('am-lightbox').classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });

    document.addEventListener('keydown', function (e) {
      var lb = document.getElementById('am-lightbox');
      if (!lb || !lb.classList.contains('is-open')) return;
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  function initInquiryForm() {
    var form = document.getElementById('am-inquiry-form');
    if (!form) return;
    var result = document.getElementById('am-form-result');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      var name = form.querySelector('#am-name');
      var phone = form.querySelector('#am-phone');
      var date = form.querySelector('#am-date');
      var unit = form.querySelector('#am-unit');
      var service = form.querySelector('#am-service');

      [name, phone, date].forEach(function (input) {
        if (!input) return;
        var field = input.closest('.form-field');
        var valid = input.value.trim().length > 1;
        if (input === phone) valid = /^[0-9+\-\s]{8,18}$/.test(input.value.trim());
        field.classList.toggle('has-error', !valid);
        if (!valid) ok = false;
      });

      if (!ok || !result) return;
      var summaryTitle = t('form.resTitle') || 'Ringkasan Permintaan (Demo Frontend)';
      var summaryNote = t('form.resNote') || 'Data tidak dikirim ke server atau database.';
      var waLinkText = t('form.resWa') || 'Lanjutkan via WhatsApp';
      var textMsg = 'Halo Arah Mobility, nama saya ' + name.value.trim() +
        ' (' + phone.value.trim() + '). Rencana sewa mobil: ' +
        (unit ? unit.value : '') + ' | ' + (service ? service.value : '') +
        ' | Mulai: ' + date.value;

      result.innerHTML =
        '<strong>' + summaryTitle + '</strong>' +
        '<p class="body-muted" style="margin-top:6px;">' +
        escapeHtml(name.value.trim()) + ' · ' + escapeHtml(phone.value.trim()) +
        ' · ' + escapeHtml(unit ? unit.value : '') + ' · ' + escapeHtml(date.value) +
        '</p>' +
        '<p class="body-muted" style="margin-top:6px;font-size:0.8rem;">' + summaryNote + '</p>' +
        '<div style="margin-top:12px;"><a class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer" href="https://wa.me/' +
        WA_NUMBER + '?text=' + encodeURIComponent(textMsg) + '">' + waLinkText + '</a></div>';
      result.classList.add('is-visible');
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function init() {
    initLangSwitch();
    initActiveNav();
    initHeaderAndDrawer();
    initFilters();
    initTabs();
    initAccordion();
    initSliders();
    initLightbox();
    initReveal();
    initInquiryForm();
    applyLanguage(getSavedLang());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
