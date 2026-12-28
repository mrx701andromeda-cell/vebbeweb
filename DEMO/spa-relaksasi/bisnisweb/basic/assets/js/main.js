/* ==========================================================================
   RUANG HENING — D048 VANILLA JS INTERACTIONS
   Bilingual ID/EN (localStorage), Horizontal Category Strip, Detail Switcher,
   Packages, Therapists, FAQ Accordion, Demo Booking Form, WhatsApp & Back-to-Top.
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'ruang_hening_lang';
  var base = document.body.getAttribute('data-base') || '';
  var page = document.body.getAttribute('data-page') || 'home';

  var state = {
    lang: (function () {
      try {
        return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'id';
      } catch (e) {
        return 'id';
      }
    })(),
    cat: 'all',
    treatmentId: 'pijat-aroma-nusantara',
    thumbIdx: 0
  };

  function getNested(obj, path) {
    return path.split('.').reduce(function (acc, k) {
      return acc && acc[k] !== undefined ? acc[k] : null;
    }, obj);
  }

  function formatIDR(num) {
    return 'Rp ' + Number(num).toLocaleString('id-ID');
  }

  function assetUrl(rel) {
    return base + rel;
  }

  function waUrl(msg) {
    return 'https://wa.me/' + window.RH_CONFIG.whatsappNumber + '?text=' + encodeURIComponent(msg);
  }

  function defaultWaMsg() {
    return state.lang === 'en'
      ? 'Hello Ruang Hening, I would like to ask about available spa treatments and schedule slots.'
      : 'Halo Ruang Hening, saya ingin menanyakan ketersediaan layanan spa dan jadwal reservasi.';
  }

  function treatmentCardHTML(item) {
    var lang = state.lang;
    var dict = window.RH_TRANSLATIONS[lang];
    var href = (page === 'home' ? 'pages/detail-treatment.html' : 'detail-treatment.html') + '?id=' + encodeURIComponent(item.id);
    return (
      '<article class="treatment-card">' +
        '<a href="' + href + '" class="treatment-card-media" aria-label="' + item.name[lang] + '">' +
          '<img src="' + assetUrl(item.image) + '" alt="' + item.alt[lang] + '" width="800" height="600" loading="lazy">' +
          '<span class="capsule capsule-forest treatment-card-badge">' + item.categoryLabel[lang] + '</span>' +
        '</a>' +
        '<div class="treatment-card-body">' +
          '<div class="treatment-card-meta">' +
            '<span>' + item.durationMin + ' ' + dict.common.minutes + '</span>' +
            '<span>' + item.area[lang] + '</span>' +
          '</div>' +
          '<h3 class="serif-sm">' + item.name[lang] + '</h3>' +
          '<p style="font-size:0.9rem;color:var(--rh-muted);line-height:1.62">' + item.shortDesc[lang] + '</p>' +
          '<div class="treatment-card-foot">' +
            '<div>' +
              '<span style="display:block;font-size:0.68rem;text-transform:uppercase;letter-spacing:0.1em;color:var(--rh-muted)">' + dict.common.priceSample + '</span>' +
              '<span class="price-tag tabular">' + formatIDR(item.price) + '</span>' +
            '</div>' +
            '<a href="' + href + '" class="btn btn-limestone btn-sm">' + dict.common.seeDetail + '</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderHomeTreatments() {
    var el = document.getElementById('home-treatments-grid');
    if (!el) return;
    var filtered = window.RH_TREATMENTS.filter(function (t) {
      return state.cat === 'all' || t.category === state.cat;
    }).slice(0, 4);
    el.innerHTML = filtered.map(treatmentCardHTML).join('');
  }

  function renderCatalog() {
    var el = document.getElementById('treatments-catalog-grid');
    var countEl = document.getElementById('treatments-count');
    if (!el) return;
    var dict = window.RH_TRANSLATIONS[state.lang];
    var list = window.RH_TREATMENTS.filter(function (t) {
      return state.cat === 'all' || t.category === state.cat;
    });
    if (countEl) {
      countEl.textContent = dict.treatments.showing + ' ' + list.length + ' ' + dict.treatments.items;
    }
    el.innerHTML = list.map(treatmentCardHTML).join('');
  }

  function getSelectedTreatment() {
    return window.RH_TREATMENTS.find(function (t) { return t.id === state.treatmentId; }) || window.RH_TREATMENTS[0];
  }

  function renderDetail() {
    var switcher = document.getElementById('treatment-switcher');
    var root = document.getElementById('treatment-detail-root');
    if (!switcher || !root) return;
    var lang = state.lang;
    var dict = window.RH_TRANSLATIONS[lang];
    var item = getSelectedTreatment();

    switcher.innerHTML = window.RH_TREATMENTS.map(function (t) {
      var cls = t.id === item.id ? 'cat-chip is-active' : 'cat-chip';
      return '<button type="button" class="' + cls + '" data-switch-treatment="' + t.id + '">' + t.name[lang] + '</button>';
    }).join('');

    switcher.querySelectorAll('[data-switch-treatment]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.treatmentId = btn.getAttribute('data-switch-treatment');
        state.thumbIdx = 0;
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '?id=' + encodeURIComponent(state.treatmentId));
        }
        renderDetail();
      });
    });

    var mainImg = item.gallery[state.thumbIdx] || item.image;
    var thumbs = item.gallery.map(function (src, i) {
      return '<button type="button" class="thumb-btn' + (i === state.thumbIdx ? ' is-active' : '') + '" data-thumb="' + i + '" aria-label="Foto ' + (i + 1) + '"><img src="' + assetUrl(src) + '" alt="' + item.name[lang] + ' ' + (i + 1) + '" width="360" height="270"></button>';
    }).join('');

    var benefits = item.benefits[lang].map(function (b) {
      return '<li style="display:flex;align-items:center;gap:0.55rem;font-size:0.92rem"><span style="width:7px;height:7px;border-radius:50%;background:var(--rh-copper);flex-shrink:0"></span><span>' + b + '</span></li>';
    }).join('');

    var steps = item.steps[lang].map(function (s, idx) {
      return '<div class="step-row"><span class="step-badge">0' + (idx + 1) + '</span><span style="font-size:0.92rem;color:var(--rh-ink)">' + s + '</span></div>';
    }).join('');

    var waMsg = lang === 'en'
      ? 'Hello Ruang Hening, I would like to book ' + item.name.en + ' (' + item.durationMin + ' min). Is there an open slot?'
      : 'Halo Ruang Hening, saya ingin menanyakan jadwal untuk ' + item.name.id + ' (' + item.durationMin + ' menit).';

    root.innerHTML =
      '<div>' +
        '<div class="photo-tile ratio-4x3" style="box-shadow:var(--shadow-soft)">' +
          '<img src="' + assetUrl(mainImg) + '" alt="' + item.alt[lang] + '" width="960" height="720">' +
        '</div>' +
        '<div class="detail-thumbs">' + thumbs + '</div>' +
        '<div style="margin-top:1.75rem;display:flex;flex-direction:column;gap:1.25rem">' +
          '<div style="display:flex;flex-wrap:wrap;gap:0.5rem">' +
            '<span class="capsule capsule-forest">' + item.categoryLabel[lang] + '</span>' +
            '<span class="capsule capsule-limestone">' + item.durationMin + ' ' + dict.common.minutes + '</span>' +
          '</div>' +
          '<h2 class="serif-lg">' + item.name[lang] + '</h2>' +
          '<p style="color:var(--rh-muted);line-height:1.75">' + item.desc[lang] + '</p>' +
          '<div><h3 class="meta-sm" style="color:var(--rh-forest);margin-bottom:0.75rem">' + dict.detail.benefitsTitle + '</h3><ul style="display:flex;flex-direction:column;gap:0.5rem">' + benefits + '</ul></div>' +
          '<div><h3 class="meta-sm" style="color:var(--rh-forest);margin-bottom:0.75rem">' + dict.detail.stepsTitle + '</h3><div class="steps-list">' + steps + '</div></div>' +
        '</div>' +
      '</div>' +
      '<aside class="detail-layer-panel">' +
        '<div>' +
          '<span class="capsule capsule-copper">' + dict.common.priceSample + '</span>' +
          '<div class="price-tag tabular" style="font-size:2.35rem;margin-top:0.85rem">' + formatIDR(item.price) + '</div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.85rem;padding-block:1rem;border-block:1px solid var(--rh-line)">' +
          '<div><span class="meta-sm" style="font-size:0.66rem">' + dict.common.duration + '</span><strong style="display:block;margin-top:0.15rem">' + item.durationMin + ' ' + dict.common.minutes + '</strong></div>' +
          '<div><span class="meta-sm" style="font-size:0.66rem">' + dict.common.pressure + '</span><strong style="display:block;margin-top:0.15rem">' + item.pressure[lang] + '</strong></div>' +
          '<div style="grid-column:1 / -1"><span class="meta-sm" style="font-size:0.66rem">' + dict.common.area + '</span><strong style="display:block;margin-top:0.15rem">' + item.area[lang] + '</strong></div>' +
        '</div>' +
        '<div class="note-box"><strong>' + dict.detail.noteTitle + ':</strong> ' + item.note[lang] + '</div>' +
        '<a href="' + waUrl(waMsg) + '" target="_blank" rel="noopener noreferrer" class="btn btn-copper">' + dict.common.askWa + '</a>' +
        '<a href="#reservasi-demo" class="btn btn-limestone">' + dict.detail.formTitle + '</a>' +
      '</aside>';

    root.querySelectorAll('[data-thumb]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.thumbIdx = parseInt(btn.getAttribute('data-thumb'), 10) || 0;
        renderDetail();
      });
    });
  }

  function renderPackages() {
    var root = document.getElementById('packages-grid');
    if (!root) return;
    var lang = state.lang;
    var dict = window.RH_TRANSLATIONS[lang];
    root.innerHTML = window.RH_PACKAGES.map(function (pkg) {
      var cls = pkg.featured ? 'package-card featured' : 'package-card';
      var capCls = pkg.featured ? 'capsule capsule-copper' : 'capsule capsule-limestone';
      var btnCls = pkg.featured ? 'btn btn-copper' : 'btn btn-forest';
      var dur = lang === 'en' ? pkg.durationEn : pkg.duration;
      var msg = lang === 'en'
        ? 'Hello Ruang Hening, I would like to ask about ' + pkg.name.en + ' (' + dur + ').'
        : 'Halo Ruang Hening, saya ingin menanyakan paket ' + pkg.name.id + ' (' + dur + ').';
      var items = pkg.items[lang].map(function (li) {
        return '<li><span style="width:7px;height:7px;border-radius:50%;background:var(--rh-copper);flex-shrink:0"></span><span>' + li + '</span></li>';
      }).join('');
      return (
        '<article class="' + cls + '">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem">' +
            '<span class="' + capCls + '">' + pkg.tag[lang] + '</span>' +
            '<span style="font-size:0.78rem;opacity:0.8">' + dur + '</span>' +
          '</div>' +
          '<h2 class="serif-md">' + pkg.name[lang] + '</h2>' +
          '<p style="font-size:0.92rem">' + pkg.desc[lang] + '</p>' +
          '<div class="price-tag tabular" style="font-size:2.1rem">' + formatIDR(pkg.price) + '</div>' +
          '<ul class="package-list">' + items + '</ul>' +
          '<a href="' + waUrl(msg) + '" target="_blank" rel="noopener noreferrer" class="' + btnCls + '" style="margin-top:auto">' + dict.common.askWa + '</a>' +
        '</article>'
      );
    }).join('');
  }

  function renderTherapists() {
    var root = document.getElementById('therapists-grid');
    if (!root) return;
    var lang = state.lang;
    root.innerHTML = window.RH_THERAPISTS.map(function (t) {
      var bg = t.tone === 'forest' ? 'var(--rh-forest)' : (t.tone === 'copper' ? 'var(--rh-copper)' : 'var(--rh-limestone-deep)');
      var fg = t.tone === 'limestone' ? 'var(--rh-forest-deep)' : '#FFFFFF';
      return (
        '<article class="therapist-card">' +
          '<div class="therapist-monogram" style="background:' + bg + ';color:' + fg + '">' + t.code + '</div>' +
          '<div>' +
            '<span class="capsule capsule-limestone">' + t.exp[lang] + '</span>' +
            '<h3 class="serif-sm" style="margin-top:0.75rem">' + t.name + '</h3>' +
            '<p style="font-size:0.82rem;font-weight:600;color:var(--rh-copper-deep);margin-top:0.2rem">' + t.role[lang] + '</p>' +
          '</div>' +
          '<p style="font-size:0.9rem;color:var(--rh-muted);line-height:1.65">' + t.bio[lang] + '</p>' +
          '<div style="padding-top:0.85rem;margin-top:auto;border-top:1px solid var(--rh-line);font-size:0.82rem"><strong>' + t.specialty[lang] + '</strong></div>' +
        '</article>'
      );
    }).join('');
  }

  function applyTranslations() {
    var dict = window.RH_TRANSLATIONS[state.lang] || window.RH_TRANSLATIONS.id;
    document.documentElement.lang = state.lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = getNested(dict, el.getAttribute('data-i18n'));
      if (val !== null) el.textContent = val;
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang-btn') === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.querySelectorAll('[data-wa-link]').forEach(function (el) {
      el.setAttribute('href', waUrl(defaultWaMsg()));
    });

    var addr = document.querySelector('[data-config-address]');
    if (addr) addr.textContent = state.lang === 'en' ? window.RH_CONFIG.addressEn : window.RH_CONFIG.addressId;
    var hours = document.querySelector('[data-config-hours]');
    if (hours) hours.textContent = state.lang === 'en' ? window.RH_CONFIG.hoursEn : window.RH_CONFIG.hoursId;

    if (page === 'home') renderHomeTreatments();
    if (page === 'treatments') renderCatalog();
    if (page === 'detail') renderDetail();
    if (page === 'packages') renderPackages();
    if (page === 'therapists') renderTherapists();
  }

  function bindEvents() {
    // Language Switch
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-lang-btn');
        if (next === 'id' || next === 'en') {
          state.lang = next;
          try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
          applyTranslations();
        }
      });
    });

    // Category Strip Buttons
    document.querySelectorAll('[data-cat-chip]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.cat = btn.getAttribute('data-cat-chip');
        document.querySelectorAll('[data-cat-chip]').forEach(function (c) {
          c.classList.toggle('is-active', c.getAttribute('data-cat-chip') === state.cat);
        });
        if (page === 'home') renderHomeTreatments();
        if (page === 'treatments') renderCatalog();
      });
    });

    // Mobile Menu
    var toggle = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-drawer');
    if (toggle && drawer) {
      toggle.addEventListener('click', function () {
        var open = drawer.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        document.body.style.overflow = open ? 'hidden' : '';
      });
      drawer.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          drawer.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });
    }

    // FAQ Accordion
    document.querySelectorAll('.faq-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var item = trigger.closest('.faq-item');
        if (!item) return;
        var open = item.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });

    // Demo Reservation Form
    var form = document.getElementById('spa-booking-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var feedback = document.getElementById('spa-booking-feedback');
        var dict = window.RH_TRANSLATIONS[state.lang].detail;
        var name = (document.getElementById('bk-name') || {}).value || '';
        var phone = (document.getElementById('bk-phone') || {}).value || '';
        var date = (document.getElementById('bk-date') || {}).value || '';
        var time = (document.getElementById('bk-time') || {}).value || '';
        var t = getSelectedTreatment();

        if (!name.trim() || phone.replace(/\D/g, '').length < 8 || !date) {
          feedback.className = 'form-feedback is-error';
          feedback.textContent = dict.errMsg;
          return;
        }

        var msg = state.lang === 'en'
          ? 'Hello Ruang Hening, I am ' + name.trim() + '. Requesting ' + t.name.en + ' on ' + date + ' (' + time + '). Phone: ' + phone.trim()
          : 'Halo Ruang Hening, saya ' + name.trim() + '. Ingin menjadwalkan ' + t.name.id + ' pada ' + date + ' (' + time + '). WA: ' + phone.trim();

        feedback.className = 'form-feedback is-success';
        feedback.innerHTML = '<strong>' + dict.okTitle + '</strong><br>' + dict.okBody + '<br><a target="_blank" rel="noopener noreferrer" href="' + waUrl(msg) + '" style="display:inline-block;margin-top:0.5rem;font-weight:700;text-decoration:underline">' + window.RH_TRANSLATIONS[state.lang].common.askWa + ' →</a>';
      });
    }

    // Back to top
    var topBtn = document.getElementById('back-to-top');
    if (topBtn) {
      window.addEventListener('scroll', function () {
        topBtn.classList.toggle('is-visible', window.scrollY > 360);
      }, { passive: true });
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function initQuery() {
    try {
      var params = new URLSearchParams(window.location.search);
      var id = params.get('id');
      if (id && window.RH_TREATMENTS.some(function (t) { return t.id === id; })) {
        state.treatmentId = id;
      }
      var cat = params.get('cat');
      if (cat && ['all', 'massage', 'body', 'facial', 'ritual'].indexOf(cat) !== -1) {
        state.cat = cat;
      }
    } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    initQuery();
    bindEvents();
    document.querySelectorAll('[data-cat-chip]').forEach(function (c) {
      c.classList.toggle('is-active', c.getAttribute('data-cat-chip') === state.cat);
    });
    applyTranslations();
  });
})();
