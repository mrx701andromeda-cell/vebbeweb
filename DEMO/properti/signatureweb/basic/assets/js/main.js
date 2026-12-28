/* ==========================================================================
   AKAR HUNIAN (D079) — Main Interactive Script (Pure Vanilla JS)
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'akar_hunian_lang';
  var CFG = window.AKAR_CONFIG || {};
  var PROPS = window.AKAR_PROPERTIES || [];
  var PLANS = window.AKAR_FLOORPLANS || {};
  var I18N = window.AKAR_I18N || { id: {}, en: {} };

  function getLang() {
    var saved = '';
    try {
      saved = window.localStorage.getItem(STORAGE_KEY) || '';
    } catch (e) {
      saved = '';
    }
    return saved === 'en' ? 'en' : 'id';
  }

  function setLang(lang) {
    var next = lang === 'en' ? 'en' : 'id';
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {
      // ignore storage errors
    }
    applyLanguage(next);
  }

  function t(key) {
    var lang = getLang();
    var dict = I18N[lang] || I18N.id || {};
    return dict[key] !== undefined ? dict[key] : (I18N.id[key] || key);
  }

  function formatIDR(num) {
    var n = Math.round(Number(num) || 0);
    return 'Rp ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function buildWaUrl(message) {
    var phone = String(CFG.whatsappNumber || '6281200000790').replace(/\D/g, '');
    return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
  }

  /* ------------------------------------------------------------------------
     1. Language Switcher
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    document.documentElement.lang = lang;

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute('data-i18n');
      if (I18N[lang] && I18N[lang][k] !== undefined) {
        nodes[i].textContent = I18N[lang][k];
      }
    }

    var placeholders = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < placeholders.length; j++) {
      var pk = placeholders[j].getAttribute('data-i18n-placeholder');
      if (I18N[lang] && I18N[lang][pk] !== undefined) {
        placeholders[j].setAttribute('placeholder', I18N[lang][pk]);
      }
    }

    var arias = document.querySelectorAll('[data-i18n-aria]');
    for (var a = 0; a < arias.length; a++) {
      var ak = arias[a].getAttribute('data-i18n-aria');
      if (I18N[lang] && I18N[lang][ak] !== undefined) {
        arias[a].setAttribute('aria-label', I18N[lang][ak]);
      }
    }

    var langBtns = document.querySelectorAll('[data-lang-btn]');
    for (var b = 0; b < langBtns.length; b++) {
      var active = langBtns[b].getAttribute('data-lang-btn') === lang;
      langBtns[b].classList.toggle('is-active', active);
      langBtns[b].setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    // Update dynamic page views
    renderCatalog();
    renderDetail();
    renderFloorplanView();
    renderComparison();
    updateSimulator();
    refreshWaLinks(lang);
  }

  function refreshWaLinks(lang) {
    var msg = lang === 'en'
      ? 'Hello Akar Hunian, I would like to schedule a consultation regarding your curated properties.'
      : 'Halo Akar Hunian, saya ingin menjadwalkan konsultasi terkait katalog properti Anda.';
    var links = document.querySelectorAll('[data-wa-general]');
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute('href', buildWaUrl(msg));
    }
  }

  function initLanguageButtons() {
    var langBtns = document.querySelectorAll('[data-lang-btn]');
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener('click', function () {
        setLang(this.getAttribute('data-lang-btn'));
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header, Mobile Drawer & Back to Top
     ------------------------------------------------------------------------ */
  function initChrome() {
    var header = document.querySelector('.site-header');
    var topBtn = document.querySelector('.fab-top');

    function onScroll() {
      var y = window.scrollY || 0;
      if (header) header.classList.toggle('is-scrolled', y > 16);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 420);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (topBtn) {
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    var toggle = document.querySelector('.menu-toggle');
    var drawer = document.getElementById('mobile-drawer');
    if (toggle && drawer) {
      function setDrawer(open) {
        drawer.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.style.overflow = open ? 'hidden' : '';
      }
      toggle.addEventListener('click', function () {
        setDrawer(!drawer.classList.contains('is-open'));
      });
      var dLinks = drawer.querySelectorAll('a');
      for (var i = 0; i < dLinks.length; i++) {
        dLinks[i].addEventListener('click', function () {
          setDrawer(false);
        });
      }
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          setDrawer(false);
          toggle.focus();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Lightbox Gallery (works for static plates & dynamic buttons)
     ------------------------------------------------------------------------ */
  var lbItems = [];
  var lbIndex = 0;
  var lbEl = null;

  function ensureLightbox() {
    if (lbEl) return lbEl;
    lbEl = document.createElement('div');
    lbEl.className = 'lightbox';
    lbEl.setAttribute('role', 'dialog');
    lbEl.setAttribute('aria-modal', 'true');
    lbEl.setAttribute('aria-label', 'Lightbox');
    lbEl.innerHTML =
      '<div class="lightbox-dialog">' +
        '<div class="lightbox-top">' +
          '<span id="lb-counter">01 / 01</span>' +
          '<button type="button" class="lightbox-close" id="lb-close">' + t('lb_close') + ' ×</button>' +
        '</div>' +
        '<div class="lightbox-img-wrap"><img id="lb-img" src="" alt=""></div>' +
        '<div class="lightbox-bar">' +
          '<span id="lb-caption"></span>' +
          '<div class="lightbox-nav">' +
            '<button type="button" class="lightbox-nav-btn" id="lb-prev">← ' + t('lb_prev') + '</button>' +
            '<button type="button" class="lightbox-nav-btn" id="lb-next">' + t('lb_next') + ' →</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(lbEl);

    lbEl.addEventListener('click', function (e) {
      if (e.target === lbEl) closeLightbox();
    });
    lbEl.querySelector('#lb-close').addEventListener('click', closeLightbox);
    lbEl.querySelector('#lb-prev').addEventListener('click', function () { stepLightbox(-1); });
    lbEl.querySelector('#lb-next').addEventListener('click', function () { stepLightbox(1); });

    document.addEventListener('keydown', function (e) {
      if (!lbEl || !lbEl.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
    return lbEl;
  }

  function openLightbox(items, idx) {
    lbItems = items;
    lbIndex = idx;
    var el = ensureLightbox();
    el.querySelector('#lb-close').textContent = t('lb_close') + ' ×';
    el.querySelector('#lb-prev').textContent = '← ' + t('lb_prev');
    el.querySelector('#lb-next').textContent = t('lb_next') + ' →';
    updateLightboxSlide();
    el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lbEl) return;
    lbEl.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function stepLightbox(delta) {
    if (!lbItems.length) return;
    lbIndex = (lbIndex + delta + lbItems.length) % lbItems.length;
    updateLightboxSlide();
  }

  function updateLightboxSlide() {
    var item = lbItems[lbIndex];
    if (!item || !lbEl) return;
    var img = lbEl.querySelector('#lb-img');
    img.setAttribute('src', item.src);
    img.setAttribute('alt', item.alt || item.caption || '');
    lbEl.querySelector('#lb-caption').textContent = item.caption || '';
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };
    lbEl.querySelector('#lb-counter').textContent = pad(lbIndex + 1) + ' / ' + pad(lbItems.length);
  }

  function initStaticLightboxTriggers() {
    document.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-lightbox-trigger]') : null;
      if (!btn) return;
      e.preventDefault();
      var triggers = document.querySelectorAll('[data-lightbox-trigger]');
      var list = [];
      var activeIdx = 0;
      for (var i = 0; i < triggers.length; i++) {
        var tr = triggers[i];
        var img = tr.querySelector('img');
        var fig = tr.closest('figure');
        var capEl = fig ? fig.querySelector('.plate-caption-text') : null;
        var src = tr.getAttribute('data-lb-src') || (img ? img.getAttribute('src') : '');
        var alt = img ? img.getAttribute('alt') : '';
        var cap = tr.getAttribute('data-lb-caption') || (capEl ? capEl.textContent : alt);
        if (src) {
          if (tr === btn) activeIdx = list.length;
          list.push({ src: src, alt: alt, caption: cap });
        }
      }
      if (list.length) openLightbox(list, activeIdx);
    });
  }

  /* ------------------------------------------------------------------------
     4. Catalog Filtering & Rendering (pages/katalog-properti.html)
        NOTE: Keeps the 4 static <img> plates in HTML untouched (exact 10 total)
        and filters cards in place by category, location, query, and sort!
     ------------------------------------------------------------------------ */
  var catalogState = { category: 'all', location: 'all', query: '', sort: 'default' };

  function initCatalogControls() {
    var grid = document.getElementById('catalog-grid');
    if (!grid) return;

    var tabs = document.querySelectorAll('[data-cat-filter]');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        catalogState.category = this.getAttribute('data-cat-filter');
        for (var j = 0; j < tabs.length; j++) {
          tabs[j].classList.toggle('is-active', tabs[j] === this);
        }
        renderCatalog();
      });
    }

    var searchEl = document.getElementById('catalog-search');
    if (searchEl) {
      searchEl.addEventListener('input', function () {
        catalogState.query = this.value.trim().toLowerCase();
        renderCatalog();
      });
    }

    var locEl = document.getElementById('catalog-location');
    if (locEl) {
      locEl.addEventListener('change', function () {
        catalogState.location = this.value;
        renderCatalog();
      });
    }

    var sortEl = document.getElementById('catalog-sort');
    if (sortEl) {
      sortEl.addEventListener('change', function () {
        catalogState.sort = this.value;
        renderCatalog();
      });
    }

    var resetBtn = document.getElementById('catalog-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        catalogState = { category: 'all', location: 'all', query: '', sort: 'default' };
        if (searchEl) searchEl.value = '';
        if (locEl) locEl.value = 'all';
        if (sortEl) sortEl.value = 'default';
        for (var j = 0; j < tabs.length; j++) {
          tabs[j].classList.toggle('is-active', tabs[j].getAttribute('data-cat-filter') === 'all');
        }
        renderCatalog();
      });
    }

    renderCatalog();
  }

  function renderCatalog() {
    var grid = document.getElementById('catalog-grid');
    if (!grid) return;
    var lang = getLang();
    var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-prop-card]'));
    var visible = [];

    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var cat = card.getAttribute('data-category');
      var loc = card.getAttribute('data-location');
      var price = Number(card.getAttribute('data-price') || 0);
      var text = (card.textContent || '').toLowerCase();
      var okCat = catalogState.category === 'all' || cat === catalogState.category;
      var okLoc = catalogState.location === 'all' || loc === catalogState.location;
      var okQ = !catalogState.query || text.indexOf(catalogState.query) !== -1;

      if (okCat && okLoc && okQ) {
        card.style.display = '';
        visible.push({ el: card, idx: Number(card.getAttribute('data-order') || i), price: price });
      } else {
        card.style.display = 'none';
      }
    }

    // Reorder visible cards without destroying static <img> elements
    visible.sort(function (a, b) {
      if (catalogState.sort === 'asc') return a.price - b.price;
      if (catalogState.sort === 'desc') return b.price - a.price;
      return a.idx - b.idx;
    });
    for (var k = 0; k < visible.length; k++) {
      grid.appendChild(visible[k].el);
    }

    var countEl = document.getElementById('catalog-count');
    if (countEl) {
      countEl.textContent = t('katalog_count_prefix') + ' ' + visible.length + ' ' + t('katalog_count_suffix');
    }

    var emptyEl = document.getElementById('catalog-empty');
    if (emptyEl) {
      emptyEl.style.display = visible.length === 0 ? 'block' : 'none';
    }

    // Sync localized labels on static cards
    for (var m = 0; m < PROPS.length; m++) {
      var p = PROPS[m];
      var target = grid.querySelector('[data-prop-card="' + p.id + '"]');
      if (!target) continue;
      var titleEl = target.querySelector('.js-card-title');
      var sumEl = target.querySelector('.js-card-sum');
      var typeEl = target.querySelector('.js-card-type');
      var locTextEl = target.querySelector('.js-card-loc');
      var stEl = target.querySelector('.js-card-status');
      var imgEl = target.querySelector('img');
      if (titleEl) titleEl.textContent = p.title[lang];
      if (sumEl) sumEl.textContent = p.summary[lang];
      if (typeEl) typeEl.textContent = p.typeLabel[lang];
      if (locTextEl) locTextEl.textContent = p.locationLabel[lang];
      if (stEl) stEl.textContent = p.statusLabel[lang];
      if (imgEl && p.alt) imgEl.setAttribute('alt', p.alt[lang]);
    }
  }

  /* ------------------------------------------------------------------------
     5. Dynamic Property Detail Page (pages/detail-properti.html?id=...)
     ------------------------------------------------------------------------ */
  function getSelectedPropId() {
    var params = new URLSearchParams(window.location.search);
    var id = params.get('id');
    for (var i = 0; i < PROPS.length; i++) {
      if (PROPS[i].id === id) return id;
    }
    return PROPS.length ? PROPS[0].id : '';
  }

  function renderDetail() {
    var root = document.getElementById('detail-root');
    if (!root || !PROPS.length) return;
    var lang = getLang();
    var currentId = getSelectedPropId();
    var prop = PROPS[0];
    for (var i = 0; i < PROPS.length; i++) {
      if (PROPS[i].id === currentId) { prop = PROPS[i]; break; }
    }

    // Switcher bar
    var sw = document.getElementById('detail-switcher');
    if (sw) {
      sw.innerHTML = '';
      for (var s = 0; s < PROPS.length; s++) {
        var sp = PROPS[s];
        var a = document.createElement('a');
        a.href = 'detail-properti.html?id=' + encodeURIComponent(sp.id);
        a.className = 'filter-tab' + (sp.id === prop.id ? ' is-active' : '');
        a.textContent = sp.title[lang];
        sw.appendChild(a);
      }
    }

    var bedsVal = lang === 'en' ? prop.bedroomsEn : prop.bedrooms;
    var bathsVal = lang === 'en' ? prop.bathroomsEn : prop.bathrooms;
    var waMsg = lang === 'en'
      ? 'Hello Akar Hunian, I am inquiring about ' + prop.title.en + ' (' + prop.priceDisplay + '). Please share availability and viewing schedules.'
      : 'Halo Akar Hunian, saya ingin menanyakan detail ' + prop.title.id + ' (' + prop.priceDisplay + '). Mohon informasi ketersediaan dan jadwal survei.';

    var hlHtml = '';
    var hList = prop.highlights[lang] || [];
    for (var h = 0; h < hList.length; h++) {
      hlHtml += '<li>' + hList[h] + '</li>';
    }

    var spHtml = '';
    var sList = prop.specs[lang] || [];
    for (var r = 0; r < sList.length; r++) {
      spHtml += '<tr><th>' + sList[r][0] + '</th><td>' + sList[r][1] + '</td></tr>';
    }

    var statusCls = prop.status === 'reserved' ? 'status-text status-text--reserved' : 'status-text';

    root.innerHTML =
      '<div class="detail-grid">' +
        '<div>' +
          '<figure class="plate plate--hero">' +
            '<div class="plate-media plate-media--4x3" id="detail-plate-media"></div>' +
            '<figcaption class="plate-caption">' +
              '<span class="plate-code">' + prop.plate + '</span>' +
              '<span>' + prop.title[lang] + ' · ' + prop.locationLabel[lang] + '</span>' +
            '</figcaption>' +
          '</figure>' +
          '<div class="mt-28">' +
            '<p class="kicker">' + t('detail_highlights_title') + '</p>' +
            '<ul class="highlight-list">' + hlHtml + '</ul>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<div class="meta-line mb-12">' +
            '<span>' + prop.typeLabel[lang] + '</span><span class="meta-sep">·</span>' +
            '<span>' + prop.locationLabel[lang] + '</span><span class="meta-sep">·</span>' +
            '<span class="' + statusCls + '">' + prop.statusLabel[lang] + '</span>' +
          '</div>' +
          '<h2 class="display-lg mb-12">' + prop.title[lang] + '</h2>' +
          '<p class="prose mb-20">' + prop.description[lang] + '</p>' +
          '<div class="rule-top rule-bottom mb-20" style="padding:18px 0;">' +
            '<div class="meta-line mb-12"><span>' + t('detail_price_lbl') + '</span></div>' +
            '<div class="display-md tabular">' + prop.priceDisplay + '</div>' +
          '</div>' +
          '<table class="spec-table mb-28 tabular">' +
            '<tr><th>' + t('detail_land_lbl') + '</th><td>' + prop.landArea + '</td></tr>' +
            '<tr><th>' + t('detail_build_lbl') + '</th><td>' + prop.buildingArea + '</td></tr>' +
            '<tr><th>' + t('detail_bed_lbl') + '</th><td>' + bedsVal + '</td></tr>' +
            '<tr><th>' + t('detail_bath_lbl') + '</th><td>' + bathsVal + '</td></tr>' +
            '<tr><th>' + t('detail_floor_lbl') + '</th><td>' + prop.floors + '</td></tr>' +
            '<tr><th>' + t('detail_loc_lbl') + '</th><td>' + prop.locationLabel[lang] + '</td></tr>' +
          '</table>' +
          '<p class="kicker">' + t('detail_specs_title') + '</p>' +
          '<table class="spec-table mb-28">' + spHtml + '</table>' +
          '<div class="hero-actions">' +
            '<a class="btn btn--primary" target="_blank" rel="noopener noreferrer" href="' + buildWaUrl(waMsg) + '">' + t('detail_wa_cta') + '</a>' +
            '<a class="btn btn--outline" href="skema-pembelian.html#simulasi">' + t('detail_sim_cta') + '</a>' +
          '</div>' +
          '<p class="notice-box mt-20">' + t('detail_disclaimer') + '</p>' +
        '</div>' +
      '</div>';

    // Attach dynamic visual frame via JS (keeps total static HTML <img> tags at exactly 10)
    var mediaBox = document.getElementById('detail-plate-media');
    if (mediaBox) {
      var imgEl = document.createElement('img');
      imgEl.src = prop.image;
      imgEl.alt = prop.alt[lang];
      imgEl.loading = 'eager';
      mediaBox.appendChild(imgEl);
    }
  }

  /* ------------------------------------------------------------------------
     6. Projects Stage Filter (pages/proyek-kawasan.html)
     ------------------------------------------------------------------------ */
  function initProjectFilters() {
    var btns = document.querySelectorAll('[data-proj-filter]');
    var items = document.querySelectorAll('[data-proj-item]');
    if (!btns.length || !items.length) return;
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var f = this.getAttribute('data-proj-filter');
        for (var j = 0; j < btns.length; j++) {
          btns[j].classList.toggle('is-active', btns[j] === this);
        }
        for (var k = 0; k < items.length; k++) {
          var st = items[k].getAttribute('data-stage');
          items[k].style.display = (f === 'all' || st === f) ? '' : 'none';
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. Floorplan Blueprint Switcher & Comparison Matrix (tipe-unit-denah.html)
     ------------------------------------------------------------------------ */
  var activePlanKey = 'tipe-144';
  var comparedKeys = ['tipe-96', 'tipe-144', 'tipe-210'];

  function initFloorplanControls() {
    var tabs = document.querySelectorAll('[data-plan-tab]');
    if (!tabs.length) return;
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        activePlanKey = this.getAttribute('data-plan-tab');
        for (var j = 0; j < tabs.length; j++) {
          tabs[j].classList.toggle('is-active', tabs[j] === this);
        }
        renderFloorplanView();
      });
    }

    var checks = document.querySelectorAll('[data-cmp-key]');
    for (var c = 0; c < checks.length; c++) {
      checks[c].addEventListener('change', function () {
        var key = this.getAttribute('data-cmp-key');
        if (this.checked) {
          if (comparedKeys.length >= 3) { this.checked = false; return; }
          if (comparedKeys.indexOf(key) === -1) comparedKeys.push(key);
        } else {
          if (comparedKeys.length <= 1) { this.checked = true; return; }
          comparedKeys = comparedKeys.filter(function (item) { return item !== key; });
        }
        renderComparison();
      });
    }

    renderFloorplanView();
    renderComparison();
  }

  function renderFloorplanView() {
    var stage = document.getElementById('blueprint-stage');
    if (!stage || !PLANS[activePlanKey]) return;
    var lang = getLang();
    var p = PLANS[activePlanKey];
    var rects = '';
    for (var i = 0; i < p.rooms.length; i++) {
      var r = p.rooms[i];
      rects +=
        '<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" fill="#FAF7F1" stroke="#141412" stroke-width="1.5"/>' +
        '<text x="' + (r.x + r.w / 2) + '" y="' + (r.y + r.h / 2 + 4) + '" text-anchor="middle" font-family="Outfit, sans-serif" font-size="9.5" font-weight="600" fill="#141412" letter-spacing="0.06em">' + r.label + '</text>';
    }

    stage.innerHTML =
      '<div class="meta-line mb-12" style="justify-content:space-between;">' +
        '<span class="plate-code">' + p.label[lang] + '</span>' +
        '<span>' + p.scaleText + '</span>' +
      '</div>' +
      '<svg class="blueprint-svg" viewBox="0 0 560 370" role="img" aria-label="' + p.label[lang] + '">' +
        '<rect x="1" y="1" width="558" height="368" fill="#F5F1E8" stroke="#C8C0AD" stroke-width="1"/>' +
        '<line x1="280" y1="22" x2="280" y2="340" stroke="#9A7A3A" stroke-width="1" stroke-dasharray="4 4"/>' +
        '<text x="145" y="352" text-anchor="middle" font-family="Outfit, sans-serif" font-size="10" font-weight="600" fill="#745A25" letter-spacing="0.12em">' + t('denah_floor_1').toUpperCase() + '</text>' +
        '<text x="415" y="352" text-anchor="middle" font-family="Outfit, sans-serif" font-size="10" font-weight="600" fill="#745A25" letter-spacing="0.12em">' + t('denah_floor_2').toUpperCase() + '</text>' +
        rects +
      '</svg>' +
      '<div class="meta-line mt-20 tabular" style="justify-content:space-between; border-top:1px solid #C8C0AD; padding-top:14px;">' +
        '<span>' + t('denah_row_land') + ': <strong>' + p.land + '</strong></span>' +
        '<span>' + t('denah_row_build') + ': <strong>' + p.building + '</strong></span>' +
        '<span>' + t('denah_row_price') + ': <strong>' + p.price + '</strong></span>' +
      '</div>' +
      '<p class="prose mt-12">' + p.specNote[lang] + '</p>';
  }

  function renderComparison() {
    var table = document.getElementById('compare-table');
    if (!table) return;
    var lang = getLang();
    var head = '<thead><tr><th>' + t('denah_col_param') + '</th>';
    for (var i = 0; i < comparedKeys.length; i++) {
      var p = PLANS[comparedKeys[i]];
      if (p) head += '<th>' + p.label[lang] + '</th>';
    }
    head += '</tr></thead>';

    var rows = [
      [t('denah_row_land'), function (x) { return x.land; }],
      [t('denah_row_build'), function (x) { return x.building; }],
      [t('denah_row_bed'), function (x) { return x.beds; }],
      [t('denah_row_bath'), function (x) { return x.baths; }],
      [t('denah_row_car'), function (x) { return x.carport; }],
      [t('denah_row_orient'), function (x) { return x.orientation[lang]; }],
      [t('denah_row_price'), function (x) { return x.price; }]
    ];

    var body = '<tbody class="tabular">';
    for (var r = 0; r < rows.length; r++) {
      body += '<tr><th>' + rows[r][0] + '</th>';
      for (var c = 0; c < comparedKeys.length; c++) {
        var unit = PLANS[comparedKeys[c]];
        if (unit) body += '<td>' + rows[r][1](unit) + '</td>';
      }
      body += '</tr>';
    }
    body += '</tbody>';
    table.innerHTML = head + body;
  }

  /* ------------------------------------------------------------------------
     8. Facility Proximity Filter (pages/fasilitas-lingkungan.html)
     ------------------------------------------------------------------------ */
  function initProximityFilter() {
    var btns = document.querySelectorAll('[data-prox-filter]');
    var rows = document.querySelectorAll('[data-prox-row]');
    if (!btns.length || !rows.length) return;
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var f = this.getAttribute('data-prox-filter');
        for (var j = 0; j < btns.length; j++) {
          btns[j].classList.toggle('is-active', btns[j] === this);
        }
        for (var k = 0; k < rows.length; k++) {
          var cat = rows[k].getAttribute('data-prox-row');
          rows[k].style.display = (f === 'all' || cat === f) ? '' : 'none';
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. Mortgage / KPR Simulator (pages/skema-pembelian.html)
     ------------------------------------------------------------------------ */
  function updateSimulator() {
    var priceEl = document.getElementById('sim-price');
    var dpEl = document.getElementById('sim-dp');
    var rateEl = document.getElementById('sim-rate');
    var tenorEl = document.getElementById('sim-tenor');
    if (!priceEl || !dpEl || !rateEl || !tenorEl) return;

    var price = Number(priceEl.value) || 0;
    var dpPct = Number(dpEl.value) || 0;
    var ratePct = Number(rateEl.value) || 0;
    var years = Number(tenorEl.value) || 1;

    var dpLbl = document.getElementById('sim-dp-val');
    var rateLbl = document.getElementById('sim-rate-val');
    var tenorLbl = document.getElementById('sim-tenor-val');
    if (dpLbl) dpLbl.textContent = dpPct + '%';
    if (rateLbl) rateLbl.textContent = ratePct.toFixed(1) + '%';
    if (tenorLbl) tenorLbl.textContent = years + (getLang() === 'en' ? ' yrs' : ' thn');

    var dpAmount = price * (dpPct / 100);
    var loan = Math.max(0, price - dpAmount);
    var months = years * 12;
    var monthlyRate = (ratePct / 100) / 12;
    var monthly = 0;
    if (monthlyRate > 0 && months > 0) {
      var factor = Math.pow(1 + monthlyRate, months);
      monthly = loan * ((monthlyRate * factor) / (factor - 1));
    } else if (months > 0) {
      monthly = loan / months;
    }
    var totalPaid = monthly * months;
    var totalInterest = Math.max(0, totalPaid - loan);

    var outMonthly = document.getElementById('sim-out-monthly');
    var outDp = document.getElementById('sim-out-dp-val');
    var outLoan = document.getElementById('sim-out-loan-val');
    var outInterest = document.getElementById('sim-out-interest-val');
    var outTotal = document.getElementById('sim-out-total-val');
    if (outMonthly) outMonthly.textContent = formatIDR(monthly);
    if (outDp) outDp.textContent = formatIDR(dpAmount);
    if (outLoan) outLoan.textContent = formatIDR(loan);
    if (outInterest) outInterest.textContent = formatIDR(totalInterest);
    if (outTotal) outTotal.textContent = formatIDR(totalPaid);
  }

  function initSimulator() {
    var ids = ['sim-price', 'sim-dp', 'sim-rate', 'sim-tenor'];
    var exists = false;
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) {
        exists = true;
        el.addEventListener('input', updateSimulator);
      }
    }
    if (exists) updateSimulator();
  }

  /* ------------------------------------------------------------------------
     10. Accordion & Consultation Form
     ------------------------------------------------------------------------ */
  function initAccordions() {
    var triggers = document.querySelectorAll('.accordion-trigger');
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function () {
        var item = this.closest('.accordion-item');
        if (!item) return;
        var willOpen = !item.classList.contains('is-open');
        item.classList.toggle('is-open', willOpen);
        this.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    }
  }

  function initConsultForm() {
    var form = document.getElementById('consult-form');
    var feedback = document.getElementById('consult-feedback');
    if (!form || !feedback) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('cf-name').value || '').trim();
      var phone = (document.getElementById('cf-phone').value || '').trim();
      var interest = document.getElementById('cf-interest').value;
      var msg = (document.getElementById('cf-msg').value || '').trim();

      feedback.className = 'form-feedback is-visible';
      if (!name || !phone) {
        feedback.classList.add('is-error');
        feedback.textContent = t('form_err_required');
        return;
      }
      feedback.classList.add('is-success');
      var summary = t('form_ok_prefix') + ' ' + name + ' (' + phone + ' · ' + interest + '). ' + t('form_ok_suffix');
      feedback.textContent = summary;

      var waDirect = document.getElementById('consult-wa-link');
      if (waDirect) {
        var txt = 'Halo Akar Hunian, saya ' + name + ' (' + phone + '). Minat: ' + interest + (msg ? '. Catatan: ' + msg : '.');
        waDirect.setAttribute('href', buildWaUrl(txt));
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. Scroll Reveal
     ------------------------------------------------------------------------ */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < els.length; i++) els[i].classList.add('is-revealed');
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add('is-revealed');
          obs.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.08 });
    for (var j = 0; j < els.length; j++) obs.observe(els[j]);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initChrome();
    initLanguageButtons();
    initStaticLightboxTriggers();
    initCatalogControls();
    initProjectFilters();
    initFloorplanControls();
    initProximityFilter();
    initSimulator();
    initAccordions();
    initConsultForm();
    initReveal();
    applyLanguage(getLang());
  });
})();
