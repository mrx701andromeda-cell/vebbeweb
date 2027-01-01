/* =====================================================================
   PONDOK AKSARA — Pure Vanilla JS Admin CMS & Boarding House System
   Includes: Floor Plan Status Control, Tenants & Due Dates, Manual
   Payment Log, WhatsApp Billing Reminder, Maintenance Tickets, WebP
   Compressor, 15-Page SEO Auditor, and Plain-Language Guide on every tab.
   ===================================================================== */
(function () {
  const SESSION_KEY = 'pondok_aksara_admin_session';
  const DB_KEY = 'pondok_aksara_db_v1';
  const SESSION_MS = 2 * 60 * 60 * 1000;

  const { loadDB, saveDB, formatRp, esc, assetPath, toast, waUrl, statusText } = window.PondokApp;

  function getSession() {
    try { const s = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); if (s && s.expires > Date.now()) return s; } catch (_) {}
    return null;
  }
  function setSession(email, name) { localStorage.setItem(SESSION_KEY, JSON.stringify({ email, name, expires: Date.now() + SESSION_MS })); }
  function clearSession() { localStorage.removeItem(SESSION_KEY); }
  function addLog(db, action, target) {
    db.logs.unshift({ id: 'l-' + Date.now(), time: new Date().toISOString().slice(0, 16).replace('T', ' '), actor: 'Admin Demo', action, target });
    db.logs = db.logs.slice(0, 80);
  }
  function downloadText(filename, text, mime = 'text/plain;charset=utf-8') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: mime }));
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 300);
  }

  function scoreSeoPage(p, domain) {
    let score = 0; const issues = [];
    const tl = (p.title || '').trim().length, dl = (p.description || '').trim().length;
    if (tl >= 35 && tl <= 65) score += 35; else { score += 18; issues.push(tl < 35 ? 'Judul agak pendek (ideal 40–60 karakter).' : 'Judul terlalu panjang, berisiko terpotong di Google.'); }
    if (dl >= 110 && dl <= 165) score += 35; else { score += 18; issues.push(dl < 110 ? 'Deskripsi terlalu pendek (ideal 120–160 karakter).' : 'Deskripsi agak panjang (maks 160 karakter).'); }
    if ((p.keywords || '').split(',').filter(x => x.trim()).length >= 3) score += 15; else issues.push('Tambahkan minimal 3 kata kunci dipisah koma.');
    if (p.robots && p.robots.includes('index')) score += 15; else issues.push('Halaman disetel noindex.');
    if (String(domain || '').includes('contoh-domain-anda')) issues.push('Domain masih placeholder — ganti saat website live.');
    return { score: Math.min(100, score), issues };
  }

  function initLogin() {
    const form = document.getElementById('admin-login-form');
    if (!form) return;
    if (getSession()) { location.href = 'dashboard.html'; return; }
    const demo = window.PA_DEMO_ADMIN;
    document.getElementById('btn-fill-demo')?.addEventListener('click', () => { form.email.value = demo.email; form.password.value = demo.password; });
    document.getElementById('btn-forgot-pw')?.addEventListener('click', () => toast('Simulasi: Tautan reset password dikirim ke email admin (untuk demo klik Isi Akun Demo).'));
    form.onsubmit = (e) => {
      e.preventDefault();
      if (form.email.value.trim().toLowerCase() === demo.email && form.password.value === demo.password) {
        setSession(demo.email, demo.name);
        toast('Login berhasil! Membuka dashboard Pondok Aksara...');
        setTimeout(() => location.href = 'dashboard.html', 250);
      } else {
        toast('Email atau password demo tidak cocok.', 'err');
      }
    };
  }

  function initStandaloneGuide() {
    const root = document.getElementById('standalone-guide-root');
    if (!root) return;
    const guides = window.PA_ADMIN_GUIDE || [];
    const glossary = window.PA_GLOSSARY || [];
    root.innerHTML = guides.map((g, idx) => `
      <article class="card" style="margin-bottom:18px" id="modul-${g.id}">
        <div class="eyebrow">Modul 0${idx + 1}</div>
        <h2 style="margin:4px 0 8px">${esc(g.title)}</h2>
        <p class="text-sm"><strong>Kegunaan:</strong> ${esc(g.purpose)}</p>
        <p class="text-sm text-secondary"><strong>Isi di dalamnya:</strong> ${esc(g.contents)}</p>
        <ol style="margin:8px 0 14px;padding-left:20px;font-size:0.88rem;color:var(--text-secondary);display:grid;gap:4px">${g.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
        <div class="guide-tip">Tips Praktis: ${esc(g.tips)}</div>
      </article>`).join('') + `
      <section class="card" style="margin-top:24px">
        <div class="eyebrow">Kamus Singkat</div>
        <h2 style="margin:4px 0 12px">Istilah yang Sering Muncul</h2>
        <div class="grid-2">${glossary.map(([k, v]) => `<div style="padding:12px;border:1px solid var(--border);border-radius:10px"><strong class="text-sm">${esc(k)}</strong><p class="text-xs text-muted" style="margin:4px 0 0">${esc(v)}</p></div>`).join('')}</div>
      </section>`;
  }

  function initDashboard() {
    const main = document.getElementById('admin-main');
    if (!main) return;
    if (!getSession()) { location.href = 'login.html'; return; }

    let activeTab = new URLSearchParams(location.search).get('tab') || 'ringkasan';
    let guideOpen = true;
    let selectedSeoIdx = 0;

    document.querySelectorAll('#admin-logout, #admin-logout-mobile').forEach(b => b.addEventListener('click', () => { clearSession(); location.href = 'login.html'; }));
    document.querySelectorAll('[data-admin-tab]').forEach(btn => btn.addEventListener('click', () => { activeTab = btn.dataset.adminTab; render(); }));

    function guideBanner(modId) {
      const g = (window.PA_ADMIN_GUIDE || []).find(x => x.id === modId);
      if (!g) return '';
      return `<div class="guide-banner">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <div><div class="eyebrow">Panduan Cepat — ${esc(g.title)}</div><div style="font-weight:600;font-size:0.95rem">${esc(g.purpose)}</div></div>
          <div class="btn-row"><button type="button" class="btn btn-secondary btn-sm" id="toggle-guide">${guideOpen ? 'Sembunyikan' : 'Lihat Penjelasan'}</button><a class="btn btn-ghost btn-sm" href="panduan-admin.html#modul-${g.id}" target="_blank">Panduan Lengkap ↗</a></div>
        </div>
        ${guideOpen ? `<div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);font-size:0.86rem;color:var(--text-secondary)"><p style="margin:0 0 4px"><strong>Isi menu:</strong> ${esc(g.contents)}</p><p style="margin:0"><strong>Tips:</strong> ${esc(g.tips)}</p></div>` : ''}
      </div>`;
    }

    function render() {
      document.querySelectorAll('[data-admin-tab]').forEach(b => b.classList.toggle('is-active', b.dataset.adminTab === activeTab));
      const mobSel = document.getElementById('admin-mobile-tab');
      if (mobSel) { mobSel.value = activeTab; mobSel.onchange = () => { activeTab = mobSel.value; render(); }; }
      const db = loadDB();
      if (activeTab === 'ringkasan') renderRingkasan(db);
      else if (activeTab === 'kamar') renderKamar(db);
      else if (activeTab === 'pesanan') renderPesanan(db);
      else if (activeTab === 'penghuni') renderPenghuni(db);
      else if (activeTab === 'keluhan') renderKeluhan(db);
      else if (activeTab === 'konten') renderKonten(db);
      else if (activeTab === 'seo') renderSeo(db);
      else if (activeTab === 'pengaturan') renderPengaturan(db);
      else if (activeTab === 'riwayat') renderRiwayat(db);
      else renderPanduan();
      const tg = document.getElementById('toggle-guide');
      if (tg) tg.onclick = () => { guideOpen = !guideOpen; render(); };
    }

    function renderRingkasan(db) {
      const vacant = db.rooms.filter(r => r.status === 'vacant').length;
      const duePending = db.payments.filter(p => p.status !== 'paid').length;
      const openCp = db.complaints.filter(c => c.status !== 'resolved').length;
      const avgSeo = Math.round(db.seoPages.reduce((s, p) => s + scoreSeoPage(p, db.settings.domain).score, 0) / Math.max(1, db.seoPages.length));
      const floors = [1, 2, 3].map(f => ({
        f,
        vac: db.rooms.filter(r => r.floor === f && r.status === 'vacant').length,
        occ: db.rooms.filter(r => r.floor === f && r.status === 'occupied').length,
      }));

      main.innerHTML = guideBanner('ringkasan') + `
        <div class="grid-4" style="margin-bottom:20px">
          <div class="kpi-card"><div class="kpi-label">Kamar Kosong</div><div class="kpi-val" style="color:var(--status-vacant)">${vacant}</div><div class="text-xs text-muted">dari ${db.rooms.length} total unit</div></div>
          <div class="kpi-card"><div class="kpi-label">Tagihan Menunggu</div><div class="kpi-val" style="color:var(--warning)">${duePending}</div><div class="text-xs text-muted">perlu konfirmasi / pengingat WA</div></div>
          <div class="kpi-card"><div class="kpi-label">Keluhan Terbuka</div><div class="kpi-val" style="color:var(--danger)">${openCp}</div><div class="text-xs text-muted">sedang dipantau</div></div>
          <div class="kpi-card"><div class="kpi-label">Rata-rata Skor SEO</div><div class="kpi-val" style="color:var(--accent)">${avgSeo}/100</div><div class="text-xs text-muted">15 halaman publik</div></div>
        </div>
        <div class="grid-2" style="align-items:start">
          <div class="card">
            <h2 style="margin:0 0 12px;font-size:1.1rem">Hunian per Lantai (Denah)</h2>
            <svg viewBox="0 0 360 165" style="width:100%;height:auto">
              ${floors.map((x, i) => {
                const px = 38 + i * 108;
                const hOcc = Math.round((x.occ / 6) * 95);
                const hVac = Math.round((x.vac / 6) * 95);
                return `<rect x="${px}" y="${128 - hOcc}" width="32" height="${hOcc}" rx="5" fill="#475569"/>
                        <rect x="${px + 38}" y="${128 - hVac}" width="32" height="${hVac}" rx="5" fill="#1B4332"/>
                        <text x="${px + 16}" y="${120 - hOcc}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${x.occ}</text>
                        <text x="${px + 54}" y="${120 - hVac}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${x.vac}</text>
                        <text x="${px + 35}" y="150" text-anchor="middle" font-size="11" fill="#5F706A">Lantai ${x.f}</text>`;
              }).join('')}
            </svg>
            <div class="text-xs text-muted" style="display:flex;gap:14px"><span>■ Abu: Terisi</span><span style="color:var(--accent)">■ Hijau: Kosong</span></div>
          </div>
          <div class="card">
            <h2 style="margin:0 0 12px;font-size:1.1rem">Jatuh Tempo Sewa Terdekat</h2>
            ${db.payments.filter(p => p.status !== 'paid').map(p => `<div class="list-row"><div><strong>${esc(p.roomCode)} · ${esc(p.tenantName)}</strong><div class="text-xs text-muted">Jatuh tempo: ${esc(p.dueDate)} · ${formatRp(p.amount)}</div></div><a class="btn btn-secondary btn-sm" target="_blank" rel="noopener" href="${waUrl(db.settings.whatsapp, 'Halo ' + p.tenantName + ', pengingat tagihan sewa kamar ' + p.roomCode + ' periode ' + p.monthLabel + ' sebesar ' + formatRp(p.amount) + ' (jatuh tempo ' + p.dueDate + '). Terima kasih.')}">Ingatkan WA</a></div>`).join('') || '<p class="text-sm text-muted">Semua tagihan sudah lunas.</p>'}
          </div>
        </div>
        <div class="card" style="margin-top:18px">
          <h2 style="margin:0 0 10px;font-size:1.05rem">Aksi Cepat Harian</h2>
          <div class="btn-row">
            <button class="btn btn-primary btn-sm" data-jump="kamar">Atur Status Denah Kamar</button>
            <button class="btn btn-secondary btn-sm" data-jump="penghuni">Catat Pembayaran / WA Tagihan</button>
            <button class="btn btn-secondary btn-sm" data-jump="keluhan">Cek Keluhan (${openCp})</button>
            <button class="btn btn-secondary btn-sm" data-jump="seo">Audit SEO 15 Halaman</button>
          </div>
        </div>`;
      main.querySelectorAll('[data-jump]').forEach(b => b.onclick = () => { activeTab = b.dataset.jump; render(); });
    }

    function renderKamar(db) {
      main.innerHTML = guideBanner('kamar') + `
        <div class="card" style="margin-bottom:18px">
          <h2 style="margin:0 0 12px;font-size:1.15rem">Kontrol Status Peta Denah Kamar (${db.rooms.length} unit)</h2>
          <p class="text-xs text-muted" style="margin:-6px 0 12px">Mengubah status di sini langsung memperbarui warna peta denah kamar di halaman publik.</p>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Kamar</th><th>Lantai</th><th>Tipe</th><th>Arah</th><th>Status Denah</th></tr></thead><tbody>
            ${db.rooms.map(r => {
              const tp = db.roomTypes.find(t => t.id === r.typeId);
              return `<tr><td class="mono" style="font-weight:700">${r.code}</td><td>Lt. ${r.floor}</td><td>${esc(tp ? tp.name : '-')}</td><td class="text-xs text-muted">${esc(r.orientation)}</td>
              <td><select class="rm-st" data-code="${r.code}" style="padding:6px 8px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface)">
                ${['vacant', 'booked', 'occupied', 'maintenance'].map(st => `<option value="${st}" ${r.status === st ? 'selected' : ''}>${statusText(st, 'id')}</option>`).join('')}
              </select></td></tr>`;
            }).join('')}
          </tbody></table></div>
        </div>
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <h2 style="margin:0;font-size:1.15rem">Daftar Tipe Kamar (${db.roomTypes.length})</h2>
            <button type="button" class="btn btn-primary btn-sm" id="btn-new-type">+ Tambah Tipe Kamar</button>
          </div>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Tipe</th><th>Luas</th><th>Bulanan</th><th>Deposit</th><th>Aksi</th></tr></thead><tbody>
            ${db.roomTypes.map(t => `<tr><td><strong>${esc(t.name)}</strong><div class="text-xs text-muted">${esc(t.bathroom)}</div></td><td class="mono">${t.sizeSqm} m²</td><td class="mono" style="color:var(--accent);font-weight:700">${formatRp(t.monthlyRate)}</td><td class="mono">${formatRp(t.deposit)}</td><td><button class="btn btn-secondary btn-sm tp-edit" data-id="${t.id}">Edit</button></td></tr>`).join('')}
          </tbody></table></div>
        </div>
        <div id="tp-form-wrap" style="margin-top:16px"></div>`;
      main.querySelectorAll('.rm-st').forEach(sel => sel.onchange = () => {
        const rm = db.rooms.find(r => r.code === sel.dataset.code);
        if (!rm) return;
        rm.status = sel.value;
        addLog(db, 'Ubah status denah kamar', rm.code + ' → ' + statusText(rm.status, 'id'));
        saveDB(db); toast('Status ' + rm.code + ' diperbarui di denah publik.');
      });
      function openTypeForm(ex) {
        const t = ex || { id: '', slug: '', name: '', sizeSqm: 18, bathroom: 'Dalam · Shower', capacity: 1, monthlyRate: 2500000, quarterlyRate: 7200000, yearlyRate: 27000000, deposit: 800000, image: 'assets/images/foto-02-kamar-aksara-suite.webp', facilities: ['AC', 'Wi-Fi 150 Mbps'], descId: '', descEn: '', published: true, featured: false };
        const wrap = document.getElementById('tp-form-wrap');
        wrap.innerHTML = `<form class="card form-grid" id="tp-form"><h3 style="margin:0">${ex ? 'Edit Tipe: ' + esc(t.name) : 'Tambah Tipe Kamar Baru'}</h3>
          <div class="form-grid-2">
            <div class="field"><label>Nama Tipe</label><input name="name" required value="${esc(t.name)}"></div>
            <div class="field"><label>Luas (m²)</label><input name="sizeSqm" type="number" value="${t.sizeSqm}"></div>
            <div class="field"><label>Tarif Bulanan (Rp)</label><input name="monthlyRate" type="number" value="${t.monthlyRate}"></div>
            <div class="field"><label>Deposit (Rp)</label><input name="deposit" type="number" value="${t.deposit}"></div>
          </div>
          <div class="field"><label>Deskripsi Singkat (ID)</label><textarea name="descId" rows="2">${esc(t.descId)}</textarea></div>
          <div class="btn-row"><button type="submit" class="btn btn-primary btn-sm">Simpan Tipe</button><button type="button" class="btn btn-secondary btn-sm" id="tp-cancel">Batal</button></div>
        </form>`;
        wrap.querySelector('#tp-cancel').onclick = () => wrap.innerHTML = '';
        wrap.querySelector('#tp-form').onsubmit = (e) => {
          e.preventDefault(); const f = e.target;
          const m = Number(f.monthlyRate.value);
          const payload = { ...t, id: t.id || 'rt-' + Date.now(), slug: t.slug || f.name.value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-'), name: f.name.value.trim(), sizeSqm: Number(f.sizeSqm.value), monthlyRate: m, quarterlyRate: Math.round(m * 2.86), yearlyRate: Math.round(m * 10.8), deposit: Number(f.deposit.value), descId: f.descId.value.trim(), descEn: t.descEn || f.descId.value.trim() };
          if (ex) { Object.assign(ex, payload); addLog(db, 'Edit tipe kamar', payload.name); }
          else { db.roomTypes.push(payload); addLog(db, 'Tambah tipe kamar', payload.name); }
          saveDB(db); toast('Tipe kamar tersimpan.'); render();
        };
      }
      main.querySelector('#btn-new-type').onclick = () => openTypeForm(null);
      main.querySelectorAll('.tp-edit').forEach(b => b.onclick = () => openTypeForm(db.roomTypes.find(t => t.id === b.dataset.id)));
    }

    function renderPesanan(db) {
      main.innerHTML = guideBanner('pesanan') + `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px">
            <h2 style="margin:0;font-size:1.15rem">Permintaan Survei & Pemesanan (${db.bookings.length})</h2>
            <button type="button" class="btn btn-secondary btn-sm" id="bk-csv">Ekspor CSV</button>
          </div>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Kode</th><th>Calon Penghuni</th><th>Kamar</th><th>Jadwal Survei</th><th>Status</th><th>Aksi</th></tr></thead><tbody>
            ${db.bookings.map(b => `<tr><td class="mono" style="font-weight:700">${esc(b.code)}</td><td><strong>${esc(b.customerName)}</strong><div class="text-xs text-muted">${esc(b.customerPhone)}</div></td><td>${esc(b.roomCode)} · ${esc(b.typeName)}<div class="text-xs text-muted">${esc(b.requestType)} (${esc(b.period)})</div></td><td class="mono text-xs">${esc(b.surveyDate)}<br>${esc(b.surveySlot)}</td>
            <td><select class="bk-st" data-id="${b.id}" style="padding:6px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface)">${['pending', 'confirmed', 'active', 'completed', 'cancelled'].map(st => `<option value="${st}" ${b.status === st ? 'selected' : ''}>${st}</option>`).join('')}</select></td>
            <td><div class="btn-row"><a class="btn btn-secondary btn-sm" target="_blank" rel="noopener" href="${waUrl(b.customerPhone, 'Halo ' + b.customerName + ', terkait pengajuan ' + b.code + ' kamar ' + b.roomCode + ' di Pondok Aksara, status: ' + b.status)}">WA</a><button class="btn btn-ghost btn-sm bk-del" data-id="${b.id}" style="color:var(--danger)">Hapus</button></div></td></tr>`).join('')}
          </tbody></table></div>
        </div>`;
      main.querySelector('#bk-csv').onclick = () => {
        const rows = [['Kode', 'Nama', 'Telepon', 'Kamar', 'Jenis', 'Survei', 'Status'], ...db.bookings.map(b => [b.code, b.customerName, b.customerPhone, b.roomCode, b.requestType, b.surveyDate + ' ' + b.surveySlot, b.status])];
        downloadText('survei-pesanan-pondok-aksara.csv', rows.map(r => r.map(x => '"' + String(x).replace(/"/g, '""') + '"').join(',')).join('\n'), 'text/csv');
        toast('CSV berhasil diunduh.');
      };
      main.querySelectorAll('.bk-st').forEach(sel => sel.onchange = () => {
        const bk = db.bookings.find(x => x.id === sel.dataset.id);
        if (!bk) return;
        bk.status = sel.value;
        addLog(db, 'Ubah status pengajuan → ' + sel.value, bk.code);
        saveDB(db); toast('Status ' + bk.code + ' diperbarui.');
      });
      main.querySelectorAll('.bk-del').forEach(btn => btn.onclick = () => {
        const i = db.bookings.findIndex(x => x.id === btn.dataset.id); if (i < 0) return;
        const [rem] = db.bookings.splice(i, 1);
        db.trash.unshift({ kind: 'booking', label: rem.code + ' — ' + rem.customerName, data: rem });
        saveDB(db); toast('Dipindahkan ke Sampah.'); render();
      });
    }

    function renderPenghuni(db) {
      main.innerHTML = guideBanner('penghuni') + `
        <div class="card" style="margin-bottom:18px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <h2 style="margin:0;font-size:1.15rem">Daftar Penghuni Aktif (${db.tenants.length})</h2>
            <button type="button" class="btn btn-primary btn-sm" id="btn-add-pay">+ Catat Tagihan Manual</button>
          </div>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Kamar</th><th>Nama Penghuni</th><th>Masuk</th><th>Jatuh Tempo</th><th>Tarif/Bln</th><th>Aksi</th></tr></thead><tbody>
            ${db.tenants.map(t => `<tr><td class="mono" style="font-weight:700">${esc(t.roomCode)}</td><td><strong>${esc(t.name)}</strong><div class="text-xs text-muted">${esc(t.phone)}</div></td><td class="mono text-xs">${esc(t.checkIn)}</td><td class="mono text-xs">${esc(t.dueDate)}</td><td class="mono">${formatRp(t.monthlyFee)}</td>
            <td><a class="btn btn-secondary btn-sm" target="_blank" rel="noopener" href="${waUrl(t.phone, 'Halo ' + t.name + ', pengingat sewa kamar ' + t.roomCode + ' di Pondok Aksara jatuh tempo pada ' + t.dueDate + ' sebesar ' + formatRp(t.monthlyFee) + '. Mohon konfirmasi transfer bila sudah membayar. Terima kasih.')}">Ingatkan WA</a></td></tr>`).join('')}
          </tbody></table></div>
        </div>
        <div class="card">
          <h2 style="margin:0 0 12px;font-size:1.15rem">Catatan Pembayaran Manual</h2>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Kamar</th><th>Penghuni</th><th>Periode</th><th>Nominal</th><th>Jatuh Tempo</th><th>Status</th></tr></thead><tbody>
            ${db.payments.map(p => `<tr><td class="mono">${esc(p.roomCode)}</td><td>${esc(p.tenantName)}</td><td>${esc(p.monthLabel)}</td><td class="mono" style="font-weight:700">${formatRp(p.amount)}</td><td class="mono text-xs">${esc(p.dueDate)}</td>
            <td><select class="pay-st" data-id="${p.id}" style="padding:6px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface)"><option value="pending" ${p.status === 'pending' ? 'selected' : ''}>Menunggu</option><option value="paid" ${p.status === 'paid' ? 'selected' : ''}>Lunas</option><option value="overdue" ${p.status === 'overdue' ? 'selected' : ''}>Terlambat</option></select></td></tr>`).join('')}
          </tbody></table></div>
        </div>
        <div id="pay-form-wrap" style="margin-top:16px"></div>`;
      main.querySelectorAll('.pay-st').forEach(sel => sel.onchange = () => {
        const py = db.payments.find(x => x.id === sel.dataset.id); if (!py) return;
        py.status = sel.value; if (sel.value === 'paid') py.paidDate = new Date().toISOString().slice(0, 10);
        addLog(db, 'Ubah status pembayaran → ' + sel.value, py.roomCode + ' ' + py.monthLabel);
        saveDB(db); toast('Status pembayaran diperbarui.');
      });
      main.querySelector('#btn-add-pay').onclick = () => {
        const wrap = document.getElementById('pay-form-wrap');
        wrap.innerHTML = `<form class="card form-grid" id="new-pay-form"><h3 style="margin:0">Catat Tagihan Manual Baru</h3>
          <div class="form-grid-2">
            <div class="field"><label>Pilih Penghuni</label><select name="tenantId">${db.tenants.map(t => `<option value="${t.id}">${t.roomCode} — ${esc(t.name)}</option>`).join('')}</select></div>
            <div class="field"><label>Periode Bulan</label><input name="monthLabel" required placeholder="Februari 2027"></div>
            <div class="field"><label>Jatuh Tempo</label><input name="dueDate" type="date" required value="${new Date().toISOString().slice(0, 10)}"></div>
            <div class="field"><label>Status</label><select name="status"><option value="pending">Menunggu</option><option value="paid">Lunas</option></select></div>
          </div>
          <div class="btn-row"><button type="submit" class="btn btn-primary btn-sm">Simpan Catatan</button></div></form>`;
        wrap.querySelector('#new-pay-form').onsubmit = (e) => {
          e.preventDefault(); const f = e.target;
          const tn = db.tenants.find(x => x.id === f.tenantId.value);
          db.payments.unshift({ id: 'pay-' + Date.now(), tenantId: tn.id, roomCode: tn.roomCode, tenantName: tn.name, monthLabel: f.monthLabel.value, amount: tn.monthlyFee, method: 'Transfer Manual', status: f.status.value, dueDate: f.dueDate.value, paidDate: f.status.value === 'paid' ? new Date().toISOString().slice(0, 10) : '' });
          addLog(db, 'Tambah catatan tagihan', tn.roomCode + ' ' + f.monthLabel.value);
          saveDB(db); toast('Tagihan dicatat.'); render();
        };
      };
    }

    function renderKeluhan(db) {
      main.innerHTML = guideBanner('keluhan') + `
        <div class="card" style="margin-bottom:18px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <h2 style="margin:0;font-size:1.15rem">Tiket Keluhan & Perbaikan (${db.complaints.length})</h2>
            <button type="button" class="btn btn-primary btn-sm" id="btn-new-cp">+ Catat Keluhan</button>
          </div>
          <div class="table-wrap"><table class="data-table"><thead><tr><th>Tiket</th><th>Kamar</th><th>Laporan</th><th>Prioritas</th><th>Status</th></tr></thead><tbody>
            ${db.complaints.map(c => `<tr><td class="mono" style="font-weight:700">${esc(c.ticket)}</td><td class="mono">${esc(c.roomCode)}</td><td><strong>${esc(c.category)}</strong> — ${esc(c.tenantName)}<div class="text-xs text-muted">${esc(c.description)}</div></td><td>${esc(c.priority)}</td>
            <td><select class="cp-st" data-id="${c.id}" style="padding:6px;border-radius:6px;border:1px solid var(--border-strong);background:var(--surface)"><option value="open" ${c.status === 'open' ? 'selected' : ''}>Terbuka</option><option value="in_progress" ${c.status === 'in_progress' ? 'selected' : ''}>Diproses</option><option value="resolved" ${c.status === 'resolved' ? 'selected' : ''}>Selesai</option></select></td></tr>`).join('')}
          </tbody></table></div>
        </div>
        <div id="cp-form-wrap"></div>`;
      main.querySelectorAll('.cp-st').forEach(sel => sel.onchange = () => {
        const cp = db.complaints.find(x => x.id === sel.dataset.id); if (!cp) return;
        cp.status = sel.value; addLog(db, 'Update tiket → ' + sel.value, cp.ticket); saveDB(db); toast('Status tiket diperbarui.');
      });
      main.querySelector('#btn-new-cp').onclick = () => {
        const wrap = document.getElementById('cp-form-wrap');
        wrap.innerHTML = `<form class="card form-grid" id="new-cp-form"><h3 style="margin:0">Catat Keluhan / Jadwal Perbaikan</h3>
          <div class="form-grid-2">
            <div class="field"><label>Nomor Kamar</label><select name="roomCode">${db.rooms.map(r => `<option value="${r.code}">${r.code}</option>`).join('')}</select></div>
            <div class="field"><label>Kategori</label><select name="category"><option>AC & Listrik</option><option>Sanitasi & Air</option><option>Wi-Fi</option><option>Kunci / Pintu</option><option>Kebersihan</option></select></div>
            <div class="field"><label>Nama Pelapor</label><input name="tenantName" required placeholder="Nama penghuni"></div>
            <div class="field"><label>Prioritas</label><select name="priority"><option value="rendah">Rendah</option><option value="sedang">Sedang</option><option value="tinggi">Tinggi</option></select></div>
          </div>
          <div class="field"><label>Uraian Keluhan</label><textarea name="description" rows="2" required></textarea></div>
          <div class="btn-row"><button type="submit" class="btn btn-primary btn-sm">Simpan Tiket</button></div></form>`;
        wrap.querySelector('#new-cp-form').onsubmit = (e) => {
          e.preventDefault(); const f = e.target;
          const tk = 'TK-' + (110 + Math.floor(Math.random() * 880));
          db.complaints.unshift({ id: 'cp-' + Date.now(), ticket: tk, roomCode: f.roomCode.value, tenantName: f.tenantName.value.trim(), category: f.category.value, description: f.description.value.trim(), priority: f.priority.value, status: 'open', createdAt: new Date().toISOString().slice(0, 10) });
          addLog(db, 'Catat keluhan baru', tk + ' (' + f.roomCode.value + ')');
          saveDB(db); toast('Tiket ' + tk + ' tersimpan.'); render();
        };
      };
    }

    function renderKonten(db) {
      const cap = 30;
      main.innerHTML = guideBanner('konten') + `
        <form class="card form-grid" id="cms-text-form" style="margin-bottom:18px">
          <h2 style="margin:0;font-size:1.1rem">Teks Beranda & Banner Promo</h2>
          <div class="form-grid-2">
            <div class="field"><label>Judul Utama (ID)</label><input name="heroHeadlineId" value="${esc(db.settings.heroHeadlineId)}"></div>
            <div class="field"><label>Judul Utama (EN)</label><input name="heroHeadlineEn" value="${esc(db.settings.heroHeadlineEn)}"></div>
            <div class="field"><label>Pengumuman Promo (ID)</label><input name="announcementId" value="${esc(db.settings.announcementId)}"></div>
            <div class="field"><label>Pengumuman Promo (EN)</label><input name="announcementEn" value="${esc(db.settings.announcementEn)}"></div>
          </div>
          <div><button type="submit" class="btn btn-primary btn-sm">Simpan Teks Beranda</button></div>
        </form>
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px">
            <div><h2 style="margin:0;font-size:1.1rem">Galeri Foto (Kompresi WebP Otomatis)</h2><div class="text-xs text-muted">Kapasitas terpakai: <strong>${db.gallery.length} / ${cap}</strong></div></div>
            <label class="btn btn-primary btn-sm" style="cursor:pointer">+ Unggah Foto<input id="cms-photo-in" type="file" accept="image/*" hidden></label>
          </div>
          <div class="grid-4">${db.gallery.map((g, i) => `<div style="border:1px solid var(--border);border-radius:10px;overflow:hidden"><img src="${assetPath(g.src)}" style="width:100%;aspect-ratio:16/10;object-fit:cover"><div style="padding:8px"><div class="text-xs" style="font-weight:600">${esc(g.title)}</div><button type="button" class="btn btn-ghost btn-sm gal-del" data-i="${i}" style="color:var(--danger);padding:2px 0">Hapus</button></div></div>`).join('')}</div>
        </div>`;
      main.querySelector('#cms-text-form').onsubmit = (e) => {
        e.preventDefault(); const f = e.target;
        Object.assign(db.settings, { heroHeadlineId: f.heroHeadlineId.value, heroHeadlineEn: f.heroHeadlineEn.value, announcementId: f.announcementId.value, announcementEn: f.announcementEn.value });
        addLog(db, 'Perbarui teks beranda', 'Beranda'); saveDB(db); toast('Teks beranda disimpan.');
      };
      main.querySelector('#cms-photo-in').onchange = (e) => {
        const file = e.target.files[0]; if (!file) return;
        if (db.gallery.length >= cap) return toast('Batas maksimal 30 foto sudah tercapai.', 'err');
        const r = new FileReader();
        r.onload = () => {
          const img = new Image();
          img.onload = () => {
            const sc = Math.min(1, 1100 / img.width);
            const cv = document.createElement('canvas'); cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
            cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
            db.gallery.push({ id: 'g-' + Date.now(), category: 'Upload', title: file.name.replace(/\.[^.]+$/, ''), src: cv.toDataURL('image/webp', 0.78), caption: 'Diunggah via Admin CMS (WebP).' });
            addLog(db, 'Unggah foto WebP', file.name); saveDB(db); toast('Foto berhasil dikompres & ditambahkan!'); render();
          };
          img.src = r.result;
        };
        r.readAsDataURL(file);
      };
      main.querySelectorAll('.gal-del').forEach(b => b.onclick = () => { db.gallery.splice(Number(b.dataset.i), 1); saveDB(db); toast('Foto dihapus.'); render(); });
    }

    function renderSeo(db) {
      const p = db.seoPages[selectedSeoIdx] || db.seoPages[0];
      const audit = scoreSeoPage(p, db.settings.domain);
      main.innerHTML = guideBanner('seo') + `
        <div class="grid-2 seo-grid" style="align-items:start">
          <div class="card" style="padding:10px">
            <div class="eyebrow" style="padding:6px 8px">15 Halaman Publik</div>
            <div style="display:grid;gap:3px;max-height:520px;overflow:auto">${db.seoPages.map((pg, i) => `<button type="button" class="admin-nav-btn seo-pick ${i === selectedSeoIdx ? 'is-active' : ''}" data-i="${i}" style="justify-content:space-between;font-size:0.84rem"><span>${esc(pg.label)}</span><span class="mono">${scoreSeoPage(pg, db.settings.domain).score}</span></button>`).join('')}</div>
          </div>
          <div class="card form-grid">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
              <div><div class="eyebrow">${esc(p.path)}</div><h2 style="margin:2px 0;font-size:1.2rem">${esc(p.label)}</h2></div>
              <span class="mono" style="font-weight:700;color:var(--accent)">Skor SEO: ${audit.score}/100</span>
            </div>
            <div class="serp-preview"><div class="serp-url">${esc(db.settings.domain)}/${esc(p.path === 'index.html' ? '' : p.path)}</div><div class="serp-title" id="sp-t">${esc(p.title)}</div><div class="serp-desc" id="sp-d">${esc(p.description)}</div></div>
            <div class="field"><label>Judul SEO (<span id="st-l">${p.title.length}</span>/60)</label><input id="si-t" value="${esc(p.title)}"></div>
            <div class="field"><label>Meta Description (<span id="sd-l">${p.description.length}</span>/160)</label><textarea id="si-d" rows="3">${esc(p.description)}</textarea></div>
            <div class="field"><label>Kata Kunci</label><input id="si-k" value="${esc(p.keywords)}"></div>
            ${audit.issues.length ? `<div class="guide-tip"><strong>Saran:</strong> ${audit.issues.map(esc).join(' · ')}</div>` : ''}
            <div class="btn-row"><button type="button" class="btn btn-primary btn-sm" id="seo-save">Simpan SEO</button><button type="button" class="btn btn-secondary btn-sm" id="seo-sm">Unduh sitemap.xml</button><button type="button" class="btn btn-secondary btn-sm" id="seo-rb">Unduh robots.txt</button></div>
          </div>
        </div>`;
      main.querySelectorAll('.seo-pick').forEach(b => b.onclick = () => { selectedSeoIdx = Number(b.dataset.i); render(); });
      const ti = document.getElementById('si-t'), di = document.getElementById('si-d');
      ti.oninput = () => { document.getElementById('st-l').textContent = ti.value.length; document.getElementById('sp-t').textContent = ti.value; };
      di.oninput = () => { document.getElementById('sd-l').textContent = di.value.length; document.getElementById('sp-d').textContent = di.value; };
      main.querySelector('#seo-save').onclick = () => { p.title = ti.value.trim(); p.description = di.value.trim(); p.keywords = document.getElementById('si-k').value.trim(); saveDB(db); toast('SEO disimpan.'); render(); };
      main.querySelector('#seo-sm').onclick = () => { downloadText('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + db.seoPages.map(pg => `  <url><loc>${db.settings.domain}/${pg.path === 'index.html' ? '' : pg.path}</loc></url>`).join('\n') + '\n</urlset>', 'application/xml'); toast('sitemap.xml diunduh.'); };
      main.querySelector('#seo-rb').onclick = () => { downloadText('robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin/\nSitemap: ${db.settings.domain}/sitemap.xml\n`); toast('robots.txt diunduh.'); };
    }

    function renderPengaturan(db) {
      const s = db.settings;
      main.innerHTML = guideBanner('pengaturan') + `
        <form class="card form-grid" id="set-form"><h2 style="margin:0;font-size:1.15rem">Identitas Rumah Kos & Integrasi</h2>
          <div class="form-grid-2">
            <div class="field"><label>Nama Brand</label><input name="brandName" value="${esc(s.brandName)}"></div>
            <div class="field"><label>Domain Resmi</label><input name="domain" value="${esc(s.domain)}"></div>
            <div class="field"><label>Nomor WhatsApp (tanpa +/spasi)</label><input name="whatsapp" value="${esc(s.whatsapp)}"></div>
            <div class="field"><label>Telepon Publik</label><input name="phoneDisplay" value="${esc(s.phoneDisplay)}"></div>
            <div class="field"><label>Email Pengelola</label><input name="email" value="${esc(s.email)}"></div>
            <div class="field"><label>Jam Survei</label><input name="operatingHoursId" value="${esc(s.operatingHoursId)}"></div>
            <div class="field"><label>Google Analytics 4 ID</label><input name="ga4Id" placeholder="G-XXXXXXXXXX" value="${esc(s.ga4Id)}"></div>
            <div class="field"><label>Meta Pixel ID</label><input name="metaPixelId" placeholder="1234567890" value="${esc(s.metaPixelId)}"></div>
          </div>
          <div class="field"><label>Alamat Lengkap</label><input name="addressId" value="${esc(s.addressId)}"></div>
          <div><button type="submit" class="btn btn-primary btn-sm">Simpan Pengaturan</button></div>
        </form>`;
      main.querySelector('#set-form').onsubmit = (e) => {
        e.preventDefault(); const f = e.target;
        Object.assign(db.settings, { brandName: f.brandName.value.trim(), domain: f.domain.value.trim(), whatsapp: f.whatsapp.value.replace(/[^0-9]/g, ''), phoneDisplay: f.phoneDisplay.value.trim(), email: f.email.value.trim(), operatingHoursId: f.operatingHoursId.value.trim(), addressId: f.addressId.value.trim(), ga4Id: f.ga4Id.value.trim(), metaPixelId: f.metaPixelId.value.trim() });
        addLog(db, 'Perbarui pengaturan', db.settings.brandName); saveDB(db); toast('Pengaturan tersimpan.');
      };
    }

    function renderRiwayat(db) {
      main.innerHTML = guideBanner('riwayat') + `
        <div class="card" style="margin-bottom:18px"><h2 style="margin:0 0 12px;font-size:1.1rem">Backup & Pulihkan Data</h2>
          <div class="btn-row"><button type="button" class="btn btn-primary btn-sm" id="bk-dl">Unduh Backup JSON</button><label class="btn btn-secondary btn-sm" style="cursor:pointer">Impor JSON<input type="file" id="bk-up" accept=".json" hidden></label><button type="button" class="btn btn-ghost btn-sm" id="bk-rst" style="color:var(--danger)">Reset ke Demo Awal</button></div>
        </div>
        <div class="grid-2" style="align-items:start">
          <div class="card"><h3 style="margin:0 0 10px">Sampah</h3>${db.trash.length ? db.trash.map((t, i) => `<div class="list-row"><span>${esc(t.label)}</span><button class="btn btn-secondary btn-sm tr-res" data-i="${i}">Pulihkan</button></div>`).join('') : '<p class="text-sm text-muted">Keranjang sampah kosong.</p>'}</div>
          <div class="card"><h3 style="margin:0 0 10px">Riwayat Aktivitas</h3><div style="display:grid;gap:6px;max-height:320px;overflow:auto">${db.logs.map(l => `<div class="text-xs" style="padding:6px 0;border-bottom:1px solid var(--border)"><span class="mono text-muted">${esc(l.time)}</span> · <strong>${esc(l.action)}</strong> — ${esc(l.target)}</div>`).join('')}</div></div>
        </div>`;
      main.querySelector('#bk-dl').onclick = () => downloadText('pondok-aksara-backup.json', JSON.stringify(db, null, 2), 'application/json');
      main.querySelector('#bk-up').onchange = (e) => {
        const f = e.target.files[0]; if (!f) return;
        const r = new FileReader(); r.onload = () => { try { const p = JSON.parse(r.result); if (!p.rooms) throw new Error(); saveDB(p); toast('Backup diimpor!'); render(); } catch (_) { toast('File JSON tidak valid.', 'err'); } }; r.readAsText(f);
      };
      main.querySelector('#bk-rst').onclick = () => { localStorage.removeItem(DB_KEY); toast('Data dikembalikan ke demo awal.'); render(); };
      main.querySelectorAll('.tr-res').forEach(b => b.onclick = () => { const it = db.trash.splice(Number(b.dataset.i), 1)[0]; if (it.kind === 'booking') db.bookings.unshift(it.data); saveDB(db); toast('Data dipulihkan.'); render(); });
    }

    function renderPanduan() {
      main.innerHTML = `<div class="card" style="margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px"><div><div class="eyebrow">Buku Manual Bahasa Sederhana</div><h2 style="margin:2px 0">Panduan Lengkap Panel Admin</h2></div><a class="btn btn-primary btn-sm" href="panduan-admin.html" target="_blank">Versi Cetak ↗</a></div>
      <div class="grid-2">${(window.PA_ADMIN_GUIDE || []).map((g, i) => `<article class="card"><div class="eyebrow">Modul 0${i + 1}</div><h3 style="margin:4px 0 6px">${esc(g.title)}</h3><p class="text-sm"><strong>Fungsi:</strong> ${esc(g.purpose)}</p><p class="text-xs text-muted">${esc(g.contents)}</p><div class="guide-tip">Tips: ${esc(g.tips)}</div></article>`).join('')}</div>`;
    }

    render();
  }

  document.addEventListener('DOMContentLoaded', () => { initLogin(); initStandaloneGuide(); initDashboard(); });
})();
