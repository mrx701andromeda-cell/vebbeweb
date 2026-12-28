/**
 * Mesin Panel Admin & CMS — Kaluna Hideaway (DEMO lokal via localStorage)
 * Untuk mode produksi dengan Supabase Auth & RLS, lihat KONFIGURASI_DAN_INTEGRASI.txt.
 */
(function () {
  const AUTH_KEY = 'kaluna_static_admin_session';

  // Login Page
  const loginForm = document.getElementById('admin-login-form');
  if (loginForm) {
    document.getElementById('fill-demo-btn')?.addEventListener('click', () => {
      document.getElementById('login-email').value = 'admin@kalunahideaway.com';
      document.getElementById('login-pass').value = 'kaluna2026';
    });
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim().toLowerCase();
      const pass = document.getElementById('login-pass').value;
      const err = document.getElementById('login-err');
      if (email === 'admin@kalunahideaway.com' && pass === 'kaluna2026') {
        localStorage.setItem(AUTH_KEY, JSON.stringify({ email, exp: Date.now() + 30 * 60 * 1000 }));
        window.location.href = 'dashboard.html';
      } else {
        err.textContent = 'Email atau sandi demo tidak cocok. Klik "Isi Otomatis Demo".';
      }
    });
    return;
  }

  // Dashboard Guard
  const dash = document.getElementById('admin-dashboard-root');
  if (!dash) return;
  try {
    const sess = JSON.parse(localStorage.getItem(AUTH_KEY) || 'null');
    if (!sess || sess.exp < Date.now()) {
      window.location.href = 'login.html';
      return;
    }
  } catch { window.location.href = 'login.html'; return; }

  let db = window.KalunaStore.load();
  const save = (action, detail) => {
    if (action) db.auditLogs.unshift({ ts: new Date().toISOString().slice(0, 16).replace('T', ' '), action, detail });
    window.KalunaStore.save(db);
  };

  document.getElementById('admin-logout-btn')?.addEventListener('click', () => {
    localStorage.removeItem(AUTH_KEY);
    window.location.href = 'login.html';
  });

  // Tab switcher
  function openTab(name) {
    document.querySelectorAll('[data-admin-panel]').forEach((p) => {
      p.classList.toggle('hidden', p.getAttribute('data-admin-panel') !== name);
    });
    document.querySelectorAll('[data-admin-tab]').forEach((b) => {
      const active = b.getAttribute('data-admin-tab') === name;
      b.style.background = active ? '#161E1A' : 'transparent';
      b.style.color = active ? '#FFFFFF' : 'var(--kh-text)';
    });
    renderAll();
  }
  document.querySelectorAll('[data-admin-tab]').forEach((b) => {
    b.addEventListener('click', () => openTab(b.getAttribute('data-admin-tab')));
  });

  function renderAll() {
    // KPIs
    const today = new Date().toISOString().slice(0, 10);
    const totalUnits = db.rooms.reduce((s, r) => s + r.inventory, 0);
    const occ = db.reservations.filter((r) => (r.status === 'confirmed' || r.status === 'checkin') && r.checkIn <= today && r.checkOut > today).length;
    document.getElementById('kpi-arrivals').textContent = db.reservations.filter((r) => r.checkIn === today && r.status !== 'cancelled').length;
    document.getElementById('kpi-departures').textContent = db.reservations.filter((r) => r.checkOut === today && r.status !== 'cancelled').length;
    document.getElementById('kpi-occupied').textContent = occ + ' / ' + totalUnits;
    document.getElementById('kpi-rate').textContent = Math.min(100, Math.round((occ / (totalUnits || 1)) * 100)) + '%';

    // Reservations table
    const resBody = document.getElementById('admin-res-body');
    if (resBody) {
      resBody.innerHTML = db.reservations.map((r) =>
        '<tr style="border-bottom:1px solid var(--kh-border)">'
        + '<td style="padding:10px" class="font-mono-data">' + r.code + (r.isNew ? ' <strong style="color:#8B5E22">BARU</strong>' : '') + '</td>'
        + '<td style="padding:10px">' + r.guestName + '<br><span style="color:var(--kh-muted);font-size:11px">' + r.phone + '</span></td>'
        + '<td style="padding:10px">' + r.roomName + '<br><span class="font-mono-data" style="font-size:11px;color:var(--kh-muted)">' + r.checkIn + ' → ' + r.checkOut + '</span></td>'
        + '<td style="padding:10px;text-align:right" class="font-mono-data">' + window.KalunaStore.formatIDR(r.total) + '</td>'
        + '<td style="padding:10px"><select data-status-id="' + r.id + '" class="kh-input" style="padding:4px 8px;font-size:12px">'
          + ['pending','confirmed','checkin','checkout','cancelled'].map((s) => '<option value="' + s + '"' + (r.status === s ? ' selected' : '') + '>' + s + '</option>').join('')
        + '</select></td>'
        + '<td style="padding:10px"><a target="_blank" style="color:#1F6E4A;font-size:12px" href="https://wa.me/' + r.phone.replace(/[^0-9]/g, '') + '">WhatsApp</a></td>'
        + '</tr>'
      ).join('');
      resBody.querySelectorAll('[data-status-id]').forEach((sel) => {
        sel.addEventListener('change', (e) => {
          const item = db.reservations.find((x) => x.id === sel.getAttribute('data-status-id'));
          if (item) { item.status = e.target.value; item.isNew = false; save('Ubah Status', item.code + ' → ' + item.status); renderAll(); }
        });
      });
    }

    // Blocked Dates
    const blkList = document.getElementById('admin-blk-list');
    if (blkList) {
      blkList.innerHTML = db.blockedDates.map((b) =>
        '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--kh-border);font-size:13px">'
        + '<div><strong>' + (b.roomId === 'all' ? 'Semua Kamar' : (db.rooms.find((r) => r.id === b.roomId)?.nameId || b.roomId)) + '</strong> · <span class="font-mono-data">' + b.startDate + ' s/d ' + b.endDate + '</span><br><span style="color:var(--kh-muted);font-size:12px">' + b.reason + '</span></div>'
        + '<button data-unblock="' + b.id + '" style="color:#9E2F2F;background:none;border:none;cursor:pointer;font-size:12px">Buka Blokir</button></div>'
      ).join('');
      blkList.querySelectorAll('[data-unblock]').forEach((btn) => {
        btn.addEventListener('click', () => {
          db.blockedDates = db.blockedDates.filter((x) => x.id !== btn.getAttribute('data-unblock'));
          save('Buka Blokir', 'Rentang blokir dihapus.');
          renderAll();
        });
      });
    }

    // Rooms list
    const roomsGrid = document.getElementById('admin-rooms-grid');
    if (roomsGrid) {
      roomsGrid.innerHTML = db.rooms.map((r) =>
        '<div class="kh-surface" style="border-radius:10px;padding:16px;font-size:13px">'
        + '<strong style="font-family:var(--kh-font-display);font-size:20px">' + r.nameId + '</strong>'
        + '<div style="margin:6px 0;color:var(--kh-muted)">' + r.inventory + ' unit · ' + r.sizeSqm + ' m²</div>'
        + '<label style="display:block;font-size:11px;margin-top:8px">Tarif Normal (IDR)<input data-rate="' + r.id + ':priceNormal" type="number" class="kh-input font-mono-data" value="' + r.priceNormal + '"></label>'
        + '<label style="display:block;font-size:11px;margin-top:6px">Akhir Pekan (IDR)<input data-rate="' + r.id + ':priceWeekend" type="number" class="kh-input font-mono-data" value="' + r.priceWeekend + '"></label>'
        + '<label style="display:block;font-size:11px;margin-top:6px">Musim Ramai (IDR)<input data-rate="' + r.id + ':pricePeak" type="number" class="kh-input font-mono-data" value="' + r.pricePeak + '"></label>'
        + '</div>'
      ).join('');
      roomsGrid.querySelectorAll('[data-rate]').forEach((inp) => {
        inp.addEventListener('change', () => {
          const [id, field] = inp.getAttribute('data-rate').split(':');
          const room = db.rooms.find((x) => x.id === id);
          if (room) { room[field] = Number(inp.value); save('Ubah Tarif', room.nameId + ' (' + field + ')'); }
        });
      });
    }

    // Gallery Counter
    const galEl = document.getElementById('admin-gallery-list');
    if (galEl) {
      document.getElementById('admin-photo-count').textContent = db.media.length + ' / 30 foto unik';
      galEl.innerHTML = db.media.map((m) =>
        '<div class="kh-surface" style="border-radius:10px;overflow:hidden;font-size:12px">'
        + '<img src="../assets/images/' + m.file + '" alt="' + m.altId + '" style="width:100%;aspect-ratio:4/3;object-fit:cover;display:block">'
        + '<div style="padding:10px"><strong>' + m.code + '</strong> · ' + m.titleId + '<div style="color:var(--kh-muted);font-size:11px;margin-top:4px">' + m.altId + '</div></div></div>'
      ).join('');
    }

    // SEO Editor for ALL 15 pages
    const seoEl = document.getElementById('admin-seo-list');
    if (seoEl) {
      seoEl.innerHTML = db.seoPages.map((p, idx) =>
        '<div class="kh-surface" style="border-radius:10px;padding:16px;font-size:12px">'
        + '<div style="display:flex;justify-content:space-between;margin-bottom:8px"><strong>' + p.label + '</strong><span class="font-mono-data" style="color:var(--kh-muted)">' + p.file + ' · Schema: ' + p.schema + '</span></div>'
        + '<label style="display:block;margin-bottom:6px">Meta Title (' + p.title.length + '/60)<input data-seo="' + idx + ':title" class="kh-input" value="' + p.title.replace(/"/g, '&quot;') + '"></label>'
        + '<label style="display:block">Meta Description (' + p.desc.length + '/160)<textarea data-seo="' + idx + ':desc" class="kh-input" rows="2">' + p.desc + '</textarea></label>'
        + '</div>'
      ).join('');
      seoEl.querySelectorAll('[data-seo]').forEach((el) => {
        el.addEventListener('change', () => {
          const [i, k] = el.getAttribute('data-seo').split(':');
          db.seoPages[Number(i)][k] = el.value;
          save('Edit SEO', db.seoPages[Number(i)].file);
        });
      });
    }

    // Audit Logs
    const logEl = document.getElementById('admin-audit-list');
    if (logEl) {
      logEl.innerHTML = db.auditLogs.map((l) =>
        '<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--kh-border);font-size:12px"><span><strong>' + l.action + '</strong> · ' + l.detail + '</span><span class="font-mono-data" style="color:var(--kh-muted)">' + l.ts + '</span></div>'
      ).join('');
    }
  }

  // Export CSV
  document.getElementById('btn-export-csv')?.addEventListener('click', () => {
    const rows = [['Kode','Nama','HP','Kamar','Check-in','Check-out','Estimasi','Status'], ...db.reservations.map((r) => [r.code, r.guestName, r.phone, r.roomName, r.checkIn, r.checkOut, r.total, r.status])];
    const csv = rows.map((r) => r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\n');
    window.KalunaStore.download('reservasi-kaluna.csv', csv, 'text/csv');
  });

  // Add Block Date
  document.getElementById('btn-add-block')?.addEventListener('click', () => {
    const roomId = document.getElementById('blk-room').value;
    const startDate = document.getElementById('blk-start').value;
    const endDate = document.getElementById('blk-end').value;
    const reason = document.getElementById('blk-reason').value.trim() || 'Blokir admin';
    if (!startDate || !endDate) return;
    db.blockedDates.unshift({ id: 'blk-' + Date.now(), roomId, startDate, endDate, reason });
    save('Blokir Tanggal', startDate + ' s/d ' + endDate);
    renderAll();
  });

  // Download Sitemap XML & JSON Backup
  document.getElementById('btn-dl-sitemap')?.addEventListener('click', () => {
    const dom = db.settings.domain.replace(/\/$/, '');
    const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
      + db.seoPages.map((p) => '  <url><loc>' + dom + '/' + (p.file === 'index.html' ? '' : p.file) + '</loc></url>').join('\n')
      + '\n</urlset>';
    window.KalunaStore.download('sitemap.xml', xml, 'application/xml');
  });
  document.getElementById('btn-dl-backup')?.addEventListener('click', () => {
    window.KalunaStore.download('backup-kaluna-hideaway.json', JSON.stringify(db, null, 2), 'application/json');
  });
  document.getElementById('btn-reset-demo')?.addEventListener('click', () => {
    db = window.KalunaStore.reset();
    renderAll();
  });

  openTab('overview');
})();
