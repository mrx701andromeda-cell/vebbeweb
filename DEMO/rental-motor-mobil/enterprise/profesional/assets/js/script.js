/* =====================================================================
   ORBIT MOBILITY — Public Frontend Engine (Pure Vanilla JavaScript)
   Works offline on file:// or any static web host.
   ===================================================================== */
(function () {
  const DB_KEY = 'orbit_static_db_v1';
  const THEME_KEY = 'orbit_static_theme';
  const LANG_KEY = 'orbit_static_lang';
  const FAV_KEY = 'orbit_static_favs';
  const CMP_KEY = 'orbit_static_compare';

  const isSubPage = location.pathname.includes('/pages/') || location.pathname.includes('/admin/');
  const BASE = isSubPage ? '../' : '';

  function clone(v) { return JSON.parse(JSON.stringify(v)); }

  function loadDB() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.vehicles && parsed.settings) return parsed;
      }
    } catch (_) {}
    const fresh = clone(window.ORBIT_DEFAULT_DB || {});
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
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem(THEME_KEY, t);
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.setAttribute('aria-label', t === 'dark' ? 'Ubah ke mode terang' : 'Ubah ke mode gelap');
      btn.textContent = t === 'dark' ? '☀' : '☾';
    });
  }

  function formatRp(n) {
    return 'Rp' + Number(n || 0).toLocaleString('id-ID');
  }
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function assetPath(p) {
    if (!p) return '';
    if (/^(https?:|data:|\/)/.test(p)) return p;
    return BASE + p;
  }
  function toast(msg, type = 'ok') {
    let wrap = document.querySelector('.toast-wrap');
    if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.appendChild(wrap); }
    const el = document.createElement('div');
    el.className = 'toast ' + (type === 'err' ? 'toast-err' : 'toast-ok');
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 250); }, 3200);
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
    else if (list.length >= 3) { toast(getLang() === 'en' ? 'Max 3 units to compare' : 'Maksimal 3 unit untuk dibandingkan', 'err'); return; }
    else list.push(id);
    localStorage.setItem(CMP_KEY, JSON.stringify(list));
    updateCompareTray();
    document.querySelectorAll('[data-cmp="' + id + '"]').forEach(b => b.classList.toggle('is-active', list.includes(id)));
  }

  function hasDateConflict(db, vehicleId, start, end) {
    if (!start || !end) return false;
    return (db.bookings || []).some(b =>
      b.vehicleId === vehicleId &&
      ['confirmed', 'active'].includes(b.status) &&
      start <= b.endDate && end >= b.startDate
    );
  }

  function daysBetween(start, end) {
    if (!start || !end) return 1;
    const s = new Date(start + 'T00:00:00');
    const e = new Date(end + 'T00:00:00');
    const diff = Math.round((e - s) / 86400000) + 1;
    return Math.max(1, diff);
  }

  function calcTotal(db, vehicle, start, end, withDriver, zoneCode, promoCode) {
    const days = daysBetween(start, end);
    let base = days * vehicle.dailyRate;
    if (days >= 30) base = Math.round((vehicle.monthlyRate / 30) * days);
    else if (days >= 7) base = Math.round((vehicle.weeklyRate / 7) * days);
    const driverFee = Number(vehicle.driverAddon || 250000);
    const driverCost = withDriver ? days * driverFee : 0;
    const zone = (db.zones || []).find(z => z.code === zoneCode);
    let deliveryFee = zone ? zone.fee : 0;
    if (zoneCode === 'ZONA-A' && days >= 2) deliveryFee = 0;
    let discount = 0;
    const promo = (db.promos || []).find(p => p.active && p.code.toUpperCase() === String(promoCode || '').trim().toUpperCase());
    if (promo && days >= (promo.minDays || 1)) {
      discount = promo.percent ? Math.round((base * promo.percent) / 100) : (promo.flat || 0);
    }
    return { days, base, driverCost, deliveryFee, discount, total: Math.max(0, base + driverCost + deliveryFee - discount) };
  }

  function waUrl(number, message) {
    const clean = String(number || '6281234567890').replace(/[^0-9]/g, '');
    return 'https://wa.me/' + clean + '?text=' + encodeURIComponent(message);
  }

  // Expose light helpers for Admin & inline scripts
  window.OrbitApp = { loadDB, saveDB, formatRp, esc, assetPath, toast, hasDateConflict, calcTotal, daysBetween, waUrl, getLang };

  // ---------- Translations (Attribute-based) ----------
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
    const ann = document.getElementById('orbit-announcement');
    if (ann) ann.textContent = lang === 'en' ? db.settings.announcementEn : db.settings.announcementId;
    const hHead = document.getElementById('orbit-hero-headline');
    if (hHead) hHead.textContent = lang === 'en' ? db.settings.heroHeadlineEn : db.settings.heroHeadlineId;
    const hSub = document.getElementById('orbit-hero-sub');
    if (hSub) hSub.textContent = lang === 'en' ? db.settings.heroSubEn : db.settings.heroSubId;
    // Sync dynamic WA links & contact info
    document.querySelectorAll('[data-wa-link]').forEach(a => {
      const msg = a.getAttribute('data-wa-msg') || (lang === 'en' ? 'Hello Orbit Mobility, I would like to rent a car.' : 'Halo Orbit Mobility, saya ingin bertanya ketersediaan sewa mobil.');
      a.setAttribute('href', waUrl(db.settings.whatsapp, msg));
    });
    document.querySelectorAll('[data-site-phone]').forEach(el => el.textContent = db.settings.phoneDisplay);
    document.querySelectorAll('[data-site-email]').forEach(el => el.textContent = db.settings.email);
    document.querySelectorAll('[data-site-hours]').forEach(el => el.textContent = lang === 'en' ? db.settings.operatingHoursEn : db.settings.operatingHoursId);
  }

  // ---------- Reveal Observer (Side-Slide Motion) ----------
  function observeReveals() {
    const els = document.querySelectorAll('.vehicle-card, .reveal-item');
    if (!('IntersectionObserver' in window)) {
      els.forEach(e => e.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('visible');
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    els.forEach(e => io.observe(e));
  }

  // ---------- Header, Mobile Drawer, Search Modal, Compare Tray ----------
  function initChrome() {
    applyTheme(getTheme());
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.addEventListener('click', () => applyTheme(getTheme() === 'dark' ? 'light' : 'dark'));
    });
    document.querySelectorAll('[data-lang-toggle]').forEach(btn => {
      btn.addEventListener('click', () => setLang(getLang() === 'id' ? 'en' : 'id'));
    });

    // Dropdown
    document.querySelectorAll('.nav-dropdown > button').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const menu = btn.nextElementSibling;
        const isOpen = menu.classList.contains('is-open');
        document.querySelectorAll('.dropdown-menu.is-open').forEach(m => m.classList.remove('is-open'));
        if (!isOpen) menu.classList.add('is-open');
      });
    });
    document.addEventListener('click', () => {
      document.querySelectorAll('.dropdown-menu.is-open').forEach(m => m.classList.remove('is-open'));
    });

    // Mobile drawer
    const drawer = document.getElementById('mobile-drawer');
    document.querySelectorAll('[data-open-drawer]').forEach(b => b.addEventListener('click', () => drawer && drawer.classList.add('is-open')));
    document.querySelectorAll('[data-close-drawer]').forEach(b => b.addEventListener('click', () => drawer && drawer.classList.remove('is-open')));

    // Search Modal
    const sModal = document.getElementById('search-modal');
    const sInput = document.getElementById('search-modal-input');
    const sRes = document.getElementById('search-modal-results');
    function openSearch() {
      if (!sModal) return;
      sModal.classList.add('is-open');
      if (sInput) { sInput.value = ''; sInput.focus(); renderSearchResults(''); }
    }
    function renderSearchResults(q) {
      if (!sRes) return;
      const db = loadDB();
      const term = q.trim().toLowerCase();
      const veh = (db.vehicles || []).filter(v => v.published && (!term || (v.name + ' ' + v.brand + ' ' + v.category + ' ' + v.fuel).toLowerCase().includes(term)));
      const pgs = (db.seoPages || []).filter(p => !term || (p.label + ' ' + p.title + ' ' + p.keywords).toLowerCase().includes(term)).slice(0, 5);
      let html = '';
      if (veh.length) {
        html += '<div class="eyebrow" style="margin:8px 0">Armada</div>';
        html += veh.slice(0, 6).map(v => `<a class="list-row" href="${BASE}pages/detail-kendaraan.html?slug=${encodeURIComponent(v.slug)}"><div><strong>${esc(v.name)}</strong><div class="text-xs text-muted">${esc(v.category.toUpperCase())} · ${esc(v.transmission)} · ${esc(v.fuel)}</div></div><span class="mono" style="color:var(--accent);font-weight:700">${formatRp(v.dailyRate)}/hari</span></a>`).join('');
      }
      if (pgs.length) {
        html += '<div class="eyebrow" style="margin:14px 0 8px">Halaman</div>';
        html += pgs.map(p => `<a class="list-row" href="${BASE}${p.path}"><strong>${esc(p.label)}</strong><span class="text-xs text-muted">→</span></a>`).join('');
      }
      if (!html) html = '<p class="text-sm text-muted" style="padding:18px 0">Tidak ada hasil untuk kata kunci tersebut.</p>';
      sRes.innerHTML = html;
    }
    document.querySelectorAll('[data-open-search]').forEach(b => b.addEventListener('click', openSearch));
    document.querySelectorAll('[data-close-search]').forEach(b => b.addEventListener('click', () => sModal && sModal.classList.remove('is-open')));
    if (sInput) sInput.addEventListener('input', () => renderSearchResults(sInput.value));

    // Floating WA 3-line
    const waPanel = document.getElementById('wa-panel');
    document.querySelectorAll('[data-wa-toggle]').forEach(b => b.addEventListener('click', () => waPanel && waPanel.classList.toggle('is-open')));

    // Escape closes modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        sModal && sModal.classList.remove('is-open');
        drawer && drawer.classList.remove('is-open');
        waPanel && waPanel.classList.remove('is-open');
        const cmpM = document.getElementById('compare-modal');
        cmpM && cmpM.classList.remove('is-open');
        const lb = document.getElementById('lightbox-modal');
        lb && lb.classList.remove('is-open');
      }
    });

    // Compare tray
    updateCompareTray();
  }

  function updateCompareTray() {
    let tray = document.getElementById('compare-tray');
    const ids = getCompare();
    if (!ids.length) { if (tray) tray.style.display = 'none'; return; }
    if (!tray) {
      tray = document.createElement('div');
      tray.id = 'compare-tray';
      tray.className = 'compare-tray';
      document.body.appendChild(tray);
    }
    tray.style.display = 'flex';
    tray.innerHTML = `<span class="text-sm" style="font-weight:700">Bandingkan (${ids.length}/3)</span><div class="btn-row"><button type="button" class="btn btn-primary btn-sm" id="btn-open-compare">Lihat</button><button type="button" class="btn btn-ghost btn-sm" id="btn-clear-compare" style="color:#fff">Reset</button></div>`;
    tray.querySelector('#btn-open-compare').onclick = openCompareModal;
    tray.querySelector('#btn-clear-compare').onclick = () => {
      localStorage.setItem(CMP_KEY, '[]');
      document.querySelectorAll('[data-cmp]').forEach(b => b.classList.remove('is-active'));
      updateCompareTray();
    };
  }

  function openCompareModal() {
    const db = loadDB();
    const items = getCompare().map(id => db.vehicles.find(v => v.id === id)).filter(Boolean);
    if (!items.length) return;
    let modal = document.getElementById('compare-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'compare-modal';
      modal.className = 'modal-backdrop';
      document.body.appendChild(modal);
    }
    modal.innerHTML = `<div class="modal-card" style="max-width:860px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><h2 style="margin:0;font-size:1.3rem">Perbandingan Armada</h2><button type="button" class="icon-btn" id="cmp-close">✕</button></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Spesifikasi</th>${items.map(v => `<th>${esc(v.name)}</th>`).join('')}</tr></thead><tbody>
      <tr><td>Kategori</td>${items.map(v => `<td>${esc(v.category.toUpperCase())}</td>`).join('')}</tr>
      <tr><td>Transmisi / BBM</td>${items.map(v => `<td>${esc(v.transmission)} · ${esc(v.fuel)}</td>`).join('')}</tr>
      <tr><td>Kapasitas</td>${items.map(v => `<td>${v.seats || 5} Kursi</td>`).join('')}</tr>
      <tr><td>Tarif Harian</td>${items.map(v => `<td class="mono" style="font-weight:700;color:var(--accent)">${formatRp(v.dailyRate)}</td>`).join('')}</tr>
      <tr><td>Tarif Mingguan</td>${items.map(v => `<td class="mono">${formatRp(v.weeklyRate)}</td>`).join('')}</tr>
      <tr><td>Deposit</td>${items.map(v => `<td class="mono">${formatRp(v.deposit)}</td>`).join('')}</tr>
      <tr><td>Aksi</td>${items.map(v => `<td><a class="btn btn-primary btn-sm" href="${BASE}pages/pemesanan-kendaraan.html?unit=${encodeURIComponent(v.slug)}">Pesan</a></td>`).join('')}</tr>
    </tbody></table></div></div>`;
    modal.classList.add('is-open');
    modal.querySelector('#cmp-close').onclick = () => modal.classList.remove('is-open');
    modal.onclick = (e) => { if (e.target === modal) modal.classList.remove('is-open'); };
  }

  // ---------- Vehicle Card Builder ----------
  function statusLabel(s, lang) {
    if (s === 'available') return lang === 'en' ? 'Available' : 'Tersedia';
    if (s === 'rented') return lang === 'en' ? 'On Rent' : 'Sedang Disewa';
    if (s === 'maintenance') return lang === 'en' ? 'Service' : 'Perawatan';
    return lang === 'en' ? 'Reserved' : 'Dipesan';
  }
  function statusClass(s) {
    return s === 'available' ? 'badge-avail' : s === 'rented' ? 'badge-rent' : 'badge-maint';
  }
  function vehicleCardHtml(v, lang) {
    const favs = getFavs();
    const cmps = getCompare();
    const desc = lang === 'en' ? v.descriptionEn : v.descriptionId;
    return `<article class="vehicle-card" itemscope itemtype="https://schema.org/Product">
      <div class="card-media">
        <a href="${BASE}pages/detail-kendaraan.html?slug=${encodeURIComponent(v.slug)}">
          <img src="${assetPath(v.image)}" alt="${esc(v.name)} — Rental ${esc(v.category)} Orbit Mobility" loading="lazy" width="880" height="540" itemprop="image">
        </a>
        <div class="media-badges"><span class="badge ${statusClass(v.status)}">${statusLabel(v.status, lang)}</span></div>
      </div>
      <div class="card-body">
        <div class="eyebrow">${esc(v.brand)} · ${v.year}</div>
        <h3 class="card-title" itemprop="name"><a href="${BASE}pages/detail-kendaraan.html?slug=${encodeURIComponent(v.slug)}">${esc(v.name)}</a></h3>
        <div class="spec-row"><span>${esc(v.transmission)}</span><span>·</span><span>${esc(v.fuel)}</span><span>·</span><span>${v.seats || 5} ${lang === 'en' ? 'Seats' : 'Kursi'}</span></div>
        <p class="text-sm text-secondary" style="margin:0;flex:1">${esc(desc)}</p>
        <div class="price-row">
          <div><div class="price-val">${formatRp(v.dailyRate)}<span class="price-unit">/${lang === 'en' ? 'day' : 'hari'}</span></div></div>
          <div class="btn-row">
            <button type="button" class="icon-btn ${favs.includes(v.id) ? 'is-active' : ''}" data-fav="${v.id}" title="Simpan Favorit" aria-label="Simpan favorit">♡</button>
            <button type="button" class="icon-btn ${cmps.includes(v.id) ? 'is-active' : ''}" data-cmp="${v.id}" title="Bandingkan" aria-label="Bandingkan unit">⇄</button>
          </div>
        </div>
        <div class="btn-row" style="margin-top:4px">
          <a class="btn btn-primary btn-sm" style="flex:1" href="${BASE}pages/detail-kendaraan.html?slug=${encodeURIComponent(v.slug)}">${lang === 'en' ? 'View & Book' : 'Detail & Pesan'}</a>
        </div>
      </div>
    </article>`;
  }

  function bindCardActions(root) {
    root.querySelectorAll('[data-fav]').forEach(b => b.onclick = () => toggleFav(b.getAttribute('data-fav')));
    root.querySelectorAll('[data-cmp]').forEach(b => b.onclick = () => toggleCompare(b.getAttribute('data-cmp')));
    observeReveals();
  }

  // ---------- Dynamic Page Renderers ----------
  function renderDynamicPage() {
    const db = loadDB();
    const lang = getLang();
    const published = (db.vehicles || []).filter(v => v.published).sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));

    // Home featured fleet
    const homeGrid = document.getElementById('home-featured-fleet');
    if (homeGrid) {
      const list = published.filter(v => v.featured).slice(0, 6);
      homeGrid.innerHTML = (list.length ? list : published.slice(0, 6)).map(v => vehicleCardHtml(v, lang)).join('');
      bindCardActions(homeGrid);
    }

    // Catalog page
    const catGrid = document.getElementById('catalog-grid');
    if (catGrid) {
      const fSearch = document.getElementById('f-search');
      const fCat = document.getElementById('f-cat');
      const fTrans = document.getElementById('f-trans');
      const fFuel = document.getElementById('f-fuel');
      const fSort = document.getElementById('f-sort');
      const fCount = document.getElementById('catalog-count');
      const qp = new URLSearchParams(location.search);
      if (qp.get('cat') && fCat && !catGrid.dataset.init) fCat.value = qp.get('cat');
      catGrid.dataset.init = '1';

      function paint() {
        const q = (fSearch?.value || '').trim().toLowerCase();
        const cat = fCat?.value || 'all';
        const tr = fTrans?.value || 'all';
        const fu = fFuel?.value || 'all';
        let list = published.filter(v => {
          if (cat !== 'all' && v.category !== cat) return false;
          if (tr !== 'all' && v.transmission.toLowerCase() !== tr.toLowerCase()) return false;
          if (fu !== 'all' && v.fuel.toLowerCase() !== fu.toLowerCase()) return false;
          if (q && !(v.name + ' ' + v.brand + ' ' + v.descriptionId).toLowerCase().includes(q)) return false;
          return true;
        });
        const sort = fSort?.value || 'featured';
        if (sort === 'low') list.sort((a, b) => a.dailyRate - b.dailyRate);
        if (sort === 'high') list.sort((a, b) => b.dailyRate - a.dailyRate);
        if (fCount) fCount.textContent = list.length + (lang === 'en' ? ' units found' : ' unit ditemukan');
        catGrid.innerHTML = list.length ? list.map(v => vehicleCardHtml(v, lang)).join('') : '<div class="card" style="grid-column:1/-1;text-align:center;padding:42px"><p class="text-secondary">Tidak ada unit yang cocok dengan filter Anda.</p></div>';
        bindCardActions(catGrid);
      }
      [fSearch, fCat, fTrans, fFuel, fSort].forEach(el => { if (el) el.oninput = el.onchange = paint; });
      const resetBtn = document.getElementById('f-reset');
      if (resetBtn) resetBtn.onclick = () => { if (fSearch) fSearch.value = ''; if (fCat) fCat.value = 'all'; if (fTrans) fTrans.value = 'all'; if (fFuel) fFuel.value = 'all'; if (fSort) fSort.value = 'featured'; paint(); };
      paint();
    }

    // Detail page
    const detailRoot = document.getElementById('vehicle-detail-root');
    if (detailRoot) {
      const slug = new URLSearchParams(location.search).get('slug');
      const v = published.find(x => x.slug === slug) || published[0];
      if (!v) return;
      document.title = v.name + ' — Orbit Mobility';
      const today = new Date().toISOString().slice(0, 10);
      const tmr = new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10);
      detailRoot.innerHTML = `
        <div class="breadcrumb"><a href="${BASE}index.html">Beranda</a> / <a href="${BASE}pages/katalog-kendaraan.html">Katalog</a> / <span>${esc(v.name)}</span></div>
        <div class="grid-2" style="align-items:start;gap:32px">
          <div>
            <div class="card" style="padding:0;overflow:hidden"><img src="${assetPath(v.image)}" alt="${esc(v.name)}" style="width:100%;aspect-ratio:16/10;object-fit:cover;display:block"></div>
            <div class="card" style="margin-top:18px">
              <div class="eyebrow">Sorotan Fitur</div>
              <div class="spec-row" style="margin-top:10px;gap:10px">${(v.highlights || []).map(h => `<span class="chip" style="padding:5px 10px;border:1px solid var(--border);border-radius:8px;color:var(--text)">✓ ${esc(h)}</span>`).join('')}</div>
              <p class="text-secondary" style="margin-top:16px">${esc(lang === 'en' ? v.descriptionEn : v.descriptionId)}</p>
            </div>
          </div>
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px">
              <div><div class="eyebrow">${esc(v.brand)} · ${esc(v.category.toUpperCase())} · ${v.year}</div><h1 style="margin:4px 0 6px;font-size:1.8rem">${esc(v.name)}</h1></div>
              <span class="badge ${statusClass(v.status)}">${statusLabel(v.status, lang)}</span>
            </div>
            <div class="grid-3" style="margin:16px 0;gap:10px">
              <div class="kpi-card"><div class="kpi-label">Harian</div><div class="mono" style="font-weight:800;font-size:1rem;color:var(--accent)">${formatRp(v.dailyRate)}</div></div>
              <div class="kpi-card"><div class="kpi-label">Mingguan</div><div class="mono" style="font-weight:700;font-size:0.95rem">${formatRp(v.weeklyRate)}</div></div>
              <div class="kpi-card"><div class="kpi-label">Deposit</div><div class="mono" style="font-weight:700;font-size:0.95rem">${formatRp(v.deposit)}</div></div>
            </div>
            <div class="form-grid">
              <div class="form-grid-2">
                <div class="field"><label for="d-start">Tanggal Mulai</label><input id="d-start" type="date" value="${today}"></div>
                <div class="field"><label for="d-end">Tanggal Selesai</label><input id="d-end" type="date" value="${tmr}"></div>
              </div>
              <div class="form-grid-2">
                <div class="field"><label for="d-zone">Zona Antar-Jemput</label><select id="d-zone">${db.zones.map(z => `<option value="${z.code}">${z.name} (${z.fee ? formatRp(z.fee) : 'Gratis'})</option>`).join('')}</select></div>
                <div class="field"><label for="d-promo">Kode Promo</label><input id="d-promo" type="text" placeholder="Contoh: ORBIT10"></div>
              </div>
              <label style="display:flex;gap:8px;align-items:center;font-size:0.88rem;cursor:pointer"><input type="checkbox" id="d-driver"> Tambah Supir Profesional (Chauffeur Berseragam) (+${formatRp(v.driverAddon || 250000)}/hari)</label>
              <div id="d-conflict" class="text-sm" style="font-weight:700"></div>
              <div id="d-summary" class="surface-muted" style="background:var(--surface-muted);padding:14px;border-radius:12px;border:1px solid var(--border)"></div>
              <div class="btn-row">
                <a id="d-book-btn" class="btn btn-primary" style="flex:1" href="${BASE}pages/pemesanan-kendaraan.html?unit=${encodeURIComponent(v.slug)}">Lanjut Pemesanan</a>
                <a id="d-wa-btn" class="btn btn-secondary" target="_blank" rel="noopener">Tanya WA</a>
              </div>
            </div>
          </div>
        </div>`;
      const updateCalc = () => {
        const s = document.getElementById('d-start').value;
        const e = document.getElementById('d-end').value;
        const z = document.getElementById('d-zone').value;
        const p = document.getElementById('d-promo').value;
        const dr = document.getElementById('d-driver')?.checked || false;
        const conflict = hasDateConflict(db, v.id, s, e);
        const cf = document.getElementById('d-conflict');
        cf.style.color = conflict ? 'var(--danger)' : 'var(--success)';
        cf.textContent = conflict ? '⚠ Tanggal ini bentrok dengan pesanan aktif lain. Silakan pilih tanggal lain.' : '✓ Jadwal tersedia untuk tanggal pilihan Anda.';
        const calc = calcTotal(db, v, s, e, dr, z, p);
        document.getElementById('d-summary').innerHTML = `
          <div style="display:flex;justify-content:space-between;font-size:0.86rem"><span>Durasi (${calc.days} hari)</span><span class="mono">${formatRp(calc.base)}</span></div>
          ${calc.driverCost ? `<div style="display:flex;justify-content:space-between;font-size:0.86rem"><span>Supir</span><span class="mono">${formatRp(calc.driverCost)}</span></div>` : ''}
          <div style="display:flex;justify-content:space-between;font-size:0.86rem"><span>Antar-Jemput</span><span class="mono">${calc.deliveryFee ? formatRp(calc.deliveryFee) : 'Gratis'}</span></div>
          ${calc.discount ? `<div style="display:flex;justify-content:space-between;font-size:0.86rem;color:var(--success)"><span>Diskon Promo</span><span class="mono">-${formatRp(calc.discount)}</span></div>` : ''}
          <hr style="border:none;border-top:1px solid var(--border);margin:10px 0">
          <div style="display:flex;justify-content:space-between;font-weight:800"><span>Estimasi Total</span><span class="mono" style="color:var(--accent);font-size:1.1rem">${formatRp(calc.total)}</span></div>`;
        document.getElementById('d-wa-btn').href = waUrl(db.settings.whatsapp, `Halo Orbit Mobility, saya tertarik menyewa mobil ${v.name} (${s} s.d. ${e}, ${calc.days} hari). Estimasi ${formatRp(calc.total)}.`);
      };
      ['d-start', 'd-end', 'd-zone', 'd-promo', 'd-driver'].forEach(id => {
        const el = document.getElementById(id); if (el) el.oninput = el.onchange = updateCalc;
      });
      updateCalc();
    }

    // Packages page
    const pkgRoot = document.getElementById('packages-grid');
    if (pkgRoot) {
      pkgRoot.innerHTML = db.packages.map(p => `<article class="card"><div class="eyebrow">${esc(lang === 'en' ? p.durationEn : p.durationId)}</div><h2 style="margin:6px 0 4px;font-size:1.35rem">${esc(lang === 'en' ? p.nameEn : p.nameId)}</h2><div style="color:var(--accent);font-weight:700;font-size:0.88rem;margin-bottom:14px">${esc(lang === 'en' ? p.savingEn : p.savingId)}</div><ul style="margin:0 0 18px;padding-left:18px;color:var(--text-secondary);font-size:0.9rem;display:grid;gap:6px">${(lang === 'en' ? p.includesEn : p.includesId).map(i => `<li>${esc(i)}</li>`).join('')}</ul><a class="btn btn-primary btn-sm" href="${BASE}pages/pemesanan-kendaraan.html">Pilih Paket Ini</a></article>`).join('');
    }

    // Delivery zones
    const zoneRoot = document.getElementById('zones-table-body');
    if (zoneRoot) {
      zoneRoot.innerHTML = db.zones.map(z => `<tr><td class="mono" style="font-weight:700">${esc(z.code)}</td><td><strong>${esc(z.name)}</strong></td><td>${esc(z.eta)}</td><td class="mono">${z.fee ? formatRp(z.fee) : '<strong style="color:var(--success)">Gratis*</strong>'}</td><td class="text-muted">${esc(z.note)}</td></tr>`).join('');
    }

    // Testimonials
    const testRoot = document.getElementById('testimonials-grid');
    if (testRoot) {
      testRoot.innerHTML = db.testimonials.map(t => `<article class="card"><div style="color:#f59e0b;letter-spacing:2px;font-size:0.95rem">${'★'.repeat(t.rating || 5)}</div><p style="margin:12px 0;font-size:0.95rem">"${esc(t.text)}"</p><div style="margin-top:auto"><strong>${esc(t.name)}</strong><div class="text-xs text-muted">${esc(t.role)} · ${esc(t.unit)}</div></div></article>`).join('');
    }

    // FAQ accordion
    const faqRoot = document.getElementById('faq-accordion');
    if (faqRoot) {
      faqRoot.innerHTML = db.faqs.map((f, i) => `<div class="faq-item ${i === 0 ? 'is-open' : ''}"><button type="button" class="faq-btn"><span><span class="eyebrow" style="margin-right:8px">${esc(f.cat)}</span>${esc(f.q)}</span><span>+</span></button><div class="faq-body">${esc(f.a)}</div></div>`).join('');
      faqRoot.querySelectorAll('.faq-btn').forEach(b => b.onclick = () => b.parentElement.classList.toggle('is-open'));
    }

    // Gallery & video slots
    const galRoot = document.getElementById('gallery-grid');
    if (galRoot) {
      galRoot.innerHTML = db.gallery.map(g => `<article class="vehicle-card visible" style="cursor:pointer" data-lb-src="${assetPath(g.src)}" data-lb-title="${esc(g.title)}"><div class="card-media"><img src="${assetPath(g.src)}" alt="${esc(g.title)}" loading="lazy"></div><div class="card-body"><div class="eyebrow">${esc(g.category)}</div><h3 class="card-title" style="font-size:1rem">${esc(g.title)}</h3><p class="text-xs text-muted" style="margin:0">${esc(g.caption)}</p></div></article>`).join('');
      galRoot.querySelectorAll('[data-lb-src]').forEach(el => el.onclick = () => {
        let lb = document.getElementById('lightbox-modal');
        if (!lb) { lb = document.createElement('div'); lb.id = 'lightbox-modal'; lb.className = 'modal-backdrop'; document.body.appendChild(lb); }
        lb.innerHTML = `<div class="modal-card" style="max-width:920px;padding:14px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><strong>${esc(el.getAttribute('data-lb-title'))}</strong><button class="icon-btn" id="lb-close">✕</button></div><img src="${el.getAttribute('data-lb-src')}" style="width:100%;border-radius:12px;display:block"></div>`;
        lb.classList.add('is-open');
        lb.querySelector('#lb-close').onclick = () => lb.classList.remove('is-open');
        lb.onclick = (e) => { if (e.target === lb) lb.classList.remove('is-open'); };
      });
    }
    const vidRoot = document.getElementById('video-slots');
    if (vidRoot) {
      vidRoot.innerHTML = db.videos.map((v, i) => `<div class="card"><div class="eyebrow">Slot Video 0${i + 1} · ${esc(v.duration)}</div><h3 style="margin:6px 0;font-size:1.05rem">${esc(v.title)}</h3>${v.url ? `<a class="btn btn-secondary btn-sm" href="${esc(v.url)}" target="_blank" rel="noopener">Putar Video</a>` : `<div style="background:var(--surface-muted);border:1px dashed var(--border-strong);border-radius:12px;padding:28px 16px;text-align:center;color:var(--text-muted);font-size:0.84rem">▶ ${esc(v.note)}</div>`}</div>`).join('');
    }

    // Branches on Contact / Service Area
    const brRoot = document.getElementById('branches-grid');
    if (brRoot) {
      brRoot.innerHTML = db.branches.map(b => `<div class="card"><div class="eyebrow">${esc(b.hours)}</div><h3 style="margin:6px 0">${esc(b.name)}</h3><p class="text-sm text-secondary">${esc(b.address)}</p><p class="text-xs text-muted">${esc(b.note)}</p><div class="btn-row" style="margin-top:8px"><a class="btn btn-secondary btn-sm" href="${esc(b.mapUrl)}" target="_blank" rel="noopener">Buka Google Maps</a><a class="btn btn-primary btn-sm" href="${waUrl(db.settings.whatsapp, 'Halo ' + b.name + ', saya ingin tanya lokasi dan armada.')}" target="_blank" rel="noopener">WhatsApp</a></div></div>`).join('');
    }

    // Contact quick form
    const cForm = document.getElementById('contact-wa-form');
    if (cForm && !cForm.dataset.bound) {
      cForm.dataset.bound = '1';
      cForm.onsubmit = (e) => {
        e.preventDefault();
        const name = cForm.c_name.value.trim();
        const msg = cForm.c_msg.value.trim();
        if (!name || !msg) return toast('Mohon isi nama dan pesan Anda.', 'err');
        window.open(waUrl(db.settings.whatsapp, `Halo Orbit Mobility, saya ${name}. ${msg}`), '_blank', 'noopener');
      };
    }

    // Booking form
    const bForm = document.getElementById('booking-form');
    if (bForm && !bForm.dataset.bound) {
      bForm.dataset.bound = '1';
      const sel = document.getElementById('b-unit');
      const zSel = document.getElementById('b-zone');
      if (sel) sel.innerHTML = published.map(v => `<option value="${v.id}">${esc(v.name)} — ${formatRp(v.dailyRate)}/hari</option>`).join('');
      if (zSel) zSel.innerHTML = db.zones.map(z => `<option value="${z.code}">${esc(z.name)}</option>`).join('');
      const qUnit = new URLSearchParams(location.search).get('unit');
      if (qUnit && sel) { const match = published.find(v => v.slug === qUnit); if (match) sel.value = match.id; }
      const today = new Date().toISOString().slice(0, 10);
      const tmr = new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10);
      if (bForm.b_start && !bForm.b_start.value) bForm.b_start.value = today;
      if (bForm.b_end && !bForm.b_end.value) bForm.b_end.value = tmr;
      const a = 3 + Math.floor(Math.random() * 5), b = 2 + Math.floor(Math.random() * 4);
      const capLbl = document.getElementById('b-captcha-label');
      if (capLbl) capLbl.textContent = `Verifikasi Anti-Spam: Berapa ${a} + ${b}?`;

      const updateEst = () => {
        const curDb = loadDB();
        const v = curDb.vehicles.find(x => x.id === sel.value);
        if (!v) return;
        const calc = calcTotal(curDb, v, bForm.b_start.value, bForm.b_end.value, bForm.b_driver.checked, zSel.value, bForm.b_promo.value);
        const cf = hasDateConflict(curDb, v.id, bForm.b_start.value, bForm.b_end.value);
        const box = document.getElementById('b-estimate-box');
        if (box) box.innerHTML = `<div class="text-xs mono" style="color:${cf ? 'var(--danger)' : 'var(--success)'};font-weight:700;margin-bottom:8px">${cf ? '⚠ TANGGAL BENTROK — Pilih tanggal lain' : '✓ JADWAL TERSEDIA'}</div><div style="display:flex;justify-content:space-between;font-size:0.88rem"><span>${esc(v.name)} (${calc.days} hari)</span><span class="mono">${formatRp(calc.base)}</span></div><div style="display:flex;justify-content:space-between;font-size:0.88rem"><span>Supir + Antar</span><span class="mono">${formatRp(calc.driverCost + calc.deliveryFee)}</span></div>${calc.discount ? `<div style="display:flex;justify-content:space-between;font-size:0.88rem;color:var(--success)"><span>Diskon</span><span class="mono">-${formatRp(calc.discount)}</span></div>` : ''}<hr style="border:none;border-top:1px solid var(--border);margin:10px 0"><div style="display:flex;justify-content:space-between;font-weight:800"><span>Estimasi Total</span><span class="mono" style="color:var(--accent);font-size:1.15rem">${formatRp(calc.total)}</span></div>`;
      };
      ['b-unit', 'b-start', 'b-end', 'b-zone', 'b-promo', 'b-driver'].forEach(id => {
        const el = document.getElementById(id); if (el) el.oninput = el.onchange = updateEst;
      });
      updateEst();

      bForm.onsubmit = (e) => {
        e.preventDefault();
        if (bForm.b_hp.value) return; // honeypot
        if (Number(bForm.b_captcha.value) !== a + b) return toast('Jawaban verifikasi anti-spam belum tepat.', 'err');
        const curDb = loadDB();
        const v = curDb.vehicles.find(x => x.id === sel.value);
        if (!v) return;
        if (hasDateConflict(curDb, v.id, bForm.b_start.value, bForm.b_end.value)) {
          return toast('Maaf, unit ini bentrok dengan pesanan aktif pada tanggal tersebut.', 'err');
        }
        const calc = calcTotal(curDb, v, bForm.b_start.value, bForm.b_end.value, bForm.b_driver.checked, zSel.value, bForm.b_promo.value);
        const code = 'ORB-' + Math.floor(100000 + Math.random() * 899999);
        const record = {
          id: 'bk-' + Date.now(), code, vehicleId: v.id, vehicleName: v.name,
          customerName: bForm.b_name.value.trim(), customerPhone: bForm.b_phone.value.trim(), customerEmail: bForm.b_email.value.trim(),
          packageCode: calc.days >= 30 ? 'bulanan' : calc.days >= 7 ? 'mingguan' : 'harian',
          withDriver: bForm.b_driver.checked, deliveryZone: zSel.value, pickupAddress: bForm.b_address.value.trim(),
          startDate: bForm.b_start.value, endDate: bForm.b_end.value, promoCode: bForm.b_promo.value.trim().toUpperCase(),
          estimatedTotal: calc.total, status: 'pending', notes: bForm.b_notes.value.trim(), createdAt: new Date().toISOString(),
        };
        curDb.bookings.unshift(record);
        curDb.logs.unshift({ id: 'log-' + Date.now(), time: new Date().toISOString().slice(0, 16).replace('T', ' '), actor: 'Formulir Publik', action: 'Pesanan masuk baru', target: code + ' (' + v.name + ')' });
        saveDB(curDb);
        const wa = waUrl(curDb.settings.whatsapp, `Halo Orbit Mobility! Saya telah membuat reservasi ${code}.\nUnit: ${v.name}\nTanggal: ${record.startDate} s.d. ${record.endDate}\nNama: ${record.customerName}\nEstimasi: ${formatRp(calc.total)}`);
        const res = document.getElementById('booking-success');
        if (res) {
          res.style.display = 'block';
          res.innerHTML = `<div class="card" style="border-color:var(--success)"><div class="eyebrow" style="color:var(--success)">Reservasi Tersimpan (Demo Lokal)</div><h2 style="margin:6px 0">Kode Booking: <span class="mono">${code}</span></h2><p class="text-sm text-secondary">Pesanan Anda sudah tercatat di Panel Admin CMS demo. Klik tombol di bawah untuk mengirim konfirmasi ke WhatsApp.</p><div class="btn-row"><a class="btn btn-primary" target="_blank" rel="noopener" href="${wa}">Kirim ke WhatsApp</a><a class="btn btn-secondary" href="${BASE}admin/dashboard.html">Lihat di Admin Demo</a></div></div>`;
        }
        toast('Pesanan ' + code + ' berhasil dibuat!');
        bForm.reset();
      };
    }

    // Booking Lookup
    const lookupForm = document.getElementById('lookup-form');
    if (lookupForm && !lookupForm.dataset.bound) {
      lookupForm.dataset.bound = '1';
      lookupForm.onsubmit = (e) => {
        e.preventDefault();
        const code = lookupForm.l_code.value.trim().toUpperCase();
        const curDb = loadDB();
        const b = curDb.bookings.find(x => x.code.toUpperCase() === code);
        const out = document.getElementById('lookup-result');
        if (!out) return;
        out.innerHTML = b ? `<div class="surface-muted" style="padding:14px;border-radius:12px;background:var(--surface-muted);margin-top:12px"><strong>${esc(b.code)}</strong> · <span class="badge ${b.status === 'confirmed' || b.status === 'active' ? 'badge-avail' : 'badge-warn'}">${esc(b.status.toUpperCase())}</span><div class="text-sm" style="margin-top:6px">${esc(b.vehicleName)} (${esc(b.startDate)} s.d. ${esc(b.endDate)})</div><div class="text-xs text-muted">Atas nama: ${esc(b.customerName)} · Estimasi ${formatRp(b.estimatedTotal)}</div></div>` : '<p class="text-sm" style="color:var(--danger);margin-top:10px">Kode booking tidak ditemukan.</p>';
      };
    }

    // Requirements interactive checklist
    const reqChecks = document.querySelectorAll('[data-req-check]');
    if (reqChecks.length) {
      reqChecks.forEach(cb => cb.onchange = () => {
        const done = document.querySelectorAll('[data-req-check]:checked').length;
        const meter = document.getElementById('req-progress');
        if (meter) meter.textContent = `Kesiapan Dokumen: ${done} / ${reqChecks.length} siap`;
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
