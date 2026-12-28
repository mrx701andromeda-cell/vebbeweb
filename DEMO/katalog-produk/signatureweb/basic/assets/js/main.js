/* ==========================================================================
   KATALOG KARSA — CORE FRONTEND INTERACTION SCRIPT (PURE VANILLA JS)
   Handles: Bilingual ID/EN persistence, Sticky Header, Mobile Drawer,
   Scroll Reveal, Back-to-Top, Lightbox Gallery, Catalog Filtering/Search/Sort,
   Product Detail Variants & Spec Sheet, Collection Swatch Switcher,
   Accordion, and Client-Side Inquiry Form Simulation.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'karsa_lang';
  const SUPPORTED_LANGS = ['id', 'en'];
  const IS_SUBPAGE = window.location.pathname.includes('/pages/');
  const BASE = IS_SUBPAGE ? '../' : '';
  const IMG_BASE = BASE + 'assets/images/';
  const PAGES_BASE = IS_SUBPAGE ? '' : 'pages/';

  function getLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
    } catch (e) {
      // Fallback to default Indonesian if storage is blocked
    }
    return 'id';
  }

  let currentLang = getLang();
  let activeDetailProduct = null;
  let activeVariantId = null;
  let activeSizeId = null;
  let lightboxIndex = 0;

  function t(key) {
    const dict = (window.KARSA_I18N && window.KARSA_I18N[currentLang]) || {};
    return dict[key] !== undefined ? dict[key] : key;
  }

  function formatPrice(amount) {
    const formatted =
      currentLang === 'id'
        ? amount.toLocaleString('id-ID')
        : amount.toLocaleString('en-US');
    return t('currency.prefix') + formatted;
  }

  function buildWaLink(message) {
    const phone = (window.KARSA_CONFIG && window.KARSA_CONFIG.whatsappNumber) || '6281200000081';
    return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getStockLabel(status) {
    if (status === 'tersedia') return t('katalog.stockIn');
    if (status === 'terbatas') return t('katalog.stockLow');
    return t('katalog.stockOrder');
  }

  function getCategoryLabel(cat) {
    const map = {
      pencahayaan: currentLang === 'id' ? 'Pencahayaan' : 'Lighting',
      organizer: currentLang === 'id' ? 'Organizer' : 'Organizers',
      waktu: currentLang === 'id' ? 'Waktu' : 'Timepieces',
      wadah: currentLang === 'id' ? 'Wadah & Kaca' : 'Glass Vessels',
      studio: currentLang === 'id' ? 'Perangkat Studio' : 'Studio Tools',
    };
    return map[cat] || cat;
  }

  function getCollectionLabel(col) {
    const map = {
      monolit: currentLang === 'id' ? 'Seri Monolit' : 'Monolith Series',
      presisi: currentLang === 'id' ? 'Seri Presisi' : 'Precision Series',
      hening: currentLang === 'id' ? 'Seri Hening' : 'Quiet Series',
    };
    return map[col] || col;
  }

  /* ------------------------------------------------------------------------
     1. TRANSLATION APPLIER (ALL PAGES)
     ------------------------------------------------------------------------ */
  function applyTranslations() {
    document.documentElement.lang = currentLang;

    // Text content bindings
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(key));
    });

    // Aria labels
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', t(key));
    });

    // Page title & meta description based on body[data-page]
    const pageKey = document.body.getAttribute('data-page');
    if (pageKey) {
      const titleKey = 'meta.' + pageKey + '.title';
      const descKey = 'meta.' + pageKey + '.desc';
      if (window.KARSA_I18N[currentLang][titleKey]) {
        document.title = t(titleKey);
      }
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && window.KARSA_I18N[currentLang][descKey]) {
        metaDesc.setAttribute('content', t(descKey));
      }
    }

    // Active language button state
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const lang = btn.getAttribute('data-lang-btn');
      const active = lang === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    // Update contact-sheet static image captions & alt texts
    document.querySelectorAll('[data-frame-img]').forEach((img) => {
      const idx = parseInt(img.getAttribute('data-frame-img'), 10);
      const item = window.KARSA_GALLERY_FRAMES && window.KARSA_GALLERY_FRAMES[idx];
      if (!item) return;
      img.setAttribute('alt', currentLang === 'id' ? item.idTitle + ' — ' + item.idMeta : item.enTitle + ' — ' + item.enMeta);
    });

    document.querySelectorAll('[data-frame-caption]').forEach((el) => {
      const idx = parseInt(el.getAttribute('data-frame-caption'), 10);
      const item = window.KARSA_GALLERY_FRAMES && window.KARSA_GALLERY_FRAMES[idx];
      if (!item) return;
      el.textContent = currentLang === 'id' ? item.idTitle : item.enTitle;
    });

    // Update floating WhatsApp link with localized message
    const fabWa = document.getElementById('fab-wa-link');
    if (fabWa) {
      const msg =
        currentLang === 'id'
          ? 'Halo Katalog Karsa, saya ingin berkonsultasi mengenai koleksi produk.'
          : 'Hello Katalog Karsa, I would like to inquire about your product catalog.';
      fabWa.setAttribute('href', buildWaLink(msg));
    }

    // Re-render dynamic page modules
    renderHomeFeatured();
    renderCatalogGrid();
    renderProductDetail();
    renderCollectionsPage();
    renderFeaturedPage();
    renderStockTable();
  }

  function setLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Ignore storage error
    }
    applyTranslations();
  }

  /* ------------------------------------------------------------------------
     2. SHARED PRODUCT CARD BUILDER
     ------------------------------------------------------------------------ */
  function createProductCardHtml(p) {
    const data = p[currentLang];
    const frameIndex = window.KARSA_GALLERY_FRAMES.findIndex((f) => f.file === p.image);
    return `
      <article class="product-card reveal is-visible" data-sku="${escapeHtml(p.sku)}">
        <div class="contact-media">
          <img src="${IMG_BASE}${escapeHtml(p.image)}" alt="${escapeHtml(data.alt)}" loading="lazy" width="600" height="450">
          <button type="button" class="zoom-trigger" data-lightbox-index="${frameIndex >= 0 ? frameIndex : 0}" aria-label="${escapeHtml(t('zoom.aria'))}: ${escapeHtml(data.name)}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>
          </button>
        </div>
        <div class="contact-strip">
          <span class="frame-no">${escapeHtml(p.frame)}</span>
          <span class="frame-caption">${escapeHtml(p.sku)} · ${escapeHtml(getStockLabel(p.stockStatus))}</span>
        </div>
        <div class="product-card-body">
          <div class="meta-line">
            <span>${escapeHtml(getCategoryLabel(p.category))}</span>
            <span class="meta-sep" aria-hidden="true">·</span>
            <span>${escapeHtml(data.tag)}</span>
          </div>
          <h3 class="product-title"><a href="${PAGES_BASE}detail-produk.html?produk=${encodeURIComponent(p.id)}">${escapeHtml(data.name)}</a></h3>
          <p class="product-desc">${escapeHtml(data.shortDesc)}</p>
          <div class="product-foot">
            <span class="product-price">${escapeHtml(formatPrice(p.price))}</span>
            <a class="btn-link" href="${PAGES_BASE}detail-produk.html?produk=${encodeURIComponent(p.id)}">${escapeHtml(t('home.cardDetail'))}</a>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     3. HOME PAGE FEATURED PRODUCTS
     ------------------------------------------------------------------------ */
  function renderHomeFeatured() {
    const grid = document.getElementById('home-featured-grid');
    if (!grid || !window.KARSA_PRODUCTS) return;
    const featured = window.KARSA_PRODUCTS.filter((p) => p.featured).slice(0, 3);
    grid.innerHTML = featured.map(createProductCardHtml).join('');
  }

  /* ------------------------------------------------------------------------
     4. CATALOG PAGE (FILTER, SEARCH, SORT)
     ------------------------------------------------------------------------ */
  let catalogFilter = 'all';
  let catalogSearch = '';
  let catalogSort = 'featured';

  function initCatalogStateFromUrl() {
    if (document.body.getAttribute('data-page') !== 'catalog') return;
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('kategori');
    if (cat && ['all', 'pencahayaan', 'organizer', 'waktu', 'wadah', 'studio'].includes(cat)) {
      catalogFilter = cat;
    }
  }

  function renderCatalogGrid() {
    const grid = document.getElementById('catalog-grid');
    if (!grid || !window.KARSA_PRODUCTS) return;

    // Sync filter button active state
    document.querySelectorAll('[data-filter-cat]').forEach((btn) => {
      const active = btn.getAttribute('data-filter-cat') === catalogFilter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    let list = window.KARSA_PRODUCTS.slice();

    if (catalogFilter !== 'all') {
      list = list.filter((p) => p.category === catalogFilter);
    }

    if (catalogSearch.trim() !== '') {
      const q = catalogSearch.trim().toLowerCase();
      list = list.filter((p) => {
        const d = p[currentLang];
        return (
          d.name.toLowerCase().includes(q) ||
          d.shortDesc.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          getCategoryLabel(p.category).toLowerCase().includes(q)
        );
      });
    }

    if (catalogSort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (catalogSort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (catalogSort === 'name') {
      list.sort((a, b) => a[currentLang].name.localeCompare(b[currentLang].name));
    } else {
      list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    const countEl = document.getElementById('catalog-count');
    if (countEl) {
      countEl.textContent = `${t('katalog.resultPrefix')} ${list.length} ${t('katalog.resultSuffix')}`;
    }

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3 class="display-card">${escapeHtml(t('katalog.emptyTitle'))}</h3>
          <p class="product-desc" style="margin: 10px auto 20px; max-width: 44ch;">${escapeHtml(t('katalog.emptyDesc'))}</p>
          <button type="button" class="btn btn-primary" id="catalog-reset-btn">${escapeHtml(t('katalog.resetBtn'))}</button>
        </div>
      `;
      const resetBtn = document.getElementById('catalog-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          catalogFilter = 'all';
          catalogSearch = '';
          catalogSort = 'featured';
          const sIn = document.getElementById('catalog-search');
          const sSel = document.getElementById('catalog-sort');
          if (sIn) sIn.value = '';
          if (sSel) sSel.value = 'featured';
          renderCatalogGrid();
        });
      }
      return;
    }

    grid.innerHTML = list.map(createProductCardHtml).join('');
  }

  /* ------------------------------------------------------------------------
     5. DETAIL PRODUK PAGE (PDP)
     ------------------------------------------------------------------------ */
  function initDetailProduct() {
    if (document.body.getAttribute('data-page') !== 'detail' || !window.KARSA_PRODUCTS) return;
    const params = new URLSearchParams(window.location.search);
    const id = params.get('produk');
    const found = window.KARSA_PRODUCTS.find((p) => p.id === id) || window.KARSA_PRODUCTS[0];
    activeDetailProduct = found;
    activeVariantId = found.variants[0].id;
    activeSizeId = found.sizes[0].id;
  }

  function renderProductDetail() {
    const mount = document.getElementById('pdp-mount');
    if (!mount || !window.KARSA_PRODUCTS) return;
    if (!activeDetailProduct) initDetailProduct();

    const p = activeDetailProduct;
    const d = p[currentLang];
    const selectedVariant = p.variants.find((v) => v.id === activeVariantId) || p.variants[0];
    const selectedSize = p.sizes.find((s) => s.id === activeSizeId) || p.sizes[0];
    const variantName = currentLang === 'id' ? selectedVariant.idName : selectedVariant.enName;
    const sizeName = currentLang === 'id' ? selectedSize.idName : selectedSize.enName;

    // Product quick-switcher bar
    const switcher = document.getElementById('pdp-switcher');
    if (switcher) {
      switcher.innerHTML = window.KARSA_PRODUCTS.map((item) => {
        const active = item.id === p.id ? 'is-active' : '';
        return `<a class="filter-btn ${active}" href="detail-produk.html?produk=${encodeURIComponent(item.id)}">${escapeHtml(item.sku)} · ${escapeHtml(item[currentLang].name.split(' ').slice(0, 2).join(' '))}</a>`;
      }).join('');
    }

    // Update hero title & breadcrumb
    const heroTitle = document.getElementById('pdp-hero-title');
    if (heroTitle) heroTitle.textContent = d.name;

    // Build WA message
    const waText =
      currentLang === 'id'
        ? `Halo Katalog Karsa, saya ingin menanyakan produk ${d.name} (${p.sku}), varian: ${variantName}, ukuran: ${sizeName}.`
        : `Hello Katalog Karsa, I would like to inquire about ${d.name} (${p.sku}), finish: ${variantName}, size: ${sizeName}.`;

    const mainFrameIdx = window.KARSA_GALLERY_FRAMES.findIndex((f) => f.file === p.gallery[0].file);

    mount.innerHTML = `
      <div class="pdp-grid">
        <div>
          <div class="contact-frame">
            <div class="contact-media">
              <img id="pdp-main-img" src="${IMG_BASE}${escapeHtml(p.gallery[0].file)}" alt="${escapeHtml(d.alt)}" width="900" height="675">
              <button type="button" class="zoom-trigger" id="pdp-main-zoom" data-lightbox-index="${mainFrameIdx >= 0 ? mainFrameIdx : 0}" aria-label="${escapeHtml(t('zoom.aria'))}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>
              </button>
            </div>
            <div class="contact-strip">
              <span class="frame-no" id="pdp-main-frame">${escapeHtml(p.gallery[0].frame)}</span>
              <span class="frame-caption">${escapeHtml(d.caption)}</span>
            </div>
          </div>
          <div class="pdp-thumbs">
            ${p.gallery
              .map((g, idx) => {
                const fIdx = window.KARSA_GALLERY_FRAMES.findIndex((f) => f.file === g.file);
                return `
                  <button type="button" class="pdp-thumb ${idx === 0 ? 'is-active' : ''}" data-thumb-src="${IMG_BASE}${escapeHtml(g.file)}" data-thumb-frame="${escapeHtml(g.frame)}" data-thumb-lb="${fIdx >= 0 ? fIdx : 0}" aria-label="${escapeHtml(d.name)} — ${escapeHtml(g.frame)}">
                    <img src="${IMG_BASE}${escapeHtml(g.file)}" alt="${escapeHtml(d.alt)}" loading="lazy" width="260" height="195">
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="pdp-buy-module">
          <div class="meta-line">
            <span>${escapeHtml(t('detail.skuLabel'))}: ${escapeHtml(p.sku)}</span>
            <span class="meta-sep" aria-hidden="true">·</span>
            <span>${escapeHtml(getCollectionLabel(p.collection))}</span>
          </div>
          <h2 class="display-section" style="margin-top: 8px;">${escapeHtml(d.name)}</h2>
          <p class="product-desc" style="margin-top: 10px; font-size: 15px;">${escapeHtml(d.fullDesc)}</p>

          <div class="pdp-price-row">
            <div>
              <div class="pdp-price">${escapeHtml(formatPrice(p.price))}</div>
              <div class="mono-meta" style="color: var(--slate-500); margin-top: 4px;">${escapeHtml(t('detail.priceNote'))}</div>
            </div>
            <div class="mono-meta" style="color: var(--accent-deep); font-weight: 500;">${escapeHtml(getStockLabel(p.stockStatus))} (${p.stockQty})</div>
          </div>

          <div class="variant-group">
            <div class="variant-label">
              <span>${escapeHtml(t('detail.variantLabel'))}</span>
              <span class="mono-meta" style="color: var(--slate-600);">${escapeHtml(variantName)}</span>
            </div>
            <div class="swatch-row">
              ${p.variants
                .map(
                  (v) => `
                  <button type="button" class="swatch-btn ${v.id === activeVariantId ? 'is-active' : ''}" data-variant-id="${escapeHtml(v.id)}">
                    <span class="swatch-chip" style="background:${escapeHtml(v.swatch)};"></span>
                    <span>${escapeHtml(currentLang === 'id' ? v.idName : v.enName)}</span>
                  </button>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="variant-group">
            <div class="variant-label">
              <span>${escapeHtml(t('detail.sizeLabel'))}</span>
              <span class="mono-meta" style="color: var(--slate-600);">${escapeHtml(sizeName)}</span>
            </div>
            <div class="swatch-row">
              ${p.sizes
                .map(
                  (s) => `
                  <button type="button" class="swatch-btn ${s.id === activeSizeId ? 'is-active' : ''}" data-size-id="${escapeHtml(s.id)}">
                    <span>${escapeHtml(currentLang === 'id' ? s.idName : s.enName)}</span>
                  </button>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="pdp-cta-stack">
            <a class="btn btn-primary" href="${buildWaLink(waText)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('detail.waBtn'))}</a>
            <a class="btn btn-outline" href="katalog.html">${escapeHtml(t('detail.backBtn'))}</a>
          </div>
        </div>
      </div>

      <div style="margin-top: 64px;" class="grid-2">
        <div>
          <span class="section-kicker">${escapeHtml(p.sku)}</span>
          <h3 class="display-section" style="margin-bottom: 20px;">${escapeHtml(t('detail.specTitle'))}</h3>
          <div class="table-wrap">
            <table class="spec-table">
              <thead>
                <tr>
                  <th>${escapeHtml(t('detail.specColParam'))}</th>
                  <th>${escapeHtml(t('detail.specColVal'))}</th>
                </tr>
              </thead>
              <tbody>
                ${d.specs
                  .map(
                    ([k, val]) => `
                    <tr>
                      <th scope="row">${escapeHtml(k)}</th>
                      <td>${escapeHtml(val)}</td>
                    </tr>
                  `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <span class="section-kicker">${escapeHtml(t('nav.detail'))}</span>
          <h3 class="display-section" style="margin-bottom: 20px;">${escapeHtml(t('detail.careTitle'))}</h3>
          <div class="accordion">
            <div class="accordion-item is-open">
              <button type="button" class="accordion-trigger" aria-expanded="true">
                <span>${escapeHtml(t('detail.careQ1'))}</span>
                <span class="accordion-icon" aria-hidden="true">+</span>
              </button>
              <div class="accordion-panel"><p style="margin:0;">${escapeHtml(d.care[0] || '')}</p></div>
            </div>
            <div class="accordion-item">
              <button type="button" class="accordion-trigger" aria-expanded="false">
                <span>${escapeHtml(t('detail.careQ2'))}</span>
                <span class="accordion-icon" aria-hidden="true">+</span>
              </button>
              <div class="accordion-panel"><p style="margin:0;">${escapeHtml(d.care[1] || '')}</p></div>
            </div>
            <div class="accordion-item">
              <button type="button" class="accordion-trigger" aria-expanded="false">
                <span>${escapeHtml(t('detail.careQ3'))}</span>
                <span class="accordion-icon" aria-hidden="true">+</span>
              </button>
              <div class="accordion-panel"><p style="margin:0;">${escapeHtml(d.care[2] || d.care[1] || '')}</p></div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Related products
    const related = document.getElementById('pdp-related-grid');
    if (related) {
      const others = window.KARSA_PRODUCTS.filter((item) => item.id !== p.id).slice(0, 3);
      related.innerHTML = others.map(createProductCardHtml).join('');
    }
  }

  /* ------------------------------------------------------------------------
     6. KOLEKSI & VARIAN PAGE
     ------------------------------------------------------------------------ */
  let activeFinish = 'navy';

  function renderCollectionsPage() {
    const tbody = document.getElementById('collection-matrix-body');
    if (tbody && window.KARSA_PRODUCTS) {
      tbody.innerHTML = window.KARSA_PRODUCTS.map((p) => {
        const d = p[currentLang];
        const sizes = p.sizes.map((s) => (currentLang === 'id' ? s.idName : s.enName)).join(' / ');
        const finishes = p.variants.map((v) => (currentLang === 'id' ? v.idName : v.enName)).join(' · ');
        return `
          <tr>
            <th scope="row">${escapeHtml(d.name)}<br><span class="mono-meta" style="color:var(--slate-500);">${escapeHtml(p.sku)}</span></th>
            <td>${escapeHtml(getCollectionLabel(p.collection))}</td>
            <td>${escapeHtml(sizes)}</td>
            <td>${escapeHtml(finishes)}</td>
            <td><a class="btn-link" href="detail-produk.html?produk=${encodeURIComponent(p.id)}">${escapeHtml(t('home.cardDetail'))}</a></td>
          </tr>
        `;
      }).join('');
    }

    const previewNote = document.getElementById('finish-preview-note');
    if (previewNote) {
      const keyMap = { navy: 'kol.f1Desc', silver: 'kol.f2Desc', ice: 'kol.f3Desc' };
      const titleMap = { navy: 'kol.f1Name', silver: 'kol.f2Name', ice: 'kol.f3Name' };
      const colorMap = { navy: '#0B1526', silver: '#B8C3CE', ice: '#9CC4E4' };
      previewNote.innerHTML = `
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
          <span style="display:inline-block;width:28px;height:28px;background:${colorMap[activeFinish]};border:1px solid rgba(11,21,38,0.2);"></span>
          <div>
            <div class="mono-meta" style="color:var(--accent-deep);">${escapeHtml(t('kol.previewLabel'))} ${escapeHtml(t(titleMap[activeFinish]))}</div>
            <p style="margin:4px 0 0;color:var(--navy-900);">${escapeHtml(t(keyMap[activeFinish]))}</p>
          </div>
        </div>
      `;
    }

    document.querySelectorAll('[data-finish-btn]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-finish-btn') === activeFinish);
    });
  }

  /* ------------------------------------------------------------------------
     7. FEATURED PAGE (unggulan.html)
     ------------------------------------------------------------------------ */
  function renderFeaturedPage() {
    const mount = document.getElementById('featured-showcase-list');
    if (!mount || !window.KARSA_PRODUCTS) return;
    const featured = window.KARSA_PRODUCTS.filter((p) => p.featured);
    mount.innerHTML = featured
      .map((p, idx) => {
        const d = p[currentLang];
        const fIdx = window.KARSA_GALLERY_FRAMES.findIndex((f) => f.file === p.image);
        const waMsg =
          currentLang === 'id'
            ? `Halo Katalog Karsa, saya ingin cek ketersediaan produk unggulan ${d.name} (${p.sku}).`
            : `Hello Katalog Karsa, I would like to check availability for featured item ${d.name} (${p.sku}).`;
        return `
          <div class="split-editorial ${idx % 2 === 1 ? 'reverse' : ''} section-pad-sm ${idx > 0 ? 'section-rule' : ''}">
            <div class="contact-frame">
              <div class="contact-media">
                <img src="${IMG_BASE}${escapeHtml(p.image)}" alt="${escapeHtml(d.alt)}" loading="lazy" width="800" height="600">
                <button type="button" class="zoom-trigger" data-lightbox-index="${fIdx >= 0 ? fIdx : 0}" aria-label="${escapeHtml(t('zoom.aria'))}">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>
                </button>
              </div>
              <div class="contact-strip">
                <span class="frame-no">${escapeHtml(p.frame)}</span>
                <span class="frame-caption">${escapeHtml(d.caption)}</span>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:14px;">
              <div class="meta-line">
                <span>0${idx + 1}</span>
                <span class="meta-sep" aria-hidden="true">·</span>
                <span>${escapeHtml(p.sku)}</span>
                <span class="meta-sep" aria-hidden="true">·</span>
                <span>${escapeHtml(getCategoryLabel(p.category))}</span>
              </div>
              <h2 class="display-section">${escapeHtml(d.name)}</h2>
              <p class="lead-copy" style="margin:0;">${escapeHtml(d.fullDesc)}</p>
              <div class="mono-meta" style="color:var(--navy-900);font-size:16px;font-weight:500;">${escapeHtml(formatPrice(p.price))} · ${escapeHtml(getStockLabel(p.stockStatus))}</div>
              <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:8px;">
                <a class="btn btn-primary" href="detail-produk.html?produk=${encodeURIComponent(p.id)}">${escapeHtml(t('ung.ctaDetail'))}</a>
                <a class="btn btn-outline" href="${buildWaLink(waMsg)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('ung.ctaWa'))}</a>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     8. PROMO STOCK TABLE (promo.html)
     ------------------------------------------------------------------------ */
  function renderStockTable() {
    const tbody = document.getElementById('promo-stock-body');
    if (!tbody || !window.KARSA_PRODUCTS) return;
    tbody.innerHTML = window.KARSA_PRODUCTS.map((p) => {
      const noteKey =
        p.stockStatus === 'tersedia'
          ? 'promo.noteReady'
          : p.stockStatus === 'terbatas'
          ? 'promo.noteLimited'
          : 'promo.noteOrder';
      return `
        <tr>
          <th scope="row">${escapeHtml(p.sku)}</th>
          <td><a class="btn-link" href="detail-produk.html?produk=${encodeURIComponent(p.id)}">${escapeHtml(p[currentLang].name)}</a></td>
          <td>${escapeHtml(getStockLabel(p.stockStatus))}</td>
          <td>${p.stockQty} unit</td>
          <td>${escapeHtml(t(noteKey))}</td>
        </tr>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     9. LIGHTBOX MODAL
     ------------------------------------------------------------------------ */
  function openLightbox(index) {
    const frames = window.KARSA_GALLERY_FRAMES;
    if (!frames || !frames.length) return;
    lightboxIndex = (index + frames.length) % frames.length;
    const item = frames[lightboxIndex];

    let modal = document.getElementById('karsa-lightbox');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'karsa-lightbox';
      modal.className = 'lightbox';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.innerHTML = `
        <div class="lightbox-dialog">
          <div class="lightbox-stage">
            <img id="lb-img" src="" alt="">
          </div>
          <div class="lightbox-bar">
            <div class="lightbox-caption">
              <span class="mono-meta" id="lb-frame" style="color:var(--accent-ice);"></span>
              <span id="lb-title" style="font-family:var(--font-display);font-size:22px;font-weight:700;text-transform:uppercase;"></span>
              <span class="mono-meta" id="lb-meta" style="color:var(--silver-300);"></span>
            </div>
            <div class="lightbox-controls">
              <button type="button" class="lb-btn" id="lb-prev" aria-label="Previous">&larr;</button>
              <button type="button" class="lb-btn" id="lb-next" aria-label="Next">&rarr;</button>
              <button type="button" class="lb-btn" id="lb-close" aria-label="Close">×</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeLightbox();
      });
      modal.querySelector('#lb-prev').addEventListener('click', () => openLightbox(lightboxIndex - 1));
      modal.querySelector('#lb-next').addEventListener('click', () => openLightbox(lightboxIndex + 1));
      modal.querySelector('#lb-close').addEventListener('click', closeLightbox);
    }

    const imgEl = modal.querySelector('#lb-img');
    imgEl.src = IMG_BASE + item.file;
    imgEl.alt = currentLang === 'id' ? item.idTitle : item.enTitle;
    modal.querySelector('#lb-frame').textContent = `${item.frame} · ${lightboxIndex + 1} / ${frames.length}`;
    modal.querySelector('#lb-title').textContent = currentLang === 'id' ? item.idTitle : item.enTitle;
    modal.querySelector('#lb-meta').textContent = currentLang === 'id' ? item.idMeta : item.enMeta;
    modal.querySelector('#lb-prev').setAttribute('aria-label', t('lb.prev'));
    modal.querySelector('#lb-next').setAttribute('aria-label', t('lb.next'));
    modal.querySelector('#lb-close').setAttribute('aria-label', t('lb.close'));

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const modal = document.getElementById('karsa-lightbox');
    if (modal) modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     10. EVENT DELEGATION & BOOTSTRAP
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initCatalogStateFromUrl();
    initDetailProduct();
    applyTranslations();

    // Language switchers
    document.addEventListener('click', (e) => {
      const langBtn = e.target.closest('[data-lang-btn]');
      if (langBtn) {
        setLanguage(langBtn.getAttribute('data-lang-btn'));
        return;
      }

      const lbBtn = e.target.closest('[data-lightbox-index]');
      if (lbBtn) {
        openLightbox(parseInt(lbBtn.getAttribute('data-lightbox-index'), 10) || 0);
        return;
      }

      const filterBtn = e.target.closest('[data-filter-cat]');
      if (filterBtn) {
        catalogFilter = filterBtn.getAttribute('data-filter-cat');
        renderCatalogGrid();
        return;
      }

      const finishBtn = e.target.closest('[data-finish-btn]');
      if (finishBtn) {
        activeFinish = finishBtn.getAttribute('data-finish-btn');
        renderCollectionsPage();
        return;
      }

      const varBtn = e.target.closest('[data-variant-id]');
      if (varBtn) {
        activeVariantId = varBtn.getAttribute('data-variant-id');
        renderProductDetail();
        return;
      }

      const sizeBtn = e.target.closest('[data-size-id]');
      if (sizeBtn) {
        activeSizeId = sizeBtn.getAttribute('data-size-id');
        renderProductDetail();
        return;
      }

      const thumbBtn = e.target.closest('.pdp-thumb');
      if (thumbBtn) {
        const mainImg = document.getElementById('pdp-main-img');
        const mainFrame = document.getElementById('pdp-main-frame');
        const mainZoom = document.getElementById('pdp-main-zoom');
        if (mainImg) mainImg.src = thumbBtn.getAttribute('data-thumb-src');
        if (mainFrame) mainFrame.textContent = thumbBtn.getAttribute('data-thumb-frame');
        if (mainZoom) mainZoom.setAttribute('data-lightbox-index', thumbBtn.getAttribute('data-thumb-lb'));
        document.querySelectorAll('.pdp-thumb').forEach((el) => el.classList.remove('is-active'));
        thumbBtn.classList.add('is-active');
        return;
      }

      const accBtn = e.target.closest('.accordion-trigger');
      if (accBtn) {
        const item = accBtn.closest('.accordion-item');
        const isOpen = item.classList.toggle('is-open');
        accBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      }
    });

    // Catalog search & sort
    const searchEl = document.getElementById('catalog-search');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        catalogSearch = e.target.value;
        renderCatalogGrid();
      });
    }

    const sortEl = document.getElementById('catalog-sort');
    if (sortEl) {
      sortEl.addEventListener('change', (e) => {
        catalogSort = e.target.value;
        renderCatalogGrid();
      });
    }

    // Mobile drawer
    const drawer = document.getElementById('mobile-drawer');
    const openBtn = document.getElementById('menu-toggle-btn');
    const closeBtn = document.getElementById('drawer-close-btn');

    function setDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle('is-open', open);
      if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (openBtn) openBtn.addEventListener('click', () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
    if (drawer) {
      drawer.addEventListener('click', (e) => {
        if (e.target === drawer) setDrawer(false);
      });
    }

    // Esc & arrow keys
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
        setDrawer(false);
      } else if (document.getElementById('karsa-lightbox')?.classList.contains('is-open')) {
        if (e.key === 'ArrowRight') openLightbox(lightboxIndex + 1);
        if (e.key === 'ArrowLeft') openLightbox(lightboxIndex - 1);
      }
    });

    // Sticky header & Back-to-top
    const header = document.querySelector('.site-header');
    const topBtn = document.getElementById('fab-top-btn');
    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY || 0;
        if (header) header.classList.toggle('is-scrolled', y > 24);
        if (topBtn) topBtn.classList.toggle('is-visible', y > 420);
      },
      { passive: true }
    );

    if (topBtn) {
      topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Scroll reveal observer
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealEls.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    // Promo inquiry demo form (Client-side validation only — NO backend)
    const form = document.getElementById('promo-inquiry-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.querySelector('#inq-name').value.trim();
        const email = form.querySelector('#inq-email').value.trim();
        const topic = form.querySelector('#inq-topic').value;
        const msg = form.querySelector('#inq-msg').value.trim();
        const feedback = document.getElementById('promo-form-feedback');

        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        if (name.length < 2 || !emailOk || msg.length < 10) {
          feedback.className = 'form-feedback is-visible is-error';
          feedback.textContent = t('promo.fErr');
          return;
        }

        const waMsg =
          currentLang === 'id'
            ? `Halo Katalog Karsa, saya ${name} (${email}). Topik: ${topic}. Catatan: ${msg}`
            : `Hello Katalog Karsa, I am ${name} (${email}). Topic: ${topic}. Notes: ${msg}`;

        feedback.className = 'form-feedback is-visible';
        feedback.innerHTML = `
          <strong style="display:block;margin-bottom:6px;">${escapeHtml(t('promo.fOkTitle'))}</strong>
          <p style="margin:0 0 12px;">${escapeHtml(t('promo.fOkNote'))}</p>
          <a class="btn btn-primary" href="${buildWaLink(waMsg)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('promo.fOkWa'))}</a>
        `;
      });
    }
  });
})();
