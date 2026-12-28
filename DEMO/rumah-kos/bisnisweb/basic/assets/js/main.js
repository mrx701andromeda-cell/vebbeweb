/* ==========================================================================
   KOST SENANDIKA — D044 VANILLA JAVASCRIPT INTERACTIONS
   Bilingual ID/EN (localStorage), Catalog Filter Rail, Room Detail Switcher,
   Lease Estimator, FAQ Accordion, Mobile Menu, Demo Forms & WhatsApp Links.
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'kost_senandika_lang';
  var base = document.body.getAttribute('data-base') || '';
  var currentPage = document.body.getAttribute('data-page') || 'home';

  var state = {
    lang: (function () {
      try {
        var saved = localStorage.getItem(STORAGE_KEY);
        return saved === 'en' ? 'en' : 'id';
      } catch (e) {
        return 'id';
      }
    })(),
    cat: 'all',
    cap: 'all',
    sort: 'low',
    roomId: 'deluxe-balkon',
    period: 'month',
    activeImageIdx: 0
  };

  function getNested(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : null;
    }, obj);
  }

  function formatIDR(num) {
    return 'Rp ' + Number(num).toLocaleString('id-ID');
  }

  function assetUrl(relPath) {
    return base + relPath;
  }

  function waUrl(text) {
    var num = window.KS_CONFIG.whatsappNumber;
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(text);
  }

  function defaultWaMessage() {
    if (state.lang === 'en') {
      return 'Hello Kost Senandika, I would like to ask about room availability and viewing schedules.';
    }
    return 'Halo Kost Senandika, saya ingin menanyakan ketersediaan kamar dan jadwal survei.';
  }

  function applyTranslations() {
    var dict = window.KS_TRANSLATIONS[state.lang] || window.KS_TRANSLATIONS.id;
    document.documentElement.lang = state.lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = getNested(dict, el.getAttribute('data-i18n'));
      if (val !== null) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = getNested(dict, el.getAttribute('data-i18n-placeholder'));
      if (val !== null) el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-lang-btn') === state.lang);
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang-btn') === state.lang ? 'true' : 'false');
    });

    document.querySelectorAll('[data-wa-link]').forEach(function (link) {
      link.setAttribute('href', waUrl(defaultWaMessage()));
    });

    var addrEl = document.querySelector('[data-config-address]');
    if (addrEl) {
      addrEl.textContent = state.lang === 'en' ? window.KS_CONFIG.addressEn : window.KS_CONFIG.addressId;
    }

    var hoursEl = document.querySelector('[data-config-hours]');
    if (hoursEl) {
      hoursEl.textContent = state.lang === 'en' ? window.KS_CONFIG.hoursEn : window.KS_CONFIG.hoursId;
    }

    if (currentPage === 'home') renderHomeRooms();
    if (currentPage === 'rooms') renderCatalog();
    if (currentPage === 'detail') renderRoomDetail();
    if (currentPage === 'pricing') renderPricingTable();
  }

  function roomCardHTML(room) {
    var dict = window.KS_TRANSLATIONS[state.lang];
    var lang = state.lang;
    var detailHref = (currentPage === 'home' ? 'pages/detail-kamar.html' : 'detail-kamar.html') + '?id=' + encodeURIComponent(room.id);

    return (
      '<article class="room-card">' +
        '<a href="' + detailHref + '" class="photo-frame ratio-4x3" aria-label="' + room.name[lang] + '">' +
          '<img src="' + assetUrl(room.image) + '" alt="' + room.alt[lang] + '" width="800" height="600" loading="lazy">' +
        '</a>' +
        '<div class="room-card-body">' +
          '<div class="room-card-top">' +
            '<div>' +
              '<span class="meta-micro">' + room.code + ' · ' + room.floor[lang] + '</span>' +
              '<h3 class="display-sm" style="margin-top:0.2rem">' + room.name[lang] + '</h3>' +
            '</div>' +
            '<span class="status-note">' + room.status[lang] + '</span>' +
          '</div>' +
          '<p style="color:var(--ks-muted);font-size:0.9rem">' + room.shortDesc[lang] + '</p>' +
          '<div class="room-spec-row">' +
            '<div><span class="room-spec-label">' + dict.common.sqm + '</span><span class="room-spec-val tabular">' + room.sizeSqm + ' m²</span></div>' +
            '<div><span class="room-spec-label">' + dict.common.bath + '</span><span class="room-spec-val">' + (lang === 'en' ? 'En-Suite' : 'Dalam') + '</span></div>' +
            '<div><span class="room-spec-label">' + dict.common.capacity + '</span><span class="room-spec-val">' + room.capacityLabel[lang] + '</span></div>' +
          '</div>' +
          '<div class="room-card-foot">' +
            '<div>' +
              '<span class="room-price tabular">' + formatIDR(room.monthlyPrice) + '</span>' +
              '<span class="room-price-unit">' + dict.common.perMonth + '</span>' +
            '</div>' +
            '<a class="btn btn-outline btn-sm" href="' + detailHref + '">' + dict.common.seeDetail + '</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderHomeRooms() {
    var grid = document.getElementById('home-rooms-grid');
    if (!grid) return;
    grid.innerHTML = window.KS_ROOMS.slice(0, 4).map(roomCardHTML).join('');
  }

  function renderCatalog() {
    var grid = document.getElementById('catalog-grid');
    var countEl = document.getElementById('catalog-count');
    if (!grid) return;

    var dict = window.KS_TRANSLATIONS[state.lang];
    var filtered = window.KS_ROOMS.filter(function (room) {
      var catOk = state.cat === 'all' || room.category === state.cat;
      var capOk = state.cap === 'all' || (state.cap === '1' ? room.capacity === 1 : room.capacity >= 2);
      return catOk && capOk;
    });

    filtered.sort(function (a, b) {
      return state.sort === 'high' ? b.monthlyPrice - a.monthlyPrice : a.monthlyPrice - b.monthlyPrice;
    });

    if (countEl) {
      countEl.textContent = dict.rooms.showing + ' ' + filtered.length + ' ' + dict.rooms.units;
    }

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="empty-state">' +
          '<h3 class="display-sm">' + dict.rooms.emptyTitle + '</h3>' +
          '<p style="color:var(--ks-muted);margin:0.65rem auto 1.25rem;max-width:46ch">' + dict.rooms.emptyDesc + '</p>' +
          '<button type="button" class="btn btn-primary btn-sm" id="reset-filter-inline">' + dict.rooms.resetFilter + '</button>' +
        '</div>';
      var inlineReset = document.getElementById('reset-filter-inline');
      if (inlineReset) {
        inlineReset.addEventListener('click', resetFilters);
      }
      return;
    }

    grid.innerHTML = filtered.map(roomCardHTML).join('');
  }

  function resetFilters() {
    state.cat = 'all';
    state.cap = 'all';
    state.sort = 'low';
    updateFilterUI();
    renderCatalog();
  }

  function updateFilterUI() {
    document.querySelectorAll('[data-filter-cat]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-filter-cat') === state.cat);
    });
    document.querySelectorAll('[data-filter-cap]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-filter-cap') === state.cap);
    });
    document.querySelectorAll('[data-filter-sort]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-filter-sort') === state.sort);
    });
  }

  function getSelectedRoom() {
    return window.KS_ROOMS.find(function (r) { return r.id === state.roomId; }) || window.KS_ROOMS[0];
  }

  function renderRoomDetail() {
    var switcher = document.getElementById('room-switcher');
    var root = document.getElementById('room-detail-view');
    if (!switcher || !root) return;

    var lang = state.lang;
    var dict = window.KS_TRANSLATIONS[lang];
    var room = getSelectedRoom();

    switcher.innerHTML = window.KS_ROOMS.map(function (r) {
      var active = r.id === room.id ? ' is-active' : '';
      return '<button type="button" class="switcher-btn' + active + '" data-switch-room="' + r.id + '">' + r.code + ' · ' + r.name[lang] + '</button>';
    }).join('');

    switcher.querySelectorAll('[data-switch-room]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.roomId = btn.getAttribute('data-switch-room');
        state.activeImageIdx = 0;
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '?id=' + encodeURIComponent(state.roomId));
        }
        renderRoomDetail();
      });
    });

    var mainImg = room.gallery[state.activeImageIdx] || room.image;
    var rentAmount = state.period === 'year' ? room.yearlyPrice : room.monthlyPrice;
    var totalAmount = rentAmount + room.deposit;
    var roomWaMsg = lang === 'en'
      ? 'Hello Kost Senandika, I am interested in ' + room.name.en + ' (' + room.code + '). Is it currently available?'
      : 'Halo Kost Senandika, saya tertarik dengan ' + room.name.id + ' (' + room.code + '). Apakah unit saat ini tersedia?';

    var thumbsHTML = room.gallery.map(function (src, idx) {
      var cls = idx === state.activeImageIdx ? 'detail-thumb-btn is-active' : 'detail-thumb-btn';
      return '<button type="button" class="' + cls + '" data-thumb-idx="' + idx + '" aria-label="Preview ' + (idx + 1) + '"><img src="' + assetUrl(src) + '" alt="' + room.name[lang] + ' ' + (idx + 1) + '" width="400" height="300"></button>';
    }).join('');

    var featuresHTML = room.features[lang].map(function (f) {
      return '<li class="check-item"><span class="check-dot" aria-hidden="true"></span><span>' + f + '</span></li>';
    }).join('');

    root.innerHTML =
      '<div class="detail-gallery">' +
        '<div class="photo-frame ratio-4x3" style="box-shadow:var(--ks-shadow-md)">' +
          '<img src="' + assetUrl(mainImg) + '" alt="' + room.alt[lang] + '" width="960" height="720">' +
        '</div>' +
        '<div class="detail-thumbs">' + thumbsHTML + '</div>' +
        '<p class="meta-micro">' + dict.detail.galleryNote + '</p>' +
        '<div style="margin-top:1rem;padding-top:1.5rem;border-top:1px solid var(--ks-line)">' +
          '<h2 class="display-sm" style="margin-bottom:0.85rem">' + room.name[lang] + '</h2>' +
          '<p style="color:var(--ks-muted);line-height:1.75;margin-bottom:1.5rem">' + room.desc[lang] + '</p>' +
          '<h3 class="meta-micro" style="color:var(--ks-olive-deep);margin-bottom:0.9rem">' + dict.detail.includedTitle + '</h3>' +
          '<ul class="check-list">' + featuresHTML + '</ul>' +
        '</div>' +
      '</div>' +
      '<aside class="detail-panel">' +
        '<div>' +
          '<span class="meta-micro">' + room.code + ' · ' + room.status[lang] + '</span>' +
          '<div class="room-price tabular" style="font-size:2.4rem;margin-top:0.35rem">' + formatIDR(room.monthlyPrice) + '</div>' +
          '<span class="room-price-unit">' + dict.common.perMonth + '</span>' +
        '</div>' +
        '<div class="spec-matrix">' +
          '<div class="spec-cell"><span class="room-spec-label">' + dict.common.sqm + '</span><span class="room-spec-val tabular">' + room.sizeSqm + ' m²</span></div>' +
          '<div class="spec-cell"><span class="room-spec-label">' + dict.common.floor + '</span><span class="room-spec-val">' + room.floor[lang] + '</span></div>' +
          '<div class="spec-cell"><span class="room-spec-label">' + dict.common.bath + '</span><span class="room-spec-val">' + room.bathLabel[lang] + '</span></div>' +
          '<div class="spec-cell"><span class="room-spec-label">' + dict.common.capacity + '</span><span class="room-spec-val">' + room.capacityLabel[lang] + '</span></div>' +
        '</div>' +
        '<div class="estimate-box">' +
          '<span class="filter-label">' + dict.detail.estTitle + '</span>' +
          '<div class="form-field" style="margin-top:0.35rem">' +
            '<label class="meta-micro" for="lease-period-select">' + dict.detail.periodLabel + '</label>' +
            '<select id="lease-period-select" class="form-select" style="margin-top:0.2rem">' +
              '<option value="month"' + (state.period === 'month' ? ' selected' : '') + '>' + dict.detail.periodMonth + '</option>' +
              '<option value="year"' + (state.period === 'year' ? ' selected' : '') + '>' + dict.detail.periodYear + '</option>' +
            '</select>' +
          '</div>' +
          '<div class="estimate-row" style="margin-top:0.35rem"><span>' + dict.detail.estRent + '</span><span class="tabular">' + formatIDR(rentAmount) + '</span></div>' +
          '<div class="estimate-row"><span>' + dict.detail.estDeposit + '</span><span class="tabular">' + formatIDR(room.deposit) + '</span></div>' +
          '<div class="estimate-row estimate-total"><span>' + dict.detail.estTotal + '</span><span class="tabular">' + formatIDR(totalAmount) + '</span></div>' +
          '<p style="font-size:0.75rem;color:var(--ks-muted);line-height:1.5;margin-top:0.25rem">' + dict.detail.estNote + '</p>' +
        '</div>' +
        '<a class="btn btn-terracotta" href="' + waUrl(roomWaMsg) + '" target="_blank" rel="noopener noreferrer">' + dict.common.askWa + '</a>' +
      '</aside>';

    root.querySelectorAll('[data-thumb-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeImageIdx = parseInt(btn.getAttribute('data-thumb-idx'), 10) || 0;
        renderRoomDetail();
      });
    });

    var selectEl = document.getElementById('lease-period-select');
    if (selectEl) {
      selectEl.addEventListener('change', function () {
        state.period = selectEl.value === 'year' ? 'year' : 'month';
        renderRoomDetail();
      });
    }
  }

  function renderPricingTable() {
    var tbody = document.getElementById('pricing-table-body');
    if (!tbody) return;
    var lang = state.lang;
    tbody.innerHTML = window.KS_ROOMS.map(function (room) {
      return (
        '<tr>' +
          '<td><strong>' + room.name[lang] + '</strong><br><span class="meta-micro">' + room.code + ' · ' + room.bathLabel[lang] + '</span></td>' +
          '<td class="tabular">' + room.sizeSqm + ' m²</td>' +
          '<td class="tabular"><strong>' + formatIDR(room.monthlyPrice) + '</strong></td>' +
          '<td class="tabular">' + formatIDR(room.yearlyPrice) + '</td>' +
          '<td class="tabular">' + formatIDR(room.deposit) + '</td>' +
        '</tr>'
      );
    }).join('');
  }

  function bindGlobalEvents() {
    // Language Switcher
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-lang-btn');
        if (next === 'id' || next === 'en') {
          state.lang = next;
          try {
            localStorage.setItem(STORAGE_KEY, next);
          } catch (e) {}
          applyTranslations();
        }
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
      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          drawer.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });
    }

    // Filter Rail
    document.querySelectorAll('[data-filter-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.cat = btn.getAttribute('data-filter-cat');
        updateFilterUI();
        renderCatalog();
      });
    });
    document.querySelectorAll('[data-filter-cap]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.cap = btn.getAttribute('data-filter-cap');
        updateFilterUI();
        renderCatalog();
      });
    });
    document.querySelectorAll('[data-filter-sort]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.sort = btn.getAttribute('data-filter-sort');
        updateFilterUI();
        renderCatalog();
      });
    });
    var resetBtn = document.getElementById('catalog-reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', resetFilters);

    // FAQ Accordion
    document.querySelectorAll('.faq-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var item = trigger.closest('.faq-item');
        if (!item) return;
        var isOpen = item.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });

    // Demo Survey Form (detail-kamar.html)
    var surveyForm = document.getElementById('survey-demo-form');
    if (surveyForm) {
      surveyForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var feedback = document.getElementById('survey-form-feedback');
        var dict = window.KS_TRANSLATIONS[state.lang].detail;
        var name = (document.getElementById('survey-name') || {}).value || '';
        var phone = (document.getElementById('survey-phone') || {}).value || '';
        var date = (document.getElementById('survey-date') || {}).value || '';
        var note = (document.getElementById('survey-note') || {}).value || '';
        var room = getSelectedRoom();

        if (!name.trim() || phone.replace(/\D/g, '').length < 8 || !date) {
          feedback.className = 'form-feedback is-error';
          feedback.textContent = dict.errMsg;
          return;
        }

        var msg = state.lang === 'en'
          ? 'Hello Kost Senandika, my name is ' + name.trim() + '. I would like to schedule a viewing for ' + room.name.en + ' on ' + date + '. Phone: ' + phone.trim() + (note.trim() ? '. Notes: ' + note.trim() : '')
          : 'Halo Kost Senandika, nama saya ' + name.trim() + '. Saya ingin menjadwalkan survei untuk ' + room.name.id + ' pada tanggal ' + date + '. No. WA: ' + phone.trim() + (note.trim() ? '. Catatan: ' + note.trim() : '');

        feedback.className = 'form-feedback is-success';
        feedback.innerHTML = '<strong>' + dict.okTitle + '</strong><br>' + dict.okBody + '<br><a class="text-link" style="margin-top:0.5rem" target="_blank" rel="noopener noreferrer" href="' + waUrl(msg) + '">' + window.KS_TRANSLATIONS[state.lang].common.askWa + ' →</a>';
      });
    }

    // Demo Contact Form (harga.html)
    var contactForm = document.getElementById('contact-demo-form');
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var feedback = document.getElementById('contact-form-feedback');
        var dict = window.KS_TRANSLATIONS[state.lang].pricing;
        var name = (document.getElementById('contact-name') || {}).value || '';
        var contact = (document.getElementById('contact-info') || {}).value || '';
        var topic = (document.getElementById('contact-topic') || {}).value || '';
        var msgInput = (document.getElementById('contact-message') || {}).value || '';

        if (!name.trim() || !contact.trim() || !msgInput.trim()) {
          feedback.className = 'form-feedback is-error';
          feedback.textContent = dict.cErr;
          return;
        }

        var waText = 'Halo Kost Senandika (' + topic + '), saya ' + name.trim() + ' (' + contact.trim() + '). ' + msgInput.trim();
        feedback.className = 'form-feedback is-success';
        feedback.innerHTML = dict.cOk + '<br><a class="text-link" style="margin-top:0.5rem" target="_blank" rel="noopener noreferrer" href="' + waUrl(waText) + '">' + window.KS_TRANSLATIONS[state.lang].common.askWa + ' →</a>';
      });
    }

    // Back to Top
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

  function initReveal() {
    var els = document.querySelectorAll('.js-reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { obs.observe(el); });
  }

  function initQueryRoom() {
    try {
      var params = new URLSearchParams(window.location.search);
      var id = params.get('id');
      if (id && window.KS_ROOMS.some(function (r) { return r.id === id; })) {
        state.roomId = id;
      }
    } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', function () {
    initQueryRoom();
    bindGlobalEvents();
    applyTranslations();
    initReveal();
  });
})();
