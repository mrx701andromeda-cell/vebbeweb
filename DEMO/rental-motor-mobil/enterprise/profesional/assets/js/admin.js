/* =====================================================================
   ORBIT MOBILITY — Pure Vanilla JS Admin CMS, SEO Auditor & User Guide
   Includes plain-language guide banner on every tab for easy onboarding.
   ===================================================================== */
(function () {
  const SESSION_KEY = 'orbit_static_admin_session';
  const DB_KEY = 'orbit_static_db_v1';
  const SESSION_MS = 2 * 60 * 60 * 1000; // 2 jam

  const { loadDB, saveDB, formatRp, esc, assetPath, toast, hasDateConflict, waUrl } = window.OrbitApp;

  function getSession() {
    try {
      const s = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
      if (s && s.expires > Date.now()) return s;
    } catch (_) {}
    return null;
  }
  function setSession(email, name) {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ email, name, expires: Date.now() + SESSION_MS }));
  }
  function clearSession() { localStorage.removeItem(SESSION_KEY); }
  function addLog(db, action, target) {
    db.logs.unshift({ id: 'log-' + Date.now(), time: new Date().toISOString().slice(0, 16).replace('T', ' '), actor: 'Admin Demo', action, target });
    db.logs = db.logs.slice(0, 80);
  }
  function downloadText(filename, text, mime = 'text/plain;charset=utf-8') {
    const blob = new Blob([text], { type: mime });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 300);
  }

  // ---------- 1) Login Page ----------
  function initLogin() {
    const form = document.getElementById('admin-login-form');
    if (!form) return;
    if (getSession()) { location.href = 'dashboard.html'; return; }
    const demo = window.ORBIT_DEMO_ADMIN;
    document.getElementById('btn-fill-demo')?.addEventListener('click', () => {
      form.email.value = demo.email;
      form.password.value = demo.password;
    });
    document.getElementById('btn-forgot-pw')?.addEventListener('click', () => {
      toast('Simulasi: Tautan reset password dikirim ke email admin (untuk demo gunakan tombol Isi Akun Demo).');
    });
    form.onsubmit = (e) => {
      e.preventDefault();
      if (form.email.value.trim().toLowerCase() === demo.email && form.password.value === demo.password) {
        setSession(demo.email, demo.name);
        toast('Login berhasil! Membuka dashboard...');
        setTimeout(() => location.href = 'dashboard.html', 250);
      } else {
        toast('Email atau password demo tidak cocok. Gunakan ' + demo.email, 'err');
      }
    };
  }

  // ---------- 2) Standalone Guide Page ----------
  function initStandaloneGuide() {
    const root = document.getElementById('standalone-guide-root');
    if (!root) return;
    const guides = window.ORBIT_ADMIN_GUIDE || [];
    const glossary = window.ORBIT_GLOSSARY || [];
    root.innerHTML = guides.map((g, idx) => `
      <article class="card" style="margin-bottom:18px" id="modul-${g.id}">
        <div class="eyebrow">Modul 0${idx + 1}</div>
        <h2 style="margin:4px 0 8px">${esc(g.title)}</h2>
        <p class="text-sm"><strong>Kegunaan:</strong> ${esc(g.purpose)}</p>
        <p class="text-sm text-secondary"><strong>Apa saja di dalamnya:</strong> ${esc(g.contents)}</p>
        <div style="margin:12px 0"><strong class="text-sm">Cara Pakai Langkah demi Langkah:</strong>
          <ol style="margin:6px 0 0;padding-left:20px;font-size:0.88rem;color:var(--text-secondary);display:grid;gap:4px">
            ${g.steps.map(s => `<li>${esc(s)}</li>`).join('')}
          </ol>
        </div>
        <div class="guide-tip">💡 <strong>Tips Praktis:</strong> ${esc(g.tips)}</div>
      </article>`).join('') + `
      <section class="card" style="margin-top:24px">
        <div class="eyebrow">Kamus Singkat</div>
        <h2 style="margin:4px 0 12px">Istilah yang Sering Muncul di Panel Admin</h2>
        <div class="grid-2">${glossary.map(([k, v]) => `<div style="padding:12px;border:1px solid var(--border);border-radius:12px"><strong class="text-sm">${esc(k)}</strong><p class="text-xs text-muted" style="margin:4px 0 0">${esc(v)}</p></div>`).join('')}</div>
      </section>`;
  }

  // ---------- 3) SEO Audit Helper ----------
  function scoreSeoPage(p, domain) {
    let score = 0;
    const issues = [];
    const tLen = (p.title || '').trim().length;
    const dLen = (p.description || '').trim().length;
    if (tLen >= 35 && tLen <= 65) score += 35;
    else { score += 18; issues.push(tLen < 35 ? 'Judul terlalu pendek (ideal 40–60 karakter).' : 'Judul agak panjang, berisiko terpotong di Google.'); }
    if (dLen >= 110 && dLen <= 165) score += 35;
    else { score += 18; issues.push(dLen < 110 ? 'Deskripsi terlalu pendek (ideal 120–160 karakter).' : 'Deskripsi terlalu panjang (maks 160 karakter).'); }
    if ((p.keywords || '').split(',').filter(x => x.trim()).length >= 3) score += 15;
    else issues.push('Tambahkan minimal 3 kata kunci dipisah koma.');
    if (p.robots && p.robots.includes('index')) score += 15;
    else issues.push('Halaman disetel noindex (tidak tampil di Google).');
    if (String(domain || '').includes('contoh-domain-anda')) issues.push('Domain masih contoh — ganti dengan domain asli saat live.');
    return { score: Math.min(100, score), issues };
  }

  // ---------- 4) Admin Dashboard ----------
  function initDashboard() {
    const main = document.getElementById('admin-main');
    if (!main) return;
    const session = getSession();
    if (!session) { location.href = 'login.html'; return; }

    let activeTab = new URLSearchParams(location.search).get('tab') || 'ringkasan';
    let guideOpen = true;
    let selectedSeoIdx = 0;

    document.getElementById('admin-logout')?.addEventListener('click', () => { clearSession(); location.href = 'login.html'; });
    document.querySelectorAll('[data-admin-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.getAttribute('data-admin-tab');
        render();
      });
    });

    function guideBannerHtml(modId) {
      const g = (window.ORBIT_ADMIN_GUIDE || []).find(x => x.id === modId);
      if (!g) return '';
      return `<div class="guide-banner">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <div><span class="eyebrow">Panduan Cepat — ${esc(g.title)}</span><div style="font-weight:700;font-size:0.95rem;margin-top:2px">${esc(g.purpose)}</div></div>
          <div class="btn-row"><button type="button" class="btn btn-secondary btn-sm" id="toggle-guide-body">${guideOpen ? 'Sembunyikan' : 'Lihat Penjelasan'}</button><a class="btn btn-ghost btn-sm" href="panduan-admin.html#modul-${g.id}" target="_blank">Panduan Lengkap ↗</a></div>
        </div>
        ${guideOpen ? `<div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border);font-size:0.86rem;color:var(--text-secondary)">
          <p style="margin:0 0 6px"><strong>Apa saja di menu ini:</strong> ${esc(g.contents)}</p>
          <p style="margin:0"><strong>Tips:</strong> ${esc(g.tips)}</p>
        </div>` : ''}
      </div>`;
    }

    function bindGuideToggle() {
      const b = document.getElementById('toggle-guide-body');
      if (b) b.onclick = () => { guideOpen = !guideOpen; render(); };
    }

    function render() {
      document.querySelectorAll('[data-admin-tab]').forEach(b => b.classList.toggle('is-active', b.getAttribute('data-admin-tab') === activeTab));
      const mobSel = document.getElementById('admin-mobile-tab');
      if (mobSel) { mobSel.value = activeTab; mobSel.onchange = () => { activeTab = mobSel.value; render(); }; }
      const db = loadDB();
      if (activeTab === 'ringkasan') renderRingkasan(db);
      else if (activeTab === 'pesanan') renderPesanan(db);
      else if (activeTab === 'armada') renderArmada(db);
      else if (activeTab === 'jadwal') renderJadwal(db);
      else if (activeTab === 'konten') renderKonten(db);
      else if (activeTab === 'seo') renderSeo(db);
      else if (activeTab === 'pengaturan') renderPengaturan(db);
      else if (activeTab === 'riwayat') renderRiwayat(db);
      else renderPanduan();
      bindGuideToggle();
    }

    function renderRingkasan(db) {
      const activeVeh = db.vehicles.filter(v => v.published).length;
      const pendingBk = db.bookings.filter(b => b.status === 'pending').length;
      const totalRev = db.bookings.filter(b => ['confirmed', 'active', 'completed'].includes(b.status)).reduce((s, b) => s + (b.estimatedTotal || 0), 0);
      const avgSeo = Math.round(db.seoPages.reduce((s, p) => s + scoreSeoPage(p, db.settings.domain).score, 0) / Math.max(1, db.seoPages.length));
      const cats = ['mpv', 'suv', 'ev', 'sedan', 'city'].map(c => ({ c, n: db.vehicles.filter(v => v.category === c).length }));
      const maxN = Math.max(1, ...cats.map(x => x.n));

      main.innerHTML = guideBannerHtml('ringkasan') + `
        <div class="grid-4" style="margin-bottom:20px">
          <div class="kpi-card"><div class="kpi-label">Armada Aktif</div><div class="kpi-val">${activeVeh}</div><div class="text-xs text-muted">dari ${db.vehicles.length} total unit</div></div>
          <div class="kpi-card"><div class="kpi-label">Pesanan Menunggu</div><div class="kpi-val" style="color:var(--accent)">${pendingBk}</div><div class="text-xs text-muted">perlu konfirmasi admin</div></div>
          <div class="kpi-card"><div class="kpi-label">Estimasi Omzet Demo</div><div class="kpi-val" style="font-size:1.35rem">${formatRp(totalRev)}</div><div class="text-xs text-muted">pesanan terkonfirmasi & selesai</div></div>
          <div class="kpi-card"><div class="kpi-label">Rata-rata Skor SEO</div><div class="kpi-val" style="color:${avgSeo >= 80 ? 'var(--success)' : 'var(--warning)'}">${avgSeo}/100</div><div class="text-xs text-muted">15 halaman publik</div></div>
        </div>
        <div class="grid-2" style="align-items:start">
          <div class="card">
            <h2 style="margin:0 0 14px;font-size:1.05rem">Distribusi Armada per Kategori</h2>
            <svg viewBox="0 0 420 180" style="width:100%;height:auto">
              ${cats.map((x, i) => {
                const h = Math.round((x.n / maxN) * 110);
                const px = 28 + i * 76;
                return `<rect x="${px}" y="${138 - h}" width="46" height="${h}" rx="8" fill="${i % 2 === 0 ? '#F97316' : '#0F172A'}"/>
                        <text x="${px + 23}" y="${130 - h}" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">${x.n}</text>
                        <text x="${px + 23}" y="160" text-anchor="middle" font-size="10" fill="#64748b">${x.c.toUpperCase()}</text>`;
              }).join('')}
            </svg>
          </div>
          <div class="card">
            <h2 style="margin:0 0 12px;font-size:1.05rem">Pengingat Servis & Pajak Terdekat</h2>
            <div style="display:grid;gap:8px">
              ${db.vehicles.slice(0, 5).map(v => `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border:1px solid var(--border);border-radius:10px;font-size:0.84rem"><strong>${esc(v.name)}</strong><span class="mono text-xs text-muted">Servis: ${esc(v.nextServiceDate || '-')} · Pajak: ${esc(v.taxDueDate || '-')}</span></div>`).join('')}
            </div>
          </div>
        </div>
        <div class="card" style="margin-top:18px">
          <h2 style="margin:0 0 10px;font-size:1.05rem">Aksi Cepat Harian</h2>
          <div class="btn-row">
            <button class="btn btn-primary btn-sm" data-jump="pesanan">Cek Pesanan Masuk (${pendingBk})</button>
            <button class="btn btn-secondary btn-sm" data-jump="armada">+ Kelola Armada</button>
            <button class="btn btn-secondary btn-sm" data-jump="seo">Audit SEO 15 Halaman</button>
            <button class="btn btn-secondary btn-sm" data-jump="konten">Unggah Foto WebP</button>
          </div>
        </div>`;
      main.querySelectorAll('[data-jump]').forEach(b => b.onclick = () => { activeTab = b.getAttribute('data-jump'); render(); });
    }

    function renderPesanan(db) {
      main.innerHTML = guideBannerHtml('pesanan') + `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px">
            <h2 style="margin:0;font-size:1.15rem">Daftar Pesanan Masuk (${db.bookings.length})</h2>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-export-csv">Ekspor CSV (Excel)</button>
          </div>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Kode</th><th>Penyewa</th><th>Unit</th><th>Tanggal</th><th>Total</th><th>Status</th><th>Aksi</th></tr></thead><tbody>
            ${db.bookings.map(b => `<tr>
              <td class="mono" style="font-weight:700">${esc(b.code)}</td>
              <td><strong>${esc(b.customerName)}</strong><div class="text-xs text-muted">${esc(b.customerPhone)}</div></td>
              <td>${esc(b.vehicleName)}<div class="text-xs text-muted">${esc(b.deliveryZone)} ${b.withDriver ? '· +Supir' : '· Lepas Kunci'}</div></td>
              <td class="mono text-xs">${esc(b.startDate)}<br>${esc(b.endDate)}</td>
              <td class="mono" style="font-weight:700">${formatRp(b.estimatedTotal)}</td>
              <td><select class="bk-status-sel" data-id="${b.id}" style="padding:6px 8px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface);color:var(--text);font-size:0.8rem">
                ${['pending', 'confirmed', 'active', 'completed', 'cancelled'].map(st => `<option value="${st}" ${b.status === st ? 'selected' : ''}>${st}</option>`).join('')}
              </select></td>
              <td><div class="btn-row">
                <a class="btn btn-secondary btn-sm" target="_blank" rel="noopener" href="${waUrl(b.customerPhone, 'Halo ' + b.customerName + ', terkait pesanan ' + b.code + ' (' + b.vehicleName + '), status saat ini: ' + b.status)}">WA</a>
                <button type="button" class="btn btn-ghost btn-sm bk-del" data-id="${b.id}" style="color:var(--danger)">Hapus</button>
              </div></td>
            </tr>`).join('')}
          </tbody></table></div>
        </div>`;
      main.querySelector('#btn-export-csv').onclick = () => {
        const rows = [['Kode', 'Nama', 'Telepon', 'Unit', 'Mulai', 'Selesai', 'Total', 'Status'], ...db.bookings.map(b => [b.code, b.customerName, b.customerPhone, b.vehicleName, b.startDate, b.endDate, b.estimatedTotal, b.status])];
        downloadText('laporan-pesanan-orbit.csv', rows.map(r => r.map(x => '"' + String(x).replace(/"/g, '""') + '"').join(',')).join('\n'), 'text/csv;charset=utf-8');
        toast('CSV pesanan berhasil diunduh.');
      };
      main.querySelectorAll('.bk-status-sel').forEach(sel => sel.onchange = () => {
        const bk = db.bookings.find(x => x.id === sel.getAttribute('data-id'));
        if (!bk) return;
        const next = sel.value;
        if (['confirmed', 'active'].includes(next)) {
          const clash = db.bookings.some(o => o.id !== bk.id && o.vehicleId === bk.vehicleId && ['confirmed', 'active'].includes(o.status) && bk.startDate <= o.endDate && bk.endDate >= o.startDate);
          if (clash) { toast('Bentrok jadwal dengan pesanan aktif lain pada unit ini!', 'err'); render(); return; }
        }
        bk.status = next;
        addLog(db, 'Ubah status pesanan → ' + next, bk.code);
        saveDB(db); toast('Status ' + bk.code + ' diperbarui.'); render();
      });
      main.querySelectorAll('.bk-del').forEach(btn => btn.onclick = () => {
        const idx = db.bookings.findIndex(x => x.id === btn.getAttribute('data-id'));
        if (idx < 0) return;
        const [removed] = db.bookings.splice(idx, 1);
        db.trash.unshift({ kind: 'booking', label: removed.code + ' — ' + removed.customerName, data: removed, deletedAt: new Date().toISOString() });
        addLog(db, 'Pindahkan pesanan ke Sampah', removed.code);
        saveDB(db); toast('Pesanan dipindahkan ke Sampah (dapat dipulihkan).'); render();
      });
    }

    function renderArmada(db) {
      main.innerHTML = guideBannerHtml('armada') + `
        <div class="card" style="margin-bottom:18px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px">
            <h2 style="margin:0;font-size:1.15rem">Daftar Armada (${db.vehicles.length} unit)</h2>
            <button type="button" class="btn btn-primary btn-sm" id="btn-new-veh">+ Tambah Unit Baru</button>
          </div>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Unit</th><th>Kategori</th><th>Tarif/Hari</th><th>Status</th><th>Tayang</th><th>Servis</th><th>Aksi</th></tr></thead><tbody>
            ${db.vehicles.map(v => `<tr>
              <td><div style="display:flex;align-items:center;gap:10px"><img src="${assetPath(v.image)}" alt="" style="width:58px;height:38px;object-fit:cover;border-radius:6px"><div><strong>${esc(v.name)}</strong><div class="text-xs text-muted">${esc(v.transmission)} · ${esc(v.fuel)} · ${v.seats || 5} kursi</div></div></div></td>
              <td>${esc(v.category.toUpperCase())}</td>
              <td class="mono" style="font-weight:700">${formatRp(v.dailyRate)}</td>
              <td><span class="badge ${v.status === 'available' ? 'badge-avail' : v.status === 'rented' ? 'badge-rent' : 'badge-maint'}">${esc(v.status)}</span></td>
              <td>${v.published ? '✓ Tayang' : 'Draft'}</td>
              <td class="mono text-xs">${esc(v.nextServiceDate || '-')}</td>
              <td><div class="btn-row"><button class="btn btn-secondary btn-sm veh-edit" data-id="${v.id}">Edit</button><button class="btn btn-ghost btn-sm veh-del" data-id="${v.id}" style="color:var(--danger)">Hapus</button></div></td>
            </tr>`).join('')}
          </tbody></table></div>
        </div>
        <div id="veh-form-wrap"></div>`;

      function openVehForm(existing) {
        const v = existing || { id: '', name: '', brand: '', category: 'mpv', year: 2025, transmission: 'Automatic', fuel: 'Bensin', seats: 7, dailyRate: 950000, weeklyRate: 5900000, monthlyRate: 18500000, driverAddon: 250000, deposit: 1500000, status: 'available', published: true, featured: false, sortOrder: db.vehicles.length + 1, image: 'assets/images/foto-02-mpv-eksekutif-putih.webp', nextServiceDate: '2027-02-01', taxDueDate: '2027-08-01', descriptionId: '', descriptionEn: '' };
        const wrap = document.getElementById('veh-form-wrap');
        wrap.innerHTML = `<form class="card form-grid" id="veh-edit-form">
          <h3 style="margin:0">${existing ? 'Edit Unit Mobil: ' + esc(v.name) : 'Tambah Unit Mobil Baru'}</h3>
          <div class="form-grid-2">
            <div class="field"><label>Nama Mobil</label><input name="name" required value="${esc(v.name)}"></div>
            <div class="field"><label>Merek</label><input name="brand" required value="${esc(v.brand)}"></div>
            <div class="field"><label>Kategori</label><select name="category">${['mpv', 'suv', 'ev', 'sedan', 'city'].map(c => `<option value="${c}" ${v.category === c ? 'selected' : ''}>${c.toUpperCase()}</option>`).join('')}</select></div>
            <div class="field"><label>Tahun</label><input name="year" type="number" value="${v.year}"></div>
            <div class="field"><label>Transmisi</label><input name="transmission" value="${esc(v.transmission)}"></div>
            <div class="field"><label>Bahan Bakar</label><input name="fuel" value="${esc(v.fuel)}"></div>
            <div class="field"><label>Kapasitas Kursi</label><input name="seats" type="number" min="2" max="15" value="${v.seats || 5}"></div>
            <div class="field"><label>Tarif Harian (Rp)</label><input name="dailyRate" type="number" value="${v.dailyRate}"></div>
            <div class="field"><label>Tarif Mingguan (Rp)</label><input name="weeklyRate" type="number" value="${v.weeklyRate}"></div>
            <div class="field"><label>Status Unit</label><select name="status">${['available', 'rented', 'maintenance', 'reserved'].map(s => `<option value="${s}" ${v.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
            <div class="field"><label>Jadwal Servis Berikutnya</label><input name="nextServiceDate" type="date" value="${esc(v.nextServiceDate)}"></div>
          </div>
          <div class="field"><label>Deskripsi Singkat (ID)</label><textarea name="descriptionId" rows="2">${esc(v.descriptionId)}</textarea></div>
          <label style="display:flex;gap:14px;font-size:0.86rem"><span style="display:flex;gap:6px;align-items:center"><input type="checkbox" name="published" ${v.published ? 'checked' : ''}> Tayang di Publik</span><span style="display:flex;gap:6px;align-items:center"><input type="checkbox" name="featured" ${v.featured ? 'checked' : ''}> Tampilkan di Beranda</span></label>
          <div class="btn-row"><button type="submit" class="btn btn-primary btn-sm">Simpan Unit</button><button type="button" class="btn btn-secondary btn-sm" id="veh-cancel">Batal</button></div>
        </form>`;
        wrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        wrap.querySelector('#veh-cancel').onclick = () => wrap.innerHTML = '';
        wrap.querySelector('#veh-edit-form').onsubmit = (e) => {
          e.preventDefault();
          const f = e.target;
          const payload = {
            ...v,
            id: v.id || 'v-' + Date.now(),
            slug: v.slug || f.name.value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            name: f.name.value.trim(), brand: f.brand.value.trim(), category: f.category.value,
            year: Number(f.year.value), transmission: f.transmission.value.trim(), fuel: f.fuel.value.trim(),
            seats: Number(f.seats.value || 5),
            dailyRate: Number(f.dailyRate.value), weeklyRate: Number(f.weeklyRate.value),
            status: f.status.value, nextServiceDate: f.nextServiceDate.value,
            descriptionId: f.descriptionId.value.trim(), descriptionEn: v.descriptionEn || f.descriptionId.value.trim(),
            published: f.published.checked, featured: f.featured.checked,
          };
          if (existing) { Object.assign(existing, payload); addLog(db, 'Edit armada', payload.name); }
          else { db.vehicles.push(payload); addLog(db, 'Tambah armada baru', payload.name); }
          saveDB(db); toast('Unit ' + payload.name + ' tersimpan.'); render();
        };
      }
      main.querySelector('#btn-new-veh').onclick = () => openVehForm(null);
      main.querySelectorAll('.veh-edit').forEach(b => b.onclick = () => openVehForm(db.vehicles.find(x => x.id === b.getAttribute('data-id'))));
      main.querySelectorAll('.veh-del').forEach(b => b.onclick = () => {
        const idx = db.vehicles.findIndex(x => x.id === b.getAttribute('data-id'));
        if (idx < 0) return;
        const [removed] = db.vehicles.splice(idx, 1);
        db.trash.unshift({ kind: 'vehicle', label: removed.name, data: removed, deletedAt: new Date().toISOString() });
        addLog(db, 'Pindahkan unit ke Sampah', removed.name);
        saveDB(db); toast('Unit dipindahkan ke Sampah.'); render();
      });
    }

    function renderJadwal(db) {
      const today = new Date().toISOString().slice(0, 10);
      main.innerHTML = guideBannerHtml('jadwal') + `
        <div class="card" style="margin-bottom:18px">
          <h2 style="margin:0 0 12px;font-size:1.1rem">Cek Bentrok Jadwal Cepat</h2>
          <div class="grid-4" style="align-items:end">
            <div class="field"><label>Unit</label><select id="j-unit">${db.vehicles.map(v => `<option value="${v.id}">${esc(v.name)}</option>`).join('')}</select></div>
            <div class="field"><label>Mulai</label><input id="j-start" type="date" value="${today}"></div>
            <div class="field"><label>Selesai</label><input id="j-end" type="date" value="${today}"></div>
            <button type="button" class="btn btn-primary btn-sm" id="j-check">Cek Bentrok</button>
          </div>
          <div id="j-result" class="text-sm" style="margin-top:12px;font-weight:700"></div>
        </div>
        <div class="card">
          <h2 style="margin:0 0 12px;font-size:1.1rem">Jadwal Sewa Aktif & Terkonfirmasi</h2>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Unit</th><th>Penyewa</th><th>Rentang Tanggal</th><th>Status</th></tr></thead><tbody>
            ${db.bookings.filter(b => ['active', 'confirmed', 'pending'].includes(b.status)).map(b => `<tr><td><strong>${esc(b.vehicleName)}</strong></td><td>${esc(b.customerName)}</td><td class="mono">${esc(b.startDate)} → ${esc(b.endDate)}</td><td><span class="badge ${b.status === 'active' || b.status === 'confirmed' ? 'badge-avail' : 'badge-warn'}">${esc(b.status)}</span></td></tr>`).join('')}
          </tbody></table></div>
        </div>`;
      main.querySelector('#j-check').onclick = () => {
        const clash = hasDateConflict(db, document.getElementById('j-unit').value, document.getElementById('j-start').value, document.getElementById('j-end').value);
        const out = document.getElementById('j-result');
        out.style.color = clash ? 'var(--danger)' : 'var(--success)';
        out.textContent = clash ? '⚠ Jadwal BENTROK dengan pesanan aktif/dikonfirmasi!' : '✓ Aman — Unit tersedia pada tanggal tersebut.';
      };
    }

    function renderKonten(db) {
      const cap = 30;
      const used = db.gallery.length;
      main.innerHTML = guideBannerHtml('konten') + `
        <form class="card form-grid" id="cms-text-form" style="margin-bottom:18px">
          <h2 style="margin:0;font-size:1.1rem">Teks Beranda & Bar Pengumuman</h2>
          <div class="form-grid-2">
            <div class="field"><label>Headline Beranda (ID)</label><input name="heroHeadlineId" value="${esc(db.settings.heroHeadlineId)}"></div>
            <div class="field"><label>Headline Beranda (EN)</label><input name="heroHeadlineEn" value="${esc(db.settings.heroHeadlineEn)}"></div>
            <div class="field"><label>Pengumuman Promo (ID)</label><input name="announcementId" value="${esc(db.settings.announcementId)}"></div>
            <div class="field"><label>Pengumuman Promo (EN)</label><input name="announcementEn" value="${esc(db.settings.announcementEn)}"></div>
          </div>
          <div class="field"><label>Subjudul Beranda (ID)</label><textarea name="heroSubId" rows="2">${esc(db.settings.heroSubId)}</textarea></div>
          <div><button type="submit" class="btn btn-primary btn-sm">Simpan Teks Beranda</button></div>
        </form>
        <div class="card" style="margin-bottom:18px">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px">
            <div><h2 style="margin:0;font-size:1.1rem">Galeri Foto (Kompresi WebP Otomatis)</h2><div class="text-xs text-muted">Kapasitas slot foto digunakan: <strong>${used} / ${cap}</strong></div></div>
            <label class="btn btn-primary btn-sm" style="cursor:pointer">+ Unggah Foto<input id="cms-photo-input" type="file" accept="image/*" hidden></label>
          </div>
          <div class="grid-4">${db.gallery.map((g, i) => `<div style="border:1px solid var(--border);border-radius:12px;overflow:hidden"><img src="${assetPath(g.src)}" style="width:100%;aspect-ratio:16/10;object-fit:cover;display:block"><div style="padding:8px"><div class="text-xs" style="font-weight:700">${esc(g.title)}</div><button type="button" class="btn btn-ghost btn-sm gal-del" data-idx="${i}" style="color:var(--danger);padding:2px 0">Hapus</button></div></div>`).join('')}</div>
        </div>
        <div class="card">
          <h2 style="margin:0 0 12px;font-size:1.1rem">3 Slot Video Galeri</h2>
          <div class="grid-3">${db.videos.map((v, i) => `<div class="field"><label>Judul Slot 0${i + 1}</label><input class="vid-t" data-idx="${i}" value="${esc(v.title)}"><label style="margin-top:6px">Tautan Embed / MP4</label><input class="vid-u" data-idx="${i}" placeholder="https://youtube.com/..." value="${esc(v.url)}"></div>`).join('')}</div>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-save-videos" style="margin-top:12px">Simpan Slot Video</button>
        </div>`;
      main.querySelector('#cms-text-form').onsubmit = (e) => {
        e.preventDefault();
        const f = e.target;
        Object.assign(db.settings, { heroHeadlineId: f.heroHeadlineId.value, heroHeadlineEn: f.heroHeadlineEn.value, heroSubId: f.heroSubId.value, announcementId: f.announcementId.value, announcementEn: f.announcementEn.value });
        addLog(db, 'Perbarui teks CMS beranda', 'Beranda');
        saveDB(db); toast('Konten beranda tersimpan.');
      };
      main.querySelector('#cms-photo-input').onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (db.gallery.length >= cap) { toast('Batas maksimal 30 foto telah tercapai.', 'err'); return; }
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const maxW = 1100;
            const scale = Math.min(1, maxW / img.width);
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            const webp = canvas.toDataURL('image/webp', 0.78);
            db.gallery.push({ id: 'g-' + Date.now(), title: file.name.replace(/\.[^.]+$/, ''), category: 'Upload', src: webp, caption: 'Diupload via Admin CMS (WebP).' });
            addLog(db, 'Unggah foto WebP', file.name);
            saveDB(db); toast('Foto berhasil dikompres ke WebP & ditambahkan!'); render();
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      };
      main.querySelectorAll('.gal-del').forEach(b => b.onclick = () => {
        db.gallery.splice(Number(b.getAttribute('data-idx')), 1);
        saveDB(db); toast('Foto dihapus dari galeri.'); render();
      });
      main.querySelector('#btn-save-videos').onclick = () => {
        main.querySelectorAll('.vid-t').forEach(el => db.videos[el.dataset.idx].title = el.value);
        main.querySelectorAll('.vid-u').forEach(el => db.videos[el.dataset.idx].url = el.value);
        saveDB(db); toast('3 slot video berhasil diperbarui.');
      };
    }

    function renderSeo(db) {
      const p = db.seoPages[selectedSeoIdx] || db.seoPages[0];
      const audit = scoreSeoPage(p, db.settings.domain);
      main.innerHTML = guideBannerHtml('seo') + `
        <div class="grid-2" style="grid-template-columns:minmax(220px,300px) 1fr;align-items:start">
          <div class="card" style="padding:10px">
            <div class="eyebrow" style="padding:6px 8px">15 Halaman Publik</div>
            <div style="display:grid;gap:4px;max-height:520px;overflow:auto">
              ${db.seoPages.map((pg, i) => {
                const sc = scoreSeoPage(pg, db.settings.domain).score;
                return `<button type="button" class="admin-nav-btn seo-pick ${i === selectedSeoIdx ? 'is-active' : ''}" data-idx="${i}" style="justify-content:space-between;font-size:0.84rem"><span>${esc(pg.label)}</span><span class="mono" style="color:${sc >= 85 ? 'var(--success)' : 'var(--warning)'}">${sc}</span></button>`;
              }).join('')}
            </div>
          </div>
          <div class="card form-grid">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
              <div><div class="eyebrow">${esc(p.path)}</div><h2 style="margin:2px 0;font-size:1.15rem">Editor SEO — ${esc(p.label)}</h2></div>
              <span class="badge ${audit.score >= 85 ? 'badge-avail' : 'badge-warn'}">Skor: ${audit.score}/100</span>
            </div>
            <div class="serp-preview">
              <div class="serp-url">${esc(db.settings.domain)}/${esc(p.path === 'index.html' ? '' : p.path)}</div>
              <div class="serp-title" id="seo-prev-t">${esc(p.title)}</div>
              <div class="serp-desc" id="seo-prev-d">${esc(p.description)}</div>
            </div>
            <div class="field"><label>Judul SEO (<span id="seo-t-len">${p.title.length}</span>/60 karakter ideal)</label><input id="seo-in-t" value="${esc(p.title)}"></div>
            <div class="field"><label>Meta Description (<span id="seo-d-len">${p.description.length}</span>/160 karakter ideal)</label><textarea id="seo-in-d" rows="3">${esc(p.description)}</textarea></div>
            <div class="field"><label>Kata Kunci (pisah koma)</label><input id="seo-in-k" value="${esc(p.keywords)}"></div>
            <div class="field"><label>Robots</label><select id="seo-in-r"><option value="index,follow" ${p.robots === 'index,follow' ? 'selected' : ''}>index,follow (Tampil di Google)</option><option value="noindex,nofollow" ${p.robots !== 'index,follow' ? 'selected' : ''}>noindex,nofollow (Sembunyikan)</option></select></div>
            ${audit.issues.length ? `<div style="padding:10px 12px;border-radius:10px;background:var(--accent-soft);font-size:0.82rem;color:var(--text)"><strong>Saran Perbaikan:</strong><ul style="margin:4px 0 0;padding-left:18px">${audit.issues.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
            <div class="btn-row">
              <button type="button" class="btn btn-primary btn-sm" id="seo-save">Simpan SEO Halaman</button>
              <button type="button" class="btn btn-secondary btn-sm" id="seo-dl-sitemap">Unduh sitemap.xml</button>
              <button type="button" class="btn btn-secondary btn-sm" id="seo-dl-robots">Unduh robots.txt</button>
            </div>
          </div>
        </div>`;
      main.querySelectorAll('.seo-pick').forEach(b => b.onclick = () => { selectedSeoIdx = Number(b.getAttribute('data-idx')); render(); });
      const tIn = document.getElementById('seo-in-t'), dIn = document.getElementById('seo-in-d');
      tIn.oninput = () => { document.getElementById('seo-t-len').textContent = tIn.value.length; document.getElementById('seo-prev-t').textContent = tIn.value; };
      dIn.oninput = () => { document.getElementById('seo-d-len').textContent = dIn.value.length; document.getElementById('seo-prev-d').textContent = dIn.value; };
      main.querySelector('#seo-save').onclick = () => {
        p.title = tIn.value.trim(); p.description = dIn.value.trim();
        p.keywords = document.getElementById('seo-in-k').value.trim();
        p.robots = document.getElementById('seo-in-r').value;
        addLog(db, 'Perbarui SEO halaman', p.label);
        saveDB(db); toast('Metadata SEO disimpan.'); render();
      };
      main.querySelector('#seo-dl-sitemap').onclick = () => {
        const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          db.seoPages.map(pg => `  <url><loc>${db.settings.domain}/${pg.path === 'index.html' ? '' : pg.path}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`).join('\n') + '\n</urlset>';
        downloadText('sitemap.xml', xml, 'application/xml');
        toast('sitemap.xml berhasil diunduh.');
      };
      main.querySelector('#seo-dl-robots').onclick = () => {
        downloadText('robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /database/\nSitemap: ${db.settings.domain}/sitemap.xml\n`);
        toast('robots.txt berhasil diunduh.');
      };
    }

    function renderPengaturan(db) {
      const s = db.settings;
      main.innerHTML = guideBannerHtml('pengaturan') + `
        <form class="card form-grid" id="settings-form">
          <h2 style="margin:0;font-size:1.15rem">Identitas Usaha, Kontak & Integrasi</h2>
          <div class="form-grid-2">
            <div class="field"><label>Nama Brand</label><input name="brandName" value="${esc(s.brandName)}"></div>
            <div class="field"><label>Domain Website (untuk SEO)</label><input name="domain" value="${esc(s.domain)}"></div>
            <div class="field"><label>Nomor WhatsApp (tanpa + / spasi)</label><input name="whatsapp" value="${esc(s.whatsapp)}"></div>
            <div class="field"><label>Tampilan Telepon Publik</label><input name="phoneDisplay" value="${esc(s.phoneDisplay)}"></div>
            <div class="field"><label>Email Resmi</label><input name="email" value="${esc(s.email)}"></div>
            <div class="field"><label>Jam Operasional (ID)</label><input name="operatingHoursId" value="${esc(s.operatingHoursId)}"></div>
            <div class="field"><label>Google Analytics 4 ID (opsional)</label><input name="ga4Id" placeholder="G-XXXXXXXXXX" value="${esc(s.ga4Id)}"></div>
            <div class="field"><label>Meta Pixel ID (opsional)</label><input name="metaPixelId" placeholder="1234567890" value="${esc(s.metaPixelId)}"></div>
          </div>
          <div class="field"><label>Catatan Deposit (ID)</label><textarea name="depositNoteId" rows="2">${esc(s.depositNoteId)}</textarea></div>
          <div><button type="submit" class="btn btn-primary btn-sm">Simpan Pengaturan</button></div>
        </form>`;
      main.querySelector('#settings-form').onsubmit = (e) => {
        e.preventDefault();
        const f = e.target;
        Object.assign(db.settings, {
          brandName: f.brandName.value.trim(), domain: f.domain.value.trim(),
          whatsapp: f.whatsapp.value.replace(/[^0-9]/g, ''), phoneDisplay: f.phoneDisplay.value.trim(),
          email: f.email.value.trim(), operatingHoursId: f.operatingHoursId.value.trim(),
          ga4Id: f.ga4Id.value.trim(), metaPixelId: f.metaPixelId.value.trim(),
          depositNoteId: f.depositNoteId.value.trim(),
        });
        addLog(db, 'Perbarui pengaturan website', db.settings.brandName);
        saveDB(db); toast('Pengaturan berhasil disimpan.');
      };
    }

    function renderRiwayat(db) {
      main.innerHTML = guideBannerHtml('riwayat') + `
        <div class="card" style="margin-bottom:18px">
          <h2 style="margin:0 0 12px;font-size:1.1rem">Backup & Pulihkan Data</h2>
          <div class="btn-row">
            <button type="button" class="btn btn-primary btn-sm" id="bk-export">Unduh Backup JSON</button>
            <label class="btn btn-secondary btn-sm" style="cursor:pointer">Impor Backup JSON<input type="file" id="bk-import" accept=".json,application/json" hidden></label>
            <button type="button" class="btn btn-ghost btn-sm" id="bk-reset" style="color:var(--danger)">Reset ke Data Demo Awal</button>
          </div>
        </div>
        <div class="grid-2" style="align-items:start">
          <div class="card"><h3 style="margin:0 0 10px">Sampah (Data Terhapus Sementara)</h3>
            ${db.trash.length ? db.trash.map((t, i) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border);font-size:0.86rem"><span>[${esc(t.kind)}] ${esc(t.label)}</span><button class="btn btn-secondary btn-sm trash-restore" data-idx="${i}">Pulihkan</button></div>`).join('') : '<p class="text-sm text-muted">Keranjang sampah kosong.</p>'}
          </div>
          <div class="card"><h3 style="margin:0 0 10px">Riwayat Aktivitas Admin</h3>
            <div style="display:grid;gap:6px;max-height:320px;overflow:auto">${db.logs.map(l => `<div class="text-xs" style="padding:6px 0;border-bottom:1px solid var(--border)"><span class="mono text-muted">${esc(l.time)}</span> · <strong>${esc(l.action)}</strong> — ${esc(l.target)}</div>`).join('')}</div>
          </div>
        </div>`;
      main.querySelector('#bk-export').onclick = () => {
        downloadText('orbit-backup-' + new Date().toISOString().slice(0, 10) + '.json', JSON.stringify(db, null, 2), 'application/json');
        toast('Backup JSON berhasil diunduh.');
      };
      main.querySelector('#bk-import').onchange = (e) => {
        const f = e.target.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          try {
            const parsed = JSON.parse(r.result);
            if (!parsed.vehicles || !parsed.settings) throw new Error('invalid');
            saveDB(parsed); toast('Data backup berhasil diimpor!'); render();
          } catch (_) { toast('File JSON tidak valid.', 'err'); }
        };
        r.readAsText(f);
      };
      main.querySelector('#bk-reset').onclick = () => {
        localStorage.removeItem(DB_KEY);
        toast('Data berhasil dikembalikan ke demo awal.');
        render();
      };
      main.querySelectorAll('.trash-restore').forEach(b => b.onclick = () => {
        const idx = Number(b.getAttribute('data-idx'));
        const item = db.trash.splice(idx, 1)[0];
        if (item.kind === 'vehicle') db.vehicles.push(item.data);
        if (item.kind === 'booking') db.bookings.unshift(item.data);
        addLog(db, 'Pulihkan data dari Sampah', item.label);
        saveDB(db); toast('Data dipulihkan!'); render();
      });
    }

    function renderPanduan() {
      const guides = window.ORBIT_ADMIN_GUIDE || [];
      main.innerHTML = `<div class="card" style="margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
        <div><div class="eyebrow">Buku Manual Bahasa Sederhana</div><h2 style="margin:2px 0">Panduan Lengkap Penggunaan Panel Admin</h2></div>
        <a class="btn btn-primary btn-sm" href="panduan-admin.html" target="_blank">Buka Versi Cetak ↗</a>
      </div>
      <div class="grid-2">${guides.map((g, i) => `<article class="card"><div class="eyebrow">Modul 0${i + 1}</div><h3 style="margin:4px 0 6px">${esc(g.title)}</h3><p class="text-sm"><strong>Fungsi:</strong> ${esc(g.purpose)}</p><p class="text-xs text-muted"><strong>Isi menu:</strong> ${esc(g.contents)}</p><div class="guide-tip">💡 ${esc(g.tips)}</div></article>`).join('')}</div>`;
    }

    render();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initLogin();
    initStandaloneGuide();
    initDashboard();
  });
})();
