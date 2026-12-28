/**
 * Lauk Loka — Main Interactive Controller (Pure Vanilla JS)
 * Handles: bilingual ID/EN persistence, active nav, dropdown, mobile drawer,
 * menu filters, interactive tabs, dish add-on estimator, drink price modifiers,
 * testimonial slider, FAQ accordion, gallery lightbox, reservation & catering
 * non-automatic request forms, scroll reveal, back-to-top, and image fallback.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'lauk_loka_lang';
  const utils = window.LaukLokaUtils;
  const dict = window.LAUK_LOKA_TRANSLATIONS || { id: {}, en: {} };
  let currentLang = 'id';

  function t(key) {
    const langPack = dict[currentLang] || dict.id || {};
    return Object.prototype.hasOwnProperty.call(langPack, key) ? langPack[key] : (dict.id[key] || key);
  }

  function readStoredLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return utils.normalizeLang(saved);
    } catch (_) {
      return 'id';
    }
  }

  function storeLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
  }

  function applyTranslations(lang) {
    currentLang = utils.normalizeLang(lang);
    document.documentElement.lang = currentLang;

    // Text content
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    // Aria labels
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });

    // Meta title & description per page
    const pageKey = document.body.getAttribute('data-page-meta');
    if (pageKey) {
      const titleKey = `meta.${pageKey}.title`;
      const descKey = `meta.${pageKey}.desc`;
      if (dict[currentLang][titleKey]) document.title = dict[currentLang][titleKey];
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && dict[currentLang][descKey]) metaDesc.setAttribute('content', dict[currentLang][descKey]);
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle && dict[currentLang][titleKey]) ogTitle.setAttribute('content', dict[currentLang][titleKey]);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc && dict[currentLang][descKey]) ogDesc.setAttribute('content', dict[currentLang][descKey]);
    }

    // Update language switch pressed states
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const target = btn.getAttribute('data-lang-btn');
      btn.setAttribute('aria-pressed', target === currentLang ? 'true' : 'false');
    });

    // Refresh dynamic widgets that include localized strings
    updateFilterCount();
    updateDishConfigurator();
    updateDrinkPrices();
    updateCateringEstimate();
    updateLightboxCaption();
    updateFloatingWaHref();
  }

  function updateFloatingWaHref() {
    const waLink = document.querySelector('.fab-wa');
    if (!waLink) return;
    const msg = currentLang === 'en'
      ? 'Hello Lauk Loka, I would like to ask about menu options and table availability.'
      : 'Halo Lauk Loka, saya ingin bertanya tentang menu dan ketersediaan meja.';
    waLink.setAttribute('href', utils.buildWhatsAppUrl(utils.DEMO_WA_PHONE, msg));
  }

  /* Language Toggle */
  function initLangSwitch() {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = utils.normalizeLang(btn.getAttribute('data-lang-btn'));
        storeLang(next);
        applyTranslations(next);
      });
    });
  }

  /* Desktop Dropdown Menu */
  function initDropdown() {
    const dropdown = document.querySelector('.nav-dropdown');
    if (!dropdown) return;
    const trigger = dropdown.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;

    function setOpen(open) {
      dropdown.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(!dropdown.classList.contains('is-open'));
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) setOpen(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  /* Mobile Drawer Navigation */
  function initMobileDrawer() {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;
    const closeBtn = drawer.querySelector('.mobile-drawer-close');

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.style.overflow = open ? 'hidden' : '';
      if (open && closeBtn) closeBtn.focus();
    }

    toggle.addEventListener('click', () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) setOpen(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
    });
  }

  /* Menu Category Filter */
  let activeMenuCategory = 'all';
  function updateFilterCount() {
    const countEl = document.querySelector('[data-filter-count]');
    if (!countEl) return;
    const cards = Array.from(document.querySelectorAll('[data-menu-item]'));
    const visible = cards.filter((c) => !c.hidden).length;
    countEl.textContent = `${t('menu.count_prefix')} ${visible} ${t('menu.count_suffix')}`;
  }

  function initMenuFilter() {
    const buttons = document.querySelectorAll('[data-filter-btn]');
    const cards = Array.from(document.querySelectorAll('[data-menu-item]'));
    if (!buttons.length || !cards.length) return;

    function applyFilter(category) {
      activeMenuCategory = category;
      const items = cards.map((el) => ({ el, category: el.getAttribute('data-category') || '' }));
      const matched = new Set(utils.filterItemsByCategory(items, category).map((m) => m.el));
      cards.forEach((el) => {
        el.hidden = !matched.has(el);
      });
      buttons.forEach((btn) => {
        const isActive = btn.getAttribute('data-filter-btn') === category;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
      updateFilterCount();
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.getAttribute('data-filter-btn') || 'all'));
    });

    applyFilter('all');
  }

  /* Interactive Tabs */
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach((group) => {
      const tabs = Array.from(group.querySelectorAll('[role="tab"]'));
      const panels = Array.from(group.querySelectorAll('[role="tabpanel"]'));
      if (!tabs.length) return;

      function activate(targetId) {
        tabs.forEach((tab) => {
          const active = tab.getAttribute('aria-controls') === targetId;
          tab.setAttribute('aria-selected', active ? 'true' : 'false');
          tab.classList.toggle('is-active', active);
        });
        panels.forEach((panel) => {
          panel.hidden = panel.id !== targetId;
        });
      }

      tabs.forEach((tab) => {
        tab.addEventListener('click', () => {
          activate(tab.getAttribute('aria-controls'));
          updateDishConfigurator();
        });
      });

      const initial = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0];
      if (initial) activate(initial.getAttribute('aria-controls'));
    });
  }

  /* Dish Detail Add-On & Quantity Estimator */
  function updateDishConfigurator() {
    document.querySelectorAll('[data-dish-panel]').forEach((panel) => {
      const basePrice = Number(panel.getAttribute('data-base-price')) || 0;
      const qtyInput = panel.querySelector('[data-dish-qty]');
      const checks = Array.from(panel.querySelectorAll('[data-addon-price]:checked'));
      const addons = checks.map((c) => Number(c.getAttribute('data-addon-price')) || 0);
      const total = utils.calculateDishTotal(basePrice, addons, qtyInput ? qtyInput.value : 1);
      const out = panel.querySelector('[data-dish-total]');
      if (out) out.textContent = utils.formatIDR(total);
    });
  }

  function initDishConfigurator() {
    const panels = document.querySelectorAll('[data-dish-panel]');
    if (!panels.length) return;
    panels.forEach((panel) => {
      panel.querySelectorAll('[data-addon-price], [data-dish-qty]').forEach((input) => {
        input.addEventListener('change', updateDishConfigurator);
        input.addEventListener('input', updateDishConfigurator);
      });
    });
    updateDishConfigurator();
  }

  /* Drink Size / Temperature Price Modifier */
  let drinkSize = 'regular';
  let drinkTemp = 'hot';

  function updateDrinkPrices() {
    const cards = document.querySelectorAll('[data-drink-price]');
    if (!cards.length) return;
    cards.forEach((el) => {
      const base = Number(el.getAttribute('data-drink-price')) || 0;
      el.textContent = utils.formatIDR(utils.calculateDrinkPrice(base, drinkSize, drinkTemp));
    });
  }

  function initDrinkControls() {
    const sizeBtns = document.querySelectorAll('[data-drink-size]');
    const tempBtns = document.querySelectorAll('[data-drink-temp]');
    if (!sizeBtns.length && !tempBtns.length) return;

    sizeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        drinkSize = btn.getAttribute('data-drink-size') || 'regular';
        sizeBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        updateDrinkPrices();
      });
    });

    tempBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        drinkTemp = btn.getAttribute('data-drink-temp') || 'hot';
        tempBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        updateDrinkPrices();
      });
    });

    updateDrinkPrices();
  }

  /* Testimonial Slider */
  function initSlider() {
    document.querySelectorAll('[data-slider]').forEach((slider) => {
      const slides = Array.from(slider.querySelectorAll('.slide-item'));
      const prevBtn = slider.querySelector('[data-slide-prev]');
      const nextBtn = slider.querySelector('[data-slide-next]');
      const status = slider.querySelector('[data-slide-status]');
      if (!slides.length) return;
      let index = 0;

      function render() {
        slides.forEach((s, i) => {
          const active = i === index;
          s.classList.toggle('is-active', active);
          s.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
        if (status) status.textContent = `${index + 1} / ${slides.length}`;
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          index = (index - 1 + slides.length) % slides.length;
          render();
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          index = (index + 1) % slides.length;
          render();
        });
      }
      render();
    });
  }

  /* FAQ Accordion */
  function initAccordion() {
    document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const panelId = trigger.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        panel.hidden = expanded;
      });
    });
  }

  /* Interactive Gallery Lightbox */
  let lightboxItems = [];
  let lightboxIndex = 0;

  function updateLightboxCaption() {
    const lightbox = document.getElementById('gallery-lightbox');
    if (!lightbox || !lightboxItems.length) return;
    const item = lightboxItems[lightboxIndex];
    const capEl = lightbox.querySelector('[data-lightbox-caption]');
    const countEl = lightbox.querySelector('[data-lightbox-counter]');
    if (capEl && item.capKey) capEl.textContent = t(item.capKey);
    if (countEl) countEl.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
  }

  function initLightbox() {
    const lightbox = document.getElementById('gallery-lightbox');
    const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
    if (!lightbox || !triggers.length) return;

    const imgEl = lightbox.querySelector('[data-lightbox-img]');
    const closeBtn = lightbox.querySelector('[data-lightbox-close]');
    const prevBtn = lightbox.querySelector('[data-lightbox-prev]');
    const nextBtn = lightbox.querySelector('[data-lightbox-next]');

    lightboxItems = triggers.map((btn) => ({
      src: btn.getAttribute('data-lightbox-src'),
      alt: btn.getAttribute('data-lightbox-alt') || 'Lauk Loka',
      capKey: btn.getAttribute('data-lightbox-cap-key') || '',
    }));

    function show(idx) {
      lightboxIndex = (idx + lightboxItems.length) % lightboxItems.length;
      const item = lightboxItems[lightboxIndex];
      if (imgEl) {
        imgEl.setAttribute('src', item.src);
        imgEl.setAttribute('alt', item.alt);
      }
      updateLightboxCaption();
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    triggers.forEach((btn, idx) => btn.addEventListener('click', () => show(idx)));
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', () => show(lightboxIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => show(lightboxIndex + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) close();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(lightboxIndex - 1);
      if (e.key === 'ArrowRight') show(lightboxIndex + 1);
    });
  }

  /* Reservation Request Form (Frontend Demo Only) */
  function clearFormErrors(form) {
    form.querySelectorAll('[data-error-for]').forEach((el) => {
      el.textContent = '';
    });
  }

  function showFormErrors(form, errors) {
    Object.entries(errors).forEach(([field, errKey]) => {
      const slot = form.querySelector(`[data-error-for="${field}"]`);
      if (slot) slot.textContent = t(`err.${errKey}`);
    });
  }

  function renderSummaryRows(container, rows) {
    container.innerHTML = '';
    rows.forEach(([label, value]) => {
      const row = document.createElement('div');
      row.className = 'summary-row';
      const k = document.createElement('span');
      k.textContent = label;
      const v = document.createElement('strong');
      v.textContent = value;
      row.appendChild(k);
      row.appendChild(v);
      container.appendChild(row);
    });
  }

  function initReservationForm() {
    const form = document.getElementById('reservation-form');
    const summary = document.getElementById('reservation-summary');
    if (!form || !summary) return;

    const list = summary.querySelector('[data-summary-list]');
    const waBtn = summary.querySelector('[data-summary-wa]');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearFormErrors(form);

      const areaSelect = form.elements.namedItem('area');
      const data = {
        name: form.elements.namedItem('name').value,
        phone: form.elements.namedItem('phone').value,
        date: form.elements.namedItem('date').value,
        time: form.elements.namedItem('time').value,
        guests: form.elements.namedItem('guests').value,
        area: areaSelect.value,
        notes: form.elements.namedItem('notes').value.trim(),
      };

      const check = utils.validateReservationInput(data);
      if (!check.valid) {
        showFormErrors(form, check.errors);
        summary.hidden = true;
        return;
      }

      const areaLabel = areaSelect.options[areaSelect.selectedIndex]?.text || data.area;
      const rows = [
        [t('sum.name'), data.name.trim()],
        [t('sum.phone'), data.phone.trim()],
        [t('sum.date'), data.date],
        [t('sum.time'), `${data.time} WIB`],
        [t('sum.guests'), `${data.guests}`],
        [t('sum.area'), areaLabel],
      ];
      if (data.notes) rows.push([t('sum.notes'), data.notes]);

      renderSummaryRows(list, rows);
      const waMsg = currentLang === 'en'
        ? `Hello Lauk Loka, I would like to request a table reservation:\n- Name: ${data.name.trim()}\n- WhatsApp: ${data.phone.trim()}\n- Date: ${data.date}\n- Time: ${data.time} WIB\n- Guests: ${data.guests}\n- Area: ${areaLabel}${data.notes ? `\n- Notes: ${data.notes}` : ''}`
        : `Halo Lauk Loka, saya ingin mengajukan permintaan reservasi meja:\n- Nama: ${data.name.trim()}\n- WhatsApp: ${data.phone.trim()}\n- Tanggal: ${data.date}\n- Jam: ${data.time} WIB\n- Jumlah Tamu: ${data.guests}\n- Area: ${areaLabel}${data.notes ? `\n- Catatan: ${data.notes}` : ''}`;

      if (waBtn) waBtn.setAttribute('href', utils.buildWhatsAppUrl(utils.DEMO_WA_PHONE, waMsg));
      summary.hidden = false;
      summary.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  /* Catering Quote Form & Live Estimator */
  function getCateringRate(pkgKey) {
    if (pkgKey === 'family') return 195000;
    if (pkgKey === 'box') return 78000;
    return 165000;
  }

  function updateCateringEstimate() {
    const form = document.getElementById('catering-form');
    if (!form) return;
    const pkg = form.elements.namedItem('pkg')?.value || 'buffet';
    const guests = form.elements.namedItem('guests')?.value || 30;
    const canape = Boolean(form.elements.namedItem('canape')?.checked);
    const out = document.querySelector('[data-catering-estimate]');
    if (out) {
      out.textContent = utils.formatIDR(utils.calculateCateringEstimate(getCateringRate(pkg), guests, canape));
    }
  }

  function initCateringForm() {
    const form = document.getElementById('catering-form');
    const summary = document.getElementById('catering-summary');
    if (!form || !summary) return;

    const list = summary.querySelector('[data-summary-list]');
    const waBtn = summary.querySelector('[data-summary-wa]');

    ['pkg', 'guests', 'canape'].forEach((name) => {
      const field = form.elements.namedItem(name);
      if (field) {
        field.addEventListener('change', updateCateringEstimate);
        field.addEventListener('input', updateCateringEstimate);
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearFormErrors(form);

      const pkgSelect = form.elements.namedItem('pkg');
      const data = {
        name: form.elements.namedItem('name').value,
        phone: form.elements.namedItem('phone').value,
        date: form.elements.namedItem('date').value,
        guests: form.elements.namedItem('guests').value,
        pkg: pkgSelect.value,
        canape: Boolean(form.elements.namedItem('canape').checked),
        notes: form.elements.namedItem('notes').value.trim(),
      };

      const check = utils.validateCateringInput(data);
      if (!check.valid) {
        showFormErrors(form, check.errors);
        summary.hidden = true;
        return;
      }

      const pkgLabel = pkgSelect.options[pkgSelect.selectedIndex]?.text || data.pkg;
      const estimate = utils.formatIDR(
        utils.calculateCateringEstimate(getCateringRate(data.pkg), data.guests, data.canape)
      );
      const rows = [
        [t('sum.name'), data.name.trim()],
        [t('sum.phone'), data.phone.trim()],
        [t('sum.date'), data.date],
        [t('sum.guests'), `${data.guests}`],
        [t('sum.pkg'), pkgLabel],
        [t('sum.canape'), data.canape ? t('sum.yes') : t('sum.no')],
        [t('sum.estimate'), estimate],
      ];
      if (data.notes) rows.push([t('sum.notes'), data.notes]);

      renderSummaryRows(list, rows);
      const waMsg = currentLang === 'en'
        ? `Hello Lauk Loka, I would like a catering quote:\n- Contact: ${data.name.trim()}\n- Event Date: ${data.date}\n- Guests: ${data.guests}\n- Package: ${pkgLabel}\n- Welcome Bites: ${data.canape ? 'Yes' : 'No'}\n- Initial Estimate: ${estimate}${data.notes ? `\n- Notes: ${data.notes}` : ''}`
        : `Halo Lauk Loka, saya ingin meminta penawaran catering:\n- Nama: ${data.name.trim()}\n- Tanggal Acara: ${data.date}\n- Jumlah Tamu: ${data.guests}\n- Paket: ${pkgLabel}\n- Kudapan Pembuka: ${data.canape ? 'Ya' : 'Tidak'}\n- Estimasi Awal: ${estimate}${data.notes ? `\n- Catatan: ${data.notes}` : ''}`;

      if (waBtn) waBtn.setAttribute('href', utils.buildWhatsAppUrl(utils.DEMO_WA_PHONE, waMsg));
      summary.hidden = false;
      summary.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    updateCateringEstimate();
  }

  /* Scroll Reveal & Back To Top */
  function initScrollUi() {
    document.documentElement.classList.add('js-enabled');
    const reveals = Array.from(document.querySelectorAll('[data-reveal]'));
    if ('IntersectionObserver' in window && reveals.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      reveals.forEach((el) => observer.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }

    const topBtn = document.querySelector('.fab-top');
    if (topBtn) {
      const syncTop = () => topBtn.classList.toggle('is-visible', window.scrollY > 360);
      window.addEventListener('scroll', syncTop, { passive: true });
      syncTop();
      topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
  }

  /* Resilient Image Fallback */
  function initImageFallbacks() {
    document.querySelectorAll('.media-frame img').forEach((img) => {
      const markBroken = () => {
        img.closest('.media-frame')?.classList.add('is-broken');
      };
      if (img.complete && img.naturalWidth === 0) markBroken();
      img.addEventListener('error', markBroken);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initLangSwitch();
    initDropdown();
    initMobileDrawer();
    initMenuFilter();
    initTabs();
    initDishConfigurator();
    initDrinkControls();
    initSlider();
    initAccordion();
    initLightbox();
    initReservationForm();
    initCateringForm();
    initScrollUi();
    initImageFallbacks();

    applyTranslations(readStoredLang());
  });
})();
