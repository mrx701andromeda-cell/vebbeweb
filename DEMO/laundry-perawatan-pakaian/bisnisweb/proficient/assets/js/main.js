/* ==========================================================================
   RAPI KEMBALI — Interaksi Utama & Pengendali Bilingual (ID / EN)
   Pure Vanilla JS · Tanpa Framework · Tanpa Backend Otomatis
   ========================================================================== */

(function () {
  'use strict';

  const CFG = window.RAPI_CONFIG || {};
  const SERVICES = window.RAPI_SERVICES || [];
  const GALLERY = window.RAPI_GALLERY || [];
  const I18N = window.RAPI_I18N || {};

  const isSubPage = window.location.pathname.includes('/pages/');
  const IMG_BASE = isSubPage ? '../assets/images/' : 'assets/images/';
  const DETAIL_URL = isSubPage ? 'detail-perawatan.html' : 'pages/detail-perawatan.html';

  let currentLang = getSavedLang();
  let currentFilter = 'all';
  let currentServiceId = getInitialServiceId();
  let currentGalleryIdx = 0;

  document.documentElement.classList.add('js-ready');

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(CFG.storageKey || 'rapi_kembali_lang');
      if (saved === 'id' || saved === 'en') return saved;
    } catch (_) {
      /* ignore storage errors */
    }
    return CFG.defaultLang || 'id';
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(CFG.storageKey || 'rapi_kembali_lang', lang);
    } catch (_) {
      /* ignore storage errors */
    }
  }

  function getInitialServiceId() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('service');
    if (id && SERVICES.some((s) => s.id === id)) return id;
    return SERVICES[0] ? SERVICES[0].id : 'kiloan-reguler';
  }

  function t(path) {
    const parts = path.split('.');
    let node = I18N[currentLang];
    for (let i = 0; i < parts.length; i++) {
      if (node && Object.prototype.hasOwnProperty.call(node, parts[i])) {
        node = node[parts[i]];
      } else {
        return '';
      }
    }
    return node;
  }

  function fmtIDR(num) {
    const prefix = currentLang === 'en' ? 'IDR ' : 'Rp ';
    const locale = currentLang === 'en' ? 'en-US' : 'id-ID';
    return prefix + Number(num || 0).toLocaleString(locale);
  }

  function unitLabel(unitKey) {
    if (unitKey === 'kg') return t('common.unitKg');
    if (unitKey === 'pair') return t('common.unitPair');
    if (unitKey === 'pkg') return t('common.unitPkg');
    return t('common.unitItem');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildWaLink(msg) {
    return 'https://wa.me/' + (CFG.whatsappNumber || '6281500000590') + '?text=' + encodeURIComponent(msg);
  }

  function applyStaticTranslations() {
    document.documentElement.lang = currentLang;

    const pageKey = document.body.getAttribute('data-page') || 'index';
    const meta = t('meta.' + pageKey);
    if (meta && meta.title) {
      document.title = meta.title;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute('content', meta.desc);
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', meta.title);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', meta.desc);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n'));
      if (typeof val === 'string' && val) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n-html'));
      if (typeof val === 'string' && val) el.innerHTML = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n-placeholder'));
      if (typeof val === 'string' && val) el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n-aria'));
      if (typeof val === 'string' && val) el.setAttribute('aria-label', val);
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const defaultWaMsg = currentLang === 'en'
      ? 'Hello Rapi Kembali, I would like to ask about laundry services and schedule a pickup (demo inquiry).'
      : 'Halo Rapi Kembali, saya ingin menanyakan layanan laundry dan jadwal pickup (demo).';

    document.querySelectorAll('[data-wa-default]').forEach((link) => {
      link.setAttribute('href', buildWaLink(defaultWaMsg));
    });
  }

  function createServiceCardHtml(svc) {
    const d = currentLang === 'en' ? svc.en_data : svc.id_data;
    const u = unitLabel(svc.unitKey);
    const minStr = svc.minOrder + (svc.unitKey === 'kg' ? ' kg' : svc.unitKey === 'pair' ? (currentLang === 'en' ? ' pair' : ' psg') : ' item');

    return (
      '<article class="service-card reveal">' +
        '<div class="cs-frame" style="border:0;border-bottom:1px solid var(--line-grid);">' +
          '<div class="cs-img-wrap aspect-4x3">' +
            '<img src="' + IMG_BASE + escapeHtml(svc.primaryImg) + '" alt="' + escapeHtml(d.name + ' — Rapi Kembali') + '" loading="lazy" width="800" height="600">' +
          '</div>' +
          '<div class="cs-strip">' +
            '<strong>' + escapeHtml(svc.code) + '</strong>' +
            '<span>' + escapeHtml(d.tag) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="service-card-body">' +
          '<h3 class="service-card-title">' + escapeHtml(d.name) + '</h3>' +
          '<p style="font-size:0.88rem;color:var(--graphite-body);line-height:1.58;">' + escapeHtml(d.summary) + '</p>' +
          '<div class="spec-mini">' +
            '<div>' + escapeHtml(t('common.etaLabel')) + '<strong>' + escapeHtml(svc.etaReg) + '</strong></div>' +
            '<div>' + escapeHtml(t('common.minLabel')) + '<strong>' + escapeHtml(minStr) + '</strong></div>' +
          '</div>' +
          '<div class="service-card-foot">' +
            '<div>' +
              '<span class="price-mono">' + escapeHtml(fmtIDR(svc.price)) + '</span>' +
              '<span class="mono-muted" style="margin-left:4px;">' + escapeHtml(u) + '</span>' +
            '</div>' +
            '<a class="btn btn-outline btn-sm" href="' + DETAIL_URL + '?service=' + encodeURIComponent(svc.id) + '">' +
              escapeHtml(t('common.viewDetail')) +
            '</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderFeaturedServices() {
    const grid = document.getElementById('featuredServicesGrid');
    if (!grid) return;
    grid.innerHTML = SERVICES.slice(0, 3).map(createServiceCardHtml).join('');
  }

  function renderServiceCatalog() {
    const grid = document.getElementById('serviceCatalogGrid');
    if (!grid) return;
    const filtered = SERVICES.filter((s) => currentFilter === 'all' || s.category === currentFilter);
    grid.innerHTML = filtered.map(createServiceCardHtml).join('');

    document.querySelectorAll('.filter-btn[data-filter]').forEach((btn) => {
      const act = btn.getAttribute('data-filter') === currentFilter;
      btn.classList.toggle('active', act);
      btn.setAttribute('aria-pressed', act ? 'true' : 'false');
    });
  }

  function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    grid.innerHTML = GALLERY.map((item, idx) => {
      const meta = currentLang === 'en' ? item.en : item.id;
      return (
        '<button type="button" class="cs-zoom-btn" data-lightbox-idx="' + idx + '" aria-label="' + escapeHtml(meta.title) + '">' +
          '<div class="cs-frame">' +
            '<div class="cs-img-wrap aspect-4x3">' +
              '<img src="' + IMG_BASE + escapeHtml(item.file) + '" alt="' + escapeHtml(meta.title) + '" loading="lazy" width="800" height="600">' +
            '</div>' +
            '<div class="cs-strip">' +
              '<span><strong>' + escapeHtml(item.code) + '</strong> · ' + escapeHtml(meta.title) + '</span>' +
              '<span style="color:var(--cobalt-primary);font-weight:600;">' + escapeHtml(t('common.zoom')) + '</span>' +
            '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');
  }

  function renderDetailService() {
    const switcher = document.getElementById('serviceSwitcher');
    if (!switcher) return;

    const svc = SERVICES.find((s) => s.id === currentServiceId) || SERVICES[0];
    if (!svc) return;
    const d = currentLang === 'en' ? svc.en_data : svc.id_data;

    switcher.innerHTML = SERVICES.map((s) => {
      const sd = currentLang === 'en' ? s.en_data : s.id_data;
      const act = s.id === svc.id;
      return (
        '<button type="button" class="filter-btn' + (act ? ' active' : '') + '" data-service-select="' + escapeHtml(s.id) + '">' +
          escapeHtml(s.code + ' · ' + sd.name) +
        '</button>'
      );
    }).join('');

    const titleEl = document.getElementById('detailTitle');
    if (titleEl) titleEl.textContent = d.name;

    const codeEl = document.getElementById('detailCode');
    if (codeEl) codeEl.textContent = svc.code + ' · ' + d.tag;

    const sumEl = document.getElementById('detailSummary');
    if (sumEl) sumEl.textContent = d.summary;

    const mainImg = document.getElementById('detailMainImg');
    const thumb1 = document.getElementById('detailThumb1');
    const thumb2 = document.getElementById('detailThumb2');
    if (mainImg) {
      mainImg.src = IMG_BASE + svc.primaryImg;
      mainImg.alt = d.name + ' — Rapi Kembali';
    }
    if (thumb1) {
      thumb1.querySelector('img').src = IMG_BASE + svc.primaryImg;
      thumb1.querySelector('img').alt = d.name + ' (1)';
      thumb1.setAttribute('data-img', svc.primaryImg);
      thumb1.classList.add('active');
    }
    if (thumb2) {
      thumb2.querySelector('img').src = IMG_BASE + svc.detailImg;
      thumb2.querySelector('img').alt = d.name + ' (2)';
      thumb2.setAttribute('data-img', svc.detailImg);
      thumb2.classList.remove('active');
    }

    const specsEl = document.getElementById('detailSpecsList');
    if (specsEl) {
      specsEl.innerHTML = [
        [t('detail.lblFabric'), d.fabric],
        [t('detail.lblMethod'), d.method],
        [t('detail.lblMin'), svc.minOrder + ' ' + unitLabel(svc.unitKey).replace('/ ', '')],
        [t('detail.lblReg'), svc.etaReg],
        [t('detail.lblExp'), svc.etaExp],
        [t('detail.lblPrice'), fmtIDR(svc.price) + ' ' + unitLabel(svc.unitKey)],
      ].map((pair) => (
        '<div class="spec-row"><span class="k">' + escapeHtml(pair[0]) + '</span><span class="v" style="max-width:60%;">' + escapeHtml(pair[1]) + '</span></div>'
      )).join('');
    }

    const notesEl = document.getElementById('detailNotesList');
    if (notesEl) {
      notesEl.innerHTML = d.notes.map((n, i) => (
        '<div class="tech-row">' +
          '<div class="tech-row-code">0' + (i + 1) + '</div>' +
          '<div style="font-size:0.9rem;color:var(--graphite-body);">' + escapeHtml(n) + '</div>' +
        '</div>'
      )).join('');
    }

    const qtyInput = document.getElementById('calcQty');
    if (qtyInput && Number(qtyInput.value) < svc.minOrder) {
      qtyInput.value = String(svc.minOrder);
    }

    updateCalculator();
  }

  function updateCalculator() {
    const speedEl = document.getElementById('calcSpeed');
    const qtyEl = document.getElementById('calcQty');
    const pickEl = document.getElementById('calcPickup');
    const totalEl = document.getElementById('calcTotal');
    const breakEl = document.getElementById('calcBreakdown');
    const waEl = document.getElementById('calcWaLink');
    if (!speedEl || !qtyEl || !totalEl) return;

    const svc = SERVICES.find((s) => s.id === currentServiceId) || SERVICES[0];
    if (!svc) return;
    const d = currentLang === 'en' ? svc.en_data : svc.id_data;

    const rawQty = Math.max(1, Number(qtyEl.value || svc.minOrder));
    const billQty = Math.max(svc.minOrder, rawQty);
    const isExp = speedEl.value === 'express';
    const unitRate = isExp ? svc.expressPrice : svc.price;
    const subtotal = unitRate * billQty;

    let pickupFee = 0;
    const pickMode = pickEl ? pickEl.value : '0';
    if (pickMode === '1') {
      pickupFee = subtotal >= 50000 ? 0 : 10000;
    } else if (pickMode === '2') {
      pickupFee = 18000;
    }

    const grand = subtotal + pickupFee;
    totalEl.textContent = fmtIDR(grand);

    if (breakEl) {
      const speedLabel = isExp ? t('detail.calcExp') : t('detail.calcReg');
      breakEl.textContent = billQty + ' × ' + fmtIDR(unitRate) + ' (' + speedLabel + ')' +
        (pickupFee > 0 ? ' + pickup ' + fmtIDR(pickupFee) : '') +
        (billQty > rawQty ? (currentLang === 'en' ? ' · min. billed' : ' · berlaku min. order') : '');
    }

    if (waEl) {
      const msg = currentLang === 'en'
        ? 'Hello Rapi Kembali, I would like to order ' + d.name + ' (' + billQty + ' ' + unitLabel(svc.unitKey).replace('/ ', '') + ', ' + (isExp ? 'Express' : 'Standard') + '). Estimator total: ' + fmtIDR(grand) + ' (demo).'
        : 'Halo Rapi Kembali, saya ingin memesan ' + d.name + ' (' + billQty + ' ' + unitLabel(svc.unitKey).replace('/ ', '') + ', ' + (isExp ? 'Ekspres' : 'Reguler') + '). Estimasi demo: ' + fmtIDR(grand) + '.';
      waEl.setAttribute('href', buildWaLink(msg));
    }
  }

  function renderPricingTable() {
    const body = document.getElementById('pricingTableBody');
    if (!body) return;

    body.innerHTML = SERVICES.map((s) => {
      const d = currentLang === 'en' ? s.en_data : s.id_data;
      return (
        '<tr>' +
          '<td class="num-col" style="color:var(--cobalt-primary);font-weight:600;">' + escapeHtml(s.code) + '</td>' +
          '<td><a href="' + DETAIL_URL + '?service=' + encodeURIComponent(s.id) + '" style="font-weight:700;color:var(--graphite-deep);text-decoration:underline;text-underline-offset:3px;">' + escapeHtml(d.name) + '</a></td>' +
          '<td>' + escapeHtml(unitLabel(s.unitKey).replace('/ ', '')) + '</td>' +
          '<td class="num-col">' + escapeHtml(s.minOrder) + '</td>' +
          '<td class="num-col" style="font-weight:600;">' + escapeHtml(fmtIDR(s.price)) + '</td>' +
          '<td class="num-col">' + escapeHtml(fmtIDR(s.expressPrice)) + '</td>' +
          '<td>' + escapeHtml(s.etaReg + ' / ' + s.etaExp) + '</td>' +
        '</tr>'
      );
    }).join('');
  }

  function renderPickupZones() {
    const body = document.getElementById('pickupZoneBody');
    if (!body) return;
    const zones = t('pickup.zones');
    if (!Array.isArray(zones)) return;
    body.innerHTML = zones.map((z) => (
      '<tr>' +
        '<td style="font-weight:600;">' + escapeHtml(z[0]) + '</td>' +
        '<td class="num-col">' + escapeHtml(z[1]) + '</td>' +
        '<td class="num-col" style="color:var(--cobalt-primary);font-weight:600;">' + escapeHtml(z[2]) + '</td>' +
        '<td>' + escapeHtml(z[3]) + '</td>' +
      '</tr>'
    )).join('');
  }

  function populatePickupServiceOptions() {
    const select = document.getElementById('pickupService');
    if (!select) return;
    const prev = select.value;
    select.innerHTML = SERVICES.map((s) => {
      const d = currentLang === 'en' ? s.en_data : s.id_data;
      return '<option value="' + escapeHtml(d.name) + '">' + escapeHtml(s.code + ' · ' + d.name + ' (' + fmtIDR(s.price) + ')') + '</option>';
    }).join('');
    if (prev && Array.from(select.options).some((o) => o.value === prev)) {
      select.value = prev;
    }
  }

  function renderFaqAccordion() {
    const list = document.getElementById('faqAccordion');
    if (!list) return;
    const faqs = t('standards.faqs');
    if (!Array.isArray(faqs)) return;

    list.innerHTML = faqs.map((item, idx) => {
      const open = idx === 0;
      return (
        '<div class="accordion-item">' +
          '<button type="button" class="accordion-trigger" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="faq-' + idx + '">' +
            '<span>' + escapeHtml(item.q) + '</span>' +
            '<span class="accordion-icon" aria-hidden="true">+</span>' +
          '</button>' +
          '<div id="faq-' + idx + '" class="accordion-panel' + (open ? ' open' : '') + '">' +
            '<p>' + escapeHtml(item.a) + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function refreshAll() {
    applyStaticTranslations();
    renderFeaturedServices();
    renderServiceCatalog();
    renderGallery();
    renderDetailService();
    renderPricingTable();
    renderPickupZones();
    populatePickupServiceOptions();
    renderFaqAccordion();
    observeReveals();
  }

  function openLightbox(idx) {
    const box = document.getElementById('lightbox');
    if (!box || !GALLERY.length) return;
    currentGalleryIdx = (idx + GALLERY.length) % GALLERY.length;
    const item = GALLERY[currentGalleryIdx];
    const meta = currentLang === 'en' ? item.en : item.id;

    document.getElementById('lightboxImg').src = IMG_BASE + item.file;
    document.getElementById('lightboxImg').alt = meta.title;
    document.getElementById('lightboxCap').textContent = item.code + ' · ' + meta.title + ' — ' + meta.tag;
    document.getElementById('lightboxCounter').textContent = (currentGalleryIdx + 1) + ' / ' + GALLERY.length;

    box.classList.add('open');
    box.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const box = document.getElementById('lightbox');
    if (!box) return;
    box.classList.remove('open');
    box.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function setDrawerOpen(open) {
    const drawer = document.getElementById('mobileDrawer');
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  function observeReveals() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          entry.target.classList.remove('will-reveal');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    items.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight + 60) {
        el.classList.add('is-visible');
      } else {
        el.classList.add('will-reveal');
        obs.observe(el);
      }
    });
  }

  function markActiveNav() {
    const file = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((link) => {
      const target = (link.getAttribute('href') || '').split('/').pop().split('?')[0];
      link.classList.toggle('active', target === file);
    });
  }

  function bindEvents() {
    const header = document.querySelector('.site-header');
    const topBtn = document.getElementById('fabTop');
    window.addEventListener('scroll', () => {
      const y = window.scrollY || 0;
      if (header) header.classList.toggle('scrolled', y > 20);
      if (topBtn) topBtn.classList.toggle('visible', y > 340);
    }, { passive: true });

    if (topBtn) {
      topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    document.addEventListener('click', (e) => {
      const langBtn = e.target.closest('.lang-btn[data-lang]');
      if (langBtn) {
        const next = langBtn.getAttribute('data-lang');
        if (next === 'id' || next === 'en') {
          currentLang = next;
          saveLang(next);
          refreshAll();
        }
        return;
      }

      if (e.target.closest('#mobileToggle')) { setDrawerOpen(true); return; }
      if (e.target.closest('#mobileClose') || e.target.id === 'mobileDrawer') { setDrawerOpen(false); return; }

      const filterBtn = e.target.closest('.filter-btn[data-filter]');
      if (filterBtn) {
        currentFilter = filterBtn.getAttribute('data-filter') || 'all';
        renderServiceCatalog();
        observeReveals();
        return;
      }

      const svcBtn = e.target.closest('[data-service-select]');
      if (svcBtn) {
        currentServiceId = svcBtn.getAttribute('data-service-select');
        const url = new URL(window.location.href);
        url.searchParams.set('service', currentServiceId);
        window.history.replaceState({}, '', url.toString());
        renderDetailService();
        return;
      }

      const thumbBtn = e.target.closest('.thumb-btn[data-img]');
      if (thumbBtn) {
        document.getElementById('detailMainImg').src = IMG_BASE + thumbBtn.getAttribute('data-img');
        document.querySelectorAll('.thumb-btn').forEach((b) => b.classList.remove('active'));
        thumbBtn.classList.add('active');
        return;
      }

      const zoomBtn = e.target.closest('[data-lightbox-idx]');
      if (zoomBtn) { openLightbox(Number(zoomBtn.getAttribute('data-lightbox-idx'))); return; }
      if (e.target.closest('#lightboxClose') || e.target.id === 'lightbox') { closeLightbox(); return; }
      if (e.target.closest('#lightboxPrev')) { openLightbox(currentGalleryIdx - 1); return; }
      if (e.target.closest('#lightboxNext')) { openLightbox(currentGalleryIdx + 1); return; }

      const accBtn = e.target.closest('.accordion-trigger');
      if (accBtn) {
        const exp = accBtn.getAttribute('aria-expanded') === 'true';
        const panel = document.getElementById(accBtn.getAttribute('aria-controls'));
        accBtn.setAttribute('aria-expanded', exp ? 'false' : 'true');
        if (panel) panel.classList.toggle('open', !exp);
      }
    });

    ['calcSpeed', 'calcQty', 'calcPickup'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', updateCalculator);
        el.addEventListener('input', updateCalculator);
      }
    });

    document.addEventListener('keydown', (e) => {
      const box = document.getElementById('lightbox');
      const boxOpen = box && box.classList.contains('open');
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        closeLightbox();
      } else if (boxOpen && e.key === 'ArrowLeft') {
        openLightbox(currentGalleryIdx - 1);
      } else if (boxOpen && e.key === 'ArrowRight') {
        openLightbox(currentGalleryIdx + 1);
      }
    });

    const form = document.getElementById('pickupForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (document.getElementById('pickupName').value || '').trim();
        const phone = (document.getElementById('pickupPhone').value || '').trim();
        const svc = (document.getElementById('pickupService').value || '').trim();
        const slot = (document.getElementById('pickupSlot').value || '').trim();
        const addr = (document.getElementById('pickupAddr').value || '').trim();
        const note = (document.getElementById('pickupNote').value || '').trim();
        const notice = document.getElementById('pickupNotice');
        if (!notice) return;

        if (!name || phone.replace(/[^\d]/g, '').length < 8 || !addr) {
          notice.className = 'form-notice form-notice--error';
          notice.innerHTML = '<strong>' + escapeHtml(t('pickup.errReq')) + '</strong>';
          notice.hidden = false;
          return;
        }

        const msg = currentLang === 'en'
          ? 'Hello Rapi Kembali, I would like to request a laundry pickup (demo):\n' +
            '- Name: ' + name + '\n' +
            '- WhatsApp: ' + phone + '\n' +
            '- Service: ' + svc + '\n' +
            '- Window: ' + slot + '\n' +
            '- Address: ' + addr +
            (note ? '\n- Notes: ' + note : '')
          : 'Halo Rapi Kembali, saya ingin mengajukan pickup laundry (demo):\n' +
            '- Nama: ' + name + '\n' +
            '- WhatsApp: ' + phone + '\n' +
            '- Layanan: ' + svc + '\n' +
            '- Sesi: ' + slot + '\n' +
            '- Alamat: ' + addr +
            (note ? '\n- Catatan: ' + note : '');

        notice.className = 'form-notice form-notice--success';
        notice.innerHTML =
          '<strong>' + escapeHtml(t('pickup.okTitle')) + '</strong><br>' +
          '<span>' + escapeHtml(t('pickup.okBody')) + '</span>' +
          '<div style="margin-top:10px;font-family:var(--font-mono);font-size:0.78rem;line-height:1.6;">' +
            escapeHtml(name) + ' · ' + escapeHtml(phone) + '<br>' +
            escapeHtml(svc) + ' · ' + escapeHtml(slot) + '<br>' +
            escapeHtml(addr) +
          '</div>' +
          '<div style="margin-top:12px;">' +
            '<a class="btn btn-cobalt btn-sm" href="' + buildWaLink(msg) + '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(t('pickup.okWa')) +
            '</a>' +
          '</div>';
        notice.hidden = false;
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    markActiveNav();
    refreshAll();
    bindEvents();
  });
})();
