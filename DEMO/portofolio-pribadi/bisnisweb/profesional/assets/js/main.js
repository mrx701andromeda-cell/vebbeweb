/**
 * Bima Santosa — D070 Portfolio Monograph
 * Core Frontend Interaction Script (Vanilla ES6, zero dependencies)
 * Works smoothly via HTTP/HTTPS and direct local file:// extraction.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'bs_lang';
  var WA_PHONE = '6281234567890'; // GANTI dengan nomor WhatsApp asli (format internasional tanpa +)

  // Inline SVG Pictogram Sprite so <use href="#pic-..."> works seamlessly on file:// too
  var PICTOGRAM_SPRITE = [
    '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">',
    '<symbol id="pic-home" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16"/><path d="M6 20V10a6 6 0 0 1 12 0v10"/><circle cx="12" cy="12" r="2" fill="#A64B32" stroke="none"/></symbol>',
    '<symbol id="pic-about" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.866 3.134-6.5 7-6.5s7 2.634 7 6.5"/></symbol>',
    '<symbol id="pic-skills" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="3.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="3.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1" stroke="#A64B32"/></symbol>',
    '<symbol id="pic-services" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16M4 19h16"/><path d="M7 5v14M12 5v14M17 5v14"/><circle cx="12" cy="12" r="2" fill="#A64B32" stroke="none"/></symbol>',
    '<symbol id="pic-portfolio" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="M7 16l3.5-4 3 3 2.5-3 2 4"/><circle cx="8" cy="8.5" r="1.4" fill="#A64B32" stroke="none"/></symbol>',
    '<symbol id="pic-case" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v15"/><path d="M12 6c-2.5-1.5-5.5-1.5-8.5 0v13c3-1.5 6-1.5 8.5 0"/><path d="M12 6c2.5-1.5 5.5-1.5 8.5 0v13c-3-1.5-6-1.5-8.5 0"/><line x1="15" y1="10" x2="18" y2="10" stroke="#A64B32"/></symbol>',
    '<symbol id="pic-experience" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="4" x2="7" y2="20"/><circle cx="7" cy="7" r="2" fill="#A64B32" stroke="none"/><circle cx="7" cy="17" r="1.8"/><line x1="12" y1="7" x2="20" y2="7"/><line x1="12" y1="12" x2="18" y2="12"/><line x1="12" y1="17" x2="20" y2="17"/></symbol>',
    '<symbol id="pic-education" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5L12 5l9 4.5-9 4.5-9-4.5z"/><path d="M6.5 11.5v5c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-5"/><line x1="21" y1="9.5" x2="21" y2="15" stroke="#A64B32"/></symbol>',
    '<symbol id="pic-process" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 14-5.2"/><path d="M20 12a8 8 0 0 1-14 5.2"/><circle cx="12" cy="12" r="2.2" fill="#A64B32" stroke="none"/><path d="M18 4v3.2h-3.2"/><path d="M6 20v-3.2h3.2"/></symbol>',
    '<symbol id="pic-clients" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.2" cy="12" r="5.2"/><circle cx="14.8" cy="12" r="5.2" stroke="#A64B32"/></symbol>',
    '<symbol id="pic-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/></symbol>',
    '<symbol id="pic-expand" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></symbol>',
    '<symbol id="pic-wa" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></symbol>',
    '<symbol id="pic-brand-mark" viewBox="0 0 40 40" fill="none"><path d="M8 33V15C8 9.477 12.477 5 18 5H22C27.523 5 32 9.477 32 15V33" stroke="currentColor" stroke-width="1.8"/><path d="M14 33V16C14 12.686 16.686 10 20 10C23.314 10 26 12.686 26 16C26 19.314 23.314 21.5 19.5 21.5H14" stroke="currentColor" stroke-width="1.6"/><path d="M19.5 21.5C23.8 21.5 26.8 23.6 26.8 27.1C26.8 30.4 24.1 33 19.8 33H14" stroke="#A64B32" stroke-width="1.8"/><line x1="5" y1="36.5" x2="35" y2="36.5" stroke="#A64B32" stroke-width="1.6"/></symbol>',
    '</svg>'
  ].join('');

  function injectSprite() {
    if (!document.getElementById('bs-pictogram-sprite')) {
      var div = document.createElement('div');
      div.id = 'bs-pictogram-sprite';
      div.innerHTML = PICTOGRAM_SPRITE;
      document.body.insertBefore(div, document.body.firstChild);
    }
  }

  /* ------------------------------------------------------------------------
     1. BILINGUAL SYSTEM (ID default, persisted in localStorage)
     ------------------------------------------------------------------------ */
  function getDict(lang) {
    var src = window.BS_TRANSLATIONS || {};
    return src[lang] || src.id || {};
  }

  function getCurrentLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'id') return saved;
    } catch (e) { /* storage disabled */ }
    return 'id';
  }

  function applyLanguage(lang) {
    var dict = getDict(lang);
    document.documentElement.lang = lang;

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* ignore */ }

    // Update page title & meta description dynamically
    var pageKey = document.body.getAttribute('data-page');
    if (pageKey) {
      if (dict[pageKey + '.metaTitle']) {
        document.title = dict[pageKey + '.metaTitle'];
      }
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && dict[pageKey + '.metaDesc']) {
        metaDesc.setAttribute('content', dict[pageKey + '.metaDesc']);
      }
    }

    // Text / HTML elements
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (el.hasAttribute('data-i18n-html')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    // Inline bilingual blocks (<span data-lang="id">...</span><span data-lang="en">...</span>)
    document.querySelectorAll('[data-lang]').forEach(function (el) {
      var target = el.getAttribute('data-lang');
      el.hidden = target !== lang;
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    // Aria labels
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    // Update language switch active states
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var bLang = btn.getAttribute('data-set-lang');
      var active = bLang === lang;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.classList.toggle('is-active', active);
    });

    // Update WhatsApp links with contextual translated prefill
    var waMsg = encodeURIComponent(dict['ui.waMsg'] || 'Halo Bima Santosa');
    document.querySelectorAll('[data-wa-link]').forEach(function (a) {
      a.setAttribute('href', 'https://wa.me/' + WA_PHONE + '?text=' + waMsg);
    });

    // Refresh portfolio count text if present
    updateFilterCount();
  }

  /* ------------------------------------------------------------------------
     2. MOBILE EDITORIAL DRAWER
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    var openBtn = document.querySelector('[data-drawer-open]');
    var closeBtn = document.querySelector('[data-drawer-close]');
    var drawer = document.getElementById('mobile-drawer');
    if (!openBtn || !drawer) return;

    function open() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    openBtn.addEventListener('click', open);
    if (closeBtn) closeBtn.addEventListener('click', close);
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', close);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) close();
    });
  }

  /* ------------------------------------------------------------------------
     3. PORTFOLIO CATEGORY FILTER
     ------------------------------------------------------------------------ */
  function updateFilterCount() {
    var counter = document.getElementById('filter-count');
    if (!counter) return;
    var cards = document.querySelectorAll('[data-filter-item]');
    var visible = 0;
    cards.forEach(function (c) {
      if (!c.classList.contains('is-hidden')) visible++;
    });
    var lang = getCurrentLang();
    var dict = getDict(lang);
    counter.textContent = (dict['port.showing'] || 'Menampilkan') + ' ' + visible + ' ' + (dict['port.of'] || 'dari') + ' ' + cards.length + ' ' + (dict['port.works'] || 'karya');
  }

  function initFilters() {
    var btns = document.querySelectorAll('[data-filter-btn]');
    if (!btns.length) return;

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter-btn');
        btns.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        document.querySelectorAll('[data-filter-item]').forEach(function (card) {
          var itemCat = card.getAttribute('data-filter-item');
          var show = cat === 'all' || itemCat === cat;
          card.classList.toggle('is-hidden', !show);
        });
        updateFilterCount();
      });
    });
    updateFilterCount();
  }

  /* ------------------------------------------------------------------------
     4. INTERACTIVE TABS
     ------------------------------------------------------------------------ */
  function initTabs() {
    document.querySelectorAll('[data-tab-group]').forEach(function (group) {
      var buttons = group.querySelectorAll('[role="tab"]');
      var panels = group.querySelectorAll('[role="tabpanel"]');

      function activate(targetId) {
        buttons.forEach(function (btn) {
          var isActive = btn.getAttribute('aria-controls') === targetId;
          btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
          btn.classList.toggle('is-active', isActive);
        });
        panels.forEach(function (panel) {
          panel.classList.toggle('is-active', panel.id === targetId);
        });
      }

      buttons.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          activate(btn.getAttribute('aria-controls'));
        });
        btn.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            var nextIdx = e.key === 'ArrowRight' ? (idx + 1) % buttons.length : (idx - 1 + buttons.length) % buttons.length;
            buttons[nextIdx].focus();
            activate(buttons[nextIdx].getAttribute('aria-controls'));
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. TESTIMONIAL SLIDER
     ------------------------------------------------------------------------ */
  function initSlider() {
    document.querySelectorAll('[data-slider]').forEach(function (slider) {
      var slides = slider.querySelectorAll('[data-slide]');
      var dots = slider.querySelectorAll('[data-slide-dot]');
      var prev = slider.querySelector('[data-slide-prev]');
      var next = slider.querySelector('[data-slide-next]');
      if (!slides.length) return;

      var index = 0;
      var touchStartX = 0;

      function go(i) {
        index = (i + slides.length) % slides.length;
        slides.forEach(function (s, idx) {
          s.classList.toggle('is-active', idx === index);
        });
        dots.forEach(function (d, idx) {
          d.classList.toggle('is-active', idx === index);
          d.setAttribute('aria-selected', idx === index ? 'true' : 'false');
        });
      }

      if (prev) prev.addEventListener('click', function () { go(index - 1); });
      if (next) next.addEventListener('click', function () { go(index + 1); });
      dots.forEach(function (d, idx) {
        d.addEventListener('click', function () { go(idx); });
      });

      slider.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      slider.addEventListener('touchend', function (e) {
        var diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 45) go(diff > 0 ? index + 1 : index - 1);
      }, { passive: true });
    });
  }

  /* ------------------------------------------------------------------------
     6. FAQ ACCORDION
     ------------------------------------------------------------------------ */
  function initAccordion() {
    document.querySelectorAll('.faq-item').forEach(function (item) {
      var trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function () {
        var isOpen = item.classList.contains('is-open');
        var list = item.closest('.faq-list');
        if (list) {
          list.querySelectorAll('.faq-item').forEach(function (other) {
            if (other !== item) {
              other.classList.remove('is-open');
              var t = other.querySelector('.faq-trigger');
              if (t) t.setAttribute('aria-expanded', 'false');
            }
          });
        }
        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. FULLSCREEN GALLERY LIGHTBOX
     ------------------------------------------------------------------------ */
  function initLightbox() {
    var modal = document.getElementById('lightbox-modal');
    if (!modal) return;

    var imgEl = modal.querySelector('#lightbox-img');
    var capEl = modal.querySelector('#lightbox-caption');
    var subEl = modal.querySelector('#lightbox-sub');
    var countEl = modal.querySelector('#lightbox-counter');
    var closeBtn = modal.querySelector('#lightbox-close');
    var prevBtn = modal.querySelector('#lightbox-prev');
    var nextBtn = modal.querySelector('#lightbox-next');

    var triggers = [];
    var currentIdx = 0;

    function getCaption(el) {
      var lang = getCurrentLang();
      return el.getAttribute('data-caption-' + lang) || el.getAttribute('data-caption') || '';
    }

    function getSub(el) {
      var lang = getCurrentLang();
      return el.getAttribute('data-sub-' + lang) || el.getAttribute('data-sub') || '';
    }

    function render() {
      var el = triggers[currentIdx];
      if (!el) return;
      imgEl.src = el.getAttribute('data-lightbox-src');
      imgEl.alt = getCaption(el);
      capEl.textContent = getCaption(el);
      subEl.textContent = getSub(el);
      countEl.textContent = String(currentIdx + 1).padStart(2, '0') + ' / ' + String(triggers.length).padStart(2, '0');
    }

    function open(el) {
      triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-src]')).filter(function (node) {
        var card = node.closest('[data-filter-item]');
        return !card || !card.classList.contains('is-hidden');
      });
      currentIdx = Math.max(0, triggers.indexOf(el));
      render();
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    function move(dir) {
      if (!triggers.length) return;
      currentIdx = (currentIdx + dir + triggers.length) % triggers.length;
      render();
    }

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-lightbox-src]');
      if (trigger) {
        e.preventDefault();
        open(trigger);
      }
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', function () { move(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { move(1); });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });

    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'ArrowLeft') move(-1);
    });
  }

  /* ------------------------------------------------------------------------
     8. DEMO INQUIRY FORM VALIDATION (Frontend Only — honest notice)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    var form = document.getElementById('inquiry-form');
    if (!form) return;

    var successBox = document.getElementById('form-success');
    var nameInput = document.getElementById('inq-name');
    var emailInput = document.getElementById('inq-email');
    var serviceSelect = document.getElementById('inq-service');
    var msgInput = document.getElementById('inq-msg');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var dict = getDict(getCurrentLang());
      var valid = true;

      var errName = document.getElementById('err-name');
      var errEmail = document.getElementById('err-email');
      var errMsg = document.getElementById('err-msg');

      errName.textContent = '';
      errEmail.textContent = '';
      errMsg.textContent = '';
      successBox.classList.remove('is-visible');

      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        errName.textContent = dict['cli.errName'];
        valid = false;
      }
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value.trim())) {
        errEmail.textContent = dict['cli.errEmail'];
        valid = false;
      }
      if (!msgInput.value.trim() || msgInput.value.trim().length < 15) {
        errMsg.textContent = dict['cli.errMsg'];
        valid = false;
      }

      if (valid) {
        var selectedText = serviceSelect.options[serviceSelect.selectedIndex].text;
        var bodyTxt = (dict['cli.successBody'] || '')
          .replace('{name}', nameInput.value.trim())
          .replace('{service}', selectedText);
        successBox.innerHTML = '<strong>' + dict['cli.successTitle'] + '</strong><br>' + bodyTxt;
        successBox.classList.add('is-visible');
        form.reset();
        successBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. BACK TO TOP & SCROLL REVEAL
     ------------------------------------------------------------------------ */
  function initBackToTop() {
    var btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      btn.classList.toggle('is-visible', window.scrollY > 360);
    }, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initScrollReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(function (el) { el.classList.add('is-revealed'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
    els.forEach(function (el) { obs.observe(el); });
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    injectSprite();

    // Language switch bindings
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-set-lang'));
      });
    });

    applyLanguage(getCurrentLang());
    initMobileDrawer();
    initFilters();
    initTabs();
    initSlider();
    initAccordion();
    initLightbox();
    initContactForm();
    initBackToTop();
    initScrollReveal();

    // Print CV helper
    document.querySelectorAll('[data-print-cv]').forEach(function (btn) {
      btn.addEventListener('click', function () { window.print(); });
    });
  });
})();
