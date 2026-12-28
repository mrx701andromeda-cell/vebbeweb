/* ==========================================================================
   BENING LAUNDRY (D095) — Vanilla JavaScript Interactivity
   Features: Bilingual ID/EN + localStorage, Sticky Header, Dropdowns,
             Mobile Drawer, Scroll Reveal, Filters, Tabs, FAQ Accordion,
             Testimonial Slider, Gallery Lightbox, Frontend Form Simulation,
             WhatsApp Prefill Handoff, Back-to-Top.
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'bening_laundry_lang';
  var dict = window.BENING_TRANSLATIONS || {};
  var cfg = window.BENING_SITE_CONFIG || {};
  var currentLang = 'id';

  function getSavedLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'id') return saved;
    } catch (e) {
      /* ignore storage access errors */
    }
    return 'id';
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* ignore storage access errors */
    }
  }

  function t(key) {
    var langObj = dict[currentLang] || dict.id || {};
    if (Object.prototype.hasOwnProperty.call(langObj, key)) return langObj[key];
    var fallback = dict.id || {};
    return Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key] : '';
  }

  function applyLanguage(lang) {
    currentLang = (lang === 'en') ? 'en' : 'id';
    saveLang(currentLang);
    document.documentElement.setAttribute('lang', currentLang);

    /* Text content (plain text safe; allow <em> only on data-i18n-html) */
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      var val = t(key);
      if (val) el.innerHTML = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-placeholder'));
      if (val) el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-alt'));
      if (val) el.setAttribute('alt', val);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-aria'));
      if (val) el.setAttribute('aria-label', val);
    });

    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-title'));
      if (val) el.setAttribute('title', val);
    });

    /* Sync page metadata */
    var pageKey = document.body.getAttribute('data-page');
    if (pageKey) {
      var titleVal = t('meta.' + pageKey + '.title');
      var descVal = t('meta.' + pageKey + '.desc');
      if (titleVal) {
        document.title = titleVal;
        setMetaContent('meta[property="og:title"]', titleVal);
        setMetaContent('meta[name="twitter:title"]', titleVal);
      }
      if (descVal) {
        setMetaContent('meta[name="description"]', descVal);
        setMetaContent('meta[property="og:description"]', descVal);
        setMetaContent('meta[name="twitter:description"]', descVal);
      }
      setMetaContent('meta[property="og:locale"]', currentLang === 'en' ? 'en_US' : 'id_ID');
    }

    /* Update active lang switch buttons */
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    /* Refresh dynamic WhatsApp prefilled links if needed */
    document.querySelectorAll('[data-wa-link]').forEach(function (a) {
      var customKey = a.getAttribute('data-wa-link');
      var msg = '';
      if (customKey === 'plan') {
        var planName = a.getAttribute('data-plan-name') || 'Paket Langganan';
        msg = currentLang === 'en'
          ? 'Hello Bening Laundry, I would like to ask about the ' + planName + ' subscription plan (demo).'
          : 'Halo Bening Laundry, saya ingin menanyakan detail paket langganan ' + planName + ' (demo).';
      } else {
        msg = currentLang === 'en'
          ? 'Hello Bening Laundry, I would like to confirm service availability and pickup scheduling.'
          : 'Halo Bening Laundry, saya ingin menanyakan ketersediaan layanan dan jadwal penjemputan.';
      }
      a.setAttribute('href', 'https://wa.me/' + (cfg.whatsappNumber || '6281390002410') + '?text=' + encodeURIComponent(msg));
    });
  }

  function setMetaContent(selector, value) {
    var el = document.querySelector(selector);
    if (el && value) el.setAttribute('content', value);
  }

  /* Language buttons */
  function initLanguage() {
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-lang-btn'));
      });
    });
    applyLanguage(getSavedLang());
  }

  /* Sticky Header Scroll State + Back to Top */
  function initScrollChrome() {
    var header = document.querySelector('.site-header');
    var backTop = document.querySelector('.back-top');

    function onScroll() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) {
        header.classList.toggle('is-scrolled', y > 36);
      }
      if (backTop) {
        backTop.classList.toggle('is-visible', y > 420);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backTop) {
      backTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* Accessible Dropdowns (click & escape support) */
  function initDropdowns() {
    var items = document.querySelectorAll('.nav-item--has-drop');
    items.forEach(function (item) {
      var btn = item.querySelector('.nav-drop-btn');
      if (!btn) return;
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var willOpen = !item.classList.contains('is-open');
        items.forEach(function (other) {
          other.classList.remove('is-open');
          var ob = other.querySelector('.nav-drop-btn');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        });
        item.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });

    document.addEventListener('click', function (e) {
      if (!e.target.closest('.nav-item--has-drop')) {
        items.forEach(function (item) {
          item.classList.remove('is-open');
          var b = item.querySelector('.nav-drop-btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        items.forEach(function (item) {
          item.classList.remove('is-open');
          var b = item.querySelector('.nav-drop-btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        });
      }
    });
  }

  /* Mobile Drawer */
  function initMobileDrawer() {
    var toggle = document.querySelector('.mobile-toggle');
    var drawer = document.querySelector('.mobile-drawer');
    var closeBtn = document.querySelector('.mobile-drawer-close');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      toggle.classList.toggle('is-active', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.classList.toggle('nav-open', open);
    }

    toggle.addEventListener('click', function () {
      setOpen(!drawer.classList.contains('is-open'));
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () { setOpen(false); });
    }

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setOpen(false); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  /* Compositor-only Scroll Reveal */
  function initReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach(function (n) { n.classList.add('is-in'); });
      return;
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

    nodes.forEach(function (n) { obs.observe(n); });
  }

  /* Category Filters (Layanan, Paket Langganan, Galeri) */
  function initFilters() {
    document.querySelectorAll('[data-filter-group]').forEach(function (bar) {
      var targetSelector = bar.getAttribute('data-filter-target');
      var buttons = bar.querySelectorAll('[data-filter]');
      var items = document.querySelectorAll(targetSelector);
      if (!buttons.length || !items.length) return;

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var val = btn.getAttribute('data-filter');
          buttons.forEach(function (b) {
            b.classList.toggle('is-active', b === btn);
            b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
          });
          items.forEach(function (item) {
            var cat = item.getAttribute('data-category') || '';
            var match = val === 'all' || cat === val;
            item.classList.toggle('is-hidden', !match);
          });
        });
      });
    });
  }

  /* Tabs (Detail Perawatan) */
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (wrap) {
      var btns = wrap.querySelectorAll('[data-tab-target]');
      var panels = wrap.querySelectorAll('[data-tab-panel]');
      if (!btns.length || !panels.length) return;

      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-tab-target');
          btns.forEach(function (b) {
            var act = b === btn;
            b.classList.toggle('is-active', act);
            b.setAttribute('aria-selected', act ? 'true' : 'false');
          });
          panels.forEach(function (p) {
            var act = p.getAttribute('data-tab-panel') === id;
            p.classList.toggle('is-active', act);
          });
        });
      });
    });
  }

  /* FAQ Accordion */
  function initFaq() {
    document.querySelectorAll('.faq-item').forEach(function (item) {
      var btn = item.querySelector('.faq-q');
      var ans = item.querySelector('.faq-a');
      if (!btn || !ans) return;

      btn.addEventListener('click', function () {
        var open = !item.classList.contains('is-open');
        item.classList.toggle('is-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        ans.style.maxHeight = open ? ans.scrollHeight + 'px' : '0px';
      });
    });

    window.addEventListener('resize', function () {
      document.querySelectorAll('.faq-item.is-open .faq-a').forEach(function (ans) {
        ans.style.maxHeight = ans.scrollHeight + 'px';
      });
    });
  }

  /* Testimonial Slider */
  function initQuoteSlider() {
    var slider = document.querySelector('[data-quote-slider]');
    if (!slider) return;
    var slides = slider.querySelectorAll('.quote-slide');
    var prevBtn = slider.querySelector('[data-quote-prev]');
    var nextBtn = slider.querySelector('[data-quote-next]');
    var counter = slider.querySelector('[data-quote-counter]');
    if (!slides.length) return;
    var idx = 0;

    function show(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        s.classList.toggle('is-active', i === idx);
      });
      if (counter) {
        counter.textContent = '0' + (idx + 1) + ' / 0' + slides.length;
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { show(idx - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { show(idx + 1); });
    show(0);
  }

  /* Gallery Lightbox */
  function initLightbox() {
    var modal = document.getElementById('lightbox');
    if (!modal) return;
    var imgEl = modal.querySelector('.lightbox-img');
    var capEl = modal.querySelector('.lightbox-caption');
    var countEl = modal.querySelector('.lightbox-counter');
    var closeBtn = modal.querySelector('.lightbox-close');
    var prevBtn = modal.querySelector('.lightbox-prev');
    var nextBtn = modal.querySelector('.lightbox-next');
    var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
    if (!items.length) return;

    var activeList = items;
    var currentIdx = 0;

    function getVisibleItems() {
      var vis = items.filter(function (el) { return !el.classList.contains('is-hidden'); });
      return vis.length ? vis : items;
    }

    function render(index) {
      activeList = getVisibleItems();
      currentIdx = (index + activeList.length) % activeList.length;
      var card = activeList[currentIdx];
      var thumbImg = card.querySelector('img');
      var titleEl = card.querySelector('.gallery-caption h3');
      if (imgEl && thumbImg) {
        imgEl.setAttribute('src', thumbImg.getAttribute('src'));
        imgEl.setAttribute('alt', thumbImg.getAttribute('alt') || '');
      }
      if (capEl && titleEl) capEl.textContent = titleEl.textContent;
      if (countEl) countEl.textContent = String(currentIdx + 1).padStart(2, '0') + ' / ' + String(activeList.length).padStart(2, '0');
    }

    function openAt(card) {
      activeList = getVisibleItems();
      var i = activeList.indexOf(card);
      render(i >= 0 ? i : 0);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lightbox-open');
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('lightbox-open');
    }

    items.forEach(function (card) {
      card.addEventListener('click', function () { openAt(card); });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openAt(card);
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', function () { render(currentIdx - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { render(currentIdx + 1); });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });

    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') render(currentIdx - 1);
      if (e.key === 'ArrowRight') render(currentIdx + 1);
    });
  }

  /* Frontend-Only Order & Pickup Simulation Forms */
  function initSimForms() {
    document.querySelectorAll('[data-sim-form]').forEach(function (form) {
      var kind = form.getAttribute('data-sim-form');
      var statusBox = form.querySelector('.form-status');
      var waBtn = form.querySelector('[data-wa-submit]');

      function buildMessage(values) {
        if (currentLang === 'en') {
          var headerEn = kind === 'pickup'
            ? 'Hello Bening Laundry, I would like to request a laundry pickup (demo draft):'
            : 'Hello Bening Laundry, I would like to prepare a laundry order (demo draft):';
          return headerEn + '\n' +
            '- Name: ' + values.name + '\n' +
            '- WhatsApp: ' + values.phone + '\n' +
            '- Service: ' + values.service + '\n' +
            '- Estimate: ' + (values.est || '-') + '\n' +
            '- Date & Window: ' + (values.date || '-') + ' (' + values.slot + ')\n' +
            '- Address: ' + values.address + '\n' +
            '- Notes: ' + (values.notes || '-');
        }
        var headerId = kind === 'pickup'
          ? 'Halo Bening Laundry, saya ingin mengajukan penjemputan laundry (draf demo):'
          : 'Halo Bening Laundry, saya ingin membuat draf pesanan laundry (demo):';
        return headerId + '\n' +
          '- Nama: ' + values.name + '\n' +
          '- WhatsApp: ' + values.phone + '\n' +
          '- Layanan: ' + values.service + '\n' +
          '- Perkiraan: ' + (values.est || '-') + '\n' +
          '- Tanggal & Slot: ' + (values.date || '-') + ' (' + values.slot + ')\n' +
          '- Alamat: ' + values.address + '\n' +
          '- Catatan: ' + (values.notes || '-');
      }

      function readValues() {
        var get = function (sel) {
          var el = form.querySelector(sel);
          return el ? el.value.trim() : '';
        };
        var srvEl = form.querySelector('[name="service"]');
        var slotEl = form.querySelector('[name="slot"]');
        return {
          name: get('[name="name"]'),
          phone: get('[name="phone"]'),
          service: srvEl && srvEl.options[srvEl.selectedIndex] ? srvEl.options[srvEl.selectedIndex].text : '',
          est: get('[name="est"]'),
          date: get('[name="date"]'),
          slot: slotEl && slotEl.options[slotEl.selectedIndex] ? slotEl.options[slotEl.selectedIndex].text : '',
          address: get('[name="address"]'),
          notes: get('[name="notes"]')
        };
      }

      function showStatus(isError, heading, lines) {
        if (!statusBox) return;
        statusBox.textContent = '';
        statusBox.classList.add('is-visible');
        statusBox.classList.toggle('is-error', isError);
        statusBox.classList.toggle('is-ok', !isError);

        var strong = document.createElement('strong');
        strong.textContent = heading;
        statusBox.appendChild(strong);

        if (lines && lines.length) {
          lines.forEach(function (line) {
            var p = document.createElement('p');
            p.style.marginTop = '0.35rem';
            p.textContent = line;
            statusBox.appendChild(p);
          });
        }
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var v = readValues();
        var digits = v.phone.replace(/\D/g, '');

        if (!v.name || !v.phone || !v.address) {
          showStatus(true, t('form.errRequired'), []);
          return;
        }
        if (digits.length < 9) {
          showStatus(true, t('form.errPhone'), []);
          return;
        }

        var msg = buildMessage(v);
        var waUrl = 'https://wa.me/' + (cfg.whatsappNumber || '6281390002410') + '?text=' + encodeURIComponent(msg);
        if (waBtn) {
          waBtn.setAttribute('href', waUrl);
        }

        var titleKey = kind === 'pickup' ? 'pk.okTitle' : 'form.okTitle';
        showStatus(false, t(titleKey), [
          v.name + ' · ' + v.phone,
          v.service + (v.est ? ' (' + v.est + ')' : ''),
          (v.date || '-') + ' · ' + v.slot,
          v.address,
          v.notes ? (currentLang === 'en' ? 'Notes: ' : 'Catatan: ') + v.notes : '',
          t('form.okNote')
        ].filter(Boolean));
      });
    });
  }

  /* Boot */
  document.addEventListener('DOMContentLoaded', function () {
    initLanguage();
    initScrollChrome();
    initDropdowns();
    initMobileDrawer();
    initReveal();
    initFilters();
    initTabs();
    initFaq();
    initQuoteSlider();
    initLightbox();
    initSimForms();
  });
})();
