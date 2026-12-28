/* ==========================================================================
   BARA & BIJI — Main Interactive Engine (Vanilla JS, Zero Dependencies)
   Handles: Bilingual ID/EN switching, localStorage persistence, mobile drawer,
   food filters, drink temperature toggle, dish detail calculator, accordion,
   reservation demo modal/form validation, WhatsApp deep links, Back to Top.
   ========================================================================== */

(function () {
  'use strict';

  var CFG = window.BARA_BIJI_CONFIG;
  var I18N = window.BARA_BIJI_DISHES ? window.BARA_BIJI_I18N : null;
  if (!CFG || !I18N) return;

  var state = {
    lang: getStoredLang(),
    foodCat: 'all',
    drinkCat: 'all',
    drinkTemp: 'hot',
    selectedDishId: getQueryParam('item') || 'iga-bakar-bara-kopi',
    spice: 'medium',
    addons: {}
  };

  function getStoredLang() {
    try {
      var saved = window.localStorage.getItem(CFG.storageKey);
      return saved === 'en' ? 'en' : 'id';
    } catch (e) {
      return 'id';
    }
  }

  function setStoredLang(lang) {
    try {
      window.localStorage.setItem(CFG.storageKey, lang);
    } catch (e) {
      /* ignore storage errors in restricted environments */
    }
  }

  function getQueryParam(key) {
    try {
      return new URLSearchParams(window.location.search).get(key);
    } catch (e) {
      return null;
    }
  }

  function getPath(obj, dotPath) {
    return dotPath.split('.').reduce(function (acc, part) {
      return acc && acc[part] !== undefined ? acc[part] : undefined;
    }, obj);
  }

  function formatPrice(amount) {
    var num = Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    if (state.lang === 'en') {
      return 'IDR ' + num.replace(/\./g, ',');
    }
    return 'Rp ' + num;
  }

  function buildWaUrl(message) {
    return 'https://wa.me/' + CFG.whatsappNumber + '?text=' + encodeURIComponent(message);
  }

  function t(path) {
    return getPath(I18N[state.lang], path);
  }

  function imgPrefix() {
    return document.body.getAttribute('data-base') || '';
  }

  function applyTranslations() {
    var dict = I18N[state.lang];
    document.documentElement.lang = state.lang;

    var pageKey = document.body.getAttribute('data-page') || 'home';
    var pageMeta = dict.meta[pageKey];
    if (pageMeta) {
      document.title = pageMeta.title;
      var descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute('content', pageMeta.desc);
      var ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', pageMeta.title);
      var ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', pageMeta.desc);
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = getPath(dict, el.getAttribute('data-i18n'));
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = getPath(dict, el.getAttribute('data-i18n-placeholder'));
      if (typeof val === 'string') {
        el.setAttribute('placeholder', val);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = getPath(dict, el.getAttribute('data-i18n-aria'));
      if (typeof val === 'string') {
        el.setAttribute('aria-label', val);
      }
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === state.lang ? 'true' : 'false');
    });

    var waMsg = state.lang === 'id'
      ? 'Halo Bara & Biji, saya ingin bertanya tentang menu dan reservasi meja (demo website).'
      : 'Hello Bara & Biji, I would like to inquire about the menu and table reservation (website demo).';
    document.querySelectorAll('[data-wa-default]').forEach(function (a) {
      a.setAttribute('href', buildWaUrl(waMsg));
    });

    renderDynamicPageContent();
  }

  function renderDynamicPageContent() {
    var page = document.body.getAttribute('data-page');
    if (page === 'home') renderHomeFeatured();
    if (page === 'food') renderFoodMenu();
    if (page === 'detail') renderDishDetail();
    if (page === 'drinks') renderDrinksMenu();
    if (page === 'promo') renderPromoTerms();
    renderGalleryCaptions();
    renderTestimonials();
    renderStrip();
    renderPillars();
  }

  function renderStrip() {
    var strip = document.getElementById('categoryStripInner');
    if (!strip) return;
    var items = t('home.stripItems') || [];
    var hrefs = [
      'pages/menu-makanan.html',
      'pages/menu-minuman.html',
      'pages/menu-makanan.html?cat=starter',
      'pages/menu-minuman.html?cat=signature',
      'pages/paket-promo.html',
      'pages/paket-promo.html#reservasi'
    ];
    strip.innerHTML = items.map(function (label, i) {
      return '<a class="strip-item" href="' + hrefs[i] + '">' + label + '</a>';
    }).join('');
  }

  function renderHomeFeatured() {
    var grid = document.getElementById('homeFeaturedGrid');
    if (!grid) return;
    var featured = window.BARA_BIJI_DISHES.filter(function (d) { return d.popular; }).slice(0, 3);
    grid.innerHTML = featured.map(function (dish) {
      return '' +
        '<article class="dish-card">' +
          '<div class="dish-card-media">' +
            '<img src="' + imgPrefix() + 'assets/images/' + dish.image + '" alt="' + escapeAttr(dish.name[state.lang]) + '" loading="lazy" width="600" height="450">' +
          '</div>' +
          '<div class="dish-card-body">' +
            '<div class="meta-line"><span>' + t('common.cat.' + dish.category) + '</span><span aria-hidden="true">·</span><span>' + t('common.popularLabel') + '</span></div>' +
            '<div class="dish-card-title-row">' +
              '<h3 class="dish-card-title">' + dish.name[state.lang] + '</h3>' +
              '<span class="dish-price">' + formatPrice(dish.basePrice) + '</span>' +
            '</div>' +
            '<p>' + dish.short[state.lang] + '</p>' +
            '<div class="dish-card-foot">' +
              '<span>' + dish.portion[state.lang] + '</span>' +
              '<a class="btn-ghost-link" href="' + imgPrefix() + 'pages/detail-menu.html?item=' + dish.id + '">' + t('common.viewDetailCta') + ' →</a>' +
            '</div>' +
          '</div>' +
        '</article>';
    }).join('').replace(/undefined/g, '');
  }

  function renderGalleryCaptions() {
    var caps = t('home.galCaps');
    if (!caps) return;
    document.querySelectorAll('[data-gal-cap]').forEach(function (el) {
      var idx = parseInt(el.getAttribute('data-gal-cap'), 10);
      if (caps[idx]) el.textContent = caps[idx];
    });
    document.querySelectorAll('[data-gal-alt]').forEach(function (img) {
      var idx = parseInt(img.getAttribute('data-gal-alt'), 10);
      if (caps[idx]) img.setAttribute('alt', caps[idx] + ' — Bara & Biji');
    });
  }

  function renderTestimonials() {
    var grid = document.getElementById('homeQuotesGrid');
    if (!grid) return;
    var quotes = t('home.quotes') || [];
    grid.innerHTML = quotes.map(function (q) {
      return '' +
        '<article class="quote-block">' +
          '<blockquote>' + q.text + '</blockquote>' +
          '<div class="quote-author"><strong>' + q.name + '</strong><span>' + q.role + '</span></div>' +
        '</article>';
    }).join('');
  }

  function renderPillars() {
    var el = document.getElementById('aboutPillarsGrid');
    if (!el) return;
    var items = t('about.pillars') || [];
    el.innerHTML = items.map(function (p) {
      return '' +
        '<div class="principle-row">' +
          '<div class="principle-num">' + p.num + '</div>' +
          '<div><h3>' + p.title + '</h3><p>' + p.desc + '</p></div>' +
        '</div>';
    }).join('');
  }

  function renderFoodMenu() {
    var container = document.getElementById('foodLedger');
    var countEl = document.getElementById('foodCount');
    if (!container) return;

    var paramCat = getQueryParam('cat');
    if (paramCat && ['grill', 'starter', 'side', 'dessert'].indexOf(paramCat) !== -1 && !container.dataset.inited) {
      state.foodCat = paramCat;
      container.dataset.inited = '1';
    }

    document.querySelectorAll('[data-food-filter]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-food-filter') === state.foodCat);
    });

    var filtered = window.BARA_BIJI_DISHES.filter(function (d) {
      return state.foodCat === 'all' || d.category === state.foodCat;
    });

    if (countEl) {
      countEl.textContent = filtered.length + ' ' + t('food.countSuffix');
    }

    if (!filtered.length) {
      container.innerHTML = '<div class="menu-row"><p>' + t('food.emptyState') + '</p></div>';
      return;
    }

    container.innerHTML = filtered.map(function (dish) {
      var popHtml = dish.popular
        ? '<span class="tag-plain">' + t('common.popularLabel') + '</span><span aria-hidden="true">·</span>'
        : '';
      return '' +
        '<article class="menu-row">' +
          '<div>' +
            '<h2 class="menu-row-title">' + dish.name[state.lang] + '</h2>' +
            '<p class="menu-row-desc">' + dish.short[state.lang] + '</p>' +
            '<div class="menu-row-meta">' +
              popHtml +
              '<span>' + t('common.cat.' + dish.category) + '</span>' +
              '<span aria-hidden="true">·</span>' +
              '<span>' + t('common.allergenLabel') + ': ' + dish.allergen[state.lang] + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="menu-row-price">' +
            '<strong>' + formatPrice(dish.basePrice) + '</strong>' +
            '<span>' + dish.portion[state.lang] + '</span>' +
          '</div>' +
          '<div class="menu-row-action">' +
            '<a class="btn" href="detail-menu.html?item=' + dish.id + '">' + t('food.inspectBtn') + '</a>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  function renderDishDetail() {
    var selector = document.getElementById('dishSelectorStrip');
    var target = document.getElementById('dishDetailContent');
    var recGrid = document.getElementById('dishRecommendations');
    if (!target) return;

    var dish = window.BARA_BIJI_DISHES.find(function (d) { return d.id === state.selectedDishId; })
      || window.BARA_BIJI_DISHES[0];
    state.selectedDishId = dish.id;
    if (!target.dataset.spiceSet || target.dataset.lastDish !== dish.id) {
      state.spice = dish.spiceDefault;
      state.addons = {};
      target.dataset.spiceSet = '1';
      target.dataset.lastDish = dish.id;
    }

    if (selector) {
      selector.innerHTML = window.BARA_BIJI_DISHES.map(function (d) {
        var active = d.id === dish.id ? ' is-active' : '';
        return '<button type="button" class="filter-btn' + active + '" data-select-dish="' + d.id + '">' + d.name[state.lang] + '</button>';
      }).join('');
    }

    var addonTotal = 0;
    var selectedAddonNames = [];
    window.BARA_BIJI_ADDONS.forEach(function (a) {
      if (state.addons[a.id]) {
        addonTotal += a.price;
        selectedAddonNames.push(a.label[state.lang]);
      }
    });
    var totalPrice = dish.basePrice + addonTotal;

    var spiceKeys = ['none', 'mild', 'medium', 'hot'];
    var spiceHtml = spiceKeys.map(function (k) {
      var active = state.spice === k ? ' is-active' : '';
      return '<button type="button" class="filter-btn' + active + '" data-spice="' + k + '">' + t('common.spice.' + k) + '</button>';
    }).join('');

    var addonsHtml = window.BARA_BIJI_ADDONS.map(function (a) {
      var checked = state.addons[a.id] ? ' checked' : '';
      return '' +
        '<label class="addon-item">' +
          '<span class="addon-item-left">' +
            '<input type="checkbox" data-addon="' + a.id + '"' + checked + '>' +
            '<span>' + a.label[state.lang] + '</span>' +
          '</span>' +
          '<span class="addon-price">+' + formatPrice(a.price) + '</span>' +
        '</label>';
    }).join('');

    var waMsg = state.lang === 'id'
      ? 'Halo Bara & Biji, saya ingin menanyakan menu: ' + dish.name.id +
        ' (Kepedasan: ' + I18N.id.common.spice[state.spice] +
        (selectedAddonNames.length ? ', Tambahan: ' + selectedAddonNames.join(', ') : '') +
        ', Estimasi: ' + formatPrice(totalPrice) + ').'
      : 'Hello Bara & Biji, I would like to inquire about: ' + dish.name.en +
        ' (Spice: ' + I18N.en.common.spice[state.spice] +
        (selectedAddonNames.length ? ', Add-ons: ' + selectedAddonNames.join(', ') : '') +
        ', Estimate: ' + formatPrice(totalPrice) + ').';

    target.innerHTML = '' +
      '<div class="detail-grid">' +
        '<div class="detail-visual-sticky">' +
          '<div class="arch-frame detail-arch">' +
            '<img src="' + imgPrefix() + 'assets/images/' + dish.image + '" alt="' + escapeAttr(dish.name[state.lang]) + '" width="800" height="880">' +
          '</div>' +
          '<p class="meta-line" style="margin-top:14px;">' +
            '<span>' + t('common.cat.' + dish.category) + '</span>' +
            '<span aria-hidden="true">·</span>' +
            '<span>' + (dish.popular ? t('common.popularLabel') : dish.portion[state.lang]) + '</span>' +
          '</p>' +
        '</div>' +
        '<div class="detail-panel">' +
          '<p class="kicker"><span class="kicker-line"></span><span>' + t('detail.kicker') + '</span></p>' +
          '<h2 class="display-md">' + dish.name[state.lang] + '</h2>' +
          '<p class="lead" style="margin-top:14px;">' + dish.fullDesc[state.lang] + '</p>' +
          '<div class="detail-spec-grid">' +
            '<div class="detail-spec-cell"><span>' + t('detail.compLabel') + '</span><strong>' + dish.composition[state.lang] + '</strong></div>' +
            '<div class="detail-spec-cell"><span>' + t('detail.portionLabel') + '</span><strong>' + dish.portion[state.lang] + '</strong></div>' +
            '<div class="detail-spec-cell"><span>' + t('detail.allergenLabel') + '</span><strong>' + dish.allergen[state.lang] + '</strong></div>' +
            '<div class="detail-spec-cell"><span>' + t('detail.timeLabel') + '</span><strong>' + dish.cookTime[state.lang] + '</strong></div>' +
          '</div>' +
          '<p class="meta-line"><strong>' + t('detail.originLabel') + ':</strong> ' + dish.origin[state.lang] + '</p>' +
          '<div class="option-group">' +
            '<span class="option-group-label">' + t('detail.spiceLabel') + '</span>' +
            '<div class="spice-buttons">' + spiceHtml + '</div>' +
          '</div>' +
          '<div class="option-group">' +
            '<span class="option-group-label">' + t('detail.addonsLabel') + '</span>' +
            '<div class="addon-list">' + addonsHtml + '</div>' +
          '</div>' +
          '<div class="detail-total-box">' +
            '<div><div style="font-size:12px;text-transform:uppercase;letter-spacing:0.1em;color:#c8cfc8;">' + t('detail.totalLabel') + '</div><div class="detail-total-price">' + formatPrice(totalPrice) + '</div></div>' +
            '<a class="btn btn-copper" href="' + buildWaUrl(waMsg) + '" target="_blank" rel="noopener noreferrer">' + t('detail.orderWaBtn') + '</a>' +
          '</div>' +
          '<p class="meta-line" style="margin-top:12px;">' + t('detail.demoCalcNote') + '</p>' +
        '</div>' +
      '</div>';

    if (recGrid) {
      var recs = (dish.recommended || []).map(function (rid) {
        return window.BARA_BIJI_DISHES.find(function (x) { return x.id === rid; });
      }).filter(Boolean);
      recGrid.innerHTML = recs.map(function (r) {
        return '' +
          '<article class="dish-card">' +
            '<div class="dish-card-media">' +
              '<img src="' + imgPrefix() + 'assets/images/' + r.image + '" alt="' + escapeAttr(r.name[state.lang]) + '" loading="lazy" width="600" height="450">' +
            '</div>' +
            '<div class="dish-card-body">' +
              '<div class="dish-card-title-row">' +
                '<h3 class="dish-card-title">' + r.name[state.lang] + '</h3>' +
                '<span class="dish-price">' + formatPrice(r.basePrice) + '</span>' +
              '</div>' +
              '<p>' + r.short[state.lang] + '</p>' +
              '<div class="dish-card-foot">' +
                '<span>' + r.portion[state.lang] + '</span>' +
                '<button type="button" class="btn-ghost-link" style="background:none;border-top:0;border-left:0;border-right:0;padding:0 0 4px;" data-select-dish="' + r.id + '">' + t('common.viewDetailCta') + ' →</button>' +
              '</div>' +
            '</div>' +
          '</article>';
      }).join('');
    }
  }

  function renderDrinksMenu() {
    var ledger = document.getElementById('drinksLedger');
    if (!ledger) return;

    var paramCat = getQueryParam('cat');
    if (paramCat && ['manual', 'signature', 'espresso', 'noncoffee'].indexOf(paramCat) !== -1 && !ledger.dataset.inited) {
      state.drinkCat = paramCat;
      ledger.dataset.inited = '1';
    }

    document.querySelectorAll('[data-drink-filter]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-drink-filter') === state.drinkCat);
    });
    document.querySelectorAll('[data-temp-switch]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-temp-switch') === state.drinkTemp);
      btn.setAttribute('aria-pressed', btn.getAttribute('data-temp-switch') === state.drinkTemp ? 'true' : 'false');
    });

    var list = window.BARA_BIJI_DRINKS.filter(function (d) {
      return state.drinkCat === 'all' || d.category === state.drinkCat;
    });

    ledger.innerHTML = list.map(function (drink) {
      var tempNote = '';
      var displayPrice = drink.icePrice;
      if (drink.hasTemp) {
        displayPrice = state.drinkTemp === 'hot' ? drink.hotPrice : drink.icePrice;
        tempNote = state.drinkTemp === 'hot' ? t('drinks.tempHot') : t('drinks.tempIce');
      } else {
        tempNote = t('drinks.tempIceOnly');
      }
      var optsText = drink.hasTemp
        ? t('drinks.tempHot') + ' ' + formatPrice(drink.hotPrice) + ' / ' + t('drinks.tempIce') + ' ' + formatPrice(drink.icePrice)
        : t('drinks.tempIceOnly');

      return '' +
        '<article class="menu-row">' +
          '<div>' +
            '<h2 class="menu-row-title">' + drink.name[state.lang] + '</h2>' +
            '<p class="menu-row-desc">' + drink.desc[state.lang] + '</p>' +
            '<div class="menu-row-meta">' +
              '<span>' + t('common.cat.' + drink.category) + '</span>' +
              '<span aria-hidden="true">·</span>' +
              '<span>' + t('drinks.sizeLabel') + ': ' + drink.size[state.lang] + '</span>' +
              '<span aria-hidden="true">·</span>' +
              '<span>' + optsText + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="menu-row-price">' +
            '<strong>' + formatPrice(displayPrice) + '</strong>' +
            '<span>' + tempNote + '</span>' +
          '</div>' +
          '<div class="menu-row-action">' +
            '<button type="button" class="btn" data-open-reserve="' + escapeAttr(drink.name[state.lang]) + '">' + t('common.reserveCta') + '</button>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  function renderPromoTerms() {
    var list = document.getElementById('promoAccordion');
    if (!list) return;
    var terms = t('promo.terms') || [];
    list.innerHTML = terms.map(function (item, idx) {
      var expanded = idx === 0 ? 'true' : 'false';
      var openClass = idx === 0 ? ' is-open' : '';
      return '' +
        '<div class="accordion-item">' +
          '<button type="button" class="accordion-trigger" aria-expanded="' + expanded + '" aria-controls="term-panel-' + idx + '">' +
            '<span>' + item.q + '</span>' +
            '<span class="accordion-icon" aria-hidden="true">+</span>' +
          '</button>' +
          '<div class="accordion-panel' + openClass + '" id="term-panel-' + idx + '">' +
            '<p style="margin:0;">' + item.a + '</p>' +
          '</div>' +
        '</div>';
    }).join('');
  }

  function escapeAttr(str) {
    return String(str || '').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function setupGlobalEvents() {
    // Language switcher buttons
    document.addEventListener('click', function (e) {
      var langBtn = e.target.closest('.lang-btn');
      if (langBtn) {
        var next = langBtn.getAttribute('data-lang');
        if (next === 'id' || next === 'en') {
          state.lang = next;
          setStoredLang(next);
          applyTranslations();
        }
        return;
      }

      var foodBtn = e.target.closest('[data-food-filter]');
      if (foodBtn) {
        state.foodCat = foodBtn.getAttribute('data-food-filter');
        renderFoodMenu();
        return;
      }

      var drinkBtn = e.target.closest('[data-drink-filter]');
      if (drinkBtn) {
        state.drinkCat = drinkBtn.getAttribute('data-drink-filter');
        renderDrinksMenu();
        return;
      }

      var tempBtn = e.target.closest('[data-temp-switch]');
      if (tempBtn) {
        state.drinkTemp = tempBtn.getAttribute('data-temp-switch');
        renderDrinksMenu();
        return;
      }

      var dishPick = e.target.closest('[data-select-dish]');
      if (dishPick) {
        state.selectedDishId = dishPick.getAttribute('data-select-dish');
        renderDishDetail();
        var sectionTop = document.getElementById('dishDetailContent');
        if (sectionTop && window.scrollY > sectionTop.offsetTop) {
          sectionTop.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }

      var spiceBtn = e.target.closest('[data-spice]');
      if (spiceBtn) {
        state.spice = spiceBtn.getAttribute('data-spice');
        renderDishDetail();
        return;
      }

      var accBtn = e.target.closest('.accordion-trigger');
      if (accBtn) {
        var isOpen = accBtn.getAttribute('aria-expanded') === 'true';
        var panelId = accBtn.getAttribute('aria-controls');
        var panel = document.getElementById(panelId);
        accBtn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        if (panel) panel.classList.toggle('is-open', !isOpen);
        return;
      }

      var openModalBtn = e.target.closest('[data-open-reserve]');
      if (openModalBtn) {
        openReserveModal(openModalBtn.getAttribute('data-open-reserve'));
        return;
      }

      if (e.target.closest('[data-close-modal]') || e.target.classList.contains('modal-backdrop')) {
        closeReserveModal();
      }
    });

    document.addEventListener('change', function (e) {
      var addon = e.target.closest('[data-addon]');
      if (addon) {
        state.addons[addon.getAttribute('data-addon')] = addon.checked;
        renderDishDetail();
      }
    });

    // Mobile drawer
    var drawer = document.getElementById('mobileDrawer');
    var toggle = document.getElementById('menuToggle');
    var closeBtn = document.getElementById('drawerClose');
    if (drawer && toggle) {
      toggle.addEventListener('click', function () {
        drawer.classList.add('is-open');
        toggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
      });
    }
    if (drawer && closeBtn) {
      closeBtn.addEventListener('click', closeDrawer);
    }
    if (drawer) {
      drawer.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', closeDrawer);
      });
    }

    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove('is-open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    // Escape key closes drawer or modal
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeDrawer();
        closeReserveModal();
      }
    });

    // Back to top button
    var topBtn = document.getElementById('backToTop');
    if (topBtn) {
      window.addEventListener('scroll', function () {
        topBtn.classList.toggle('is-visible', window.scrollY > 360);
      }, { passive: true });
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Attach demo form handlers
    document.querySelectorAll('[data-demo-form]').forEach(function (form) {
      form.addEventListener('submit', handleDemoFormSubmit);
    });
  }

  function openReserveModal(preselectNote) {
    var modal = document.getElementById('reserveModal');
    if (!modal) return;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    var noteField = modal.querySelector('textarea[name="notes"]');
    if (noteField && preselectNote && preselectNote !== 'general') {
      noteField.value = preselectNote;
    }
    var nameInput = modal.querySelector('input[name="name"]');
    if (nameInput) nameInput.focus();
  }

  function closeReserveModal() {
    var modal = document.getElementById('reserveModal');
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function handleDemoFormSubmit(e) {
    e.preventDefault();
    var form = e.target;
    var notice = form.querySelector('.form-notice');
    var waLinkWrap = form.querySelector('[data-wa-summary-link]');

    var name = (form.querySelector('[name="name"]').value || '').trim();
    var phone = (form.querySelector('[name="phone"]').value || '').replace(/[^\d+]/g, '');
    var date = (form.querySelector('[name="date"]').value || '').trim();
    var guests = (form.querySelector('[name="guests"]').value || '2').trim();
    var pkgEl = form.querySelector('[name="package"]');
    var pkgText = pkgEl ? pkgEl.options[pkgEl.selectedIndex].text : '';
    var notes = (form.querySelector('[name="notes"]') ? form.querySelector('[name="notes"]').value : '').trim();

    if (!name || !phone || !date) {
      showNotice(notice, t('form.errRequired'), true);
      if (waLinkWrap) waLinkWrap.style.display = 'none';
      return;
    }
    if (phone.replace(/\D/g, '').length < 9) {
      showNotice(notice, t('form.errPhone'), true);
      if (waLinkWrap) waLinkWrap.style.display = 'none';
      return;
    }

    var summary = state.lang === 'id'
      ? 'Halo Bara & Biji, saya ingin reservasi (demo):\n' +
        'Nama: ' + name + '\n' +
        'No. WA: ' + phone + '\n' +
        'Tanggal: ' + date + '\n' +
        'Jumlah Tamu: ' + guests + '\n' +
        'Keperluan: ' + pkgText +
        (notes ? '\nCatatan: ' + notes : '')
      : 'Hello Bara & Biji, I would like to inquire about a reservation (demo):\n' +
        'Name: ' + name + '\n' +
        'WhatsApp: ' + phone + '\n' +
        'Date: ' + date + '\n' +
        'Guests: ' + guests + '\n' +
        'Selection: ' + pkgText +
        (notes ? '\nNotes: ' + notes : '');

    showNotice(notice, t('form.okPrefix') + ' ' + name + ' · ' + date + ' · ' + guests + ' ' + (state.lang === 'id' ? 'tamu.' : 'guests.'), false);

    if (waLinkWrap) {
      waLinkWrap.setAttribute('href', buildWaUrl(summary));
      waLinkWrap.style.display = 'inline-flex';
    }
  }

  function showNotice(el, message, isError) {
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    el.classList.toggle('is-error', isError);
    el.classList.toggle('is-success', !isError);
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupGlobalEvents();
    applyTranslations();
  });
})();
