/* ==========================================================================
   NADI WELLNESS — MAIN INTERACTION ENGINE (Pure Vanilla JavaScript)
   Fitur: Bilingual ID/EN (localStorage), Sticky Header, Mobile Drawer,
   Content Filter, Interactive Tabs, Treatment Detail Switcher + Anatomy SVG,
   Pricing Ledger Tabs, Testimonial Slider, FAQ Accordion, Gallery Lightbox,
   Reservation Demo Modal/Form, Contextual WhatsApp, Back to Top, Scroll Reveal.
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_LANG = 'nadi_lang';
  var DEFAULT_LANG = 'id';
  var state = {
    lang: DEFAULT_LANG,
    detailKey: 'rempah',
    pricingKey: 'treat',
    lightboxIndex: 0,
    visiblePlates: [],
    slideIndex: 0
  };

  function getLang() {
    try {
      var saved = localStorage.getItem(STORAGE_LANG);
      return saved === 'en' ? 'en' : DEFAULT_LANG;
    } catch (e) {
      return DEFAULT_LANG;
    }
  }

  function setLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'id';
    try {
      localStorage.setItem(STORAGE_LANG, state.lang);
    } catch (e) {}
    applyTranslations();
    renderDynamicModules();
    updateWhatsAppLinks();
  }

  function t(key) {
    var dict = window.NADI_I18N && window.NADI_I18N[state.lang];
    return dict && dict[key] !== undefined ? dict[key] : key;
  }

  /* ------------------------------------------------------------------------
     1. Bilingual Translation Engine
     ------------------------------------------------------------------------ */
  function applyTranslations() {
    var lang = state.lang;
    document.documentElement.setAttribute('lang', lang);

    // Update page title & meta description
    var pageKey = document.body.getAttribute('data-page') || 'home';
    var metaSet = window.NADI_PAGE_META && window.NADI_PAGE_META[pageKey];
    if (metaSet && metaSet[lang]) {
      document.title = metaSet[lang].title;
      var descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute('content', metaSet[lang].desc);
      var ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', metaSet[lang].title);
      var ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', metaSet[lang].desc);
    }

    // Text content
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (val !== key) el.textContent = val;
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      var val = t(key);
      if (val !== key) el.setAttribute('placeholder', val);
    });

    // ARIA labels
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      var val = t(key);
      if (val !== key) el.setAttribute('aria-label', val);
    });

    // Active language button state
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var isAct = btn.getAttribute('data-lang-btn') === lang;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
  }

  function updateWhatsAppLinks() {
    var waNum = (window.NADI_SITE && window.NADI_SITE.whatsappNumber) || '6281234567890';
    var pageKey = document.body.getAttribute('data-page') || 'home';
    var messages = {
      id: {
        home: 'Halo Nadi Wellness, saya ingin menanyakan ketersediaan jadwal spa.',
        tentang: 'Halo Nadi Wellness, saya ingin mengenal lebih lanjut layanan dan filosofi perawatan Anda.',
        treatment: 'Halo Nadi Wellness, saya ingin berkonsultasi mengenai pilihan treatment yang sesuai.',
        detail: 'Halo Nadi Wellness, saya tertarik dengan treatment unggulan dan ingin menanyakan detail jadwal.',
        paket: 'Halo Nadi Wellness, saya ingin menanyakan ketersediaan paket perawatan spa.',
        terapis: 'Halo Nadi Wellness, saya ingin berkonsultasi mengenai preferensi terapis dan tekanan pijat.',
        fasilitas: 'Halo Nadi Wellness, saya ingin menanyakan ketersediaan suite privat dan fasilitas sauna.',
        ritual: 'Halo Nadi Wellness, saya ingin bertanya tentang alur kedatangan dan persiapan sebelum sesi.',
        harga: 'Halo Nadi Wellness, saya ingin mengonfirmasi daftar harga dan reservasi sesi spa.',
        galeri: 'Halo Nadi Wellness, saya melihat galeri ruangan dan tertarik menjadwalkan kunjungan.'
      },
      en: {
        home: 'Hello Nadi Wellness, I would like to inquire about spa session availability.',
        tentang: 'Hello Nadi Wellness, I would like to learn more about your sanctuary and philosophy.',
        treatment: 'Hello Nadi Wellness, I would like to consult on which treatment suits me best.',
        detail: 'Hello Nadi Wellness, I am interested in your signature treatment and schedule availability.',
        paket: 'Hello Nadi Wellness, I would like to ask about your curated care packages.',
        terapis: 'Hello Nadi Wellness, I would like to consult on therapist preferences and massage pressure.',
        fasilitas: 'Hello Nadi Wellness, I would like to inquire about private suite and sauna availability.',
        ritual: 'Hello Nadi Wellness, I have a question regarding arrival etiquette and pre-session prep.',
        harga: 'Hello Nadi Wellness, I would like to confirm rates and schedule a spa visit.',
        galeri: 'Hello Nadi Wellness, I viewed your gallery and would like to arrange a visit.'
      }
    };
    var msg = (messages[state.lang] && messages[state.lang][pageKey]) || messages.id.home;
    var href = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(msg);
    document.querySelectorAll('[data-wa-link]').forEach(function (a) {
      a.setAttribute('href', href);
    });
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header, Mobile Drawer & Back to Top
     ------------------------------------------------------------------------ */
  function initHeaderAndDrawer() {
    var header = document.querySelector('.site-header');
    var backTop = document.querySelector('.float-top');

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (backTop) backTop.classList.toggle('is-visible', y > 420);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backTop) {
      backTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    var drawer = document.getElementById('mobile-drawer');
    var openBtn = document.querySelector('[data-drawer-open]');
    var closeBtns = document.querySelectorAll('[data-drawer-close]');

    function setDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.style.overflow = open ? 'hidden' : '';
      if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    state.closeDrawer = function () { setDrawer(false); };

    if (openBtn) openBtn.addEventListener('click', function () { setDrawer(true); });
    closeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () { setDrawer(false); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        setDrawer(false);
        closeModal();
        closeLightbox();
      }
    });

    // Language switch buttons
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLang(btn.getAttribute('data-lang-btn'));
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Interactive Generic Tabs
     ------------------------------------------------------------------------ */
  function initTabs() {
    document.querySelectorAll('[data-tab-group]').forEach(function (group) {
      var buttons = group.querySelectorAll('[data-tab-target]');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var targetId = btn.getAttribute('data-tab-target');
          buttons.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          group.querySelectorAll('.tab-panel').forEach(function (panel) {
            panel.classList.toggle('is-active', panel.id === targetId);
          });
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Content Filters (Treatments Page)
     ------------------------------------------------------------------------ */
  function initTreatmentFilters() {
    var filterBar = document.querySelector('[data-filter-bar="treatments"]');
    if (!filterBar) return;
    var buttons = filterBar.querySelectorAll('[data-filter]');
    var cards = document.querySelectorAll('[data-treatment-cat]');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter');
        buttons.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        cards.forEach(function (card) {
          var match = cat === 'all' || card.getAttribute('data-treatment-cat') === cat;
          card.style.display = match ? '' : 'none';
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Dynamic Treatment Detail Spec View (Page 04)
     ------------------------------------------------------------------------ */
  function initDetailSwitcher() {
    var wrap = document.getElementById('detail-spec-app');
    if (!wrap) return;

    // Read query param ?id=basalt etc.
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get('id');
      if (q && window.NADI_DETAILS && window.NADI_DETAILS[q]) {
        state.detailKey = q;
      }
    } catch (e) {}

    wrap.querySelectorAll('[data-detail-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.detailKey = btn.getAttribute('data-detail-tab');
        wrap.querySelectorAll('[data-detail-tab]').forEach(function (b) {
          var act = b === btn;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-selected', act ? 'true' : 'false');
        });
        renderDetailSpec();
      });
    });
  }

  function renderDetailSpec() {
    var wrap = document.getElementById('detail-spec-app');
    if (!wrap || !window.NADI_DETAILS) return;
    var item = window.NADI_DETAILS[state.detailKey] || window.NADI_DETAILS.rempah;
    var lang = state.lang;

    // Highlight active tab
    wrap.querySelectorAll('[data-detail-tab]').forEach(function (b) {
      var act = b.getAttribute('data-detail-tab') === state.detailKey;
      b.classList.toggle('is-active', act);
      b.setAttribute('aria-selected', act ? 'true' : 'false');
    });

    var setText = function (id, val) {
      var el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText('det-code', item.code);
    setText('det-title', item.title[lang]);
    setText('det-subtitle', item.subtitle[lang]);
    setText('det-duration', item.duration[lang]);
    setText('det-price', item.price);
    setText('det-pressure', item.pressure[lang]);
    setText('det-notes', item.notes[lang]);

    var img = document.getElementById('det-image');
    if (img) {
      img.setAttribute('src', item.image);
      img.setAttribute('alt', item.title[lang] + ' — Nadi Wellness');
    }

    var benList = document.getElementById('det-benefits');
    if (benList) {
      benList.innerHTML = '';
      item.benefits[lang].forEach(function (text) {
        var li = document.createElement('li');
        li.style.padding = '8px 0';
        li.style.borderBottom = '1px solid var(--line)';
        li.textContent = '• ' + text;
        benList.appendChild(li);
      });
    }

    var stepList = document.getElementById('det-steps');
    if (stepList) {
      stepList.innerHTML = '';
      item.steps[lang].forEach(function (text, i) {
        var li = document.createElement('li');
        li.style.display = 'flex';
        li.style.gap = '12px';
        li.style.padding = '10px 0';
        li.style.borderBottom = '1px solid var(--line)';
        var num = document.createElement('span');
        num.className = 'font-mono';
        num.style.color = 'var(--gold-text)';
        num.style.flexShrink = '0';
        num.textContent = String(i + 1).padStart(2, '0');
        var span = document.createElement('span');
        span.textContent = text;
        li.appendChild(num);
        li.appendChild(span);
        stepList.appendChild(li);
      });
    }

    // Update SVG Anatomy Focus Zones
    document.querySelectorAll('[data-zone]').forEach(function (zoneEl) {
      var z = zoneEl.getAttribute('data-zone');
      zoneEl.classList.toggle('is-focus', item.zones.indexOf(z) !== -1);
    });
  }

  /* ------------------------------------------------------------------------
     6. Dynamic Pricing Rate Ledger Tabs (Page 09)
     ------------------------------------------------------------------------ */
  function initPricingTabs() {
    var app = document.getElementById('pricing-ledger-app');
    if (!app) return;

    app.querySelectorAll('[data-pricing-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.pricingKey = btn.getAttribute('data-pricing-tab');
        app.querySelectorAll('[data-pricing-tab]').forEach(function (b) {
          var act = b === btn;
          b.classList.toggle('is-active', act);
          b.setAttribute('aria-selected', act ? 'true' : 'false');
        });
        renderPricingTable();
      });
    });
  }

  function renderPricingTable() {
    var tbody = document.getElementById('pricing-tbody');
    if (!tbody || !window.NADI_PRICING) return;
    var rows = window.NADI_PRICING[state.pricingKey] || window.NADI_PRICING.treat;
    var lang = state.lang;
    tbody.innerHTML = '';

    rows.forEach(function (row) {
      var tr = document.createElement('tr');
      var tdName = document.createElement('td');
      tdName.style.fontWeight = '600';
      tdName.textContent = row.name[lang];

      var tdCat = document.createElement('td');
      tdCat.className = 'font-mono';
      tdCat.style.fontSize = '0.78rem';
      tdCat.style.color = 'var(--ink-muted)';
      tdCat.textContent = row.cat[lang];

      var tdDur = document.createElement('td');
      tdDur.className = 'font-mono';
      tdDur.style.fontSize = '0.82rem';
      tdDur.textContent = row.dur[lang];

      var tdPrice = document.createElement('td');
      tdPrice.className = 'ledger-price';
      tdPrice.textContent = row.price;

      tr.appendChild(tdName);
      tr.appendChild(tdCat);
      tr.appendChild(tdDur);
      tr.appendChild(tdPrice);
      tbody.appendChild(tr);
    });
  }

  /* ------------------------------------------------------------------------
     7. Gallery Filter & Interactive Lightbox (Page 10)
     ------------------------------------------------------------------------ */
  function initGallery() {
    var grid = document.getElementById('gallery-grid');
    if (!grid || !window.NADI_GALLERY) return;

    var filterBar = document.querySelector('[data-filter-bar="gallery"]');
    if (filterBar) {
      filterBar.querySelectorAll('[data-filter]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var cat = btn.getAttribute('data-filter');
          filterBar.querySelectorAll('[data-filter]').forEach(function (b) {
            b.classList.toggle('is-active', b === btn);
            b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
          });
          grid.querySelectorAll('.gallery-card').forEach(function (card) {
            var match = cat === 'all' || card.getAttribute('data-cat') === cat;
            card.classList.toggle('is-hidden', !match);
          });
        });
      });
    }

    // Lightbox navigation
    var prevBtn = document.querySelector('[data-lb-prev]');
    var nextBtn = document.querySelector('[data-lb-next]');
    var closeBtn = document.querySelector('[data-lb-close]');
    var lb = document.getElementById('lightbox');

    if (prevBtn) prevBtn.addEventListener('click', function () { stepLightbox(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { stepLightbox(1); });
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (lb) {
      lb.addEventListener('click', function (e) {
        if (e.target === lb) closeLightbox();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!lb || !lb.classList.contains('is-open')) return;
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  function renderGallery() {
    var grid = document.getElementById('gallery-grid');
    if (!grid || !window.NADI_GALLERY) return;
    var activeFilterBtn = document.querySelector('[data-filter-bar="gallery"] .filter-btn.is-active');
    var activeCat = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';
    var lang = state.lang;

    grid.innerHTML = '';
    window.NADI_GALLERY.forEach(function (plate, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery-card ' + plate.span + (activeCat !== 'all' && plate.cat !== activeCat ? ' is-hidden' : '');
      btn.setAttribute('data-cat', plate.cat);
      btn.setAttribute('aria-label', plate.title[lang]);

      var frame = document.createElement('div');
      frame.className = (idx === 0 ? 'arch-frame ' : 'plate-frame ') + plate.ratio;

      var img = document.createElement('img');
      img.src = plate.src;
      img.alt = plate.title[lang] + ' — Nadi Wellness';
      img.loading = idx < 4 ? 'eager' : 'lazy';
      img.decoding = 'async';
      frame.appendChild(img);

      var cap = document.createElement('div');
      cap.className = 'plate-caption';
      var tSpan = document.createElement('span');
      tSpan.textContent = plate.title[lang];
      var cSpan = document.createElement('span');
      cSpan.textContent = plate.code;
      cap.appendChild(tSpan);
      cap.appendChild(cSpan);

      btn.appendChild(frame);
      btn.appendChild(cap);

      btn.addEventListener('click', function () {
        openLightbox(idx);
      });

      grid.appendChild(btn);
    });
  }

  function openLightbox(plateIdx) {
    var lb = document.getElementById('lightbox');
    if (!lb || !window.NADI_GALLERY) return;
    state.lightboxIndex = plateIdx;
    updateLightbox();
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    var lb = document.getElementById('lightbox');
    if (!lb) return;
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function stepLightbox(dir) {
    if (!window.NADI_GALLERY) return;
    var len = window.NADI_GALLERY.length;
    state.lightboxIndex = (state.lightboxIndex + dir + len) % len;
    updateLightbox();
  }

  function updateLightbox() {
    var plate = window.NADI_GALLERY && window.NADI_GALLERY[state.lightboxIndex];
    if (!plate) return;
    var lang = state.lang;
    var img = document.getElementById('lb-img');
    var title = document.getElementById('lb-title');
    var desc = document.getElementById('lb-desc');
    var count = document.getElementById('lb-counter');

    if (img) {
      img.src = plate.src;
      img.alt = plate.title[lang];
    }
    if (title) title.textContent = plate.title[lang];
    if (desc) desc.textContent = plate.desc[lang];
    if (count) count.textContent = plate.code + '  ·  ' + String(state.lightboxIndex + 1).padStart(2, '0') + ' / ' + String(window.NADI_GALLERY.length).padStart(2, '0');
  }

  /* ------------------------------------------------------------------------
     8. Testimonial Slider (Home)
     ------------------------------------------------------------------------ */
  function initSlider() {
    var wrap = document.querySelector('[data-slider]');
    if (!wrap) return;
    var track = wrap.querySelector('.slider-track');
    var slides = wrap.querySelectorAll('.slider-slide');
    var dots = wrap.querySelectorAll('.slider-dot');
    var prev = wrap.querySelector('[data-slider-prev]');
    var next = wrap.querySelector('[data-slider-next]');
    if (!track || !slides.length) return;

    function go(i) {
      state.slideIndex = (i + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + (state.slideIndex * 100) + '%)';
      dots.forEach(function (d, idx) {
        d.classList.toggle('is-active', idx === state.slideIndex);
        d.setAttribute('aria-current', idx === state.slideIndex ? 'true' : 'false');
      });
    }

    if (prev) prev.addEventListener('click', function () { go(state.slideIndex - 1); });
    if (next) next.addEventListener('click', function () { go(state.slideIndex + 1); });
    dots.forEach(function (d, idx) {
      d.addEventListener('click', function () { go(idx); });
    });

    go(0);
  }

  /* ------------------------------------------------------------------------
     9. FAQ Accordion
     ------------------------------------------------------------------------ */
  function initAccordions() {
    document.querySelectorAll('.accordion-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.accordion-item');
        var isOpen = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        if (item) item.classList.toggle('is-open', !isOpen);
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. Reservation Demo Modal & Inline Form Validation
     ------------------------------------------------------------------------ */
  function openModal() {
    var m = document.getElementById('reserve-modal');
    if (!m) return;
    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    var m = document.getElementById('reserve-modal');
    if (!m) return;
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initModalsAndForms() {
    document.querySelectorAll('[data-open-reserve]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        openModal();
      });
    });
    document.querySelectorAll('[data-close-reserve]').forEach(function (btn) {
      btn.addEventListener('click', closeModal);
    });
    var modal = document.getElementById('reserve-modal');
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal();
      });
    }

    document.querySelectorAll('[data-reserve-form]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var valid = true;
        var nameInput = form.querySelector('[name="fullName"]');
        var phoneInput = form.querySelector('[name="phone"]');
        var emailInput = form.querySelector('[name="email"]');
        var dateInput = form.querySelector('[name="date"]');
        var serviceInput = form.querySelector('[name="service"]');
        var timeInput = form.querySelector('[name="time"]');
        var guestsInput = form.querySelector('[name="guests"]');
        var notesInput = form.querySelector('[name="notes"]');

        var setErr = function (fieldName, show) {
          var el = form.querySelector('[data-err="' + fieldName + '"]');
          if (el) el.classList.toggle('is-visible', show);
          if (show) valid = false;
        };

        setErr('fullName', !nameInput || nameInput.value.trim().length < 2);
        var cleanPhone = phoneInput ? phoneInput.value.replace(/\D/g, '') : '';
        setErr('phone', cleanPhone.length < 9);
        var emailVal = emailInput ? emailInput.value.trim() : '';
        setErr('email', emailVal.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal));
        setErr('date', !dateInput || !dateInput.value);

        if (!valid) return;

        var successBox = form.querySelector('.form-success');
        var summaryEl = form.querySelector('[data-summary-text]');
        var waDraftBtn = form.querySelector('[data-wa-draft]');

        var serviceLabel = serviceInput && serviceInput.options[serviceInput.selectedIndex]
          ? serviceInput.options[serviceInput.selectedIndex].text
          : '';
        var timeLabel = timeInput && timeInput.options[timeInput.selectedIndex]
          ? timeInput.options[timeInput.selectedIndex].text
          : '';
        var guestLabel = guestsInput && guestsInput.options[guestsInput.selectedIndex]
          ? guestsInput.options[guestsInput.selectedIndex].text
          : '';

        var summaryLines = state.lang === 'en'
          ? [
              'Hello Nadi Wellness, I would like to request a session (Demo Draft):',
              '• Name: ' + nameInput.value.trim(),
              '• WhatsApp: ' + phoneInput.value.trim(),
              '• Service: ' + serviceLabel,
              '• Date: ' + dateInput.value,
              '• Time: ' + timeLabel,
              '• Guests: ' + guestLabel,
              notesInput && notesInput.value.trim() ? '• Notes: ' + notesInput.value.trim() : ''
            ]
          : [
              'Halo Nadi Wellness, saya ingin mengajukan permintaan sesi (Draf Demo):',
              '• Nama: ' + nameInput.value.trim(),
              '• WhatsApp: ' + phoneInput.value.trim(),
              '• Layanan: ' + serviceLabel,
              '• Tanggal: ' + dateInput.value,
              '• Waktu: ' + timeLabel,
              '• Tamu: ' + guestLabel,
              notesInput && notesInput.value.trim() ? '• Catatan: ' + notesInput.value.trim() : ''
            ];

        var text = summaryLines.filter(Boolean).join('\n');
        if (summaryEl) summaryEl.textContent = text;

        var waNum = (window.NADI_SITE && window.NADI_SITE.whatsappNumber) || '6281234567890';
        if (waDraftBtn) {
          waDraftBtn.setAttribute('href', 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(text));
        }

        if (successBox) successBox.classList.add('is-visible');
      });
    });
  }

  /* ------------------------------------------------------------------------
     11. Image Fallback & Scroll Reveal
     ------------------------------------------------------------------------ */
  function initImageFallbacks() {
    document.querySelectorAll('img').forEach(function (img) {
      img.addEventListener('error', function () {
        if (img.dataset.fallbackDone) return;
        img.dataset.fallbackDone = '1';
        var parent = img.parentElement;
        if (!parent) return;
        var box = document.createElement('div');
        box.className = 'img-fallback';
        box.textContent = img.getAttribute('alt') || 'Nadi Wellness';
        img.style.display = 'none';
        parent.appendChild(box);
      });
    });
  }

  /* ------------------------------------------------------------------------
     12. Seamless Cross-Page Transitions (Exit Veil · Enter Settle · bfcache)
     ------------------------------------------------------------------------ */
  var TRANSITION_KEY = 'nadi_page_transition';
  var isNavigating = false;
  var navTimer = null;

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function ensureTransitionChrome() {
    if (!document.getElementById('nadi-route-bar')) {
      var bar = document.createElement('div');
      bar.id = 'nadi-route-bar';
      bar.className = 'nadi-route-bar';
      bar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bar);
    }
    if (!document.getElementById('nadi-page-veil')) {
      var veil = document.createElement('div');
      veil.id = 'nadi-page-veil';
      veil.className = 'nadi-page-veil';
      veil.setAttribute('aria-hidden', 'true');
      veil.innerHTML =
        '<div class="nadi-veil-mark">' +
        '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<rect width="64" height="64" rx="10" fill="#3D0E14"/>' +
        '<path d="M18 47V29C18 21.268 24.268 15 32 15C39.732 15 46 21.268 46 29V47" stroke="#F4EFE6" stroke-width="2.2"/>' +
        '<path d="M23 47V29.5C23 24.253 27.029 20 32 20C36.971 20 41 24.253 41 29.5V47" stroke="#B49253" stroke-width="1.3"/>' +
        '<path d="M19 36H25.5L28.5 30L32 41L35.5 32.5L38 36H45" stroke="#B49253" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<line x1="14" y1="47" x2="50" y2="47" stroke="#F4EFE6" stroke-width="1.8"/>' +
        '</svg>' +
        '<span class="nadi-veil-label">Nadi Wellness</span>' +
        '</div>';
      document.body.appendChild(veil);
    }
  }

  function resetTransitionState() {
    isNavigating = false;
    if (navTimer) {
      clearTimeout(navTimer);
      navTimer = null;
    }
    document.documentElement.classList.remove('is-leaving');
    document.documentElement.classList.remove('is-entering');
    if (document.body) {
      document.body.style.overflow = '';
    }
  }

  function navigateWithTransition(rawUrl) {
    if (!rawUrl || isNavigating) return;

    var target;
    try {
      target = new URL(rawUrl, window.location.href);
    } catch (e) {
      window.location.assign(rawUrl);
      return;
    }

    // Same page & same search (hash-only or redundant click)
    var samePage =
      target.origin === window.location.origin &&
      target.pathname === window.location.pathname &&
      target.search === window.location.search;

    if (samePage) {
      if (state.closeDrawer) state.closeDrawer();
      closeModal();
      closeLightbox();
      if (target.hash) {
        var anchor = document.querySelector(target.hash);
        if (anchor) anchor.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    // Close any open overlays cleanly before leaving
    if (state.closeDrawer) state.closeDrawer();
    closeModal();
    closeLightbox();

    if (prefersReducedMotion()) {
      window.location.assign(target.href);
      return;
    }

    isNavigating = true;
    ensureTransitionChrome();
    try {
      sessionStorage.setItem(TRANSITION_KEY, String(Date.now()));
    } catch (e) {}

    // Trigger exit veil + top hairline progress bar
    document.documentElement.classList.remove('is-entering', 'is-entered');
    void document.documentElement.offsetWidth;
    document.documentElement.classList.add('is-leaving');

    navTimer = setTimeout(function () {
      window.location.assign(target.href);
    }, 200);
  }

  function finishEnterTransition() {
    var cameFromTransition = false;
    try {
      var ts = Number(sessionStorage.getItem(TRANSITION_KEY) || '0');
      if (ts && Date.now() - ts < 5000) cameFromTransition = true;
      sessionStorage.removeItem(TRANSITION_KEY);
    } catch (e) {}

    if (prefersReducedMotion()) {
      resetTransitionState();
      return;
    }

    document.documentElement.classList.remove('is-leaving', 'is-entering');
    if (cameFromTransition) {
      document.documentElement.classList.add('is-entered');
    }

    // Absolute failsafe so the veil or progress bar can never remain stuck
    setTimeout(function () {
      document.documentElement.classList.remove('is-entering', 'is-leaving');
    }, 600);
  }

  function initPageTransitions() {
    ensureTransitionChrome();

    // Global helper so preview wrapper (iframe host) can trigger the exact same transition
    window.NADI_NAVIGATE = navigateWithTransition;

    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!link) return;
      if (link.hasAttribute('download') || link.hasAttribute('data-open-reserve')) return;

      var targetAttr = link.getAttribute('target');
      if (targetAttr && targetAttr !== '_self') return;

      var rawHref = link.getAttribute('href');
      if (!rawHref || rawHref.charAt(0) === '#') return;
      if (/^(mailto:|tel:|javascript:|data:)/i.test(rawHref)) return;

      var url;
      try {
        url = new URL(link.href, window.location.href);
      } catch (err) {
        return;
      }

      if (url.origin !== window.location.origin) return;
      var isHtmlRoute = /\.html$/i.test(url.pathname) || /\/$/.test(url.pathname);
      if (!isHtmlRoute) return;

      // Skip hash-only jumps on current page
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search &&
        url.hash
      ) {
        if (state.closeDrawer) state.closeDrawer();
        return;
      }

      e.preventDefault();
      navigateWithTransition(url.href);
    });

    // Reset state cleanly on browser Back / Forward (bfcache restore)
    window.addEventListener('pageshow', function () {
      resetTransitionState();
      if (state.closeDrawer) state.closeDrawer();
      closeModal();
      closeLightbox();
      if (typeof state.revealCheck === 'function') state.revealCheck();
    });
  }

  function initScrollReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;
    if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
      nodes.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    document.documentElement.classList.add('js-ready');

    function revealEl(el) {
      el.classList.remove('is-waiting');
      el.classList.add('is-visible');
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight + 40) {
          revealEl(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 40px 0px' });

    function checkVisible() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      nodes.forEach(function (el) {
        if (el.classList.contains('is-visible')) return;
        var rect = el.getBoundingClientRect();
        if (rect.top <= vh + 60) {
          revealEl(el);
          obs.unobserve(el);
        }
      });
    }

    state.revealCheck = checkVisible;

    nodes.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top > (window.innerHeight || document.documentElement.clientHeight) * 1.02) {
        el.classList.add('is-waiting');
        obs.observe(el);
      } else {
        revealEl(el);
      }
    });

    window.addEventListener('scroll', checkVisible, { passive: true });
    window.addEventListener('resize', checkVisible, { passive: true });
    // Safety sweep so no element can remain trapped at opacity: 0
    setTimeout(checkVisible, 450);
    setTimeout(checkVisible, 1200);
  }

  function renderDynamicModules() {
    renderDetailSpec();
    renderPricingTable();
    renderGallery();
    if (document.getElementById('lightbox') && document.getElementById('lightbox').classList.contains('is-open')) {
      updateLightbox();
    }
  }

  /* Boot */
  document.addEventListener('DOMContentLoaded', function () {
    state.lang = getLang();
    initPageTransitions();
    initHeaderAndDrawer();
    initTabs();
    initTreatmentFilters();
    initDetailSwitcher();
    initPricingTabs();
    initGallery();
    initSlider();
    initAccordions();
    initModalsAndForms();
    initImageFallbacks();
    applyTranslations();
    renderDynamicModules();
    updateWhatsAppLinks();
    initScrollReveal();
    finishEnterTransition();
  });
})();
