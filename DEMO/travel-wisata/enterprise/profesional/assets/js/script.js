/**
 * NUSA LANGKAH — Core Shared UI, Bilingual Engine, Search, Lightbox, Compare & Booking Logic
 */
(function () {
  const getBasePath = () => {
    const p = window.location.pathname;
    if (p.includes("/pages/") || p.includes("/admin/")) return "../";
    return "./";
  };

  const getLang = () => localStorage.getItem("nl_lang") || "id";
  const setLang = (lang) => {
    localStorage.setItem("nl_lang", lang);
    document.documentElement.lang = lang;
    applyTranslations();
    document.dispatchEvent(new CustomEvent("nl:langchange", { detail: { lang } }));
  };

  const getTheme = () => localStorage.getItem("nl_theme") || "light";
  const setTheme = (theme) => {
    localStorage.setItem("nl_theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    const btns = document.querySelectorAll("[data-theme-toggle]");
    btns.forEach((b) => {
      b.setAttribute("aria-label", theme === "dark" ? "Ganti ke Mode Terang" : "Ganti ke Mode Gelap");
      b.innerHTML = theme === "dark"
        ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
    });
  };

  const formatIDR = (amount) => {
    try {
      return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);
    } catch {
      return "Rp " + String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    }
  };

  const t = (obj) => {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    const lang = getLang();
    return obj[lang] || obj.id || obj.en || "";
  };

  const ui = (key) => {
    const lang = getLang();
    const dict = window.NL_DATA && window.NL_DATA.i18n ? window.NL_DATA.i18n[lang] : {};
    return (dict && dict[key]) || key;
  };

  const escapeHTML = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  const showToast = (msg) => {
    let el = document.getElementById("nl-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "nl-toast";
      el.className = "nl-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-open");
    clearTimeout(window.__nlToastTimer);
    window.__nlToastTimer = setTimeout(() => el.classList.remove("is-open"), 3000);
  };

  // Favorites & Compare storage
  const getList = (key) => {
    try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; }
  };
  const toggleFavorite = (pkgId) => {
    let list = getList("nl_favorites");
    if (list.includes(pkgId)) {
      list = list.filter((id) => id !== pkgId);
      showToast(getLang() === "en" ? "Removed from saved trips" : "Dihapus dari daftar favorit");
    } else {
      list.push(pkgId);
      showToast(getLang() === "en" ? "Saved to your favorites" : "Disimpan ke daftar favorit");
    }
    localStorage.setItem("nl_favorites", JSON.stringify(list));
    document.dispatchEvent(new CustomEvent("nl:favchange"));
    return list;
  };
  const toggleCompare = (pkgId) => {
    let list = getList("nl_compare");
    if (list.includes(pkgId)) {
      list = list.filter((id) => id !== pkgId);
      showToast(getLang() === "en" ? "Removed from comparison" : "Dihapus dari perbandingan");
    } else if (list.length >= 3) {
      showToast(getLang() === "en" ? "Compare up to 3 packages at once" : "Maksimal perbandingan 3 paket sekaligus");
      return list;
    } else {
      list.push(pkgId);
      showToast(getLang() === "en" ? "Added to comparison (" + list.length + "/3)" : "Ditambahkan ke perbandingan (" + list.length + "/3)");
    }
    localStorage.setItem("nl_compare", JSON.stringify(list));
    updateCompareBar();
    document.dispatchEvent(new CustomEvent("nl:comparechange"));
    return list;
  };

  function getActiveFile() {
    const seg = window.location.pathname.split("/").pop();
    return seg && seg.length > 0 ? seg : "index.html";
  }

  function renderAnnouncement() {
    const host = document.getElementById("nl-announcement");
    if (!host || !window.NL_DATA) return;
    const ann = window.NL_DATA.meta.announcement;
    if (!ann || !ann.active) { host.innerHTML = ""; return; }
    const base = getBasePath();
    const href = ann.link ? (ann.link.startsWith("http") ? ann.link : base + ann.link) : base + "pages/paket-perjalanan.html";
    host.innerHTML = `
      <div class="announcement-strip py-2 px-4">
        <div class="nl-container flex items-center justify-center gap-3 text-center flex-wrap">
          <span>${escapeHTML(t(ann.text))}</span>
          <a href="${href}" class="underline underline-offset-4 font-semibold whitespace-nowrap">${getLang() === "en" ? "Explore departures" : "Lihat jadwal"}</a>
        </div>
      </div>`;
  }

  function renderHeader() {
    const host = document.getElementById("nl-header");
    if (!host) return;
    const base = getBasePath();
    const file = getActiveFile();
    const isDest = ["destinasi-wisata.html", "detail-destinasi.html", "area-titik-penjemputan.html"].includes(file);
    const isPkg = ["paket-perjalanan.html", "detail-paket-itinerary.html", "paket-privat-grup.html", "transportasi-akomodasi.html"].includes(file);
    const isExp = ["aktivitas-pengalaman.html", "galeri-perjalanan.html", "panduan-perjalanan.html"].includes(file);
    const isAbout = ["tentang-operator.html", "testimoni-wisatawan.html", "faq-kebijakan.html"].includes(file);

    host.className = "site-header";
    host.innerHTML = `
      <div class="nl-container flex items-center justify-between gap-4 lg:gap-8 h-[72px]">
        <a href="${base}index.html" class="flex items-center gap-2.5 text-primary no-underline shrink-0 whitespace-nowrap" aria-label="Nusa Langkah Beranda">
          <svg width="30" height="30" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <circle cx="24" cy="24" r="21" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.3" stroke-dasharray="2 3.5"/>
            <path d="M24 7L35.5 31H24V7Z" fill="var(--accent-teal)"/>
            <path d="M24 12.5L14 31H24V12.5Z" fill="var(--accent-brass)"/>
            <path d="M11 33.5h26c-2.2 4.8-7 7.2-13 7.2s-10.8-2.4-13-7.2Z" fill="currentColor"/>
            <path d="M9 43c5-1.8 10 1.8 15 0s10-1.8 15 0" stroke="var(--accent-brass)" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="1.8 3.6"/>
          </svg>
          <span class="font-display text-2xl font-semibold tracking-tight leading-none">Nusa Langkah</span>
        </a>

        <nav class="hidden lg:flex items-center gap-5 xl:gap-7" aria-label="Navigasi Utama">
          <a href="${base}index.html" class="nav-link ${file === "index.html" ? "is-active" : ""}" data-i18n="nav_home">${ui("nav_home")}</a>

          <div class="nav-group">
            <a href="${base}pages/destinasi-wisata.html" class="nav-link flex items-center gap-1 ${isDest ? "is-active" : ""}">
              <span data-i18n="nav_dest_group">${ui("nav_dest_group")}</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
            </a>
            <div class="nav-dropdown">
              <a href="${base}pages/destinasi-wisata.html" class="${file === "destinasi-wisata.html" ? "is-active" : ""}" data-i18n="nav_dest">${ui("nav_dest")}</a>
              <a href="${base}pages/detail-destinasi.html" class="${file === "detail-destinasi.html" ? "is-active" : ""}" data-i18n="nav_dest_detail">${ui("nav_dest_detail")}</a>
              <a href="${base}pages/area-titik-penjemputan.html" class="${file === "area-titik-penjemputan.html" ? "is-active" : ""}" data-i18n="nav_area">${ui("nav_area")}</a>
            </div>
          </div>

          <div class="nav-group">
            <a href="${base}pages/paket-perjalanan.html" class="nav-link flex items-center gap-1 ${isPkg ? "is-active" : ""}">
              <span data-i18n="nav_pkg_group">${ui("nav_pkg_group")}</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
            </a>
            <div class="nav-dropdown">
              <a href="${base}pages/paket-perjalanan.html" class="${file === "paket-perjalanan.html" ? "is-active" : ""}" data-i18n="nav_pkg">${ui("nav_pkg")}</a>
              <a href="${base}pages/detail-paket-itinerary.html" class="${file === "detail-paket-itinerary.html" ? "is-active" : ""}" data-i18n="nav_itinerary">${ui("nav_itinerary")}</a>
              <a href="${base}pages/paket-privat-grup.html" class="${file === "paket-privat-grup.html" ? "is-active" : ""}" data-i18n="nav_private">${ui("nav_private")}</a>
              <a href="${base}pages/transportasi-akomodasi.html" class="${file === "transportasi-akomodasi.html" ? "is-active" : ""}" data-i18n="nav_transport">${ui("nav_transport")}</a>
            </div>
          </div>

          <div class="nav-group">
            <a href="${base}pages/aktivitas-pengalaman.html" class="nav-link flex items-center gap-1 ${isExp ? "is-active" : ""}">
              <span data-i18n="nav_exp_group">${ui("nav_exp_group")}</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
            </a>
            <div class="nav-dropdown">
              <a href="${base}pages/aktivitas-pengalaman.html" class="${file === "aktivitas-pengalaman.html" ? "is-active" : ""}" data-i18n="nav_activity">${ui("nav_activity")}</a>
              <a href="${base}pages/galeri-perjalanan.html" class="${file === "galeri-perjalanan.html" ? "is-active" : ""}" data-i18n="nav_gallery">${ui("nav_gallery")}</a>
              <a href="${base}pages/panduan-perjalanan.html" class="${file === "panduan-perjalanan.html" ? "is-active" : ""}" data-i18n="nav_guide">${ui("nav_guide")}</a>
            </div>
          </div>

          <div class="nav-group">
            <a href="${base}pages/tentang-operator.html" class="nav-link flex items-center gap-1 ${isAbout ? "is-active" : ""}">
              <span data-i18n="nav_about_group">${ui("nav_about_group")}</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
            </a>
            <div class="nav-dropdown">
              <a href="${base}pages/tentang-operator.html" class="${file === "tentang-operator.html" ? "is-active" : ""}" data-i18n="nav_about">${ui("nav_about")}</a>
              <a href="${base}pages/testimoni-wisatawan.html" class="${file === "testimoni-wisatawan.html" ? "is-active" : ""}" data-i18n="nav_testi">${ui("nav_testi")}</a>
              <a href="${base}pages/faq-kebijakan.html" class="${file === "faq-kebijakan.html" ? "is-active" : ""}" data-i18n="nav_faq">${ui("nav_faq")}</a>
            </div>
          </div>
        </nav>

        <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button type="button" class="btn-ghost-icon" data-search-open aria-label="Cari seluruh website" title="Cari">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
          <button type="button" class="btn-ghost-icon font-mono-tabular text-xs font-semibold w-auto px-2.5" data-lang-toggle aria-label="Ganti bahasa Indonesia / English">
            ${getLang().toUpperCase()}
          </button>
          <button type="button" class="btn-ghost-icon" data-theme-toggle aria-label="Ganti mode terang atau gelap"></button>
          <a href="${base}admin/login.html" class="inline-flex items-center gap-1.5 btn-outline !py-2 !px-3 !text-xs ml-0.5 whitespace-nowrap" aria-label="Masuk Panel Admin CMS" title="Panel Admin CMS">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <span class="hidden sm:inline">Admin</span>
          </a>
          <a href="${base}pages/konsultasi-pemesanan.html" class="hidden sm:inline-flex btn-primary !py-2 !px-4 !text-xs ml-1" data-i18n="nav_book">${ui("nav_book")}</a>
          <button type="button" class="btn-ghost-icon lg:hidden" data-mobile-open aria-label="Buka menu navigasi">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>

      <!-- Mobile Drawer -->
      <div id="nl-mobile-drawer" class="fixed inset-0 z-[150] hidden" role="dialog" aria-modal="true" aria-label="Menu Mobile">
        <div class="absolute inset-0 bg-black/55 backdrop-blur-xs" data-mobile-close></div>
        <div class="absolute right-0 top-0 bottom-0 w-[86%] max-w-[340px] surface-card border-l p-6 overflow-y-auto flex flex-col gap-5 shadow-2xl">
          <div class="flex items-center justify-between pb-4 border-b border-hairline">
            <span class="font-display text-2xl font-semibold text-primary">Nusa Langkah</span>
            <button type="button" class="btn-ghost-icon" data-mobile-close aria-label="Tutup menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>
          <div class="flex flex-col gap-1 text-sm">
            <a href="${base}index.html" class="py-2 font-semibold text-primary no-underline">${ui("nav_home")}</a>
            <div class="mt-3 mb-1 text-xs text-muted uppercase tracking-wider font-medium">${ui("nav_dest_group")}</div>
            <a href="${base}pages/destinasi-wisata.html" class="py-1.5 text-secondary no-underline">${ui("nav_dest")}</a>
            <a href="${base}pages/detail-destinasi.html" class="py-1.5 text-secondary no-underline">${ui("nav_dest_detail")}</a>
            <a href="${base}pages/area-titik-penjemputan.html" class="py-1.5 text-secondary no-underline">${ui("nav_area")}</a>
            <div class="mt-3 mb-1 text-xs text-muted uppercase tracking-wider font-medium">${ui("nav_pkg_group")}</div>
            <a href="${base}pages/paket-perjalanan.html" class="py-1.5 text-secondary no-underline">${ui("nav_pkg")}</a>
            <a href="${base}pages/detail-paket-itinerary.html" class="py-1.5 text-secondary no-underline">${ui("nav_itinerary")}</a>
            <a href="${base}pages/paket-privat-grup.html" class="py-1.5 text-secondary no-underline">${ui("nav_private")}</a>
            <a href="${base}pages/transportasi-akomodasi.html" class="py-1.5 text-secondary no-underline">${ui("nav_transport")}</a>
            <div class="mt-3 mb-1 text-xs text-muted uppercase tracking-wider font-medium">${ui("nav_exp_group")}</div>
            <a href="${base}pages/aktivitas-pengalaman.html" class="py-1.5 text-secondary no-underline">${ui("nav_activity")}</a>
            <a href="${base}pages/galeri-perjalanan.html" class="py-1.5 text-secondary no-underline">${ui("nav_gallery")}</a>
            <a href="${base}pages/panduan-perjalanan.html" class="py-1.5 text-secondary no-underline">${ui("nav_guide")}</a>
            <div class="mt-3 mb-1 text-xs text-muted uppercase tracking-wider font-medium">${ui("nav_about_group")}</div>
            <a href="${base}pages/tentang-operator.html" class="py-1.5 text-secondary no-underline">${ui("nav_about")}</a>
            <a href="${base}pages/testimoni-wisatawan.html" class="py-1.5 text-secondary no-underline">${ui("nav_testi")}</a>
            <a href="${base}pages/faq-kebijakan.html" class="py-1.5 text-secondary no-underline">${ui("nav_faq")}</a>
          </div>
          <div class="mt-auto pt-4 border-t border-hairline flex flex-col gap-2.5">
            <a href="${base}pages/konsultasi-pemesanan.html" class="btn-primary w-full">${ui("nav_book")}</a>
            <a href="${base}admin/login.html" class="btn-outline w-full text-xs">${ui("admin_link")}</a>
          </div>
        </div>
      </div>`;

    // Pindahkan drawer ke <body>. Header memakai backdrop-filter, sehingga elemen
    // "fixed" di dalamnya terkurung di header dan tertutup bar bawah / tombol WA.
    document.querySelectorAll("body > #nl-mobile-drawer").forEach((old) => old.remove());
    document.body.appendChild(host.querySelector("#nl-mobile-drawer"));
    document.body.classList.remove("nl-drawer-open");
    document.documentElement.classList.remove("nl-drawer-open");
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";

    setTheme(getTheme());
    bindHeaderEvents();
  }

  function bindHeaderEvents() {
    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = getLang() === "id" ? "en" : "id";
        setLang(next);
        renderAnnouncement();
        renderHeader();
        renderFooter();
        renderMobileBar();
        showToast(next === "en" ? "Language switched to English" : "Bahasa diubah ke Indonesia");
      });
    });

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = getTheme() === "dark" ? "light" : "dark";
        setTheme(next);
      });
    });

    document.querySelectorAll("[data-search-open]").forEach((btn) => {
      btn.addEventListener("click", openSearchOverlay);
    });

    const drawer = document.getElementById("nl-mobile-drawer");
    const setDrawerOpen = (open) => {
      if (!drawer) return;
      drawer.classList.toggle("hidden", !open);
      document.documentElement.classList.toggle("nl-drawer-open", open);
      document.body.classList.toggle("nl-drawer-open", open);
      document.body.style.overflow = open ? "hidden" : "";
      document.documentElement.style.overflow = open ? "hidden" : "";
      const panel = drawer.querySelector(":scope > div:last-child");
      if (panel) {
        panel.style.overflowY = "auto";
        panel.style.overflowX = "hidden";
        panel.style.webkitOverflowScrolling = "touch";
        panel.style.overscrollBehaviorY = "contain";
      }
    };

    document.querySelectorAll("[data-mobile-open]").forEach((b) => {
      b.addEventListener("click", () => setDrawerOpen(true));
    });
    document.querySelectorAll("[data-mobile-close]").forEach((b) => {
      b.addEventListener("click", () => setDrawerOpen(false));
    });
    // Tutup menu bila layar melebar ke ukuran desktop (mis. tablet diputar).
    window.matchMedia("(min-width: 1024px)").addEventListener("change", (event) => {
      if (event.matches && drawer && !drawer.classList.contains("hidden")) setDrawerOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && drawer && !drawer.classList.contains("hidden")) {
        setDrawerOpen(false);
      }
    });
  }

  function renderFooter() {
    const host = document.getElementById("nl-footer");
    if (!host || !window.NL_DATA) return;
    const base = getBasePath();
    const meta = window.NL_DATA.meta;
    host.className = "surface-card border-x-0 border-b-0 border-t border-hairline mt-20";
    host.innerHTML = `
      <div class="nl-container py-14">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-hairline">
          <div class="lg:col-span-4 space-y-4">
            <a href="${base}index.html" class="flex items-center gap-2.5 text-primary no-underline">
              <svg width="28" height="28" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                <circle cx="24" cy="24" r="21" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.3" stroke-dasharray="2 3.5"/>
                <path d="M24 7L35.5 31H24V7Z" fill="var(--accent-teal)"/>
                <path d="M24 12.5L14 31H24V12.5Z" fill="var(--accent-brass)"/>
                <path d="M11 33.5h26c-2.2 4.8-7 7.2-13 7.2s-10.8-2.4-13-7.2Z" fill="currentColor"/>
              </svg>
              <span class="font-display text-2xl font-semibold">Nusa Langkah</span>
            </a>
            <p class="text-sm text-secondary max-w-sm leading-relaxed">${escapeHTML(ui("footer_tagline"))}</p>
            <p class="font-mono-tabular text-xs text-muted">8°29'S 119°52'E · Labuan Bajo, NTT</p>
          </div>

          <div class="lg:col-span-3 space-y-2.5">
            <h3 class="text-xs font-semibold text-primary tracking-wider uppercase mb-3">${escapeHTML(ui("footer_pages"))}</h3>
            <ul class="space-y-2 text-sm text-secondary list-none p-0 m-0">
              <li><a href="${base}pages/destinasi-wisata.html" class="hover:text-accent no-underline">${ui("nav_dest")}</a></li>
              <li><a href="${base}pages/detail-destinasi.html" class="hover:text-accent no-underline">${ui("nav_dest_detail")}</a></li>
              <li><a href="${base}pages/paket-perjalanan.html" class="hover:text-accent no-underline">${ui("nav_pkg")}</a></li>
              <li><a href="${base}pages/detail-paket-itinerary.html" class="hover:text-accent no-underline">${ui("nav_itinerary")}</a></li>
              <li><a href="${base}pages/paket-privat-grup.html" class="hover:text-accent no-underline">${ui("nav_private")}</a></li>
              <li><a href="${base}pages/aktivitas-pengalaman.html" class="hover:text-accent no-underline">${ui("nav_activity")}</a></li>
              <li><a href="${base}pages/transportasi-akomodasi.html" class="hover:text-accent no-underline">${ui("nav_transport")}</a></li>
            </ul>
          </div>

          <div class="lg:col-span-2 space-y-2.5">
            <h3 class="text-xs font-semibold text-primary tracking-wider uppercase mb-3">${escapeHTML(ui("footer_info"))}</h3>
            <ul class="space-y-2 text-sm text-secondary list-none p-0 m-0">
              <li><a href="${base}pages/tentang-operator.html" class="hover:text-accent no-underline">${ui("nav_about")}</a></li>
              <li><a href="${base}pages/panduan-perjalanan.html" class="hover:text-accent no-underline">${ui("nav_guide")}</a></li>
              <li><a href="${base}pages/galeri-perjalanan.html" class="hover:text-accent no-underline">${ui("nav_gallery")}</a></li>
              <li><a href="${base}pages/testimoni-wisatawan.html" class="hover:text-accent no-underline">${ui("nav_testi")}</a></li>
              <li><a href="${base}pages/faq-kebijakan.html" class="hover:text-accent no-underline">${ui("nav_faq")}</a></li>
              <li><a href="${base}pages/area-titik-penjemputan.html" class="hover:text-accent no-underline">${ui("nav_area")}</a></li>
              <li><a href="${base}pages/konsultasi-pemesanan.html" class="hover:text-accent no-underline">${ui("nav_book")}</a></li>
            </ul>
          </div>

          <div class="lg:col-span-3 space-y-3 text-sm text-secondary">
            <h3 class="text-xs font-semibold text-primary tracking-wider uppercase mb-3">${escapeHTML(ui("footer_contact"))}</h3>
            <p class="m-0">${escapeHTML(meta.address)}</p>
            <p class="m-0 font-mono-tabular">${escapeHTML(meta.phone)}</p>
            <p class="m-0">${escapeHTML(meta.email)}</p>
            <p class="m-0 text-xs text-muted">${escapeHTML(t(meta.hours))}</p>
            <div class="flex items-center gap-4 pt-2 text-xs font-medium">
              <a href="${meta.social.instagram}" target="_blank" rel="noopener noreferrer" class="underline underline-offset-4 hover:text-accent">Instagram</a>
              <a href="${meta.social.youtube}" target="_blank" rel="noopener noreferrer" class="underline underline-offset-4 hover:text-accent">YouTube</a>
              <a href="${meta.social.tiktok}" target="_blank" rel="noopener noreferrer" class="underline underline-offset-4 hover:text-accent">TikTok</a>
            </div>
          </div>
        </div>

        <div class="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted">
          <div class="space-y-1">
            <p class="m-0">© ${new Date().getFullYear()} Nusa Langkah. ${escapeHTML(ui("footer_demo_note"))}</p>
          </div>
          <div class="flex items-center gap-5 shrink-0">
            <a href="${base}pages/faq-kebijakan.html" class="hover:text-primary no-underline">${getLang() === "en" ? "Policies" : "Kebijakan"}</a>
            <a href="${base}admin/login.html" class="hover:text-accent font-medium no-underline">${ui("admin_link")}</a>
            <a href="${base}admin/panduan.html" class="hover:text-accent font-medium no-underline">${getLang() === "en" ? "CMS Guide" : "Panduan Admin"}</a>
          </div>
        </div>
      </div>`;
  }

  function renderMobileBar() {
    let bar = document.getElementById("nl-mobile-bar");
    if (!bar) {
      bar = document.createElement("nav");
      bar.id = "nl-mobile-bar";
      bar.className = "mobile-action-bar";
      bar.setAttribute("aria-label", "Aksi Cepat Mobile");
      document.body.appendChild(bar);
      document.body.classList.add("has-mobile-bar");
    }
    const base = getBasePath();
    const wa = (window.NL_DATA && window.NL_DATA.meta.whatsapp) || "6281234567890";
    const phone = (window.NL_DATA && window.NL_DATA.meta.phone) || "+6281234567890";
    bar.innerHTML = `
      <a href="https://wa.me/${wa}?text=${encodeURIComponent("Halo Nusa Langkah, saya ingin berkonsultasi mengenai perjalanan.")}" target="_blank" rel="noopener noreferrer">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        <span>${ui("action_wa")}</span>
      </a>
      <a href="tel:${phone.replace(/[^+\d]/g, "")}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span>${ui("action_call")}</span>
      </a>
      <a href="${base}pages/area-titik-penjemputan.html">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
        <span>${ui("action_loc")}</span>
      </a>
      <a href="${base}pages/konsultasi-pemesanan.html" class="is-primary">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
        <span>${ui("action_book")}</span>
      </a>`;
  }

  function renderFloatingWidgets() {
    if (document.getElementById("nl-wa-float")) return;
    const wa = (window.NL_DATA && window.NL_DATA.meta.whatsapp) || "6281234567890";
    const wrap = document.createElement("div");
    wrap.id = "nl-wa-float";
    wrap.className = "wa-float-wrap no-print";
    wrap.innerHTML = `
      <div class="wa-menu" id="nl-wa-menu">
        <p class="text-xs font-semibold text-primary m-0 mb-2.5">${getLang() === "en" ? "Choose Consultation Desk" : "Pilih Tujuan Konsultasi"}</p>
        <div class="flex flex-col gap-1.5 text-sm">
          <a href="https://wa.me/${wa}?text=${encodeURIComponent("Halo Nusa Langkah, saya ingin konsultasi paket perjalanan.")}" target="_blank" rel="noopener noreferrer" class="p-2 rounded hover:bg-black/5 dark:hover:bg-white/5 no-underline text-secondary">1. Paket &amp; Jadwal Umum</a>
          <a href="https://wa.me/${wa}?text=${encodeURIComponent("Halo Nusa Langkah, saya tertarik dengan Perjalanan Privat / Charter Phinisi.")}" target="_blank" rel="noopener noreferrer" class="p-2 rounded hover:bg-black/5 dark:hover:bg-white/5 no-underline text-secondary">2. Trip Privat &amp; Charter</a>
          <a href="https://wa.me/${wa}?text=${encodeURIComponent("Halo Nusa Langkah, saya ingin meminta proposal perjalanan rombongan/korporat.")}" target="_blank" rel="noopener noreferrer" class="p-2 rounded hover:bg-black/5 dark:hover:bg-white/5 no-underline text-secondary">3. Grup &amp; Perusahaan</a>
        </div>
      </div>
      <button type="button" id="nl-wa-trigger" class="btn-primary shadow-lg !rounded-full !py-3 !px-5 text-xs" aria-expanded="false" aria-controls="nl-wa-menu">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        <span>WhatsApp</span>
      </button>`;
    document.body.appendChild(wrap);

    const trigger = document.getElementById("nl-wa-trigger");
    const menu = document.getElementById("nl-wa-menu");
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = menu.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (e) => {
      if (!wrap.contains(e.target)) {
        menu.classList.remove("is-open");
        trigger.setAttribute("aria-expanded", "false");
      }
    });

    // Back to top button
    const topBtn = document.createElement("button");
    topBtn.type = "button";
    topBtn.className = "back-to-top no-print";
    topBtn.setAttribute("aria-label", "Kembali ke atas");
    topBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6-6-6 6"/></svg>';
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    document.body.appendChild(topBtn);

    window.addEventListener("scroll", () => {
      topBtn.classList.toggle("is-visible", window.scrollY > 420);
    }, { passive: true });
  }

  // Global Search Modal
  function openSearchOverlay() {
    let overlay = document.getElementById("nl-search-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "nl-search-overlay";
      overlay.className = "nl-overlay";
      overlay.setAttribute("role", "dialog");
      overlay.setAttribute("aria-modal", "true");
      overlay.setAttribute("aria-label", "Pencarian Website");
      overlay.innerHTML = `
        <div class="surface-card rounded-lg w-full max-w-2xl p-6 shadow-2xl max-h-[85vh] flex flex-col gap-4">
          <div class="flex items-center justify-between gap-3 pb-3 border-b border-hairline">
            <input id="nl-search-input" type="search" class="nl-input !border-0 !shadow-none !px-0 text-base" placeholder="${escapeHTML(ui("search_placeholder"))}" autofocus />
            <button type="button" class="btn-ghost-icon shrink-0" id="nl-search-close" aria-label="Tutup pencarian">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>
          <div id="nl-search-results" class="overflow-y-auto space-y-2 max-h-[55vh] text-sm"></div>
        </div>`;
      document.body.appendChild(overlay);
      overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.classList.remove("is-open"); });
      document.getElementById("nl-search-close").addEventListener("click", () => overlay.classList.remove("is-open"));
      document.getElementById("nl-search-input").addEventListener("input", (e) => renderSearchResults(e.target.value));
    }
    overlay.classList.add("is-open");
    const input = document.getElementById("nl-search-input");
    input.placeholder = ui("search_placeholder");
    input.value = "";
    renderSearchResults("");
    setTimeout(() => input.focus(), 60);
  }

  function renderSearchResults(query) {
    const host = document.getElementById("nl-search-results");
    if (!host || !window.NL_DATA) return;
    const base = getBasePath();
    const q = (query || "").toLowerCase().trim();
    const index = [
      ...window.NL_DATA.packages.map((p) => ({
        type: getLang() === "en" ? "Package" : "Paket",
        title: t(p.title),
        sub: t(p.destinationLabel) + " · " + t(p.durationLabel) + " · " + formatIDR(p.pricePerPax),
        url: base + "pages/detail-paket-itinerary.html?id=" + encodeURIComponent(p.id)
      })),
      ...window.NL_DATA.destinations.map((d) => ({
        type: getLang() === "en" ? "Destination" : "Destinasi",
        title: t(d.name),
        sub: t(d.region) + " · " + t(d.bestSeason),
        url: base + "pages/detail-destinasi.html?id=" + encodeURIComponent(d.id)
      })),
      ...window.NL_DATA.activities.map((a) => ({
        type: getLang() === "en" ? "Activity" : "Aktivitas",
        title: t(a.title),
        sub: t(a.duration),
        url: base + "pages/aktivitas-pengalaman.html"
      })),
      ...window.NL_DATA.faqs.map((f) => ({
        type: "FAQ",
        title: t(f.q),
        sub: t(f.a).slice(0, 80) + "…",
        url: base + "pages/faq-kebijakan.html"
      }))
    ];
    const matches = q ? index.filter((item) => (item.title + " " + item.sub + " " + item.type).toLowerCase().includes(q)) : index.slice(0, 7);
    if (!matches.length) {
      host.innerHTML = `<p class="text-muted py-6 text-center">${getLang() === "en" ? "No matching entries found." : "Tidak ada hasil yang cocok."}</p>`;
      return;
    }
    host.innerHTML = matches.map((m) => `
      <a href="${m.url}" class="block p-3 rounded border border-transparent hover:border-hairline hover:bg-black/[0.03] dark:hover:bg-white/[0.04] no-underline transition-colors">
        <div class="text-xs text-brass font-mono-tabular mb-0.5">${escapeHTML(m.type)}</div>
        <div class="font-semibold text-primary">${escapeHTML(m.title)}</div>
        <div class="text-xs text-muted mt-0.5">${escapeHTML(m.sub)}</div>
      </a>`).join("");
  }

  // Lightbox Modal
  function openLightbox(src, title, caption) {
    let lb = document.getElementById("nl-lightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "nl-lightbox";
      lb.className = "nl-overlay";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.innerHTML = `
        <div class="surface-card rounded-lg max-w-4xl w-full overflow-hidden shadow-2xl">
          <div class="relative bg-black">
            <img id="nl-lb-img" src="" alt="" class="w-full max-h-[72vh] object-contain mx-auto" />
            <button type="button" id="nl-lb-close" class="absolute top-3 right-3 bg-black/60 text-white rounded-full w-9 h-9 flex items-center justify-center border-0 cursor-pointer" aria-label="Tutup foto">✕</button>
          </div>
          <div class="p-4 flex items-center justify-between gap-4">
            <div>
              <div id="nl-lb-title" class="font-display text-xl font-semibold text-primary"></div>
              <div id="nl-lb-cap" class="text-xs text-muted font-mono-tabular mt-0.5"></div>
            </div>
          </div>
        </div>`;
      document.body.appendChild(lb);
      lb.addEventListener("click", (e) => { if (e.target === lb) lb.classList.remove("is-open"); });
      document.getElementById("nl-lb-close").addEventListener("click", () => lb.classList.remove("is-open"));
    }
    document.getElementById("nl-lb-img").src = src;
    document.getElementById("nl-lb-img").alt = title || "";
    document.getElementById("nl-lb-title").textContent = title || "";
    document.getElementById("nl-lb-cap").textContent = caption || "";
    lb.classList.add("is-open");
  }

  // Compare Floating Bar & Modal
  function updateCompareBar() {
    const ids = getList("nl_compare");
    let bar = document.getElementById("nl-compare-bar");
    if (!ids.length) {
      if (bar) bar.remove();
      return;
    }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "nl-compare-bar";
      bar.className = "fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[80] surface-card shadow-xl rounded-md px-4 py-2.5 flex items-center gap-4 border border-strong no-print";
      document.body.appendChild(bar);
    }
    bar.innerHTML = `
      <span class="text-xs font-medium text-primary whitespace-nowrap">${ids.length}/3 ${getLang() === "en" ? "selected" : "dipilih"}</span>
      <button type="button" class="btn-primary !py-1.5 !px-3.5 !text-xs" id="nl-compare-open">${ui("compare_btn")}</button>
      <button type="button" class="text-xs text-muted hover:text-primary bg-transparent border-0 cursor-pointer" id="nl-compare-clear">Reset</button>`;
    document.getElementById("nl-compare-open").addEventListener("click", openCompareModal);
    document.getElementById("nl-compare-clear").addEventListener("click", () => {
      localStorage.setItem("nl_compare", "[]");
      updateCompareBar();
      document.dispatchEvent(new CustomEvent("nl:comparechange"));
    });
  }

  function openCompareModal() {
    const ids = getList("nl_compare");
    const pkgs = (window.NL_DATA.packages || []).filter((p) => ids.includes(p.id));
    if (!pkgs.length) return;
    let modal = document.getElementById("nl-compare-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "nl-compare-modal";
      modal.className = "nl-overlay";
      document.body.appendChild(modal);
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("is-open"); });
    }
    const base = getBasePath();
    modal.innerHTML = `
      <div class="surface-card rounded-lg max-w-4xl w-full p-6 shadow-2xl max-h-[88vh] overflow-auto">
        <div class="flex items-center justify-between pb-4 border-b border-hairline mb-4">
          <h2 class="font-display text-2xl font-semibold text-primary m-0">${getLang() === "en" ? "Package Comparison" : "Perbandingan Paket Perjalanan"}</h2>
          <button type="button" class="btn-ghost-icon" id="nl-cmp-close" aria-label="Tutup">✕</button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm border-collapse">
            <thead>
              <tr class="border-b border-hairline text-left">
                <th class="py-3 pr-4 text-xs text-muted font-medium">${getLang() === "en" ? "Attribute" : "Aspek"}</th>
                ${pkgs.map((p) => `<th class="py-3 px-4 font-display text-xl text-primary">${escapeHTML(t(p.title))}</th>`).join("")}
              </tr>
            </thead>
            <tbody class="text-secondary">
              <tr class="border-b border-hairline"><td class="py-3 pr-4 font-medium">${getLang() === "en" ? "Destination" : "Destinasi"}</td>${pkgs.map((p) => `<td class="py-3 px-4">${escapeHTML(t(p.destinationLabel))}</td>`).join("")}</tr>
              <tr class="border-b border-hairline"><td class="py-3 pr-4 font-medium">${getLang() === "en" ? "Duration" : "Durasi"}</td>${pkgs.map((p) => `<td class="py-3 px-4 font-mono-tabular">${escapeHTML(t(p.durationLabel))}</td>`).join("")}</tr>
              <tr class="border-b border-hairline"><td class="py-3 pr-4 font-medium">${getLang() === "en" ? "Indicative Price" : "Harga Indikatif"}</td>${pkgs.map((p) => `<td class="py-3 px-4 font-mono-tabular text-primary font-semibold">${formatIDR(p.pricePerPax)}</td>`).join("")}</tr>
              <tr class="border-b border-hairline"><td class="py-3 pr-4 font-medium">${getLang() === "en" ? "Capacity" : "Kapasitas"}</td>${pkgs.map((p) => `<td class="py-3 px-4 font-mono-tabular">${p.minPax}–${p.maxPax} pax</td>`).join("")}</tr>
              <tr><td class="py-3 pr-4"></td>${pkgs.map((p) => `<td class="py-4 px-4"><a href="${base}pages/detail-paket-itinerary.html?id=${p.id}" class="btn-outline !py-1.5 !px-3 !text-xs">${getLang() === "en" ? "View Itinerary" : "Lihat Itinerary"}</a></td>`).join("")}</tr>
            </tbody>
          </table>
        </div>
      </div>`;
    modal.classList.add("is-open");
    document.getElementById("nl-cmp-close").addEventListener("click", () => modal.classList.remove("is-open"));
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      el.textContent = ui(k);
    });
    document.querySelectorAll("[data-i18n-id]").forEach((el) => {
      const lang = getLang();
      const val = lang === "en" ? el.getAttribute("data-i18n-en") : el.getAttribute("data-i18n-id");
      if (val !== null) el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-html-id]").forEach((el) => {
      const lang = getLang();
      const val = lang === "en" ? el.getAttribute("data-i18n-html-en") : el.getAttribute("data-i18n-html-id");
      if (val !== null) el.innerHTML = val;
    });
    document.querySelectorAll("[data-i18n-ph-id]").forEach((el) => {
      const lang = getLang();
      const val = lang === "en" ? el.getAttribute("data-i18n-ph-en") : el.getAttribute("data-i18n-ph-id");
      if (val !== null) el.setAttribute("placeholder", val);
    });
  }

  function initObservers() {
    const revealEls = document.querySelectorAll(".reveal");
    const routeEls = document.querySelectorAll(".route-path-draw");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(entry.target.classList.contains("route-path-draw") ? "is-drawn" : "is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealEls.forEach((el) => io.observe(el));
      routeEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      routeEls.forEach((el) => el.classList.add("is-drawn"));
    }
  }

  // Expose helper namespace
  window.NL = {
    getBasePath, getLang, setLang, getTheme, setTheme,
    formatIDR, t, ui, escapeHTML, showToast,
    getList, toggleFavorite, toggleCompare, openLightbox, openSearchOverlay,
    applyTranslations, updateCompareBar
  };

  function boot() {
    document.documentElement.lang = getLang();
    setTheme(getTheme());
    renderAnnouncement();
    renderHeader();
    renderFooter();
    renderMobileBar();
    renderFloatingWidgets();
    applyTranslations();
    updateCompareBar();
    initObservers();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
