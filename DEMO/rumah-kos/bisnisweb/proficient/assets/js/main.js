/* ==========================================================================
   PAVILIUN TUJUH — Interaksi Utama & Pengendali Bilingual (ID / EN)
   Pure Vanilla JS · Tanpa Framework · Tanpa Backend Otomatis
   ========================================================================== */

(function () {
  'use strict';

  const CFG = window.PAVILIUN_CONFIG || {};
  const ROOMS = window.PAVILIUN_ROOMS || [];
  const GALLERY = window.PAVILIUN_GALLERY || [];
  const I18N = window.PAVILIUN_I18N || {};

  const isSubPage = window.location.pathname.includes('/pages/');
  const IMG_BASE = isSubPage ? '../assets/images/' : 'assets/images/';
  const DETAIL_URL = isSubPage ? 'detail-kamar.html' : 'pages/detail-kamar.html';
  const RULES_URL = isSubPage ? 'aturan-penghuni.html' : 'pages/aturan-penghuni.html';

  let currentLang = getSavedLang();
  let currentFilter = 'all';
  let currentRoomId = getInitialRoomId();
  let currentGalleryIdx = 0;

  document.documentElement.classList.add('js-ready');

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(CFG.storageKey || 'paviliun_lang');
      if (saved === 'id' || saved === 'en') return saved;
    } catch (_) {
      /* ignore storage errors */
    }
    return CFG.defaultLang || 'id';
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(CFG.storageKey || 'paviliun_lang', lang);
    } catch (_) {
      /* ignore storage errors */
    }
  }

  function getInitialRoomId() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('room');
    if (id && ROOMS.some((r) => r.id === id)) return id;
    return ROOMS[0] ? ROOMS[0].id : 'studio-taman';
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

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildWaLink(msg) {
    return 'https://wa.me/' + (CFG.whatsappNumber || '6281300000560') + '?text=' + encodeURIComponent(msg);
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
      ? 'Hello Paviliun Tujuh, I would like to ask about room availability and arrange a viewing (demo inquiry).'
      : 'Halo Paviliun Tujuh, saya ingin menanyakan ketersediaan kamar dan menjadwalkan survei lokasi (demo).';

    document.querySelectorAll('[data-wa-default]').forEach((link) => {
      link.setAttribute('href', buildWaLink(defaultWaMsg));
    });
  }

  function createRoomCardHtml(room) {
    const d = currentLang === 'en' ? room.en_data : room.id_data;
    const capLabel = room.capacity === 1 ? t('common.capacityOne') : t('common.capacityTwo');
    const floorText = currentLang === 'en' ? 'Floor ' + room.floor : 'Lt. ' + room.floor;

    return (
      '<article class="room-card reveal">' +
        '<div class="frame aspect-4x3">' +
          '<img src="' + IMG_BASE + escapeHtml(room.primaryImg) + '" alt="' + escapeHtml(d.name + ' — Paviliun Tujuh') + '" loading="lazy" width="800" height="600">' +
          '<div class="frame-scrim-cap">' +
            '<span class="editorial-note" style="color:rgba(250,247,241,0.92);">' + escapeHtml(d.tag) + '</span>' +
            '<span class="tabular" style="font-family:var(--font-serif);font-style:italic;font-size:1.25rem;">' + escapeHtml(room.code) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="room-card-body">' +
          '<h3 class="room-card-title">' + escapeHtml(d.name) + '</h3>' +
          '<p style="font-size:0.92rem;color:var(--espresso-body);line-height:1.65;">' + escapeHtml(d.summary) + '</p>' +
          '<div class="room-meta-inline">' +
            '<span>' + escapeHtml(room.area + ' m²') + '</span>' +
            '<span>·</span>' +
            '<span>' + escapeHtml(floorText) + '</span>' +
            '<span>·</span>' +
            '<span>' + escapeHtml(capLabel) + '</span>' +
          '</div>' +
          '<div class="room-card-foot">' +
            '<div>' +
              '<span class="price-fig">' + escapeHtml(fmtIDR(room.monthly)) + '</span>' +
              '<span class="price-note">' + escapeHtml(t('common.perMonth')) + ' · ' + escapeHtml(d.status) + '</span>' +
            '</div>' +
            '<a class="btn btn-outline btn-sm" href="' + DETAIL_URL + '?room=' + encodeURIComponent(room.id) + '">' +
              escapeHtml(t('common.viewDetail')) +
            '</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderFeaturedRooms() {
    const container = document.getElementById('featuredRoomsGrid');
    if (!container) return;
    container.innerHTML = ROOMS.slice(0, 3).map(createRoomCardHtml).join('');
  }

  function renderRoomCatalog() {
    const grid = document.getElementById('roomCatalogGrid');
    if (!grid) return;

    const filtered = ROOMS.filter((r) => {
      if (currentFilter === 'all') return true;
      if (currentFilter === 'floor-1') return r.floor === 1;
      if (currentFilter === 'floor-2') return r.floor === 2;
      return r.category === currentFilter;
    });

    grid.innerHTML = filtered.map(createRoomCardHtml).join('');

    document.querySelectorAll('.filter-btn[data-filter]').forEach((btn) => {
      const isAct = btn.getAttribute('data-filter') === currentFilter;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });

    const tableBody = document.getElementById('roomCompareBody');
    if (tableBody) {
      tableBody.innerHTML = ROOMS.map((r) => {
        const d = currentLang === 'en' ? r.en_data : r.id_data;
        const capLabel = r.capacity === 1 ? t('common.capacityOne') : t('common.capacityTwo');
        const floorText = currentLang === 'en' ? 'Floor ' + r.floor : 'Lt. ' + r.floor;
        return (
          '<tr>' +
            '<td><a href="' + DETAIL_URL + '?room=' + encodeURIComponent(r.id) + '" style="font-weight:600;color:var(--moss-primary);text-decoration:underline;text-underline-offset:4px;">' + escapeHtml(d.name) + '</a></td>' +
            '<td>' + escapeHtml(floorText) + '</td>' +
            '<td class="num-col">' + escapeHtml(r.area + ' m²') + '</td>' +
            '<td>' + escapeHtml(capLabel) + '</td>' +
            '<td>' + escapeHtml(d.bath) + '</td>' +
            '<td class="num-col" style="font-weight:600;">' + escapeHtml(fmtIDR(r.monthly)) + '</td>' +
          '</tr>'
        );
      }).join('');
    }
  }

  function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    grid.innerHTML = GALLERY.map((item, idx) => {
      const meta = currentLang === 'en' ? item.en : item.id;
      const num = String(idx + 1).padStart(2, '0');
      return (
        '<button type="button" class="frame-zoom" data-lightbox-idx="' + idx + '" aria-label="' + escapeHtml(meta.title) + '">' +
          '<div class="frame aspect-4x3">' +
            '<img src="' + IMG_BASE + escapeHtml(item.file) + '" alt="' + escapeHtml(meta.title) + '" loading="lazy" width="800" height="600">' +
            '<div class="frame-scrim-cap">' +
              '<div>' +
                '<span class="editorial-note" style="display:block;color:rgba(250,247,241,0.8);">' + escapeHtml(num + ' · ' + meta.tag) + '</span>' +
                '<span style="font-family:var(--font-serif);font-size:1.1rem;">' + escapeHtml(meta.title) + '</span>' +
              '</div>' +
              '<span class="editorial-note" style="color:rgba(250,247,241,0.9);">' + escapeHtml(t('common.zoomHint')) + '</span>' +
            '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');
  }

  function renderDetailRoom() {
    const switcher = document.getElementById('roomSwitcher');
    if (!switcher) return;

    const room = ROOMS.find((r) => r.id === currentRoomId) || ROOMS[0];
    if (!room) return;
    const d = currentLang === 'en' ? room.en_data : room.id_data;

    switcher.innerHTML = ROOMS.map((r) => {
      const rd = currentLang === 'en' ? r.en_data : r.id_data;
      const active = r.id === room.id;
      return (
        '<button type="button" class="filter-btn' + (active ? ' active' : '') + '" data-room-select="' + escapeHtml(r.id) + '">' +
          escapeHtml(r.code + ' · ' + rd.name) +
        '</button>'
      );
    }).join('');

    const titleEl = document.getElementById('detailRoomTitle');
    if (titleEl) titleEl.textContent = d.name;

    const tagEl = document.getElementById('detailRoomTag');
    if (tagEl) tagEl.textContent = room.code + ' · ' + d.tag;

    const summaryEl = document.getElementById('detailRoomSummary');
    if (summaryEl) summaryEl.textContent = d.summary;

    const mainImg = document.getElementById('detailMainImg');
    const thumb1 = document.getElementById('detailThumb1');
    const thumb2 = document.getElementById('detailThumb2');
    if (mainImg) {
      mainImg.src = IMG_BASE + room.primaryImg;
      mainImg.alt = d.name + ' — Paviliun Tujuh';
    }
    if (thumb1) {
      thumb1.querySelector('img').src = IMG_BASE + room.primaryImg;
      thumb1.querySelector('img').alt = d.name + ' (1)';
      thumb1.setAttribute('data-img', room.primaryImg);
      thumb1.classList.add('active');
    }
    if (thumb2) {
      thumb2.querySelector('img').src = IMG_BASE + room.detailImg;
      thumb2.querySelector('img').alt = d.name + ' (2)';
      thumb2.setAttribute('data-img', room.detailImg);
      thumb2.classList.remove('active');
    }

    const catLabel = room.category.charAt(0).toUpperCase() + room.category.slice(1);
    const floorText = currentLang === 'en' ? 'Floor ' + room.floor : 'Lantai ' + room.floor;
    const capLabel = room.capacity === 1 ? t('common.capacityOne') : t('common.capacityTwo');

    const specsEl = document.getElementById('detailSpecsList');
    if (specsEl) {
      specsEl.innerHTML = [
        [t('detail.lblCategory'), catLabel],
        [t('detail.lblFloor'), floorText],
        [t('detail.lblArea'), room.area + ' m²'],
        [t('detail.lblBed'), d.bed],
        [t('detail.lblBath'), d.bath],
        [t('detail.lblCap'), capLabel],
        [t('detail.lblDeposit'), fmtIDR(room.deposit)],
        [t('detail.lblStatus'), d.status],
      ].map((pair) => (
        '<div class="spec-row"><span class="k">' + escapeHtml(pair[0]) + '</span><span class="v">' + escapeHtml(pair[1]) + '</span></div>'
      )).join('');
    }

    const featsEl = document.getElementById('detailFeaturesList');
    if (featsEl) {
      featsEl.innerHTML = d.features.map((f, i) => (
        '<div class="clean-row">' +
          '<div class="clean-row-num">0' + (i + 1) + '</div>' +
          '<div class="clean-row-desc">' + escapeHtml(f) + '</div>' +
        '</div>'
      )).join('');
    }

    const priceEl = document.getElementById('detailBasePrice');
    if (priceEl) priceEl.textContent = fmtIDR(room.monthly);

    updateEstimator();
  }

  function updateEstimator() {
    const periodEl = document.getElementById('estPeriod');
    const extraEl = document.getElementById('estExtra');
    const depEl = document.getElementById('estIncludeDeposit');
    const totalEl = document.getElementById('estTotal');
    const breakEl = document.getElementById('estBreakdown');
    const waBtn = document.getElementById('estWaLink');
    if (!periodEl || !totalEl) return;

    const room = ROOMS.find((r) => r.id === currentRoomId) || ROOMS[0];
    if (!room) return;
    const d = currentLang === 'en' ? room.en_data : room.id_data;

    const period = periodEl.value;
    let months = 1;
    let base = room.monthly;
    let periodLabel = currentLang === 'en' ? '1 month' : '1 bulan';

    if (period === 'quarterly') {
      months = 3;
      base = room.quarterly;
      periodLabel = currentLang === 'en' ? '3 months' : '3 bulan';
    } else if (period === 'annual') {
      months = 12;
      base = room.annual;
      periodLabel = currentLang === 'en' ? '12 months' : '12 bulan';
    }

    const extraMonthly = extraEl ? Number(extraEl.value || 0) : 0;
    const extraTotal = extraMonthly * months;
    const depTotal = depEl && depEl.checked ? room.deposit : 0;
    const grandTotal = base + extraTotal + depTotal;

    totalEl.textContent = fmtIDR(grandTotal);
    if (breakEl) {
      const parts = [t('detail.estBreakdownPrefix') + ' ' + periodLabel + ' (' + fmtIDR(base) + ')'];
      if (extraTotal > 0) {
        parts.push('+ ' + (currentLang === 'en' ? 'add-ons ' : 'tambahan ') + fmtIDR(extraTotal));
      }
      if (depTotal > 0) {
        parts.push('+ ' + (currentLang === 'en' ? 'deposit ' : 'deposit ') + fmtIDR(depTotal));
      }
      breakEl.textContent = parts.join(' ');
    }

    if (waBtn) {
      const msg = currentLang === 'en'
        ? 'Hello Paviliun Tujuh, I would like to confirm availability for ' + d.name + ' (' + periodLabel + '). Estimator total: ' + fmtIDR(grandTotal) + ' (demo).'
        : 'Halo Paviliun Tujuh, saya ingin mengonfirmasi ketersediaan unit ' + d.name + ' (' + periodLabel + '). Hasil kalkulator demo: ' + fmtIDR(grandTotal) + '.';
      waBtn.setAttribute('href', buildWaLink(msg));
    }
  }

  function renderPricingMatrix() {
    const body = document.getElementById('pricingMatrixBody');
    if (!body) return;

    body.innerHTML = ROOMS.map((r) => {
      const d = currentLang === 'en' ? r.en_data : r.id_data;
      return (
        '<tr>' +
          '<td><a href="' + DETAIL_URL + '?room=' + encodeURIComponent(r.id) + '" style="font-weight:600;color:var(--moss-primary);text-decoration:underline;text-underline-offset:4px;">' + escapeHtml(d.name) + '</a><br><span style="font-size:0.8rem;color:var(--espresso-muted);">' + escapeHtml(r.area + ' m² · ' + d.tag) + '</span></td>' +
          '<td class="num-col" style="font-weight:600;">' + escapeHtml(fmtIDR(r.monthly)) + '</td>' +
          '<td class="num-col">' + escapeHtml(fmtIDR(r.quarterly)) + '</td>' +
          '<td class="num-col">' + escapeHtml(fmtIDR(r.annual)) + '</td>' +
          '<td class="num-col">' + escapeHtml(fmtIDR(r.deposit)) + '</td>' +
        '</tr>'
      );
    }).join('');
  }

  function renderLocationRows() {
    const body = document.getElementById('locationAccessBody');
    if (!body) return;
    const rows = t('location.rows');
    if (!Array.isArray(rows)) return;

    body.innerHTML = rows.map((row) => (
      '<tr>' +
        '<td style="font-weight:500;">' + escapeHtml(row[0]) + '</td>' +
        '<td>' + escapeHtml(row[1]) + '</td>' +
        '<td class="num-col">' + escapeHtml(row[2]) + '</td>' +
        '<td>' + escapeHtml(row[3]) + '</td>' +
      '</tr>'
    )).join('');
  }

  function renderFaqAccordion() {
    const list = document.getElementById('faqAccordion');
    if (!list) return;
    const faqs = t('rules.faqs');
    if (!Array.isArray(faqs)) return;

    list.innerHTML = faqs.map((item, idx) => {
      const open = idx === 0;
      return (
        '<div class="accordion-item">' +
          '<button type="button" class="accordion-trigger" aria-expanded="' + (open ? 'true' : 'false') + '" aria-controls="faq-panel-' + idx + '">' +
            '<span>' + escapeHtml(item.q) + '</span>' +
            '<span class="accordion-icon" aria-hidden="true">+</span>' +
          '</button>' +
          '<div id="faq-panel-' + idx + '" class="accordion-panel' + (open ? ' open' : '') + '">' +
            '<p>' + escapeHtml(item.a) + '</p>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  function populateSurveyRoomOptions() {
    const select = document.getElementById('surveyRoom');
    if (!select) return;
    const currentVal = select.value;
    select.innerHTML = ROOMS.map((r) => {
      const d = currentLang === 'en' ? r.en_data : r.id_data;
      return '<option value="' + escapeHtml(d.name) + '">' + escapeHtml(d.name + ' (' + fmtIDR(r.monthly) + ')') + '</option>';
    }).join('');
    if (currentVal && Array.from(select.options).some((o) => o.value === currentVal)) {
      select.value = currentVal;
    }
  }

  function refreshAllDynamic() {
    applyStaticTranslations();
    renderFeaturedRooms();
    renderRoomCatalog();
    renderGallery();
    renderDetailRoom();
    renderPricingMatrix();
    renderLocationRows();
    renderFaqAccordion();
    populateSurveyRoomOptions();
    observeReveals();
  }

  function openLightbox(idx) {
    const box = document.getElementById('lightbox');
    if (!box || !GALLERY.length) return;
    currentGalleryIdx = (idx + GALLERY.length) % GALLERY.length;
    const item = GALLERY[currentGalleryIdx];
    const meta = currentLang === 'en' ? item.en : item.id;

    const img = document.getElementById('lightboxImg');
    const cap = document.getElementById('lightboxCap');
    const counter = document.getElementById('lightboxCounter');
    if (img) {
      img.src = IMG_BASE + item.file;
      img.alt = meta.title;
    }
    if (cap) cap.textContent = meta.title + ' — ' + meta.tag;
    if (counter) counter.textContent = (currentGalleryIdx + 1) + ' / ' + GALLERY.length;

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

  function observeReveals() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          entry.target.classList.remove('will-reveal');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 60) {
        el.classList.add('is-visible');
      } else {
        el.classList.add('will-reveal');
        observer.observe(el);
      }
    });
  }

  function setDrawerOpen(open) {
    const drawer = document.getElementById('mobileDrawer');
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  function bindEvents() {
    // Scroll header & back-to-top
    const header = document.querySelector('.site-header');
    const topBtn = document.getElementById('fabTop');
    window.addEventListener('scroll', () => {
      const y = window.scrollY || 0;
      if (header) header.classList.toggle('scrolled', y > 24);
      if (topBtn) topBtn.classList.toggle('visible', y > 360);
    }, { passive: true });

    if (topBtn) {
      topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Global delegated clicks
    document.addEventListener('click', (e) => {
      const langBtn = e.target.closest('.lang-btn[data-lang]');
      if (langBtn) {
        const next = langBtn.getAttribute('data-lang');
        if (next === 'id' || next === 'en') {
          currentLang = next;
          saveLang(next);
          refreshAllDynamic();
        }
        return;
      }

      if (e.target.closest('#mobileToggle')) {
        setDrawerOpen(true);
        return;
      }
      if (e.target.closest('#mobileClose') || e.target.id === 'mobileDrawer') {
        setDrawerOpen(false);
        return;
      }

      const filterBtn = e.target.closest('.filter-btn[data-filter]');
      if (filterBtn) {
        currentFilter = filterBtn.getAttribute('data-filter') || 'all';
        renderRoomCatalog();
        observeReveals();
        return;
      }

      const roomBtn = e.target.closest('[data-room-select]');
      if (roomBtn) {
        currentRoomId = roomBtn.getAttribute('data-room-select');
        const url = new URL(window.location.href);
        url.searchParams.set('room', currentRoomId);
        window.history.replaceState({}, '', url.toString());
        renderDetailRoom();
        return;
      }

      const thumbBtn = e.target.closest('.thumb-btn[data-img]');
      if (thumbBtn) {
        const mainImg = document.getElementById('detailMainImg');
        if (mainImg) {
          mainImg.src = IMG_BASE + thumbBtn.getAttribute('data-img');
        }
        document.querySelectorAll('.thumb-btn').forEach((b) => b.classList.remove('active'));
        thumbBtn.classList.add('active');
        return;
      }

      const zoomBtn = e.target.closest('[data-lightbox-idx]');
      if (zoomBtn) {
        openLightbox(Number(zoomBtn.getAttribute('data-lightbox-idx')));
        return;
      }
      if (e.target.closest('#lightboxClose') || e.target.id === 'lightbox') {
        closeLightbox();
        return;
      }
      if (e.target.closest('#lightboxPrev')) {
        openLightbox(currentGalleryIdx - 1);
        return;
      }
      if (e.target.closest('#lightboxNext')) {
        openLightbox(currentGalleryIdx + 1);
        return;
      }

      const accBtn = e.target.closest('.accordion-trigger');
      if (accBtn) {
        const expanded = accBtn.getAttribute('aria-expanded') === 'true';
        const panelId = accBtn.getAttribute('aria-controls');
        accBtn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) panel.classList.toggle('open', !expanded);
      }
    });

    // Detail estimator changes
    ['estPeriod', 'estExtra', 'estIncludeDeposit'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', updateEstimator);
    });

    // Keyboard support for drawer & Lightbox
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

    // Frontend survey form validation + WhatsApp summary
    const form = document.getElementById('surveyForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (document.getElementById('surveyName').value || '').trim();
        const phone = (document.getElementById('surveyPhone').value || '').trim();
        const room = (document.getElementById('surveyRoom').value || '').trim();
        const date = (document.getElementById('surveyDate').value || '').trim();
        const time = (document.getElementById('surveyTime').value || '').trim();
        const note = (document.getElementById('surveyNote').value || '').trim();
        const notice = document.getElementById('surveyNotice');
        if (!notice) return;

        const cleanPhone = phone.replace(/[^\d]/g, '');
        if (!name || cleanPhone.length < 8 || !date) {
          notice.className = 'form-notice form-notice--error';
          notice.innerHTML = '<strong>' + escapeHtml(t('rules.errRequired')) + '</strong>';
          notice.hidden = false;
          return;
        }

        const msg = currentLang === 'en'
          ? 'Hello Paviliun Tujuh, I would like to request a room viewing (demo):\n' +
            '- Name: ' + name + '\n' +
            '- WhatsApp: ' + phone + '\n' +
            '- Room: ' + room + '\n' +
            '- Date: ' + date + ' (' + time + ')' +
            (note ? '\n- Notes: ' + note : '')
          : 'Halo Paviliun Tujuh, saya ingin menjadwalkan survei kamar (demo):\n' +
            '- Nama: ' + name + '\n' +
            '- WhatsApp: ' + phone + '\n' +
            '- Tipe Kamar: ' + room + '\n' +
            '- Tanggal: ' + date + ' (' + time + ')' +
            (note ? '\n- Catatan: ' + note : '');

        notice.className = 'form-notice form-notice--success';
        notice.innerHTML =
          '<strong>' + escapeHtml(t('rules.okTitle')) + '</strong><br>' +
          '<span>' + escapeHtml(t('rules.okBody')) + '</span>' +
          '<div style="margin-top:12px;font-size:0.86rem;line-height:1.65;">' +
            escapeHtml(name) + ' · ' + escapeHtml(phone) + '<br>' +
            escapeHtml(room) + ' · ' + escapeHtml(date) + ' · ' + escapeHtml(time) +
          '</div>' +
          '<div style="margin-top:14px;">' +
            '<a class="btn btn-moss btn-sm" href="' + buildWaLink(msg) + '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(t('rules.okWaBtn')) +
            '</a>' +
          '</div>';
        notice.hidden = false;
      });
    }

    // Set default link on rules button if needed
    document.querySelectorAll('[data-rules-link]').forEach((a) => {
      a.setAttribute('href', RULES_URL);
    });
  }

  // Highlight active nav item automatically
  function markActiveNav() {
    const file = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach((link) => {
      const target = (link.getAttribute('href') || '').split('/').pop().split('?')[0];
      link.classList.toggle('active', target === file);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    markActiveNav();
    refreshAllDynamic();
    bindEvents();
  });
})();
