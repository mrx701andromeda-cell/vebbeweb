/**
 * JELAJAH SORA — D041
 * Script Interaksi Utama (Vanilla JS, tanpa dependensi eksternal)
 */

(function () {
  'use strict';

  var LANG_KEY = 'sora_lang';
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
    var all = window.SORA_TRANSLATIONS;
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
      var dict = window.SORA_TRANSLATIONS && window.SORA_TRANSLATIONS[getSavedLang()];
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
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 360);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (topBtn) {
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function initFilters() {
    var bars = document.querySelectorAll('[data-filter-group]');
    for (var g = 0; g < bars.length; g++) {
      (function (bar) {
        var group = bar.getAttribute('data-filter-group');
        var btns = bar.querySelectorAll('[data-filter]');
        var items = document.querySelectorAll('[data-filter-item="' + group + '"]');

        for (var b = 0; b < btns.length; b++) {
          btns[b].addEventListener('click', function () {
            var cat = this.getAttribute('data-filter');
            for (var i = 0; i < btns.length; i++) {
              var on = btns[i] === this;
              btns[i].classList.toggle('is-active', on);
              btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
            }
            for (var k = 0; k < items.length; k++) {
              var tags = (items[k].getAttribute('data-category') || '').split(' ');
              var show = cat === 'all' || tags.indexOf(cat) !== -1;
              items[k].classList.toggle('is-hidden', !show);
            }
          });
        }
      })(bars[g]);
    }
  }

  function initItinerary() {
    var items = document.querySelectorAll('.itinerary-item');
    for (var i = 0; i < items.length; i++) {
      (function (item) {
        var trigger = item.querySelector('.itinerary-trigger');
        if (!trigger) return;
        trigger.addEventListener('click', function () {
          var open = item.classList.contains('is-open');
          item.classList.toggle('is-open', !open);
          trigger.setAttribute('aria-expanded', !open ? 'true' : 'false');
        });
      })(items[i]);
    }
  }

  function initForm() {
    var form = document.getElementById('trip-form');
    if (!form) return;
    var feedback = document.getElementById('trip-feedback');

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
      var name = (document.getElementById('tf-name').value || '').trim();
      var email = (document.getElementById('tf-email').value || '').trim();
      var phone = (document.getElementById('tf-phone').value || '').trim();
      var pkgEl = document.getElementById('tf-package');
      var pkg = (pkgEl.value || '').trim();
      var guests = (document.getElementById('tf-guests').value || '').trim();
      var note = (document.getElementById('tf-note').value || '').trim();

      var badName = name.length < 2;
      var badEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      var badPhone = phone.replace(/\D/g, '').length < 9;
      var badPkg = pkg === '';
      var badNote = note.length < 10;

      setErr('tf-name', badName);
      setErr('tf-email', badEmail);
      setErr('tf-phone', badPhone);
      setErr('tf-package', badPkg);
      setErr('tf-note', badNote);

      if (badName || badEmail || badPhone || badPkg || badNote) {
        if (feedback) {
          feedback.classList.remove('is-visible');
          feedback.innerHTML = '';
        }
        return;
      }

      var dict = window.SORA_TRANSLATIONS[getSavedLang()] || window.SORA_TRANSLATIONS.id;
      var routeLabel = pkgEl.options[pkgEl.selectedIndex].text;
      if (feedback) {
        feedback.innerHTML =
          '<strong>' + esc(dict.itinerary.successTitle) + '</strong>' +
          '<p style="margin:0.35rem 0 0.55rem;">' + esc(dict.itinerary.successBody) + '</p>' +
          '<div style="font-size:0.84rem;opacity:0.9;">' +
          esc(name) + ' · ' + esc(routeLabel) + (guests ? ' · ' + esc(guests) : '') +
          '</div>';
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
    initFilters();
    initItinerary();
    initForm();
  });
})();
