/* =====================================================================
   PONDOK AKSARA — Public Frontend Engine (Pure Vanilla JavaScript)
   Features: Interactive Floor Plan Glow, Filter/Compare/Fav, Booking &
   Survey Anti-Conflict, ID/EN, Light/Dark, Search Modal, WA Float.
   ===================================================================== */
(function () {
  const DB_KEY = 'pondok_aksara_db_v1';
  const THEME_KEY = 'pondok_aksara_theme';
  const LANG_KEY = 'pondok_aksara_lang';
  const FAV_KEY = 'pondok_aksara_favs';
  const CMP_KEY = 'pondok_aksara_compare';

  const isSubPage = location.pathname.includes('/pages/') || location.pathname.includes('/admin/');
  const BASE = isSubPage ? '../' : '';

  function clone(v) { return JSON.parse(JSON.stringify(v)); }

  function loadDB() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.rooms && parsed.roomTypes && parsed.settings) return parsed;
      }
    } catch (_) {}
    const fresh = clone(window.PA_DEFAULT_DB || {});
    try { localStorage.setItem(DB_KEY, JSON.stringify(fresh)); } catch (_) {}
    return fresh;
  }
  function saveDB(db) {
    try { localStorage.setItem(DB_KEY, JSON.stringify(db)); } catch (_) {}
  }

  function getLang() { return localStorage.getItem(LANG_KEY) || 'id'; }
  function setLang(l) { localStorage.setItem(LANG_KEY, l); applyTranslations(l); renderDynamicPage(); }

  function getTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) return saved;
    return 'light';
  }
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem(THEME_KEY, t);
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.setAttribute('aria-label', t === 'dark' ? 'Mode terang' : 'Mode gelap');
      btn.textContent = t === 'dark' ? '☀' : '☾';
    });
  }

  function formatRp(n) { return 'Rp' + Number(n || 0).toLocaleString('id-ID'); }
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function assetPath(p) {
    if (!p) return '';
    if (/^(https?:|data:|\/)/.test(p)) return p;
    return BASE + p;
  }
  function waUrl(number, message) {
    const clean = String(number || '6281234567890').replace(/[^0-9]/g, '');
    return 'https://wa.me/' + clean + '?text=' + encodeURIComponent(message);
  }
  function toast(msg, type = 'ok') {
    let wrap = document.querySelector('.toast-wrap');
    if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.appendChild(wrap); }
    const el = document.createElement('div');
    el.className = 'toast ' + (type === 'err' ? 'toast-err' : '');
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 250); }, 3200);
  }

  function statusText(s, lang) {
    if (lang === 'en') return s === 'vacant' ? 'Available' : s === 'booked' ? 'Booked' : s === 'maintenance' ? 'Service' : 'Occupied';
    return s === 'vacant' ? 'Kosong' : s === 'booked' ? 'Terpesan' : s === 'maintenance' ? 'Perawatan' : 'Terisi';
  }
  function statusColorVar(s) {
    return s === 'vacant' ? 'var(--status-vacant)' : s === 'booked' ? 'var(--status-booked)' : s === 'maintenance' ? 'var(--status-maint)' : 'var(--status-occupied)';
  }
  function hasSurveyConflict(db, roomCode, date, slot) {
    if (!roomCode || !date || !slot) return false;
    return (db.bookings || []).some(b =>
      b.roomCode === roomCode &&
      b.requestType === 'survey' &&
      b.surveyDate === date &&
      b.surveySlot === slot &&
      ['pending', 'confirmed'].includes(b.status)
    );
  }

  function getFavs() { try { return JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); } catch (_) { return []; } }
  function toggleFav(id) {
    const list = getFavs();
    const idx = list.indexOf(id);
    if (idx >= 0) { list.splice(idx, 1); toast(getLang() === 'en' ? 'Removed from saved' : 'Dihapus dari favorit'); }
    else { list.push(id); toast(getLang() === 'en' ? 'Saved to favorites' : 'Disimpan ke favorit'); }
    localStorage.setItem(FAV_KEY, JSON.stringify(list));
    document.querySelectorAll('[data-fav="' + id + '"]').forEach(b => b.classList.toggle('is-active', list.includes(id)));
  }

  function getCompare() { try { return JSON.parse(localStorage.getItem(CMP_KEY) || '[]'); } catch (_) { return []; } }
  function toggleCompare(id) {
    const list = getCompare();
    const idx = list.indexOf(id);
    if (idx >= 0) list.splice(idx, 1);
    else if (list.length >= 3) { toast(getLang() === 'en' ? 'Maximum 3 room types to compare' : 'Maksimal 3 tipe kamar untuk dibandingkan', 'err'); return; }
    else list.push(id);
    localStorage.setItem(CMP_KEY, JSON.stringify(list));
    updateCompareTray();
    document.querySelectorAll('[data-cmp="' + id + '"]').forEach(b => b.classList.toggle('is-active', list.includes(id)));
  }

  window.PondokApp = { loadDB, saveDB, formatRp, esc, assetPath, toast, waUrl, statusText, hasSurveyConflict, getLang };

  function applyTranslations(lang) {
    document.documentElement.setAttribute('lang', lang);
    document.querySelectorAll('[data-lang-toggle]').forEach(btn => {
      btn.textContent = lang === 'id' ? 'EN' : 'ID';
      btn.setAttribute('aria-label', lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia');
    });
    document.querySelectorAll('[data-id]').forEach(el => {
      const txt = lang === 'en' ? (el.getAttribute('data-en') || el.getAttribute('data-id')) : el.getAttribute('data-id');
      if (txt !== null) el.textContent = txt;
    });
    const db = loadDB();
    const ann = document.getElementById('pa-announcement');
    if (ann) ann.textContent = lang === 'en' ? db.settings.announcementEn : db.settings.announcementId;
    const hHead = document.getElementById('pa-hero-headline');
    if (hHead) hHead.textContent = lang === 'en' ? db.settings.heroHeadlineEn : db.settings.heroHeadlineId;
    const hSub = document.getElementById('pa-hero-sub');
    if (hSub) hSub.textContent = lang === 'en' ? db.settings.heroSubEn : db.settings.heroSubId;
    document.querySelectorAll('[data-wa-link]').forEach(a => {
      const msg = a.getAttribute('data-wa-msg') || (lang === 'en' ? 'Hello Pondok Aksara, I would like to ask about room availability.' : 'Halo Pondok Aksara, saya ingin bertanya ketersediaan kamar kos.');
      a.setAttribute('href', waUrl(db.settings.whatsapp, msg));
    });
    document.querySelectorAll('[data-site-phone]').forEach(el => el.textContent = db.settings.phoneDisplay);
    document.querySelectorAll('[data-site-email]').forEach(el => el.textContent = db.settings.email);
    document.querySelectorAll('[data-site-address]').forEach(el => el.textContent = lang === 'en' ? db.settings.addressEn : db.settings.addressId);
    document.querySelectorAll('[data-site-hours]').forEach(el => el.textContent = lang === 'en' ? db.settings.operatingHoursEn : db.settings.operatingHoursId);
  }

  function observeReveals() {
    const els = document.querySelectorAll('.reveal-item');
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('visible')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    els.forEach(e => io.observe(e));
  }

  function initChrome() {
    // Cari, bahasa, dan tema di dalam menu (disembunyikan dari header di layar HP)
    const head = document.querySelector('#mobile-drawer .mobile-drawer-panel > div');
    if (head) head.insertAdjacentHTML('afterend', '<div class="drawer-tools"><button type="button" class="icon-btn" data-open-search data-close-drawer aria-label="Cari">⌕</button><button type="button" class="icon-btn" data-lang-toggle></button><button type="button" class="icon-btn" data-theme-toggle></button></div>');
    applyTheme(getTheme());
    // Active nav marker
    const curFile = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(a => {
      const hrefFile = (a.getAttribute('href') || '').split('/').pop();
      if (hrefFile && hrefFile === curFile) a.classList.add('is-active');
    });

    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.addEventListener('click', () => applyTheme(getTheme() === 'dark' ? 'light' : 'dark'));
    });
    document.querySelectorAll('[data-lang-toggle]').forEach(btn => {
      btn.addEventListener('click', () => setLang(getLang() === 'id' ? 'en' : 'id'));
    });
    document.querySelectorAll('.nav-dropdown > button').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const menu = btn.nextElementSibling;
        const wasOpen = menu.classList.contains('is-open');
        document.querySelectorAll('.dropdown-menu.is-open').forEach(m => m.classList.remove('is-open'));
        if (!wasOpen) menu.classList.add('is-open');
      });
    });
    document.addEventListener('click', () => document.querySelectorAll('.dropdown-menu.is-open').forEach(m => m.classList.remove('is-open')));

    const drawer = document.getElementById('mobile-drawer');
    document.querySelectorAll('[data-open-drawer]').forEach(b => b.addEventListener('click', () => drawer && drawer.classList.add('is-open')));
    document.querySelectorAll('[data-close-drawer]').forEach(b => b.addEventListener('click', () => drawer && drawer.classList.remove('is-open')));

    const sModal = document.getElementById('search-modal');
    const sInput = document.getElementById('search-modal-input');
    const sRes = document.getElementById('search-modal-results');
    function renderSearch(q) {
      if (!sRes) return;
      const db = loadDB();
      const term = q.trim().toLowerCase();
      const types = db.roomTypes.filter(t => t.published && (!term || (t.name + ' ' + t.facilities.join(' ')).toLowerCase().includes(term)));
      const pgs = db.seoPages.filter(p => !term || (p.label + ' ' + p.title + ' ' + p.keywords).toLowerCase().includes(term)).slice(0, 6);
      let html = '';
      if (types.length) {
        html += '<div class="eyebrow" style="margin:6px 0">Tipe Kamar</div>';
        html += types.slice(0, 5).map(t => `<a class="list-row" href="${BASE}pages/detail-kamar.html?slug=${encodeURIComponent(t.slug)}"><div><strong>${esc(t.name)}</strong><div class="text-xs text-muted">${t.sizeSqm} m² · ${esc(t.bathroom)}</div></div><span class="mono" style="color:var(--accent);font-weight:700">${formatRp(t.monthlyRate)}/bln</span></a>`).join('');
      }
      if (pgs.length) {
        html += '<div class="eyebrow" style="margin:14px 0 6px">Halaman</div>';
        html += pgs.map(p => `<a class="list-row" href="${BASE}${p.path}"><strong>${esc(p.label)}</strong><span class="text-xs text-muted">→</span></a>`).join('');
      }
      sRes.innerHTML = html || '<p class="text-sm text-muted">Tidak ada hasil yang cocok.</p>';
    }
    document.querySelectorAll('[data-open-search]').forEach(b => b.addEventListener('click', () => { if (!sModal) return; sModal.classList.add('is-open'); if (sInput) { sInput.value = ''; sInput.focus(); renderSearch(''); } }));
    document.querySelectorAll('[data-close-search]').forEach(b => b.addEventListener('click', () => sModal && sModal.classList.remove('is-open')));
    if (sInput) sInput.addEventListener('input', () => renderSearch(sInput.value));

    const waPanel = document.getElementById('wa-panel');
    document.querySelectorAll('[data-wa-toggle]').forEach(b => b.addEventListener('click', () => waPanel && waPanel.classList.toggle('is-open')));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        sModal && sModal.classList.remove('is-open');
        drawer && drawer.classList.remove('is-open');
        waPanel && waPanel.classList.remove('is-open');
        document.getElementById('compare-modal')?.classList.remove('is-open');
        document.getElementById('lightbox-modal')?.classList.remove('is-open');
      }
    });
    updateCompareTray();
  }

  function updateCompareTray() {
    let tray = document.getElementById('compare-tray');
    const ids = getCompare();
    if (!ids.length) { if (tray) tray.style.display = 'none'; return; }
    if (!tray) { tray = document.createElement('div'); tray.id = 'compare-tray'; tray.className = 'compare-tray'; document.body.appendChild(tray); }
    tray.style.display = 'flex';
    tray.innerHTML = `<span class="text-sm" style="font-weight:600">Bandingkan (${ids.length}/3)</span><div class="btn-row"><button type="button" class="btn btn-primary btn-sm" id="btn-open-cmp">Lihat</button><button type="button" class="btn btn-ghost btn-sm" id="btn-clr-cmp" style="color:#fff">Reset</button></div>`;
    tray.querySelector('#btn-open-cmp').onclick = openCompareModal;
    tray.querySelector('#btn-clr-cmp').onclick = () => {
      localStorage.setItem(CMP_KEY, '[]');
      document.querySelectorAll('[data-cmp]').forEach(b => b.classList.remove('is-active'));
      updateCompareTray();
    };
  }
  function openCompareModal() {
    const db = loadDB();
    const items = getCompare().map(id => db.roomTypes.find(t => t.id === id)).filter(Boolean);
    if (!items.length) return;
    let modal = document.getElementById('compare-modal');
    if (!modal) { modal = document.createElement('div'); modal.id = 'compare-modal'; modal.className = 'modal-backdrop'; document.body.appendChild(modal); }
    modal.innerHTML = `<div class="modal-card" style="max-width:860px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><h2 style="margin:0;font-size:1.35rem">Perbandingan Tipe Kamar</h2><button type="button" class="icon-btn" id="cmp-x">✕</button></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Spesifikasi</th>${items.map(t => `<th>${esc(t.name)}</th>`).join('')}</tr></thead><tbody>
      <tr><td>Luas Kamar</td>${items.map(t => `<td class="mono">${t.sizeSqm} m²</td>`).join('')}</tr>
      <tr><td>Kamar Mandi</td>${items.map(t => `<td>${esc(t.bathroom)}</td>`).join('')}</tr>
      <tr><td>Kapasitas</td>${items.map(t => `<td class="mono">${t.capacity} org</td>`).join('')}</tr>
      <tr><td>Bulanan</td>${items.map(t => `<td class="mono" style="color:var(--accent);font-weight:700">${formatRp(t.monthlyRate)}</td>`).join('')}</tr>
      <tr><td>3 Bulan</td>${items.map(t => `<td class="mono">${formatRp(t.quarterlyRate)}</td>`).join('')}</tr>
      <tr><td>Deposit</td>${items.map(t => `<td class="mono">${formatRp(t.deposit)}</td>`).join('')}</tr>
      <tr><td>Aksi</td>${items.map(t => `<td><a class="btn btn-primary btn-sm" href="${BASE}pages/survei-pemesanan-kamar.html?type=${encodeURIComponent(t.slug)}">Survei</a></td>`).join('')}</tr>
    </tbody></table></div></div>`;
    modal.classList.add('is-open');
    modal.querySelector('#cmp-x').onclick = () => modal.classList.remove('is-open');
    modal.onclick = (e) => { if (e.target === modal) modal.classList.remove('is-open'); };
  }

  // ---------- Signature Feature: Interactive Floor Plan Map ----------
  function mountFloorPlan(container, db, lang) {
    if (!container) return;
    let floor = Number(container.dataset.floor || 1);
    let selectedCode = container.dataset.selected || 'K-101';

    function paint() {
      const floorRooms = db.rooms.filter(r => r.floor === floor);
      if (!floorRooms.some(r => r.code === selectedCode) && floorRooms[0]) selectedCode = floorRooms[0].code;
      const sel = db.rooms.find(r => r.code === selectedCode) || floorRooms[0];
      const selType = sel ? db.roomTypes.find(t => t.id === sel.typeId) : null;
      const topRow = floorRooms.slice(0, 3);
      const botRow = floorRooms.slice(3, 6);
      const vacantCount = db.rooms.filter(r => r.status === 'vacant').length;

      function tileHtml(r) {
        const tp = db.roomTypes.find(t => t.id === r.typeId);
        return `<button type="button" class="room-tile ${r.code === selectedCode ? 'is-selected' : ''}" data-status="${r.status}" data-room-code="${r.code}" aria-pressed="${r.code === selectedCode}">
          <div class="room-tile-code">${esc(r.code)}</div>
          <div class="room-tile-type">${esc(tp ? tp.name : 'Standar')}</div>
          <div class="room-tile-status" style="color:${statusColorVar(r.status)}">${statusText(r.status, lang)}</div>
        </button>`;
      }

      container.innerHTML = `
        <div class="floorplan-wrap">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px">
            <div class="floor-tabs" role="tablist" aria-label="Pilih lantai">
              ${[1, 2, 3].map(f => `<button type="button" role="tab" aria-selected="${f === floor}" class="floor-tab ${f === floor ? 'is-active' : ''}" data-floor-btn="${f}">${lang === 'en' ? 'Floor' : 'Lantai'} ${f}</button>`).join('')}
            </div>
            <div class="text-xs text-muted mono">${vacantCount} / ${db.rooms.length} ${lang === 'en' ? 'rooms available' : 'kamar kosong'}</div>
          </div>
          <div class="floorplan-layout">
            <div>
              <div class="floor-grid">${topRow.map(tileHtml).join('')}</div>
              <div class="corridor-label">${floor === 1 ? (lang === 'en' ? 'READING LOUNGE & INNER GARDEN CORRIDOR' : 'KORIDOR TAMAN DALAM & RUANG BACA') : floor === 2 ? (lang === 'en' ? 'SHARED PANTRY & TEAK BALCONY CORRIDOR' : 'KORIDOR PANTRY BERSAMA & BALKON JATI') : (lang === 'en' ? 'ROOFTOP PERGOLA ACCESS CORRIDOR' : 'KORIDOR AKSES PERGOLA TERAS ATAP')}</div>
              <div class="floor-grid">${botRow.map(tileHtml).join('')}</div>
              <div class="legend-row">
                <span><span class="legend-swatch" style="background:var(--status-vacant)"></span>${statusText('vacant', lang)}</span>
                <span><span class="legend-swatch" style="background:var(--status-booked)"></span>${statusText('booked', lang)}</span>
                <span><span class="legend-swatch" style="background:var(--status-occupied)"></span>${statusText('occupied', lang)}</span>
                <span><span class="legend-swatch" style="background:var(--status-maint)"></span>${statusText('maintenance', lang)}</span>
              </div>
            </div>
            <div class="floor-detail-panel">
              ${sel && selType ? `
                <img src="${assetPath(selType.image)}" alt="${esc(selType.name)} — Kamar ${esc(sel.code)}" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:10px;margin-bottom:14px">
                <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px">
                  <span class="mono" style="font-weight:700;font-size:1.1rem">${esc(sel.code)}</span>
                  <span class="status-label" style="color:${statusColorVar(sel.status)}">${statusText(sel.status, lang)}</span>
                </div>
                <h3 style="margin:6px 0 4px;font-size:1.3rem">${esc(selType.name)}</h3>
                <div class="meta-line" style="margin-bottom:10px"><span>${selType.sizeSqm} m²</span><span>·</span><span>${esc(sel.orientation)}</span></div>
                <p class="text-sm text-secondary" style="margin:0 0 12px">${esc(lang === 'en' ? selType.descEn : selType.descId)}</p>
                <div class="mono" style="font-size:1.12rem;font-weight:700;color:var(--accent);margin-bottom:14px">${formatRp(selType.monthlyRate)}<span class="price-unit"> / ${lang === 'en' ? 'month' : 'bulan'}</span></div>
                <div class="btn-row">
                  <a class="btn btn-primary btn-sm" style="flex:1" href="${BASE}pages/survei-pemesanan-kamar.html?room=${encodeURIComponent(sel.code)}">${sel.status === 'vacant' ? (lang === 'en' ? 'Book / Schedule Tour' : 'Survei / Pesan Kamar') : (lang === 'en' ? 'Ask Availability' : 'Tanya Antrean')}</a>
                  <a class="btn btn-secondary btn-sm" href="${BASE}pages/detail-kamar.html?slug=${encodeURIComponent(selType.slug)}">Detail</a>
                </div>
              ` : ''}
            </div>
          </div>
        </div>`;

      container.querySelectorAll('[data-floor-btn]').forEach(btn => btn.onclick = () => {
        floor = Number(btn.getAttribute('data-floor-btn'));
        container.dataset.floor = floor;
        paint();
      });
      container.querySelectorAll('[data-room-code]').forEach(tile => tile.onclick = () => {
        selectedCode = tile.getAttribute('data-room-code');
        container.dataset.selected = selectedCode;
        paint();
      });
    }
    paint();
  }

  function roomTypeCard(t, db, lang) {
    const favs = getFavs(), cmps = getCompare();
    const vac = db.rooms.filter(r => r.typeId === t.id && r.status === 'vacant').length;
    return `<article class="room-card">
      <div class="card-media"><a href="${BASE}pages/detail-kamar.html?slug=${encodeURIComponent(t.slug)}"><img src="${assetPath(t.image)}" alt="${esc(t.name)} — Rumah Kos Pondok Aksara" loading="lazy"></a></div>
      <div class="card-body">
        <div class="meta-line"><span>${t.sizeSqm} m²</span><span>·</span><span>${esc(t.bathroom)}</span><span>·</span><span style="color:${vac ? 'var(--status-vacant)' : 'var(--status-occupied)'};font-weight:600">${vac ? vac + (lang === 'en' ? ' vacant' : ' kosong') : (lang === 'en' ? 'Full' : 'Penuh')}</span></div>
        <h3 class="card-title"><a href="${BASE}pages/detail-kamar.html?slug=${encodeURIComponent(t.slug)}">${esc(t.name)}</a></h3>
        <p class="text-sm text-secondary" style="margin:0">${esc(lang === 'en' ? t.descEn : t.descId)}</p>
        <div class="price-row">
          <div class="price-val">${formatRp(t.monthlyRate)}<span class="price-unit">/${lang === 'en' ? 'mo' : 'bln'}</span></div>
          <div class="btn-row">
            <button type="button" class="icon-btn ${favs.includes(t.id) ? 'is-active' : ''}" data-fav="${t.id}" aria-label="Simpan favorit">♡</button>
            <button type="button" class="icon-btn ${cmps.includes(t.id) ? 'is-active' : ''}" data-cmp="${t.id}" aria-label="Bandingkan">⇄</button>
          </div>
        </div>
        <a class="btn btn-primary btn-sm" href="${BASE}pages/detail-kamar.html?slug=${encodeURIComponent(t.slug)}">${lang === 'en' ? 'Inspect Room' : 'Lihat Detail Kamar'}</a>
      </div>
    </article>`;
  }

  function renderDynamicPage() {
    const db = loadDB();
    const lang = getLang();

    // Update Hero KPI strip dynamically
    const kpiVacant = document.getElementById('kpi-vacant-count');
    if (kpiVacant) kpiVacant.textContent = db.rooms.filter(r => r.status === 'vacant').length;

    // Interactive Floor Plan mounts (Home & Ketersediaan page)
    document.querySelectorAll('[data-floorplan-mount]').forEach(el => mountFloorPlan(el, db, lang));

    // Home featured rooms
    const homeRooms = document.getElementById('home-featured-rooms');
    if (homeRooms) {
      homeRooms.innerHTML = db.roomTypes.filter(t => t.published && t.featured).slice(0, 4).map(t => roomTypeCard(t, db, lang)).join('');
      homeRooms.querySelectorAll('[data-fav]').forEach(b => b.onclick = () => toggleFav(b.dataset.fav));
      homeRooms.querySelectorAll('[data-cmp]').forEach(b => b.onclick = () => toggleCompare(b.dataset.cmp));
    }

    // Room Types Catalog
    const catGrid = document.getElementById('room-catalog-grid');
    if (catGrid) {
      const fQ = document.getElementById('f-search');
      const fCap = document.getElementById('f-cap');
      const fPrice = document.getElementById('f-price');
      const fSort = document.getElementById('f-sort');
      const fCount = document.getElementById('catalog-count');
      function paint() {
        const q = (fQ?.value || '').trim().toLowerCase();
        const cap = Number(fCap?.value || 0);
        const maxP = Number(fPrice?.value || 0);
        let list = db.roomTypes.filter(t => {
          if (!t.published) return false;
          if (cap && t.capacity < cap) return false;
          if (maxP && t.monthlyRate > maxP) return false;
          if (q && !(t.name + ' ' + t.facilities.join(' ') + ' ' + t.descId).toLowerCase().includes(q)) return false;
          return true;
        });
        if (fSort?.value === 'low') list.sort((a, b) => a.monthlyRate - b.monthlyRate);
        if (fSort?.value === 'high') list.sort((a, b) => b.monthlyRate - a.monthlyRate);
        if (fSort?.value === 'size') list.sort((a, b) => b.sizeSqm - a.sizeSqm);
        if (fCount) fCount.textContent = list.length + (lang === 'en' ? ' room types' : ' tipe kamar');
        catGrid.innerHTML = list.length ? list.map(t => roomTypeCard(t, db, lang)).join('') : '<p class="text-secondary">Tidak ada tipe kamar yang cocok dengan filter.</p>';
        catGrid.querySelectorAll('[data-fav]').forEach(b => b.onclick = () => toggleFav(b.dataset.fav));
        catGrid.querySelectorAll('[data-cmp]').forEach(b => b.onclick = () => toggleCompare(b.dataset.cmp));
      }
      [fQ, fCap, fPrice, fSort].forEach(el => { if (el) el.oninput = el.onchange = paint; });
      const rst = document.getElementById('f-reset');
      if (rst) rst.onclick = () => { if (fQ) fQ.value = ''; if (fCap) fCap.value = '0'; if (fPrice) fPrice.value = '0'; if (fSort) fSort.value = 'default'; paint(); };
      paint();
    }

    // Room Detail Page
    const detRoot = document.getElementById('room-detail-root');
    if (detRoot) {
      const slug = new URLSearchParams(location.search).get('slug');
      const t = db.roomTypes.find(x => x.slug === slug) || db.roomTypes[0];
      const matchedRooms = db.rooms.filter(r => r.typeId === t.id);
      document.title = t.name + ' — Pondok Aksara';
      detRoot.innerHTML = `
        <div class="breadcrumb"><a href="${BASE}index.html">Beranda</a> / <a href="${BASE}pages/tipe-kamar.html">Tipe Kamar</a> / <span>${esc(t.name)}</span></div>
        <div class="grid-2" style="align-items:start;gap:32px">
          <div>
            <div class="card card-media-wrap"><img src="${assetPath(t.image)}" alt="${esc(t.name)}" style="width:100%;aspect-ratio:16/10;object-fit:cover"></div>
            <div style="margin-top:24px">
              <div class="eyebrow">Fasilitas Dalam Kamar</div>
              <div class="grid-2" style="gap:10px;margin-top:12px">${t.facilities.map(f => `<div style="padding:10px 14px;border:1px solid var(--border);border-radius:8px;background:var(--surface);font-size:0.88rem">✓ ${esc(f)}</div>`).join('')}</div>
              <p class="text-secondary" style="margin-top:18px">${esc(lang === 'en' ? t.descEn : t.descId)}</p>
            </div>
          </div>
          <div class="card">
            <div class="meta-line"><span>${t.sizeSqm} m²</span><span>·</span><span>${esc(t.bathroom)}</span><span>·</span><span>Maks. ${t.capacity} org</span></div>
            <h1 style="margin:6px 0 12px;font-size:2rem">${esc(t.name)}</h1>
            <div class="grid-3" style="gap:10px;margin-bottom:18px">
              <div class="kpi-card" style="padding:12px"><div class="kpi-label">Bulanan</div><div class="mono" style="font-weight:700;color:var(--accent)">${formatRp(t.monthlyRate)}</div></div>
              <div class="kpi-card" style="padding:12px"><div class="kpi-label">3 Bulan</div><div class="mono" style="font-weight:700">${formatRp(t.quarterlyRate)}</div></div>
              <div class="kpi-card" style="padding:12px"><div class="kpi-label">Deposit</div><div class="mono" style="font-weight:700">${formatRp(t.deposit)}</div></div>
            </div>
            <div class="field" style="margin-bottom:14px"><label for="det-period">Simulasi Periode Pembayaran</label>
              <select id="det-period"><option value="bulanan">Bulanan (${formatRp(t.monthlyRate)})</option><option value="3bulan">3 Bulan Hemat (${formatRp(t.quarterlyRate)})</option><option value="tahunan">Tahunan Hemat (${formatRp(t.yearlyRate)})</option></select>
            </div>
            <div id="det-summary" style="padding:14px;border-radius:10px;background:var(--surface-muted);margin-bottom:16px;font-size:0.88rem"></div>
            <div style="margin-bottom:16px">
              <div class="eyebrow" style="margin-bottom:8px">Unit di Denah Hunian</div>
              <div style="display:flex;flex-wrap:wrap;gap:8px">${matchedRooms.map(r => `<span class="mono text-xs" style="padding:6px 10px;border:1px solid var(--border);border-radius:6px;background:var(--bg)">${r.code} — <strong style="color:${statusColorVar(r.status)}">${statusText(r.status, lang)}</strong></span>`).join('')}</div>
            </div>
            <div class="btn-row">
              <a class="btn btn-primary" style="flex:1" href="${BASE}pages/survei-pemesanan-kamar.html?type=${encodeURIComponent(t.slug)}">Jadwalkan Survei / Pesan</a>
              <a class="btn btn-secondary" target="_blank" rel="noopener" href="${waUrl(db.settings.whatsapp, 'Halo Pondok Aksara, saya tertarik dengan tipe kamar ' + t.name + '.')}">Tanya WA</a>
            </div>
          </div>
        </div>`;
      const pSel = document.getElementById('det-period');
      const pSum = document.getElementById('det-summary');
      const upd = () => {
        const fee = pSel.value === 'tahunan' ? t.yearlyRate : pSel.value === '3bulan' ? t.quarterlyRate : t.monthlyRate;
        pSum.innerHTML = `<div style="display:flex;justify-content:space-between"><span>Sewa (${pSel.value})</span><span class="mono">${formatRp(fee)}</span></div><div style="display:flex;justify-content:space-between"><span>Deposit (refundable)</span><span class="mono">${formatRp(t.deposit)}</span></div><hr style="border:0;border-top:1px solid var(--border);margin:8px 0"><div style="display:flex;justify-content:space-between;font-weight:700"><span>Total Awal</span><span class="mono" style="color:var(--accent)">${formatRp(fee + t.deposit)}</span></div>`;
      };
      pSel.onchange = upd; upd();
    }

    // Facilities, Nearby, Rules, Testimonials, FAQ, Gallery, Pricing Table
    const facGrid = document.getElementById('facilities-grid');
    if (facGrid) facGrid.innerHTML = db.facilities.map(f => `<article class="room-card"><div class="card-media"><img src="${assetPath(f.img)}" alt="${esc(lang === 'en' ? f.titleEn : f.titleId)}" loading="lazy"></div><div class="card-body"><h3 class="card-title">${esc(lang === 'en' ? f.titleEn : f.titleId)}</h3><p class="text-sm text-secondary" style="margin:0">${esc(lang === 'en' ? f.descEn : f.descId)}</p></div></article>`).join('');

    const priceBody = document.getElementById('pricing-table-body');
    if (priceBody) priceBody.innerHTML = db.roomTypes.filter(t => t.published).map(t => `<tr><td><strong>${esc(t.name)}</strong><div class="text-xs text-muted">${t.sizeSqm} m² · ${esc(t.bathroom)}</div></td><td class="mono">${t.capacity} org</td><td class="mono" style="color:var(--accent);font-weight:700">${formatRp(t.monthlyRate)}</td><td class="mono">${formatRp(t.quarterlyRate)}</td><td class="mono">${formatRp(t.yearlyRate)}</td><td class="mono">${formatRp(t.deposit)}</td><td><a class="btn btn-primary btn-sm" href="${BASE}pages/survei-pemesanan-kamar.html?type=${encodeURIComponent(t.slug)}">Pilih</a></td></tr>`).join('');

    const nearBody = document.getElementById('nearby-table-body');
    if (nearBody) nearBody.innerHTML = db.nearbyPlaces.map(n => `<tr><td class="text-muted">${esc(n.cat)}</td><td><strong>${esc(n.name)}</strong></td><td class="mono">${esc(n.distance)}</td><td class="text-secondary">${esc(n.time)}</td></tr>`).join('');

    const rulesList = document.getElementById('rules-list');
    if (rulesList) rulesList.innerHTML = db.rules.map((r, i) => `<div class="card"><div class="eyebrow">0${i + 1}.</div><h3 style="margin:4px 0 6px;font-size:1.15rem">${esc(r.title)}</h3><p class="text-sm text-secondary" style="margin:0">${esc(r.desc)}</p></div>`).join('');

    const testGrid = document.getElementById('testimonials-grid');
    if (testGrid) testGrid.innerHTML = db.testimonials.map(t => `<article class="card"><p style="margin:0 0 16px;font-size:0.98rem">"${esc(t.text)}"</p><div style="margin-top:auto"><strong>${esc(t.name)}</strong><div class="text-xs text-muted">${esc(t.role)} · ${esc(t.room)}</div></div></article>`).join('');

    const faqRoot = document.getElementById('faq-accordion');
    if (faqRoot) {
      faqRoot.innerHTML = db.faqs.map((f, i) => `<div class="faq-item ${i === 0 ? 'is-open' : ''}"><button type="button" class="faq-btn"><span><span class="eyebrow" style="margin-right:10px">${esc(f.cat)}</span>${esc(f.q)}</span><span class="faq-plus">+</span></button><div class="faq-body">${esc(f.a)}</div></div>`).join('');
      faqRoot.querySelectorAll('.faq-btn').forEach(b => b.onclick = () => b.parentElement.classList.toggle('is-open'));
    }

    const galGrid = document.getElementById('gallery-grid');
    if (galGrid) {
      const fBtns = document.querySelectorAll('[data-gal-cat]');
      function paintGal(cat) {
        const list = cat === 'all' ? db.gallery : db.gallery.filter(g => g.category === cat);
        galGrid.innerHTML = list.map(g => `<article class="room-card" style="cursor:pointer" data-lb-src="${assetPath(g.src)}" data-lb-title="${esc(g.title)}"><div class="card-media"><img src="${assetPath(g.src)}" alt="${esc(g.title)}" loading="lazy"></div><div class="card-body"><div class="eyebrow">${esc(g.category)}</div><h3 class="card-title" style="font-size:1rem">${esc(g.title)}</h3><p class="text-xs text-muted" style="margin:0">${esc(g.caption)}</p></div></article>`).join('');
        galGrid.querySelectorAll('[data-lb-src]').forEach(el => el.onclick = () => {
          let lb = document.getElementById('lightbox-modal');
          if (!lb) { lb = document.createElement('div'); lb.id = 'lightbox-modal'; lb.className = 'modal-backdrop'; document.body.appendChild(lb); }
          lb.innerHTML = `<div class="modal-card" style="max-width:900px;padding:16px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><strong>${esc(el.dataset.lbTitle)}</strong><button type="button" class="icon-btn" id="lb-x">✕</button></div><img src="${el.dataset.lbSrc}" style="width:100%;border-radius:10px"></div>`;
          lb.classList.add('is-open');
          lb.querySelector('#lb-x').onclick = () => lb.classList.remove('is-open');
          lb.onclick = (e) => { if (e.target === lb) lb.classList.remove('is-open'); };
        });
      }
      fBtns.forEach(b => b.onclick = () => { fBtns.forEach(x => x.classList.remove('is-active')); b.classList.add('is-active'); paintGal(b.dataset.galCat); });
      paintGal('all');
    }

    const vidRoot = document.getElementById('video-slots');
    if (vidRoot) vidRoot.innerHTML = db.videos.map((v, i) => `<div class="card"><div class="eyebrow">Video 0${i + 1} · ${esc(v.duration)}</div><h3 style="margin:6px 0;font-size:1.05rem">${esc(v.title)}</h3>${v.url ? `<a class="btn btn-secondary btn-sm" href="${esc(v.url)}" target="_blank" rel="noopener">Putar Video</a>` : `<div style="background:var(--surface-muted);border:1px dashed var(--border-strong);border-radius:10px;padding:24px 14px;text-align:center;color:var(--text-muted);font-size:0.84rem">${esc(v.note)}</div>`}</div>`).join('');

    // Contact WA Quick Form
    const cForm = document.getElementById('contact-wa-form');
    if (cForm && !cForm.dataset.bound) {
      cForm.dataset.bound = '1';
      cForm.onsubmit = (e) => {
        e.preventDefault();
        window.open(waUrl(db.settings.whatsapp, `Halo Pondok Aksara, saya ${cForm.c_name.value.trim()}. ${cForm.c_msg.value.trim()}`), '_blank', 'noopener');
      };
    }

    // Survey & Room Booking Form (Anti-Conflict + Captcha + Honeypot)
    const bForm = document.getElementById('booking-form');
    if (bForm && !bForm.dataset.bound) {
      bForm.dataset.bound = '1';
      const roomSel = document.getElementById('b-room');
      const perSel = document.getElementById('b-period');
      if (roomSel) {
        roomSel.innerHTML = db.rooms.map(r => {
          const tp = db.roomTypes.find(x => x.id === r.typeId);
          return `<option value="${r.code}">${r.code} — ${esc(tp ? tp.name : '')} (${statusText(r.status, lang)})</option>`;
        }).join('');
        const qp = new URLSearchParams(location.search);
        if (qp.get('room') && db.rooms.some(r => r.code === qp.get('room'))) roomSel.value = qp.get('room');
        else if (qp.get('type')) {
          const tp = db.roomTypes.find(t => t.slug === qp.get('type'));
          const match = tp && db.rooms.find(r => r.typeId === tp.id && r.status === 'vacant');
          if (match) roomSel.value = match.code;
        }
      }
      const tmr = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
      const nextWk = new Date(Date.now() + 86400000 * 7).toISOString().slice(0, 10);
      if (bForm.b_survey_date) bForm.b_survey_date.value = tmr;
      if (bForm.b_movein) bForm.b_movein.value = nextWk;

      const a = 2 + Math.floor(Math.random() * 5), b = 3 + Math.floor(Math.random() * 4);
      const capLbl = document.getElementById('b-cap-label');
      if (capLbl) capLbl.textContent = `Verifikasi Anti-Spam: Berapa ${a} + ${b}?`;

      const updEst = () => {
        const curDb = loadDB();
        const rm = curDb.rooms.find(r => r.code === roomSel.value);
        const tp = rm && curDb.roomTypes.find(t => t.id === rm.typeId);
        if (!tp) return;
        const clash = bForm.b_req.value === 'survey' && hasSurveyConflict(curDb, rm.code, bForm.b_survey_date.value, bForm.b_slot.value);
        const base = perSel.value === 'tahunan' ? tp.yearlyRate : perSel.value === '3bulan' ? tp.quarterlyRate : tp.monthlyRate;
        const box = document.getElementById('b-estimate');
        if (box) box.innerHTML = `<div class="mono text-xs" style="color:${clash ? 'var(--danger)' : 'var(--success)'};font-weight:700;margin-bottom:8px">${clash ? '⚠ Jadwal survei slot ini sudah dipesan, silakan pilih jam lain.' : '✓ Slot jadwal tersedia'}</div><div style="display:flex;justify-content:space-between;font-size:0.88rem"><span>${esc(rm.code)} · ${esc(tp.name)} (${perSel.value})</span><span class="mono">${formatRp(base)}</span></div><div style="display:flex;justify-content:space-between;font-size:0.88rem"><span>Deposit (refundable)</span><span class="mono">${formatRp(tp.deposit)}</span></div><hr style="border:0;border-top:1px solid var(--border);margin:8px 0"><div style="display:flex;justify-content:space-between;font-weight:700"><span>Estimasi Total Masuk</span><span class="mono" style="color:var(--accent)">${formatRp(base + tp.deposit)}</span></div>`;
      };
      ['b-room', 'b-period', 'b-req', 'b-survey-date', 'b-slot'].forEach(id => { const el = document.getElementById(id); if (el) el.onchange = el.oninput = updEst; });
      updEst();

      bForm.onsubmit = (e) => {
        e.preventDefault();
        if (bForm.b_hp.value) return;
        if (Number(bForm.b_cap.value) !== a + b) return toast('Jawaban verifikasi anti-spam belum tepat.', 'err');
        const curDb = loadDB();
        const rm = curDb.rooms.find(r => r.code === roomSel.value);
        const tp = rm && curDb.roomTypes.find(t => t.id === rm.typeId);
        if (!tp) return;
        if (bForm.b_req.value === 'survey' && hasSurveyConflict(curDb, rm.code, bForm.b_survey_date.value, bForm.b_slot.value)) {
          return toast('Maaf, slot survei kamar tersebut sudah terisi. Silakan pilih jam lain.', 'err');
        }
        const base = perSel.value === 'tahunan' ? tp.yearlyRate : perSel.value === '3bulan' ? tp.quarterlyRate : tp.monthlyRate;
        const code = 'PA-' + Math.floor(100000 + Math.random() * 899999);
        const rec = {
          id: 'bk-' + Date.now(), code, requestType: bForm.b_req.value, roomCode: rm.code, typeName: tp.name,
          customerName: bForm.b_name.value.trim(), customerPhone: bForm.b_phone.value.trim(), customerEmail: bForm.b_email.value.trim(),
          surveyDate: bForm.b_survey_date.value, surveySlot: bForm.b_slot.value, moveInDate: bForm.b_movein.value,
          period: perSel.value, estimatedTotal: base, status: 'pending', notes: bForm.b_notes.value.trim(), createdAt: new Date().toISOString().slice(0, 10),
        };
        curDb.bookings.unshift(rec);
        curDb.logs.unshift({ id: 'l-' + Date.now(), time: new Date().toISOString().slice(0, 16).replace('T', ' '), actor: 'Formulir Publik', action: 'Permintaan ' + rec.requestType, target: code + ' (' + rm.code + ')' });
        saveDB(curDb);
        const wa = waUrl(curDb.settings.whatsapp, `Halo Pondok Aksara! Kode pengajuan saya: ${code}.\nJenis: ${rec.requestType}\nKamar: ${rm.code} (${tp.name})\nJadwal Survei: ${rec.surveyDate} ${rec.surveySlot}\nRencana Masuk: ${rec.moveInDate}\nNama: ${rec.customerName}`);
        const out = document.getElementById('booking-success');
        if (out) {
          out.style.display = 'block';
          out.innerHTML = `<div class="card" style="border-color:var(--success);margin-top:20px"><div class="eyebrow" style="color:var(--success)">Permintaan Tersimpan (Mode Demo)</div><h2 style="margin:6px 0">Kode Anda: <span class="mono">${code}</span></h2><p class="text-sm text-secondary">Data telah tercatat di Panel Admin Pondok Aksara. Klik tombol di bawah untuk mengonfirmasi langsung via WhatsApp pengelola.</p><div class="btn-row"><a class="btn btn-primary" target="_blank" rel="noopener" href="${wa}">Kirim ke WhatsApp</a><a class="btn btn-secondary" href="${BASE}admin/login.html">Buka Admin</a></div></div>`;
        }
        toast('Permintaan ' + code + ' berhasil dikirim!');
        bForm.reset();
        updEst();
      };
    }

    // Lookup booking code
    const lookupForm = document.getElementById('lookup-form');
    if (lookupForm && !lookupForm.dataset.bound) {
      lookupForm.dataset.bound = '1';
      lookupForm.onsubmit = (e) => {
        e.preventDefault();
        const code = lookupForm.l_code.value.trim().toUpperCase();
        const b = loadDB().bookings.find(x => x.code.toUpperCase() === code);
        const out = document.getElementById('lookup-result');
        if (!out) return;
        out.innerHTML = b ? `<div style="padding:14px;border-radius:10px;background:var(--surface-muted);margin-top:12px"><strong class="mono">${esc(b.code)}</strong> · <strong>${esc(b.status.toUpperCase())}</strong><div class="text-sm" style="margin-top:4px">${esc(b.roomCode)} — ${esc(b.typeName)} (${esc(b.requestType)})</div><div class="text-xs text-muted">Atas nama: ${esc(b.customerName)} · Survei: ${esc(b.surveyDate)} ${esc(b.surveySlot)}</div></div>` : '<p class="text-sm" style="color:var(--danger);margin-top:10px">Kode pengajuan tidak ditemukan.</p>';
      };
    }

    // Living checklist
    const checks = document.querySelectorAll('[data-move-check]');
    if (checks.length) {
      checks.forEach(c => c.onchange = () => {
        const done = document.querySelectorAll('[data-move-check]:checked').length;
        const m = document.getElementById('move-progress');
        if (m) m.textContent = `Kesiapan check-in: ${done} / ${checks.length} barang siap`;
      });
    }

    observeReveals();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initChrome();
    applyTranslations(getLang());
    renderDynamicPage();
  });
})();
