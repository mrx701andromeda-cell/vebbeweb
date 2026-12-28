/**
 * PRADANA GROUP — D037
 * Script Interaksi Utama (Vanilla JS, tanpa dependensi eksternal)
 * Fitur:
 * - Pengalih bahasa bilingual ID / EN dengan persistensi localStorage
 * - Sinkronisasi metadata (<title>, description, og:title, og:description)
 * - Navigasi aktif & menu mobile responsif
 * - Tab solusi industri, accordion FAQ, validasi formulir demo
 * - Header scroll state & tombol Back to Top
 */

(function () {
  'use strict';

  var LANG_STORAGE_KEY = 'pradana_lang';
  var DEFAULT_LANG = 'id';

  function getNestedValue(obj, path) {
    if (!obj || !path) return undefined;
    var parts = path.split('.');
    var current = obj;
    for (var i = 0; i < parts.length; i++) {
      if (current && Object.prototype.hasOwnProperty.call(current, parts[i])) {
        current = current[parts[i]];
      } else {
        return undefined;
      }
    }
    return current;
  }

  function getSavedLang() {
    try {
      var saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'id' || saved === 'en') {
        return saved;
      }
    } catch (e) {
      // Abaikan jika storage tidak tersedia
    }
    return DEFAULT_LANG;
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (e) {
      // Abaikan jika storage tidak tersedia
    }
  }

  function updateMetaTags(dict, pageKey) {
    if (!dict || !dict.meta || !dict.meta[pageKey]) return;
    var meta = dict.meta[pageKey];
    document.title = meta.title;

    var descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.description);

    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }

  function applyLanguage(lang) {
    var allDict = window.PRADANA_TRANSLATIONS;
    if (!allDict || !allDict[lang]) return;
    var dict = allDict[lang];
    var pageKey = document.body.getAttribute('data-page') || 'home';

    document.documentElement.setAttribute('lang', lang);

    // Text / HTML content
    var textNodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      var key = el.getAttribute('data-i18n');
      var val = getNestedValue(dict, key);
      if (typeof val === 'string') {
        if (el.getAttribute('data-i18n-html') === 'true') {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    }

    // Placeholders
    var phNodes = document.querySelectorAll('[data-i18n-placeholder]');
    for (var p = 0; p < phNodes.length; p++) {
      var pEl = phNodes[p];
      var pVal = getNestedValue(dict, pEl.getAttribute('data-i18n-placeholder'));
      if (typeof pVal === 'string') {
        pEl.setAttribute('placeholder', pVal);
      }
    }

    // Image alt attributes
    var altNodes = document.querySelectorAll('[data-i18n-alt]');
    for (var a = 0; a < altNodes.length; a++) {
      var aEl = altNodes[a];
      var aVal = getNestedValue(dict, aEl.getAttribute('data-i18n-alt'));
      if (typeof aVal === 'string') {
        aEl.setAttribute('alt', aVal);
      }
    }

    // Aria labels
    var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
    for (var r = 0; r < ariaNodes.length; r++) {
      var rEl = ariaNodes[r];
      var rVal = getNestedValue(dict, rEl.getAttribute('data-i18n-aria'));
      if (typeof rVal === 'string') {
        rEl.setAttribute('aria-label', rVal);
      }
    }

    // WhatsApp links
    var waLinks = document.querySelectorAll('[data-wa-link]');
    var waHref = getNestedValue(dict, 'common.waHref');
    if (waHref) {
      for (var w = 0; w < waLinks.length; w++) {
        waLinks[w].setAttribute('href', waHref);
      }
    }

    // Language toggle button active state
    var langBtns = document.querySelectorAll('.lang-btn');
    for (var b = 0; b < langBtns.length; b++) {
      var btn = langBtns[b];
      var btnLang = btn.getAttribute('data-lang');
      var isActive = btnLang === lang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }

    // Update page metadata
    updateMetaTags(dict, pageKey);

    // Update open menu toggle aria-label state if needed
    var toggleBtn = document.querySelector('.menu-toggle');
    var mobileNav = document.querySelector('.mobile-nav');
    if (toggleBtn && mobileNav) {
      var isOpen = mobileNav.classList.contains('is-open');
      var labelKey = isOpen ? 'nav.menuClose' : 'nav.menuLabel';
      var labelVal = getNestedValue(dict, labelKey);
      if (labelVal) toggleBtn.setAttribute('aria-label', labelVal);
    }

    saveLang(lang);
  }

  function initLanguageSwitcher() {
    var langBtns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener('click', function () {
        var nextLang = this.getAttribute('data-lang');
        if (nextLang === 'id' || nextLang === 'en') {
          applyLanguage(nextLang);
        }
      });
    }
    applyLanguage(getSavedLang());
  }

  function initMobileMenu() {
    var toggle = document.querySelector('.menu-toggle');
    var drawer = document.querySelector('.mobile-nav');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';

      var lang = getSavedLang();
      var dict = window.PRADANA_TRANSLATIONS && window.PRADANA_TRANSLATIONS[lang];
      if (dict) {
        var key = open ? 'nav.menuClose' : 'nav.menuLabel';
        var val = getNestedValue(dict, key);
        if (val) toggle.setAttribute('aria-label', val);
      }

      var iconOpen = toggle.querySelector('.icon-open');
      var iconClose = toggle.querySelector('.icon-close');
      if (iconOpen && iconClose) {
        iconOpen.style.display = open ? 'none' : 'block';
        iconClose.style.display = open ? 'block' : 'none';
      }
    }

    toggle.addEventListener('click', function () {
      setOpen(!drawer.classList.contains('is-open'));
    });

    var links = drawer.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', function () {
        setOpen(false);
      });
    }

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initScrollChrome() {
    var header = document.querySelector('.site-header');
    var topBtn = document.querySelector('.fab-top');

    function handleScroll() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) {
        header.classList.toggle('is-scrolled', y > 24);
      }
      if (topBtn) {
        topBtn.classList.toggle('is-visible', y > 360);
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (topBtn) {
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function initTabs() {
    var tabBars = document.querySelectorAll('[data-tab-group]');
    for (var g = 0; g < tabBars.length; g++) {
      (function (bar) {
        var groupName = bar.getAttribute('data-tab-group');
        var buttons = bar.querySelectorAll('[data-tab-target]');
        var panels = document.querySelectorAll('[data-tab-panel="' + groupName + '"]');

        function activateTab(targetId) {
          for (var i = 0; i < buttons.length; i++) {
            var isMatch = buttons[i].getAttribute('data-tab-target') === targetId;
            buttons[i].classList.toggle('is-active', isMatch);
            buttons[i].setAttribute('aria-selected', isMatch ? 'true' : 'false');
          }
          for (var p = 0; p < panels.length; p++) {
            var panelMatch = panels[p].id === targetId;
            panels[p].classList.toggle('is-active', panelMatch);
            panels[p].hidden = !panelMatch;
          }
        }

        for (var b = 0; b < buttons.length; b++) {
          buttons[b].addEventListener('click', function () {
            activateTab(this.getAttribute('data-tab-target'));
          });
        }
      })(tabBars[g]);
    }
  }

  function initAccordions() {
    var items = document.querySelectorAll('.accordion-item');
    for (var i = 0; i < items.length; i++) {
      (function (item) {
        var trigger = item.querySelector('.accordion-trigger');
        if (!trigger) return;
        trigger.addEventListener('click', function () {
          var isOpen = item.classList.contains('is-open');
          item.classList.toggle('is-open', !isOpen);
          trigger.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
        });
      })(items[i]);
    }
  }

  function initConsultationForm() {
    var form = document.getElementById('consultation-form');
    if (!form) return;

    var feedback = document.getElementById('form-feedback');

    function setFieldError(fieldId, show) {
      var input = document.getElementById(fieldId);
      if (!input) return;
      var wrapper = input.closest('.field');
      if (wrapper) {
        wrapper.classList.toggle('has-error', show);
      }
      input.setAttribute('aria-invalid', show ? 'true' : 'false');
    }

    function escapeText(str) {
      var div = document.createElement('div');
      div.textContent = str;
      return div.innerHTML;
    }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();

      var name = (document.getElementById('cf-name').value || '').trim();
      var company = (document.getElementById('cf-company').value || '').trim();
      var email = (document.getElementById('cf-email').value || '').trim();
      var phone = (document.getElementById('cf-phone').value || '').trim();
      var serviceEl = document.getElementById('cf-service');
      var service = (serviceEl.value || '').trim();
      var message = (document.getElementById('cf-message').value || '').trim();

      var emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      var phoneDigits = phone.replace(/\D/g, '');
      var phoneValid = phoneDigits.length >= 9;

      var badName = name.length < 2;
      var badCompany = company.length < 2;
      var badEmail = !emailValid;
      var badPhone = !phoneValid;
      var badService = service === '';
      var badMsg = message.length < 15;

      setFieldError('cf-name', badName);
      setFieldError('cf-company', badCompany);
      setFieldError('cf-email', badEmail);
      setFieldError('cf-phone', badPhone);
      setFieldError('cf-service', badService);
      setFieldError('cf-message', badMsg);

      if (badName || badCompany || badEmail || badPhone || badService || badMsg) {
        if (feedback) {
          feedback.classList.remove('is-visible');
          feedback.innerHTML = '';
        }
        return;
      }

      var lang = getSavedLang();
      var dict = window.PRADANA_TRANSLATIONS[lang] || window.PRADANA_TRANSLATIONS.id;
      var selectedOptionText = serviceEl.options[serviceEl.selectedIndex].text;

      if (feedback) {
        feedback.innerHTML =
          '<strong>' + escapeText(dict.detail.successTitle) + '</strong>' +
          '<p style="margin:0.4rem 0 0.65rem;">' + escapeText(dict.detail.successBody) + '</p>' +
          '<div style="font-size:0.84rem;opacity:0.9;">' +
          escapeText(name) + ' · ' + escapeText(company) + ' · ' + escapeText(selectedOptionText) +
          '</div>';
        feedback.classList.add('is-visible');
        feedback.focus();
      }

      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLanguageSwitcher();
    initMobileMenu();
    initScrollChrome();
    initTabs();
    initAccordions();
    initConsultationForm();
  });
})();
