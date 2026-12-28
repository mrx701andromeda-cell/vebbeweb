/**
 * RUMAH EMBUN — Public Interactive Engine (Dwibahasa ID/EN)
 * Fitur: Navigasi & Megamenu, Tombol Admin Jelas, Parallax Taman, Mode Terang/Gelap,
 * Pencarian Global, Kalender Ketersediaan per Unit, Pencegahan Jadwal Ganda,
 * Estimasi Biaya & Promo, Perbandingan & Favorit Unit, Lightbox Galeri per Ruangan,
 * Video Facade (maks. 3), Slider Testimoni, FAQ Accordion, Reservasi Bertahap + Kode,
 * Cek Status Reservasi, Anti-Spam, dan WhatsApp Handoff.
 */
(function () {
  const LANG_KEY = 'rumah_embun_lang';
  const THEME_KEY = 'rumah_embun_theme';
  const FAV_KEY = 'rumah_embun_favs';
  const COMPARE_KEY = 'rumah_embun_compare';
  const ANN_DISMISS_KEY = 'rumah_embun_ann_closed';

  const isInPages = /\/pages\//.test(window.location.pathname);
  const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

  function pagePath(target) {
    if (!target) return isInPages ? '../index.html' : 'index.html';
    if (target.startsWith('http') || target.startsWith('#') || target.startsWith('mailto:') || target.startsWith('tel:')) return target;
    if (target === 'index.html') return isInPages ? '../index.html' : 'index.html';
    if (target.startsWith('pages/')) {
      const f = target.replace(/^pages\//, '');
      return isInPages ? f : 'pages/' + f;
    }
    if (target.startsWith('admin/') || target.startsWith('assets/')) {
      return isInPages ? '../' + target : target;
    }
    return isInPages ? target : 'pages/' + target;
  }

  function imgPath(filename) {
    return (isInPages ? '../assets/images/' : 'assets/images/') + filename;
  }

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
  }

  function getLang() {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'id';
  }

  function t(val) {
    if (val && typeof val === 'object' && ('id' in val || 'en' in val)) {
      return getLang() === 'en' ? (val.en || val.id) : (val.id || val.en);
    }
    return val ?? '';
  }

  function formatRp(num) {
    return 'Rp' + Math.round(Number(num) || 0).toLocaleString('id-ID');
  }

  function getTheme() {
    const s = localStorage.getItem(THEME_KEY);
    if (s === 'dark' || s === 'light') return s;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem(THEME_KEY, theme);
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-label', getLang() === 'en' ? (isDark ? 'Switch to light mode' : 'Switch to dark mode') : (isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'));
      btn.innerHTML = isDark
        ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>';
    });
  }

  function brandMarkSvg(size = 26) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M5 31 L22.5 12 L40.5 27.5 C42.6 29.4 41.6 32.8 39 34.4 C37.2 35.5 36.2 37.2 36.2 38.8 A3.8 3.8 0 1 0 43.8 38.8 C43.8 36.2 40 31.8 40 31.8" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="40" cy="39" r="2.2" fill="#8C6D3F"/>
    </svg>`;
  }

  function toast(msg) {
    let el = document.getElementById('re-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 're-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 3200);
  }

  // ---- Pure Reservation / Season / Anti-Overlap Helpers ----
  function getSeasonInfo(dateStr, seasonalRates) {
    const d = new Date(dateStr + 'T00:00:00');
    const m = d.getMonth() + 1;
    const day = d.getDate();
    const dow = d.getDay();
    const rates = seasonalRates || [];
    const peak = rates.find(r => r.id === 'peak') || { multiplier: 1.4, minNights: 3, name: { id: 'Puncak', en: 'Peak' } };
    const high = rates.find(r => r.id === 'high') || { multiplier: 1.2, minNights: 2, name: { id: 'Libur', en: 'High' } };
    const low = rates.find(r => r.id === 'low') || { multiplier: 1.0, minNights: 1, name: { id: 'Tenang', en: 'Calm' } };
    if ((m === 12 && day >= 20) || (m === 1 && day <= 5)) return peak;
    if ((m >= 6 && m <= 9) || dow === 5 || dow === 6) return high;
    return low;
  }

  function listDatesBetween(startStr, endStr) {
    const out = [];
    const cur = new Date(startStr + 'T00:00:00');
    const end = new Date(endStr + 'T00:00:00');
    let guard = 0;
    while (cur < end && guard < 120) {
      out.push(cur.toISOString().slice(0, 10));
      cur.setDate(cur.getDate() + 1);
      guard++;
    }
    return out;
  }

  function isDateStatus(unit, dateStr, reservations) {
    if (!unit) return 'free';
    if ((unit.cleaningDates || []).includes(dateStr)) return 'cleaning';
    if ((unit.bookedRanges || []).some(r => dateStr >= r.start && dateStr < r.end)) return 'booked';
    if (reservations && reservations.some(r =>
      r.unitId === unit.id &&
      r.status !== 'batal' &&
      dateStr >= r.checkIn && dateStr < r.checkOut
    )) return 'booked';
    return 'free';
  }

  function checkAvailability(unit, checkIn, checkOut, reservations) {
    if (!checkIn || !checkOut || checkOut <= checkIn) {
      return { ok: false, reason: 'invalid_range' };
    }
    const nights = listDatesBetween(checkIn, checkOut);
    if (nights.length === 0) return { ok: false, reason: 'invalid_range' };
    for (const d of nights) {
      const st = isDateStatus(unit, d, reservations);
      if (st === 'booked') return { ok: false, reason: 'overlap_booked', date: d };
      if (st === 'cleaning') return { ok: false, reason: 'overlap_cleaning', date: d };
    }
    return { ok: true, nights: nights.length, dates: nights };
  }

  function estimateStay(unit, checkIn, checkOut, addonIds, addons, seasonalRates, promoCode) {
    if (!unit || !checkIn || !checkOut || checkOut <= checkIn) return null;
    const dates = listDatesBetween(checkIn, checkOut);
    const nights = dates.length;
    if (!nights) return null;
    let roomSubtotal = 0;
    let requiredMin = unit.minNights || 1;
    dates.forEach(d => {
      const s = getSeasonInfo(d, seasonalRates);
      roomSubtotal += unit.baseRate * s.multiplier;
      if (s.minNights > requiredMin) requiredMin = s.minNights;
    });
    const code = String(promoCode || '').trim().toUpperCase();
    let discount = 0;
    let promoApplied = null;
    if (code === 'EMBUN15' && nights >= 3) {
      discount = Math.round(roomSubtotal * 0.15);
      promoApplied = 'EMBUN15 (-15%)';
    }
    const pickedAddons = (addons || []).filter(a => (addonIds || []).includes(a.id));
    const addonTotal = pickedAddons.reduce((sum, a) => sum + Number(a.price || 0), 0);
    return {
      nights,
      requiredMin,
      meetsMinNights: nights >= requiredMin,
      roomSubtotal: Math.round(roomSubtotal),
      discount,
      promoApplied,
      addons: pickedAddons,
      addonTotal,
      grandTotal: Math.round(roomSubtotal - discount + addonTotal)
    };
  }

  window.RumahEmbunCalc = { getSeasonInfo, listDatesBetween, isDateStatus, checkAvailability, estimateStay, formatRp };

  // ---- Navigation Blueprint (5 top-level menus covering all 15 pages) ----
  const NAV = {
    villa: {
      label: { id: 'Villa', en: 'Villas' },
      intro: { id: 'Arsitektur Kayu & Kabut Lembah', en: 'Timber Craft & Valley Mist' },
      desc: { id: 'Jelajahi filosofi Rumah Embun dan keempat paviliun privat berkolam renang.', en: 'Explore the philosophy of Rumah Embun and our four private pool pavilions.' },
      items: [
        { file: 'index.html', title: { id: 'Beranda Villa', en: 'Home' }, sub: { id: 'Sorotan utama & reservasi cepat', en: 'Overview & instant booking' } },
        { file: 'tentang-villa.html', title: { id: 'Tentang Villa', en: 'About the Villa' }, sub: { id: 'Konsep, cerita & tim tuan rumah', en: 'Story, architecture & hosts' } },
        { file: 'tipe-villa-unit.html', title: { id: 'Tipe Villa & Unit', en: 'Villa Units' }, sub: { id: 'Filter, bandingkan & cek kalender', en: 'Filter, compare & check dates' } },
        { file: 'detail-unit-villa.html', title: { id: 'Detail Unit Villa', en: 'Unit Details' }, sub: { id: 'Denah, fasilitas privat & tarif', en: 'Layout, private pool & rates' } }
      ]
    },
    pengalaman: {
      label: { id: 'Pengalaman', en: 'Experience' },
      intro: { id: 'Ritme Lambat di Dataran Tinggi', en: 'Unhurried Highland Living' },
      desc: { id: 'Dari kolam batu Sukabumi hingga makan malam lentera di tepi hutan.', en: 'From green stone pools to lantern dinners along the valley edge.' },
      items: [
        { file: 'fasilitas-villa.html', title: { id: 'Fasilitas Villa', en: 'Facilities' }, sub: { id: 'Kolam, taman, dapur & spa batu', en: 'Pool, garden, kitchen & stone spa' } },
        { file: 'pengalaman-menginap.html', title: { id: 'Pengalaman Menginap', en: 'Experiences' }, sub: { id: 'Jalan pagi, kopi & pijat rempah', en: 'Morning walks, coffee & massage' } },
        { file: 'layanan-tambahan.html', title: { id: 'Layanan Tambahan', en: 'Add-on Services' }, sub: { id: 'Sarapan, antar-jemput & chef privat', en: 'Breakfast, transfer & private chef' } },
        { file: 'galeri-villa.html', title: { id: 'Galeri Villa', en: 'Gallery' }, sub: { id: 'Foto per ruangan & video tur', en: 'Room-by-room photos & tour films' } }
      ]
    },
    penawaran: {
      label: { id: 'Penawaran', en: 'Offers' },
      intro: { id: 'Paket & Lokasi Sekitar', en: 'Packages & Surroundings' },
      desc: { id: 'Rencanakan retret pasangan, liburan keluarga, dan jelajah sekitar Ubud Utara.', en: 'Plan romantic escapes, family stays, and highland explorations.' },
      items: [
        { file: 'paket-penawaran.html', title: { id: 'Paket & Penawaran', en: 'Stay Packages' }, sub: { id: 'Tarif musiman & perbandingan paket', en: 'Seasonal rates & comparison table' } },
        { file: 'penawaran-khusus.html', title: { id: 'Penawaran Khusus', en: 'Special Offers' }, sub: { id: 'Promo musiman & kode diskon', en: 'Seasonal promos & voucher codes' } },
        { file: 'lokasi-atraksi-sekitar.html', title: { id: 'Lokasi & Atraksi Sekitar', en: 'Location & Nearby' }, sub: { id: 'Peta interaktif & jarak berkendara', en: 'Interactive map & drive times' } }
      ]
    },
    info: {
      label: { id: 'Info', en: 'Info' },
      intro: { id: 'Panduan Sebelum Kedatangan', en: 'Before Your Arrival' },
      desc: { id: 'Aturan properti, pertanyaan umum, dan formulir permintaan reservasi.', en: 'Property guidelines, FAQs, and our reservation request desk.' },
      items: [
        { file: 'panduan-kebijakan.html', title: { id: 'Panduan & Kebijakan', en: 'Guest Policies' }, sub: { id: 'Check-in, deposit & kebersihan', en: 'Check-in, deposit & housekeeping' } },
        { file: 'faq.html', title: { id: 'FAQ', en: 'FAQ' }, sub: { id: 'Jawaban fasilitas & reservasi', en: 'Answers on stays & bookings' } },
        { file: 'kontak-reservasi.html', title: { id: 'Kontak & Reservasi', en: 'Contact & Booking' }, sub: { id: 'Formulir bertahap & cek kode', en: 'Request form & status lookup' } }
      ]
    }
  };

  function translateStaticNodes() {
    const lang = getLang();
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n-id]').forEach(el => {
      const txt = lang === 'en' ? (el.getAttribute('data-i18n-en') || el.getAttribute('data-i18n-id')) : el.getAttribute('data-i18n-id');
      if (txt !== null) el.innerHTML = txt;
    });
    document.querySelectorAll('[data-i18n-placeholder-id]').forEach(el => {
      const txt = lang === 'en' ? (el.getAttribute('data-i18n-placeholder-en') || el.getAttribute('data-i18n-placeholder-id')) : el.getAttribute('data-i18n-placeholder-id');
      if (txt !== null) el.setAttribute('placeholder', txt);
    });
  }

  function setLang(lang) {
    localStorage.setItem(LANG_KEY, lang === 'en' ? 'en' : 'id');
    renderChrome();
    translateStaticNodes();
    document.dispatchEvent(new CustomEvent('re:langchange', { detail: { lang } }));
    renderCompareTray();
  }

  // ---- Chrome Rendering ----
  function renderChrome() {
    const data = window.loadVillaData();
    const lang = getLang();

    // Announcement Ribbon
    const annRoot = document.getElementById('re-announcement');
    if (annRoot && data.announcement && data.announcement.active && !sessionStorage.getItem(ANN_DISMISS_KEY)) {
      const today = new Date().toISOString().slice(0, 10);
      if ((!data.announcement.startDate || today >= data.announcement.startDate) && (!data.announcement.endDate || today <= data.announcement.endDate)) {
        annRoot.innerHTML = `<div class="announcement-bar"><div class="container announcement-inner">
          <span>${esc(t(data.announcement.text))} <a href="${esc(pagePath(data.announcement.linkUrl))}">${esc(t(data.announcement.linkLabel))}</a></span>
          <button type="button" class="announcement-close" aria-label="${lang === 'en' ? 'Dismiss offer' : 'Tutup pengumuman'}">&times;</button>
        </div></div>`;
        annRoot.querySelector('.announcement-close')?.addEventListener('click', () => {
          sessionStorage.setItem(ANN_DISMISS_KEY, '1');
          annRoot.innerHTML = '';
        });
      }
    }

    // Header (Clear unmistakable ADMIN button visible on ALL screen widths!)
    const headerRoot = document.getElementById('re-header');
    if (headerRoot) {
      const renderMega = (key) => {
        const g = NAV[key];
        const isActive = g.items.some(i => i.file === currentFile && (i.file !== 'index.html' || !isInPages));
        return `<div class="nav-item" data-mega-item>
          <button type="button" class="nav-link" aria-expanded="false" ${isActive ? 'aria-current="page"' : ''}>
            ${esc(t(g.label))}
            <svg class="nav-chevron" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.5 4.5L6 8l3.5-3.5"/></svg>
          </button>
          <div class="megamenu" role="region" aria-label="${esc(t(g.label))}">
            <div class="megamenu-inner">
              <div class="megamenu-intro">
                <p class="eyebrow">${esc(t(g.label))}</p>
                <h3>${esc(t(g.intro))}</h3>
                <p>${esc(t(g.desc))}</p>
              </div>
              <div class="megamenu-links">
                ${g.items.map(it => `<a class="mega-link" href="${esc(pagePath(it.file))}">
                  <strong>${esc(t(it.title))}</strong>
                  <span>${esc(t(it.sub))}</span>
                </a>`).join('')}
              </div>
            </div>
          </div>
        </div>`;
      };

      headerRoot.innerHTML = `
        <a href="#main-content" class="skip-link">${lang === 'en' ? 'Skip to content' : 'Lewati ke konten utama'}</a>
        <div class="reading-progress" aria-hidden="true"><div class="reading-progress-bar" id="reading-progress-bar"></div></div>
        <header class="site-header">
          <div class="container header-inner">
            <a href="${esc(pagePath('index.html'))}" class="brand-link" aria-label="${esc(data.villa.name)}">
              ${brandMarkSvg(28)}
              <span>${esc(data.villa.name)}</span>
            </a>

            <nav class="primary-nav" aria-label="${lang === 'en' ? 'Primary navigation' : 'Navigasi utama'}">
              ${renderMega('villa')}
              ${renderMega('pengalaman')}
              ${renderMega('penawaran')}
              <div class="nav-item">
                <a class="nav-link" href="${esc(pagePath('ulasan-tamu.html'))}" ${currentFile === 'ulasan-tamu.html' ? 'aria-current="page"' : ''}>${lang === 'en' ? 'Reviews' : 'Ulasan'}</a>
              </div>
              ${renderMega('info')}
            </nav>

            <div class="header-actions">
              <button type="button" class="btn-icon header-search-btn" data-search-open aria-label="${lang === 'en' ? 'Search villa website' : 'Cari di website villa'}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
              </button>
              <button type="button" class="lang-btn header-lang-btn" data-lang-toggle aria-label="${lang === 'en' ? 'Switch to Indonesian' : 'Ganti ke Bahasa Inggris'}">${lang === 'en' ? 'EN' : 'ID'}</button>
              <button type="button" class="btn-icon header-theme-btn" data-theme-toggle aria-label="Toggle theme"></button>
              <a href="${esc(pagePath('admin/login.html'))}" class="btn btn-accent btn-sm header-admin-btn" title="${lang === 'en' ? 'Open Admin Panel (Demo)' : 'Buka Panel Admin (Demo)'}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <span>Admin</span>
              </a>
              <a href="${esc(pagePath('kontak-reservasi.html'))}" class="btn btn-primary btn-sm header-cta">${lang === 'en' ? 'Reserve' : 'Reservasi'}</a>
              <button type="button" class="btn-icon mobile-toggle" data-mobile-open aria-label="${lang === 'en' ? 'Open menu' : 'Buka menu'}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
              </button>
            </div>
          </div>
        </header>
      `;

      const items = headerRoot.querySelectorAll('[data-mega-item]');
      const closeAll = () => items.forEach(i => {
        i.classList.remove('open');
        i.querySelector('button')?.setAttribute('aria-expanded', 'false');
      });
      items.forEach(item => {
        const btn = item.querySelector('button');
        btn.addEventListener('click', e => {
          e.stopPropagation();
          const willOpen = !item.classList.contains('open');
          closeAll();
          if (willOpen) {
            item.classList.add('open');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      });
      document.addEventListener('click', closeAll);
      document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

      headerRoot.querySelector('[data-theme-toggle]')?.addEventListener('click', () => applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark'));
      headerRoot.querySelector('[data-lang-toggle]')?.addEventListener('click', () => setLang(getLang() === 'id' ? 'en' : 'id'));
      headerRoot.querySelector('[data-search-open]')?.addEventListener('click', openSearchModal);
      headerRoot.querySelector('[data-mobile-open]')?.addEventListener('click', openMobileDrawer);
      applyTheme(getTheme());
    }

    // Mobile Bottom Bar
    let bottomBar = document.getElementById('re-mobile-bar');
    if (!bottomBar) {
      bottomBar = document.createElement('nav');
      bottomBar.id = 're-mobile-bar';
      bottomBar.className = 'mobile-bottom-bar no-print';
      document.body.appendChild(bottomBar);
    }
    bottomBar.setAttribute('aria-label', lang === 'en' ? 'Quick actions' : 'Aksi cepat');
    document.body.classList.add('has-mobile-bar');
    const waNum = data.villa.whatsapp.replace(/\D/g, '');
    bottomBar.innerHTML = `
      <a href="https://wa.me/${esc(waNum)}?text=${encodeURIComponent(lang === 'en' ? 'Hello Rumah Embun, I would like to ask about villa availability.' : 'Halo Rumah Embun, saya ingin menanyakan ketersediaan villa.')}" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        <span>WhatsApp</span>
      </a>
      <a href="tel:${esc(data.villa.phone.replace(/[^+\d]/g, ''))}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span>${lang === 'en' ? 'Call' : 'Telepon'}</span>
      </a>
      <a href="${esc(pagePath('lokasi-atraksi-sekitar.html'))}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        <span>${lang === 'en' ? 'Location' : 'Lokasi'}</span>
      </a>
      <a href="${esc(pagePath('kontak-reservasi.html'))}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
        <span>${lang === 'en' ? 'Book' : 'Pesan'}</span>
      </a>
    `;

    // Footer
    const footerRoot = document.getElementById('re-footer');
    if (footerRoot) {
      footerRoot.innerHTML = `<footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="${esc(pagePath('index.html'))}" class="brand-link" style="color:#F5F6F3;">
                ${brandMarkSvg(26)}
                <span>${esc(data.villa.name)}</span>
              </a>
              <p class="mt-2 text-sm" style="color:#B2C0B6;max-width:34ch;line-height:1.65;">${esc(t(data.villa.tagline))}. ${esc(t(data.villa.description))}</p>
            </div>
            <div>
              <h4 class="footer-heading">${lang === 'en' ? 'Sanctuary' : 'Villa'}</h4>
              <ul class="footer-links">
                <li><a href="${esc(pagePath('tentang-villa.html'))}">${lang === 'en' ? 'About the Villa' : 'Tentang Villa'}</a></li>
                <li><a href="${esc(pagePath('tipe-villa-unit.html'))}">${lang === 'en' ? 'Villa Units' : 'Tipe Villa & Unit'}</a></li>
                <li><a href="${esc(pagePath('detail-unit-villa.html'))}">${lang === 'en' ? 'Unit Details' : 'Detail Unit Villa'}</a></li>
                <li><a href="${esc(pagePath('fasilitas-villa.html'))}">${lang === 'en' ? 'Facilities' : 'Fasilitas Villa'}</a></li>
                <li><a href="${esc(pagePath('galeri-villa.html'))}">${lang === 'en' ? 'Gallery' : 'Galeri Villa'}</a></li>
              </ul>
            </div>
            <div>
              <h4 class="footer-heading">${lang === 'en' ? 'Stays & Offers' : 'Menginap'}</h4>
              <ul class="footer-links">
                <li><a href="${esc(pagePath('pengalaman-menginap.html'))}">${lang === 'en' ? 'Experiences' : 'Pengalaman Menginap'}</a></li>
                <li><a href="${esc(pagePath('paket-penawaran.html'))}">${lang === 'en' ? 'Stay Packages' : 'Paket & Penawaran'}</a></li>
                <li><a href="${esc(pagePath('layanan-tambahan.html'))}">${lang === 'en' ? 'Add-on Services' : 'Layanan Tambahan'}</a></li>
                <li><a href="${esc(pagePath('penawaran-khusus.html'))}">${lang === 'en' ? 'Special Offers' : 'Penawaran Khusus'}</a></li>
                <li><a href="${esc(pagePath('ulasan-tamu.html'))}">${lang === 'en' ? 'Guest Reviews' : 'Ulasan Tamu'}</a></li>
              </ul>
            </div>
            <div>
              <h4 class="footer-heading">${lang === 'en' ? 'Guest Guide' : 'Informasi'}</h4>
              <ul class="footer-links">
                <li><a href="${esc(pagePath('lokasi-atraksi-sekitar.html'))}">${lang === 'en' ? 'Location & Nearby' : 'Lokasi & Atraksi'}</a></li>
                <li><a href="${esc(pagePath('panduan-kebijakan.html'))}">${lang === 'en' ? 'Policies' : 'Panduan & Kebijakan'}</a></li>
                <li><a href="${esc(pagePath('faq.html'))}">FAQ</a></li>
                <li><a href="${esc(pagePath('kontak-reservasi.html'))}">${lang === 'en' ? 'Contact & Booking' : 'Kontak & Reservasi'}</a></li>
                <li><a href="${esc(pagePath('admin/login.html'))}" style="color:#E5C996;">${lang === 'en' ? 'Admin Panel (Demo)' : 'Panel Admin (Demo)'}</a></li>
              </ul>
            </div>
            <div>
              <h4 class="footer-heading">${lang === 'en' ? 'Reservation Desk' : 'Kontak & Alamat'}</h4>
              <p class="text-sm" style="color:#C5D0C7;margin:0 0 0.65rem;line-height:1.55;">${esc(data.villa.address)}</p>
              <p class="text-sm font-mono" style="color:#C5D0C7;margin:0 0 0.25rem;">${esc(data.villa.phone)}</p>
              <p class="text-sm" style="color:#93A397;margin:0 0 0.65rem;">${esc(data.villa.email)}</p>
              <p class="text-xs" style="color:#93A397;margin:0;">${esc(t(data.villa.hours))}</p>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; 2026 ${esc(data.villa.legalName)} · ${lang === 'en' ? 'Demo villa identity, rates, reviews, and availability calendar are illustrative.' : 'Identitas, tarif, ulasan, alamat, dan kalender merupakan data contoh demonstrasi.'}</span>
            <div class="flex gap-3">
              <a href="${esc(data.villa.socials.instagram)}" target="_blank" rel="noopener">Instagram</a>
              <a href="${esc(data.villa.socials.youtube)}" target="_blank" rel="noopener">YouTube</a>
              <a href="${esc(data.villa.socials.pinterest)}" target="_blank" rel="noopener">Pinterest</a>
            </div>
          </div>
        </div>
      </footer>`;
    }

    renderFloatStack(data);
  }

  function renderFloatStack(data) {
    const lang = getLang();
    const waNum = data.villa.whatsapp.replace(/\D/g, '');
    let stack = document.getElementById('re-float-stack');
    if (!stack) {
      stack = document.createElement('div');
      stack.id = 're-float-stack';
      stack.className = 'float-stack no-print';
      document.body.appendChild(stack);
    }
    stack.innerHTML = `
      <div class="wa-menu" id="re-wa-menu">
        <a href="https://wa.me/${esc(waNum)}?text=${encodeURIComponent(lang === 'en' ? 'Hello, I want to check villa availability.' : 'Halo, saya ingin cek ketersediaan unit villa.')}" target="_blank" rel="noopener">
          <strong>${lang === 'en' ? 'Reservation Desk' : 'Reservasi & Cek Tanggal'}</strong>
          <span class="text-xs text-muted">${lang === 'en' ? 'Availability & rates' : 'Ketersediaan unit & tarif'}</span>
        </a>
        <a href="https://wa.me/${esc(waNum)}?text=${encodeURIComponent(lang === 'en' ? 'Hello, I would like to arrange airport transfer or private dining.' : 'Halo, saya ingin memesan layanan tambahan (sarapan/chef/antar-jemput).')}" target="_blank" rel="noopener">
          <strong>${lang === 'en' ? 'Concierge & Add-ons' : 'Concierge & Layanan'}</strong>
          <span class="text-xs text-muted">${lang === 'en' ? 'Breakfast, transfer, spa' : 'Sarapan, jemput, spa'}</span>
        </a>
      </div>
      <button type="button" class="back-top-btn" id="re-back-top" aria-label="${lang === 'en' ? 'Back to top' : 'Kembali ke atas'}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
      </button>
      <button type="button" class="wa-float" id="re-wa-btn" aria-label="${lang === 'en' ? 'Open WhatsApp options' : 'Pilihan chat WhatsApp'}">
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
      </button>
    `;
    const menu = stack.querySelector('#re-wa-menu');
    stack.querySelector('#re-wa-btn').addEventListener('click', e => {
      e.stopPropagation();
      menu.classList.toggle('open');
    });
    document.addEventListener('click', () => menu.classList.remove('open'));
    stack.querySelector('#re-back-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // ---- Mobile Drawer ----
  function openMobileDrawer() {
    let drawer = document.getElementById('re-mobile-drawer');
    const lang = getLang();
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.id = 're-mobile-drawer';
      drawer.className = 'mobile-drawer';
      document.body.appendChild(drawer);
      drawer.addEventListener('click', e => { if (e.target === drawer) drawer.classList.remove('open'); });
    }
    const groupHtml = (key) => {
      const g = NAV[key];
      return `<div class="mobile-nav-group">
        <span class="mobile-nav-group-title">${esc(t(g.label))}</span>
        ${g.items.map(i => `<a href="${esc(pagePath(i.file))}">${esc(t(i.title))}</a>`).join('')}
      </div>`;
    };
    drawer.innerHTML = `<div class="mobile-drawer-panel" role="dialog" aria-label="Menu">
      <div class="flex justify-between items-center border-bottom" style="padding-bottom:1rem;margin-bottom:0.5rem;">
        <span class="brand-link">${brandMarkSvg(22)}<span>Rumah Embun</span></span>
        <button type="button" class="btn-icon" data-drawer-close aria-label="${lang === 'en' ? 'Close menu' : 'Tutup menu'}">&times;</button>
      </div>
      ${groupHtml('villa')}
      ${groupHtml('pengalaman')}
      ${groupHtml('penawaran')}
      <div class="mobile-nav-group">
        <a href="${esc(pagePath('ulasan-tamu.html'))}">${lang === 'en' ? 'Guest Reviews' : 'Ulasan Tamu'}</a>
        <a href="${esc(pagePath('panduan-kebijakan.html'))}">${lang === 'en' ? 'Policies' : 'Panduan & Kebijakan'}</a>
        <a href="${esc(pagePath('faq.html'))}">FAQ</a>
        <a href="${esc(pagePath('kontak-reservasi.html'))}">${lang === 'en' ? 'Contact & Booking' : 'Kontak & Reservasi'}</a>
        <a href="${esc(pagePath('admin/login.html'))}" style="color:var(--brass);font-weight:600;">${lang === 'en' ? 'Admin Panel (Demo)' : 'Panel Admin (Demo)'}</a>
      </div>
      <div class="flex gap-2 mt-3">
        <button type="button" class="btn btn-outline btn-sm w-full" data-drawer-lang>${lang === 'en' ? 'Bahasa Indonesia' : 'English'}</button>
        <button type="button" class="btn btn-primary btn-sm w-full" data-drawer-theme>${document.documentElement.classList.contains('dark') ? (lang === 'en' ? 'Light' : 'Terang') : (lang === 'en' ? 'Dark' : 'Gelap')}</button>
      </div>
    </div>`;
    drawer.querySelector('[data-drawer-close]')?.addEventListener('click', () => drawer.classList.remove('open'));
    drawer.querySelector('[data-drawer-lang]')?.addEventListener('click', () => { setLang(getLang() === 'id' ? 'en' : 'id'); drawer.classList.remove('open'); });
    drawer.querySelector('[data-drawer-theme]')?.addEventListener('click', () => { applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark'); drawer.classList.remove('open'); });
    requestAnimationFrame(() => drawer.classList.add('open'));
  }

  // ---- Global Search ----
  function openSearchModal() {
    let modal = document.getElementById('re-search-modal');
    const lang = getLang();
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 're-search-modal';
      modal.className = 'modal-backdrop';
      document.body.appendChild(modal);
      modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
    }
    const data = window.loadVillaData();
    const index = [
      ...Object.values(NAV).flatMap(g => g.items.map(i => ({ type: t(g.label), title: t(i.title), sub: t(i.sub), href: pagePath(i.file) }))),
      ...data.units.map(u => ({ type: lang === 'en' ? 'Villa Unit' : 'Unit Villa', title: t(u.name), sub: `${u.bedrooms} BR · ${u.areaSqm} m² · ${formatRp(u.baseRate)}`, href: pagePath('detail-unit-villa.html') + '?slug=' + encodeURIComponent(u.slug) })),
      ...data.packages.map(p => ({ type: lang === 'en' ? 'Package' : 'Paket', title: t(p.title), sub: formatRp(p.price), href: pagePath('paket-penawaran.html') })),
      ...data.addons.map(a => ({ type: lang === 'en' ? 'Add-on' : 'Layanan', title: t(a.name), sub: formatRp(a.price), href: pagePath('layanan-tambahan.html') })),
      ...data.attractions.map(at => ({ type: lang === 'en' ? 'Nearby' : 'Atraksi', title: t(at.name), sub: at.distance, href: pagePath('lokasi-atraksi-sekitar.html') })),
      ...data.faqs.map(f => ({ type: 'FAQ', title: t(f.q), sub: t(f.a).slice(0, 90) + '…', href: pagePath('faq.html') }))
    ];
    modal.innerHTML = `<div class="modal-panel" role="dialog" aria-label="${lang === 'en' ? 'Search' : 'Pencarian'}">
      <div class="flex justify-between items-center mb-2">
        <strong style="font-size:1.05rem;">${lang === 'en' ? 'Search Rumah Embun' : 'Cari di Rumah Embun'}</strong>
        <button type="button" class="btn-icon" data-close aria-label="Tutup">&times;</button>
      </div>
      <input type="search" id="re-search-input" class="input" placeholder="${lang === 'en' ? 'Search units, breakfast, pool, policies...' : 'Cari unit villa, sarapan, kolam, kebijakan...'}" />
      <div id="re-search-results" class="mt-2 flex flex-col"></div>
    </div>`;
    const input = modal.querySelector('#re-search-input');
    const results = modal.querySelector('#re-search-results');
    const paint = (q) => {
      const term = (q || '').trim().toLowerCase();
      const hits = term ? index.filter(i => (i.title + ' ' + i.sub + ' ' + i.type).toLowerCase().includes(term)) : index.slice(0, 7);
      results.innerHTML = hits.length
        ? hits.slice(0, 12).map(h => `<a href="${esc(h.href)}" class="mega-link"><span class="text-xs text-accent">${esc(h.type)}</span><strong>${esc(h.title)}</strong><span>${esc(h.sub)}</span></a>`).join('')
        : `<p class="text-sm text-muted mt-2">${lang === 'en' ? 'No matching results.' : 'Tidak ada hasil yang sesuai.'}</p>`;
    };
    input.addEventListener('input', () => paint(input.value));
    modal.querySelector('[data-close]').addEventListener('click', () => modal.classList.remove('open'));
    paint('');
    modal.classList.add('open');
    setTimeout(() => input.focus(), 60);
  }

  // ---- Favorites & Comparison (max 3 units) ----
  function getFavs() { try { return JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); } catch { return []; } }
  function toggleFav(id) {
    const f = getFavs();
    const idx = f.indexOf(id);
    if (idx >= 0) f.splice(idx, 1); else f.push(id);
    localStorage.setItem(FAV_KEY, JSON.stringify(f));
    toast(idx >= 0 ? (getLang() === 'en' ? 'Removed from saved units.' : 'Dihapus dari daftar favorit.') : (getLang() === 'en' ? 'Saved to favorites.' : 'Ditambahkan ke favorit.'));
    return f.includes(id);
  }
  function getCompare() { try { return JSON.parse(localStorage.getItem(COMPARE_KEY) || '[]'); } catch { return []; } }
  function toggleCompare(id) {
    const c = getCompare();
    const idx = c.indexOf(id);
    if (idx >= 0) c.splice(idx, 1);
    else {
      if (c.length >= 3) {
        toast(getLang() === 'en' ? 'Maximum 3 villas can be compared.' : 'Maksimal 3 unit villa dapat dibandingkan.');
        return false;
      }
      c.push(id);
    }
    localStorage.setItem(COMPARE_KEY, JSON.stringify(c));
    renderCompareTray();
    return c.includes(id);
  }
  function renderCompareTray() {
    let tray = document.getElementById('re-compare-tray');
    const c = getCompare();
    if (!c.length) {
      if (tray) tray.classList.remove('open');
      return;
    }
    if (!tray) {
      tray = document.createElement('div');
      tray.id = 're-compare-tray';
      tray.className = 'compare-tray no-print';
      document.body.appendChild(tray);
    }
    const lang = getLang();
    tray.innerHTML = `<span class="text-sm">${c.length}/3 ${lang === 'en' ? 'units selected' : 'unit dipilih'}</span>
      <button type="button" class="btn btn-accent btn-sm" id="re-cmp-open">${lang === 'en' ? 'Compare' : 'Bandingkan'}</button>
      <button type="button" class="btn-ghost text-xs" style="color:#C5D0C7;border-color:#5F7065;" id="re-cmp-clear">${lang === 'en' ? 'Clear' : 'Bersihkan'}</button>`;
    tray.querySelector('#re-cmp-clear').addEventListener('click', () => {
      localStorage.setItem(COMPARE_KEY, '[]');
      renderCompareTray();
      document.dispatchEvent(new CustomEvent('re:comparechange'));
    });
    tray.querySelector('#re-cmp-open').addEventListener('click', openCompareModal);
    tray.classList.add('open');
  }
  function openCompareModal() {
    const data = window.loadVillaData();
    const ids = getCompare();
    const items = data.units.filter(u => ids.includes(u.id));
    if (!items.length) return;
    let modal = document.getElementById('re-compare-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 're-compare-modal';
      modal.className = 'modal-backdrop';
      document.body.appendChild(modal);
      modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
    }
    const lang = getLang();
    modal.innerHTML = `<div class="modal-panel" style="max-width:920px;" role="dialog" aria-label="${lang === 'en' ? 'Compare units' : 'Perbandingan unit'}">
      <div class="flex justify-between items-center mb-3">
        <h3 class="card-title">${lang === 'en' ? 'Compare Selected Villa Units' : 'Perbandingan Unit Villa'}</h3>
        <button type="button" class="btn-icon" data-close aria-label="Tutup">&times;</button>
      </div>
      <div class="table-wrap"><table class="data-table">
        <thead><tr><th>${lang === 'en' ? 'Specification' : 'Spesifikasi'}</th>${items.map(u => `<th>${esc(t(u.name))}</th>`).join('')}</tr></thead>
        <tbody>
          <tr><td>${lang === 'en' ? 'Bedrooms / Bathrooms' : 'Kamar Tidur / Mandi'}</td>${items.map(u => `<td class="font-mono">${u.bedrooms} / ${u.bathrooms}</td>`).join('')}</tr>
          <tr><td>${lang === 'en' ? 'Max Guests' : 'Kapasitas'}</td>${items.map(u => `<td class="font-mono">${u.maxGuests} ${lang === 'en' ? 'guests' : 'tamu'}</td>`).join('')}</tr>
          <tr><td>${lang === 'en' ? 'Area' : 'Luas Area'}</td>${items.map(u => `<td class="font-mono">${u.areaSqm} m²</td>`).join('')}</tr>
          <tr><td>${lang === 'en' ? 'Pool' : 'Kolam Privat'}</td>${items.map(u => `<td>${esc(t(u.pool))}</td>`).join('')}</tr>
          <tr><td>${lang === 'en' ? 'View' : 'Pemandangan'}</td>${items.map(u => `<td>${esc(t(u.view))}</td>`).join('')}</tr>
          <tr><td>${lang === 'en' ? 'Base Rate / Night' : 'Tarif Dasar / Malam'}</td>${items.map(u => `<td class="font-mono"><strong>${formatRp(u.baseRate)}</strong></td>`).join('')}</tr>
          <tr><td>${lang === 'en' ? 'Action' : 'Aksi'}</td>${items.map(u => `<td><a class="btn btn-primary btn-sm" href="${esc(pagePath('kontak-reservasi.html'))}?unit=${encodeURIComponent(u.id)}">${lang === 'en' ? 'Reserve' : 'Reservasi'}</a></td>`).join('')}</tr>
        </tbody>
      </table></div>
    </div>`;
    modal.querySelector('[data-close]').addEventListener('click', () => modal.classList.remove('open'));
    modal.classList.add('open');
  }
  window.RumahEmbunFav = { getFavs, toggleFav, getCompare, toggleCompare, renderCompareTray };

  // ---- Interactive Availability Calendar per Unit ----
  window.mountVillaCalendar = function (container, unitId, options = {}) {
    if (!container) return;
    const data = window.loadVillaData();
    const unit = data.units.find(u => u.id === unitId) || data.units[0];
    const lang = getLang();
    const now = new Date();
    let viewYear = options.year || (now.getMonth() === 11 ? now.getFullYear() : 2026);
    let viewMonth = typeof options.month === 'number' ? options.month : 11; // Default Dec 2026 so demo bookings appear immediately
    let selStart = options.checkIn || '';
    let selEnd = options.checkOut || '';

    const monthNames = lang === 'en'
      ? ['January','February','March','April','May','June','July','August','September','October','November','December']
      : ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
    const weekdays = lang === 'en' ? ['Mo','Tu','We','Th','Fr','Sa','Su'] : ['Sn','Sl','Rb','Km','Jm','Sb','Mg'];

    function draw() {
      const freshData = window.loadVillaData();
      const freshUnit = freshData.units.find(u => u.id === unitId) || freshData.units[0];
      const firstDay = new Date(viewYear, viewMonth, 1);
      const startOffset = (firstDay.getDay() + 6) % 7;
      const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
      let cells = '';
      for (let i = 0; i < startOffset; i++) cells += '<div class="cal-day empty"></div>';
      for (let d = 1; d <= daysInMonth; d++) {
        const ds = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const st = isDateStatus(freshUnit, ds, freshData.reservations);
        let cls = 'cal-day ' + st;
        if (ds === selStart || ds === selEnd) cls += ' selected';
        else if (selStart && selEnd && ds > selStart && ds < selEnd) cls += ' in-range';
        const title = st === 'booked' ? (lang === 'en' ? 'Occupied' : 'Terisi') : st === 'cleaning' ? (lang === 'en' ? 'Turnover cleaning' : 'Jadwal kebersihan') : (lang === 'en' ? 'Available' : 'Tersedia');
        cells += `<button type="button" class="${cls}" data-date="${ds}" title="${ds} · ${title}" ${st !== 'free' ? 'disabled' : ''}>${d}</button>`;
      }
      container.innerHTML = `<div class="cal-wrap">
        <div class="cal-header">
          <button type="button" class="btn btn-outline btn-sm" data-cal-prev aria-label="${lang === 'en' ? 'Previous month' : 'Bulan sebelumnya'}">←</button>
          <div style="text-align:center;">
            <strong style="font-family:var(--font-display);font-size:1.15rem;">${monthNames[viewMonth]} ${viewYear}</strong>
            <div class="text-xs text-muted">${esc(t(freshUnit.name))}</div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-cal-next aria-label="${lang === 'en' ? 'Next month' : 'Bulan berikutnya'}">→</button>
        </div>
        <div class="cal-weekdays">${weekdays.map(w => `<div class="cal-weekday">${w}</div>`).join('')}</div>
        <div class="cal-days">${cells}</div>
        <div class="cal-legend">
          <span><i class="cal-swatch" style="background:var(--bg-alt);"></i>${lang === 'en' ? 'Available' : 'Tersedia'}</span>
          <span><i class="cal-swatch" style="background:var(--err-bg);"></i>${lang === 'en' ? 'Occupied' : 'Terisi'}</span>
          <span><i class="cal-swatch" style="background:var(--warn-bg);"></i>${lang === 'en' ? 'Cleaning' : 'Kebersihan'}</span>
          <span><i class="cal-swatch" style="background:var(--moss);"></i>${lang === 'en' ? 'Selected' : 'Pilihan Anda'}</span>
        </div>
      </div>`;

      container.querySelector('[data-cal-prev]').addEventListener('click', () => {
        viewMonth--; if (viewMonth < 0) { viewMonth = 11; viewYear--; } draw();
      });
      container.querySelector('[data-cal-next]').addEventListener('click', () => {
        viewMonth++; if (viewMonth > 11) { viewMonth = 0; viewYear++; } draw();
      });
      container.querySelectorAll('[data-date]').forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = btn.getAttribute('data-date');
          if (!selStart || (selStart && selEnd) || picked <= selStart) {
            selStart = picked; selEnd = '';
          } else {
            const avail = checkAvailability(freshUnit, selStart, picked, freshData.reservations);
            if (!avail.ok) {
              toast(lang === 'en' ? 'Date range overlaps an occupied or cleaning date.' : 'Rentang tanggal bertabrakan dengan jadwal terisi atau kebersihan.');
              return;
            }
            selEnd = picked;
          }
          draw();
          if (typeof options.onSelect === 'function') options.onSelect(selStart, selEnd);
        });
      });
    }
    draw();
  };

  // ---- Lightbox ----
  window.openVillaLightbox = function (src, caption) {
    let modal = document.getElementById('re-lightbox');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 're-lightbox';
      modal.className = 'modal-backdrop';
      document.body.appendChild(modal);
      modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.classList.remove('open'); });
    }
    modal.innerHTML = `<div class="modal-panel lightbox-panel" role="dialog" aria-label="Lightbox">
      <div class="flex justify-between items-center mb-2">
        <span class="text-sm" style="color:#C5D0C7;">${esc(caption || '')}</span>
        <button type="button" class="btn-icon" style="color:#F5F6F3;" data-close aria-label="Tutup">&times;</button>
      </div>
      <img src="${esc(src)}" alt="${esc(caption || 'Foto Rumah Embun')}" />
    </div>`;
    modal.querySelector('[data-close]').addEventListener('click', () => modal.classList.remove('open'));
    modal.classList.add('open');
  };

  // ---- Video Facade Loader ----
  function bindVideoFacades() {
    document.querySelectorAll('[data-video-id]').forEach(el => {
      el.addEventListener('click', () => {
        if (el.dataset.loaded) return;
        el.dataset.loaded = '1';
        const id = el.getAttribute('data-video-id');
        el.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0" title="Video Rumah Embun" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      });
    });
  }

  // ---- Scroll Effects: Progress, Back-to-Top, Reveal & Layered Garden Parallax ----
  function setupScrollEffects() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bar = document.getElementById('reading-progress-bar');
    const heroImg = document.querySelector('[data-parallax-hero]');
    const bandBg = document.querySelector('[data-parallax-band]');
    const backTop = document.getElementById('re-back-top');

    const onScroll = () => {
      const y = window.scrollY;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (bar) bar.style.width = Math.min(100, (y / docH) * 100) + '%';
      if (backTop) backTop.classList.toggle('show', y > 420);
      if (!reduced) {
        if (heroImg && y < 1200) {
          heroImg.style.setProperty('--parallax-y', Math.round(y * 0.08) + 'px');
        }
        if (bandBg) {
          const rect = bandBg.parentElement.getBoundingClientRect();
          const offset = (rect.top - window.innerHeight * 0.5) * -0.09;
          bandBg.style.setProperty('--parallax-band-y', Math.round(Math.max(-48, Math.min(48, offset))) + 'px');
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const reveals = document.querySelectorAll('.reveal');
    if (reduced || !('IntersectionObserver' in window)) {
      reveals.forEach(r => r.classList.add('in-view'));
    } else {
      const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (en.isIntersecting) { en.target.classList.add('in-view'); io.unobserve(en.target); }
        });
      }, { threshold: 0.1 });
      reveals.forEach(r => io.observe(r));
    }
  }

  // ---- Zero-Broken-Image Resilience ----
  function bindImageFallbacks() {
    document.querySelectorAll('img').forEach(img => {
      if (img.dataset.fbBound) return;
      img.dataset.fbBound = '1';
      img.addEventListener('error', () => {
        img.style.opacity = '0.2';
      });
    });
  }

  window.RumahEmbunUI = { pagePath, imgPath, esc, t, getLang, toast, formatRp, bindVideoFacades, bindImageFallbacks };

  document.addEventListener('DOMContentLoaded', () => {
    renderChrome();
    translateStaticNodes();
    renderCompareTray();
    bindVideoFacades();
    bindImageFallbacks();
    setupScrollEffects();
  });
})();
