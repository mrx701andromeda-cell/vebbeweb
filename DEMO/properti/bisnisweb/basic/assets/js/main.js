/* ==========================================================================
   TITIK HUNI — D043 Properti (Business Web Basic)
   Classic Browser Controller (Zero dependencies, file:// & http:// safe)
   ========================================================================== */

(function () {
  'use strict';

  var CFG = window.TITIK_CONFIG;
  var PROPS = window.TITIK_PROPERTIES || [];
  var PROJECTS = window.TITIK_PROJECTS || [];
  var UNITS = window.TITIK_UNITS || [];
  var DICT = window.TITIK_TRANSLATIONS || {};

  var state = {
    lang: getInitialLang(),
    filterType: 'all',
    filterLocation: 'all',
    activePropertyId: null,
    activeUnitId: UNITS[0] ? UNITS[0].id : 'tipe-120',
  };

  function getInitialLang() {
    try {
      var saved = window.localStorage.getItem(CFG.storageKey);
      if (saved === 'id' || saved === 'en') return saved;
    } catch (e) {
      /* ignore storage access restrictions */
    }
    return 'id';
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(CFG.storageKey, lang);
    } catch (e) {
      /* ignore */
    }
  }

  function t(key) {
    var pack = DICT[state.lang] || DICT.id || {};
    if (Object.prototype.hasOwnProperty.call(pack, key)) return pack[key];
    var fallback = DICT.id || {};
    return Object.prototype.hasOwnProperty.call(fallback, key) ? fallback[key] : key;
  }

  function getAssetPrefix() {
    return document.body.getAttribute('data-root-prefix') || '';
  }

  function resolveAsset(relPath) {
    return getAssetPrefix() + relPath;
  }

  function resolvePage(pagePath) {
    var prefix = getAssetPrefix();
    if (prefix === '../') {
      return pagePath.indexOf('pages/') === 0 ? pagePath.replace('pages/', '') : '../' + pagePath;
    }
    return pagePath;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------------
     Meta & Static Translation Binding
     ------------------------------------------------------------------------ */
  function applyStaticTranslations() {
    document.documentElement.setAttribute('lang', state.lang);

    var pageKey = document.body.getAttribute('data-page') || 'index';
    var metaTitleKey = 'meta.' + pageKey + '.title';
    var metaDescKey = 'meta.' + pageKey + '.desc';
    if (DICT[state.lang] && DICT[state.lang][metaTitleKey]) {
      document.title = t(metaTitleKey);
    }
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && DICT[state.lang] && DICT[state.lang][metaDescKey]) {
      metaDesc.setAttribute('content', t(metaDescKey));
    }

    var textNodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      var key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    }

    var phNodes = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < phNodes.length; j++) {
      var phEl = phNodes[j];
      var phKey = phEl.getAttribute('data-i18n-placeholder');
      if (phKey) phEl.setAttribute('placeholder', t(phKey));
    }

    var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
    for (var k = 0; k < ariaNodes.length; k++) {
      var ariaEl = ariaNodes[k];
      var ariaKey = ariaEl.getAttribute('data-i18n-aria');
      if (ariaKey) ariaEl.setAttribute('aria-label', t(ariaKey));
    }

    var langBtns = document.querySelectorAll('.lang-btn[data-lang]');
    for (var b = 0; b < langBtns.length; b++) {
      var btn = langBtns[b];
      var isActive = btn.getAttribute('data-lang') === state.lang;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }
  }

  /* ------------------------------------------------------------------------
     Listing Card HTML Builder
     ------------------------------------------------------------------------ */
  function buildListingCard(p) {
    var lang = state.lang;
    var price = lang === 'en' ? p.priceEn : p.priceId;
    var detailUrl = resolvePage('pages/detail-properti.html') + '?property=' + encodeURIComponent(p.id);
    var specs = [];
    if (p.landArea > 0) specs.push((lang === 'en' ? 'Land ' : 'LT ') + p.landArea + ' m²');
    if (p.buildingArea > 0) specs.push((lang === 'en' ? 'Built ' : 'LB ') + p.buildingArea + ' m²');
    if (p.bedrooms > 0) specs.push(p.bedrooms + (lang === 'en' ? ' Bed' : ' KT'));

    return (
      '<article class="listing-card">' +
      '  <a class="listing-card__media media-frame media-frame--4x3" href="' + detailUrl + '">' +
      '    <img src="' + resolveAsset(p.images[0]) + '" alt="' + escapeHtml(p.alt[lang]) + '" loading="lazy" />' +
      '  </a>' +
      '  <div class="listing-card__meta-row">' +
      '    <span>' + escapeHtml(p.typeLabel[lang]) + ' · ' + escapeHtml(p.code) + '</span>' +
      '    <span class="listing-card__status">' + escapeHtml(p.status[lang]) + '</span>' +
      '  </div>' +
      '  <h3 class="listing-card__title"><a href="' + detailUrl + '">' + escapeHtml(p.title[lang]) + '</a></h3>' +
      '  <p class="listing-card__location">' + escapeHtml(p.location[lang]) + '</p>' +
      '  <div class="listing-card__specs">' +
      specs.map(function (s) { return '<span>' + escapeHtml(s) + '</span>'; }).join('') +
      '  </div>' +
      '  <div class="listing-card__footer">' +
      '    <span class="price-figure">' + escapeHtml(price) + '</span>' +
      '    <a class="link-arrow" href="' + detailUrl + '">' + escapeHtml(t('common.viewDetail')) + ' →</a>' +
      '  </div>' +
      '</article>'
    );
  }

  /* ------------------------------------------------------------------------
     Page Renderers
     ------------------------------------------------------------------------ */
  function renderHomeFeatured() {
    var grid = document.getElementById('featured-listings-grid');
    if (!grid) return;
    var featured = PROPS.filter(function (p) { return p.featured; }).slice(0, 3);
    grid.innerHTML = featured.map(buildListingCard).join('');
  }

  function renderCatalog() {
    var grid = document.getElementById('catalog-grid');
    if (!grid) return;

    var filtered = PROPS.filter(function (p) {
      var typeOk = state.filterType === 'all' || p.type === state.filterType;
      var locOk = state.filterLocation === 'all' || p.locationKey === state.filterLocation;
      return typeOk && locOk;
    });

    var countEl = document.getElementById('catalog-count');
    if (countEl) {
      var unitWord = t('katalog.showingSuffix');
      if (state.lang === 'en' && filtered.length === 1) {
        unitWord = 'property';
      }
      countEl.textContent = t('katalog.showingPrefix') + ' ' + filtered.length + ' ' + unitWord;
    }

    var typeBtns = document.querySelectorAll('.filter-btn[data-filter-type]');
    for (var i = 0; i < typeBtns.length; i++) {
      var isPressed = typeBtns[i].getAttribute('data-filter-type') === state.filterType;
      typeBtns[i].setAttribute('aria-pressed', isPressed ? 'true' : 'false');
    }

    var locSelect = document.getElementById('filter-location');
    if (locSelect && locSelect.value !== state.filterLocation) {
      locSelect.value = state.filterLocation;
    }

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="empty-state">' +
        '  <h3>' + escapeHtml(t('katalog.emptyTitle')) + '</h3>' +
        '  <p style="margin:0.75rem auto 1.5rem;max-width:46ch;">' + escapeHtml(t('katalog.emptyDesc')) + '</p>' +
        '  <button type="button" class="btn btn--outline" id="catalog-reset-btn">' + escapeHtml(t('katalog.resetBtn')) + '</button>' +
        '</div>';
      var resetBtn = document.getElementById('catalog-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          state.filterType = 'all';
          state.filterLocation = 'all';
          renderCatalog();
        });
      }
      return;
    }

    grid.innerHTML = filtered.map(buildListingCard).join('');
  }

  function renderDetail() {
    var root = document.getElementById('detail-page-root');
    if (!root || PROPS.length === 0) return;

    if (!state.activePropertyId) {
      var params = new URLSearchParams(window.location.search);
      var reqId = params.get('property');
      var matched = PROPS.find(function (item) { return item.id === reqId; });
      state.activePropertyId = matched ? matched.id : PROPS[0].id;
    }

    var prop = PROPS.find(function (item) { return item.id === state.activePropertyId; }) || PROPS[0];
    var lang = state.lang;

    var switcherEl = document.getElementById('property-switcher');
    if (switcherEl) {
      switcherEl.innerHTML = PROPS.map(function (p) {
        var active = p.id === prop.id;
        return (
          '<button type="button" data-prop-id="' + p.id + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
          escapeHtml(p.code + ' · ' + p.title[lang]) +
          '</button>'
        );
      }).join('');
      var swBtns = switcherEl.querySelectorAll('button[data-prop-id]');
      for (var s = 0; s < swBtns.length; s++) {
        swBtns[s].addEventListener('click', function (ev) {
          var nextId = ev.currentTarget.getAttribute('data-prop-id');
          state.activePropertyId = nextId;
          try {
            var nextUrl = new URL(window.location.href);
            nextUrl.searchParams.set('property', nextId);
            window.history.replaceState({}, '', nextUrl.toString());
          } catch (err) {
            /* ignore history errors under strict file:// */
          }
          clearInquiryFeedback();
          renderDetail();
        });
      }
    }

    var elTitle = document.getElementById('detail-title');
    var elLead = document.getElementById('detail-lead');
    var elBreadcrumb = document.getElementById('detail-breadcrumb-current');
    var elPrice = document.getElementById('detail-price');
    var elStatus = document.getElementById('detail-status');
    var elMainImg = document.getElementById('detail-img-main');
    var elThumb1 = document.getElementById('detail-img-sub1');
    var elThumb2 = document.getElementById('detail-img-sub2');
    var elDesc = document.getElementById('detail-description');
    var elLedger = document.getElementById('detail-spec-ledger');
    var elFeatures = document.getElementById('detail-feature-list');
    var elSelectedProp = document.getElementById('inquiry-property-name');
    var elOther = document.getElementById('detail-other-grid');

    if (elTitle) elTitle.textContent = prop.title[lang];
    if (elLead) elLead.textContent = prop.location[lang] + ' · ' + prop.typeLabel[lang] + ' · ' + prop.code;
    if (elBreadcrumb) elBreadcrumb.textContent = prop.title[lang];
    if (elPrice) elPrice.textContent = lang === 'en' ? prop.priceEn : prop.priceId;
    if (elStatus) elStatus.textContent = prop.status[lang] + ' · ' + prop.certificate[lang];
    if (elDesc) elDesc.textContent = prop.description[lang];
    if (elSelectedProp) elSelectedProp.value = prop.title[lang] + ' (' + prop.code + ')';

    if (elMainImg) {
      elMainImg.setAttribute('src', resolveAsset(prop.images[0]));
      elMainImg.setAttribute('alt', prop.alt[lang]);
    }
    if (elThumb1) {
      elThumb1.setAttribute('src', resolveAsset(prop.images[1] || prop.images[0]));
      elThumb1.setAttribute('alt', prop.title[lang] + ' — ' + (lang === 'en' ? 'Interior view' : 'Tampak interior'));
    }
    if (elThumb2) {
      elThumb2.setAttribute('src', resolveAsset(prop.images[2] || prop.images[0]));
      elThumb2.setAttribute('alt', prop.title[lang] + ' — ' + (lang === 'en' ? 'Architectural detail' : 'Detail arsitektur'));
    }

    if (elLedger) {
      var rows = [
        [t('common.landArea'), prop.landArea > 0 ? prop.landArea + ' m²' : '—'],
        [t('common.buildingArea'), prop.buildingArea > 0 ? prop.buildingArea + ' m²' : (lang === 'en' ? 'Plot Only' : 'Kavling')],
        [t('common.bedrooms'), prop.bedrooms > 0 ? String(prop.bedrooms) : '—'],
        [t('common.bathrooms'), prop.bathrooms > 0 ? String(prop.bathrooms) : '—'],
        [t('common.carport'), prop.carport > 0 ? prop.carport + (lang === 'en' ? ' Cars' : ' Mobil') : '—'],
        [t('common.floors'), prop.floors > 0 ? String(prop.floors) : '—'],
        [t('common.orientation'), prop.orientation[lang]],
        [t('common.handover'), prop.handover[lang]],
      ];
      elLedger.innerHTML = rows
        .map(function (r) {
          return (
            '<div class="spec-ledger__row">' +
            '  <span class="spec-ledger__label">' + escapeHtml(r[0]) + '</span>' +
            '  <span class="spec-ledger__val">' + escapeHtml(r[1]) + '</span>' +
            '</div>'
          );
        })
        .join('');
    }

    if (elFeatures) {
      elFeatures.innerHTML = prop.specsList[lang]
        .map(function (item) { return '<li>' + escapeHtml(item) + '</li>'; })
        .join('');
    }

    var directWa = document.getElementById('detail-direct-wa');
    if (directWa) {
      var greeting =
        lang === 'en'
          ? 'Hello Titik Huni, I would like to inquire about ' + prop.title.en + ' (' + prop.code + ').'
          : 'Halo Titik Huni, saya ingin berkonsultasi mengenai ' + prop.title.id + ' (' + prop.code + ').';
      directWa.setAttribute('href', 'https://wa.me/' + CFG.whatsappNumber + '?text=' + encodeURIComponent(greeting));
    }

    if (elOther) {
      var others = PROPS.filter(function (item) { return item.id !== prop.id; }).slice(0, 3);
      elOther.innerHTML = others.map(buildListingCard).join('');
    }
  }

  function renderProjects() {
    var bandsEl = document.getElementById('projects-bands');
    var progressEl = document.getElementById('projects-progress');
    if (!bandsEl && !progressEl) return;
    var lang = state.lang;

    if (bandsEl) {
      bandsEl.innerHTML = PROJECTS.map(function (proj, idx) {
        var rev = idx % 2 === 1 ? ' band-split--reverse' : '';
        return (
          '<article class="band-split' + rev + '">' +
          '  <div class="band-split__media">' +
          '    <div class="media-frame media-frame--16x10">' +
          '      <img src="' + resolveAsset(proj.image) + '" alt="' + escapeHtml(proj.alt[lang]) + '" loading="lazy" />' +
          '    </div>' +
          '    <div class="media-caption"><span>' + escapeHtml(proj.name) + '</span><span>' + escapeHtml(proj.location[lang]) + '</span></div>' +
          '  </div>' +
          '  <div class="band-split__body">' +
          '    <span class="manifesto-num" style="font-size:2.4rem;">' + escapeHtml(proj.index) + '</span>' +
          '    <span class="eyebrow">' + escapeHtml(proj.location[lang]) + '</span>' +
          '    <h2>' + escapeHtml(proj.name) + '</h2>' +
          '    <p style="margin-top:1rem;">' + escapeHtml(proj.desc[lang]) + '</p>' +
          '    <div class="spec-ledger" style="margin-bottom:0;">' +
          '      <div class="spec-ledger__row"><span class="spec-ledger__label">' + escapeHtml(lang === 'en' ? 'Scale' : 'Skala Kawasan') + '</span><span class="spec-ledger__val">' + escapeHtml(proj.scale[lang]) + '</span></div>' +
          '      <div class="spec-ledger__row"><span class="spec-ledger__label">' + escapeHtml(lang === 'en' ? 'Target Schedule' : 'Target Jadwal') + '</span><span class="spec-ledger__val">' + escapeHtml(proj.target[lang]) + '</span></div>' +
          '    </div>' +
          '  </div>' +
          '</article>'
        );
      }).join('');
    }

    if (progressEl) {
      progressEl.innerHTML = PROJECTS.map(function (proj) {
        return (
          '<div class="progress-row">' +
          '  <div>' +
          '    <h3 style="margin-bottom:0.25rem;">' + escapeHtml(proj.name) + '</h3>' +
          '    <p style="font-size:0.88rem;margin:0;">' + escapeHtml(proj.phase[lang]) + '</p>' +
          '  </div>' +
          '  <div class="progress-bar" role="progressbar" aria-valuenow="' + proj.progress + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + escapeHtml(proj.name) + '">' +
          '    <div class="progress-bar__fill" style="width:' + proj.progress + '%;"></div>' +
          '  </div>' +
          '  <div class="progress-pct">' + proj.progress + '%</div>' +
          '</div>'
        );
      }).join('');
    }
  }

  /* Architectural Inline SVG Floorplan Generator */
  function buildFloorplanSvg(unit) {
    var r = unit.rooms[state.lang] || unit.rooms.id;
    var f = '#1D2E26';
    var copper = '#9A6A4B';
    var fillSoft = '#EAE6DC';
    var fillGarden = '#E1E8E2';
    var textCol = '#1C231F';

    if (unit.id === 'suite-92') {
      return (
        '<svg class="floorplan-svg" viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escapeHtml(unit.label) + ' floorplan">' +
        '  <rect x="24" y="24" width="592" height="312" fill="#FAF9F6" stroke="' + f + '" stroke-width="2"/>' +
        '  <rect x="24" y="24" width="592" height="62" fill="' + fillGarden + '" stroke="' + f + '" stroke-width="1.2"/>' +
        '  <text x="320" y="60" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="13" fill="' + f + '" letter-spacing="1.2">' + escapeHtml(r.r5) + '</text>' +
        '  <rect x="24" y="86" width="210" height="250" fill="#FAF9F6" stroke="' + f + '" stroke-width="1.5"/>' +
        '  <text x="129" y="205" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="14" font-weight="500" fill="' + textCol + '">' + escapeHtml(r.r7) + '</text>' +
        '  <rect x="24" y="264" width="110" height="72" fill="' + fillSoft + '" stroke="' + f + '" stroke-width="1.2"/>' +
        '  <text x="79" y="305" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="' + textCol + '">' + escapeHtml(r.r9) + '</text>' +
        '  <rect x="234" y="86" width="206" height="162" fill="#FAF9F6" stroke="' + f + '" stroke-width="1.5"/>' +
        '  <text x="337" y="160" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="14" font-weight="500" fill="' + textCol + '">' + escapeHtml(r.r2) + '</text>' +
        '  <text x="337" y="180" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="12" fill="' + copper + '">&amp; ' + escapeHtml(r.r3) + '</text>' +
        '  <rect x="234" y="248" width="206" height="88" fill="' + fillSoft + '" stroke="' + f + '" stroke-width="1.2"/>' +
        '  <text x="337" y="297" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="12" fill="' + textCol + '">' + escapeHtml(r.r1) + '</text>' +
        '  <rect x="440" y="86" width="176" height="162" fill="#FAF9F6" stroke="' + f + '" stroke-width="1.5"/>' +
        '  <text x="528" y="172" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="14" font-weight="500" fill="' + textCol + '">' + escapeHtml(r.r8) + '</text>' +
        '  <rect x="440" y="248" width="90" height="88" fill="' + fillSoft + '" stroke="' + f + '" stroke-width="1.2"/>' +
        '  <text x="485" y="297" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="' + textCol + '">' + escapeHtml(r.r6) + '</text>' +
        '  <rect x="530" y="248" width="86" height="88" fill="' + fillSoft + '" stroke="' + f + '" stroke-width="1.2"/>' +
        '  <text x="573" y="297" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="' + textCol + '">' + escapeHtml(r.r4) + '</text>' +
        '  <line x1="24" y1="86" x2="616" y2="86" stroke="' + copper + '" stroke-width="3" stroke-dasharray="14 6"/>' +
        '</svg>'
      );
    }

    var lblFloor1 = state.lang === 'en' ? 'GROUND FLOOR' : 'LANTAI DASAR';
    var lblFloor2 = state.lang === 'en' ? 'UPPER FLOOR' : 'LANTAI ATAS';

    return (
      '<svg class="floorplan-svg" viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + escapeHtml(unit.label) + ' floorplan">' +
      '  <text x="166" y="24" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" letter-spacing="1.6" fill="' + copper + '">' + lblFloor1 + '</text>' +
      '  <rect x="26" y="38" width="280" height="296" fill="#FAF9F6" stroke="' + f + '" stroke-width="2"/>' +
      '  <rect x="26" y="38" width="280" height="68" fill="' + fillGarden + '" stroke="' + f + '" stroke-width="1.2"/>' +
      '  <text x="166" y="76" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="12" fill="' + f + '">' + escapeHtml(r.r5) + '</text>' +
      '  <rect x="26" y="106" width="166" height="128" fill="#FAF9F6" stroke="' + f + '" stroke-width="1.5"/>' +
      '  <text x="109" y="166" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="13" font-weight="500" fill="' + textCol + '">' + escapeHtml(r.r2) + '</text>' +
      '  <text x="109" y="186" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="' + copper + '">' + escapeHtml(r.r3) + '</text>' +
      '  <rect x="192" y="106" width="114" height="72" fill="' + fillSoft + '" stroke="' + f + '" stroke-width="1.2"/>' +
      '  <text x="249" y="146" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="' + textCol + '">' + escapeHtml(r.r4) + '</text>' +
      '  <rect x="192" y="178" width="114" height="56" fill="' + fillSoft + '" stroke="' + f + '" stroke-width="1.2"/>' +
      '  <text x="249" y="210" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" fill="' + textCol + '">' + escapeHtml(r.r6) + '</text>' +
      '  <rect x="26" y="234" width="280" height="100" fill="#ECEAE3" stroke="' + f + '" stroke-width="1.5"/>' +
      '  <text x="166" y="288" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="12" fill="' + textCol + '">' + escapeHtml(r.r1) + '</text>' +
      '  <line x1="26" y1="106" x2="192" y2="106" stroke="' + copper + '" stroke-width="3" stroke-dasharray="10 5"/>' +

      '  <text x="474" y="24" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" letter-spacing="1.6" fill="' + copper + '">' + lblFloor2 + '</text>' +
      '  <rect x="334" y="38" width="280" height="296" fill="#FAF9F6" stroke="' + f + '" stroke-width="2"/>' +
      '  <rect x="334" y="38" width="280" height="128" fill="#FAF9F6" stroke="' + f + '" stroke-width="1.5"/>' +
      '  <text x="474" y="106" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="14" font-weight="500" fill="' + textCol + '">' + escapeHtml(r.r7) + '</text>' +
      '  <rect x="334" y="166" width="140" height="168" fill="#FAF9F6" stroke="' + f + '" stroke-width="1.5"/>' +
      '  <text x="404" y="254" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="13" fill="' + textCol + '">' + escapeHtml(r.r8) + '</text>' +
      '  <rect x="474" y="166" width="140" height="168" fill="#FAF9F6" stroke="' + f + '" stroke-width="1.5"/>' +
      '  <text x="544" y="254" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="13" fill="' + textCol + '">' + escapeHtml(r.r9) + '</text>' +
      '  <line x1="334" y1="38" x2="614" y2="38" stroke="' + copper + '" stroke-width="3" stroke-dasharray="10 5"/>' +
      '  <rect x="444" y="150" width="60" height="32" fill="' + fillSoft + '" stroke="' + f + '" stroke-width="1"/>' +
      '  <text x="474" y="170" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="9" fill="' + f + '">HALL</text>' +
      '</svg>'
    );
  }

  function renderUnits() {
    var tabsEl = document.getElementById('unit-tabs');
    var stageEl = document.getElementById('unit-stage');
    var tbodyEl = document.getElementById('unit-compare-body');
    if (!tabsEl && !stageEl && !tbodyEl) return;

    var lang = state.lang;
    var activeUnit = UNITS.find(function (u) { return u.id === state.activeUnitId; }) || UNITS[0];

    if (tabsEl) {
      tabsEl.innerHTML = UNITS.map(function (u) {
        var selected = u.id === activeUnit.id;
        return (
          '<button type="button" class="unit-tab" role="tab" data-unit-id="' + u.id + '" aria-selected="' + (selected ? 'true' : 'false') + '">' +
          escapeHtml(u.label) +
          '</button>'
        );
      }).join('');

      var uBtns = tabsEl.querySelectorAll('button[data-unit-id]');
      for (var i = 0; i < uBtns.length; i++) {
        uBtns[i].addEventListener('click', function (ev) {
          state.activeUnitId = ev.currentTarget.getAttribute('data-unit-id');
          renderUnits();
        });
      }
    }

    if (stageEl && activeUnit) {
      stageEl.innerHTML =
        '<div class="floorplan-frame">' +
        '  <div class="floorplan-frame__head">' +
        '    <span>' + escapeHtml(activeUnit.label) + ' · ' + escapeHtml(activeUnit.category[lang]) + '</span>' +
        '    <span>' + escapeHtml(activeUnit.dims) + '</span>' +
        '  </div>' +
        buildFloorplanSvg(activeUnit) +
        '  <p style="margin-top:1rem;font-size:0.78rem;color:var(--ink-subtle);">' + escapeHtml(t('tipe.blueprintNote')) + '</p>' +
        '</div>' +
        '<div>' +
        '  <span class="eyebrow">' + escapeHtml(activeUnit.category[lang]) + '</span>' +
        '  <h2>' + escapeHtml(activeUnit.label) + '</h2>' +
        '  <p style="margin-top:0.85rem;">' + escapeHtml(activeUnit.summary[lang]) + '</p>' +
        '  <div class="spec-ledger">' +
        '    <div class="spec-ledger__row"><span class="spec-ledger__label">' + escapeHtml(t('tipe.thLt')) + '</span><span class="spec-ledger__val">' + escapeHtml(activeUnit.lt) + '</span></div>' +
        '    <div class="spec-ledger__row"><span class="spec-ledger__label">' + escapeHtml(t('tipe.thLb')) + '</span><span class="spec-ledger__val">' + escapeHtml(activeUnit.lb) + '</span></div>' +
        '    <div class="spec-ledger__row"><span class="spec-ledger__label">' + escapeHtml(t('common.bedrooms')) + '</span><span class="spec-ledger__val">' + escapeHtml(activeUnit.bed) + '</span></div>' +
        '    <div class="spec-ledger__row"><span class="spec-ledger__label">' + escapeHtml(t('common.bathrooms')) + '</span><span class="spec-ledger__val">' + escapeHtml(activeUnit.bath) + '</span></div>' +
        '    <div class="spec-ledger__row"><span class="spec-ledger__label">' + escapeHtml(t('common.carport')) + '</span><span class="spec-ledger__val">' + escapeHtml(activeUnit.car) + '</span></div>' +
        '    <div class="spec-ledger__row"><span class="spec-ledger__label">' + escapeHtml(t('common.price')) + '</span><span class="spec-ledger__val">' + escapeHtml(activeUnit.price[lang]) + '</span></div>' +
        '  </div>' +
        '  <h4 style="margin-bottom:0.75rem;">' + escapeHtml(t('tipe.highlightsLabel')) + '</h4>' +
        '  <ul class="feature-list" style="grid-template-columns:1fr;margin-bottom:1.75rem;">' +
        activeUnit.highlights[lang].map(function (h) { return '<li>' + escapeHtml(h) + '</li>'; }).join('') +
        '  </ul>' +
        '  <a class="btn btn--primary" href="' + resolvePage('pages/detail-properti.html') + '">' + escapeHtml(t('common.consultCta')) + '</a>' +
        '</div>';
    }

    if (tbodyEl) {
      tbodyEl.innerHTML = UNITS.map(function (u) {
        return (
          '<tr>' +
          '  <th scope="row">' + escapeHtml(u.label) + '</th>' +
          '  <td>' + escapeHtml(u.category[lang]) + '</td>' +
          '  <td>' + escapeHtml(u.lt) + '</td>' +
          '  <td>' + escapeHtml(u.lb) + '</td>' +
          '  <td>' + escapeHtml(u.bed) + '</td>' +
          '  <td>' + escapeHtml(u.bath) + '</td>' +
          '  <td>' + escapeHtml(u.car) + '</td>' +
          '  <td>' + escapeHtml(u.price[lang]) + '</td>' +
          '</tr>'
        );
      }).join('');
    }
  }

  function renderAllDynamic() {
    renderHomeFeatured();
    renderCatalog();
    renderDetail();
    renderProjects();
    renderUnits();
  }

  /* ------------------------------------------------------------------------
     Inquiry Form Validation & WhatsApp Summary
     ------------------------------------------------------------------------ */
  function clearInquiryFeedback() {
    var box = document.getElementById('inquiry-feedback');
    if (box) {
      box.innerHTML = '';
      box.hidden = true;
    }
  }

  function bindInquiryForm() {
    var form = document.getElementById('property-inquiry-form');
    if (!form) return;

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var box = document.getElementById('inquiry-feedback');
      var nameVal = (document.getElementById('inq-name').value || '').trim();
      var phoneVal = (document.getElementById('inq-phone').value || '').trim();
      var emailVal = (document.getElementById('inq-email').value || '').trim();
      var visitVal = (document.getElementById('inq-visit').value || '').trim();
      var msgVal = (document.getElementById('inq-message').value || '').trim();
      var propVal = (document.getElementById('inquiry-property-name').value || '').trim();

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
      var phoneOk = phoneVal.replace(/\D/g, '').length >= 8;

      if (!nameVal || !phoneOk || !emailOk) {
        if (box) {
          box.hidden = false;
          box.innerHTML = '<div class="form-error" role="alert">' + escapeHtml(t('detail.errRequired')) + '</div>';
        }
        return;
      }

      var waText =
        (state.lang === 'en' ? 'Hello Titik Huni (Demo Inquiry)\n' : 'Halo Titik Huni (Permintaan Demo)\n') +
        (state.lang === 'en' ? 'Property: ' : 'Properti: ') + propVal + '\n' +
        (state.lang === 'en' ? 'Name: ' : 'Nama: ') + nameVal + '\n' +
        (state.lang === 'en' ? 'Phone: ' : 'Telepon: ') + phoneVal + '\n' +
        'Email: ' + emailVal + '\n' +
        (visitVal ? (state.lang === 'en' ? 'Preferred Date: ' : 'Rencana Kunjungan: ') + visitVal + '\n' : '') +
        (msgVal ? (state.lang === 'en' ? 'Notes: ' : 'Catatan: ') + msgVal : '');

      var waHref = 'https://wa.me/' + CFG.whatsappNumber + '?text=' + encodeURIComponent(waText);

      if (box) {
        box.hidden = false;
        box.innerHTML =
          '<div class="form-success" role="status">' +
          '  <strong>' + escapeHtml(t('detail.successTitle')) + '</strong>' +
          '  <p style="margin:0 0 0.85rem;color:inherit;font-size:0.86rem;">' + escapeHtml(t('detail.successBody')) + '</p>' +
          '  <a class="btn btn--primary" href="' + waHref + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t('detail.waSendBtn')) + '</a>' +
          '</div>';
      }
    });
  }

  /* ------------------------------------------------------------------------
     Header, Drawer, Accordion & Filters
     ------------------------------------------------------------------------ */
  function bindLangSwitcher() {
    var btns = document.querySelectorAll('.lang-btn[data-lang]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function (ev) {
        var nextLang = ev.currentTarget.getAttribute('data-lang');
        if (nextLang !== 'id' && nextLang !== 'en') return;
        state.lang = nextLang;
        saveLang(nextLang);
        applyStaticTranslations();
        clearInquiryFeedback();
        renderAllDynamic();
      });
    }
  }

  function bindCatalogControls() {
    var typeBtns = document.querySelectorAll('.filter-btn[data-filter-type]');
    for (var i = 0; i < typeBtns.length; i++) {
      typeBtns[i].addEventListener('click', function (ev) {
        state.filterType = ev.currentTarget.getAttribute('data-filter-type') || 'all';
        renderCatalog();
      });
    }

    var locSelect = document.getElementById('filter-location');
    if (locSelect) {
      locSelect.addEventListener('change', function (ev) {
        state.filterLocation = ev.currentTarget.value || 'all';
        renderCatalog();
      });
    }
  }

  function bindDrawer() {
    var toggle = document.getElementById('menu-toggle');
    var drawer = document.getElementById('mobile-drawer');
    var backdrop = document.getElementById('drawer-backdrop');
    var closeBtn = document.getElementById('drawer-close');
    if (!toggle || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      toggle.focus();
    }

    toggle.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  function bindScrollUi() {
    var header = document.getElementById('site-header');
    var btt = document.getElementById('back-to-top');

    function onScroll() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) {
        if (y > 40) header.classList.add('is-scrolled');
        else header.classList.remove('is-scrolled');
      }
      if (btt) {
        if (y > 420) btt.classList.add('is-visible');
        else btt.classList.remove('is-visible');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (btt) {
      btt.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function bindAccordions() {
    var triggers = document.querySelectorAll('.accordion-trigger');
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function (ev) {
        var btn = ev.currentTarget;
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        var panelId = btn.getAttribute('aria-controls');
        var panel = panelId ? document.getElementById(panelId) : null;
        btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        if (panel) panel.hidden = expanded;
      });
    }
  }

  /* Init */
  document.addEventListener('DOMContentLoaded', function () {
    applyStaticTranslations();
    bindLangSwitcher();
    bindCatalogControls();
    bindInquiryForm();
    bindDrawer();
    bindScrollUi();
    bindAccordions();
    renderAllDynamic();
  });
})();
