/* =====================================================================
   CUCI CERITA — Mesin Interaktif Publik (Dual Theme, ID/EN, Tracker Air,
   Kalkulator Biaya, Katalog, Order & Anti-Spam, Galeri Lightbox)
   ===================================================================== */
(function () {
  'use strict';

  const DB_KEY = 'cuci_cerita_db_v1';
  const FAV_KEY = 'cuci_cerita_favs_v1';
  const CMP_KEY = 'cuci_cerita_cmp_v1';
  const LANG_KEY = 'cuci_cerita_lang_v1';
  const THEME_KEY = 'cuci_cerita_theme_v1';

  const IN_SUBDIR = /\/(pages|admin)\//.test(window.location.pathname);
  const BASE = IN_SUBDIR ? '../' : './';

  const STAGES = [
    { key: 'order', id: 'Order', en: 'Order', pct: 16, msgId: 'Order tercatat & menunggu jadwal penjemputan kurir.', msgEn: 'Order received and awaiting scheduled courier pickup.' },
    { key: 'dijemput', id: 'Dijemput', en: 'Picked Up', pct: 33, msgId: 'Kurir sedang menjemput atau membawa pakaian menuju atelier.', msgEn: 'Courier is picking up or bringing your garments to the atelier.' },
    { key: 'dicuci', id: 'Dicuci', en: 'Washing', pct: 52, msgId: 'Pakaian dicuci dalam 1 drum khusus dengan deterjen pH seimbang.', msgEn: 'Garments are washed in a dedicated drum with pH-balanced detergent.' },
    { key: 'disetrika', id: 'Disetrika', en: 'Steaming', pct: 70, msgId: 'Finishing setrika uap meja vakum & pengecekan kerah/manset.', msgEn: 'Vacuum-table steam pressing and collar/cuff inspection.' },
    { key: 'siap', id: 'Siap', en: 'Ready', pct: 86, msgId: 'Selesai dikemas rapi dan siap diambil atau diantar kurir.', msgEn: 'Neatly packed and ready for pickup or courier delivery.' },
    { key: 'diantar', id: 'Diantar', en: 'Delivering', pct: 100, msgId: 'Kurir sedang mengantar pakaian bersih menuju alamat Anda.', msgEn: 'Courier is delivering your fresh garments to your doorstep.' }
  ];

  function deepClone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function getDB() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (!raw) {
        const seed = deepClone(window.CC_DEFAULT_DB || {});
        localStorage.setItem(DB_KEY, JSON.stringify(seed));
        return seed;
      }
      const parsed = JSON.parse(raw);
      return Object.assign(deepClone(window.CC_DEFAULT_DB || {}), parsed);
    } catch (e) {
      return deepClone(window.CC_DEFAULT_DB || {});
    }
  }

  function saveDB(db) {
    try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (e) {}
  }

  function getLang() { return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'id'; }
  function setLang(l) {
    localStorage.setItem(LANG_KEY, l);
    applyLanguage(l);
    mountAll();
  }

  const SUN_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/></svg>';
  const HEART_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z"/></svg>';

  function getTheme() { return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'; }
  function setTheme(t) {
    localStorage.setItem(THEME_KEY, t);
    document.documentElement.setAttribute('data-theme', t);
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.setAttribute('aria-label', t === 'dark' ? 'Mode Terang' : 'Mode Gelap');
      b.innerHTML = t === 'dark' ? SUN_SVG : MOON_SVG;
    });
  }

  function fmtRp(n) {
    return 'Rp' + Number(n || 0).toLocaleString('id-ID');
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function assetUrl(p) {
    if (!p) return '';
    if (/^(https?:|data:)/.test(p)) return p;
    return BASE + p.replace(/^\.\//, '');
  }

  function toast(msg, isErr) {
    let wrap = document.querySelector('.toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-wrap';
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = 'toast' + (isErr ? ' toast-err' : '');
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      setTimeout(function () { el.remove(); }, 250);
    }, 3200);
  }

  function getFavs() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); } catch (e) { return []; }
  }
  function toggleFav(id) {
    const arr = getFavs();
    const idx = arr.indexOf(id);
    if (idx >= 0) { arr.splice(idx, 1); toast(getLang() === 'en' ? 'Removed from favorites.' : 'Dihapus dari favorit.'); }
    else { arr.push(id); toast(getLang() === 'en' ? 'Saved to favorites.' : 'Disimpan ke favorit.'); }
    localStorage.setItem(FAV_KEY, JSON.stringify(arr));
    updateHeaderCounts();
    return arr;
  }

  function getCmp() {
    try { return JSON.parse(localStorage.getItem(CMP_KEY) || '[]'); } catch (e) { return []; }
  }
  function toggleCmp(id) {
    const arr = getCmp();
    const idx = arr.indexOf(id);
    if (idx >= 0) arr.splice(idx, 1);
    else {
      if (arr.length >= 3) {
        toast(getLang() === 'en' ? 'Compare up to 3 services.' : 'Maksimal bandingkan 3 layanan.', true);
        return arr;
      }
      arr.push(id);
    }
    localStorage.setItem(CMP_KEY, JSON.stringify(arr));
    renderCompareTray();
    return arr;
  }

  function updateHeaderCounts() {
    const n = getFavs().length;
    document.querySelectorAll('[data-fav-count]').forEach(function (el) {
      el.textContent = n > 0 ? String(n) : '';
    });
  }

  function applySettingsToDom() {
    const db = getDB();
    const s = db.settings || {};
    const lang = getLang();
    const annEl = document.querySelector('[data-announcement]');
    if (annEl) annEl.textContent = lang === 'en' ? (s.announcementEn || s.announcementId) : s.announcementId;
    document.querySelectorAll('[data-brand-name]').forEach(function (el) { el.textContent = s.brandName || 'Cuci Cerita'; });
    document.querySelectorAll('[data-site-address]').forEach(function (el) { el.textContent = s.address || ''; });
    document.querySelectorAll('[data-site-hours]').forEach(function (el) { el.textContent = s.hours || ''; });
    document.querySelectorAll('[data-site-phone]').forEach(function (el) { el.textContent = s.phone || ''; });
    document.querySelectorAll('[data-site-email]').forEach(function (el) { el.textContent = s.email || ''; });
    document.querySelectorAll('[data-hero-badge]').forEach(function (el) {
      el.textContent = lang === 'en' ? (s.heroBadgeEn || s.heroBadgeId) : s.heroBadgeId;
    });
    document.querySelectorAll('[data-hero-title]').forEach(function (el) {
      const defId = (window.CC_DEFAULT_DB && window.CC_DEFAULT_DB.settings && window.CC_DEFAULT_DB.settings.heroTitleId) || '';
      if (lang === 'en') {
        el.textContent = s.heroTitleEn || s.heroTitleId;
      } else if (s.heroTitleId && s.heroTitleId !== defId) {
        el.textContent = s.heroTitleId;
      }
    });
    document.querySelectorAll('[data-hero-sub]').forEach(function (el) {
      el.textContent = lang === 'en' ? (s.heroSubEn || s.heroSubId) : s.heroSubId;
    });
  }

  function applyLanguage(lang) {
    document.documentElement.setAttribute('lang', lang);
    document.querySelectorAll('[data-lang-toggle]').forEach(function (b) {
      b.textContent = lang === 'en' ? 'EN' : 'ID';
    });
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const val = el.getAttribute('data-' + lang);
      if (val) el.textContent = val;
    });
    applySettingsToDom();
  }

  function markActiveNav() {
    const file = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(function (a) {
      const href = (a.getAttribute('href') || '').split('/').pop() || 'index.html';
      a.classList.toggle('is-active', href === file);
    });
  }

  function bindShellEvents() {
    // Salin tombol cari, favorit, bahasa & tema ke dalam menu (di HP disembunyikan dari header)
    const panel = document.querySelector('#mobile-drawer .mobile-drawer-panel');
    if (panel && !panel.querySelector('.drawer-tools')) {
      const tools = document.createElement('div');
      tools.className = 'drawer-tools';
      document.querySelectorAll('.header-actions [data-search-open], .header-actions [data-fav-open], .header-actions [data-lang-toggle], .header-actions [data-theme-toggle]').forEach(function (b) {
        const copy = b.cloneNode(true);
        if (!copy.hasAttribute('data-lang-toggle') && !copy.hasAttribute('data-theme-toggle')) copy.setAttribute('data-drawer-close', '');
        tools.appendChild(copy);
      });
      panel.insertBefore(tools, panel.children[1] || null);
    }
    document.querySelectorAll('[data-theme-toggle]').forEach(function (b) {
      b.addEventListener('click', function () {
        setTheme(getTheme() === 'dark' ? 'light' : 'dark');
      });
    });

    document.querySelectorAll('[data-lang-toggle]').forEach(function (b) {
      b.addEventListener('click', function () {
        setLang(getLang() === 'en' ? 'id' : 'en');
      });
    });

    // Dropdown menu
    document.querySelectorAll('.nav-dropdown').forEach(function (dd) {
      const btn = dd.querySelector('.nav-drop-btn');
      const menu = dd.querySelector('.dropdown-menu');
      if (!btn || !menu) return;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        document.querySelectorAll('.dropdown-menu.is-open').forEach(function (m) {
          if (m !== menu) m.classList.remove('is-open');
        });
        menu.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', menu.classList.contains('is-open') ? 'true' : 'false');
      });
    });
    document.addEventListener('click', function () {
      document.querySelectorAll('.dropdown-menu.is-open').forEach(function (m) { m.classList.remove('is-open'); });
    });

    // Mobile drawer
    const drawer = document.getElementById('mobile-drawer');
    document.querySelectorAll('[data-drawer-open]').forEach(function (b) {
      b.addEventListener('click', function () { if (drawer) drawer.classList.add('is-open'); });
    });
    document.querySelectorAll('[data-drawer-close]').forEach(function (b) {
      b.addEventListener('click', function () { if (drawer) drawer.classList.remove('is-open'); });
    });
    if (drawer) {
      drawer.addEventListener('click', function (e) { if (e.target === drawer) drawer.classList.remove('is-open'); });
    }

    // Floating WhatsApp
    const waBtn = document.querySelector('[data-wa-fab]');
    const waPanel = document.querySelector('[data-wa-panel]');
    if (waBtn && waPanel) {
      waBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        waPanel.classList.toggle('is-open');
      });
      document.addEventListener('click', function () { waPanel.classList.remove('is-open'); });
    }
    const db = getDB();
    const s = db.settings || {};
    document.querySelectorAll('[data-wa-line]').forEach(function (a) {
      const kind = a.getAttribute('data-wa-line');
      const num = kind === 'express' ? (s.whatsappAlt || s.whatsapp) : (kind === 'corp' ? (s.whatsappCorp || s.whatsapp) : s.whatsapp);
      const text = encodeURIComponent(a.getAttribute('data-wa-msg') || 'Halo Cuci Cerita, saya ingin bertanya tentang layanan laundry.');
      a.setAttribute('href', 'https://wa.me/' + (num || '6281200001190') + '?text=' + text);
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
    });

    // Search & Favorites Modals
    document.querySelectorAll('[data-search-open]').forEach(function (b) {
      b.addEventListener('click', openSearchModal);
    });
    document.querySelectorAll('[data-fav-open]').forEach(function (b) {
      b.addEventListener('click', openFavModal);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.is-open').forEach(function (m) { m.classList.remove('is-open'); });
        if (drawer) drawer.classList.remove('is-open');
      }
    });
  }

  function createModal(id, title, bodyHtml) {
    let bg = document.getElementById(id);
    if (!bg) {
      bg = document.createElement('div');
      bg.id = id;
      bg.className = 'modal-backdrop';
      document.body.appendChild(bg);
      bg.addEventListener('click', function (e) { if (e.target === bg) bg.classList.remove('is-open'); });
    }
    bg.innerHTML = '<div class="modal-card"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px"><h3 style="margin:0;font-size:1.18rem">' + esc(title) + '</h3><button class="icon-btn" type="button" data-close-modal aria-label="Tutup">&times;</button></div><div>' + bodyHtml + '</div></div>';
    bg.querySelector('[data-close-modal]').addEventListener('click', function () { bg.classList.remove('is-open'); });
    bg.classList.add('is-open');
    return bg;
  }

  function openSearchModal() {
    const db = getDB();
    const lang = getLang();
    const m = createModal(
      'cc-search-modal',
      lang === 'en' ? 'Search Services & Pages' : 'Cari Layanan & Informasi',
      '<div class="field" style="margin-bottom:12px"><input id="cc-search-input" type="search" placeholder="' + (lang === 'en' ? 'e.g. dry clean, express, shoes...' : 'mis. dry clean, express, sepatu, harga...') + '" autofocus></div><div id="cc-search-results"></div>'
    );
    const input = m.querySelector('#cc-search-input');
    const out = m.querySelector('#cc-search-results');
    function render(q) {
      q = (q || '').toLowerCase().trim();
      const svHits = (db.services || []).filter(function (s) {
        return !q || (s.name + ' ' + (s.nameEn || '') + ' ' + s.category + ' ' + s.shortId).toLowerCase().indexOf(q) >= 0;
      });
      const pgHits = (db.seoPages || []).filter(function (p) {
        return q && (p.label + ' ' + p.title).toLowerCase().indexOf(q) >= 0;
      }).slice(0, 5);
      let html = '';
      svHits.forEach(function (s) {
        html += '<a class="list-row" href="' + BASE + 'pages/detail-perawatan.html?slug=' + encodeURIComponent(s.slug) + '"><div><strong>' + esc(lang === 'en' ? s.nameEn : s.name) + '</strong><div class="text-xs text-muted">' + esc(s.category) + ' • ' + s.etaHours + ' jam</div></div><span class="mono" style="color:var(--accent);font-weight:700">' + fmtRp(s.price) + '/' + esc(s.unit) + '</span></a>';
      });
      pgHits.forEach(function (p) {
        html += '<a class="list-row" href="' + BASE + p.path + '"><div><strong>' + esc(p.label) + '</strong><div class="text-xs text-muted">' + esc(p.path) + '</div></div><span class="text-xs" style="color:var(--accent)">Buka &rarr;</span></a>';
      });
      out.innerHTML = html || '<p class="text-sm text-muted">Tidak ditemukan hasil yang cocok.</p>';
    }
    render('');
    input.addEventListener('input', function () { render(input.value); });
  }

  function openFavModal() {
    const db = getDB();
    const lang = getLang();
    const favs = getFavs();
    const list = (db.services || []).filter(function (s) { return favs.indexOf(s.id) >= 0; });
    const body = list.length
      ? list.map(function (s) {
          return '<div class="list-row"><div><strong>' + esc(lang === 'en' ? s.nameEn : s.name) + '</strong><div class="text-xs text-muted">' + fmtRp(s.price) + '/' + esc(s.unit) + '</div></div><div class="btn-row"><a class="btn btn-sm btn-primary" href="' + BASE + 'pages/detail-perawatan.html?slug=' + encodeURIComponent(s.slug) + '">Detail</a><button class="btn btn-sm btn-ghost" data-unfav="' + esc(s.id) + '">&times;</button></div></div>';
        }).join('')
      : '<p class="text-sm text-muted">' + (lang === 'en' ? 'No favorite services saved yet.' : 'Belum ada layanan favorit yang disimpan.') + '</p>';
    const m = createModal('cc-fav-modal', lang === 'en' ? 'Saved Services' : 'Layanan Favorit', body);
    m.querySelectorAll('[data-unfav]').forEach(function (b) {
      b.addEventListener('click', function () {
        toggleFav(b.getAttribute('data-unfav'));
        openFavModal();
        mountCatalog();
      });
    });
  }

  function renderCompareTray() {
    let tray = document.getElementById('cc-compare-tray');
    const cmp = getCmp();
    if (!cmp.length) { if (tray) tray.remove(); return; }
    if (!tray) {
      tray = document.createElement('div');
      tray.id = 'cc-compare-tray';
      tray.className = 'compare-tray';
      document.body.appendChild(tray);
    }
    const lang = getLang();
    tray.innerHTML = '<div class="text-sm"><strong>' + cmp.length + '/3</strong> ' + (lang === 'en' ? 'services selected' : 'layanan dibanding') + '</div><div class="btn-row"><button class="btn btn-sm btn-primary" id="cc-cmp-open">' + (lang === 'en' ? 'Compare' : 'Bandingkan') + '</button><button class="btn btn-sm btn-ghost" style="color:#ECF3F7" id="cc-cmp-clear">' + (lang === 'en' ? 'Clear' : 'Hapus') + '</button></div>';
    tray.querySelector('#cc-cmp-clear').addEventListener('click', function () {
      localStorage.setItem(CMP_KEY, '[]');
      renderCompareTray();
      mountCatalog();
    });
    tray.querySelector('#cc-cmp-open').addEventListener('click', function () {
      const db = getDB();
      const items = (db.services || []).filter(function (s) { return cmp.indexOf(s.id) >= 0; });
      const rows = [
        ['Kategori', items.map(function (i) { return esc(i.category); })],
        ['Tarif Dasar', items.map(function (i) { return '<strong class="mono">' + fmtRp(i.price) + '/' + esc(i.unit) + '</strong>'; })],
        ['Min. Order', items.map(function (i) { return i.minQty + ' ' + esc(i.unit); })],
        ['Estimasi', items.map(function (i) { return i.etaHours + ' jam'; })],
        ['Cocok Untuk', items.map(function (i) { return esc((i.fabrics || []).slice(0, 3).join(', ')); })]
      ];
      const html = '<div class="table-wrap"><table class="data-table"><thead><tr><th>Aspek</th>' + items.map(function (i) { return '<th>' + esc(lang === 'en' ? i.nameEn : i.name) + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr><td><strong>' + r[0] + '</strong></td>' + r[1].map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
      createModal('cc-cmp-modal', lang === 'en' ? 'Service Comparison' : 'Perbandingan Layanan', html);
    });
  }

  function serviceCardHtml(s) {
    const lang = getLang();
    const favs = getFavs();
    const cmp = getCmp();
    const isFav = favs.indexOf(s.id) >= 0;
    const isCmp = cmp.indexOf(s.id) >= 0;
    return '<article class="service-card reveal-item visible">' +
      '<a class="card-media" href="' + BASE + 'pages/detail-perawatan.html?slug=' + encodeURIComponent(s.slug) + '">' +
        '<img src="' + esc(assetUrl(s.image)) + '" alt="' + esc(s.name) + '" loading="lazy">' +
      '</a>' +
      '<div class="card-body">' +
        '<div class="meta-line"><span>' + esc(s.category) + '</span><span>&middot;</span><span class="mono">' + s.etaHours + ' ' + (lang === 'en' ? 'hrs' : 'jam') + '</span><span>&middot;</span><span>Min. ' + s.minQty + ' ' + esc(s.unit) + '</span></div>' +
        '<h3 class="card-title"><a href="' + BASE + 'pages/detail-perawatan.html?slug=' + encodeURIComponent(s.slug) + '">' + esc(lang === 'en' ? s.nameEn : s.name) + '</a></h3>' +
        '<p class="text-sm text-secondary" style="margin:0">' + esc(lang === 'en' ? s.shortEn : s.shortId) + '</p>' +
        '<div class="price-row">' +
          '<div class="price-val">' + fmtRp(s.price) + '<span class="price-unit"> / ' + esc(s.unit) + '</span></div>' +
          '<div class="btn-row" style="gap:6px">' +
            '<button type="button" class="icon-btn' + (isFav ? ' is-active' : '') + '" data-fav-btn="' + esc(s.id) + '" aria-label="Favorit">' + HEART_SVG + '</button>' +
            '<button type="button" class="btn btn-sm ' + (isCmp ? 'btn-primary' : 'btn-secondary') + '" data-cmp-btn="' + esc(s.id) + '">' + (isCmp ? '&#10003; Dipilih' : 'Banding') + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function bindCardActions(container) {
    container.querySelectorAll('[data-fav-btn]').forEach(function (b) {
      b.addEventListener('click', function () {
        const arr = toggleFav(b.getAttribute('data-fav-btn'));
        b.classList.toggle('is-active', arr.indexOf(b.getAttribute('data-fav-btn')) >= 0);
      });
    });
    container.querySelectorAll('[data-cmp-btn]').forEach(function (b) {
      b.addEventListener('click', function () {
        const id = b.getAttribute('data-cmp-btn');
        const arr = toggleCmp(id);
        const on = arr.indexOf(id) >= 0;
        b.classList.toggle('btn-primary', on);
        b.classList.toggle('btn-secondary', !on);
        b.innerHTML = (on ? '&#10003;' : '+') + ' Banding';
      });
    });
  }

  // Featured services on index
  function mountFeatured() {
    const el = document.getElementById('featured-services');
    if (!el) return;
    const db = getDB();
    const list = (db.services || []).filter(function (s) { return s.published !== false && s.featured; }).slice(0, 4);
    el.innerHTML = list.map(serviceCardHtml).join('');
    bindCardActions(el);
  }

  // Full catalog page
  function mountCatalog() {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;
    const db = getDB();
    const qEl = document.getElementById('cat-search');
    const catEl = document.getElementById('cat-filter');
    const sortEl = document.getElementById('cat-sort');
    const resetEl = document.getElementById('cat-reset');
    const countEl = document.getElementById('cat-count');
    const params = new URLSearchParams(window.location.search);
    if (params.get('cat') && catEl && !catEl.dataset.inited) {
      catEl.value = params.get('cat');
      catEl.dataset.inited = '1';
    }

    function render() {
      const q = (qEl ? qEl.value : '').toLowerCase().trim();
      const cat = catEl ? catEl.value : 'all';
      const sort = sortEl ? sortEl.value : 'featured';
      let list = (db.services || []).filter(function (s) { return s.published !== false; });
      if (cat && cat !== 'all') list = list.filter(function (s) { return s.category === cat; });
      if (q) list = list.filter(function (s) { return (s.name + ' ' + s.nameEn + ' ' + s.shortId + ' ' + (s.fabrics || []).join(' ')).toLowerCase().indexOf(q) >= 0; });
      if (sort === 'price-asc') list.sort(function (a, b) { return a.price - b.price; });
      else if (sort === 'price-desc') list.sort(function (a, b) { return b.price - a.price; });
      else if (sort === 'eta') list.sort(function (a, b) { return a.etaHours - b.etaHours; });
      else list.sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
      if (countEl) countEl.textContent = list.length + (getLang() === 'en' ? ' services found' : ' layanan tersedia');
      grid.innerHTML = list.length ? list.map(serviceCardHtml).join('') : '<div class="card"><p class="text-muted">Tidak ada layanan yang sesuai dengan pencarian Anda.</p></div>';
      bindCardActions(grid);
    }
    if (qEl && !qEl.dataset.bound) { qEl.dataset.bound = '1'; qEl.addEventListener('input', render); }
    if (catEl && !catEl.dataset.bound) { catEl.dataset.bound = '1'; catEl.addEventListener('change', render); }
    if (sortEl && !sortEl.dataset.bound) { sortEl.dataset.bound = '1'; sortEl.addEventListener('change', render); }
    if (resetEl && !resetEl.dataset.bound) {
      resetEl.dataset.bound = '1';
      resetEl.addEventListener('click', function () {
        if (qEl) qEl.value = '';
        if (catEl) catEl.value = 'all';
        if (sortEl) sortEl.value = 'featured';
        render();
      });
    }
    render();
  }

  // Detail Perawatan page
  function mountDetail() {
    const el = document.getElementById('detail-mount');
    if (!el) return;
    const db = getDB();
    const lang = getLang();
    const slug = new URLSearchParams(window.location.search).get('slug');
    const sv = (db.services || []).find(function (x) { return x.slug === slug; }) || db.services[0];
    if (!sv) return;
    const rel = (db.services || []).filter(function (x) { return x.id !== sv.id; }).slice(0, 3);
    el.innerHTML =
      '<div class="hero-grid" style="align-items:start">' +
        '<div class="hero-media" style="min-height:340px"><img src="' + esc(assetUrl(sv.image)) + '" alt="' + esc(sv.name) + '"></div>' +
        '<div class="card" style="gap:16px">' +
          '<div class="eyebrow">' + esc(sv.category.toUpperCase()) + ' &bull; STANDAR ATELIER</div>' +
          '<h1 class="section-title" style="margin:0">' + esc(lang === 'en' ? sv.nameEn : sv.name) + '</h1>' +
          '<p class="text-secondary" style="margin:0">' + esc(lang === 'en' ? sv.shortEn : sv.shortId) + '</p>' +
          '<div class="care-tag">' + esc(lang === 'en' ? sv.careEn : sv.careId) + '</div>' +
          '<div class="grid-2" style="gap:12px">' +
            '<div class="kpi-cell" style="border:1px solid var(--border);border-radius:var(--r-sm)"><div class="kpi-label">Tarif Mulai</div><div class="kpi-val" style="color:var(--accent)">' + fmtRp(sv.price) + '<span class="price-unit"> / ' + esc(sv.unit) + '</span></div></div>' +
            '<div class="kpi-cell" style="border:1px solid var(--border);border-radius:var(--r-sm)"><div class="kpi-label">Estimasi Selesai</div><div class="kpi-val">' + sv.etaHours + ' jam</div></div>' +
          '</div>' +
          '<div><div class="text-xs text-muted" style="font-weight:700;margin-bottom:6px">Cocok untuk jenis bahan:</div><p class="text-sm" style="margin:0">' + esc((sv.fabrics || []).join(' • ')) + '</p></div>' +
          '<div><div class="text-xs text-muted" style="font-weight:700;margin-bottom:8px">Tahapan pengerjaan atelier:</div>' +
            '<ol style="margin:0;padding-left:18px;font-size:0.9rem;color:var(--text-secondary)">' + (sv.steps || []).map(function (st) { return '<li style="margin-bottom:4px">' + esc(st) + '</li>'; }).join('') + '</ol></div>' +
          '<div class="btn-row">' +
            '<a class="btn btn-primary" href="' + BASE + 'pages/order-konsultasi.html?service=' + encodeURIComponent(sv.id) + '">Pesan Layanan Ini</a>' +
            '<a class="btn btn-secondary" href="' + BASE + 'pages/daftar-harga.html?service=' + encodeURIComponent(sv.id) + '">Hitung di Kalkulator</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div style="margin-top:52px"><h2 class="section-title" style="font-size:1.5rem">Layanan Perawatan Lainnya</h2><div class="grid-3">' + rel.map(serviceCardHtml).join('') + '</div></div>';
    bindCardActions(el);
  }

  // Signature Water-Fill Order Status Tracker
  function mountOrderTracker() {
    document.querySelectorAll('[data-order-tracker]').forEach(function (root) {
      const db = getDB();
      const lang = getLang();
      const sampleBtns = (db.orders || []).slice(0, 4).map(function (o) {
        return '<button type="button" class="btn btn-sm btn-secondary mono" data-sample-code="' + esc(o.code) + '">' + esc(o.code) + '</button>';
      }).join('');
      root.innerHTML =
        '<div class="water-tracker">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:14px">' +
            '<div><div class="eyebrow">' + (lang === 'en' ? 'LIVE TRACKER (DEMO)' : 'LACAK STATUS CUCIAN (DEMO)') + '</div><h3 style="margin:4px 0 0;font-size:1.35rem">' + (lang === 'en' ? 'Check your garment care progress' : 'Pantau progres cucian Anda dengan kode tiket') + '</h3></div>' +
            '<form class="btn-row" data-track-form style="flex:1;max-width:440px;justify-content:flex-end">' +
              '<input type="text" class="mono" data-track-input placeholder="CC-104201" value="CC-104201" style="flex:1;min-width:140px;padding:10px 12px;border-radius:var(--r-sm);border:1px solid var(--border-strong);background:var(--bg);color:var(--text)">' +
              '<button type="submit" class="btn btn-primary">' + (lang === 'en' ? 'Track' : 'Lacak') + '</button>' +
            '</form>' +
          '</div>' +
          '<div class="btn-row" style="margin-top:12px;gap:6px"><span class="text-xs text-muted">' + (lang === 'en' ? 'Try sample ticket:' : 'Coba kode contoh:') + '</span>' + sampleBtns + '</div>' +
          '<div data-track-output style="margin-top:16px"></div>' +
        '</div>';

      const input = root.querySelector('[data-track-input]');
      const out = root.querySelector('[data-track-output]');

      function renderCode(code) {
        const latestDb = getDB();
        const key = String(code || '').trim().toUpperCase();
        const ord = (latestDb.orders || []).find(function (o) { return o.code.toUpperCase() === key; });
        if (!ord) {
          out.innerHTML = '<div class="guide-tip">Kode <strong>' + esc(key || '-') + '</strong> belum ditemukan. Coba gunakan salah satu kode contoh di atas atau buat order baru di halaman Order &amp; Konsultasi.</div>';
          return;
        }
        const rawIdx = STAGES.findIndex(function (st) { return st.key === ord.status; });
        const idx = ord.status === 'selesai' ? 5 : (rawIdx >= 0 ? rawIdx : 0);
        const stage = STAGES[idx];
        const qtyTxt = ord.actualQty ? (ord.actualQty + ' (aktual)') : (ord.estQty + ' (estimasi)');
        const total = ord.finalTotal || ord.estTotal;
        out.innerHTML =
          '<div class="tracker-summary">' +
            '<div><span class="mono" style="font-weight:700;color:#DFC498">' + esc(ord.code) + '</span> &middot; <strong>' + esc(ord.serviceName) + '</strong><div class="text-xs text-muted">Pelanggan: ' + esc(ord.customerName) + ' &middot; Kurir: ' + esc(ord.courierName || 'Menunggu penugasan') + '</div></div>' +
            '<div style="text-align:right"><div class="mono" style="font-weight:700;color:#F2EFE9">' + fmtRp(total) + '</div><div class="text-xs text-muted">' + esc(qtyTxt) + ' &middot; ' + (ord.paymentStatus === 'paid' ? 'Lunas' : 'Menunggu Pembayaran') + '</div></div>' +
          '</div>' +
          '<div class="water-track" role="progressbar" aria-valuenow="' + stage.pct + '" aria-valuemin="0" aria-valuemax="100">' +
            '<div class="water-fill" style="width:0%"></div>' +
          '</div>' +
          '<div class="stage-steps">' + STAGES.map(function (st, i) {
            const cls = i < idx ? ' is-done' : (i === idx ? ' is-current' : '');
            return '<div class="stage-step' + cls + '">' + esc(lang === 'en' ? st.en : st.id) + '</div>';
          }).join('') + '</div>' +
          '<p class="text-sm text-secondary" style="margin:12px 0 0">' + esc(lang === 'en' ? stage.msgEn : stage.msgId) + (ord.status === 'selesai' ? ' (Order Selesai)' : '') + '</p>';
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            const fill = out.querySelector('.water-fill');
            if (fill) fill.style.width = stage.pct + '%';
          });
        });
      }

      root.querySelector('[data-track-form]').addEventListener('submit', function (e) {
        e.preventDefault();
        renderCode(input.value);
      });
      root.querySelectorAll('[data-sample-code]').forEach(function (b) {
        b.addEventListener('click', function () {
          const c = b.getAttribute('data-sample-code');
          input.value = c;
          renderCode(c);
        });
      });
      renderCode(input.value);
    });
  }

  // Interactive Laundry Cost Calculator
  function mountCalculator() {
    document.querySelectorAll('[data-cost-calc]').forEach(function (root) {
      const db = getDB();
      const svIdParam = new URLSearchParams(window.location.search).get('service');
      const svOpts = (db.services || []).map(function (s) {
        return '<option value="' + esc(s.id) + '"' + (s.id === svIdParam ? ' selected' : '') + '>' + esc(s.name) + ' — ' + fmtRp(s.price) + '/' + esc(s.unit) + '</option>';
      }).join('');
      const znOpts = (db.zones || []).map(function (z) {
        return '<option value="' + esc(z.id) + '">' + esc(z.name) + (z.fee === 0 ? ' (Gratis)' : ' (+' + fmtRp(z.fee) + ')') + '</option>';
      }).join('');
      root.innerHTML =
        '<div class="calc-ledger">' +
          '<div class="calc-inputs">' +
            '<div class="form-grid">' +
              '<div class="field"><label for="calc-sv">Pilih Layanan</label><select id="calc-sv">' + svOpts + '</select></div>' +
              '<div class="form-grid-2">' +
                '<div class="field"><label for="calc-qty">Perkiraan Jumlah (<span id="calc-unit">kg</span>)</label><input id="calc-qty" type="number" min="1" step="0.5" value="4"></div>' +
                '<div class="field"><label for="calc-zone">Zona Antar-Jemput</label><select id="calc-zone">' + znOpts + '</select></div>' +
              '</div>' +
              '<div class="form-grid-2">' +
                '<div class="field"><label for="calc-promo">Kode Promo (opsional)</label><input id="calc-promo" type="text" placeholder="CERITA15"></div>' +
                '<div class="field" style="align-content:end"><label style="display:flex;align-items:center;gap:8px;cursor:pointer;padding:11px 14px;border:1px solid var(--border-strong);border-radius:var(--r-xs)"><input id="calc-express" type="checkbox" style="width:auto"> Express Kilat (+50%)</label></div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="calc-slip">' +
            '<div>' +
              '<div class="eyebrow">Estimasi Atelier</div>' +
              '<div id="calc-total" style="font-family:var(--font-display);font-size:2.9rem;font-weight:500;color:#F2EFE9;margin:8px 0 12px;line-height:1">Rp0</div>' +
              '<div id="calc-breakdown" class="text-sm" style="display:grid;gap:6px;color:#C2CDD2"></div>' +
            '</div>' +
            '<div style="display:grid;gap:14px">' +
              '<div class="care-tag">Total akhir mengikuti timbangan digital aktual saat pakaian tiba di atelier.</div>' +
              '<a id="calc-order-link" class="btn btn-primary" href="' + BASE + 'pages/order-konsultasi.html">Lanjut Pesan Pickup</a>' +
            '</div>' +
          '</div>' +
        '</div>';

      const svEl = root.querySelector('#calc-sv');
      const qtyEl = root.querySelector('#calc-qty');
      const unitEl = root.querySelector('#calc-unit');
      const znEl = root.querySelector('#calc-zone');
      const prEl = root.querySelector('#calc-promo');
      const exEl = root.querySelector('#calc-express');
      const totalEl = root.querySelector('#calc-total');
      const bdEl = root.querySelector('#calc-breakdown');
      const linkEl = root.querySelector('#calc-order-link');

      function compute() {
        const sv = (db.services || []).find(function (x) { return x.id === svEl.value; }) || db.services[0];
        const zn = (db.zones || []).find(function (x) { return x.id === znEl.value; }) || db.zones[0];
        const minQ = Number(sv.minQty || 1);
        const qty = Math.max(minQ, Number(qtyEl.value || minQ));
        unitEl.textContent = sv.unit;
        const base = Math.round(sv.price * qty);
        const expFee = exEl.checked && sv.category !== 'express' ? Math.round(base * 0.5) : 0;
        const shipFee = (sv.unit === 'kg' && qty >= zn.minFree) ? 0 : Number(zn.fee || 0);
        const code = (prEl.value || '').trim().toUpperCase();
        const promo = (db.promos || []).find(function (p) { return p.active && p.code.toUpperCase() === code; });
        let disc = 0;
        let promoNote = '';
        if (code && promo) {
          if (base + expFee >= promo.minOrder) {
            disc = Math.round((base + expFee) * (promo.percent / 100));
            promoNote = 'Diskon ' + promo.code + ' (-' + promo.percent + '%)';
          } else {
            promoNote = 'Min. transaksi ' + fmtRp(promo.minOrder) + ' untuk ' + promo.code;
          }
        } else if (code) {
          promoNote = 'Kode promo tidak ditemukan.';
        }
        const grand = Math.max(0, base + expFee + shipFee - disc);
        totalEl.textContent = fmtRp(grand);
        bdEl.innerHTML =
          '<div>Biaya dasar (' + qty + ' ' + esc(sv.unit) + ' &times; ' + fmtRp(sv.price) + '): <strong>' + fmtRp(base) + '</strong></div>' +
          (expFee ? '<div>Prioritas Express (+50%): <strong>' + fmtRp(expFee) + '</strong></div>' : '') +
          '<div>Antar-jemput (' + esc(zn.name) + '): <strong>' + (shipFee === 0 ? 'Gratis' : fmtRp(shipFee)) + '</strong></div>' +
          (disc ? '<div style="color:var(--success)">' + esc(promoNote) + ': <strong>-' + fmtRp(disc) + '</strong></div>' : (promoNote ? '<div class="text-xs text-muted">' + esc(promoNote) + '</div>' : ''));
        linkEl.setAttribute('href', BASE + 'pages/order-konsultasi.html?service=' + encodeURIComponent(sv.id) + '&qty=' + encodeURIComponent(qty) + (exEl.checked ? '&express=1' : '') + (code ? '&promo=' + encodeURIComponent(code) : ''));
      }
      [svEl, qtyEl, znEl, prEl, exEl].forEach(function (el) {
        el.addEventListener('input', compute);
        el.addEventListener('change', compute);
      });
      compute();
    });
  }

  // Price table on daftar-harga.html
  function mountPriceTable() {
    const el = document.getElementById('price-table-body');
    if (!el) return;
    const db = getDB();
    el.innerHTML = (db.services || []).map(function (s) {
      return '<tr><td><strong>' + esc(s.name) + '</strong><div class="text-xs text-muted">' + esc(s.category) + '</div></td>' +
        '<td class="mono" style="color:var(--accent);font-weight:700">' + fmtRp(s.price) + ' / ' + esc(s.unit) + '</td>' +
        '<td class="mono">' + s.minQty + ' ' + esc(s.unit) + '</td>' +
        '<td class="mono">' + s.etaHours + ' jam</td>' +
        '<td><a class="btn btn-sm btn-secondary" href="' + BASE + 'pages/order-konsultasi.html?service=' + encodeURIComponent(s.id) + '">Pesan</a></td></tr>';
    }).join('');
  }

  // Order & Konsultasi Form (anti-spam math captcha + honeypot + courier conflict check)
  function mountOrderForm() {
    const form = document.getElementById('cc-order-form');
    if (!form || form.dataset.bound) return;
    form.dataset.bound = '1';
    const db = getDB();
    const params = new URLSearchParams(window.location.search);
    const svSel = form.querySelector('#ord-service');
    if (svSel) {
      svSel.innerHTML = (db.services || []).map(function (s) {
        return '<option value="' + esc(s.id) + '"' + (s.id === params.get('service') ? ' selected' : '') + '>' + esc(s.name) + ' (' + fmtRp(s.price) + '/' + esc(s.unit) + ')</option>';
      }).join('');
    }
    const qtyEl = form.querySelector('#ord-qty');
    if (qtyEl && params.get('qty')) qtyEl.value = params.get('qty');
    const exEl = form.querySelector('#ord-express');
    if (exEl && params.get('express') === '1') exEl.checked = true;
    const prEl = form.querySelector('#ord-promo');
    if (prEl && params.get('promo')) prEl.value = params.get('promo');
    const dtEl = form.querySelector('#ord-date');
    if (dtEl && !dtEl.value) dtEl.value = new Date().toISOString().slice(0, 10);

    // Math captcha
    const a = 3 + Math.floor(Math.random() * 6);
    const b = 2 + Math.floor(Math.random() * 5);
    const capQ = form.querySelector('#ord-cap-q');
    const capIn = form.querySelector('#ord-cap-ans');
    if (capQ) capQ.textContent = a + ' + ' + b;

    const resultBox = document.getElementById('ord-result');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if ((form.querySelector('#ord-hp') || {}).value) return; // Honeypot
      if (capIn && Number(capIn.value) !== (a + b)) {
        toast('Jawaban verifikasi sederhana belum tepat.', true);
        return;
      }
      const latestDb = getDB();
      const sv = (latestDb.services || []).find(function (x) { return x.id === svSel.value; }) || latestDb.services[0];
      const name = form.querySelector('#ord-name').value.trim();
      const phone = form.querySelector('#ord-phone').value.trim();
      const addr = form.querySelector('#ord-address').value.trim();
      const date = form.querySelector('#ord-date').value;
      const slot = form.querySelector('#ord-slot').value;
      const qty = Math.max(Number(sv.minQty || 1), Number(qtyEl.value || sv.minQty || 1));
      const isExp = !!(exEl && exEl.checked);
      const notes = form.querySelector('#ord-notes').value.trim();
      if (!name || !phone || !addr || !date) {
        toast('Mohon lengkapi nama, WhatsApp, alamat, dan tanggal jemput.', true);
        return;
      }
      // Assign free courier slot (conflict checker)
      const busy = (latestDb.orders || []).filter(function (o) {
        return o.pickupDate === date && o.pickupSlot === slot && (o.status === 'order' || o.status === 'dijemput');
      }).map(function (o) { return o.courierName; });
      const activeCouriers = (latestDb.couriers || []).filter(function (c) { return c.active; });
      const freeCourier = activeCouriers.find(function (c) { return busy.indexOf(c.name) < 0; });
      const assigned = freeCourier ? freeCourier.name : (activeCouriers[0] ? activeCouriers[0].name : 'Kurir Piket');

      let base = Math.round(sv.price * qty);
      if (isExp && sv.category !== 'express') base = Math.round(base * 1.5);
      const codePromo = (prEl ? prEl.value : '').trim().toUpperCase();
      const promo = (latestDb.promos || []).find(function (p) { return p.active && p.code.toUpperCase() === codePromo && base >= p.minOrder; });
      if (promo) base = Math.round(base * (1 - promo.percent / 100));

      const code = 'CC-' + String(Math.floor(100000 + Math.random() * 899999));
      const newOrd = {
        id: 'ord-' + Date.now(),
        code: code,
        serviceId: sv.id,
        serviceName: sv.name,
        customerName: name,
        customerPhone: phone,
        address: addr,
        pickupDate: date,
        pickupSlot: slot,
        courierName: assigned,
        estQty: qty,
        actualQty: null,
        estTotal: base,
        finalTotal: null,
        isExpress: isExp,
        status: 'order',
        paymentStatus: 'pending',
        notes: notes,
        createdAt: new Date().toISOString()
      };
      latestDb.orders = [newOrd].concat(latestDb.orders || []);
      latestDb.logs = [{ id: 'lg-' + Date.now(), time: new Date().toLocaleString('id-ID'), actor: 'Publik', text: 'Order baru ' + code + ' (' + name + ') dijadwalkan ' + date + ' ' + slot + '.' }].concat(latestDb.logs || []);
      saveDB(latestDb);

      const waMsg = encodeURIComponent('Halo Cuci Cerita! Saya baru membuat order ' + code + ' (' + sv.name + ', est. ' + qty + ' ' + sv.unit + ') atas nama ' + name + ' untuk pickup ' + date + ' slot ' + slot + '. Alamat: ' + addr);
      if (resultBox) {
        resultBox.style.display = 'block';
        resultBox.innerHTML =
          '<div class="guide-tip" style="margin-bottom:14px">' +
            '<strong>Order berhasil tercatat! (Mode Demo)</strong><br>' +
            'Kode Lacak: <span class="mono" style="font-weight:700;color:var(--accent)">' + esc(code) + '</span> &bull; Estimasi: <strong>' + fmtRp(base) + '</strong><br>' +
            'Kurir terjadwal: <strong>' + esc(assigned) + '</strong> (' + esc(date) + ', ' + esc(slot) + ')' +
            (!freeCourier ? '<br><span class="text-xs" style="color:var(--warning)">Catatan: seluruh kurir memiliki antrean di jam tersebut, admin akan mengonfirmasi ulang slot terbaik.</span>' : '') +
          '</div>' +
          '<div class="btn-row">' +
            '<a class="btn btn-primary" target="_blank" rel="noopener" href="https://wa.me/' + esc((latestDb.settings || {}).whatsapp || '6281200001190') + '?text=' + waMsg + '">Konfirmasi via WhatsApp</a>' +
            '<a class="btn btn-secondary" href="' + BASE + 'pages/alur-pemesanan.html">Lacak Kode di Bilah Proses</a>' +
          '</div>';
      }
      toast('Order ' + code + ' tersimpan! Gunakan kode tersebut untuk melacak cucian.');
      form.reset();
      if (dtEl) dtEl.value = date;
    });
  }

  // Gallery filter + Lightbox
  function mountGallery() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;
    const db = getDB();
    const tabs = document.querySelectorAll('[data-gal-cat]');
    function render(cat) {
      const items = (db.gallery || []).filter(function (g) { return cat === 'all' || g.cat === cat; });
      grid.innerHTML = items.map(function (g, i) {
        return '<button type="button" class="gallery-tile" data-lb-idx="' + i + '">' +
          '<div class="card-media" style="aspect-ratio:4/3"><img src="' + esc(assetUrl(g.img)) + '" alt="' + esc(g.title) + '" loading="lazy"></div>' +
          '<div><div class="gallery-tile-cat">' + esc(g.cat) + '</div><div class="gallery-tile-title">' + esc(g.title) + '</div></div>' +
        '</button>';
      }).join('');
      grid.querySelectorAll('[data-lb-idx]').forEach(function (b) {
        b.addEventListener('click', function () {
          const item = items[Number(b.getAttribute('data-lb-idx'))];
          if (!item) return;
          createModal('cc-lb-modal', item.title, '<img src="' + esc(assetUrl(item.img)) + '" alt="' + esc(item.title) + '" style="width:100%;border-radius:var(--r-md)">');
        });
      });
    }
    tabs.forEach(function (t) {
      if (t.dataset.bound) return;
      t.dataset.bound = '1';
      t.addEventListener('click', function () {
        tabs.forEach(function (x) { x.classList.remove('is-active'); });
        t.classList.add('is-active');
        render(t.getAttribute('data-gal-cat'));
      });
    });
    render('all');
  }

  // Video slots (max 3)
  function mountVideos() {
    const el = document.getElementById('video-showcase');
    if (!el) return;
    const db = getDB();
    el.innerHTML = (db.videos || []).slice(0, 3).map(function (v) {
      return '<div class="service-card">' +
        '<div class="card-media"><img src="' + esc(assetUrl(v.poster)) + '" alt="' + esc(v.title) + '" loading="lazy"></div>' +
        '<div class="card-body"><div class="eyebrow">DOKUMENTASI ATELIER</div><h3 class="card-title">' + esc(v.title) + '</h3><p class="text-sm text-secondary" style="margin:0">' + esc(v.desc) + '</p>' +
        (v.url ? '<a class="btn btn-sm btn-secondary" target="_blank" rel="noopener" href="' + esc(v.url) + '" style="margin-top:auto">Putar Video</a>' : '<span class="text-xs text-muted" style="margin-top:auto">Slot video siap diisi di Panel Admin &rarr; Konten CMS</span>') +
        '</div></div>';
    }).join('');
  }

  // Promos, Zones, Standards, Plans, Testimonials, FAQs
  function mountContentLists() {
    const db = getDB();
    const prEl = document.getElementById('promo-list');
    if (prEl) {
      prEl.innerHTML = (db.promos || []).filter(function (p) { return p.active; }).map(function (p) {
        return '<div class="card" style="gap:10px">' +
          '<div class="eyebrow">VOUCHER AKTIF &bull; S.D. ' + esc(p.validUntil) + '</div>' +
          '<h3 class="card-title">' + esc(p.title) + '</h3>' +
          '<p class="text-sm text-secondary" style="margin:0">' + esc(p.desc || '') + ' Min. transaksi ' + fmtRp(p.minOrder) + '.</p>' +
          '<div class="price-row"><span class="mono" style="font-size:1.1rem;font-weight:700;color:var(--accent)">' + esc(p.code) + '</span>' +
          '<button type="button" class="btn btn-sm btn-secondary" data-copy-code="' + esc(p.code) + '">Salin Kode</button></div>' +
        '</div>';
      }).join('');
      prEl.querySelectorAll('[data-copy-code]').forEach(function (b) {
        b.addEventListener('click', function () {
          const c = b.getAttribute('data-copy-code');
          if (navigator.clipboard) navigator.clipboard.writeText(c).catch(function () {});
          toast('Kode promo ' + c + ' disalin.');
        });
      });
    }

    const znEl = document.getElementById('zones-table');
    if (znEl) {
      znEl.innerHTML = (db.zones || []).map(function (z) {
        return '<tr><td><strong>' + esc(z.name) + '</strong></td><td class="mono">' + (z.fee === 0 ? 'Gratis' : fmtRp(z.fee)) + '</td><td class="mono">Min. ' + z.minFree + ' kg</td><td>' + esc(z.eta) + '</td><td>' + esc(z.courier) + '</td></tr>';
      }).join('');
    }

    const crEl = document.getElementById('couriers-grid');
    if (crEl) {
      crEl.innerHTML = (db.couriers || []).map(function (c) {
        return '<div class="card" style="gap:6px"><div class="eyebrow">' + (c.active ? 'KURIR AKTIF' : 'LIBUR') + '</div><h3 class="card-title">' + esc(c.name) + '</h3><div class="text-sm text-secondary">Area: ' + esc(c.zone) + '</div><div class="text-xs text-muted mono">' + esc(c.vehicle) + '</div></div>';
      }).join('');
    }

    const stdEl = document.getElementById('standards-grid');
    if (stdEl) {
      stdEl.innerHTML = (db.standards || []).map(function (st) {
        return '<article class="service-card"><div class="card-media"><img src="' + esc(assetUrl(st.image)) + '" alt="' + esc(st.title) + '" loading="lazy"></div><div class="card-body"><div class="eyebrow mono">' + esc(st.code) + '</div><h3 class="card-title">' + esc(st.title) + '</h3><p class="text-sm text-secondary" style="margin:0">' + esc(st.desc) + '</p></div></article>';
      }).join('');
    }

    const plEl = document.getElementById('plans-grid');
    if (plEl) {
      plEl.innerHTML = (db.plans || []).map(function (pl, i) {
        return '<div class="card" style="gap:14px;' + (i === 1 ? 'border-color:var(--accent)' : '') + '">' +
          '<div class="eyebrow">' + (i === 1 ? 'PALING POPULER' : 'LANGGANAN BULANAN') + '</div>' +
          '<h3 class="card-title" style="font-size:1.3rem">' + esc(pl.name) + '</h3>' +
          '<div class="price-val" style="font-size:1.5rem">' + fmtRp(pl.monthlyFee) + '<span class="price-unit"> / bulan</span></div>' +
          '<div class="care-tag">Kuota ' + pl.quotaKg + ' kg / bulan</div>' +
          '<ul style="margin:0;padding-left:18px;font-size:0.88rem;color:var(--text-secondary);display:grid;gap:6px">' + (pl.perks || []).map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ul>' +
          '<a class="btn ' + (i === 1 ? 'btn-primary' : 'btn-secondary') + '" style="margin-top:auto" href="' + BASE + 'pages/order-konsultasi.html">Daftar Langganan</a>' +
        '</div>';
      }).join('');
    }

    const tsEl = document.getElementById('testimonials-grid');
    if (tsEl) {
      tsEl.innerHTML = (db.testimonials || []).map(function (t) {
        return '<figure class="quote-cell" style="margin:0"><div class="eyebrow eyebrow-plain">' + esc(t.service) + '</div><blockquote class="quote-text">&ldquo;' + esc(t.text) + '&rdquo;</blockquote><figcaption class="quote-author"><strong>' + esc(t.name) + '</strong> &middot; ' + esc(t.role) + '</figcaption></figure>';
      }).join('');
    }

    const faqEl = document.getElementById('faq-list');
    if (faqEl) {
      faqEl.innerHTML = (db.faqs || []).map(function (f, i) {
        return '<div class="faq-item' + (i === 0 ? ' is-open' : '') + '"><button type="button" class="faq-btn"><span>' + esc(f.q) + '</span><span class="faq-plus">+</span></button><div class="faq-body">' + esc(f.a) + '</div></div>';
      }).join('');
      faqEl.querySelectorAll('.faq-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          b.parentElement.classList.toggle('is-open');
        });
      });
    }
  }

  function mountContactForm() {
    const form = document.getElementById('cc-contact-form');
    if (!form || form.dataset.bound) return;
    form.dataset.bound = '1';
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const db = getDB();
      const name = form.querySelector('#ct-name').value.trim();
      const msg = form.querySelector('#ct-msg').value.trim();
      if (!name || !msg) { toast('Isi nama dan pesan Anda.', true); return; }
      const url = 'https://wa.me/' + ((db.settings || {}).whatsapp || '6281200001190') + '?text=' + encodeURIComponent('Halo Cuci Cerita, saya ' + name + '. ' + msg);
      const out = document.getElementById('ct-result');
      if (out) out.innerHTML = '<div class="guide-tip">Pesan siap dikirim: <a class="btn btn-sm btn-primary" target="_blank" rel="noopener" href="' + esc(url) + '" style="margin-left:8px">Buka WhatsApp</a></div>';
      toast('Tautan WhatsApp siap dikirim.');
    });
  }

  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal-item');
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach(function (el) { el.classList.add('visible'); });
      return;
    }
    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    items.forEach(function (el) { obs.observe(el); });
  }

  function mountAll() {
    applySettingsToDom();
    mountFeatured();
    mountCatalog();
    mountDetail();
    mountOrderTracker();
    mountCalculator();
    mountPriceTable();
    mountOrderForm();
    mountGallery();
    mountVideos();
    mountContentLists();
    mountContactForm();
    renderCompareTray();
    updateHeaderCounts();
    initScrollReveal();
  }

  document.addEventListener('DOMContentLoaded', function () {
    setTheme(getTheme());
    applyLanguage(getLang());
    markActiveNav();
    bindShellEvents();
    mountAll();
  });
})();
