/* ==========================================================================
   NIRMALA INN (D075 · Signature Web Basic)
   Main Frontend Interaction Engine (Pure ES6 Vanilla JS)
   ========================================================================== */

(function () {
  'use strict';

  const LANG_KEY = 'nirmala_inn_lang';
  const body = document.body;
  const rootPath = body.getAttribute('data-root') || './';
  const CFG = window.NIRMALA_CONFIG || {};
  const GALLERY = window.NIRMALA_GALLERY || [];
  const ROOMS = window.NIRMALA_ROOMS || {};
  const I18N = window.NIRMALA_I18N || { id: {}, en: {} };

  let currentLang = getSavedLang();
  let currentRoomId = 'deluxe';
  let lbIndex = 0;

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'id' || saved === 'en') return saved;
    } catch (_) {
      /* ignore storage errors in restricted iframes */
    }
    return 'id';
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (_) {
      /* ignore storage errors */
    }
  }

  function t(key) {
    const dict = I18N[currentLang] || I18N.id;
    return dict[key] !== undefined ? dict[key] : (I18N.id[key] || '');
  }

  function formatRupiah(amount) {
    return 'Rp ' + Number(amount).toLocaleString('id-ID');
  }

  function buildWaUrl(message) {
    const phone = (CFG.whatsapp || '').replace(/[^\d]/g, '');
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  function applyTranslations(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    saveLang(currentLang);
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      const val = t(key);
      if (val) el.innerHTML = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = t(key);
      if (val) el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const val = t(key);
      if (val) el.setAttribute('aria-label', val);
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      const val = t(key);
      if (val) el.setAttribute('title', val);
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.querySelectorAll('[data-wa-template]').forEach((el) => {
      const tplKey = el.getAttribute('data-wa-template');
      const tplObj = CFG.waTemplates && CFG.waTemplates[tplKey];
      const msg = (tplObj && tplObj[currentLang]) || (CFG.waTemplates.general[currentLang]);
      el.setAttribute('href', buildWaUrl(msg));
    });

    updateRoomDetailView();
    if (document.getElementById('lightbox')?.classList.contains('is-open')) {
      renderLightboxSlide();
    }
  }

  function initLanguageSwitch() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyTranslations(btn.getAttribute('data-lang'));
      });
    });
  }

  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    const topBtn = document.querySelector('.float-top');
    if (!header && !topBtn) return;

    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (topBtn) {
      topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function initMobileDrawer() {
    const drawer = document.getElementById('mobile-drawer');
    const toggle = document.querySelector('.menu-toggle');
    if (!drawer || !toggle) return;

    const closeBtn = drawer.querySelector('.mobile-close');
    const backdrop = drawer.querySelector('.mobile-backdrop');

    function openDrawer() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      body.style.overflow = '';
    }

    toggle.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
    });
  }

  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    items.forEach((el) => io.observe(el));
  }

  function initFilters() {
    document.querySelectorAll('[data-filter-group]').forEach((bar) => {
      const targetId = bar.getAttribute('data-filter-group');
      const container = document.getElementById(targetId);
      if (!container) return;

      const btns = bar.querySelectorAll('[data-filter]');
      const cards = container.querySelectorAll('[data-cat]');

      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = btn.getAttribute('data-filter');
          btns.forEach((b) => b.classList.toggle('is-active', b === btn));
          cards.forEach((card) => {
            const cats = (card.getAttribute('data-cat') || '').split(/\s+/);
            const show = val === 'all' || cats.includes(val);
            card.classList.toggle('is-filtered-out', !show);
          });
        });
      });
    });
  }

  function initDiningTabs() {
    const bar = document.querySelector('[data-menu-tabs]');
    if (!bar) return;
    const btns = bar.querySelectorAll('[data-tab]');
    const panels = document.querySelectorAll('[data-menu-panel]');

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach((p) => {
          p.classList.toggle('is-active', p.getAttribute('data-menu-panel') === target);
        });
      });
    });
  }

  function initRoomDetail() {
    const stage = document.getElementById('room-detail-stage');
    if (!stage) return;

    const params = new URLSearchParams(window.location.search);
    const paramRoom = params.get('room');
    if (paramRoom && ROOMS[paramRoom]) currentRoomId = paramRoom;

    stage.querySelectorAll('[data-room-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const rid = btn.getAttribute('data-room-select');
        if (ROOMS[rid]) {
          currentRoomId = rid;
          updateRoomDetailView();
          try {
            const url = new URL(window.location.href);
            url.searchParams.set('room', rid);
            window.history.replaceState({}, '', url);
          } catch (_) {
            /* ignore history error on file:// */
          }
        }
      });
    });

    const nightsInput = document.getElementById('sim-nights');
    if (nightsInput) nightsInput.addEventListener('input', updateRoomEstimate);
    stage.querySelectorAll('[data-addon-price]').forEach((cb) => {
      cb.addEventListener('change', updateRoomEstimate);
    });

    updateRoomDetailView();
  }

  function updateRoomDetailView() {
    const stage = document.getElementById('room-detail-stage');
    if (!stage || !ROOMS[currentRoomId]) return;
    const room = ROOMS[currentRoomId];

    stage.querySelectorAll('[data-room-select]').forEach((btn) => {
      const active = btn.getAttribute('data-room-select') === currentRoomId;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    const img = document.getElementById('rd-img');
    if (img) {
      img.src = rootPath + room.img;
      img.alt = room.name[currentLang];
      img.closest('[data-lightbox-index]')?.setAttribute('data-lightbox-index', String(room.galleryIndex));
    }

    const setTxt = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setTxt('rd-code', room.code);
    setTxt('rd-tag', room.tag[currentLang]);
    setTxt('rd-name', room.name[currentLang]);
    setTxt('rd-summary', room.summary[currentLang]);
    setTxt('rd-size', room.size);
    setTxt('rd-guests', room.guests[currentLang]);
    setTxt('rd-bed', room.bed[currentLang]);
    setTxt('rd-view', room.view[currentLang]);
    setTxt('rd-policies', room.policies[currentLang]);
    setTxt('rd-rate', formatRupiah(room.basePrice));

    const list = document.getElementById('rd-amenities');
    if (list) {
      list.innerHTML = '';
      room.amenities[currentLang].forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        list.appendChild(li);
      });
    }

    updateRoomEstimate();
  }

  function updateRoomEstimate() {
    const stage = document.getElementById('room-detail-stage');
    if (!stage || !ROOMS[currentRoomId]) return;
    const room = ROOMS[currentRoomId];
    const nightsEl = document.getElementById('sim-nights');
    const nights = Math.max(1, Math.min(14, parseInt(nightsEl?.value || '1', 10) || 1));

    let total = room.basePrice * nights;
    const selectedAddons = [];
    stage.querySelectorAll('[data-addon-price]:checked').forEach((cb) => {
      const price = parseInt(cb.getAttribute('data-addon-price') || '0', 10);
      const perNight = cb.getAttribute('data-addon-per-night') === 'true';
      total += perNight ? price * nights : price;
      const lbl = cb.closest('label')?.querySelector('.addon-label-txt')?.textContent?.trim();
      if (lbl) selectedAddons.push(lbl);
    });

    const out = document.getElementById('sim-total');
    if (out) out.textContent = formatRupiah(total);

    const waBtn = document.getElementById('sim-wa-btn');
    if (waBtn) {
      const addonsText = selectedAddons.length ? selectedAddons.join(', ') : (currentLang === 'id' ? 'Tanpa tambahan' : 'No add-ons');
      const msg = currentLang === 'id'
        ? `Halo Nirmala Inn, saya ingin menanyakan ketersediaan kamar ${room.name.id} selama ${nights} malam. Tambahan: ${addonsText}. Estimasi demo: ${formatRupiah(total)}.`
        : `Hello Nirmala Inn, I would like to inquire about ${room.name.en} for ${nights} night(s). Add-ons: ${addonsText}. Sample estimate: ${formatRupiah(total)}.`;
      waBtn.setAttribute('href', buildWaUrl(msg));
    }
  }

  function initAccordion() {
    document.querySelectorAll('.accordion-item').forEach((item) => {
      const trigger = item.querySelector('.accordion-trigger');
      const panel = item.querySelector('.accordion-panel');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        const group = item.closest('.accordion');
        if (group) {
          group.querySelectorAll('.accordion-item.is-open').forEach((other) => {
            if (other !== item) {
              other.classList.remove('is-open');
              other.querySelector('.accordion-trigger')?.setAttribute('aria-expanded', 'false');
              const op = other.querySelector('.accordion-panel');
              if (op) op.style.maxHeight = '0px';
            }
          });
        }
        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
        panel.style.maxHeight = !isOpen ? panel.scrollHeight + 'px' : '0px';
      });
    });
  }

  function initInquiryForms() {
    document.querySelectorAll('.booking-inquiry-form').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const alertBox = form.querySelector('.form-alert');
        const name = (form.querySelector('[name="guest_name"]')?.value || '').trim();
        const phone = (form.querySelector('[name="guest_phone"]')?.value || '').trim();
        const room = (form.querySelector('[name="guest_room"]')?.value || '').trim();
        const checkin = (form.querySelector('[name="guest_checkin"]')?.value || '').trim();
        const nights = (form.querySelector('[name="guest_nights"]')?.value || '1').trim();
        const notes = (form.querySelector('[name="guest_notes"]')?.value || '').trim();

        if (!alertBox) return;

        if (!name || !phone) {
          alertBox.className = 'form-alert is-visible is-error';
          alertBox.textContent = t('form.errRequired');
          return;
        }

        const msg = currentLang === 'id'
          ? `Halo Nirmala Inn, saya ${name} (${phone}). Saya ingin menanyakan ketersediaan: ${room}, check-in ${checkin || '-'}, selama ${nights} malam. Catatan: ${notes || '-'}. (Demo frontend)`
          : `Hello Nirmala Inn, my name is ${name} (${phone}). I would like to inquire about: ${room}, check-in ${checkin || '-'}, for ${nights} night(s). Notes: ${notes || '-'}. (Frontend demo)`;

        alertBox.className = 'form-alert is-visible is-ok';
        alertBox.innerHTML = '';

        const strong = document.createElement('strong');
        strong.textContent = t('form.okTitle');
        const p = document.createElement('p');
        p.style.margin = '0.35rem 0 0.7rem';
        p.textContent = `${name} · ${room} · ${nights} ${currentLang === 'id' ? 'malam' : 'night(s)'}${checkin ? ' · ' + checkin : ''}`;
        const a = document.createElement('a');
        a.className = 'btn btn-cobalt btn-sm';
        a.href = buildWaUrl(msg);
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = t('form.okBtn');

        alertBox.appendChild(strong);
        alertBox.appendChild(p);
        alertBox.appendChild(a);
      });
    });
  }

  function ensureLightboxDOM() {
    let lb = document.getElementById('lightbox');
    if (lb) return lb;

    lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-hidden', 'true');
    lb.innerHTML = `
      <div class="lightbox-frame">
        <div class="lightbox-img-wrap">
          <img id="lb-image" src="" alt="" />
        </div>
        <div class="lightbox-bar">
          <div class="lightbox-caption">
            <strong id="lb-title"></strong>
            <span id="lb-desc"></span>
          </div>
          <div class="lightbox-controls">
            <span id="lb-counter" class="capsule capsule-cobalt tabular">1 / ${GALLERY.length}</span>
            <button type="button" class="lb-btn" id="lb-prev" aria-label="Previous">&#8592;</button>
            <button type="button" class="lb-btn" id="lb-next" aria-label="Next">&#8594;</button>
            <button type="button" class="lb-btn" id="lb-close" aria-label="Close">&times;</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(lb);
    return lb;
  }

  function renderLightboxSlide() {
    const item = GALLERY[lbIndex];
    if (!item) return;
    const img = document.getElementById('lb-image');
    const title = document.getElementById('lb-title');
    const desc = document.getElementById('lb-desc');
    const counter = document.getElementById('lb-counter');
    if (img) {
      img.src = rootPath + item.src;
      img.alt = item.title[currentLang];
    }
    if (title) title.textContent = item.title[currentLang];
    if (desc) desc.textContent = item.caption[currentLang];
    if (counter) counter.textContent = `${lbIndex + 1} / ${GALLERY.length}`;
  }

  function initLightbox() {
    const triggers = document.querySelectorAll('[data-lightbox-index]');
    if (!triggers.length || !GALLERY.length) return;

    const lb = ensureLightboxDOM();
    const closeLb = () => {
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      body.style.overflow = '';
    };
    const openLb = (idx) => {
      lbIndex = ((idx % GALLERY.length) + GALLERY.length) % GALLERY.length;
      renderLightboxSlide();
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
      body.style.overflow = 'hidden';
    };

    triggers.forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('a, button')) return;
        const idx = parseInt(el.getAttribute('data-lightbox-index') || '0', 10);
        openLb(idx);
      });
    });

    document.getElementById('lb-close')?.addEventListener('click', closeLb);
    document.getElementById('lb-prev')?.addEventListener('click', () => openLb(lbIndex - 1));
    document.getElementById('lb-next')?.addEventListener('click', () => openLb(lbIndex + 1));
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLb();
    });

    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') openLb(lbIndex - 1);
      if (e.key === 'ArrowRight') openLb(lbIndex + 1);
    });
  }

  function init() {
    initLanguageSwitch();
    initHeaderScroll();
    initMobileDrawer();
    initScrollReveal();
    initFilters();
    initDiningTabs();
    initRoomDetail();
    initAccordion();
    initInquiryForms();
    initLightbox();
    applyTranslations(currentLang);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
