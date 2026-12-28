/* =====================================================================
 * RUPA PILIHAN — ADMIN PANEL & CMS ENGINE (MODE DEMO localStorage)
 * Modules: Ringkasan, Pesanan & Resi, Produk/Varian/SKU, Promo,
 * Konten (Artikel/Ulasan/FAQ), Media & Kompres WebP, Pengaturan/SEO,
 * Sampah & Pemulihan, Panduan Penggunaan.
 * ===================================================================== */
(function () {
  const SESSION_KEY = 'rupa_pilihan_admin_session';
  const SESSION_MS = 30 * 60 * 1000; // 30 minutes auto-expiry

  function getSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      if (Date.now() > s.expiresAt) {
        clearSession();
        return null;
      }
      return s;
    } catch (e) { return null; }
  }
  function clearSession() {
    try {
      sessionStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }

  function formatIDR(n) {
    return 'Rp' + Math.round(Number(n) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  const session = getSession();
  if (!session) {
    window.location.href = 'login.html';
    return;
  }

  let currentTab = 'overview';
  const STATUS_LIST = ['Pesanan', 'Konfirmasi', 'Dikemas', 'Dikirim', 'Selesai', 'Dibatalkan'];

  function renderApp() {
    const db = window.RupaPilihanDB.load();
    const lowStockProducts = db.products.filter((p) => Number(p.stock) <= Number(p.lowStockThreshold));
    const newOrders = db.orders.filter((o) => o.status === 'Pesanan').length;
    const totalPhotos = db.meta.usedPhotos.length;

    const app = document.getElementById('admin-app');
    app.innerHTML = `
      <div class="admin-shell">
        <aside class="admin-sidebar" id="adm-sidebar" aria-label="Menu Admin">
          <div class="admin-brand">
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
              <img src="../assets/icons/rupa-pilihan-mark-dark.svg" alt="Logo Rupa Pilihan" width="28" height="28" />
              <strong style="font-family:var(--font-serif);font-size:21px;font-weight:400;color:#fff;">Rupa Pilihan</strong>
            </div>
            <div class="mono-meta" style="color:#E07D5B;font-size:10.5px;">PANEL ADMIN · DEMO</div>
          </div>
          <nav class="admin-nav">
            <button type="button" class="admin-nav-btn ${currentTab === 'overview' ? 'active' : ''}" data-tab="overview"><span>Dashboard Ringkasan</span></button>
            <button type="button" class="admin-nav-btn ${currentTab === 'orders' ? 'active' : ''}" data-tab="orders"><span>Pesanan & Resi</span><span class="admin-badge">${newOrders}</span></button>
            <button type="button" class="admin-nav-btn ${currentTab === 'products' ? 'active' : ''}" data-tab="products"><span>Produk, Varian & SKU</span><span class="admin-badge">${db.products.length}</span></button>
            <button type="button" class="admin-nav-btn ${currentTab === 'stock' ? 'active' : ''}" data-tab="stock"><span>Peringatan Stok</span><span class="admin-badge">${lowStockProducts.length}</span></button>
            <button type="button" class="admin-nav-btn ${currentTab === 'promos' ? 'active' : ''}" data-tab="promos"><span>Kode Promo</span><span class="admin-badge">${db.promos.length}</span></button>
            <button type="button" class="admin-nav-btn ${currentTab === 'content' ? 'active' : ''}" data-tab="content"><span>Artikel, Ulasan & FAQ</span></button>
            <button type="button" class="admin-nav-btn ${currentTab === 'media' ? 'active' : ''}" data-tab="media"><span>Media & Kompres WebP</span><span class="admin-badge">${totalPhotos}/${db.meta.maxPhotos}</span></button>
            <button type="button" class="admin-nav-btn ${currentTab === 'settings' ? 'active' : ''}" data-tab="settings"><span>Pengaturan, SEO & Backup</span></button>
            <button type="button" class="admin-nav-btn ${currentTab === 'trash' ? 'active' : ''}" data-tab="trash"><span>Sampah & Pemulihan</span><span class="admin-badge">${db.trash.length}</span></button>
            <div style="border-top:1px solid rgba(255,255,255,0.12);margin:6px 0;"></div>
            <button type="button" class="admin-nav-btn ${currentTab === 'guide' ? 'active' : ''}" data-tab="guide"><span>Panduan Penggunaan</span></button>
          </nav>
          <div style="margin-top:auto;display:grid;gap:8px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.12);">
            <a href="../index.html" class="small" style="color:#C1C7D2;padding:4px 8px;">Lihat Etalase Publik ↗</a>
            <button type="button" id="adm-logout" class="small" style="color:#E68282;text-align:left;padding:4px 8px;">Keluar Sesi</button>
          </div>
        </aside>
        <div class="admin-main">
          <header class="admin-topbar">
            <div style="display:flex;align-items:center;gap:12px;">
              <button type="button" class="btn btn-outline btn-sm admin-mobile-toggle" id="adm-menu-btn">Menu</button>
              <div>
                <h1 id="adm-title" style="margin:0;font-size:20px;font-weight:700;"></h1>
                <p class="xs muted" style="margin:0;">Mode DEMO (localStorage) · Sesi berakhir otomatis dalam <span id="adm-timer">29:59</span></p>
              </div>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <button type="button" class="btn btn-outline btn-sm" data-quick-guide="1">Panduan</button>
              <button type="button" class="icon-btn" id="adm-theme" aria-label="Ganti tema">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>
              </button>
            </div>
          </header>
          <main class="admin-content" id="adm-body"></main>
        </div>
      </div>
    `;

    // Apply theme
    if (localStorage.getItem('rupa_pilihan_theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }

    document.getElementById('adm-menu-btn').onclick = () => document.getElementById('adm-sidebar').classList.toggle('open');
    document.getElementById('adm-theme').onclick = () => {
      const dark = !document.documentElement.classList.contains('dark');
      document.documentElement.classList.toggle('dark', dark);
      localStorage.setItem('rupa_pilihan_theme', dark ? 'dark' : 'light');
    };
    document.getElementById('adm-logout').onclick = () => { clearSession(); window.location.href = 'login.html'; };
    app.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.onclick = () => { currentTab = btn.dataset.tab; renderApp(); };
    });
    app.querySelector('[data-quick-guide]').onclick = () => { currentTab = 'guide'; renderApp(); };

    const titleEl = document.getElementById('adm-title');
    const bodyEl = document.getElementById('adm-body');

    switch (currentTab) {
      case 'overview': renderOverview(db, titleEl, bodyEl); break;
      case 'orders': renderOrders(db, titleEl, bodyEl); break;
      case 'products': renderProducts(db, titleEl, bodyEl); break;
      case 'stock': renderStockAlerts(db, titleEl, bodyEl); break;
      case 'promos': renderPromos(db, titleEl, bodyEl); break;
      case 'content': renderContent(db, titleEl, bodyEl); break;
      case 'media': renderMedia(db, titleEl, bodyEl); break;
      case 'settings': renderSettings(db, titleEl, bodyEl); break;
      case 'trash': renderTrash(db, titleEl, bodyEl); break;
      case 'guide': renderGuide(titleEl, bodyEl); break;
      default: renderOverview(db, titleEl, bodyEl);
    }
  }

  function renderOverview(db, titleEl, bodyEl) {
    titleEl.textContent = 'Dashboard Ringkasan';
    const newOrders = db.orders.filter((o) => o.status === 'Pesanan').length;
    const lowStock = db.products.filter((p) => Number(p.stock) <= Number(p.lowStockThreshold));
    const bestseller = [...db.products].sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0))[0];
    const barValues = [12, 16, 14, 21, 19, 25, 22, 28, 24, 30, 27, 33, 29, 35, 31, 38, 36, 42, 39, 44, 41, 47, 45, 49, 46, 52, 50, 56, 54, 62];
    const bars = barValues.map((v, i) => {
      const x = i * 20;
      const h = Math.round((v / 65) * 110);
      const fill = i === barValues.length - 1 ? '#8F6A36' : '#1D211E';
      return `<rect x="${x}" y="${120 - h}" width="13" height="${h}" fill="${fill}" rx="1"/>`;
    }).join('');

    bodyEl.innerHTML = `
      <div class="card-box" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;background:var(--surface);">
        <div style="flex:1;min-width:240px;">
          <strong style="font-size:15px;">Baru pertama kali membuka panel admin katalog?</strong>
          <span class="muted small"> Pelajari fungsi setiap menu mulai dari kelola SKU, stok menipis, promo, hingga input nomor resi.</span>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="ov-open-guide">Buka Panduan Penggunaan</button>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <span>Pesanan Baru</span>
          <strong>${newOrders}</strong>
          <span class="xs" style="color:var(--accent);">Total ${db.orders.length} pesanan (demo)</span>
        </div>
        <div class="kpi-card">
          <span>Stok Menipis</span>
          <strong>${lowStock.length}</strong>
          <span class="xs" style="color:var(--warning);">Perlu restok segera</span>
        </div>
        <div class="kpi-card">
          <span>Produk Terlaris</span>
          <strong style="font-size:21px;line-height:1.25;">${bestseller ? bestseller.nameId : '-'}</strong>
          <span class="xs muted">${bestseller ? bestseller.soldCount + ' terjual (contoh)' : ''}</span>
        </div>
        <div class="kpi-card">
          <span>Kuota Foto Unik</span>
          <strong>${db.meta.usedPhotos.length}<small style="font-size:16px;color:var(--muted);">/${db.meta.maxPhotos}</small></strong>
          <span class="xs muted">${db.meta.maxPhotos - db.meta.usedPhotos.length} slot tersedia</span>
        </div>
      </div>

      <div class="grid-2" style="align-items:start;">
        <div class="card-box">
          <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px;">
            <div>
              <p class="eyebrow" style="margin:0;">Statistik Ilustratif (Demo)</p>
              <h2 class="font-serif" style="margin:4px 0 0;font-size:24px;font-weight:400;">Aktivitas Keranjang & Pesanan 30 Hari</h2>
            </div>
            <span class="font-mono small muted">1.084 sesi</span>
          </div>
          <svg viewBox="0 0 600 130" style="width:100%;height:auto;" aria-label="Grafik 30 hari">${bars}</svg>
          <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;color:var(--muted);margin-top:6px;">
            <span>Hari 1</span><span>Hari 15</span><span>Hari 30</span>
          </div>
        </div>

        <div class="card-box">
          <p class="eyebrow" style="margin:0;">Alur Kerja Pesanan</p>
          <h2 class="font-serif" style="margin:4px 0 14px;font-size:24px;font-weight:400;">Pesanan → Selesai</h2>
          <div style="display:grid;gap:10px;">
            ${['Pesanan', 'Konfirmasi', 'Dikemas', 'Dikirim', 'Selesai'].map((st) => {
              const count = db.orders.filter((o) => o.status === st).length;
              return `<div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--line);font-size:13.5px;"><span>${st}</span><strong class="font-mono">${count}</strong></div>`;
            }).join('')}
          </div>
          <button type="button" class="btn btn-outline btn-sm btn-block" style="margin-top:16px;" id="ov-to-orders">Kelola Pesanan & Resi →</button>
        </div>
      </div>

      <div class="card-box">
        <p class="eyebrow" style="margin:0;">Riwayat Aktivitas</p>
        <h2 class="font-serif" style="margin:4px 0 12px;font-size:24px;font-weight:400;">Log Terbaru</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Waktu</th><th>Aktor</th><th>Aktivitas</th></tr></thead>
            <tbody>
              ${db.logs.slice(0, 8).map((l) => `<tr><td class="font-mono xs">${l.time}</td><td>${l.actor}</td><td>${l.action}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    document.getElementById('ov-open-guide').onclick = () => { currentTab = 'guide'; renderApp(); };
    document.getElementById('ov-to-orders').onclick = () => { currentTab = 'orders'; renderApp(); };
  }

  function renderOrders(db, titleEl, bodyEl) {
    titleEl.textContent = 'Pesanan, Pengiriman & Nomor Resi';
    bodyEl.innerHTML = `
      <div class="filter-bar" style="margin-bottom:0;">
        <div class="filter-controls" style="flex:1;">
          <input id="ord-search" class="input" style="max-width:260px;min-height:38px;" placeholder="Cari kode, nama, atau resi..." />
          <select id="ord-status" class="select" style="max-width:190px;min-height:38px;">
            <option value="">Semua status</option>
            ${STATUS_LIST.map((s) => `<option value="${s}">${s}</option>`).join('')}
          </select>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="ord-export">Ekspor CSV</button>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Kode & Tgl</th>
              <th>Pelanggan</th>
              <th>Ringkasan Produk</th>
              <th>Total</th>
              <th>Status</th>
              <th>Kurir & Nomor Resi</th>
              <th>Catatan</th>
            </tr>
          </thead>
          <tbody id="ord-tbody"></tbody>
        </table>
      </div>
    `;

    const draw = () => {
      const q = document.getElementById('ord-search').value.trim().toLowerCase();
      const st = document.getElementById('ord-status').value;
      const rows = db.orders.filter((o) => {
        const matchQ = !q || `${o.code} ${o.customer} ${o.city} ${o.resi}`.toLowerCase().includes(q);
        const matchS = !st || o.status === st;
        return matchQ && matchS;
      });
      document.getElementById('ord-tbody').innerHTML = rows.map((o) => `
        <tr>
          <td><strong class="font-mono">${o.code}</strong><br><span class="xs muted">${o.date}</span></td>
          <td><strong>${o.customer}</strong><br><span class="xs muted">${o.city} · ${o.phone}</span></td>
          <td class="small">${o.itemsSummary}${o.promo ? `<br><span class="tag tag-accent" style="margin-top:4px;">${o.promo}</span>` : ''}</td>
          <td class="font-mono small">${formatIDR(o.total)}</td>
          <td>
            <select class="select" style="min-height:34px;font-size:12px;min-width:128px;" data-ord-st="${o.code}">
              ${STATUS_LIST.map((s) => `<option value="${s}" ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </td>
          <td>
            <input class="input" style="min-height:32px;font-size:12px;margin-bottom:4px;" data-ord-courier="${o.code}" value="${o.courier || ''}" placeholder="Kurir" />
            <input class="input font-mono" style="min-height:32px;font-size:12px;" data-ord-resi="${o.code}" value="${o.resi || ''}" placeholder="Nomor resi" />
          </td>
          <td><input class="input" style="min-height:32px;font-size:12px;min-width:150px;" data-ord-notes="${o.code}" value="${o.notes || ''}" placeholder="Catatan internal" /></td>
        </tr>
      `).join('') || `<tr><td colspan="7" class="muted">Tidak ada pesanan cocok.</td></tr>`;

      const persist = (code, patch, logMsg) => {
        const latest = window.RupaPilihanDB.load();
        const target = latest.orders.find((x) => x.code === code);
        if (!target) return;
        Object.assign(target, patch);
        window.RupaPilihanDB.save(latest);
        if (logMsg) window.RupaPilihanDB.addLog(logMsg);
      };
      bodyEl.querySelectorAll('[data-ord-st]').forEach((el) => {
        el.onchange = () => {
          persist(el.dataset.ordSt, { status: el.value }, `Status pesanan ${el.dataset.ordSt} diubah ke ${el.value}.`);
        };
      });
      bodyEl.querySelectorAll('[data-ord-courier]').forEach((el) => {
        el.onchange = () => persist(el.dataset.ordCourier, { courier: el.value });
      });
      bodyEl.querySelectorAll('[data-ord-resi]').forEach((el) => {
        el.onchange = () => persist(el.dataset.ordResi, { resi: el.value }, `Nomor resi ${el.dataset.ordResi} diperbarui: ${el.value}.`);
      });
      bodyEl.querySelectorAll('[data-ord-notes]').forEach((el) => {
        el.onchange = () => persist(el.dataset.ordNotes, { notes: el.value });
      });
    };

    draw();
    document.getElementById('ord-search').oninput = draw;
    document.getElementById('ord-status').onchange = draw;
    document.getElementById('ord-export').onclick = () => {
      const headers = ['Kode', 'Tanggal', 'Pelanggan', 'Kota', 'Produk', 'Total', 'Promo', 'Status', 'Kurir', 'Resi'];
      const csv = [headers.join(','), ...db.orders.map((o) => [
        o.code, o.date, `"${o.customer}"`, `"${o.city}"`, `"${o.itemsSummary.replace(/"/g, '""')}"`,
        o.total, o.promo, o.status, `"${o.courier}"`, `"${o.resi}"`
      ].join(','))].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'pesanan-rupa-pilihan-demo.csv';
      a.click();
    };
  }

  function renderProducts(db, titleEl, bodyEl) {
    titleEl.textContent = 'Produk, Varian & SKU';
    bodyEl.innerHTML = `
      <div class="card-box">
        <p class="eyebrow" style="margin:0;">Tambah Produk Cepat (Demo)</p>
        <form id="prod-form" class="form-row" style="margin-top:12px;">
          <input class="input" id="pf-name" placeholder="Nama produk (ID)" required />
          <input class="input" id="pf-sku" placeholder="SKU (mis. RP-CR-09)" required />
          <select class="select" id="pf-cat">
            ${db.categories.map((c) => `<option value="${c.id}">${c.nameId}</option>`).join('')}
          </select>
          <input class="input" id="pf-price" type="number" min="0" placeholder="Harga (Rp)" required />
          <input class="input" id="pf-stock" type="number" min="0" placeholder="Stok awal" required />
          <button type="submit" class="btn btn-primary">+ Tambah Produk</button>
        </form>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>No / SKU</th><th>Produk</th><th>Kategori</th><th>Harga</th><th>Stok / Ambang</th><th>Varian</th><th>Aksi</th></tr>
          </thead>
          <tbody>
            ${db.products.map((p) => `
              <tr>
                <td class="font-mono small"><strong>${p.no}</strong><br>${p.sku}</td>
                <td><strong>${p.nameId}</strong><br><span class="xs muted">${p.nameEn}</span></td>
                <td class="small">${p.category}</td>
                <td class="font-mono small">${formatIDR(p.price)}</td>
                <td>
                  <input type="number" min="0" class="input font-mono" style="width:74px;min-height:32px;display:inline-block;" data-p-stock="${p.id}" value="${p.stock}" />
                  <span class="xs muted"> / min ${p.lowStockThreshold}</span>
                </td>
                <td class="xs">${p.variants.map((v) => `${v.name} (${v.stock})`).join('<br>')}</td>
                <td><button type="button" class="btn btn-outline btn-sm" data-p-del="${p.id}" style="color:var(--danger);">Buang</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    document.getElementById('prod-form').onsubmit = (e) => {
      e.preventDefault();
      const latest = window.RupaPilihanDB.load();
      const num = String(latest.products.length + 1).padStart(2, '0');
      const name = document.getElementById('pf-name').value.trim();
      const sku = document.getElementById('pf-sku').value.trim().toUpperCase();
      const cat = document.getElementById('pf-cat').value;
      const price = Number(document.getElementById('pf-price').value) || 0;
      const stock = Number(document.getElementById('pf-stock').value) || 0;
      latest.products.push({
        id: 'p' + Date.now(),
        no: `NO. ${num}`,
        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        sku,
        category: cat,
        nameId: name,
        nameEn: name,
        shortId: 'Produk baru ditambahkan dari panel admin (demo).',
        shortEn: 'New item added via admin panel (demo).',
        descId: 'Deskripsi lengkap dapat diedit pada produksi Supabase.',
        descEn: 'Full description editable in production Supabase.',
        price, comparePrice: null, stock, lowStockThreshold: 5, soldCount: 0,
        featured: false, status: 'terbit', labelId: 'Baru', labelEn: 'New',
        materialId: 'Pilihan Kurator', materialEn: 'Curated Material',
        dimensions: '-', weight: '-', careId: 'Lap lembut.', careEn: 'Wipe gently.',
        images: ['01-hero-koleksi-utama.webp'],
        variants: [{ id: 'v' + Date.now(), name: 'Standar', sku: sku + '-STD', color: '#8F6A36', priceDelta: 0, stock }]
      });
      window.RupaPilihanDB.save(latest);
      window.RupaPilihanDB.addLog(`Produk baru "${name}" (${sku}) ditambahkan.`);
      renderApp();
    };
    bodyEl.querySelectorAll('[data-p-stock]').forEach((el) => {
      el.onchange = () => {
        const latest = window.RupaPilihanDB.load();
        const p = latest.products.find((x) => x.id === el.dataset.pStock);
        if (!p) return;
        p.stock = Math.max(0, Number(el.value) || 0);
        window.RupaPilihanDB.save(latest);
        window.RupaPilihanDB.addLog(`Stok ${p.sku} diperbarui menjadi ${p.stock}.`);
        renderApp();
      };
    });
    bodyEl.querySelectorAll('[data-p-del]').forEach((el) => {
      el.onclick = () => {
        const latest = window.RupaPilihanDB.load();
        const idx = latest.products.findIndex((x) => x.id === el.dataset.pDel);
        if (idx === -1) return;
        const [removed] = latest.products.splice(idx, 1);
        latest.trash.unshift({ type: 'product', deletedAt: new Date().toISOString().slice(0, 10), item: removed });
        window.RupaPilihanDB.save(latest);
        window.RupaPilihanDB.addLog(`Produk "${removed.nameId}" dipindahkan ke Sampah.`);
        renderApp();
      };
    });
  }

  function renderStockAlerts(db, titleEl, bodyEl) {
    titleEl.textContent = 'Stok & Peringatan Stok Menipis';
    const low = db.products.filter((p) => Number(p.stock) <= Number(p.lowStockThreshold));
    bodyEl.innerHTML = `
      <div class="card-box">
        <p class="small muted" style="margin:0;">Sistem otomatis menandai produk dengan sisa stok &le; batas ambang minimum agar tim tidak kehabisan barang terlaris.</p>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>SKU</th><th>Produk</th><th>Stok Saat Ini</th><th>Batas Minimum</th><th>Status</th><th>Restok Cepat</th></tr></thead>
          <tbody>
            ${low.map((p) => `
              <tr>
                <td class="font-mono">${p.sku}</td>
                <td><strong>${p.nameId}</strong></td>
                <td class="font-mono" style="color:var(--warning);font-weight:700;">${p.stock}</td>
                <td class="font-mono">${p.lowStockThreshold}</td>
                <td><span class="tag ${p.stock <= 0 ? 'tag-out' : 'tag-low'}">${p.stock <= 0 ? 'Habis' : 'Menipis'}</span></td>
                <td><button type="button" class="btn btn-primary btn-sm" data-restock="${p.id}">+10 Stok</button></td>
              </tr>
            `).join('') || `<tr><td colspan="6" style="color:var(--success);">Seluruh produk berada di atas batas minimum stok.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;
    bodyEl.querySelectorAll('[data-restock]').forEach((b) => {
      b.onclick = () => {
        const latest = window.RupaPilihanDB.load();
        const p = latest.products.find((x) => x.id === b.dataset.restock);
        if (!p) return;
        p.stock += 10;
        window.RupaPilihanDB.save(latest);
        window.RupaPilihanDB.addLog(`Restok +10 unit untuk ${p.sku} (total ${p.stock}).`);
        renderApp();
      };
    });
  }

  function renderPromos(db, titleEl, bodyEl) {
    titleEl.textContent = 'Kode Promo & Diskon';
    bodyEl.innerHTML = `
      <div class="card-box">
        <form id="promo-form" class="form-row">
          <input class="input font-mono" id="pr-code" placeholder="KODE (mis. LEBARAN12)" required />
          <input class="input" id="pr-val" type="number" min="1" max="90" placeholder="Diskon %" required />
          <input class="input" id="pr-min" type="number" min="0" placeholder="Minimal belanja (Rp)" required />
          <button type="submit" class="btn btn-primary">+ Tambah Promo</button>
        </form>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Kode</th><th>Nilai</th><th>Minimal Belanja</th><th>Periode</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            ${db.promos.map((pr, idx) => `
              <tr>
                <td class="font-mono"><strong>${pr.code}</strong></td>
                <td class="font-mono">${pr.value}%</td>
                <td class="font-mono">${formatIDR(pr.minSubtotal)}</td>
                <td class="small">${pr.period}</td>
                <td><span class="tag ${pr.active ? 'tag-ok' : 'tag-out'}">${pr.active ? 'Aktif' : 'Nonaktif'}</span></td>
                <td><button type="button" class="btn btn-outline btn-sm" data-pr-toggle="${idx}">${pr.active ? 'Nonaktifkan' : 'Aktifkan'}</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    document.getElementById('promo-form').onsubmit = (e) => {
      e.preventDefault();
      const latest = window.RupaPilihanDB.load();
      const code = document.getElementById('pr-code').value.trim().toUpperCase();
      latest.promos.push({
        code,
        titleId: `Promo ${code}`,
        titleEn: `Promo ${code}`,
        descId: 'Promo ditambahkan melalui panel admin (demo).',
        descEn: 'Promo created via admin panel (demo).',
        type: 'percent',
        value: Number(document.getElementById('pr-val').value) || 10,
        minSubtotal: Number(document.getElementById('pr-min').value) || 0,
        period: 'Jadwal Demo',
        active: true
      });
      window.RupaPilihanDB.save(latest);
      window.RupaPilihanDB.addLog(`Promo baru ${code} dibuat.`);
      renderApp();
    };
    bodyEl.querySelectorAll('[data-pr-toggle]').forEach((b) => {
      b.onclick = () => {
        const latest = window.RupaPilihanDB.load();
        const pr = latest.promos[Number(b.dataset.prToggle)];
        if (!pr) return;
        pr.active = !pr.active;
        window.RupaPilihanDB.save(latest);
        renderApp();
      };
    });
  }

  function renderContent(db, titleEl, bodyEl) {
    titleEl.textContent = 'Artikel, Ulasan & FAQ';
    bodyEl.innerHTML = `
      <div class="grid-3">
        <div class="card-box"><strong>${db.articles.length}</strong> <span class="muted small">Artikel Panduan</span></div>
        <div class="card-box"><strong>${db.reviews.length}</strong> <span class="muted small">Ulasan Disetujui</span></div>
        <div class="card-box"><strong>${db.faqs.length}</strong> <span class="muted small">Pertanyaan FAQ</span></div>
      </div>
      <div class="card-box">
        <h2 class="font-serif" style="margin:0 0 12px;font-size:24px;font-weight:400;">Daftar Artikel Panduan</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Judul</th><th>Label</th><th>Tanggal</th><th>Durasi</th></tr></thead>
            <tbody>
              ${db.articles.map((a) => `<tr><td><strong>${a.titleId}</strong><br><span class="xs muted">${a.titleEn}</span></td><td>${a.tagId}</td><td class="font-mono xs">${a.date}</td><td class="font-mono xs">${a.readTime}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderMedia(db, titleEl, bodyEl) {
    titleEl.textContent = 'Media & Kompres WebP Otomatis';
    const remaining = db.meta.maxPhotos - db.meta.usedPhotos.length;
    bodyEl.innerHTML = `
      <div class="card-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <p class="eyebrow" style="margin:0;">Penghitung Batas Foto Paket</p>
            <h2 class="font-serif" style="margin:4px 0 0;font-size:26px;font-weight:400;">${db.meta.usedPhotos.length} dari ${db.meta.maxPhotos} Foto Unik Terpakai</h2>
            <p class="small muted" style="margin:4px 0 0;">Tersisa <strong>${remaining}</strong> slot foto unik. Gambar yang digunakan ulang di halaman berbeda tidak dihitung baru.</p>
          </div>
          <div>
            <label class="btn btn-primary btn-sm" style="cursor:pointer;">
              Uji Kompres ke WebP
              <input type="file" accept="image/*" id="webp-input" style="display:none;" />
            </label>
          </div>
        </div>
        <div id="webp-preview" style="margin-top:16px;"></div>
      </div>
      <div class="grid-4">
        ${db.meta.usedPhotos.map((m) => `
          <div class="card-box" style="padding:10px;">
            <img src="../assets/images/${m.file}" alt="${m.label}" style="aspect-ratio:4/3;object-fit:cover;width:100%;border:1px solid var(--line);margin-bottom:8px;" loading="lazy" />
            <strong class="xs" style="display:block;">${m.label}</strong>
            <span class="mono-meta" style="font-size:10px;">${m.sizeKB} KB · WebP</span>
          </div>
        `).join('')}
      </div>
    `;
    document.getElementById('webp-input').onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const maxW = 1200;
          const scale = Math.min(1, maxW / img.width);
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/webp', 0.8);
          const approxKB = Math.round((dataUrl.length * 0.75) / 1024);
          document.getElementById('webp-preview').innerHTML = `
            <div style="display:flex;gap:16px;align-items:center;padding:12px;border:1px solid var(--line);background:var(--surface);">
              <img src="${dataUrl}" alt="Hasil WebP" style="width:120px;height:90px;object-fit:cover;border:1px solid var(--line);" />
              <div>
                <strong>Berhasil dikonversi ke WebP!</strong>
                <p class="xs muted" style="margin:4px 0 8px;">Asli: ${Math.round(file.size / 1024)} KB → WebP: ${approxKB} KB (${canvas.width}×${canvas.height}px)</p>
                <a href="${dataUrl}" download="rupa-pilihan-kompres.webp" class="btn btn-outline btn-sm">Unduh Hasil WebP</a>
              </div>
            </div>
          `;
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    };
  }

  function renderSettings(db, titleEl, bodyEl) {
    titleEl.textContent = 'Pengaturan Identitas, SEO & Cadangan Data';
    const s = db.settings;
    bodyEl.innerHTML = `
      <form id="set-form" class="card-box">
        <div class="form-row">
          <div class="field"><label>Nama Brand</label><input class="input" id="st-brand" value="${s.brandName}" /></div>
          <div class="field"><label>WhatsApp Utama (628...)</label><input class="input font-mono" id="st-wa" value="${s.whatsapp}" /></div>
        </div>
        <div class="form-row">
          <div class="field"><label>Email Publik</label><input class="input" id="st-email" value="${s.email}" /></div>
          <div class="field"><label>Jam Operasional</label><input class="input" id="st-hours" value="${s.hours}" /></div>
        </div>
        <div class="field"><label>Alamat Galeri Utama</label><input class="input" id="st-addr" value="${s.address}" /></div>
        <div class="field"><label>Banner Pengumuman (ID)</label><input class="input" id="st-ann" value="${s.announcementId}" /></div>
        <div class="field"><label>Meta Description SEO Default</label><textarea class="textarea" id="st-seo">${s.seoDescription}</textarea></div>
        <button type="submit" class="btn btn-primary">Simpan Pengaturan</button>
      </form>
      <div class="card-box" style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;">
        <div>
          <strong>Cadangan Data CMS (JSON)</strong>
          <p class="xs muted" style="margin:2px 0 0;">Unduh seluruh produk, promo, pesanan, dan pengaturan sebagai file cadangan.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" id="st-backup">Unduh Cadangan JSON</button>
          <button type="button" class="btn btn-outline btn-sm" id="st-reset" style="color:var(--danger);">Reset Data Demo</button>
        </div>
      </div>
    `;
    document.getElementById('set-form').onsubmit = (e) => {
      e.preventDefault();
      const latest = window.RupaPilihanDB.load();
      latest.settings.brandName = document.getElementById('st-brand').value.trim();
      latest.settings.whatsapp = document.getElementById('st-wa').value.trim();
      latest.settings.email = document.getElementById('st-email').value.trim();
      latest.settings.hours = document.getElementById('st-hours').value.trim();
      latest.settings.address = document.getElementById('st-addr').value.trim();
      latest.settings.announcementId = document.getElementById('st-ann').value.trim();
      latest.settings.seoDescription = document.getElementById('st-seo').value.trim();
      window.RupaPilihanDB.save(latest);
      window.RupaPilihanDB.addLog('Pengaturan identitas & SEO diperbarui.');
      renderApp();
    };
    document.getElementById('st-backup').onclick = () => {
      const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'backup-cms-rupa-pilihan-demo.json';
      a.click();
    };
    document.getElementById('st-reset').onclick = () => {
      window.RupaPilihanDB.reset();
      renderApp();
    };
  }

  function renderTrash(db, titleEl, bodyEl) {
    titleEl.textContent = 'Sampah & Pemulihan Konten';
    bodyEl.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Jenis</th><th>Nama Item</th><th>Dihapus</th><th>Aksi</th></tr></thead>
          <tbody>
            ${db.trash.map((t, i) => `
              <tr>
                <td class="font-mono xs">${t.type}</td>
                <td><strong>${t.item.nameId || t.item.code}</strong></td>
                <td class="font-mono xs">${t.deletedAt}</td>
                <td><button type="button" class="btn btn-primary btn-sm" data-restore="${i}">Pulihkan</button></td>
              </tr>
            `).join('') || `<tr><td colspan="4" class="muted">Sampah kosong. Produk yang Anda buang akan muncul di sini dan dapat dipulihkan.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;
    bodyEl.querySelectorAll('[data-restore]').forEach((b) => {
      b.onclick = () => {
        const latest = window.RupaPilihanDB.load();
        const [entry] = latest.trash.splice(Number(b.dataset.restore), 1);
        if (entry && entry.type === 'product') latest.products.push(entry.item);
        window.RupaPilihanDB.save(latest);
        window.RupaPilihanDB.addLog(`Konten "${entry.item.nameId}" dipulihkan dari Sampah.`);
        renderApp();
      };
    });
  }

  function renderGuide(titleEl, bodyEl) {
    titleEl.textContent = 'Panduan Penggunaan Panel Admin';
    bodyEl.innerHTML = `
      <div class="card-box" style="background:var(--surface);">
        <p class="eyebrow" style="margin:0;">Manual Operasional Pemilik Toko</p>
        <h2 class="font-serif" style="margin:4px 0 8px;font-size:30px;font-weight:400;">Panduan Penggunaan Panel Admin Rupa Pilihan</h2>
        <p class="muted" style="margin:0;max-width:72ch;">Dirancang agar pemilik brand maupun staf gudang bisa memahami fungsi setiap menu tanpa latar belakang teknis.</p>
      </div>
      <div class="grid-2">
        <div class="card-box"><h3 class="font-serif" style="margin:0 0 6px;font-size:22px;">1. Dashboard Ringkasan</h3><p class="small muted" style="margin:0;">Menampilkan pesanan baru, jumlah produk yang stoknya menipis, produk terlaris, kuota foto unik (8/30), grafik 30 hari, serta log aktivitas terbaru.</p></div>
        <div class="card-box"><h3 class="font-serif" style="margin:0 0 6px;font-size:22px;">2. Pesanan & Nomor Resi</h3><p class="small muted" style="margin:0;">Kelola alur kerja <strong>Pesanan → Konfirmasi → Dikemas → Dikirim → Selesai</strong>. Isi kurir & nomor resi agar pembeli bisa langsung melacaknya di halaman Kontak & Pemesanan. Tersedia tombol <strong>Ekspor CSV</strong>.</p></div>
        <div class="card-box"><h3 class="font-serif" style="margin:0 0 6px;font-size:22px;">3. Produk, Varian & SKU</h3><p class="small muted" style="margin:0;">Tambah katalog baru, ubah stok langsung, pantau varian warna/ukuran dan SKU. Produk yang dibuang masuk ke <strong>Sampah & Pemulihan</strong> agar aman dari salah hapus.</p></div>
        <div class="card-box"><h3 class="font-serif" style="margin:0 0 6px;font-size:22px;">4. Peringatan Stok Menipis</h3><p class="small muted" style="margin:0;">Daftar otomatis barang yang jumlahnya sudah di bawah batas minimum. Klik <strong>+10 Stok</strong> untuk restok cepat setelah barang baru tiba dari pengrajin.</p></div>
        <div class="card-box"><h3 class="font-serif" style="margin:0 0 6px;font-size:22px;">5. Kode Promo & Diskon</h3><p class="small muted" style="margin:0;">Buat kode promo baru (seperti <strong>RUPA10</strong> atau <strong>HAMPERS15</strong>), atur minimal belanja, dan aktif/nonaktifkan kapan saja.</p></div>
        <div class="card-box"><h3 class="font-serif" style="margin:0 0 6px;font-size:22px;">6. Media & Kompres WebP</h3><p class="small muted" style="margin:0;">Pantau batas 30 foto unik paket dan kompres foto baru menjadi format WebP ringan langsung dari browser sebelum diunggah.</p></div>
      </div>
      <div class="card-box">
        <h3 class="font-serif" style="margin:0 0 6px;font-size:22px;">Catatan Mode Demo vs Produksi Live</h3>
        <p class="small muted" style="margin:0;">Seluruh perubahan pada versi demonstrasi ini disimpan di browser Anda (<strong>localStorage</strong>) agar aman diuji pengunjung. Untuk mengaktifkan database cloud Supabase + Login 1 akun admin + RLS produksi, ikuti petunjuk pada file <strong>KONFIGURASI_DAN_INTEGRASI.txt</strong> di dalam paket proyek.</p>
      </div>
    `;
  }

  // Session countdown timer
  setInterval(() => {
    const cur = getSession();
    if (!cur) { window.location.href = 'login.html'; return; }
    const rem = Math.max(0, Math.floor((cur.expiresAt - Date.now()) / 1000));
    const el = document.getElementById('adm-timer');
    if (el) {
      el.textContent = `${String(Math.floor(rem / 60)).padStart(2, '0')}:${String(rem % 60).padStart(2, '0')}`;
    }
  }, 1000);

  renderApp();
})();
