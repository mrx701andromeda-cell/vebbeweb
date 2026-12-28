/* ==========================================================================
   RUANG MILIK — INTERACTIVE FRONTEND ENGINE (Vanilla JS, Zero Dependencies)
   Handles: ID/EN switch (localStorage), Sticky dropdowns, Mobile drawer,
            Featured grid, Property catalog filter/sort, Dynamic detail (?unit=),
            Tabs, FAQ accordion, Mortgage simulator, 18-photo Lightbox gallery,
            Testimonial slider, Demo visit form, Reveal & Back-to-top.
   ========================================================================== */

(function () {
  "use strict";

  const LANG_KEY = "ruang_milik_lang";
  const inPagesDir = window.location.pathname.includes("/pages/");
  const ASSET_PREFIX = inPagesDir ? "../" : "";
  const PAGE_PREFIX = inPagesDir ? "" : "pages/";

  const CFG = window.RM_CONFIG || {};
  const PROPS = window.RM_PROPERTIES || [];
  const GALLERY = window.RM_GALLERY || [];
  const TESTIMONIALS = window.RM_TESTIMONIALS || [];
  const META = window.RM_PAGE_META || {};
  const DICT = window.RM_I18N || { id: {}, en: {} };

  let currentLang = readSavedLang();
  let lbItems = [];
  let lbIndex = 0;

  function readSavedLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "id" || saved === "en") return saved;
    } catch (_) {
      /* ignore storage restrictions */
    }
    return "id";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (_) {
      /* ignore storage restrictions */
    }
  }

  function t(key) {
    const pack = DICT[currentLang] || DICT.id;
    return pack[key] || DICT.id[key] || key;
  }

  function formatIDR(num) {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  function assetPath(p) {
    if (!p) return "";
    if (/^(https?:|data:|\/)/.test(p)) return p;
    return ASSET_PREFIX + p;
  }

  function waUrl(message) {
    const num = (CFG.whatsappNumber || "6281300001030").replace(/[^\d]/g, "");
    const text = encodeURIComponent(
      message ||
        (currentLang === "en"
          ? "Hello Ruang Milik, I would like to ask about available properties."
          : "Halo Ruang Milik, saya ingin berkonsultasi mengenai ketersediaan properti.")
    );
    return `https://wa.me/${num}?text=${text}`;
  }

  /* ---------- Apply Language Across Whole Page ---------- */
  function applyLang(lang) {
    currentLang = lang === "en" ? "en" : "id";
    saveLang(currentLang);
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-btn") === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val && el.getAttribute("data-i18n-html") === "true") {
        el.innerHTML = val;
      } else if (val) {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-wa-default]").forEach((el) => {
      el.setAttribute("href", waUrl());
    });

    // Update page metadata dynamically
    const pageKey = document.body.getAttribute("data-page");
    if (pageKey && META[pageKey] && META[pageKey][currentLang]) {
      const m = META[pageKey][currentLang];
      document.title = m.title;
      const descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute("content", m.desc);
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute("content", m.title);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute("content", m.desc);
      const twTitle = document.querySelector('meta[name="twitter:title"]');
      if (twTitle) twTitle.setAttribute("content", m.title);
      const twDesc = document.querySelector('meta[name="twitter:description"]');
      if (twDesc) twDesc.setAttribute("content", m.desc);
    }

    // Re-render dynamic blocks
    renderHomeFeatured();
    renderCatalog();
    renderDetail();
    renderGallery();
    renderTestimonials();
    populateUnitSelects();
    updateCalculator();
  }

  /* ---------- Property Card HTML ---------- */
  function buildPropCard(u) {
    const isEn = currentLang === "en";
    const name = isEn ? u.nameEn : u.nameId;
    const typeLbl = isEn ? u.typeLabelEn : u.typeLabelId;
    const zoneLbl = isEn ? u.zoneLabelEn : u.zoneLabelId;
    const statusLbl = isEn ? u.statusLabelEn : u.statusLabelId;
    const desc = isEn ? u.shortDescEn : u.shortDescId;
    const priceLbl = isEn ? u.priceLabelEn : u.priceLabelId;
    const alt = isEn ? u.altEn : u.altId;

    const ltVal = u.lt > 0 ? `${u.lt} m²` : "—";
    const lbVal = u.lb > 0 ? `${u.lb} m²` : "—";
    const rmVal = u.beds > 0 ? `${u.beds} KT` : u.floors > 0 ? `${u.floors} Lt` : (isEn ? "Plot" : "Kavling");
    const detailHref = `${PAGE_PREFIX}detail-properti.html?unit=${encodeURIComponent(u.id)}`;

    return `
      <article class="prop-card">
        <a href="${detailHref}" class="contact-media prop-card-media" aria-label="${name}">
          <img src="${assetPath(u.image)}" alt="${alt}" width="1200" height="896" loading="lazy">
        </a>
        <div class="caption-strip">
          <strong>${u.code}</strong>
          <span>${typeLbl} · ${statusLbl}</span>
        </div>
        <div class="prop-card-body">
          <div class="prop-meta-line">
            <span>${zoneLbl}</span>
          </div>
          <h3 class="prop-title"><a href="${detailHref}">${name}</a></h3>
          <p class="prop-desc">${desc}</p>
          <div class="prop-specs-row">
            <div><span>${t("common.specLt")}</span><strong>${ltVal}</strong></div>
            <div><span>${t("common.specLb")}</span><strong>${lbVal}</strong></div>
            <div><span>${t("common.specRoom")}</span><strong>${rmVal}</strong></div>
          </div>
          <div class="prop-foot">
            <div class="prop-price">${priceLbl}</div>
            <a href="${detailHref}" class="btn btn-outline btn-sm">${t("common.viewDetail")}</a>
          </div>
        </div>
      </article>
    `;
  }

  /* ---------- Home Featured Grid ---------- */
  function renderHomeFeatured() {
    const target = document.getElementById("home-featured-grid");
    if (!target) return;
    const picks = PROPS.slice(0, 4);
    target.innerHTML = picks.map(buildPropCard).join("");
  }

  /* ---------- Catalog Filtering & Sorting ---------- */
  function initCatalogControls() {
    const typeBtns = document.querySelectorAll("[data-type-filter]");
    const zoneSel = document.getElementById("filter-zone");
    const sortSel = document.getElementById("filter-sort");
    if (!typeBtns.length && !zoneSel && !sortSel) return;

    // Apply URL ?type= param if present
    const params = new URLSearchParams(window.location.search);
    const paramType = params.get("type");
    if (paramType && ["all", "rumah", "apartemen", "tanah", "komersial"].includes(paramType)) {
      typeBtns.forEach((b) => {
        const active = b.getAttribute("data-type-filter") === paramType;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
    }

    typeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        typeBtns.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        renderCatalog();
      });
    });

    if (zoneSel) zoneSel.addEventListener("change", renderCatalog);
    if (sortSel) sortSel.addEventListener("change", renderCatalog);
  }

  function renderCatalog() {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    const activeBtn = document.querySelector("[data-type-filter].active");
    const type = activeBtn ? activeBtn.getAttribute("data-type-filter") : "all";
    const zoneSel = document.getElementById("filter-zone");
    const zone = zoneSel ? zoneSel.value : "all";
    const sortSel = document.getElementById("filter-sort");
    const sort = sortSel ? sortSel.value : "default";

    let list = PROPS.filter((u) => {
      const okType = type === "all" || u.type === type;
      const okZone = zone === "all" || u.zone === zone;
      return okType && okZone;
    });

    if (sort === "low") list = list.slice().sort((a, b) => a.price - b.price);
    else if (sort === "high") list = list.slice().sort((a, b) => b.price - a.price);
    else if (sort === "area") list = list.slice().sort((a, b) => (b.lt + b.lb) - (a.lt + a.lb));

    const empty = document.getElementById("catalog-empty");
    if (!list.length) {
      grid.innerHTML = "";
      if (empty) empty.style.display = "block";
      return;
    }
    if (empty) empty.style.display = "none";
    grid.innerHTML = list.map(buildPropCard).join("");
  }

  /* ---------- Detail Property (?unit=) ---------- */
  function renderDetail() {
    const root = document.getElementById("detail-root");
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const unitId = params.get("unit") || (PROPS[0] && PROPS[0].id);
    const u = PROPS.find((p) => p.id === unitId) || PROPS[0];
    if (!u) return;

    const isEn = currentLang === "en";
    const name = isEn ? u.nameEn : u.nameId;
    const typeLbl = isEn ? u.typeLabelEn : u.typeLabelId;
    const zoneLbl = isEn ? u.zoneLabelEn : u.zoneLabelId;
    const statusLbl = isEn ? u.statusLabelEn : u.statusLabelId;
    const priceLbl = isEn ? u.priceLabelEn : u.priceLabelId;
    const desc = isEn ? u.longDescEn : u.longDescId;
    const cert = isEn ? u.certEn : u.certId;
    const feats = isEn ? u.featuresEn : u.featuresId;
    const alt = isEn ? u.altEn : u.altId;

    const msg = isEn
      ? `Hello Ruang Milik, I would like details and viewing availability for ${name} (${u.code}).`
      : `Halo Ruang Milik, saya ingin informasi lengkap dan jadwal survei untuk ${name} (${u.code}).`;

    const switchOpts = PROPS.map(
      (p) => `<option value="${p.id}" ${p.id === u.id ? "selected" : ""}>${p.code} — ${isEn ? p.nameEn : p.nameId}</option>`
    ).join("");

    root.innerHTML = `
      <div class="filter-bar" style="margin-bottom:28px;">
        <div style="font-size:0.86rem;font-weight:700;">${u.code} · ${typeLbl} · ${zoneLbl} · ${statusLbl}</div>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <label for="detail-switcher" style="font-size:0.82rem;font-weight:700;">${t("det.switchLbl")}</label>
          <select id="detail-switcher" class="select-inline">${switchOpts}</select>
        </div>
      </div>

      <div class="split-asymmetric">
        <div>
          <figure class="contact-frame" style="margin:0 0 24px;box-shadow:var(--shadow-hard-lg);">
            <div class="contact-media" style="aspect-ratio:4/3;">
              <img src="${assetPath(u.image)}" alt="${alt}" width="1200" height="896">
            </div>
            <figcaption class="caption-strip">
              <strong>${u.code} · ${name}</strong>
              <span>${zoneLbl}</span>
            </figcaption>
          </figure>
          <div class="panel">
            <h2 class="panel-title">${t("det.highTitle")}</h2>
            <ul class="rule-list">
              ${feats.map((f, i) => `<li><span class="li-idx">0${i + 1}</span><span>${f}</span></li>`).join("")}
            </ul>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:20px;">
          <div class="panel panel-offset">
            <div class="kicker">${typeLbl} · ${statusLbl}</div>
            <h2 style="margin:0 0 12px;font-family:var(--font-serif);font-size:2rem;line-height:1.1;font-weight:500;">${name}</h2>
            <p class="panel-text" style="margin-bottom:20px;">${desc}</p>
            <div style="padding:16px;background:var(--oat);border:1.5px solid var(--espresso);margin-bottom:20px;">
              <div style="font-size:0.78rem;font-weight:700;color:var(--espresso-muted);">${t("det.priceLbl")}</div>
              <div style="font-family:var(--font-serif);font-size:1.85rem;font-weight:600;color:var(--espresso);font-variant-numeric:tabular-nums;">${priceLbl}</div>
            </div>
            <div class="table-wrap" style="margin-bottom:20px;">
              <table>
                <tbody>
                  <tr><th>${t("common.specLt")}</th><td class="tabular-nums">${u.lt > 0 ? u.lt + " m²" : "—"}</td></tr>
                  <tr><th>${t("common.specLb")}</th><td class="tabular-nums">${u.lb > 0 ? u.lb + " m²" : "—"}</td></tr>
                  <tr><th>${t("common.specRoom")}</th><td class="tabular-nums">${u.beds > 0 ? u.beds : "—"}</td></tr>
                  <tr><th>${t("det.bathLbl")}</th><td class="tabular-nums">${u.baths > 0 ? u.baths : "—"}</td></tr>
                  <tr><th>${t("det.floorLbl")}</th><td class="tabular-nums">${u.floors > 0 ? u.floors : "—"}</td></tr>
                  <tr><th>${t("det.carportLbl")}</th><td class="tabular-nums">${u.carport > 0 ? u.carport : "—"}</td></tr>
                  <tr><th>${t("det.certLbl")}</th><td>${cert}</td></tr>
                </tbody>
              </table>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <a href="${waUrl(msg)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${t("det.waBtn")}</a>
              <a href="panduan-pembeli.html#form-survei" class="btn btn-outline">${t("det.visitBtn")}</a>
            </div>
          </div>
          <div class="demo-note">${t("det.disclaimer")}</div>
        </div>
      </div>
    `;

    const sw = document.getElementById("detail-switcher");
    if (sw) {
      sw.addEventListener("change", () => {
        window.location.href = `detail-properti.html?unit=${encodeURIComponent(sw.value)}`;
      });
    }
  }

  /* ---------- Interactive Gallery & Lightbox (18 Unique Photos) ---------- */
  function initGalleryFilters() {
    const btns = document.querySelectorAll("[data-gal-filter]");
    if (!btns.length) return;
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        btns.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        renderGallery();
      });
    });

    const lb = document.getElementById("lightbox");
    if (!lb) return;
    const closeBtn = lb.querySelector(".lightbox-close");
    const prevBtn = lb.querySelector("[data-lb-prev]");
    const nextBtn = lb.querySelector("[data-lb-next]");

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", () => stepLightbox(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => stepLightbox(1));

    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    const active = document.querySelector("[data-gal-filter].active");
    const cat = active ? active.getAttribute("data-gal-filter") : "all";
    lbItems = cat === "all" ? GALLERY.slice() : GALLERY.filter((g) => g.category === cat);

    const isEn = currentLang === "en";
    grid.innerHTML = lbItems
      .map(
        (g, i) => `
      <button type="button" class="gallery-card" data-gal-idx="${i}">
        <div class="contact-media">
          <img src="${assetPath(g.image)}" alt="${isEn ? g.altEn : g.altId}" width="1200" height="896" loading="lazy">
        </div>
        <div class="caption-strip">
          <strong>${g.id}</strong>
          <span>${isEn ? g.catLabelEn : g.catLabelId}</span>
        </div>
        <div class="caption-title">${isEn ? g.titleEn : g.titleId}</div>
      </button>
    `
      )
      .join("");

    grid.querySelectorAll("[data-gal-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(Number(btn.getAttribute("data-gal-idx")));
      });
    });
  }

  function openLightbox(idx) {
    const lb = document.getElementById("lightbox");
    if (!lb || !lbItems.length) return;
    lbIndex = ((idx % lbItems.length) + lbItems.length) % lbItems.length;
    updateLightbox();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (!lbItems.length) return;
    lbIndex = (lbIndex + delta + lbItems.length) % lbItems.length;
    updateLightbox();
  }

  function updateLightbox() {
    const item = lbItems[lbIndex];
    if (!item) return;
    const isEn = currentLang === "en";
    const img = document.getElementById("lightbox-img");
    const title = document.getElementById("lightbox-title");
    const cap = document.getElementById("lightbox-caption");
    const counter = document.getElementById("lightbox-counter");
    if (img) {
      img.setAttribute("src", assetPath(item.image));
      img.setAttribute("alt", isEn ? item.altEn : item.altId);
    }
    if (title) title.textContent = `${item.id} — ${isEn ? item.titleEn : item.titleId}`;
    if (cap) cap.textContent = isEn ? item.captionEn : item.captionId;
    if (counter) counter.textContent = `${String(lbIndex + 1).padStart(2, "0")} / ${String(lbItems.length).padStart(2, "0")}`;
  }

  /* ---------- Tabs ---------- */
  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach((group) => {
      const btns = group.querySelectorAll("[data-tab-target]");
      btns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetId = btn.getAttribute("data-tab-target");
          const container = group.closest("[data-tab-scope]") || document;
          btns.forEach((b) => {
            b.classList.remove("active");
            b.setAttribute("aria-selected", "false");
          });
          btn.classList.add("active");
          btn.setAttribute("aria-selected", "true");
          container.querySelectorAll(".tab-panel").forEach((panel) => {
            panel.classList.toggle("active", panel.id === targetId);
          });
        });
      });
    });
  }

  /* ---------- Accordion (FAQ) ---------- */
  function initAccordion() {
    document.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        if (!item) return;
        const willOpen = !item.classList.contains("open");
        item.classList.toggle("open", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
        const icon = btn.querySelector(".faq-icon");
        if (icon) icon.textContent = willOpen ? "−" : "+";
      });
    });
  }

  /* ---------- Mortgage Simulator ---------- */
  function initCalculator() {
    const ids = ["calc-price", "calc-dp", "calc-rate", "calc-term"];
    const first = document.getElementById(ids[0]);
    if (!first) return;
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateCalculator);
    });
    updateCalculator();
  }

  function updateCalculator() {
    const priceEl = document.getElementById("calc-price");
    if (!priceEl) return;
    const price = Math.max(0, Number(priceEl.value) || 0);
    const dpPct = Math.min(80, Math.max(0, Number((document.getElementById("calc-dp") || {}).value) || 20));
    const annualRate = Math.max(0, Number((document.getElementById("calc-rate") || {}).value) || 0);
    const years = Math.min(30, Math.max(1, Number((document.getElementById("calc-term") || {}).value) || 15));

    const dpAmount = price * (dpPct / 100);
    const loan = Math.max(0, price - dpAmount);
    const months = years * 12;
    const r = annualRate / 100 / 12;

    let monthly = 0;
    if (r === 0) {
      monthly = loan / months;
    } else {
      const pow = Math.pow(1 + r, months);
      monthly = (loan * (r * pow)) / (pow - 1);
    }

    const outMonth = document.getElementById("calc-monthly");
    const outLoan = document.getElementById("calc-loan");
    const outDp = document.getElementById("calc-dp-amount");
    if (outMonth) outMonth.textContent = formatIDR(Math.round(monthly));
    if (outLoan) outLoan.textContent = formatIDR(Math.round(loan));
    if (outDp) outDp.textContent = formatIDR(Math.round(dpAmount));
  }

  /* ---------- Testimonial Slider ---------- */
  let slideIdx = 0;
  function renderTestimonials() {
    const track = document.getElementById("testimonial-track");
    const dots = document.getElementById("testimonial-dots");
    if (!track || !TESTIMONIALS.length) return;

    const isEn = currentLang === "en";
    track.innerHTML = TESTIMONIALS.map(
      (item, i) => `
      <div class="slide-item ${i === slideIdx ? "active" : ""}">
        <blockquote class="slide-quote">“${isEn ? item.quoteEn : item.quoteId}”</blockquote>
        <div class="slide-author">${item.author}</div>
        <div class="slide-role">${isEn ? item.roleEn : item.roleId}</div>
      </div>
    `
    ).join("");

    if (dots) {
      dots.innerHTML = TESTIMONIALS.map(
        (_, i) => `<button type="button" class="dot-btn ${i === slideIdx ? "active" : ""}" data-slide-to="${i}" aria-label="Slide ${i + 1}"></button>`
      ).join("");
      dots.querySelectorAll("[data-slide-to]").forEach((btn) => {
        btn.addEventListener("click", () => {
          slideIdx = Number(btn.getAttribute("data-slide-to"));
          renderTestimonials();
        });
      });
    }
  }

  function initSlider() {
    const prev = document.querySelector("[data-slide-prev]");
    const next = document.querySelector("[data-slide-next]");
    if (prev) {
      prev.addEventListener("click", () => {
        slideIdx = (slideIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
        renderTestimonials();
      });
    }
    if (next) {
      next.addEventListener("click", () => {
        slideIdx = (slideIdx + 1) % TESTIMONIALS.length;
        renderTestimonials();
      });
    }
  }

  /* ---------- Populate Unit Selects ---------- */
  function populateUnitSelects() {
    const isEn = currentLang === "en";
    document.querySelectorAll("[data-unit-select]").forEach((sel) => {
      const prev = sel.value;
      sel.innerHTML = PROPS.map(
        (u) => `<option value="${u.code} — ${isEn ? u.nameEn : u.nameId}">${u.code} — ${isEn ? u.nameEn : u.nameId}</option>`
      ).join("");
      if (prev) sel.value = prev;
    });
  }

  /* ---------- Demo Site Visit Form ---------- */
  function initVisitForm() {
    const form = document.getElementById("visit-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (document.getElementById("visit-name") || {}).value?.trim() || "";
      const phone = (document.getElementById("visit-phone") || {}).value?.trim() || "";
      const unit = (document.getElementById("visit-unit") || {}).value || "";
      const date = (document.getElementById("visit-date") || {}).value || "";
      const note = (document.getElementById("visit-note") || {}).value?.trim() || "";
      const box = document.getElementById("visit-feedback");
      if (!box) return;

      const phoneDigits = phone.replace(/[^\d]/g, "");
      if (!name || phoneDigits.length < 8 || !date) {
        box.className = "form-feedback show error";
        box.textContent = t("gui.errRequired");
        return;
      }

      const msg =
        currentLang === "en"
          ? `Hello Ruang Milik, I would like to schedule a site visit.\nName: ${name}\nWhatsApp: ${phone}\nProperty: ${unit}\nPreferred Date: ${date}${note ? `\nNotes: ${note}` : ""}`
          : `Halo Ruang Milik, saya ingin menjadwalkan survei properti.\nNama: ${name}\nWhatsApp: ${phone}\nUnit: ${unit}\nTanggal Rencana: ${date}${note ? `\nCatatan: ${note}` : ""}`;

      box.className = "form-feedback show success";
      box.innerHTML = `
        <strong>${t("gui.okPrefix")}</strong>
        <p style="margin:8px 0 12px;">${name} · ${phone} · ${unit} · ${date}</p>
        <a href="${waUrl(msg)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${t("gui.okWa")}</a>
      `;
    });
  }

  /* ---------- Navigation Dropdowns & Mobile Drawer ---------- */
  function initNav() {
    document.querySelectorAll(".nav-item").forEach((item) => {
      const trigger = item.querySelector(".nav-trigger");
      if (!trigger) return;
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !item.classList.contains("open");
        document.querySelectorAll(".nav-item.open").forEach((o) => {
          o.classList.remove("open");
          const tr = o.querySelector(".nav-trigger");
          if (tr) tr.setAttribute("aria-expanded", "false");
        });
        item.classList.toggle("open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
      });
    });

    document.addEventListener("click", () => {
      document.querySelectorAll(".nav-item.open").forEach((o) => {
        o.classList.remove("open");
        const tr = o.querySelector(".nav-trigger");
        if (tr) tr.setAttribute("aria-expanded", "false");
      });
    });

    const toggle = document.querySelector(".menu-toggle");
    const drawer = document.querySelector(".mobile-drawer");
    const backdrop = document.querySelector(".drawer-backdrop");
    const close = document.querySelector(".drawer-close");

    function setDrawer(open) {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle("open", open);
      backdrop.classList.toggle("open", open);
      document.body.style.overflow = open ? "hidden" : "";
      if (toggle) toggle.setAttribute("aria-expanded", String(open));
    }

    if (toggle) toggle.addEventListener("click", () => setDrawer(true));
    if (close) close.addEventListener("click", () => setDrawer(false));
    if (backdrop) backdrop.addEventListener("click", () => setDrawer(false));
  }

  /* ---------- Scroll Reveal & Back to Top ---------- */
  function initRevealAndTop() {
    const els = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && els.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      els.forEach((el) => io.observe(el));
    } else {
      els.forEach((el) => el.classList.add("visible"));
    }

    const topBtn = document.querySelector(".back-to-top");
    if (topBtn) {
      window.addEventListener(
        "scroll",
        () => {
          topBtn.classList.toggle("show", window.scrollY > 420);
        },
        { passive: true }
      );
      topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => applyLang(btn.getAttribute("data-lang-btn")));
    });

    initNav();
    initCatalogControls();
    initGalleryFilters();
    initTabs();
    initAccordion();
    initCalculator();
    initSlider();
    initVisitForm();
    initRevealAndTop();

    applyLang(currentLang);
  });
})();
