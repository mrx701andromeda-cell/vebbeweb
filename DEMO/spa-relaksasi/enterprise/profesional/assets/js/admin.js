/**
 * Sela Wellness — Admin CMS Demo Controller (localStorage)
 * Modules: Ringkasan, Booking & Jadwal Terapis, Treatment & Harga,
 *          Kalender Booking, Voucher & Promo, Media & Kompres WebP,
 *          Pengaturan/SEO/Backup, Panduan Penggunaan.
 */
(function () {
  var cfg = window.SELA_CONFIG || {};
  var SESSION_KEY = cfg.SESSION_KEY || 'sela_wellness_admin_session_v1';
  var SESSION_MS = (cfg.SESSION_MINUTES || 30) * 60 * 1000;
  var DEMO_EMAIL = 'admin@contoh-selawellness.id';
  var DEMO_PASS = 'SelaDemo2026!';

  function fmt(n) {
    return window.SelaWellnessCalc ? window.SelaWellnessCalc.formatIDR(n) : 'Rp ' + n;
  }
  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function toast(msg) {
    if (window.SelaUI && window.SelaUI.toast) window.SelaUI.toast(msg);
  }
  function createSession(email) {
    var payload = { email: email, exp: Date.now() + SESSION_MS, mode: 'DEMO' };
    localStorage.setItem(SESSION_KEY, JSON.stringify(payload));
  }
  function getSession() {
    try {
      var s = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
      if (!s || Date.now() > s.exp) { localStorage.removeItem(SESSION_KEY); return null; }
      return s;
    } catch (e) { return null; }
  }

  // ---------- LOGIN PAGE ----------
  if (document.body.getAttribute('data-admin-page') === 'login') {
    var form = document.getElementById('admin-login-form');
    var quickBtn = document.getElementById('quick-demo');
    var errBox = document.getElementById('login-error');

    if (quickBtn) {
      quickBtn.addEventListener('click', function () {
        createSession(DEMO_EMAIL);
        window.location.href = 'dashboard.html';
      });
    }
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var em = document.getElementById('login-email').value.trim().toLowerCase();
        var pw = document.getElementById('login-password').value;
        if (em === DEMO_EMAIL && pw === DEMO_PASS) {
          createSession(em);
          window.location.href = 'dashboard.html';
        } else {
          errBox.innerHTML = '<div class="notice danger">Kredensial demo tidak sesuai. Gunakan tombol <strong>Masuk Langsung (Demo)</strong> atau ' + DEMO_EMAIL + ' / ' + DEMO_PASS + '.</div>';
        }
      });
    }
    return;
  }

  // ---------- DASHBOARD PAGE ----------
  if (document.body.getAttribute('data-admin-page') !== 'dashboard') return;
  var session = getSession();
  if (!session) {
    window.location.href = 'login.html';
    return;
  }

  var store = window.SelaData.load();
  var selectedDate = '2026-12-26';

  function save(logText) {
    if (logText) {
      store.activityLog.unshift({ time: new Date().toTimeString().slice(0, 5), text: logText });
      store.activityLog = store.activityLog.slice(0, 20);
    }
    window.SelaData.save(store);
    renderAll();
  }

  // Countdown timer
  var timerEl = document.getElementById('session-timer');
  function updateTimer() {
    var s = getSession();
    if (!s) { window.location.href = 'login.html'; return; }
    var left = Math.max(0, Math.floor((s.exp - Date.now()) / 1000));
    var m = String(Math.floor(left / 60)).padStart(2, '0');
    var sec = String(left % 60).padStart(2, '0');
    if (timerEl) timerEl.textContent = m + ':' + sec;
  }
  updateTimer();
  setInterval(updateTimer, 1000);

  // Logout
  document.getElementById('admin-logout').addEventListener('click', function () {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = 'login.html';
  });

  // Panel tabs
  document.querySelectorAll('[data-panel-target]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-panel-target');
      document.querySelectorAll('[data-panel-target]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      document.querySelectorAll('.admin-panel').forEach(function (p) { p.classList.toggle('is-active', p.id === target); });
    });
  });

  function renderOverview() {
    var activeBookings = store.bookings.filter(function (b) { return b.date === selectedDate && b.status !== 'Batal'; });
    var activeVouchers = store.vouchers.filter(function (v) { return v.active !== false; }).length;
    var best = store.treatments.slice().sort(function (a, b) { return (b.popularScore || 0) - (a.popularScore || 0); })[0];

    document.getElementById('kpi-schedule').textContent = activeBookings.length + ' Sesi';
    document.getElementById('kpi-best').textContent = best ? best.code : '-';
    document.getElementById('kpi-best-sub').textContent = best ? best.name : '';
    document.getElementById('kpi-vouchers').textContent = activeVouchers + ' Aktif';
    document.getElementById('kpi-photos').textContent = '7 / ' + (cfg.MAX_PHOTOS || 30);

    // 30-day SVG mini bar chart
    var chart = document.getElementById('overview-chart');
    if (chart) {
      var vals = [4, 6, 5, 8, 7, 10, 9, 6, 7, 11, 8, 12, 9, 7, 10];
      var bars = vals.map(function (v, i) {
        var h = v * 9;
        var x = i * 32 + 10;
        return '<rect x="' + x + '" y="' + (120 - h) + '" width="18" height="' + h + '" rx="2" fill="' + (i >= 12 ? '#C9A46B' : '#587262') + '" opacity="0.9"/>';
      }).join('');
      chart.innerHTML = '<svg viewBox="0 0 492 132" style="width:100%;height:132px">' + bars + '<line x1="0" y1="121" x2="492" y2="121" stroke="rgba(240,236,228,0.16)"/></svg>';
    }

    // Workflow counters
    var stages = ['Booking', 'Konfirmasi', 'Treatment', 'Selesai'];
    document.getElementById('workflow-summary').innerHTML = stages.map(function (st) {
      var cnt = store.bookings.filter(function (b) { return b.status === st; }).length;
      return '<div style="padding:14px;background:#121512;border:1px solid rgba(240,236,228,0.08)">' +
        '<div class="kpi-label">' + st + '</div>' +
        '<div class="serif" style="font-size:1.9rem;color:#E5C896">' + cnt + '</div></div>';
    }).join('');

    // Activity Log
    document.getElementById('activity-log').innerHTML = store.activityLog.slice(0, 6).map(function (l) {
      return '<div style="display:flex;gap:14px;padding:9px 0;border-bottom:1px solid rgba(240,236,228,0.07);font-size:0.84rem">' +
        '<span class="mono" style="color:#C9A46B">' + esc(l.time) + '</span><span>' + esc(l.text) + '</span></div>';
    }).join('');
  }

  function renderBookings() {
    var q = (document.getElementById('adm-bk-search').value || '').toLowerCase();
    var st = document.getElementById('adm-bk-filter').value;
    var rows = store.bookings.filter(function (b) {
      if (st !== 'all' && b.status !== st) return false;
      var tr = store.treatments.find(function (t) { return t.id === b.treatmentId; });
      return !q || (b.code + ' ' + b.guestName + ' ' + (tr ? tr.name : '')).toLowerCase().indexOf(q) !== -1;
    });
    var tbody = document.getElementById('adm-bk-body');
    tbody.innerHTML = rows.map(function (b) {
      var tr = store.treatments.find(function (t) { return t.id === b.treatmentId; });
      var th = store.therapists.find(function (t) { return t.id === b.therapistId; });
      return '<tr>' +
        '<td class="mono">' + esc(b.code) + '</td>' +
        '<td><strong>' + esc(b.guestName) + '</strong><br><span class="tiny muted">' + esc(b.phone) + '</span></td>' +
        '<td>' + esc(tr ? tr.name : b.treatmentId) + '<br><span class="tiny muted">' + esc(th ? th.name : b.therapistId) + '</span></td>' +
        '<td class="mono tiny">' + esc(b.date) + '<br>' + esc(b.time) + ' (' + b.duration + 'm)</td>' +
        '<td class="mono">' + fmt(b.total) + '</td>' +
        '<td><select class="select" style="padding:6px 8px;font-size:0.78rem" data-bk-status="' + esc(b.code) + '">' +
          ['Booking', 'Konfirmasi', 'Treatment', 'Selesai', 'Batal'].map(function (opt) {
            return '<option value="' + opt + '"' + (b.status === opt ? ' selected' : '') + '>' + opt + '</option>';
          }).join('') +
        '</select></td>' +
      '</tr>';
    }).join('');
    tbody.querySelectorAll('[data-bk-status]').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var code = sel.getAttribute('data-bk-status');
        var item = store.bookings.find(function (x) { return x.code === code; });
        if (item) {
          item.status = sel.value;
          save('Status reservasi ' + code + ' diubah menjadi ' + sel.value + '.');
          toast('Status ' + code + ' diperbarui.');
        }
      });
    });
  }

  function renderCalendar() {
    var dateInp = document.getElementById('cal-date');
    if (dateInp && dateInp.value) selectedDate = dateInp.value;
    var grid = document.getElementById('cal-grid');
    grid.innerHTML = store.therapists.map(function (th) {
      var list = store.bookings.filter(function (b) {
        return b.therapistId === th.id && b.date === selectedDate && b.status !== 'Batal';
      });
      var slotsHtml = list.length
        ? list.map(function (b) {
            var tr = store.treatments.find(function (t) { return t.id === b.treatmentId; });
            return '<div class="cal-slot busy"><strong class="mono">' + esc(b.time) + '</strong> · ' + b.duration + ' mnt<br>' + esc(b.guestName) + ' — ' + esc(tr ? tr.code : '') + '</div>';
          }).join('')
        : '<div class="cal-slot">Tersedia sepanjang shift (' + esc(th.shift) + ')</div>';
      return '<div class="cal-col"><strong>' + esc(th.name) + '</strong><p class="tiny muted" style="margin:2px 0 6px">' + esc(th.location) + ' · ' + esc(th.shift) + '</p>' + slotsHtml + '</div>';
    }).join('');
  }

  function renderTreatments() {
    var tbody = document.getElementById('adm-tr-body');
    tbody.innerHTML = store.treatments.map(function (t) {
      return '<tr>' +
        '<td class="mono">' + esc(t.code) + '</td>' +
        '<td><strong>' + esc(t.name) + '</strong><br><span class="tiny muted">' + esc(t.categoryLabel) + '</span></td>' +
        '<td class="mono">' + t.duration + ' mnt</td>' +
        '<td class="mono">' + fmt(t.price) + '</td>' +
        '<td><button class="btn btn-outline-light btn-sm" type="button" data-tr-del="' + esc(t.id) + '">Hapus</button></td>' +
      '</tr>';
    }).join('');
    tbody.querySelectorAll('[data-tr-del]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-tr-del');
        var idx = store.treatments.findIndex(function (x) { return x.id === id; });
        if (idx !== -1) {
          var removed = store.treatments.splice(idx, 1)[0];
          store.trash.unshift(removed);
          save('Treatment ' + removed.name + ' dipindahkan ke Sampah.');
          toast('Treatment dipindahkan ke Sampah.');
        }
      });
    });

    var trashEl = document.getElementById('adm-trash-list');
    trashEl.innerHTML = store.trash.length
      ? store.trash.map(function (t) {
          return '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid rgba(240,236,228,0.08)">' +
            '<span>' + esc(t.name) + ' (' + fmt(t.price) + ')</span>' +
            '<button class="btn btn-bronze btn-sm" type="button" data-tr-restore="' + esc(t.id) + '">Pulihkan</button></div>';
        }).join('')
      : '<p class="tiny muted" style="margin:0">Kotak sampah kosong.</p>';
    trashEl.querySelectorAll('[data-tr-restore]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-tr-restore');
        var idx = store.trash.findIndex(function (x) { return x.id === id; });
        if (idx !== -1) {
          var item = store.trash.splice(idx, 1)[0];
          store.treatments.push(item);
          save('Treatment ' + item.name + ' dipulihkan dari Sampah.');
          toast('Treatment berhasil dipulihkan.');
        }
      });
    });
  }

  function renderVouchers() {
    var tbody = document.getElementById('adm-vc-body');
    tbody.innerHTML = store.vouchers.map(function (v) {
      return '<tr>' +
        '<td class="mono" style="color:#DFC08E">' + esc(v.code) + '</td>' +
        '<td>' + esc(v.title) + '</td>' +
        '<td class="mono">' + (v.type === 'percent' ? v.value + '%' : fmt(v.value)) + '</td>' +
        '<td class="mono">' + v.used + ' / ' + v.quota + '</td>' +
        '<td><button class="btn btn-outline-light btn-sm" type="button" data-vc-toggle="' + esc(v.code) + '">' + (v.active ? 'Aktif' : 'Nonaktif') + '</button></td>' +
      '</tr>';
    }).join('');
    tbody.querySelectorAll('[data-vc-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var code = btn.getAttribute('data-vc-toggle');
        var v = store.vouchers.find(function (x) { return x.code === code; });
        if (v) {
          v.active = !v.active;
          save('Status voucher ' + code + ' diubah menjadi ' + (v.active ? 'Aktif' : 'Nonaktif') + '.');
        }
      });
    });
  }

  function renderSettings() {
    document.getElementById('set-ann-id').value = store.settings.announcementId || '';
    document.getElementById('set-wa').value = store.settings.waMain || '';
    document.getElementById('set-seo-title').value = store.settings.seoTitle || '';
    document.getElementById('set-seo-desc').value = store.settings.seoDescription || '';
  }

  function renderAll() {
    renderOverview();
    renderBookings();
    renderCalendar();
    renderTreatments();
    renderVouchers();
    renderSettings();
  }

  // Event wiring
  document.getElementById('adm-bk-search').addEventListener('input', renderBookings);
  document.getElementById('adm-bk-filter').addEventListener('change', renderBookings);
  document.getElementById('cal-date').addEventListener('change', renderCalendar);

  document.getElementById('export-csv-btn').addEventListener('click', function () {
    var header = 'Kode,Tamu,Telepon,Treatment,Terapis,Tanggal,Jam,Durasi,Total,Status\n';
    var lines = store.bookings.map(function (b) {
      return [b.code, '"' + b.guestName + '"', b.phone, b.treatmentId, b.therapistId, b.date, b.time, b.duration, b.total, b.status].join(',');
    }).join('\n');
    var blob = new Blob([header + lines], { type: 'text/csv;charset=utf-8;' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'sela-wellness-reservasi.csv';
    a.click();
    toast('File CSV reservasi diekspor.');
  });

  document.getElementById('add-treatment-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('tr-new-name').value.trim();
    var dur = parseInt(document.getElementById('tr-new-dur').value, 10) || 60;
    var price = parseInt(document.getElementById('tr-new-price').value, 10) || 500000;
    var cat = document.getElementById('tr-new-cat').value;
    if (!name) return;
    var id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    store.treatments.push({
      id: id,
      code: 'TR-0' + (store.treatments.length + 1),
      name: name,
      nameEn: name,
      category: cat,
      categoryLabel: cat === 'facial' ? 'Perawatan Wajah' : (cat === 'herbal' ? 'Ritual Herbal' : 'Pijat & Tubuh'),
      duration: dur,
      price: price,
      image: '03-ritual-pijat-herbal.webp',
      goal: 'tension',
      intensity: 'medium',
      shortId: 'Perawatan tambahan yang dibuat melalui panel admin Sela Wellness.',
      areas: 'Tubuh menyeluruh',
      steps: ['Konsultasi singkat', 'Sesi inti treatment', 'Teh herbal penutup'],
      featured: false,
      popularScore: 75,
      active: true
    });
    e.target.reset();
    save('Treatment baru "' + name + '" ditambahkan.');
    toast('Treatment baru disimpan.');
  });

  document.getElementById('add-voucher-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var code = document.getElementById('vc-new-code').value.trim().toUpperCase();
    var title = document.getElementById('vc-new-title').value.trim();
    var val = parseInt(document.getElementById('vc-new-val').value, 10) || 10;
    if (!code || !title) return;
    store.vouchers.push({ code: code, title: title, type: val > 100 ? 'fixed' : 'percent', value: val, minSpend: 400000, quota: 20, used: 0, validUntil: '2026-12-31', active: true });
    e.target.reset();
    save('Voucher baru ' + code + ' ditambahkan.');
    toast('Voucher ' + code + ' aktif.');
  });

  // WebP Canvas Compressor
  var webpInput = document.getElementById('webp-upload');
  if (webpInput) {
    webpInput.addEventListener('change', function () {
      var file = webpInput.files && webpInput.files[0];
      if (!file) return;
      var out = document.getElementById('webp-output');
      var img = new Image();
      var reader = new FileReader();
      reader.onload = function (ev) {
        img.onload = function () {
          var maxW = 1200;
          var scale = img.width > maxW ? maxW / img.width : 1;
          var cw = Math.round(img.width * scale);
          var ch = Math.round(img.height * scale);
          var canvas = document.createElement('canvas');
          canvas.width = cw; canvas.height = ch;
          canvas.getContext('2d').drawImage(img, 0, 0, cw, ch);
          canvas.toBlob(function (blob) {
            if (!blob) return;
            var url = URL.createObjectURL(blob);
            out.innerHTML = '<div class="notice ok">Berhasil dikompres: ' + Math.round(file.size / 1024) + ' KB → <strong>' + Math.round(blob.size / 1024) + ' KB</strong> (WebP ' + cw + '×' + ch + '). <a class="btn-link" href="' + url + '" download="' + file.name.replace(/\.[^.]+$/, '') + '.webp" style="margin-left:8px">Unduh WebP</a></div>';
          }, 'image/webp', 0.8);
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  document.getElementById('settings-form').addEventListener('submit', function (e) {
    e.preventDefault();
    store.settings.announcementId = document.getElementById('set-ann-id').value.trim();
    store.settings.waMain = document.getElementById('set-wa').value.trim();
    store.settings.seoTitle = document.getElementById('set-seo-title').value.trim();
    store.settings.seoDescription = document.getElementById('set-seo-desc').value.trim();
    save('Pengaturan SEO dan pengumuman diperbarui.');
    toast('Pengaturan berhasil disimpan.');
  });

  document.getElementById('backup-json-btn').addEventListener('click', function () {
    var blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'sela-wellness-backup.json';
    a.click();
    toast('Backup JSON berhasil dibuat.');
  });

  document.getElementById('reset-demo-btn').addEventListener('click', function () {
    store = window.SelaData.reset();
    renderAll();
    toast('Data demo dikembalikan ke bawaan awal.');
  });

  renderAll();
})();
