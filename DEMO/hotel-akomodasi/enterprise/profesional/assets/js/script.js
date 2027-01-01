/**
 * Interaksi Publik — Kaluna Hideaway
 * Dwibahasa ID/EN, Mode Terang/Gelap, Hero Cross-Fade, Pencarian Global,
 * Perbandingan 3 Kamar, Favorit, Lightbox, FAQ Accordion, Reservasi Anti-Bentrok.
 */
(function () {
  const ROOT_PREFIX = document.body.dataset.root || '';
  const db = window.KalunaStore.load();

  // Toast helper
  window.khToast = function (msg) {
    const old = document.querySelector('.kh-toast');
    if (old) old.remove();
    const el = document.createElement('div');
    el.className = 'kh-toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3800);
  };

  // Theme init
  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('kh_theme', dark ? 'dark' : 'light');
    document.querySelectorAll('[data-theme-toggle]').forEach((b) => {
      b.textContent = dark ? 'Terang' : 'Gelap';
    });
  }
  applyTheme(localStorage.getItem('kh_theme') === 'dark');
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-theme-toggle]');
    if (btn) applyTheme(!document.documentElement.classList.contains('dark'));
  });

  // Bilingual ID / EN
  function getLang() {
    return localStorage.getItem('kh_lang') || 'id';
  }
  function applyLang(lang) {
    localStorage.setItem('kh_lang', lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n-id]').forEach((el) => {
      const val = lang === 'en' ? el.getAttribute('data-i18n-en') : el.getAttribute('data-i18n-id');
      if (val) el.textContent = val;
    });
    document.querySelectorAll('[data-lang-toggle]').forEach((b) => {
      b.textContent = lang === 'id' ? 'EN' : 'ID';
    });
  }
  applyLang(getLang());
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lang-toggle]');
    if (btn) applyLang(getLang() === 'id' ? 'en' : 'id');
  });

  // Mobile nav drawer: reset mobile-only state when crossing the desktop breakpoint.
  const mobileBtn = document.querySelector('[data-mobile-toggle]');
  const mobileDrawer = document.querySelector('[data-mobile-drawer]');
  const desktopNavGroups = document.querySelectorAll('.kh-nav-group');
  const desktopBreakpoint = window.matchMedia('(min-width: 1024px)');
  let wasDesktop = desktopBreakpoint.matches;

  const closeMobileNavigation = () => {
    if (mobileDrawer) mobileDrawer.classList.add('hidden');
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
    desktopNavGroups.forEach(group => group.classList.remove('open'));
  };

  if (mobileBtn && mobileDrawer) {
    mobileBtn.setAttribute('aria-expanded', 'false');
    mobileBtn.addEventListener('click', () => {
      const willOpen = mobileDrawer.classList.contains('hidden');
      mobileDrawer.classList.toggle('hidden', !willOpen);
      mobileBtn.setAttribute('aria-expanded', String(willOpen));
    });
  }

  const handleNavigationBreakpoint = (event) => {
    const isDesktop = event.matches;
    if (isDesktop !== wasDesktop) {
      closeMobileNavigation();
      // Prevent a stale hover target from reopening a desktop dropdown on resize.
      document.documentElement.classList.add('kh-nav-breakpoint-reset');
      wasDesktop = isDesktop;
    }
  };
  if (desktopBreakpoint.addEventListener) {
    desktopBreakpoint.addEventListener('change', handleNavigationBreakpoint);
  } else {
    desktopBreakpoint.addListener(handleNavigationBreakpoint);
  }
  document.addEventListener('pointermove', () => {
    document.documentElement.classList.remove('kh-nav-breakpoint-reset');
  }, { once: true });

  // Hero slow cross-fade slideshow
  const slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 1) {
    let idx = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      setInterval(() => {
        slides[idx].classList.remove('active');
        idx = (idx + 1) % slides.length;
        slides[idx].classList.add('active');
      }, 6000);
    }
  }

  // Scroll reveal observer
  const reveals = document.querySelectorAll('.kh-reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('visible'); obs.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    reveals.forEach((r) => obs.observe(r));
  } else {
    reveals.forEach((r) => r.classList.add('visible'));
  }

  // FAQ Accordion
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-faq-btn]');
    if (!trigger) return;
    const panel = trigger.nextElementSibling;
    if (panel) panel.classList.toggle('hidden');
    trigger.querySelector('span:last-child')?.classList.toggle('rotate-180');
  });

  // Compare & Favorites (up to 3 rooms)
  function getList(key) {
    try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
  }
  function saveList(key, arr) { localStorage.setItem(key, JSON.stringify(arr)); }

  function updateCompareBadge() {
    const list = getList('kh_compare');
    document.querySelectorAll('[data-compare-count]').forEach((el) => { el.textContent = list.length; });
    const bar = document.querySelector('[data-compare-bar]');
    if (bar) bar.classList.toggle('hidden', list.length === 0);
  }
  updateCompareBadge();

  document.addEventListener('click', (e) => {
    const favBtn = e.target.closest('[data-fav-room]');
    if (favBtn) {
      const id = favBtn.getAttribute('data-fav-room');
      let list = getList('kh_favs');
      if (list.includes(id)) { list = list.filter((x) => x !== id); khToast('Dihapus dari daftar favorit.'); }
      else { list.push(id); khToast('Disimpan ke daftar favorit.'); }
      saveList('kh_favs', list);
      favBtn.textContent = list.includes(id) ? 'Tersimpan' : 'Favorit';
    }

    const cmpBtn = e.target.closest('[data-compare-room]');
    if (cmpBtn) {
      const id = cmpBtn.getAttribute('data-compare-room');
      let list = getList('kh_compare');
      if (list.includes(id)) { list = list.filter((x) => x !== id); khToast('Dihapus dari perbandingan.'); }
      else if (list.length >= 3) { khToast('Maksimal 3 kamar dapat dibandingkan.'); return; }
      else { list.push(id); khToast('Ditambahkan ke perbandingan (' + list.length + '/3).'); }
      saveList('kh_compare', list);
      updateCompareBadge();
    }

    const openCmp = e.target.closest('[data-open-compare]');
    if (openCmp) {
      const modal = document.getElementById('kh-compare-modal');
      const body = document.getElementById('kh-compare-body');
      if (modal && body) {
        const list = getList('kh_compare').map((id) => db.rooms.find((r) => r.id === id)).filter(Boolean);
        body.innerHTML = list.length === 0
          ? '<p style="font-size:14px;color:var(--kh-muted)">Belum ada kamar dipilih. Klik tombol Bandingkan pada halaman Tipe Kamar.</p>'
          : '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:13px;min-width:560px">'
            + '<tr><th style="text-align:left;padding:10px;border-bottom:1px solid var(--kh-border)">Spesifikasi</th>'
            + list.map((r) => '<th style="text-align:left;padding:10px;border-bottom:1px solid var(--kh-border)">' + r.nameId + '</th>').join('') + '</tr>'
            + '<tr><td style="padding:10px;border-bottom:1px solid var(--kh-border)">Luas</td>' + list.map((r) => '<td style="padding:10px;border-bottom:1px solid var(--kh-border)">' + r.sizeSqm + ' m²</td>').join('') + '</tr>'
            + '<tr><td style="padding:10px;border-bottom:1px solid var(--kh-border)">Kapasitas</td>' + list.map((r) => '<td style="padding:10px;border-bottom:1px solid var(--kh-border)">' + r.adults + ' dewasa</td>').join('') + '</tr>'
            + '<tr><td style="padding:10px;border-bottom:1px solid var(--kh-border)">Normal</td>' + list.map((r) => '<td style="padding:10px;border-bottom:1px solid var(--kh-border)">' + window.KalunaStore.formatIDR(r.priceNormal) + '</td>').join('') + '</tr>'
            + '<tr><td style="padding:10px;border-bottom:1px solid var(--kh-border)">Akhir Pekan</td>' + list.map((r) => '<td style="padding:10px;border-bottom:1px solid var(--kh-border)">' + window.KalunaStore.formatIDR(r.priceWeekend) + '</td>').join('') + '</tr>'
            + '<tr><td style="padding:10px">Musim Ramai</td>' + list.map((r) => '<td style="padding:10px">' + window.KalunaStore.formatIDR(r.pricePeak) + '</td>').join('') + '</tr>'
            + '</table></div>';
        modal.classList.remove('hidden');
      }
    }
  });

  // Search Modal
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-search]')) {
      document.getElementById('kh-search-modal')?.classList.remove('hidden');
      document.getElementById('kh-search-input')?.focus();
    }
    if (e.target.closest('[data-close-modal]')) {
      e.target.closest('.kh-modal')?.classList.add('hidden');
    }
  });
  const searchInput = document.getElementById('kh-search-input');
  const searchResults = document.getElementById('kh-search-results');
  if (searchInput && searchResults) {
    const renderSearch = (q) => {
      const term = (q || '').toLowerCase();
      const items = [
        ...db.rooms.map((r) => ({ label: r.nameId, sub: window.KalunaStore.formatIDR(r.priceNormal) + ' / mlm', href: ROOT_PREFIX + 'pages/detail-kamar.html?slug=' + r.slug })),
        ...db.promos.map((p) => ({ label: p.titleId, sub: 'Kode: ' + p.code, href: ROOT_PREFIX + 'pages/penawaran-khusus.html' })),
        ...db.faqs.map((f) => ({ label: f.qId, sub: 'FAQ', href: ROOT_PREFIX + 'pages/faq.html' })),
      ].filter((x) => !term || (x.label + x.sub).toLowerCase().includes(term));
      searchResults.innerHTML = items.length
        ? items.map((i) => '<a href="' + i.href + '" style="display:block;padding:12px 14px;border-bottom:1px solid var(--kh-border);color:var(--kh-text);text-decoration:none"><div style="font-size:14px;font-weight:500">' + i.label + '</div><div style="font-size:12px;color:var(--kh-muted)">' + i.sub + '</div></a>').join('')
        : '<p style="padding:18px;font-size:13px;color:var(--kh-muted)">Tidak ada hasil ditemukan.</p>';
    };
    renderSearch('');
    searchInput.addEventListener('input', (e) => renderSearch(e.target.value));
  }

  // Lightbox for Gallery page
  document.addEventListener('click', (e) => {
    const card = e.target.closest('[data-lightbox-src]');
    if (!card) return;
    const modal = document.getElementById('kh-lightbox-modal');
    const img = document.getElementById('kh-lightbox-img');
    const cap = document.getElementById('kh-lightbox-cap');
    if (modal && img && cap) {
      img.src = card.getAttribute('data-lightbox-src');
      img.alt = card.getAttribute('data-lightbox-alt') || '';
      cap.textContent = card.getAttribute('data-lightbox-cap') || '';
      modal.classList.remove('hidden');
    }
  });

  // Gallery Category Filter
  document.addEventListener('click', (e) => {
    const fbtn = e.target.closest('[data-filter-cat]');
    if (!fbtn) return;
    const cat = fbtn.getAttribute('data-filter-cat');
    document.querySelectorAll('[data-filter-item]').forEach((item) => {
      item.style.display = (cat === 'all' || item.getAttribute('data-filter-item') === cat) ? '' : 'none';
    });
  });

  // WhatsApp Floating Popup
  const waBtn = document.querySelector('[data-wa-toggle]');
  const waMenu = document.querySelector('[data-wa-menu]');
  if (waBtn && waMenu) {
    waBtn.addEventListener('click', () => waMenu.classList.toggle('hidden'));
  }

  // Reservation Form Handler (Kontak & Reservasi page)
  const resForm = document.getElementById('kh-reservation-form');
  if (resForm) {
    const roomSel = document.getElementById('res-room');
    const ciEl = document.getElementById('res-ci');
    const coEl = document.getElementById('res-co');
    const promoEl = document.getElementById('res-promo');
    const summaryEl = document.getElementById('res-summary');
    const availEl = document.getElementById('res-avail');
    const spamQ = document.getElementById('res-spam-q');
    const spamAns = document.getElementById('res-spam-ans');
    const a = 4, b = 3;
    if (spamQ) spamQ.textContent = a + ' + ' + b;

    // Default dates
    const d1 = new Date(); d1.setDate(d1.getDate() + 2);
    const d2 = new Date(); d2.setDate(d2.getDate() + 4);
    if (ciEl && !ciEl.value) ciEl.value = d1.toISOString().slice(0, 10);
    if (coEl && !coEl.value) coEl.value = d2.toISOString().slice(0, 10);

    const updateEstimate = () => {
      const room = db.rooms.find((r) => r.id === roomSel.value) || db.rooms[0];
      const av = window.KalunaStore.checkAvailability(room, ciEl.value, coEl.value, db);
      const calc = window.KalunaStore.calcRate(room, ciEl.value, coEl.value, db.settings.peakSeasons);
      const addonTotal = Array.from(document.querySelectorAll('input[name="addons"]:checked'))
        .reduce((s, el) => s + Number(el.dataset.price || 0), 0);
      const promo = db.promos.find((p) => p.code.toUpperCase() === (promoEl?.value || '').trim().toUpperCase() && calc.nights >= p.minNights);
      const disc = promo ? Math.round((calc.total * promo.discount) / 100) : 0;
      const grand = Math.max(0, calc.total - disc + addonTotal);

      if (availEl) {
        availEl.style.color = av.available ? '#1F6E4A' : '#9E2F2F';
        availEl.textContent = av.available
          ? 'Tersedia (' + av.remaining + ' unit kosong untuk ' + calc.nights + ' malam).'
          : 'Tidak tersedia: ' + av.reason;
      }
      if (summaryEl) {
        summaryEl.innerHTML =
          '<div style="display:flex;justify-content:space-between;margin-bottom:6px"><span>Subtotal (' + calc.nights + ' malam)</span><span class="font-mono-data">' + window.KalunaStore.formatIDR(calc.total) + '</span></div>'
          + (disc > 0 ? '<div style="display:flex;justify-content:space-between;margin-bottom:6px;color:#1F6E4A"><span>Promo ' + promo.code + '</span><span class="font-mono-data">-' + window.KalunaStore.formatIDR(disc) + '</span></div>' : '')
          + (addonTotal > 0 ? '<div style="display:flex;justify-content:space-between;margin-bottom:6px"><span>Layanan tambahan</span><span class="font-mono-data">' + window.KalunaStore.formatIDR(addonTotal) + '</span></div>' : '')
          + '<div style="display:flex;justify-content:space-between;padding-top:10px;border-top:1px solid var(--kh-border);font-weight:600"><span>Total Estimasi</span><span class="font-mono-data">' + window.KalunaStore.formatIDR(grand) + '</span></div>';
      }
      return { room, av, calc, grand };
    };

    ['change', 'input'].forEach((ev) => resForm.addEventListener(ev, updateEstimate));
    updateEstimate();

    resForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (document.getElementById('res-hp')?.value) return;
      if (Number(spamAns?.value) !== a + b) { khToast('Jawaban verifikasi anti-spam belum tepat.'); return; }
      const { room, av, calc, grand } = updateEstimate();
      if (!av.available || calc.nights <= 0) { khToast('Tanggal yang dipilih penuh atau diblokir.'); return; }
      const code = window.KalunaStore.genCode();
      const rec = {
        id: 'r-' + Date.now(),
        code,
        guestName: document.getElementById('res-name').value.trim(),
        email: document.getElementById('res-email').value.trim(),
        phone: document.getElementById('res-phone').value.trim(),
        roomId: room.id,
        roomName: room.nameId,
        checkIn: ciEl.value,
        checkOut: coEl.value,
        nights: calc.nights,
        adults: Number(document.getElementById('res-adults').value || 2),
        children: Number(document.getElementById('res-children').value || 0),
        total: grand,
        status: 'pending',
        notes: document.getElementById('res-note').value.trim(),
        isNew: true,
      };
      db.reservations.unshift(rec);
      db.auditLogs.unshift({ ts: new Date().toISOString().slice(0, 16).replace('T', ' '), action: 'Permintaan Baru', detail: code + ' — ' + rec.guestName });
      window.KalunaStore.save(db);

      const waMsg = encodeURIComponent('Halo Kaluna Hideaway, permintaan reservasi saya:\nKode: ' + code + '\nNama: ' + rec.guestName + '\nKamar: ' + rec.roomName + '\nTanggal: ' + rec.checkIn + ' s/d ' + rec.checkOut + '\nEstimasi: ' + window.KalunaStore.formatIDR(grand));
      const out = document.getElementById('res-success');
      if (out) {
        out.classList.remove('hidden');
        out.innerHTML = '<h3 style="margin:0 0 6px;font-size:24px">Permintaan Dicatat · ' + code + '</h3>'
          + '<p style="margin:0 0 12px;font-size:13px">Tim kami akan memverifikasi jadwal & mengirim instruksi transfer manual.</p>'
          + '<a class="kh-btn-primary" target="_blank" rel="noreferrer" href="https://wa.me/' + db.settings.whatsappReservation + '?text=' + waMsg + '">Teruskan ke WhatsApp</a>';
      }
      resForm.reset();
      khToast('Permintaan reservasi terkirim! Kode: ' + code);
    });
  }

  // Status Checker
  const checkBtn = document.getElementById('kh-lookup-btn');
  if (checkBtn) {
    checkBtn.addEventListener('click', () => {
      const code = (document.getElementById('kh-lookup-input')?.value || '').trim().toUpperCase();
      const box = document.getElementById('kh-lookup-result');
      const liveDb = window.KalunaStore.load();
      const found = liveDb.reservations.find((r) => r.code.toUpperCase() === code);
      if (!box) return;
      if (!found) {
        box.innerHTML = '<span style="color:#9E2F2F;font-size:13px">Kode pesanan tidak ditemukan.</span>';
      } else {
        const labels = { pending: 'Menunggu Konfirmasi', confirmed: 'Dikonfirmasi', checkin: 'Sedang Check-in', checkout: 'Check-out', cancelled: 'Dibatalkan' };
        box.innerHTML = '<div style="padding:12px;border-radius:8px;border:1px solid var(--kh-border);font-size:13px"><strong>' + found.code + '</strong> — ' + labels[found.status] + '<br>' + found.guestName + ' · ' + found.roomName + '<br><span class="font-mono-data">' + found.checkIn + ' → ' + found.checkOut + '</span></div>';
      }
    });
  }

  // Room detail dynamic slug reader
  const detailTitle = document.getElementById('detail-room-title');
  if (detailTitle) {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get('slug') || 'kaluna-arch-suite';
    const room = db.rooms.find((r) => r.slug === slug) || db.rooms[0];
    detailTitle.textContent = room.nameId;
    const descEl = document.getElementById('detail-room-desc');
    const imgEl = document.getElementById('detail-room-img');
    const metaEl = document.getElementById('detail-room-meta');
    const ratesEl = document.getElementById('detail-room-rates');
    if (descEl) descEl.textContent = room.descId;
    if (imgEl) { imgEl.src = '../assets/images/' + room.img; imgEl.alt = room.nameId; }
    if (metaEl) metaEl.textContent = room.sizeSqm + ' m² · ' + room.adults + ' dewasa · ' + room.bedId + ' · ' + room.viewId;
    if (ratesEl) ratesEl.innerHTML =
      '<div style="display:flex;justify-content:space-between"><span>Normal (Min–Kam)</span><span class="font-mono-data">' + window.KalunaStore.formatIDR(room.priceNormal) + '</span></div>'
      + '<div style="display:flex;justify-content:space-between"><span>Akhir Pekan (Jum–Sab)</span><span class="font-mono-data">' + window.KalunaStore.formatIDR(room.priceWeekend) + '</span></div>'
      + '<div style="display:flex;justify-content:space-between"><span>Musim Ramai</span><span class="font-mono-data">' + window.KalunaStore.formatIDR(room.pricePeak) + '</span></div>';
  }
})();
