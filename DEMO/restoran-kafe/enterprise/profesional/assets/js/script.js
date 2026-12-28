/* ==========================================================================
   TEMU RASA — Pure Vanilla JavaScript Runtime for 15 Static HTML Pages
   Handles Header/Footer, i18n ID/EN, Light/Dark, Cart, Compare, Search,
   Lightbox, Reservations (anti-conflict), Catering Estimator, Testimonials,
   Hero Parallax, Reading Progress, Scroll Reveal, and Live CMS Sync.
   ========================================================================== */
(function () {
  'use strict';

  var DB_KEY = 'temu_rasa_db_v2';
  var PREF_LANG = 'temu_rasa_lang';
  var PREF_THEME = 'temu_rasa_theme';
  var PREF_CART = 'temu_rasa_cart';
  var PREF_FAV = 'temu_rasa_favs';
  var PREF_COMPARE = 'temu_rasa_compare';
  var PREF_TABLE = 'temu_rasa_table';
  var PREF_ANN_CLOSED = 'temu_rasa_ann_closed';

  var L = window.TemuLogic;
  var BASE = document.documentElement.getAttribute('data-base') || '';
  var PAGE = document.documentElement.getAttribute('data-page') || 'home';

  function loadDb() {
    try {
      var raw = localStorage.getItem(DB_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.menus) && parsed.settings) return parsed;
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(window.TEMU_INITIAL_DB));
  }

  function saveDb(next) {
    try { localStorage.setItem(DB_KEY, JSON.stringify(next)); } catch (e) {}
  }

  var DB = loadDb();
  var state = {
    lang: localStorage.getItem(PREF_LANG) === 'en' ? 'en' : 'id',
    theme: localStorage.getItem(PREF_THEME) === 'dark' ? 'dark' : 'light',
    cart: safeJson(PREF_CART, []),
    favs: safeJson(PREF_FAV, []),
    compare: safeJson(PREF_COMPARE, []),
    tableCode: localStorage.getItem(PREF_TABLE) || '',
  };

  // Pick up QR Table parameter (?meja=M-01)
  try {
    var params = new URLSearchParams(window.location.search);
    var meja = params.get('meja');
    if (meja) {
      state.tableCode = meja.toUpperCase();
      localStorage.setItem(PREF_TABLE, state.tableCode);
    }
  } catch (e) {}

  function safeJson(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function applyTheme() {
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    var btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      btn.setAttribute('aria-label', state.theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
      btn.innerHTML = state.theme === 'dark' ? iconSun() : iconMoon();
    }
  }

  function toast(message, isError) {
    var wrap = document.getElementById('toast-container');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'toast-container';
      wrap.className = 'toast-container';
      wrap.setAttribute('role', 'status');
      wrap.setAttribute('aria-live', 'polite');
      document.body.appendChild(wrap);
    }
    var el = document.createElement('div');
    el.className = 'toast' + (isError ? ' is-error' : '');
    el.textContent = message;
    wrap.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3600);
  }

  function resolveUrl(path) {
    if (!path) return '#';
    if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
    return BASE + path;
  }

  function tr(idText, enText) {
    return state.lang === 'en' ? (enText || idText) : idText;
  }

  /* ---------- Refined Minimalist Inline SVG Icons ---------- */
  function brandSealSvg() {
    return '<svg class="brand-seal" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
      '<circle cx="32" cy="32" r="29" fill="#0F2A22" stroke="#C9A668" stroke-width="1.5"/>' +
      '<circle cx="32" cy="32" r="24.5" stroke="#C9A668" stroke-width="0.9" stroke-opacity="0.65"/>' +
      '<path d="M32 14C27.5 19 23 25 23 31.5C23 36.8 27 40.5 32 40.5C37 40.5 41 36.8 41 31.5C41 28 39.2 24.4 36.8 21.5C35.8 25 34.4 27 32 28.5C33.4 24.2 33.8 18.8 32 14Z" stroke="#F5F3EE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M32 40.5V50" stroke="#C9A668" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="32" cy="32.5" r="2" fill="#C9A668"/></svg>';
  }

  function iconSearch() { return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'; }
  function iconMoon() { return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'; }
  function iconSun() { return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'; }
  function iconBag() { return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/></svg>'; }
  function iconMenu() { return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>'; }
  function iconClose() { return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>'; }
  function iconWa() { return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>'; }
  function iconPhone() { return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'; }
  function iconPin() { return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>'; }
  function iconUp() { return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>'; }

  /* ---------- Render Shared Chrome (Announcement, Header, Footer, Widgets) ---------- */
  function renderChrome() {
    // 1. Scroll progress hairline
    if (!document.getElementById('scroll-progress')) {
      var prog = document.createElement('div');
      prog.id = 'scroll-progress';
      prog.className = 'scroll-progress';
      document.body.prepend(prog);
    }

    // 2. Announcement strip
    var annMount = document.getElementById('site-announcement');
    if (annMount && DB.settings.announcementActive && sessionStorage.getItem(PREF_ANN_CLOSED) !== '1') {
      annMount.innerHTML =
        '<div class="announcement-bar"><div class="container announcement-inner">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;">' +
        '<span>' + L.escapeHtml(tr(DB.settings.announcementId, DB.settings.announcementEn)) + '</span>' +
        '<a class="announcement-link" href="' + resolveUrl(DB.settings.announcementLink) + '">' + tr('Lihat penawaran', 'View offer') + '</a>' +
        '</div>' +
        '<button type="button" class="announcement-close" id="ann-close-btn" aria-label="Tutup pengumuman">' + iconClose() + '</button>' +
        '</div></div>';
      var annClose = document.getElementById('ann-close-btn');
      if (annClose) annClose.onclick = function () {
        sessionStorage.setItem(PREF_ANN_CLOSED, '1');
        annMount.innerHTML = '';
      };
    } else if (annMount) {
      annMount.innerHTML = '';
    }

    // 3. Header (Single-Row 3-Zone Contract with Refined Megamenus)
    var headerMount = document.getElementById('site-header');
    if (headerMount) {
      var cartInfo = L.calculateCartTotal(state.cart);
      headerMount.innerHTML =
        '<header class="site-header" id="sticky-header">' +
        '<div class="container header-inner">' +
        '<a href="' + resolveUrl('index.html') + '" class="brand-mark" aria-label="' + L.escapeHtml(DB.settings.brandName) + ' Beranda">' +
        brandSealSvg() +
        '<span class="brand-wordmark">' + L.escapeHtml(DB.settings.brandName) + '</span>' +
        '</a>' +

        '<nav class="nav-desktop" aria-label="Navigasi utama">' +
        '<div class="nav-item">' +
          '<button type="button" class="nav-link' + (['menu-makanan','menu-minuman','detail-menu','paket-promo'].indexOf(PAGE) !== -1 ? ' is-active' : '') + '">' + tr('Menu', 'Menus') + '</button>' +
          '<div class="megamenu">' +
            '<a class="megamenu-link" href="' + resolveUrl('pages/menu-makanan.html') + '"><span class="megamenu-title">' + tr('Menu Makanan', 'Food Menu') + '</span><span class="megamenu-desc">' + tr('Hidangan Nusantara & filter alergen', 'Regional dishes & allergen notes') + '</span></a>' +
            '<a class="megamenu-link" href="' + resolveUrl('pages/menu-minuman.html') + '"><span class="megamenu-title">' + tr('Menu Minuman', 'Drink Menu') + '</span><span class="megamenu-desc">' + tr('Kopi spesialti & wedang rempah', 'Specialty coffee & botanical elixirs') + '</span></a>' +
            '<a class="megamenu-link" href="' + resolveUrl('pages/detail-menu.html') + '"><span class="megamenu-title">' + tr('Sorotan Hidangan', 'Dish Spotlight') + '</span><span class="megamenu-desc">' + tr('Komposisi & porsi lengkap', 'Ingredients & tasting details') + '</span></a>' +
            '<a class="megamenu-link" href="' + resolveUrl('pages/paket-promo.html') + '"><span class="megamenu-title">' + tr('Paket & Promo', 'Packages & Offers') + '</span><span class="megamenu-desc">' + tr('Bundling keluarga & musiman', 'Family & seasonal offerings') + '</span></a>' +
          '</div>' +
        '</div>' +

        '<div class="nav-item">' +
          '<button type="button" class="nav-link' + (['tentang','suasana','fasilitas','galeri'].indexOf(PAGE) !== -1 ? ' is-active' : '') + '">' + tr('Pengalaman', 'Experience') + '</button>' +
          '<div class="megamenu">' +
            '<a class="megamenu-link" href="' + resolveUrl('pages/tentang-restoran.html') + '"><span class="megamenu-title">' + tr('Tentang Restoran', 'Our Story') + '</span><span class="megamenu-desc">' + tr('Filosofi rempah & dapur asap', 'Spice craft & hearth philosophy') + '</span></a>' +
            '<a class="megamenu-link" href="' + resolveUrl('pages/suasana-area.html') + '"><span class="megamenu-title">' + tr('Suasana & Area', 'Spaces & Dining') + '</span><span class="megamenu-desc">' + tr('Ruang utama, taman & privat Pendopo', 'Main room, courtyard & private room') + '</span></a>' +
            '<a class="megamenu-link" href="' + resolveUrl('pages/fasilitas-restoran.html') + '"><span class="megamenu-title">' + tr('Fasilitas Restoran', 'Facilities') + '</span><span class="megamenu-desc">' + tr('Valet, Wi-Fi, aksesibilitas & mushola', 'Valet, Wi-Fi, accessibility & prayer room') + '</span></a>' +
            '<a class="megamenu-link" href="' + resolveUrl('pages/galeri-kuliner.html') + '"><span class="megamenu-title">' + tr('Galeri Kuliner', 'Gallery') + '</span><span class="megamenu-desc">' + tr('Foto hidangan, interior & video', 'Cuisine photography & films') + '</span></a>' +
          '</div>' +
        '</div>' +

        '<a class="nav-link' + (PAGE === 'catering' ? ' is-active' : '') + '" href="' + resolveUrl('pages/catering-acara.html') + '">' + tr('Catering', 'Catering') + '</a>' +
        '<a class="nav-link' + (PAGE === 'lokasi' ? ' is-active' : '') + '" href="' + resolveUrl('pages/lokasi-jam-buka.html') + '">' + tr('Lokasi', 'Location') + '</a>' +

        '<div class="nav-item">' +
          '<button type="button" class="nav-link' + (['testimoni','faq','kontak'].indexOf(PAGE) !== -1 ? ' is-active' : '') + '">' + tr('Info', 'Info') + '</button>' +
          '<div class="megamenu">' +
            '<a class="megamenu-link" href="' + resolveUrl('pages/testimoni.html') + '"><span class="megamenu-title">' + tr('Testimoni Tamu', 'Guest Reviews') + '</span><span class="megamenu-desc">' + tr('Cerita pengalaman bersantap', 'Approved dining impressions') + '</span></a>' +
            '<a class="megamenu-link" href="' + resolveUrl('pages/faq-kebijakan.html') + '"><span class="megamenu-title">' + tr('FAQ & Kebijakan', 'FAQ & Policies') + '</span><span class="megamenu-desc">' + tr('Reservasi, alergi & pembayaran', 'Booking, allergy & payment policy') + '</span></a>' +
            '<a class="megamenu-link" href="' + resolveUrl('pages/kontak-reservasi.html') + '"><span class="megamenu-title">' + tr('Kontak & Pesan', 'Contact') + '</span><span class="megamenu-desc">' + tr('Formulir & WhatsApp resmi', 'Direct form & official WhatsApp') + '</span></a>' +
          '</div>' +
        '</div>' +
        '</nav>' +

        '<div class="header-actions">' +
          '<button type="button" class="icon-btn" id="search-open-btn" aria-label="' + tr('Cari di website', 'Search website') + '">' + iconSearch() + '</button>' +
          '<button type="button" class="icon-btn lang-btn-desktop" id="lang-toggle-btn" aria-label="Ganti bahasa">' + (state.lang === 'id' ? 'ID' : 'EN') + '</button>' +
          '<button type="button" class="icon-btn" id="theme-toggle-btn" aria-label="Ganti tema">' + (state.theme === 'dark' ? iconSun() : iconMoon()) + '</button>' +
          '<button type="button" class="icon-btn cart-btn-desktop" id="cart-open-btn" aria-label="' + tr('Buka keranjang pesanan', 'Open order bag') + '">' + iconBag() + '<span class="tabular-nums" style="margin-left:5px;" id="header-cart-count">' + cartInfo.count + '</span></button>' +
          '<a href="' + resolveUrl('pages/reservasi-meja.html') + '" class="btn btn-primary btn-sm header-cta">' + tr('Reservasi', 'Reserve') + '</a>' +
          '<button type="button" class="icon-btn mobile-menu-toggle" id="mobile-menu-open" aria-label="Buka menu navigasi">' + iconMenu() + '</button>' +
        '</div>' +
        '</div></header>';

      document.getElementById('lang-toggle-btn').onclick = toggleLang;
      document.getElementById('theme-toggle-btn').onclick = toggleTheme;
      document.getElementById('search-open-btn').onclick = openSearchModal;
      document.getElementById('cart-open-btn').onclick = openCartDrawer;
      document.getElementById('mobile-menu-open').onclick = openMobileDrawer;
    }

    // 4. Footer (All 15 public links + live open/closed status + Admin CMS entry)
    var footerMount = document.getElementById('site-footer');
    if (footerMount) {
      var openStatus = L.isRestaurantOpen(DB.settings.hours);
      footerMount.innerHTML =
        '<footer class="site-footer">' +
        '<div class="container">' +
        '<div class="footer-grid">' +
          '<div>' +
            '<div style="display:flex;align-items:center;gap:12px;">' + brandSealSvg() +
            '<span class="font-display" style="font-size:1.7rem;color:#F5F3EE;font-weight:500;">' + L.escapeHtml(DB.settings.brandName) + '</span></div>' +
            '<p style="margin-top:16px;font-size:13.5px;line-height:1.7;color:rgba(231,227,218,0.74);max-width:34ch;">' +
            L.escapeHtml(tr(DB.settings.taglineId, DB.settings.taglineEn)) + '. ' + L.escapeHtml(DB.settings.address) + '</p>' +
            '<p class="font-mono" style="margin-top:16px;font-size:12px;color:#DFBF84;">' +
            L.escapeHtml(tr(openStatus.labelId, openStatus.labelEn)) + ' · ' + openStatus.range + ' WIB</p>' +
          '</div>' +
          '<div>' +
            '<div class="footer-heading">' + tr('Kuliner', 'Dining') + '</div>' +
            '<ul class="footer-links">' +
              '<li><a href="' + resolveUrl('index.html') + '">' + tr('Beranda Restoran', 'Home') + '</a></li>' +
              '<li><a href="' + resolveUrl('pages/menu-makanan.html') + '">' + tr('Menu Makanan', 'Food Menu') + '</a></li>' +
              '<li><a href="' + resolveUrl('pages/detail-menu.html') + '">' + tr('Detail Menu', 'Dish Details') + '</a></li>' +
              '<li><a href="' + resolveUrl('pages/menu-minuman.html') + '">' + tr('Menu Minuman', 'Drink Menu') + '</a></li>' +
              '<li><a href="' + resolveUrl('pages/paket-promo.html') + '">' + tr('Paket & Promo', 'Packages & Offers') + '</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<div class="footer-heading">' + tr('Ruang & Layanan', 'Spaces & Services') + '</div>' +
            '<ul class="footer-links">' +
              '<li><a href="' + resolveUrl('pages/tentang-restoran.html') + '">' + tr('Tentang Restoran', 'Our Story') + '</a></li>' +
              '<li><a href="' + resolveUrl('pages/suasana-area.html') + '">' + tr('Suasana & Area', 'Spaces & Areas') + '</a></li>' +
              '<li><a href="' + resolveUrl('pages/fasilitas-restoran.html') + '">' + tr('Fasilitas Restoran', 'Facilities') + '</a></li>' +
              '<li><a href="' + resolveUrl('pages/galeri-kuliner.html') + '">' + tr('Galeri Kuliner', 'Gallery') + '</a></li>' +
              '<li><a href="' + resolveUrl('pages/catering-acara.html') + '">' + tr('Catering & Acara', 'Catering & Events') + '</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<div class="footer-heading">' + tr('Informasi', 'Information') + '</div>' +
            '<ul class="footer-links">' +
              '<li><a href="' + resolveUrl('pages/reservasi-meja.html') + '">' + tr('Reservasi Meja', 'Table Reservation') + '</a></li>' +
              '<li><a href="' + resolveUrl('pages/testimoni.html') + '">' + tr('Testimoni Tamu', 'Guest Reviews') + '</a></li>' +
              '<li><a href="' + resolveUrl('pages/faq-kebijakan.html') + '">' + tr('FAQ & Kebijakan', 'FAQ & Policies') + '</a></li>' +
              '<li><a href="' + resolveUrl('pages/lokasi-jam-buka.html') + '">' + tr('Lokasi & Jam Buka', 'Location & Hours') + '</a></li>' +
              '<li><a href="' + resolveUrl('pages/kontak-reservasi.html') + '">' + tr('Kontak & Reservasi', 'Contact') + '</a></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="footer-bottom">' +
          '<span>© 2026 ' + L.escapeHtml(DB.settings.brandName) + ' · ' + tr('Data contoh (DEMO)', 'Sample data (DEMO)') + '</span>' +
          '<div style="display:flex;flex-wrap:wrap;gap:20px;">' +
            '<a href="' + resolveUrl('sitemap.xml') + '">Sitemap XML</a>' +
            '<a href="' + resolveUrl('robots.txt') + '">Robots.txt</a>' +
            '<a href="' + resolveUrl('admin/login.html') + '" style="color:#DFBF84;">' + tr('Panel Admin / CMS', 'Admin CMS') + '</a>' +
          '</div>' +
        '</div>' +
        '</div></footer>';
    }

    // 5. Public Overlays & Floating Utilities
    renderOverlays();
  }

  function renderOverlays() {
    var mount = document.getElementById('site-overlays');
    if (!mount) {
      mount = document.createElement('div');
      mount.id = 'site-overlays';
      document.body.appendChild(mount);
    }
    var cartInfo = L.calculateCartTotal(state.cart);
    mount.innerHTML =
      '<div class="backdrop" id="ui-backdrop"></div>' +

      // Cart Drawer
      '<aside class="drawer" id="cart-drawer" aria-label="Keranjang pesanan">' +
        '<div class="drawer-header"><h3 style="font-size:1.45rem;">' + tr('Keranjang Pesanan', 'Order Bag') + '</h3>' +
        '<button type="button" class="icon-btn" id="cart-close-btn" aria-label="Tutup keranjang">' + iconClose() + '</button></div>' +
        '<div class="drawer-body" id="cart-drawer-body"></div>' +
        '<div class="drawer-footer" id="cart-drawer-footer"></div>' +
      '</aside>' +

      // Search Modal
      '<div class="modal-panel" id="search-modal" role="dialog" aria-modal="true" aria-label="Pencarian website">' +
        '<div style="padding:20px 24px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:12px;">' +
        iconSearch() +
        '<input type="search" id="global-search-input" class="input" style="border:0;box-shadow:none;padding:6px 0;" placeholder="' + tr('Cari hidangan, minuman, halaman, atau FAQ...', 'Search dishes, drinks, pages, or FAQ...') + '">' +
        '<button type="button" class="icon-btn" id="search-close-btn" aria-label="Tutup pencarian">' + iconClose() + '</button>' +
        '</div>' +
        '<div id="global-search-results" style="padding:16px 24px 24px;"></div>' +
      '</div>' +

      // Compare Modal
      '<div class="modal-panel" id="compare-modal" role="dialog" aria-modal="true" aria-label="Perbandingan hidangan" style="width:min(860px,calc(100vw - 32px));">' +
        '<div class="drawer-header"><h3 style="font-size:1.45rem;">' + tr('Perbandingan Hidangan', 'Dish Comparison') + '</h3>' +
        '<button type="button" class="icon-btn" id="compare-close-btn" aria-label="Tutup perbandingan">' + iconClose() + '</button></div>' +
        '<div id="compare-modal-body" style="padding:24px;overflow-x:auto;"></div>' +
      '</div>' +

      // Mobile Navigation Drawer
      '<div class="mobile-drawer" id="mobile-drawer" aria-label="Menu seluler">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:18px;border-bottom:1px solid var(--border);">' +
          '<span class="font-display" style="font-size:1.5rem;font-weight:600;">' + L.escapeHtml(DB.settings.brandName) + '</span>' +
          '<button type="button" class="icon-btn" id="mobile-menu-close" aria-label="Tutup menu">' + iconClose() + '</button>' +
        '</div>' +
        '<div style="display:flex;gap:10px;padding:16px 0;border-bottom:1px solid var(--border);">' +
          '<button type="button" class="btn btn-outline btn-sm" id="mobile-lang-btn">' + (state.lang === 'id' ? 'Bahasa: Indonesia' : 'Language: English') + '</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="mobile-theme-btn">' + (state.theme === 'dark' ? tr('Mode Terang', 'Light Mode') : tr('Mode Gelap', 'Dark Mode')) + '</button>' +
        '</div>' +
        '<nav style="display:flex;flex-direction:column;padding-top:12px;">' +
          mobileLink('index.html', tr('Beranda Restoran', 'Home')) +
          mobileLink('pages/tentang-restoran.html', tr('Tentang Restoran', 'Our Story')) +
          mobileLink('pages/menu-makanan.html', tr('Menu Makanan', 'Food Menu')) +
          mobileLink('pages/menu-minuman.html', tr('Menu Minuman', 'Drink Menu')) +
          mobileLink('pages/paket-promo.html', tr('Paket & Promo', 'Packages & Offers')) +
          mobileLink('pages/suasana-area.html', tr('Suasana & Area', 'Spaces & Dining')) +
          mobileLink('pages/fasilitas-restoran.html', tr('Fasilitas Restoran', 'Facilities')) +
          mobileLink('pages/reservasi-meja.html', tr('Reservasi Meja', 'Table Reservation')) +
          mobileLink('pages/catering-acara.html', tr('Catering & Acara', 'Catering & Events')) +
          mobileLink('pages/galeri-kuliner.html', tr('Galeri Kuliner', 'Gallery')) +
          mobileLink('pages/testimoni.html', tr('Testimoni', 'Reviews')) +
          mobileLink('pages/faq-kebijakan.html', tr('FAQ & Kebijakan', 'FAQ & Policies')) +
          mobileLink('pages/lokasi-jam-buka.html', tr('Lokasi & Jam Buka', 'Location & Hours')) +
          mobileLink('pages/kontak-reservasi.html', tr('Kontak & Reservasi', 'Contact')) +
          mobileLink('admin/login.html', tr('Panel Admin / CMS', 'Admin Panel / CMS')) +
        '</nav>' +
      '</div>' +

      // Comparison Tray
      '<div class="compare-tray" id="compare-tray">' +
        '<span class="text-sm" id="compare-tray-label">0/3</span>' +
        '<button type="button" class="btn btn-brass btn-sm" id="compare-open-btn">' + tr('Bandingkan', 'Compare') + '</button>' +
        '<button type="button" class="icon-btn" style="color:#F5F3EE;" id="compare-clear-btn" aria-label="Kosongkan perbandingan">' + iconClose() + '</button>' +
      '</div>' +

      // Floating WhatsApp Purpose Picker (Desktop)
      '<div class="floating-wa-wrap">' +
        '<div class="wa-menu" id="wa-menu">' +
          '<div class="font-mono text-xs text-muted" style="padding:4px 12px 6px;">' + tr('PILIH TUJUAN CHAT', 'SELECT TOPIC') + '</div>' +
          '<a target="_blank" rel="noopener" href="' + L.buildWhatsAppUrl(DB.settings.whatsapp, 'Halo Temu Rasa, saya ingin melakukan reservasi meja.') + '">' + tr('Reservasi Meja', 'Table Reservation') + '</a>' +
          '<a target="_blank" rel="noopener" href="' + L.buildWhatsAppUrl(DB.settings.whatsapp, 'Halo Temu Rasa, saya ingin menanyakan menu & alergi.') + '">' + tr('Tanya Menu & Alergi', 'Menu & Allergens') + '</a>' +
          '<a target="_blank" rel="noopener" href="' + L.buildWhatsAppUrl(DB.settings.whatsapp, 'Halo Temu Rasa, saya ingin meminta penawaran catering / acara privat.') + '">' + tr('Catering & Acara Privat', 'Catering & Private Event') + '</a>' +
        '</div>' +
        '<button type="button" class="wa-btn" id="wa-toggle-btn">' + iconWa() + '<span>WhatsApp</span></button>' +
      '</div>' +

      // Back to Top
      '<button type="button" class="back-to-top" id="back-to-top" aria-label="Kembali ke atas">' + iconUp() + '</button>' +

      // Mobile Sticky Bottom Action Bar (<= 58px height)
      '<nav class="mobile-bottom-bar" aria-label="Aksi cepat">' +
        '<a class="mobile-bar-item" target="_blank" rel="noopener" href="' + L.buildWhatsAppUrl(DB.settings.whatsapp, 'Halo Temu Rasa, saya ingin bertanya.') + '">' + iconWa() + '<span>WhatsApp</span></a>' +
        '<a class="mobile-bar-item" href="tel:' + DB.settings.phone.replace(/\s+/g, '') + '">' + iconPhone() + '<span>' + tr('Telepon', 'Call') + '</span></a>' +
        '<a class="mobile-bar-item" href="' + resolveUrl('pages/lokasi-jam-buka.html') + '">' + iconPin() + '<span>' + tr('Lokasi', 'Location') + '</span></a>' +
        '<button type="button" class="mobile-bar-item is-primary" id="mobile-cart-bar-btn">' + iconBag() + '<span id="mobile-cart-label">' + tr('Pesan', 'Bag') + ' (' + cartInfo.count + ')</span></button>' +
      '</nav>';

    document.body.classList.add('has-mobile-bar');

    document.getElementById('ui-backdrop').onclick = closeAllOverlays;
    document.getElementById('cart-close-btn').onclick = closeAllOverlays;
    document.getElementById('search-close-btn').onclick = closeAllOverlays;
    document.getElementById('compare-close-btn').onclick = closeAllOverlays;
    document.getElementById('mobile-menu-close').onclick = closeAllOverlays;
    document.getElementById('mobile-lang-btn').onclick = function () { toggleLang(); closeAllOverlays(); };
    document.getElementById('mobile-theme-btn').onclick = toggleTheme;
    document.getElementById('mobile-cart-bar-btn').onclick = openCartDrawer;
    document.getElementById('wa-toggle-btn').onclick = function () {
      document.getElementById('wa-menu').classList.toggle('is-open');
    };
    document.getElementById('back-to-top').onclick = function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    document.getElementById('global-search-input').oninput = function (e) {
      renderSearchResults(e.target.value);
    };
    document.getElementById('compare-open-btn').onclick = openCompareModal;
    document.getElementById('compare-clear-btn').onclick = function () {
      state.compare = [];
      localStorage.setItem(PREF_COMPARE, '[]');
      updateCompareTray();
    };
    updateCompareTray();
  }

  function mobileLink(href, label) {
    return '<a href="' + resolveUrl(href) + '" style="padding:14px 4px;border-bottom:1px solid var(--border);font-size:15px;font-weight:500;">' + label + '</a>';
  }

  function closeAllOverlays() {
    ['ui-backdrop', 'cart-drawer', 'search-modal', 'compare-modal', 'mobile-drawer'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.classList.remove('is-open');
    });
  }

  function openCartDrawer() {
    closeAllOverlays();
    renderCartContents();
    document.getElementById('ui-backdrop').classList.add('is-open');
    document.getElementById('cart-drawer').classList.add('is-open');
  }

  function openSearchModal() {
    closeAllOverlays();
    renderSearchResults('');
    document.getElementById('ui-backdrop').classList.add('is-open');
    document.getElementById('search-modal').classList.add('is-open');
    setTimeout(function () {
      var inp = document.getElementById('global-search-input');
      if (inp) inp.focus();
    }, 100);
  }

  function openMobileDrawer() {
    closeAllOverlays();
    document.getElementById('ui-backdrop').classList.add('is-open');
    document.getElementById('mobile-drawer').classList.add('is-open');
  }

  function toggleLang() {
    state.lang = state.lang === 'id' ? 'en' : 'id';
    localStorage.setItem(PREF_LANG, state.lang);
    document.documentElement.lang = state.lang;
    renderChrome();
    initPage();
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(PREF_THEME, state.theme);
    applyTheme();
  }

  /* ---------- Cart Logic ---------- */
  function addToCart(menuId, qty, note) {
    var item = DB.menus.find(function (m) { return m.id === menuId && !m.deleted; });
    if (!item) return;
    if (!item.available) {
      toast(tr('Maaf, hidangan ini sedang habis.', 'Sorry, this dish is currently sold out.'), true);
      return;
    }
    var existing = state.cart.find(function (c) { return c.id === menuId; });
    if (existing) {
      existing.qty += qty || 1;
      if (note) existing.note = note;
    } else {
      state.cart.push({
        id: item.id,
        name: tr(item.nameId, item.nameEn),
        price: item.price,
        image: item.image,
        qty: qty || 1,
        note: note || '',
      });
    }
    localStorage.setItem(PREF_CART, JSON.stringify(state.cart));
    updateCartBadges();
    toast(tr(item.nameId + ' ditambahkan ke keranjang.', item.nameEn + ' added to bag.'));
  }

  function updateCartBadges() {
    var info = L.calculateCartTotal(state.cart);
    var h = document.getElementById('header-cart-count');
    var m = document.getElementById('mobile-cart-label');
    if (h) h.textContent = info.count;
    if (m) m.textContent = tr('Pesan', 'Bag') + ' (' + info.count + ')';
  }

  function renderCartContents() {
    var body = document.getElementById('cart-drawer-body');
    var foot = document.getElementById('cart-drawer-footer');
    if (!body || !foot) return;
    if (state.cart.length === 0) {
      body.innerHTML = '<div style="padding:48px 12px;text-align:center;">' +
        '<p class="font-display" style="font-size:1.4rem;">' + tr('Keranjang masih kosong', 'Your bag is empty') + '</p>' +
        '<p class="text-sm text-muted mt-2">' + tr('Pilih hidangan atau kopi pilihan Anda dari daftar menu.', 'Select signature dishes or coffee from our menu.') + '</p>' +
        '<a href="' + resolveUrl('pages/menu-makanan.html') + '" class="btn btn-primary btn-sm mt-4">' + tr('Jelajahi Menu', 'Browse Menu') + '</a></div>';
      foot.innerHTML = '';
      return;
    }
    var totals = L.calculateCartTotal(state.cart);
    body.innerHTML = state.cart.map(function (c, idx) {
      return '<div style="display:flex;gap:14px;padding:14px 0;border-bottom:1px solid var(--border);align-items:center;">' +
        '<img src="' + resolveUrl(c.image) + '" alt="' + L.escapeHtml(c.name) + '" style="width:64px;height:52px;object-fit:cover;flex-shrink:0;" referrerpolicy="no-referrer">' +
        '<div style="flex:1;min-width:0;">' +
          '<div style="font-size:13.5px;font-weight:600;">' + L.escapeHtml(c.name) + '</div>' +
          '<div class="font-mono text-xs text-muted tabular-nums">' + L.formatRupiah(c.price) + '</div>' +
          (c.note ? '<div class="text-xs text-muted mt-1">' + L.escapeHtml(c.note) + '</div>' : '') +
          '<div style="display:flex;align-items:center;gap:8px;margin-top:8px;">' +
            '<button type="button" class="btn btn-outline btn-sm" style="padding:2px 10px;min-height:28px;" data-cart-dec="' + idx + '">-</button>' +
            '<span class="font-mono text-sm tabular-nums">' + c.qty + '</span>' +
            '<button type="button" class="btn btn-outline btn-sm" style="padding:2px 10px;min-height:28px;" data-cart-inc="' + idx + '">+</button>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="icon-btn" data-cart-rm="' + idx + '" aria-label="Hapus item">' + iconClose() + '</button>' +
      '</div>';
    }).join('');

    foot.innerHTML =
      '<div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px;font-size:13.5px;">' +
        '<div class="flex justify-between"><span>Subtotal</span><span class="font-mono tabular-nums">' + L.formatRupiah(totals.subtotal) + '</span></div>' +
        '<div class="flex justify-between text-muted"><span>' + tr('Layanan (5%)', 'Service (5%)') + '</span><span class="font-mono tabular-nums">' + L.formatRupiah(totals.service) + '</span></div>' +
        '<div class="flex justify-between" style="font-weight:700;padding-top:8px;border-top:1px solid var(--border);"><span>Total</span><span class="font-mono tabular-nums">' + L.formatRupiah(totals.total) + '</span></div>' +
      '</div>' +
      '<div class="field mb-2"><label for="cart-name">' + tr('Nama Pemesan', 'Your Name') + '</label><input id="cart-name" class="input" placeholder="' + tr('Contoh: Budi Santoso', 'Example: Nadia') + '"></div>' +
      '<div class="field mb-3"><label for="cart-mode">' + tr('Nomor Meja / Ambil Sendiri', 'Table No. / Takeaway') + '</label><input id="cart-mode" class="input" value="' + L.escapeHtml(state.tableCode ? 'Meja ' + state.tableCode : 'Ambil Sendiri') + '"></div>' +
      '<button type="button" class="btn btn-primary w-full" id="cart-checkout-btn">' + iconWa() + '<span>' + tr('Kirim Pesanan ke WhatsApp', 'Send Order via WhatsApp') + '</span></button>' +
      '<p class="text-xs text-muted mt-2 text-center">' + tr('Pembayaran dikonfirmasi manual oleh tim kami.', 'Payment is confirmed manually by our team.') + '</p>';

    body.querySelectorAll('[data-cart-inc]').forEach(function (b) {
      b.onclick = function () { state.cart[+b.dataset.cartInc].qty++; persistCart(); };
    });
    body.querySelectorAll('[data-cart-dec]').forEach(function (b) {
      b.onclick = function () {
        var i = +b.dataset.cartDec;
        state.cart[i].qty--;
        if (state.cart[i].qty <= 0) state.cart.splice(i, 1);
        persistCart();
      };
    });
    body.querySelectorAll('[data-cart-rm]').forEach(function (b) {
      b.onclick = function () { state.cart.splice(+b.dataset.cartRm, 1); persistCart(); };
    });
    document.getElementById('cart-checkout-btn').onclick = function () {
      var name = (document.getElementById('cart-name').value || '').trim();
      var mode = (document.getElementById('cart-mode').value || 'Ambil Sendiri').trim();
      if (!name) {
        toast(tr('Mohon isi nama pemesan terlebih dahulu.', 'Please enter your name first.'), true);
        return;
      }
      var code = L.generateCode('ORD');
      var orderRec = {
        id: 'o_' + Date.now(),
        code: code,
        customer: name,
        phone: '-',
        mode: mode,
        items: state.cart.map(function (i) { return { name: i.name, qty: i.qty, price: i.price }; }),
        total: totals.total,
        status: 'Menunggu Konfirmasi',
        note: 'Dikirim via keranjang website.',
        createdAt: new Date().toISOString().slice(0, 10),
      };
      DB.orders.unshift(orderRec);
      DB.logs.unshift({ time: new Date().toISOString().slice(0, 16).replace('T', ' '), action: 'Pesanan baru ' + code + ' (' + name + ').', actor: 'Website' });
      saveDb(DB);

      var lines = [
        'Halo Temu Rasa, saya ingin memesan:',
        'Kode: ' + code,
        'Nama: ' + name,
        'Mode: ' + mode,
        '',
      ];
      state.cart.forEach(function (i) {
        lines.push('• ' + i.name + ' x' + i.qty + ' (' + L.formatRupiah(i.price * i.qty) + ')');
      });
      lines.push('', 'Total (termasuk layanan 5%): ' + L.formatRupiah(totals.total));
      var url = L.buildWhatsAppUrl(DB.settings.whatsapp, lines.join('\n'));
      state.cart = [];
      persistCart();
      closeAllOverlays();
      toast(tr('Pesanan ' + code + ' tersimpan! Membuka WhatsApp...', 'Order ' + code + ' saved! Opening WhatsApp...'));
      foot.innerHTML = '';
      var linkAnchor = document.createElement('a');
      linkAnchor.href = url;
      linkAnchor.target = '_blank';
      linkAnchor.rel = 'noopener';
      linkAnchor.click();
    };
  }

  function persistCart() {
    localStorage.setItem(PREF_CART, JSON.stringify(state.cart));
    updateCartBadges();
    renderCartContents();
  }

  /* ---------- Compare (Max 3 Dishes) ---------- */
  function toggleCompare(menuId) {
    var idx = state.compare.indexOf(menuId);
    if (idx !== -1) {
      state.compare.splice(idx, 1);
    } else {
      if (state.compare.length >= 3) {
        toast(tr('Maksimal 3 hidangan dapat dibandingkan sekaligus.', 'Compare up to 3 dishes at once.'), true);
        return;
      }
      state.compare.push(menuId);
    }
    localStorage.setItem(PREF_COMPARE, JSON.stringify(state.compare));
    updateCompareTray();
  }

  function updateCompareTray() {
    var tray = document.getElementById('compare-tray');
    var label = document.getElementById('compare-tray-label');
    if (!tray || !label) return;
    if (state.compare.length === 0) {
      tray.classList.remove('is-open');
    } else {
      tray.classList.add('is-open');
      label.textContent = state.compare.length + '/3 ' + tr('dipilih', 'selected');
    }
  }

  function openCompareModal() {
    var items = state.compare.map(function (id) {
      return DB.menus.find(function (m) { return m.id === id; });
    }).filter(Boolean);
    if (items.length === 0) return;
    var body = document.getElementById('compare-modal-body');
    body.innerHTML =
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>Atribut</th>' +
      items.map(function (m) { return '<th>' + L.escapeHtml(tr(m.nameId, m.nameEn)) + '</th>'; }).join('') +
      '</tr></thead><tbody>' +
      '<tr><td>Harga</td>' + items.map(function (m) { return '<td class="font-mono tabular-nums">' + L.formatRupiah(m.price) + '</td>'; }).join('') + '</tr>' +
      '<tr><td>Kategori</td>' + items.map(function (m) { return '<td>' + L.escapeHtml(m.category) + '</td>'; }).join('') + '</tr>' +
      '<tr><td>Porsi</td>' + items.map(function (m) { return '<td>' + L.escapeHtml(m.portion || '-') + '</td>'; }).join('') + '</tr>' +
      '<tr><td>Kepedasan</td>' + items.map(function (m) { return '<td>' + (m.spicy ? 'Level ' + m.spicy + '/3' : tr('Tidak pedas', 'Non-spicy')) + '</td>'; }).join('') + '</tr>' +
      '<tr><td>Vegetarian</td>' + items.map(function (m) { return '<td>' + (m.vegetarian ? tr('Ya', 'Yes') : tr('Tidak', 'No')) + '</td>'; }).join('') + '</tr>' +
      '<tr><td>Alergen</td>' + items.map(function (m) { return '<td>' + L.escapeHtml(m.allergens || '-') + '</td>'; }).join('') + '</tr>' +
      '</tbody></table></div>';
    document.getElementById('ui-backdrop').classList.add('is-open');
    document.getElementById('compare-modal').classList.add('is-open');
  }

  /* ---------- Search Modal ---------- */
  function renderSearchResults(query) {
    var box = document.getElementById('global-search-results');
    if (!box) return;
    var q = String(query || '').trim().toLowerCase();
    var matchedMenus = DB.menus.filter(function (m) {
      return !m.deleted && (!q || (m.nameId + ' ' + m.nameEn + ' ' + m.descId + ' ' + m.category).toLowerCase().indexOf(q) !== -1);
    }).slice(0, 6);
    var matchedPages = DB.seoPages.filter(function (p) {
      return !q || (p.label + ' ' + p.title).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 5);

    box.innerHTML =
      '<div class="font-mono text-xs text-muted mb-2">' + tr('HIDANGAN & MINUMAN', 'DISHES & DRINKS') + '</div>' +
      (matchedMenus.length
        ? matchedMenus.map(function (m) {
            return '<a href="' + resolveUrl('pages/detail-menu.html?item=' + encodeURIComponent(m.slug)) + '" style="display:flex;justify-content:space-between;align-items:center;padding:10px 8px;border-bottom:1px solid var(--border);gap:12px;">' +
              '<span><strong>' + L.escapeHtml(tr(m.nameId, m.nameEn)) + '</strong> · <span class="text-xs text-muted">' + L.escapeHtml(m.category) + '</span></span>' +
              '<span class="font-mono text-xs tabular-nums">' + L.formatRupiah(m.price) + '</span></a>';
          }).join('')
        : '<p class="text-sm text-muted mb-3">' + tr('Tidak ada menu cocok.', 'No matching dishes.') + '</p>') +
      '<div class="font-mono text-xs text-muted mt-4 mb-2">' + tr('HALAMAN', 'PAGES') + '</div>' +
      matchedPages.map(function (p) {
        var href = p.path === '/' ? 'index.html' : p.path;
        return '<a href="' + resolveUrl(href) + '" style="display:block;padding:8px;border-bottom:1px solid var(--border);font-size:13.5px;">' + L.escapeHtml(p.label) + '</a>';
      }).join('');
  }

  /* ---------- Page-Specific Interactive Initializers ---------- */
  function initPage() {
    // Live Open/Closed inline badges
    document.querySelectorAll('[data-live-status]').forEach(function (el) {
      var s = L.isRestaurantOpen(DB.settings.hours);
      el.textContent = tr(s.labelId, s.labelEn) + ' (' + s.range + ' WIB)';
    });

    if (PAGE === 'home') initHome();
    if (PAGE === 'menu-makanan') initMenuCatalog('food');
    if (PAGE === 'menu-minuman') initMenuCatalog('drink');
    if (PAGE === 'detail-menu') initDetailMenu();
    if (PAGE === 'paket-promo') initPromos();
    if (PAGE === 'suasana') initAreas();
    if (PAGE === 'galeri') initGallery();
    if (PAGE === 'reservasi') initReservation();
    if (PAGE === 'catering') initCatering();
    if (PAGE === 'testimoni') initTestimonials();
    if (PAGE === 'faq') initFaq();
    if (PAGE === 'lokasi') initLocation();
    if (PAGE === 'kontak') initContact();

    initScrollEffects();
  }

  function initHome() {
    var bookEl = document.getElementById('home-signature-book');
    if (bookEl) {
      var sigs = DB.menus.filter(function (m) { return !m.deleted && m.popular; }).slice(0, 5);
      bookEl.innerHTML = sigs.map(function (m) {
        return '<article class="menu-row">' +
          '<span class="menu-no">' + L.escapeHtml(m.no) + '</span>' +
          '<div>' +
            '<div class="menu-head-line">' +
              '<a href="pages/detail-menu.html?item=' + encodeURIComponent(m.slug) + '" class="font-display" style="font-size:1.55rem;font-weight:500;">' + L.escapeHtml(tr(m.nameId, m.nameEn)) + '</a>' +
              '<span class="menu-leader" aria-hidden="true"></span>' +
              '<span class="menu-price">' + L.formatRupiah(m.price) + '</span>' +
            '</div>' +
            '<p class="text-sm text-secondary mt-1" style="max-width:60ch;">' + L.escapeHtml(tr(m.descId, m.descEn)) + '</p>' +
            '<div class="meta-line mt-2">' +
              '<span>' + L.escapeHtml(m.category) + '</span><span class="meta-sep">·</span>' +
              '<span>' + (m.available ? tr('Tersedia', 'Available') : tr('Sedang habis', 'Sold out')) + '</span>' +
              (m.vegetarian ? '<span class="meta-sep">·</span><span>Vegetarian</span>' : '') +
              '<span class="meta-sep">·</span>' +
              '<button type="button" style="background:none;border:0;padding:0;color:var(--brass);font-weight:600;font-size:12.5px;" data-add-cart="' + m.id + '">' + tr('+ Pesan', '+ Add') + '</button>' +
            '</div>' +
          '</div>' +
        '</article>';
      }).join('');
      bindCartButtons(bookEl);
    }

    var quoteEl = document.getElementById('home-testimonial-quote');
    if (quoteEl) {
      var approved = DB.testimonials.filter(function (t) { return t.approved; });
      if (approved.length) {
        var idx = 0;
        function showQuote() {
          var t = approved[idx];
          quoteEl.innerHTML =
            '<blockquote class="quote-editorial">“' + L.escapeHtml(tr(t.textId, t.textEn)) + '”</blockquote>' +
            '<div class="meta-line mt-4" style="justify-content:center;">' +
              '<strong style="color:var(--ink);">' + L.escapeHtml(t.name) + '</strong>' +
              '<span class="meta-sep">·</span><span>' + L.escapeHtml(t.role || '') + '</span>' +
            '</div>';
        }
        showQuote();
        var prev = document.getElementById('quote-prev');
        var next = document.getElementById('quote-next');
        if (prev) prev.onclick = function () { idx = (idx - 1 + approved.length) % approved.length; showQuote(); };
        if (next) next.onclick = function () { idx = (idx + 1) % approved.length; showQuote(); };
      }
    }
  }

  function initMenuCatalog(type) {
    var grid = document.getElementById('menu-grid');
    var tabsEl = document.getElementById('menu-category-tabs');
    if (!grid) return;

    var allItems = DB.menus.filter(function (m) { return !m.deleted && m.type === type; });
    var cats = [tr('Semua', 'All')];
    allItems.forEach(function (m) { if (cats.indexOf(m.category) === -1) cats.push(m.category); });

    var activeCat = cats[0];
    var onlyVeg = false;
    var onlySpicy = false;
    var onlyFav = false;
    var sortBy = 'no';

    if (tabsEl) {
      tabsEl.innerHTML = cats.map(function (c) {
        return '<button type="button" class="filter-tab' + (c === activeCat ? ' is-active' : '') + '" data-cat="' + L.escapeHtml(c) + '">' + L.escapeHtml(c) + '</button>';
      }).join('');
      tabsEl.querySelectorAll('[data-cat]').forEach(function (btn) {
        btn.onclick = function () {
          activeCat = btn.dataset.cat;
          tabsEl.querySelectorAll('.filter-tab').forEach(function (b) { b.classList.remove('is-active'); });
          btn.classList.add('is-active');
          renderGrid(true);
        };
      });
    }

    var vegBtn = document.getElementById('filter-veg');
    var spicyBtn = document.getElementById('filter-spicy');
    var favBtn = document.getElementById('filter-fav');
    var sortEl = document.getElementById('menu-sort');
    if (vegBtn) vegBtn.onclick = function () { onlyVeg = !onlyVeg; vegBtn.classList.toggle('is-active', onlyVeg); renderGrid(false); };
    if (spicyBtn) spicyBtn.onclick = function () { onlySpicy = !onlySpicy; spicyBtn.classList.toggle('is-active', onlySpicy); renderGrid(false); };
    if (favBtn) favBtn.onclick = function () { onlyFav = !onlyFav; favBtn.classList.toggle('is-active', onlyFav); renderGrid(false); };
    if (sortEl) sortEl.onchange = function () { sortBy = sortEl.value; renderGrid(false); };

    function renderGrid(flip) {
      var list = allItems.filter(function (m) {
        if (activeCat !== cats[0] && m.category !== activeCat) return false;
        if (onlyVeg && !m.vegetarian) return false;
        if (onlySpicy && !(m.spicy > 0)) return false;
        if (onlyFav && state.favs.indexOf(m.id) === -1) return false;
        return true;
      });
      if (sortBy === 'low') list.sort(function (a, b) { return a.price - b.price; });
      if (sortBy === 'high') list.sort(function (a, b) { return b.price - a.price; });
      if (sortBy === 'popular') list.sort(function (a, b) { return (b.popular ? 1 : 0) - (a.popular ? 1 : 0); });

      if (flip) {
        grid.classList.remove('page-flip');
        void grid.offsetWidth;
        grid.classList.add('page-flip');
      }

      if (!list.length) {
        grid.innerHTML = '<div style="grid-column:1/-1;padding:48px 24px;text-align:center;border:1px solid var(--border);background:var(--surface);">' +
          '<p class="font-display" style="font-size:1.5rem;">' + tr('Tidak ada menu dengan filter tersebut', 'No dishes match your filters') + '</p>' +
          '<p class="text-sm text-muted mt-2">' + tr('Silakan pilih kategori lain atau reset filter.', 'Please select another category or clear filters.') + '</p></div>';
        return;
      }

      grid.innerHTML = list.map(function (m) {
        var isFav = state.favs.indexOf(m.id) !== -1;
        return '<article class="dish-card">' +
          '<a href="detail-menu.html?item=' + encodeURIComponent(m.slug) + '" class="plate-frame plate-ratio-card">' +
            '<img src="' + resolveUrl(m.image) + '" alt="' + L.escapeHtml(m.alt || m.nameId) + '" loading="lazy" referrerpolicy="no-referrer">' +
          '</a>' +
          '<div class="dish-card-body">' +
            '<div class="meta-line">' +
              '<span class="font-mono text-brass">' + L.escapeHtml(m.no) + '</span><span class="meta-sep">·</span>' +
              '<span>' + L.escapeHtml(m.category) + '</span>' +
              (m.vegetarian ? '<span class="meta-sep">·</span><span>Vegetarian</span>' : '') +
              (m.spicy > 0 ? '<span class="meta-sep">·</span><span>Pedas ' + m.spicy + '/3</span>' : '') +
            '</div>' +
            '<h3 style="font-size:1.5rem;"><a href="detail-menu.html?item=' + encodeURIComponent(m.slug) + '">' + L.escapeHtml(tr(m.nameId, m.nameEn)) + '</a></h3>' +
            '<p class="text-sm text-secondary">' + L.escapeHtml(tr(m.descId, m.descEn)) + '</p>' +
            '<div class="dish-card-footer">' +
              '<div>' +
                '<div class="font-mono tabular-nums" style="font-weight:600;">' + L.formatRupiah(m.price) + '</div>' +
                '<div class="text-xs text-muted">' + (m.available ? tr('Tersedia', 'Available') : tr('Sedang habis', 'Sold out')) + '</div>' +
              '</div>' +
              '<div class="flex items-center gap-2">' +
                '<button type="button" class="filter-toggle' + (isFav ? ' is-active' : '') + '" style="padding:4px 10px;min-height:34px;" data-fav="' + m.id + '" aria-label="Simpan favorit">' + (isFav ? '★' : '☆') + '</button>' +
                '<button type="button" class="filter-toggle" style="padding:4px 10px;min-height:34px;" data-cmp="' + m.id + '">' + tr('Banding', 'Compare') + '</button>' +
                '<button type="button" class="btn btn-primary btn-sm" data-add-cart="' + m.id + '"' + (!m.available ? ' disabled style="opacity:0.45;cursor:not-allowed;"' : '') + '>' + tr('Pesan', 'Add') + '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</article>';
      }).join('');

      bindCartButtons(grid);
      grid.querySelectorAll('[data-fav]').forEach(function (b) {
        b.onclick = function () {
          var id = b.dataset.fav;
          var ix = state.favs.indexOf(id);
          if (ix === -1) state.favs.push(id); else state.favs.splice(ix, 1);
          localStorage.setItem(PREF_FAV, JSON.stringify(state.favs));
          renderGrid(false);
        };
      });
      grid.querySelectorAll('[data-cmp]').forEach(function (b) {
        b.onclick = function () { toggleCompare(b.dataset.cmp); };
      });
    }

    renderGrid(false);
  }

  function bindCartButtons(root) {
    root.querySelectorAll('[data-add-cart]').forEach(function (btn) {
      btn.onclick = function () { addToCart(btn.dataset.addCart, 1, ''); };
    });
  }

  function initDetailMenu() {
    var mount = document.getElementById('detail-mount');
    if (!mount) return;
    var slug = '';
    try { slug = new URLSearchParams(window.location.search).get('item') || ''; } catch (e) {}
    var item = DB.menus.find(function (m) { return !m.deleted && m.slug === slug; }) ||
               DB.menus.find(function (m) { return !m.deleted; });
    if (!item) return;

    var related = DB.menus.filter(function (m) { return !m.deleted && m.id !== item.id; }).slice(0, 3);
    mount.innerHTML =
      '<div class="split-editorial">' +
        '<div class="plate-frame plate-ratio-card" style="height:100%;min-height:380px;">' +
          '<img src="' + resolveUrl(item.image) + '" alt="' + L.escapeHtml(item.alt || item.nameId) + '" referrerpolicy="no-referrer">' +
        '</div>' +
        '<div style="display:flex;flex-direction:column;justify-content:center;gap:18px;">' +
          '<span class="kicker">' + L.escapeHtml(item.no + ' · ' + item.category) + '</span>' +
          '<h1>' + L.escapeHtml(tr(item.nameId, item.nameEn)) + '</h1>' +
          '<div class="font-mono tabular-nums" style="font-size:1.5rem;font-weight:600;color:var(--brass);">' + L.formatRupiah(item.price) + '</div>' +
          '<p class="lead">' + L.escapeHtml(tr(item.descId, item.descEn)) + '</p>' +
          '<div style="border-top:1px solid var(--border);border-bottom:1px solid var(--border);padding:18px 0;display:grid;grid-template-columns:1fr 1fr;gap:14px;font-size:13.5px;">' +
            '<div><div class="text-xs text-muted">' + tr('Porsi', 'Portion') + '</div><strong>' + L.escapeHtml(item.portion || '-') + '</strong></div>' +
            '<div><div class="text-xs text-muted">' + tr('Status', 'Status') + '</div><strong>' + (item.available ? tr('Tersedia hari ini', 'Available today') : tr('Sedang habis', 'Sold out')) + '</strong></div>' +
            '<div><div class="text-xs text-muted">' + tr('Tingkat Kepedasan', 'Spice Level') + '</div><strong>' + (item.spicy ? 'Level ' + item.spicy + ' / 3' : tr('Tidak pedas', 'Non-spicy')) + '</strong></div>' +
            '<div><div class="text-xs text-muted">' + tr('Alergen', 'Allergens') + '</div><strong>' + L.escapeHtml(item.allergens || '-') + '</strong></div>' +
          '</div>' +
          '<div><div class="text-xs text-muted mb-2">' + tr('Komposisi Utama', 'Key Ingredients') + '</div><p class="text-sm text-secondary">' + L.escapeHtml(item.ingredients || '-') + '</p></div>' +
          (item.addons && item.addons.length ? '<div><label for="detail-addon" class="text-xs text-muted">' + tr('Pilihan Tambahan (Opsional)', 'Optional Add-on') + '</label><select id="detail-addon" class="select mt-1"><option value="">' + tr('Tanpa tambahan', 'No add-on') + '</option>' + item.addons.map(function (a) { return '<option value="' + L.escapeHtml(a) + '">' + L.escapeHtml(a) + '</option>'; }).join('') + '</select></div>' : '') +
          '<div class="flex flex-wrap gap-3 mt-2">' +
            '<button type="button" class="btn btn-primary" id="detail-add-btn"' + (!item.available ? ' disabled style="opacity:0.45;"' : '') + '>' + tr('Tambahkan ke Keranjang', 'Add to Order Bag') + '</button>' +
            '<a href="reservasi-meja.html" class="btn btn-outline">' + tr('Reservasi Meja', 'Reserve a Table') + '</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="section-tight mt-6 hairline-t">' +
        '<h2 style="font-size:2rem;margin-bottom:28px;">' + tr('Rekomendasi Pasangan Hidangan', 'Recommended Pairings') + '</h2>' +
        '<div class="grid-3">' + related.map(function (r) {
          return '<article class="dish-card"><a href="detail-menu.html?item=' + encodeURIComponent(r.slug) + '" class="plate-frame plate-ratio-card"><img src="' + resolveUrl(r.image) + '" alt="' + L.escapeHtml(r.nameId) + '" loading="lazy" referrerpolicy="no-referrer"></a>' +
            '<div class="dish-card-body"><span class="font-mono text-xs text-brass">' + L.escapeHtml(r.no) + '</span>' +
            '<h3 style="font-size:1.35rem;"><a href="detail-menu.html?item=' + encodeURIComponent(r.slug) + '">' + L.escapeHtml(tr(r.nameId, r.nameEn)) + '</a></h3>' +
            '<div class="font-mono text-sm tabular-nums mt-auto">' + L.formatRupiah(r.price) + '</div></div></article>';
        }).join('') + '</div>' +
      '</div>';

    var btn = document.getElementById('detail-add-btn');
    if (btn) btn.onclick = function () {
      var addonEl = document.getElementById('detail-addon');
      addToCart(item.id, 1, addonEl ? addonEl.value : '');
    };
  }

  function initPromos() {
    var mount = document.getElementById('promo-list');
    if (!mount) return;
    mount.innerHTML = DB.promos.filter(function (p) { return p.active; }).map(function (p, i) {
      return '<article class="bento-card">' +
        '<div><span class="font-mono text-xs text-brass">0' + (i + 1) + ' · ' + L.escapeHtml(p.period) + '</span>' +
        '<h3 class="mt-2" style="font-size:1.8rem;">' + L.escapeHtml(tr(p.titleId, p.titleEn)) + '</h3>' +
        '<p class="text-sm text-secondary mt-2">' + L.escapeHtml(tr(p.summaryId, p.summaryEn)) + '</p>' +
        '<p class="text-xs text-muted mt-3">' + tr('Ketentuan: ', 'Terms: ') + L.escapeHtml(p.terms) + '</p></div>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;padding-top:16px;border-top:1px solid var(--border);">' +
          '<span class="font-mono tabular-nums" style="font-size:1.25rem;font-weight:600;">' + L.formatRupiah(p.price) + '</span>' +
          '<a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="' + L.buildWhatsAppUrl(DB.settings.whatsapp, 'Halo Temu Rasa, saya tertarik dengan paket: ' + p.titleId) + '">' + tr('Tanya Paket', 'Inquire') + '</a>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function initAreas() {
    var mount = document.getElementById('area-list');
    if (!mount) return;
    mount.innerHTML = DB.areas.map(function (a, i) {
      return '<article class="split-editorial ' + (i % 2 === 1 ? 'reverse' : '') + '" style="padding:36px 0;border-bottom:1px solid var(--border);">' +
        '<div class="plate-frame plate-ratio-card" style="' + (i % 2 === 1 ? 'order:2;' : '') + '"><img src="' + resolveUrl(a.image) + '" alt="' + L.escapeHtml(a.nameId) + '" loading="lazy" referrerpolicy="no-referrer"></div>' +
        '<div style="display:flex;flex-direction:column;justify-content:center;gap:14px;">' +
          '<span class="kicker">0' + (i + 1) + ' · ' + L.escapeHtml(a.capacity) + '</span>' +
          '<h2>' + L.escapeHtml(tr(a.nameId, a.nameEn)) + '</h2>' +
          '<p class="lead">' + L.escapeHtml(tr(a.vibeId, a.vibeEn)) + '</p>' +
          '<div class="meta-line"><span>' + L.escapeHtml(a.minSpend) + '</span></div>' +
          '<div class="mt-2"><a href="reservasi-meja.html?area=' + encodeURIComponent(a.id) + '" class="btn btn-outline">' + tr('Reservasi Area Ini', 'Reserve This Area') + '</a></div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  function initGallery() {
    var grid = document.getElementById('gallery-grid');
    var filterBar = document.getElementById('gallery-filters');
    var videoMount = document.getElementById('video-list');
    if (grid && filterBar) {
      var cats = ['Semua', 'Makanan', 'Minuman', 'Suasana', 'Acara'];
      var current = 'Semua';
      filterBar.innerHTML = cats.map(function (c) {
        return '<button type="button" class="filter-tab' + (c === current ? ' is-active' : '') + '" data-gcat="' + c + '">' + c + '</button>';
      }).join('');
      filterBar.querySelectorAll('[data-gcat]').forEach(function (b) {
        b.onclick = function () {
          current = b.dataset.gcat;
          filterBar.querySelectorAll('.filter-tab').forEach(function (x) { x.classList.remove('is-active'); });
          b.classList.add('is-active');
          renderGallery();
        };
      });

      function renderGallery() {
        var list = DB.gallery.filter(function (g) { return current === 'Semua' || g.category === current; });
        grid.innerHTML = list.map(function (g, idx) {
          return '<button type="button" style="padding:0;border:1px solid var(--border);background:var(--surface);text-align:left;overflow:hidden;" data-lb="' + idx + '">' +
            '<div class="plate-frame plate-ratio-card"><img src="' + resolveUrl(g.image) + '" alt="' + L.escapeHtml(g.alt) + '" loading="lazy" referrerpolicy="no-referrer"></div>' +
            '<div style="padding:14px 16px;"><div class="font-mono text-xs text-brass">' + L.escapeHtml(g.category) + '</div><div style="font-size:14px;font-weight:500;margin-top:4px;">' + L.escapeHtml(g.title) + '</div></div>' +
          '</button>';
        }).join('');
        grid.querySelectorAll('[data-lb]').forEach(function (btn) {
          btn.onclick = function () { openLightbox(list, +btn.dataset.lb); };
        });
      }
      renderGallery();
    }

    if (videoMount) {
      videoMount.innerHTML = DB.videos.slice(0, 3).map(function (v) {
        return '<div class="bento-card">' +
          '<div class="font-mono text-xs text-brass">Video</div>' +
          '<h3 style="font-size:1.45rem;">' + L.escapeHtml(v.title) + '</h3>' +
          '<p class="text-sm text-secondary">' + L.escapeHtml(v.note) + '</p>' +
          '<button type="button" class="btn btn-outline btn-sm" data-play-video="' + L.escapeHtml(v.embedUrl) + '" data-play-title="' + L.escapeHtml(v.title) + '">' + tr('Putar Video Embed', 'Load Video Embed') + '</button>' +
          '<div class="video-slot"></div>' +
        '</div>';
      }).join('');
      videoMount.querySelectorAll('[data-play-video]').forEach(function (btn) {
        btn.onclick = function () {
          var slot = btn.parentNode.querySelector('.video-slot');
          slot.innerHTML = '<div style="position:relative;aspect-ratio:16/9;margin-top:12px;border:1px solid var(--border);"><iframe src="' + L.escapeHtml(btn.dataset.playVideo) + '" title="' + L.escapeHtml(btn.dataset.playTitle) + '" style="width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>';
          btn.style.display = 'none';
        };
      });
    }
  }

  function openLightbox(items, startIdx) {
    var lb = document.getElementById('gallery-lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'gallery-lightbox';
      lb.className = 'lightbox';
      lb.innerHTML =
        '<button type="button" id="lb-close" class="icon-btn" style="position:absolute;top:20px;right:24px;color:#fff;border-color:rgba(255,255,255,0.3);" aria-label="Tutup lightbox">' + iconClose() + '</button>' +
        '<img id="lb-img" src="" alt="">' +
        '<p id="lb-cap" class="text-sm mt-3" style="color:rgba(245,243,238,0.85);"></p>' +
        '<div class="flex gap-3 mt-3"><button type="button" class="btn btn-outline-light btn-sm" id="lb-prev">← Sebelumnya</button><button type="button" class="btn btn-outline-light btn-sm" id="lb-next">Berikutnya →</button></div>';
      document.body.appendChild(lb);
    }
    var idx = startIdx;
    function show() {
      var it = items[idx];
      document.getElementById('lb-img').src = resolveUrl(it.image);
      document.getElementById('lb-img').alt = it.alt;
      document.getElementById('lb-cap').textContent = it.title + ' · ' + it.category;
    }
    show();
    lb.classList.add('is-open');
    document.getElementById('lb-close').onclick = function () { lb.classList.remove('is-open'); };
    document.getElementById('lb-prev').onclick = function () { idx = (idx - 1 + items.length) % items.length; show(); };
    document.getElementById('lb-next').onclick = function () { idx = (idx + 1) % items.length; show(); };
  }

  function initReservation() {
    var form = document.getElementById('reservation-form');
    var areaSel = document.getElementById('res-area');
    var msgBox = document.getElementById('res-feedback');
    var statusBtn = document.getElementById('check-status-btn');
    if (areaSel) {
      areaSel.innerHTML = DB.areas.map(function (a) {
        return '<option value="' + a.id + '">' + L.escapeHtml(tr(a.nameId, a.nameEn)) + ' (' + a.capacity + ')</option>';
      }).join('');
      try {
        var preArea = new URLSearchParams(window.location.search).get('area');
        if (preArea) areaSel.value = preArea;
      } catch (e) {}
    }
    if (form) {
      form.onsubmit = function (e) {
        e.preventDefault();
        var honeypot = (document.getElementById('res-website') || {}).value || '';
        if (honeypot) return; // Anti-spam honeypot
        var name = document.getElementById('res-name').value.trim();
        var phone = document.getElementById('res-phone').value.trim();
        var email = document.getElementById('res-email').value.trim();
        var date = document.getElementById('res-date').value;
        var time = document.getElementById('res-time').value;
        var guests = parseInt(document.getElementById('res-guests').value, 10) || 2;
        var areaId = areaSel.value;
        var note = document.getElementById('res-note').value.trim();
        var areaObj = DB.areas.find(function (a) { return a.id === areaId; });

        if (!name || !phone || !date || !time) {
          msgBox.innerHTML = '<div class="form-error">' + tr('Mohon lengkapi nama, nomor telepon, tanggal, dan jam reservasi.', 'Please fill name, phone, date, and time.') + '</div>';
          return;
        }
        var conflict = L.checkBookingConflict(DB.reservations, { date: date, time: time, areaId: areaId });
        if (conflict.conflict) {
          msgBox.innerHTML = '<div class="form-error">' + L.escapeHtml(conflict.reason) + '</div>';
          return;
        }
        var code = L.generateCode('TR');
        DB.reservations.unshift({
          id: 'r_' + Date.now(),
          code: code,
          name: name,
          phone: phone,
          email: email,
          date: date,
          time: time,
          guests: guests,
          areaId: areaId,
          areaName: areaObj ? areaObj.nameId : areaId,
          status: 'Menunggu Konfirmasi',
          note: note,
          createdAt: new Date().toISOString().slice(0, 10),
        });
        DB.logs.unshift({ time: new Date().toISOString().slice(0, 16).replace('T', ' '), action: 'Reservasi baru ' + code + ' (' + name + ').', actor: 'Website' });
        saveDb(DB);

        var waText = 'Halo Temu Rasa, saya telah mengajukan reservasi meja:\nKode: ' + code + '\nNama: ' + name + '\nTanggal: ' + date + ' pukul ' + time + '\nTamu: ' + guests + ' orang\nArea: ' + (areaObj ? areaObj.nameId : areaId) + (note ? '\nCatatan: ' + note : '');
        msgBox.innerHTML = '<div class="form-success">' +
          '<strong>' + tr('Permintaan Reservasi Tersimpan', 'Reservation Request Saved') + '</strong>' +
          '<p class="mt-2">' + tr('Kode reservasi Anda: ', 'Your booking code: ') + '<span class="font-mono" style="font-weight:700;">' + code + '</span></p>' +
          '<p class="text-sm mt-1">' + tr('Simpan kode ini untuk cek status. Silakan teruskan ke WhatsApp agar tim kami segera mengonfirmasi.', 'Save this code to check status. Continue on WhatsApp for manual confirmation.') + '</p>' +
          '<a class="btn btn-primary btn-sm mt-3" target="_blank" rel="noopener" href="' + L.buildWhatsAppUrl(DB.settings.whatsapp, waText) + '">' + tr('Konfirmasi via WhatsApp', 'Confirm via WhatsApp') + '</a>' +
        '</div>';
        form.reset();
        toast(tr('Reservasi ' + code + ' berhasil dibuat.', 'Reservation ' + code + ' created.'));
      };
    }

    if (statusBtn) {
      statusBtn.onclick = function () {
        var code = (document.getElementById('status-code-input').value || '').trim().toUpperCase();
        var out = document.getElementById('status-lookup-result');
        var found = DB.reservations.find(function (r) { return r.code === code; });
        if (!found) {
          out.innerHTML = '<div class="form-error mt-3">' + tr('Kode tidak ditemukan. Coba contoh: TR-261228-A102', 'Code not found. Try sample: TR-261228-A102') + '</div>';
          return;
        }
        out.innerHTML = '<div class="admin-panel mt-3">' +
          '<div class="font-mono text-xs text-brass">' + L.escapeHtml(found.code) + '</div>' +
          '<div style="font-size:1.1rem;font-weight:600;margin-top:4px;">' + L.escapeHtml(found.status) + '</div>' +
          '<div class="text-sm text-secondary mt-1">' + L.escapeHtml(found.name) + ' · ' + found.date + ' pukul ' + found.time + ' · ' + found.guests + ' tamu · ' + L.escapeHtml(found.areaName) + '</div>' +
        '</div>';
      };
    }
  }

  function initCatering() {
    var pkgList = document.getElementById('catering-packages');
    var pkgSelect = document.getElementById('cat-pkg');
    var guestsInput = document.getElementById('cat-guests');
    var estOut = document.getElementById('cat-estimate');
    var form = document.getElementById('catering-form');
    if (pkgList) {
      pkgList.innerHTML = DB.cateringPackages.map(function (p, i) {
        return '<article class="bento-card">' +
          '<div><span class="font-mono text-xs text-brass">0' + (i + 1) + ' · Min. ' + p.minGuests + ' tamu</span>' +
          '<h3 class="mt-2" style="font-size:1.65rem;">' + L.escapeHtml(p.name) + '</h3>' +
          '<p class="text-sm text-secondary mt-2">' + L.escapeHtml(p.includes) + '</p></div>' +
          '<div style="padding-top:14px;border-top:1px solid var(--border);"><span class="font-mono tabular-nums" style="font-size:1.2rem;font-weight:600;">' + L.formatRupiah(p.pricePerPax) + '</span> <span class="text-xs text-muted">/ orang (contoh)</span></div>' +
        '</article>';
      }).join('');
    }
    if (pkgSelect) {
      pkgSelect.innerHTML = DB.cateringPackages.map(function (p) {
        return '<option value="' + p.pricePerPax + '" data-name="' + L.escapeHtml(p.name) + '">' + L.escapeHtml(p.name) + ' (' + L.formatRupiah(p.pricePerPax) + '/pax)</option>';
      }).join('');
      function updateEst() {
        var est = L.calculateCateringEstimate(+pkgSelect.value, +guestsInput.value, 0);
        if (estOut) {
          estOut.innerHTML =
            '<div class="flex justify-between text-sm"><span>Estimasi Dasar (' + est.guests + ' tamu)</span><strong class="font-mono tabular-nums">' + L.formatRupiah(est.total) + '</strong></div>' +
            '<div class="flex justify-between text-xs text-muted mt-1"><span>DP 50% (konfirmasi manual)</span><span class="font-mono tabular-nums">' + L.formatRupiah(est.deposit50) + '</span></div>';
        }
      }
      pkgSelect.onchange = updateEst;
      guestsInput.oninput = updateEst;
      updateEst();
    }
    if (form) {
      form.onsubmit = function (e) {
        e.preventDefault();
        var name = document.getElementById('cat-name').value.trim();
        var company = document.getElementById('cat-company').value.trim();
        var phone = document.getElementById('cat-phone').value.trim();
        var date = document.getElementById('cat-date').value;
        var guests = +guestsInput.value || 20;
        var opt = pkgSelect.options[pkgSelect.selectedIndex];
        var est = L.calculateCateringEstimate(+pkgSelect.value, guests, 0);
        if (!name || !phone || !date) { toast('Lengkapi nama, telepon, dan tanggal acara.', true); return; }
        DB.cateringRequests.unshift({
          id: 'cr_' + Date.now(), name: name, company: company, phone: phone, eventDate: date,
          guests: guests, pkg: opt.dataset.name, estimate: est.total, status: 'Baru', note: document.getElementById('cat-note').value.trim(),
        });
        saveDb(DB);
        document.getElementById('cat-feedback').innerHTML = '<div class="form-success">Permintaan catering tersimpan. Estimasi awal: <strong>' + L.formatRupiah(est.total) + '</strong>. <a target="_blank" rel="noopener" style="text-decoration:underline;" href="' + L.buildWhatsAppUrl(DB.settings.whatsapp, 'Halo Temu Rasa, permintaan catering atas nama ' + name + ' untuk ' + guests + ' tamu pada ' + date) + '">Lanjutkan ke WhatsApp</a></div>';
        form.reset();
        toast('Permintaan penawaran catering terkirim.');
      };
    }
  }

  function initTestimonials() {
    var list = document.getElementById('testimonials-list');
    var form = document.getElementById('review-form');
    if (list) {
      list.innerHTML = DB.testimonials.filter(function (t) { return t.approved; }).map(function (t) {
        return '<article class="bento-card">' +
          '<div class="font-mono text-xs text-brass">' + '★'.repeat(t.rating) + ' · ' + L.escapeHtml(t.date) + '</div>' +
          '<p class="font-display" style="font-size:1.35rem;font-style:italic;line-height:1.45;">“' + L.escapeHtml(tr(t.textId, t.textEn)) + '”</p>' +
          '<div class="meta-line" style="margin-top:auto;"><strong style="color:var(--ink);">' + L.escapeHtml(t.name) + '</strong><span class="meta-sep">·</span><span>' + L.escapeHtml(t.role || '') + '</span></div>' +
        '</article>';
      }).join('');
    }
    if (form) {
      form.onsubmit = function (e) {
        e.preventDefault();
        var name = document.getElementById('rev-name').value.trim();
        var role = document.getElementById('rev-role').value.trim();
        var rating = +document.getElementById('rev-rating').value || 5;
        var text = document.getElementById('rev-text').value.trim();
        if (!name || !text) { toast('Mohon isi nama dan ulasan Anda.', true); return; }
        DB.testimonials.unshift({
          id: 't_' + Date.now(), name: name, role: role || 'Tamu Temu Rasa', rating: rating,
          textId: text, textEn: text, approved: false, date: new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }),
        });
        saveDb(DB);
        document.getElementById('rev-feedback').innerHTML = '<div class="form-success">Terima kasih! Ulasan Anda masuk antrean moderasi dan dapat disetujui melalui Panel Admin.</div>';
        form.reset();
      };
    }
  }

  function initFaq() {
    var mount = document.getElementById('faq-list');
    if (!mount) return;
    mount.innerHTML = DB.faqs.map(function (f, i) {
      return '<div class="accordion-item' + (i === 0 ? ' is-open' : '') + '">' +
        '<button type="button" class="accordion-trigger" aria-expanded="' + (i === 0 ? 'true' : 'false') + '">' +
          '<span>' + L.escapeHtml(tr(f.qId, f.qEn)) + '</span><span class="font-mono text-brass" style="font-size:1.2rem;">' + (i === 0 ? '−' : '+') + '</span>' +
        '</button>' +
        '<div class="accordion-panel"><div class="accordion-body">' + L.escapeHtml(tr(f.aId, f.aEn)) + '</div></div>' +
      '</div>';
    }).join('');
    mount.querySelectorAll('.accordion-trigger').forEach(function (btn) {
      btn.onclick = function () {
        var item = btn.parentNode;
        var open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.querySelector('span:last-child').textContent = open ? '−' : '+';
      };
    });
  }

  function initLocation() {
    var hoursEl = document.getElementById('hours-table');
    if (hoursEl) {
      hoursEl.innerHTML = Object.keys(DB.settings.hours).map(function (k) {
        var h = DB.settings.hours[k];
        return '<tr><td><strong>' + L.escapeHtml(h.label) + '</strong></td><td class="font-mono tabular-nums">' + (h.closed ? 'Tutup' : h.open + ' – ' + h.close + ' WIB') + '</td></tr>';
      }).join('');
    }
    var addr = document.getElementById('loc-address');
    if (addr) addr.textContent = DB.settings.address;
  }

  function initContact() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    form.onsubmit = function (e) {
      e.preventDefault();
      if ((document.getElementById('ct-hp') || {}).value) return;
      var name = document.getElementById('ct-name').value.trim();
      var contact = document.getElementById('ct-contact').value.trim();
      var subject = document.getElementById('ct-subject').value.trim();
      var msg = document.getElementById('ct-message').value.trim();
      if (!name || !contact || !msg) { toast('Mohon lengkapi seluruh kolom wajib.', true); return; }
      DB.messages.unshift({ id: 'msg_' + Date.now(), name: name, contact: contact, subject: subject || 'Pertanyaan Umum', message: msg, status: 'Baru', createdAt: new Date().toISOString().slice(0, 10) });
      saveDb(DB);
      document.getElementById('ct-feedback').innerHTML = '<div class="form-success">Pesan Anda berhasil tersimpan dan muncul di Kotak Masuk Panel Admin.</div>';
      form.reset();
    };
  }

  /* ---------- Signature Scroll Progress, Parallax & Reveal ---------- */
  function initScrollEffects() {
    var prog = document.getElementById('scroll-progress');
    var header = document.getElementById('sticky-header');
    var heroMedia = document.querySelector('.hero-media');
    var btt = document.getElementById('back-to-top');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function onScroll() {
      var y = window.scrollY || 0;
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (prog) prog.style.transform = 'scaleX(' + Math.min(1, y / max) + ')';
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (btt) btt.classList.toggle('is-visible', y > 480);
      if (heroMedia && !reduce && y < 900) {
        heroMedia.style.transform = 'translate3d(0, ' + Math.round(y * 0.16) + 'px, 0)';
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var reveals = document.querySelectorAll('.reveal');
    if (reduce || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
      reveals.forEach(function (el) { obs.observe(el); });
    }
  }

  /* ---------- Boot ---------- */
  applyTheme();
  document.documentElement.lang = state.lang;
  renderChrome();
  initPage();
})();
