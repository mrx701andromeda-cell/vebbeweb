/* ==========================================================================
   RITME SPA — Main Frontend Script (Pure Vanilla JS)
   Handles: Bilingual ID/EN engine, sticky header, mobile drawer, dropdowns,
   scroll reveal, filters, tabs, testimonial slider, FAQ accordion, lightbox,
   reservation demo form validation/summary, back-to-top, and WhatsApp links.
   ========================================================================== */

(function () {
  'use strict';

  var LANG_KEY = 'ritme_spa_lang';
  var DEFAULT_LANG = 'id';
  var dict = window.RITME_TRANSLATIONS || { id: {}, en: {} };
  var siteCfg = window.RITME_SITE_CONFIG || {
    brandName: 'Ritme Spa',
    whatsappNumber: '6281234567890'
  };

  function getStoredLang() {
    try {
      var v = localStorage.getItem(LANG_KEY);
      return v === 'en' || v === 'id' ? v : DEFAULT_LANG;
    } catch (e) {
      return DEFAULT_LANG;
    }
  }

  function setStoredLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {
      /* ignore storage errors */
    }
  }

  function t(lang, key) {
    if (dict[lang] && Object.prototype.hasOwnProperty.call(dict[lang], key)) {
      return dict[lang][key];
    }
    if (dict.id && Object.prototype.hasOwnProperty.call(dict.id, key)) {
      return dict.id[key];
    }
    return '';
  }

  var currentLang = getStoredLang();

  /* ---------- Apply Language Across Whole Document ---------- */
  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    setStoredLang(currentLang);
    document.documentElement.setAttribute('lang', currentLang);

    // Sync active language toggle buttons
    var langBtns = document.querySelectorAll('[data-lang-btn]');
    langBtns.forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Update page SEO meta tags dynamically for active language
    var pageKey = document.body.getAttribute('data-page');
    if (pageKey) {
      var titleVal = t(currentLang, 'meta.' + pageKey + '.title');
      var descVal = t(currentLang, 'meta.' + pageKey + '.desc');
      if (titleVal) {
        document.title = titleVal;
        var ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute('content', titleVal);
        var twTitle = document.querySelector('meta[name="twitter:title"]');
        if (twTitle) twTitle.setAttribute('content', titleVal);
      }
      if (descVal) {
        var metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', descVal);
        var ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) ogDesc.setAttribute('content', descVal);
        var twDesc = document.querySelector('meta[name="twitter:description"]');
        if (twDesc) twDesc.setAttribute('content', descVal);
      }
      var ogLocale = document.querySelector('meta[property="og:locale"]');
      if (ogLocale) ogLocale.setAttribute('content', currentLang === 'en' ? 'en_US' : 'id_ID');
    }

    // Text content replacement
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(currentLang, key);
      if (val) el.textContent = val;
    });

    // Placeholder replacement
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      var val = t(currentLang, key);
      if (val) el.setAttribute('placeholder', val);
    });

    // Image alt replacement
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      var val = t(currentLang, key);
      if (val) el.setAttribute('alt', val);
    });

    // Aria-label replacement
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      var val = t(currentLang, key);
      if (val) el.setAttribute('aria-label', val);
    });

    // Dynamic WhatsApp links
    document.querySelectorAll('[data-wa-link]').forEach(function (el) {
      var msgKey = el.getAttribute('data-wa-link') || 'common.wa_prefill';
      var msg = t(currentLang, msgKey) || t(currentLang, 'common.wa_prefill');
      el.setAttribute(
        'href',
        'https://wa.me/' + siteCfg.whatsappNumber + '?text=' + encodeURIComponent(msg)
      );
    });

    // Refresh treatment / gallery counter if present
    updateFilterCounts();

    // Update lightbox caption if open
    if (lightboxState.isOpen) {
      renderLightboxSlide();
    }

    // Notify listeners (e.g. demo reservation summary)
    document.dispatchEvent(new CustomEvent('ritme:langchange', { detail: { lang: currentLang } }));
  }

  /* ---------- Sticky Header & Back to Top ---------- */
  function initScrollChrome() {
    var header = document.querySelector('.site-header');
    var topBtn = document.querySelector('.top-float');

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 420);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (topBtn) {
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ---------- Mobile Drawer ---------- */
  function initMobileDrawer() {
    var drawer = document.getElementById('mobileDrawer');
    var openBtn = document.querySelector('[data-menu-open]');
    var closeBtns = document.querySelectorAll('[data-menu-close]');

    if (!drawer || !openBtn) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    openBtn.addEventListener('click', openDrawer);
    closeBtns.forEach(function (b) {
      b.addEventListener('click', closeDrawer);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* ---------- Desktop Dropdown Keyboard/Touch Support ---------- */
  function initDropdowns() {
    var items = document.querySelectorAll('.nav-item.has-dropdown');
    items.forEach(function (item) {
      var trigger = item.querySelector('.nav-link');
      if (!trigger) return;
      trigger.addEventListener('click', function (e) {
        if (window.innerWidth > 980 && e.target.closest('.nav-caret')) {
          e.preventDefault();
          var wasOpen = item.classList.contains('is-open');
          items.forEach(function (other) { other.classList.remove('is-open'); });
          item.classList.toggle('is-open', !wasOpen);
        }
      });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.nav-item.has-dropdown')) {
        items.forEach(function (item) { item.classList.remove('is-open'); });
      }
    });
  }

  /* ---------- Language Switcher Wiring ---------- */
  function initLangSwitcher() {
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextLang = btn.getAttribute('data-lang-btn');
        if (nextLang !== currentLang) {
          applyLanguage(nextLang);
        }
      });
    });
  }

  /* ---------- Scroll Reveal Animation ---------- */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Generic Filter Bars (Treatments, Packages, Gallery) ---------- */
  function updateFilterCounts() {
    document.querySelectorAll('[data-filter-count]').forEach(function (countEl) {
      var group = countEl.getAttribute('data-filter-count');
      var items = document.querySelectorAll('[data-filter-group="' + group + '"] [data-filter-cat]');
      var visible = 0;
      items.forEach(function (it) {
        if (!it.classList.contains('is-hidden')) visible++;
      });
      if (group === 'gallery') {
        countEl.textContent = t(currentLang, 'gal.counter_prefix') + ': ' + visible;
      } else {
        countEl.textContent =
          t(currentLang, 'treatment.count_prefix') +
          ' ' + visible + ' ' +
          t(currentLang, 'treatment.count_suffix');
      }
    });
  }

  function initFilters() {
    document.querySelectorAll('[data-filter-bar]').forEach(function (bar) {
      var group = bar.getAttribute('data-filter-bar');
      var btns = bar.querySelectorAll('[data-filter-value]');
      var grid = document.querySelector('[data-filter-group="' + group + '"]');
      if (!grid) return;

      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var val = btn.getAttribute('data-filter-value');
          btns.forEach(function (b) {
            var match = b.getAttribute('data-filter-value') === val;
            b.classList.toggle('is-active', match);
            b.setAttribute('aria-pressed', match ? 'true' : 'false');
          });
          // Sync rail filter buttons if present
          document.querySelectorAll('[data-rail-filter="' + group + '"]').forEach(function (rb) {
            rb.classList.toggle('is-active', rb.getAttribute('data-filter-value') === val);
          });
          grid.querySelectorAll('[data-filter-cat]').forEach(function (card) {
            var cats = (card.getAttribute('data-filter-cat') || '').split(' ');
            var show = val === 'all' || cats.indexOf(val) !== -1;
            card.classList.toggle('is-hidden', !show);
          });
          updateFilterCounts();
        });
      });

      // Allow rail links to trigger matching filter button
      document.querySelectorAll('[data-rail-filter="' + group + '"]').forEach(function (rb) {
        rb.addEventListener('click', function (e) {
          e.preventDefault();
          var val = rb.getAttribute('data-filter-value');
          var targetBtn = bar.querySelector('[data-filter-value="' + val + '"]');
          if (targetBtn) targetBtn.click();
          grid.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });
    });

    // Honor URL query filter on Treatments page (e.g. treatment.html?cat=facial)
    try {
      var params = new URLSearchParams(window.location.search);
      var catParam = params.get('cat');
      if (catParam) {
        var btn = document.querySelector('[data-filter-bar="treatments"] [data-filter-value="' + catParam + '"]');
        if (btn) btn.click();
      }
    } catch (e) {
      /* ignore URLSearchParams errors */
    }
  }

  /* ---------- Interactive Tabs ---------- */
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (container) {
      var buttons = container.querySelectorAll('[data-tab-target]');
      var panels = container.querySelectorAll('[data-tab-panel]');

      function activate(targetId) {
        buttons.forEach(function (b) {
          var active = b.getAttribute('data-tab-target') === targetId;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          var active = p.getAttribute('data-tab-panel') === targetId;
          p.classList.toggle('is-active', active);
          p.hidden = !active;
        });
      }

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          activate(btn.getAttribute('data-tab-target'));
        });
      });

      // Honor URL query item on Detail Treatment page (e.g. detail-treatment.html?item=tr02)
      try {
        var params = new URLSearchParams(window.location.search);
        var item = params.get('item');
        if (item && container.querySelector('[data-tab-target="' + item + '"]')) {
          activate(item);
        }
      } catch (e) {
        /* ignore */
      }
    });
  }

  /* ---------- Testimonial Slider ---------- */
  function initSliders() {
    document.querySelectorAll('[data-slider]').forEach(function (slider) {
      var track = slider.querySelector('.slider-track');
      var slides = slider.querySelectorAll('.slider-slide');
      var prevBtn = slider.querySelector('[data-slider-prev]');
      var nextBtn = slider.querySelector('[data-slider-next]');
      var dots = slider.querySelectorAll('[data-slider-dot]');
      if (!track || slides.length === 0) return;

      var index = 0;

      function goTo(i) {
        index = (i + slides.length) % slides.length;
        track.style.transform = 'translateX(-' + index * 100 + '%)';
        dots.forEach(function (dot, di) {
          dot.classList.toggle('is-active', di === index);
          dot.setAttribute('aria-selected', di === index ? 'true' : 'false');
        });
      }

      if (prevBtn) prevBtn.addEventListener('click', function () { goTo(index - 1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { goTo(index + 1); });
      dots.forEach(function (dot, di) {
        dot.addEventListener('click', function () { goTo(di); });
      });

      goTo(0);
    });
  }

  /* ---------- FAQ Accordion ---------- */
  function initAccordions() {
    document.querySelectorAll('[data-accordion]').forEach(function (acc) {
      var items = acc.querySelectorAll('.accordion-item');
      items.forEach(function (item) {
        var trigger = item.querySelector('.accordion-trigger');
        if (!trigger) return;
        trigger.addEventListener('click', function () {
          var isOpen = item.classList.contains('is-open');
          items.forEach(function (other) {
            other.classList.remove('is-open');
            var ot = other.querySelector('.accordion-trigger');
            if (ot) ot.setAttribute('aria-expanded', 'false');
          });
          if (!isOpen) {
            item.classList.add('is-open');
            trigger.setAttribute('aria-expanded', 'true');
          }
        });
      });
    });
  }

  /* ---------- Interactive Gallery Lightbox ---------- */
  var lightboxState = {
    isOpen: false,
    items: [],
    index: 0,
    el: null
  };

  function getVisibleGalleryItems() {
    return Array.prototype.slice.call(
      document.querySelectorAll('[data-lightbox-item]')
    ).filter(function (el) {
      return !el.classList.contains('is-hidden');
    });
  }

  function renderLightboxSlide() {
    var lb = lightboxState.el;
    if (!lb || !lightboxState.items.length) return;
    var item = lightboxState.items[lightboxState.index];
    var img = item.querySelector('img');
    var titleKey = item.getAttribute('data-lb-title-key');
    var catKey = item.getAttribute('data-lb-cat-key');
    var figNo = item.getAttribute('data-lb-fig') || '';

    var lbImg = lb.querySelector('.lightbox-img');
    var lbTitle = lb.querySelector('.lightbox-title');
    var lbMeta = lb.querySelector('.lightbox-meta');
    var lbCounter = lb.querySelector('.lightbox-counter');

    if (lbImg && img) {
      lbImg.src = img.getAttribute('src');
      lbImg.alt = img.getAttribute('alt') || '';
    }
    if (lbTitle) lbTitle.textContent = titleKey ? t(currentLang, titleKey) : '';
    if (lbMeta) {
      var catTxt = catKey ? t(currentLang, catKey) : '';
      lbMeta.textContent = (figNo ? figNo + ' · ' : '') + catTxt;
    }
    if (lbCounter) {
      lbCounter.textContent =
        String(lightboxState.index + 1).padStart(2, '0') +
        ' / ' +
        String(lightboxState.items.length).padStart(2, '0');
    }
  }

  function initLightbox() {
    var lb = document.getElementById('galleryLightbox');
    if (!lb) return;
    lightboxState.el = lb;

    function openAt(triggerEl) {
      lightboxState.items = getVisibleGalleryItems();
      var idx = lightboxState.items.indexOf(triggerEl);
      lightboxState.index = idx >= 0 ? idx : 0;
      lightboxState.isOpen = true;
      renderLightboxSlide();
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      lightboxState.isOpen = false;
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    function step(delta) {
      if (!lightboxState.items.length) return;
      lightboxState.index =
        (lightboxState.index + delta + lightboxState.items.length) %
        lightboxState.items.length;
      renderLightboxSlide();
    }

    document.querySelectorAll('[data-lightbox-item]').forEach(function (item) {
      item.addEventListener('click', function () { openAt(item); });
    });

    var closeBtn = lb.querySelector('[data-lb-close]');
    var prevBtn = lb.querySelector('[data-lb-prev]');
    var nextBtn = lb.querySelector('[data-lb-next]');
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { step(1); });

    lb.addEventListener('click', function (e) {
      if (e.target === lb) close();
    });

    document.addEventListener('keydown', function (e) {
      if (!lightboxState.isOpen) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    });
  }

  /* ---------- Reservation Demo Form (Frontend Simulation Only) ---------- */
  function initReservationForm() {
    var form = document.getElementById('reservationDemoForm');
    if (!form) return;

    var feedback = document.getElementById('reservationFeedback');

    function setErr(id, msg) {
      var el = document.getElementById(id);
      if (el) el.textContent = msg || '';
    }

    function clearErrors() {
      ['errName', 'errPhone', 'errService', 'errDate'].forEach(function (id) {
        setErr(id, '');
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors();

      var name = (form.fullName.value || '').trim();
      var phone = (form.phone.value || '').trim();
      var service = (form.service.value || '').trim();
      var date = (form.date.value || '').trim();
      var time = (form.time.value || '').trim();
      var guests = (form.guests.value || '').trim();
      var notes = (form.notes.value || '').trim();

      var valid = true;
      if (name.length < 2) {
        setErr('errName', t(currentLang, 'form.err_name'));
        valid = false;
      }
      if (!/^[0-9+\-\s()]{8,20}$/.test(phone)) {
        setErr('errPhone', t(currentLang, 'form.err_phone'));
        valid = false;
      }
      if (!service) {
        setErr('errService', t(currentLang, 'form.err_service'));
        valid = false;
      }
      if (!date) {
        setErr('errDate', t(currentLang, 'form.err_date'));
        valid = false;
      }

      if (!valid || !feedback) return;

      var guestLabel = guests === '2' ? t(currentLang, 'form.guest_2') : t(currentLang, 'form.guest_1');
      var summaryLines =
        currentLang === 'en'
          ? [
              'Hello Ritme Spa, I would like to request a session:',
              'Name: ' + name,
              'WhatsApp: ' + phone,
              'Service: ' + service,
              'Date: ' + date + (time ? ' (' + time + ' WIB)' : ''),
              'Guests: ' + guestLabel,
              notes ? 'Notes: ' + notes : ''
            ]
          : [
              'Halo Ritme Spa, saya ingin mengajukan permintaan jadwal:',
              'Nama: ' + name,
              'WhatsApp: ' + phone,
              'Layanan: ' + service,
              'Tanggal: ' + date + (time ? ' (' + time + ' WIB)' : ''),
              'Tamu: ' + guestLabel,
              notes ? 'Catatan: ' + notes : ''
            ];

      var summaryText = summaryLines.filter(Boolean).join('\n');
      var waHref =
        'https://wa.me/' +
        siteCfg.whatsappNumber +
        '?text=' +
        encodeURIComponent(summaryText);

      // Build feedback DOM safely with textContent (no raw HTML injection)
      feedback.innerHTML = '';
      var strong = document.createElement('strong');
      strong.textContent = t(currentLang, 'form.ok_title');
      var desc = document.createElement('p');
      desc.style.margin = '6px 0 10px';
      desc.textContent = t(currentLang, 'form.ok_body');
      var pre = document.createElement('pre');
      pre.className = 'mono';
      pre.style.whiteSpace = 'pre-wrap';
      pre.style.fontSize = '0.78rem';
      pre.style.padding = '12px';
      pre.style.border = '1px solid #D3C9B9';
      pre.style.background = '#FAF8F4';
      pre.style.margin = '0 0 12px';
      pre.textContent = summaryText;
      var waLink = document.createElement('a');
      waLink.href = waHref;
      waLink.target = '_blank';
      waLink.rel = 'noopener noreferrer';
      waLink.className = 'btn btn--primary btn--sm';
      waLink.textContent = t(currentLang, 'form.ok_wa_btn');

      feedback.appendChild(strong);
      feedback.appendChild(desc);
      feedback.appendChild(pre);
      feedback.appendChild(waLink);
      feedback.classList.add('is-visible');
      feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    // Clear feedback on language switch so stale language text is never shown
    document.addEventListener('ritme:langchange', function () {
      if (feedback && feedback.classList.contains('is-visible')) {
        feedback.classList.remove('is-visible');
      }
      clearErrors();
    });
  }

  /* ---------- Initialize All Modules ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    initScrollChrome();
    initMobileDrawer();
    initDropdowns();
    initLangSwitcher();
    initFilters();
    initTabs();
    initSliders();
    initAccordions();
    initLightbox();
    initReservationForm();
    applyLanguage(currentLang);
    initReveal();
  });
})();
