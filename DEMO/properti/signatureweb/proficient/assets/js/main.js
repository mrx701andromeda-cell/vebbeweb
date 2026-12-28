/* ==========================================================================
   SAGARA PROPERTI — Pure Frontend Interactive Engine
   Supports: Bilingual ID/EN switching + localStorage persistence, sticky nav,
   mobile drawer, scroll-reveal, chapter rail spy, catalog filter/sort,
   dynamic property detail view, unit tabs, gallery lightbox, KPR calculator,
   testimonial slider, FAQ accordion, consultation form validation.
   ========================================================================== */

(function (global) {
  'use strict';

  /* ---------- Pure Utility Functions (also exported for Node tests) ---------- */
  function formatRupiah(num) {
    var val = Math.round(Number(num) || 0);
    return 'Rp ' + val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function formatCompactRupiah(num, lang) {
    var n = Number(num) || 0;
    if (n >= 1000000000) {
      var b = (n / 1000000000).toFixed(2).replace(/\.00$/, '');
      if (lang === 'en') return 'IDR ' + b + ' B';
      return 'Rp ' + b.replace('.', ',') + ' M';
    }
    var m = Math.round(n / 1000000);
    return (lang === 'en' ? 'IDR ' : 'Rp ') + m + ' Jt';
  }

  function calculateMortgage(price, dpPercent, years, annualRatePercent) {
    var p = Math.max(0, Number(price) || 0);
    var dpPct = Math.min(90, Math.max(0, Number(dpPercent) || 0));
    var tenorYears = Math.max(1, Math.min(30, Number(years) || 1));
    var rateAnnual = Math.max(0, Number(annualRatePercent) || 0);

    var downPayment = p * (dpPct / 100);
    var loan = Math.max(0, p - downPayment);
    var months = tenorYears * 12;
    var monthlyRate = rateAnnual / 100 / 12;

    var monthly = 0;
    if (loan === 0) {
      monthly = 0;
    } else if (monthlyRate === 0) {
      monthly = loan / months;
    } else {
      var factor = Math.pow(1 + monthlyRate, months);
      monthly = loan * ((monthlyRate * factor) / (factor - 1));
    }
    var totalPayment = monthly * months;
    var totalInterest = Math.max(0, totalPayment - loan);

    return {
      price: Math.round(p),
      downPayment: Math.round(downPayment),
      loan: Math.round(loan),
      monthly: Math.round(monthly),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
      months: months
    };
  }

  function filterProperties(list, filters) {
    var items = Array.isArray(list) ? list.slice() : [];
    var cat = (filters && filters.category) || 'all';
    var loc = (filters && filters.location) || 'all';
    var sort = (filters && filters.sort) || 'default';

    var filtered = items.filter(function (item) {
      var matchCat = cat === 'all' || item.category === cat;
      var matchLoc = loc === 'all' || item.locationKey === loc;
      return matchCat && matchLoc;
    });

    if (sort === 'low') {
      filtered.sort(function (a, b) { return a.priceNum - b.priceNum; });
    } else if (sort === 'high') {
      filtered.sort(function (a, b) { return b.priceNum - a.priceNum; });
    } else if (sort === 'area') {
      filtered.sort(function (a, b) { return b.landArea - a.landArea; });
    }
    return filtered;
  }

  function getNested(obj, path) {
    if (!obj || !path) return undefined;
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { formatRupiah, formatCompactRupiah, calculateMortgage, filterProperties };
    return;
  }

  /* ---------- Browser Runtime State ---------- */
  var STORAGE_KEY = 'sagara_lang';
  var state = {
    lang: 'id',
    catalogCategory: 'all',
    catalogLocation: 'all',
    catalogSort: 'default',
    galleryFilter: 'all',
    lightboxIndex: 0,
    visibleGallery: [],
    slideIndex: 0,
    activeDetailId: 'villa-sagara-240'
  };

  function getAssetPrefix() {
    return document.body.getAttribute('data-root') || '';
  }

  function getDict(lang) {
    return (global.SAGARA_I18N && global.SAGARA_I18N[lang]) || global.SAGARA_I18N.id;
  }

  function getSavedLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'id' || saved === 'en') return saved;
    } catch (e) { /* storage disabled fallback */ }
    return 'id';
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* ignore */ }
  }

  function waUrl(message) {
    var num = (global.SAGARA_CONFIG && global.SAGARA_CONFIG.whatsappNumber) || '6281234567890';
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(message);
  }

  function clearAndAppend(el, nodes) {
    if (!el) return;
    el.innerHTML = '';
    nodes.forEach(function (n) { el.appendChild(n); });
  }

  function makeEl(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  /* ---------- Language Application ---------- */
  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'id';
    saveLang(state.lang);
    document.documentElement.lang = state.lang;

    var dict = getDict(state.lang);
    var pageKey = document.body.getAttribute('data-page') || 'home';

    if (dict.pageTitles && dict.pageTitles[pageKey]) {
      document.title = dict.pageTitles[pageKey];
    }
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.pageDescs && dict.pageDescs[pageKey]) {
      metaDesc.setAttribute('content', dict.pageDescs[pageKey]);
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = getNested(dict, el.getAttribute('data-i18n'));
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = getNested(dict, el.getAttribute('data-i18n-placeholder'));
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = getNested(dict, el.getAttribute('data-i18n-aria'));
      if (typeof val === 'string') el.setAttribute('aria-label', val);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var val = getNested(dict, el.getAttribute('data-i18n-alt'));
      if (typeof val === 'string') el.setAttribute('alt', val);
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var isTarget = btn.getAttribute('data-lang-btn') === state.lang;
      btn.setAttribute('aria-pressed', isTarget ? 'true' : 'false');
    });

    // Update floating WhatsApp pre-filled message
    var fabWa = document.querySelector('[data-wa-link]');
    if (fabWa) {
      var msg = state.lang === 'en'
        ? 'Hello Sagara Properti, I would like to inquire about available units (demo website).'
        : 'Halo Sagara Properti, saya ingin berkonsultasi mengenai unit yang tersedia (website demo).';
      fabWa.setAttribute('href', waUrl(msg));
    }

    // Re-render dynamic components
    renderFeaturedCards();
    renderCatalog();
    renderDetailPage();
    renderTestimonials();
    renderFaq();
    renderGallery();
    renderUnitComparison();
    updateCalculator();
  }

  /* ---------- Property Card Builder ---------- */
  function buildPropertyCard(prop) {
    var lang = state.lang;
    var dict = getDict(lang);
    var prefix = getAssetPrefix();
    var detailBase = prefix === '' ? 'pages/detail-properti.html' : 'detail-properti.html';

    var card = makeEl('article', 'editorial-card');

    var imgWrap = makeEl('div', 'media-box ratio-4x3');
    var img = document.createElement('img');
    img.src = prefix + 'assets/images/' + prop.images[0];
    img.alt = prop.title[lang] + ' — ' + prop.locationLabel[lang];
    img.loading = 'lazy';
    img.width = 640;
    img.height = 480;
    imgWrap.appendChild(img);
    card.appendChild(imgWrap);

    var body = makeEl('div', 'editorial-card__body');

    var meta = makeEl('div', 'meta-line');
    meta.appendChild(makeEl('span', '', prop.code));
    meta.appendChild(makeEl('span', 'sep', '·'));
    meta.appendChild(makeEl('span', '', prop.status[lang]));
    body.appendChild(meta);

    var title = makeEl('h3', '', prop.title[lang]);
    body.appendChild(title);

    var loc = makeEl('div', 'meta-line', prop.locationLabel[lang]);
    body.appendChild(loc);

    body.appendChild(makeEl('p', '', prop.summary[lang]));

    var specs = makeEl('div', 'spec-inline');
    var s1 = makeEl('div');
    s1.appendChild(makeEl('strong', '', prop.landArea + ' m²'));
    s1.appendChild(makeEl('span', '', dict.common.landLabel));
    var s2 = makeEl('div');
    s2.appendChild(makeEl('strong', '', prop.buildArea > 0 ? prop.buildArea + ' m²' : '—'));
    s2.appendChild(makeEl('span', '', dict.common.buildLabel));
    var s3 = makeEl('div');
    s3.appendChild(makeEl('strong', '', prop.bedrooms > 0 ? prop.bedrooms + ' ' + dict.common.bedLabel : (lang === 'en' ? 'Commercial/Plot' : 'Kavling/Usaha')));
    s3.appendChild(makeEl('span', '', prop.bathrooms > 0 ? prop.bathrooms + ' ' + dict.common.bathLabel : prop.code));
    specs.appendChild(s1);
    specs.appendChild(s2);
    specs.appendChild(s3);
    body.appendChild(specs);

    var footer = makeEl('div', 'editorial-card__footer');
    footer.appendChild(makeEl('span', 'price-tag', formatCompactRupiah(prop.priceNum, lang)));
    var link = makeEl('a', 'text-link', dict.common.viewDetail + ' →');
    link.href = detailBase + '?id=' + encodeURIComponent(prop.id);
    footer.appendChild(link);
    body.appendChild(footer);

    card.appendChild(body);
    return card;
  }

  function renderFeaturedCards() {
    var container = document.getElementById('featured-grid');
    if (!container || !global.SAGARA_PROPERTIES) return;
    var featured = global.SAGARA_PROPERTIES.slice(0, 3);
    clearAndAppend(container, featured.map(buildPropertyCard));
  }

  function renderCatalog() {
    var grid = document.getElementById('catalog-grid');
    if (!grid || !global.SAGARA_PROPERTIES) return;
    var dict = getDict(state.lang);

    var list = filterProperties(global.SAGARA_PROPERTIES, {
      category: state.catalogCategory,
      location: state.catalogLocation,
      sort: state.catalogSort
    });

    var countEl = document.getElementById('catalog-count');
    if (countEl) {
      countEl.textContent = list.length + ' ' + dict.common.unitCountSuffix;
    }

    if (list.length === 0) {
      var empty = makeEl('div', 'notice-box', dict.common.emptyFilter);
      empty.style.gridColumn = '1 / -1';
      clearAndAppend(grid, [empty]);
      return;
    }

    clearAndAppend(grid, list.map(buildPropertyCard));
  }

  /* ---------- Detail Properti Renderer ---------- */
  function renderDetailPage() {
    var host = document.getElementById('detail-mount');
    if (!host || !global.SAGARA_PROPERTIES) return;

    var lang = state.lang;
    var dict = getDict(lang);
    var prefix = getAssetPrefix();
    var prop = global.SAGARA_PROPERTIES.find(function (p) { return p.id === state.activeDetailId; })
      || global.SAGARA_PROPERTIES[0];

    // Switcher buttons
    var switcher = document.getElementById('detail-switcher');
    if (switcher) {
      var btns = global.SAGARA_PROPERTIES.map(function (p) {
        var b = makeEl('button', 'filter-btn' + (p.id === prop.id ? ' is-active' : ''), p.title[lang]);
        b.type = 'button';
        b.setAttribute('aria-pressed', p.id === prop.id ? 'true' : 'false');
        b.addEventListener('click', function () {
          state.activeDetailId = p.id;
          if (global.history && global.history.replaceState) {
            global.history.replaceState(null, '', '?id=' + encodeURIComponent(p.id));
          }
          renderDetailPage();
        });
        return b;
      });
      clearAndAppend(switcher, btns);
    }

    // Update hero title dynamically
    var titleNode = document.getElementById('detail-title');
    if (titleNode) titleNode.textContent = prop.title[lang];
    var locNode = document.getElementById('detail-location');
    if (locNode) locNode.textContent = prop.locationLabel[lang] + ' · ' + prop.code + ' · ' + prop.status[lang];

    // Main Media & Thumbs
    var mainImg = document.getElementById('detail-main-img');
    if (mainImg) {
      mainImg.src = prefix + 'assets/images/' + prop.images[0];
      mainImg.alt = prop.title[lang];
    }
    var thumbsWrap = document.getElementById('detail-thumbs');
    if (thumbsWrap) {
      var thumbBtns = prop.images.map(function (file, idx) {
        var btn = makeEl('button', 'media-box ratio-4x3');
        btn.type = 'button';
        btn.setAttribute('aria-label', prop.title[lang] + ' view ' + (idx + 1));
        btn.style.padding = '0';
        btn.style.borderColor = idx === 0 ? 'var(--terracotta-500)' : 'var(--line-fine)';
        var im = document.createElement('img');
        im.src = prefix + 'assets/images/' + file;
        im.alt = prop.title[lang] + ' #' + (idx + 1);
        btn.appendChild(im);
        btn.addEventListener('click', function () {
          if (mainImg) mainImg.src = prefix + 'assets/images/' + file;
          thumbsWrap.querySelectorAll('button').forEach(function (t) {
            t.style.borderColor = 'var(--line-fine)';
          });
          btn.style.borderColor = 'var(--terracotta-500)';
        });
        return btn;
      });
      clearAndAppend(thumbsWrap, thumbBtns);
    }

    var priceEl = document.getElementById('detail-price');
    if (priceEl) priceEl.textContent = formatRupiah(prop.priceNum);
    var legalEl = document.getElementById('detail-legal');
    if (legalEl) legalEl.textContent = prop.legal[lang];
    var descEl = document.getElementById('detail-desc');
    if (descEl) descEl.textContent = prop.description[lang];

    var waDetail = document.getElementById('detail-wa-btn');
    if (waDetail) {
      var m = lang === 'en'
        ? 'Hello Sagara Properti, I would like details for ' + prop.title.en + ' (' + prop.code + ').'
        : 'Halo Sagara Properti, saya ingin informasi lengkap unit ' + prop.title.id + ' (' + prop.code + ').';
      waDetail.setAttribute('href', waUrl(m));
    }

    // Key metrics
    var kv = document.getElementById('detail-kv');
    if (kv) {
      var rows = [
        [dict.common.landLabel, prop.landArea + ' m²'],
        [dict.common.buildLabel, prop.buildArea > 0 ? prop.buildArea + ' m²' : '—'],
        [dict.common.bedLabel, prop.bedrooms > 0 ? String(prop.bedrooms) : '—'],
        [dict.common.bathLabel, prop.bathrooms > 0 ? String(prop.bathrooms) : '—'],
        [dict.common.carportLabel, prop.carport > 0 ? String(prop.carport) : '—'],
        [dict.common.floorLabel, prop.floors > 0 ? String(prop.floors) : '—']
      ];
      clearAndAppend(kv, rows.map(function (pair) {
        var box = makeEl('div');
        box.appendChild(makeEl('strong', '', pair[1]));
        box.appendChild(makeEl('span', '', pair[0]));
        return box;
      }));
    }

    // Technical specs table
    var specBody = document.getElementById('detail-spec-rows');
    if (specBody) {
      var specRows = [
        [dict.detail.labelStructure, prop.specs.structure[lang]],
        [dict.detail.labelFacade, prop.specs.facade[lang]],
        [dict.detail.labelFloor, prop.specs.floor[lang]],
        [dict.detail.labelWindow, prop.specs.window[lang]],
        [dict.detail.labelPower, prop.specs.power[lang]],
        [dict.detail.labelWater, prop.specs.water[lang]]
      ];
      clearAndAppend(specBody, specRows.map(function (pair) {
        var tr = document.createElement('tr');
        var th = makeEl('th', '', pair[0]);
        var td = makeEl('td', '', pair[1]);
        tr.appendChild(th);
        tr.appendChild(td);
        return tr;
      }));
    }
  }

  /* ---------- Testimonial Slider ---------- */
  function renderTestimonials() {
    var track = document.getElementById('testimonial-track');
    var dots = document.getElementById('testimonial-dots');
    if (!track || !dots) return;

    var items = getDict(state.lang).testimonials || [];
    if (state.slideIndex >= items.length) state.slideIndex = 0;

    clearAndAppend(track, items.map(function (t) {
      var item = makeEl('div', 'slide-item');
      item.appendChild(makeEl('blockquote', 'slide-quote', t.quote));
      var auth = makeEl('div', 'slide-author');
      auth.appendChild(makeEl('strong', '', t.name));
      auth.appendChild(makeEl('span', '', t.role));
      item.appendChild(auth);
      return item;
    }));

    clearAndAppend(dots, items.map(function (_, i) {
      var d = makeEl('button', 'slider-dot' + (i === state.slideIndex ? ' is-active' : ''));
      d.type = 'button';
      d.setAttribute('aria-label', (state.lang === 'en' ? 'Testimonial ' : 'Testimoni ') + (i + 1));
      d.addEventListener('click', function () {
        state.slideIndex = i;
        updateSliderPosition();
      });
      return d;
    }));

    updateSliderPosition();
  }

  function updateSliderPosition() {
    var track = document.getElementById('testimonial-track');
    if (track) track.style.transform = 'translateX(-' + (state.slideIndex * 100) + '%)';
    document.querySelectorAll('#testimonial-dots .slider-dot').forEach(function (dot, i) {
      dot.classList.toggle('is-active', i === state.slideIndex);
    });
  }

  /* ---------- FAQ Accordion ---------- */
  function renderFaq() {
    var wrap = document.getElementById('faq-list');
    if (!wrap) return;
    var items = getDict(state.lang).faqs || [];

    clearAndAppend(wrap, items.map(function (f, i) {
      var item = makeEl('div', 'accordion-item');
      var btn = makeEl('button', 'accordion-trigger');
      btn.type = 'button';
      btn.setAttribute('aria-expanded', i === 0 ? 'true' : 'false');
      btn.setAttribute('aria-controls', 'faq-panel-' + i);
      btn.appendChild(makeEl('span', '', f.q));
      btn.appendChild(makeEl('span', 'accordion-plus', '+'));

      var panel = makeEl('div', 'accordion-panel', f.a);
      panel.id = 'faq-panel-' + i;
      if (i !== 0) panel.hidden = true;

      btn.addEventListener('click', function () {
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        panel.hidden = expanded;
      });

      item.appendChild(btn);
      item.appendChild(panel);
      return item;
    }));
  }

  /* ---------- Gallery & Lightbox ---------- */
  function renderGallery() {
    var grid = document.getElementById('gallery-grid');
    if (!grid || !global.SAGARA_GALLERY) return;

    var lang = state.lang;
    var prefix = getAssetPrefix();
    state.visibleGallery = global.SAGARA_GALLERY.filter(function (g) {
      return state.galleryFilter === 'all' || g.cat === state.galleryFilter;
    });

    clearAndAppend(grid, state.visibleGallery.map(function (item, idx) {
      var btn = makeEl('button', 'gallery-tile');
      btn.type = 'button';
      var media = makeEl('div', 'media-box ratio-4x3' + (item.file.endsWith('.svg') ? ' media-box--contain' : ''));
      var img = document.createElement('img');
      img.src = prefix + 'assets/images/' + item.file;
      img.alt = item.title[lang] + ' — ' + item.caption[lang];
      img.loading = 'lazy';
      img.width = 640;
      img.height = 480;
      media.appendChild(img);
      btn.appendChild(media);

      var meta = makeEl('div', 'gallery-tile__meta');
      meta.appendChild(makeEl('div', 'gallery-tile__title', item.title[lang]));
      var line = makeEl('div', 'meta-line');
      line.appendChild(makeEl('span', 'mono-num', item.coord));
      meta.appendChild(line);
      btn.appendChild(meta);

      btn.addEventListener('click', function () {
        openLightbox(idx);
      });
      return btn;
    }));
  }

  function openLightbox(index) {
    var lb = document.getElementById('lightbox');
    if (!lb || state.visibleGallery.length === 0) return;
    state.lightboxIndex = (index + state.visibleGallery.length) % state.visibleGallery.length;
    updateLightbox();
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    var closeBtn = lb.querySelector('[data-lb-close]');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    var lb = document.getElementById('lightbox');
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    document.body.style.overflow = '';
  }

  function updateLightbox() {
    var item = state.visibleGallery[state.lightboxIndex];
    if (!item) return;
    var prefix = getAssetPrefix();
    var lang = state.lang;
    var img = document.getElementById('lb-img');
    var title = document.getElementById('lb-title');
    var desc = document.getElementById('lb-desc');
    var counter = document.getElementById('lb-counter');

    if (img) {
      img.src = prefix + 'assets/images/' + item.file;
      img.alt = item.title[lang];
    }
    if (title) title.textContent = item.title[lang];
    if (desc) desc.textContent = item.caption[lang];
    if (counter) counter.textContent = (state.lightboxIndex + 1) + ' / ' + state.visibleGallery.length + ' · ' + item.coord;
  }

  /* ---------- Unit Comparison Table ---------- */
  function renderUnitComparison() {
    var tbody = document.getElementById('unit-comp-body');
    if (!tbody) return;
    var dict = getDict(state.lang).unit;
    var lang = state.lang;

    var rows = [
      [dict.rLand, '240 m²', '112 m²', '92 m² Semi-Gross'],
      [dict.rBuild, '218 m²', '148 m²', '92 m²'],
      [dict.rBed, '4', '3', '2'],
      [dict.rBath, '3', '3', '2'],
      [dict.rCeiling, '6.2 m (void)', '3.4 m', '3.2 m'],
      [dict.rOutdoor, lang === 'en' ? 'Private basalt pool 6x3 m' : 'Kolam basalt privat 6x3 m', lang === 'en' ? 'Inner garden court' : 'Taman dalam (courtyard)', lang === 'en' ? '1.8m louver loggia' : 'Loggia kisi 1,8 m'],
      [dict.rPrice, formatCompactRupiah(4850000000, lang), formatCompactRupiah(2790000000, lang), formatCompactRupiah(3250000000, lang)]
    ];

    clearAndAppend(tbody, rows.map(function (r) {
      var tr = document.createElement('tr');
      tr.appendChild(makeEl('th', '', r[0]));
      tr.appendChild(makeEl('td', 'num', r[1]));
      tr.appendChild(makeEl('td', 'num', r[2]));
      tr.appendChild(makeEl('td', 'num', r[3]));
      return tr;
    }));
  }

  /* ---------- KPR Calculator ---------- */
  function updateCalculator() {
    var priceInput = document.getElementById('calc-price');
    var dpInput = document.getElementById('calc-dp');
    var tenorInput = document.getElementById('calc-tenor');
    var rateInput = document.getElementById('calc-rate');
    if (!priceInput || !dpInput || !tenorInput || !rateInput) return;

    var res = calculateMortgage(priceInput.value, dpInput.value, tenorInput.value, rateInput.value);

    var setText = function (id, txt) {
      var el = document.getElementById(id);
      if (el) el.textContent = txt;
    };

    setText('calc-dp-val', dpInput.value + '%');
    setText('calc-tenor-val', tenorInput.value + (state.lang === 'en' ? ' yrs' : ' thn'));
    setText('calc-rate-val', Number(rateInput.value).toFixed(1) + '%');
    setText('res-monthly', formatRupiah(res.monthly));
    setText('res-dp', formatRupiah(res.downPayment));
    setText('res-loan', formatRupiah(res.loan));
    setText('res-interest', formatRupiah(res.totalInterest));
    setText('res-total', formatRupiah(res.totalPayment));
  }

  /* ---------- Interactive Tabs ---------- */
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (group) {
      var buttons = group.querySelectorAll('[role="tab"]');
      var panels = group.querySelectorAll('[role="tabpanel"]');

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var targetId = btn.getAttribute('aria-controls');
          buttons.forEach(function (b) { b.setAttribute('aria-selected', 'false'); });
          panels.forEach(function (p) { p.hidden = true; });
          btn.setAttribute('aria-selected', 'true');
          var target = document.getElementById(targetId);
          if (target) target.hidden = false;
        });
      });
    });
  }

  /* ---------- Consultation Form Validation (Frontend Demo Only) ---------- */
  function initDemoForm() {
    var form = document.getElementById('visit-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var dict = getDict(state.lang).lokasi;

      var name = (form.querySelector('#f-name').value || '').trim();
      var phone = (form.querySelector('#f-phone').value || '').trim();
      var email = (form.querySelector('#f-email').value || '').trim();
      var unit = (form.querySelector('#f-unit').value || '').trim();
      var day = (form.querySelector('#f-day').value || '').trim();
      var msg = (form.querySelector('#f-msg').value || '').trim();

      var digits = phone.replace(/\D/g, '');
      var validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      var setErr = function (id, txt) {
        var el = document.getElementById(id);
        if (el) el.textContent = txt;
      };

      setErr('err-name', name.length < 3 ? dict.errName : '');
      setErr('err-phone', digits.length < 9 ? dict.errPhone : '');
      setErr('err-email', !validEmail ? dict.errEmail : '');
      setErr('err-msg', msg.length < 5 ? dict.errMsg : '');

      var out = document.getElementById('form-output');
      if (name.length < 3 || digits.length < 9 || !validEmail || msg.length < 5) {
        if (out) out.hidden = true;
        return;
      }

      if (out) {
        out.hidden = false;
        var summary = document.getElementById('form-summary-text');
        if (summary) {
          summary.textContent = name + ' · ' + phone + ' · ' + email + ' · ' + unit + ' · ' + day + ' — "' + msg + '"';
        }
        var waLink = document.getElementById('form-wa-handoff');
        if (waLink) {
          var payload = (state.lang === 'en'
            ? 'Hello Sagara Properti, I requested a site visit (demo form):\n'
            : 'Halo Sagara Properti, berikut ringkasan jadwal kunjungan saya (demo):\n') +
            'Nama: ' + name + '\nKontak: ' + phone + ' / ' + email + '\nUnit: ' + unit + '\nHari: ' + day + '\nPesan: ' + msg;
          waLink.setAttribute('href', waUrl(payload));
        }
        out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  /* ---------- Story Rail & Scroll Reveal ---------- */
  function initScrollEnhancements() {
    var header = document.querySelector('.site-header');
    var topBtn = document.querySelector('.fab-top');

    var onScroll = function () {
      var y = window.scrollY || 0;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (topBtn) {
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Progressive Reveal
    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && reveals.length > 0) {
      document.documentElement.classList.add('js-ready');
      var revObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
      reveals.forEach(function (el) { revObs.observe(el); });
    }

    // Chapter Rail active spy
    var railLinks = document.querySelectorAll('.story-rail a[href^="#"]');
    if (railLinks.length > 0 && 'IntersectionObserver' in window) {
      var sections = Array.from(railLinks).map(function (a) {
        return document.querySelector(a.getAttribute('href'));
      }).filter(Boolean);

      var railObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            railLinks.forEach(function (l) {
              l.classList.toggle('is-active', l.getAttribute('href') === '#' + entry.target.id);
            });
          }
        });
      }, { rootMargin: '-35% 0px -55% 0px' });
      sections.forEach(function (s) { railObs.observe(s); });
    }
  }

  /* ---------- Boot Sequence ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    // Parse query ?id= for detail page
    try {
      var params = new URLSearchParams(window.location.search);
      var qId = params.get('id');
      if (qId && global.SAGARA_PROPERTIES && global.SAGARA_PROPERTIES.some(function (p) { return p.id === qId; })) {
        state.activeDetailId = qId;
      }
    } catch (e) { /* ignore */ }

    // Language toggle buttons
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-lang-btn'));
      });
    });

    // Mobile drawer
    var drawer = document.getElementById('mobile-drawer');
    var openBtn = document.querySelector('[data-drawer-open]');
    var closeBtns = document.querySelectorAll('[data-drawer-close]');
    if (drawer && openBtn) {
      var setDrawer = function (open) {
        drawer.classList.toggle('is-open', open);
        drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
        openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.style.overflow = open ? 'hidden' : '';
      };
      openBtn.addEventListener('click', function () { setDrawer(true); });
      closeBtns.forEach(function (c) {
        c.addEventListener('click', function () { setDrawer(false); });
      });
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape' && drawer.classList.contains('is-open')) setDrawer(false);
      });
    }

    // Catalog filter buttons & dropdowns
    document.querySelectorAll('[data-cat-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.catalogCategory = btn.getAttribute('data-cat-filter');
        document.querySelectorAll('[data-cat-filter]').forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        renderCatalog();
      });
    });

    var locSel = document.getElementById('filter-location');
    if (locSel) {
      locSel.addEventListener('change', function () {
        state.catalogLocation = locSel.value;
        renderCatalog();
      });
    }
    var sortSel = document.getElementById('filter-sort');
    if (sortSel) {
      sortSel.addEventListener('change', function () {
        state.catalogSort = sortSel.value;
        renderCatalog();
      });
    }

    // Gallery filters & Lightbox controls
    document.querySelectorAll('[data-gal-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.galleryFilter = btn.getAttribute('data-gal-filter');
        document.querySelectorAll('[data-gal-filter]').forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        renderGallery();
      });
    });

    var lb = document.getElementById('lightbox');
    if (lb) {
      lb.querySelector('[data-lb-close]').addEventListener('click', closeLightbox);
      lb.querySelector('[data-lb-prev]').addEventListener('click', function () {
        openLightbox(state.lightboxIndex - 1);
      });
      lb.querySelector('[data-lb-next]').addEventListener('click', function () {
        openLightbox(state.lightboxIndex + 1);
      });
      lb.addEventListener('click', function (ev) {
        if (ev.target === lb) closeLightbox();
      });
      document.addEventListener('keydown', function (ev) {
        if (lb.hidden) return;
        if (ev.key === 'Escape') closeLightbox();
        if (ev.key === 'ArrowLeft') openLightbox(state.lightboxIndex - 1);
        if (ev.key === 'ArrowRight') openLightbox(state.lightboxIndex + 1);
      });
    }

    // Slider arrows
    var prevSlide = document.getElementById('slide-prev');
    var nextSlide = document.getElementById('slide-next');
    if (prevSlide && nextSlide) {
      prevSlide.addEventListener('click', function () {
        var len = (getDict(state.lang).testimonials || []).length || 1;
        state.slideIndex = (state.slideIndex - 1 + len) % len;
        updateSliderPosition();
      });
      nextSlide.addEventListener('click', function () {
        var len = (getDict(state.lang).testimonials || []).length || 1;
        state.slideIndex = (state.slideIndex + 1) % len;
        updateSliderPosition();
      });
    }

    // KPR Simulator listeners
    ['calc-price', 'calc-dp', 'calc-tenor', 'calc-rate'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('input', updateCalculator);
    });

    initTabs();
    initDemoForm();
    initScrollEnhancements();
    applyLanguage(getSavedLang());
  });
})(typeof window !== 'undefined' ? window : globalThis);
