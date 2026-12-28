/* ==========================================================================
   SAMBAL SORE — Main Interactive Script
   Fitur: Bilingual ID/EN, Sticky Nav & Dropdowns, Mobile Drawer, Filter Rail,
          Interactive Tabs, Testimonial Slider, FAQ Accordion, Lightbox 14 Foto,
          Dish Detail Switcher + Price Estimator, Validation Forms + WA Draft,
          Scroll Reveal, Back to Top.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'sambal_sore_lang';
  const WA_NUMBER = '6281200000860'; // Nomor demo — ganti di sini & di HTML
  const dict = window.SAMBAL_SORE_TRANSLATIONS || {};

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    return (saved === 'en' || saved === 'id') ? saved : 'id';
  }

  function t(key, lang) {
    const active = lang || getLang();
    return (dict[active] && dict[active][key]) || (dict.id && dict.id[key]) || key;
  }

  function formatRupiah(num) {
    return 'Rp' + Number(num).toLocaleString('id-ID');
  }

  /* ------------------------------------------------------------------------
     1. Bilingual Switcher Engine
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    const valid = (lang === 'en') ? 'en' : 'id';
    localStorage.setItem(STORAGE_KEY, valid);
    document.documentElement.lang = valid;

    // Update text content
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const val = t(key, valid);
      if (val && val !== key) el.textContent = val;
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(key, valid));
    });

    // Update aria-labels
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', t(key, valid));
    });

    // Update inline bilingual data attributes (for catalog/gallery items)
    document.querySelectorAll('[data-text-id][data-text-en]').forEach(function (el) {
      el.textContent = valid === 'en' ? el.getAttribute('data-text-en') : el.getAttribute('data-text-id');
    });

    // Update page <title> & <meta name="description">
    const pageKey = document.body.getAttribute('data-page-key');
    if (pageKey) {
      const titleKey = 'page.' + pageKey + '.title';
      const descKey = 'page.' + pageKey + '.desc';
      if (dict[valid] && dict[valid][titleKey]) {
        document.title = dict[valid][titleKey];
      }
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && dict[valid] && dict[valid][descKey]) {
        metaDesc.setAttribute('content', dict[valid][descKey]);
      }
    }

    // Update active state on all language buttons
    document.querySelectorAll('[data-lang-switch]').forEach(function (btn) {
      const isMatch = btn.getAttribute('data-lang-switch') === valid;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    // Re-render dish detail page if present
    if (document.getElementById('detail-showcase')) {
      renderDishDetail(window.__activeDishId);
    }

    // Update menu count label if present
    updateFilterCounts();
  }

  function initLanguage() {
    document.querySelectorAll('[data-lang-switch]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(btn.getAttribute('data-lang-switch'));
      });
    });
    applyLanguage(getLang());
  }

  /* ------------------------------------------------------------------------
     2. Desktop Dropdowns & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    // Desktop dropdown toggle for click/keyboard users
    document.querySelectorAll('.nav-item').forEach(function (item) {
      const trigger = item.querySelector('.nav-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function (e) {
        e.stopPropagation();
        const willOpen = !item.classList.contains('is-open');
        document.querySelectorAll('.nav-item.is-open').forEach(function (o) {
          o.classList.remove('is-open');
          const tr = o.querySelector('.nav-trigger');
          if (tr) tr.setAttribute('aria-expanded', 'false');
        });
        item.classList.toggle('is-open', willOpen);
        trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });

    document.addEventListener('click', function () {
      document.querySelectorAll('.nav-item.is-open').forEach(function (o) {
        o.classList.remove('is-open');
        const tr = o.querySelector('.nav-trigger');
        if (tr) tr.setAttribute('aria-expanded', 'false');
      });
    });

    // Mobile drawer
    const openBtn = document.querySelector('[data-drawer-open]');
    const closeBtn = document.querySelector('[data-drawer-close]');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('mobile-drawer-backdrop');

    function setDrawer(open) {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open && closeBtn) closeBtn.focus();
      if (!open && openBtn) openBtn.focus();
    }

    if (openBtn) openBtn.addEventListener('click', function () { setDrawer(true); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
    if (backdrop) backdrop.addEventListener('click', function () { setDrawer(false); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (drawer && drawer.classList.contains('is-open')) setDrawer(false);
        closeLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Category Filter Rails (Food, Drinks, Packages, Gallery)
     ------------------------------------------------------------------------ */
  function updateFilterCounts() {
    document.querySelectorAll('[data-filter-count]').forEach(function (counter) {
      const group = counter.getAttribute('data-filter-count');
      const visible = document.querySelectorAll('[data-filter-item="' + group + '"]:not(.is-hidden)').length;
      counter.textContent = String(visible);
    });
  }

  function initFilters() {
    document.querySelectorAll('[data-filter-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const group = btn.getAttribute('data-filter-group');
        const value = btn.getAttribute('data-filter-btn');

        document.querySelectorAll('[data-filter-group="' + group + '"]').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });

        document.querySelectorAll('[data-filter-item="' + group + '"]').forEach(function (card) {
          const cat = card.getAttribute('data-category') || '';
          const match = (value === 'all') || cat.split(',').indexOf(value) !== -1;
          card.classList.toggle('is-hidden', !match);
        });

        updateFilterCounts();
      });
    });
    updateFilterCounts();
  }

  /* ------------------------------------------------------------------------
     4. Interactive Tabs
     ------------------------------------------------------------------------ */
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (wrapper) {
      const btns = wrapper.querySelectorAll('[data-tab-target]');
      const panels = wrapper.querySelectorAll('[data-tab-panel]');

      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const target = btn.getAttribute('data-tab-target');
          btns.forEach(function (b) {
            const active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          panels.forEach(function (p) {
            p.classList.toggle('is-active', p.getAttribute('data-tab-panel') === target);
          });
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Testimonial Slider
     ------------------------------------------------------------------------ */
  function initSliders() {
    document.querySelectorAll('[data-slider]').forEach(function (slider) {
      const track = slider.querySelector('.slider-track');
      const slides = slider.querySelectorAll('.slider-slide');
      const prevBtn = slider.querySelector('[data-slider-prev]');
      const nextBtn = slider.querySelector('[data-slider-next]');
      const counter = slider.querySelector('[data-slider-counter]');
      let idx = 0;

      function update() {
        track.style.transform = 'translateX(-' + (idx * 100) + '%)';
        if (counter) {
          counter.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
        }
      }

      if (prevBtn) prevBtn.addEventListener('click', function () {
        idx = (idx - 1 + slides.length) % slides.length;
        update();
      });
      if (nextBtn) nextBtn.addEventListener('click', function () {
        idx = (idx + 1) % slides.length;
        update();
      });
      update();
    });
  }

  /* ------------------------------------------------------------------------
     6. FAQ Accordion
     ------------------------------------------------------------------------ */
  function initAccordions() {
    document.querySelectorAll('.acc-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        const item = trigger.closest('.acc-item');
        const isOpen = item.classList.contains('is-open');
        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
        const icon = trigger.querySelector('.acc-icon');
        if (icon) icon.textContent = !isOpen ? '−' : '+';
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Contact-Sheet Lightbox (14 Photos)
     ------------------------------------------------------------------------ */
  let lightboxItems = [];
  let lightboxIdx = 0;

  function renderLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (!modal || !lightboxItems.length) return;
    const item = lightboxItems[lightboxIdx];
    const lang = getLang();
    const img = modal.querySelector('#lightbox-img');
    const caption = modal.querySelector('#lightbox-caption');
    const count = modal.querySelector('#lightbox-count');

    img.src = item.src;
    img.alt = lang === 'en' ? item.altEn : item.altId;
    caption.textContent = lang === 'en' ? item.altEn : item.altId;
    count.textContent = String(lightboxIdx + 1).padStart(2, '0') + ' / ' + String(lightboxItems.length).padStart(2, '0');
  }

  function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function initLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (!modal) return;

    const triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-src]'));
    lightboxItems = triggers.map(function (el) {
      return {
        src: el.getAttribute('data-lightbox-src'),
        altId: el.getAttribute('data-caption-id') || '',
        altEn: el.getAttribute('data-caption-en') || '',
      };
    });

    triggers.forEach(function (el, i) {
      el.addEventListener('click', function () {
        lightboxIdx = i;
        renderLightbox();
        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeBtn = modal.querySelector('[data-lightbox-close]');
    const prevBtn = modal.querySelector('[data-lightbox-prev]');
    const nextBtn = modal.querySelector('[data-lightbox-next]');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeLightbox();
    });
    if (prevBtn) prevBtn.addEventListener('click', function () {
      lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length;
      renderLightbox();
    });
    if (nextBtn) nextBtn.addEventListener('click', function () {
      lightboxIdx = (lightboxIdx + 1) % lightboxItems.length;
      renderLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'ArrowLeft') {
        lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length;
        renderLightbox();
      } else if (e.key === 'ArrowRight') {
        lightboxIdx = (lightboxIdx + 1) % lightboxItems.length;
        renderLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Dish Detail Switcher + Live Add-on Price Estimator
     ------------------------------------------------------------------------ */
  function renderDishDetail(dishId) {
    const dishes = window.SAMBAL_SORE_DISHES || [];
    const target = dishes.find(function (d) { return d.id === dishId; }) || dishes[0];
    if (!target) return;
    window.__activeDishId = target.id;
    const lang = getLang();

    const imgEl = document.getElementById('detail-img');
    const frameEl = document.getElementById('detail-frame');
    const catEl = document.getElementById('detail-cat');
    const titleEl = document.getElementById('detail-title');
    const priceEl = document.getElementById('detail-price');
    const descEl = document.getElementById('detail-desc');
    const portionEl = document.getElementById('detail-portion');
    const allergenEl = document.getElementById('detail-allergen');
    const spiceEl = document.getElementById('detail-spice');
    const ingEl = document.getElementById('detail-ingredients');
    const pairEl = document.getElementById('detail-pairings');
    const waEl = document.getElementById('detail-wa-link');

    if (imgEl) {
      imgEl.src = target.img;
      imgEl.alt = target.name[lang];
    }
    if (frameEl) frameEl.textContent = target.frame;
    if (catEl) catEl.textContent = target.cat[lang];
    if (titleEl) titleEl.textContent = target.name[lang];
    if (priceEl) priceEl.textContent = formatRupiah(target.price);
    if (descEl) descEl.textContent = target.desc[lang];
    if (portionEl) portionEl.textContent = target.portion[lang];
    if (allergenEl) allergenEl.textContent = target.allergen[lang];

    if (spiceEl) {
      let bars = '';
      for (let i = 1; i <= 5; i++) {
        bars += '<span class="spice-bar' + (i <= target.spice ? ' is-filled' : '') + '"></span>';
      }
      spiceEl.innerHTML = bars + ' <span class="mono" style="margin-left:6px;font-size:12px;">' + target.spice + '/5</span>';
    }

    if (ingEl) {
      ingEl.innerHTML = target.ingredients[lang].map(function (it) {
        return '<li style="padding:7px 0;border-bottom:1px solid var(--rule-light);font-size:0.92rem;">' + it + '</li>';
      }).join('');
    }

    if (pairEl) {
      pairEl.innerHTML = target.pairings[lang].map(function (it) {
        return '<li style="padding:7px 0;border-bottom:1px solid var(--rule-light);font-size:0.92rem;font-family:var(--font-mono);font-size:12.5px;">' + it + '</li>';
      }).join('');
    }

    if (waEl) {
      const msg = lang === 'en'
        ? 'Hello Sambal Sore, I would like to ask about the availability of ' + target.name.en + '.'
        : 'Halo Sambal Sore, saya ingin menanyakan ketersediaan menu ' + target.name.id + '.';
      waEl.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
    }

    document.querySelectorAll('[data-dish-pick]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-dish-pick') === target.id);
    });

    recalcDishEstimate(target.price);
  }

  function recalcDishEstimate(basePrice) {
    const baseEl = document.getElementById('est-base');
    const addonEl = document.getElementById('est-addon');
    const totalEl = document.getElementById('est-total');
    if (!baseEl || !addonEl || !totalEl) return;

    let addon = 0;
    document.querySelectorAll('[data-addon-price]:checked').forEach(function (chk) {
      addon += Number(chk.getAttribute('data-addon-price') || 0);
    });

    baseEl.textContent = formatRupiah(basePrice);
    addonEl.textContent = formatRupiah(addon);
    totalEl.textContent = formatRupiah(basePrice + addon);
  }

  function initDishDetail() {
    if (!document.getElementById('detail-showcase')) return;
    const params = new URLSearchParams(window.location.search);
    const initial = params.get('item') || 'ayam-kecombrang';

    document.querySelectorAll('[data-dish-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-dish-pick');
        renderDishDetail(id);
        const url = new URL(window.location.href);
        url.searchParams.set('item', id);
        window.history.replaceState({}, '', url);
      });
    });

    document.querySelectorAll('[data-addon-price]').forEach(function (chk) {
      chk.addEventListener('change', function () {
        const dishes = window.SAMBAL_SORE_DISHES || [];
        const current = dishes.find(function (d) { return d.id === window.__activeDishId; }) || dishes[0];
        if (current) recalcDishEstimate(current.price);
      });
    });

    renderDishDetail(initial);
  }

  /* ------------------------------------------------------------------------
     9. Non-Automated Forms (Reservation & Catering) with WA Summary Handoff
     ------------------------------------------------------------------------ */
  function setFieldError(fieldId, show, msg) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    const wrap = field.closest('.field');
    if (!wrap) return;
    wrap.classList.toggle('has-error', show);
    const errEl = wrap.querySelector('.field-error');
    if (errEl && msg) errEl.textContent = msg;
  }

  function initReservationForm() {
    const form = document.getElementById('reservation-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const lang = getLang();
      const name = document.getElementById('res-name').value.trim();
      const phone = document.getElementById('res-phone').value.trim();
      const date = document.getElementById('res-date').value;
      const time = document.getElementById('res-time').value;
      const guests = Number(document.getElementById('res-guests').value || 0);
      const area = document.getElementById('res-area').value;
      const notes = document.getElementById('res-notes').value.trim();

      let valid = true;
      setFieldError('res-name', !name, t('res.err.req', lang)); if (!name) valid = false;
      const phoneDigits = phone.replace(/\D/g, '');
      setFieldError('res-phone', phoneDigits.length < 9, t('res.err.phone', lang)); if (phoneDigits.length < 9) valid = false;
      setFieldError('res-date', !date, t('res.err.req', lang)); if (!date) valid = false;
      setFieldError('res-time', !time, t('res.err.req', lang)); if (!time) valid = false;
      setFieldError('res-guests', guests < 1 || guests > 40, t('res.err.guests', lang)); if (guests < 1 || guests > 40) valid = false;

      if (!valid) return;

      const summary = lang === 'en'
        ? 'Hello Sambal Sore, I would like to request a table reservation:\n• Name: ' + name + '\n• WhatsApp: ' + phone + '\n• Date: ' + date + '\n• Time: ' + time + ' WIB\n• Guests: ' + guests + '\n• Zone: ' + area + (notes ? '\n• Notes: ' + notes : '')
        : 'Halo Sambal Sore, saya ingin mengajukan permintaan reservasi meja:\n• Nama: ' + name + '\n• WhatsApp: ' + phone + '\n• Tanggal: ' + date + '\n• Jam: ' + time + ' WIB\n• Jumlah Tamu: ' + guests + '\n• Area: ' + area + (notes ? '\n• Catatan: ' + notes : '');

      const resultBox = document.getElementById('res-result');
      const resultText = document.getElementById('res-result-text');
      const waBtn = document.getElementById('res-wa-btn');

      if (resultText) resultText.textContent = summary;
      if (waBtn) waBtn.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(summary);
      if (resultBox) {
        resultBox.classList.add('is-visible');
        resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  function initCateringForm() {
    const form = document.getElementById('catering-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const lang = getLang();
      const org = document.getElementById('cat-org').value.trim();
      const phone = document.getElementById('cat-phone').value.trim();
      const date = document.getElementById('cat-date').value;
      const pax = Number(document.getElementById('cat-pax').value || 0);
      const type = document.getElementById('cat-type').value;
      const notes = document.getElementById('cat-notes').value.trim();

      let valid = true;
      setFieldError('cat-org', !org, t('res.err.req', lang)); if (!org) valid = false;
      const digits = phone.replace(/\D/g, '');
      setFieldError('cat-phone', digits.length < 9, t('res.err.phone', lang)); if (digits.length < 9) valid = false;
      setFieldError('cat-date', !date, t('res.err.req', lang)); if (!date) valid = false;
      setFieldError('cat-pax', pax < 15, t('cat.err.pax', lang)); if (pax < 15) valid = false;

      if (!valid) return;

      const checkedMenus = Array.prototype.slice.call(form.querySelectorAll('input[name="cat-menu"]:checked'))
        .map(function (c) { return c.value; });

      const summary = lang === 'en'
        ? 'Hello Sambal Sore, I would like a catering/event quote:\n• Name/Org: ' + org + '\n• WhatsApp: ' + phone + '\n• Target Date: ' + date + '\n• Guests: ' + pax + ' pax\n• Format: ' + type + (checkedMenus.length ? '\n• Menu Notes: ' + checkedMenus.join(', ') : '') + (notes ? '\n• Details: ' + notes : '')
        : 'Halo Sambal Sore, saya ingin meminta penawaran catering/acara:\n• Nama/Instansi: ' + org + '\n• WhatsApp: ' + phone + '\n• Perkiraan Tanggal: ' + date + '\n• Jumlah Tamu: ' + pax + ' pax\n• Format: ' + type + (checkedMenus.length ? '\n• Pilihan Menu: ' + checkedMenus.join(', ') : '') + (notes ? '\n• Catatan: ' + notes : '');

      const resultBox = document.getElementById('cat-result');
      const resultText = document.getElementById('cat-result-text');
      const waBtn = document.getElementById('cat-wa-btn');

      if (resultText) resultText.textContent = summary;
      if (waBtn) waBtn.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(summary);
      if (resultBox) {
        resultBox.classList.add('is-visible');
        resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. Back to Top & Scroll Reveal
     ------------------------------------------------------------------------ */
  function initUtilities() {
    const topBtn = document.querySelector('[data-back-to-top]');
    if (topBtn) {
      window.addEventListener('scroll', function () {
        topBtn.classList.toggle('is-visible', window.scrollY > 420);
      }, { passive: true });
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Reveal observer
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.add('js-ready');
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

      document.querySelectorAll('.reveal').forEach(function (el) {
        io.observe(el);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initFilters();
    initTabs();
    initSliders();
    initAccordions();
    initLightbox();
    initDishDetail();
    initReservationForm();
    initCateringForm();
    initLanguage();
    initUtilities();
  });
})();
