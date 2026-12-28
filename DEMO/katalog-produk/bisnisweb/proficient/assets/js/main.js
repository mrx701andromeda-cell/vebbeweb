/* ==========================================================================
   ARUNIKA SUPPLY — Vanilla JS Interactivity Engine (D057)
   Supports file:// and HTTP | Bilingual ID/EN | Sticky Rail Filter | Lightbox
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'arunika_supply_lang';
  var WA_NUMBER = '6281200000570';
  var I18N = window.ARUNIKA_I18N || { id: {}, en: {} };
  var currentLang = 'id';

  /* Safe localStorage read/write */
  function readLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'id' || saved === 'en') return saved;
    } catch (e) { /* ignore storage errors on restricted contexts */ }
    return 'id';
  }
  function saveLang(lang) {
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  }

  function t(key) {
    var dict = I18N[currentLang] || I18N.id || {};
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : (I18N.id[key] || '');
  }

  /* Update all WhatsApp links with localized prefill */
  function updateWaLinks() {
    var baseMsg = t('wa_prefill_base');
    var links = document.querySelectorAll('[data-wa-link]');
    links.forEach(function (el) {
      var extra = el.getAttribute('data-wa-extra') || '';
      var msg = extra ? baseMsg + ' — ' + extra : baseMsg;
      el.setAttribute('href', 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg));
    });
  }

  /* Apply active language across DOM */
  function applyLang(lang) {
    if (lang !== 'id' && lang !== 'en') lang = 'id';
    currentLang = lang;
    saveLang(lang);
    document.documentElement.setAttribute('lang', lang);

    /* Text nodes */
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = t(key);
      if (val) el.textContent = val;
    });

    /* Placeholders */
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      var val = t(key);
      if (val) el.setAttribute('placeholder', val);
    });

    /* Aria-labels */
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      var val = t(key);
      if (val) el.setAttribute('aria-label', val);
    });

    /* Image alt attributes */
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      var val = t(key);
      if (val) el.setAttribute('alt', val);
    });

    /* Page title & meta description */
    var pageKey = document.body.getAttribute('data-page');
    if (pageKey) {
      var titleVal = t('meta_' + pageKey + '_title');
      var descVal = t('meta_' + pageKey + '_desc');
      if (titleVal) document.title = titleVal;
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && descVal) metaDesc.setAttribute('content', descVal);
    }

    /* Update switcher buttons */
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var isAct = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });

    updateWaLinks();
    updateCatalogCounter();
    refreshLightboxCaption();
  }

  /* Language Toggle Binding */
  function initLangSwitcher() {
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-lang'));
      });
    });
  }

  /* Sticky Header Elevation & Back to Top */
  function initScrollChrome() {
    var header = document.querySelector('.site-header');
    var topBtn = document.querySelector('.fab-top');
    function onScroll() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle('is-scrolled', y > 18);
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

  /* Mobile Drawer */
  function initDrawer() {
    var toggle = document.querySelector('.nav-toggle');
    var drawer = document.querySelector('.mobile-drawer');
    var backdrop = document.querySelector('.drawer-backdrop');
    var closeBtn = document.querySelector('.drawer-close');
    if (!toggle || !drawer || !backdrop) return;

    function open() {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      document.body.classList.add('drawer-open');
      toggle.setAttribute('aria-expanded', 'true');
      if (closeBtn) closeBtn.focus();
    }
    function close() {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      document.body.classList.remove('drawer-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.focus();
    }
    toggle.addEventListener('click', open);
    backdrop.addEventListener('click', close);
    if (closeBtn) closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) close();
    });
  }

  /* Scroll Reveal (Respects prefers-reduced-motion) */
  function initReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;
    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ======================================================================
     CATALOG STICKY RAIL FILTER / SEARCH / SORT (katalog.html)
     ====================================================================== */
  var catalogGrid = null;
  var catalogCards = [];
  var catalogActiveCat = 'all';

  function updateCatalogCounter() {
    var countEl = document.getElementById('catalog-count');
    if (!countEl || !catalogCards.length) return;
    var visible = catalogCards.filter(function (c) { return !c.classList.contains('is-hidden'); }).length;
    countEl.textContent = t('catalog_showing') + ' ' + visible + ' ' + t('catalog_of') + ' ' + catalogCards.length + ' ' + t('catalog_units');
  }

  function initCatalogFilter() {
    catalogGrid = document.getElementById('catalog-grid');
    if (!catalogGrid) return;
    catalogCards = Array.prototype.slice.call(catalogGrid.querySelectorAll('[data-product-card]'));
    var catBtns = document.querySelectorAll('[data-filter-cat]');
    var searchInput = document.getElementById('catalog-search');
    var sortSelect = document.getElementById('catalog-sort');
    var resetBtn = document.getElementById('catalog-reset');
    var emptyEl = document.getElementById('catalog-empty');

    /* Allow URL query ?cat=pencahayaan etc. */
    try {
      var params = new URLSearchParams(window.location.search);
      var qCat = params.get('cat');
      if (qCat) catalogActiveCat = qCat;
    } catch (e) { /* ignore */ }

    function runFilter() {
      var query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      var sortMode = sortSelect ? sortSelect.value : 'default';

      var ordered = catalogCards.slice();
      ordered.sort(function (a, b) {
        if (sortMode === 'price-low') return Number(a.dataset.price) - Number(b.dataset.price);
        if (sortMode === 'price-high') return Number(b.dataset.price) - Number(a.dataset.price);
        if (sortMode === 'name') {
          var na = (a.querySelector('.product-card-title') || {}).textContent || '';
          var nb = (b.querySelector('.product-card-title') || {}).textContent || '';
          return na.localeCompare(nb);
        }
        return Number(a.dataset.order) - Number(b.dataset.order);
      });

      var visibleCount = 0;
      ordered.forEach(function (card) {
        var catMatch = catalogActiveCat === 'all' || card.dataset.cat === catalogActiveCat;
        var textBlob = (card.textContent + ' ' + (card.dataset.sku || '') + ' ' + (card.dataset.keywords || '')).toLowerCase();
        var qMatch = !query || textBlob.indexOf(query) !== -1;
        var show = catMatch && qMatch;
        card.classList.toggle('is-hidden', !show);
        if (show) visibleCount += 1;
        catalogGrid.appendChild(card);
      });

      if (emptyEl) emptyEl.classList.toggle('is-hidden', visibleCount > 0);
      catBtns.forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-filter-cat') === catalogActiveCat);
      });
      updateCatalogCounter();
    }

    catBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        catalogActiveCat = btn.getAttribute('data-filter-cat');
        runFilter();
      });
    });
    if (searchInput) searchInput.addEventListener('input', runFilter);
    if (sortSelect) sortSelect.addEventListener('change', runFilter);
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        catalogActiveCat = 'all';
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'default';
        runFilter();
      });
    }
    runFilter();
  }

  /* ======================================================================
     PRODUCT DETAIL INTERACTIONS (detail-produk.html)
     ====================================================================== */
  function initProductDetail() {
    var mainImg = document.getElementById('detail-main-img');
    var thumbBtns = document.querySelectorAll('.detail-thumb-btn');
    var mainZoomBtn = document.getElementById('detail-main-zoom');
    if (mainImg && thumbBtns.length) {
      thumbBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var src = btn.getAttribute('data-src');
          var plateIdx = btn.getAttribute('data-plate-idx') || '0';
          if (src) mainImg.setAttribute('src', src);
          if (mainZoomBtn) mainZoomBtn.setAttribute('data-lightbox-index', plateIdx);
          thumbBtns.forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');
        });
      });
    }

    /* Variant finish & size selectors update WA prefill dynamically */
    var waDetailBtn = document.getElementById('detail-wa-btn');
    function refreshDetailWa() {
      if (!waDetailBtn) return;
      var activeFinish = document.querySelector('[data-variant-group="finish"].is-active');
      var activeSize = document.querySelector('[data-variant-group="size"].is-active');
      var parts = ['AS-LMP-01 Kroma Articulated Lamp'];
      if (activeFinish) parts.push(activeFinish.textContent.trim());
      if (activeSize) parts.push(activeSize.textContent.trim());
      waDetailBtn.setAttribute('data-wa-extra', parts.join(' | '));
      updateWaLinks();
    }

    document.querySelectorAll('[data-variant-group]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var grp = btn.getAttribute('data-variant-group');
        document.querySelectorAll('[data-variant-group="' + grp + '"]').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        refreshDetailWa();
      });
    });
    refreshDetailWa();

    /* Spec Tabs */
    var tabBtns = document.querySelectorAll('[data-spec-tab]');
    var tabPanels = document.querySelectorAll('[data-spec-panel]');
    if (tabBtns.length && tabPanels.length) {
      tabBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = btn.getAttribute('data-spec-tab');
          tabBtns.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          tabPanels.forEach(function (p) {
            p.classList.toggle('is-hidden', p.getAttribute('data-spec-panel') !== target);
          });
        });
      });
    }
  }

  /* ======================================================================
     COLLECTION FILTER (koleksi.html)
     ====================================================================== */
  function initCollectionFilter() {
    var btns = document.querySelectorAll('[data-coll-filter]');
    var items = document.querySelectorAll('[data-coll-item]');
    if (!btns.length || !items.length) return;
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-coll-filter');
        btns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        items.forEach(function (item) {
          var match = val === 'all' || item.getAttribute('data-coll-item') === val;
          item.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  /* ======================================================================
     LIGHTBOX (12 Studio Plates Archive Viewer)
     ====================================================================== */
  var lbEl = null;
  var lbImg = null;
  var lbTitle = null;
  var lbCaption = null;
  var lbCounter = null;
  var lbIndex = 0;

  var PLATES = [
    { file: '01-lamp-hero.webp', tKey: 'plate_01_t', cKey: 'plate_01_c' },
    { file: '02-stoneware-vessels.webp', tKey: 'plate_02_t', cKey: 'plate_02_c' },
    { file: '03-oak-desk-system.webp', tKey: 'plate_03_t', cKey: 'plate_03_c' },
    { file: '04-glass-carafe-set.webp', tKey: 'plate_04_t', cKey: 'plate_04_c' },
    { file: '05-leather-folio.webp', tKey: 'plate_05_t', cKey: 'plate_05_c' },
    { file: '06-gallery-stool.webp', tKey: 'plate_06_t', cKey: 'plate_06_c' },
    { file: '07-lamp-head-detail.webp', tKey: 'plate_07_t', cKey: 'plate_07_c' },
    { file: '08-vessel-glaze-detail.webp', tKey: 'plate_08_t', cKey: 'plate_08_c' },
    { file: '09-desk-tray-detail.webp', tKey: 'plate_09_t', cKey: 'plate_09_c' },
    { file: '10-carafe-caustic-detail.webp', tKey: 'plate_10_t', cKey: 'plate_10_c' },
    { file: '11-folio-clasp-detail.webp', tKey: 'plate_11_t', cKey: 'plate_11_c' },
    { file: '12-stool-joinery-detail.webp', tKey: 'plate_12_t', cKey: 'plate_12_c' }
  ];

  function resolveImgBase() {
    var path = window.location.pathname || '';
    if (path.indexOf('/pages/') !== -1 || path.indexOf('\\pages\\') !== -1) {
      return '../assets/images/';
    }
    return './assets/images/';
  }

  function refreshLightboxCaption() {
    if (!lbEl || !lbEl.classList.contains('is-open')) return;
    var p = PLATES[lbIndex];
    if (!p) return;
    if (lbTitle) lbTitle.textContent = t(p.tKey);
    if (lbCaption) lbCaption.textContent = t(p.cKey);
    if (lbCounter) lbCounter.textContent = String(lbIndex + 1).padStart(2, '0') + ' / ' + String(PLATES.length).padStart(2, '0');
  }

  function openLightbox(idx) {
    if (!lbEl || !lbImg) return;
    lbIndex = ((idx % PLATES.length) + PLATES.length) % PLATES.length;
    var p = PLATES[lbIndex];
    lbImg.setAttribute('src', resolveImgBase() + p.file);
    lbImg.setAttribute('alt', t(p.tKey));
    lbEl.classList.add('is-open');
    document.body.classList.add('lightbox-open');
    refreshLightboxCaption();
  }

  function closeLightbox() {
    if (!lbEl) return;
    lbEl.classList.remove('is-open');
    document.body.classList.remove('lightbox-open');
  }

  function initLightbox() {
    lbEl = document.getElementById('lightbox');
    if (!lbEl) return;
    lbImg = document.getElementById('lightbox-img');
    lbTitle = document.getElementById('lightbox-title');
    lbCaption = document.getElementById('lightbox-caption');
    lbCounter = document.getElementById('lightbox-counter');

    document.querySelectorAll('[data-lightbox-index]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var idx = Number(trigger.getAttribute('data-lightbox-index')) || 0;
        openLightbox(idx);
      });
    });

    var closeBtn = lbEl.querySelector('.lightbox-close');
    var prevBtn = lbEl.querySelector('.lightbox-prev');
    var nextBtn = lbEl.querySelector('.lightbox-next');
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', function () { openLightbox(lbIndex - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { openLightbox(lbIndex + 1); });
    lbEl.addEventListener('click', function (e) {
      if (e.target === lbEl) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (!lbEl.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(lbIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(lbIndex + 1);
    });
  }

  /* ======================================================================
     FAQ ACCORDION (promo.html)
     ====================================================================== */
  function initFaq() {
    document.querySelectorAll('.faq-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq-item');
        if (!item) return;
        var isOpen = item.classList.contains('is-open');
        item.classList.toggle('is-open', !isOpen);
        btn.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
      });
    });
  }

  /* ======================================================================
     FRONTEND-ONLY INQUIRY FORM (promo.html)
     ====================================================================== */
  function initInquiryForm() {
    var form = document.getElementById('inquiry-form');
    if (!form) return;
    var errEl = document.getElementById('inq-error');
    var sumEl = document.getElementById('inq-summary');
    var sumText = document.getElementById('inq-summary-text');
    var sumWa = document.getElementById('inq-summary-wa');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('inq-name') || {}).value.trim();
      var contact = (document.getElementById('inq-contact') || {}).value.trim();
      var prod = (document.getElementById('inq-product') || {}).value;
      var msg = (document.getElementById('inq-notes') || {}).value.trim();

      if (!name || !contact) {
        if (errEl) {
          errEl.textContent = t('inq_err_req');
          errEl.classList.remove('is-hidden');
        }
        if (sumEl) sumEl.classList.add('is-hidden');
        return;
      }

      if (errEl) errEl.classList.add('is-hidden');
      var lines = currentLang === 'en'
        ? [
            'Arunika Supply — Catalog Inquiry (Demo)',
            'Name: ' + name,
            'Contact: ' + contact,
            'Series: ' + prod,
            'Notes: ' + (msg || '-')
          ]
        : [
            'Arunika Supply — Permintaan Katalog (Demo)',
            'Nama: ' + name,
            'Kontak: ' + contact,
            'Seri: ' + prod,
            'Catatan: ' + (msg || '-')
          ];
      var payload = lines.join('\n');
      if (sumText) sumText.textContent = payload;
      if (sumWa) {
        sumWa.setAttribute('href', 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(payload));
      }
      if (sumEl) sumEl.classList.remove('is-hidden');
    });
  }

  /* Boot */
  document.addEventListener('DOMContentLoaded', function () {
    initLangSwitcher();
    initScrollChrome();
    initDrawer();
    initReveal();
    initCatalogFilter();
    initProductDetail();
    initCollectionFilter();
    initLightbox();
    initFaq();
    initInquiryForm();
    applyLang(readLang());
  });
})();
