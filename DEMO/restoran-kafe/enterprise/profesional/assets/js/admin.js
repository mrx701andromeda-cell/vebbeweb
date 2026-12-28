/* ==========================================================================
   TEMU RASA — Pure Vanilla JavaScript Admin CMS & Usage Handbook
   11 Full Operational Modules + Built-in Panduan Penggunaan + Real SEO Auditor
   + Offline Vector SVG QR Generator + Canvas WebP Compressor + SQL/JSON Export
   ========================================================================== */
(function () {
  'use strict';

  var DB_KEY = 'temu_rasa_db_v2';
  var AUTH_KEY = 'temu_rasa_admin_auth';
  var CHECK_KEY = 'temu_rasa_qs_checks';
  var THEME_KEY = 'temu_rasa_theme';
  var L = window.TemuLogic;
  var GUIDE = window.TEMU_ADMIN_GUIDE;

  // Auth guard + 30-min idle expiry
  var authRaw = sessionStorage.getItem(AUTH_KEY);
  if (!authRaw) {
    window.location.href = 'login.html';
    return;
  }
  try {
    var authObj = JSON.parse(authRaw);
    if (Date.now() - authObj.ts > 30 * 60 * 1000) {
      sessionStorage.removeItem(AUTH_KEY);
      window.location.href = 'login.html';
      return;
    }
    authObj.ts = Date.now();
    sessionStorage.setItem(AUTH_KEY, JSON.stringify(authObj));
  } catch (e) {
    window.location.href = 'login.html';
    return;
  }

  function loadDb() {
    try {
      var raw = localStorage.getItem(DB_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return JSON.parse(JSON.stringify(window.TEMU_INITIAL_DB));
  }

  function saveDb(msg) {
    localStorage.setItem(DB_KEY, JSON.stringify(DB));
    if (msg) {
      DB.logs.unshift({ time: new Date().toISOString().slice(0, 16).replace('T', ' '), action: msg, actor: 'Admin Demo' });
      localStorage.setItem(DB_KEY, JSON.stringify(DB));
    }
  }

  var DB = loadDb();
  var activeView = 'dashboard';
  var guideOpen = false;
  var selectedSeoIdx = 0;
  var selectedTableId = (DB.tables[0] && DB.tables[0].id) || 'M-01';
  var guideTab = 'modules';

  if (localStorage.getItem(THEME_KEY) === 'dark') document.documentElement.classList.add('dark');

  function toast(msg, isError) {
    var wrap = document.getElementById('toast-container');
    var el = document.createElement('div');
    el.className = 'toast' + (isError ? ' is-error' : '');
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3200);
  }

  function downloadFile(name, content, mime) {
    var blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* ---------- Sidebar Navigation ---------- */
  var NAV_GROUPS = [
    {
      label: 'Utama',
      items: [
        { id: 'dashboard', label: 'Ringkasan Dashboard' },
        { id: 'guide', label: 'Panduan Penggunaan' },
      ],
    },
    {
      label: 'Operasional',
      items: [
        { id: 'menu', label: 'Menu & Stok' },
        { id: 'reservations', label: 'Reservasi Meja' },
        { id: 'orders', label: 'Pesanan WhatsApp' },
        { id: 'tables', label: 'Meja & Kapasitas' },
        { id: 'catering', label: 'Catering & Pesan' },
      ],
    },
    {
      label: 'Pertumbuhan & SEO',
      items: [
        { id: 'promos', label: 'Promo, Galeri & Video' },
        { id: 'reviews', label: 'Ulasan & FAQ' },
        { id: 'qr', label: 'Generator QR Menu' },
        { id: 'seo', label: 'Manajemen SEO' },
      ],
    },
    {
      label: 'Sistem',
      items: [
        { id: 'settings', label: 'Pengaturan & Cadangan' },
      ],
    },
  ];

  function renderNav() {
    var newRes = DB.reservations.filter(function (r) { return r.status === 'Menunggu Konfirmasi'; }).length;
    var newMsg = DB.messages.filter(function (m) { return m.status === 'Baru'; }).length + DB.cateringRequests.filter(function (c) { return c.status === 'Baru'; }).length;

    document.getElementById('admin-nav').innerHTML = NAV_GROUPS.map(function (g) {
      return '<div class="admin-nav-group">' + g.label + '</div>' +
        g.items.map(function (it) {
          var badge = '';
          if (it.id === 'reservations' && newRes > 0) badge = '<span class="font-mono text-xs">' + newRes + '</span>';
          if (it.id === 'catering' && newMsg > 0) badge = '<span class="font-mono text-xs">' + newMsg + '</span>';
          return '<button type="button" class="admin-nav-btn' + (activeView === it.id ? ' is-active' : '') + '" data-view="' + it.id + '"><span>' + it.label + '</span>' + badge + '</button>';
        }).join('');
    }).join('');

    document.querySelectorAll('#admin-nav [data-view]').forEach(function (b) {
      b.onclick = function () {
        activeView = b.dataset.view;
        guideOpen = false;
        closeMobileSidebar();
        renderAll();
      };
    });
  }

  function closeMobileSidebar() {
    document.getElementById('admin-sidebar').classList.remove('is-open');
    document.getElementById('admin-backdrop').classList.remove('is-open');
  }

  function contextBanner(key) {
    var m = GUIDE.modules[key];
    if (!m || key === 'guide') return '';
    return '<div class="guide-context-banner">' +
      '<div style="flex:1;min-width:240px;">' +
        '<div class="font-mono text-xs text-brass">Panduan Singkat Modul · ' + L.escapeHtml(m.title) + '</div>' +
        '<p class="text-sm mt-1"><strong>Apa ini:</strong> ' + L.escapeHtml(m.what) + ' ' + L.escapeHtml(m.use) + '</p>' +
        (guideOpen ? '<p class="text-sm mt-2"><strong>Kapan dipakai:</strong> ' + L.escapeHtml(m.when) + '<br><strong>Cara pakai:</strong> ' + L.escapeHtml(m.steps) + '<br><strong>Tip:</strong> ' + L.escapeHtml(m.tip) + '</p>' : '') +
      '</div>' +
      '<div class="flex gap-2">' +
        '<button type="button" class="btn btn-outline btn-sm" id="toggle-inline-guide">' + (guideOpen ? 'Tutup Detail' : '? Cara Pakai') + '</button>' +
        '<button type="button" class="btn btn-ghost btn-sm" id="open-full-guide">Buku Panduan →</button>' +
      '</div>' +
    '</div>';
  }

  function bindGuideBanner() {
    var t = document.getElementById('toggle-inline-guide');
    var f = document.getElementById('open-full-guide');
    if (t) t.onclick = function () { guideOpen = !guideOpen; renderAll(); };
    if (f) f.onclick = function () { activeView = 'guide'; renderAll(); };
  }

  function renderAll() {
    renderNav();
    var m = GUIDE.modules[activeView] || { title: 'Dashboard' };
    document.getElementById('admin-page-title').textContent = m.title;
    var root = document.getElementById('admin-content');
    var html = contextBanner(activeView);

    if (activeView === 'dashboard') html += viewDashboard();
    else if (activeView === 'guide') html += viewGuide();
    else if (activeView === 'menu') html += viewMenu();
    else if (activeView === 'reservations') html += viewReservations();
    else if (activeView === 'orders') html += viewOrders();
    else if (activeView === 'tables') html += viewTables();
    else if (activeView === 'catering') html += viewCatering();
    else if (activeView === 'promos') html += viewPromos();
    else if (activeView === 'reviews') html += viewReviews();
    else if (activeView === 'qr') html += viewQr();
    else if (activeView === 'seo') html += viewSeo();
    else if (activeView === 'settings') html += viewSettings();

    root.innerHTML = html;
    bindGuideBanner();
    bindViewHandlers();
  }

  /* ---------- 1. DASHBOARD ---------- */
  function viewDashboard() {
    var activeMenus = DB.menus.filter(function (m) { return !m.deleted; });
    var soldOut = activeMenus.filter(function (m) { return !m.available; });
    var avgSeo = Math.round(DB.seoPages.reduce(function (s, p) { return s + L.calculateSeoAudit(p).score; }, 0) / DB.seoPages.length);
    var chartData = [14, 18, 12, 22, 25, 19, 29, 24, 31, 28, 35, 32, 38, 30, 42];
    var maxV = 45;
    var pts = chartData.map(function (v, i) { return (i * 42 + 12) + ',' + (130 - Math.round((v / maxV) * 105)); }).join(' ');

    return '<div class="kpi-strip" style="background:var(--surface);border:1px solid var(--border);margin-bottom:28px;">' +
      '<div class="kpi-cell"><div class="kpi-value">' + DB.reservations.length + '</div><div class="kpi-label">Total Reservasi (Contoh)</div></div>' +
      '<div class="kpi-cell"><div class="kpi-value">' + DB.orders.length + '</div><div class="kpi-label">Pesanan WhatsApp</div></div>' +
      '<div class="kpi-cell"><div class="kpi-value" style="color:' + (soldOut.length ? 'var(--danger)' : 'var(--success)') + ';">' + soldOut.length + '</div><div class="kpi-label">Menu Sedang Habis</div></div>' +
      '<div class="kpi-cell"><div class="kpi-value">' + avgSeo + '</div><div class="kpi-label">Rata-rata Skor SEO / 100</div></div>' +
    '</div>' +
    '<div class="grid-2" style="gap:24px;">' +
      '<div class="admin-panel">' +
        '<div class="font-mono text-xs text-brass">Tren 30 Hari (Data Contoh)</div>' +
        '<h2 style="font-size:1.55rem;margin-top:4px;">Aktivitas Reservasi &amp; Pesanan</h2>' +
        '<svg viewBox="0 0 620 150" style="width:100%;height:auto;margin-top:18px;" aria-label="Grafik tren reservasi 30 hari">' +
          '<line x1="12" y1="130" x2="600" y2="130" stroke="var(--border)" stroke-width="1"/>' +
          '<line x1="12" y1="78" x2="600" y2="78" stroke="var(--border)" stroke-dasharray="4 4"/>' +
          '<line x1="12" y1="26" x2="600" y2="26" stroke="var(--border)" stroke-dasharray="4 4"/>' +
          '<polyline fill="none" stroke="var(--brass)" stroke-width="2.5" points="' + pts + '"/>' +
          chartData.map(function (v, i) { return '<circle cx="' + (i * 42 + 12) + '" cy="' + (130 - Math.round((v / maxV) * 105)) + '" r="3.2" fill="var(--brand)"/>'; }).join('') +
        '</svg>' +
      '</div>' +
      '<div class="admin-panel">' +
        '<div class="font-mono text-xs text-brass">Tindak Lanjut Terdekat</div>' +
        '<h2 style="font-size:1.55rem;margin:4px 0 14px;">Reservasi Terbaru</h2>' +
        DB.reservations.slice(0, 4).map(function (r) {
          return '<div style="padding:12px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;gap:12px;align-items:center;">' +
            '<div><div style="font-weight:600;font-size:13.5px;">' + L.escapeHtml(r.name) + '</div><div class="text-xs text-muted">' + r.date + ' · ' + r.time + ' · ' + L.escapeHtml(r.areaName) + '</div></div>' +
            '<span class="font-mono text-xs text-brass">' + L.escapeHtml(r.status) + '</span>' +
          '</div>';
        }).join('') +
        (soldOut.length ? '<p class="text-xs mt-3" style="color:var(--danger);"><strong>Perhatian Stok Habis:</strong> ' + soldOut.map(function (s) { return L.escapeHtml(s.nameId); }).join(', ') + '</p>' : '') +
      '</div>' +
    '</div>' +
    '<div class="admin-panel mt-4" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;">' +
      '<div><strong>Baru pertama kali menggunakan Panel Admin?</strong><p class="text-sm text-secondary mt-1">Buka Buku Panduan Penggunaan untuk memahami setiap bagian dan kegunaannya dalam bahasa sehari-hari.</p></div>' +
      '<button type="button" class="btn btn-primary btn-sm" id="dash-open-guide">Buka Panduan Penggunaan</button>' +
    '</div>';
  }

  /* ---------- 2. PANDUAN PENGGUNAAN ---------- */
  function viewGuide() {
    var checks = {};
    try { checks = JSON.parse(localStorage.getItem(CHECK_KEY) || '{}'); } catch (e) {}
    return '<div class="admin-panel mb-4">' +
      '<span class="kicker">Alur Kerja Restoran</span>' +
      '<h2 class="mt-2" style="font-size:1.85rem;">Dari pesanan masuk sampai selesai</h2>' +
      '<div class="steps-grid mt-4">' +
        GUIDE.workflow.map(function (w) {
          return '<div class="step-card"><div class="font-mono text-xs text-brass">' + w.step + '</div><h3 class="mt-1" style="font-size:1.3rem;">' + w.title + '</h3><p class="text-sm text-secondary mt-1">' + w.desc + '</p></div>';
        }).join('') +
      '</div>' +
    '</div>' +
    '<div class="filter-tabs mb-4">' +
      '<button type="button" class="filter-tab' + (guideTab === 'modules' ? ' is-active' : '') + '" data-gtab="modules">Penjelasan Semua Modul</button>' +
      '<button type="button" class="filter-tab' + (guideTab === 'checklist' ? ' is-active' : '') + '" data-gtab="checklist">Daftar Cek Mulai Cepat</button>' +
      '<button type="button" class="filter-tab' + (guideTab === 'glossary' ? ' is-active' : '') + '" data-gtab="glossary">Kamus Istilah CMS &amp; SEO</button>' +
    '</div>' +
    (guideTab === 'modules'
      ? '<div class="grid-2">' + Object.keys(GUIDE.modules).map(function (k) {
          var m = GUIDE.modules[k];
          return '<article class="admin-panel">' +
            '<div class="font-mono text-xs text-brass">Modul Admin</div>' +
            '<h3 class="mt-1" style="font-size:1.5rem;">' + L.escapeHtml(m.title) + '</h3>' +
            '<div class="text-sm mt-3" style="display:flex;flex-direction:column;gap:8px;line-height:1.6;">' +
              '<div><strong>Apa ini?</strong> ' + L.escapeHtml(m.what) + '</div>' +
              '<div><strong>Kegunaannya apa?</strong> ' + L.escapeHtml(m.use) + '</div>' +
              '<div><strong>Kapan digunakan?</strong> ' + L.escapeHtml(m.when) + '</div>' +
              '<div><strong>Cara pakai singkat:</strong> ' + L.escapeHtml(m.steps) + '</div>' +
              '<div class="text-xs text-muted"><strong>Tip:</strong> ' + L.escapeHtml(m.tip) + '</div>' +
            '</div>' +
            '<button type="button" class="btn btn-outline btn-sm mt-3" data-jump="' + k + '">Buka Modul Ini →</button>' +
          '</article>';
        }).join('') + '</div>'
      : guideTab === 'checklist'
      ? '<div class="admin-panel"><h3 class="mb-3" style="font-size:1.5rem;">Checklist Persiapan Sebelum Publikasi</h3>' +
        GUIDE.quickStart.map(function (q) {
          return '<label style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--border);cursor:pointer;">' +
            '<input type="checkbox" data-qs="' + q.id + '"' + (checks[q.id] ? ' checked' : '') + ' style="width:18px;height:18px;" />' +
            '<span style="' + (checks[q.id] ? 'text-decoration:line-through;color:var(--ink-muted);' : '') + '">' + L.escapeHtml(q.label) + '</span>' +
          '</label>';
        }).join('') + '</div>'
      : '<div class="admin-panel"><div class="grid-2">' + GUIDE.glossary.map(function (g) {
          return '<div style="padding:14px 0;border-bottom:1px solid var(--border);"><strong style="font-size:14.5px;">' + L.escapeHtml(g.term) + '</strong><p class="text-sm text-secondary mt-1">' + L.escapeHtml(g.def) + '</p></div>';
        }).join('') + '</div></div>');
  }

  /* ---------- 3. MENU & STOK ---------- */
  function viewMenu() {
    var list = DB.menus.filter(function (m) { return !m.deleted; });
    return '<div class="admin-panel mb-4">' +
      '<h3 style="font-size:1.4rem;">Tambah Menu Baru</h3>' +
      '<form id="add-menu-form" class="grid-3 mt-3" style="gap:12px;align-items:end;">' +
        '<div class="field"><label for="nm-name">Nama Hidangan *</label><input id="nm-name" class="input" required placeholder="Contoh: Ayam Taliwang Asap" /></div>' +
        '<div class="field"><label for="nm-type">Jenis</label><select id="nm-type" class="select"><option value="food">Makanan</option><option value="drink">Minuman</option></select></div>' +
        '<div class="field"><label for="nm-price">Harga (Rp) *</label><input id="nm-price" type="number" class="input tabular-nums" required value="95000" /></div>' +
        '<div class="field"><label for="nm-cat">Kategori</label><input id="nm-cat" class="input" value="Hidangan Utama" /></div>' +
        '<div class="field"><label for="nm-desc">Deskripsi Singkat</label><input id="nm-desc" class="input" placeholder="Deskripsi cita rasa..." /></div>' +
        '<div><button type="submit" class="btn btn-primary w-full">+ Tambah Menu</button></div>' +
      '</form>' +
    '</div>' +
    '<div class="table-wrap"><table class="data-table"><thead><tr><th>No.</th><th>Nama Menu</th><th>Kategori</th><th>Harga</th><th>Stok</th><th>Aksi</th></tr></thead><tbody>' +
    list.map(function (m) {
      return '<tr>' +
        '<td class="font-mono text-xs">' + L.escapeHtml(m.no) + '</td>' +
        '<td><strong>' + L.escapeHtml(m.nameId) + '</strong><div class="text-xs text-muted">' + (m.type === 'food' ? 'Makanan' : 'Minuman') + '</div></td>' +
        '<td>' + L.escapeHtml(m.category) + '</td>' +
        '<td class="font-mono tabular-nums">' + L.formatRupiah(m.price) + '</td>' +
        '<td><button type="button" class="btn btn-sm ' + (m.available ? 'btn-outline' : 'btn-brass') + '" data-toggle-avail="' + m.id + '">' + (m.available ? 'Tersedia' : 'Habis') + '</button></td>' +
        '<td><button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger);" data-del-menu="' + m.id + '">Hapus</button></td>' +
      '</tr>';
    }).join('') + '</tbody></table></div>';
  }

  /* ---------- 4. RESERVASI ---------- */
  function viewReservations() {
    return '<div class="flex justify-between items-center mb-3 flex-wrap gap-2">' +
      '<div class="text-sm text-secondary">' + DB.reservations.length + ' reservasi tercatat (pencegahan jadwal ganda aktif).</div>' +
      '<button type="button" class="btn btn-outline btn-sm" id="export-res-csv">Unduh CSV</button>' +
    '</div>' +
    '<div class="table-wrap"><table class="data-table"><thead><tr><th>Kode</th><th>Tamu</th><th>Jadwal</th><th>Area</th><th>Status</th><th>Aksi</th></tr></thead><tbody>' +
    DB.reservations.map(function (r) {
      return '<tr>' +
        '<td class="font-mono text-xs">' + L.escapeHtml(r.code) + '</td>' +
        '<td><strong>' + L.escapeHtml(r.name) + '</strong><div class="text-xs text-muted">' + L.escapeHtml(r.phone) + ' · ' + r.guests + ' tamu</div></td>' +
        '<td class="font-mono text-xs">' + r.date + '<br>' + r.time + ' WIB</td>' +
        '<td>' + L.escapeHtml(r.areaName) + '</td>' +
        '<td><select class="select" style="min-height:34px;padding:4px 8px;font-size:12.5px;" data-res-status="' + r.id + '">' +
          ['Menunggu Konfirmasi', 'Dikonfirmasi', 'Selesai', 'Dibatalkan'].map(function (st) {
            return '<option' + (r.status === st ? ' selected' : '') + '>' + st + '</option>';
          }).join('') +
        '</select></td>' +
        '<td><a class="btn btn-outline btn-sm" target="_blank" rel="noopener" href="' + L.buildWhatsAppUrl(r.phone, 'Halo ' + r.name + ', konfirmasi reservasi Temu Rasa kode ' + r.code + ' pada ' + r.date + ' pukul ' + r.time) + '">WA</a></td>' +
      '</tr>';
    }).join('') + '</tbody></table></div>';
  }

  /* ---------- 5. PESANAN ---------- */
  function viewOrders() {
    return '<div class="flex justify-between items-center mb-3 flex-wrap gap-2">' +
      '<div class="text-sm text-secondary">' + DB.orders.length + ' pesanan WhatsApp tercatat (pembayaran dikonfirmasi manual).</div>' +
      '<button type="button" class="btn btn-outline btn-sm" id="export-ord-csv">Unduh CSV</button>' +
    '</div>' +
    '<div class="table-wrap"><table class="data-table"><thead><tr><th>Kode</th><th>Pelanggan</th><th>Mode</th><th>Total</th><th>Status</th></tr></thead><tbody>' +
    DB.orders.map(function (o) {
      return '<tr>' +
        '<td class="font-mono text-xs">' + L.escapeHtml(o.code) + '</td>' +
        '<td><strong>' + L.escapeHtml(o.customer) + '</strong><div class="text-xs text-muted">' + o.items.map(function (i) { return L.escapeHtml(i.name) + ' x' + i.qty; }).join(', ') + '</div></td>' +
        '<td>' + L.escapeHtml(o.mode) + '</td>' +
        '<td class="font-mono tabular-nums">' + L.formatRupiah(o.total) + '</td>' +
        '<td><select class="select" style="min-height:34px;padding:4px 8px;font-size:12.5px;" data-ord-status="' + o.id + '">' +
          ['Menunggu Konfirmasi', 'Disiapkan', 'Selesai'].map(function (st) {
            return '<option' + (o.status === st ? ' selected' : '') + '>' + st + '</option>';
          }).join('') +
        '</select></td>' +
      '</tr>';
    }).join('') + '</tbody></table></div>';
  }

  /* ---------- 6. MEJA ---------- */
  function viewTables() {
    return '<div class="admin-panel mb-4"><form id="add-table-form" class="flex flex-wrap gap-3 items-end">' +
      '<div class="field"><label for="tb-id">Kode Meja</label><input id="tb-id" class="input" placeholder="M-09" required style="width:120px;"/></div>' +
      '<div class="field"><label for="tb-name">Nama</label><input id="tb-name" class="input" placeholder="Meja 09" required /></div>' +
      '<div class="field"><label for="tb-seats">Kursi</label><input id="tb-seats" type="number" class="input tabular-nums" value="4" style="width:90px;"/></div>' +
      '<button type="submit" class="btn btn-primary">+ Tambah Meja</button>' +
    '</form></div>' +
    '<div class="table-wrap"><table class="data-table"><thead><tr><th>Kode</th><th>Nama Meja</th><th>Area</th><th>Kapasitas</th><th>Status</th></tr></thead><tbody>' +
    DB.tables.map(function (t) {
      return '<tr><td class="font-mono">' + L.escapeHtml(t.id) + '</td><td><strong>' + L.escapeHtml(t.name) + '</strong></td><td>' + L.escapeHtml(t.areaId) + '</td><td class="tabular-nums">' + t.seats + ' kursi</td><td>' + L.escapeHtml(t.status) + '</td></tr>';
    }).join('') + '</tbody></table></div>';
  }

  /* ---------- 7. CATERING & PESAN ---------- */
  function viewCatering() {
    return '<h3 class="mb-2" style="font-size:1.5rem;">Permintaan Catering</h3>' +
      '<div class="table-wrap mb-4"><table class="data-table"><thead><tr><th>Pemohon</th><th>Tanggal &amp; Tamu</th><th>Paket</th><th>Estimasi</th><th>Aksi</th></tr></thead><tbody>' +
      DB.cateringRequests.map(function (c) {
        return '<tr><td><strong>' + L.escapeHtml(c.name) + '</strong><div class="text-xs text-muted">' + L.escapeHtml(c.company || '-') + '</div></td><td>' + c.eventDate + ' · ' + c.guests + ' pax</td><td>' + L.escapeHtml(c.pkg) + '</td><td class="font-mono tabular-nums">' + L.formatRupiah(c.estimate) + '</td><td><a class="btn btn-outline btn-sm" target="_blank" rel="noopener" href="' + L.buildWhatsAppUrl(c.phone, 'Halo ' + c.name + ', terkait permintaan catering Temu Rasa.') + '">WA</a></td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<h3 class="mb-2" style="font-size:1.5rem;">Kotak Masuk Kontak</h3>' +
      '<div class="table-wrap"><table class="data-table"><thead><tr><th>Pengirim</th><th>Subjek</th><th>Pesan</th><th>Tanggal</th></tr></thead><tbody>' +
      DB.messages.map(function (m) {
        return '<tr><td><strong>' + L.escapeHtml(m.name) + '</strong><div class="text-xs text-muted">' + L.escapeHtml(m.contact) + '</div></td><td>' + L.escapeHtml(m.subject) + '</td><td style="max-width:340px;">' + L.escapeHtml(m.message) + '</td><td class="font-mono text-xs">' + m.createdAt + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  /* ---------- 8. PROMO, GALERI (WebP Compressor) & VIDEO ---------- */
  function viewPromos() {
    return '<div class="admin-panel mb-4">' +
      '<div class="flex justify-between items-center flex-wrap gap-2">' +
        '<div><h3 style="font-size:1.5rem;">Unggah Foto Galeri (Kompres WebP Otomatis)</h3><p class="text-sm text-secondary mt-1">Foto unik terpakai: <strong class="font-mono tabular-nums">' + DB.gallery.length + ' / 30</strong>. Foto yang diulang di halaman lain tidak mengurangi kuota.</p></div>' +
        '<input type="file" id="webp-upload-input" accept="image/*" class="btn btn-outline btn-sm" />' +
      '</div>' +
      '<div id="webp-status" class="text-xs text-muted mt-2"></div>' +
    '</div>' +
    '<div class="grid-3">' + DB.gallery.map(function (g) {
      return '<div class="admin-panel" style="padding:12px;">' +
        '<img src="' + (g.image.indexOf('data:') === 0 ? g.image : '../' + g.image) + '" alt="' + L.escapeHtml(g.alt) + '" style="width:100%;aspect-ratio:4/3;object-fit:cover;" />' +
        '<div class="font-mono text-xs text-brass mt-2">' + L.escapeHtml(g.category) + '</div>' +
        '<div style="font-weight:600;font-size:13.5px;">' + L.escapeHtml(g.title) + '</div>' +
      '</div>';
    }).join('') + '</div>';
  }

  /* ---------- 9. ULASAN & FAQ ---------- */
  function viewReviews() {
    return '<h3 class="mb-2" style="font-size:1.5rem;">Moderasi Ulasan Tamu</h3>' +
      '<div class="table-wrap mb-4"><table class="data-table"><thead><tr><th>Tamu</th><th>Ulasan</th><th>Status</th><th>Aksi</th></tr></thead><tbody>' +
      DB.testimonials.map(function (t) {
        return '<tr><td><strong>' + L.escapeHtml(t.name) + '</strong><div class="text-xs text-muted">' + '★'.repeat(t.rating) + '</div></td><td style="max-width:360px;">' + L.escapeHtml(t.textId) + '</td><td>' + (t.approved ? 'Tayang' : 'Menunggu') + '</td>' +
          '<td><button type="button" class="btn btn-outline btn-sm" data-approve-t="' + t.id + '">' + (t.approved ? 'Sembunyikan' : 'Setujui') + '</button></td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  /* ---------- 10. GENERATOR QR MENU (100% Offline SVG) ---------- */
  function viewQr() {
    return '<div class="grid-2" style="align-items:start;">' +
      '<div class="admin-panel">' +
        '<h3 style="font-size:1.5rem;">Pilih Meja Restoran</h3>' +
        '<p class="text-sm text-secondary mt-1">Setiap kode QR mengarahkan tamu langsung ke Menu Makanan dengan nomor meja terisi otomatis.</p>' +
        '<div class="field mt-4"><label for="qr-table-select">Meja</label><select id="qr-table-select" class="select">' +
          DB.tables.map(function (t) { return '<option value="' + t.id + '"' + (t.id === selectedTableId ? ' selected' : '') + '>' + L.escapeHtml(t.name) + ' (' + t.id + ') — ' + t.seats + ' kursi</option>'; }).join('') +
        '</select></div>' +
        '<div class="flex flex-wrap gap-2 mt-4">' +
          '<button type="button" class="btn btn-primary btn-sm" id="qr-download-svg">Unduh SVG Tajam</button>' +
          '<button type="button" class="btn btn-outline btn-sm" onclick="window.print()">Cetak Kartu Meja</button>' +
        '</div>' +
      '</div>' +
      '<div class="admin-panel" style="text-align:center;">' +
        '<div class="font-mono text-xs text-brass">Temu Rasa · Digital Menu</div>' +
        '<div id="qr-svg-holder" style="max-width:240px;margin:16px auto;padding:14px;background:#FFFFFF;border:1px solid var(--border);"></div>' +
        '<div id="qr-caption" style="font-weight:600;"></div>' +
        '<div id="qr-url-preview" class="font-mono text-xs text-muted mt-1" style="word-break:break-all;"></div>' +
      '</div>' +
    '</div>';
  }

  /* ---------- 11. MANAJEMEN SEO TINGKAT TINGGI ---------- */
  function viewSeo() {
    var p = DB.seoPages[selectedSeoIdx] || DB.seoPages[0];
    var audit = L.calculateSeoAudit(p);
    var avg = Math.round(DB.seoPages.reduce(function (s, x) { return s + L.calculateSeoAudit(x).score; }, 0) / DB.seoPages.length);

    return '<div class="admin-panel mb-4 flex justify-between items-center flex-wrap gap-3">' +
      '<div><div class="font-mono text-xs text-brass">Audit SEO 15 Halaman Publik</div><h3 style="font-size:1.65rem;">Skor Rata-Rata: <span class="tabular-nums">' + avg + ' / 100</span></h3></div>' +
      '<div class="flex flex-wrap gap-2">' +
        '<button type="button" class="btn btn-outline btn-sm" id="dl-sitemap-btn">Unduh sitemap.xml</button>' +
        '<button type="button" class="btn btn-outline btn-sm" id="dl-robots-btn">Unduh robots.txt</button>' +
      '</div>' +
    '</div>' +
    '<div class="grid-2" style="align-items:start;">' +
      '<div class="admin-panel" style="padding:0;overflow:hidden;">' +
        '<div style="padding:14px 18px;border-bottom:1px solid var(--border);font-weight:600;font-size:13.5px;">Pilih Halaman untuk Diedit</div>' +
        DB.seoPages.map(function (pg, i) {
          var sc = L.calculateSeoAudit(pg).score;
          return '<button type="button" data-seo-idx="' + i + '" style="width:100%;display:flex;justify-content:space-between;align-items:center;padding:11px 18px;border:0;border-bottom:1px solid var(--border);text-align:left;background:' + (i === selectedSeoIdx ? 'var(--brand-soft)' : 'transparent') + ';">' +
            '<span style="font-size:13.5px;font-weight:' + (i === selectedSeoIdx ? '600' : '400') + ';">' + L.escapeHtml(pg.label) + '</span>' +
            '<span class="font-mono text-xs tabular-nums" style="color:' + (sc >= 90 ? 'var(--success)' : 'var(--warning)') + ';">' + sc + '/100</span>' +
          '</button>';
        }).join('') +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:20px;">' +
        '<div class="admin-panel">' +
          '<div class="flex justify-between items-center mb-3"><h3 style="font-size:1.5rem;">' + L.escapeHtml(p.label) + '</h3><span class="font-mono text-xs text-brass">' + audit.score + '/100 · ' + audit.grade + '</span></div>' +
          '<form id="seo-edit-form" style="display:flex;flex-direction:column;gap:14px;">' +
            '<div class="field"><label for="seo-kw">Kata Kunci Fokus</label><input id="seo-kw" class="input" value="' + L.escapeHtml(p.focusKeyword || '') + '" /></div>' +
            '<div class="field"><label for="seo-title">Meta Title (ideal 30–65 karakter)</label><input id="seo-title" class="input" value="' + L.escapeHtml(p.title) + '" /><span class="field-hint" id="seo-tlen">' + p.title.length + ' karakter</span></div>' +
            '<div class="field"><label for="seo-desc">Meta Description (ideal 115–165 karakter)</label><textarea id="seo-desc" class="textarea">' + L.escapeHtml(p.description) + '</textarea><span class="field-hint" id="seo-dlen">' + p.description.length + ' karakter</span></div>' +
            '<div class="field"><label for="seo-schema">Tipe Schema.org JSON-LD</label><input id="seo-schema" class="input font-mono" value="' + L.escapeHtml(p.schemaType || 'WebPage') + '" /></div>' +
            '<button type="submit" class="btn btn-primary btn-sm">Simpan Perubahan SEO</button>' +
          '</form>' +
        '</div>' +
        '<div class="admin-panel">' +
          '<div class="font-mono text-xs text-brass mb-2">Pratinjau Hasil Pencarian Google</div>' +
          '<div class="serp-preview">' +
            '<div class="serp-url">' + L.escapeHtml(p.canonical) + '</div>' +
            '<div class="serp-title" id="serp-p-title">' + L.escapeHtml(p.title) + '</div>' +
            '<div class="serp-desc" id="serp-p-desc">' + L.escapeHtml(p.description) + '</div>' +
          '</div>' +
          '<ul class="text-xs mt-3" style="padding-left:18px;line-height:1.8;color:var(--ink-secondary);">' +
            audit.passed.map(function (ok) { return '<li style="color:var(--success);">✓ ' + L.escapeHtml(ok) + '</li>'; }).join('') +
            audit.issues.map(function (er) { return '<li style="color:var(--warning);">! ' + L.escapeHtml(er) + '</li>'; }).join('') +
          '</ul>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ---------- 12. PENGATURAN, CADANGAN & SQL ---------- */
  function viewSettings() {
    var bin = DB.menus.filter(function (m) { return m.deleted; });
    return '<div class="grid-2" style="align-items:start;">' +
      '<div class="admin-panel">' +
        '<h3 class="mb-3" style="font-size:1.5rem;">Identitas Restoran</h3>' +
        '<form id="settings-form" style="display:flex;flex-direction:column;gap:14px;">' +
          '<div class="field"><label for="st-brand">Nama Brand</label><input id="st-brand" class="input" value="' + L.escapeHtml(DB.settings.brandName) + '" /></div>' +
          '<div class="field"><label for="st-wa">Nomor WhatsApp (awalan 62)</label><input id="st-wa" class="input font-mono" value="' + L.escapeHtml(DB.settings.whatsapp) + '" /></div>' +
          '<div class="field"><label for="st-url">Domain Website (untuk Sitemap &amp; Canonical)</label><input id="st-url" class="input font-mono" value="' + L.escapeHtml(DB.settings.siteUrl) + '" /></div>' +
          '<div class="field"><label for="st-addr">Alamat Lengkap</label><textarea id="st-addr" class="textarea">' + L.escapeHtml(DB.settings.address) + '</textarea></div>' +
          '<div class="field"><label for="st-ann">Teks Pengumuman Atas</label><input id="st-ann" class="input" value="' + L.escapeHtml(DB.settings.announcementId) + '" /></div>' +
          '<button type="submit" class="btn btn-primary btn-sm">Simpan Pengaturan</button>' +
        '</form>' +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:20px;">' +
        '<div class="admin-panel">' +
          '<h3 style="font-size:1.4rem;">Cadangan Data &amp; Skrip SQL Supabase</h3>' +
          '<p class="text-sm text-secondary mt-1">Unduh cadangan JSON secara berkala atau unduh file SQL untuk pindah dari Mode Demo ke database Supabase produksi.</p>' +
          '<div class="flex flex-wrap gap-2 mt-3">' +
            '<button type="button" class="btn btn-primary btn-sm" id="dl-backup-json">Unduh Cadangan JSON</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-sql="schema.sql">schema.sql</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-sql="policies.sql">policies.sql</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-sql="seed.sql">seed.sql</button>' +
          '</div>' +
        '</div>' +
        '<div class="admin-panel">' +
          '<h3 style="font-size:1.4rem;">Tempat Sampah (' + bin.length + ')</h3>' +
          (bin.length ? bin.map(function (b) {
            return '<div class="flex justify-between items-center" style="padding:10px 0;border-bottom:1px solid var(--border);"><span>' + L.escapeHtml(b.nameId) + '</span><button type="button" class="btn btn-outline btn-sm" data-restore="' + b.id + '">Pulihkan</button></div>';
          }).join('') : '<p class="text-sm text-muted mt-2">Tidak ada konten terhapus.</p>') +
        '</div>' +
        '<div class="admin-panel">' +
          '<h3 style="font-size:1.4rem;">Riwayat Aktivitas Terakhir</h3>' +
          '<ul class="text-xs mt-2" style="list-style:none;padding:0;margin:0;line-height:1.9;">' +
          DB.logs.slice(0, 6).map(function (lg) { return '<li><span class="font-mono text-muted">' + L.escapeHtml(lg.time) + '</span> — ' + L.escapeHtml(lg.action) + '</li>'; }).join('') +
          '</ul>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ---------- Event Binding per Active View ---------- */
  function bindViewHandlers() {
    var dGuide = document.getElementById('dash-open-guide');
    if (dGuide) dGuide.onclick = function () { activeView = 'guide'; renderAll(); };

    document.querySelectorAll('[data-gtab]').forEach(function (b) {
      b.onclick = function () { guideTab = b.dataset.gtab; renderAll(); };
    });
    document.querySelectorAll('[data-jump]').forEach(function (b) {
      b.onclick = function () { activeView = b.dataset.jump; renderAll(); };
    });
    document.querySelectorAll('[data-qs]').forEach(function (cb) {
      cb.onchange = function () {
        var checks = {};
        try { checks = JSON.parse(localStorage.getItem(CHECK_KEY) || '{}'); } catch (e) {}
        checks[cb.dataset.qs] = cb.checked;
        localStorage.setItem(CHECK_KEY, JSON.stringify(checks));
        renderAll();
      };
    });

    // Menu CRUD
    var menuForm = document.getElementById('add-menu-form');
    if (menuForm) menuForm.onsubmit = function (e) {
      e.preventDefault();
      var name = document.getElementById('nm-name').value.trim();
      var num = DB.menus.length + 1;
      DB.menus.push({
        id: 'm_' + Date.now(),
        no: 'No. ' + String(num).padStart(2, '0'),
        slug: L.slugify(name),
        type: document.getElementById('nm-type').value,
        category: document.getElementById('nm-cat').value.trim() || 'Hidangan Utama',
        nameId: name,
        nameEn: name,
        descId: document.getElementById('nm-desc').value.trim() || 'Menu pilihan baru Temu Rasa.',
        descEn: document.getElementById('nm-desc').value.trim() || 'New curated dish from Temu Rasa.',
        price: +document.getElementById('nm-price').value || 0,
        portion: '1 porsi', spicy: 0, vegetarian: false, popular: false, available: true,
        allergens: '-', ingredients: '-', addons: [],
        image: 'assets/images/dish_rendang_wagyu_1798179637170.jpg',
        alt: name, status: 'published', deleted: false,
      });
      saveDb('Menu baru ditambahkan: ' + name);
      toast('Menu "' + name + '" ditambahkan.');
      renderAll();
    };
    document.querySelectorAll('[data-toggle-avail]').forEach(function (b) {
      b.onclick = function () {
        var m = DB.menus.find(function (x) { return x.id === b.dataset.toggleAvail; });
        if (m) { m.available = !m.available; saveDb(m.nameId + ' ditandai ' + (m.available ? 'Tersedia' : 'Habis')); renderAll(); }
      };
    });
    document.querySelectorAll('[data-del-menu]').forEach(function (b) {
      b.onclick = function () {
        var m = DB.menus.find(function (x) { return x.id === b.dataset.delMenu; });
        if (m) { m.deleted = true; saveDb(m.nameId + ' dipindahkan ke Tempat Sampah'); toast('Dipindahkan ke Tempat Sampah.'); renderAll(); }
      };
    });

    // Reservations
    document.querySelectorAll('[data-res-status]').forEach(function (sel) {
      sel.onchange = function () {
        var r = DB.reservations.find(function (x) { return x.id === sel.dataset.resStatus; });
        if (r) { r.status = sel.value; saveDb('Reservasi ' + r.code + ' → ' + sel.value); toast('Status reservasi diperbarui.'); renderNav(); }
      };
    });
    var expRes = document.getElementById('export-res-csv');
    if (expRes) expRes.onclick = function () {
      var csv = L.generateCsv(['Kode', 'Nama', 'Telepon', 'Tanggal', 'Jam', 'Tamu', 'Area', 'Status'],
        DB.reservations.map(function (r) { return [r.code, r.name, r.phone, r.date, r.time, r.guests, r.areaName, r.status]; }));
      downloadFile('temu-rasa-reservasi.csv', csv, 'text/csv;charset=utf-8');
    };

    // Orders
    document.querySelectorAll('[data-ord-status]').forEach(function (sel) {
      sel.onchange = function () {
        var o = DB.orders.find(function (x) { return x.id === sel.dataset.ordStatus; });
        if (o) { o.status = sel.value; saveDb('Pesanan ' + o.code + ' → ' + sel.value); toast('Status pesanan diperbarui.'); }
      };
    });
    var expOrd = document.getElementById('export-ord-csv');
    if (expOrd) expOrd.onclick = function () {
      var csv = L.generateCsv(['Kode', 'Pelanggan', 'Mode', 'Total', 'Status'],
        DB.orders.map(function (o) { return [o.code, o.customer, o.mode, o.total, o.status]; }));
      downloadFile('temu-rasa-pesanan.csv', csv, 'text/csv;charset=utf-8');
    };

    // Tables
    var tbForm = document.getElementById('add-table-form');
    if (tbForm) tbForm.onsubmit = function (e) {
      e.preventDefault();
      DB.tables.push({ id: document.getElementById('tb-id').value.trim().toUpperCase(), name: document.getElementById('tb-name').value.trim(), areaId: 'ruang-utama', seats: +document.getElementById('tb-seats').value || 4, status: 'Aktif' });
      saveDb('Meja baru ditambahkan.');
      renderAll();
    };

    // WebP Photo Upload Compressor
    var up = document.getElementById('webp-upload-input');
    if (up) up.onchange = function () {
      var file = up.files && up.files[0];
      if (!file) return;
      if (DB.gallery.length >= 30) { toast('Batas maksimal 30 foto unik telah tercapai.', true); return; }
      var reader = new FileReader();
      reader.onload = function (ev) {
        var img = new Image();
        img.onload = function () {
          var maxW = 1000;
          var scale = Math.min(1, maxW / img.width);
          var canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          var webpData = canvas.toDataURL('image/webp', 0.8);
          DB.gallery.unshift({ id: 'g_' + Date.now(), category: 'Suasana', title: file.name.replace(/\.[^.]+$/, ''), image: webpData, alt: file.name });
          saveDb('Foto baru dikompres WebP dan ditambahkan ke Galeri.');
          toast('Foto terkompres WebP & ditambahkan!');
          renderAll();
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    };

    // Reviews
    document.querySelectorAll('[data-approve-t]').forEach(function (b) {
      b.onclick = function () {
        var t = DB.testimonials.find(function (x) { return x.id === b.dataset.approveT; });
        if (t) { t.approved = !t.approved; saveDb('Moderasi ulasan ' + t.name); renderAll(); }
      };
    });

    // Offline Vector SVG QR Generator
    var qrSel = document.getElementById('qr-table-select');
    if (qrSel) {
      function renderQr() {
        selectedTableId = qrSel.value;
        var tbl = DB.tables.find(function (t) { return t.id === selectedTableId; }) || { id: selectedTableId, name: selectedTableId };
        var targetUrl = DB.settings.siteUrl.replace(/\/+$/, '') + '/pages/menu-makanan.html?meja=' + encodeURIComponent(tbl.id);
        document.getElementById('qr-caption').textContent = tbl.name + ' (' + tbl.id + ')';
        document.getElementById('qr-url-preview').textContent = targetUrl;
        if (window.TemuQRCode && window.TemuQRCode.toString) {
          window.TemuQRCode.toString(targetUrl, { type: 'svg', margin: 1, color: { dark: '#0F2A22', light: '#FFFFFF' } }, function (err, svg) {
            if (!err) {
              document.getElementById('qr-svg-holder').innerHTML = svg;
              var dl = document.getElementById('qr-download-svg');
              if (dl) dl.onclick = function () { downloadFile('QR-' + tbl.id + '.svg', svg, 'image/svg+xml'); };
            }
          });
        }
      }
      qrSel.onchange = renderQr;
      renderQr();
    }

    // SEO Manager
    document.querySelectorAll('[data-seo-idx]').forEach(function (b) {
      b.onclick = function () { selectedSeoIdx = +b.dataset.seoIdx; renderAll(); };
    });
    var seoForm = document.getElementById('seo-edit-form');
    if (seoForm) {
      var ti = document.getElementById('seo-title');
      var di = document.getElementById('seo-desc');
      ti.oninput = function () {
        document.getElementById('seo-tlen').textContent = ti.value.length + ' karakter';
        document.getElementById('serp-p-title').textContent = ti.value;
      };
      di.oninput = function () {
        document.getElementById('seo-dlen').textContent = di.value.length + ' karakter';
        document.getElementById('serp-p-desc').textContent = di.value;
      };
      seoForm.onsubmit = function (e) {
        e.preventDefault();
        var pg = DB.seoPages[selectedSeoIdx];
        pg.focusKeyword = document.getElementById('seo-kw').value.trim();
        pg.title = ti.value.trim();
        pg.description = di.value.trim();
        pg.schemaType = document.getElementById('seo-schema').value.trim();
        saveDb('Metadata SEO diperbarui: ' + pg.label);
        toast('SEO halaman disimpan.');
        renderAll();
      };
    }
    var dlSm = document.getElementById('dl-sitemap-btn');
    if (dlSm) dlSm.onclick = function () { downloadFile('sitemap.xml', L.generateSitemapXml(DB.settings.siteUrl, DB.seoPages), 'application/xml'); };
    var dlRb = document.getElementById('dl-robots-btn');
    if (dlRb) dlRb.onclick = function () { downloadFile('robots.txt', L.generateRobotsTxt(DB.settings.siteUrl), 'text/plain'); };

    // Settings, Backup & SQL
    var stForm = document.getElementById('settings-form');
    if (stForm) stForm.onsubmit = function (e) {
      e.preventDefault();
      DB.settings.brandName = document.getElementById('st-brand').value.trim();
      DB.settings.whatsapp = document.getElementById('st-wa').value.trim();
      DB.settings.siteUrl = document.getElementById('st-url').value.trim();
      DB.settings.address = document.getElementById('st-addr').value.trim();
      DB.settings.announcementId = document.getElementById('st-ann').value.trim();
      saveDb('Pengaturan identitas restoran diperbarui.');
      toast('Pengaturan berhasil disimpan.');
    };
    var dlJson = document.getElementById('dl-backup-json');
    if (dlJson) dlJson.onclick = function () { downloadFile('temu-rasa-backup.json', JSON.stringify(DB, null, 2), 'application/json'); };
    document.querySelectorAll('[data-sql]').forEach(function (b) {
      b.onclick = function () {
        var name = b.dataset.sql;
        downloadFile(name, window.TEMU_SQL_FILES[name] || '', 'application/sql');
      };
    });
    document.querySelectorAll('[data-restore]').forEach(function (b) {
      b.onclick = function () {
        var m = DB.menus.find(function (x) { return x.id === b.dataset.restore; });
        if (m) { m.deleted = false; saveDb(m.nameId + ' dipulihkan dari Tempat Sampah'); renderAll(); }
      };
    });
  }

  /* ---------- Top Bar Shell Controls ---------- */
  document.getElementById('admin-sidebar-toggle').onclick = function () {
    document.getElementById('admin-sidebar').classList.add('is-open');
    document.getElementById('admin-backdrop').classList.add('is-open');
  };
  document.getElementById('admin-backdrop').onclick = closeMobileSidebar;
  document.getElementById('admin-guide-shortcut').onclick = function () { activeView = 'guide'; renderAll(); };
  document.getElementById('admin-theme-toggle').onclick = function () {
    var isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  };
  document.getElementById('admin-logout-btn').onclick = function () {
    sessionStorage.removeItem(AUTH_KEY);
    window.location.href = 'login.html';
  };

  renderAll();
})();
