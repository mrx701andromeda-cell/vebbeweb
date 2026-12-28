/* Awan Teduh Villa (D066) — Vanilla JS Interaction & Bilingual Engine */
(function () {
  'use strict';

  var STORAGE_KEY = 'awan_teduh_lang';
  var WA_NUMBER = '6281234567890'; // Demo placeholder — replace in README_PANDUAN_PENGGANTIAN.md
  var DEFAULT_LANG = 'id';

  function getDict() {
    return window.AT_TRANSLATIONS || { id: {}, en: {} };
  }

  function getSavedLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'id' || saved === 'en') return saved;
    } catch (_) {}
    return DEFAULT_LANG;
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  function t(key, lang) {
    var dict = getDict();
    var active = lang || document.documentElement.getAttribute('lang') || DEFAULT_LANG;
    if (dict[active] && dict[active][key] !== undefined) return dict[active][key];
    if (dict[DEFAULT_LANG] && dict[DEFAULT_LANG][key] !== undefined) return dict[DEFAULT_LANG][key];
    return null;
  }

  function applyLanguage(lang) {
    var active = lang === 'en' ? 'en' : 'id';
    document.documentElement.setAttribute('lang', active);
    saveLang(active);

    // Update toggle buttons
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var isMatch = btn.getAttribute('data-lang-btn') === active;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    // Update text content
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n'), active);
      if (val !== null) el.textContent = val;
    });

    // Update HTML placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-placeholder'), active);
      if (val !== null) el.setAttribute('placeholder', val);
    });

    // Update alt text
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-alt'), active);
      if (val !== null) el.setAttribute('alt', val);
    });

    // Update aria-label
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-aria'), active);
      if (val !== null) el.setAttribute('aria-label', val);
    });

    // Update page SEO title & description when page key is declared
    var pageKey = document.body.getAttribute('data-page');
    if (pageKey) {
      var titleVal = t('meta.' + pageKey + '.title', active);
      var descVal = t('meta.' + pageKey + '.desc', active);
      if (titleVal) document.title = titleVal;
      if (descVal) {
        var metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', descVal);
      }
      var ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle && titleVal) ogTitle.setAttribute('content', titleVal);
      var ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc && descVal) ogDesc.setAttribute('content', descVal);
    }

    // Update WhatsApp prefilled message links
    var waMsg = t('common.waPrefill', active);
    if (waMsg) {
      document.querySelectorAll('[data-wa-link]').forEach(function (link) {
        link.setAttribute('href', 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(waMsg));
      });
    }
  }

  function initLangSwitch() {
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-lang-btn'));
      });
    });
    applyLanguage(getSavedLang());
  }

  function initStickyHeader() {
    var header = document.querySelector('.site-header');
    var backTop = document.querySelector('.back-top');
    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (backTop) backTop.classList.toggle('is-visible', y > 360);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (backTop) {
      backTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function initDropdowns() {
    var dropdowns = document.querySelectorAll('.nav-dropdown');
    dropdowns.forEach(function (dd) {
      var btn = dd.querySelector('.nav-dropdown-btn');
      if (!btn) return;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = dd.classList.contains('is-open');
        dropdowns.forEach(function (other) {
          other.classList.remove('is-open');
          var ob = other.querySelector('.nav-dropdown-btn');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        });
        dd.classList.toggle('is-open', !open);
        btn.setAttribute('aria-expanded', String(!open));
      });
    });
    document.addEventListener('click', function () {
      dropdowns.forEach(function (dd) {
        dd.classList.remove('is-open');
        var btn = dd.querySelector('.nav-dropdown-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        dropdowns.forEach(function (dd) {
          dd.classList.remove('is-open');
          var btn = dd.querySelector('.nav-dropdown-btn');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
      }
    });
  }

  function initMobileDrawer() {
    var toggle = document.querySelector('.menu-toggle');
    var drawer = document.querySelector('.mobile-drawer');
    if (!toggle || !drawer) return;
    var closeBtn = drawer.querySelector('.mobile-close');
    var backdrop = drawer.querySelector('.mobile-backdrop');

    function setOpen(state) {
      drawer.classList.toggle('is-open', state);
      toggle.setAttribute('aria-expanded', String(state));
      document.body.style.overflow = state ? 'hidden' : '';
    }
    toggle.addEventListener('click', function () { setOpen(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setOpen(false); });
    if (backdrop) backdrop.addEventListener('click', function () { setOpen(false); });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
    });
  }

  function initFilters() {
    document.querySelectorAll('[data-filter-group]').forEach(function (group) {
      var groupName = group.getAttribute('data-filter-group');
      var buttons = group.querySelectorAll('[data-filter]');
      var items = document.querySelectorAll('[data-filter-target="' + groupName + '"]');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var filter = btn.getAttribute('data-filter');
          buttons.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
          });
          items.forEach(function (item) {
            var cats = (item.getAttribute('data-category') || '').split(/\s+/);
            var show = filter === 'all' || cats.indexOf(filter) !== -1;
            item.classList.toggle('is-hidden', !show);
          });
        });
      });
    });
  }

  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (root) {
      var buttons = root.querySelectorAll('[data-tab-target]');
      var panels = root.querySelectorAll('.tab-panel');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var targetId = btn.getAttribute('data-tab-target');
          buttons.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-selected', String(active));
          });
          panels.forEach(function (p) {
            p.classList.toggle('is-active', p.id === targetId);
          });
        });
      });
    });
  }

  function initAccordion() {
    document.querySelectorAll('.accordion-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.accordion-item');
        if (!item) return;
        var isOpen = item.classList.contains('is-open');
        var group = item.closest('.accordion');
        if (group) {
          group.querySelectorAll('.accordion-item').forEach(function (other) {
            other.classList.remove('is-open');
            var ob = other.querySelector('.accordion-trigger');
            if (ob) ob.setAttribute('aria-expanded', 'false');
          });
        }
        item.classList.toggle('is-open', !isOpen);
        btn.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  function initSliders() {
    document.querySelectorAll('[data-slider]').forEach(function (slider) {
      var slides = Array.from(slider.querySelectorAll('.testimonial-slide'));
      var dots = Array.from(slider.querySelectorAll('.slider-dot'));
      var prev = slider.querySelector('[data-slide-prev]');
      var next = slider.querySelector('[data-slide-next]');
      var idx = 0;

      function show(n) {
        if (!slides.length) return;
        idx = (n + slides.length) % slides.length;
        slides.forEach(function (s, i) { s.classList.toggle('is-active', i === idx); });
        dots.forEach(function (d, i) {
          d.classList.toggle('is-active', i === idx);
          d.setAttribute('aria-pressed', String(i === idx));
        });
      }
      if (prev) prev.addEventListener('click', function () { show(idx - 1); });
      if (next) next.addEventListener('click', function () { show(idx + 1); });
      dots.forEach(function (d, i) { d.addEventListener('click', function () { show(i); }); });

      var startX = 0;
      slider.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
      slider.addEventListener('touchend', function (e) {
        var diff = e.changedTouches[0].clientX - startX;
        if (Math.abs(diff) > 48) show(diff < 0 ? idx + 1 : idx - 1);
      }, { passive: true });
    });
  }

  function initLightbox() {
    var box = document.getElementById('at-lightbox');
    if (!box) return;
    var items = Array.from(document.querySelectorAll('[data-lightbox-src]'));
    if (!items.length) return;

    var imgEl = box.querySelector('#lb-img');
    var titleEl = box.querySelector('#lb-title');
    var capEl = box.querySelector('#lb-caption');
    var closeBtn = box.querySelector('#lb-close');
    var prevBtn = box.querySelector('#lb-prev');
    var nextBtn = box.querySelector('#lb-next');
    var current = 0;

    function openAt(index) {
      current = (index + items.length) % items.length;
      var el = items[current];
      var src = el.getAttribute('data-lightbox-src');
      var titleElInner = el.querySelector('[data-lb-title]');
      var capElInner = el.querySelector('[data-lb-caption]');
      var imgInner = el.querySelector('img');
      imgEl.src = src;
      imgEl.alt = imgInner ? imgInner.alt : '';
      titleEl.textContent = titleElInner ? titleElInner.textContent : '';
      capEl.textContent = capElInner ? capElInner.textContent : '';
      box.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
    function closeLb() {
      box.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    items.forEach(function (el, i) {
      el.addEventListener('click', function () { openAt(i); });
    });
    if (closeBtn) closeBtn.addEventListener('click', closeLb);
    if (prevBtn) prevBtn.addEventListener('click', function () { openAt(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { openAt(current + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) closeLb(); });
    document.addEventListener('keydown', function (e) {
      if (!box.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') openAt(current - 1);
      if (e.key === 'ArrowRight') openAt(current + 1);
    });
  }

  function initInquiryForm() {
    var form = document.getElementById('at-inquiry-form');
    if (!form) return;
    var feedback = document.getElementById('at-form-feedback');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lang = document.documentElement.getAttribute('lang') || DEFAULT_LANG;
      var name = (form.querySelector('#guest-name').value || '').trim();
      var contact = (form.querySelector('#guest-contact').value || '').trim();
      var unit = (form.querySelector('#guest-unit').value || '').trim();
      var checkin = (form.querySelector('#guest-checkin').value || '').trim();
      var nights = (form.querySelector('#guest-nights').value || '').trim();
      var note = (form.querySelector('#guest-note').value || '').trim();

      if (!name || !contact || !checkin) {
        feedback.className = 'form-feedback is-visible is-error';
        feedback.textContent = t('form.errorMissing', lang) || 'Mohon lengkapi nama, kontak, dan tanggal rencana check-in.';
        return;
      }

      var summaryLines = lang === 'en'
        ? [
            'Hello Awan Teduh Villa, I would like to inquire about availability (demo request):',
            'Name: ' + name,
            'Contact: ' + contact,
            'Unit: ' + unit,
            'Check-in: ' + checkin,
            'Nights: ' + (nights || '-'),
            'Notes: ' + (note || '-')
          ]
        : [
            'Halo Awan Teduh Villa, saya ingin menanyakan ketersediaan unit (permintaan demo):',
            'Nama: ' + name,
            'Kontak: ' + contact,
            'Unit: ' + unit,
            'Check-in: ' + checkin,
            'Durasi malam: ' + (nights || '-'),
            'Catatan: ' + (note || '-')
          ];

      var waHref = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(summaryLines.join('\n'));
      feedback.className = 'form-feedback is-visible';
      feedback.innerHTML = '';
      var msgP = document.createElement('p');
      msgP.style.margin = '0 0 0.5rem';
      msgP.textContent = t('form.successNote', lang) || 'Ringkasan permintaan Anda siap dikirim melalui WhatsApp.';
      var link = document.createElement('a');
      link.href = waHref;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = t('form.openWa', lang) || 'Buka ringkasan di WhatsApp';
      feedback.appendChild(msgP);
      feedback.appendChild(link);
    });
  }

  function initReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLangSwitch();
    initStickyHeader();
    initDropdowns();
    initMobileDrawer();
    initFilters();
    initTabs();
    initAccordion();
    initSliders();
    initLightbox();
    initInquiryForm();
    initReveal();
  });
})();
