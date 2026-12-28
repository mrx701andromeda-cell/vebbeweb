/* ==========================================================================
   JalanJauh Rent — Interactive Frontend Engine
   Handles: Navigation, Bilingual ID/EN, Lightbox, Filters, Tabs, Accordion,
            Testimonial Slider, Cost Estimator, Checklist, Form Validation.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "jj_rent_lang";
  const CFG = window.JJ_CONFIG;
  const GALLERY = window.JJ_GALLERY || [];
  const FLEET = window.JJ_FLEET || [];
  const I18N = window.JJ_I18N || { id: {}, en: {} };

  const isSubpage = window.location.pathname.includes("/pages/");
  const ROOT = isSubpage ? ".." : ".";
  const PAGE_ID = document.body.getAttribute("data-page") || "home";

  function getLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") return saved;
    } catch (_) {}
    return CFG.defaultLang || "id";
  }

  let currentLang = getLang();

  function t(key) {
    const dict = I18N[currentLang] || I18N.id || {};
    return dict[key] !== undefined ? dict[key] : (I18N.id[key] || key);
  }

  function formatRupiah(num) {
    const val = Number(num) || 0;
    const prefix = currentLang === "en" ? "IDR " : "Rp";
    return prefix + val.toLocaleString("id-ID");
  }

  function buildWaUrl(customMessage) {
    const msg =
      customMessage ||
      (currentLang === "en"
        ? "Hello JalanJauh Rent, I would like to check vehicle availability."
        : "Halo JalanJauh Rent, saya ingin menanyakan ketersediaan unit kendaraan.");
    return `https://wa.me/${CFG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }

  function getLogoSvg() {
    return `<svg viewBox="0 0 64 64" width="36" height="36" aria-hidden="true" style="display:block;border-radius:11px">
      <rect x="2" y="2" width="60" height="60" rx="16" fill="#4A0E17"/>
      <rect x="6" y="6" width="52" height="52" rx="12" fill="none" stroke="#B9975B" stroke-width="1.75" stroke-opacity="0.72"/>
      <path d="M22 18V36C22 41.5 18.5 45 13.5 45" fill="none" stroke="#F4EFE6" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M36 18V37C36 42.2 31.8 46.5 26.5 46.5C24.2 46.5 22.1 45.7 20.4 44.3" fill="none" stroke="#D5BA84" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="46" cy="24" r="4.5" fill="#B9975B"/>
      <path d="M46 31V45" stroke="#F4EFE6" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`;
  }

  /* Page navigation mapping (all 10 pages reachable in 1 click) */
  const PRIMARY_NAV = [
    { id: "home", href: `${ROOT}/index.html`, labelKey: "nav_home" },
    { id: "catalog", href: `${ROOT}/pages/katalog-kendaraan.html`, labelKey: "nav_catalog" },
    { id: "packages", href: `${ROOT}/pages/paket-sewa.html`, labelKey: "nav_packages" },
    { id: "shuttle", href: `${ROOT}/pages/antar-jemput.html`, labelKey: "nav_shuttle" },
    { id: "area", href: `${ROOT}/pages/area-layanan.html`, labelKey: "nav_area" }
  ];

  const DROPDOWN_NAV = [
    { id: "about", href: `${ROOT}/pages/tentang.html`, labelKey: "nav_about" },
    { id: "detail", href: `${ROOT}/pages/detail-kendaraan.html`, labelKey: "nav_detail" },
    { id: "terms", href: `${ROOT}/pages/syarat-penyewaan.html`, labelKey: "nav_terms" },
    { id: "guide", href: `${ROOT}/pages/panduan-penyewaan.html`, labelKey: "nav_guide" },
    { id: "safety", href: `${ROOT}/pages/asuransi-keamanan.html`, labelKey: "nav_safety" }
  ];

  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;
    const isDropdownActive = DROPDOWN_NAV.some((item) => item.id === PAGE_ID);

    mount.innerHTML = `
      <a class="skip-link" href="#main-content" data-i18n="skip_link">${t("skip_link")}</a>
      <div class="header-shell">
        <a class="brand-link" href="${ROOT}/index.html" aria-label="${CFG.brandName}">
          <span class="brand-mark">${getLogoSvg()}</span>
          <span class="brand-wordmark">${CFG.brandName}</span>
        </a>

        <nav class="desktop-nav" aria-label="Primary">
          ${PRIMARY_NAV.map(
            (item) => `<a class="nav-link ${PAGE_ID === item.id ? "is-active" : ""}" href="${item.href}" ${PAGE_ID === item.id ? 'aria-current="page"' : ""}>${t(item.labelKey)}</a>`
          ).join("")}
          <div class="nav-dropdown" data-dropdown>
            <button type="button" class="nav-link ${isDropdownActive ? "is-active" : ""}" aria-expanded="false" aria-haspopup="true" data-dropdown-btn>
              <span>${t("nav_more")}</span>
              <svg class="caret-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
            </button>
            <div class="nav-dropdown-menu" role="menu">
              ${DROPDOWN_NAV.map(
                (item) => `<a class="dropdown-item ${PAGE_ID === item.id ? "is-active" : ""}" role="menuitem" href="${item.href}" ${PAGE_ID === item.id ? 'aria-current="page"' : ""}>${t(item.labelKey)}<span aria-hidden="true">→</span></a>`
              ).join("")}
            </div>
          </div>
        </nav>

        <div class="header-actions">
          <div class="lang-switch" role="group" aria-label="Language switcher">
            <button type="button" class="lang-btn ${currentLang === "id" ? "is-active" : ""}" data-lang-switch="id" aria-pressed="${currentLang === "id"}">ID</button>
            <button type="button" class="lang-btn ${currentLang === "en" ? "is-active" : ""}" data-lang-switch="en" aria-pressed="${currentLang === "en"}">EN</button>
          </div>
          <a class="btn btn-primary btn-sm header-cta" href="${ROOT}/pages/katalog-kendaraan.html">${t("nav_cta")}</a>
          <button type="button" class="mobile-toggle" data-mobile-open aria-label="Open menu" aria-expanded="false" aria-controls="mobile-drawer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </div>
    `;

    let drawerRoot = document.getElementById("mobile-drawer-root");
    if (!drawerRoot) {
      drawerRoot = document.createElement("div");
      drawerRoot.id = "mobile-drawer-root";
      document.body.appendChild(drawerRoot);
    }

    drawerRoot.innerHTML = `
      <div class="mobile-backdrop" data-mobile-backdrop></div>
      <aside class="mobile-drawer" id="mobile-drawer" aria-hidden="true" aria-label="Mobile navigation">
        <div class="mobile-drawer-head">
          <a class="brand-link" href="${ROOT}/index.html">
            <span class="brand-mark">${getLogoSvg()}</span>
            <span class="brand-wordmark">${CFG.brandName}</span>
          </a>
          <button type="button" class="mobile-close" data-mobile-close aria-label="Close menu">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>

        <div>
          <div class="mobile-group-label">${t("mobile_group_fleet")}</div>
          <div class="mobile-nav-list">
            ${PRIMARY_NAV.map(
              (item) => `<a class="mobile-nav-link ${PAGE_ID === item.id ? "is-active" : ""}" href="${item.href}">${t(item.labelKey)}<span aria-hidden="true">→</span></a>`
            ).join("")}
          </div>
        </div>

        <div>
          <div class="mobile-group-label">${t("mobile_group_info")}</div>
          <div class="mobile-nav-list">
            ${DROPDOWN_NAV.map(
              (item) => `<a class="mobile-nav-link ${PAGE_ID === item.id ? "is-active" : ""}" href="${item.href}">${t(item.labelKey)}<span aria-hidden="true">→</span></a>`
            ).join("")}
          </div>
        </div>

        <div style="margin-top:auto;display:grid;gap:10px;padding-top:14px;border-top:1px solid var(--oxblood-border)">
          <a class="btn btn-primary" href="${buildWaUrl()}" target="_blank" rel="noopener noreferrer">${t("btn_ask_wa")}</a>
        </div>
      </aside>
    `;

    bindHeaderEvents();
  }

  let globalEscBound = false;
  function bindHeaderEvents() {
    document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-lang-switch");
        if (next && next !== currentLang) {
          currentLang = next;
          try {
            localStorage.setItem(STORAGE_KEY, next);
          } catch (_) {}
          applyLanguage(true);
        }
      });
    });

    const dropdown = document.querySelector("[data-dropdown]");
    const dropBtn = document.querySelector("[data-dropdown-btn]");
    if (dropdown && dropBtn) {
      dropBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = dropdown.classList.toggle("is-open");
        dropBtn.setAttribute("aria-expanded", String(open));
      });
    }

    const openBtn = document.querySelector("[data-mobile-open]");
    const closeBtn = document.querySelector("[data-mobile-close]");
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.querySelector("[data-mobile-backdrop]");

    function setDrawer(open) {
      const d = document.getElementById("mobile-drawer");
      const b = document.querySelector("[data-mobile-backdrop]");
      const o = document.querySelector("[data-mobile-open]");
      if (!d || !b) return;
      d.classList.toggle("is-open", open);
      b.classList.toggle("is-open", open);
      d.setAttribute("aria-hidden", String(!open));
      if (o) o.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    setDrawer(false);
    if (openBtn) openBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    if (backdrop) backdrop.addEventListener("click", () => setDrawer(false));

    if (!globalEscBound) {
      globalEscBound = true;
      document.addEventListener("click", (e) => {
        const dd = document.querySelector("[data-dropdown]");
        const db = document.querySelector("[data-dropdown-btn]");
        if (dd && db && !dd.contains(e.target)) {
          dd.classList.remove("is-open");
          db.setAttribute("aria-expanded", "false");
        }
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          setDrawer(false);
          const dd = document.querySelector("[data-dropdown]");
          const db = document.querySelector("[data-dropdown-btn]");
          if (dd && db) {
            dd.classList.remove("is-open");
            db.setAttribute("aria-expanded", "false");
          }
        }
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;
    const address = currentLang === "en" ? CFG.addressEn : CFG.addressId;
    const hours = currentLang === "en" ? CFG.hoursEn : CFG.hoursId;

    mount.innerHTML = `
      <div class="footer-shell">
        <div class="footer-grid">
          <div class="footer-brand-col">
            <a class="brand-link" href="${ROOT}/index.html" style="margin-bottom:14px">
              <span class="brand-mark">${getLogoSvg()}</span>
              <span class="brand-wordmark" style="color:var(--ink-on-dark)">${CFG.brandName}</span>
            </a>
            <p style="font-size:0.9rem;color:var(--ink-on-dark-muted);max-width:34ch;line-height:1.65">${t("footer_tagline")}</p>
            <div class="social-row">
              <a class="social-link" href="${CFG.socials.instagram}" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a class="social-link" href="${CFG.socials.tiktok}" target="_blank" rel="noopener noreferrer">TikTok</a>
              <a class="social-link" href="${CFG.socials.facebook}" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a class="social-link" href="${CFG.socials.youtube}" target="_blank" rel="noopener noreferrer">YouTube</a>
            </div>
          </div>

          <div class="footer-links-col">
            <div class="footer-title">${t("footer_col_fleet")}</div>
            <ul class="footer-links">
              ${PRIMARY_NAV.map((item) => `<li><a href="${item.href}">${t(item.labelKey)}</a></li>`).join("")}
            </ul>
          </div>

          <div class="footer-links-col">
            <div class="footer-title">${t("footer_col_info")}</div>
            <ul class="footer-links">
              ${DROPDOWN_NAV.map((item) => `<li><a href="${item.href}">${t(item.labelKey)}</a></li>`).join("")}
            </ul>
          </div>

          <div class="footer-contact-col">
            <div class="footer-title">${t("footer_col_contact")}</div>
            <div style="display:grid;gap:8px;font-size:0.88rem;color:var(--ink-on-dark-muted);margin-bottom:14px">
              <span>${address}</span>
              <span class="tabular">${CFG.phoneDisplay} · ${CFG.email}</span>
              <span>${t("footer_hours_label")}: ${hours}</span>
            </div>
            <div class="footer-note-box">${t("footer_demo_note")}</div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>${t("footer_copyright")}</span>
          <span>${t("footer_built")}</span>
        </div>
      </div>
    `;
  }

  function renderFloating() {
    let stack = document.getElementById("floating-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.id = "floating-stack";
      stack.className = "floating-stack";
      document.body.appendChild(stack);
    }
    stack.innerHTML = `
      <button type="button" class="fab-top" id="fab-top" aria-label="${t("back_to_top")}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6"/></svg>
      </button>
      <a class="fab-wa" href="${buildWaUrl()}" target="_blank" rel="noopener noreferrer" aria-label="${t("wa_float")}">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        <span class="fab-wa-label">${t("wa_float")}</span>
      </a>
    `;

    const topBtn = document.getElementById("fab-top");
    if (topBtn) {
      topBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      if (window.scrollY > 300) topBtn.classList.add("is-visible");
    }
  }

  /* Lightbox Modal */
  let lbIndex = 0;
  function ensureLightbox() {
    let modal = document.getElementById("lightbox-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "lightbox-modal";
      modal.className = "lightbox-modal";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-hidden", "true");
      modal.innerHTML = `
        <div class="lightbox-dialog">
          <div class="lightbox-img-wrap">
            <img id="lb-img" src="" alt="" />
            <button type="button" class="lightbox-close" id="lb-close" aria-label="Close">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
            <button type="button" class="lightbox-nav lightbox-prev" id="lb-prev" aria-label="Previous">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button type="button" class="lightbox-nav lightbox-next" id="lb-next" aria-label="Next">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
          <div class="lightbox-bar">
            <div>
              <div id="lb-title" style="font-family:var(--font-display);font-weight:700;font-size:1.05rem"></div>
              <div id="lb-caption" style="font-size:0.86rem;color:var(--ink-on-dark-muted);margin-top:2px"></div>
            </div>
            <div id="lb-counter" class="tabular" style="font-size:0.84rem;color:var(--gold-soft);white-space:nowrap"></div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeLightbox();
      });
      document.getElementById("lb-close").addEventListener("click", closeLightbox);
      document.getElementById("lb-prev").addEventListener("click", () => stepLightbox(-1));
      document.getElementById("lb-next").addEventListener("click", () => stepLightbox(1));
      document.addEventListener("keydown", (e) => {
        if (!modal.classList.contains("is-open")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
      });
    }
    return modal;
  }

  function updateLightboxView() {
    const item = GALLERY[lbIndex];
    if (!item) return;
    const img = document.getElementById("lb-img");
    img.src = `${ROOT}/assets/images/${item.file}`;
    img.alt = item.alt[currentLang] || item.alt.id;
    document.getElementById("lb-title").textContent = item.title[currentLang] || item.title.id;
    document.getElementById("lb-caption").textContent = item.caption[currentLang] || item.caption.id;
    document.getElementById("lb-counter").textContent = `${lbIndex + 1} / ${GALLERY.length}`;
    document.getElementById("lb-close").setAttribute("aria-label", t("lightbox_close"));
    document.getElementById("lb-prev").setAttribute("aria-label", t("lightbox_prev"));
    document.getElementById("lb-next").setAttribute("aria-label", t("lightbox_next"));
  }

  function openLightbox(photoIdOrFile) {
    const idx = GALLERY.findIndex((g) => g.id === photoIdOrFile || g.file === photoIdOrFile);
    lbIndex = idx >= 0 ? idx : 0;
    const modal = ensureLightbox();
    updateLightboxView();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const modal = document.getElementById("lightbox-modal");
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function stepLightbox(dir) {
    lbIndex = (lbIndex + dir + GALLERY.length) % GALLERY.length;
    updateLightboxView();
  }

  function bindLightboxTriggers() {
    document.querySelectorAll("[data-lightbox]").forEach((el) => {
      if (el.dataset.lbBound === "1") return;
      el.dataset.lbBound = "1";
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openLightbox(el.getAttribute("data-lightbox"));
      });
    });
  }

  /* Image Fallback Handler (Zero-Broken-Image Policy) */
  function bindImageFallbacks() {
    document.querySelectorAll("img").forEach((img) => {
      if (img.dataset.fbBound === "1") return;
      img.dataset.fbBound = "1";
      img.addEventListener("error", () => {
        const parent = img.parentElement;
        if (!parent) return;
        const alt = img.alt || CFG.brandName;
        img.style.display = "none";
        if (!parent.querySelector(".photo-fallback")) {
          const fb = document.createElement("div");
          fb.className = "photo-fallback";
          fb.innerHTML = `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="m21 15-5-5L5 19"/></svg><span>${alt}</span>`;
          parent.appendChild(fb);
        }
      });
    });
  }

  /* Shared Fleet Card Markup */
  function vehicleCardHtml(v, spanClass) {
    const gItem = GALLERY.find((g) => g.id === v.altKey);
    const alt = gItem ? (gItem.alt[currentLang] || gItem.alt.id) : v.name[currentLang];
    const detailHref = `${ROOT}/pages/detail-kendaraan.html?unit=${v.slug}`;
    return `
      <article class="bento-card bento-card-solid bento-card-hover vehicle-card ${spanClass || "span-4"} reveal is-visible">
        <a href="${detailHref}" class="photo-frame-wrap" aria-label="${v.name[currentLang]}">
          <div class="photo-frame">
            <img src="${ROOT}/assets/images/${v.image}" alt="${alt}" loading="lazy" width="680" height="376" />
          </div>
        </a>
        <div>
          <div class="meta-line" style="margin-bottom:6px">
            <span>${v.tier[currentLang]}</span>
          </div>
          <h3 class="card-title"><a href="${detailHref}">${v.name[currentLang]}</a></h3>
          <p class="muted" style="font-size:0.9rem;margin-top:6px">${v.summary[currentLang]}</p>
        </div>
        <div class="vehicle-specs-row">
          <div class="spec-cell">
            <strong>${t("lbl_capacity")}</strong>
            <span>${v.capacity[currentLang].replace(" Penumpang", " pax").replace(" Passengers", " pax").replace(" Pengendara", " pax").replace(" Riders", " pax")}</span>
          </div>
          <div class="spec-cell">
            <strong>${t("lbl_transmission")}</strong>
            <span>${v.transmission === "matic" ? (currentLang === "en" ? "Auto" : "Matic") : "Manual"}</span>
          </div>
          <div class="spec-cell">
            <strong>${t("lbl_deposit")}</strong>
            <span>${formatRupiah(v.deposit)}</span>
          </div>
        </div>
        <div class="vehicle-price-row">
          <div>
            <span class="price-figure">${formatRupiah(v.priceDaily)}</span>
            <span class="price-unit">${t("lbl_per_day")}</span>
          </div>
          <a class="btn btn-outline btn-sm" href="${detailHref}">${t("btn_view_detail")}</a>
        </div>
      </article>
    `;
  }

  /* Page Module: Home Featured Grid & Gallery */
  function renderHomeDynamic() {
    const feat = document.getElementById("home-featured-grid");
    if (feat) {
      const picks = [
        { slug: "mpv-keluarga", span: "span-6" },
        { slug: "compact-suv", span: "span-6" },
        { slug: "sedan-eksekutif", span: "span-4" },
        { slug: "van-wisata", span: "span-4" },
        { slug: "city-hatchback", span: "span-4" }
      ];
      feat.innerHTML = picks
        .map((p) => {
          const v = FLEET.find((item) => item.slug === p.slug);
          return v ? vehicleCardHtml(v, p.span) : "";
        })
        .join("");
    }

    const gal = document.getElementById("home-gallery-grid");
    if (gal) {
      /* Menampilkan 10 foto lengkap dengan span bento variatif */
      gal.innerHTML = GALLERY.map((item, idx) => {
        const span =
          idx === 0 ? "span-8" :
          idx === 1 ? "span-4" :
          idx === 5 ? "span-6" :
          idx === 6 ? "span-6" :
          "span-4";
        return `
          <button type="button" class="lightbox-trigger ${span}" data-lightbox="${item.id}" aria-label="${item.title[currentLang]}">
            <div class="photo-frame gallery-card-frame ${idx === 0 ? "is-featured" : ""}">
              <img src="${ROOT}/assets/images/${item.file}" alt="${item.alt[currentLang]}" loading="lazy" width="680" height="376" />
              <div class="photo-scrim"></div>
              <div class="photo-caption-overlay">
                <div style="font-family:var(--font-display);font-weight:700;font-size:1rem">${item.title[currentLang]}</div>
                <div style="font-size:0.82rem;color:var(--ink-on-dark-muted);margin-top:2px">${item.caption[currentLang]}</div>
              </div>
            </div>
          </button>
        `;
      }).join("");
    }
  }

  /* Page Module: Catalog Filters */
  let catType = "all";
  let catTrans = "all";
  function renderCatalog() {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    const filtered = FLEET.filter((v) => {
      const okType = catType === "all" || v.category === catType;
      const okTrans = catTrans === "all" || v.transmission === catTrans;
      return okType && okTrans;
    });

    const countEl = document.getElementById("catalog-count");
    if (countEl) {
      countEl.textContent = `${filtered.length} ${t("cat_count_suffix")}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="bento-card bento-card-sand span-12" style="text-align:center;padding:38px 24px">
          <p style="font-weight:600;margin-bottom:14px">${t("cat_empty")}</p>
          <button type="button" class="btn btn-primary btn-sm" id="reset-cat-btn">${t("btn_reset_filter")}</button>
        </div>
      `;
      const rb = document.getElementById("reset-cat-btn");
      if (rb) {
        rb.addEventListener("click", () => {
          catType = "all";
          catTrans = "all";
          syncFilterButtons();
          renderCatalog();
        });
      }
      return;
    }

    grid.innerHTML = filtered.map((v, i) => vehicleCardHtml(v, i === 0 && filtered.length >= 4 ? "span-6" : i === 1 && filtered.length >= 4 ? "span-6" : "span-4")).join("");
    bindImageFallbacks();
  }

  function syncFilterButtons() {
    document.querySelectorAll("[data-filter-type]").forEach((b) => {
      const act = b.getAttribute("data-filter-type") === catType;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-pressed", String(act));
    });
    document.querySelectorAll("[data-filter-trans]").forEach((b) => {
      const act = b.getAttribute("data-filter-trans") === catTrans;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-pressed", String(act));
    });
  }

  function bindCatalogFilters() {
    document.querySelectorAll("[data-filter-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        catType = btn.getAttribute("data-filter-type");
        syncFilterButtons();
        renderCatalog();
      });
    });
    document.querySelectorAll("[data-filter-trans]").forEach((btn) => {
      btn.addEventListener("click", () => {
        catTrans = btn.getAttribute("data-filter-trans");
        syncFilterButtons();
        renderCatalog();
      });
    });
  }

  /* Page Module: Vehicle Detail */
  function renderVehicleDetail() {
    const mount = document.getElementById("detail-view");
    if (!mount) return;
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("unit") || FLEET[0].slug;
    const unit = FLEET.find((v) => v.slug === slug) || FLEET[0];
    const gItem = GALLERY.find((g) => g.id === unit.altKey);
    const alt = gItem ? gItem.alt[currentLang] : unit.name[currentLang];

    const selector = document.getElementById("unit-selector");
    if (selector) {
      selector.innerHTML = FLEET.map(
        (v) => `<option value="${v.slug}" ${v.slug === unit.slug ? "selected" : ""}>${v.name[currentLang]} — ${formatRupiah(v.priceDaily)} ${t("lbl_per_day")}</option>`
      ).join("");
      if (!selector.dataset.bound) {
        selector.dataset.bound = "1";
        selector.addEventListener("change", () => {
          window.location.search = `?unit=${selector.value}`;
        });
      }
    }

    const waText =
      currentLang === "en"
        ? `Hello JalanJauh Rent, I would like to confirm availability for ${unit.name.en} (${formatRupiah(unit.priceDaily)}/day).`
        : `Halo JalanJauh Rent, saya ingin konfirmasi ketersediaan unit ${unit.name.id} (${formatRupiah(unit.priceDaily)}/hari).`;

    mount.innerHTML = `
      <div class="bento-grid">
        <div class="span-7">
          <button type="button" class="lightbox-trigger photo-frame-wrap" data-lightbox="${unit.altKey}" aria-label="${unit.name[currentLang]}">
            <div class="photo-frame" style="aspect-ratio:16/10">
              <img src="${ROOT}/assets/images/${unit.image}" alt="${alt}" width="680" height="376" />
              <div class="photo-scrim"></div>
              <div class="photo-caption-overlay">
                <div class="meta-line meta-line-light"><span>${unit.tier[currentLang]}</span><span class="meta-sep">·</span><span>${unit.engine}</span></div>
              </div>
            </div>
          </button>
        </div>

        <div class="span-5 bento-card bento-card-oxblood" style="display:flex;flex-direction:column;justify-content:space-between;gap:20px">
          <div>
            <span class="kicker kicker-light">${unit.tier[currentLang]}</span>
            <h1 class="page-title" style="font-size:clamp(1.7rem,3vw,2.4rem);color:var(--ink-on-dark)">${unit.name[currentLang]}</h1>
            <p class="lead lead-light" style="margin-top:12px;font-size:0.96rem">${unit.summary[currentLang]}</p>
          </div>
          <div style="border-top:1px solid rgba(222,199,152,0.25);padding-top:16px">
            <div style="font-size:0.82rem;color:var(--ink-on-dark-muted)">${t("det_dur_daily")}</div>
            <div class="tabular" style="font-family:var(--font-display);font-size:2.1rem;font-weight:800;color:var(--gold-soft);line-height:1.15">${formatRupiah(unit.priceDaily)}</div>
            <div style="font-size:0.84rem;color:var(--ink-on-dark-muted);margin-top:4px">${t("lbl_deposit")}: <strong class="tabular" style="color:var(--ink-on-dark)">${formatRupiah(unit.deposit)}</strong></div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px">
            <a class="btn btn-gold" href="${buildWaUrl(waText)}" target="_blank" rel="noopener noreferrer">${t("btn_ask_wa")}</a>
            <a class="btn btn-ghost-light" href="${ROOT}/pages/paket-sewa.html">${t("btn_see_packages")}</a>
          </div>
        </div>
      </div>

      <div class="bento-card bento-card-solid" style="margin-top:22px">
        <div class="segmented-bar" role="tablist" data-tab-group="detail">
          <button type="button" class="seg-btn is-active" role="tab" aria-selected="true" data-tab-target="det-specs">${t("det_tab_specs")}</button>
          <button type="button" class="seg-btn" role="tab" aria-selected="false" data-tab-target="det-rates">${t("det_tab_rates")}</button>
          <button type="button" class="seg-btn" role="tab" aria-selected="false" data-tab-target="det-features">${t("det_tab_features")}</button>
        </div>

        <div style="margin-top:20px">
          <div class="tab-panel is-active" id="det-specs" role="tabpanel">
            <div class="bento-grid">
              <div class="span-4 bento-card bento-card-sand"><div class="muted" style="font-size:0.8rem">${t("lbl_capacity")}</div><div style="font-weight:700;font-size:1.05rem;margin-top:4px">${unit.capacity[currentLang]}</div></div>
              <div class="span-4 bento-card bento-card-sand"><div class="muted" style="font-size:0.8rem">${t("lbl_transmission")}</div><div style="font-weight:700;font-size:1.05rem;margin-top:4px">${unit.transmissionLabel[currentLang]}</div></div>
              <div class="span-4 bento-card bento-card-sand"><div class="muted" style="font-size:0.8rem">${t("lbl_engine")}</div><div style="font-weight:700;font-size:1.05rem;margin-top:4px">${unit.engine}</div></div>
              <div class="span-4 bento-card bento-card-sand"><div class="muted" style="font-size:0.8rem">${t("lbl_baggage")}</div><div style="font-weight:700;font-size:1.05rem;margin-top:4px">${unit.baggage[currentLang]}</div></div>
              <div class="span-4 bento-card bento-card-sand"><div class="muted" style="font-size:0.8rem">${currentLang === "en" ? "Fuel" : "Bahan Bakar"}</div><div style="font-weight:700;font-size:1.05rem;margin-top:4px">${unit.fuel[currentLang]}</div></div>
              <div class="span-4 bento-card bento-card-sand"><div class="muted" style="font-size:0.8rem">${currentLang === "en" ? "Model Year" : "Tahun Unit"}</div><div style="font-weight:700;font-size:1.05rem;margin-top:4px">${unit.yearDemo}</div></div>
            </div>
          </div>

          <div class="tab-panel" id="det-rates" role="tabpanel">
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr><th>${t("det_tbl_duration")}</th><th>${t("det_tbl_price")}</th><th>${t("det_tbl_note")}</th></tr>
                </thead>
                <tbody>
                  <tr><td>${t("det_dur_daily")}</td><td class="tabular"><strong>${formatRupiah(unit.priceDaily)}</strong></td><td>${t("det_note_daily")}</td></tr>
                  <tr><td>${t("det_dur_weekly")}</td><td class="tabular"><strong>${formatRupiah(unit.priceWeekly)}</strong></td><td>${t("det_note_weekly")}</td></tr>
                  <tr><td>${t("det_dur_monthly")}</td><td class="tabular"><strong>${formatRupiah(unit.priceMonthly)}</strong></td><td>${t("det_note_monthly")}</td></tr>
                  <tr><td>${t("lbl_deposit")}</td><td class="tabular"><strong>${formatRupiah(unit.deposit)}</strong></td><td>${currentLang === "en" ? "Refundable at return" : "Dikembalikan saat serah terima akhir"}</td></tr>
                </tbody>
              </table>
            </div>
            <p class="muted" style="font-size:0.88rem;margin-top:12px">${t("det_rate_note")}</p>
          </div>

          <div class="tab-panel" id="det-features" role="tabpanel">
            <ul class="clean-list">
              ${unit.features[currentLang].map((f) => `<li><span class="list-check" aria-hidden="true">✓</span><span>${f}</span></li>`).join("")}
            </ul>
          </div>
        </div>
      </div>
    `;

    const related = document.getElementById("detail-related");
    if (related) {
      const others = FLEET.filter((v) => v.slug !== unit.slug).slice(0, 3);
      related.innerHTML = others.map((v) => vehicleCardHtml(v, "span-4")).join("");
    }

    bindTabs();
    bindLightboxTriggers();
    bindImageFallbacks();
  }

  /* Page Module: Cost Estimator on Paket Sewa */
  function initEstimator() {
    const unitSel = document.getElementById("calc-unit");
    const daysInput = document.getElementById("calc-days");
    const optSel = document.getElementById("calc-addon");
    if (!unitSel || !daysInput || !optSel) return;

    const prevVal = unitSel.value || FLEET[0].slug;
    unitSel.innerHTML = FLEET.map((v) => `<option value="${v.slug}" ${v.slug === prevVal ? "selected" : ""}>${v.name[currentLang]}</option>`).join("");

    function recalc() {
      const unit = FLEET.find((v) => v.slug === unitSel.value) || FLEET[0];
      const days = Math.max(1, Math.min(90, parseInt(daysInput.value, 10) || 1));
      let base = 0;
      let tier = t("pkg_tab_daily");

      if (days >= 30) {
        const ratePerDay = unit.priceMonthly / 30;
        base = Math.round(ratePerDay * days);
        tier = t("pkg_tab_monthly");
      } else if (days >= 7) {
        const ratePerDay = unit.priceWeekly / 7;
        base = Math.round(ratePerDay * days);
        tier = t("pkg_tab_weekly");
      } else {
        base = unit.priceDaily * days;
      }

      let addon = 0;
      if (optSel.value === "driver" && unit.category === "mobil") {
        addon = 200000 * days;
      } else if (optSel.value === "shuttle") {
        addon = 150000;
      }

      const total = base + addon;
      document.getElementById("calc-total").textContent = formatRupiah(total);
      document.getElementById("calc-tier").textContent = `${tier} (${days} ${currentLang === "en" ? "days" : "hari"})`;
      document.getElementById("calc-deposit").textContent = formatRupiah(unit.deposit);
      const waBtn = document.getElementById("calc-wa-btn");
      if (waBtn) {
        const msg =
          currentLang === "en"
            ? `Hello JalanJauh Rent, estimator summary: ${unit.name.en} for ${days} days (${tier}). Est. total: ${formatRupiah(total)}. Please confirm availability.`
            : `Halo JalanJauh Rent, hasil estimasi: ${unit.name.id} selama ${days} hari (${tier}). Perkiraan total: ${formatRupiah(total)}. Mohon konfirmasi ketersediaan.`;
        waBtn.href = buildWaUrl(msg);
      }
    }

    if (!unitSel.dataset.bound) {
      unitSel.dataset.bound = "1";
      [unitSel, daysInput, optSel].forEach((el) => el.addEventListener("input", recalc));
    }
    recalc();
  }

  /* Page Module: Document Checklist */
  function initChecklist() {
    const boxes = document.querySelectorAll("[data-check-item]");
    const status = document.getElementById("checklist-status");
    if (!boxes.length || !status) return;

    function updateStatus() {
      let checked = 0;
      boxes.forEach((cb) => {
        const row = cb.closest(".checklist-row");
        if (cb.checked) {
          checked++;
          if (row) row.classList.add("is-checked");
        } else if (row) {
          row.classList.remove("is-checked");
        }
      });
      status.textContent =
        checked === boxes.length
          ? t("terms_check_done")
          : `${checked} / ${boxes.length} ${t("terms_check_prog")}`;
    }

    boxes.forEach((cb) => {
      if (!cb.dataset.bound) {
        cb.dataset.bound = "1";
        cb.addEventListener("change", updateStatus);
      }
    });
    updateStatus();
  }

  /* Page Module: Demo Inquiry Form */
  function initInquiryForm() {
    const form = document.getElementById("demo-inquiry-form");
    if (!form) return;
    const unitSel = document.getElementById("f-unit");
    if (unitSel) {
      const prev = unitSel.value || FLEET[0].slug;
      unitSel.innerHTML = FLEET.map((v) => `<option value="${v.slug}" ${v.slug === prev ? "selected" : ""}>${v.name[currentLang]}</option>`).join("");
    }

    if (form.dataset.bound === "1") return;
    form.dataset.bound = "1";
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("f-name").value || "").trim();
      const phone = (document.getElementById("f-phone").value || "").replace(/[^\d+]/g, "");
      const unitSlug = document.getElementById("f-unit").value;
      const date = document.getElementById("f-date").value;
      const duration = Math.max(1, parseInt(document.getElementById("f-duration").value, 10) || 1);
      const pickup = (document.getElementById("f-pickup").value || "").trim();
      const notes = (document.getElementById("f-notes").value || "").trim();
      const feedback = document.getElementById("form-feedback");

      if (!name || phone.replace(/\D/g, "").length < 9 || !date || !pickup) {
        feedback.className = "form-feedback is-error";
        feedback.textContent = t("f_err_required");
        return;
      }

      const unit = FLEET.find((v) => v.slug === unitSlug) || FLEET[0];
      const msg =
        currentLang === "en"
          ? `Hello JalanJauh Rent,\nName: ${name}\nWhatsApp: ${phone}\nUnit: ${unit.name.en}\nStart Date: ${date}\nDuration: ${duration} day(s)\nHandover: ${pickup}\nNotes: ${notes || "-"}`
          : `Halo JalanJauh Rent,\nNama: ${name}\nWhatsApp: ${phone}\nUnit: ${unit.name.id}\nTanggal Mulai: ${date}\nDurasi: ${duration} hari\nLokasi Serah Terima: ${pickup}\nCatatan: ${notes || "-"}`;

      feedback.className = "form-feedback is-success";
      feedback.innerHTML = `
        <p style="margin-bottom:10px">${t("f_success_prefix")}</p>
        <div style="font-size:0.86rem;white-space:pre-line;background:rgba(255,255,255,0.65);padding:10px 12px;border-radius:10px;margin-bottom:12px">${msg.replace(/</g, "&lt;")}</div>
        <a class="btn btn-primary btn-sm" href="${buildWaUrl(msg)}" target="_blank" rel="noopener noreferrer">${t("btn_ask_wa")}</a>
      `;
    });
  }

  /* Reusable Tabs */
  function bindTabs() {
    document.querySelectorAll("[data-tab-group]").forEach((group) => {
      if (group.dataset.tabsBound === "1") return;
      group.dataset.tabsBound = "1";
      const buttons = group.querySelectorAll("[data-tab-target]");
      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetId = btn.getAttribute("data-tab-target");
          buttons.forEach((b) => {
            const act = b === btn;
            b.classList.toggle("is-active", act);
            b.setAttribute("aria-selected", String(act));
            const panel = document.getElementById(b.getAttribute("data-tab-target"));
            if (panel) panel.classList.toggle("is-active", act);
          });
          const activePanel = document.getElementById(targetId);
          if (activePanel) activePanel.classList.add("is-active");
        });
      });
    });
  }

  /* Reusable Accordions */
  function bindAccordions() {
    document.querySelectorAll(".accordion-trigger").forEach((btn) => {
      if (btn.dataset.accBound === "1") return;
      btn.dataset.accBound = "1";
      btn.addEventListener("click", () => {
        const item = btn.closest(".accordion-item");
        if (!item) return;
        const open = item.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(open));
      });
    });
  }

  /* Testimonial Slider */
  let sliderIdx = 0;
  let sliderTimer = null;
  function initSlider() {
    const wrap = document.querySelector("[data-slider]");
    if (!wrap) return;
    const slides = wrap.querySelectorAll(".slider-card");
    const dots = wrap.querySelectorAll(".slider-dot");
    if (!slides.length) return;

    function show(idx) {
      sliderIdx = (idx + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("is-active", i === sliderIdx));
      dots.forEach((d, i) => d.classList.toggle("is-active", i === sliderIdx));
    }

    const prev = wrap.querySelector("[data-slider-prev]");
    const next = wrap.querySelector("[data-slider-next]");
    if (prev && !prev.dataset.bound) {
      prev.dataset.bound = "1";
      prev.addEventListener("click", () => show(sliderIdx - 1));
    }
    if (next && !next.dataset.bound) {
      next.dataset.bound = "1";
      next.addEventListener("click", () => show(sliderIdx + 1));
    }
    dots.forEach((d, i) => {
      if (!d.dataset.bound) {
        d.dataset.bound = "1";
        d.addEventListener("click", () => show(i));
      }
    });

    if (sliderTimer) clearInterval(sliderTimer);
    sliderTimer = setInterval(() => show(sliderIdx + 1), 6500);
    wrap.addEventListener("mouseenter", () => {
      if (sliderTimer) clearInterval(sliderTimer);
    });
    show(sliderIdx);
  }

  /* Scroll Reveal & Header Scroll State */
  function initScrollEffects() {
    const header = document.getElementById("site-header");
    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 24);
      const topBtn = document.getElementById("fab-top");
      if (topBtn) topBtn.classList.toggle("is-visible", y > 300);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.add("js-reveal-ready");
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
      document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    }
  }

  /* Apply Language Across Whole DOM */
  function applyLanguage(isSwitch) {
    document.documentElement.lang = currentLang;

    /* Sync meta title & description */
    const titleKey = `meta_${PAGE_ID}_title`;
    const descKey = `meta_${PAGE_ID}_desc`;
    if (I18N[currentLang][titleKey]) document.title = t(titleKey);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && I18N[currentLang][descKey]) {
      metaDesc.setAttribute("content", t(descKey));
    }

    /* Static i18n nodes */
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[currentLang][key] !== undefined) {
        el.textContent = t(key);
      }
    });

    /* Dual inline blocks toggled by language */
    document.querySelectorAll("[data-lang-block]").forEach((el) => {
      const match = el.getAttribute("data-lang-block") === currentLang;
      el.hidden = !match;
    });

    /* Placeholders */
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (I18N[currentLang][key] !== undefined) {
        el.setAttribute("placeholder", t(key));
      }
    });

    /* Localized image alts linked to JJ_GALLERY */
    document.querySelectorAll("img[data-gallery-alt]").forEach((img) => {
      const id = img.getAttribute("data-gallery-alt");
      const item = GALLERY.find((g) => g.id === id);
      if (item) img.alt = item.alt[currentLang] || item.alt.id;
    });

    /* Dynamic WA links */
    document.querySelectorAll("[data-wa-link]").forEach((a) => {
      a.setAttribute("href", buildWaUrl());
    });

    renderHeader();
    renderFooter();
    renderFloating();
    renderHomeDynamic();
    renderCatalog();
    syncFilterButtons();
    renderVehicleDetail();
    initEstimator();
    initChecklist();
    initInquiryForm();
    bindLightboxTriggers();
    bindImageFallbacks();

    if (isSwitch) {
      const modal = document.getElementById("lightbox-modal");
      if (modal && modal.classList.contains("is-open")) updateLightboxView();
    }
  }

  /* Boot */
  document.addEventListener("DOMContentLoaded", () => {
    applyLanguage(false);
    bindCatalogFilters();
    bindTabs();
    bindAccordions();
    initSlider();
    initScrollEffects();
  });
})();
