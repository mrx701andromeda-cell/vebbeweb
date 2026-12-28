/* ==========================================================================
   Racik Pagi — Frontend Interactions & Bilingual Engine
   Vanilla JS (No frameworks, zero external runtime dependencies)
   ========================================================================== */
(function () {
  'use strict';

  var LANG_STORAGE_KEY = 'racik_pagi_lang';
  var Logic = window.RacikLogic;
  var Data = window.RacikData;
  var Dict = window.RacikI18N;

  if (!Logic || !Data || !Dict) return;

  var currentLang = Logic.normalizeLang(getStoredLang());
  var basePrefix = document.body.getAttribute('data-base') || './';
  var pageKey = document.body.getAttribute('data-page') || 'home';
  var lightboxItems = [];
  var lightboxIndex = 0;
  var lastFocusedEl = null;

  function getStoredLang() {
    try {
      return window.localStorage.getItem(LANG_STORAGE_KEY) || 'id';
    } catch (e) {
      return 'id';
    }
  }

  function storeLang(lang) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (e) {
      // ignore storage restrictions
    }
  }

  function t(key) {
    var table = Dict[currentLang] || Dict.id;
    return Object.prototype.hasOwnProperty.call(table, key) ? table[key] : (Dict.id[key] || key);
  }

  function resolveAsset(relPath) {
    return basePrefix + relPath.replace(/^\.?\//, '');
  }

  function applyStaticTranslations() {
    document.documentElement.lang = currentLang;

    // Update page title & meta description dynamically for active language
    var titleKey = 'meta_' + pageKey + '_title';
    var descKey = 'meta_' + pageKey + '_desc';
    if (Dict[currentLang][titleKey]) {
      document.title = Dict[currentLang][titleKey];
      var ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', Dict[currentLang][titleKey]);
      var twTitle = document.querySelector('meta[name="twitter:title"]');
      if (twTitle) twTitle.setAttribute('content', Dict[currentLang][titleKey]);
    }
    if (Dict[currentLang][descKey]) {
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', Dict[currentLang][descKey]);
      var ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', Dict[currentLang][descKey]);
      var twDesc = document.querySelector('meta[name="twitter:description"]');
      if (twDesc) twDesc.setAttribute('content', Dict[currentLang][descKey]);
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      el.setAttribute('alt', t(el.getAttribute('data-i18n-alt')));
    });

    // Update language switch active states
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var isTarget = btn.getAttribute('data-lang') === currentLang;
      btn.setAttribute('aria-pressed', isTarget ? 'true' : 'false');
    });

    // Update generic WhatsApp links
    document.querySelectorAll('[data-wa-link]').forEach(function (link) {
      var customKey = link.getAttribute('data-wa-msg');
      var message = customKey ? t(customKey) : t('whatsapp_greeting');
      link.setAttribute('href', Logic.buildWhatsAppUrl(Data.whatsapp, message));
    });
  }

  function setLanguage(lang) {
    currentLang = Logic.normalizeLang(lang);
    storeLang(currentLang);
    applyStaticTranslations();
    renderDynamicSections();
  }

  function initLanguageSwitcher() {
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.getAttribute('data-lang'));
      });
    });
  }

  function initMobileDrawer() {
    var openBtn = document.querySelector('[data-menu-open]');
    var drawer = document.querySelector('[data-mobile-drawer]');
    var closeBtn = document.querySelector('[data-menu-close]');
    if (!openBtn || !drawer) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      openBtn.focus();
    }

    openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer) closeDrawer();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  function initBackToTop() {
    var btn = document.querySelector('.back-to-top');
    if (!btn) return;
    function toggle() {
      if (window.scrollY > 360) {
        btn.classList.add('is-visible');
      } else {
        btn.classList.remove('is-visible');
      }
    }
    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initScrollReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('js-ready');
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-pending');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    els.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        el.classList.add('is-pending');
      }
      obs.observe(el);
    });
  }

  function initImageFallbacks() {
    document.querySelectorAll('img').forEach(function (img) {
      img.addEventListener('error', function () {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = '1';
        var wrap = img.parentElement;
        if (wrap) {
          wrap.classList.add('img-fallback');
          img.style.display = 'none';
          var note = document.createElement('span');
          note.textContent = img.getAttribute('alt') || 'Racik Pagi';
          wrap.appendChild(note);
        }
      });
    });
  }

  /* ========================================================================
     Dynamic Component: Food Menu Grid (menu-makanan.html & index.html preview)
     ======================================================================== */
  var activeFoodCategory = 'all';

  function createDishCard(dish) {
    var article = document.createElement('article');
    article.className = 'menu-card card-interactive';

    var detailUrl = basePrefix + 'pages/detail-menu.html?item=' + encodeURIComponent(dish.id);
    var popularHtml = dish.popular ? '<span class="meta-sep" aria-hidden="true">·</span><span>' + t('home_popular_tag') + '</span>' : '';

    article.innerHTML =
      '<div class="menu-card-media">' +
        '<img src="' + resolveAsset(dish.image) + '" alt="' + escapeAttr(dish.name[currentLang]) + '" loading="lazy" width="670" height="536">' +
      '</div>' +
      '<div class="menu-card-body">' +
        '<div class="meta-line">' +
          '<span>' + escapeHtml(categoryLabel(dish.category)) + '</span>' +
          popularHtml +
        '</div>' +
        '<div class="menu-card-head">' +
          '<h3>' + escapeHtml(dish.name[currentLang]) + '</h3>' +
          '<span class="menu-price">' + Logic.formatIDR(dish.price) + '</span>' +
        '</div>' +
        '<p class="menu-card-desc">' + escapeHtml(dish.shortDesc[currentLang]) + '</p>' +
        '<p class="meta-line"><span>' + escapeHtml(t('food_allergen_label')) + ' ' + escapeHtml(dish.allergen[currentLang]) + '</span></p>' +
        '<div class="menu-card-foot">' +
          '<span class="tabular text-muted" style="font-size:0.78rem;">' + escapeHtml(dish.portion[currentLang]) + '</span>' +
          '<a class="btn-link" href="' + detailUrl + '">' + escapeHtml(t('home_detail_link')) + '</a>' +
        '</div>' +
      '</div>';

    return article;
  }

  function categoryLabel(cat) {
    if (cat === 'breakfast') return t('filter_breakfast');
    if (cat === 'main') return t('filter_main');
    if (cat === 'pastry') return t('filter_pastry');
    if (cat === 'coffee') return t('filter_coffee');
    if (cat === 'tea') return t('filter_tea');
    if (cat === 'cold') return t('filter_cold');
    if (cat === 'space') return t('filter_space');
    if (cat === 'food') return t('filter_food');
    if (cat === 'drink') return t('filter_drink');
    return cat;
  }

  function renderFoodGrid() {
    var grid = document.querySelector('[data-food-grid]');
    if (!grid) return;
    var items = Logic.filterItemsByCategory(Data.dishes, activeFoodCategory);
    grid.innerHTML = '';
    items.forEach(function (dish) {
      grid.appendChild(createDishCard(dish));
    });
    initImageFallbacks();
  }

  function initFoodFilters() {
    var bar = document.querySelector('[data-food-filters]');
    if (!bar) return;
    bar.querySelectorAll('.filter-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeFoodCategory = btn.getAttribute('data-category') || 'all';
        bar.querySelectorAll('.filter-tab').forEach(function (b) {
          var active = b === btn;
          b.setAttribute('aria-selected', active ? 'true' : 'false');
          b.classList.toggle('is-active', active);
        });
        renderFoodGrid();
      });
    });
  }

  /* ========================================================================
     Dynamic Component: Detail Menu Selector + Live Add-on Calculator
     ======================================================================== */
  var selectedDishId = null;
  var selectedAddonIds = {};

  function getInitialDishId() {
    var params = new URLSearchParams(window.location.search);
    var requested = params.get('item');
    var exists = Data.dishes.some(function (d) { return d.id === requested; });
    return exists ? requested : Data.dishes[0].id;
  }

  function renderDishDetail() {
    var rootEl = document.querySelector('[data-dish-detail]');
    if (!rootEl) return;
    if (!selectedDishId) selectedDishId = getInitialDishId();

    var dish = Data.dishes.find(function (d) { return d.id === selectedDishId; }) || Data.dishes[0];

    // Selector buttons
    var selWrap = document.querySelector('[data-dish-selector]');
    if (selWrap) {
      selWrap.innerHTML = '';
      Data.dishes.forEach(function (d) {
        var btn = document.createElement('button');
        btn.type = 'button';
        var isCurrent = d.id === dish.id;
        btn.className = 'filter-tab' + (isCurrent ? ' is-active' : '');
        btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
        btn.textContent = d.name[currentLang];
        btn.addEventListener('click', function () {
          selectedDishId = d.id;
          selectedAddonIds = {};
          renderDishDetail();
        });
        selWrap.appendChild(btn);
      });
    }

    var imgEl = rootEl.querySelector('[data-detail-img]');
    if (imgEl) {
      imgEl.src = resolveAsset(dish.image);
      imgEl.alt = dish.name[currentLang];
    }

    setText(rootEl, '[data-detail-category]', categoryLabel(dish.category));
    setText(rootEl, '[data-detail-title]', dish.name[currentLang]);
    setText(rootEl, '[data-detail-desc]', dish.fullDesc[currentLang]);
    setText(rootEl, '[data-detail-comp]', dish.composition[currentLang]);
    setText(rootEl, '[data-detail-portion]', dish.portion[currentLang]);
    setText(rootEl, '[data-detail-allergen]', dish.allergen[currentLang]);
    setText(rootEl, '[data-detail-pairing]', dish.pairing[currentLang]);
    setText(rootEl, '[data-detail-base]', Logic.formatIDR(dish.price));

    // Spice meter
    var spiceWrap = rootEl.querySelector('[data-detail-spice]');
    if (spiceWrap) {
      var pips = '';
      for (var i = 1; i <= 3; i++) {
        pips += '<span class="spice-pip' + (i <= dish.spice ? ' is-filled' : '') + '"></span>';
      }
      spiceWrap.innerHTML =
        '<span class="spice-meter" aria-hidden="true">' + pips + '</span> ' +
        '<span>' + escapeHtml(t('spice_' + dish.spice)) + '</span>';
    }

    // Add-ons list
    var addonWrap = rootEl.querySelector('[data-detail-addons]');
    var activePrices = [];
    var chosenNames = [];
    if (addonWrap) {
      addonWrap.innerHTML = '';
      dish.addons.forEach(function (addon) {
        var checked = Boolean(selectedAddonIds[addon.id]);
        if (checked) {
          activePrices.push(addon.price);
          chosenNames.push(addon.label[currentLang]);
        }
        var label = document.createElement('label');
        label.className = 'addon-option';
        label.innerHTML =
          '<span class="addon-left">' +
            '<input type="checkbox" ' + (checked ? 'checked' : '') + '>' +
            '<span>' + escapeHtml(addon.label[currentLang]) + '</span>' +
          '</span>' +
          '<span class="tabular">+' + Logic.formatIDR(addon.price) + '</span>';

        var cb = label.querySelector('input');
        cb.addEventListener('change', function () {
          selectedAddonIds[addon.id] = cb.checked;
          updateDetailTotal(dish);
        });
        addonWrap.appendChild(label);
      });
    }

    updateDetailTotal(dish);

    // Related dishes
    var recoWrap = document.querySelector('[data-detail-reco]');
    if (recoWrap) {
      recoWrap.innerHTML = '';
      Data.dishes.filter(function (d) { return d.id !== dish.id; }).slice(0, 3).forEach(function (d) {
        recoWrap.appendChild(createDishCard(d));
      });
    }
    initImageFallbacks();
  }

  function updateDetailTotal(dish) {
    var prices = [];
    var chosenLabels = [];
    dish.addons.forEach(function (addon) {
      if (selectedAddonIds[addon.id]) {
        prices.push(addon.price);
        chosenLabels.push(addon.label[currentLang]);
      }
    });
    var total = Logic.calculateDishTotal(dish.price, prices);
    var totalEl = document.querySelector('[data-detail-total]');
    if (totalEl) totalEl.textContent = Logic.formatIDR(total);

    var waBtn = document.querySelector('[data-detail-wa]');
    if (waBtn) {
      var msg = currentLang === 'en'
        ? 'Hello Racik Pagi, I would like to ask about "' + dish.name.en + '"' + (chosenLabels.length ? ' with extras: ' + chosenLabels.join(', ') : '') + ' (Est. ' + Logic.formatIDR(total) + ').'
        : 'Halo Racik Pagi, saya ingin bertanya tentang menu "' + dish.name.id + '"' + (chosenLabels.length ? ' dengan tambahan: ' + chosenLabels.join(', ') : '') + ' (Est. ' + Logic.formatIDR(total) + ').';
      waBtn.setAttribute('href', Logic.buildWhatsAppUrl(Data.whatsapp, msg));
    }
  }

  /* ========================================================================
     Dynamic Component: Drinks Grid + Per-Drink Hot/Iced Switch
     ======================================================================== */
  var activeDrinkCategory = 'all';
  var drinkTempState = {};

  function renderDrinksGrid() {
    var grid = document.querySelector('[data-drink-grid]');
    if (!grid) return;
    var items = Logic.filterItemsByCategory(Data.drinks, activeDrinkCategory);
    grid.innerHTML = '';

    items.forEach(function (drink) {
      if (!drinkTempState[drink.id]) {
        drinkTempState[drink.id] = drink.hasHot ? 'hot' : 'iced';
      }
      var currentTemp = drinkTempState[drink.id];
      var price = Logic.resolveDrinkPrice(drink, currentTemp);

      var card = document.createElement('article');
      card.className = 'menu-card card-interactive';

      var tempControlHtml;
      if (drink.hasHot && drink.hasIced) {
        tempControlHtml =
          '<div class="temp-switch" role="group" aria-label="' + escapeAttr(drink.name[currentLang]) + '">' +
            '<button type="button" class="temp-btn" data-temp="hot" aria-pressed="' + (currentTemp === 'hot' ? 'true' : 'false') + '">' + escapeHtml(t('temp_hot')) + '</button>' +
            '<button type="button" class="temp-btn" data-temp="iced" aria-pressed="' + (currentTemp === 'iced' ? 'true' : 'false') + '">' + escapeHtml(t('temp_iced')) + '</button>' +
          '</div>';
      } else {
        tempControlHtml = '<span class="meta-line">' + escapeHtml(t('temp_iced_only')) + '</span>';
      }

      card.innerHTML =
        '<div class="menu-card-media">' +
          '<img src="' + resolveAsset(drink.image) + '" alt="' + escapeAttr(drink.name[currentLang]) + '" loading="lazy" width="670" height="536">' +
        '</div>' +
        '<div class="menu-card-body">' +
          '<div class="meta-line"><span>' + escapeHtml(categoryLabel(drink.category)) + '</span></div>' +
          '<div class="menu-card-head">' +
            '<h3>' + escapeHtml(drink.name[currentLang]) + '</h3>' +
            '<span class="menu-price" data-drink-price>' + Logic.formatIDR(price) + '</span>' +
          '</div>' +
          '<p class="menu-card-desc">' + escapeHtml(drink.desc[currentLang]) + '</p>' +
          '<p class="meta-line"><span>' + escapeHtml(t('drink_notes_label')) + ' ' + escapeHtml(drink.notes[currentLang]) + '</span></p>' +
          '<div class="menu-card-foot">' +
            '<span class="tabular text-muted" style="font-size:0.78rem;">' + escapeHtml(drink.size[currentLang]) + '</span>' +
            tempControlHtml +
          '</div>' +
        '</div>';

      card.querySelectorAll('.temp-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          drinkTempState[drink.id] = btn.getAttribute('data-temp');
          renderDrinksGrid();
        });
      });

      grid.appendChild(card);
    });
    initImageFallbacks();
  }

  function initDrinkFilters() {
    var bar = document.querySelector('[data-drink-filters]');
    if (!bar) return;
    bar.querySelectorAll('.filter-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeDrinkCategory = btn.getAttribute('data-category') || 'all';
        bar.querySelectorAll('.filter-tab').forEach(function (b) {
          var active = b === btn;
          b.setAttribute('aria-selected', active ? 'true' : 'false');
          b.classList.toggle('is-active', active);
        });
        renderDrinksGrid();
      });
    });
  }

  /* ========================================================================
     Dynamic Component: Interactive 12-Photo Gallery & Lightbox
     ======================================================================== */
  var activeGalleryCategory = 'all';

  function renderGallery() {
    var grid = document.querySelector('[data-gallery-grid]');
    if (!grid) return;
    var items = Logic.filterItemsByCategory(Data.gallery, activeGalleryCategory);
    lightboxItems = items;
    grid.innerHTML = '';

    items.forEach(function (item, index) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery-trigger';
      btn.setAttribute('aria-label', item.title[currentLang]);
      btn.innerHTML =
        '<div class="gallery-thumb">' +
          '<img src="' + resolveAsset(item.image) + '" alt="' + escapeAttr(item.title[currentLang]) + '" loading="lazy" width="670" height="536">' +
        '</div>' +
        '<div class="gallery-caption">' +
          '<span class="gallery-caption-title">' + escapeHtml(item.title[currentLang]) + '</span>' +
          '<span class="gallery-caption-meta">' + escapeHtml(item.meta[currentLang]) + '</span>' +
        '</div>';

      btn.addEventListener('click', function () {
        openLightbox(index, btn);
      });
      grid.appendChild(btn);
    });
    initImageFallbacks();
  }

  function initGalleryFilters() {
    var bar = document.querySelector('[data-gallery-filters]');
    if (!bar) return;
    bar.querySelectorAll('.filter-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeGalleryCategory = btn.getAttribute('data-category') || 'all';
        bar.querySelectorAll('.filter-tab').forEach(function (b) {
          var active = b === btn;
          b.setAttribute('aria-selected', active ? 'true' : 'false');
          b.classList.toggle('is-active', active);
        });
        renderGallery();
      });
    });
  }

  function openLightbox(index, triggerEl) {
    var modal = document.querySelector('[data-lightbox]');
    if (!modal || !lightboxItems.length) return;
    lastFocusedEl = triggerEl || document.activeElement;
    lightboxIndex = index;
    updateLightboxView();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var closeBtn = modal.querySelector('[data-lb-close]');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    var modal = document.querySelector('[data-lightbox]');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  function stepLightbox(delta) {
    if (!lightboxItems.length) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    updateLightboxView();
  }

  function updateLightboxView() {
    var modal = document.querySelector('[data-lightbox]');
    if (!modal || !lightboxItems[lightboxIndex]) return;
    var item = lightboxItems[lightboxIndex];
    var img = modal.querySelector('[data-lb-img]');
    if (img) {
      img.src = resolveAsset(item.image);
      img.alt = item.title[currentLang];
    }
    setText(modal, '[data-lb-title]', item.title[currentLang]);
    setText(modal, '[data-lb-meta]', item.meta[currentLang]);
    setText(modal, '[data-lb-counter]', (lightboxIndex + 1) + ' / ' + lightboxItems.length);
  }

  function initLightbox() {
    var modal = document.querySelector('[data-lightbox]');
    if (!modal) return;
    var closeBtn = modal.querySelector('[data-lb-close]');
    var prevBtn = modal.querySelector('[data-lb-prev]');
    var nextBtn = modal.querySelector('[data-lb-next]');
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', function () { stepLightbox(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { stepLightbox(1); });
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  /* ========================================================================
     Accordion (FAQ & Promo Terms)
     ======================================================================== */
  function initAccordions() {
    document.querySelectorAll('.accordion-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        var panelId = btn.getAttribute('aria-controls');
        var panel = panelId ? document.getElementById(panelId) : btn.nextElementSibling;
        btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        if (panel) {
          panel.classList.toggle('is-open', !expanded);
        }
      });
    });
  }

  /* ========================================================================
     Demo Reservation Form (Client-side validation + local summary only)
     ======================================================================== */
  function initReservationForm() {
    var form = document.querySelector('[data-reservation-form]');
    if (!form) return;
    var noticeBox = document.querySelector('[data-form-notice]');
    var fields = ['name', 'phone', 'email', 'date', 'time', 'guests'];

    function clearErrors() {
      fields.forEach(function (f) {
        var input = form.elements[f];
        var err = form.querySelector('[data-err="' + f + '"]');
        if (input) input.classList.remove('is-invalid');
        if (err) err.textContent = '';
      });
      if (noticeBox) {
        noticeBox.classList.add('hidden-item');
        noticeBox.innerHTML = '';
        noticeBox.className = 'form-notice hidden-item';
      }
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearErrors();

      var values = {
        name: form.elements.name.value,
        phone: form.elements.phone.value,
        email: form.elements.email.value,
        date: form.elements.date.value,
        time: form.elements.time.value,
        guests: form.elements.guests.value,
        area: form.elements.area.value,
        notes: form.elements.notes.value.trim()
      };

      var result = Logic.validateReservationForm(values);
      if (!result.valid) {
        Object.keys(result.errors).forEach(function (key) {
          var input = form.elements[key];
          var err = form.querySelector('[data-err="' + key + '"]');
          if (input) input.classList.add('is-invalid');
          if (err) err.textContent = t(result.errors[key]);
        });
        return;
      }

      if (noticeBox) {
        var areaText = form.elements.area.options[form.elements.area.selectedIndex].text;
        var summaryMsg = currentLang === 'en'
          ? 'Hello Racik Pagi, reservation request (demo): ' + values.name + ', ' + values.guests + ' guests, ' + values.date + ' at ' + values.time + ', ' + areaText + (values.notes ? '. Notes: ' + values.notes : '')
          : 'Halo Racik Pagi, permintaan reservasi (demo): ' + values.name + ', ' + values.guests + ' tamu, ' + values.date + ' pukul ' + values.time + ', ' + areaText + (values.notes ? '. Catatan: ' + values.notes : '');

        noticeBox.className = 'form-notice form-notice--success';
        noticeBox.innerHTML =
          '<strong>' + escapeHtml(t('form_success_title')) + '</strong><br>' +
          '<span>' + escapeHtml(values.name) + ' · ' + escapeHtml(values.phone) + ' · ' + escapeHtml(values.guests) + ' · ' + escapeHtml(values.date) + ' ' + escapeHtml(values.time) + ' · ' + escapeHtml(areaText) + '</span>' +
          '<p style="margin-top:0.5rem;">' + escapeHtml(t('form_success_body')) + '</p>' +
          '<p style="margin-top:0.85rem;"><a class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer" href="' + Logic.buildWhatsAppUrl(Data.whatsapp, summaryMsg) + '">' + escapeHtml(t('form_send_wa')) + '</a></p>';
      }
    });

    form.addEventListener('reset', function () {
      setTimeout(clearErrors, 0);
    });
  }

  function renderDynamicSections() {
    renderFoodGrid();
    renderDishDetail();
    renderDrinksGrid();
    renderGallery();
    var modal = document.querySelector('[data-lightbox]');
    if (modal && modal.classList.contains('is-open')) {
      updateLightboxView();
    }
  }

  function setText(parent, selector, value) {
    var el = parent.querySelector(selector);
    if (el) el.textContent = value;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, '&#39;');
  }

  function boot() {
    applyStaticTranslations();
    initLanguageSwitcher();
    initMobileDrawer();
    initBackToTop();
    initFoodFilters();
    initDrinkFilters();
    initGalleryFilters();
    initLightbox();
    initAccordions();
    initReservationForm();
    renderDynamicSections();
    initScrollReveal();
    initImageFallbacks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
}());
