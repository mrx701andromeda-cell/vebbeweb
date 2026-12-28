/* =====================================================================
   CUCI CERITA — Panel Admin & Sistem CMS Laundry
   Fitur: Ringkasan, Order & Nota (Timbangan Aktual + Cetak), Kurir & Pickup,
          Layanan & Langganan, Konten CMS & Media WebP (Maks. 30),
          Pusat SEO (15 Halaman), Pengaturan, Backup & Panduan.
   ===================================================================== */
(function () {
  'use strict';

  const DB_KEY = 'cuci_cerita_db_v1';
  const SESS_KEY = 'cc_admin_session';
  const THEME_KEY = 'cuci_cerita_theme_v1';
  const STAGES = ['order', 'dijemput', 'dicuci', 'disetrika', 'siap', 'diantar', 'selesai'];
  const STAGE_LABEL = {
    order: 'Order Masuk',
    dijemput: 'Dijemput',
    dicuci: 'Dicuci',
    disetrika: 'Disetrika',
    siap: 'Siap Diantar',
    diantar: 'Sedang Diantar',
    selesai: 'Selesai'
  };

  function deepClone(x) { return JSON.parse(JSON.stringify(x)); }
  function getDB() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (!raw) {
        const s = deepClone(window.CC_DEFAULT_DB || {});
        localStorage.setItem(DB_KEY, JSON.stringify(s));
        return s;
      }
      return Object.assign(deepClone(window.CC_DEFAULT_DB || {}), JSON.parse(raw));
    } catch (e) { return deepClone(window.CC_DEFAULT_DB || {}); }
  }
  function saveDB(db) {
    try { localStorage.setItem(DB_KEY, JSON.stringify(db)); }
    catch (e) { toast('Penyimpanan browser penuh. Hapus foto berukuran besar atau backup JSON.', true); }
  }
  function logAct(db, text) {
    db.logs = [{ id: 'lg-' + Date.now(), time: new Date().toLocaleString('id-ID'), actor: 'Admin', text: text }].concat((db.logs || []).slice(0, 49));
  }
  function fmtRp(n) { return 'Rp' + Number(n || 0).toLocaleString('id-ID'); }
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function toast(msg, isErr) {
    let wrap = document.querySelector('.toast-wrap');
    if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.appendChild(wrap); }
    const el = document.createElement('div');
    el.className = 'toast' + (isErr ? ' toast-err' : '');
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () { el.style.opacity = '0'; setTimeout(function () { el.remove(); }, 250); }, 3200);
  }

  function applyTheme() {
    const t = localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  }

  // ---- Login page logic ----
  const loginForm = document.getElementById('admin-login-form');
  if (loginForm) {
    applyTheme();
    const fillBtn = document.getElementById('fill-demo-btn');
    if (fillBtn) {
      fillBtn.addEventListener('click', function () {
        document.getElementById('login-email').value = window.CC_DEMO_ADMIN.email;
        document.getElementById('login-pass').value = window.CC_DEMO_ADMIN.password;
      });
    }
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim();
      const pass = document.getElementById('login-pass').value;
      if (email === window.CC_DEMO_ADMIN.email && pass === window.CC_DEMO_ADMIN.password) {
        sessionStorage.setItem(SESS_KEY, JSON.stringify({ email: email, exp: Date.now() + 2 * 60 * 60 * 1000 }));
        window.location.href = 'dashboard.html';
      } else {
        const err = document.getElementById('login-error');
        if (err) { err.textContent = 'Email atau password demo tidak cocok. Gunakan tombol "Isi Akun Demo".'; err.style.display = 'block'; }
      }
    });
    return;
  }

  // ---- Dashboard guard ----
  const main = document.getElementById('admin-main');
  if (!main) return;
  applyTheme();
  try {
    const sess = JSON.parse(sessionStorage.getItem(SESS_KEY) || 'null');
    if (!sess || sess.exp < Date.now()) { window.location.href = 'login.html'; return; }
  } catch (e) { window.location.href = 'login.html'; return; }

  const themeBtn = document.getElementById('admin-theme-btn');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      localStorage.setItem(THEME_KEY, next);
      document.documentElement.setAttribute('data-theme', next);
    });
  }
  const logoutBtn = document.getElementById('admin-logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      sessionStorage.removeItem(SESS_KEY);
      window.location.href = 'login.html';
    });
  }

  function guideBanner(key) {
    const g = (window.CC_ADMIN_GUIDE || {})[key];
    if (!g) return '';
    return '<div class="guide-banner">' +
      '<div class="eyebrow">PANDUAN SINGKAT BAGIAN INI</div>' +
      '<h3 style="margin:4px 0 6px;font-size:1.08rem">' + esc(g.title) + '</h3>' +
      '<p class="text-sm text-secondary" style="margin:0 0 10px">' + esc(g.desc) + '</p>' +
      '<div class="guide-tip"><strong>Tips:</strong> ' + esc(g.tip) + '</div>' +
    '</div>';
  }

  function seoScore(p) {
    let score = 0;
    const tips = [];
    const tLen = (p.title || '').trim().length;
    const dLen = (p.description || '').trim().length;
    if (tLen >= 35 && tLen <= 65) score += 35;
    else { score += 15; tips.push('Panjang judul ideal 35–65 karakter (saat ini ' + tLen + ').'); }
    if (dLen >= 90 && dLen <= 160) score += 35;
    else { score += 15; tips.push('Panjang deskripsi ideal 90–160 karakter (saat ini ' + dLen + ').'); }
    if ((p.keywords || '').trim().length >= 8) score += 15;
    else tips.push('Tambahkan kata kunci utama dipisahkan koma.');
    if ((p.robots || 'index,follow').indexOf('index') >= 0) score += 15;
    else tips.push('Pastikan halaman publik menggunakan index,follow.');
    return { score: score, tips: tips };
  }

  function downloadFile(name, content, type) {
    const blob = new Blob([content], { type: type || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = name; a.click();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function showModal(title, html) {
    let bg = document.getElementById('admin-modal');
    if (!bg) {
      bg = document.createElement('div');
      bg.id = 'admin-modal';
      bg.className = 'modal-backdrop';
      document.body.appendChild(bg);
      bg.addEventListener('click', function (e) { if (e.target === bg) bg.classList.remove('is-open'); });
    }
    bg.innerHTML = '<div class="modal-card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><h3 style="margin:0">' + esc(title) + '</h3><button class="icon-btn" type="button" id="am-close">&times;</button></div>' + html + '</div>';
    bg.querySelector('#am-close').addEventListener('click', function () { bg.classList.remove('is-open'); });
    bg.classList.add('is-open');
    return bg;
  }

  let activeTab = 'ringkasan';

  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('.admin-nav-btn').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-tab') === tab);
    });
    const sel = document.getElementById('admin-mobile-tab');
    if (sel) sel.value = tab;
    render();
  }

  document.querySelectorAll('.admin-nav-btn').forEach(function (b) {
    b.addEventListener('click', function () { switchTab(b.getAttribute('data-tab')); });
  });
  const mSel = document.getElementById('admin-mobile-tab');
  if (mSel) mSel.addEventListener('change', function () { switchTab(mSel.value); });

  function render() {
    const db = getDB();
    if (activeTab === 'ringkasan') renderRingkasan(db);
    else if (activeTab === 'orders') renderOrders(db);
    else if (activeTab === 'kurir') renderKurir(db);
    else if (activeTab === 'layanan') renderLayanan(db);
    else if (activeTab === 'konten') renderKonten(db);
    else if (activeTab === 'seo') renderSeo(db);
    else if (activeTab === 'pengaturan') renderPengaturan(db);
    else if (activeTab === 'backup') renderBackup(db);
    else if (activeTab === 'panduan') renderPanduan();
  }

  function renderRingkasan(db) {
    const orders = db.orders || [];
    const activeOrders = orders.filter(function (o) { return o.status !== 'selesai'; }).length;
    const readyCount = orders.filter(function (o) { return o.status === 'siap'; }).length;
    const expressCount = orders.filter(function (o) { return o.isExpress && o.status !== 'selesai'; }).length;
    const seoAvg = Math.round((db.seoPages || []).reduce(function (acc, p) { return acc + seoScore(p).score; }, 0) / Math.max(1, (db.seoPages || []).length));
    const counts = STAGES.map(function (st) {
      return { st: st, label: STAGE_LABEL[st], n: orders.filter(function (o) { return o.status === st; }).length };
    });
    const maxN = Math.max(1, Math.max.apply(null, counts.map(function (c) { return c.n; })));
    const barW = 54;
    const chartSvg = '<svg viewBox="0 0 ' + (counts.length * 76) + ' 170" style="width:100%;max-height:190px">' +
      counts.map(function (c, i) {
        const h = Math.round((c.n / maxN) * 110);
        const x = i * 76 + 11;
        const y = 132 - h;
        return '<rect x="' + x + '" y="' + y + '" width="' + barW + '" height="' + Math.max(4, h) + '" rx="6" fill="var(--accent)"/>' +
          '<text x="' + (x + barW / 2) + '" y="' + (y - 6) + '" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text)">' + c.n + '</text>' +
          '<text x="' + (x + barW / 2) + '" y="152" text-anchor="middle" font-size="10" fill="var(--text-muted)">' + esc(c.st) + '</text>';
      }).join('') + '</svg>';

    main.innerHTML = guideBanner('ringkasan') +
      '<div class="grid-4" style="margin-bottom:20px">' +
        '<div class="kpi-card"><div class="kpi-label">Order Aktif</div><div class="kpi-val">' + activeOrders + '</div></div>' +
        '<div class="kpi-card"><div class="kpi-label">Siap Diantar</div><div class="kpi-val" style="color:var(--accent)">' + readyCount + '</div></div>' +
        '<div class="kpi-card"><div class="kpi-label">Prioritas Express</div><div class="kpi-val" style="color:var(--warning)">' + expressCount + '</div></div>' +
        '<div class="kpi-card"><div class="kpi-label">Rata-rata Skor SEO</div><div class="kpi-val" style="color:var(--success)">' + seoAvg + '/100</div></div>' +
      '</div>' +
      '<div class="grid-2">' +
        '<div class="card"><h3 style="margin:0 0 12px">Sebaran Order per Status</h3>' + chartSvg + '</div>' +
        '<div class="card" style="gap:10px"><h3 style="margin:0">Pintasan Harian</h3>' +
          '<button class="btn btn-primary" data-jump="orders">Kelola Order &amp; Cetak Nota</button>' +
          '<button class="btn btn-secondary" data-jump="kurir">Cek Jadwal Kurir &amp; Pickup</button>' +
          '<button class="btn btn-secondary" data-jump="seo">Optimasi SEO 15 Halaman</button>' +
          '<a class="btn btn-secondary" href="panduan-admin.html" target="_blank">Buka Panduan Lengkap (Cetak)</a>' +
        '</div>' +
      '</div>';
    main.querySelectorAll('[data-jump]').forEach(function (b) {
      b.addEventListener('click', function () { switchTab(b.getAttribute('data-jump')); });
    });
  }

  function renderOrders(db) {
    const orders = db.orders || [];
    const couriers = db.couriers || [];
    main.innerHTML = guideBanner('orders') +
      '<div class="card" style="gap:16px">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px">' +
          '<h3 style="margin:0">Daftar Order Laundry (' + orders.length + ')</h3>' +
          '<button class="btn btn-sm btn-secondary" id="export-csv-btn">Ekspor CSV</button>' +
        '</div>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Kode</th><th>Pelanggan &amp; Layanan</th><th>Berat (kg/pcs)</th><th>Total</th><th>Status &amp; Kurir</th><th>Bayar</th><th>Aksi</th></tr></thead><tbody>' +
        orders.map(function (o) {
          const sv = (db.services || []).find(function (x) { return x.id === o.serviceId; });
          const stOpts = STAGES.map(function (st) { return '<option value="' + st + '"' + (st === o.status ? ' selected' : '') + '>' + STAGE_LABEL[st] + '</option>'; }).join('');
          const crOpts = couriers.map(function (c) { return '<option value="' + esc(c.name) + '"' + (c.name === o.courierName ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('');
          const total = o.finalTotal || o.estTotal;
          return '<tr>' +
            '<td class="mono"><strong>' + esc(o.code) + '</strong>' + (o.isExpress ? '<div class="text-xs" style="color:var(--warning);font-weight:700">EXPRESS</div>' : '') + '</td>' +
            '<td><strong>' + esc(o.customerName) + '</strong><div class="text-xs text-muted">' + esc(o.serviceName) + ' &bull; ' + esc(o.pickupDate) + ' (' + esc(o.pickupSlot) + ')</div></td>' +
            '<td><input type="number" step="0.1" min="0.5" value="' + esc(o.actualQty != null ? o.actualQty : o.estQty) + '" data-qty-ord="' + esc(o.id) + '" style="width:70px;padding:6px;border:1px solid var(--border-strong);border-radius:6px" title="Masukkan berat aktual (' + esc(sv ? sv.unit : 'kg') + ')"><div class="text-xs text-muted">' + (o.actualQty != null ? 'Aktual' : 'Estimasi') + '</div></td>' +
            '<td class="mono"><strong>' + fmtRp(total) + '</strong></td>' +
            '<td><div style="display:grid;gap:4px"><select data-st-ord="' + esc(o.id) + '" style="padding:5px;border:1px solid var(--border-strong);border-radius:6px">' + stOpts + '</select><select data-cr-ord="' + esc(o.id) + '" style="padding:5px;border:1px solid var(--border-strong);border-radius:6px">' + crOpts + '</select></div></td>' +
            '<td><button type="button" class="btn btn-sm ' + (o.paymentStatus === 'paid' ? 'btn-primary' : 'btn-secondary') + '" data-pay-ord="' + esc(o.id) + '">' + (o.paymentStatus === 'paid' ? 'Lunas' : 'Menunggu') + '</button></td>' +
            '<td><div class="btn-row" style="gap:4px">' +
              '<button type="button" class="btn btn-sm btn-secondary" data-print-ord="' + esc(o.id) + '">Nota</button>' +
              '<a class="btn btn-sm btn-secondary" target="_blank" rel="noopener" href="https://wa.me/' + esc(o.customerPhone) + '?text=' + encodeURIComponent('Halo ' + o.customerName + ', status order ' + o.code + ' di Cuci Cerita saat ini: ' + STAGE_LABEL[o.status] + '. Total: ' + fmtRp(total) + '.') + '">WA</a>' +
              '<button type="button" class="btn btn-sm btn-ghost" data-del-ord="' + esc(o.id) + '" title="Hapus">&times;</button>' +
            '</div></td></tr>';
        }).join('') +
        '</tbody></table></div>' +
      '</div>';

    main.querySelectorAll('[data-qty-ord]').forEach(function (inp) {
      inp.addEventListener('change', function () {
        const id = inp.getAttribute('data-qty-ord');
        const ord = db.orders.find(function (x) { return x.id === id; });
        if (!ord) return;
        const sv = (db.services || []).find(function (x) { return x.id === ord.serviceId; });
        const q = Math.max(0.5, Number(inp.value || ord.estQty));
        ord.actualQty = q;
        let calc = Math.round((sv ? sv.price : 15000) * q);
        if (ord.isExpress && sv && sv.category !== 'express') calc = Math.round(calc * 1.5);
        ord.finalTotal = calc;
        logAct(db, 'Timbangan aktual ' + ord.code + ' diubah ke ' + q + ' (' + fmtRp(calc) + ').');
        saveDB(db);
        toast('Total akhir ' + ord.code + ' diperbarui: ' + fmtRp(calc));
        render();
      });
    });

    main.querySelectorAll('[data-st-ord]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        const ord = db.orders.find(function (x) { return x.id === sel.getAttribute('data-st-ord'); });
        if (!ord) return;
        ord.status = sel.value;
        logAct(db, 'Status ' + ord.code + ' diubah menjadi ' + STAGE_LABEL[ord.status] + '.');
        saveDB(db);
        toast('Status ' + ord.code + ' -> ' + STAGE_LABEL[ord.status]);
      });
    });

    main.querySelectorAll('[data-cr-ord]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        const ord = db.orders.find(function (x) { return x.id === sel.getAttribute('data-cr-ord'); });
        if (!ord) return;
        ord.courierName = sel.value;
        logAct(db, 'Kurir ' + ord.code + ' diubah menjadi ' + sel.value + '.');
        saveDB(db);
        toast('Kurir diperbarui.');
      });
    });

    main.querySelectorAll('[data-pay-ord]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const ord = db.orders.find(function (x) { return x.id === btn.getAttribute('data-pay-ord'); });
        if (!ord) return;
        ord.paymentStatus = ord.paymentStatus === 'paid' ? 'pending' : 'paid';
        logAct(db, 'Pembayaran ' + ord.code + ' ditandai ' + (ord.paymentStatus === 'paid' ? 'Lunas' : 'Menunggu') + '.');
        saveDB(db);
        render();
      });
    });

    main.querySelectorAll('[data-del-ord]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-del-ord');
        const idx = db.orders.findIndex(function (x) { return x.id === id; });
        if (idx < 0) return;
        const removed = db.orders.splice(idx, 1)[0];
        db.trash = [{ type: 'order', deletedAt: new Date().toLocaleString('id-ID'), item: removed }].concat(db.trash || []);
        logAct(db, 'Order ' + removed.code + ' dipindahkan ke Tong Sampah.');
        saveDB(db);
        toast('Order dipindahkan ke Tong Sampah (Riwayat & Backup).');
        render();
      });
    });

    main.querySelectorAll('[data-print-ord]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const o = db.orders.find(function (x) { return x.id === btn.getAttribute('data-print-ord'); });
        if (!o) return;
        const s = db.settings || {};
        const total = o.finalTotal || o.estTotal;
        const m = showModal('Cetak Nota — ' + o.code,
          '<div class="nota-paper" id="nota-print-area">' +
            '<div style="text-align:center;margin-bottom:12px"><strong>' + esc(s.brandName || 'CUCI CERITA') + '</strong><br>' + esc(s.address || '') + '<br>' + esc(s.phone || '') + '</div>' +
            '<hr style="border:0;border-top:1px dashed var(--border-strong)">' +
            '<div>Kode Order : <strong>' + esc(o.code) + '</strong></div>' +
            '<div>Pelanggan  : ' + esc(o.customerName) + '</div>' +
            '<div>Telepon    : ' + esc(o.customerPhone) + '</div>' +
            '<div>Layanan    : ' + esc(o.serviceName) + (o.isExpress ? ' (Express)' : '') + '</div>' +
            '<div>Berat/Qty  : ' + esc(o.actualQty != null ? o.actualQty : o.estQty) + (o.actualQty != null ? ' (aktual)' : ' (est.)') + '</div>' +
            '<div>Status     : ' + esc(STAGE_LABEL[o.status]) + '</div>' +
            '<div>Pembayaran : ' + (o.paymentStatus === 'paid' ? 'LUNAS' : 'MENUNGGU') + '</div>' +
            '<div>Catatan    : ' + esc(o.notes || '-') + '</div>' +
            '<hr style="border:0;border-top:1px dashed var(--border-strong)">' +
            '<div style="display:flex;justify-content:space-between;font-size:1rem"><strong>TOTAL</strong><strong>' + fmtRp(total) + '</strong></div>' +
            '<div style="text-align:center;margin-top:12px;font-size:0.75rem">Terima kasih telah mempercayakan pakaian Anda kepada Cuci Cerita.</div>' +
          '</div>' +
          '<div class="btn-row" style="margin-top:14px"><button class="btn btn-primary" id="do-print-btn">Cetak Nota (Print / PDF)</button></div>'
        );
        m.querySelector('#do-print-btn').addEventListener('click', function () { window.print(); });
      });
    });

    document.getElementById('export-csv-btn').addEventListener('click', function () {
      const header = 'Kode,Pelanggan,Telepon,Layanan,Tanggal Pickup,Slot,Kurir,Qty,Total,Status,Pembayaran\n';
      const rows = orders.map(function (o) {
        return [o.code, o.customerName, o.customerPhone, o.serviceName, o.pickupDate, o.pickupSlot, o.courierName, (o.actualQty != null ? o.actualQty : o.estQty), (o.finalTotal || o.estTotal), o.status, o.paymentStatus].map(function (v) { return '"' + String(v || '').replace(/"/g, '""') + '"'; }).join(',');
      }).join('\n');
      downloadFile('cuci-cerita-orders.csv', header + rows, 'text/csv;charset=utf-8');
      toast('CSV order berhasil diunduh.');
    });
  }

  function renderKurir(db) {
    const couriers = db.couriers || [];
    const orders = db.orders || [];
    main.innerHTML = guideBanner('kurir') +
      '<div class="grid-2">' +
        '<div class="card" style="gap:12px"><h3 style="margin:0">Daftar Kurir &amp; Armada</h3>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Kurir</th><th>Zona</th><th>Status</th></tr></thead><tbody>' +
          couriers.map(function (c) {
            return '<tr><td><strong>' + esc(c.name) + '</strong><div class="text-xs text-muted mono">' + esc(c.vehicle) + '</div></td><td>' + esc(c.zone) + '</td><td><button class="btn btn-sm ' + (c.active ? 'btn-primary' : 'btn-secondary') + '" data-toggle-cr="' + esc(c.id) + '">' + (c.active ? 'Aktif' : 'Libur') + '</button></td></tr>';
          }).join('') +
          '</tbody></table></div>' +
          '<form id="add-courier-form" class="form-grid-2" style="margin-top:8px">' +
            '<input id="cr-name" placeholder="Nama kurir baru" required style="padding:9px 10px;border:1px solid var(--border-strong);border-radius:var(--r-sm)">' +
            '<input id="cr-zone" placeholder="Zona tugas" required style="padding:9px 10px;border:1px solid var(--border-strong);border-radius:var(--r-sm)">' +
            '<button class="btn btn-primary" type="submit">Tambah Kurir</button>' +
          '</form>' +
        '</div>' +
        '<div class="card" style="gap:12px"><h3 style="margin:0">Jadwal Pickup Aktif</h3>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>Kode</th><th>Tanggal &amp; Slot</th><th>Kurir</th></tr></thead><tbody>' +
          orders.filter(function (o) { return o.status === 'order' || o.status === 'dijemput'; }).map(function (o) {
            return '<tr><td class="mono"><strong>' + esc(o.code) + '</strong></td><td>' + esc(o.pickupDate) + '<div class="text-xs text-muted">' + esc(o.pickupSlot) + '</div></td><td>' + esc(o.courierName) + '</td></tr>';
          }).join('') +
          '</tbody></table></div>' +
        '</div>' +
      '</div>';

    main.querySelectorAll('[data-toggle-cr]').forEach(function (b) {
      b.addEventListener('click', function () {
        const cr = db.couriers.find(function (x) { return x.id === b.getAttribute('data-toggle-cr'); });
        if (!cr) return;
        cr.active = !cr.active;
        logAct(db, 'Status kurir ' + cr.name + ' -> ' + (cr.active ? 'Aktif' : 'Libur'));
        saveDB(db); render();
      });
    });
    document.getElementById('add-courier-form').addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('cr-name').value.trim();
      const zone = document.getElementById('cr-zone').value.trim();
      db.couriers.push({ id: 'cr-' + Date.now(), name: name, phone: db.settings.whatsapp, zone: zone, vehicle: 'Armada Listrik', active: true });
      logAct(db, 'Menambahkan kurir baru: ' + name + '.');
      saveDB(db); toast('Kurir baru ditambahkan.'); render();
    });
  }

  function renderLayanan(db) {
    main.innerHTML = guideBanner('layanan') +
      '<div class="card" style="gap:14px;margin-bottom:20px"><h3 style="margin:0">Kelola Tarif &amp; Layanan (' + (db.services || []).length + ')</h3>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Layanan</th><th>Kategori</th><th>Tarif (Rp)</th><th>ETA (Jam)</th><th>Aksi</th></tr></thead><tbody>' +
        (db.services || []).map(function (s) {
          return '<tr><td><strong>' + esc(s.name) + '</strong></td><td>' + esc(s.category) + '</td>' +
            '<td><input type="number" value="' + s.price + '" data-sv-price="' + esc(s.id) + '" style="width:105px;padding:6px;border:1px solid var(--border-strong);border-radius:6px"></td>' +
            '<td><input type="number" value="' + s.etaHours + '" data-sv-eta="' + esc(s.id) + '" style="width:70px;padding:6px;border:1px solid var(--border-strong);border-radius:6px"></td>' +
            '<td><button class="btn btn-sm btn-primary" data-sv-save="' + esc(s.id) + '">Simpan</button></td></tr>';
        }).join('') +
        '</tbody></table></div>' +
      '</div>' +
      '<div class="card" style="gap:14px"><h3 style="margin:0">Pelanggan Langganan Bulanan (' + (db.subscriptions || []).length + ')</h3>' +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>Pelanggan</th><th>Paket</th><th>Pemakaian Kuota</th><th>Perpanjangan</th><th>Pengingat</th></tr></thead><tbody>' +
        (db.subscriptions || []).map(function (sub) {
          const pct = Math.min(100, Math.round((sub.usedKg / Math.max(1, sub.quotaKg)) * 100));
          return '<tr><td><strong>' + esc(sub.customerName) + '</strong></td><td>' + esc(sub.planName) + '</td>' +
            '<td><div class="mono text-sm">' + sub.usedKg + ' / ' + sub.quotaKg + ' kg (' + pct + '%)</div><div class="water-track" style="height:6px;margin:4px 0 0"><div class="water-fill" style="width:' + pct + '%"></div></div></td>' +
            '<td class="mono">' + esc(sub.renewalDate) + '</td>' +
            '<td><a class="btn btn-sm btn-secondary" target="_blank" rel="noopener" href="https://wa.me/' + esc(sub.customerPhone) + '?text=' + encodeURIComponent('Halo ' + sub.customerName + ', sisa kuota paket ' + sub.planName + ' Anda saat ini ' + (sub.quotaKg - sub.usedKg).toFixed(1) + ' kg (perpanjangan ' + sub.renewalDate + ').') + '">WA Ingatkan</a></td></tr>';
        }).join('') +
        '</tbody></table></div>' +
      '</div>';

    main.querySelectorAll('[data-sv-save]').forEach(function (b) {
      b.addEventListener('click', function () {
        const id = b.getAttribute('data-sv-save');
        const sv = db.services.find(function (x) { return x.id === id; });
        if (!sv) return;
        sv.price = Number(main.querySelector('[data-sv-price="' + id + '"]').value || sv.price);
        sv.etaHours = Number(main.querySelector('[data-sv-eta="' + id + '"]').value || sv.etaHours);
        logAct(db, 'Tarif layanan ' + sv.name + ' diperbarui menjadi ' + fmtRp(sv.price) + '.');
        saveDB(db); toast('Tarif ' + sv.name + ' tersimpan.');
      });
    });
  }

  function renderKonten(db) {
    const s = db.settings || {};
    const gal = db.gallery || [];
    main.innerHTML = guideBanner('konten') +
      '<div class="card" style="gap:14px;margin-bottom:20px"><h3 style="margin:0">Teks Beranda &amp; Banner Pengumuman (ID / EN)</h3>' +
        '<form id="cms-text-form" class="form-grid">' +
          '<div class="form-grid-2"><div class="field"><label>Banner Pengumuman (ID)</label><input id="cms-ann-id" value="' + esc(s.announcementId) + '"></div><div class="field"><label>Banner Pengumuman (EN)</label><input id="cms-ann-en" value="' + esc(s.announcementEn) + '"></div></div>' +
          '<div class="form-grid-2"><div class="field"><label>Judul Hero (ID)</label><input id="cms-ht-id" value="' + esc(s.heroTitleId) + '"></div><div class="field"><label>Judul Hero (EN)</label><input id="cms-ht-en" value="' + esc(s.heroTitleEn) + '"></div></div>' +
          '<div class="form-grid-2"><div class="field"><label>Subjudul Hero (ID)</label><textarea id="cms-hs-id" rows="2">' + esc(s.heroSubId) + '</textarea></div><div class="field"><label>Subjudul Hero (EN)</label><textarea id="cms-hs-en" rows="2">' + esc(s.heroSubEn) + '</textarea></div></div>' +
          '<div><button class="btn btn-primary" type="submit">Simpan Perubahan Teks</button></div>' +
        '</form>' +
      '</div>' +
      '<div class="card" style="gap:14px;margin-bottom:20px">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">' +
          '<h3 style="margin:0">Galeri Foto WebP (<span class="mono">' + gal.length + '/30</span>)</h3>' +
          '<label class="btn btn-sm btn-primary" style="cursor:pointer">Unggah Foto (Auto-WebP)<input id="webp-upload" type="file" accept="image/*" hidden></label>' +
        '</div>' +
        '<p class="text-xs text-muted" style="margin:0">Sistem otomatis mengompresi foto yang Anda unggah menjadi WebP ringan (&le;1200px) agar kecepatan website tetap optimal.</p>' +
        '<div class="grid-4">' + gal.slice(0, 12).map(function (g) {
          return '<div style="border:1px solid var(--border);border-radius:var(--r-sm);overflow:hidden"><img src="' + esc(/^(https?:|data:)/.test(g.img) ? g.img : '../' + g.img) + '" alt="' + esc(g.title) + '" style="aspect-ratio:4/3;object-fit:cover;width:100%"><div style="padding:8px;font-size:0.76rem">' + esc(g.title) + '</div></div>';
        }).join('') + '</div>' +
        '<div class="text-xs text-muted">Menampilkan 12 dari ' + gal.length + ' foto. Seluruh 30 foto tampil di halaman publik Galeri Fasilitas.</div>' +
      '</div>' +
      '<div class="card" style="gap:12px"><h3 style="margin:0">Slot Video Dokumentasi (Maks. 3)</h3>' +
        (db.videos || []).slice(0, 3).map(function (v, i) {
          return '<div class="form-grid-2" style="align-items:end;padding-bottom:10px;border-bottom:1px solid var(--border)"><div class="field"><label>Video ' + (i + 1) + ' — Judul</label><input data-vid-t="' + i + '" value="' + esc(v.title) + '"></div><div class="field"><label>URL Video (YouTube/MP4 opsional)</label><input data-vid-u="' + i + '" value="' + esc(v.url || '') + '" placeholder="https://..."></div></div>';
        }).join('') +
        '<div><button class="btn btn-secondary" id="save-videos-btn">Simpan Slot Video</button></div>' +
      '</div>';

    document.getElementById('cms-text-form').addEventListener('submit', function (e) {
      e.preventDefault();
      db.settings.announcementId = document.getElementById('cms-ann-id').value.trim();
      db.settings.announcementEn = document.getElementById('cms-ann-en').value.trim();
      db.settings.heroTitleId = document.getElementById('cms-ht-id').value.trim();
      db.settings.heroTitleEn = document.getElementById('cms-ht-en').value.trim();
      db.settings.heroSubId = document.getElementById('cms-hs-id').value.trim();
      db.settings.heroSubEn = document.getElementById('cms-hs-en').value.trim();
      logAct(db, 'Teks beranda & banner pengumuman diperbarui.');
      saveDB(db); toast('Teks beranda tersimpan.');
    });

    document.getElementById('webp-upload').addEventListener('change', function (e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (db.gallery.length >= 30) { toast('Batas maksimal 30 foto sudah tercapai.', true); return; }
      const reader = new FileReader();
      reader.onload = function (ev) {
        const img = new Image();
        img.onload = function () {
          const maxW = 1200;
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          const webp = canvas.toDataURL('image/webp', 0.8);
          db.gallery.unshift({ id: 'g-' + Date.now(), title: file.name.replace(/\.[^.]+$/, ''), cat: 'atelier', img: webp });
          logAct(db, 'Mengunggah foto baru (auto-WebP): ' + file.name);
          saveDB(db); toast('Foto berhasil dikompresi ke WebP dan ditambahkan.'); render();
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('save-videos-btn').addEventListener('click', function () {
      (db.videos || []).slice(0, 3).forEach(function (v, i) {
        v.title = main.querySelector('[data-vid-t="' + i + '"]').value.trim();
        v.url = main.querySelector('[data-vid-u="' + i + '"]').value.trim();
      });
      logAct(db, 'Slot video dokumentasi diperbarui.');
      saveDB(db); toast('Slot video tersimpan.');
    });
  }

  function renderSeo(db) {
    const pages = db.seoPages || [];
    const dom = (db.settings || {}).domain || 'https://contoh-domain-anda.com';
    let selIdx = 0;
    main.innerHTML = guideBanner('seo') +
      '<div class="card" style="gap:16px">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px">' +
          '<h3 style="margin:0">Editor SEO 15 Halaman Publik</h3>' +
          '<div class="btn-row"><button class="btn btn-sm btn-secondary" id="dl-sitemap">Unduh sitemap.xml</button><button class="btn btn-sm btn-secondary" id="dl-robots">Unduh robots.txt</button></div>' +
        '</div>' +
        '<div class="field"><label for="seo-page-select">Pilih Halaman</label><select id="seo-page-select">' +
          pages.map(function (p, i) { return '<option value="' + i + '">' + esc(p.label) + ' (' + esc(p.path) + ') — Skor ' + seoScore(p).score + '/100</option>'; }).join('') +
        '</select></div>' +
        '<div id="seo-editor-box"></div>' +
      '</div>';

    const sel = document.getElementById('seo-page-select');
    const box = document.getElementById('seo-editor-box');

    function drawEditor() {
      const p = pages[selIdx];
      const sc = seoScore(p);
      box.innerHTML =
        '<div class="serp-preview" style="margin-bottom:14px">' +
          '<div class="serp-url">' + esc(dom + '/' + (p.path === 'index.html' ? '' : p.path)) + '</div>' +
          '<div class="serp-title" id="serp-t">' + esc(p.title) + '</div>' +
          '<div class="serp-desc" id="serp-d">' + esc(p.description) + '</div>' +
        '</div>' +
        '<div class="form-grid">' +
          '<div class="field"><label>Judul Google (<span id="cnt-t">' + (p.title || '').length + '</span>/65 karakter)</label><input id="seo-title" value="' + esc(p.title) + '"></div>' +
          '<div class="field"><label>Deskripsi Pencarian (<span id="cnt-d">' + (p.description || '').length + '</span>/160 karakter)</label><textarea id="seo-desc" rows="3">' + esc(p.description) + '</textarea></div>' +
          '<div class="form-grid-2"><div class="field"><label>Kata Kunci Utama</label><input id="seo-kw" value="' + esc(p.keywords || '') + '"></div><div class="field"><label>Robots</label><select id="seo-rb"><option value="index,follow"' + (p.robots === 'index,follow' ? ' selected' : '') + '>index,follow (Tampil di Google)</option><option value="noindex,nofollow"' + (p.robots === 'noindex,nofollow' ? ' selected' : '') + '>noindex,nofollow (Sembunyikan)</option></select></div></div>' +
          '<div class="guide-tip"><strong>Skor SEO: ' + sc.score + '/100</strong>' + (sc.tips.length ? ' — ' + sc.tips.map(esc).join(' ') : ' — Pengaturan SEO halaman ini sudah sangat baik!') + '</div>' +
          '<div><button class="btn btn-primary" id="seo-save-btn">Simpan SEO Halaman Ini</button></div>' +
        '</div>';

      const ti = box.querySelector('#seo-title');
      const di = box.querySelector('#seo-desc');
      ti.addEventListener('input', function () {
        box.querySelector('#cnt-t').textContent = ti.value.length;
        box.querySelector('#serp-t').textContent = ti.value;
      });
      di.addEventListener('input', function () {
        box.querySelector('#cnt-d').textContent = di.value.length;
        box.querySelector('#serp-d').textContent = di.value;
      });
      box.querySelector('#seo-save-btn').addEventListener('click', function () {
        p.title = ti.value.trim();
        p.description = di.value.trim();
        p.keywords = box.querySelector('#seo-kw').value.trim();
        p.robots = box.querySelector('#seo-rb').value;
        logAct(db, 'SEO halaman ' + p.path + ' diperbarui.');
        saveDB(db); toast('SEO ' + p.label + ' tersimpan.'); renderSeo(db);
      });
    }

    sel.addEventListener('change', function () { selIdx = Number(sel.value); drawEditor(); });
    drawEditor();

    document.getElementById('dl-sitemap').addEventListener('click', function () {
      const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        pages.map(function (p) { return '  <url><loc>' + dom + '/' + (p.path === 'index.html' ? '' : p.path) + '</loc></url>'; }).join('\n') + '\n</urlset>';
      downloadFile('sitemap.xml', xml, 'application/xml');
    });
    document.getElementById('dl-robots').addEventListener('click', function () {
      downloadFile('robots.txt', 'User-agent: *\nAllow: /\nDisallow: /admin/\nSitemap: ' + dom + '/sitemap.xml\n', 'text/plain');
    });
  }

  function renderPengaturan(db) {
    const s = db.settings || {};
    main.innerHTML = guideBanner('pengaturan') +
      '<div class="card"><form id="settings-form" class="form-grid">' +
        '<div class="form-grid-2"><div class="field"><label>Nama Brand</label><input id="st-brand" value="' + esc(s.brandName) + '"></div><div class="field"><label>Domain Produksi</label><input id="st-dom" value="' + esc(s.domain) + '"></div></div>' +
        '<div class="form-grid-2"><div class="field"><label>WhatsApp Utama (628...)</label><input id="st-wa" value="' + esc(s.whatsapp) + '"></div><div class="field"><label>Telepon</label><input id="st-phone" value="' + esc(s.phone) + '"></div></div>' +
        '<div class="form-grid-2"><div class="field"><label>Email</label><input id="st-email" value="' + esc(s.email) + '"></div><div class="field"><label>Jam Operasional</label><input id="st-hours" value="' + esc(s.hours) + '"></div></div>' +
        '<div class="field"><label>Alamat Atelier</label><input id="st-addr" value="' + esc(s.address) + '"></div>' +
        '<div class="form-grid-2"><div class="field"><label>Google Analytics 4 ID (opsional)</label><input id="st-ga" value="' + esc(s.ga4Id || '') + '" placeholder="G-XXXXXXXXXX"></div><div class="field"><label>Meta Pixel ID (opsional)</label><input id="st-px" value="' + esc(s.metaPixelId || '') + '" placeholder="1234567890"></div></div>' +
        '<div><button class="btn btn-primary" type="submit">Simpan Pengaturan</button></div>' +
      '</form></div>';

    document.getElementById('settings-form').addEventListener('submit', function (e) {
      e.preventDefault();
      s.brandName = document.getElementById('st-brand').value.trim();
      s.domain = document.getElementById('st-dom').value.trim();
      s.whatsapp = document.getElementById('st-wa').value.trim();
      s.phone = document.getElementById('st-phone').value.trim();
      s.email = document.getElementById('st-email').value.trim();
      s.hours = document.getElementById('st-hours').value.trim();
      s.address = document.getElementById('st-addr').value.trim();
      s.ga4Id = document.getElementById('st-ga').value.trim();
      s.metaPixelId = document.getElementById('st-px').value.trim();
      logAct(db, 'Pengaturan identitas website diperbarui.');
      saveDB(db); toast('Pengaturan website tersimpan.');
    });
  }

  function renderBackup(db) {
    const trash = db.trash || [];
    const logs = db.logs || [];
    main.innerHTML = guideBanner('backup') +
      '<div class="grid-2" style="margin-bottom:20px">' +
        '<div class="card" style="gap:12px"><h3 style="margin:0">Cadangkan &amp; Pulihkan Data</h3>' +
          '<div class="btn-row">' +
            '<button class="btn btn-primary" id="bk-export">Unduh Backup JSON</button>' +
            '<label class="btn btn-secondary" style="cursor:pointer">Impor JSON<input id="bk-import" type="file" accept=".json" hidden></label>' +
            '<button class="btn btn-secondary" id="bk-reset">Reset Data Demo</button>' +
          '</div>' +
        '</div>' +
        '<div class="card" style="gap:10px"><h3 style="margin:0">Tong Sampah (' + trash.length + ')</h3>' +
          (trash.length ? trash.map(function (t, i) {
            return '<div class="list-row"><div><strong>' + esc(t.item.code || t.item.name) + '</strong><div class="text-xs text-muted">' + esc(t.deletedAt) + '</div></div><button class="btn btn-sm btn-secondary" data-restore="' + i + '">Pulihkan</button></div>';
          }).join('') : '<p class="text-sm text-muted">Tidak ada data di Tong Sampah.</p>') +
        '</div>' +
      '</div>' +
      '<div class="card"><h3 style="margin:0 0 10px">Catatan Aktivitas Terbaru</h3>' +
        logs.slice(0, 12).map(function (l) {
          return '<div class="list-row"><div><strong>' + esc(l.actor) + '</strong> — ' + esc(l.text) + '</div><span class="text-xs text-muted mono">' + esc(l.time) + '</span></div>';
        }).join('') +
      '</div>';

    document.getElementById('bk-export').addEventListener('click', function () {
      downloadFile('cuci-cerita-backup.json', JSON.stringify(db, null, 2), 'application/json');
      toast('Backup JSON berhasil diunduh.');
    });
    document.getElementById('bk-import').addEventListener('change', function (e) {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = function (ev) {
        try {
          const parsed = JSON.parse(ev.target.result);
          saveDB(parsed); toast('Data berhasil dipulihkan dari JSON.'); render();
        } catch (err) { toast('File JSON tidak valid.', true); }
      };
      r.readAsText(f);
    });
    document.getElementById('bk-reset').addEventListener('click', function () {
      localStorage.setItem(DB_KEY, JSON.stringify(deepClone(window.CC_DEFAULT_DB)));
      toast('Seluruh data dikembalikan ke contoh awal.');
      render();
    });
    main.querySelectorAll('[data-restore]').forEach(function (b) {
      b.addEventListener('click', function () {
        const idx = Number(b.getAttribute('data-restore'));
        const entry = db.trash.splice(idx, 1)[0];
        if (entry && entry.type === 'order') db.orders.unshift(entry.item);
        saveDB(db); toast('Data dipulihkan.'); render();
      });
    });
  }

  function renderPanduan() {
    const guides = Object.keys(window.CC_ADMIN_GUIDE || {}).map(function (k) {
      const g = window.CC_ADMIN_GUIDE[k];
      return '<div class="card" style="gap:6px"><h3 style="margin:0;font-size:1.05rem">' + esc(g.title) + '</h3><p class="text-sm text-secondary" style="margin:0">' + esc(g.desc) + '</p><div class="guide-tip"><strong>Tips:</strong> ' + esc(g.tip) + '</div></div>';
    }).join('');
    const gloss = (window.CC_GLOSSARY || []).map(function (x) {
      return '<tr><td><strong>' + esc(x.term) + '</strong></td><td>' + esc(x.def) + '</td></tr>';
    }).join('');
    main.innerHTML = guideBanner('panduan') +
      '<div style="margin-bottom:18px"><a class="btn btn-primary" href="panduan-admin.html" target="_blank">Buka Panduan Lengkap (Siap Cetak / PDF)</a></div>' +
      '<div class="grid-2" style="margin-bottom:20px">' + guides + '</div>' +
      '<div class="card"><h3 style="margin:0 0 10px">Kamus Istilah Sederhana</h3><div class="table-wrap"><table class="data-table"><thead><tr><th>Istilah</th><th>Arti Sederhana</th></tr></thead><tbody>' + gloss + '</tbody></table></div></div>';
  }

  render();
})();
