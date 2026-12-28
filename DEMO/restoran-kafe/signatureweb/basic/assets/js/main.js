/* ==========================================================================
   MORI TABLE — Interactive Frontend Script (Pure Vanilla JS)
   Features:
   - Persistent ID / EN bilingual switcher (localStorage 'mori_lang')
   - Sticky header scroll state & mobile navigation drawer
   - Scroll reveal animations (respects prefers-reduced-motion)
   - Interactive Food & Drink category filters + Hot/Iced toggles
   - Interactive Detail Menu dish selector + add-on price estimator
   - Interactive Lightbox Gallery (keyboard & touch-friendly)
   - Accordion FAQ / promo terms
   - Client-side demo reservation form (summary + WhatsApp handoff)
   - Back to top button & dynamic WhatsApp prefilled links
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'mori_lang';
  var rootPrefix = document.body.getAttribute('data-root') || './';
  var pageId = document.body.getAttribute('data-page') || 'home';
  var currentLang = 'id';
  var currentDishKey = 'salmon';
  var currentLightboxIndex = 0;
  var currentSpotlightIdx = 0;
  var currentQuoteIdx = 0;

  // Read saved language safely
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'id') {
      currentLang = saved;
    }
  } catch (err) {
    currentLang = 'id';
  }

  function t(key) {
    var dict = window.MORI_I18N && window.MORI_I18N[currentLang];
    if (dict && Object.prototype.hasOwnProperty.call(dict, key)) {
      return dict[key];
    }
    return key;
  }

  function formatMoney(num) {
    var prefix = currentLang === 'en' ? 'IDR ' : 'Rp ';
    var sep = currentLang === 'en' ? ',' : '.';
    var formatted = String(Math.round(num)).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
    return prefix + formatted;
  }

  function buildWaUrl(message) {
    var num = (window.MORI_CONFIG && window.MORI_CONFIG.whatsappNumber) || '6281234567890';
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(message);
  }

  function resolveAsset(path) {
    if (!path) return '';
    if (/^https?:\/\//i.test(path)) return path;
    var clean = path.replace(/^(\.\.\/)+/, '').replace(/^\.\//, '');
    return rootPrefix + clean;
  }

  /* ------------------------------------------------------------------------
     Apply Translations to DOM & Metadata
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (err) {
      // ignore storage restrictions
    }

    document.documentElement.lang = currentLang;

    // Text content
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key) {
        el.textContent = t(key);
      }
    });

    // Safe controlled HTML (used only for italic word highlight in hero H1)
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (key) {
        el.innerHTML = t(key);
      }
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (key) {
        el.setAttribute('placeholder', t(key));
      }
    });

    // Image alt text
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (key) {
        el.setAttribute('alt', t(key));
      }
    });

    // Aria labels & titles
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (key) {
        el.setAttribute('aria-label', t(key));
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-title');
      if (key) {
        el.setAttribute('title', t(key));
      }
    });

    // Update active state on language buttons
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var bLang = btn.getAttribute('data-lang');
      var active = bLang === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    // Update page SEO metadata dynamically for active language
    var titleKey = 'seo.' + pageId + '.title';
    var descKey = 'seo.' + pageId + '.desc';
    if (window.MORI_I18N[currentLang][titleKey]) {
      document.title = t(titleKey);
      var ogTitle = document.querySelector('meta[property="og:title"]');
      var twTitle = document.querySelector('meta[name="twitter:title"]');
      if (ogTitle) ogTitle.setAttribute('content', t(titleKey));
      if (twTitle) twTitle.setAttribute('content', t(titleKey));
    }
    if (window.MORI_I18N[currentLang][descKey]) {
      var metaDesc = document.querySelector('meta[name="description"]');
      var ogDesc = document.querySelector('meta[property="og:description"]');
      var twDesc = document.querySelector('meta[name="twitter:description"]');
      if (metaDesc) metaDesc.setAttribute('content', t(descKey));
      if (ogDesc) ogDesc.setAttribute('content', t(descKey));
      if (twDesc) twDesc.setAttribute('content', t(descKey));
    }

    // Update WhatsApp generic links
    document.querySelectorAll('[data-wa-template]').forEach(function (link) {
      var tpl = link.getAttribute('data-wa-template');
      var msg = '';
      if (tpl === 'general') {
        msg = currentLang === 'en'
          ? 'Hello Mori Table, I would like to ask about menu options and table availability.'
          : 'Halo Mori Table, saya ingin bertanya mengenai menu dan ketersediaan meja.';
      } else if (tpl === 'midday') {
        msg = currentLang === 'en'
          ? 'Hello Mori Table, I would like to inquire about the Midday Table Set package.'
          : 'Halo Mori Table, saya ingin menanyakan paket Midday Table Set.';
      } else if (tpl === 'evening') {
        msg = currentLang === 'en'
          ? 'Hello Mori Table, I would like to inquire about the Mori Evening Pairing for 2 guests.'
          : 'Halo Mori Table, saya ingin menanyakan paket Mori Evening Pairing untuk 2 tamu.';
      } else if (tpl === 'afternoon') {
        msg = currentLang === 'en'
          ? 'Hello Mori Table, I would like to inquire about the Afternoon Tea Pause package.'
          : 'Halo Mori Table, saya ingin menanyakan paket Afternoon Tea Pause.';
      } else if (tpl === 'private') {
        msg = currentLang === 'en'
          ? 'Hello Mori Table, I would like to ask about availability for the 8-seat Private Dining Room.'
          : 'Halo Mori Table, saya ingin menanyakan ketersediaan Ruang Makan Privat (8 kursi).';
      }
      link.setAttribute('href', buildWaUrl(msg));
    });

    // Re-render dynamic interactive widgets in the new language
    updateFilterCounters();
    updateDrinkTempLabels();
    if (document.getElementById('spotlight-photo-img')) {
      renderSpotlight(currentSpotlightIdx);
    }
    if (document.getElementById('quote-stage-body')) {
      renderQuote(currentQuoteIdx);
    }
    if (document.getElementById('detail-dish-stage')) {
      renderDishDetail(currentDishKey);
    }
    if (lightboxEl && lightboxEl.classList.contains('is-open')) {
      updateLightboxContent(currentLightboxIndex);
    }
  }

  /* ------------------------------------------------------------------------
     Sticky Header & Back to Top
     ------------------------------------------------------------------------ */
  var header = document.querySelector('.site-header');
  var backTopBtn = document.querySelector('.fab-top');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (backTopBtn) backTopBtn.classList.toggle('is-visible', y > 420);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backTopBtn) {
    backTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     Desktop Dropdown Keyboard Support & Mobile Drawer
     ------------------------------------------------------------------------ */
  var dropdownItems = document.querySelectorAll('.nav-item.has-dropdown');
  dropdownItems.forEach(function (item) {
    var trigger = item.querySelector('.nav-link');
    if (trigger) {
      trigger.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          item.classList.remove('is-open');
        }
      });
    }
  });

  var mobileDrawer = document.getElementById('mobile-drawer');
  var menuToggle = document.querySelector('.menu-toggle');
  var mobileClose = document.querySelector('.mobile-close');
  var mobileBackdrop = document.querySelector('.mobile-backdrop');

  function openMobileMenu() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (menuToggle) menuToggle.addEventListener('click', openMobileMenu);
  if (mobileClose) mobileClose.addEventListener('click', closeMobileMenu);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMobileMenu);
  document.querySelectorAll('.mobile-nav-link, .mobile-sublink').forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
  });

  /* ------------------------------------------------------------------------
     Language Switcher Listeners
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-lang');
      applyLanguage(target);
    });
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal Animation (with reduced-motion check & safe fallback)
     ------------------------------------------------------------------------ */
  var reveals = document.querySelectorAll('.reveal');
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------------
     Food & Drink Category Filters
     ------------------------------------------------------------------------ */
  function updateFilterCounters() {
    document.querySelectorAll('[data-filter-counter]').forEach(function (counter) {
      var listId = counter.getAttribute('data-filter-counter');
      var container = document.getElementById(listId);
      if (!container) return;
      var visible = container.querySelectorAll('.ledger-item:not(.is-hidden)').length;
      counter.textContent = t('food.filterCountLabel') + ' ' + visible + ' ' + (listId === 'drink-list' ? (currentLang === 'en' ? 'drinks' : 'minuman') : t('food.filterCountUnit'));
    });
  }

  document.querySelectorAll('[data-filter-target]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-filter-target');
      var category = btn.getAttribute('data-filter-cat');
      var group = btn.closest('.filter-group');
      if (group) {
        group.querySelectorAll('.filter-btn').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
      }
      var list = document.getElementById(targetId);
      if (!list) return;
      list.querySelectorAll('.ledger-item').forEach(function (item) {
        var itemCat = item.getAttribute('data-cat');
        var show = category === 'all' || itemCat === category;
        item.classList.toggle('is-hidden', !show);
      });
      updateFilterCounters();
    });
  });

  /* ------------------------------------------------------------------------
     Drink Menu Hot / Iced Preference Toggle
     ------------------------------------------------------------------------ */
  var selectedTemp = 'hot';

  function updateDrinkTempLabels() {
    document.querySelectorAll('[data-drink-temp-note]').forEach(function (el) {
      var baseHot = el.getAttribute('data-hot-price');
      var baseIced = el.getAttribute('data-iced-price');
      var onlyIced = el.getAttribute('data-only-iced') === 'true';
      var priceEl = el.closest('.ledger-item') && el.closest('.ledger-item').querySelector('.ledger-price');
      if (onlyIced) {
        el.textContent = currentLang === 'en' ? 'Served chilled · 330 ml' : 'Sajian dingin · 330 ml';
        if (priceEl && baseIced) priceEl.textContent = formatMoney(Number(baseIced));
      } else if (selectedTemp === 'iced') {
        el.textContent = currentLang === 'en' ? 'Selected: Iced · 330 ml' : 'Pilihan: Dingin · 330 ml';
        if (priceEl && baseIced) priceEl.textContent = formatMoney(Number(baseIced));
      } else {
        el.textContent = currentLang === 'en' ? 'Selected: Hot · 240 ml' : 'Pilihan: Panas · 240 ml';
        if (priceEl && baseHot) priceEl.textContent = formatMoney(Number(baseHot));
      }
    });
  }

  document.querySelectorAll('.temp-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectedTemp = btn.getAttribute('data-temp') === 'iced' ? 'iced' : 'hot';
      document.querySelectorAll('.temp-btn').forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      updateDrinkTempLabels();
    });
  });

  /* ------------------------------------------------------------------------
     Interactive Detail Menu Switcher + Add-On Price Estimator
     ------------------------------------------------------------------------ */
  function readDishFromQuery() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get('dish');
      if (q && window.MORI_DISH_DETAILS && window.MORI_DISH_DETAILS[q]) {
        return q;
      }
    } catch (err) {
      // ignore
    }
    return 'salmon';
  }

  function renderDishDetail(key) {
    var stage = document.getElementById('detail-dish-stage');
    if (!stage || !window.MORI_DISH_DETAILS) return;
    var dish = window.MORI_DISH_DETAILS[key] || window.MORI_DISH_DETAILS.salmon;
    currentDishKey = dish.idKey;

    document.querySelectorAll('.detail-tab-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-dish') === currentDishKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    var photo = document.getElementById('detail-photo');
    var tag = document.getElementById('detail-tag');
    var name = document.getElementById('detail-name');
    var desc = document.getElementById('detail-desc');
    var portion = document.getElementById('detail-portion');
    var spice = document.getElementById('detail-spice');
    var allergen = document.getElementById('detail-allergen');
    var prepTime = document.getElementById('detail-time');
    var ingList = document.getElementById('detail-ingredients');
    var addonWrap = document.getElementById('detail-addons');
    var pairing = document.getElementById('detail-pairing');

    if (photo) {
      photo.src = dish.photo;
      photo.alt = dish.name[currentLang];
    }
    if (tag) tag.textContent = dish.tag[currentLang];
    if (name) name.textContent = dish.name[currentLang];
    if (desc) desc.textContent = dish.desc[currentLang];
    if (portion) portion.textContent = dish.portion[currentLang];
    if (spice) spice.textContent = dish.spice[currentLang];
    if (allergen) allergen.textContent = dish.allergen[currentLang];
    if (prepTime) prepTime.textContent = dish.prepTime[currentLang];
    if (pairing) pairing.textContent = dish.pairing[currentLang];

    if (ingList) {
      ingList.innerHTML = '';
      dish.ingredients[currentLang].forEach(function (item) {
        var li = document.createElement('li');
        li.textContent = item;
        ingList.appendChild(li);
      });
    }

    if (addonWrap) {
      addonWrap.innerHTML = '';
      dish.addons.forEach(function (addon) {
        var row = document.createElement('div');
        row.className = 'addon-option';
        var label = document.createElement('label');
        var checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.value = String(addon.price);
        checkbox.setAttribute('data-addon-label', addon.label[currentLang]);
        checkbox.addEventListener('change', function () {
          recalcDishTotal(dish);
        });
        var txt = document.createElement('span');
        txt.textContent = addon.label[currentLang];
        label.appendChild(checkbox);
        label.appendChild(txt);

        var priceSpan = document.createElement('span');
        priceSpan.className = 'mono-meta tabular';
        priceSpan.textContent = '+' + formatMoney(addon.price);

        row.appendChild(label);
        row.appendChild(priceSpan);
        addonWrap.appendChild(row);
      });
    }

    recalcDishTotal(dish);
  }

  function recalcDishTotal(dish) {
    var totalEl = document.getElementById('detail-total-amount');
    var waBtn = document.getElementById('detail-wa-btn');
    var checked = document.querySelectorAll('#detail-addons input[type="checkbox"]:checked');
    var sum = dish.basePrice;
    var chosen = [];
    checked.forEach(function (cb) {
      sum += Number(cb.value || 0);
      chosen.push(cb.getAttribute('data-addon-label'));
    });

    if (totalEl) {
      totalEl.textContent = formatMoney(sum);
    }

    if (waBtn) {
      var addonsStr = chosen.length
        ? (currentLang === 'en' ? ' with add-ons: ' : ' dengan tambahan: ') + chosen.join(', ')
        : '';
      var msg = currentLang === 'en'
        ? 'Hello Mori Table, I would like to ask about ' + dish.name.en + addonsStr + ' (est. ' + formatMoney(sum) + ').'
        : 'Halo Mori Table, saya ingin bertanya tentang hidangan ' + dish.name.id + addonsStr + ' (estimasi ' + formatMoney(sum) + ').';
      waBtn.setAttribute('href', buildWaUrl(msg));
    }
  }

  if (document.getElementById('detail-dish-stage')) {
    currentDishKey = readDishFromQuery();
    document.querySelectorAll('.detail-tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-dish');
        renderDishDetail(key);
        try {
          var url = new URL(window.location.href);
          url.searchParams.set('dish', key);
          window.history.replaceState({}, '', url.toString());
        } catch (err) {
          // ignore on file://
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Home — Interactive Dish Spotlight Switcher (Asymmetric Showcase)
     ------------------------------------------------------------------------ */
  var spotlightKeys = ['salmon', 'miso', 'pasta', 'hojicha'];

  function renderSpotlight(idx) {
    var img = document.getElementById('spotlight-photo-img');
    var desc = document.getElementById('spotlight-desc');
    var allergen = document.getElementById('spotlight-allergen');
    var link = document.getElementById('spotlight-link');
    var tag = document.getElementById('spotlight-tag');
    if (!img || !window.MORI_DISH_DETAILS) return;

    currentSpotlightIdx = (idx + spotlightKeys.length) % spotlightKeys.length;
    var key = spotlightKeys[currentSpotlightIdx];
    var dish = window.MORI_DISH_DETAILS[key];
    if (!dish) return;

    document.querySelectorAll('.spotlight-row').forEach(function (row, i) {
      var active = i === currentSpotlightIdx;
      row.classList.toggle('is-active', active);
      row.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    img.classList.add('is-fading');
    window.setTimeout(function () {
      img.src = resolveAsset(dish.photo);
      img.alt = dish.name[currentLang];
      img.classList.remove('is-fading');
    }, 120);

    if (tag) tag.textContent = dish.tag[currentLang];
    if (desc) desc.textContent = dish.desc[currentLang];
    if (allergen) allergen.textContent = dish.allergen[currentLang];
    if (link) link.setAttribute('href', './pages/detail-menu.html?dish=' + key);
  }

  document.querySelectorAll('.spotlight-row').forEach(function (row) {
    var idx = parseInt(row.getAttribute('data-spotlight-idx'), 10) || 0;
    row.addEventListener('click', function () { renderSpotlight(idx); });
    row.addEventListener('mouseenter', function () {
      if (window.innerWidth > 900) renderSpotlight(idx);
    });
  });

  /* ------------------------------------------------------------------------
     Home — Single-Focus Testimonial Stage Switcher
     ------------------------------------------------------------------------ */
  var quoteKeys = [
    { text: 'home.q1Text', name: 'home.q1Name', role: 'home.q1Role' },
    { text: 'home.q2Text', name: 'home.q2Name', role: 'home.q2Role' },
    { text: 'home.q3Text', name: 'home.q3Name', role: 'home.q3Role' }
  ];

  function renderQuote(idx) {
    var body = document.getElementById('quote-stage-body');
    var textEl = document.getElementById('quote-stage-text');
    var nameEl = document.getElementById('quote-stage-name');
    var roleEl = document.getElementById('quote-stage-role');
    if (!body || !textEl) return;

    currentQuoteIdx = (idx + quoteKeys.length) % quoteKeys.length;
    var q = quoteKeys[currentQuoteIdx];

    document.querySelectorAll('.quote-dot-btn').forEach(function (btn, i) {
      var active = i === currentQuoteIdx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    body.classList.add('is-fading');
    window.setTimeout(function () {
      textEl.textContent = t(q.text);
      if (nameEl) nameEl.textContent = t(q.name);
      if (roleEl) roleEl.textContent = t(q.role);
      body.classList.remove('is-fading');
    }, 120);
  }

  document.querySelectorAll('.quote-dot-btn').forEach(function (btn) {
    var idx = parseInt(btn.getAttribute('data-quote-idx'), 10) || 0;
    btn.addEventListener('click', function () { renderQuote(idx); });
  });

  /* ------------------------------------------------------------------------
     Home — Subtle Scroll-Linked Hero Parallax
     ------------------------------------------------------------------------ */
  var heroImg = document.querySelector('.hero-panorama img');
  if (heroImg && !prefersReduced) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        var y = Math.min(window.scrollY || 0, 720);
        heroImg.style.setProperty('--parallax-y', (y * 0.08).toFixed(1) + 'px');
        ticking = false;
      });
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Accordion (Promo Terms & FAQ)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.accordion-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var item = trigger.closest('.accordion-item');
      var panel = item && item.querySelector('.accordion-panel');
      if (!item || !panel) return;
      var isOpen = item.classList.contains('is-open');

      item.classList.toggle('is-open', !isOpen);
      trigger.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
      if (!isOpen) {
        panel.style.maxHeight = panel.scrollHeight + 'px';
      } else {
        panel.style.maxHeight = '0px';
      }
    });
  });

  /* ------------------------------------------------------------------------
     Interactive Gallery Lightbox
     ------------------------------------------------------------------------ */
  var lightboxEl = document.getElementById('gallery-lightbox');
  var lbImg = document.getElementById('lb-image');
  var lbTitle = document.getElementById('lb-title');
  var lbCaption = document.getElementById('lb-caption');
  var lbCounter = document.getElementById('lb-counter');

  function updateLightboxContent(index) {
    var list = window.MORI_GALLERY || [];
    if (!list.length) return;
    currentLightboxIndex = (index + list.length) % list.length;
    var item = list[currentLightboxIndex];
    if (lbImg) {
      lbImg.src = resolveAsset(item.src);
      lbImg.alt = item.title[currentLang];
    }
    if (lbTitle) lbTitle.textContent = item.title[currentLang];
    if (lbCaption) lbCaption.textContent = item.caption[currentLang];
    if (lbCounter) {
      lbCounter.textContent = String(currentLightboxIndex + 1).padStart(2, '0') + ' / ' + String(list.length).padStart(2, '0');
    }
  }

  function openLightbox(index) {
    if (!lightboxEl) return;
    updateLightboxContent(index);
    lightboxEl.classList.add('is-open');
    lightboxEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.classList.remove('is-open');
    lightboxEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lightbox-index]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var idx = parseInt(trigger.getAttribute('data-lightbox-index'), 10) || 0;
      openLightbox(idx);
    });
  });

  if (lightboxEl) {
    var btnPrev = document.getElementById('lb-prev');
    var btnNext = document.getElementById('lb-next');
    var btnClose = document.getElementById('lb-close');
    if (btnPrev) btnPrev.addEventListener('click', function () { updateLightboxContent(currentLightboxIndex - 1); });
    if (btnNext) btnNext.addEventListener('click', function () { updateLightboxContent(currentLightboxIndex + 1); });
    if (btnClose) btnClose.addEventListener('click', closeLightbox);
    lightboxEl.addEventListener('click', function (e) {
      if (e.target === lightboxEl) closeLightbox();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (lightboxEl && lightboxEl.classList.contains('is-open')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') updateLightboxContent(currentLightboxIndex - 1);
      if (e.key === 'ArrowRight') updateLightboxContent(currentLightboxIndex + 1);
    } else if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
      if (e.key === 'Escape') closeMobileMenu();
    }
  });

  /* ------------------------------------------------------------------------
     Demo Reservation Form (Client-Side Summary + WhatsApp Handoff)
     ------------------------------------------------------------------------ */
  var resForm = document.getElementById('demo-reservation-form');
  var feedback = document.getElementById('form-feedback');

  if (resForm && feedback) {
    var dateInput = document.getElementById('res-date');
    if (dateInput && !dateInput.value) {
      var today = new Date();
      var yyyy = today.getFullYear();
      var mm = String(today.getMonth() + 1).padStart(2, '0');
      var dd = String(today.getDate()).padStart(2, '0');
      dateInput.value = yyyy + '-' + mm + '-' + dd;
    }

    resForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('res-name').value || '').trim();
      var phone = (document.getElementById('res-phone').value || '').trim();
      var date = (document.getElementById('res-date').value || '').trim();
      var guests = (document.getElementById('res-guests').value || '').trim();
      var areaSel = document.getElementById('res-area');
      var areaText = areaSel ? areaSel.options[areaSel.selectedIndex].text : '';
      var notes = (document.getElementById('res-notes').value || '').trim();

      var cleanDigits = phone.replace(/\D/g, '');
      if (!name || cleanDigits.length < 8 || !date || !guests) {
        feedback.className = 'form-feedback is-visible is-error';
        feedback.innerHTML = '<strong>' + t('form.errMissing') + '</strong>';
        return;
      }

      var summaryLines = currentLang === 'en'
        ? [
            'Hello Mori Table, I would like to inquire about a table reservation (demo summary):',
            '- Name: ' + name,
            '- WhatsApp: ' + phone,
            '- Date: ' + date,
            '- Guests: ' + guests,
            '- Area: ' + areaText,
            notes ? '- Notes: ' + notes : ''
          ].filter(Boolean)
        : [
            'Halo Mori Table, saya ingin menanyakan reservasi meja (ringkasan demo):',
            '- Nama: ' + name,
            '- WhatsApp: ' + phone,
            '- Tanggal: ' + date,
            '- Jumlah Tamu: ' + guests,
            '- Area: ' + areaText,
            notes ? '- Catatan: ' + notes : ''
          ].filter(Boolean);

      var waHref = buildWaUrl(summaryLines.join('\n'));
      feedback.className = 'form-feedback is-visible';
      feedback.innerHTML =
        '<strong>' + t('form.okTitle') + '</strong>' +
        '<p style="margin-top:0.4rem;">' + t('form.okBody') + '</p>' +
        '<p class="mono-meta" style="margin-top:0.6rem;">' +
        name.replace(/</g, '&lt;') + ' · ' + guests + ' ' + (currentLang === 'en' ? 'guests' : 'tamu') + ' · ' + date + ' · ' + areaText +
        '</p>' +
        '<div class="form-feedback-actions">' +
        '<a class="btn btn-brass" target="_blank" rel="noopener noreferrer" href="' + waHref + '">' + t('form.okWaBtn') + '</a>' +
        '</div>';
    });
  }

  // Initialize language & widgets on boot
  applyLanguage(currentLang);
})();
