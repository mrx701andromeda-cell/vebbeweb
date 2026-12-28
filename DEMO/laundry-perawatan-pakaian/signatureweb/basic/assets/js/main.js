/* ==========================================================================
   SERAT STUDIO — PURE VANILLA JS INTERACTION ENGINE
   Features: Bilingual ID/EN persistence (localStorage: serat_lang),
   Floating Glass Header state, Mobile Sheet Drawer, Lightbox Gallery,
   Persistent Rail Service Filter + Search, Care Detail Switcher,
   Interactive Demo Price Estimator, Accordion, Pickup Form Simulation.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'serat_lang';
  const IS_SUBPAGE = window.location.pathname.includes('/pages/');
  const BASE = IS_SUBPAGE ? '../' : '';
  const IMG_BASE = BASE + 'assets/images/';
  const PAGES_BASE = IS_SUBPAGE ? '' : 'pages/';

  let currentLang = (() => {
    try {
      const s = localStorage.getItem(STORAGE_KEY);
      if (s === 'id' || s === 'en') return s;
    } catch (e) {}
    return 'id';
  })();

  let serviceFilter = 'all';
  let serviceSearch = '';
  let activeCareId = null;
  let lbIndex = 0;

  function t(key) {
    return (window.SERAT_I18N && window.SERAT_I18N[currentLang] && window.SERAT_I18N[currentLang][key]) || key;
  }

  function formatIdr(n) {
    return t('currency') + (currentLang === 'id' ? n.toLocaleString('id-ID') : n.toLocaleString('en-US'));
  }

  function esc(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function waUrl(msg) {
    const phone = (window.SERAT_CONFIG && window.SERAT_CONFIG.whatsappNumber) || '6281300000083';
    return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(msg);
  }

  function applyLang() {
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.getAttribute('data-i18n'));
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });

    const page = document.body.getAttribute('data-page');
    if (page && window.SERAT_I18N[currentLang]['meta.' + page + '.title']) {
      document.title = t('meta.' + page + '.title');
      const md = document.querySelector('meta[name="description"]');
      if (md) md.setAttribute('content', t('meta.' + page + '.desc'));
    }

    document.querySelectorAll('[data-lang-btn]').forEach((b) => {
      const on = b.getAttribute('data-lang-btn') === currentLang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    document.querySelectorAll('[data-gal-idx]').forEach((img) => {
      const item = window.SERAT_GALLERY[parseInt(img.getAttribute('data-gal-idx'), 10)];
      if (!item) return;
      img.alt = currentLang === 'id' ? `${item.idTitle} — ${item.idNote}` : `${item.enTitle} — ${item.enNote}`;
    });

    document.querySelectorAll('[data-gal-cap]').forEach((el) => {
      const item = window.SERAT_GALLERY[parseInt(el.getAttribute('data-gal-cap'), 10)];
      if (!item) return;
      el.textContent = currentLang === 'id' ? item.idTitle : item.enTitle;
    });

    const fab = document.getElementById('fab-wa-link');
    if (fab) {
      fab.href = waUrl(
        currentLang === 'id'
          ? 'Halo Serat Studio, saya ingin menanyakan layanan laundry dan jadwal jemput.'
          : 'Hello Serat Studio, I would like to ask about laundry care and pickup slots.'
      );
    }

    renderHomePopular();
    renderServicesCatalog();
    renderCareDetail();
    renderPriceTables();
    updateEstimator();
  }

  function setLang(lang) {
    if (lang !== 'id' && lang !== 'en') return;
    currentLang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    applyLang();
  }

  function serviceCardHtml(s) {
    const d = s[currentLang];
    const gIdx = window.SERAT_GALLERY.findIndex((g) => g.file === s.image);
    return `
      <article class="service-card reveal is-visible">
        <div class="gallery-media">
          <img src="${IMG_BASE}${esc(s.image)}" alt="${esc(d.alt)}" loading="lazy" width="600" height="450">
          <div class="gallery-float-meta">
            <span class="tiny-meta" style="color:var(--slate-900);">${esc(s.code)} · ${esc(currentLang === 'id' ? s.etaId : s.etaEn)}</span>
            <button type="button" class="gallery-zoom-btn" data-lb="${gIdx >= 0 ? gIdx : 0}" aria-label="${esc(t('zoom.aria'))}: ${esc(d.name)}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
            </button>
          </div>
        </div>
        <div class="service-card-body">
          <h3 class="title-card"><a href="${PAGES_BASE}detail-perawatan.html?layanan=${encodeURIComponent(s.id)}">${esc(d.name)}</a></h3>
          <p>${esc(d.desc)}</p>
          <div class="service-card-foot">
            <span class="price-mono">${esc(formatIdr(s.rate))} ${esc(currentLang === 'id' ? s.unitId : s.unitEn)}</span>
            <a class="link-arrow" href="${PAGES_BASE}detail-perawatan.html?layanan=${encodeURIComponent(s.id)}">${esc(t('home.cardDetail'))}</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderHomePopular() {
    const grid = document.getElementById('home-services-grid');
    if (!grid) return;
    grid.innerHTML = window.SERAT_SERVICES.filter((s) => s.popular).slice(0, 3).map(serviceCardHtml).join('');
  }

  function renderServicesCatalog() {
    const grid = document.getElementById('services-catalog-grid');
    if (!grid) return;

    document.querySelectorAll('[data-srv-filter]').forEach((btn) => {
      const on = btn.getAttribute('data-srv-filter') === serviceFilter;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    let list = window.SERAT_SERVICES.slice();
    if (serviceFilter !== 'all') list = list.filter((s) => s.category === serviceFilter);
    if (serviceSearch.trim()) {
      const q = serviceSearch.trim().toLowerCase();
      list = list.filter((s) => {
        const d = s[currentLang];
        return d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q) || s.code.toLowerCase().includes(q);
      });
    }

    const cnt = document.getElementById('srv-count');
    if (cnt) cnt.textContent = `${t('srv.countPrefix')} ${list.length} ${t('srv.countSuffix')}`;

    if (!list.length) {
      grid.innerHTML = `
        <div class="glass-panel" style="grid-column:1/-1;text-align:center;">
          <h3 class="title-card">${esc(t('srv.emptyTitle'))}</h3>
          <p class="lead" style="margin:10px auto 18px;">${esc(t('srv.emptyDesc'))}</p>
          <button type="button" class="btn btn-lime" id="srv-reset-btn">${esc(t('srv.reset'))}</button>
        </div>
      `;
      const rb = document.getElementById('srv-reset-btn');
      if (rb) {
        rb.addEventListener('click', () => {
          serviceFilter = 'all';
          serviceSearch = '';
          const inp = document.getElementById('srv-search');
          if (inp) inp.value = '';
          renderServicesCatalog();
        });
      }
      return;
    }

    grid.innerHTML = list.map(serviceCardHtml).join('');
  }

  function renderCareDetail() {
    const mount = document.getElementById('care-detail-mount');
    if (!mount) return;
    if (!activeCareId) {
      const param = new URLSearchParams(window.location.search).get('layanan');
      activeCareId = (window.SERAT_SERVICES.find((s) => s.id === param) || window.SERAT_SERVICES[0]).id;
    }
    const s = window.SERAT_SERVICES.find((x) => x.id === activeCareId) || window.SERAT_SERVICES[0];
    const d = s[currentLang];

    const rail = document.getElementById('care-rail-list');
    if (rail) {
      rail.innerHTML = window.SERAT_SERVICES.map((item) => {
        const on = item.id === s.id ? 'is-active' : '';
        return `<a class="rail-btn ${on}" href="detail-perawatan.html?layanan=${encodeURIComponent(item.id)}"><span>${esc(item[currentLang].name)}</span><span class="tiny-meta">${esc(item.code)}</span></a>`;
      }).join('');
    }

    const ht = document.getElementById('care-hero-title');
    if (ht) ht.textContent = d.name;

    const msg =
      currentLang === 'id'
        ? `Halo Serat Studio, saya ingin memesan layanan ${d.name} (${s.code}).`
        : `Hello Serat Studio, I would like to book ${d.name} (${s.code}).`;

    mount.innerHTML = `
      <div class="glass-panel" style="display:flex;flex-direction:column;gap:24px;">
        <div class="gallery-card">
          <div class="gallery-media ratio-wide">
            <img id="care-main-img" src="${IMG_BASE}${esc(s.gallery[0])}" alt="${esc(d.alt)}" width="1200" height="675">
            <div class="gallery-float-meta">
              <span class="tiny-meta" style="color:var(--slate-900);">${esc(s.code)} · ${esc(formatIdr(s.rate))} ${esc(currentLang === 'id' ? s.unitId : s.unitEn)}</span>
              <button type="button" class="gallery-zoom-btn" data-lb="${window.SERAT_GALLERY.findIndex((g) => g.file === s.gallery[0])}" aria-label="${esc(t('zoom.aria'))}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
              </button>
            </div>
          </div>
        </div>

        <div class="grid-3" style="gap:12px;">
          ${s.gallery
            .map(
              (file, i) => `
              <button type="button" class="gallery-card care-thumb" data-src="${IMG_BASE}${esc(file)}" style="padding:0;cursor:pointer;border:${i === 0 ? '2px solid var(--slate-900)' : '1px solid rgba(31,43,51,0.1)'};">
                <img src="${IMG_BASE}${esc(file)}" alt="${esc(d.alt)}" style="aspect-ratio:4/3;object-fit:cover;">
              </button>
            `
            )
            .join('')}
        </div>

        <div>
          <span class="tiny-meta">${esc(s.code)}</span>
          <h2 class="title-section" style="margin:6px 0 12px;">${esc(d.name)}</h2>
          <p class="lead" style="margin:0;">${esc(d.longDesc)}</p>
        </div>

        <div class="table-panel">
          <table class="rate-table">
            <tbody>
              <tr><th>${esc(t('care.fabricsLabel'))}</th><td>${esc(d.fabrics)}</td></tr>
              <tr><th>${esc(t('care.methodLabel'))}</th><td>${esc(d.method)}</td></tr>
              <tr><th>${esc(t('care.etaLabel'))}</th><td>${esc(currentLang === 'id' ? s.etaId : s.etaEn)}</td></tr>
              <tr><th>${esc(t('care.minLabel'))}</th><td>${esc(currentLang === 'id' ? s.minId : s.minEn)}</td></tr>
            </tbody>
          </table>
        </div>

        <div>
          <h3 class="title-card" style="margin-bottom:10px;">${esc(t('care.notesTitle'))}</h3>
          <ul style="margin:0;padding-left:18px;color:var(--slate-700);display:flex;flex-direction:column;gap:6px;">
            ${d.notes.map((n) => `<li>${esc(n)}</li>`).join('')}
          </ul>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:12px;">
          <a class="btn btn-lime" href="${waUrl(msg)}" target="_blank" rel="noopener noreferrer">${esc(t('care.waCta'))}</a>
          <a class="btn btn-glass" href="harga.html">${esc(t('care.priceLink'))}</a>
        </div>
      </div>
    `;
  }

  function renderPriceTables() {
    const keys = ['kiloan', 'satuan', 'sepatu', 'tambahan'];
    keys.forEach((k) => {
      const tb = document.getElementById('rate-body-' + k);
      if (!tb) return;
      tb.innerHTML = window.SERAT_PRICE_TABLES[k]
        .map(
          (row) => `
          <tr>
            <td>${esc(currentLang === 'id' ? row.idName : row.enName)}</td>
            <td>${esc(currentLang === 'id' ? row.etaId : row.etaEn)}</td>
            <td>${esc(formatIdr(row.price))} ${esc(row.unit)}</td>
          </tr>
        `
        )
        .join('');
    });

    const sel = document.getElementById('est-service');
    if (sel) {
      const prev = sel.value || 'cuci-kiloan';
      sel.innerHTML = window.SERAT_SERVICES.map(
        (s) => `<option value="${esc(s.id)}" ${s.id === prev ? 'selected' : ''}>${esc(s[currentLang].name)} (${esc(formatIdr(s.rate))} ${esc(currentLang === 'id' ? s.unitId : s.unitEn)})</option>`
      ).join('');
    }
  }

  function updateEstimator() {
    const sel = document.getElementById('est-service');
    const qtyEl = document.getElementById('est-qty');
    const stainEl = document.getElementById('est-stain');
    const out = document.getElementById('est-total');
    const waBtn = document.getElementById('est-wa-link');
    if (!sel || !qtyEl || !out) return;

    const srv = window.SERAT_SERVICES.find((s) => s.id === sel.value) || window.SERAT_SERVICES[0];
    const qty = Math.max(1, parseInt(qtyEl.value, 10) || 1);
    const stainFee = stainEl && stainEl.checked ? 15000 : 0;
    const total = srv.rate * qty + stainFee;

    out.textContent = formatIdr(total);
    if (waBtn) {
      const msg =
        currentLang === 'id'
          ? `Halo Serat Studio, saya ingin menanyakan estimasi ${srv[currentLang].name} (${qty} ${srv.unitId.replace('/ ', '')}) = ${formatIdr(total)}.`
          : `Hello Serat Studio, I would like to ask about an estimate for ${srv[currentLang].name} (${qty} ${srv.unitEn.replace('/ ', '')}) = ${formatIdr(total)}.`;
      waBtn.href = waUrl(msg);
    }
  }

  function openLightbox(idx) {
    const list = window.SERAT_GALLERY;
    if (!list || !list.length) return;
    lbIndex = (idx + list.length) % list.length;
    const item = list[lbIndex];

    let lb = document.getElementById('serat-lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'serat-lightbox';
      lb.className = 'lightbox';
      lb.setAttribute('role', 'dialog');
      lb.setAttribute('aria-modal', 'true');
      lb.innerHTML = `
        <div class="lightbox-dialog">
          <div class="lightbox-stage"><img id="slb-img" src="" alt=""></div>
          <div class="lightbox-bar">
            <div>
              <div class="tiny-meta" id="slb-code"></div>
              <div id="slb-title" style="font-family:var(--font-display);font-size:19px;font-weight:700;"></div>
              <div class="tiny-meta" id="slb-note"></div>
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="lb-btn" id="slb-prev" aria-label="Previous">&larr;</button>
              <button type="button" class="lb-btn" id="slb-next" aria-label="Next">&rarr;</button>
              <button type="button" class="lb-btn" id="slb-close" aria-label="Close">×</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(lb);
      lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
      lb.querySelector('#slb-prev').addEventListener('click', () => openLightbox(lbIndex - 1));
      lb.querySelector('#slb-next').addEventListener('click', () => openLightbox(lbIndex + 1));
      lb.querySelector('#slb-close').addEventListener('click', closeLightbox);
    }

    lb.querySelector('#slb-img').src = IMG_BASE + item.file;
    lb.querySelector('#slb-img').alt = currentLang === 'id' ? item.idTitle : item.enTitle;
    lb.querySelector('#slb-code').textContent = item.code;
    lb.querySelector('#slb-title').textContent = currentLang === 'id' ? item.idTitle : item.enTitle;
    lb.querySelector('#slb-note').textContent = currentLang === 'id' ? item.idNote : item.enNote;
    lb.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const lb = document.getElementById('serat-lightbox');
    if (lb) lb.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  document.addEventListener('DOMContentLoaded', () => {
    const initCat = new URLSearchParams(window.location.search).get('kategori');
    if (initCat && ['all', 'kiloan', 'satuan', 'dryclean', 'setrika', 'sepatu'].includes(initCat)) {
      serviceFilter = initCat;
    }

    applyLang();

    document.addEventListener('click', (e) => {
      const langBtn = e.target.closest('[data-lang-btn]');
      if (langBtn) { setLang(langBtn.getAttribute('data-lang-btn')); return; }

      const lbBtn = e.target.closest('[data-lb]');
      if (lbBtn) { openLightbox(parseInt(lbBtn.getAttribute('data-lb'), 10) || 0); return; }

      const fBtn = e.target.closest('[data-srv-filter]');
      if (fBtn) { serviceFilter = fBtn.getAttribute('data-srv-filter'); renderServicesCatalog(); return; }

      const th = e.target.closest('.care-thumb');
      if (th) {
        const main = document.getElementById('care-main-img');
        if (main) main.src = th.getAttribute('data-src');
        document.querySelectorAll('.care-thumb').forEach((el) => { el.style.border = '1px solid rgba(31,43,51,0.1)'; });
        th.style.border = '2px solid var(--slate-900)';
        return;
      }

      const acc = e.target.closest('.accordion-trigger');
      if (acc) {
        const item = acc.closest('.accordion-item');
        const on = item.classList.toggle('is-open');
        acc.setAttribute('aria-expanded', on ? 'true' : 'false');
      }
    });

    const srch = document.getElementById('srv-search');
    if (srch) srch.addEventListener('input', (e) => { serviceSearch = e.target.value; renderServicesCatalog(); });

    ['est-service', 'est-qty', 'est-stain'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', updateEstimator);
      if (el) el.addEventListener('change', updateEstimator);
    });

    const drawer = document.getElementById('mobile-drawer');
    const openB = document.getElementById('menu-toggle-btn');
    const closeB = document.getElementById('drawer-close-btn');
    function setDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle('is-open', open);
      if (openB) openB.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    }
    if (openB) openB.addEventListener('click', () => setDrawer(true));
    if (closeB) closeB.addEventListener('click', () => setDrawer(false));
    if (drawer) drawer.addEventListener('click', (e) => { if (e.target === drawer) setDrawer(false); });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeLightbox(); setDrawer(false); }
      else if (document.getElementById('serat-lightbox')?.classList.contains('is-open')) {
        if (e.key === 'ArrowRight') openLightbox(lbIndex + 1);
        if (e.key === 'ArrowLeft') openLightbox(lbIndex - 1);
      }
    });

    const header = document.querySelector('.site-header');
    const topBtn = document.getElementById('fab-top-btn');
    window.addEventListener('scroll', () => {
      const y = window.scrollY || 0;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (topBtn) topBtn.classList.toggle('is-visible', y > 400);
    }, { passive: true });
    if (topBtn) topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    const rev = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && rev.length) {
      const io = new IntersectionObserver((ents) => {
        ents.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
        });
      }, { threshold: 0.08 });
      rev.forEach((el) => io.observe(el));
    } else rev.forEach((el) => el.classList.add('is-visible'));

    const pForm = document.getElementById('pickup-form');
    if (pForm) {
      pForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = pForm.querySelector('#pk-name').value.trim();
        const phone = pForm.querySelector('#pk-phone').value.trim();
        const addr = pForm.querySelector('#pk-addr').value.trim();
        const slot = pForm.querySelector('#pk-slot').value;
        const srv = pForm.querySelector('#pk-srv').value;
        const note = pForm.querySelector('#pk-note').value.trim();
        const fb = document.getElementById('pickup-feedback');

        if (name.length < 2 || phone.replace(/\D/g, '').length < 9 || addr.length < 8) {
          fb.className = 'form-feedback is-visible is-error';
          fb.textContent = t('pick.fErr');
          return;
        }

        const msg =
          currentLang === 'id'
            ? `Halo Serat Studio, saya ${name} (${phone}) ingin menjadwalkan jemput.\nAlamat: ${addr}\nJadwal: ${slot}\nLayanan: ${srv}\nCatatan: ${note || '-'}`
            : `Hello Serat Studio, I am ${name} (${phone}) requesting a pickup.\nAddress: ${addr}\nWindow: ${slot}\nService: ${srv}\nNotes: ${note || '-'}`;

        fb.className = 'form-feedback is-visible';
        fb.innerHTML = `
          <strong style="display:block;margin-bottom:6px;">${esc(t('pick.fOkTitle'))}</strong>
          <p style="margin:0 0 12px;">${esc(t('pick.fOkDesc'))}</p>
          <a class="btn btn-lime" href="${waUrl(msg)}" target="_blank" rel="noopener noreferrer">${esc(t('pick.fOkWa'))}</a>
        `;
      });
    }
  });
})();
