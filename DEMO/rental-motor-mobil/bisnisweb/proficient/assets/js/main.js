/* ==========================================================================
   KINETIK RENTAL — Interactive Frontend Engine (Pure Vanilla JS)
   Menangani: Bilingual ID/EN (localStorage), Header Scroll, Mobile Drawer,
   Story Rail Scrollspy, Katalog Filter, Detail Unit + Kalkulator Estimasi,
   Galeri Lightbox, FAQ Accordion, Validasi Form Frontend, Back to Top.
   ========================================================================== */

(function () {
  'use strict';

  var LANG_KEY = 'kinetik_lang';
  var root = document.documentElement;
  root.classList.add('js-ready');

  var isSubpage = window.location.pathname.indexOf('/pages/') !== -1;
  var basePath = isSubpage ? '../' : '';
  var pagesPrefix = isSubpage ? '' : 'pages/';

  var state = {
    lang: (function () {
      try {
        var saved = localStorage.getItem(LANG_KEY);
        return saved === 'en' ? 'en' : 'id';
      } catch (e) {
        return 'id';
      }
    })(),
    catalogCat: 'all',
    catalogMode: 'all',
    activeUnitId: 'obsidian-s-class',
    lightboxIndex: 0
  };

  function getT(path, lang) {
    var dict = window.KINETIK_I18N[lang || state.lang];
    var parts = path.split('.');
    var cur = dict;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return '';
      cur = cur[parts[i]];
    }
    return cur;
  }

  function formatIDR(num) {
    var prefix = state.lang === 'en' ? 'IDR ' : 'Rp ';
    return prefix + Number(num || 0).toLocaleString('id-ID');
  }

  function buildWaUrl(text) {
    return 'https://wa.me/' + window.KINETIK_CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text);
  }

  function defaultWaGreeting() {
    return state.lang === 'en'
      ? 'Hello Kinetik Rental, I would like to check car availability.'
      : 'Halo Kinetik Rental, saya ingin menanyakan ketersediaan unit mobil.';
  }

  function getPageKey() {
    return document.body.getAttribute('data-page') || 'index';
  }

  /* 1. Translate static [data-i18n], placeholders, aria-labels & SEO meta */
  function applyTranslations() {
    var lang = state.lang;
    root.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = getT(el.getAttribute('data-i18n'), lang);
      if (typeof val === 'string' && val.length) {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = getT(el.getAttribute('data-i18n-placeholder'), lang);
      if (typeof val === 'string') {
        el.setAttribute('placeholder', val);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = getT(el.getAttribute('data-i18n-aria'), lang);
      if (typeof val === 'string') {
        el.setAttribute('aria-label', val);
      }
    });

    // Update page title & meta description for active language
    var pageKey = getPageKey();
    var metaObj = getT('meta.' + pageKey, lang);
    if (metaObj && metaObj.title) {
      document.title = metaObj.title;
      var descTag = document.querySelector('meta[name="description"]');
      if (descTag) descTag.setAttribute('content', metaObj.description);
    }

    // Active state on language buttons
    document.querySelectorAll('[data-lang-switch]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang-switch') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    // Update default WhatsApp CTA anchors
    document.querySelectorAll('[data-wa-default]').forEach(function (a) {
      a.setAttribute('href', buildWaUrl(defaultWaGreeting()));
    });

    // Re-render dynamic blocks
    renderHomeHighlights();
    renderGallery();
    renderCatalog();
    renderDetailPage();
    renderPackagesTable();
    renderDeliveryTable();
    renderFaq();
    renderSteps();
    populateInquiryUnits();
    updateLightboxCaption();
  }

  function setLang(newLang) {
    if (newLang !== 'id' && newLang !== 'en') return;
    state.lang = newLang;
    try {
      localStorage.setItem(LANG_KEY, newLang);
    } catch (e) {}
    applyTranslations();
  }

  /* 2. Build Home Fleet Highlight Cards (4 featured cars in asymmetric grid) */
  function createVehicleCard(unit, spanClass) {
    var lang = state.lang;
    var modeText = unit.mode === 'chauffeur'
      ? (lang === 'en' ? 'With Chauffeur' : 'Dengan Sopir')
      : (lang === 'en' ? 'Self-Drive / Chauffeur' : 'Lepas Kunci / Sopir');
    var seatsLabel = unit.seats + ' ' + getT('common.seats', lang);
    var lugLabel = unit.luggage + ' ' + getT('common.luggage', lang);
    var waMsg = lang === 'en'
      ? 'Hello Kinetik Rental, I am interested in ' + unit.name.en + ' (' + unit.code + '). Is it available?'
      : 'Halo Kinetik Rental, saya tertarik dengan ' + unit.name.id + ' (' + unit.code + '). Apakah tersedia?';

    var detailHref = pagesPrefix + 'detail-kendaraan.html?unit=' + unit.id;
    var imgSrc = basePath + 'assets/images/' + unit.primaryImg;

    return (
      '<article class="vehicle-card ' + (spanClass || '') + '">' +
        '<div class="vehicle-card-media">' +
          '<a href="' + detailHref + '" aria-label="' + unit.name[lang] + '">' +
            '<img src="' + imgSrc + '" alt="' + unit.name[lang] + ' — ' + unit.segment[lang] + '" loading="lazy" decoding="async" width="800" height="600">' +
          '</a>' +
        '</div>' +
        '<div class="vehicle-card-body">' +
          '<div class="vehicle-kicker mono-spec">' + unit.code + ' · ' + unit.segment[lang] + ' · ' + unit.year + '</div>' +
          '<h3 class="vehicle-name"><a href="' + detailHref + '">' + unit.name[lang] + '</a></h3>' +
          '<p style="font-size:0.92rem;color:var(--slate-600);line-height:1.6;">' + unit.summary[lang] + '</p>' +
          '<div class="vehicle-spec-row">' +
            '<span>' + unit.transmission[lang] + '</span>' +
            '<span class="vehicle-spec-sep" aria-hidden="true">·</span>' +
            '<span>' + seatsLabel + '</span>' +
            '<span class="vehicle-spec-sep" aria-hidden="true">·</span>' +
            '<span>' + lugLabel + '</span>' +
            '<span class="vehicle-spec-sep" aria-hidden="true">·</span>' +
            '<span>' + modeText + '</span>' +
          '</div>' +
          '<div class="vehicle-card-footer">' +
            '<div>' +
              '<span class="price-amount">' + formatIDR(unit.priceDaily) + '</span>' +
              '<span class="price-unit">' + getT('common.perDay', lang) + '</span>' +
            '</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              '<a class="btn btn-slate btn-sm" href="' + detailHref + '">' + getT('common.viewDetail', lang) + '</a>' +
              '<a class="btn btn-outline-dark btn-sm" target="_blank" rel="noopener noreferrer" href="' + buildWaUrl(waMsg) + '">WA</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderHomeHighlights() {
    var el = document.getElementById('home-fleet-grid');
    if (!el) return;
    var featured = window.KINETIK_FLEET.slice(0, 4);
    var spans = ['span-7', 'span-5', 'span-5', 'span-7'];
    el.innerHTML = featured.map(function (u, i) {
      return createVehicleCard(u, spans[i]);
    }).join('');
  }

  /* 3. Render Interactive Catalog with Category & Mode Filter */
  function renderCatalog() {
    var grid = document.getElementById('catalog-grid');
    var countEl = document.getElementById('catalog-count');
    if (!grid) return;

    var filtered = window.KINETIK_FLEET.filter(function (u) {
      var catOk = state.catalogCat === 'all' || u.category === state.catalogCat;
      var modeOk = state.catalogMode === 'all' || u.mode === state.catalogMode;
      return catOk && modeOk;
    });

    if (countEl) {
      countEl.textContent = getT('catalog.showingLabel') + ' ' + filtered.length + ' ' + getT('catalog.unitsLabel');
    }

    if (!filtered.length) {
      grid.innerHTML = '<div style="grid-column:1/-1;padding:48px 24px;border:1px solid var(--slate-200);background:var(--glacier-pure);text-align:center;color:var(--slate-600);">' + getT('catalog.emptyMsg') + '</div>';
      return;
    }

    grid.innerHTML = filtered.map(function (u) {
      return createVehicleCard(u, '');
    }).join('');

    document.querySelectorAll('[data-filter-cat]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-filter-cat') === state.catalogCat);
    });
    document.querySelectorAll('[data-filter-mode]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-filter-mode') === state.catalogMode);
    });
  }

  /* 4. Render 12-Photo Interactive Gallery Mosaic + Lightbox */
  function renderGallery() {
    var el = document.getElementById('gallery-mosaic');
    if (!el) return;
    var lang = state.lang;
    el.innerHTML = window.KINETIK_GALLERY.map(function (item, idx) {
      var cls = 'photo-frame ' + (item.wide ? 'gallery-wide aspect-16x9' : 'aspect-4x3');
      var src = basePath + 'assets/images/' + item.file;
      return (
        '<button type="button" class="photo-zoom-trigger ' + cls + '" data-lightbox-index="' + idx + '" aria-label="' + getT('common.openGallery', lang) + ': ' + item.title[lang] + '">' +
          '<img src="' + src + '" alt="' + item.title[lang] + '" loading="lazy" decoding="async">' +
          '<span class="photo-caption-layer">' +
            '<span>' +
              '<span class="photo-caption-title" style="display:block;">' + item.title[lang] + '</span>' +
              '<span class="photo-caption-meta" style="display:block;">' + String(idx + 1).padStart(2, '0') + ' / 12 · ' + item.tag[lang] + '</span>' +
            '</span>' +
            '<span class="mono-spec" style="color:var(--lime-accent);font-size:0.75rem;" aria-hidden="true">+</span>' +
          '</span>' +
        '</button>'
      );
    }).join('');
  }

  function openLightbox(index) {
    var modal = document.getElementById('kinetik-lightbox');
    if (!modal) return;
    state.lightboxIndex = (index + window.KINETIK_GALLERY.length) % window.KINETIK_GALLERY.length;
    updateLightboxCaption();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    var modal = document.getElementById('kinetik-lightbox');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function updateLightboxCaption() {
    var modal = document.getElementById('kinetik-lightbox');
    if (!modal) return;
    var item = window.KINETIK_GALLERY[state.lightboxIndex];
    if (!item) return;
    var img = document.getElementById('lightbox-img');
    var cap = document.getElementById('lightbox-caption');
    var cnt = document.getElementById('lightbox-counter');
    if (img) {
      img.src = basePath + 'assets/images/' + item.file;
      img.alt = item.title[state.lang];
    }
    if (cap) cap.textContent = item.title[state.lang] + ' — ' + item.tag[state.lang];
    if (cnt) cnt.textContent = String(state.lightboxIndex + 1).padStart(2, '0') + ' / ' + window.KINETIK_GALLERY.length;
  }

  /* 5. Dynamic Vehicle Detail Page + Frontend Cost Estimator */
  function findUnit(id) {
    for (var i = 0; i < window.KINETIK_FLEET.length; i++) {
      if (window.KINETIK_FLEET[i].id === id) return window.KINETIK_FLEET[i];
    }
    return window.KINETIK_FLEET[0];
  }

  function renderDetailPage() {
    var container = document.getElementById('detail-unit-view');
    if (!container) return;

    var params = new URLSearchParams(window.location.search);
    var requested = params.get('unit');
    if (requested) {
      state.activeUnitId = findUnit(requested).id;
    }

    var switcher = document.getElementById('detail-unit-switcher');
    var lang = state.lang;
    if (switcher) {
      switcher.innerHTML = window.KINETIK_FLEET.map(function (u) {
        return '<button type="button" class="filter-btn ' + (u.id === state.activeUnitId ? 'active' : '') + '" data-select-unit="' + u.id + '">' + u.code + ' · ' + u.name[lang] + '</button>';
      }).join('');
    }

    var unit = findUnit(state.activeUnitId);
    var imgMain = document.getElementById('detail-main-img');
    var thumb1 = document.getElementById('detail-thumb-1');
    var thumb2 = document.getElementById('detail-thumb-2');

    if (imgMain) {
      imgMain.src = basePath + 'assets/images/' + unit.primaryImg;
      imgMain.alt = unit.name[lang];
      imgMain.setAttribute('data-gallery-file', unit.primaryImg);
    }
    if (thumb1) {
      thumb1.querySelector('img').src = basePath + 'assets/images/' + unit.primaryImg;
      thumb1.querySelector('img').alt = unit.name[lang] + ' — ' + getT('detail.exteriorTab', lang);
      thumb1.classList.add('active');
    }
    if (thumb2) {
      thumb2.querySelector('img').src = basePath + 'assets/images/' + unit.detailImg;
      thumb2.querySelector('img').alt = unit.name[lang] + ' — ' + getT('detail.detailTab', lang);
      thumb2.classList.remove('active');
    }

    var setText = function (id, val) {
      var el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setText('detail-kicker', unit.code + ' · ' + unit.segment[lang] + ' · ' + unit.year);
    setText('detail-name', unit.name[lang]);
    setText('detail-summary', unit.summary[lang]);
    setText('spec-code', unit.code);
    setText('spec-year', String(unit.year));
    setText('spec-engine', unit.engine);
    setText('spec-trans', unit.transmission[lang]);
    setText('spec-fuel', unit.fuel[lang]);
    setText('spec-cap', unit.seats + ' ' + getT('common.seats', lang));
    setText('spec-lug', unit.luggage + ' ' + getT('common.luggage', lang));
    setText('spec-status', unit.availability[lang]);
    setText('rate-daily', formatIDR(unit.priceDaily));
    setText('rate-weekly', formatIDR(unit.priceWeekly));
    setText('rate-monthly', formatIDR(unit.priceMonthly));

    var featEl = document.getElementById('detail-features-list');
    if (featEl) {
      featEl.innerHTML = unit.features[lang].map(function (f) {
        return '<li style="padding:10px 0;border-bottom:1px solid var(--slate-100);font-size:0.92rem;color:var(--slate-700);">' + f + '</li>';
      }).join('');
    }

    // Lock chauffeur-only units in calculator
    var svcSelect = document.getElementById('calc-service');
    if (svcSelect) {
      var selfOpt = svcSelect.querySelector('option[value="self"]');
      if (unit.mode === 'chauffeur') {
        svcSelect.value = 'driver';
        if (selfOpt) selfOpt.disabled = true;
      } else {
        if (selfOpt) selfOpt.disabled = false;
      }
    }

    updateCalculator();
  }

  function updateCalculator() {
    var totalEl = document.getElementById('calc-total-value');
    var waBtn = document.getElementById('calc-wa-btn');
    if (!totalEl) return;

    var unit = findUnit(state.activeUnitId);
    var tier = (document.getElementById('calc-tier') || {}).value || 'daily';
    var qty = Math.max(1, Math.min(30, parseInt((document.getElementById('calc-qty') || {}).value, 10) || 1));
    var svc = (document.getElementById('calc-service') || {}).value || 'self';
    var zone = (document.getElementById('calc-zone') || {}).value || 'pool';

    var base = unit.priceDaily;
    var daysEquiv = qty;
    if (tier === 'weekly') {
      base = unit.priceWeekly;
      daysEquiv = qty * 7;
    } else if (tier === 'monthly') {
      base = unit.priceMonthly;
      daysEquiv = qty * 30;
    }

    var driverExtra = (svc === 'driver' && unit.mode !== 'chauffeur') ? unit.driverFee * daysEquiv : 0;
    var zoneFee = zone === 'city' ? 150000 : (zone === 'airport' ? 350000 : 0);
    var total = (base * qty) + driverExtra + zoneFee;

    totalEl.textContent = formatIDR(total);

    if (waBtn) {
      var lang = state.lang;
      var msg = lang === 'en'
        ? 'Hello Kinetik Rental, I would like to confirm availability:\n- Unit: ' + unit.name.en + ' (' + unit.code + ')\n- Tier: ' + tier + ' x ' + qty + '\n- Service: ' + svc + '\n- Delivery: ' + zone + '\n- Frontend estimate: ' + formatIDR(total)
        : 'Halo Kinetik Rental, saya ingin konfirmasi ketersediaan:\n- Unit: ' + unit.name.id + ' (' + unit.code + ')\n- Paket: ' + tier + ' x ' + qty + '\n- Layanan: ' + svc + '\n- Pengantaran: ' + zone + '\n- Estimasi sementara: ' + formatIDR(total);
      waBtn.setAttribute('href', buildWaUrl(msg));
    }
  }

  /* 6. Render Packages Comparison Table */
  function renderPackagesTable() {
    var tbody = document.getElementById('packages-table-body');
    if (!tbody) return;
    var rows = getT('packages.rows');
    if (!Array.isArray(rows)) return;
    tbody.innerHTML = rows.map(function (r) {
      return '<tr><td><strong>' + r[0] + '</strong></td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>';
    }).join('');
  }

  /* 7. Render Delivery Zone Table */
  function renderDeliveryTable() {
    var tbody = document.getElementById('delivery-table-body');
    if (!tbody) return;
    var rows = getT('delivery.zones');
    if (!Array.isArray(rows)) return;
    tbody.innerHTML = rows.map(function (r) {
      return '<tr><td><strong>' + r[0] + '</strong></td><td>' + r[1] + '</td><td class="num-col">' + r[2] + '</td><td class="num-col">' + r[3] + '</td></tr>';
    }).join('');
  }

  /* 8. Render Guide Steps */
  function renderSteps() {
    var el = document.getElementById('guide-steps-grid');
    if (!el) return;
    var steps = getT('guide.steps');
    if (!Array.isArray(steps)) return;
    el.innerHTML = steps.map(function (s) {
      return (
        '<div class="step-item">' +
          '<div class="step-num">' + s[0] + '</div>' +
          '<h3 style="font-size:1.05rem;font-weight:700;margin-bottom:8px;">' + s[1] + '</h3>' +
          '<p style="font-size:0.9rem;color:var(--slate-600);line-height:1.6;">' + s[2] + '</p>' +
        '</div>'
      );
    }).join('');
  }

  /* 9. Render FAQ Accordion */
  function renderFaq() {
    var el = document.getElementById('faq-accordion');
    if (!el) return;
    var items = getT('guide.faqs');
    if (!Array.isArray(items)) return;
    el.innerHTML = items.map(function (item, idx) {
      var open = idx === 0;
      return (
        '<div class="accordion-item">' +
          '<button type="button" class="accordion-trigger" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="faq-panel-' + idx + '" data-faq-toggle="' + idx + '">' +
            '<span>' + item[0] + '</span>' +
            '<span class="accordion-icon" aria-hidden="true">+</span>' +
          '</button>' +
          '<div class="accordion-panel ' + (open ? 'open' : '') + '" id="faq-panel-' + idx + '">' +
            '<p>' + item[1] + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  /* 10. Populate Inquiry Unit Select */
  function populateInquiryUnits() {
    var select = document.getElementById('inq-unit');
    if (!select) return;
    var prev = select.value;
    select.innerHTML = window.KINETIK_FLEET.map(function (u) {
      return '<option value="' + u.id + '">' + u.code + ' — ' + u.name[state.lang] + ' (' + formatIDR(u.priceDaily) + ')</option>';
    }).join('');
    if (prev) select.value = prev;
  }

  /* 11. Global Event Delegation */
  function bindEvents() {
    document.addEventListener('click', function (e) {
      var langBtn = e.target.closest('[data-lang-switch]');
      if (langBtn) {
        setLang(langBtn.getAttribute('data-lang-switch'));
        return;
      }

      var filterCat = e.target.closest('[data-filter-cat]');
      if (filterCat) {
        state.catalogCat = filterCat.getAttribute('data-filter-cat');
        renderCatalog();
        return;
      }

      var filterMode = e.target.closest('[data-filter-mode]');
      if (filterMode) {
        state.catalogMode = filterMode.getAttribute('data-filter-mode');
        renderCatalog();
        return;
      }

      var unitBtn = e.target.closest('[data-select-unit]');
      if (unitBtn) {
        state.activeUnitId = unitBtn.getAttribute('data-select-unit');
        try {
          var nextUrl = new URL(window.location.href);
          nextUrl.searchParams.set('unit', state.activeUnitId);
          window.history.replaceState({}, '', nextUrl.toString());
        } catch (err) {}
        renderDetailPage();
        return;
      }

      var thumb = e.target.closest('[data-thumb-src]');
      if (thumb) {
        var unit = findUnit(state.activeUnitId);
        var kind = thumb.getAttribute('data-thumb-src');
        var file = kind === 'detail' ? unit.detailImg : unit.primaryImg;
        var mainImg = document.getElementById('detail-main-img');
        if (mainImg) {
          mainImg.src = basePath + 'assets/images/' + file;
          mainImg.setAttribute('data-gallery-file', file);
        }
        document.querySelectorAll('[data-thumb-src]').forEach(function (t) {
          t.classList.toggle('active', t === thumb);
        });
        return;
      }

      var detailZoom = e.target.closest('#detail-main-zoom');
      if (detailZoom) {
        var mainI = document.getElementById('detail-main-img');
        var targetFile = mainI ? mainI.getAttribute('data-gallery-file') : '';
        var idxFound = window.KINETIK_GALLERY.findIndex(function (g) { return g.file === targetFile; });
        openLightbox(idxFound >= 0 ? idxFound : 0);
        return;
      }

      var lbTrigger = e.target.closest('[data-lightbox-index]');
      if (lbTrigger) {
        openLightbox(parseInt(lbTrigger.getAttribute('data-lightbox-index'), 10) || 0);
        return;
      }

      if (e.target.closest('#lightbox-close') || e.target.id === 'kinetik-lightbox') {
        closeLightbox();
        return;
      }

      if (e.target.closest('#lightbox-prev')) {
        openLightbox(state.lightboxIndex - 1);
        return;
      }

      if (e.target.closest('#lightbox-next')) {
        openLightbox(state.lightboxIndex + 1);
        return;
      }

      var faqBtn = e.target.closest('[data-faq-toggle]');
      if (faqBtn) {
        var idx = faqBtn.getAttribute('data-faq-toggle');
        var panel = document.getElementById('faq-panel-' + idx);
        var expanded = faqBtn.getAttribute('aria-expanded') === 'true';
        faqBtn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        if (panel) panel.classList.toggle('open', !expanded);
        return;
      }

      if (e.target.closest('#mobile-menu-open')) {
        var drawer = document.getElementById('mobile-drawer');
        if (drawer) {
          drawer.classList.add('open');
          drawer.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden';
        }
        return;
      }

      if (e.target.closest('#mobile-menu-close') || e.target.id === 'mobile-drawer') {
        var dr = document.getElementById('mobile-drawer');
        if (dr) {
          dr.classList.remove('open');
          dr.setAttribute('aria-hidden', 'true');
          document.body.style.overflow = '';
        }
        return;
      }

      if (e.target.closest('#back-to-top')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    // Calculator inputs
    ['calc-tier', 'calc-qty', 'calc-service', 'calc-zone'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', updateCalculator);
        el.addEventListener('input', updateCalculator);
      }
    });

    // Keyboard support for Lightbox & Drawer
    document.addEventListener('keydown', function (e) {
      var modal = document.getElementById('kinetik-lightbox');
      if (modal && modal.classList.contains('open')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') openLightbox(state.lightboxIndex - 1);
        if (e.key === 'ArrowRight') openLightbox(state.lightboxIndex + 1);
      }
      var dr = document.getElementById('mobile-drawer');
      if (dr && dr.classList.contains('open') && e.key === 'Escape') {
        dr.classList.remove('open');
        dr.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
    });

    // Inquiry Form Validation (Frontend-only demo)
    var form = document.getElementById('inquiry-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var name = (document.getElementById('inq-name').value || '').trim();
        var phone = (document.getElementById('inq-phone').value || '').replace(/\D/g, '');
        var unitId = document.getElementById('inq-unit').value;
        var date = document.getElementById('inq-date').value;
        var service = document.getElementById('inq-service').value;
        var note = (document.getElementById('inq-note').value || '').trim();
        var feedback = document.getElementById('inquiry-feedback');

        if (!name || phone.length < 9 || !date) {
          feedback.innerHTML = '<div class="form-notice form-notice--error">' + getT('guide.fErrRequired') + '</div>';
          return;
        }

        var unit = findUnit(unitId);
        var lang = state.lang;
        var svcLabel = service === 'driver' ? getT('guide.fServiceDriver') : getT('guide.fServiceSelf');
        var msg = lang === 'en'
          ? 'Hello Kinetik Rental, availability check:\n- Name: ' + name + '\n- WhatsApp: ' + phone + '\n- Unit: ' + unit.name.en + ' (' + unit.code + ')\n- Start Date: ' + date + '\n- Mode: ' + svcLabel + (note ? '\n- Notes: ' + note : '')
          : 'Halo Kinetik Rental, cek ketersediaan unit:\n- Nama: ' + name + '\n- WhatsApp: ' + phone + '\n- Unit: ' + unit.name.id + ' (' + unit.code + ')\n- Tanggal Mulai: ' + date + '\n- Layanan: ' + svcLabel + (note ? '\n- Catatan: ' + note : '');

        feedback.innerHTML =
          '<div class="form-notice form-notice--success">' +
            '<strong>' + getT('guide.fSuccessTitle') + '</strong><br>' +
            '<span style="display:block;margin:8px 0 14px;">' + getT('guide.fSuccessBody') + '</span>' +
            '<a class="btn btn-slate btn-sm" target="_blank" rel="noopener noreferrer" href="' + buildWaUrl(msg) + '">' + getT('guide.fSendWa') + '</a>' +
          '</div>';
      });

      form.addEventListener('reset', function () {
        var feedback = document.getElementById('inquiry-feedback');
        if (feedback) feedback.innerHTML = '';
      });
    }
  }

  /* 12. Header Scroll, Story Rail Progress & Back-to-Top */
  function initScrollHandlers() {
    var header = document.querySelector('.site-header');
    var topBtn = document.getElementById('back-to-top');
    var fill = document.getElementById('rail-progress-fill');

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('scrolled', y > 36);
      if (topBtn) topBtn.classList.toggle('visible', y > 380);
      if (fill) {
        var docH = document.documentElement.scrollHeight - window.innerHeight;
        var pct = docH > 0 ? Math.min(100, Math.max(8, Math.round((y / docH) * 100))) : 15;
        fill.style.height = pct + '%';
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Story rail active chapter scrollspy
    var chapters = document.querySelectorAll('[data-chapter]');
    var railLinks = document.querySelectorAll('.rail-link');
    if (chapters.length && railLinks.length && 'IntersectionObserver' in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute('id');
            railLinks.forEach(function (link) {
              link.classList.toggle('active', link.getAttribute('href') === '#' + id);
            });
          }
        });
      }, { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 });

      chapters.forEach(function (c) { spy.observe(c); });
    }

    // Light scroll reveal
    var reveals = document.querySelectorAll('.reveal');
    if (reveals.length && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      reveals.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.92) {
          el.classList.add('will-reveal');
          io.observe(el);
        } else {
          el.classList.add('is-visible');
        }
      });
    }
  }

  /* 13. Boot */
  document.addEventListener('DOMContentLoaded', function () {
    bindEvents();
    applyTranslations();
    initScrollHandlers();
  });
})();
