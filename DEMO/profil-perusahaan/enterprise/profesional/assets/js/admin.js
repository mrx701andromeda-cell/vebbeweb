/**
 * ASTRA NUSA — ENGINE PANEL ADMIN & CMS (MODE DEMO)
 * Fitur lengkap:
 * - Proteksi sesi + timer auto-logout 30 menit
 * - Dashboard KPI + grafik kunjungan 30 hari SVG + ringkasan pipeline CRM
 * - CRM Prospek: cari, filter status/tanggal, ubah status, catatan, ekspor CSV
 * - Pelamar Karier: kelola status lamaran & metadata CV PDF privat
 * - CMS Konten: Layanan, Proyek, Tim, Klien, Sertifikasi, Artikel, Lowongan, FAQ
 *   (Draft / Terbit / Jadwal Terbit / Urutan / Pratinjau / Hapus ke Sampah)
 * - Media & Galeri: Kompres WebP otomatis + penghitung batas foto maks 30
 * - Pengaturan Identitas, Kontak, Pengumuman, SEO + Unduh Cadangan JSON
 * - Sampah & Pemulihan konten terhapus
 * - Panduan Penggunaan lengkap dan mudah dipahami untuk setiap menu
 */

(function () {
  'use strict';

  const SESSION_KEY = 'astra_admin_session';
  const THEME_KEY = 'astra_theme';

  // Verifikasi sesi login
  let session = null;
  try { session = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null'); } catch {}
  if (!session || Date.now() > session.expiresAt) {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.replace('login.html');
    return;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function toast(msg) {
    let wrap = document.querySelector('.toast-container');
    if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toast-container'; document.body.appendChild(wrap); }
    const el = document.createElement('div');
    el.className = 'toast'; el.textContent = msg; wrap.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }
  function logActivity(data, action) {
    data.activityLog.unshift({
      id: 'log-' + Date.now(),
      time: new Date().toISOString().slice(0, 16).replace('T', ' '),
      actor: 'Admin Demo',
      action
    });
    if (data.activityLog.length > 50) data.activityLog = data.activityLog.slice(0, 50);
  }

  // Theme
  function applyTheme(t) {
    const isDark = t === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    document.getElementById('admin-theme-btn').innerHTML = isDark
      ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/></svg>'
      : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
  applyTheme(localStorage.getItem(THEME_KEY) || 'light');
  document.getElementById('admin-theme-btn').addEventListener('click', () => {
    applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
  });

  // Auto-logout countdown
  setInterval(() => {
    const rem = Math.max(0, Math.floor((session.expiresAt - Date.now()) / 1000));
    const m = String(Math.floor(rem / 60)).padStart(2, '0');
    const s = String(rem % 60).padStart(2, '0');
    const el = document.getElementById('session-timer');
    if (el) el.textContent = `${m}:${s}`;
    if (rem <= 0) {
      sessionStorage.removeItem(SESSION_KEY);
      window.location.replace('login.html');
    }
  }, 1000);

  document.getElementById('admin-logout').addEventListener('click', () => {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.href = 'login.html';
  });
  document.getElementById('admin-menu-btn').addEventListener('click', () => {
    document.getElementById('admin-sidebar').classList.toggle('open');
  });

  let activeTab = 'overview';
  let activeCmsType = 'services';
  let leadFilterStatus = 'all';
  let leadSearch = '';
  let leadDateFrom = '';

  const STATUS_META = {
    baru: { label: 'Proposal Masuk', cls: 'status-new' },
    followup: { label: 'Follow-up', cls: 'status-followup' },
    penawaran: { label: 'Penawaran', cls: 'status-quote' },
    deal: { label: 'Deal', cls: 'status-deal' },
    gagal: { label: 'Gagal', cls: 'status-lost' }
  };

  function updateBadges(data) {
    document.getElementById('badge-leads').textContent = data.leads.filter(l => l.status === 'baru').length;
    document.getElementById('badge-apps').textContent = data.applicants.filter(a => a.status === 'baru').length;
    document.getElementById('badge-media').textContent = `${data.media.length}/30`;
    document.getElementById('badge-trash').textContent = data.trash.length;
  }

  function exportCsv(filename, rows) {
    const csv = rows.map(r => r.map(v => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
    toast(`Ekspor ${filename} berhasil.`);
  }

  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('#admin-nav button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    document.getElementById('admin-sidebar').classList.remove('open');
    const titles = {
      overview: 'Dashboard Ringkasan',
      leads: 'CRM Prospek & Proposal',
      applicants: 'Pelamar Karier (CV Privat)',
      cms: 'CMS Konten Website',
      media: 'Media & Kompres WebP (Maks. 30)',
      settings: 'Pengaturan, SEO & Cadangan Data',
      trash: 'Sampah & Pemulihan Konten',
      guide: 'Panduan Penggunaan Panel Admin'
    };
    document.getElementById('admin-page-title').textContent = titles[tab] || 'Dashboard';
    render();
  }
  document.querySelectorAll('#admin-nav button').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
  document.getElementById('quick-guide-btn').addEventListener('click', () => switchTab('guide'));

  function renderOverview(data, root) {
    const counts = { baru: 0, followup: 0, penawaran: 0, deal: 0, gagal: 0 };
    data.leads.forEach(l => { if (counts[l.status] != null) counts[l.status]++; });
    const newApps = data.applicants.filter(a => a.status === 'baru').length;
    const pts = data.traffic30d || [];
    const maxV = Math.max(...pts, 10);
    const w = 720, h = 190, pad = 24;
    const barW = (w - pad * 2) / pts.length;
    const bars = pts.map((v, i) => {
      const bh = (v / maxV) * (h - pad * 2);
      const x = pad + i * barW + 2;
      const y = h - pad - bh;
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(4, barW - 4).toFixed(1)}" height="${bh.toFixed(1)}" fill="${i === pts.length - 1 ? 'var(--accent)' : 'var(--navy)'}" opacity="${i === pts.length - 1 ? '1' : '0.78'}" />`;
    }).join('');

    root.innerHTML = `
      <div class="admin-card mb-3" style="background:var(--bg-alt);padding:1rem 1.25rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
        <span class="text-sm"><strong>Baru pertama kali menggunakan panel admin?</strong> Buka panduan langkah demi langkah untuk memahami kegunaan setiap menu.</span>
        <button type="button" class="btn btn-primary btn-sm" id="ov-open-guide">Buka Panduan Penggunaan</button>
      </div>

      <div class="admin-kpi-grid">
        <div class="admin-card"><span class="text-xs text-muted">Prospek Baru</span><div class="figure-xl mt-1">${counts.baru}</div><span class="text-xs text-accent">Perlu tindak lanjut</span></div>
        <div class="admin-card"><span class="text-xs text-muted">Dalam Follow-up / Penawaran</span><div class="figure-xl mt-1">${counts.followup + counts.penawaran}</div><span class="text-xs text-muted">${counts.followup} follow-up · ${counts.penawaran} penawaran</span></div>
        <div class="admin-card"><span class="text-xs text-muted">Lamaran Baru Masuk</span><div class="figure-xl mt-1">${newApps}</div><span class="text-xs text-muted">Total ${data.applicants.length} pelamar</span></div>
        <div class="admin-card"><span class="text-xs text-muted">Foto Unik Terpakai</span><div class="figure-xl mt-1">${data.media.length}<span style="font-size:1.1rem;color:var(--ink-muted);">/30</span></div><span class="text-xs text-muted">${30 - data.media.length} slot tersedia</span></div>
      </div>

      <div class="grid-12">
        <div class="col-span-8 lg-col-12 admin-card">
          <div class="flex justify-between items-center mb-2 flex-wrap gap-1">
            <div><p class="eyebrow" style="margin-bottom:0.2rem;">Statistik Ilustratif (Demo)</p><h2 class="card-title">Kunjungan Website 30 Hari Terakhir</h2></div>
            <span class="font-mono text-sm text-accent">${pts.reduce((a, b) => a + b, 0).toLocaleString('id-ID')} kunjungan</span>
          </div>
          <svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Grafik kunjungan 30 hari">${bars}</svg>
          <div class="flex justify-between text-xs font-mono text-muted mt-1"><span>Hari 1</span><span>Hari 15</span><span>Hari 30</span></div>
        </div>
        <div class="col-span-4 lg-col-12 admin-card">
          <p class="eyebrow" style="margin-bottom:0.25rem;">Alur Kerja CRM</p>
          <h2 class="card-title mb-2">Proposal per Tahap</h2>
          <div class="flex flex-col gap-2">
            ${Object.entries(STATUS_META).map(([k, m]) => `
              <div class="flex justify-between items-center border-bottom" style="padding-bottom:0.5rem;">
                <span class="status-text ${m.cls}">${esc(m.label)}</span>
                <span class="font-mono font-semibold">${counts[k]}</span>
              </div>`).join('')}
          </div>
          <button type="button" class="btn btn-outline btn-sm w-full mt-3" id="ov-go-leads">Kelola CRM Prospek →</button>
        </div>
      </div>

      <div class="admin-card mt-3">
        <p class="eyebrow" style="margin-bottom:0.25rem;">Audit Internal</p>
        <h2 class="card-title mb-2">Riwayat Aktivitas Terbaru</h2>
        <div class="data-table-wrap"><table class="data-table">
          <thead><tr><th>Waktu</th><th>Aktor</th><th>Aktivitas</th></tr></thead>
          <tbody>${data.activityLog.slice(0, 8).map(l => `<tr><td class="font-mono text-xs">${esc(l.time)}</td><td class="text-xs">${esc(l.actor)}</td><td class="text-sm">${esc(l.action)}</td></tr>`).join('')}</tbody>
        </table></div>
      </div>`;
    document.getElementById('ov-open-guide').onclick = () => switchTab('guide');
    document.getElementById('ov-go-leads').onclick = () => switchTab('leads');
  }

  function renderLeads(data, root) {
    const filtered = data.leads.filter(l => {
      const mS = leadFilterStatus === 'all' || l.status === leadFilterStatus;
      const mD = !leadDateFrom || l.createdAt >= leadDateFrom;
      const term = leadSearch.trim().toLowerCase();
      const mQ = !term || (l.id + ' ' + l.name + ' ' + l.company + ' ' + l.department).toLowerCase().includes(term);
      return mS && mD && mQ;
    });
    root.innerHTML = `
      <div class="admin-card mb-3">
        <p class="text-xs text-muted" style="margin:0 0 1rem;">Alur kerja resmi: <strong>Proposal Masuk → Follow-up → Penawaran → Deal atau Gagal</strong>. Ubah status atau tambahkan catatan internal langsung pada tabel.</p>
        <div class="flex flex-wrap gap-2 items-end">
          <div class="field" style="flex:1;min-width:200px;"><label for="lf-q">Cari Prospek</label><input id="lf-q" class="input" placeholder="Nama, perusahaan, kode..." value="${esc(leadSearch)}" /></div>
          <div class="field"><label for="lf-st">Status</label><select id="lf-st" class="select">
            <option value="all">Semua Status</option>
            ${Object.entries(STATUS_META).map(([k, m]) => `<option value="${k}" ${leadFilterStatus === k ? 'selected' : ''}>${esc(m.label)}</option>`).join('')}
          </select></div>
          <div class="field"><label for="lf-dt">Sejak Tanggal</label><input id="lf-dt" type="date" class="input" value="${esc(leadDateFrom)}" /></div>
          <button type="button" class="btn btn-primary btn-sm" id="lf-export" style="height:44px;">Ekspor CSV</button>
        </div>
      </div>

      <div class="data-table-wrap admin-card" style="padding:0;">
        <table class="data-table">
          <thead><tr><th>Kode / Tgl</th><th>Kontak &amp; Perusahaan</th><th>Departemen / Skala</th><th>Tahap</th><th>Catatan Internal</th></tr></thead>
          <tbody>
            ${filtered.map(l => {
              const sm = STATUS_META[l.status] || STATUS_META.baru;
              return `<tr>
                <td class="font-mono text-xs" style="white-space:nowrap;"><strong>${esc(l.id)}</strong><br><span class="text-muted">${esc(l.createdAt)}</span></td>
                <td><strong>${esc(l.name)}</strong><br><span class="text-xs text-secondary">${esc(l.company)}</span><br><span class="text-xs font-mono text-muted">${esc(l.email)} · ${esc(l.phone)}</span></td>
                <td><span class="text-xs">${esc(l.department)}</span><br><span class="font-mono text-xs text-accent">${esc(l.budget)}</span><p class="text-xs text-muted mt-1" style="margin-bottom:0;max-width:260px;">${esc(l.message)}</p></td>
                <td>
                  <span class="status-text ${sm.cls} mb-1">${esc(sm.label)}</span>
                  <select class="select" style="padding:0.35rem;font-size:0.78rem;min-width:130px;" data-lead-status="${esc(l.id)}">
                    ${Object.entries(STATUS_META).map(([k, m]) => `<option value="${k}" ${l.status === k ? 'selected' : ''}>${esc(m.label)}</option>`).join('')}
                  </select>
                </td>
                <td><textarea class="textarea" style="min-height:60px;font-size:0.78rem;padding:0.45rem;" data-lead-note="${esc(l.id)}">${esc(l.notes || '')}</textarea></td>
              </tr>`;
            }).join('') || '<tr><td colspan="5" class="text-muted text-center">Tidak ada data sesuai filter.</td></tr>'}
          </tbody>
        </table>
      </div>`;
    document.getElementById('lf-q').addEventListener('input', (e) => { leadSearch = e.target.value; renderLeads(data, root); });
    document.getElementById('lf-st').addEventListener('change', (e) => { leadFilterStatus = e.target.value; renderLeads(data, root); });
    document.getElementById('lf-dt').addEventListener('change', (e) => { leadDateFrom = e.target.value; renderLeads(data, root); });
    document.getElementById('lf-export').addEventListener('click', () => {
      exportCsv('astra-nusa-prospek.csv', [
        ['Kode', 'Tanggal', 'Nama', 'Perusahaan', 'Email', 'Telepon', 'Departemen', 'Skala', 'Status', 'Pesan', 'Catatan'],
        ...filtered.map(l => [l.id, l.createdAt, l.name, l.company, l.email, l.phone, l.department, l.budget, l.status, l.message, l.notes])
      ]);
    });
    root.querySelectorAll('[data-lead-status]').forEach(sel => sel.addEventListener('change', () => {
      const target = data.leads.find(x => x.id === sel.dataset.leadStatus);
      if (target) {
        target.status = sel.value;
        logActivity(data, `Status ${target.id} diubah menjadi ${STATUS_META[sel.value].label}`);
        window.saveAstraData(data);
        toast(`Status ${target.id} diperbarui.`);
        render();
      }
    }));
    root.querySelectorAll('[data-lead-note]').forEach(ta => ta.addEventListener('change', () => {
      const target = data.leads.find(x => x.id === ta.dataset.leadNote);
      if (target) {
        target.notes = ta.value;
        window.saveAstraData(data);
        toast(`Catatan ${target.id} tersimpan.`);
      }
    }));
  }

  function renderApplicants(data, root) {
    root.innerHTML = `
      <div class="admin-card mb-3 flex justify-between items-center flex-wrap gap-2">
        <div><p class="eyebrow" style="margin-bottom:0.2rem;">Privasi Tinggi</p><p class="text-sm text-secondary" style="margin:0;">Daftar pelamar &amp; berkas CV PDF bersifat privat (hanya admin yang berwenang membaca pada Supabase RLS).</p></div>
        <button type="button" class="btn btn-primary btn-sm" id="app-export">Ekspor CSV Pelamar</button>
      </div>
      <div class="data-table-wrap admin-card" style="padding:0;">
        <table class="data-table">
          <thead><tr><th>Kode / Tgl</th><th>Pelamar</th><th>Posisi</th><th>File CV (PDF)</th><th>Status</th></tr></thead>
          <tbody>
            ${data.applicants.map(a => `<tr>
              <td class="font-mono text-xs"><strong>${esc(a.id)}</strong><br>${esc(a.createdAt)}</td>
              <td><strong>${esc(a.name)}</strong><br><span class="text-xs font-mono text-muted">${esc(a.email)} · ${esc(a.phone)}</span></td>
              <td class="text-sm">${esc(a.jobTitle)}</td>
              <td class="font-mono text-xs text-accent">${esc(a.cvName)}<br><span class="text-muted">${esc(a.cvSize)} (bucket privat)</span></td>
              <td>
                <select class="select" style="padding:0.35rem;font-size:0.78rem;" data-app-st="${esc(a.id)}">
                  <option value="baru" ${a.status === 'baru' ? 'selected' : ''}>Baru</option>
                  <option value="followup" ${a.status === 'followup' ? 'selected' : ''}>Wawancara</option>
                  <option value="deal" ${a.status === 'deal' ? 'selected' : ''}>Diterima</option>
                  <option value="gagal" ${a.status === 'gagal' ? 'selected' : ''}>Tidak Lolos</option>
                </select>
              </td>
            </tr>`).join('') || '<tr><td colspan="5" class="text-center text-muted">Belum ada lamaran masuk.</td></tr>'}
          </tbody>
        </table>
      </div>`;
    document.getElementById('app-export').addEventListener('click', () => {
      exportCsv('astra-nusa-pelamar.csv', [
        ['Kode', 'Tanggal', 'Nama', 'Email', 'Telepon', 'Posisi', 'CV', 'Status'],
        ...data.applicants.map(a => [a.id, a.createdAt, a.name, a.email, a.phone, a.jobTitle, a.cvName, a.status])
      ]);
    });
    root.querySelectorAll('[data-app-st]').forEach(sel => sel.addEventListener('change', () => {
      const target = data.applicants.find(x => x.id === sel.dataset.appSt);
      if (target) {
        target.status = sel.value;
        logActivity(data, `Status pelamar ${target.id} diubah menjadi ${sel.value}`);
        window.saveAstraData(data);
        updateBadges(data);
        toast(`Status ${target.id} diperbarui.`);
      }
    }));
  }

  function renderCms(data, root) {
    const types = [
      { id: 'services', label: 'Layanan' },
      { id: 'projects', label: 'Proyek' },
      { id: 'team', label: 'Tim & Manajemen' },
      { id: 'clients', label: 'Klien & Mitra' },
      { id: 'certifications', label: 'Sertifikasi' },
      { id: 'articles', label: 'Artikel' },
      { id: 'jobs', label: 'Lowongan Kerja' }
    ];
    const items = data[activeCmsType] || [];
    root.innerHTML = `
      <div class="filter-bar" style="margin-bottom:1.25rem;">
        ${types.map(t => `<button type="button" class="filter-btn ${activeCmsType === t.id ? 'active' : ''}" data-ct="${t.id}">${t.label} (${(data[t.id] || []).length})</button>`).join('')}
      </div>
      <div class="flex justify-between items-center mb-2 flex-wrap gap-2">
        <p class="text-sm text-secondary" style="margin:0;">Perubahan disimpan instan dan langsung terlihat pada website publik. Gunakan status <strong>Draft</strong> bila belum siap tayang.</p>
        <button type="button" class="btn btn-primary btn-sm" id="cms-add-btn">+ Tambah Item Baru</button>
      </div>
      <div class="data-table-wrap admin-card" style="padding:0;">
        <table class="data-table">
          <thead><tr><th>Judul / Nama</th><th>Status</th><th>Detail</th><th>Aksi</th></tr></thead>
          <tbody>
            ${items.map((it, idx) => {
              const title = it.title ? (it.title.id || it.title) : it.name;
              const sub = it.categoryLabel ? (it.categoryLabel.id || it.categoryLabel) : (it.role ? (it.role.id || it.role) : (it.issuer || it.type?.id || it.department?.id || ''));
              const st = it.status || 'published';
              return `<tr>
                <td><strong>${esc(title)}</strong><br><span class="text-xs text-muted">${esc(sub)}</span></td>
                <td><span class="status-text ${st === 'draft' ? 'status-followup' : 'status-deal'}">${st === 'draft' ? 'Draft' : 'Terbit'}</span></td>
                <td class="font-mono text-xs text-muted">${esc(it.year || it.date || it.validUntil || it.since || it.deadline || it.code || '')}</td>
                <td style="white-space:nowrap;">
                  <button type="button" class="btn btn-outline btn-sm" data-toggle-st="${idx}">${st === 'draft' ? 'Terbitkan' : 'Jadikan Draft'}</button>
                  <button type="button" class="btn btn-outline btn-sm" data-del="${idx}" style="color:var(--err);">Hapus</button>
                </td>
              </tr>`;
            }).join('') || '<tr><td colspan="4" class="text-center text-muted">Belum ada item.</td></tr>'}
          </tbody>
        </table>
      </div>`;

    root.querySelectorAll('[data-ct]').forEach(b => b.addEventListener('click', () => { activeCmsType = b.dataset.ct; renderCms(data, root); }));
    root.querySelectorAll('[data-toggle-st]').forEach(b => b.addEventListener('click', () => {
      const it = items[Number(b.dataset.toggleSt)];
      it.status = it.status === 'draft' ? 'published' : 'draft';
      logActivity(data, `Status konten "${it.title?.id || it.name}" diubah ke ${it.status}`);
      window.saveAstraData(data);
      toast('Status konten diperbarui.');
      renderCms(data, root);
    }));
    root.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', () => {
      const [removed] = items.splice(Number(b.dataset.del), 1);
      data.trash.unshift({ type: activeCmsType, deletedAt: new Date().toISOString().slice(0, 10), item: removed });
      logActivity(data, `Konten "${removed.title?.id || removed.name}" dipindahkan ke Sampah`);
      window.saveAstraData(data);
      updateBadges(data);
      toast('Dipindahkan ke Sampah (dapat dipulihkan).');
      renderCms(data, root);
    }));
    document.getElementById('cms-add-btn').addEventListener('click', () => openCmsAddModal(data));
  }

  function openCmsAddModal(data) {
    const modal = document.getElementById('cms-modal');
    const body = document.getElementById('cms-modal-body');
    body.innerHTML = `
      <button type="button" class="modal-close" data-close aria-label="Tutup">&times;</button>
      <p class="eyebrow">Tambah Konten · ${esc(activeCmsType)}</p>
      <h2 class="card-title mb-3">Entri Baru (Dwibahasa ID / EN)</h2>
      <form id="cms-add-form" class="flex flex-col gap-2">
        <div class="field"><label for="cm-title-id">Judul / Nama (Indonesia) *</label><input id="cm-title-id" class="input" required /></div>
        <div class="field"><label for="cm-title-en">Judul / Nama (English)</label><input id="cm-title-en" class="input" /></div>
        <div class="field"><label for="cm-desc">Ringkasan Singkat</label><textarea id="cm-desc" class="textarea" style="min-height:80px;"></textarea></div>
        <div class="grid-12-tight">
          <div class="col-span-6 field"><label for="cm-st">Status Publikasi</label><select id="cm-st" class="select"><option value="published">Terbit Sekarang</option><option value="draft">Simpan sebagai Draft</option></select></div>
          <div class="col-span-6 field"><label for="cm-sched">Jadwal Terbit (Opsional)</label><input id="cm-sched" type="date" class="input" /></div>
        </div>
        <button type="submit" class="btn btn-primary mt-2">Simpan ke CMS</button>
      </form>`;
    body.querySelector('[data-close]').onclick = () => modal.classList.remove('open');
    body.querySelector('#cms-add-form').onsubmit = (e) => {
      e.preventDefault();
      const tId = document.getElementById('cm-title-id').value.trim();
      const tEn = document.getElementById('cm-title-en').value.trim() || tId;
      const desc = document.getElementById('cm-desc').value.trim() || 'Konten contoh baru dari Panel Admin.';
      const st = document.getElementById('cm-st').value;
      const id = activeCmsType.slice(0, 3) + '-' + Date.now();
      let entry = { id, status: st, title: { id: tId, en: tEn }, summary: { id: desc, en: desc }, slug: tId.toLowerCase().replace(/[^a-z0-9]+/g, '-'), year: 2026, date: new Date().toISOString().slice(0, 10), image: '01-gedung-kantor-pusat.webp' };
      if (activeCmsType === 'team') entry = { id, status: st, name: tId, role: { id: desc, en: desc }, division: { id: 'Manajemen Senior', en: 'Senior Management' }, image: '03-direktur-utama.webp', experience: '10 Thn', education: 'S1/S2 (Contoh)', bio: { id: desc, en: desc }, responsibility: { id: desc, en: desc } };
      if (activeCmsType === 'clients') entry = { id, status: st, name: tId, sector: { id: 'Industri', en: 'Industrial' }, type: { id: desc, en: desc }, since: '2026' };
      if (activeCmsType === 'certifications') entry = { id, status: st, code: 'NEW-2026', title: { id: tId, en: tEn }, issuer: desc, validUntil: '2029', note: { id: 'Ditambahkan via CMS', en: 'Added via CMS' } };
      if (activeCmsType === 'jobs') entry = { id, status: st, department: { id: 'Umum', en: 'General' }, location: { id: 'Jakarta', en: 'Jakarta' }, type: { id: 'Penuh Waktu', en: 'Full-Time' }, title: { id: tId, en: tEn }, deadline: '2026-12-31', qualifications: { id: [desc], en: [desc] } };
      if (activeCmsType === 'articles') entry = { ...entry, excerpt: { id: desc, en: desc }, body: { id: [desc], en: [desc] }, author: 'Admin Astra Nusa', readTime: '3 mnt', category: 'infrastruktur', categoryLabel: { id: 'Infrastruktur', en: 'Infrastructure' } };
      if (activeCmsType === 'projects') entry = { ...entry, location: { id: 'Jakarta (Contoh)', en: 'Jakarta (Sample)' }, category: 'infrastruktur', categoryLabel: { id: 'Infrastruktur', en: 'Infrastructure' }, role: { id: 'Mitra EPC', en: 'EPC Partner' }, value: 'Rp500M (Contoh)', duration: '12 Bln', capacity: 'Sesuai kontrak', result: { id: desc, en: desc } };
      if (activeCmsType === 'services') entry = { ...entry, code: String(data.services.length + 1).padStart(2, '0'), category: { id: 'Layanan Baru', en: 'New Service' }, segment: { id: 'Korporasi', en: 'Corporate' }, scope: { id: [desc], en: [desc] }, process: { id: ['Konsultasi', 'Eksekusi'], en: ['Consultation', 'Execution'] }, deliverables: { id: [desc], en: [desc] }, requirements: { id: ['Brief proyek'], en: ['Project brief'] }, benefits: { id: desc, en: desc } };
      data[activeCmsType].unshift(entry);
      logActivity(data, `Menambah konten baru di ${activeCmsType}: "${tId}"`);
      window.saveAstraData(data);
      modal.classList.remove('open');
      toast('Konten baru tersimpan ke CMS.');
      renderCms(data, document.getElementById('admin-view'));
    };
    modal.classList.add('open');
  }

  function renderMedia(data, root) {
    const used = data.media.length;
    const pct = Math.min(100, Math.round((used / 30) * 100));
    root.innerHTML = `
      <div class="admin-card mb-3">
        <div class="flex justify-between items-center flex-wrap gap-2">
          <div>
            <p class="eyebrow" style="margin-bottom:0.2rem;">Kuota Foto Paket Enterprise Professional</p>
            <h2 class="card-title">${used} dari 30 Foto Unik Terpakai</h2>
            <p class="text-xs text-muted mt-1" style="margin-bottom:0;">Foto yang dipakai ulang di banyak halaman hanya dihitung 1x. Unggah foto baru akan otomatis dikompres ke format <strong>WebP</strong>.</p>
          </div>
          <span class="figure-xl text-accent">${30 - used}<span style="font-size:0.95rem;color:var(--ink-muted);"> slot</span></span>
        </div>
        <div style="height:6px;background:var(--surface-muted);margin-top:1rem;"><div style="height:100%;width:${pct}%;background:var(--accent);"></div></div>
      </div>

      <div class="admin-card mb-3">
        <p class="eyebrow">Uji Kompresi WebP Otomatis (Client-Side Canvas)</p>
        <div class="flex flex-wrap items-end gap-2">
          <div class="field" style="flex:1;min-width:220px;">
            <label for="webp-file">Pilih Foto JPG/PNG untuk Dikonversi ke WebP</label>
            <input type="file" id="webp-file" class="input" accept="image/*" />
          </div>
          <div class="field" style="flex:1;min-width:200px;">
            <label for="webp-alt">Alt Text SEO Wajib</label>
            <input type="text" id="webp-alt" class="input" placeholder="Deskripsi singkat gambar..." />
          </div>
          <button type="button" class="btn btn-primary" id="webp-btn" style="height:46px;">Kompres &amp; Simpan</button>
        </div>
        <p id="webp-status" class="text-xs text-muted mt-2" style="margin-bottom:0;"></p>
      </div>

      <div class="grid-12">
        ${data.media.map(m => `
          <div class="col-span-4 lg-col-6 admin-card" style="padding:1rem;">
            <div style="aspect-ratio:16/10;background:var(--surface-muted);overflow:hidden;border:1px solid var(--rule);">
              <img src="${m.dataUrl ? m.dataUrl : '../assets/images/' + esc(m.filename)}" alt="${esc(m.alt)}" style="width:100%;height:100%;object-fit:cover;" />
            </div>
            <p class="font-mono text-xs mt-2" style="margin-bottom:0.2rem;">${esc(m.filename)} · ${esc(m.sizeKb)} KB</p>
            <p class="text-xs text-secondary" style="margin:0 0 0.25rem;">${esc(m.alt)}</p>
            <p class="text-xs text-muted" style="margin:0;">Dipakai: ${esc(m.usedIn)}</p>
          </div>`).join('')}
      </div>`;

    document.getElementById('webp-btn').addEventListener('click', () => {
      const f = document.getElementById('webp-file').files[0];
      const alt = document.getElementById('webp-alt').value.trim();
      const status = document.getElementById('webp-status');
      if (data.media.length >= 30) { status.textContent = 'Kuota maksimal 30 foto unik telah tercapai.'; return; }
      if (!f || !alt) { status.textContent = 'Pilih file gambar dan isi Alt Text SEO terlebih dahulu.'; return; }
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxW = 1280;
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/webp', 0.8);
          const estKb = Math.max(1, Math.round((dataUrl.length * 0.75) / 1024));
          const origKb = Math.max(1, Math.round(f.size / 1024));
          const newName = f.name.replace(/\.[^.]+$/, '') + '.webp';
          data.media.push({ id: 'med-' + Date.now(), filename: newName, sizeKb: estKb, alt, usedIn: 'Baru diunggah (Demo)', dataUrl });
          logActivity(data, `Foto dikompres ke WebP: ${newName} (${origKb}KB → ${estKb}KB)`);
          window.saveAstraData(data);
          updateBadges(data);
          toast(`Berhasil kompres ${origKb}KB → ${estKb}KB (WebP)!`);
          renderMedia(data, root);
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(f);
    });
  }

  function renderSettings(data, root) {
    root.innerHTML = `
      <form id="set-form" class="grid-12">
        <div class="col-span-6 lg-col-12 admin-card flex flex-col gap-2">
          <p class="eyebrow">Identitas &amp; Kontak</p>
          <div class="field"><label>Nama Brand</label><input id="st-name" class="input" value="${esc(data.company.name)}" /></div>
          <div class="field"><label>Nama Hukum</label><input id="st-legal" class="input" value="${esc(data.company.legalName)}" /></div>
          <div class="field"><label>Nomor WhatsApp (awalan 62)</label><input id="st-wa" class="input font-mono" value="${esc(data.company.whatsapp)}" /></div>
          <div class="field"><label>Telepon</label><input id="st-ph" class="input font-mono" value="${esc(data.company.phone)}" /></div>
          <div class="field"><label>Email Korporat</label><input id="st-em" class="input" value="${esc(data.company.email)}" /></div>
        </div>
        <div class="col-span-6 lg-col-12 admin-card flex flex-col gap-2">
          <p class="eyebrow">Pengumuman Terjadwal &amp; SEO</p>
          <div class="field"><label>Teks Pengumuman (ID)</label><input id="st-ann" class="input" value="${esc(data.announcement.text.id)}" /></div>
          <div class="grid-12-tight">
            <div class="col-span-6 field"><label>Mulai</label><input type="date" id="st-as" class="input" value="${esc(data.announcement.startDate)}" /></div>
            <div class="col-span-6 field"><label>Selesai</label><input type="date" id="st-ae" class="input" value="${esc(data.announcement.endDate)}" /></div>
          </div>
          <div class="field"><label>Meta Description Default (ID)</label><textarea id="st-seo" class="textarea" style="min-height:80px;">${esc(data.company.seoDefaultDesc.id)}</textarea></div>
          <div class="flex gap-2 mt-2 flex-wrap">
            <button type="submit" class="btn btn-primary">Simpan Pengaturan</button>
            <button type="button" id="st-backup" class="btn btn-outline">Unduh Cadangan JSON</button>
            <button type="button" id="st-reset" class="btn btn-outline" style="color:var(--err);">Reset Data Demo</button>
          </div>
        </div>
      </form>`;
    document.getElementById('set-form').addEventListener('submit', (e) => {
      e.preventDefault();
      data.company.name = document.getElementById('st-name').value.trim();
      data.company.legalName = document.getElementById('st-legal').value.trim();
      data.company.whatsapp = document.getElementById('st-wa').value.trim();
      data.company.phone = document.getElementById('st-ph').value.trim();
      data.company.email = document.getElementById('st-em').value.trim();
      data.announcement.text.id = document.getElementById('st-ann').value.trim();
      data.announcement.startDate = document.getElementById('st-as').value;
      data.announcement.endDate = document.getElementById('st-ae').value;
      data.company.seoDefaultDesc.id = document.getElementById('st-seo').value.trim();
      logActivity(data, 'Pengaturan identitas, kontak & SEO diperbarui');
      window.saveAstraData(data);
      toast('Pengaturan berhasil disimpan dan aktif di website.');
    });
    document.getElementById('st-backup').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'astra-nusa-backup-demo.json';
      document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
      toast('Cadangan JSON berhasil diunduh.');
    });
    document.getElementById('st-reset').addEventListener('click', () => {
      window.resetAstraData();
      toast('Seluruh data demo dikembalikan ke bawaan awal.');
      render();
    });
  }

  function renderTrash(data, root) {
    root.innerHTML = `<div class="admin-card">
      <p class="eyebrow">Pemulihan Konten</p>
      <h2 class="card-title mb-2">Sampah (${data.trash.length} item)</h2>
      ${!data.trash.length ? '<p class="text-sm text-muted">Sampah kosong. Item yang dihapus dari CMS akan muncul sementara di sini agar dapat dipulihkan.</p>' : `
      <div class="data-table-wrap"><table class="data-table">
        <thead><tr><th>Tanggal Hapus</th><th>Modul</th><th>Judul</th><th>Aksi</th></tr></thead>
        <tbody>${data.trash.map((tr, i) => `<tr>
          <td class="font-mono text-xs">${esc(tr.deletedAt)}</td>
          <td class="text-xs">${esc(tr.type)}</td>
          <td><strong>${esc(tr.item.title?.id || tr.item.name)}</strong></td>
          <td style="white-space:nowrap;">
            <button type="button" class="btn btn-primary btn-sm" data-restore="${i}">Pulihkan</button>
            <button type="button" class="btn btn-outline btn-sm" data-purge="${i}" style="color:var(--err);">Hapus Permanen</button>
          </td>
        </tr>`).join('')}</tbody>
      </table></div>`}
    </div>`;
    root.querySelectorAll('[data-restore]').forEach(b => b.addEventListener('click', () => {
      const [tr] = data.trash.splice(Number(b.dataset.restore), 1);
      if (data[tr.type]) data[tr.type].unshift(tr.item);
      logActivity(data, `Konten dipulihkan ke ${tr.type}`);
      window.saveAstraData(data);
      updateBadges(data);
      toast('Konten berhasil dipulihkan.');
      renderTrash(data, root);
    }));
    root.querySelectorAll('[data-purge]').forEach(b => b.addEventListener('click', () => {
      data.trash.splice(Number(b.dataset.purge), 1);
      window.saveAstraData(data);
      updateBadges(data);
      toast('Item dihapus permanen.');
      renderTrash(data, root);
    }));
  }

  function renderGuide(root) {
    const sections = [
      {
        num: '01',
        title: 'Dashboard Ringkasan',
        use: 'Melihat kesehatan operasional bisnis secara cepat dalam satu layar.',
        how: 'Pantau jumlah Prospek Baru, Proposal per Tahap, Lamaran Masuk, sisa kuota foto (maks. 30), grafik kunjungan 30 hari terakhir, dan Riwayat Aktivitas terbaru.'
      },
      {
        num: '02',
        title: 'CRM Prospek & Proposal',
        use: 'Mengelola seluruh inquiry kerja sama yang dikirim pengunjung dari halaman Kontak & Kerja Sama.',
        how: 'Gunakan kotak pencarian, filter status, atau filter tanggal. Pindahkan tahap prospek sesuai alur kerja: Proposal Masuk → Follow-up → Penawaran → Deal / Gagal. Tambahkan catatan internal dan tekan "Ekspor CSV" untuk laporan rapat.'
      },
      {
        num: '03',
        title: 'Pelamar Karier (CV Privat)',
        use: 'Meninjau kandidat yang melamar dari halaman Karier beserta nama file CV PDF.',
        how: 'Ubah status kandidat (Baru, Wawancara, Diterima, Tidak Lolos). Di server produksi Supabase, berkas CV PDF disimpan di bucket privat sehingga hanya bisa dibuka oleh admin.'
      },
      {
        num: '04',
        title: 'CMS Konten Website',
        use: 'Menambah, menyembunyikan sementara (Draft), menerbitkan, atau menghapus isi Layanan, Proyek, Tim, Klien, Sertifikasi, Artikel, dan Lowongan Kerja.',
        how: 'Pilih tab modul di bagian atas, klik "+ Tambah Item Baru" untuk mengisi judul Indonesia & Inggris. Gunakan tombol "Jadikan Draft" jika konten belum siap tayang, atau "Hapus" untuk memindahkannya ke Sampah.'
      },
      {
        num: '05',
        title: 'Media & Kompres WebP (Batas 30 Foto)',
        use: 'Mengunggah foto baru agar ringan dimuat di HP sekaligus memantau kuota maksimal 30 foto unik.',
        how: 'Pilih file JPG/PNG, isi Alt Text yang menjelaskan gambar (penting untuk SEO Google), lalu klik "Kompres & Simpan". Sistem otomatis mengubah foto ke format WebP ringan dan memperbarui penghitung kuota.'
      },
      {
        num: '06',
        title: 'Pengaturan, SEO & Cadangan Data',
        use: 'Mengubah nama perusahaan, nomor WhatsApp, email, pengumuman terjadwal, dan deskripsi SEO default seluruh website.',
        how: 'Setelah menyimpan, perubahan otomatis tampil pada header, footer, tombol WhatsApp, dan halaman publik. Klik "Unduh Cadangan JSON" secara berkala sebagai arsip cadangan.'
      },
      {
        num: '07',
        title: 'Sampah & Pemulihan Konten',
        use: 'Mengamankan konten yang tidak sengaja terhapus agar tidak langsung hilang.',
        how: 'Klik "Pulihkan" untuk mengembalikan konten ke modul asalnya, atau "Hapus Permanen" bila sudah benar-benar tidak diperlukan.'
      },
      {
        num: '08',
        title: 'Menyambungkan dari Mode DEMO ke Database Supabase Asli',
        use: 'Saat ini panel admin berjalan dalam mode DEMO lokal (data disimpan di browser Anda).',
        how: 'Untuk mengaktifkan login asli & database cloud lintas perangkat, jalankan database/schema.sql, policies.sql, dan seed.sql di Supabase, lalu ikuti panduan lengkap di file KONFIGURASI_DAN_INTEGRASI.txt.'
      }
    ];
    root.innerHTML = `
      <div class="admin-card mb-3" style="background:var(--navy);color:var(--navy-ink);">
        <p class="eyebrow" style="color:var(--accent);margin-bottom:0.35rem;">Buku Panduan Terintegrasi</p>
        <h2 class="section-title" style="color:var(--navy-ink);">Cara Menggunakan Panel Admin Astra Nusa</h2>
        <p class="text-sm mt-2" style="opacity:0.86;max-width:72ch;margin-bottom:0;">
          Dirancang agar mudah dipahami oleh tim non-teknis. Di bawah ini adalah penjelasan fungsi setiap menu, alur kerja harian, dan tips pengelolaan konten agar website selalu cepat dan ramah SEO.
        </p>
      </div>
      <div class="grid-12">
        ${sections.map(s => `
          <article class="col-span-6 lg-col-12 admin-card">
            <span class="font-mono text-xs text-accent">${s.num}</span>
            <h3 class="card-title mt-1" style="font-size:1.35rem;">${esc(s.title)}</h3>
            <p class="text-sm mt-2" style="margin-bottom:0.5rem;"><strong>Kegunaan:</strong> ${esc(s.use)}</p>
            <p class="text-sm text-secondary" style="margin:0;"><strong>Cara pakai:</strong> ${esc(s.how)}</p>
          </article>`).join('')}
      </div>`;
  }

  function render() {
    const data = window.loadAstraData();
    updateBadges(data);
    const root = document.getElementById('admin-view');
    if (activeTab === 'overview') renderOverview(data, root);
    else if (activeTab === 'leads') renderLeads(data, root);
    else if (activeTab === 'applicants') renderApplicants(data, root);
    else if (activeTab === 'cms') renderCms(data, root);
    else if (activeTab === 'media') renderMedia(data, root);
    else if (activeTab === 'settings') renderSettings(data, root);
    else if (activeTab === 'trash') renderTrash(data, root);
    else if (activeTab === 'guide') renderGuide(root);
  }

  render();
})();
