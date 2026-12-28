/**
 * KOLEKTIF RUPA — D045
 * Script Interaksi Utama (Vanilla JS, tanpa dependensi eksternal)
 */

(function () {
  'use strict';

  var LANG_KEY = 'rupa_lang';
  var DEFAULT_LANG = 'id';

  function getNested(obj, path) {
    if (!obj || !path) return undefined;
    var parts = path.split('.');
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, parts[i])) {
        cur = cur[parts[i]];
      } else {
        return undefined;
      }
    }
    return cur;
  }

  function getSavedLang() {
    try {
      var val = window.localStorage.getItem(LANG_KEY);
      if (val === 'id' || val === 'en') return val;
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch (e) {}
  }

  function syncMeta(dict, pageKey) {
    if (!dict || !dict.meta || !dict.meta[pageKey]) return;
    var m = dict.meta[pageKey];
    document.title = m.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', m.description);
    var ogT = document.querySelector('meta[property="og:title"]');
    if (ogT) ogT.setAttribute('content', m.title);
    var ogD = document.querySelector('meta[property="og:description"]');
    if (ogD) ogD.setAttribute('content', m.description);
  }

  function applyLanguage(lang) {
    var all = window.RUPA_TRANSLATIONS;
    if (!all || !all[lang]) return;
    var dict = all[lang];
    var pageKey = document.body.getAttribute('data-page') || 'home';
    document.documentElement.setAttribute('lang', lang);

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var val = getNested(dict, el.getAttribute('data-i18n'));
      if (typeof val === 'string') {
        if (el.getAttribute('data-i18n-html') === 'true') {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    }

    var phs = document.querySelectorAll('[data-i18n-placeholder]');
    for (var p = 0; p < phs.length; p++) {
      var pv = getNested(dict, phs[p].getAttribute('data-i18n-placeholder'));
      if (typeof pv === 'string') phs[p].setAttribute('placeholder', pv);
    }

    var alts = document.querySelectorAll('[data-i18n-alt]');
    for (var a = 0; a < alts.length; a++) {
      var av = getNested(dict, alts[a].getAttribute('data-i18n-alt'));
      if (typeof av === 'string') alts[a].setAttribute('alt', av);
    }

    var arias = document.querySelectorAll('[data-i18n-aria]');
    for (var r = 0; r < arias.length; r++) {
      var rv = getNested(dict, arias[r].getAttribute('data-i18n-aria'));
      if (typeof rv === 'string') arias[r].setAttribute('aria-label', rv);
    }

    var waHref = getNested(dict, 'common.waHref');
    if (waHref) {
      var was = document.querySelectorAll('[data-wa-link]');
      for (var w = 0; w < was.length; w++) {
        was[w].setAttribute('href', waHref);
      }
    }

    var btns = document.querySelectorAll('.lang-btn');
    for (var b = 0; b < btns.length; b++) {
      var active = btns[b].getAttribute('data-lang') === lang;
      btns[b].classList.toggle('is-active', active);
      btns[b].setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    syncMeta(dict, pageKey);

    var toggle = document.querySelector('.menu-toggle');
    var drawer = document.querySelector('.mobile-nav');
    if (toggle && drawer) {
      var lk = drawer.classList.contains('is-open') ? 'nav.menuClose' : 'nav.menuLabel';
      var lv = getNested(dict, lk);
      if (lv) toggle.setAttribute('aria-label', lv);
    }

    saveLang(lang);
    document.dispatchEvent(new CustomEvent('rupa:langchange', { detail: { lang: lang } }));
  }

  function initLang() {
    var btns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        var next = this.getAttribute('data-lang');
        if (next === 'id' || next === 'en') applyLanguage(next);
      });
    }
    applyLanguage(getSavedLang());
  }

  function initMenu() {
    var toggle = document.querySelector('.menu-toggle');
    var drawer = document.querySelector('.mobile-nav');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
      var dict = window.RUPA_TRANSLATIONS && window.RUPA_TRANSLATIONS[getSavedLang()];
      if (dict) {
        toggle.setAttribute('aria-label', open ? dict.nav.menuClose : dict.nav.menuLabel);
      }
      var iOpen = toggle.querySelector('.icon-open');
      var iClose = toggle.querySelector('.icon-close');
      if (iOpen && iClose) {
        iOpen.style.display = open ? 'none' : 'block';
        iClose.style.display = open ? 'block' : 'none';
      }
    }

    toggle.addEventListener('click', function () {
      setOpen(!drawer.classList.contains('is-open'));
    });
    var links = drawer.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () { setOpen(false); });
    }
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initScroll() {
    var header = document.querySelector('.site-header');
    var topBtn = document.querySelector('.fab-top');
    function onScroll() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle('is-scrolled', y > 20);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 340);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (topBtn) {
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function initCatalogFilter() {
    var bar = document.querySelector('[data-filter-group="catalog"]');
    if (!bar) return;
    var btns = bar.querySelectorAll('[data-filter]');
    var items = document.querySelectorAll('[data-filter-item="catalog"]');

    function applyFilter(cat) {
      for (var i = 0; i < btns.length; i++) {
        var on = btns[i].getAttribute('data-filter') === cat;
        btns[i].classList.toggle('is-active', on);
        btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      }
      for (var k = 0; k < items.length; k++) {
        var show = cat === 'all' || items[k].getAttribute('data-category') === cat;
        items[k].classList.toggle('is-hidden', !show);
      }
    }

    for (var b = 0; b < btns.length; b++) {
      btns[b].addEventListener('click', function () {
        applyFilter(this.getAttribute('data-filter'));
      });
    }

    // Support direct category links e.g. katalog-produk.html?kat=keramik
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get('kat');
      if (q === 'keramik' || q === 'tekstil' || q === 'kayu') {
        applyFilter(q);
      }
    } catch (e) {}
  }

  function initDetailVariants() {
    var root = document.getElementById('detail-config');
    if (!root) return;

    var colorCode = 'PL';
    var sizeCode = 'SET';
    var sizeMap = {
      S: { idPrice: 'Rp235.000', enPrice: 'IDR 235,000', dim: 'Ø 11 × T 14 cm' },
      L: { idPrice: 'Rp345.000', enPrice: 'IDR 345,000', dim: 'Ø 13 × T 29 cm' },
      SET: { idPrice: 'Rp680.000', enPrice: 'IDR 680,000', dim: 'T 14 / 20 / 29 cm (3 pcs)' }
    };
    var imgMap = {
      PL: '../assets/images/photo-01-hero-vessels.jpg',
      RS: '../assets/images/photo-07-rose-platter.jpg',
      CH: '../assets/images/photo-06-collection-console.jpg'
    };

    var priceEl = document.getElementById('dp-price');
    var skuEl = document.getElementById('dp-sku');
    var dimEl = document.getElementById('dp-dim');
    var waEl = document.getElementById('dp-wa');
    var mainImg = document.getElementById('dp-main-img');

    function render() {
      var lang = getSavedLang();
      var s = sizeMap[sizeCode] || sizeMap.SET;
      var sku = 'KR-KM-01-' + colorCode + '-' + sizeCode;
      if (priceEl) priceEl.textContent = lang === 'en' ? s.enPrice : s.idPrice;
      if (skuEl) skuEl.textContent = sku;
      if (dimEl) dimEl.textContent = s.dim;
      if (mainImg && imgMap[colorCode]) mainImg.setAttribute('src', imgMap[colorCode]);
      if (waEl) {
        var msg = lang === 'en'
          ? 'Hello Kolektif Rupa, I would like to check stock for ' + sku + '.'
          : 'Halo Kolektif Rupa, saya ingin menanyakan ketersediaan varian ' + sku + '.';
        waEl.setAttribute('href', 'https://wa.me/6281200004500?text=' + encodeURIComponent(msg));
      }
    }

    var cBtns = root.querySelectorAll('[data-color-opt]');
    for (var i = 0; i < cBtns.length; i++) {
      cBtns[i].addEventListener('click', function () {
        colorCode = this.getAttribute('data-color-opt');
        for (var j = 0; j < cBtns.length; j++) {
          var on = cBtns[j] === this;
          cBtns[j].classList.toggle('is-active', on);
          cBtns[j].setAttribute('aria-pressed', on ? 'true' : 'false');
        }
        render();
      });
    }

    var sBtns = root.querySelectorAll('[data-size-opt]');
    for (var k = 0; k < sBtns.length; k++) {
      sBtns[k].addEventListener('click', function () {
        sizeCode = this.getAttribute('data-size-opt');
        for (var j = 0; j < sBtns.length; j++) {
          var on = sBtns[j] === this;
          sBtns[j].classList.toggle('is-active', on);
          sBtns[j].setAttribute('aria-pressed', on ? 'true' : 'false');
        }
        render();
      });
    }

    document.addEventListener('rupa:langchange', render);
    render();
  }

  function initPalettePreview() {
    var box = document.getElementById('palette-preview');
    var btns = document.querySelectorAll('[data-palette-btn]');
    if (!box || !btns.length) return;

    var active = 'plum';
    var styles = {
      plum: { bg: '#3d1f30', fg: '#f8f4f0', nameKey: 'koleksi.sw1Name', comboKey: 'koleksi.swComboPlum' },
      rose: { bg: '#eddcd7', fg: '#291320', nameKey: 'koleksi.sw2Name', comboKey: 'koleksi.swComboRose' },
      char: { bg: '#282224', fg: '#f8f4f0', nameKey: 'koleksi.sw3Name', comboKey: 'koleksi.swComboChar' }
    };
    var nameEl = document.getElementById('pp-name');
    var comboEl = document.getElementById('pp-combo');

    function render() {
      var st = styles[active] || styles.plum;
      var dict = window.RUPA_TRANSLATIONS[getSavedLang()] || window.RUPA_TRANSLATIONS.id;
      box.style.backgroundColor = st.bg;
      box.style.color = st.fg;
      if (nameEl) nameEl.textContent = getNested(dict, st.nameKey);
      if (comboEl) comboEl.textContent = getNested(dict, st.comboKey);
    }

    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        active = this.getAttribute('data-palette-btn');
        for (var j = 0; j < btns.length; j++) {
          var on = btns[j] === this;
          btns[j].classList.toggle('is-active', on);
          btns[j].setAttribute('aria-pressed', on ? 'true' : 'false');
        }
        render();
      });
    }

    document.addEventListener('rupa:langchange', render);
    render();
  }

  function initAccordion() {
    var items = document.querySelectorAll('.accordion-item');
    for (var i = 0; i < items.length; i++) {
      (function (item) {
        var trigger = item.querySelector('.accordion-trigger');
        if (!trigger) return;
        trigger.addEventListener('click', function () {
          var open = item.classList.contains('is-open');
          item.classList.toggle('is-open', !open);
          trigger.setAttribute('aria-expanded', !open ? 'true' : 'false');
        });
      })(items[i]);
    }
  }

  function initCatalogForm() {
    var form = document.getElementById('catalog-form');
    if (!form) return;
    var feedback = document.getElementById('catalog-feedback');

    function setErr(id, flag) {
      var el = document.getElementById(id);
      if (!el) return;
      var wrap = el.closest('.field');
      if (wrap) wrap.classList.toggle('has-error', flag);
      el.setAttribute('aria-invalid', flag ? 'true' : 'false');
    }

    function esc(s) {
      var d = document.createElement('div');
      d.textContent = s;
      return d.innerHTML;
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = (document.getElementById('cf-name').value || '').trim();
      var email = (document.getElementById('cf-email').value || '').trim();
      var phone = (document.getElementById('cf-phone').value || '').trim();
      var intEl = document.getElementById('cf-interest');
      var interest = (intEl.value || '').trim();
      var note = (document.getElementById('cf-note').value || '').trim();

      var badName = name.length < 2;
      var badEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      var badPhone = phone.replace(/\D/g, '').length < 9;
      var badInt = interest === '';
      var badNote = note.length < 10;

      setErr('cf-name', badName);
      setErr('cf-email', badEmail);
      setErr('cf-phone', badPhone);
      setErr('cf-interest', badInt);
      setErr('cf-note', badNote);

      if (badName || badEmail || badPhone || badInt || badNote) {
        if (feedback) {
          feedback.classList.remove('is-visible');
          feedback.innerHTML = '';
        }
        return;
      }

      var dict = window.RUPA_TRANSLATIONS[getSavedLang()] || window.RUPA_TRANSLATIONS.id;
      var label = intEl.options[intEl.selectedIndex].text;
      if (feedback) {
        feedback.innerHTML =
          '<strong>' + esc(dict.koleksi.successTitle) + '</strong>' +
          '<p style="margin:0.35rem 0 0.5rem;">' + esc(dict.koleksi.successBody) + '</p>' +
          '<div style="font-size:0.82rem;opacity:0.9;">' + esc(name) + ' · ' + esc(label) + '</div>';
        feedback.classList.add('is-visible');
        feedback.focus();
      }
      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLang();
    initMenu();
    initScroll();
    initCatalogFilter();
    initDetailVariants();
    initPalettePreview();
    initAccordion();
    initCatalogForm();
  });
})();
