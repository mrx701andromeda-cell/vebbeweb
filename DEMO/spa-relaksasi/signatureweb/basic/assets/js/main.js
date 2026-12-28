/* ==========================================================================
   SUKHA HOUSE — MAIN CLIENT INTERACTIONS (D084)
   Handles: ID/EN language switcher (localStorage), sticky header, mobile drawer,
            treatment ledger & arched featured cards, category filter,
            dynamic detail-treatment switcher (?item=<slug>),
            10-photo Lightbox gallery, reservation demo form -> WA draft,
            FAQ accordion, scroll reveal, and back-to-top.
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.SUKHA_DATA;
  var DICT = window.SUKHA_TRANSLATIONS || {};
  if (!DATA) return;

  var isSubpage = window.location.pathname.indexOf('/pages/') !== -1;
  var basePrefix = isSubpage ? '../' : '';
  var detailHref = isSubpage ? 'detail-treatment.html' : 'pages/detail-treatment.html';
  var packagesHref = isSubpage ? 'paket.html' : 'pages/paket.html';

  var currentLang = DATA.normalizeLang(safeGetStorage(DATA.CONFIG.storageLangKey) || 'id');
  var activeCategory = 'all';
  var activeDetailSlug = readSlugFromUrl();
  var lightboxIndex = 0;
  var lastFocused = null;

  function safeGetStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_err) {
      return null;
    }
  }

  function safeSetStorage(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_err) {
      /* ignore */
    }
  }

  function t(key) {
    var pack = DICT[currentLang] || DICT.id || {};
    return Object.prototype.hasOwnProperty.call(pack, key) ? pack[key] : key;
  }

  function escHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function readSlugFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var slug = params.get('item');
    var found = DATA.findTreatmentBySlug(DATA.TREATMENTS, slug);
    return found ? found.slug : DATA.TREATMENTS[0].slug;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;

    var pageKey = document.body.getAttribute('data-page') || 'home';
    var titleKey = 'meta.' + pageKey + '.title';
    var descKey = 'meta.' + pageKey + '.desc';
    if (DICT[currentLang] && DICT[currentLang][titleKey]) {
      document.title = DICT[currentLang][titleKey];
    }
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && DICT[currentLang] && DICT[currentLang][descKey]) {
      metaDesc.setAttribute('content', DICT[currentLang][descKey]);
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (DICT[currentLang] && Object.prototype.hasOwnProperty.call(DICT[currentLang], key)) {
        el.textContent = DICT[currentLang][key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (DICT[currentLang] && Object.prototype.hasOwnProperty.call(DICT[currentLang], key)) {
        el.innerHTML = DICT[currentLang][key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (DICT[currentLang] && Object.prototype.hasOwnProperty.call(DICT[currentLang], key)) {
        el.setAttribute('placeholder', DICT[currentLang][key]);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (DICT[currentLang] && Object.prototype.hasOwnProperty.call(DICT[currentLang], key)) {
        el.setAttribute('aria-label', DICT[currentLang][key]);
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var isMatch = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    document.querySelectorAll('[data-floating-wa]').forEach(function (link) {
      link.setAttribute('href', DATA.buildWhatsAppUrl(t('wa.floatingMsg')));
    });

    // Re-render dynamic components
    renderFeaturedCards();
    renderTreatmentLedgers();
    renderTreatmentDetail();
    renderGalleryMosaic();
    if (lightboxEl && lightboxEl.classList.contains('is-open')) {
      updateLightboxView();
    }
  }

  function renderFeaturedCards() {
    var containers = document.querySelectorAll('[data-featured-treatments]');
    if (!containers.length) return;
    var items = DATA.TREATMENTS.slice(0, 3);
    var html = items.map(function (item) {
      return (
        '<article class="arch-card" data-reveal>' +
          '<a class="frame-arch" href="' + detailHref + '?item=' + encodeURIComponent(item.slug) + '">' +
            '<img src="' + basePrefix + item.image + '" alt="' + escHtml(item.title[currentLang]) + '" loading="lazy" />' +
          '</a>' +
          '<div class="arch-card-body">' +
            '<span class="micro-label">' + escHtml(item.categoryLabel[currentLang]) + ' · ' + item.durationMin + ' ' + escHtml(t('common.minutes')) + '</span>' +
            '<h3 class="arch-card-title">' + escHtml(item.title[currentLang]) + '</h3>' +
            '<p class="arch-card-desc">' + escHtml(item.summary[currentLang]) + '</p>' +
            '<div class="arch-card-foot">' +
              '<span class="tabular">' + escHtml(item.priceId) + ' <small>(' + escHtml(t('common.demoRate')) + ')</small></span>' +
              '<a class="link-ornament" href="' + detailHref + '?item=' + encodeURIComponent(item.slug) + '">' + escHtml(t('common.viewDetail')) + '</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
    containers.forEach(function (box) {
      box.innerHTML = html;
      revealNowIn(box);
    });
  }

  function renderTreatmentLedgers() {
    var containers = document.querySelectorAll('[data-treatment-ledger]');
    if (!containers.length) return;
    containers.forEach(function (box) {
      var isFilterable = box.hasAttribute('data-filterable');
      var limit = parseInt(box.getAttribute('data-limit') || '0', 10);
      var list = isFilterable ? DATA.filterTreatments(DATA.TREATMENTS, activeCategory) : DATA.TREATMENTS;
      if (limit > 0) list = list.slice(0, limit);

      if (!list.length) {
        box.innerHTML = '<p class="demo-callout">' + escHtml(t('treat.empty')) + '</p>';
        return;
      }

      box.innerHTML = list.map(function (item) {
        return (
          '<article class="ledger-row">' +
            '<span class="ledger-idx tabular">' + escHtml(item.code) + '</span>' +
            '<div class="ledger-main">' +
              '<div class="ledger-main-top">' +
                '<a class="ledger-name" href="' + detailHref + '?item=' + encodeURIComponent(item.slug) + '">' + escHtml(item.title[currentLang]) + '</a>' +
                '<span class="ledger-dots" aria-hidden="true"></span>' +
                '<span class="ledger-duration tabular">' + item.durationMin + ' ' + escHtml(t('common.minutes')) + '</span>' +
              '</div>' +
              '<p class="ledger-desc">' + escHtml(item.summary[currentLang]) + '</p>' +
            '</div>' +
            '<div class="ledger-price-col">' +
              '<span class="ledger-price tabular">' + escHtml(item.priceId) + '</span>' +
              '<a class="link-ornament" href="' + detailHref + '?item=' + encodeURIComponent(item.slug) + '">' + escHtml(t('common.viewDetail')) + '</a>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    });
  }

  function renderTreatmentDetail() {
    var target = document.querySelector('[data-treatment-detail]');
    var switcher = document.querySelector('[data-detail-switcher]');
    if (!target) return;

    var item = DATA.findTreatmentBySlug(DATA.TREATMENTS, activeDetailSlug);
    if (!item) return;

    if (switcher) {
      switcher.innerHTML = DATA.TREATMENTS.map(function (tr) {
        var active = tr.slug === item.slug;
        return (
          '<button type="button" class="detail-tab' + (active ? ' is-active' : '') + '" ' +
            'data-slug="' + escHtml(tr.slug) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
            escHtml(tr.code + ' · ' + tr.title[currentLang]) +
          '</button>'
        );
      }).join('');
    }

    var benefitsHtml = item.benefits[currentLang].map(function (b) {
      return '<li>' + escHtml(b) + '</li>';
    }).join('');

    var stepsHtml = item.steps[currentLang].map(function (s, idx) {
      return '<li><span class="sn tabular">0' + (idx + 1) + '</span><span>' + escHtml(s) + '</span></li>';
    }).join('');

    target.innerHTML = (
      '<div class="detail-layout">' +
        '<div class="frame-arch">' +
          '<img src="' + basePrefix + item.image + '" alt="' + escHtml(item.title[currentLang]) + '" />' +
        '</div>' +
        '<div>' +
          '<span class="stamp-tag">' + escHtml(item.categoryLabel[currentLang]) + ' · ' + escHtml(item.priceNote[currentLang]) + '</span>' +
          '<h2 class="section-heading" style="margin-top:16px">' + escHtml(item.title[currentLang]) + '</h2>' +
          '<p class="section-intro">' + escHtml(item.summary[currentLang]) + '</p>' +
          '<dl class="detail-specs">' +
            '<div><dt class="spec-label">' + escHtml(t('detail.spec.duration')) + '</dt><dd class="spec-value tabular">' + item.durationMin + ' ' + escHtml(t('common.minutes')) + '</dd></div>' +
            '<div><dt class="spec-label">' + escHtml(t('detail.spec.area')) + '</dt><dd class="spec-value">' + escHtml(item.bodyArea[currentLang]) + '</dd></div>' +
            '<div><dt class="spec-label">' + escHtml(t('detail.spec.rate')) + '</dt><dd class="spec-value tabular">' + escHtml(item.priceId) + '</dd></div>' +
          '</dl>' +
          '<h3 class="micro-label" style="margin-bottom:10px">' + escHtml(t('detail.benefitsTitle')) + '</h3>' +
          '<ul class="package-list" style="margin-top:0;border-top:0;padding-top:0">' + benefitsHtml + '</ul>' +
          '<h3 class="micro-label" style="margin-top:24px">' + escHtml(t('detail.stepsTitle')) + '</h3>' +
          '<ol class="step-list">' + stepsHtml + '</ol>' +
          '<div class="demo-callout"><strong>' + escHtml(t('detail.noteTitle')) + ':</strong> ' + escHtml(item.note[currentLang]) + '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:24px">' +
            '<a class="btn btn--ink" href="' + packagesHref + '#reservasi">' + escHtml(t('detail.bookThis')) + '</a>' +
            '<a class="btn btn--ghost" href="' + (isSubpage ? 'treatment.html' : 'pages/treatment.html') + '">' + escHtml(t('detail.backMenu')) + '</a>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderGalleryMosaic() {
    var box = document.querySelector('[data-gallery-mosaic]');
    if (!box) return;
    box.innerHTML = DATA.PHOTOS.map(function (photo, idx) {
      return (
        '<button type="button" class="gallery-thumb" data-lightbox-open="' + idx + '" aria-label="' + escHtml(photo.alt[currentLang]) + '">' +
          '<img src="' + basePrefix + photo.file + '" alt="' + escHtml(photo.alt[currentLang]) + '" loading="lazy" />' +
          '<span>' + String(idx + 1).padStart(2, '0') + ' · ' + escHtml(photo.caption[currentLang]) + '</span>' +
        '</button>'
      );
    }).join('');
  }

  // Lightbox controls
  var lightboxEl = document.querySelector('[data-lightbox]');
  function openLightbox(idx) {
    if (!lightboxEl) return;
    lastFocused = document.activeElement;
    lightboxIndex = (idx + DATA.PHOTOS.length) % DATA.PHOTOS.length;
    updateLightboxView();
    lightboxEl.classList.add('is-open');
    lightboxEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var closeBtn = lightboxEl.querySelector('[data-lightbox-close]');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.classList.remove('is-open');
    lightboxEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function updateLightboxView() {
    if (!lightboxEl) return;
    var photo = DATA.PHOTOS[lightboxIndex];
    if (!photo) return;
    var img = lightboxEl.querySelector('[data-lightbox-img]');
    var cap = lightboxEl.querySelector('[data-lightbox-cap]');
    var counter = lightboxEl.querySelector('[data-lightbox-count]');
    if (img) {
      img.src = basePrefix + photo.file;
      img.alt = photo.alt[currentLang];
    }
    if (cap) cap.textContent = photo.caption[currentLang];
    if (counter) counter.textContent = (lightboxIndex + 1) + ' / ' + DATA.PHOTOS.length;
  }

  // Events: language switcher
  document.addEventListener('click', function (ev) {
    var langBtn = ev.target.closest('[data-lang-btn]');
    if (langBtn) {
      currentLang = DATA.normalizeLang(langBtn.getAttribute('data-lang-btn'));
      safeSetStorage(DATA.CONFIG.storageLangKey, currentLang);
      applyTranslations();
      return;
    }

    var filterBtn = ev.target.closest('[data-filter-category]');
    if (filterBtn) {
      activeCategory = filterBtn.getAttribute('data-filter-category') || 'all';
      document.querySelectorAll('[data-filter-category]').forEach(function (b) {
        var on = b === filterBtn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      renderTreatmentLedgers();
      return;
    }

    var detailTab = ev.target.closest('[data-slug]');
    if (detailTab) {
      activeDetailSlug = detailTab.getAttribute('data-slug') || DATA.TREATMENTS[0].slug;
      try {
        window.history.replaceState({}, '', '?item=' + encodeURIComponent(activeDetailSlug));
      } catch (_err) { /* ignore */ }
      renderTreatmentDetail();
      return;
    }

    var pkgPick = ev.target.closest('[data-pick-service]');
    if (pkgPick) {
      var val = pkgPick.getAttribute('data-pick-service');
      var sel = document.getElementById('res-service');
      if (sel && val) sel.value = val;
      var formSec = document.getElementById('reservasi');
      if (formSec) formSec.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    var lbOpen = ev.target.closest('[data-lightbox-open]');
    if (lbOpen) {
      openLightbox(parseInt(lbOpen.getAttribute('data-lightbox-open') || '0', 10));
      return;
    }

    if (ev.target.closest('[data-lightbox-close]') || (lightboxEl && ev.target === lightboxEl)) {
      closeLightbox();
      return;
    }

    if (ev.target.closest('[data-lightbox-prev]')) {
      lightboxIndex = (lightboxIndex - 1 + DATA.PHOTOS.length) % DATA.PHOTOS.length;
      updateLightboxView();
      return;
    }

    if (ev.target.closest('[data-lightbox-next]')) {
      lightboxIndex = (lightboxIndex + 1) % DATA.PHOTOS.length;
      updateLightboxView();
      return;
    }

    var accBtn = ev.target.closest('.accordion-trigger');
    if (accBtn) {
      var expanded = accBtn.getAttribute('aria-expanded') === 'true';
      var panel = accBtn.nextElementSibling;
      accBtn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      var sym = accBtn.querySelector('.sym');
      if (sym) sym.textContent = expanded ? '+' : '−';
      if (panel) {
        panel.style.maxHeight = expanded ? '0px' : panel.scrollHeight + 'px';
      }
      return;
    }
  });

  // Mobile drawer
  var drawer = document.querySelector('[data-mobile-drawer]');
  var openMenuBtn = document.querySelector('[data-menu-open]');
  var closeMenuBtn = document.querySelector('[data-menu-close]');

  function setDrawerOpen(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (openMenuBtn) openMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (openMenuBtn) openMenuBtn.addEventListener('click', function () { setDrawerOpen(true); });
  if (closeMenuBtn) closeMenuBtn.addEventListener('click', function () { setDrawerOpen(false); });
  if (drawer) {
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setDrawerOpen(false); });
    });
  }

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      if (lightboxEl && lightboxEl.classList.contains('is-open')) closeLightbox();
      if (drawer && drawer.classList.contains('is-open')) setDrawerOpen(false);
    }
    if (lightboxEl && lightboxEl.classList.contains('is-open')) {
      if (ev.key === 'ArrowLeft') {
        lightboxIndex = (lightboxIndex - 1 + DATA.PHOTOS.length) % DATA.PHOTOS.length;
        updateLightboxView();
      } else if (ev.key === 'ArrowRight') {
        lightboxIndex = (lightboxIndex + 1) % DATA.PHOTOS.length;
        updateLightboxView();
      }
    }
  });

  // Reservation Demo Form (client-side only -> WhatsApp draft)
  var resForm = document.querySelector('[data-reserve-form]');
  if (resForm) {
    resForm.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = (document.getElementById('res-name') || {}).value || '';
      var phone = (document.getElementById('res-phone') || {}).value || '';
      var serviceEl = document.getElementById('res-service');
      var date = (document.getElementById('res-date') || {}).value || '';
      var timeEl = document.getElementById('res-time');
      var notes = (document.getElementById('res-notes') || {}).value || '';
      var feedback = document.querySelector('[data-form-feedback]');

      if (!name.trim() || !phone.trim() || !date.trim()) {
        if (feedback) {
          feedback.hidden = false;
          feedback.className = 'form-feedback is-error';
          feedback.textContent = t('res.errMissing');
        }
        return;
      }

      var serviceText = serviceEl && serviceEl.selectedOptions[0] ? serviceEl.selectedOptions[0].textContent : '';
      var timeText = timeEl && timeEl.selectedOptions[0] ? timeEl.selectedOptions[0].textContent : '';

      var message = currentLang === 'en'
        ? 'Hello Sukha House (Demo Booking Draft),\n' +
          'Name: ' + name.trim() + '\n' +
          'WhatsApp: ' + phone.trim() + '\n' +
          'Selection: ' + serviceText + '\n' +
          'Preferred Date: ' + date.trim() + '\n' +
          'Preferred Time: ' + timeText + '\n' +
          (notes.trim() ? 'Notes: ' + notes.trim() + '\n' : '') +
          'Status: Illustrative static demo request.'
        : 'Halo Sukha House (Draf Reservasi Demo),\n' +
          'Nama: ' + name.trim() + '\n' +
          'WhatsApp: ' + phone.trim() + '\n' +
          'Pilihan: ' + serviceText + '\n' +
          'Tanggal: ' + date.trim() + '\n' +
          'Jam: ' + timeText + '\n' +
          (notes.trim() ? 'Catatan: ' + notes.trim() + '\n' : '') +
          'Status: Permintaan simulasi demo statis.';

      var waHref = DATA.buildWhatsAppUrl(message);
      if (feedback) {
        feedback.hidden = false;
        feedback.className = 'form-feedback';
        feedback.innerHTML =
          '<p style="margin-bottom:10px">' + escHtml(t('res.okPrefix')) + '</p>' +
          '<a class="btn btn--ink btn--sm" href="' + escHtml(waHref) + '" target="_blank" rel="noopener noreferrer">' +
            escHtml(t('res.okLink')) +
          '</a>';
      }
    });
  }

  // Sticky header & back-to-top
  var header = document.querySelector('.site-header');
  var topBtn = document.querySelector('[data-back-top]');
  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle('is-scrolled', y > 16);
    if (topBtn) topBtn.classList.toggle('is-visible', y > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Scroll reveal (progressive: never hides content permanently)
  var observer = null;
  function revealNowIn(scope) {
    var items = (scope || document).querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-revealed'); });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('will-reveal');
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px 80px 0px' });
    }
    items.forEach(function (el) {
      if (el.classList.contains('is-revealed')) return;
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 80) {
        el.classList.add('is-revealed');
      } else {
        el.classList.add('will-reveal');
        observer.observe(el);
      }
    });
  }

  // Init
  applyTranslations();
  revealNowIn(document);
})();
