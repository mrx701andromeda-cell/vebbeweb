/**
 * Sela Wellness — Core UI Shell, Bilingual Engine, Booking Logic & Interactive Widgets
 * Pure static JS, zero framework dependencies.
 */
(function () {
  var isBrowser = typeof window !== 'undefined' && typeof document !== 'undefined';

  // ---------- Pure Calculation Helpers (Unit-testable in Node vm) ----------
  function formatIDR(amount) {
    var n = Math.round(Number(amount) || 0);
    return 'Rp ' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function toMinutes(hhmm) {
    if (!hhmm || typeof hhmm !== 'string') return 0;
    var parts = hhmm.split(':');
    return (parseInt(parts[0], 10) || 0) * 60 + (parseInt(parts[1], 10) || 0);
  }

  function checkTherapistConflict(existingBookings, candidate) {
    if (!candidate || !candidate.therapistId || !candidate.date || !candidate.time) {
      return { conflict: false, reason: '' };
    }
    var cStart = toMinutes(candidate.time);
    var cEnd = cStart + (Number(candidate.duration) || 60);
    var list = Array.isArray(existingBookings) ? existingBookings : [];
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      if (!b || b.status === 'Batal' || b.status === 'Selesai') continue;
      if (candidate.excludeCode && b.code === candidate.excludeCode) continue;
      if (b.therapistId !== candidate.therapistId || b.date !== candidate.date) continue;
      var bStart = toMinutes(b.time);
      var bEnd = bStart + (Number(b.duration) || 60);
      if (cStart < bEnd && bStart < cEnd) {
        return {
          conflict: true,
          reason: 'Jadwal bentrok dengan ' + b.code + ' (' + b.time + ', ' + b.duration + ' mnt).',
          bookingCode: b.code
        };
      }
    }
    return { conflict: false, reason: '' };
  }

  function validateVoucher(vouchers, code, subtotal) {
    var clean = String(code || '').trim().toUpperCase();
    if (!clean) return { valid: false, discount: 0, message: '' };
    var list = Array.isArray(vouchers) ? vouchers : [];
    var found = null;
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].code || '').toUpperCase() === clean) {
        found = list[i];
        break;
      }
    }
    if (!found || found.active === false) {
      return { valid: false, discount: 0, message: 'Kode voucher tidak ditemukan atau sudah tidak aktif.' };
    }
    if (Number(found.used || 0) >= Number(found.quota || 9999)) {
      return { valid: false, discount: 0, message: 'Kuota voucher sudah habis.' };
    }
    var sub = Number(subtotal) || 0;
    if (sub < Number(found.minSpend || 0)) {
      return {
        valid: false,
        discount: 0,
        message: 'Minimal transaksi untuk ' + found.code + ' adalah ' + formatIDR(found.minSpend) + '.'
      };
    }
    var discount = found.type === 'percent'
      ? Math.round(sub * (Number(found.value) || 0) / 100)
      : Math.min(sub, Number(found.value) || 0);
    return {
      valid: true,
      code: found.code,
      title: found.title,
      discount: discount,
      message: 'Voucher ' + found.code + ' berhasil diterapkan (-' + formatIDR(discount) + ').'
    };
  }

  function estimateBooking(treatment, selectedAddons, vouchers, voucherCode) {
    var basePrice = treatment ? Number(treatment.price) || 0 : 0;
    var baseDur = treatment ? Number(treatment.duration) || 0 : 0;
    var addonPrice = 0;
    var addonDur = 0;
    var list = Array.isArray(selectedAddons) ? selectedAddons : [];
    for (var i = 0; i < list.length; i++) {
      addonPrice += Number(list[i].price) || 0;
      addonDur += Number(list[i].duration) || 0;
    }
    var subtotal = basePrice + addonPrice;
    var voucherRes = validateVoucher(vouchers, voucherCode, subtotal);
    var total = Math.max(0, subtotal - (voucherRes.valid ? voucherRes.discount : 0));
    return {
      basePrice: basePrice,
      addonPrice: addonPrice,
      subtotal: subtotal,
      discount: voucherRes.valid ? voucherRes.discount : 0,
      total: total,
      duration: baseDur + addonDur,
      voucher: voucherRes
    };
  }

  function recommendTreatment(treatments, goal, durationPref, intensity) {
    var list = (Array.isArray(treatments) ? treatments : []).filter(function (t) { return t && t.active !== false; });
    if (!list.length) return null;
    var scored = list.map(function (t) {
      var score = 0;
      if (goal && t.goal === goal) score += 50;
      if (intensity && t.intensity === intensity) score += 25;
      if (durationPref === 'short' && t.duration <= 75) score += 20;
      if (durationPref === 'medium' && t.duration >= 85 && t.duration <= 110) score += 20;
      if (durationPref === 'long' && t.duration >= 120) score += 20;
      score += (Number(t.popularScore) || 0) * 0.05;
      return { item: t, score: score };
    });
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored[0].item;
  }

  function findBookingByCode(bookings, code) {
    var clean = String(code || '').trim().toUpperCase();
    if (!clean) return null;
    var list = Array.isArray(bookings) ? bookings : [];
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].code || '').toUpperCase() === clean) return list[i];
    }
    return null;
  }

  function nextBookingCode(bookings) {
    var maxNum = 0;
    var list = Array.isArray(bookings) ? bookings : [];
    for (var i = 0; i < list.length; i++) {
      var m = String(list[i].code || '').match(/(\d+)$/);
      if (m) {
        var n = parseInt(m[1], 10);
        if (n > maxNum) maxNum = n;
      }
    }
    var next = String(maxNum + 1).padStart(3, '0');
    return 'SW-2026-' + next;
  }

  var calcApi = {
    formatIDR: formatIDR,
    toMinutes: toMinutes,
    checkTherapistConflict: checkTherapistConflict,
    validateVoucher: validateVoucher,
    estimateBooking: estimateBooking,
    recommendTreatment: recommendTreatment,
    findBookingByCode: findBookingByCode,
    nextBookingCode: nextBookingCode
  };

  if (typeof window !== 'undefined') {
    window.SelaWellnessCalc = calcApi;
  }

  if (!isBrowser) return;

  // ---------- Theme & Language Helpers ----------
  function getBasePath() {
    var p = window.location.pathname.replace(/\\/g, '/');
    return (p.indexOf('/pages/') !== -1 || p.indexOf('/admin/') !== -1) ? '../' : '';
  }

  function getTheme() {
    try { return localStorage.getItem('sela_theme') || 'light'; } catch (e) { return 'light'; }
  }

  function setTheme(theme) {
    if (typeof document === 'undefined') return;
    var t = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('sela_theme', t); } catch (e) {}
    var base = getBasePath();
    document.querySelectorAll('[data-brand-logo]').forEach(function (img) {
      var forceDark = img.getAttribute('data-force-dark') === '1';
      img.setAttribute('src', base + 'assets/icons/' + ((t === 'dark' || forceDark) ? 'sela-mark-dark.svg' : 'sela-mark.svg'));
    });
  }

  function getLang() {
    try { return localStorage.getItem('sela_lang') || 'id'; } catch (e) { return 'id'; }
  }

  function setLang(lang) {
    var l = lang === 'en' ? 'en' : 'id';
    try { localStorage.setItem('sela_lang', l); } catch (e) {}
    document.documentElement.setAttribute('lang', l);
    document.querySelectorAll('[data-lang-id][data-lang-en]').forEach(function (el) {
      if (l === 'id' && el.querySelector('em')) return;
      el.textContent = el.getAttribute('data-lang-' + l);
    });
    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      btn.textContent = l === 'id' ? 'ID / EN' : 'EN / ID';
    });
  }

  function showToast(msg) {
    var toast = document.getElementById('sela-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'sela-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('is-open');
    clearTimeout(window.__selaToastTimer);
    window.__selaToastTimer = setTimeout(function () { toast.classList.remove('is-open'); }, 3200);
  }

  window.SelaUI = {
    getBasePath: getBasePath,
    setTheme: setTheme,
    getTheme: getTheme,
    setLang: setLang,
    getLang: getLang,
    toast: showToast
  };

  setTheme(getTheme());

  // ---------- Shell Injection (5 top-level menus max 12, always-visible ADMIN button) ----------
  function renderShell() {
    if (document.body.classList.contains('admin-body')) return;
    var base = getBasePath();
    var isHome = document.body.getAttribute('data-page') === 'home';
    var store = window.SelaData ? window.SelaData.load() : null;
    var settings = (store && store.settings) || {};

    // Scroll progress bar
    var progress = document.createElement('div');
    progress.className = 'scroll-progress';
    progress.id = 'scroll-progress';
    document.body.prepend(progress);

    // Announcement bar
    var annDismissed = false;
    try { annDismissed = sessionStorage.getItem('sela_ann_closed') === '1'; } catch (e) {}
    if (settings.announcementActive !== false && !annDismissed) {
      var ann = document.createElement('div');
      ann.className = 'announcement-bar';
      ann.innerHTML = '<span data-lang-id="' + escapeHtml(settings.announcementId || 'Gunakan kode SELA10 untuk potongan 10% pada reservasi pertama Anda.') + '" data-lang-en="' + escapeHtml(settings.announcementEn || 'Apply code SELA10 for 10% off your first sanctuary ritual.') + '">' + escapeHtml(settings.announcementId || 'Gunakan kode SELA10 untuk potongan 10% pada reservasi pertama Anda.') + '</span>' +
        ' <a href="' + base + 'pages/promo-gift-voucher.html" data-lang-id="Lihat Promo" data-lang-en="View Offers">Lihat Promo</a>' +
        '<button class="announcement-close" type="button" aria-label="Tutup pengumuman">×</button>';
      document.body.prepend(ann);
      document.body.classList.add('has-ann');
      ann.querySelector('.announcement-close').addEventListener('click', function () {
        ann.remove();
        document.body.classList.remove('has-ann');
        try { sessionStorage.setItem('sela_ann_closed', '1'); } catch (e) {}
      });
    }

    // Header
    var header = document.createElement('header');
    header.className = 'site-header' + (isHome ? ' is-hero-top' : '');
    header.innerHTML =
      '<div class="header-inner">' +
        '<a class="brand" href="' + base + 'index.html">' +
          '<img data-brand-logo data-force-dark="' + (isHome ? '1' : '0') + '" src="' + base + 'assets/icons/' + ((isHome || getTheme() === 'dark') ? 'sela-mark-dark.svg' : 'sela-mark.svg') + '" alt="Logo Sela Wellness" width="34" height="34">' +
          '<span class="brand-text"><span class="brand-name">Sela Wellness</span><span class="brand-sub">Holistic Sanctuary</span></span>' +
        '</a>' +
        '<nav class="desktop-nav" aria-label="Navigasi utama">' +
          '<div class="nav-item">' +
            '<button class="nav-trigger" type="button" aria-expanded="false">' +
              '<span data-lang-id="Perawatan" data-lang-en="Treatments">Perawatan</span>' +
              '<svg class="nav-chevron" viewBox="0 0 12 12" fill="none"><path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" stroke-width="1.4"/></svg>' +
            '</button>' +
            '<div class="megamenu">' +
              '<a href="' + base + 'pages/daftar-treatment.html"><strong data-lang-id="Daftar Treatment" data-lang-en="Treatment Menu">Daftar Treatment</strong><span data-lang-id="Pijat, facial, lulur, dan ritual herbal" data-lang-en="Massage, facials, scrubs, and herbal rituals">Pijat, facial, lulur, dan ritual herbal</span></a>' +
              '<a href="' + base + 'pages/paket-perawatan.html"><strong data-lang-id="Paket Perawatan" data-lang-en="Ritual Packages">Paket Perawatan</strong><span data-lang-id="Kombinasi sesi setengah hari & pasangan" data-lang-en="Half-day escapes and couple journeys">Kombinasi sesi setengah hari &amp; pasangan</span></a>' +
              '<a href="' + base + 'pages/harga-add-on.html"><strong data-lang-id="Harga & Add-on" data-lang-en="Rates & Add-ons">Harga &amp; Add-on</strong><span data-lang-id="Daftar tarif lengkap dan peningkatan sesi" data-lang-en="Full menu pricing and enhancements">Daftar tarif lengkap dan peningkatan sesi</span></a>' +
            '</div>' +
          '</div>' +
          '<div class="nav-item">' +
            '<button class="nav-trigger" type="button" aria-expanded="false">' +
              '<span data-lang-id="Sanctuary" data-lang-en="Sanctuary">Sanctuary</span>' +
              '<svg class="nav-chevron" viewBox="0 0 12 12" fill="none"><path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" stroke-width="1.4"/></svg>' +
            '</button>' +
            '<div class="megamenu">' +
              '<a href="' + base + 'pages/tentang-spa.html"><strong data-lang-id="Tentang Spa" data-lang-en="Our Philosophy">Tentang Spa</strong><span data-lang-id="Filosofi ketenangan dan material alami" data-lang-en="Philosophy of stillness and natural materials">Filosofi ketenangan dan material alami</span></a>' +
              '<a href="' + base + 'pages/fasilitas-spa.html"><strong data-lang-id="Fasilitas Spa" data-lang-en="Facilities">Fasilitas Spa</strong><span data-lang-id="Kolam termal, sauna cedar, dan lounge teh" data-lang-en="Thermal pool, cedar sauna, and tea lounge">Kolam termal, sauna cedar, dan lounge teh</span></a>' +
              '<a href="' + base + 'pages/pengalaman-ritual.html"><strong data-lang-id="Pengalaman & Ritual" data-lang-en="The Journey">Pengalaman &amp; Ritual</strong><span data-lang-id="Tahapan kedatangan hingga relaksasi akhir" data-lang-en="From arrival ritual to post-session calm">Tahapan kedatangan hingga relaksasi akhir</span></a>' +
              '<a href="' + base + 'pages/terapis-keahlian.html"><strong data-lang-id="Terapis & Keahlian" data-lang-en="Therapists">Terapis &amp; Keahlian</strong><span data-lang-id="Profil praktisi bersertifikat Sela" data-lang-en="Certified holistic practitioners">Profil praktisi bersertifikat Sela</span></a>' +
            '</div>' +
          '</div>' +
          '<a class="nav-link" href="' + base + 'pages/galeri-spa.html" data-lang-id="Galeri" data-lang-en="Gallery">Galeri</a>' +
          '<a class="nav-link" href="' + base + 'pages/promo-gift-voucher.html" data-lang-id="Gift Voucher" data-lang-en="Gift Voucher">Gift Voucher</a>' +
          '<div class="nav-item">' +
            '<button class="nav-trigger" type="button" aria-expanded="false">' +
              '<span data-lang-id="Informasi" data-lang-en="Information">Informasi</span>' +
              '<svg class="nav-chevron" viewBox="0 0 12 12" fill="none"><path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" stroke-width="1.4"/></svg>' +
            '</button>' +
            '<div class="megamenu">' +
              '<a href="' + base + 'pages/testimoni.html"><strong data-lang-id="Testimoni Tamu" data-lang-en="Guest Stories">Testimoni Tamu</strong><span data-lang-id="Ulasan autentik setelah sesi ritual" data-lang-en="Authentic reflections from guests">Ulasan autentik setelah sesi ritual</span></a>' +
              '<a href="' + base + 'pages/panduan-kebijakan.html"><strong data-lang-id="Panduan & Kebijakan" data-lang-en="Etiquette & Policy">Panduan &amp; Kebijakan</strong><span data-lang-id="Persiapan kunjungan dan pembatalan" data-lang-en="Arrival etiquette and cancellation">Persiapan kunjungan dan pembatalan</span></a>' +
              '<a href="' + base + 'pages/lokasi-faq.html"><strong data-lang-id="Lokasi & FAQ" data-lang-en="Locations & FAQ">Lokasi &amp; FAQ</strong><span data-lang-id="Peta cabang Ubud & Kemang" data-lang-en="Ubud and Kemang sanctuary maps">Peta cabang Ubud &amp; Kemang</span></a>' +
              '<a href="' + base + 'pages/reservasi-kontak.html"><strong data-lang-id="Reservasi & Status" data-lang-en="Book & Lookup">Reservasi &amp; Status</strong><span data-lang-id="Pesan sesi & cek kode SW-2026-XXX" data-lang-en="Reserve sessions & check booking code">Pesan sesi &amp; cek kode SW-2026-XXX</span></a>' +
            '</div>' +
          '</div>' +
        '</nav>' +
        '<div class="header-actions">' +
          '<button class="icon-btn" type="button" data-search-open aria-label="Cari perawatan">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>' +
          '</button>' +
          '<button class="lang-switch" type="button" data-lang-toggle aria-label="Ganti bahasa">ID / EN</button>' +
          '<button class="icon-btn" type="button" data-theme-toggle aria-label="Ubah tema gelap atau terang">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/></svg>' +
          '</button>' +
          '<a class="btn-admin-top" href="' + base + 'admin/login.html" aria-label="Buka Panel Admin Demo">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>' +
            '<span>Admin</span>' +
          '</a>' +
          '<button class="hamburger" type="button" data-drawer-open aria-label="Buka menu">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
          '</button>' +
        '</div>' +
      '</div>';

    var existingSkip = document.querySelector('.skip-link');
    if (existingSkip) existingSkip.after(header);
    else document.body.prepend(header);

    // Sticky header transition on home
    if (isHome) {
      var updateHeader = function () {
        var scrolled = window.scrollY > 48;
        header.classList.toggle('is-scrolled', scrolled);
        var logo = header.querySelector('[data-brand-logo]');
        if (logo) {
          logo.setAttribute('data-force-dark', scrolled ? '0' : '1');
          logo.setAttribute('src', base + 'assets/icons/' + ((!scrolled || getTheme() === 'dark') ? 'sela-mark-dark.svg' : 'sela-mark.svg'));
        }
      };
      updateHeader();
      window.addEventListener('scroll', updateHeader, { passive: true });
    }

    // Footer
    var footer = document.createElement('footer');
    footer.className = 'site-footer on-dark';
    footer.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand">' +
            '<a class="brand" href="' + base + 'index.html">' +
              '<img src="' + base + 'assets/icons/sela-mark-dark.svg" alt="Sela Wellness" width="36" height="36">' +
              '<span class="brand-text"><span class="brand-name">Sela Wellness</span><span class="brand-sub">Holistic Sanctuary</span></span>' +
            '</a>' +
            '<p data-lang-id="Ruang jeda untuk tubuh yang kembali ringan. Perawatan holistik, terapi panas kayu cedar, dan ritual herbal tropis di Ubud & Jakarta." data-lang-en="A quiet sanctuary where the body remembers stillness. Holistic bodywork, cedar heat therapy, and botanical rituals in Ubud & Jakarta.">Ruang jeda untuk tubuh yang kembali ringan. Perawatan holistik, terapi panas kayu cedar, dan ritual herbal tropis di Ubud &amp; Jakarta.</p>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4 data-lang-id="Perawatan" data-lang-en="Treatments">Perawatan</h4>' +
            '<ul>' +
              '<li><a href="' + base + 'pages/daftar-treatment.html">Daftar Treatment</a></li>' +
              '<li><a href="' + base + 'pages/paket-perawatan.html">Paket Perawatan</a></li>' +
              '<li><a href="' + base + 'pages/harga-add-on.html">Harga &amp; Add-on</a></li>' +
              '<li><a href="' + base + 'pages/promo-gift-voucher.html">Promo &amp; Gift Voucher</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4 data-lang-id="Sanctuary" data-lang-en="Sanctuary">Sanctuary</h4>' +
            '<ul>' +
              '<li><a href="' + base + 'pages/tentang-spa.html">Tentang Spa</a></li>' +
              '<li><a href="' + base + 'pages/terapis-keahlian.html">Terapis &amp; Keahlian</a></li>' +
              '<li><a href="' + base + 'pages/fasilitas-spa.html">Fasilitas Spa</a></li>' +
              '<li><a href="' + base + 'pages/pengalaman-ritual.html">Pengalaman &amp; Ritual</a></li>' +
              '<li><a href="' + base + 'pages/galeri-spa.html">Galeri Spa</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="footer-col">' +
            '<h4 data-lang-id="Reservasi & Informasi" data-lang-en="Reservations">Reservasi &amp; Informasi</h4>' +
            '<ul>' +
              '<li><a href="' + base + 'pages/reservasi-kontak.html">Reservasi &amp; Cek Kode</a></li>' +
              '<li><a href="' + base + 'pages/lokasi-faq.html">Lokasi &amp; FAQ</a></li>' +
              '<li><a href="' + base + 'pages/panduan-kebijakan.html">Panduan &amp; Kebijakan</a></li>' +
              '<li><a href="' + base + 'pages/testimoni.html">Testimoni Tamu</a></li>' +
              '<li><a href="' + base + 'admin/login.html" style="color:var(--bronze-bright)">Panel Admin Demo</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>© 2026 Sela Wellness · Jl. Campuhan Raya No. 18, Ubud &amp; Kemang, Jakarta</span>' +
          '<span class="mono" style="font-size:0.7rem;letter-spacing:0.1em">MODE DEMO LOKAL · DATA SIMULASI</span>' +
        '</div>' +
      '</div>';
    document.body.appendChild(footer);

    // Mobile Drawer
    var scrim = document.createElement('div');
    scrim.className = 'drawer-scrim';
    var drawer = document.createElement('aside');
    drawer.className = 'drawer';
    drawer.setAttribute('aria-label', 'Menu navigasi mobile');
    drawer.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center">' +
        '<span class="serif" style="font-size:1.4rem">Sela Wellness</span>' +
        '<button type="button" data-drawer-close aria-label="Tutup menu" style="font-size:1.6rem;width:36px;height:36px">×</button>' +
      '</div>' +
      '<div class="drawer-links">' +
        '<a href="' + base + 'index.html">Beranda</a>' +
        '<a href="' + base + 'pages/daftar-treatment.html">Daftar Treatment</a>' +
        '<a href="' + base + 'pages/paket-perawatan.html">Paket Perawatan</a>' +
        '<a href="' + base + 'pages/terapis-keahlian.html">Terapis &amp; Keahlian</a>' +
        '<a href="' + base + 'pages/fasilitas-spa.html">Fasilitas Spa</a>' +
        '<a href="' + base + 'pages/pengalaman-ritual.html">Pengalaman &amp; Ritual</a>' +
        '<a href="' + base + 'pages/harga-add-on.html">Harga &amp; Add-on</a>' +
        '<a href="' + base + 'pages/galeri-spa.html">Galeri Spa</a>' +
        '<a href="' + base + 'pages/promo-gift-voucher.html">Promo &amp; Gift Voucher</a>' +
        '<a href="' + base + 'pages/testimoni.html">Testimoni</a>' +
        '<a href="' + base + 'pages/panduan-kebijakan.html">Panduan &amp; Kebijakan</a>' +
        '<a href="' + base + 'pages/lokasi-faq.html">Lokasi &amp; FAQ</a>' +
        '<a href="' + base + 'pages/reservasi-kontak.html">Reservasi &amp; Kontak</a>' +
      '</div>' +
      '<div style="display:flex;gap:10px;margin-top:auto">' +
        '<button class="btn btn-outline btn-sm" style="flex:1" data-lang-toggle>ID / EN</button>' +
        '<a class="btn btn-bronze btn-sm" style="flex:1" href="' + base + 'admin/login.html">Admin Demo</a>' +
      '</div>';
    document.body.append(scrim, drawer);

    // Search Modal
    var searchOverlay = document.createElement('div');
    searchOverlay.className = 'overlay';
    searchOverlay.id = 'search-overlay';
    searchOverlay.innerHTML =
      '<div class="modal-box">' +
        '<button class="modal-close" type="button" data-search-close aria-label="Tutup pencarian">×</button>' +
        '<p class="eyebrow plain" style="margin-bottom:8px">Pencarian Cepat</p>' +
        '<h3 style="margin-bottom:16px">Cari Treatment, Paket, atau Terapis</h3>' +
        '<input class="input" id="global-search-input" type="search" placeholder="Ketik: pijat, basalt, facial, sauna, voucher...">' +
        '<div class="search-results" id="global-search-results"></div>' +
      '</div>';
    document.body.appendChild(searchOverlay);

    // Lightbox Overlay
    var lightbox = document.createElement('div');
    lightbox.className = 'overlay';
    lightbox.id = 'lightbox-overlay';
    lightbox.innerHTML =
      '<div style="position:relative;text-align:center">' +
        '<button class="modal-close" style="position:fixed;top:22px;right:22px;background:rgba(24,26,23,0.75);color:#F5F2EC;border-color:rgba(245,242,236,0.35)" type="button" data-lightbox-close aria-label="Tutup foto">×</button>' +
        '<img class="lightbox-img" id="lightbox-img" src="" alt="">' +
        '<p class="lightbox-cap" id="lightbox-cap"></p>' +
      '</div>';
    document.body.appendChild(lightbox);

    // Floating WhatsApp Switcher
    var waMain = (settings.waMain || '6281200001201');
    var waSec = (settings.waSecondary || '6281200001202');
    var waFloat = document.createElement('div');
    waFloat.className = 'wa-float';
    waFloat.innerHTML =
      '<div class="wa-menu" id="wa-menu">' +
        '<a href="https://wa.me/' + waMain + '?text=Halo%20Sela%20Wellness%20Ubud%2C%20saya%20ingin%20bertanya%20mengenai%20reservasi." target="_blank" rel="noopener">WhatsApp Ubud (Utama)</a>' +
        '<a href="https://wa.me/' + waSec + '?text=Halo%20Sela%20Wellness%20Kemang%2C%20saya%20ingin%20bertanya%20mengenai%20reservasi." target="_blank" rel="noopener">WhatsApp Kemang, Jakarta</a>' +
      '</div>' +
      '<button class="wa-btn" type="button" id="wa-toggle" aria-expanded="false">WhatsApp</button>';
    document.body.appendChild(waFloat);

    // Mobile Bottom Bar
    var mbar = document.createElement('nav');
    mbar.className = 'mobile-bar';
    mbar.setAttribute('aria-label', 'Navigasi cepat mobile');
    mbar.innerHTML =
      '<a href="' + base + 'index.html"><span>Beranda</span></a>' +
      '<a href="' + base + 'pages/daftar-treatment.html"><span>Treatment</span></a>' +
      '<a class="primary" href="' + base + 'pages/reservasi-kontak.html"><span>Reservasi</span></a>' +
      '<a href="' + base + 'pages/promo-gift-voucher.html"><span>Voucher</span></a>';
    document.body.appendChild(mbar);

    // Cookie Banner
    var cookieOk = false;
    try { cookieOk = localStorage.getItem('sela_cookie_ok') === '1'; } catch (e) {}
    if (!cookieOk) {
      var cb = document.createElement('div');
      cb.className = 'cookie-banner is-open';
      cb.innerHTML =
        '<p style="margin:0">Sela Wellness menggunakan penyimpanan lokal browser untuk menjaga preferensi bahasa, tema, serta simulasi reservasi demo Anda.</p>' +
        '<div class="cookie-actions">' +
          '<button class="btn btn-bronze btn-sm" type="button" id="cookie-accept">Mengerti</button>' +
          '<a class="btn btn-outline-light btn-sm" href="' + base + 'pages/panduan-kebijakan.html">Kebijakan</a>' +
        '</div>';
      document.body.appendChild(cb);
      cb.querySelector('#cookie-accept').addEventListener('click', function () {
        try { localStorage.setItem('sela_cookie_ok', '1'); } catch (e) {}
        cb.remove();
      });
    }

    // Bind Header & Shell events
    header.querySelectorAll('.nav-item').forEach(function (item) {
      var trig = item.querySelector('.nav-trigger');
      if (!trig) return;
      trig.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = item.classList.toggle('is-open');
        trig.setAttribute('aria-expanded', open ? 'true' : 'false');
        header.querySelectorAll('.nav-item').forEach(function (other) {
          if (other !== item) {
            other.classList.remove('is-open');
            var ot = other.querySelector('.nav-trigger');
            if (ot) ot.setAttribute('aria-expanded', 'false');
          }
        });
      });
    });
    document.addEventListener('click', function () {
      header.querySelectorAll('.nav-item.is-open').forEach(function (item) { item.classList.remove('is-open'); });
    });

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setTheme(getTheme() === 'dark' ? 'light' : 'dark');
      });
    });
    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLang(getLang() === 'id' ? 'en' : 'id');
      });
    });

    var openDrawer = function () { drawer.classList.add('is-open'); scrim.classList.add('is-open'); };
    var closeDrawer = function () { drawer.classList.remove('is-open'); scrim.classList.remove('is-open'); };
    document.querySelectorAll('[data-drawer-open]').forEach(function (b) { b.addEventListener('click', openDrawer); });
    document.querySelectorAll('[data-drawer-close]').forEach(function (b) { b.addEventListener('click', closeDrawer); });
    scrim.addEventListener('click', closeDrawer);

    var waToggle = document.getElementById('wa-toggle');
    var waMenu = document.getElementById('wa-menu');
    if (waToggle && waMenu) {
      waToggle.addEventListener('click', function () {
        var open = waMenu.classList.toggle('is-open');
        waToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    // Search modal events
    var openSearch = function () {
      searchOverlay.classList.add('is-open');
      var inp = document.getElementById('global-search-input');
      if (inp) { inp.value = ''; renderSearchResults(''); setTimeout(function () { inp.focus(); }, 60); }
    };
    var closeSearch = function () { searchOverlay.classList.remove('is-open'); };
    document.querySelectorAll('[data-search-open]').forEach(function (b) { b.addEventListener('click', openSearch); });
    searchOverlay.querySelector('[data-search-close]').addEventListener('click', closeSearch);
    searchOverlay.addEventListener('click', function (e) { if (e.target === searchOverlay) closeSearch(); });
    document.getElementById('global-search-input').addEventListener('input', function (e) {
      renderSearchResults(e.target.value);
    });

    // Lightbox close
    lightbox.querySelector('[data-lightbox-close]').addEventListener('click', function () { lightbox.classList.remove('is-open'); });
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) lightbox.classList.remove('is-open'); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeSearch();
        closeDrawer();
        lightbox.classList.remove('is-open');
      }
    });

    // Scroll progress
    window.addEventListener('scroll', function () {
      var h = document.documentElement;
      var max = (h.scrollHeight - h.clientHeight) || 1;
      progress.style.width = Math.min(100, (window.scrollY / max) * 100) + '%';
    }, { passive: true });

    setLang(getLang());
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function renderSearchResults(query) {
    var box = document.getElementById('global-search-results');
    if (!box || !window.SelaData) return;
    var base = getBasePath();
    var store = window.SelaData.load();
    var q = String(query || '').trim().toLowerCase();
    var hits = [];
    (store.treatments || []).forEach(function (t) {
      if (!q || (t.name + ' ' + t.shortId + ' ' + t.categoryLabel).toLowerCase().indexOf(q) !== -1) {
        hits.push({ title: t.name, meta: t.duration + ' mnt · ' + formatIDR(t.price), href: base + 'pages/detail-treatment.html?id=' + encodeURIComponent(t.id) });
      }
    });
    (store.therapists || []).forEach(function (th) {
      if (q && (th.name + ' ' + th.specialty).toLowerCase().indexOf(q) !== -1) {
        hits.push({ title: th.name, meta: th.role, href: base + 'pages/terapis-keahlian.html' });
      }
    });
    (store.packages || []).forEach(function (p) {
      if (q && (p.name + ' ' + p.includes).toLowerCase().indexOf(q) !== -1) {
        hits.push({ title: p.name, meta: formatIDR(p.price), href: base + 'pages/paket-perawatan.html' });
      }
    });
    if (!hits.length) {
      box.innerHTML = '<p class="muted small" style="margin:6px 0">Tidak ada hasil ditemukan untuk "' + escapeHtml(query) + '".</p>';
      return;
    }
    box.innerHTML = hits.slice(0, 7).map(function (h) {
      return '<a class="search-hit" href="' + h.href + '"><strong>' + escapeHtml(h.title) + '</strong><span class="mono tiny muted">' + escapeHtml(h.meta) + '</span></a>';
    }).join('');
  }

  // ---------- Common Widgets ----------
  function initReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (ent) {
        if (ent.isIntersecting) {
          ent.target.classList.add('is-visible');
          io.unobserve(ent.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  function initAccordion() {
    document.querySelectorAll('.faq-q').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq-item');
        var body = item.querySelector('.faq-a');
        var open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        body.style.maxHeight = open ? body.scrollHeight + 'px' : '0px';
      });
    });
  }

  function initLightbox() {
    document.addEventListener('click', function (e) {
      var card = e.target.closest('[data-lightbox-src]');
      if (!card) return;
      var ov = document.getElementById('lightbox-overlay');
      if (!ov) return;
      document.getElementById('lightbox-img').src = card.getAttribute('data-lightbox-src');
      document.getElementById('lightbox-cap').textContent = card.getAttribute('data-lightbox-cap') || '';
      ov.classList.add('is-open');
    });
  }

  function initVideoFacades() {
    document.querySelectorAll('[data-video-play]').forEach(function (el) {
      el.addEventListener('click', function () {
        var note = el.getAttribute('data-video-note') || 'Video pratinjau lokal siap dihubungkan ke URL video resmi.';
        showToast(note);
      });
    });
  }

  // ---------- Treatment Recommendation Quiz ----------
  function initQuiz() {
    var root = document.getElementById('treatment-quiz');
    if (!root || !window.SelaData) return;
    var base = getBasePath();
    var store = window.SelaData.load();
    var state = { goal: 'tension', duration: 'medium', intensity: 'medium' };

    function renderQuizResult() {
      var rec = recommendTreatment(store.treatments, state.goal, state.duration, state.intensity);
      var out = document.getElementById('quiz-result');
      if (!out || !rec) return;
      out.innerHTML =
        '<img src="' + base + 'assets/images/' + rec.image + '" alt="' + escapeHtml(rec.name) + '">' +
        '<div>' +
          '<p class="eyebrow plain" style="margin-bottom:6px">Rekomendasi Personal Anda</p>' +
          '<h3 style="margin-bottom:6px">' + escapeHtml(rec.name) + '</h3>' +
          '<p class="mono tiny muted" style="margin-bottom:10px">' + rec.duration + ' MENIT · ' + formatIDR(rec.price) + '</p>' +
          '<p class="small muted" style="margin-bottom:16px">' + escapeHtml(rec.shortId) + '</p>' +
          '<div style="display:flex;flex-wrap:wrap;gap:10px">' +
            '<a class="btn btn-primary btn-sm" href="' + base + 'pages/reservasi-kontak.html?treatment=' + encodeURIComponent(rec.id) + '">Pesan Ritual Ini</a>' +
            '<a class="btn btn-outline btn-sm" href="' + base + 'pages/detail-treatment.html?id=' + encodeURIComponent(rec.id) + '">Lihat Detail</a>' +
          '</div>' +
        '</div>';
    }

    root.querySelectorAll('.quiz-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var group = btn.getAttribute('data-q-group');
        var val = btn.getAttribute('data-q-val');
        state[group] = val;
        root.querySelectorAll('.quiz-opt[data-q-group="' + group + '"]').forEach(function (b) {
          b.classList.toggle('is-selected', b === btn);
        });
        renderQuizResult();
      });
    });

    renderQuizResult();
  }

  // ---------- Favorites & Treatment Catalog Page ----------
  function getFavs() {
    try { return JSON.parse(localStorage.getItem('sela_favs') || '[]'); } catch (e) { return []; }
  }
  function toggleFav(id) {
    var list = getFavs();
    var idx = list.indexOf(id);
    if (idx === -1) { list.push(id); showToast('Disimpan ke daftar favorit Anda.'); }
    else { list.splice(idx, 1); showToast('Dihapus dari favorit.'); }
    try { localStorage.setItem('sela_favs', JSON.stringify(list)); } catch (e) {}
    return list;
  }

  function renderTreatmentCard(t, base, showCompare) {
    var favs = getFavs();
    var isFav = favs.indexOf(t.id) !== -1;
    return '<article class="treatment-item reveal is-visible">' +
      '<div class="treatment-photo">' +
        '<a href="' + base + 'pages/detail-treatment.html?id=' + encodeURIComponent(t.id) + '" style="display:block;width:100%;height:100%">' +
          '<img src="' + base + 'assets/images/' + t.image + '" alt="' + escapeHtml(t.name) + '" loading="lazy">' +
        '</a>' +
        '<button type="button" class="treatment-fav' + (isFav ? ' is-active' : '') + '" data-fav-id="' + escapeHtml(t.id) + '" aria-label="Simpan favorit">' +
          '<svg viewBox="0 0 24 24" fill="' + (isFav ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.7"><path d="M12 21s-7-4.5-9.2-8.7C1.1 8.8 3.2 5 7 5c2.2 0 3.7 1.2 5 2.9C13.3 6.2 14.8 5 17 5c3.8 0 5.9 3.8 4.2 7.3C19 16.5 12 21 12 21z"/></svg>' +
        '</button>' +
      '</div>' +
      '<div class="treatment-meta"><span>' + escapeHtml(t.categoryLabel) + '</span><span>' + t.duration + ' MNT</span></div>' +
      '<h3 class="treatment-title"><a href="' + base + 'pages/detail-treatment.html?id=' + encodeURIComponent(t.id) + '">' + escapeHtml(t.name) + '</a></h3>' +
      '<p class="treatment-desc">' + escapeHtml(t.shortId) + '</p>' +
      '<div class="treatment-foot">' +
        '<span class="treatment-price">' + formatIDR(t.price) + '</span>' +
        '<div style="display:flex;gap:12px;align-items:center">' +
          (showCompare ? '<label class="tiny mono" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer"><input type="checkbox" data-compare-id="' + escapeHtml(t.id) + '"> Bandingkan</label>' : '') +
          '<a class="btn-link" href="' + base + 'pages/reservasi-kontak.html?treatment=' + encodeURIComponent(t.id) + '">Pesan</a>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function initHomeTreatments() {
    var grid = document.getElementById('home-treatments-grid');
    if (!grid || !window.SelaData) return;
    var base = getBasePath();
    var store = window.SelaData.load();
    var items = (store.treatments || []).filter(function (t) { return t.active !== false && t.featured; }).slice(0, 3);
    grid.innerHTML = items.map(function (t) { return renderTreatmentCard(t, base, false); }).join('');
    bindFavButtons(grid);
  }

  function bindFavButtons(scope) {
    scope.querySelectorAll('[data-fav-id]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var id = btn.getAttribute('data-fav-id');
        var list = toggleFav(id);
        var active = list.indexOf(id) !== -1;
        btn.classList.toggle('is-active', active);
        var svg = btn.querySelector('svg');
        if (svg) svg.setAttribute('fill', active ? 'currentColor' : 'none');
      });
    });
  }

  function initCatalogPage() {
    var grid = document.getElementById('catalog-grid');
    if (!grid || !window.SelaData) return;
    var base = getBasePath();
    var store = window.SelaData.load();
    var activeCat = 'all';
    var sortMode = 'popular';
    var compareIds = [];

    function render() {
      var list = (store.treatments || []).filter(function (t) {
        if (t.active === false) return false;
        if (activeCat === 'fav') return getFavs().indexOf(t.id) !== -1;
        return activeCat === 'all' || t.category === activeCat;
      });
      if (sortMode === 'price-asc') list.sort(function (a, b) { return a.price - b.price; });
      else if (sortMode === 'price-desc') list.sort(function (a, b) { return b.price - a.price; });
      else if (sortMode === 'duration') list.sort(function (a, b) { return a.duration - b.duration; });
      else list.sort(function (a, b) { return (b.popularScore || 0) - (a.popularScore || 0); });

      grid.innerHTML = list.length
        ? list.map(function (t) { return renderTreatmentCard(t, base, true); }).join('')
        : '<p class="muted" style="grid-column:1/-1;text-align:center;padding:40px 0">Belum ada treatment pada filter ini.</p>';
      bindFavButtons(grid);
      grid.querySelectorAll('[data-compare-id]').forEach(function (chk) {
        var cid = chk.getAttribute('data-compare-id');
        chk.checked = compareIds.indexOf(cid) !== -1;
        chk.addEventListener('change', function () {
          if (chk.checked) {
            if (compareIds.length >= 3) {
              chk.checked = false;
              showToast('Maksimal 3 treatment dapat dibandingkan sekaligus.');
              return;
            }
            compareIds.push(cid);
          } else {
            compareIds = compareIds.filter(function (x) { return x !== cid; });
          }
          updateCompareBar();
        });
      });
    }

    function updateCompareBar() {
      var bar = document.getElementById('compare-bar');
      if (!bar) return;
      bar.classList.toggle('is-visible', compareIds.length > 0);
      var lbl = bar.querySelector('#compare-count');
      if (lbl) lbl.textContent = compareIds.length + ' treatment dipilih';
    }

    document.querySelectorAll('[data-filter-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCat = btn.getAttribute('data-filter-cat');
        document.querySelectorAll('[data-filter-cat]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        render();
      });
    });
    var sortSel = document.getElementById('catalog-sort');
    if (sortSel) sortSel.addEventListener('change', function () { sortMode = sortSel.value; render(); });

    var openComp = document.getElementById('compare-open');
    if (openComp) {
      openComp.addEventListener('click', function () {
        var modal = document.getElementById('compare-overlay');
        var body = document.getElementById('compare-table-wrap');
        if (!modal || !body) return;
        var rows = compareIds.map(function (id) { return store.treatments.find(function (t) { return t.id === id; }); }).filter(Boolean);
        body.innerHTML = '<div class="table-wrap"><table class="luxury-table"><thead><tr><th>Atribut</th>' +
          rows.map(function (r) { return '<th>' + escapeHtml(r.name) + '</th>'; }).join('') +
          '</tr></thead><tbody>' +
          '<tr><td>Kategori</td>' + rows.map(function (r) { return '<td>' + escapeHtml(r.categoryLabel) + '</td>'; }).join('') + '</tr>' +
          '<tr><td>Durasi</td>' + rows.map(function (r) { return '<td class="mono">' + r.duration + ' mnt</td>'; }).join('') + '</tr>' +
          '<tr><td>Tarif</td>' + rows.map(function (r) { return '<td class="mono">' + formatIDR(r.price) + '</td>'; }).join('') + '</tr>' +
          '<tr><td>Area Fokus</td>' + rows.map(function (r) { return '<td>' + escapeHtml(r.areas) + '</td>'; }).join('') + '</tr>' +
          '</tbody></table></div>';
        modal.classList.add('is-open');
      });
    }
    var cmpClose = document.querySelector('[data-compare-close]');
    if (cmpClose) cmpClose.addEventListener('click', function () { document.getElementById('compare-overlay').classList.remove('is-open'); });

    render();
  }

  // ---------- Treatment Detail Page ----------
  function initDetailPage() {
    var root = document.getElementById('treatment-detail-root');
    if (!root || !window.SelaData) return;
    var base = getBasePath();
    var store = window.SelaData.load();
    var params = new URLSearchParams(window.location.search);
    var id = params.get('id');
    var t = store.treatments.find(function (x) { return x.id === id; }) || store.treatments[0];
    if (!t) return;
    document.title = t.name + ' — Sela Wellness';
    root.innerHTML =
      '<div class="split-grid">' +
        '<div class="arch-frame"><img src="' + base + 'assets/images/' + t.image + '" alt="' + escapeHtml(t.name) + '"></div>' +
        '<div>' +
          '<p class="eyebrow plain" style="margin-bottom:10px">' + escapeHtml(t.categoryLabel) + ' · ' + escapeHtml(t.code) + '</p>' +
          '<h1 style="font-size:clamp(2.2rem,4vw,3.4rem);margin-bottom:14px">' + escapeHtml(t.name) + '</h1>' +
          '<p class="mono" style="color:var(--sage);font-size:0.95rem;margin-bottom:20px">' + t.duration + ' MENIT · ' + formatIDR(t.price) + '</p>' +
          '<p class="lead" style="margin-bottom:26px">' + escapeHtml(t.shortId) + '</p>' +
          '<div style="border-top:1px solid var(--line);padding-top:20px;margin-bottom:24px">' +
            '<p class="mono tiny" style="color:var(--bronze);letter-spacing:0.14em;margin-bottom:8px">AREA FOKUS TUBUH</p>' +
            '<p class="small">' + escapeHtml(t.areas) + '</p>' +
            '<p class="mono tiny" style="color:var(--bronze);letter-spacing:0.14em;margin:18px 0 8px">TAHAPAN RITUAL</p>' +
            '<ol style="margin:0;padding-left:18px;color:var(--ink-muted);display:grid;gap:8px">' +
              (t.steps || []).map(function (s) { return '<li class="small">' + escapeHtml(s) + '</li>'; }).join('') +
            '</ol>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:12px">' +
            '<a class="btn btn-primary" href="' + base + 'pages/reservasi-kontak.html?treatment=' + encodeURIComponent(t.id) + '">Pesan Treatment Ini</a>' +
            '<a class="btn btn-outline" href="' + base + 'pages/daftar-treatment.html">Kembali ke Menu</a>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // ---------- Reservation & Conflict-Preventing Booking Form ----------
  function initBookingPage() {
    var form = document.getElementById('booking-form');
    if (!form || !window.SelaData) return;
    var store = window.SelaData.load();
    var params = new URLSearchParams(window.location.search);
    var tSel = document.getElementById('bk-treatment');
    var thSel = document.getElementById('bk-therapist');
    var dateInp = document.getElementById('bk-date');
    var slotWrap = document.getElementById('bk-slots');
    var addonWrap = document.getElementById('bk-addons');
    var voucherInp = document.getElementById('bk-voucher');
    var summaryBox = document.getElementById('bk-summary');
    var conflictBox = document.getElementById('bk-conflict');
    var selectedTime = '';
    var timeSlots = ['09:00', '10:00', '11:00', '12:30', '13:00', '14:00', '15:00', '16:30', '18:00', '19:30'];

    tSel.innerHTML = store.treatments.filter(function (t) { return t.active !== false; }).map(function (t) {
      return '<option value="' + escapeHtml(t.id) + '">' + escapeHtml(t.name) + ' (' + t.duration + ' mnt · ' + formatIDR(t.price) + ')</option>';
    }).join('');
    if (params.get('treatment')) tSel.value = params.get('treatment');

    thSel.innerHTML = store.therapists.map(function (th) {
      return '<option value="' + escapeHtml(th.id) + '">' + escapeHtml(th.name) + ' — ' + escapeHtml(th.location) + ' (' + escapeHtml(th.shift) + ')</option>';
    }).join('');

    if (!dateInp.value) dateInp.value = '2026-12-26';

    addonWrap.innerHTML = store.addons.map(function (a) {
      return '<div class="addon-check"><label><input type="checkbox" value="' + escapeHtml(a.id) + '" data-addon-chk> ' + escapeHtml(a.name) + '</label><span class="mono tiny">' + formatIDR(a.price) + '</span></div>';
    }).join('');

    function getCurrentTreatment() {
      return store.treatments.find(function (t) { return t.id === tSel.value; }) || store.treatments[0];
    }
    function getSelectedAddons() {
      var ids = [];
      addonWrap.querySelectorAll('[data-addon-chk]:checked').forEach(function (c) { ids.push(c.value); });
      return store.addons.filter(function (a) { return ids.indexOf(a.id) !== -1; });
    }

    function renderSlotsAndSummary() {
      store = window.SelaData.load();
      var tr = getCurrentTreatment();
      var ads = getSelectedAddons();
      var est = estimateBooking(tr, ads, store.vouchers, voucherInp.value);

      // Render time slots with live conflict detection
      slotWrap.innerHTML = timeSlots.map(function (slot) {
        var check = checkTherapistConflict(store.bookings, {
          therapistId: thSel.value,
          date: dateInp.value,
          time: slot,
          duration: est.duration
        });
        var isSel = selectedTime === slot && !check.conflict;
        return '<button type="button" class="slot-btn' + (isSel ? ' is-selected' : '') + '" data-slot="' + slot + '"' + (check.conflict ? ' disabled title="' + escapeHtml(check.reason) + '"' : '') + '>' + slot + '</button>';
      }).join('');

      slotWrap.querySelectorAll('[data-slot]:not(:disabled)').forEach(function (b) {
        b.addEventListener('click', function () {
          selectedTime = b.getAttribute('data-slot');
          renderSlotsAndSummary();
        });
      });

      var conf = selectedTime ? checkTherapistConflict(store.bookings, {
        therapistId: thSel.value, date: dateInp.value, time: selectedTime, duration: est.duration
      }) : { conflict: false, reason: '' };
      if (conf.conflict) selectedTime = '';
      conflictBox.innerHTML = conf.conflict
        ? '<div class="notice danger">' + escapeHtml(conf.reason) + ' Silakan pilih jam lain atau terapis berbeda.</div>'
        : (selectedTime ? '<div class="notice ok">Slot <strong>' + selectedTime + '</strong> tersedia untuk terapis pilihan Anda (' + est.duration + ' menit).</div>' : '');

      var voucherLine = '';
      if (voucherInp.value.trim()) {
        voucherLine = est.voucher.valid
          ? '<div class="summary-line" style="color:var(--ok)"><span>Diskon (' + escapeHtml(est.voucher.code) + ')</span><span class="mono">-' + formatIDR(est.discount) + '</span></div>'
          : '<div class="notice warn" style="margin:8px 0">' + escapeHtml(est.voucher.message) + '</div>';
      }

      summaryBox.innerHTML =
        '<p class="eyebrow plain" style="margin-bottom:8px">Ringkasan Reservasi</p>' +
        '<h3 style="margin-bottom:16px">' + escapeHtml(tr ? tr.name : '-') + '</h3>' +
        '<div class="summary-line"><span>Tarif Dasar</span><span class="mono">' + formatIDR(est.basePrice) + '</span></div>' +
        '<div class="summary-line"><span>Tambahan Add-on</span><span class="mono">' + formatIDR(est.addonPrice) + '</span></div>' +
        '<div class="summary-line"><span>Total Durasi</span><span class="mono">' + est.duration + ' mnt</span></div>' +
        '<div class="summary-line"><span>Jadwal</span><span class="mono">' + escapeHtml(dateInp.value) + (selectedTime ? ' · ' + selectedTime : ' · Pilih jam') + '</span></div>' +
        voucherLine +
        '<div class="summary-total"><span>Total Estimasi</span><span class="mono" style="font-size:1.25rem">' + formatIDR(est.total) + '</span></div>';
    }

    tSel.addEventListener('change', renderSlotsAndSummary);
    thSel.addEventListener('change', function () { selectedTime = ''; renderSlotsAndSummary(); });
    dateInp.addEventListener('change', function () { selectedTime = ''; renderSlotsAndSummary(); });
    voucherInp.addEventListener('input', renderSlotsAndSummary);
    addonWrap.addEventListener('change', renderSlotsAndSummary);
    renderSlotsAndSummary();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.website && form.website.value) return; // Honeypot
      var name = document.getElementById('bk-name').value.trim();
      var phone = document.getElementById('bk-phone').value.trim();
      var notes = document.getElementById('bk-notes').value.trim();
      if (!name || !phone) { showToast('Mohon lengkapi nama dan nomor WhatsApp.'); return; }
      if (!selectedTime) { showToast('Mohon pilih jam sesi yang tersedia.'); return; }

      store = window.SelaData.load();
      var tr = getCurrentTreatment();
      var ads = getSelectedAddons();
      var est = estimateBooking(tr, ads, store.vouchers, voucherInp.value);
      var check = checkTherapistConflict(store.bookings, {
        therapistId: thSel.value, date: dateInp.value, time: selectedTime, duration: est.duration
      });
      if (check.conflict) {
        renderSlotsAndSummary();
        showToast('Jadwal baru saja terisi. Pilih slot lain.');
        return;
      }

      var code = nextBookingCode(store.bookings);
      var booking = {
        code: code,
        guestName: name,
        phone: phone,
        treatmentId: tr.id,
        therapistId: thSel.value,
        date: dateInp.value,
        time: selectedTime,
        duration: est.duration,
        addons: ads.map(function (a) { return a.id; }),
        voucher: est.voucher.valid ? est.voucher.code : '',
        total: est.total,
        status: 'Booking',
        notes: notes
      };
      store.bookings.unshift(booking);
      if (est.voucher.valid) {
        var vObj = store.vouchers.find(function (v) { return v.code === est.voucher.code; });
        if (vObj) vObj.used = Number(vObj.used || 0) + 1;
      }
      store.activityLog.unshift({ time: new Date().toTimeString().slice(0, 5), text: 'Reservasi baru ' + code + ' oleh ' + name + ' (' + dateInp.value + ' ' + selectedTime + ').' });
      window.SelaData.save(store);

      var thObj = store.therapists.find(function (th) { return th.id === thSel.value; });
      var waText = encodeURIComponent('Halo Sela Wellness, saya ingin konfirmasi reservasi ' + code + '\nNama: ' + name + '\nTreatment: ' + tr.name + '\nTerapis: ' + (thObj ? thObj.name : thSel.value) + '\nJadwal: ' + dateInp.value + ' pukul ' + selectedTime + '\nTotal: ' + formatIDR(est.total));
      var resultBox = document.getElementById('bk-success');
      if (resultBox) {
        resultBox.innerHTML =
          '<div class="notice ok" style="margin-top:20px">' +
            '<p style="margin-bottom:6px"><strong>Reservasi Berhasil Disimpan (Mode Demo)</strong></p>' +
            '<p style="margin-bottom:10px">Kode booking Anda: <span class="mono" style="font-size:1.05rem;font-weight:600">' + code + '</span> — Total: <strong>' + formatIDR(est.total) + '</strong></p>' +
            '<a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="https://wa.me/' + ((store.settings && store.settings.waMain) || '6281200001201') + '?text=' + waText + '">Kirim ke WhatsApp Resepsionis</a>' +
          '</div>';
      }
      form.reset();
      dateInp.value = booking.date;
      selectedTime = '';
      renderSlotsAndSummary();
      showToast('Kode booking ' + code + ' siap dikonfirmasi.');
    });

    // Booking status lookup
    var lookupForm = document.getElementById('lookup-form');
    if (lookupForm) {
      lookupForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var code = document.getElementById('lookup-code').value;
        var out = document.getElementById('lookup-result');
        var fresh = window.SelaData.load();
        var found = findBookingByCode(fresh.bookings, code);
        if (!found) {
          out.innerHTML = '<div class="notice warn">Kode booking tidak ditemukan. Contoh aktif: <span class="mono">SW-2026-001</span> atau <span class="mono">SW-2026-003</span>.</div>';
          return;
        }
        var tr = fresh.treatments.find(function (t) { return t.id === found.treatmentId; });
        var th = fresh.therapists.find(function (t) { return t.id === found.therapistId; });
        var chipClass = found.status === 'Selesai' ? 'ok' : (found.status === 'Booking' ? 'warn' : '');
        out.innerHTML =
          '<div class="booking-card" style="margin-top:16px">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:12px">' +
              '<span class="mono" style="font-size:1.05rem;font-weight:600">' + escapeHtml(found.code) + '</span>' +
              '<span class="status-chip ' + chipClass + '">' + escapeHtml(found.status) + '</span>' +
            '</div>' +
            '<p class="small" style="margin:0 0 6px"><strong>' + escapeHtml(found.guestName) + '</strong> — ' + escapeHtml(tr ? tr.name : found.treatmentId) + '</p>' +
            '<p class="tiny mono muted" style="margin:0">Terapis: ' + escapeHtml(th ? th.name : found.therapistId) + ' · ' + escapeHtml(found.date) + ' ' + escapeHtml(found.time) + ' · ' + formatIDR(found.total) + '</p>' +
          '</div>';
      });
    }
  }

  // ---------- Gift Voucher Request Form ----------
  function initVoucherPage() {
    var listEl = document.getElementById('voucher-list');
    if (listEl && window.SelaData) {
      var store = window.SelaData.load();
      listEl.innerHTML = (store.vouchers || []).filter(function (v) { return v.active !== false; }).map(function (v) {
        return '<div class="voucher-card">' +
          '<p class="eyebrow plain">' + (v.type === 'percent' ? 'Potongan ' + v.value + '%' : 'Potongan ' + formatIDR(v.value)) + '</p>' +
          '<h3>' + escapeHtml(v.title) + '</h3>' +
          '<p class="small muted">Minimal transaksi ' + formatIDR(v.minSpend) + ' · Berlaku hingga ' + escapeHtml(v.validUntil) + ' · Tersisa ' + Math.max(0, v.quota - v.used) + ' kuota.</p>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-top:8px">' +
            '<span class="voucher-code">' + escapeHtml(v.code) + '</span>' +
            '<button class="btn btn-outline btn-sm" type="button" data-copy-code="' + escapeHtml(v.code) + '">Salin Kode</button>' +
          '</div>' +
        '</div>';
      }).join('');
      listEl.querySelectorAll('[data-copy-code]').forEach(function (b) {
        b.addEventListener('click', function () {
          var c = b.getAttribute('data-copy-code');
          if (navigator.clipboard) navigator.clipboard.writeText(c).catch(function () {});
          showToast('Kode ' + c + ' disalin.');
        });
      });
    }

    var giftForm = document.getElementById('gift-voucher-form');
    if (giftForm) {
      giftForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var sender = document.getElementById('gv-sender').value.trim();
        var recipient = document.getElementById('gv-recipient').value.trim();
        var amount = document.getElementById('gv-amount').value;
        var msg = document.getElementById('gv-note').value.trim();
        var waText = encodeURIComponent('Halo Sela Wellness, saya ingin memesan Gift Voucher.\nDari: ' + sender + '\nUntuk: ' + recipient + '\nNominal/Paket: ' + amount + '\nPesan Kartu: ' + msg);
        document.getElementById('gv-result').innerHTML =
          '<div class="notice ok" style="margin-top:16px">Permintaan gift voucher untuk <strong>' + escapeHtml(recipient) + '</strong> siap diproses. <a class="btn-link" target="_blank" rel="noopener" href="https://wa.me/6281200001201?text=' + waText + '" style="margin-left:8px">Lanjutkan ke WhatsApp</a></div>';
        showToast('Ringkasan gift voucher siap dikirim.');
      });
    }
  }

  // ---------- Locations Map Switcher ----------
  function initLocationsPage() {
    var btns = document.querySelectorAll('[data-loc-id]');
    var frame = document.getElementById('loc-map-frame');
    var info = document.getElementById('loc-map-info');
    if (!btns.length || !frame || !window.SELA_CONFIG) return;
    var locs = window.SELA_CONFIG.MAP_LOCATIONS || [];
    function selectLoc(id) {
      var l = locs.find(function (x) { return x.id === id; }) || locs[0];
      if (!l) return;
      frame.src = l.embed;
      if (info) {
        info.innerHTML = '<h3 style="margin-bottom:8px">' + escapeHtml(l.label) + '</h3>' +
          '<p class="small muted" style="margin-bottom:6px">' + escapeHtml(l.address) + '</p>' +
          '<p class="mono tiny" style="color:var(--sage);margin:0">' + escapeHtml(l.hours) + ' · ' + escapeHtml(l.phone) + '</p>';
      }
      btns.forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-loc-id') === l.id); });
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () { selectLoc(b.getAttribute('data-loc-id')); });
    });
    selectLoc(locs[0] && locs[0].id);
  }

  // ---------- Boot ----------
  document.addEventListener('DOMContentLoaded', function () {
    renderShell();
    initReveal();
    initAccordion();
    initLightbox();
    initVideoFacades();
    initQuiz();
    initHomeTreatments();
    initCatalogPage();
    initDetailPage();
    initBookingPage();
    initVoucherPage();
    initLocationsPage();
  });
})();
