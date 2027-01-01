/**
 * RENDRA AJI — Global Haute-Editorial Script
 * Scroll Progress Bar, Live Jakarta Clock, Refined Header + Prominent Obsidian/Brass Admin Button,
 * Bilingual ID/EN, Darkroom Theme, Velocity-Tilt Cursor Preview, Search, Lightbox, Compare.
 */
(function () {
  const isSub = window.location.pathname.includes("/pages/");
  const base = isSub ? "../" : "./";
  const pageBase = isSub ? "" : "pages/";

  function getLang() {
    try { return localStorage.getItem("ra_lang") || "id"; } catch (e) { return "id"; }
  }
  function setLang(lang) {
    try { localStorage.setItem("ra_lang", lang); } catch (e) {}
    document.documentElement.lang = lang;
    applyTranslations();
    renderChrome();
    document.dispatchEvent(new CustomEvent("ra:langchange", { detail: { lang } }));
  }

  function getTheme() {
    return document.documentElement.classList.contains("dark") ? "dark" : "light";
  }
  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("ra_theme", dark ? "dark" : "light"); } catch (e) {}
    const btn = document.getElementById("ra-theme-btn");
    if (btn) btn.textContent = dark ? "LIGHT" : "DARK";
  }

  function applyTranslations() {
    const lang = getLang();
    document.querySelectorAll("[data-i18n-id]").forEach((el) => {
      const val = el.getAttribute("data-i18n-" + lang);
      if (val !== null) el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-ph-id]").forEach((el) => {
      const val = el.getAttribute("data-i18n-ph-" + lang);
      if (val !== null) el.setAttribute("placeholder", val);
    });
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function isActive(target) {
    const p = window.location.pathname;
    if (target === "index.html") return p.endsWith("/") || p.endsWith("/index.html") || p.endsWith("/portofolio/index.html");
    return p.endsWith("/" + target);
  }

  function initScrollProgress() {
    let bar = document.getElementById("ra-scroll-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "ra-scroll-bar";
      document.body.appendChild(bar);
    }
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      bar.style.width = pct + "%";
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initJakartaClock() {
    const tick = () => {
      const els = document.querySelectorAll("[data-jkt-clock]");
      if (!els.length) return;
      try {
        const str = new Intl.DateTimeFormat("id-ID", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        }).format(new Date()).replace(/\./g, ":") + " WIB";
        els.forEach((el) => { el.textContent = str; });
      } catch (e) {}
    };
    tick();
    setInterval(tick, 1000);
  }

  function renderChrome() {
    const d = window.RA_STORE.load();
    const lang = getLang();
    const t = d.i18n[lang] || d.i18n.id;
    const ann = d.meta && d.meta.announcement;

    // Announcement
    const annEl = document.getElementById("ra-announcement");
    if (annEl) {
      if (ann && ann.active) {
        const href = isSub ? "../" + ann.link : ann.link;
        annEl.innerHTML = `
          <div class="ra-announcement">
            <div class="ra-container py-2 flex items-center justify-between gap-4">
              <p class="truncate flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-[#CFAF7E] shrink-0"></span>
                <span class="truncate">${esc(ann.text[lang] || ann.text.id)}</span>
              </p>
              <a href="${href}" class="font-mono-idx text-[10px] uppercase tracking-[0.12em] text-[#CFAF7E] hover:text-white shrink-0">${lang === "en" ? "Inquire ↗" : "Diskusi ↗"}</a>
            </div>
          </div>`;
      } else {
        annEl.innerHTML = "";
      }
    }

    // Header (Refined Luxury Obsidian/Brass Styling + Unmissable Admin Button)
    const header = document.getElementById("ra-header");
    if (header) {
      const avail = (d.meta && d.meta.availability) || { code: "open", label: { id: "Tersedia", en: "Available" } };
      const dotCls = avail.code === "limited" ? "status-limited" : avail.code === "booked" ? "status-booked" : "status-open";
      header.className = "ra-header";
      header.innerHTML = `
        <div class="ra-container py-3.5 flex items-center justify-between gap-4">
          <a href="${base}index.html" class="flex items-center gap-3 shrink-0 text-decoration-none group">
            <img src="${base}assets/icons/logo-mark.svg" alt="${esc(d.meta.brandName)}" class="w-8 h-8 transition-transform duration-300 group-hover:rotate-3" />
            <div class="leading-none">
              <span class="font-display text-[1.45rem] tracking-tight block">${esc(d.meta.brandName)}</span>
              <span class="font-mono-idx text-[9px] uppercase tracking-[0.14em] text-muted hidden sm:inline-flex items-center gap-1.5 mt-0.5">
                <span class="status-dot ${dotCls}"></span>
                <span>${esc((avail.label && avail.label[lang]) || "Q1 2027")}</span>
              </span>
            </div>
          </a>

          <!-- Minimalist Editorial Nav -->
          <nav class="hidden lg:flex items-center gap-7 text-[12px] tracking-[0.04em] uppercase font-medium" aria-label="Navigasi utama">
            <a href="${base}index.html" class="ra-nav-link hover:text-accent ${isActive("index.html") ? "is-active text-accent font-semibold" : ""}">${esc(t.nav_home)}</a>

            <div class="ra-nav-group">
              <button type="button" class="ra-nav-link flex items-center gap-1 hover:text-accent cursor-pointer uppercase">
                <span>${esc(t.nav_work_group)}</span><span class="text-[9px] opacity-60">▾</span>
              </button>
              <div class="ra-dropdown">
                <a href="${pageBase}portofolio-proyek.html" class="${isActive("portofolio-proyek.html") ? "active" : ""}"><span>${esc(t.nav_portfolio)}</span><span class="font-mono-idx text-[9px] opacity-50">05</span></a>
                <a href="${pageBase}detail-studi-kasus.html" class="${isActive("detail-studi-kasus.html") ? "active" : ""}"><span>${esc(t.nav_case)}</span><span class="font-mono-idx text-[9px] opacity-50">06</span></a>
                <a href="${pageBase}galeri-karya.html" class="${isActive("galeri-karya.html") ? "active" : ""}"><span>${esc(t.nav_gallery)}</span><span class="font-mono-idx text-[9px] opacity-50">11</span></a>
                <a href="${pageBase}klien-kolaborasi.html" class="${isActive("klien-kolaborasi.html") ? "active" : ""}"><span>${esc(t.nav_clients)}</span><span class="font-mono-idx text-[9px] opacity-50">10</span></a>
              </div>
            </div>

            <div class="ra-nav-group">
              <button type="button" class="ra-nav-link flex items-center gap-1 hover:text-accent cursor-pointer uppercase">
                <span>${esc(t.nav_profile_group)}</span><span class="text-[9px] opacity-60">▾</span>
              </button>
              <div class="ra-dropdown">
                <a href="${pageBase}tentang-saya.html" class="${isActive("tentang-saya.html") ? "active" : ""}"><span>${esc(t.nav_about)}</span><span class="font-mono-idx text-[9px] opacity-50">02</span></a>
                <a href="${pageBase}keahlian-kompetensi.html" class="${isActive("keahlian-kompetensi.html") ? "active" : ""}"><span>${esc(t.nav_skills)}</span><span class="font-mono-idx text-[9px] opacity-50">03</span></a>
                <a href="${pageBase}pengalaman-kerja.html" class="${isActive("pengalaman-kerja.html") ? "active" : ""}"><span>${esc(t.nav_exp)}</span><span class="font-mono-idx text-[9px] opacity-50">07</span></a>
                <a href="${pageBase}pendidikan-sertifikasi.html" class="${isActive("pendidikan-sertifikasi.html") ? "active" : ""}"><span>${esc(t.nav_edu)}</span><span class="font-mono-idx text-[9px] opacity-50">08</span></a>
              </div>
            </div>

            <div class="ra-nav-group">
              <button type="button" class="ra-nav-link flex items-center gap-1 hover:text-accent cursor-pointer uppercase">
                <span>${esc(t.nav_service_group)}</span><span class="text-[9px] opacity-60">▾</span>
              </button>
              <div class="ra-dropdown">
                <a href="${pageBase}layanan-profesional.html" class="${isActive("layanan-profesional.html") ? "active" : ""}"><span>${esc(t.nav_services)}</span><span class="font-mono-idx text-[9px] opacity-50">04</span></a>
                <a href="${pageBase}proses-kerja.html" class="${isActive("proses-kerja.html") ? "active" : ""}"><span>${esc(t.nav_process)}</span><span class="font-mono-idx text-[9px] opacity-50">09</span></a>
                <a href="${pageBase}testimoni.html" class="${isActive("testimoni.html") ? "active" : ""}"><span>${esc(t.nav_testimonials)}</span><span class="font-mono-idx text-[9px] opacity-50">12</span></a>
              </div>
            </div>

            <div class="ra-nav-group">
              <button type="button" class="ra-nav-link flex items-center gap-1 hover:text-accent cursor-pointer uppercase">
                <span>${esc(t.nav_more_group)}</span><span class="text-[9px] opacity-60">▾</span>
              </button>
              <div class="ra-dropdown">
                <a href="${pageBase}artikel-insight.html" class="${isActive("artikel-insight.html") ? "active" : ""}"><span>${esc(t.nav_articles)}</span><span class="font-mono-idx text-[9px] opacity-50">13</span></a>
                <a href="${pageBase}cv-informasi.html" class="${isActive("cv-informasi.html") ? "active" : ""}"><span>${esc(t.nav_cv)}</span><span class="font-mono-idx text-[9px] opacity-50">14</span></a>
              </div>
            </div>

            <a href="${pageBase}kontak-kolaborasi.html" class="ra-nav-link hover:text-accent ${isActive("kontak-kolaborasi.html") ? "is-active text-accent font-semibold" : ""}">${esc(t.nav_contact)}</a>
          </nav>

          <!-- Refined Right Controls + PROMINENT LUXURY ADMIN BUTTON -->
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" id="ra-search-open" class="hidden sm:inline-flex ra-icon-btn" title="Cari" aria-label="Cari">
              <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
            </button>
            <button type="button" id="ra-lang-btn" class="ra-icon-btn" aria-label="Switch Language">${lang === "id" ? "EN" : "ID"}</button>
            <button type="button" id="ra-theme-btn" class="hidden md:inline-flex ra-icon-btn" aria-label="Toggle Theme">${getTheme() === "dark" ? "LIGHT" : "DARK"}</button>

            <a href="${base}admin/login.html" class="btn-admin-header" aria-label="Masuk Panel Admin CMS" title="Masuk Panel Admin CMS">
              <svg class="w-3 h-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="11" width="18" height="11" rx="1.5"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              <span>${esc(t.admin_btn)}</span>
            </a>

            <button type="button" id="ra-mobile-open" class="lg:hidden ra-icon-btn">MENU</button>
          </div>
        </div>

        <!-- Mobile Drawer -->
        <div id="ra-mobile-drawer" class="hidden lg:hidden border-t border-hairline bg-[var(--bg-surface)] max-h-[82vh] overflow-y-auto">
          <div class="ra-container py-6 space-y-5 text-sm">
            <a href="${base}admin/login.html" class="btn-admin-header w-full justify-center py-3 h-auto">Panel Admin &amp; CMS Rendra Aji</a>
            <div class="grid grid-cols-2 gap-x-4 gap-y-3">
              <a href="${base}index.html" class="font-medium">${esc(t.nav_home)}</a>
              <a href="${pageBase}tentang-saya.html">${esc(t.nav_about)}</a>
              <a href="${pageBase}keahlian-kompetensi.html">${esc(t.nav_skills)}</a>
              <a href="${pageBase}layanan-profesional.html">${esc(t.nav_services)}</a>
              <a href="${pageBase}portofolio-proyek.html">${esc(t.nav_portfolio)}</a>
              <a href="${pageBase}detail-studi-kasus.html">${esc(t.nav_case)}</a>
              <a href="${pageBase}pengalaman-kerja.html">${esc(t.nav_exp)}</a>
              <a href="${pageBase}pendidikan-sertifikasi.html">${esc(t.nav_edu)}</a>
              <a href="${pageBase}proses-kerja.html">${esc(t.nav_process)}</a>
              <a href="${pageBase}klien-kolaborasi.html">${esc(t.nav_clients)}</a>
              <a href="${pageBase}galeri-karya.html">${esc(t.nav_gallery)}</a>
              <a href="${pageBase}testimoni.html">${esc(t.nav_testimonials)}</a>
              <a href="${pageBase}artikel-insight.html">${esc(t.nav_articles)}</a>
              <a href="${pageBase}cv-informasi.html">${esc(t.nav_cv)}</a>
              <a href="${pageBase}kontak-kolaborasi.html" class="col-span-2 font-semibold text-accent pt-3 border-t border-hairline">${esc(t.nav_contact)} →</a>
            </div>
            <div class="flex gap-2 pt-3 border-t border-hairline">
              <button type="button" id="ra-mobile-theme" class="flex-1 ra-icon-btn h-10">${getTheme() === "dark" ? "MODE TERANG" : "MODE GELAP"}</button>
              <a href="${base}admin/panduan.html" class="flex-1 ra-icon-btn h-10">PANDUAN ADMIN</a>
            </div>
          </div>
        </div>
      `;

      header.querySelector("#ra-lang-btn").addEventListener("click", () => setLang(getLang() === "id" ? "en" : "id"));
      const themeBtn = header.querySelector("#ra-theme-btn");
      if (themeBtn) themeBtn.addEventListener("click", toggleTheme);
      const mobTheme = header.querySelector("#ra-mobile-theme");
      if (mobTheme) mobTheme.addEventListener("click", () => { toggleTheme(); renderChrome(); });
      header.querySelector("#ra-mobile-open").addEventListener("click", () => {
        header.querySelector("#ra-mobile-drawer").classList.toggle("hidden");
        fitDrawer();
      });
      const searchBtn = header.querySelector("#ra-search-open");
      if (searchBtn) searchBtn.addEventListener("click", openSearch);
    }

    // Dramatic Velvet Obsidian Footer
    const footer = document.getElementById("ra-footer");
    if (footer) {
      footer.className = "surface-obsidian border-t border-obsidian-line mt-0";
      footer.innerHTML = `
        <div class="ra-container py-16 lg:py-24 grid grid-cols-1 md:grid-cols-12 gap-12">
          <div class="md:col-span-5 space-y-5">
            <div class="font-display text-5xl lg:text-6xl leading-none tracking-tight text-[#F4F0E8]">${esc(d.meta.brandName)}<span class="italic text-[#CFAF7E]">.</span></div>
            <p class="text-sm text-[#B8B0A4] max-w-sm leading-relaxed">${esc(d.meta.role[lang] || d.meta.role.id)}</p>
            <div class="text-[11px] font-mono-idx text-[#8F877B] space-y-1 pt-2">
              <div>${esc(d.meta.location)}</div>
              <div>${esc(d.meta.email)} · ${esc(d.meta.phone)}</div>
              <div class="text-[#CFAF7E]">LOCAL TIME: <span data-jkt-clock>--:--:-- WIB</span></div>
            </div>
          </div>
          <div class="md:col-span-3 space-y-2.5 text-xs text-[#C8C0B4]">
            <div class="font-mono-idx text-[10px] uppercase tracking-[0.18em] text-[#CFAF7E] mb-4">${lang === "en" ? "Index" : "Indeks"}</div>
            <a href="${pageBase}portofolio-proyek.html" class="block hover:text-white transition-colors">${esc(t.nav_portfolio)}</a>
            <a href="${pageBase}detail-studi-kasus.html" class="block hover:text-white transition-colors">${esc(t.nav_case)}</a>
            <a href="${pageBase}galeri-karya.html" class="block hover:text-white transition-colors">${esc(t.nav_gallery)}</a>
            <a href="${pageBase}layanan-profesional.html" class="block hover:text-white transition-colors">${esc(t.nav_services)}</a>
            <a href="${pageBase}proses-kerja.html" class="block hover:text-white transition-colors">${esc(t.nav_process)}</a>
            <a href="${pageBase}cv-informasi.html" class="block hover:text-white transition-colors">${esc(t.nav_cv)}</a>
          </div>
          <div class="md:col-span-2 space-y-2.5 text-xs text-[#C8C0B4]">
            <div class="font-mono-idx text-[10px] uppercase tracking-[0.18em] text-[#CFAF7E] mb-4">${lang === "en" ? "Practice" : "Praktik"}</div>
            <a href="${pageBase}tentang-saya.html" class="block hover:text-white transition-colors">${esc(t.nav_about)}</a>
            <a href="${pageBase}keahlian-kompetensi.html" class="block hover:text-white transition-colors">${esc(t.nav_skills)}</a>
            <a href="${pageBase}pengalaman-kerja.html" class="block hover:text-white transition-colors">${esc(t.nav_exp)}</a>
            <a href="${pageBase}pendidikan-sertifikasi.html" class="block hover:text-white transition-colors">${esc(t.nav_edu)}</a>
            <a href="${pageBase}artikel-insight.html" class="block hover:text-white transition-colors">${esc(t.nav_articles)}</a>
            <a href="${pageBase}kontak-kolaborasi.html" class="block hover:text-white transition-colors">${esc(t.nav_contact)}</a>
          </div>
          <div class="md:col-span-2 space-y-2.5 text-xs text-[#C8C0B4]">
            <div class="font-mono-idx text-[10px] uppercase tracking-[0.18em] text-[#CFAF7E] mb-4">Sistem</div>
            <a href="${base}admin/login.html" class="block font-semibold text-[#CFAF7E] hover:text-white transition-colors">Panel Admin CMS ↗</a>
            <a href="${base}admin/panduan.html" class="block hover:text-white transition-colors">Panduan Penggunaan</a>
            <a href="${d.meta.social.linkedin}" target="_blank" rel="noopener noreferrer" class="block hover:text-white transition-colors">LinkedIn ↗</a>
            <a href="${d.meta.social.instagram}" target="_blank" rel="noopener noreferrer" class="block hover:text-white transition-colors">Instagram ↗</a>
            <a href="${d.meta.social.behance}" target="_blank" rel="noopener noreferrer" class="block hover:text-white transition-colors">Behance ↗</a>
          </div>
        </div>
        <div class="border-t border-obsidian-line">
          <div class="ra-container py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[10px] font-mono-idx uppercase tracking-wider text-[#8F877B]">
            <span>© 2026 ${esc(d.meta.brandName)} — ${esc(t.footer_note)}</span>
            <button type="button" onclick="window.scrollTo({top:0,behavior:'smooth'})" class="text-[#CFAF7E] hover:text-white cursor-pointer">↑ ${lang === "en" ? "Back to top" : "Ke atas"}</button>
          </div>
        </div>
        <div class="ra-mobile-spacer"></div>
      `;
    }

    // Floating WA Desk
    if (!document.getElementById("ra-wa-float")) {
      const wa = document.createElement("div");
      wa.id = "ra-wa-float";
      wa.className = "ra-wa-float";
      const waNum = d.meta.whatsapp || "6281234567890";
      wa.innerHTML = `<a href="https://wa.me/${esc(waNum)}?text=${encodeURIComponent("Halo Rendra Aji, saya ingin berdiskusi mengenai kolaborasi proyek.")}" target="_blank" rel="noopener noreferrer"
        class="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#0E0D0C] text-[#F4F0E8] border border-[#CFAF7E]/60 font-mono-idx text-[10px] uppercase tracking-[0.14em] shadow-2xl hover:bg-[#A93221] hover:border-[#A93221] transition-colors">
        <span class="status-dot status-open"></span> Studio Desk
      </a>`;
      document.body.appendChild(wa);
    }

    if (!document.getElementById("ra-mobile-bar")) {
      const mb = document.createElement("div");
      mb.id = "ra-mobile-bar";
      mb.className = "ra-mobile-bar";
      const waNum = d.meta.whatsapp || "6281234567890";
      mb.innerHTML = `
        <div class="grid grid-cols-4 text-[10px] font-mono-idx uppercase text-center">
          <a href="https://wa.me/${esc(waNum)}" target="_blank" rel="noopener noreferrer" class="py-3 border-r border-hairline">WA</a>
          <a href="tel:${esc(d.meta.phone)}" class="py-3 border-r border-hairline">Telp</a>
          <a href="${pageBase}portofolio-proyek.html" class="py-3 border-r border-hairline">Karya</a>
          <a href="${pageBase}kontak-kolaborasi.html" class="py-3 bg-[#0E0D0C] text-[#CFAF7E] font-bold">Brief</a>
        </div>`;
      document.body.appendChild(mb);
    }
  }

  // Tinggi menu HP/tablet = sisa layar di bawah header
  function fitDrawer() {
    const drawer = document.getElementById("ra-mobile-drawer");
    if (!drawer || drawer.classList.contains("hidden")) return;
    const top = Math.max(0, Math.round(drawer.getBoundingClientRect().top));
    drawer.style.setProperty("--ra-drawer-top", top + "px");
  }
  window.addEventListener("resize", fitDrawer);

  // Velocity-Tilt Spring Cursor Preview
  function initCursorPreview() {
    if (!document.getElementById("ra-cursor-preview")) {
      const box = document.createElement("div");
      box.id = "ra-cursor-preview";
      box.innerHTML = `<img alt="Pratinjau karya" /><div class="caption-tag"><span class="cap-left"></span><span class="cap-right">VIEW ↗</span></div>`;
      document.body.appendChild(box);
    }
    const preview = document.getElementById("ra-cursor-preview");
    const imgEl = preview.querySelector("img");
    const capLeft = preview.querySelector(".cap-left");

    let targetX = 0, targetY = 0, curX = 0, curY = 0, lastX = 0, tilt = 0, visible = false;
    let rafId = null;

    function animate() {
      const vx = targetX - lastX;
      lastX = targetX;
      const targetTilt = Math.max(-5, Math.min(5, vx * 0.25));
      tilt += (targetTilt - tilt) * 0.14;
      curX += (targetX - curX) * 0.15;
      curY += (targetY - curY) * 0.15;
      preview.style.left = curX + "px";
      preview.style.top = curY + "px";
      preview.style.transform = `translate3d(-50%, -50%, 0) scale(${visible ? 1 : 0.88}) rotate(${tilt.toFixed(2)}deg)`;
      rafId = requestAnimationFrame(animate);
    }

    document.addEventListener("mousemove", (e) => {
      targetX = Math.min(window.innerWidth - 180, Math.max(180, e.clientX + 26));
      targetY = e.clientY - 10;
      if (!rafId) {
        curX = lastX = targetX;
        curY = targetY;
        rafId = requestAnimationFrame(animate);
      }
    });

    function bindHoverTargets() {
      document.querySelectorAll("[data-preview-img]").forEach((el) => {
        if (el.dataset.previewBound) return;
        el.dataset.previewBound = "1";
        el.addEventListener("mouseenter", () => {
          imgEl.src = el.getAttribute("data-preview-img");
          capLeft.textContent = el.getAttribute("data-preview-caption") || "";
          visible = true;
          preview.classList.add("visible");
        });
        el.addEventListener("mouseleave", () => {
          visible = false;
          preview.classList.remove("visible");
        });
      });
    }
    bindHoverTargets();
    window.RA_BIND_PREVIEWS = bindHoverTargets;
  }

  // Search Overlay
  function openSearch() {
    let modal = document.getElementById("ra-search-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "ra-search-modal";
      modal.className = "fixed inset-0 z-[80] bg-black/70 backdrop-blur-md flex items-start justify-center pt-24 p-4";
      modal.innerHTML = `
        <div class="w-full max-w-xl bg-[var(--bg-surface)] border border-[var(--brass)]/50 shadow-2xl">
          <div class="p-4 border-b border-hairline flex items-center gap-3">
            <input id="ra-search-input" type="search" placeholder="Cari proyek, keahlian, artikel, halaman..." class="flex-1 bg-transparent text-sm focus:outline-none" autofocus />
            <button id="ra-search-close" class="font-mono-idx text-[10px] uppercase text-muted hover:text-primary cursor-pointer">ESC</button>
          </div>
          <div id="ra-search-results" class="max-h-80 overflow-y-auto divide-y divide-hairline text-sm"></div>
        </div>`;
      document.body.appendChild(modal);
      modal.querySelector("#ra-search-close").addEventListener("click", () => modal.remove());
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.remove(); });
      modal.querySelector("#ra-search-input").addEventListener("input", (e) => runSearch(e.target.value));
    }
    runSearch("");
    setTimeout(() => modal.querySelector("#ra-search-input")?.focus(), 40);
  }

  function runSearch(q) {
    const res = document.getElementById("ra-search-results");
    if (!res) return;
    const d = window.RA_STORE.load();
    const lang = getLang();
    const query = q.trim().toLowerCase();
    const items = [];
    (d.projects || []).forEach((p) => items.push({ label: p.title[lang] || p.title.id, sub: p.categoryLabel[lang], href: `${pageBase}detail-studi-kasus.html?id=${p.id}` }));
    (d.articles || []).forEach((a) => items.push({ label: a.title[lang] || a.title.id, sub: a.category, href: `${pageBase}artikel-insight.html` }));
    items.push({ label: lang === "en" ? "Professional Services" : "Layanan Profesional", sub: "Halaman", href: `${pageBase}layanan-profesional.html` });
    items.push({ label: lang === "en" ? "CV & Dossier" : "CV & Informasi", sub: "Halaman", href: `${pageBase}cv-informasi.html` });
    items.push({ label: lang === "en" ? "Contact & Brief" : "Kontak & Kolaborasi", sub: "Halaman", href: `${pageBase}kontak-kolaborasi.html` });
    items.push({ label: "Panel Admin CMS & CRM", sub: "Sistem", href: `${base}admin/login.html` });
    const hits = items.filter((it) => !query || it.label.toLowerCase().includes(query) || it.sub.toLowerCase().includes(query));
    res.innerHTML = hits.slice(0, 10).map((h) => `
      <a href="${h.href}" class="flex items-center justify-between px-4 py-3 hover:bg-[var(--bg-surface-alt)] transition-colors">
        <span class="font-medium">${esc(h.label)}</span>
        <span class="font-mono-idx text-[10px] uppercase text-brass">${esc(h.sub)}</span>
      </a>`).join("") || `<div class="p-6 text-center text-xs text-muted">Tidak ditemukan hasil.</div>`;
  }

  function openLightbox(src, caption) {
    let lb = document.getElementById("ra-lightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "ra-lightbox";
      lb.className = "fixed inset-0 z-[90] bg-black/95 flex items-center justify-center p-5";
      lb.innerHTML = `
        <button id="ra-lb-close" class="absolute top-6 right-6 text-[#CFAF7E] font-mono-idx text-[11px] border border-[#CFAF7E]/40 px-3.5 py-1.5 cursor-pointer hover:bg-[#CFAF7E] hover:text-black transition-colors">TUTUP [ESC]</button>
        <div class="max-w-5xl w-full space-y-4">
          <img id="ra-lb-img" class="max-h-[78vh] mx-auto object-contain border border-white/15" alt="" />
          <p id="ra-lb-cap" class="text-center font-mono-idx text-[11px] uppercase tracking-widest text-white/75"></p>
        </div>`;
      document.body.appendChild(lb);
      lb.querySelector("#ra-lb-close").addEventListener("click", () => lb.remove());
      lb.addEventListener("click", (e) => { if (e.target === lb) lb.remove(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.getElementById("ra-lightbox")) document.getElementById("ra-lightbox").remove(); });
    }
    lb.querySelector("#ra-lb-img").src = src;
    lb.querySelector("#ra-lb-cap").textContent = caption || "";
  }

  function initObservers() {
    const els = document.querySelectorAll(".ra-reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add("in-view"); io.unobserve(en.target); }
        });
      }, { threshold: 0.1 });
      els.forEach((el) => io.observe(el));
    } else {
      els.forEach((el) => el.classList.add("in-view"));
    }
    document.querySelectorAll(".ra-faq-toggle").forEach((btn) => {
      btn.addEventListener("click", () => btn.closest(".ra-faq-item")?.classList.toggle("open"));
    });
  }

  const COMP_KEY = "ra_compare_ids";
  function getCompare() {
    try { return JSON.parse(localStorage.getItem(COMP_KEY) || "[]"); } catch (e) { return []; }
  }
  function toggleCompare(id) {
    let list = getCompare();
    if (list.includes(id)) list = list.filter((x) => x !== id);
    else if (list.length < 3) list.push(id);
    else return { full: true, list };
    localStorage.setItem(COMP_KEY, JSON.stringify(list));
    return { full: false, list };
  }

  window.RA = { getLang, setLang, toggleTheme, openLightbox, openSearch, esc, getCompare, toggleCompare, base, pageBase };

  document.addEventListener("DOMContentLoaded", () => {
    renderChrome();
    applyTranslations();
    initScrollProgress();
    initJakartaClock();
    // Pratinjau gambar yang mengikuti kursor dimatikan (mengganggu saat scroll).
    // Untuk menyalakan lagi, hapus tanda // pada baris berikut:
    // initCursorPreview();
    initObservers();
  });
})();
