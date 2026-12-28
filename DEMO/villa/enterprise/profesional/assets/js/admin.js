/**
 * RUMAH EMBUN — Panel Admin & CMS Engine (Mode DEMO localStorage)
 * Modul: Dashboard Ringkasan (Unit terisi, tamu terdekat, jadwal kebersihan),
 * Reservasi & CSV Export, Kalender per Unit, Jadwal Kebersihan,
 * CMS Unit/Tarif Musiman/Layanan/Promo/FAQ, Kompres WebP (maks. 30),
 * Pengaturan & SEO + Backup JSON, Sampah & Pemulihan, serta Panduan Penggunaan Lengkap.
 */
(function () {
  const SESSION_KEY = 'rumah_embun_admin_session';
  const THEME_KEY = 'rumah_embun_theme';

  let session = null;
  try { session = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null'); } catch { session = null; }
  if (!session || Date.now() > (session.expiresAt || 0)) {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.href = 'login.html';
    return;
  }

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const formatRp = n => 'Rp' + Math.round(Number(n) || 0).toLocaleString('id-ID');
  let activeTab = 'overview';
  let calUnitId = 'u1';
  let calMonth = 11;
  let calYear = 2026;
  let cmsSub = 'units';

  function toast(msg) {
    let el = document.getElementById('re-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 're-toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function applyTheme(t) {
    document.documentElement.classList.toggle('dark', t === 'dark');
    localStorage.setItem(THEME_KEY, t);
    const btn = document.getElementById('admin-theme-btn');
    if (btn) btn.innerHTML = t === 'dark'
      ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l1.41 1.41M19.07 4.93l1.41 1.41"/></svg>'
      : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>';
  }

  function logActivity(data, text) {
    data.activityLog.unshift({ time: new Date().toISOString().slice(0, 16).replace('T', ' '), actor: 'Admin Demo', text });
  }

  function downloadBlob(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  }

  function refreshBadges() {
    const d = window.loadVillaData();
    document.getElementById('badge-res').textContent = d.reservations.filter(r => r.status === 'permintaan').length;
    document.getElementById('badge-clean').textContent = d.cleaningSchedules.filter(c => c.status !== 'selesai').length;
    document.getElementById('badge-media').textContent = `${d.gallery.length}/${d.meta.photoQuotaMax || 30}`;
    document.getElementById('badge-trash').textContent = (d.trash || []).length;
  }

  function setTab(tab) {
    activeTab = tab;
    document.querySelectorAll('#admin-nav .admin-nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    document.getElementById('admin-sidebar').classList.remove('open');
    const titles = {
      overview: 'Dashboard Ringkasan',
      reservations: 'Reservasi & Data Tamu',
      calendar: 'Kalender Ketersediaan per Unit',
      cleaning: 'Jadwal Kebersihan Unit',
      cms: 'CMS Unit, Tarif & Layanan',
      media: 'Media & Kompres WebP',
      settings: 'Pengaturan, SEO & Backup',
      trash: 'Sampah & Pemulihan',
      guide: 'Panduan Penggunaan Panel Admin'
    };
    document.getElementById('admin-page-title').textContent = titles[tab] || 'Dashboard';
    renderView();
  }

  function renderView() {
    refreshBadges();
    const view = document.getElementById('admin-view');
    const data = window.loadVillaData();
    if (activeTab === 'overview') return renderOverview(view, data);
    if (activeTab === 'reservations') return renderReservations(view, data);
    if (activeTab === 'calendar') return renderAdminCalendar(view, data);
    if (activeTab === 'cleaning') return renderCleaning(view, data);
    if (activeTab === 'cms') return renderCms(view, data);
    if (activeTab === 'media') return renderMedia(view, data);
    if (activeTab === 'settings') return renderSettings(view, data);
    if (activeTab === 'trash') return renderTrash(view, data);
    if (activeTab === 'guide') return renderGuide(view);
  }

  // 1. Overview
  function renderOverview(view, data) {
    const reqCount = data.reservations.filter(r => r.status === 'permintaan').length;
    const occupied = data.reservations.filter(r => r.status === 'menginap').length;
    const confirmed = data.reservations.filter(r => r.status === 'konfirmasi').length;
    const cleaningOpen = data.cleaningSchedules.filter(c => c.status !== 'selesai').length;
    const bars = [14,18,16,22,25,21,19,24,28,26,30,27,32,29,34,31,28,33,36,34,38,35,40,37,42,41,44,43,46,48];
    const maxB = Math.max(...bars);
    const svgBars = bars.map((v, i) => `<rect x="${i * 22 + 4}" y="${130 - Math.round((v / maxB) * 112)}" width="14" height="${Math.round((v / maxB) * 112)}" fill="${i === bars.length - 1 ? '#8C6D3F' : '#2D4F3E'}" rx="1"/>`).join('');

    view.innerHTML = `
      <div class="admin-card flex flex-wrap justify-between items-center gap-2" style="background:var(--bg-alt);">
        <div style="flex:1;min-width:240px;">
          <strong>Baru pertama kali menggunakan panel admin villa?</strong>
          <span class="text-sm text-secondary"> Buka panduan langkah demi langkah untuk memahami fungsi setiap menu di sebelah kiri.</span>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="ov-guide-btn">Buka Panduan Penggunaan</button>
      </div>

      <div class="admin-kpi-grid">
        <div class="admin-card">
          <div class="text-xs text-muted">Unit Terisi Saat Ini</div>
          <div class="figure-xl mt-1">${occupied}<span class="text-muted" style="font-size:1.1rem;">/${data.units.length}</span></div>
          <div class="text-xs text-accent mt-1">Tamu sedang menginap (demo)</div>
        </div>
        <div class="admin-card">
          <div class="text-xs text-muted">Tamu Terdekat (Konfirmasi)</div>
          <div class="figure-xl mt-1">${confirmed}</div>
          <div class="text-xs text-secondary mt-1">${reqCount} permintaan menunggu</div>
        </div>
        <div class="admin-card">
          <div class="text-xs text-muted">Jadwal Kebersihan Aktif</div>
          <div class="figure-xl mt-1">${cleaningOpen}</div>
          <div class="text-xs text-secondary mt-1">Total ${data.cleaningSchedules.length} agenda</div>
        </div>
        <div class="admin-card">
          <div class="text-xs text-muted">Kuota Foto Unik</div>
          <div class="figure-xl mt-1">${data.gallery.length}<span class="text-muted" style="font-size:1.1rem;">/30</span></div>
          <div class="text-xs text-secondary mt-1">${30 - data.gallery.length} slot tersedia</div>
        </div>
      </div>

      <div class="grid-12">
        <div class="col-span-7 lg-col-12 admin-card">
          <div class="flex justify-between items-start mb-2">
            <div>
              <p class="eyebrow" style="margin-bottom:0.2rem;">Statistik Ilustratif (Demo)</p>
              <h2 class="card-title">Pengecekan Kalender 30 Hari Terakhir</h2>
            </div>
            <span class="font-mono text-sm text-accent">948 sesi</span>
          </div>
          <svg viewBox="0 0 664 140" style="width:100%;height:auto;" aria-label="Grafik 30 hari">${svgBars}</svg>
          <div class="flex justify-between text-xs text-muted font-mono mt-1"><span>Hari 1</span><span>Hari 15</span><span>Hari 30</span></div>
        </div>

        <div class="col-span-5 lg-col-12 admin-card flex flex-col justify-between">
          <div>
            <p class="eyebrow" style="margin-bottom:0.2rem;">Alur Kerja Villa</p>
            <h2 class="card-title mb-2">Status Reservasi per Tahap</h2>
            ${['permintaan','konfirmasi','menginap','pembersihan','batal'].map(st => {
              const lbl = { permintaan: 'Permintaan', konfirmasi: 'Konfirmasi', menginap: 'Menginap', pembersihan: 'Pembersihan Unit', batal: 'Dibatalkan' }[st];
              return `<div class="flex justify-between items-center" style="padding:0.55rem 0;border-bottom:1px solid var(--rule);">
                <span class="status-text status-${st}">${lbl}</span>
                <strong class="font-mono">${data.reservations.filter(r => r.status === st).length}</strong>
              </div>`;
            }).join('')}
          </div>
          <button type="button" class="btn btn-outline btn-sm w-full mt-2" id="ov-res-btn">Kelola Reservasi &amp; Tamu →</button>
        </div>
      </div>

      <div class="admin-card">
        <p class="eyebrow" style="margin-bottom:0.2rem;">Riwayat Aktivitas</p>
        <h2 class="card-title mb-2">Log Terbaru</h2>
        <div class="table-wrap"><table class="data-table">
          <thead><tr><th>Waktu</th><th>Aktor</th><th>Aktivitas</th></tr></thead>
          <tbody>${data.activityLog.slice(0, 6).map(a => `<tr><td class="font-mono text-xs">${esc(a.time)}</td><td>${esc(a.actor)}</td><td>${esc(a.text)}</td></tr>`).join('')}</tbody>
        </table></div>
      </div>
    `;
    document.getElementById('ov-guide-btn').addEventListener('click', () => setTab('guide'));
    document.getElementById('ov-res-btn').addEventListener('click', () => setTab('reservations'));
  }

  // 2. Reservations CRM
  function renderReservations(view, data) {
    view.innerHTML = `
      <div class="admin-card flex flex-wrap justify-between items-center gap-2">
        <div class="flex flex-wrap gap-1 items-center">
          <input type="search" id="res-search" class="input" style="width:240px;" placeholder="Cari kode, nama, atau unit..." />
          <select id="res-filter" class="select" style="width:auto;">
            <option value="all">Semua Status</option>
            <option value="permintaan">Permintaan</option>
            <option value="konfirmasi">Konfirmasi</option>
            <option value="menginap">Menginap</option>
            <option value="pembersihan">Pembersihan Unit</option>
            <option value="batal">Dibatalkan</option>
          </select>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="res-csv">Ekspor CSV</button>
      </div>
      <div class="admin-card" style="padding:0;">
        <div class="table-wrap" style="border:0;"><table class="data-table">
          <thead><tr><th>Kode</th><th>Tamu &amp; Kontak</th><th>Unit &amp; Tanggal</th><th>Estimasi</th><th>Status &amp; Alur</th><th>Catatan</th></tr></thead>
          <tbody id="res-tbody"></tbody>
        </table></div>
      </div>
    `;
    const draw = () => {
      const q = document.getElementById('res-search').value.trim().toLowerCase();
      const f = document.getElementById('res-filter').value;
      const rows = data.reservations.filter(r => {
        const matchF = f === 'all' || r.status === f;
        const matchQ = !q || (r.id + ' ' + r.guest + ' ' + r.unitName).toLowerCase().includes(q);
        return matchF && matchQ;
      });
      document.getElementById('res-tbody').innerHTML = rows.length ? rows.map(r => `
        <tr>
          <td class="font-mono"><strong>${esc(r.id)}</strong><div class="text-xs text-muted">${esc(r.createdAt)}</div></td>
          <td><strong>${esc(r.guest)}</strong><div class="text-xs text-muted font-mono">${esc(r.phone)}</div><div class="text-xs text-muted">${esc(r.email)}</div></td>
          <td><strong>${esc(r.unitName)}</strong><div class="text-xs font-mono">${esc(r.checkIn)} → ${esc(r.checkOut)}</div><div class="text-xs text-muted">${r.guests} tamu · ${esc((r.addons || []).join(', ') || 'Tanpa layanan tambahan')}</div></td>
          <td class="font-mono">${formatRp(r.estimate)}</td>
          <td>
            <select class="select" style="width:auto;font-size:0.8rem;padding:0.35rem 0.55rem;" data-st-id="${esc(r.id)}">
              ${['permintaan','konfirmasi','menginap','pembersihan','batal'].map(s => `<option value="${s}" ${r.status === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </td>
          <td><input type="text" class="input" style="font-size:0.8rem;padding:0.35rem 0.55rem;min-width:160px;" value="${esc(r.notes)}" data-note-id="${esc(r.id)}" /></td>
        </tr>
      `).join('') : '<tr><td colspan="6" class="text-muted">Tidak ada reservasi yang sesuai filter.</td></tr>';

      document.querySelectorAll('[data-st-id]').forEach(sel => sel.addEventListener('change', () => {
        const d = window.loadVillaData();
        const item = d.reservations.find(x => x.id === sel.dataset.stId);
        if (item) {
          item.status = sel.value;
          logActivity(d, `Status ${item.id} diubah menjadi ${sel.value}`);
          window.saveVillaData(d); refreshBadges(); toast('Status reservasi diperbarui.');
        }
      }));
      document.querySelectorAll('[data-note-id]').forEach(inp => inp.addEventListener('change', () => {
        const d = window.loadVillaData();
        const item = d.reservations.find(x => x.id === inp.dataset.noteId);
        if (item) { item.notes = inp.value; window.saveVillaData(d); toast('Catatan disimpan.'); }
      }));
    };
    document.getElementById('res-search').addEventListener('input', draw);
    document.getElementById('res-filter').addEventListener('change', draw);
    document.getElementById('res-csv').addEventListener('click', () => {
      const d = window.loadVillaData();
      const csv = ['Kode,Tamu,Email,WhatsApp,Unit,CheckIn,CheckOut,TamuJml,Estimasi,Status,Catatan']
        .concat(d.reservations.map(r => [r.id,r.guest,r.email,r.phone,r.unitName,r.checkIn,r.checkOut,r.guests,r.estimate,r.status,(r.notes||'').replace(/,/g,' ')].map(v => `"${String(v).replace(/"/g,'""')}"`).join(',')))
        .join('\n');
      downloadBlob(csv, 'reservasi-rumah-embun-demo.csv', 'text/csv;charset=utf-8');
      toast('File CSV reservasi berhasil diunduh.');
    });
    draw();
  }

  // 3. Calendar per Unit
  function renderAdminCalendar(view, data) {
    const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
    const unit = data.units.find(u => u.id === calUnitId) || data.units[0];
    const firstDay = new Date(calYear, calMonth, 1);
    const offset = (firstDay.getDay() + 6) % 7;
    const days = new Date(calYear, calMonth + 1, 0).getDate();
    let cells = '';
    for (let i = 0; i < offset; i++) cells += '<div class="cal-day empty"></div>';
    for (let d = 1; d <= days; d++) {
      const ds = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const isClean = (unit.cleaningDates || []).includes(ds);
      const isBooked = (unit.bookedRanges || []).some(r => ds >= r.start && ds < r.end) ||
        data.reservations.some(r => r.unitId === unit.id && r.status !== 'batal' && ds >= r.checkIn && ds < r.checkOut);
      const cls = isClean ? 'cleaning' : isBooked ? 'booked' : 'free';
      cells += `<button type="button" class="cal-day ${cls}" data-toggle-clean="${ds}" title="${ds} — klik untuk tandai/hapus jeda kebersihan">${d}</button>`;
    }

    view.innerHTML = `
      <div class="admin-card flex flex-wrap justify-between items-center gap-2">
        <div class="flex items-center gap-2">
          <label for="adm-cal-unit" class="text-sm font-semibold">Pilih Unit:</label>
          <select id="adm-cal-unit" class="select" style="width:auto;">
            ${data.units.map(u => `<option value="${esc(u.id)}" ${u.id === calUnitId ? 'selected' : ''}>${esc(u.name.id)}</option>`).join('')}
          </select>
        </div>
        <div class="flex items-center gap-2">
          <button type="button" class="btn btn-outline btn-sm" id="adm-cal-prev">←</button>
          <strong class="font-display" style="font-size:1.1rem;min-width:160px;text-align:center;">${months[calMonth]} ${calYear}</strong>
          <button type="button" class="btn btn-outline btn-sm" id="adm-cal-next">→</button>
        </div>
      </div>
      <div class="admin-card">
        <p class="text-xs text-muted mb-2" style="margin-top:0;">Klik tanggal kosong untuk menandai atau membuka kembali <strong>jeda kebersihan (kuning)</strong>. Tanggal terisi reservasi (merah) dikunci otomatis.</p>
        <div class="cal-weekdays">${['Sn','Sl','Rb','Km','Jm','Sb','Mg'].map(w => `<div class="cal-weekday">${w}</div>`).join('')}</div>
        <div class="cal-days">${cells}</div>
        <div class="cal-legend">
          <span><i class="cal-swatch" style="background:var(--bg-alt);"></i>Tersedia</span>
          <span><i class="cal-swatch" style="background:var(--err-bg);"></i>Terisi Reservasi</span>
          <span><i class="cal-swatch" style="background:var(--warn-bg);"></i>Jadwal Kebersihan</span>
        </div>
      </div>
    `;
    document.getElementById('adm-cal-unit').addEventListener('change', e => { calUnitId = e.target.value; renderAdminCalendar(view, window.loadVillaData()); });
    document.getElementById('adm-cal-prev').addEventListener('click', () => { calMonth--; if (calMonth < 0) { calMonth = 11; calYear--; } renderAdminCalendar(view, window.loadVillaData()); });
    document.getElementById('adm-cal-next').addEventListener('click', () => { calMonth++; if (calMonth > 11) { calMonth = 0; calYear++; } renderAdminCalendar(view, window.loadVillaData()); });
    view.querySelectorAll('[data-toggle-clean]').forEach(btn => btn.addEventListener('click', () => {
      const ds = btn.dataset.toggleClean;
      const d = window.loadVillaData();
      const u = d.units.find(x => x.id === calUnitId);
      if (!u) return;
      u.cleaningDates = u.cleaningDates || [];
      const i = u.cleaningDates.indexOf(ds);
      if (i >= 0) u.cleaningDates.splice(i, 1); else u.cleaningDates.push(ds);
      logActivity(d, `Jeda kebersihan ${u.name.id} pada ${ds} diperbarui`);
      window.saveVillaData(d); renderAdminCalendar(view, d); toast('Kalender unit diperbarui.');
    }));
  }

  // 4. Cleaning Schedules
  function renderCleaning(view, data) {
    view.innerHTML = `
      <div class="admin-card">
        <h2 class="card-title mb-2">Tambah Jadwal Kebersihan Unit</h2>
        <form id="cl-form" class="grid-12 items-end">
          <div class="col-span-3 lg-col-6 field"><label>Tanggal</label><input type="date" id="cl-date" class="input" required /></div>
          <div class="col-span-3 lg-col-6 field"><label>Unit Villa</label><select id="cl-unit" class="select">${data.units.map(u => `<option>${esc(u.name.id)}</option>`).join('')}</select></div>
          <div class="col-span-3 lg-col-6 field"><label>Jenis Perawatan</label><input type="text" id="cl-type" class="input" required placeholder="Deep Clean / Kolam" /></div>
          <div class="col-span-3 lg-col-6 field"><label>Petugas</label><div class="flex gap-1"><input type="text" id="cl-pic" class="input" required placeholder="Tim A" /><button type="submit" class="btn btn-primary btn-sm">Tambah</button></div></div>
        </form>
      </div>
      <div class="admin-card" style="padding:0;">
        <div class="table-wrap" style="border:0;"><table class="data-table">
          <thead><tr><th>Tanggal</th><th>Unit Villa</th><th>Jenis Tugas</th><th>Petugas</th><th>Status</th></tr></thead>
          <tbody>${data.cleaningSchedules.map(c => `
            <tr>
              <td class="font-mono">${esc(c.date)}</td>
              <td><strong>${esc(c.unitName)}</strong></td>
              <td>${esc(c.type)}</td>
              <td>${esc(c.pic)}</td>
              <td><select class="select" style="width:auto;font-size:0.8rem;padding:0.35rem;" data-cl-id="${esc(c.id)}">
                ${['terjadwal','berlangsung','selesai'].map(s => `<option value="${s}" ${c.status === s ? 'selected' : ''}>${s}</option>`).join('')}
              </select></td>
            </tr>
          `).join('')}</tbody>
        </table></div>
      </div>
    `;
    document.getElementById('cl-form').addEventListener('submit', e => {
      e.preventDefault();
      const d = window.loadVillaData();
      d.cleaningSchedules.unshift({
        id: 'cl-' + Date.now(), date: document.getElementById('cl-date').value,
        unitName: document.getElementById('cl-unit').value, type: document.getElementById('cl-type').value,
        pic: document.getElementById('cl-pic').value, status: 'terjadwal'
      });
      logActivity(d, `Jadwal kebersihan baru: ${document.getElementById('cl-unit').value}`);
      window.saveVillaData(d); renderCleaning(view, d); refreshBadges(); toast('Jadwal kebersihan ditambahkan.');
    });
    view.querySelectorAll('[data-cl-id]').forEach(sel => sel.addEventListener('change', () => {
      const d = window.loadVillaData();
      const item = d.cleaningSchedules.find(x => x.id === sel.dataset.clId);
      if (item) { item.status = sel.value; window.saveVillaData(d); refreshBadges(); toast('Status kebersihan diperbarui.'); }
    }));
  }

  // 5. CMS Units, Seasonal Rates & Add-ons
  function renderCms(view, data) {
    view.innerHTML = `
      <div class="tab-group">
        <button type="button" class="tab-btn ${cmsSub === 'units' ? 'active' : ''}" data-sub="units">Unit &amp; Tarif Dasar</button>
        <button type="button" class="tab-btn ${cmsSub === 'seasons' ? 'active' : ''}" data-sub="seasons">Tarif Musiman &amp; Min. Malam</button>
        <button type="button" class="tab-btn ${cmsSub === 'addons' ? 'active' : ''}" data-sub="addons">Layanan Tambahan</button>
        <button type="button" class="tab-btn ${cmsSub === 'promos' ? 'active' : ''}" data-sub="promos">Promo &amp; Kode</button>
      </div>
      <div class="admin-card" id="cms-body"></div>
    `;
    view.querySelectorAll('[data-sub]').forEach(b => b.addEventListener('click', () => { cmsSub = b.dataset.sub; renderCms(view, window.loadVillaData()); }));
    const body = document.getElementById('cms-body');
    if (cmsSub === 'units') {
      body.innerHTML = `<div class="table-wrap"><table class="data-table">
        <thead><tr><th>Unit Villa</th><th>Kapasitas</th><th>Tarif Dasar / Malam (Rp)</th><th>Min. Malam</th><th>Aksi</th></tr></thead>
        <tbody>${data.units.map(u => `<tr>
          <td><strong>${esc(u.name.id)}</strong><div class="text-xs text-muted">${u.bedrooms} BR · ${u.areaSqm} m²</div></td>
          <td class="font-mono">${u.maxGuests} tamu</td>
          <td><input type="number" class="input font-mono" style="width:160px;" value="${u.baseRate}" data-rate-u="${esc(u.id)}" /></td>
          <td><input type="number" class="input font-mono" style="width:80px;" value="${u.minNights}" min="1" data-min-u="${esc(u.id)}" /></td>
          <td><button type="button" class="btn btn-primary btn-sm" data-save-u="${esc(u.id)}">Simpan</button></td>
        </tr>`).join('')}</tbody>
      </table></div>`;
      body.querySelectorAll('[data-save-u]').forEach(btn => btn.addEventListener('click', () => {
        const d = window.loadVillaData();
        const u = d.units.find(x => x.id === btn.dataset.saveU);
        if (u) {
          u.baseRate = Number(body.querySelector(`[data-rate-u="${u.id}"]`).value || u.baseRate);
          u.minNights = Math.max(1, Number(body.querySelector(`[data-min-u="${u.id}"]`).value || 1));
          logActivity(d, `Tarif unit ${u.name.id} diperbarui ke ${formatRp(u.baseRate)}`);
          window.saveVillaData(d); toast('Tarif unit disimpan & tampil di website publik.');
        }
      }));
    } else if (cmsSub === 'seasons') {
      body.innerHTML = `<div class="table-wrap"><table class="data-table">
        <thead><tr><th>Musim</th><th>Periode</th><th>Pengali Tarif</th><th>Min. Malam</th><th>Aksi</th></tr></thead>
        <tbody>${data.seasonalRates.map(s => `<tr>
          <td><strong>${esc(s.name.id)}</strong></td>
          <td>${esc(s.months.id)}</td>
          <td><input type="number" step="0.05" class="input font-mono" style="width:100px;" value="${s.multiplier}" data-sm="${esc(s.id)}" /></td>
          <td><input type="number" min="1" class="input font-mono" style="width:80px;" value="${s.minNights}" data-sn="${esc(s.id)}" /></td>
          <td><button type="button" class="btn btn-primary btn-sm" data-save-s="${esc(s.id)}">Simpan</button></td>
        </tr>`).join('')}</tbody>
      </table></div>`;
      body.querySelectorAll('[data-save-s]').forEach(btn => btn.addEventListener('click', () => {
        const d = window.loadVillaData();
        const s = d.seasonalRates.find(x => x.id === btn.dataset.saveS);
        if (s) {
          s.multiplier = Number(body.querySelector(`[data-sm="${s.id}"]`).value || 1);
          s.minNights = Math.max(1, Number(body.querySelector(`[data-sn="${s.id}"]`).value || 1));
          window.saveVillaData(d); toast('Aturan tarif musiman diperbarui.');
        }
      }));
    } else if (cmsSub === 'addons') {
      body.innerHTML = `<div class="table-wrap"><table class="data-table">
        <thead><tr><th>Layanan Tambahan</th><th>Satuan</th><th>Tarif (Rp)</th><th>Aksi</th></tr></thead>
        <tbody>${data.addons.map(a => `<tr>
          <td><strong>${esc(a.name.id)}</strong></td>
          <td>${esc(a.unit.id)}</td>
          <td><input type="number" class="input font-mono" style="width:150px;" value="${a.price}" data-ap="${esc(a.id)}" /></td>
          <td><button type="button" class="btn btn-outline btn-sm" data-save-a="${esc(a.id)}">Simpan</button> <button type="button" class="btn-ghost text-xs" style="color:var(--err);margin-left:0.5rem;" data-del-a="${esc(a.id)}">Hapus</button></td>
        </tr>`).join('')}</tbody>
      </table></div>`;
      body.querySelectorAll('[data-save-a]').forEach(btn => btn.addEventListener('click', () => {
        const d = window.loadVillaData();
        const a = d.addons.find(x => x.id === btn.dataset.saveA);
        if (a) { a.price = Number(body.querySelector(`[data-ap="${a.id}"]`).value || a.price); window.saveVillaData(d); toast('Tarif layanan diperbarui.'); }
      }));
      body.querySelectorAll('[data-del-a]').forEach(btn => btn.addEventListener('click', () => {
        const d = window.loadVillaData();
        const idx = d.addons.findIndex(x => x.id === btn.dataset.delA);
        if (idx >= 0) {
          const [removed] = d.addons.splice(idx, 1);
          d.trash.unshift({ type: 'addon', deletedAt: new Date().toISOString().slice(0, 10), item: removed });
          window.saveVillaData(d); refreshBadges(); renderCms(view, d); toast('Layanan dipindahkan ke Sampah.');
        }
      }));
    } else {
      body.innerHTML = `<div class="table-wrap"><table class="data-table">
        <thead><tr><th>Judul Promo</th><th>Kode</th><th>Berlaku Hingga</th><th>Status</th></tr></thead>
        <tbody>${data.promos.map(p => `<tr>
          <td><strong>${esc(p.title.id)}</strong></td>
          <td class="font-mono text-accent">${esc(p.code)}</td>
          <td class="font-mono">${esc(p.validUntil)}</td>
          <td><span class="status-text status-konfirmasi">${p.active ? 'Aktif' : 'Nonaktif'}</span></td>
        </tr>`).join('')}</tbody>
      </table></div>`;
    }
  }

  // 6. Media & WebP Compressor
  function renderMedia(view, data) {
    const used = data.gallery.length;
    const max = data.meta.photoQuotaMax || 30;
    const pct = Math.min(100, Math.round((used / max) * 100));
    view.innerHTML = `
      <div class="admin-card">
        <div class="flex justify-between items-center mb-1">
          <strong>Kuota Foto Unik Paket Enterprise</strong>
          <span class="font-mono font-semibold">${used} / ${max} foto (${max - used} tersisa)</span>
        </div>
        <div style="height:8px;background:var(--bg-alt);border:1px solid var(--rule);overflow:hidden;">
          <div style="height:100%;width:${pct}%;background:var(--moss);"></div>
        </div>
        <p class="text-xs text-muted mt-2" style="margin-bottom:0;">Foto yang sama digunakan ulang di beberapa halaman tidak menambah kuota. Unggah foto baru di bawah ini untuk mencoba kompresi otomatis ke format WebP di browser.</p>
      </div>
      <div class="admin-card">
        <h2 class="card-title mb-2">Uji Kompresor Foto Otomatis ke WebP</h2>
        <input type="file" id="webp-input" accept="image/*" class="input" style="max-width:420px;" />
        <div id="webp-result" class="mt-2 text-sm text-secondary"></div>
      </div>
      <div class="grid-12">
        ${data.gallery.map(g => `
          <div class="col-span-4 lg-col-6 sm-col-12 villa-card">
            <div class="media-frame ratio-4-3"><img src="../assets/images/${esc(g.image)}" alt="${esc(g.caption.id)}" /></div>
            <div class="villa-card-body"><div class="text-xs font-mono text-muted">${esc(g.image)} · ${esc(g.room)}</div><div class="text-sm">${esc(g.caption.id)}</div></div>
          </div>
        `).join('')}
      </div>
    `;
    document.getElementById('webp-input').addEventListener('change', e => {
      const file = e.target.files?.[0];
      if (!file) return;
      const out = document.getElementById('webp-result');
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = Math.min(1, 1400 / img.width);
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(blob => {
          const origKb = (file.size / 1024).toFixed(1);
          const webpKb = (blob.size / 1024).toFixed(1);
          out.innerHTML = `<strong>Berhasil dikompres (pratinjau lokal):</strong> ${origKb} KB → <strong class="font-mono">${webpKb} KB WebP</strong> (${canvas.width}×${canvas.height}px).`;
          URL.revokeObjectURL(url);
        }, 'image/webp', 0.82);
      };
      img.src = url;
    });
  }

  // 7. Settings, SEO & Backup
  function renderSettings(view, data) {
    view.innerHTML = `
      <form id="st-form" class="admin-card flex flex-col gap-2">
        <h2 class="card-title">Identitas Properti, Kontak &amp; SEO</h2>
        <div class="grid-12">
          <div class="col-span-6 sm-col-12 field"><label>Nama Brand Villa</label><input id="st-name" class="input" value="${esc(data.villa.name)}" /></div>
          <div class="col-span-6 sm-col-12 field"><label>WhatsApp (628...)</label><input id="st-wa" class="input font-mono" value="${esc(data.villa.whatsapp)}" /></div>
          <div class="col-span-6 sm-col-12 field"><label>Telepon</label><input id="st-phone" class="input" value="${esc(data.villa.phone)}" /></div>
          <div class="col-span-6 sm-col-12 field"><label>Email Reservasi</label><input id="st-email" class="input" value="${esc(data.villa.email)}" /></div>
          <div class="col-span-12 field"><label>Alamat Lengkap</label><input id="st-addr" class="input" value="${esc(data.villa.address)}" /></div>
          <div class="col-span-12 field"><label>Pita Pengumuman Atas (ID)</label><input id="st-ann" class="input" value="${esc(data.announcement.text.id)}" /></div>
          <div class="col-span-12 field"><label>Meta Title Default SEO</label><input id="st-seo-t" class="input" value="${esc(data.villa.seo.defaultTitle)}" /></div>
        </div>
        <div class="flex flex-wrap gap-2 mt-2">
          <button type="submit" class="btn btn-primary">Simpan Perubahan</button>
          <button type="button" id="st-backup" class="btn btn-outline">Unduh Cadangan Data (JSON)</button>
          <button type="button" id="st-reset" class="btn btn-outline" style="color:var(--err);border-color:var(--err);">Reset ke Data Demo Awal</button>
        </div>
      </form>
    `;
    document.getElementById('st-form').addEventListener('submit', e => {
      e.preventDefault();
      const d = window.loadVillaData();
      d.villa.name = document.getElementById('st-name').value.trim();
      d.villa.whatsapp = document.getElementById('st-wa').value.trim();
      d.villa.phone = document.getElementById('st-phone').value.trim();
      d.villa.email = document.getElementById('st-email').value.trim();
      d.villa.address = document.getElementById('st-addr').value.trim();
      d.announcement.text.id = document.getElementById('st-ann').value.trim();
      d.villa.seo.defaultTitle = document.getElementById('st-seo-t').value.trim();
      logActivity(d, 'Pengaturan identitas & SEO diperbarui');
      window.saveVillaData(d); toast('Pengaturan tersimpan dan langsung aktif di website.');
    });
    document.getElementById('st-backup').addEventListener('click', () => {
      downloadBlob(JSON.stringify(window.loadVillaData(), null, 2), 'rumah-embun-backup-data-demo.json', 'application/json');
      toast('Cadangan data JSON berhasil diunduh.');
    });
    document.getElementById('st-reset').addEventListener('click', () => {
      window.resetVillaData(); refreshBadges(); renderSettings(view, window.loadVillaData()); toast('Data demo dikembalikan ke kondisi awal.');
    });
  }

  // 8. Trash & Restore
  function renderTrash(view, data) {
    const items = data.trash || [];
    view.innerHTML = `<div class="admin-card">
      <h2 class="card-title mb-2">Sampah &amp; Pemulihan Konten</h2>
      ${items.length ? items.map((tr, i) => `
        <div class="flex justify-between items-center" style="padding:0.75rem 0;border-bottom:1px solid var(--rule);">
          <div><strong>${esc(tr.item?.name?.id || 'Item')}</strong><div class="text-xs text-muted">${esc(tr.type)} · Dihapus ${esc(tr.deletedAt)}</div></div>
          <button type="button" class="btn btn-outline btn-sm" data-restore="${i}">Pulihkan</button>
        </div>
      `).join('') : '<p class="text-sm text-muted" style="margin:0;">Tidak ada item di dalam sampah.</p>'}
    </div>`;
    view.querySelectorAll('[data-restore]').forEach(btn => btn.addEventListener('click', () => {
      const d = window.loadVillaData();
      const [tr] = d.trash.splice(Number(btn.dataset.restore), 1);
      if (tr && tr.type === 'addon') d.addons.push(tr.item);
      window.saveVillaData(d); refreshBadges(); renderTrash(view, d); toast('Item berhasil dipulihkan.');
    }));
  }

  // 9. Built-in Panduan Penggunaan
  function renderGuide(view) {
    const guides = [
      ['1. Dashboard Ringkasan', 'Menampilkan angka penting harian villa: berapa unit yang sedang terisi tamu, berapa reservasi sudah terkonfirmasi, jadwal kebersihan aktif, serta sisa kuota foto dari batas 30 foto unik.'],
      ['2. Reservasi & Tamu', 'Seluruh permintaan dari halaman Kontak & Reservasi masuk otomatis ke tabel ini lengkap dengan kode unik (contoh: RE-2026-004). Anda bisa mencari tamu, memfilter status, mengubah tahapan alur (Permintaan → Konfirmasi → Menginap → Pembersihan → Batal), mencatat DP manual, dan mengekspor daftar ke CSV.'],
      ['3. Kalender per Unit', 'Menampilkan kalender ketersediaan per paviliun secara visual. Tanggal merah berarti sudah terisi tamu (dikunci otomatis agar tidak terjadi jadwal ganda). Klik tanggal kosong untuk menandai atau menghapus tanggal kuning (jeda kebersihan).'],
      ['4. Jadwal Kebersihan Unit', 'Mencatat jadwal pembersihan pergantian tamu atau perawatan kolam per unit lengkap dengan nama petugas dan status (Terjadwal → Berlangsung → Selesai).'],
      ['5. CMS Unit, Tarif & Layanan', 'Ubah tarif dasar per malam, batas minimal malam, pengali musim libur/puncak, dan harga layanan tambahan seperti sarapan terapung atau antar-jemput bandara. Perubahan langsung terlihat pada kalkulator estimasi di website publik.'],
      ['6. Media & Kompres WebP', 'Pantau sisa kuota foto (maks. 30 foto unik). Foto yang dipakai berulang kali tidak dihitung ulang. Fitur uji kompresor mengubah ukuran file foto dari HP/kamera menjadi format WebP ringan sebelum diunggah.'],
      ['7. Pengaturan, SEO & Backup', 'Perbarui nama brand villa, nomor WhatsApp, alamat, pita pengumuman promo di bagian atas web, serta judul default SEO. Gunakan tombol Unduh Cadangan Data (JSON) secara berkala untuk menyimpan arsip isi website.'],
      ['8. Sampah & Pemulihan', 'Item layanan yang tidak sengaja terhapus disimpan sementara di sini sehingga bisa dipulihkan kapan saja.']
    ];
    view.innerHTML = `
      <div class="admin-card">
        <p class="eyebrow">Manual Operasional Pemilik Villa</p>
        <h2 class="section-title mb-2">Panduan Penggunaan Panel Admin Rumah Embun</h2>
        <p class="lead">Panduan ini dirancang agar pemilik maupun staf pengelola villa dapat langsung memahami fungsi setiap menu tanpa latar belakang teknis.</p>
      </div>
      <div class="grid-12">
        ${guides.map(g => `<div class="col-span-6 lg-col-12 admin-card"><h3 class="card-title mb-1">${g[0]}</h3><p class="text-sm text-secondary" style="margin:0;line-height:1.7;">${g[1]}</p></div>`).join('')}
      </div>
      <div class="admin-card" style="background:var(--bg-alt);">
        <h3 class="card-title mb-1">Catatan Mode Demo vs Produksi</h3>
        <p class="text-sm text-secondary" style="margin:0;line-height:1.7;">Pada versi demonstrasi ini, seluruh perubahan disimpan di browser Anda (localStorage) agar aman untuk diuji coba pengunjung dan calon klien. Untuk penggunaan live dengan database cloud (Supabase Auth + Row Level Security), ikuti panduan lengkap pada file <strong>KONFIGURASI_DAN_INTEGRASI.txt</strong>.</p>
      </div>
    `;
  }

  // Boot
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(localStorage.getItem(THEME_KEY) || 'light');
    document.getElementById('admin-theme-btn').addEventListener('click', () => applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark'));
    document.getElementById('admin-menu-btn').addEventListener('click', () => document.getElementById('admin-sidebar').classList.toggle('open'));
    document.getElementById('quick-guide-btn').addEventListener('click', () => setTab('guide'));
    document.getElementById('admin-logout').addEventListener('click', () => {
      sessionStorage.removeItem(SESSION_KEY);
      window.location.href = 'login.html';
    });
    document.querySelectorAll('#admin-nav .admin-nav-btn').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));

    // Session countdown timer
    setInterval(() => {
      const rem = Math.max(0, (session.expiresAt || 0) - Date.now());
      const m = Math.floor(rem / 60000);
      const s = Math.floor((rem % 60000) / 1000);
      const el = document.getElementById('session-timer');
      if (el) el.textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
      if (rem <= 0) { sessionStorage.removeItem(SESSION_KEY); window.location.href = 'login.html'; }
    }, 1000);

    setTab('overview');
  });
})();
