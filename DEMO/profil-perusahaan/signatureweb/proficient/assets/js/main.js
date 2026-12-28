/**
 * TERAS KREASI — Skrip Interaksi Utama (Frontend Vanilla JS)
 * Fitur: bilingual ID/EN persisten, dropdown & mobile drawer, scroll reveal,
 * tabs interaktif, filter kategori, testimonial slider, FAQ accordion,
 * galeri Lightbox, validasi form demo, tombol WhatsApp & back-to-top.
 */
(function () {
  'use strict';

  var LANG_KEY = 'teras_kreasi_lang';
  var WA_NUMBER = '6281234567890'; // GANTI dengan nomor WhatsApp resmi format internasional tanpa +
  var dict = window.TK_TRANSLATIONS || {};

  function getLang() {
    try {
      var saved = window.localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'id') return saved;
    } catch (_) {}
    return 'id';
  }

  function t(key, lang) {
    var l = lang || getLang();
    if (dict[l] && dict[l][key] !== undefined) return dict[l][key];
    if (dict.id && dict.id[key] !== undefined) return dict.id[key];
    return '';
  }

  function applyLanguage(lang) {
    var active = lang === 'en' ? 'en' : 'id';
    try {
      window.localStorage.setItem(LANG_KEY, active);
    } catch (_) {}

    document.documentElement.setAttribute('lang', active);

    // Update page title & meta description per halaman
    var pageKey = document.body.getAttribute('data-page');
    if (pageKey) {
      var titleVal = t('meta.' + pageKey + '.title', active);
      var descVal = t('meta.' + pageKey + '.desc', active);
      if (titleVal) document.title = titleVal;
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && descVal) metaDesc.setAttribute('content', descVal);
    }

    // Text content
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n'), active);
      if (val) el.textContent = val;
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-placeholder'), active);
      if (val) el.setAttribute('placeholder', val);
    });

    // Aria labels
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-aria'), active);
      if (val) el.setAttribute('aria-label', val);
    });

    // Dynamic WhatsApp pre-filled message
    var waMsg = t('nav.whatsapp_msg', active);
    document.querySelectorAll('[data-wa-link]').forEach(function (el) {
      el.setAttribute('href', 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(waMsg));
    });

    // Update language switch buttons
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var bLang = btn.getAttribute('data-set-lang');
      var isActive = bLang === active;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Refresh lightbox caption if currently open
    if (lightboxState.open && lightboxState.items[lightboxState.index]) {
      var cur = lightboxState.items[lightboxState.index];
      var capEl = document.getElementById('tk-lightbox-caption');
      if (capEl) capEl.textContent = getLightboxCaption(cur, active);
    }
  }

  /* --------------------------------------------------------------------------
     HEADER STICKY, DROPDOWNS & ACTIVE LINK
     -------------------------------------------------------------------------- */
  function initHeader() {
    var header = document.querySelector('.site-header');
    var backBtn = document.querySelector('.back-to-top');

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (backBtn) backBtn.classList.toggle('is-visible', y > 420);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backBtn) {
      backBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Desktop dropdown toggle for click/keyboard users
    var navItems = document.querySelectorAll('.nav-item.has-dropdown');
    navItems.forEach(function (item) {
      var trigger = item.querySelector('.nav-link');
      if (!trigger) return;
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        var wasOpen = item.classList.contains('is-open');
        navItems.forEach(function (other) {
          other.classList.remove('is-open');
          var tBtn = other.querySelector('.nav-link');
          if (tBtn) tBtn.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.nav-item.has-dropdown')) {
        navItems.forEach(function (item) {
          item.classList.remove('is-open');
          var tBtn = item.querySelector('.nav-link');
          if (tBtn) tBtn.setAttribute('aria-expanded', 'false');
        });
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        navItems.forEach(function (item) {
          item.classList.remove('is-open');
          var tBtn = item.querySelector('.nav-link');
          if (tBtn) tBtn.setAttribute('aria-expanded', 'false');
        });
        closeDrawer();
        closeLightbox();
      }
    });

    // Highlight active page & parent dropdown
    var path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('a[data-nav-page]').forEach(function (a) {
      var target = a.getAttribute('data-nav-page');
      if (target === path) {
        a.classList.add('is-active');
        a.setAttribute('aria-current', 'page');
        var parentItem = a.closest('.nav-item.has-dropdown');
        if (parentItem) {
          var parentBtn = parentItem.querySelector('.nav-link');
          if (parentBtn) parentBtn.classList.add('is-active');
        }
        var parentMob = a.closest('.mobile-group');
        if (parentMob) parentMob.classList.add('is-open');
      }
    });
  }

  /* --------------------------------------------------------------------------
     MOBILE DRAWER
     -------------------------------------------------------------------------- */
  var drawerEl, backdropEl, toggleBtn;

  function openDrawer() {
    if (!drawerEl || !backdropEl) return;
    drawerEl.classList.add('is-open');
    backdropEl.classList.add('is-open');
    drawerEl.setAttribute('aria-hidden', 'false');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!drawerEl || !backdropEl) return;
    drawerEl.classList.remove('is-open');
    backdropEl.classList.remove('is-open');
    drawerEl.setAttribute('aria-hidden', 'true');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function initDrawer() {
    drawerEl = document.querySelector('.mobile-drawer');
    backdropEl = document.querySelector('.mobile-drawer-backdrop');
    toggleBtn = document.querySelector('.menu-toggle');
    var closeBtn = document.querySelector('.drawer-close');

    if (toggleBtn) toggleBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdropEl) backdropEl.addEventListener('click', closeDrawer);

    document.querySelectorAll('.mobile-group-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var group = btn.closest('.mobile-group');
        if (group) {
          var open = group.classList.toggle('is-open');
          btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     SCROLL REVEAL (Accessible IntersectionObserver)
     -------------------------------------------------------------------------- */
  function initReveal() {
    var nodes = document.querySelectorAll('[data-reveal]');
    if (!nodes.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach(function (n) { n.classList.add('is-revealed'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    nodes.forEach(function (n) { io.observe(n); });
  }

  /* --------------------------------------------------------------------------
     INTERACTIVE TABS
     -------------------------------------------------------------------------- */
  function initTabs() {
    document.querySelectorAll('[data-tab-group]').forEach(function (group) {
      var btns = group.querySelectorAll('[data-tab-target]');
      var panels = group.querySelectorAll('[data-tab-panel]');
      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-tab-target');
          btns.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          panels.forEach(function (p) {
            var match = p.getAttribute('data-tab-panel') === id;
            p.classList.toggle('is-active', match);
            p.hidden = !match;
          });
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     CONTENT FILTER
     -------------------------------------------------------------------------- */
  function initFilters() {
    document.querySelectorAll('[data-filter-group]').forEach(function (group) {
      var btns = group.querySelectorAll('[data-filter-value]');
      var items = group.querySelectorAll('[data-filter-item]');
      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var val = btn.getAttribute('data-filter-value');
          btns.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          items.forEach(function (item) {
            var cats = (item.getAttribute('data-category') || '').split(' ');
            var show = val === 'all' || cats.indexOf(val) !== -1;
            item.classList.toggle('is-hidden', !show);
          });
        });
      });
    });
  }

  /* --------------------------------------------------------------------------
     TESTIMONIAL SLIDER
     -------------------------------------------------------------------------- */
  function initSliders() {
    document.querySelectorAll('[data-slider]').forEach(function (slider) {
      var slides = slider.querySelectorAll('.testimonial-slide');
      var prevBtn = slider.querySelector('[data-slider-prev]');
      var nextBtn = slider.querySelector('[data-slider-next]');
      var counter = slider.querySelector('[data-slider-counter]');
      if (!slides.length) return;
      var idx = 0;

      function render() {
        slides.forEach(function (s, i) {
          var active = i === idx;
          s.classList.toggle('is-active', active);
          s.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
        if (counter) {
          counter.textContent = '0' + (idx + 1) + ' / 0' + slides.length;
        }
      }

      if (prevBtn) prevBtn.addEventListener('click', function () {
        idx = (idx - 1 + slides.length) % slides.length;
        render();
      });
      if (nextBtn) nextBtn.addEventListener('click', function () {
        idx = (idx + 1) % slides.length;
        render();
      });
      render();
    });
  }

  /* --------------------------------------------------------------------------
     FAQ ACCORDION
     -------------------------------------------------------------------------- */
  function initAccordions() {
    document.querySelectorAll('[data-accordion] .accordion-item').forEach(function (item) {
      var trigger = item.querySelector('.accordion-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function () {
        var wasOpen = item.classList.contains('is-open');
        item.parentElement.querySelectorAll('.accordion-item').forEach(function (other) {
          other.classList.remove('is-open');
          var tBtn = other.querySelector('.accordion-trigger');
          if (tBtn) tBtn.setAttribute('aria-expanded', 'false');
        });
        if (!wasOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     LIGHTBOX GALLERY
     -------------------------------------------------------------------------- */
  var lightboxState = { open: false, items: [], index: 0 };

  function getLightboxCaption(trigger, lang) {
    var key = trigger.getAttribute('data-caption-i18n');
    if (key) {
      var val = t(key, lang);
      if (val) return val;
    }
    return trigger.getAttribute('data-caption') || '';
  }

  function ensureLightboxDOM() {
    var existing = document.getElementById('tk-lightbox');
    if (existing) return existing;

    var el = document.createElement('div');
    el.id = 'tk-lightbox';
    el.className = 'lightbox';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML =
      '<div class="lightbox-dialog">' +
        '<div class="lightbox-img-wrap">' +
          '<img id="tk-lightbox-img" src="" alt="" />' +
        '</div>' +
        '<div class="lightbox-bar">' +
          '<div id="tk-lightbox-caption" class="lightbox-caption"></div>' +
          '<div class="lightbox-actions">' +
            '<button type="button" class="lightbox-btn" id="tk-lb-prev" data-i18n-aria="common.lb_prev" aria-label="Foto sebelumnya">' +
              '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M15 18l-6-6 6-6"/></svg>' +
            '</button>' +
            '<button type="button" class="lightbox-btn" id="tk-lb-next" data-i18n-aria="common.lb_next" aria-label="Foto berikutnya">' +
              '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18l6-6-6-6"/></svg>' +
            '</button>' +
            '<button type="button" class="lightbox-btn" id="tk-lb-close" data-i18n-aria="common.lb_close" aria-label="Tutup galeri">' +
              '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 6L6 18M6 6l12 12"/></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(el);
    el.addEventListener('click', function (e) {
      if (e.target === el) closeLightbox();
    });
    document.getElementById('tk-lb-close').addEventListener('click', closeLightbox);
    document.getElementById('tk-lb-prev').addEventListener('click', function () {
      stepLightbox(-1);
    });
    document.getElementById('tk-lb-next').addEventListener('click', function () {
      stepLightbox(1);
    });
    return el;
  }

  function showLightbox(index) {
    var modal = ensureLightboxDOM();
    var item = lightboxState.items[index];
    if (!item) return;
    lightboxState.index = index;
    lightboxState.open = true;

    var img = document.getElementById('tk-lightbox-img');
    var cap = document.getElementById('tk-lightbox-caption');
    img.src = item.getAttribute('data-full-src') || '';
    var text = getLightboxCaption(item, getLang());
    img.alt = text;
    cap.textContent = text;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function stepLightbox(delta) {
    if (!lightboxState.items.length) return;
    var next = (lightboxState.index + delta + lightboxState.items.length) % lightboxState.items.length;
    showLightbox(next);
  }

  function closeLightbox() {
    var modal = document.getElementById('tk-lightbox');
    if (!modal || !lightboxState.open) return;
    lightboxState.open = false;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initLightbox() {
    var triggers = Array.prototype.slice.call(document.querySelectorAll('.lightbox-trigger'));
    if (!triggers.length) return;
    lightboxState.items = triggers;

    triggers.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        showLightbox(idx);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (!lightboxState.open) return;
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    });
  }

  /* --------------------------------------------------------------------------
     CONTACT FORM (DEMO FRONTEND VALIDATION ONLY)
     -------------------------------------------------------------------------- */
  function initForms() {
    document.querySelectorAll('[data-demo-form]').forEach(function (form) {
      var feedback = form.querySelector('.form-feedback');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var lang = getLang();
        var nameInput = form.querySelector('[name="name"]');
        var emailInput = form.querySelector('[name="email"]');
        var msgInput = form.querySelector('[name="message"]');
        var companyInput = form.querySelector('[name="company"]');

        var name = nameInput ? nameInput.value.trim() : '';
        var email = emailInput ? emailInput.value.trim() : '';
        var msg = msgInput ? msgInput.value.trim() : '';
        var company = companyInput ? companyInput.value.trim() : name;
        var emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!feedback) return;
        feedback.classList.remove('is-success', 'is-error', 'is-visible');

        if (!name || !emailValid || msg.length < 10) {
          feedback.textContent = t('klien.err_required', lang);
          feedback.classList.add('is-error', 'is-visible');
          return;
        }

        feedback.textContent = t('klien.ok_prefix', lang) + (company || name) + t('klien.ok_suffix', lang);
        feedback.classList.add('is-success', 'is-visible');
        form.reset();
      });
    });
  }

  /* --------------------------------------------------------------------------
     BOOT
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-set-lang'));
      });
    });

    initHeader();
    initDrawer();
    initReveal();
    initTabs();
    initFilters();
    initSliders();
    initAccordions();
    initLightbox();
    initForms();
    applyLanguage(getLang());
  });
})();
