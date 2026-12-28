/* ==========================================================================
   LANGKAH TIMUR — Core Interactive Script (Pure Vanilla JS)
   Handles: Bilingual ID/EN persistence, Sticky header, Mobile drawer,
            Interactive filters, Destination tabs, Accordions (FAQ/Itinerary),
            12-Photo Lightbox, Consultation form preview, Back to Top,
            and Scroll Reveal (prefers-reduced-motion safe).
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'langkah_timur_lang';
  var WA_NUMBER = '6281234567890'; // Demo WhatsApp number — replace before launch
  var DEFAULT_LANG = 'id';

  function getSavedLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'id' || saved === 'en') return saved;
    } catch (e) {
      /* ignore storage errors */
    }
    return DEFAULT_LANG;
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* ignore storage errors */
    }
  }

  function t(key, lang) {
    var dict = window.LT_TRANSLATIONS || {};
    var active = lang || getSavedLang();
    if (dict[active] && typeof dict[active][key] === 'string') {
      return dict[active][key];
    }
    if (dict.id && typeof dict.id[key] === 'string') {
      return dict.id[key];
    }
    return '';
  }

  /* ------------------------------------------------------------------------
     1. Bilingual Translation Engine
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    var safeLang = lang === 'en' ? 'en' : 'id';
    document.documentElement.setAttribute('lang', safeLang);
    saveLang(safeLang);

    // Text content
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n'), safeLang);
      if (val) el.textContent = val;
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-placeholder'), safeLang);
      if (val) el.setAttribute('placeholder', val);
    });

    // Image alt texts
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-alt'), safeLang);
      if (val) el.setAttribute('alt', val);
    });

    // ARIA labels
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-aria'), safeLang);
      if (val) el.setAttribute('aria-label', val);
    });

    // Dynamic page <title> and <meta name="description">
    var pageKey = document.body.getAttribute('data-page-key');
    if (pageKey) {
      var pageTitle = t('meta.' + pageKey + '.title', safeLang);
      if (pageTitle) document.title = pageTitle;

      var pageDesc = t('meta.' + pageKey + '.desc', safeLang);
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && pageDesc) metaDesc.setAttribute('content', pageDesc);
    }

    // Dynamic WhatsApp links with localized prefill message
    var waText = encodeURIComponent(t('wa.prefill', safeLang));
    document.querySelectorAll('[data-wa-link]').forEach(function (el) {
      el.setAttribute('href', 'https://wa.me/' + WA_NUMBER + '?text=' + waText);
    });

    // Sync language buttons active states
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang-btn') === safeLang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Refresh open lightbox caption if active
    if (window._ltRefreshLightbox) {
      window._ltRefreshLightbox();
    }
  }

  function initLanguageToggle() {
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-lang-btn'));
      });
    });
    applyLanguage(getSavedLang());
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header & Back to Top
     ------------------------------------------------------------------------ */
  function initScrollChrome() {
    var header = document.querySelector('.site-header');
    var topBtn = document.querySelector('[data-back-to-top]');

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 380);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (topBtn) {
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    var drawer = document.querySelector('[data-mobile-drawer]');
    var openBtn = document.querySelector('[data-menu-open]');
    var closeBtns = document.querySelectorAll('[data-menu-close]');
    if (!drawer || !openBtn) return;

    function open() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('nav-open');
    }

    function close() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    }

    openBtn.addEventListener('click', open);
    closeBtns.forEach(function (el) {
      el.addEventListener('click', close);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', close);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        close();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Filter Controls (Destinations, Packages, Gallery)
     ------------------------------------------------------------------------ */
  function initFilters() {
    document.querySelectorAll('[data-filter-group]').forEach(function (group) {
      var groupName = group.getAttribute('data-filter-group');
      var buttons = group.querySelectorAll('[data-filter]');
      var items = document.querySelectorAll('[data-filter-item="' + groupName + '"]');
      var emptyMsg = document.querySelector('[data-filter-empty="' + groupName + '"]');

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var filter = btn.getAttribute('data-filter');
          buttons.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });

          var visibleCount = 0;
          items.forEach(function (item) {
            var cats = (item.getAttribute('data-category') || '').split(/\s+/);
            var match = filter === 'all' || cats.indexOf(filter) !== -1;
            item.classList.toggle('hidden-item', !match);
            if (match) visibleCount++;
          });

          if (emptyMsg) {
            emptyMsg.classList.toggle('hidden-item', visibleCount > 0);
          }
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Switcher Tabs (Destination Guide)
     ------------------------------------------------------------------------ */
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (root) {
      var tabs = root.querySelectorAll('[data-tab-target]');
      var panels = root.querySelectorAll('[data-tab-panel]');

      tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var targetId = tab.getAttribute('data-tab-target');
          tabs.forEach(function (tBtn) {
            var active = tBtn === tab;
            tBtn.classList.toggle('is-active', active);
            tBtn.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          panels.forEach(function (panel) {
            var match = panel.getAttribute('data-tab-panel') === targetId;
            panel.classList.toggle('is-active', match);
          });
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Accessible Accordions (FAQ & Daily Itinerary)
     ------------------------------------------------------------------------ */
  function initAccordions() {
    document.querySelectorAll('.accordion-item').forEach(function (item) {
      var trigger = item.querySelector('.accordion-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', function () {
        var willOpen = !item.classList.contains('is-open');
        var parent = item.closest('.accordion');
        if (parent && parent.hasAttribute('data-single-open')) {
          parent.querySelectorAll('.accordion-item.is-open').forEach(function (other) {
            other.classList.remove('is-open');
            var ot = other.querySelector('.accordion-trigger');
            if (ot) ot.setAttribute('aria-expanded', 'false');
          });
        }
        item.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Interactive Lightbox Gallery (12 Photos + Keyboard Navigation)
     ------------------------------------------------------------------------ */
  function initLightbox() {
    var lightbox = document.querySelector('[data-lightbox]');
    var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-src]'));
    if (!lightbox || triggers.length === 0) return;

    var imgEl = lightbox.querySelector('[data-lightbox-img]');
    var titleEl = lightbox.querySelector('[data-lightbox-title]');
    var locEl = lightbox.querySelector('[data-lightbox-loc]');
    var capEl = lightbox.querySelector('[data-lightbox-cap]');
    var countEl = lightbox.querySelector('[data-lightbox-count]');
    var btnClose = lightbox.querySelector('[data-lightbox-close]');
    var btnPrev = lightbox.querySelector('[data-lightbox-prev]');
    var btnNext = lightbox.querySelector('[data-lightbox-next]');
    var currentIndex = 0;

    function getVisibleTriggers() {
      return triggers.filter(function (el) {
        return !el.classList.contains('hidden-item') && !el.closest('.hidden-item');
      });
    }

    function render(index) {
      var list = getVisibleTriggers();
      if (list.length === 0) list = triggers;
      currentIndex = (index + list.length) % list.length;
      var el = list[currentIndex];
      var key = el.getAttribute('data-lightbox-key') || '';
      var lang = getSavedLang();

      imgEl.setAttribute('src', el.getAttribute('data-lightbox-src'));
      imgEl.setAttribute('alt', key ? t('img.' + key + '.alt', lang) : '');
      if (titleEl) titleEl.textContent = key ? t('img.' + key + '.title', lang) : '';
      if (locEl) locEl.textContent = key ? t('img.' + key + '.loc', lang) : '';
      if (capEl) capEl.textContent = key ? t('img.' + key + '.cap', lang) : '';
      if (countEl) countEl.textContent = (currentIndex + 1) + ' / ' + list.length;
    }

    function openAt(trigger) {
      var list = getVisibleTriggers();
      var idx = list.indexOf(trigger);
      render(idx >= 0 ? idx : 0);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lightbox-open');
      if (btnClose) btnClose.focus();
    }

    function close() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lightbox-open');
    }

    triggers.forEach(function (el) {
      el.addEventListener('click', function () {
        openAt(el);
      });
    });

    if (btnClose) btnClose.addEventListener('click', close);
    if (btnPrev) btnPrev.addEventListener('click', function () { render(currentIndex - 1); });
    if (btnNext) btnNext.addEventListener('click', function () { render(currentIndex + 1); });

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) close();
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') render(currentIndex - 1);
      if (e.key === 'ArrowRight') render(currentIndex + 1);
    });

    window._ltRefreshLightbox = function () {
      if (lightbox.classList.contains('is-open')) render(currentIndex);
    };
  }

  /* ------------------------------------------------------------------------
     8. Frontend Demo Inquiry Form (No backend claims)
     ------------------------------------------------------------------------ */
  function initDemoForm() {
    var form = document.querySelector('[data-demo-form]');
    if (!form) return;

    var statusBox = document.querySelector('[data-form-status]');
    var statusTitle = statusBox ? statusBox.querySelector('[data-status-title]') : null;
    var statusSummary = statusBox ? statusBox.querySelector('[data-status-summary]') : null;
    var statusWa = statusBox ? statusBox.querySelector('[data-status-wa]') : null;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lang = getSavedLang();
      var name = (form.querySelector('[name="name"]') || {}).value || '';
      var email = (form.querySelector('[name="email"]') || {}).value || '';
      var month = (form.querySelector('[name="month"]') || {}).value || '';
      var pax = (form.querySelector('[name="pax"]') || {}).value || '';
      var pkg = (form.querySelector('[name="package"]') || {}).value || '';
      var notes = (form.querySelector('[name="notes"]') || {}).value || '';

      name = name.trim();
      email = email.trim();

      if (!name || !email || email.indexOf('@') === -1) {
        if (statusBox && statusTitle && statusSummary) {
          statusTitle.textContent = t('itn.f_err', lang);
          statusSummary.textContent = '';
          if (statusWa) statusWa.style.display = 'none';
          statusBox.classList.add('is-visible');
        }
        return;
      }

      var summaryLines = [
        (lang === 'en' ? 'Name: ' : 'Nama: ') + name,
        'Email: ' + email,
        (lang === 'en' ? 'Package: ' : 'Paket: ') + pkg,
        (lang === 'en' ? 'Month: ' : 'Bulan: ') + (month || '-'),
        (lang === 'en' ? 'Guests: ' : 'Peserta: ') + (pax || '-'),
        (lang === 'en' ? 'Notes: ' : 'Catatan: ') + (notes || '-')
      ];

      if (statusBox && statusTitle && statusSummary) {
        statusTitle.textContent = t('itn.f_ok_title', lang);
        statusSummary.textContent = summaryLines.join(' · ') + ' — ' + t('itn.f_ok_note', lang);
        if (statusWa) {
          statusWa.style.display = 'inline-flex';
          statusWa.setAttribute(
            'href',
            'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(t('wa.prefill', lang) + '\n' + summaryLines.join('\n'))
          );
        }
        statusBox.classList.add('is-visible');
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  /* ------------------------------------------------------------------------
     9. Subtle Scroll Reveal (Zero-latency fallback if IO unsupported)
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    var nodes = document.querySelectorAll('[data-reveal]');
    if (nodes.length === 0) return;

    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('js-ready');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-pending');
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    nodes.forEach(function (node) {
      var rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        node.classList.add('is-visible');
      } else {
        node.classList.add('is-pending');
        io.observe(node);
      }
    });
  }

  /* Boot */
  document.addEventListener('DOMContentLoaded', function () {
    initLanguageToggle();
    initScrollChrome();
    initMobileDrawer();
    initFilters();
    initTabs();
    initAccordions();
    initLightbox();
    initDemoForm();
    initScrollReveal();
  });
})();
