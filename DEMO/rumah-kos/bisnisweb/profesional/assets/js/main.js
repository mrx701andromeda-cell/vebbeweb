(function () {
  var STORAGE_KEY = 'kamar_kawan_lang';
  var U = window.KamarUtils;
  var T = window.KAMAR_TRANSLATIONS || { id: {}, en: {} };
  var currentLang = 'id';

  function getSavedLang() {
    try {
      return U.normalizeLang(window.localStorage.getItem(STORAGE_KEY));
    } catch (e) {
      return 'id';
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, U.normalizeLang(lang));
    } catch (e) {
      /* ignore storage restrictions */
    }
  }

  function tr(key, fallback) {
    var dict = T[currentLang] || {};
    if (Object.prototype.hasOwnProperty.call(dict, key)) {
      return dict[key];
    }
    var fallbackDict = T.id || {};
    if (Object.prototype.hasOwnProperty.call(fallbackDict, key)) {
      return fallbackDict[key];
    }
    return fallback !== undefined ? fallback : key;
  }

  function applyTranslations(lang) {
    currentLang = U.normalizeLang(lang);
    document.documentElement.lang = currentLang;

    var titleKey = document.body.getAttribute('data-page-title-key');
    if (titleKey) {
      document.title = tr(titleKey, document.title);
    }
    var descKey = document.body.getAttribute('data-page-desc-key');
    if (descKey) {
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', tr(descKey, metaDesc.getAttribute('content')));
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = tr(el.getAttribute('data-i18n'));
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = tr(el.getAttribute('data-i18n-html'));
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', tr(el.getAttribute('data-i18n-placeholder')));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', tr(el.getAttribute('data-i18n-aria')));
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var isActive = btn.getAttribute('data-lang-btn') === currentLang;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      btn.classList.toggle('is-active', isActive);
    });

    updateEstimator();
    updateFilterCounts();
    updateTestimonial();
    if (typeof updateLightboxCaption === 'function') {
      updateLightboxCaption();
    }
  }

  function initLangSwitch() {
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-lang-btn');
        saveLang(next);
        applyTranslations(next);
      });
    });
  }

  function initDropdownAndMobileMenu() {
    document.querySelectorAll('.nav-dropdown').forEach(function (wrap) {
      var toggle = wrap.querySelector('.dropdown-toggle');
      if (!toggle) return;
      toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = wrap.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });

    document.addEventListener('click', function () {
      document.querySelectorAll('.nav-dropdown.is-open').forEach(function (wrap) {
        wrap.classList.remove('is-open');
        var toggle = wrap.querySelector('.dropdown-toggle');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      });
    });

    var drawer = document.querySelector('#mobile-drawer');
    var openBtn = document.querySelector('.mobile-menu-toggle');
    var closeBtn = document.querySelector('.mobile-drawer-close');
    var backdrop = document.querySelector('.mobile-drawer-backdrop');

    function setDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (openBtn) openBtn.addEventListener('click', function () { setDrawer(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
    if (backdrop) backdrop.addEventListener('click', function () { setDrawer(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        setDrawer(false);
      }
    });
  }

  function updateFilterCounts() {
    document.querySelectorAll('[data-filter-group]').forEach(function (group) {
      var countEl = group.querySelector('[data-filter-count]');
      if (!countEl) return;
      var items = group.querySelectorAll('[data-filter-item]');
      var visible = 0;
      items.forEach(function (item) {
        if (!item.hidden) visible += 1;
      });
      var unitKey = countEl.getAttribute('data-unit-key') || 'filter.items';
      countEl.textContent = tr('filter.showing', 'Menampilkan') + ' ' + visible + ' ' + tr(unitKey, 'item');
    });
  }

  function initFilters() {
    document.querySelectorAll('[data-filter-group]').forEach(function (group) {
      var buttons = group.querySelectorAll('[data-filter-btn]');
      var items = group.querySelectorAll('[data-filter-item]');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = btn.getAttribute('data-filter-btn');
          buttons.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          items.forEach(function (item) {
            var cats = String(item.getAttribute('data-category') || '').toLowerCase().split(/\s+/);
            item.hidden = target !== 'all' && cats.indexOf(target.toLowerCase()) === -1;
          });
          updateFilterCounts();
        });
      });
    });
  }

  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (tabsWrap) {
      var buttons = tabsWrap.querySelectorAll('[data-tab-btn]');
      var panels = tabsWrap.querySelectorAll('[data-tab-panel]');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-tab-btn');
          buttons.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          panels.forEach(function (p) {
            p.hidden = p.getAttribute('data-tab-panel') !== id;
          });
        });
      });
    });
  }

  function initAccordions() {
    document.querySelectorAll('.accordion-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var expanded = trigger.getAttribute('aria-expanded') === 'true';
        var body = document.getElementById(trigger.getAttribute('aria-controls'));
        var icon = trigger.querySelector('.accordion-icon');
        trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        if (body) body.hidden = expanded;
        if (icon) icon.textContent = expanded ? '+' : '−';
      });
    });
  }

  function updateEstimator() {
    var calc = document.querySelector('[data-rent-calc]');
    if (!calc) return;
    var roomSelect = calc.querySelector('[data-calc-room]');
    var monthsInput = calc.querySelector('[data-calc-months]');
    var carCheck = calc.querySelector('[data-calc-car]');
    var laundryCheck = calc.querySelector('[data-calc-laundry]');
    if (!roomSelect || !monthsInput) return;

    var res = U.estimateRentCost({
      monthlyRate: Number(roomSelect.value),
      months: Number(monthsInput.value),
      addCar: carCheck ? carCheck.checked : false,
      addLaundry: laundryCheck ? laundryCheck.checked : false
    });

    var setVal = function (sel, text) {
      var el = calc.querySelector(sel);
      if (el) el.textContent = text;
    };

    setVal('[data-calc-base]', U.formatIDR(res.baseSubtotal));
    setVal('[data-calc-discount]', res.discountAmount > 0
      ? '− ' + U.formatIDR(res.discountAmount) + ' (' + Math.round(res.discountRate * 100) + '%)'
      : U.formatIDR(0));
    setVal('[data-calc-addons]', U.formatIDR(res.addonsTotal));
    setVal('[data-calc-deposit]', U.formatIDR(res.deposit));
    setVal('[data-calc-total]', U.formatIDR(res.grandTotal));

    var waBtn = calc.querySelector('[data-calc-wa]');
    if (waBtn) {
      var roomLabel = roomSelect.options[roomSelect.selectedIndex].text;
      var msg = currentLang === 'en'
        ? 'Hello Kamar Kawan, I would like to confirm availability for ' + roomLabel + ' (' + res.months + ' months). Sample estimate: ' + U.formatIDR(res.grandTotal) + '.'
        : 'Halo Kamar Kawan, saya ingin menanyakan ketersediaan ' + roomLabel + ' untuk ' + res.months + ' bulan. Estimasi demo: ' + U.formatIDR(res.grandTotal) + '.';
      waBtn.setAttribute('href', U.buildWhatsAppUrl(U.DEMO_WA_PHONE, msg));
    }
  }

  function initEstimator() {
    var calc = document.querySelector('[data-rent-calc]');
    if (!calc) return;
    calc.querySelectorAll('input, select').forEach(function (el) {
      el.addEventListener('input', updateEstimator);
      el.addEventListener('change', updateEstimator);
    });
    updateEstimator();
  }

  var testimonialIdx = 0;
  var TESTIMONIALS = [
    { quoteKey: 'testi.1.quote', authorKey: 'testi.1.author', roleKey: 'testi.1.role' },
    { quoteKey: 'testi.2.quote', authorKey: 'testi.2.author', roleKey: 'testi.2.role' },
    { quoteKey: 'testi.3.quote', authorKey: 'testi.3.author', roleKey: 'testi.3.role' }
  ];

  function updateTestimonial() {
    var box = document.querySelector('[data-testimonial-slider]');
    if (!box) return;
    var item = TESTIMONIALS[testimonialIdx % TESTIMONIALS.length];
    var q = box.querySelector('[data-testi-quote]');
    var a = box.querySelector('[data-testi-author]');
    var r = box.querySelector('[data-testi-role]');
    var c = box.querySelector('[data-testi-count]');
    if (q) q.textContent = tr(item.quoteKey);
    if (a) a.textContent = tr(item.authorKey);
    if (r) r.textContent = tr(item.roleKey);
    if (c) c.textContent = (testimonialIdx + 1) + ' / ' + TESTIMONIALS.length;
  }

  function initTestimonialSlider() {
    var box = document.querySelector('[data-testimonial-slider]');
    if (!box) return;
    var prev = box.querySelector('[data-testi-prev]');
    var next = box.querySelector('[data-testi-next]');
    if (prev) prev.addEventListener('click', function () {
      testimonialIdx = (testimonialIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
      updateTestimonial();
    });
    if (next) next.addEventListener('click', function () {
      testimonialIdx = (testimonialIdx + 1) % TESTIMONIALS.length;
      updateTestimonial();
    });
    updateTestimonial();
  }

  var lightboxItems = [];
  var lightboxIdx = 0;
  var updateLightboxCaption = null;

  function initLightbox() {
    var modal = document.querySelector('#lightbox');
    var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-src]'));
    if (!modal || !triggers.length) return;

    lightboxItems = triggers.map(function (btn) {
      return {
        src: btn.getAttribute('data-lightbox-src'),
        capKey: btn.getAttribute('data-lightbox-cap-key'),
        alt: btn.querySelector('img') ? btn.querySelector('img').getAttribute('alt') : ''
      };
    });

    var imgEl = modal.querySelector('[data-lightbox-img]');
    var capEl = modal.querySelector('[data-lightbox-cap]');
    var countEl = modal.querySelector('[data-lightbox-count]');
    var closeBtn = modal.querySelector('[data-lightbox-close]');
    var prevBtn = modal.querySelector('[data-lightbox-prev]');
    var nextBtn = modal.querySelector('[data-lightbox-next]');

    updateLightboxCaption = function () {
      if (!modal.classList.contains('is-open')) return;
      var item = lightboxItems[lightboxIdx];
      if (!item) return;
      if (capEl) capEl.textContent = tr(item.capKey, item.alt);
      if (countEl) countEl.textContent = (lightboxIdx + 1) + ' / ' + lightboxItems.length;
    };

    function show(idx) {
      lightboxIdx = (idx + lightboxItems.length) % lightboxItems.length;
      var item = lightboxItems[lightboxIdx];
      if (imgEl) {
        imgEl.setAttribute('src', item.src);
        imgEl.setAttribute('alt', item.alt);
      }
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      updateLightboxCaption();
    }

    function close() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    triggers.forEach(function (btn, i) {
      btn.addEventListener('click', function () { show(i); });
    });
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', function () { show(lightboxIdx - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { show(lightboxIdx + 1); });
    modal.addEventListener('click', function (e) {
      if (e.target === modal) close();
    });
    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(lightboxIdx - 1);
      if (e.key === 'ArrowRight') show(lightboxIdx + 1);
    });
  }

  function initInquiryForm() {
    var form = document.querySelector('#inquiry-form');
    var summary = document.querySelector('#inquiry-summary');
    if (!form || !summary) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = {
        name: form.name.value,
        phone: form.phone.value,
        email: form.email ? form.email.value : '',
        roomType: form.roomType ? form.roomType.value : '',
        moveInDate: form.moveInDate.value,
        duration: form.duration ? form.duration.value : '1',
        notes: form.notes ? form.notes.value : ''
      };

      form.querySelectorAll('.field-error').forEach(function (el) { el.textContent = ''; });
      var result = U.validateAvailabilityForm(data);
      if (!result.valid) {
        Object.keys(result.errors).forEach(function (field) {
          var errEl = form.querySelector('[data-error-for="' + field + '"]');
          if (errEl) errEl.textContent = tr(result.errors[field]);
        });
        summary.hidden = true;
        return;
      }

      var setText = function (sel, val) {
        var el = summary.querySelector(sel);
        if (el) el.textContent = val;
      };
      setText('[data-sum-name]', data.name.trim());
      setText('[data-sum-phone]', data.phone.trim());
      setText('[data-sum-room]', data.roomType);
      setText('[data-sum-date]', data.moveInDate);
      setText('[data-sum-duration]', data.duration + ' ' + tr('unit.months', 'bulan'));

      var msg = currentLang === 'en'
        ? 'Hello Kamar Kawan, I would like to confirm unit availability & schedule a visit.\nName: ' + data.name.trim() + '\nPhone: ' + data.phone.trim() + '\nRoom: ' + data.roomType + '\nMove-in: ' + data.moveInDate + '\nDuration: ' + data.duration + ' months' + (data.notes ? '\nNotes: ' + data.notes.trim() : '')
        : 'Halo Kamar Kawan, saya ingin mengonfirmasi ketersediaan kamar & jadwal survei.\nNama: ' + data.name.trim() + '\nWhatsApp: ' + data.phone.trim() + '\nTipe Kamar: ' + data.roomType + '\nRencana Masuk: ' + data.moveInDate + '\nDurasi: ' + data.duration + ' bulan' + (data.notes ? '\nCatatan: ' + data.notes.trim() : '');

      var waLink = summary.querySelector('[data-sum-wa]');
      if (waLink) waLink.setAttribute('href', U.buildWhatsAppUrl(U.DEMO_WA_PHONE, msg));
      summary.hidden = false;
      summary.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  function initBackToTop() {
    var btn = document.querySelector('.fab-top');
    if (!btn) return;
    window.addEventListener('scroll', function () {
      btn.classList.toggle('is-visible', window.scrollY > 360);
    }, { passive: true });
    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initImageFallback() {
    document.querySelectorAll('img').forEach(function (img) {
      img.addEventListener('error', function () {
        if (img.parentElement) img.parentElement.classList.add('img-fallback');
        img.style.opacity = '0.12';
      }, { once: true });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLangSwitch();
    initDropdownAndMobileMenu();
    initFilters();
    initTabs();
    initAccordions();
    initEstimator();
    initTestimonialSlider();
    initLightbox();
    initInquiryForm();
    initBackToTop();
    initImageFallback();
    applyTranslations(getSavedLang());
  });
})();
