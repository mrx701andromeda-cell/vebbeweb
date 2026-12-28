/* ==========================================================================
   BUMI JELAJAH — Interactive Editorial Engine (Pure Static JS)
   ========================================================================== */
(function () {
  'use strict';

  var LANG_KEY = 'bumi_jelajah_lang';
  var U = window.BumiUtils;
  var T = window.BUMI_TRANSLATIONS;

  document.documentElement.classList.add('js-enabled');

  function getLang() {
    try {
      return U.normalizeLang(localStorage.getItem(LANG_KEY) || 'id');
    } catch (_e) {
      return 'id';
    }
  }

  function setLang(lang) {
    var next = U.normalizeLang(lang);
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch (_e) {
      /* ignore */
    }
    applyTranslations(next);
  }

  function tr(key, lang) {
    var active = lang || getLang();
    var dict = T && T[active] ? T[active] : {};
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : key;
  }

  function applyTranslations(lang) {
    var active = U.normalizeLang(lang);
    document.documentElement.lang = active;

    var pageMeta = document.body.getAttribute('data-page-meta');
    if (pageMeta) {
      var titleKey = 'meta.' + pageMeta + '.title';
      var descKey = 'meta.' + pageMeta + '.desc';
      if (T[active][titleKey]) document.title = T[active][titleKey];
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && T[active][descKey]) metaDesc.setAttribute('content', T[active][descKey]);
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (T[active][key] !== undefined) el.textContent = T[active][key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (T[active][key] !== undefined) el.setAttribute('placeholder', T[active][key]);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (T[active][key] !== undefined) el.setAttribute('aria-label', T[active][key]);
    });

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang-btn') === active ? 'true' : 'false');
    });

    updateFilterCount();
    updateTripEstimator();
  }

  /* Language buttons */
  document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setLang(btn.getAttribute('data-lang-btn'));
    });
  });

  /* Dropdown navigation */
  document.querySelectorAll('.nav-dropdown').forEach(function (wrap) {
    var trigger = wrap.querySelector('.nav-dropdown-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = wrap.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function () {
    document.querySelectorAll('.nav-dropdown.is-open').forEach(function (wrap) {
      wrap.classList.remove('is-open');
      var trigger = wrap.querySelector('.nav-dropdown-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  });

  /* Mobile drawer */
  var drawer = document.getElementById('mobile-drawer');
  var toggleBtn = document.querySelector('.mobile-menu-toggle');
  var closeBtn = document.querySelector('.mobile-drawer-close');
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (toggleBtn) toggleBtn.addEventListener('click', function () { setDrawer(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer) setDrawer(false);
    });
  }

  /* Destination category filter */
  var destCards = Array.prototype.slice.call(document.querySelectorAll('[data-dest-card]'));
  function updateFilterCount() {
    var countEl = document.querySelector('[data-filter-count]');
    if (!countEl) return;
    var visible = destCards.filter(function (c) { return !c.hidden; }).length;
    countEl.textContent = getLang() === 'en'
      ? 'Showing ' + visible + ' destinations'
      : 'Menampilkan ' + visible + ' destinasi';
  }
  document.querySelectorAll('[data-filter-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter-btn') || 'all';
      document.querySelectorAll('[data-filter-btn]').forEach(function (b) {
        var active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      destCards.forEach(function (card) {
        var raw = (card.getAttribute('data-category') || '').toLowerCase().split(/\s+/);
        card.hidden = !(cat === 'all' || raw.indexOf(cat) !== -1);
      });
      updateFilterCount();
    });
  });

  /* Tabs */
  document.querySelectorAll('[data-tab-group]').forEach(function (group) {
    var buttons = group.querySelectorAll('[data-tab-target]');
    var panels = group.querySelectorAll('[data-tab-panel]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-tab-target');
        buttons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          p.hidden = p.id !== id;
        });
      });
    });
  });

  /* Accordion (Itinerary & FAQ) */
  document.querySelectorAll('.accordion-trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.accordion-item');
      if (!item) return;
      var open = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  /* Trip Estimator */
  var estRoot = document.querySelector('[data-trip-estimator]');
  function updateTripEstimator() {
    if (!estRoot) return;
    var select = estRoot.querySelector('[data-est-package]');
    var paxInput = estRoot.querySelector('[data-est-pax]');
    var charterBox = estRoot.querySelector('[data-est-charter]');
    var photoBox = estRoot.querySelector('[data-est-photo]');
    var totalEl = estRoot.querySelector('[data-est-total]');
    var noteEl = estRoot.querySelector('[data-est-note]');
    var rate = select ? Number(select.value) || 6850000 : 6850000;
    var pax = paxInput ? Number(paxInput.value) || 2 : 2;
    var res = U.estimateTripCost(rate, pax, {
      privateCharter: Boolean(charterBox && charterBox.checked),
      photoJournal: Boolean(photoBox && photoBox.checked),
    });
    if (totalEl) totalEl.textContent = U.formatIDR(res.total);
    if (noteEl) {
      var pct = Math.round(res.discountRate * 100);
      noteEl.textContent = getLang() === 'en'
        ? (pct > 0 ? pct + '% small-group saving applied for ' + res.travelers + ' guests (sample).' : 'Standard indicative rate for ' + res.travelers + ' guests (excluding airfare).')
        : (pct > 0 ? 'Potongan grup ' + pct + '% diterapkan untuk ' + res.travelers + ' peserta (contoh).' : 'Tarif indikatif standar untuk ' + res.travelers + ' peserta (di luar tiket pesawat).');
    }
  }
  if (estRoot) {
    estRoot.addEventListener('input', updateTripEstimator);
    estRoot.addEventListener('change', updateTripEstimator);
  }

  /* Testimonial Slider */
  var slides = Array.prototype.slice.call(document.querySelectorAll('.quote-slide'));
  var qCount = document.querySelector('[data-quote-count]');
  var qIdx = 0;
  function showSlide(next) {
    if (!slides.length) return;
    qIdx = (next + slides.length) % slides.length;
    slides.forEach(function (s, i) { s.classList.toggle('is-active', i === qIdx); });
    if (qCount) qCount.textContent = (qIdx + 1) + ' / ' + slides.length;
  }
  var prevQ = document.querySelector('[data-quote-prev]');
  var nextQ = document.querySelector('[data-quote-next]');
  if (prevQ) prevQ.addEventListener('click', function () { showSlide(qIdx - 1); });
  if (nextQ) nextQ.addEventListener('click', function () { showSlide(qIdx + 1); });

  /* Gallery Lightbox */
  var lb = document.getElementById('lightbox');
  var lbBtns = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-src]'));
  var lbIdx = 0;
  function renderLightbox() {
    if (!lb || !lbBtns.length) return;
    var active = lbBtns[lbIdx];
    var img = lb.querySelector('img');
    var cap = lb.querySelector('[data-lightbox-caption]');
    var cnt = lb.querySelector('[data-lightbox-count]');
    if (img) {
      img.src = active.getAttribute('data-lightbox-src');
      img.alt = active.querySelector('img') ? active.querySelector('img').alt : '';
    }
    var capKey = active.getAttribute('data-lightbox-cap-key');
    if (cap && capKey) cap.textContent = tr(capKey);
    if (cnt) cnt.textContent = (lbIdx + 1) + ' / ' + lbBtns.length;
  }
  function openLightbox(idx) {
    if (!lb) return;
    lbIdx = idx;
    renderLightbox();
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
  }
  lbBtns.forEach(function (btn, idx) {
    btn.addEventListener('click', function () { openLightbox(idx); });
  });
  if (lb) {
    var lbClose = lb.querySelector('[data-lightbox-close]');
    var lbPrev = lb.querySelector('[data-lightbox-prev]');
    var lbNext = lb.querySelector('[data-lightbox-next]');
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () { lbIdx = (lbIdx - 1 + lbBtns.length) % lbBtns.length; renderLightbox(); });
    if (lbNext) lbNext.addEventListener('click', function () { lbIdx = (lbIdx + 1) % lbBtns.length; renderLightbox(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeLightbox();
      setDrawer(false);
    } else if (lb && lb.classList.contains('is-open')) {
      if (e.key === 'ArrowRight') { lbIdx = (lbIdx + 1) % lbBtns.length; renderLightbox(); }
      if (e.key === 'ArrowLeft') { lbIdx = (lbIdx - 1 + lbBtns.length) % lbBtns.length; renderLightbox(); }
    }
  });

  /* Custom Trip Inquiry Form (Frontend Only -> Manual WA Summary) */
  var form = document.getElementById('inquiry-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = {
        name: form.elements.name.value,
        phone: form.elements.phone.value,
        email: form.elements.email ? form.elements.email.value : '',
        destination: form.elements.destination ? form.elements.destination.value : 'Flores & Komodo',
        departureDate: form.elements.departureDate.value,
        travelers: form.elements.travelers.value,
        notes: form.elements.notes ? form.elements.notes.value : '',
      };
      var check = U.validateInquiryForm(data);
      ['name', 'phone', 'email', 'departureDate', 'travelers'].forEach(function (field) {
        var el = form.querySelector('[data-err="' + field + '"]');
        if (el) el.textContent = check.errors[field] ? tr(check.errors[field]) : '';
      });
      var summary = document.getElementById('inquiry-summary');
      if (!check.valid) {
        if (summary) summary.hidden = true;
        return;
      }
      if (summary) {
        var rows = summary.querySelector('[data-summary-rows]');
        var waLink = summary.querySelector('[data-summary-wa]');
        if (rows) {
          var lang = getLang();
          var pairs = [
            [lang === 'en' ? 'Guest Name' : 'Nama', data.name.trim()],
            ['WhatsApp', data.phone.trim()],
            [lang === 'en' ? 'Region' : 'Destinasi', data.destination],
            [lang === 'en' ? 'Departure' : 'Berangkat', data.departureDate],
            [lang === 'en' ? 'Travelers' : 'Peserta', String(data.travelers) + (lang === 'en' ? ' guests' : ' orang')],
          ];
          if (data.notes.trim()) pairs.push([lang === 'en' ? 'Notes' : 'Catatan', data.notes.trim()]);
          rows.innerHTML = '';
          pairs.forEach(function (p) {
            var row = document.createElement('div');
            row.className = 'summary-row';
            var k = document.createElement('span');
            k.textContent = p[0];
            var v = document.createElement('strong');
            v.textContent = p[1];
            row.appendChild(k);
            row.appendChild(v);
            rows.appendChild(row);
          });
        }
        var msg = (getLang() === 'en'
          ? 'Hello Bumi Jelajah, I would like to inquire about a custom route:\n'
          : 'Halo Bumi Jelajah, saya ingin berkonsultasi mengenai rute perjalanan:\n')
          + '- Nama: ' + data.name.trim() + '\n'
          + '- WA: ' + data.phone.trim() + '\n'
          + '- Destinasi: ' + data.destination + '\n'
          + '- Tanggal: ' + data.departureDate + '\n'
          + '- Peserta: ' + data.travelers + '\n'
          + (data.notes.trim() ? '- Catatan: ' + data.notes.trim() : '');
        if (waLink) waLink.href = U.buildWhatsAppUrl(U.DEMO_WA_PHONE, msg);
        summary.hidden = false;
        summary.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  /* Vertical Storytelling Rail Scroll-Spy (Home) */
  var railLinks = Array.prototype.slice.call(document.querySelectorAll('.rail-link[href^="#"]'));
  if (railLinks.length && 'IntersectionObserver' in window) {
    var secObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = '#' + entry.target.id;
          railLinks.forEach(function (l) {
            l.classList.toggle('is-active', l.getAttribute('href') === id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -45% 0px' });
    railLinks.forEach(function (l) {
      var target = document.querySelector(l.getAttribute('href'));
      if (target) secObserver.observe(target);
    });
  }

  /* Scroll Reveal */
  var reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length && 'IntersectionObserver' in window) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          revObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { revObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* Back to Top */
  var topBtn = document.querySelector('.fab-top');
  if (topBtn) {
    window.addEventListener('scroll', function () {
      topBtn.classList.toggle('is-visible', window.scrollY > 420);
    }, { passive: true });
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Graceful image fallback */
  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      img.style.minHeight = '180px';
      img.style.background = '#252b1f';
    });
  });

  applyTranslations(getLang());
})();
