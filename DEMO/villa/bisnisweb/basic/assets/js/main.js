/* ==========================================================================
   KALYANA RETREAT — Main Interactive Script (Vanilla JS)
   Language persistence, unit filter, detail night estimator, FAQ accordion,
   mobile drawer, reservation demo modal, WhatsApp links, Back to Top.
   ========================================================================== */

(function () {
  'use strict';

  var CFG = window.KALYANA_CONFIG;
  var I18N = window.KALYANA_I18N;
  if (!CFG || !I18N) return;

  var state = {
    lang: readLang(),
    bedFilter: 'all',
    unitId: readParam('unit') || 'kalyana-horizon-suite',
    nights: 2
  };

  function readLang() {
    try {
      return window.localStorage.getItem(CFG.storageKey) === 'en' ? 'en' : 'id';
    } catch (e) {
      return 'id';
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(CFG.storageKey, lang);
    } catch (e) {
      /* ignore */
    }
  }

  function readParam(key) {
    try {
      return new URLSearchParams(window.location.search).get(key);
    } catch (e) {
      return null;
    }
  }

  function lookup(obj, path) {
    return path.split('.').reduce(function (acc, k) {
      return acc && acc[k] !== undefined ? acc[k] : undefined;
    }, obj);
  }

  function t(path) {
    return lookup(I18N[state.lang], path);
  }

  function fmt(num) {
    var s = Math.round(num).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return state.lang === 'en' ? 'IDR ' + s.replace(/\./g, ',') : 'Rp ' + s;
  }

  function waUrl(msg) {
    return 'https://wa.me/' + CFG.whatsappNumber + '?text=' + encodeURIComponent(msg);
  }

  function basePrefix() {
    return document.body.getAttribute('data-base') || '';
  }

  function esc(str) {
    return String(str || '').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function applyLang() {
    var dict = I18N[state.lang];
    document.documentElement.lang = state.lang;

    var pageKey = document.body.getAttribute('data-page') || 'home';
    var meta = dict.meta[pageKey];
    if (meta) {
      document.title = meta.title;
      var d = document.querySelector('meta[name="description"]');
      if (d) d.setAttribute('content', meta.desc);
      var ot = document.querySelector('meta[property="og:title"]');
      if (ot) ot.setAttribute('content', meta.title);
      var od = document.querySelector('meta[property="og:description"]');
      if (od) od.setAttribute('content', meta.desc);
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = lookup(dict, el.getAttribute('data-i18n'));
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = lookup(dict, el.getAttribute('data-i18n-placeholder'));
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = lookup(dict, el.getAttribute('data-i18n-aria'));
      if (typeof val === 'string') el.setAttribute('aria-label', val);
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === state.lang ? 'true' : 'false');
    });

    var defaultMsg = state.lang === 'id'
      ? 'Halo Kalyana Retreat, saya ingin menanyakan ketersediaan villa (demo website).'
      : 'Hello Kalyana Retreat, I would like to inquire about villa availability (website demo).';
    document.querySelectorAll('[data-wa-default]').forEach(function (a) {
      a.setAttribute('href', waUrl(defaultMsg));
    });

    updateCaptions();
    renderPageModules();
  }

  function updateCaptions() {
    var caps = t('home.caps') || [];
    document.querySelectorAll('[data-cap]').forEach(function (el) {
      var idx = parseInt(el.getAttribute('data-cap'), 10);
      if (caps[idx]) el.textContent = caps[idx];
    });
    document.querySelectorAll('[data-cap-alt]').forEach(function (img) {
      var idx = parseInt(img.getAttribute('data-cap-alt'), 10);
      if (caps[idx]) img.setAttribute('alt', caps[idx] + ' — Kalyana Retreat');
    });
  }

  function renderPageModules() {
    var page = document.body.getAttribute('data-page');
    if (page === 'home') {
      renderUnitsGrid('homeUnitsGrid', window.KALYANA_UNITS, basePrefix() + 'pages/detail-unit.html');
      renderHomeFacCards();
    }
    if (page === 'about') renderAboutValues();
    if (page === 'units') renderFilteredUnits();
    if (page === 'detail') renderUnitDetail();
    if (page === 'facilities') renderFacilitiesMatrix();
    if (page === 'experience') renderFaq();
  }

  function renderUnitsGrid(containerId, list, detailHref) {
    var el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = list.map(function (u) {
      return '' +
        '<article class="unit-card">' +
          '<div class="plate-head"><span>' + t('common.framePrefix') + '</span><span class="tick">' + u.frameCode + '</span></div>' +
          '<div class="plate-media" style="aspect-ratio:4/3;border-bottom:1px solid var(--ink);">' +
            '<img src="' + basePrefix() + 'assets/images/' + u.image + '" alt="' + esc(u.name[state.lang]) + '" loading="lazy" width="600" height="450">' +
          '</div>' +
          '<div class="unit-body">' +
            '<div class="unit-title-row">' +
              '<h3 class="unit-title">' + u.name[state.lang] + '</h3>' +
            '</div>' +
            '<div class="unit-specs">' +
              '<span>' + u.bedrooms + ' ' + t('common.bedroomUnit') + '</span>' +
              '<span>·</span><span>' + u.guests + ' ' + t('common.guestsUnit') + '</span>' +
              '<span>·</span><span>' + u.area + ' m²</span>' +
            '</div>' +
            '<p>' + u.short[state.lang] + '</p>' +
            '<div class="unit-foot">' +
              '<span class="unit-rate">' + fmt(u.ratePerNight) + '</span>' +
              '<a class="text-link" href="' + detailHref + '?unit=' + u.id + '">' + t('common.viewDetailCta') + ' →</a>' +
            '</div>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  function renderHomeFacCards() {
    var el = document.getElementById('homeFacGrid');
    if (!el) return;
    var cards = t('home.facCards') || [];
    el.innerHTML = cards.map(function (c) {
      return '<div class="spec-cell"><span class="spec-idx">' + c.num + '</span><h3>' + c.title + '</h3><p>' + c.desc + '</p></div>';
    }).join('');
  }

  function renderAboutValues() {
    var el = document.getElementById('aboutValsGrid');
    if (!el) return;
    var vals = t('about.vals') || [];
    el.innerHTML = vals.map(function (v) {
      return '<div class="spec-cell"><span class="spec-idx">' + v.num + '</span><h3>' + v.title + '</h3><p>' + v.desc + '</p></div>';
    }).join('');
  }

  function renderFilteredUnits() {
    document.querySelectorAll('[data-bed-filter]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-bed-filter') === state.bedFilter);
    });
    var list = window.KALYANA_UNITS.filter(function (u) {
      return state.bedFilter === 'all' || String(u.bedrooms) === state.bedFilter;
    });
    renderUnitsGrid('unitsCatalogGrid', list, 'detail-unit.html');
  }

  function renderUnitDetail() {
    var strip = document.getElementById('unitSelector');
    var target = document.getElementById('unitDetailStage');
    if (!target) return;

    var unit = window.KALYANA_UNITS.find(function (u) { return u.id === state.unitId; }) || window.KALYANA_UNITS[0];
    state.unitId = unit.id;

    if (strip) {
      strip.innerHTML = window.KALYANA_UNITS.map(function (u) {
        var active = u.id === unit.id ? ' is-active' : '';
        return '<button type="button" class="tab-btn' + active + '" data-pick-unit="' + u.id + '">' + u.name[state.lang] + '</button>';
      }).join('');
    }

    var total = unit.ratePerNight * state.nights;
    var waMsg = state.lang === 'id'
      ? 'Halo Kalyana Retreat, saya ingin menanyakan ketersediaan ' + unit.name.id + ' untuk ' + state.nights + ' malam (estimasi demo: ' + fmt(total) + ').'
      : 'Hello Kalyana Retreat, I would like to inquire about ' + unit.name.en + ' for ' + state.nights + ' nights (demo estimate: ' + fmt(total) + ').';

    var chips = unit.highlights[state.lang].map(function (h) {
      return '<span>' + h + '</span>';
    }).join('<span>·</span>');

    target.innerHTML = '' +
      '<div class="detail-layout">' +
        '<div style="display:grid;gap:18px;">' +
          '<figure class="contact-plate" style="margin:0;">' +
            '<div class="plate-head"><span>' + t('common.framePrefix') + '</span><span class="tick">' + unit.frameCode + '</span></div>' +
            '<div class="plate-media" style="aspect-ratio:16/10;"><img src="' + basePrefix() + 'assets/images/' + unit.image + '" alt="' + esc(unit.name[state.lang]) + '" width="800" height="500"></div>' +
            '<figcaption class="plate-caption"><strong>' + unit.name[state.lang] + '</strong><span>' + unit.area + ' m²</span></figcaption>' +
          '</figure>' +
          '<figure class="contact-plate" style="margin:0;">' +
            '<div class="plate-head"><span>INTERIOR</span><span class="tick">' + unit.frameCode + '-2</span></div>' +
            '<div class="plate-media" style="aspect-ratio:16/10;"><img src="' + basePrefix() + 'assets/images/' + unit.secondaryImage + '" alt="' + esc(unit.name[state.lang]) + '" loading="lazy" width="800" height="500"></div>' +
            '<figcaption class="plate-caption"><strong>' + unit.poolSize + '</strong><span>' + unit.bedrooms + ' ' + t('common.bedroomUnit') + '</span></figcaption>' +
          '</figure>' +
        '</div>' +
        '<div class="detail-panel">' +
          '<p class="eyebrow"><span class="eyebrow-bar"></span><span>' + t('detail.eyebrow') + '</span></p>' +
          '<h2 class="display-md">' + unit.name[state.lang] + '</h2>' +
          '<p class="lead" style="margin-top:12px;">' + unit.desc[state.lang] + '</p>' +
          '<div class="kv-table">' +
            '<div class="kv-cell"><span>' + t('detail.specArea') + '</span><strong class="tabular">' + unit.area + ' m²</strong></div>' +
            '<div class="kv-cell"><span>' + t('detail.specGuests') + '</span><strong class="tabular">' + unit.guests + ' ' + t('common.guestsUnit') + '</strong></div>' +
            '<div class="kv-cell"><span>' + t('detail.specPool') + '</span><strong class="tabular">' + unit.poolSize + '</strong></div>' +
            '<div class="kv-cell"><span>' + t('detail.specBed') + '</span><strong class="tabular">' + unit.bedrooms + '</strong></div>' +
          '</div>' +
          '<div class="dl-list">' +
            '<div class="dl-row"><dt>' + t('detail.lblLayout') + '</dt><dd>' + unit.layout[state.lang] + '</dd></div>' +
            '<div class="dl-row"><dt>' + t('detail.lblBath') + '</dt><dd>' + unit.bathroom[state.lang] + '</dd></div>' +
            '<div class="dl-row"><dt>' + t('detail.lblKitchen') + '</dt><dd>' + unit.kitchen[state.lang] + '</dd></div>' +
          '</div>' +
          '<div class="caption-meta" style="margin-top:16px;display:flex;flex-wrap:wrap;gap:8px;">' + chips + '</div>' +
          '<div class="rate-estimator">' +
            '<div>' +
              '<div class="caption-meta" style="color:rgba(246,242,234,0.68);">' + t('detail.lblTotal') + '</div>' +
              '<div class="rate-estimator-value">' + fmt(total) + '</div>' +
            '</div>' +
            '<div class="nights-control" role="group" aria-label="' + esc(t('detail.lblNights')) + '">' +
              '<button type="button" data-night="-1" aria-label="-">−</button>' +
              '<span>' + state.nights + ' ' + (state.lang === 'id' ? 'mlm' : 'n') + '</span>' +
              '<button type="button" data-night="1" aria-label="+">+</button>' +
            '</div>' +
            '<a class="btn btn-cream" href="' + waUrl(waMsg) + '" target="_blank" rel="noopener noreferrer">' + t('detail.waBtn') + '</a>' +
          '</div>' +
          '<p class="caption-meta" style="margin-top:10px;">' + t('detail.calcNote') + '</p>' +
        '</div>' +
      '</div>';
  }

  function renderFacilitiesMatrix() {
    var el = document.getElementById('facilitiesMatrix');
    if (!el) return;
    var items = t('facilities.items') || [];
    el.innerHTML = items.map(function (it) {
      return '<div class="spec-cell"><span class="spec-idx">' + it.num + '</span><h3>' + it.title + '</h3><p>' + it.desc + '</p></div>';
    }).join('');
  }

  function renderFaq() {
    var el = document.getElementById('expFaqList');
    if (!el) return;
    var faqs = t('experience.faqs') || [];
    el.innerHTML = faqs.map(function (f, i) {
      return '' +
        '<div class="acc-item">' +
          '<button type="button" class="acc-btn" aria-expanded="' + (i === 0 ? 'true' : 'false') + '" aria-controls="faq-' + i + '">' +
            '<span>' + f.q + '</span><span class="acc-plus" aria-hidden="true">+</span>' +
          '</button>' +
          '<div class="acc-panel' + (i === 0 ? ' is-open' : '') + '" id="faq-' + i + '"><p style="margin:0;">' + f.a + '</p></div>' +
        '</div>';
    }).join('');
  }

  function bindEvents() {
    document.addEventListener('click', function (e) {
      var lbtn = e.target.closest('.lang-btn');
      if (lbtn) {
        var next = lbtn.getAttribute('data-lang');
        if (next === 'id' || next === 'en') {
          state.lang = next;
          saveLang(next);
          applyLang();
        }
        return;
      }

      var bfilter = e.target.closest('[data-bed-filter]');
      if (bfilter) {
        state.bedFilter = bfilter.getAttribute('data-bed-filter');
        renderFilteredUnits();
        return;
      }

      var pick = e.target.closest('[data-pick-unit]');
      if (pick) {
        state.unitId = pick.getAttribute('data-pick-unit');
        renderUnitDetail();
        return;
      }

      var nightBtn = e.target.closest('[data-night]');
      if (nightBtn) {
        var delta = parseInt(nightBtn.getAttribute('data-night'), 10);
        state.nights = Math.max(1, Math.min(14, state.nights + delta));
        renderUnitDetail();
        return;
      }

      var acc = e.target.closest('.acc-btn');
      if (acc) {
        var open = acc.getAttribute('aria-expanded') === 'true';
        var panel = document.getElementById(acc.getAttribute('aria-controls'));
        acc.setAttribute('aria-expanded', open ? 'false' : 'true');
        if (panel) panel.classList.toggle('is-open', !open);
        return;
      }

      if (e.target.closest('[data-open-inquiry]')) {
        openModal();
        return;
      }

      if (e.target.closest('[data-close-modal]') || e.target.classList.contains('modal-backdrop')) {
        closeModal();
      }
    });

    var drawer = document.getElementById('mobileDrawer');
    var openBtn = document.getElementById('mobileMenuBtn');
    var closeBtn = document.getElementById('drawerCloseBtn');
    if (drawer && openBtn) {
      openBtn.addEventListener('click', function () {
        drawer.classList.add('is-open');
        openBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
      });
    }
    if (drawer && closeBtn) {
      closeBtn.addEventListener('click', closeDrawer);
    }
    if (drawer) {
      drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeDrawer); });
    }

    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove('is-open');
      if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeDrawer(); closeModal(); }
    });

    var topBtn = document.getElementById('backToTop');
    if (topBtn) {
      window.addEventListener('scroll', function () {
        topBtn.classList.toggle('is-visible', window.scrollY > 360);
      }, { passive: true });
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    document.querySelectorAll('[data-inquiry-form]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var notice = form.querySelector('.form-notice');
        var waLink = form.querySelector('[data-wa-link]');
        var name = (form.querySelector('[name="name"]').value || '').trim();
        var phone = (form.querySelector('[name="phone"]').value || '').replace(/[^\d+]/g, '');
        var checkin = (form.querySelector('[name="checkin"]').value || '').trim();
        var nights = (form.querySelector('[name="nights"]').value || '2').trim();
        var unitSel = form.querySelector('[name="unit"]');
        var unitName = unitSel ? unitSel.options[unitSel.selectedIndex].text : '';

        if (!name || !phone || !checkin) {
          showNotice(notice, t('form.errReq'), true);
          if (waLink) waLink.style.display = 'none';
          return;
        }
        if (phone.replace(/\D/g, '').length < 9) {
          showNotice(notice, t('form.errPhone'), true);
          if (waLink) waLink.style.display = 'none';
          return;
        }

        var msg = state.lang === 'id'
          ? 'Halo Kalyana Retreat, saya ingin tanya ketersediaan (demo):\nNama: ' + name + '\nWA: ' + phone + '\nCheck-in: ' + checkin + '\nDurasi: ' + nights + ' malam\nUnit: ' + unitName
          : 'Hello Kalyana Retreat, I would like to check availability (demo):\nName: ' + name + '\nWA: ' + phone + '\nCheck-in: ' + checkin + '\nStay: ' + nights + ' nights\nVilla: ' + unitName;

        showNotice(notice, t('form.okPrefix') + ' ' + name + ' · ' + checkin + ' · ' + nights + (state.lang === 'id' ? ' malam.' : ' nights.'), false);
        if (waLink) {
          waLink.setAttribute('href', waUrl(msg));
          waLink.style.display = 'inline-flex';
        }
      });
    });
  }

  function openModal() {
    var modal = document.getElementById('inquiryModal');
    if (!modal) return;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    var modal = document.getElementById('inquiryModal');
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function showNotice(el, msg, isErr) {
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    el.classList.toggle('is-error', isErr);
    el.classList.toggle('is-success', !isErr);
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindEvents();
    applyLang();
  });
})();
