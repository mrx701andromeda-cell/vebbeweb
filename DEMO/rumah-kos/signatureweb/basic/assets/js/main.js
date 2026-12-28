/* ============================================================================
   RUMAH SELA — Interaksi Frontend Murni (Vanilla JS)
   Fitur: Sticky Nav, Mobile Drawer, Bilingual ID/EN (localStorage),
          Room Filter, Dynamic Detail Kamar, Pricing Estimator,
          Lightbox Gallery (keyboard + touch buttons), Accordion,
          Survey Form Demo Validation, Scroll Reveal, Back to Top.
   ============================================================================ */

(function () {
  'use strict';

  const DATA = window.RUMAH_SELA_DATA;
  const I18N = window.RUMAH_SELA_I18N;
  const LANG_KEY = 'rumah_sela_lang';

  if (!DATA || !I18N) return;

  let currentLang = getStoredLang();
  let currentFilter = 'all';
  let currentDetailRoomId = 'sela-teduh';
  let currentLightboxIndex = 0;

  // Determine relative prefix (`''` for root index.html, `'../'` for /pages/*.html)
  const isSubPage = document.body.getAttribute('data-page-depth') === 'sub';
  const ASSET_PREFIX = isSubPage ? '../' : '';
  const PAGE_PREFIX = isSubPage ? '' : 'pages/';
  const HOME_HREF = isSubPage ? '../index.html' : 'index.html';

  function getStoredLang() {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'id') return saved;
    } catch (e) {
      // ignore storage errors
    }
    return 'id';
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch (e) {
      // ignore storage errors
    }
  }

  function t(key) {
    const dict = I18N[currentLang] || I18N.id;
    return dict[key] !== undefined ? dict[key] : (I18N.id[key] || key);
  }

  // ---------- Icons (Minimal inline SVGs) ----------
  const ICON_ARROW_RIGHT = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';

  // ---------- Apply Translations to DOM & Meta ----------
  function applyTranslations() {
    document.documentElement.lang = currentLang;

    // Sync document title & meta description for active language
    const pageKey = document.body.getAttribute('data-page') || 'home';
    const metaTitle = I18N[currentLang]['meta_' + pageKey + '_title'];
    const metaDesc = I18N[currentLang]['meta_' + pageKey + '_desc'];
    if (metaTitle) document.title = metaTitle;
    if (metaDesc) {
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute('content', metaDesc);
    }

    // Text content
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    // Aria labels
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });

    // Image alt texts mapped by data-photo-id
    document.querySelectorAll('[data-photo-id]').forEach(function (img) {
      const pid = img.getAttribute('data-photo-id');
      const photo = DATA.GALLERY_PHOTOS.find(function (p) { return p.id === pid; });
      if (photo && photo.alt[currentLang]) {
        img.setAttribute('alt', photo.alt[currentLang]);
      }
    });

    // Language switch button states
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      const active = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    // Update floating WhatsApp link text
    document.querySelectorAll('[data-wa-default]').forEach(function (link) {
      link.setAttribute('href', DATA.buildWhatsAppUrl(t('wa_default_msg')));
    });

    // Sync survey room dropdown labels in active language
    const surveyRoomSelect = document.getElementById('survey-room');
    if (surveyRoomSelect) {
      Array.from(surveyRoomSelect.options).forEach(function (opt) {
        const r = DATA.getRoomById(opt.value);
        if (r) opt.textContent = r.name[currentLang];
      });
    }

    // Re-render dynamic modules in the active language
    renderHomeRooms();
    renderRoomDirectory();
    renderRoomComparison();
    renderRoomDetail();
    renderGalleryGrids();
    updateEstimator();
    updateLightboxContent();
  }

  function setLanguage(lang) {
    if (lang !== 'id' && lang !== 'en') return;
    currentLang = lang;
    saveLang(lang);
    applyTranslations();
  }

  function bindLanguageSwitchers() {
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.getAttribute('data-lang'));
      });
    });
  }

  // ---------- Sticky Header & Back To Top ----------
  function initScrollChrome() {
    const header = document.querySelector('.site-header');
    const btt = document.querySelector('.back-to-top');

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (btt) btt.classList.toggle('is-visible', y > 420);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (btt) {
      btt.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // ---------- Advanced Mobile Menu ----------
  function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const drawer = document.querySelector('.mobile-drawer');
    const backdrop = document.querySelector('.mobile-backdrop');
    const closeBtn = document.querySelector('.mobile-close');

    if (!toggle || !drawer || !backdrop) return;

    function openMenu() {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeMenu() {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    toggle.addEventListener('click', openMenu);
    backdrop.addEventListener('click', closeMenu);
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  // ---------- Broken Image Fallback Safety ----------
  function bindImageFallbacks(scope) {
    (scope || document).querySelectorAll('img').forEach(function (img) {
      img.addEventListener('error', function () {
        const parent = img.closest('.media-box');
        if (parent) {
          parent.classList.add('is-missing');
          if (!parent.getAttribute('data-fallback-label')) {
            parent.setAttribute('data-fallback-label', img.getAttribute('alt') || 'Rumah Sela');
          }
        }
      });
    });
  }

  // ---------- Build Room Card Markup ----------
  function createRoomCardHtml(room) {
    const detailHref = PAGE_PREFIX + 'detail-kamar.html?room=' + encodeURIComponent(room.id);
    const photoObj = DATA.GALLERY_PHOTOS.find(function (p) { return p.file === room.heroPhoto; });
    const altText = photoObj ? photoObj.alt[currentLang] : room.name[currentLang];
    const perMonth = t('home_per_month');

    return (
      '<article class="room-card" data-room-card="' + room.id + '">' +
        '<a href="' + detailHref + '" class="media-box" data-fallback-label="' + room.name[currentLang] + '">' +
          '<img src="' + ASSET_PREFIX + 'assets/images/' + room.heroPhoto + '" alt="' + escapeAttr(altText) + '" loading="lazy" width="600" height="450">' +
        '</a>' +
        '<div class="room-card-body">' +
          '<div class="meta-line">' +
            '<span>' + room.number + '</span>' +
            '<span class="meta-sep" aria-hidden="true">·</span>' +
            '<span>' + room.sizeSqm + ' m²</span>' +
            '<span class="meta-sep" aria-hidden="true">·</span>' +
            '<span>' + room.capacityLabel[currentLang] + '</span>' +
          '</div>' +
          '<h3 class="heading-md">' + room.name[currentLang] + '</h3>' +
          '<p style="margin:0; font-size:0.92rem; color:var(--ink-soft);">' + room.tagline[currentLang] + '</p>' +
          '<ul class="room-spec-list">' +
            '<li>' + room.bathroomLabel[currentLang] + '</li>' +
            '<li>' + room.bedLabel[currentLang] + '</li>' +
            '<li>' + room.floor[currentLang] + '</li>' +
          '</ul>' +
          '<div class="room-card-foot">' +
            '<div class="room-card-price">' + DATA.formatIDR(room.monthlyRate) + ' <span>' + perMonth + '</span></div>' +
            '<a href="' + detailHref + '" class="arrow-link">' +
              '<span>' + t('cta_view_detail') + '</span>' + ICON_ARROW_RIGHT +
            '</a>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function escapeAttr(str) {
    return String(str || '').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // ---------- Home Room Highlights ----------
  function renderHomeRooms() {
    const container = document.getElementById('home-rooms-grid');
    if (!container) return;
    container.innerHTML = DATA.ROOM_TYPES.map(createRoomCardHtml).join('');
    bindImageFallbacks(container);
  }

  // ---------- Tipe Kamar Filterable Directory ----------
  function renderRoomDirectory() {
    const container = document.getElementById('rooms-directory-grid');
    if (!container) return;
    const filtered = DATA.filterRooms(currentFilter);
    container.innerHTML = filtered.map(createRoomCardHtml).join('');
    bindImageFallbacks(container);

    const countEl = document.getElementById('rooms-filter-count');
    if (countEl) {
      countEl.textContent = t('filter_count_prefix') + ' ' + filtered.length + ' ' + t('filter_count_suffix');
    }

    document.querySelectorAll('[data-room-filter]').forEach(function (btn) {
      const active = btn.getAttribute('data-room-filter') === currentFilter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function initRoomFilters() {
    document.querySelectorAll('[data-room-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentFilter = btn.getAttribute('data-room-filter') || 'all';
        renderRoomDirectory();
      });
    });
  }

  function renderRoomComparison() {
    const tbody = document.getElementById('rooms-compare-tbody');
    if (!tbody) return;
    tbody.innerHTML = DATA.ROOM_TYPES.map(function (room) {
      const href = PAGE_PREFIX + 'detail-kamar.html?room=' + encodeURIComponent(room.id);
      return (
        '<tr>' +
          '<td><a href="' + href + '" style="font-weight:600; color:var(--cobalt);">' + room.name[currentLang] + '</a></td>' +
          '<td class="num">' + room.sizeSqm + ' m²</td>' +
          '<td>' + room.bathroomLabel[currentLang] + '</td>' +
          '<td>' + room.capacityLabel[currentLang] + '</td>' +
          '<td class="num">' + DATA.formatIDR(room.monthlyRate) + '</td>' +
          '<td class="num">' + DATA.formatIDR(room.annualRate) + '</td>' +
          '<td class="num">' + DATA.formatIDR(room.deposit) + '</td>' +
        '</tr>'
      );
    }).join('');
  }

  // ---------- Dynamic Detail Kamar Page ----------
  function initRoomDetail() {
    const rootEl = document.getElementById('detail-page-root');
    if (!rootEl) return;

    const params = new URLSearchParams(window.location.search);
    const qRoom = params.get('room');
    if (qRoom && DATA.ROOM_TYPES.some(function (r) { return r.id === qRoom; })) {
      currentDetailRoomId = qRoom;
    }

    const switcher = document.getElementById('detail-room-switcher');
    if (switcher) {
      switcher.innerHTML = DATA.ROOM_TYPES.map(function (room) {
        return '<button type="button" class="tab-btn" data-detail-switch="' + room.id + '">' + room.name[currentLang] + '</button>';
      }).join('');
      switcher.querySelectorAll('[data-detail-switch]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          currentDetailRoomId = btn.getAttribute('data-detail-switch');
          try {
            const url = new URL(window.location.href);
            url.searchParams.set('room', currentDetailRoomId);
            window.history.replaceState({}, '', url.toString());
          } catch (e) {
            // ignore history API errors
          }
          renderRoomDetail();
        });
      });
    }
  }

  function renderRoomDetail() {
    const rootEl = document.getElementById('detail-page-root');
    if (!rootEl) return;

    const room = DATA.getRoomById(currentDetailRoomId);

    // Update switcher button labels & active state
    document.querySelectorAll('[data-detail-switch]').forEach(function (btn) {
      const id = btn.getAttribute('data-detail-switch');
      const r = DATA.getRoomById(id);
      btn.textContent = r.name[currentLang];
      const active = id === room.id;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const bc = document.getElementById('detail-breadcrumb-room');
    if (bc) bc.textContent = room.name[currentLang];

    const mainTitle = document.getElementById('detail-room-title');
    if (mainTitle) mainTitle.textContent = room.name[currentLang];

    const metaTop = document.getElementById('detail-room-meta');
    if (metaTop) {
      metaTop.innerHTML = '<span>' + room.number + '</span><span class="meta-sep">·</span><span>' + room.sizeSqm + ' m²</span><span class="meta-sep">·</span><span>' + room.floor[currentLang] + '</span>';
    }

    const summaryEl = document.getElementById('detail-room-summary');
    if (summaryEl) summaryEl.textContent = room.summary[currentLang];

    const mainImgBtn = document.getElementById('detail-main-photo-btn');
    const mainImg = document.getElementById('detail-main-photo');
    const thumbsWrap = document.getElementById('detail-thumbs');
    if (mainImg && thumbsWrap) {
      const setMainPhoto = function (file) {
        const photoIdx = DATA.GALLERY_PHOTOS.findIndex(function (p) { return p.file === file; });
        const photoObj = photoIdx >= 0 ? DATA.GALLERY_PHOTOS[photoIdx] : null;
        mainImg.src = ASSET_PREFIX + 'assets/images/' + file;
        mainImg.alt = photoObj ? photoObj.alt[currentLang] : room.name[currentLang];
        if (mainImgBtn) {
          mainImgBtn.onclick = function () {
            if (photoIdx >= 0) openLightbox(photoIdx);
          };
        }
        thumbsWrap.querySelectorAll('.detail-thumb').forEach(function (tb) {
          tb.classList.toggle('is-active', tb.getAttribute('data-thumb-file') === file);
        });
      };

      thumbsWrap.innerHTML = room.galleryPhotos.map(function (file, idx) {
        const photoObj = DATA.GALLERY_PHOTOS.find(function (p) { return p.file === file; });
        const altText = photoObj ? photoObj.alt[currentLang] : room.name[currentLang];
        return (
          '<button type="button" class="detail-thumb' + (idx === 0 ? ' is-active' : '') + '" data-thumb-file="' + file + '" aria-label="' + escapeAttr(altText) + '">' +
            '<img src="' + ASSET_PREFIX + 'assets/images/' + file + '" alt="' + escapeAttr(altText) + '" loading="lazy">' +
          '</button>'
        );
      }).join('');

      thumbsWrap.querySelectorAll('.detail-thumb').forEach(function (tb) {
        tb.addEventListener('click', function () {
          setMainPhoto(tb.getAttribute('data-thumb-file'));
        });
      });

      setMainPhoto(room.galleryPhotos[0]);
    }

    const specsEl = document.getElementById('detail-specs-list');
    if (specsEl) {
      specsEl.innerHTML =
        '<div class="spec-row"><dt>' + t('detail_spec_size') + '</dt><dd>' + room.sizeSqm + ' m²</dd></div>' +
        '<div class="spec-row"><dt>' + t('detail_spec_floor') + '</dt><dd>' + room.floor[currentLang] + '</dd></div>' +
        '<div class="spec-row"><dt>' + t('detail_spec_bed') + '</dt><dd>' + room.bedLabel[currentLang] + '</dd></div>' +
        '<div class="spec-row"><dt>' + t('detail_spec_bath') + '</dt><dd>' + room.bathroomLabel[currentLang] + '</dd></div>' +
        '<div class="spec-row"><dt>' + t('detail_spec_cap') + '</dt><dd>' + room.capacityLabel[currentLang] + '</dd></div>' +
        '<div class="spec-row"><dt>' + t('detail_spec_monthly') + '</dt><dd>' + DATA.formatIDR(room.monthlyRate) + '</dd></div>' +
        '<div class="spec-row"><dt>' + t('detail_spec_six') + '</dt><dd>' + DATA.formatIDR(room.sixMonthRate) + '</dd></div>' +
        '<div class="spec-row"><dt>' + t('detail_spec_annual') + '</dt><dd>' + DATA.formatIDR(room.annualRate) + '</dd></div>' +
        '<div class="spec-row"><dt>' + t('detail_spec_deposit') + '</dt><dd>' + DATA.formatIDR(room.deposit) + '</dd></div>' +
        '<div class="spec-row"><dt>' + t('detail_spec_electricity') + '</dt><dd>' + room.electricityNote[currentLang] + '</dd></div>' +
        '<div class="spec-row"><dt>' + t('detail_spec_status') + '</dt><dd style="color:var(--cobalt);">' + room.statusNote[currentLang] + '</dd></div>';
    }

    const amenitiesEl = document.getElementById('detail-amenities-list');
    if (amenitiesEl) {
      amenitiesEl.innerHTML = room.amenities[currentLang].map(function (item) {
        return '<li><span class="amenity-check" aria-hidden="true">✓</span><span>' + item + '</span></li>';
      }).join('');
    }

    const waBtn = document.getElementById('detail-wa-btn');
    if (waBtn) {
      const msg = currentLang === 'id'
        ? 'Halo Rumah Sela, saya ingin mengonfirmasi ketersediaan ' + room.name.id + ' (' + DATA.formatIDR(room.monthlyRate) + '/bulan).'
        : 'Hello Rumah Sela, I would like to confirm availability for ' + room.name.en + ' (' + DATA.formatIDR(room.monthlyRate) + '/month).';
      waBtn.setAttribute('href', DATA.buildWhatsAppUrl(msg));
    }

    const otherWrap = document.getElementById('detail-other-rooms');
    if (otherWrap) {
      const others = DATA.ROOM_TYPES.filter(function (r) { return r.id !== room.id; });
      otherWrap.innerHTML = others.map(createRoomCardHtml).join('');
      bindImageFallbacks(otherWrap);
    }
  }

  // ---------- Gallery & Interactive Lightbox ----------
  function renderGalleryGrids() {
    document.querySelectorAll('[data-gallery-limit]').forEach(function (grid) {
      const limit = Number(grid.getAttribute('data-gallery-limit')) || DATA.GALLERY_PHOTOS.length;
      const slice = DATA.GALLERY_PHOTOS.slice(0, limit);
      grid.innerHTML = slice.map(function (photo, idx) {
        return (
          '<button type="button" class="gallery-tile" data-lb-index="' + idx + '" aria-label="' + escapeAttr(t('lb_open_hint') + ': ' + photo.caption[currentLang]) + '">' +
            '<img src="' + ASSET_PREFIX + 'assets/images/' + photo.file + '" alt="' + escapeAttr(photo.alt[currentLang]) + '" loading="lazy" width="480" height="360">' +
            '<span class="gallery-tile-cap">' + photo.caption[currentLang] + '</span>' +
          '</button>'
        );
      }).join('');

      grid.querySelectorAll('[data-lb-index]').forEach(function (tile) {
        tile.addEventListener('click', function () {
          openLightbox(Number(tile.getAttribute('data-lb-index')) || 0);
        });
      });
    });
  }

  function initLightbox() {
    const lb = document.getElementById('site-lightbox');
    if (!lb) return;

    const btnClose = lb.querySelector('[data-lb-close]');
    const btnPrev = lb.querySelector('[data-lb-prev]');
    const btnNext = lb.querySelector('[data-lb-next]');

    if (btnClose) btnClose.addEventListener('click', closeLightbox);
    if (btnPrev) btnPrev.addEventListener('click', function () { stepLightbox(-1); });
    if (btnNext) btnNext.addEventListener('click', function () { stepLightbox(1); });

    lb.addEventListener('click', function (e) {
      if (e.target === lb) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  function openLightbox(index) {
    const lb = document.getElementById('site-lightbox');
    if (!lb) return;
    currentLightboxIndex = (index + DATA.GALLERY_PHOTOS.length) % DATA.GALLERY_PHOTOS.length;
    updateLightboxContent();
    lb.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    const closeBtn = lb.querySelector('[data-lb-close]');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const lb = document.getElementById('site-lightbox');
    if (!lb) return;
    lb.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function stepLightbox(delta) {
    currentLightboxIndex = (currentLightboxIndex + delta + DATA.GALLERY_PHOTOS.length) % DATA.GALLERY_PHOTOS.length;
    updateLightboxContent();
  }

  function updateLightboxContent() {
    const lb = document.getElementById('site-lightbox');
    if (!lb) return;
    const photo = DATA.GALLERY_PHOTOS[currentLightboxIndex];
    if (!photo) return;
    const img = lb.querySelector('#lb-image');
    const cap = lb.querySelector('#lb-caption');
    const counter = lb.querySelector('#lb-counter');
    if (img) {
      img.src = ASSET_PREFIX + 'assets/images/' + photo.file;
      img.alt = photo.alt[currentLang];
    }
    if (cap) cap.textContent = photo.caption[currentLang];
    if (counter) counter.textContent = (currentLightboxIndex + 1) + ' / ' + DATA.GALLERY_PHOTOS.length;
  }

  // ---------- Interactive Rent Estimator (pages/harga.html) ----------
  function initEstimator() {
    const form = document.getElementById('rent-estimator-form');
    if (!form) return;
    form.addEventListener('change', updateEstimator);
    updateEstimator();
  }

  function updateEstimator() {
    const form = document.getElementById('rent-estimator-form');
    if (!form) return;

    const roomSelect = document.getElementById('est-room');
    const periodSelect = document.getElementById('est-period');
    const occSelect = document.getElementById('est-occupants');
    const carCheckbox = document.getElementById('est-car-parking');
    const occNote = document.getElementById('est-occ-note');

    const roomId = roomSelect ? roomSelect.value : 'sela-teduh';
    const room = DATA.getRoomById(roomId);

    // Sync room option names in active language
    if (roomSelect) {
      Array.from(roomSelect.options).forEach(function (opt) {
        const r = DATA.getRoomById(opt.value);
        opt.textContent = r.name[currentLang] + ' (' + DATA.formatIDR(r.monthlyRate) + '/' + (currentLang === 'id' ? 'bln' : 'mo') + ')';
      });
    }

    // Enforce 1-occupant cap for Sela Esensial
    if (occSelect) {
      const opt2 = occSelect.querySelector('option[value="2"]');
      if (room.maxOccupants < 2) {
        occSelect.value = '1';
        if (opt2) opt2.disabled = true;
        if (occNote) occNote.style.display = 'block';
      } else {
        if (opt2) opt2.disabled = false;
        if (occNote) occNote.style.display = 'none';
      }
    }

    const est = DATA.calculateEstimate({
      roomId: roomId,
      period: periodSelect ? periodSelect.value : 'monthly',
      occupants: occSelect ? Number(occSelect.value) : 1,
      includeCarParking: carCheckbox ? carCheckbox.checked : false,
    });

    const setText = function (id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText('est-out-total', DATA.formatIDR(est.firstPaymentTotal));
    setText('est-out-base', DATA.formatIDR(est.baseRent));
    setText('est-out-occ', DATA.formatIDR(est.extraOccupantTotal));
    setText('est-out-park', DATA.formatIDR(est.carParkingTotal));
    setText('est-out-deposit', DATA.formatIDR(est.deposit));
    setText('est-out-eq', DATA.formatIDR(est.monthlyEquivalent));
    setText('est-out-save', DATA.formatIDR(est.savingsVsMonthly));

    const waBtn = document.getElementById('est-wa-btn');
    if (waBtn) {
      const periodLabel = est.period === 'annual' ? (currentLang === 'id' ? '12 bulan' : '12 months')
        : (est.period === 'six' ? (currentLang === 'id' ? '6 bulan' : '6 months') : (currentLang === 'id' ? '1 bulan' : '1 month'));
      const msg = currentLang === 'id'
        ? 'Halo Rumah Sela, berikut simulasi estimasi sewa saya: ' + room.name.id + ', periode ' + periodLabel + ', ' + est.occupants + ' penghuni, parkir mobil: ' + (est.carParkingTotal > 0 ? 'Ya' : 'Tidak') + '. Perkiraan total awal: ' + DATA.formatIDR(est.firstPaymentTotal) + ' (termasuk deposit ' + DATA.formatIDR(est.deposit) + '). Mohon konfirmasi ketersediaan.'
        : 'Hello Rumah Sela, here is my rent estimate: ' + room.name.en + ', period ' + periodLabel + ', ' + est.occupants + ' occupant(s), car parking: ' + (est.carParkingTotal > 0 ? 'Yes' : 'No') + '. Estimated initial payment: ' + DATA.formatIDR(est.firstPaymentTotal) + ' (including deposit ' + DATA.formatIDR(est.deposit) + '). Please confirm availability.';
      waBtn.setAttribute('href', DATA.buildWhatsAppUrl(msg));
    }
  }

  // ---------- Accordion (Aturan Penghuni) ----------
  function initAccordions() {
    document.querySelectorAll('.accordion-trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        const item = trigger.closest('.accordion-item');
        if (!item) return;
        const isOpen = item.classList.contains('is-open');
        item.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
      });
    });
  }

  // ---------- Survey Visit Form Demo Validation (pages/lokasi.html) ----------
  function initSurveyForm() {
    const form = document.getElementById('survey-demo-form');
    if (!form) return;

    const roomSelect = document.getElementById('survey-room');
    const resultBox = document.getElementById('survey-result-box');
    const resultSummary = document.getElementById('survey-result-summary');
    const resultWa = document.getElementById('survey-result-wa');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const nameInput = document.getElementById('survey-name');
      const phoneInput = document.getElementById('survey-phone');
      const dateInput = document.getElementById('survey-date');
      const timeSelect = document.getElementById('survey-time');
      const noteInput = document.getElementById('survey-note');

      const nameVal = (nameInput.value || '').trim();
      const phoneVal = (phoneInput.value || '').replace(/\D/g, '');
      const dateVal = (dateInput.value || '').trim();

      let valid = true;

      const setErr = function (input, show) {
        const field = input.closest('.field');
        if (field) field.classList.toggle('has-error', show);
        if (show) valid = false;
      };

      setErr(nameInput, nameVal.length < 2);
      setErr(phoneInput, phoneVal.length < 9);
      setErr(dateInput, !dateVal);

      if (!valid) {
        if (resultBox) resultBox.classList.remove('is-visible');
        return;
      }

      const room = DATA.getRoomById(roomSelect ? roomSelect.value : 'sela-teduh');
      const timeLabel = timeSelect ? timeSelect.options[timeSelect.selectedIndex].textContent : '';
      const noteVal = (noteInput.value || '').trim();

      const msg = currentLang === 'id'
        ? 'Halo Rumah Sela, saya ' + nameVal + ' (' + phoneVal + ') ingin menjadwalkan survei untuk ' + room.name.id + ' pada tanggal ' + dateVal + ' (' + timeLabel + ').' + (noteVal ? ' Catatan: ' + noteVal : '')
        : 'Hello Rumah Sela, my name is ' + nameVal + ' (' + phoneVal + ') and I would like to schedule a viewing for ' + room.name.en + ' on ' + dateVal + ' (' + timeLabel + ').' + (noteVal ? ' Note: ' + noteVal : '');

      if (resultSummary) {
        resultSummary.textContent = currentLang === 'id'
          ? nameVal + ' · ' + room.name.id + ' · ' + dateVal + ' · ' + timeLabel
          : nameVal + ' · ' + room.name.en + ' · ' + dateVal + ' · ' + timeLabel;
      }
      if (resultWa) resultWa.setAttribute('href', DATA.buildWhatsAppUrl(msg));
      if (resultBox) {
        resultBox.classList.add('is-visible');
        resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  // ---------- Subtle Scroll Reveal ----------
  function initScrollReveal() {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.documentElement.classList.add('js-ready');
    const items = document.querySelectorAll('[data-reveal]');
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-pending');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    items.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.96) {
        el.classList.add('is-pending');
        io.observe(el);
      }
    });
  }

  // ---------- Boot ----------
  document.addEventListener('DOMContentLoaded', function () {
    initScrollChrome();
    initMobileMenu();
    bindLanguageSwitchers();
    initRoomFilters();
    initRoomDetail();
    initLightbox();
    initEstimator();
    initAccordions();
    initSurveyForm();
    bindImageFallbacks(document);
    applyTranslations();
    initScrollReveal();
  });
})();
