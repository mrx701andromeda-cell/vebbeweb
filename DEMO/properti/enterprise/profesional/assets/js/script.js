/**
 * TUMBUH ESTATE — Core Shared UI, Prominent Admin Button, ID/EN Engine, Search, Lightbox, Compare
 */
(function () {
  const getBasePath = () => {
    const p = window.location.pathname;
    return p.includes("/pages/") || p.includes("/admin/") ? "../" : "./";
  };
  const getLang = () => localStorage.getItem("te_lang") || "id";
  const setLang = (lang) => {
    localStorage.setItem("te_lang", lang);
    document.documentElement.lang = lang;
    applyTranslations();
    document.dispatchEvent(new CustomEvent("te:langchange", { detail: { lang } }));
  };
  const getTheme = () => localStorage.getItem("te_theme") || "light";
  const setTheme = (theme) => {
    localStorage.setItem("te_theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.querySelectorAll("[data-theme-toggle]").forEach((b) => {
      b.innerHTML = theme === "dark"
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
    });
  };
  const formatIDR = (n) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(n || 0));
  const t = (v) => (v == null ? "" : typeof v === "string" ? v : v[getLang()] || v.id || v.en || "");
  const ui = (k) => (window.TE_DATA && window.TE_DATA.i18n[getLang()] && window.TE_DATA.i18n[getLang()][k]) || k;
  const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const getList = (k) => { try { return JSON.parse(localStorage.getItem(k) || "[]"); } catch { return []; } };

  const statusBadgeText = (status) => {
    const lang = getLang();
    const map = {
      tersedia: lang === "en" ? "Available" : "Tersedia",
      dipesan: lang === "en" ? "Reserved" : "Dipesan",
      terjual: lang === "en" ? "Sold" : "Terjual"
    };
    return map[status] || status;
  };
  const statusClass = (status) => status === "tersedia" ? "text-[#1D6344] dark:text-[#6FD3A6]" : status === "dipesan" ? "text-[#92600A] dark:text-[#E5B567]" : "text-[#9B2C2C] dark:text-[#F08080]";

  const showToast = (msg) => {
    let el = document.getElementById("te-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "te-toast";
      el.className = "te-toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-open");
    clearTimeout(window.__teToast);
    window.__teToast = setTimeout(() => el.classList.remove("is-open"), 2800);
  };

  const toggleFavorite = (id) => {
    let list = getList("te_favorites");
    if (list.includes(id)) {
      list = list.filter((x) => x !== id);
      showToast(getLang() === "en" ? "Removed from saved units" : "Dihapus dari favorit");
    } else {
      list.push(id);
      showToast(getLang() === "en" ? "Unit saved to favorites" : "Unit disimpan ke favorit");
    }
    localStorage.setItem("te_favorites", JSON.stringify(list));
    document.dispatchEvent(new CustomEvent("te:favchange"));
  };

  const toggleCompare = (id) => {
    let list = getList("te_compare");
    if (list.includes(id)) {
      list = list.filter((x) => x !== id);
      showToast(getLang() === "en" ? "Removed from comparison" : "Dihapus dari perbandingan");
    } else if (list.length >= 3) {
      showToast(getLang() === "en" ? "Compare up to 3 units" : "Maksimal bandingkan 3 unit");
      return;
    } else {
      list.push(id);
      showToast(getLang() === "en" ? `Added to compare (${list.length}/3)` : `Masuk perbandingan (${list.length}/3)`);
    }
    localStorage.setItem("te_compare", JSON.stringify(list));
    updateCompareBar();
    document.dispatchEvent(new CustomEvent("te:comparechange"));
  };

  function getActiveFile() {
    const seg = window.location.pathname.split("/").pop();
    return seg && seg.length > 0 ? seg : "index.html";
  }

  function renderAnnouncement() {
    const host = document.getElementById("te-announcement");
    if (!host || !window.TE_DATA) return;
    const ann = window.TE_DATA.meta.announcement;
    if (!ann || !ann.active) { host.innerHTML = ""; return; }
    const base = getBasePath();
    host.innerHTML = `<div class="announcement-strip py-2 px-4"><div class="te-container flex items-center justify-center gap-3 text-center flex-wrap">
      <span>${esc(t(ann.text))}</span>
      <a href="${base + ann.link}" class="underline underline-offset-4 font-semibold whitespace-nowrap">${getLang() === "en" ? "Book site tour" : "Jadwalkan survei"}</a>
    </div></div>`;
  }

  function renderHeader() {
    const host = document.getElementById("te-header");
    if (!host) return;
    const base = getBasePath();
    const f = getActiveFile();
    host.className = "site-header";
    host.innerHTML = `
      <div class="te-container flex items-center justify-between gap-3 lg:gap-6 h-[72px]">
        <a href="${base}index.html" class="flex items-center gap-2.5 text-primary no-underline shrink-0 whitespace-nowrap" aria-label="Tumbuh Estate Beranda">
          <svg width="29" height="29" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <rect x="7" y="11" width="34" height="30" stroke="currentColor" stroke-width="1.9"/>
            <path d="M7 20h11M30 20h11M18 41V29h12v12" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.4"/>
            <line x1="24" y1="41" x2="24" y2="14" stroke="var(--accent-bronze)" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M24 16C18.5 16 14 12.5 13 7c5.5 0 9.8 3.2 11 9Z" fill="var(--accent-moss)"/>
            <path d="M24 16c5.5 0 10-3.5 11-9-5.5 0-9.8 3.2-11 9Z" fill="var(--accent-bronze)"/>
          </svg>
          <span class="font-display text-xl lg:text-2xl font-semibold leading-none tracking-tight">Tumbuh Estate</span>
        </a>

        <nav class="hidden lg:flex items-center gap-5 xl:gap-7" aria-label="Navigasi Utama">
          <a href="${base}index.html" class="nav-link ${f === "index.html" ? "is-active" : ""}">${ui("nav_home")}</a>
          <div class="nav-group">
            <a href="${base}pages/katalog-properti.html" class="nav-link flex items-center gap-1 ${["katalog-properti.html","detail-properti.html","tipe-unit-denah.html"].includes(f) ? "is-active" : ""}">
              <span>${ui("nav_catalog_group")}</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
            </a>
            <div class="nav-dropdown">
              <a href="${base}pages/katalog-properti.html">${ui("nav_catalog")}</a>
              <a href="${base}pages/detail-properti.html">${ui("nav_detail")}</a>
              <a href="${base}pages/tipe-unit-denah.html">${ui("nav_types")}</a>
            </div>
          </div>
          <div class="nav-group">
            <a href="${base}pages/proyek-kawasan.html" class="nav-link flex items-center gap-1 ${["proyek-kawasan.html","fasilitas-lingkungan.html","lokasi-akses.html","portofolio-proyek.html"].includes(f) ? "is-active" : ""}">
              <span>${ui("nav_estate_group")}</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
            </a>
            <div class="nav-dropdown">
              <a href="${base}pages/proyek-kawasan.html">${ui("nav_projects")}</a>
              <a href="${base}pages/fasilitas-lingkungan.html">${ui("nav_facilities")}</a>
              <a href="${base}pages/lokasi-akses.html">${ui("nav_location")}</a>
              <a href="${base}pages/portofolio-proyek.html">${ui("nav_portfolio")}</a>
            </div>
          </div>
          <div class="nav-group">
            <a href="${base}pages/skema-pembelian.html" class="nav-link flex items-center gap-1 ${["skema-pembelian.html","panduan-pembeli.html","artikel-properti.html","faq-legalitas.html"].includes(f) ? "is-active" : ""}">
              <span>${ui("nav_info_group")}</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
            </a>
            <div class="nav-dropdown">
              <a href="${base}pages/skema-pembelian.html">${ui("nav_scheme")}</a>
              <a href="${base}pages/panduan-pembeli.html">${ui("nav_guide")}</a>
              <a href="${base}pages/artikel-properti.html">${ui("nav_articles")}</a>
              <a href="${base}pages/faq-legalitas.html">${ui("nav_faq")}</a>
            </div>
          </div>
          <div class="nav-group">
            <a href="${base}pages/profil-developer-agen.html" class="nav-link flex items-center gap-1 ${["profil-developer-agen.html","galeri-visualisasi.html"].includes(f) ? "is-active" : ""}">
              <span>${ui("nav_about_group")}</span><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
            </a>
            <div class="nav-dropdown">
              <a href="${base}pages/profil-developer-agen.html">${ui("nav_profile")}</a>
              <a href="${base}pages/galeri-visualisasi.html">${ui("nav_gallery")}</a>
            </div>
          </div>
        </nav>

        <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button type="button" class="btn-ghost-icon" data-search-open aria-label="Cari properti">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
          <button type="button" class="btn-ghost-icon font-mono-tabular text-xs font-semibold w-auto px-2" data-lang-toggle aria-label="Ganti bahasa">${getLang().toUpperCase()}</button>
          <button type="button" class="btn-ghost-icon" data-theme-toggle aria-label="Ganti mode terang gelap"></button>
          <a href="${base}admin/login.html" class="btn-admin-header" aria-label="Masuk Panel Admin CRM" title="Masuk Panel Admin CRM">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <span>${ui("admin_btn")}</span>
          </a>
          <a href="${base}pages/jadwalkan-survei-kontak.html" class="hidden sm:inline-flex btn-primary !py-2 !px-3.5 !text-xs">${ui("nav_survey")}</a>
          <button type="button" class="btn-ghost-icon lg:hidden" data-mobile-open aria-label="Buka menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>

      <div id="te-mobile-drawer" class="fixed inset-0 z-[150] hidden" role="dialog" aria-modal="true">
        <div class="absolute inset-0 bg-black/55" data-mobile-close></div>
        <div class="absolute right-0 top-0 bottom-0 w-[86%] max-w-[340px] surface-card border-l p-6 overflow-y-auto flex flex-col gap-4 shadow-2xl">
          <div class="flex items-center justify-between pb-3 border-b border-hairline">
            <span class="font-display text-2xl font-semibold text-primary">Tumbuh Estate</span>
            <button type="button" class="btn-ghost-icon" data-mobile-close aria-label="Tutup">✕</button>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" class="btn-ghost-icon" data-search-open aria-label="Cari properti">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </button>
            <button type="button" class="btn-ghost-icon font-mono-tabular text-xs font-semibold" data-lang-toggle aria-label="Ganti bahasa">${getLang().toUpperCase()}</button>
            <button type="button" class="btn-ghost-icon" data-theme-toggle aria-label="Ganti mode terang gelap"></button>
          </div>
          <div class="flex flex-col gap-1 text-sm">
            <a href="${base}index.html" class="py-1.5 font-semibold text-primary no-underline">${ui("nav_home")}</a>
            <a href="${base}pages/katalog-properti.html" class="py-1.5 text-secondary no-underline">${ui("nav_catalog")}</a>
            <a href="${base}pages/detail-properti.html" class="py-1.5 text-secondary no-underline">${ui("nav_detail")}</a>
            <a href="${base}pages/tipe-unit-denah.html" class="py-1.5 text-secondary no-underline">${ui("nav_types")}</a>
            <a href="${base}pages/proyek-kawasan.html" class="py-1.5 text-secondary no-underline">${ui("nav_projects")}</a>
            <a href="${base}pages/fasilitas-lingkungan.html" class="py-1.5 text-secondary no-underline">${ui("nav_facilities")}</a>
            <a href="${base}pages/lokasi-akses.html" class="py-1.5 text-secondary no-underline">${ui("nav_location")}</a>
            <a href="${base}pages/portofolio-proyek.html" class="py-1.5 text-secondary no-underline">${ui("nav_portfolio")}</a>
            <a href="${base}pages/skema-pembelian.html" class="py-1.5 text-secondary no-underline">${ui("nav_scheme")}</a>
            <a href="${base}pages/panduan-pembeli.html" class="py-1.5 text-secondary no-underline">${ui("nav_guide")}</a>
            <a href="${base}pages/artikel-properti.html" class="py-1.5 text-secondary no-underline">${ui("nav_articles")}</a>
            <a href="${base}pages/faq-legalitas.html" class="py-1.5 text-secondary no-underline">${ui("nav_faq")}</a>
            <a href="${base}pages/profil-developer-agen.html" class="py-1.5 text-secondary no-underline">${ui("nav_profile")}</a>
            <a href="${base}pages/galeri-visualisasi.html" class="py-1.5 text-secondary no-underline">${ui("nav_gallery")}</a>
          </div>
          <div class="mt-auto pt-4 border-t border-hairline flex flex-col gap-2">
            <a href="${base}pages/jadwalkan-survei-kontak.html" class="btn-primary w-full">${ui("nav_survey")}</a>
            <a href="${base}admin/login.html" class="btn-admin-header justify-center py-2.5">Panel Admin &amp; CRM</a>
          </div>
        </div>
      </div>`;

    // Drawer dipindah ke <body>: backdrop-filter pada header mengurung elemen "fixed".
    document.querySelectorAll("body > #te-mobile-drawer").forEach((old) => old.remove());
    document.body.appendChild(host.querySelector("#te-mobile-drawer"));
    document.documentElement.classList.remove("te-drawer-open");

    setTheme(getTheme());
    document.querySelectorAll("[data-lang-toggle]").forEach((b) => b.addEventListener("click", () => {
      const next = getLang() === "id" ? "en" : "id";
      setLang(next);
      renderAnnouncement(); renderHeader(); renderFooter(); renderMobileBar();
      showToast(next === "en" ? "Language set to English" : "Bahasa diubah ke Indonesia");
    }));
    document.querySelectorAll("[data-theme-toggle]").forEach((b) => b.addEventListener("click", () => setTheme(getTheme() === "dark" ? "light" : "dark")));
    document.querySelectorAll("[data-search-open]").forEach((b) => b.addEventListener("click", openSearchOverlay));
    const drawer = document.getElementById("te-mobile-drawer");
    const setDrawerOpen = (open) => {
      drawer.classList.toggle("hidden", !open);
      document.documentElement.classList.toggle("te-drawer-open", open);
    };
    document.querySelectorAll("[data-mobile-open]").forEach((b) => b.addEventListener("click", () => setDrawerOpen(true)));
    drawer.querySelectorAll("[data-mobile-close], [data-search-open]").forEach((b) => b.addEventListener("click", () => setDrawerOpen(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setDrawerOpen(false); });
    window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => { if (e.matches) setDrawerOpen(false); });
  }

  function renderFooter() {
    const host = document.getElementById("te-footer");
    if (!host || !window.TE_DATA) return;
    const base = getBasePath();
    const m = window.TE_DATA.meta;
    host.className = "surface-card border-x-0 border-b-0 border-t border-hairline mt-20";
    host.innerHTML = `<div class="te-container py-14">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-hairline">
        <div class="lg:col-span-4 space-y-3">
          <div class="font-display text-2xl font-semibold text-primary">Tumbuh Estate</div>
          <p class="text-sm text-secondary max-w-sm m-0">${getLang() === "en" ? "Architectural residential and boutique commercial estates shaped around green courtyards, natural light, and clear land titles." : "Pengembang hunian arsitektural dan kawasan komersial butik yang dirancang di sekitar ruang hijau, cahaya alami, serta legalitas transparan."}</p>
          <p class="font-mono-tabular text-xs text-muted m-0">6°18'S 106°39'E · Serpong, ID</p>
        </div>
        <div class="lg:col-span-3 text-sm space-y-2">
          <div class="text-xs font-semibold text-primary uppercase tracking-wider mb-3">${getLang() === "en" ? "Properties" : "Properti"}</div>
          <div class="flex flex-col gap-1.5 text-secondary">
            <a href="${base}pages/katalog-properti.html" class="no-underline hover:text-accent">${ui("nav_catalog")}</a>
            <a href="${base}pages/detail-properti.html" class="no-underline hover:text-accent">${ui("nav_detail")}</a>
            <a href="${base}pages/tipe-unit-denah.html" class="no-underline hover:text-accent">${ui("nav_types")}</a>
            <a href="${base}pages/proyek-kawasan.html" class="no-underline hover:text-accent">${ui("nav_projects")}</a>
            <a href="${base}pages/fasilitas-lingkungan.html" class="no-underline hover:text-accent">${ui("nav_facilities")}</a>
            <a href="${base}pages/portofolio-proyek.html" class="no-underline hover:text-accent">${ui("nav_portfolio")}</a>
          </div>
        </div>
        <div class="lg:col-span-2 text-sm space-y-2">
          <div class="text-xs font-semibold text-primary uppercase tracking-wider mb-3">${getLang() === "en" ? "Guides" : "Panduan"}</div>
          <div class="flex flex-col gap-1.5 text-secondary">
            <a href="${base}pages/profil-developer-agen.html" class="no-underline hover:text-accent">${ui("nav_profile")}</a>
            <a href="${base}pages/skema-pembelian.html" class="no-underline hover:text-accent">${ui("nav_scheme")}</a>
            <a href="${base}pages/galeri-visualisasi.html" class="no-underline hover:text-accent">${ui("nav_gallery")}</a>
            <a href="${base}pages/lokasi-akses.html" class="no-underline hover:text-accent">${ui("nav_location")}</a>
            <a href="${base}pages/panduan-pembeli.html" class="no-underline hover:text-accent">${ui("nav_guide")}</a>
            <a href="${base}pages/artikel-properti.html" class="no-underline hover:text-accent">${ui("nav_articles")}</a>
            <a href="${base}pages/faq-legalitas.html" class="no-underline hover:text-accent">${ui("nav_faq")}</a>
          </div>
        </div>
        <div class="lg:col-span-3 text-sm text-secondary space-y-2">
          <div class="text-xs font-semibold text-primary uppercase tracking-wider mb-3">${getLang() === "en" ? "Sales Gallery" : "Galeri Pemasaran"}</div>
          <p class="m-0">${esc(m.address)}</p>
          <p class="m-0 font-mono-tabular">${esc(m.phone)}</p>
          <p class="m-0">${esc(m.email)}</p>
          <p class="m-0 text-xs text-muted">${esc(t(m.hours))}</p>
        </div>
      </div>
      <div class="pt-6 flex flex-col sm:flex-row justify-between gap-4 text-xs text-muted">
        <p class="m-0">© ${new Date().getFullYear()} Tumbuh Estate. ${esc(ui("footer_note"))}</p>
        <div class="flex gap-5 shrink-0">
          <a href="${base}admin/login.html" class="font-semibold text-primary no-underline hover:text-accent">Panel Admin CRM</a>
          <a href="${base}admin/panduan.html" class="font-medium no-underline hover:text-accent">Panduan Admin</a>
        </div>
      </div>
    </div>`;
  }

  function renderMobileBar() {
    let bar = document.getElementById("te-mobile-bar");
    if (!bar) {
      bar = document.createElement("nav");
      bar.id = "te-mobile-bar";
      bar.className = "mobile-action-bar";
      document.body.appendChild(bar);
      document.body.classList.add("has-mobile-bar");
    }
    const base = getBasePath();
    const wa = (window.TE_DATA && window.TE_DATA.meta.whatsapp) || "6281234567890";
    const ph = (window.TE_DATA && window.TE_DATA.meta.phone) || "+6281234567890";
    bar.innerHTML = `
      <a href="https://wa.me/${wa}?text=${encodeURIComponent("Halo Tumbuh Estate, saya ingin informasi unit.")}" target="_blank" rel="noopener noreferrer"><span>WA</span></a>
      <a href="tel:${ph.replace(/[^+\d]/g, "")}"><span>Telepon</span></a>
      <a href="${base}pages/lokasi-akses.html"><span>Lokasi</span></a>
      <a href="${base}pages/jadwalkan-survei-kontak.html" class="is-primary"><span>Survei</span></a>`;
  }

  function renderFloatWidgets() {
    if (document.getElementById("te-wa-float")) return;
    const wa = (window.TE_DATA && window.TE_DATA.meta.whatsapp) || "6281234567890";
    const wrap = document.createElement("div");
    wrap.id = "te-wa-float";
    wrap.className = "wa-float-wrap no-print";
    wrap.innerHTML = `
      <div class="wa-menu" id="te-wa-menu">
        <p class="text-xs font-semibold text-primary m-0 mb-2">${getLang() === "en" ? "Select Sales Desk" : "Pilih Layanan Konsultasi"}</p>
        <div class="flex flex-col gap-1 text-sm">
          <a href="https://wa.me/${wa}?text=${encodeURIComponent("Halo, saya ingin info katalog unit hunian Tumbuh Estate.")}" target="_blank" rel="noopener noreferrer" class="p-2 rounded hover:bg-black/5 no-underline text-secondary">1. Info Unit Hunian</a>
          <a href="https://wa.me/${wa}?text=${encodeURIComponent("Halo, saya ingin simulasi KPR & jadwal survei lokasi.")}" target="_blank" rel="noopener noreferrer" class="p-2 rounded hover:bg-black/5 no-underline text-secondary">2. Simulasi KPR &amp; Survei</a>
          <a href="https://wa.me/${wa}?text=${encodeURIComponent("Halo, saya tertarik dengan unit komersial / kavling.")}" target="_blank" rel="noopener noreferrer" class="p-2 rounded hover:bg-black/5 no-underline text-secondary">3. Komersial &amp; Kavling</a>
        </div>
      </div>
      <button type="button" id="te-wa-btn" class="btn-primary !rounded-full !py-2.5 !px-5 shadow-lg text-xs">WhatsApp</button>`;
    document.body.appendChild(wrap);
    document.getElementById("te-wa-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      document.getElementById("te-wa-menu").classList.toggle("is-open");
    });
    document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) document.getElementById("te-wa-menu").classList.remove("is-open"); });

    const topBtn = document.createElement("button");
    topBtn.type = "button";
    topBtn.className = "back-to-top no-print";
    topBtn.setAttribute("aria-label", "Kembali ke atas");
    topBtn.innerHTML = "↑";
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    document.body.appendChild(topBtn);
    window.addEventListener("scroll", () => topBtn.classList.toggle("is-visible", window.scrollY > 400), { passive: true });
  }

  function openSearchOverlay() {
    let ov = document.getElementById("te-search-ov");
    if (!ov) {
      ov = document.createElement("div");
      ov.id = "te-search-ov";
      ov.className = "te-overlay";
      ov.innerHTML = `<div class="surface-card rounded-md w-full max-w-2xl p-6 shadow-2xl space-y-4">
        <div class="flex items-center gap-3 pb-3 border-b border-hairline">
          <input id="te-s-inp" type="search" class="te-input !border-0 !shadow-none !px-0" placeholder="${getLang() === "en" ? "Search units, projects, articles, FAQs..." : "Cari tipe unit, kawasan, artikel, atau FAQ..."}" />
          <button type="button" id="te-s-close" class="btn-ghost-icon">✕</button>
        </div>
        <div id="te-s-res" class="max-h-[55vh] overflow-y-auto space-y-2 text-sm"></div>
      </div>`;
      document.body.appendChild(ov);
      ov.addEventListener("click", (e) => { if (e.target === ov) ov.classList.remove("is-open"); });
      document.getElementById("te-s-close").addEventListener("click", () => ov.classList.remove("is-open"));
      document.getElementById("te-s-inp").addEventListener("input", (e) => renderSearch(e.target.value));
    }
    ov.classList.add("is-open");
    renderSearch("");
    setTimeout(() => document.getElementById("te-s-inp").focus(), 50);
  }

  function renderSearch(q) {
    const base = getBasePath();
    const query = (q || "").toLowerCase();
    const items = [
      ...window.TE_DATA.properties.map((p) => ({ tag: p.code, title: t(p.title), sub: `${p.location} · LT ${p.landArea}m² · ${formatIDR(p.price)}`, url: `${base}pages/detail-properti.html?id=${p.id}` })),
      ...window.TE_DATA.articles.map((a) => ({ tag: "Artikel", title: t(a.title), sub: a.date, url: `${base}pages/artikel-properti.html` })),
      ...window.TE_DATA.faqs.map((f) => ({ tag: "FAQ", title: t(f.q), sub: t(f.a).slice(0, 80) + "…", url: `${base}pages/faq-legalitas.html` }))
    ];
    const matches = query ? items.filter((i) => (i.title + " " + i.sub + " " + i.tag).toLowerCase().includes(query)) : items.slice(0, 7);
    document.getElementById("te-s-res").innerHTML = matches.length
      ? matches.map((m) => `<a href="${m.url}" class="block p-3 rounded hover:bg-black/5 dark:hover:bg-white/5 no-underline"><div class="font-mono-tabular text-[11px] text-bronze">${esc(m.tag)}</div><div class="font-semibold text-primary">${esc(m.title)}</div><div class="text-xs text-muted">${esc(m.sub)}</div></a>`).join("")
      : `<p class="text-muted py-6 text-center">Tidak ditemukan hasil.</p>`;
  }

  function openLightbox(src, title, cap) {
    let lb = document.getElementById("te-lb");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "te-lb";
      lb.className = "te-overlay";
      lb.innerHTML = `<div class="surface-card max-w-4xl w-full overflow-hidden rounded-md shadow-2xl">
        <div class="relative bg-black"><img id="te-lb-img" class="w-full max-h-[72vh] object-contain mx-auto" alt="" /><button id="te-lb-x" type="button" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white border-0 cursor-pointer">✕</button></div>
        <div class="p-4"><div id="te-lb-t" class="font-display text-xl font-semibold text-primary"></div><div id="te-lb-c" class="font-mono-tabular text-xs text-muted"></div></div>
      </div>`;
      document.body.appendChild(lb);
      lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("is-open"); });
      document.getElementById("te-lb-x").addEventListener("click", () => lb.classList.remove("is-open"));
    }
    document.getElementById("te-lb-img").src = src;
    document.getElementById("te-lb-t").textContent = title || "";
    document.getElementById("te-lb-c").textContent = cap || "";
    lb.classList.add("is-open");
  }

  function updateCompareBar() {
    const ids = getList("te_compare");
    let bar = document.getElementById("te-cmp-bar");
    if (!ids.length) { if (bar) bar.remove(); return; }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "te-cmp-bar";
      bar.className = "fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[80] surface-card shadow-xl rounded px-4 py-2.5 flex items-center gap-3 border border-strong no-print";
      document.body.appendChild(bar);
    }
    bar.innerHTML = `<span class="text-xs font-medium text-primary">${ids.length}/3 unit</span>
      <button type="button" id="te-cmp-open" class="btn-primary !py-1.5 !px-3 !text-xs">Bandingkan</button>
      <button type="button" id="te-cmp-clr" class="text-xs text-muted bg-transparent border-0 cursor-pointer">Reset</button>`;
    document.getElementById("te-cmp-open").addEventListener("click", openCompareModal);
    document.getElementById("te-cmp-clr").addEventListener("click", () => { localStorage.setItem("te_compare", "[]"); updateCompareBar(); document.dispatchEvent(new CustomEvent("te:comparechange")); });
  }

  function openCompareModal() {
    const ids = getList("te_compare");
    const list = window.TE_DATA.properties.filter((p) => ids.includes(p.id));
    let m = document.getElementById("te-cmp-modal");
    if (!m) { m = document.createElement("div"); m.id = "te-cmp-modal"; m.className = "te-overlay"; document.body.appendChild(m); m.addEventListener("click", (e) => { if (e.target === m) m.classList.remove("is-open"); }); }
    const base = getBasePath();
    m.innerHTML = `<div class="surface-card max-w-4xl w-full p-6 rounded-md shadow-2xl overflow-auto max-h-[88vh]">
      <div class="flex justify-between items-center pb-4 border-b border-hairline mb-4"><h2 class="font-display text-2xl font-semibold text-primary m-0">Perbandingan Unit</h2><button type="button" id="te-cmp-x" class="btn-ghost-icon">✕</button></div>
      <div class="overflow-x-auto"><table class="w-full text-sm border-collapse">
        <thead><tr class="border-b border-hairline text-left"><th class="py-2 pr-4 text-xs text-muted">Spesifikasi</th>${list.map((p) => `<th class="py-2 px-3 font-display text-xl text-primary">${esc(t(p.title))}</th>`).join("")}</tr></thead>
        <tbody class="text-secondary">
          <tr class="border-b border-hairline"><td class="py-2.5 pr-4 font-medium">Harga Indikatif</td>${list.map((p) => `<td class="py-2.5 px-3 font-mono-tabular text-primary font-semibold">${formatIDR(p.price)}</td>`).join("")}</tr>
          <tr class="border-b border-hairline"><td class="py-2.5 pr-4 font-medium">LT / LB</td>${list.map((p) => `<td class="py-2.5 px-3 font-mono-tabular">${p.landArea} / ${p.buildingArea} m²</td>`).join("")}</tr>
          <tr class="border-b border-hairline"><td class="py-2.5 pr-4 font-medium">KT / KM</td>${list.map((p) => `<td class="py-2.5 px-3 font-mono-tabular">${p.bedrooms} / ${p.bathrooms}</td>`).join("")}</tr>
          <tr class="border-b border-hairline"><td class="py-2.5 pr-4 font-medium">Sertifikat</td>${list.map((p) => `<td class="py-2.5 px-3">${esc(p.certificate)}</td>`).join("")}</tr>
          <tr class="border-b border-hairline"><td class="py-2.5 pr-4 font-medium">Status</td>${list.map((p) => `<td class="py-2.5 px-3 font-semibold ${statusClass(p.status)}">${statusBadgeText(p.status)}</td>`).join("")}</tr>
          <tr><td></td>${list.map((p) => `<td class="pt-4 px-3"><a href="${base}pages/detail-properti.html?id=${p.id}" class="btn-outline !py-1.5 !px-3 !text-xs">Detail</a></td>`).join("")}</tr>
        </tbody>
      </table></div></div>`;
    m.classList.add("is-open");
    document.getElementById("te-cmp-x").addEventListener("click", () => m.classList.remove("is-open"));
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n-id]").forEach((el) => {
      el.textContent = getLang() === "en" ? el.getAttribute("data-i18n-en") : el.getAttribute("data-i18n-id");
    });
    document.querySelectorAll("[data-i18n-html-id]").forEach((el) => {
      el.innerHTML = getLang() === "en" ? el.getAttribute("data-i18n-html-en") : el.getAttribute("data-i18n-html-id");
    });
  }

  function initObservers() {
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((ents) => {
        ents.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add(en.target.classList.contains("blueprint-draw") ? "is-drawn" : "is-visible");
            io.unobserve(en.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll(".reveal, .blueprint-draw").forEach((el) => io.observe(el));
    } else {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      document.querySelectorAll(".blueprint-draw").forEach((el) => el.classList.add("is-drawn"));
    }
  }

  window.TE = { getBasePath, getLang, setLang, getTheme, setTheme, formatIDR, t, ui, esc, getList, statusBadgeText, statusClass, showToast, toggleFavorite, toggleCompare, openLightbox, openSearchOverlay, applyTranslations, updateCompareBar };

  function boot() {
    document.documentElement.lang = getLang();
    setTheme(getTheme());
    renderAnnouncement();
    renderHeader();
    renderFooter();
    renderMobileBar();
    renderFloatWidgets();
    applyTranslations();
    updateCompareBar();
    initObservers();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
