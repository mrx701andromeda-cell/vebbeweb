/* ==========================================================================
   PACU RENTAL — INTERACTIVE FRONTEND ENGINE
   Vanilla JavaScript, zero external runtime dependencies.
   Handles: ID/EN bilingual state, nav/dropdown/drawer, fleet filter,
   dynamic vehicle detail, rate estimator, tabs, accordion, gallery lightbox,
   testimonial slider, demo delivery form, floating WA & back-to-top.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "pacu_rental_lang";
  const BASE = document.body ? (document.body.dataset.base || "") : "";
  const PAGE_KEY = document.body ? (document.body.dataset.page || "home") : "home";

  function t(key) {
    const lang = getLang();
    const dict = (window.PACU_I18N && window.PACU_I18N[lang]) || {};
    const fallback = (window.PACU_I18N && window.PACU_I18N.id) || {};
    return dict[key] !== undefined ? dict[key] : (fallback[key] !== undefined ? fallback[key] : key);
  }

  function getLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") return saved;
    } catch (e) {
      /* ignore storage errors */
    }
    return "id";
  }

  function setLang(lang) {
    if (lang !== "id" && lang !== "en") return;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* ignore storage errors */
    }
    applyLanguage(lang);
  }

  function formatRupiah(amount) {
    const lang = getLang();
    const num = Number(amount) || 0;
    return "Rp " + num.toLocaleString(lang === "en" ? "en-US" : "id-ID");
  }

  function assetUrl(relPath) {
    if (!relPath) return "";
    if (/^(https?:)?\/\//.test(relPath) || relPath.startsWith("data:")) return relPath;
    return BASE + relPath;
  }

  function waUrl(message) {
    const num = (window.PACU_CONFIG && window.PACU_CONFIG.whatsappNumber) || "6281200001000";
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(message);
  }

  function defaultWaMessage(lang) {
    return lang === "en"
      ? "Hello Pacu Rental, I would like to check vehicle availability and rental terms."
      : "Halo Pacu Rental, saya ingin menanyakan ketersediaan unit dan syarat sewa.";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ------------------------------------------------------------------------
     1. Apply Translations & Page Metadata
     ------------------------------------------------------------------------ */
  function applyMeta(lang) {
    document.documentElement.setAttribute("lang", lang);
    const meta = window.PACU_PAGE_META && window.PACU_PAGE_META[PAGE_KEY] && window.PACU_PAGE_META[PAGE_KEY][lang];
    if (!meta) return;
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", meta.desc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", meta.desc);
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute("content", meta.title);
    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute("content", meta.desc);
  }

  function applyLanguage(lang) {
    applyMeta(lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      el.innerHTML = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    // Update default WhatsApp CTA links
    document.querySelectorAll("[data-wa-default]").forEach((el) => {
      el.setAttribute("href", waUrl(defaultWaMessage(lang)));
    });

    // Re-render dynamic modules so all generated copy updates immediately
    renderHomeFleet();
    renderCatalogFleet();
    renderVehicleDetail();
    populateUnitSelects();
    updateEstimator();
    renderGallery();
    renderTestimonialSlider();
    renderTestimonialsGrid();
  }

  function initLanguageSwitchers() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLang(btn.getAttribute("data-lang"));
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Header Scroll, Dropdowns, Mobile Drawer, Back to Top
     ------------------------------------------------------------------------ */
  function initHeader() {
    const header = document.querySelector(".site-header");
    const backBtn = document.querySelector(".back-to-top");

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("scrolled", y > 18);
      if (backBtn) backBtn.classList.toggle("visible", y > 380);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backBtn) {
      backBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Accessible desktop dropdown click toggle
    document.querySelectorAll(".nav-dropdown").forEach((drop) => {
      const trigger = drop.querySelector(".nav-dropdown-trigger");
      if (!trigger) return;
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = drop.classList.contains("open");
        document.querySelectorAll(".nav-dropdown.open").forEach((d) => {
          d.classList.remove("open");
          const tr = d.querySelector(".nav-dropdown-trigger");
          if (tr) tr.setAttribute("aria-expanded", "false");
        });
        drop.classList.toggle("open", !isOpen);
        trigger.setAttribute("aria-expanded", !isOpen ? "true" : "false");
      });
    });

    document.addEventListener("click", () => {
      document.querySelectorAll(".nav-dropdown.open").forEach((d) => {
        d.classList.remove("open");
        const tr = d.querySelector(".nav-dropdown-trigger");
        if (tr) tr.setAttribute("aria-expanded", "false");
      });
    });

    // Mobile Drawer
    const openBtn = document.querySelector(".mobile-toggle");
    const closeBtn = document.querySelector(".mobile-close");
    const drawer = document.querySelector(".mobile-drawer");
    const overlay = document.querySelector(".mobile-drawer-overlay");

    function openDrawer() {
      if (!drawer || !overlay) return;
      drawer.classList.add("open");
      overlay.classList.add("open");
      document.body.style.overflow = "hidden";
      if (openBtn) openBtn.setAttribute("aria-expanded", "true");
    }

    function closeDrawer() {
      if (!drawer || !overlay) return;
      drawer.classList.remove("open");
      overlay.classList.remove("open");
      document.body.style.overflow = "";
      if (openBtn) openBtn.setAttribute("aria-expanded", "false");
    }

    if (openBtn) openBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (overlay) overlay.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawer();
        closeLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Scroll Reveal
     ------------------------------------------------------------------------ */
  function initReveal() {
    document.body.classList.add("js-ready");
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. Fleet Cards (Home & Catalog Filter)
     ------------------------------------------------------------------------ */
  let catalogState = { category: "all", transmission: "all", sort: "default" };

  function buildFleetCard(unit, detailPathPrefix) {
    const lang = getLang();
    const name = lang === "en" ? unit.nameEn : unit.nameId;
    const type = lang === "en" ? unit.typeEn : unit.typeId;
    const trans = lang === "en" ? unit.transLabelEn : unit.transLabelId;
    const shortDesc = lang === "en" ? unit.shortDescEn : unit.shortDescId;
    const alt = lang === "en" ? unit.altEn : unit.altId;
    const detailHref = detailPathPrefix + "?unit=" + encodeURIComponent(unit.id);

    return (
      '<article class="fleet-card">' +
      '  <a class="fleet-media" href="' + detailHref + '">' +
      '    <img src="' + assetUrl(unit.image) + '" alt="' + escapeHtml(alt) + '" width="1200" height="896" loading="lazy">' +
      "  </a>" +
      '  <div class="fleet-body">' +
      '    <div class="fleet-meta">' +
      "      <span>" + escapeHtml(type) + "</span>" +
      '      <span aria-hidden="true">·</span>' +
      "      <span>" + escapeHtml(trans) + "</span>" +
      "    </div>" +
      '    <h3 class="fleet-title"><a href="' + detailHref + '">' + escapeHtml(name) + "</a></h3>" +
      '    <p class="fleet-desc">' + escapeHtml(shortDesc) + "</p>" +
      '    <div class="fleet-specs">' +
      '      <div><span class="fleet-spec-label">' + escapeHtml(t("common.seats")) + '</span><span class="fleet-spec-val tabular-nums">' + unit.seats + "</span></div>" +
      '      <div><span class="fleet-spec-label">' + escapeHtml(t("common.baggage")) + '</span><span class="fleet-spec-val tabular-nums">' + unit.baggage + "</span></div>" +
      '      <div><span class="fleet-spec-label">' + escapeHtml(t("common.engine")) + '</span><span class="fleet-spec-val">' + escapeHtml(lang === "en" ? unit.engineEn : unit.engineId) + "</span></div>" +
      "    </div>" +
      '    <div class="fleet-footer">' +
      '      <div class="fleet-price">' +
      '        <span class="fleet-price-num">' + formatRupiah(unit.priceDaily) + "</span>" +
      '        <span class="fleet-price-unit">' + escapeHtml(t("common.perDay")) + "</span>" +
      "      </div>" +
      '      <a class="btn btn-outline btn-sm" href="' + detailHref + '">' + escapeHtml(t("common.viewDetail")) + "</a>" +
      "    </div>" +
      "  </div>" +
      "</article>"
    );
  }

  function renderHomeFleet() {
    const grid = document.getElementById("home-fleet-grid");
    if (!grid || !window.PACU_FLEET) return;
    const activeCat = grid.getAttribute("data-filter") || "all";
    const items = window.PACU_FLEET.filter((u) => activeCat === "all" || u.category === activeCat).slice(0, 6);
    grid.innerHTML = items.map((u) => buildFleetCard(u, "pages/detail-kendaraan.html")).join("");
  }

  function initHomeFleetTabs() {
    const grid = document.getElementById("home-fleet-grid");
    if (!grid) return;
    document.querySelectorAll("[data-home-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-home-filter");
        document.querySelectorAll("[data-home-filter]").forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        grid.setAttribute("data-filter", val);
        renderHomeFleet();
      });
    });
  }

  function renderCatalogFleet() {
    const grid = document.getElementById("catalog-fleet-grid");
    if (!grid || !window.PACU_FLEET) return;

    let list = window.PACU_FLEET.filter((u) => {
      const catOk = catalogState.category === "all" || u.category === catalogState.category;
      const transOk = catalogState.transmission === "all" || u.transmission === catalogState.transmission;
      return catOk && transOk;
    });

    if (catalogState.sort === "low") {
      list = list.slice().sort((a, b) => a.priceDaily - b.priceDaily);
    } else if (catalogState.sort === "high") {
      list = list.slice().sort((a, b) => b.priceDaily - a.priceDaily);
    }

    const countEl = document.getElementById("catalog-count");
    if (countEl) {
      countEl.textContent = list.length + " " + t("cat.countUnit");
    }

    if (!list.length) {
      grid.innerHTML =
        '<div class="empty-state">' +
        "  <p>" + escapeHtml(t("cat.empty")) + "</p>" +
        '  <button type="button" class="btn btn-outline btn-sm" id="catalog-reset-btn">' + escapeHtml(t("cat.reset")) + "</button>" +
        "</div>";
      const resetBtn = document.getElementById("catalog-reset-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          catalogState = { category: "all", transmission: "all", sort: "default" };
          syncCatalogControls();
          renderCatalogFleet();
        });
      }
      return;
    }

    grid.innerHTML = list.map((u) => buildFleetCard(u, "detail-kendaraan.html")).join("");
  }

  function syncCatalogControls() {
    document.querySelectorAll("[data-cat-filter]").forEach((btn) => {
      const isAct = btn.getAttribute("data-cat-filter") === catalogState.category;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-pressed", isAct ? "true" : "false");
    });
    const transSel = document.getElementById("filter-transmission");
    if (transSel) transSel.value = catalogState.transmission;
    const sortSel = document.getElementById("filter-sort");
    if (sortSel) sortSel.value = catalogState.sort;
  }

  function initCatalogControls() {
    const grid = document.getElementById("catalog-fleet-grid");
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get("kategori");
    if (paramCat === "kompak" || paramCat === "keluarga" || paramCat === "eksekutif") {
      catalogState.category = paramCat;
    }
    syncCatalogControls();

    document.querySelectorAll("[data-cat-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        catalogState.category = btn.getAttribute("data-cat-filter");
        syncCatalogControls();
        renderCatalogFleet();
      });
    });

    const transSel = document.getElementById("filter-transmission");
    if (transSel) {
      transSel.addEventListener("change", () => {
        catalogState.transmission = transSel.value;
        renderCatalogFleet();
      });
    }

    const sortSel = document.getElementById("filter-sort");
    if (sortSel) {
      sortSel.addEventListener("change", () => {
        catalogState.sort = sortSel.value;
        renderCatalogFleet();
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Dynamic Vehicle Detail Page
     ------------------------------------------------------------------------ */
  let activeUnitId = null;

  function resolveInitialUnitId() {
    if (!window.PACU_FLEET || !window.PACU_FLEET.length) return null;
    if (activeUnitId) return activeUnitId;
    const params = new URLSearchParams(window.location.search);
    const req = params.get("unit");
    const found = window.PACU_FLEET.find((u) => u.id === req);
    activeUnitId = found ? found.id : window.PACU_FLEET[0].id;
    return activeUnitId;
  }

  function renderVehicleDetail() {
    const root = document.getElementById("detail-root");
    const switcher = document.getElementById("detail-unit-switcher");
    if (!root || !window.PACU_FLEET) return;

    const lang = getLang();
    const uid = resolveInitialUnitId();
    const unit = window.PACU_FLEET.find((u) => u.id === uid) || window.PACU_FLEET[0];

    if (switcher) {
      switcher.innerHTML = window.PACU_FLEET.map((u) => {
        const label = lang === "en" ? u.nameEn : u.nameId;
        const active = u.id === unit.id ? " active" : "";
        return '<button type="button" class="tab-btn' + active + '" data-unit-switch="' + u.id + '">' + escapeHtml(label) + "</button>";
      }).join("");
      switcher.querySelectorAll("[data-unit-switch]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeUnitId = btn.getAttribute("data-unit-switch");
          try {
            const url = new URL(window.location.href);
            url.searchParams.set("unit", activeUnitId);
            window.history.replaceState({}, "", url.toString());
          } catch (e) {
            /* ignore history errors on file:// */
          }
          renderVehicleDetail();
        });
      });
    }

    const name = lang === "en" ? unit.nameEn : unit.nameId;
    const type = lang === "en" ? unit.typeEn : unit.typeId;
    const trans = lang === "en" ? unit.transLabelEn : unit.transLabelId;
    const engine = lang === "en" ? unit.engineEn : unit.engineId;
    const fuel = lang === "en" ? unit.fuelEn : unit.fuelId;
    const desc = lang === "en" ? unit.longDescEn : unit.longDescId;
    const alt = lang === "en" ? unit.altEn : unit.altId;
    const features = lang === "en" ? unit.featuresEn : unit.featuresId;

    const msg =
      lang === "en"
        ? "Hello Pacu Rental, I would like to ask about availability for " + name + "."
        : "Halo Pacu Rental, saya ingin menanyakan ketersediaan unit " + name + ".";

    root.innerHTML =
      '<div class="detail-grid">' +
      '  <div class="media-frame" style="aspect-ratio:4/3;">' +
      '    <img src="' + assetUrl(unit.image) + '" alt="' + escapeHtml(alt) + '" width="1200" height="896">' +
      "  </div>" +
      '  <div>' +
      '    <div class="editorial-note">' + escapeHtml(type) + " · " + escapeHtml(trans) + "</div>" +
      '    <h2 class="section-title" style="margin-bottom:14px;">' + escapeHtml(name) + "</h2>" +
      '    <p style="color:var(--ink-muted);margin-bottom:20px;">' + escapeHtml(desc) + "</p>" +
      '    <div class="spec-grid">' +
      '      <div class="spec-box"><div class="spec-box-label">' + escapeHtml(t("common.seats")) + '</div><div class="spec-box-val">' + unit.seats + "</div></div>" +
      '      <div class="spec-box"><div class="spec-box-label">' + escapeHtml(t("common.baggage")) + '</div><div class="spec-box-val">' + unit.baggage + "</div></div>" +
      '      <div class="spec-box"><div class="spec-box-label">' + escapeHtml(t("common.transmission")) + '</div><div class="spec-box-val">' + escapeHtml(trans) + "</div></div>" +
      '      <div class="spec-box"><div class="spec-box-label">' + escapeHtml(t("common.engine")) + '</div><div class="spec-box-val">' + escapeHtml(engine) + "</div></div>" +
      '      <div class="spec-box"><div class="spec-box-label">' + escapeHtml(t("common.fuel")) + '</div><div class="spec-box-val">' + escapeHtml(fuel) + "</div></div>" +
      '      <div class="spec-box"><div class="spec-box-label">' + escapeHtml(t("det.statusLabel")) + '</div><div class="spec-box-val">' + escapeHtml(t("det.statusVal")) + "</div></div>" +
      "    </div>" +
      '    <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:24px;">' +
      '      <a class="btn btn-primary" href="' + waUrl(msg) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t("det.bookUnitBtn")) + "</a>" +
      '      <a class="btn btn-outline" href="katalog-kendaraan.html">' + escapeHtml(t("det.otherUnits")) + "</a>" +
      "    </div>" +
      "  </div>" +
      "</div>" +
      '<div class="grid-2" style="margin-top:44px;">' +
      '  <div class="surface-card">' +
      '    <h3 class="fleet-title" style="margin-bottom:16px;">' + escapeHtml(t("det.featuresTitle")) + "</h3>" +
      '    <ul class="check-list" style="margin-bottom:0;">' +
      features.map((f) => '<li><span class="check-icon" aria-hidden="true">✓</span><span>' + escapeHtml(f) + "</span></li>").join("") +
      "    </ul>" +
      "  </div>" +
      '  <div class="surface-card">' +
      '    <h3 class="fleet-title" style="margin-bottom:16px;">' + escapeHtml(t("det.ratesTitle")) + "</h3>" +
      '    <div class="table-wrap" style="border:none;border-radius:12px;">' +
      '      <table class="data-table" style="min-width:100%;">' +
      "        <thead><tr><th>" + escapeHtml(t("det.rateColDur")) + "</th><th>" + escapeHtml(t("det.rateColEst")) + "</th><th>" + escapeHtml(t("det.rateColNote")) + "</th></tr></thead>" +
      "        <tbody>" +
      "          <tr><td>" + escapeHtml(t("det.durDaily")) + "</td><td><strong>" + formatRupiah(unit.priceDaily) + "</strong></td><td>" + escapeHtml(t("det.noteDaily")) + "</td></tr>" +
      "          <tr><td>" + escapeHtml(t("det.durWeekly")) + "</td><td><strong>" + formatRupiah(unit.priceWeekly) + "</strong></td><td>" + escapeHtml(t("det.noteWeekly")) + "</td></tr>" +
      "          <tr><td>" + escapeHtml(t("det.durMonthly")) + "</td><td><strong>" + formatRupiah(unit.priceMonthly) + "</strong></td><td>" + escapeHtml(t("det.noteMonthly")) + "</td></tr>" +
      "        </tbody>" +
      "      </table>" +
      "    </div>" +
      "  </div>" +
      "</div>";
  }

  /* ------------------------------------------------------------------------
     6. Populate Unit Dropdowns & Rate Estimator
     ------------------------------------------------------------------------ */
  function populateUnitSelects() {
    if (!window.PACU_FLEET) return;
    const lang = getLang();
    document.querySelectorAll("[data-unit-select]").forEach((sel) => {
      const current = sel.value;
      sel.innerHTML = window.PACU_FLEET.map((u) => {
        const label = lang === "en" ? u.nameEn : u.nameId;
        return '<option value="' + u.id + '">' + escapeHtml(label) + " — " + formatRupiah(u.priceDaily) + " " + escapeHtml(t("common.perDay")) + "</option>";
      }).join("");
      if (current && window.PACU_FLEET.some((u) => u.id === current)) {
        sel.value = current;
      }
    });
  }

  function updateEstimator() {
    const unitSel = document.getElementById("est-unit");
    const typeSel = document.getElementById("est-type");
    const qtyInput = document.getElementById("est-qty");
    const driverSel = document.getElementById("est-driver");
    const totalEl = document.getElementById("est-total");
    const breakdownEl = document.getElementById("est-breakdown");
    const waBtn = document.getElementById("est-wa-btn");
    if (!unitSel || !typeSel || !qtyInput || !totalEl || !window.PACU_FLEET) return;

    const unit = window.PACU_FLEET.find((u) => u.id === unitSel.value) || window.PACU_FLEET[0];
    const pkg = typeSel.value;
    const qty = Math.max(1, Math.min(30, parseInt(qtyInput.value, 10) || 1));
    const withDriver = driverSel && driverSel.value === "yes";

    let baseRate = unit.priceDaily;
    let daysEquiv = qty;
    let unitWord = getLang() === "en" ? "day(s)" : "hari";

    if (pkg === "weekly") {
      baseRate = unit.priceWeekly;
      daysEquiv = qty * 7;
      unitWord = getLang() === "en" ? "week(s)" : "minggu";
    } else if (pkg === "monthly") {
      baseRate = unit.priceMonthly;
      daysEquiv = qty * 30;
      unitWord = getLang() === "en" ? "month(s)" : "bulan";
    }

    const driverFee = withDriver ? 200000 * daysEquiv : 0;
    const subtotal = baseRate * qty + driverFee;

    totalEl.textContent = formatRupiah(subtotal);
    const unitName = getLang() === "en" ? unit.nameEn : unit.nameId;
    const driverText = withDriver
      ? (getLang() === "en" ? " + Chauffeur" : " + Pengemudi")
      : "";
    if (breakdownEl) {
      breakdownEl.textContent = unitName + " · " + qty + " " + unitWord + driverText;
    }
    if (waBtn) {
      const msg =
        getLang() === "en"
          ? "Hello Pacu Rental, I tried the demo estimator: " + unitName + ", " + qty + " " + unitWord + driverText + " (approx. " + formatRupiah(subtotal) + "). Please confirm availability."
          : "Halo Pacu Rental, saya mencoba estimasi demo: " + unitName + ", " + qty + " " + unitWord + driverText + " (perkiraan " + formatRupiah(subtotal) + "). Mohon konfirmasi ketersediaan.";
      waBtn.setAttribute("href", waUrl(msg));
    }
  }

  function initEstimator() {
    const form = document.getElementById("estimator-form");
    if (!form) return;
    ["est-unit", "est-type", "est-qty", "est-driver"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", updateEstimator);
        el.addEventListener("change", updateEstimator);
      }
    });
    updateEstimator();
  }

  /* ------------------------------------------------------------------------
     7. Generic Interactive Tabs & FAQ Accordion
     ------------------------------------------------------------------------ */
  function initTabs() {
    document.querySelectorAll("[data-tabs-group]").forEach((group) => {
      const buttons = group.querySelectorAll("[data-tab-target]");
      const panels = group.querySelectorAll(".tab-panel");
      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetId = btn.getAttribute("data-tab-target");
          buttons.forEach((b) => {
            const act = b === btn;
            b.classList.toggle("active", act);
            b.setAttribute("aria-selected", act ? "true" : "false");
          });
          panels.forEach((p) => {
            p.classList.toggle("active", p.id === targetId);
          });
        });
      });
    });
  }

  function initAccordions() {
    document.querySelectorAll(".accordion-item").forEach((item) => {
      const trigger = item.querySelector(".accordion-trigger");
      if (!trigger) return;
      trigger.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        const parent = item.closest(".accordion");
        if (parent) {
          parent.querySelectorAll(".accordion-item.open").forEach((other) => {
            if (other !== item) {
              other.classList.remove("open");
              const tBtn = other.querySelector(".accordion-trigger");
              if (tBtn) tBtn.setAttribute("aria-expanded", "false");
            }
          });
        }
        item.classList.toggle("open", !isOpen);
        trigger.setAttribute("aria-expanded", !isOpen ? "true" : "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. Delivery Demo Form (Client-Side Validation + Summary)
     ------------------------------------------------------------------------ */
  function initDeliveryForm() {
    const form = document.getElementById("delivery-form");
    const feedback = document.getElementById("delivery-feedback");
    if (!form || !feedback) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const lang = getLang();
      const name = (document.getElementById("del-name").value || "").trim();
      const phone = (document.getElementById("del-phone").value || "").trim();
      const date = (document.getElementById("del-date").value || "").trim();
      const unitSel = document.getElementById("del-unit");
      const pointSel = document.getElementById("del-point");
      const notes = (document.getElementById("del-notes").value || "").trim();

      const validPhone = /^[0-9+\-\s]{8,18}$/.test(phone);

      if (!name || !validPhone || !date) {
        feedback.className = "form-feedback show error";
        feedback.textContent = t("del.fErr");
        return;
      }

      const unitObj = window.PACU_FLEET.find((u) => u.id === unitSel.value);
      const unitName = unitObj ? (lang === "en" ? unitObj.nameEn : unitObj.nameId) : "-";
      const pointLabel = pointSel.options[pointSel.selectedIndex] ? pointSel.options[pointSel.selectedIndex].text : "-";

      const waMsg =
        lang === "en"
          ? "Hello Pacu Rental, delivery request summary:\nName: " + name + "\nPhone: " + phone + "\nVehicle: " + unitName + "\nPoint: " + pointLabel + "\nDate/Time: " + date + (notes ? "\nNotes: " + notes : "")
          : "Halo Pacu Rental, ringkasan permintaan antar-jemput:\nNama: " + name + "\nWhatsApp: " + phone + "\nUnit: " + unitName + "\nTitik: " + pointLabel + "\nTanggal/Jam: " + date + (notes ? "\nCatatan: " + notes : "");

      feedback.className = "form-feedback show success";
      feedback.innerHTML =
        "<strong>" + escapeHtml(t("del.fSuccessTitle")) + "</strong><br>" +
        "<span>" + escapeHtml(name) + " · " + escapeHtml(unitName) + " · " + escapeHtml(pointLabel) + " · " + escapeHtml(date) + "</span><br>" +
        '<p style="margin:8px 0 12px;">' + escapeHtml(t("del.fSuccessNote")) + "</p>" +
        '<a class="btn btn-primary btn-sm" href="' + waUrl(waMsg) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(t("common.askWa")) + "</a>";
    });
  }

  /* ------------------------------------------------------------------------
     9. Gallery Filter & Lightbox
     ------------------------------------------------------------------------ */
  let galleryFilter = "all";
  let currentLbItems = [];
  let currentLbIdx = 0;

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid || !window.PACU_GALLERY) return;
    const lang = getLang();

    currentLbItems = window.PACU_GALLERY.filter((g) => galleryFilter === "all" || g.category === galleryFilter);
    grid.innerHTML = currentLbItems
      .map((item, idx) => {
        const title = lang === "en" ? item.titleEn : item.titleId;
        const cat = lang === "en" ? item.catLabelEn : item.catLabelId;
        const alt = lang === "en" ? item.altEn : item.altId;
        return (
          '<button type="button" class="gallery-item" data-lb-idx="' + idx + '" aria-label="' + escapeHtml(title) + '">' +
          '  <div class="gallery-item-media"><img src="' + assetUrl(item.image) + '" alt="' + escapeHtml(alt) + '" width="1200" height="896" loading="lazy"></div>' +
          '  <div class="gallery-item-cap">' +
          '    <div class="gallery-cap-cat">' + escapeHtml(cat) + "</div>" +
          '    <div class="gallery-cap-title">' + escapeHtml(title) + "</div>" +
          "  </div>" +
          "</button>"
        );
      })
      .join("");

    grid.querySelectorAll("[data-lb-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(parseInt(btn.getAttribute("data-lb-idx"), 10) || 0);
      });
    });
  }

  function initGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    document.querySelectorAll("[data-gal-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        galleryFilter = btn.getAttribute("data-gal-filter");
        document.querySelectorAll("[data-gal-filter]").forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderGallery();
      });
    });

    const lb = document.getElementById("lightbox");
    if (lb) {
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
        if (e.key === "ArrowLeft") stepLightbox(-1);
        if (e.key === "ArrowRight") stepLightbox(1);
      });
    }
  }

  function openLightbox(idx) {
    const lb = document.getElementById("lightbox");
    if (!lb || !currentLbItems.length) return;
    currentLbIdx = idx;
    updateLightboxContent();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb || !lb.classList.contains("open")) return;
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }

  function stepLightbox(dir) {
    if (!currentLbItems.length) return;
    currentLbIdx = (currentLbIdx + dir + currentLbItems.length) % currentLbItems.length;
    updateLightboxContent();
  }

  function updateLightboxContent() {
    const lb = document.getElementById("lightbox");
    const item = currentLbItems[currentLbIdx];
    if (!lb || !item) return;
    const lang = getLang();
    const img = lb.querySelector("#lightbox-img");
    const title = lb.querySelector("#lightbox-title");
    const cap = lb.querySelector("#lightbox-caption");
    const counter = lb.querySelector("#lightbox-counter");
    if (img) {
      img.setAttribute("src", assetUrl(item.image));
      img.setAttribute("alt", lang === "en" ? item.altEn : item.altId);
    }
    if (title) title.textContent = lang === "en" ? item.titleEn : item.titleId;
    if (cap) cap.textContent = lang === "en" ? item.captionEn : item.captionId;
    if (counter) counter.textContent = currentLbIdx + 1 + " / " + currentLbItems.length;
  }

  /* ------------------------------------------------------------------------
     10. Testimonial Slider & Filterable Directory
     ------------------------------------------------------------------------ */
  let sliderIdx = 0;
  let testiFilter = "all";

  function renderTestimonialSlider() {
    const shell = document.getElementById("testimonial-slider");
    if (!shell || !window.PACU_TESTIMONIALS) return;
    const lang = getLang();
    const items = window.PACU_TESTIMONIALS;
    const track = shell.querySelector(".slider-track");
    const dots = shell.querySelector(".slider-dots");
    if (!track || !dots) return;

    if (sliderIdx >= items.length) sliderIdx = 0;

    track.innerHTML = items
      .map((item, i) => {
        const quote = lang === "en" ? item.quoteEn : item.quoteId;
        const role = lang === "en" ? item.roleEn : item.roleId;
        const unit = lang === "en" ? item.unitEn : item.unitId;
        return (
          '<div class="slider-slide' + (i === sliderIdx ? " active" : "") + '">' +
          '  <div class="editorial-note">' + escapeHtml(unit) + "</div>" +
          '  <blockquote class="quote-text">“' + escapeHtml(quote) + '”</blockquote>' +
          '  <div class="quote-author">' +
          '    <span class="quote-name">' + escapeHtml(item.name) + "</span>" +
          '    <span aria-hidden="true">·</span>' +
          '    <span class="quote-role">' + escapeHtml(role) + "</span>" +
          "  </div>" +
          "</div>"
        );
      })
      .join("");

    dots.innerHTML = items
      .map((_, i) => '<button type="button" class="slider-dot' + (i === sliderIdx ? " active" : "") + '" data-slide-dot="' + i + '" aria-label="Slide ' + (i + 1) + '"></button>')
      .join("");

    dots.querySelectorAll("[data-slide-dot]").forEach((dot) => {
      dot.addEventListener("click", () => {
        sliderIdx = parseInt(dot.getAttribute("data-slide-dot"), 10) || 0;
        renderTestimonialSlider();
      });
    });
  }

  function initTestimonialSlider() {
    const shell = document.getElementById("testimonial-slider");
    if (!shell) return;
    const prev = shell.querySelector("[data-slide-prev]");
    const next = shell.querySelector("[data-slide-next]");
    if (prev) {
      prev.addEventListener("click", () => {
        const n = (window.PACU_TESTIMONIALS && window.PACU_TESTIMONIALS.length) || 1;
        sliderIdx = (sliderIdx - 1 + n) % n;
        renderTestimonialSlider();
      });
    }
    if (next) {
      next.addEventListener("click", () => {
        const n = (window.PACU_TESTIMONIALS && window.PACU_TESTIMONIALS.length) || 1;
        sliderIdx = (sliderIdx + 1) % n;
        renderTestimonialSlider();
      });
    }
  }

  function renderTestimonialsGrid() {
    const grid = document.getElementById("testimonials-grid");
    if (!grid || !window.PACU_TESTIMONIALS) return;
    const lang = getLang();
    const list = window.PACU_TESTIMONIALS.filter((x) => testiFilter === "all" || x.category === testiFilter);
    grid.innerHTML = list
      .map((item) => {
        const quote = lang === "en" ? item.quoteEn : item.quoteId;
        const role = lang === "en" ? item.roleEn : item.roleId;
        const unit = lang === "en" ? item.unitEn : item.unitId;
        return (
          '<article class="surface-card" style="display:flex;flex-direction:column;gap:14px;">' +
          '  <div class="fleet-meta" style="margin-bottom:0;">' + escapeHtml(unit) + "</div>" +
          '  <p style="font-size:0.98rem;line-height:1.65;color:var(--ink);margin:0;">“' + escapeHtml(quote) + '”</p>' +
          '  <div style="margin-top:auto;padding-top:14px;border-top:1px solid var(--line);font-size:0.86rem;">' +
          '    <strong style="display:block;color:var(--ink);">' + escapeHtml(item.name) + "</strong>" +
          '    <span style="color:var(--ink-muted);">' + escapeHtml(role) + "</span>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");
  }

  function initTestimonialsFilter() {
    const grid = document.getElementById("testimonials-grid");
    if (!grid) return;
    document.querySelectorAll("[data-testi-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        testiFilter = btn.getAttribute("data-testi-filter");
        document.querySelectorAll("[data-testi-filter]").forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderTestimonialsGrid();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    initLanguageSwitchers();
    initHomeFleetTabs();
    initCatalogControls();
    initEstimator();
    initTabs();
    initAccordions();
    initDeliveryForm();
    initGallery();
    initTestimonialSlider();
    initTestimonialsFilter();
    initReveal();

    // Apply initial language (default: Indonesian)
    applyLanguage(getLang());
  });
})();
