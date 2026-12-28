/* ==========================================================================
   PUTIH PUALAM — D047 Laundry & Perawatan Pakaian (Business Web Basic)
   Classic Browser Controller (Zero dependencies, file:// & http:// safe)
   ========================================================================== */

(function () {
  'use strict';

  var CFG = window.PUALAM_CONFIG;
  var SERVICES = window.PUALAM_SERVICES || [];
  var GUIDES = window.PUALAM_CARE_GUIDES || [];
  var PRICES = window.PUALAM_PRICES || {};
  var DICT = window.PUALAM_TRANSLATIONS || {};

  var state = {
    lang: readLang(),
    serviceCat: 'all',
    activeFabric: null,
    priceTab: 'kiloan',
  };

  function readLang() {
    try {
      var saved = window.localStorage.getItem(CFG.storageKey);
      if (saved === 'id' || saved === 'en') return saved;
    } catch (e) {
      /* ignore */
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
    var fb = DICT.id || {};
    return Object.prototype.hasOwnProperty.call(fb, key) ? fb[key] : key;
  }

  function prefix() {
    return document.body.getAttribute('data-root-prefix') || '';
  }

  function asset(rel) {
    return prefix() + rel;
  }

  function pageLink(path) {
    var p = prefix();
    if (p === '../') {
      return path.indexOf('pages/') === 0 ? path.replace('pages/', '') : '../' + path;
    }
    return path;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------------------
     Static i18n Binding
     ------------------------------------------------------------------------ */
  function applyTranslations() {
    document.documentElement.setAttribute('lang', state.lang);
    var pageKey = document.body.getAttribute('data-page') || 'index';

    var tKey = 'meta.' + pageKey + '.title';
    var dKey = 'meta.' + pageKey + '.desc';
    if (DICT[state.lang] && DICT[state.lang][tKey]) document.title = t(tKey);
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && DICT[state.lang] && DICT[state.lang][dKey]) {
      metaDesc.setAttribute('content', t(dKey));
    }

    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = t(els[i].getAttribute('data-i18n'));
    }

    var phs = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < phs.length; j++) {
      phs[j].setAttribute('placeholder', t(phs[j].getAttribute('data-i18n-placeholder')));
    }

    var arias = document.querySelectorAll('[data-i18n-aria]');
    for (var k = 0; k < arias.length; k++) {
      arias[k].setAttribute('aria-label', t(arias[k].getAttribute('data-i18n-aria')));
    }

    var langBtns = document.querySelectorAll('.lang-btn[data-lang]');
    for (var b = 0; b < langBtns.length; b++) {
      var active = langBtns[b].getAttribute('data-lang') === state.lang;
      langBtns[b].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  /* ------------------------------------------------------------------------
     Service Cards Renderer (Index + Layanan)
     ------------------------------------------------------------------------ */
  function buildServiceCard(srv) {
    var lang = state.lang;
    var orderHref = pageLink('pages/pemesanan.html');
    return (
      '<article class="soft-card">' +
      '  <div class="card-media">' +
      '    <img src="' + asset(srv.img) + '" alt="' + esc(srv.alt[lang]) + '" loading="lazy" />' +
      '  </div>' +
      '  <div class="card-meta-line">' +
      '    <span class="spec-code">' + esc(srv.code) + '</span>' +
      '    <span>' + esc(srv.spec[lang]) + '</span>' +
      '  </div>' +
      '  <h3 style="margin-bottom:0.55rem;">' + esc(srv.title[lang]) + '</h3>' +
      '  <p style="font-size:0.92rem;">' + esc(srv.desc[lang]) + '</p>' +
      '  <div class="card-footer">' +
      '    <span class="price-val">' + esc(srv.price[lang]) + '</span>' +
      '    <a class="text-link" href="' + orderHref + '">' + esc(t('common.orderCta')) + ' →</a>' +
      '  </div>' +
      '</article>'
    );
  }

  function renderPopularServices() {
    var grid = document.getElementById('popular-services-grid');
    if (!grid) return;
    grid.innerHTML = SERVICES.filter(function (s) { return s.popular; }).slice(0, 3).map(buildServiceCard).join('');
  }

  function renderServiceDirectory() {
    var grid = document.getElementById('services-directory-grid');
    if (!grid) return;
    var list = state.serviceCat === 'all' ? SERVICES : SERVICES.filter(function (s) { return s.cat === state.serviceCat; });
    grid.innerHTML = list.map(buildServiceCard).join('');

    var tabs = document.querySelectorAll('.tab-btn[data-service-cat]');
    for (var i = 0; i < tabs.length; i++) {
      var active = tabs[i].getAttribute('data-service-cat') === state.serviceCat;
      tabs[i].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  /* ------------------------------------------------------------------------
     Care Guide Renderer (pages/detail-perawatan.html)
     ------------------------------------------------------------------------ */
  function renderCareGuide() {
    var tabsEl = document.getElementById('care-tabs');
    var stageEl = document.getElementById('care-stage');
    if (!tabsEl || !stageEl || GUIDES.length === 0) return;

    if (!state.activeFabric) {
      var q = new URLSearchParams(window.location.search).get('fabric');
      var hit = GUIDES.find(function (g) { return g.id === q; });
      state.activeFabric = hit ? hit.id : GUIDES[0].id;
    }

    var guide = GUIDES.find(function (g) { return g.id === state.activeFabric; }) || GUIDES[0];
    var lang = state.lang;

    tabsEl.innerHTML = GUIDES.map(function (g) {
      var sel = g.id === guide.id;
      return (
        '<button type="button" class="tab-btn" role="tab" data-fabric-id="' + g.id + '" aria-selected="' + (sel ? 'true' : 'false') + '">' +
        esc(g.name[lang]) +
        '</button>'
      );
    }).join('');

    var btns = tabsEl.querySelectorAll('button[data-fabric-id]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function (ev) {
        state.activeFabric = ev.currentTarget.getAttribute('data-fabric-id');
        try {
          var nextUrl = new URL(window.location.href);
          nextUrl.searchParams.set('fabric', state.activeFabric);
          window.history.replaceState({}, '', nextUrl.toString());
        } catch (err) {
          /* ignore */
        }
        renderCareGuide();
      });
    }

    stageEl.innerHTML =
      '<div class="split-layer">' +
      '  <div class="split-layer__media">' +
      '    <div class="rounded-frame rounded-frame--arch">' +
      '      <img src="' + asset(guide.img) + '" alt="' + esc(guide.alt[lang]) + '" />' +
      '    </div>' +
      '  </div>' +
      '  <div class="split-layer__text">' +
      '    <span class="measure-label">' + esc(guide.code) + '</span>' +
      '    <h2>' + esc(guide.name[lang]) + '</h2>' +
      '    <p style="margin-top:0.9rem;">' + esc(guide.summary[lang]) + '</p>' +
      '    <div class="care-spec-grid">' +
      '      <div class="care-spec-box"><span>' + esc(t('care.lblTemp')) + '</span><strong>' + esc(guide.temp[lang]) + '</strong></div>' +
      '      <div class="care-spec-box"><span>' + esc(t('care.lblMethod')) + '</span><strong>' + esc(guide.method[lang]) + '</strong></div>' +
      '      <div class="care-spec-box"><span>' + esc(t('care.lblDuration')) + '</span><strong>' + esc(guide.duration[lang]) + '</strong></div>' +
      '      <div class="care-spec-box"><span>' + esc(t('care.lblFinish')) + '</span><strong>' + esc(guide.finish[lang]) + '</strong></div>' +
      '    </div>' +
      '    <h4 style="margin-bottom:0.75rem;">' + esc(t('care.notesTitle')) + '</h4>' +
      '    <ul class="check-list" style="margin-bottom:1.75rem;">' +
      guide.notes[lang].map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') +
      '    </ul>' +
      '    <a class="btn btn--teal" href="' + pageLink('pages/pemesanan.html') + '">' + esc(t('care.ctaBook')) + '</a>' +
      '  </div>' +
      '</div>';
  }

  /* ------------------------------------------------------------------------
     Pricing Table Renderer (pages/harga.html)
     ------------------------------------------------------------------------ */
  function renderPrices() {
    var tbody = document.getElementById('price-table-body');
    if (!tbody) return;
    var rows = PRICES[state.priceTab] || PRICES.kiloan || [];
    var lang = state.lang;

    tbody.innerHTML = rows
      .map(function (r) {
        return (
          '<tr>' +
          '  <th scope="row">' + esc(r.item[lang]) + '</th>' +
          '  <td>' + esc(r.unit) + '</td>' +
          '  <td>' + esc(r.est[lang]) + '</td>' +
          '  <td class="num" style="font-weight:600;color:var(--teal-deep);">' + esc(r.price) + '</td>' +
          '  <td>' + esc(r.note[lang]) + '</td>' +
          '</tr>'
        );
      })
      .join('');

    var tabs = document.querySelectorAll('.tab-btn[data-price-tab]');
    for (var i = 0; i < tabs.length; i++) {
      var sel = tabs[i].getAttribute('data-price-tab') === state.priceTab;
      tabs[i].setAttribute('aria-selected', sel ? 'true' : 'false');
    }
  }

  function renderAllDynamic() {
    renderPopularServices();
    renderServiceDirectory();
    renderCareGuide();
    renderPrices();
  }

  /* ------------------------------------------------------------------------
     Frontend Pickup Request Form (pages/pemesanan.html)
     ------------------------------------------------------------------------ */
  function clearOrderFeedback() {
    var fb = document.getElementById('order-feedback');
    if (fb) {
      fb.hidden = true;
      fb.innerHTML = '';
    }
  }

  function bindOrderForm() {
    var form = document.getElementById('pickup-order-form');
    if (!form) return;

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var fb = document.getElementById('order-feedback');
      var name = (document.getElementById('ord-name').value || '').trim();
      var phone = (document.getElementById('ord-phone').value || '').trim();
      var addr = (document.getElementById('ord-addr').value || '').trim();
      var srv = document.getElementById('ord-service').value || '';
      var dt = document.getElementById('ord-date').value || '';
      var slot = document.getElementById('ord-slot').value || '';
      var note = (document.getElementById('ord-note').value || '').trim();

      if (!name || phone.replace(/\D/g, '').length < 8 || !addr) {
        if (fb) {
          fb.hidden = false;
          fb.innerHTML = '<div class="alert-error" role="alert">' + esc(t('order.errMsg')) + '</div>';
        }
        return;
      }

      var msg =
        (state.lang === 'en' ? 'Hello Putih Pualam (Demo Pickup Request)\n' : 'Halo Putih Pualam (Permintaan Jemput Demo)\n') +
        (state.lang === 'en' ? 'Name: ' : 'Nama: ') + name + '\n' +
        'WhatsApp: ' + phone + '\n' +
        (state.lang === 'en' ? 'Address: ' : 'Alamat: ') + addr + '\n' +
        (state.lang === 'en' ? 'Service: ' : 'Layanan: ') + srv + '\n' +
        (dt ? (state.lang === 'en' ? 'Date: ' : 'Tanggal: ') + dt + '\n' : '') +
        (slot ? (state.lang === 'en' ? 'Window: ' : 'Jadwal: ') + slot + '\n' : '') +
        (note ? (state.lang === 'en' ? 'Notes: ' : 'Catatan: ') + note : '');

      var waUrl = 'https://wa.me/' + CFG.whatsappNumber + '?text=' + encodeURIComponent(msg);
      if (fb) {
        fb.hidden = false;
        fb.innerHTML =
          '<div class="alert-success" role="status">' +
          '  <strong>' + esc(t('order.okTitle')) + '</strong>' +
          '  <p style="margin:0 0 0.85rem;color:inherit;font-size:0.86rem;">' + esc(t('order.okBody')) + '</p>' +
          '  <a class="btn btn--teal" href="' + waUrl + '" target="_blank" rel="noopener noreferrer">' + esc(t('order.okWaBtn')) + '</a>' +
          '</div>';
      }
    });
  }

  /* ------------------------------------------------------------------------
     Controls: Lang, Tabs, Drawer, Accordion, Scroll
     ------------------------------------------------------------------------ */
  function bindEvents() {
    var langBtns = document.querySelectorAll('.lang-btn[data-lang]');
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener('click', function (ev) {
        var next = ev.currentTarget.getAttribute('data-lang');
        if (next !== 'id' && next !== 'en') return;
        state.lang = next;
        saveLang(next);
        applyTranslations();
        clearOrderFeedback();
        renderAllDynamic();
      });
    }

    var srvTabs = document.querySelectorAll('.tab-btn[data-service-cat]');
    for (var s = 0; s < srvTabs.length; s++) {
      srvTabs[s].addEventListener('click', function (ev) {
        state.serviceCat = ev.currentTarget.getAttribute('data-service-cat') || 'all';
        renderServiceDirectory();
      });
    }

    var priceTabs = document.querySelectorAll('.tab-btn[data-price-tab]');
    for (var p = 0; p < priceTabs.length; p++) {
      priceTabs[p].addEventListener('click', function (ev) {
        state.priceTab = ev.currentTarget.getAttribute('data-price-tab') || 'kiloan';
        renderPrices();
      });
    }

    var faqBtns = document.querySelectorAll('.faq-trigger');
    for (var f = 0; f < faqBtns.length; f++) {
      faqBtns[f].addEventListener('click', function (ev) {
        var btn = ev.currentTarget;
        var open = btn.getAttribute('aria-expanded') === 'true';
        var panel = document.getElementById(btn.getAttribute('aria-controls'));
        btn.setAttribute('aria-expanded', open ? 'false' : 'true');
        if (panel) panel.hidden = open;
      });
    }

    var toggle = document.getElementById('menu-toggle');
    var sheet = document.getElementById('drawer-sheet');
    var scrim = document.getElementById('drawer-scrim');
    var closeBtn = document.getElementById('drawer-close');
    if (toggle && sheet && scrim) {
      function openD() {
        sheet.classList.add('is-open');
        scrim.classList.add('is-open');
        sheet.setAttribute('aria-hidden', 'false');
        toggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
        if (closeBtn) closeBtn.focus();
      }
      function closeD() {
        sheet.classList.remove('is-open');
        scrim.classList.remove('is-open');
        sheet.setAttribute('aria-hidden', 'true');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
        toggle.focus();
      }
      toggle.addEventListener('click', openD);
      if (closeBtn) closeBtn.addEventListener('click', closeD);
      scrim.addEventListener('click', closeD);
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape' && sheet.classList.contains('is-open')) closeD();
      });
    }

    var header = document.getElementById('site-header');
    var btt = document.getElementById('back-top');
    function onScroll() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) {
        if (y > 24) header.classList.add('is-scrolled');
        else header.classList.remove('is-scrolled');
      }
      if (btt) {
        if (y > 380) btt.classList.add('is-visible');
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

  document.addEventListener('DOMContentLoaded', function () {
    applyTranslations();
    bindEvents();
    bindOrderForm();
    renderAllDynamic();
  });
})();
