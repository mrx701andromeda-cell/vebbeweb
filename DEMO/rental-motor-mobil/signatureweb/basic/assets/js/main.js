/* ==========================================================================
   Kelana Wheels (D076) — Frontend Interactivity Engine
   Bilingual ID/EN · Sticky Nav · Drawer · Filter · Detail Estimator ·
   FAQ Accordion · Inquiry Form · Lightbox · Reveal · Back-to-Top
   ========================================================================== */

(function () {
  "use strict";

  const CFG = window.KELANA_CONFIG || {};
  const FLEET = window.KELANA_FLEET || [];
  const GALLERY = window.KELANA_GALLERY || [];
  const I18N = window.KELANA_I18N || { id: {}, en: {} };
  const STORAGE_KEY = CFG.storageKey || "kelana_wheels_lang";

  const state = {
    lang: getInitialLang(),
    lbIndex: 0,
    lbItems: [],
    unitCode: getInitialUnit(),
    tier: "daily",
    periods: 1
  };

  /* ---------- Utilities ---------- */
  function getInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") return saved;
    } catch (e) { /* ignore storage errors */ }
    return CFG.defaultLang || "id";
  }

  function getInitialUnit() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get("unit") || "").toUpperCase();
      if (FLEET.some((u) => u.code === q)) return q;
    } catch (e) { /* ignore */ }
    return FLEET.length ? FLEET[0].code : "KW-01";
  }

  function t(key) {
    const dict = I18N[state.lang] || I18N.id || {};
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : key;
  }

  function formatIDR(amount) {
    const num = Math.round(Number(amount) || 0);
    const formatted = num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return state.lang === "en" ? "IDR " + formatted : "Rp " + formatted;
  }

  function getAssetPrefix() {
    return window.location.pathname.indexOf("/pages/") !== -1 ? "../assets/images/" : "./assets/images/";
  }

  function waLink(message) {
    const phone = (CFG.whatsappNumber || "6281355667788").replace(/[^\d]/g, "");
    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
  }

  /* ---------- Language System ---------- */
  function applyLanguage(lang) {
    state.lang = lang === "en" ? "en" : "id";
    try {
      localStorage.setItem(STORAGE_KEY, state.lang);
    } catch (e) { /* ignore */ }

    document.documentElement.lang = state.lang;

    // Text content translations
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val !== key) el.textContent = val;
    });

    // HTML translations (only trusted local static dictionary keys with <em>)
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const val = t(key);
      if (val !== key) el.innerHTML = val;
    });

    // Placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = t(key);
      if (val !== key) el.setAttribute("placeholder", val);
    });

    // Aria labels
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      const val = t(key);
      if (val !== key) el.setAttribute("aria-label", val);
    });

    // Bilingual image alt & caption sync from KELANA_GALLERY
    document.querySelectorAll("[data-gallery-id]").forEach((img) => {
      const id = img.getAttribute("data-gallery-id");
      const item = GALLERY.find((g) => g.id === id);
      if (item) {
        img.setAttribute("alt", state.lang === "en" ? item.altEn : item.altId);
      }
    });

    // Toggle active buttons across header + mobile drawer
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-btn") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    // Refresh interactive sections that render dynamic strings
    updateCatalogCount();
    renderUnitDetail();
    populateInquiryUnitSelect();
    refreshFloatingWa();
  }

  function initLangSwitchers() {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang-btn"));
      });
    });
  }

  function refreshFloatingWa() {
    const waEl = document.querySelector(".float-wa");
    if (!waEl) return;
    const msg = state.lang === "en"
      ? "Hello Kelana Wheels, I would like to check vehicle availability and rental rates."
      : "Halo Kelana Wheels, saya ingin menanyakan ketersediaan unit dan tarif sewa.";
    waEl.setAttribute("href", waLink(msg));

    document.querySelectorAll("[data-wa-dynamic]").forEach((a) => {
      const ctx = a.getAttribute("data-wa-dynamic");
      let m = msg;
      if (ctx === "delivery") {
        m = state.lang === "en"
          ? "Hello Kelana Wheels, I would like to confirm airport/hotel delivery availability and fee."
          : "Halo Kelana Wheels, saya ingin konfirmasi jadwal dan biaya antar-jemput bandara/hotel.";
      } else if (ctx === "package") {
        m = state.lang === "en"
          ? "Hello Kelana Wheels, I would like to ask about daily, weekly, or monthly rental packages."
          : "Halo Kelana Wheels, saya ingin bertanya tentang paket sewa harian, mingguan, atau bulanan.";
      }
      a.setAttribute("href", waLink(m));
    });
  }

  /* ---------- Sticky Header, Dropdowns & Back to Top ---------- */
  function initHeaderAndScroll() {
    const header = document.querySelector(".site-header");
    const backBtn = document.querySelector(".back-to-top");

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-scrolled", y > 18);
      if (backBtn) backBtn.classList.toggle("is-visible", y > 360);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backBtn) {
      backBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Accessible click dropdown support
    document.querySelectorAll(".nav-trigger").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const item = trigger.closest(".nav-item");
        const isOpen = item.classList.contains("is-open");
        document.querySelectorAll(".nav-item.is-open").forEach((n) => {
          n.classList.remove("is-open");
          const tr = n.querySelector(".nav-trigger");
          if (tr) tr.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });

    document.addEventListener("click", () => {
      document.querySelectorAll(".nav-item.is-open").forEach((n) => {
        n.classList.remove("is-open");
        const tr = n.querySelector(".nav-trigger");
        if (tr) tr.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Mobile Drawer ---------- */
  function initDrawer() {
    const toggle = document.querySelector(".menu-toggle");
    const drawer = document.querySelector(".mobile-drawer");
    const closeBtn = document.querySelector(".drawer-close");
    if (!toggle || !drawer) return;

    function open() {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }

    function close() {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    toggle.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) close();
    });
  }

  /* ---------- Scroll Reveal ---------- */
  function initReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;

    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    nodes.forEach((n) => observer.observe(n));
  }

  /* ---------- Catalog Filter ---------- */
  function updateCatalogCount() {
    const counter = document.getElementById("catalog-count");
    if (!counter) return;
    const totalVisible = document.querySelectorAll(".fleet-card:not(.is-hidden)").length;
    counter.textContent = t("cat_count_prefix") + " " + totalVisible + " " + t("cat_count_suffix");
  }

  function initCatalogFilter() {
    const bar = document.querySelector("[data-fleet-filter]");
    if (!bar) return;

    const cards = document.querySelectorAll(".fleet-card");
    const buttons = bar.querySelectorAll(".filter-btn");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-filter") || "all";
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });

        cards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          const trans = card.getAttribute("data-transmission");
          const show =
            mode === "all" ||
            mode === cat ||
            mode === trans;
          card.classList.toggle("is-hidden", !show);
        });

        updateCatalogCount();
      });
    });

    updateCatalogCount();
  }

  /* ---------- Vehicle Detail Hydration & Estimator (0 static <img>!) ---------- */
  function renderUnitDetail() {
    const slot = document.getElementById("vd-img-slot");
    if (!slot || !FLEET.length) return;

    const unit = FLEET.find((u) => u.code === state.unitCode) || FLEET[0];
    state.unitCode = unit.code;

    // Switcher active pills
    document.querySelectorAll("[data-unit-pick]").forEach((btn) => {
      const active = btn.getAttribute("data-unit-pick") === unit.code;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    // Dynamically render unit image from the same 10 local assets
    const imgPath = getAssetPrefix() + unit.image;
    const altText = state.lang === "en" ? unit.nameEn + " — " + unit.subEn : unit.nameId + " — " + unit.subId;
    const imgEl = document.createElement("img");
    imgEl.src = imgPath;
    imgEl.alt = altText;
    imgEl.setAttribute("data-lb-caption", (state.lang === "en" ? unit.nameEn : unit.nameId) + " (" + unit.code + ")");
    imgEl.setAttribute("loading", "eager");
    imgEl.addEventListener("click", () => {
      openLightboxSingle(imgEl.src, imgEl.getAttribute("data-lb-caption"));
    });

    slot.innerHTML = "";
    slot.appendChild(imgEl);

    const cap = document.createElement("div");
    cap.className = "feature-frame-cap";
    cap.innerHTML =
      "<span>" + unit.code + " · " + (state.lang === "en" ? unit.nameEn : unit.nameId) + "</span>" +
      "<span>" + unit.year + "</span>";
    slot.appendChild(cap);

    // Populate text fields
    setTxt("vd-code", unit.code);
    setTxt("vd-name", state.lang === "en" ? unit.nameEn : unit.nameId);
    setTxt("vd-sub", state.lang === "en" ? unit.subEn : unit.subId);
    setTxt("vd-desc", state.lang === "en" ? unit.descEn : unit.descId);
    setTxt("vd-cat", unit.category === "suv" ? t("filter_suv") : t("filter_sedan"));
    setTxt("vd-trans", unit.transmission === "automatic" ? t("val_auto") : t("val_manual"));
    setTxt("vd-seats", unit.seats + (state.lang === "en" ? " seats" : " kursi"));
    setTxt("vd-engine", unit.engine);
    setTxt("vd-luggage", state.lang === "en" ? unit.luggageEn : unit.luggageId);
    setTxt("vd-fuel", state.lang === "en" ? unit.fuelEn : unit.fuelId);

    const featList = document.getElementById("vd-features");
    if (featList) {
      featList.innerHTML = "";
      const items = state.lang === "en" ? unit.featuresEn : unit.featuresId;
      items.forEach((f) => {
        const li = document.createElement("li");
        const dot = document.createElement("span");
        dot.className = "req-dot";
        dot.setAttribute("aria-hidden", "true");
        const txt = document.createElement("span");
        txt.textContent = f;
        li.appendChild(dot);
        li.appendChild(txt);
        featList.appendChild(li);
      });
    }

    updateEstimator();
  }

  function setTxt(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function updateEstimator() {
    const totalEl = document.getElementById("calc-total");
    const ctaEl = document.getElementById("calc-wa-btn");
    const durOut = document.getElementById("calc-periods-out");
    const unitLbl = document.getElementById("calc-period-unit");
    if (!totalEl || !FLEET.length) return;

    const unit = FLEET.find((u) => u.code === state.unitCode) || FLEET[0];
    let baseRate = unit.rateDaily;
    let periodLabel = t("calc_unit_day");
    let addonMult = state.periods;

    if (state.tier === "weekly") {
      baseRate = unit.rateWeekly;
      periodLabel = t("calc_unit_week");
      addonMult = state.periods * 7;
    } else if (state.tier === "monthly") {
      baseRate = unit.rateMonthly;
      periodLabel = t("calc_unit_month");
      addonMult = state.periods * 30;
    }

    if (durOut) durOut.textContent = String(state.periods);
    if (unitLbl) unitLbl.textContent = periodLabel;

    let addonTotal = 0;
    const pickedAddons = [];
    document.querySelectorAll("[data-addon-price]").forEach((cb) => {
      if (cb.checked && !cb.disabled) {
        const price = Number(cb.getAttribute("data-addon-price")) || 0;
        addonTotal += price * addonMult;
        const lblKey = cb.getAttribute("data-addon-key");
        if (lblKey) pickedAddons.push(t(lblKey));
      }
    });

    const grand = baseRate * state.periods + addonTotal;
    totalEl.textContent = formatIDR(grand);

    if (ctaEl) {
      const unitName = state.lang === "en" ? unit.nameEn : unit.nameId;
      const tierLabel = state.tier === "weekly" ? t("calc_tier_week") : state.tier === "monthly" ? t("calc_tier_month") : t("calc_tier_day");
      const msg = state.lang === "en"
        ? `Hello Kelana Wheels, I would like to confirm availability for ${unit.code} - ${unitName}. Scheme: ${tierLabel} (${state.periods} ${periodLabel}).` +
          (pickedAddons.length ? ` Add-ons: ${pickedAddons.join(", ")}.` : "") +
          ` Estimated demo total: ${formatIDR(grand)}.`
        : `Halo Kelana Wheels, saya ingin konfirmasi ketersediaan unit ${unit.code} - ${unitName}. Skema: ${tierLabel} (${state.periods} ${periodLabel}).` +
          (pickedAddons.length ? ` Tambahan: ${pickedAddons.join(", ")}.` : "") +
          ` Estimasi demo: ${formatIDR(grand)}.`;
      ctaEl.setAttribute("href", waLink(msg));
    }
  }

  function initDetailControls() {
    if (!document.getElementById("vd-img-slot")) return;

    document.querySelectorAll("[data-unit-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.unitCode = btn.getAttribute("data-unit-pick");
        renderUnitDetail();
        try {
          const url = new URL(window.location.href);
          url.searchParams.set("unit", state.unitCode);
          window.history.replaceState({}, "", url.toString());
        } catch (e) { /* ignore file:// */ }
      });
    });

    document.querySelectorAll("[data-tier]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tier = btn.getAttribute("data-tier");
        state.periods = 1;
        document.querySelectorAll("[data-tier]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        updateEstimator();
      });
    });

    const dec = document.getElementById("calc-dec");
    const inc = document.getElementById("calc-inc");
    if (dec) dec.addEventListener("click", () => {
      state.periods = Math.max(1, state.periods - 1);
      updateEstimator();
    });
    if (inc) inc.addEventListener("click", () => {
      state.periods = Math.min(12, state.periods + 1);
      updateEstimator();
    });

    document.querySelectorAll("[data-addon-price]").forEach((cb) => {
      cb.addEventListener("change", updateEstimator);
    });
  }

  /* ---------- FAQ Accordion ---------- */
  function initFaq() {
    document.querySelectorAll(".faq-item").forEach((item) => {
      const btn = item.querySelector(".faq-q");
      const panel = item.querySelector(".faq-a");
      if (!btn || !panel) return;

      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");
        document.querySelectorAll(".faq-item.is-open").forEach((openItem) => {
          if (openItem !== item) {
            openItem.classList.remove("is-open");
            const ob = openItem.querySelector(".faq-q");
            const op = openItem.querySelector(".faq-a");
            if (ob) ob.setAttribute("aria-expanded", "false");
            if (op) op.style.maxHeight = null;
          }
        });

        item.classList.toggle("is-open", !isOpen);
        btn.setAttribute("aria-expanded", !isOpen ? "true" : "false");
        panel.style.maxHeight = !isOpen ? panel.scrollHeight + "px" : null;
      });
    });
  }

  /* ---------- Inquiry Form (Client-Side Validation + WA Draft) ---------- */
  function populateInquiryUnitSelect() {
    const sel = document.getElementById("f-unit");
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = "";
    FLEET.forEach((u) => {
      const opt = document.createElement("option");
      opt.value = u.code + " - " + (state.lang === "en" ? u.nameEn : u.nameId);
      opt.textContent = u.code + " · " + (state.lang === "en" ? u.nameEn : u.nameId) + " (" + formatIDR(u.rateDaily) + t("home_per_day") + ")";
      sel.appendChild(opt);
    });
    if (prev && Array.from(sel.options).some((o) => o.value === prev)) {
      sel.value = prev;
    }
  }

  function initInquiryForm() {
    const form = document.getElementById("kw-inquiry-form");
    const feedback = document.getElementById("kw-form-feedback");
    if (!form || !feedback) return;

    populateInquiryUnitSelect();

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (form.querySelector("#f-name").value || "").trim();
      const phone = (form.querySelector("#f-phone").value || "").trim();
      const unit = (form.querySelector("#f-unit").value || "").trim();
      const date = (form.querySelector("#f-date").value || "").trim();
      const duration = form.querySelector("#f-duration").selectedOptions[0].textContent;
      const pickup = (form.querySelector("#f-pickup").value || "").trim();
      const notes = (form.querySelector("#f-notes").value || "").trim();

      if (!name || !phone || !date || !pickup) {
        feedback.className = "form-feedback is-error";
        feedback.textContent = t("f_err_required");
        return;
      }

      const msg = state.lang === "en"
        ? `Hello Kelana Wheels, I want to check availability:\nName: ${name}\nWhatsApp: ${phone}\nVehicle: ${unit}\nStart Date: ${date}\nDuration: ${duration}\nPickup/Delivery: ${pickup}` + (notes ? `\nNotes: ${notes}` : "")
        : `Halo Kelana Wheels, saya ingin cek ketersediaan unit:\nNama: ${name}\nWhatsApp: ${phone}\nArmada: ${unit}\nTanggal Mulai: ${date}\nDurasi: ${duration}\nTitik Antar-Jemput: ${pickup}` + (notes ? `\nCatatan: ${notes}` : "");

      feedback.className = "form-feedback is-success";
      feedback.innerHTML = "";
      const p = document.createElement("p");
      p.style.margin = "0 0 12px";
      p.textContent = t("f_ok_prefix");
      const a = document.createElement("a");
      a.className = "btn btn-primary btn-sm";
      a.href = waLink(msg);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = t("f_ok_btn");
      feedback.appendChild(p);
      feedback.appendChild(a);
    });
  }

  /* ---------- Interactive Lightbox ---------- */
  function buildLightboxDom() {
    if (document.getElementById("kw-lightbox")) return;
    const wrap = document.createElement("div");
    wrap.id = "kw-lightbox";
    wrap.className = "lightbox";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-hidden", "true");
    wrap.innerHTML = `
      <div class="lightbox-box">
        <img class="lightbox-img" id="kw-lb-img" src="" alt="">
        <div class="lightbox-bar">
          <div class="lightbox-caption" id="kw-lb-cap"></div>
          <div class="lightbox-controls">
            <button type="button" class="lb-btn" id="kw-lb-prev" data-i18n="lb_prev">Sebelumnya</button>
            <button type="button" class="lb-btn" id="kw-lb-next" data-i18n="lb_next">Berikutnya</button>
            <button type="button" class="lb-btn" id="kw-lb-close" data-i18n="lb_close">Tutup</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    const closeBtn = document.getElementById("kw-lb-close");
    const prevBtn = document.getElementById("kw-lb-prev");
    const nextBtn = document.getElementById("kw-lb-next");

    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", () => stepLightbox(-1));
    nextBtn.addEventListener("click", () => stepLightbox(1));
    wrap.addEventListener("click", (e) => {
      if (e.target === wrap) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!wrap.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  function openLightboxList(items, index) {
    buildLightboxDom();
    state.lbItems = items;
    state.lbIndex = index;
    updateLightboxSlide();
    const wrap = document.getElementById("kw-lightbox");
    wrap.classList.add("is-open");
    wrap.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const prevBtn = document.getElementById("kw-lb-prev");
    const nextBtn = document.getElementById("kw-lb-next");
    const single = items.length <= 1;
    prevBtn.style.display = single ? "none" : "";
    nextBtn.style.display = single ? "none" : "";
    prevBtn.textContent = t("lb_prev");
    nextBtn.textContent = t("lb_next");
    document.getElementById("kw-lb-close").textContent = t("lb_close");
  }

  function openLightboxSingle(src, caption) {
    openLightboxList([{ src, caption }], 0);
  }

  function updateLightboxSlide() {
    const item = state.lbItems[state.lbIndex];
    if (!item) return;
    const img = document.getElementById("kw-lb-img");
    const cap = document.getElementById("kw-lb-cap");
    img.src = item.src;
    img.alt = item.caption || "";
    cap.textContent = item.caption || "";
  }

  function stepLightbox(dir) {
    if (state.lbItems.length <= 1) return;
    state.lbIndex = (state.lbIndex + dir + state.lbItems.length) % state.lbItems.length;
    updateLightboxSlide();
  }

  function closeLightbox() {
    const wrap = document.getElementById("kw-lightbox");
    if (!wrap) return;
    wrap.classList.remove("is-open");
    wrap.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function initLightboxTriggers() {
    const imgs = Array.from(document.querySelectorAll("img[data-gallery-id]"));
    if (!imgs.length) return;

    imgs.forEach((img, idx) => {
      img.addEventListener("click", () => {
        const list = imgs.map((el) => {
          const gid = el.getAttribute("data-gallery-id");
          const entry = GALLERY.find((g) => g.id === gid);
          const cap = entry ? (state.lang === "en" ? entry.titleEn : entry.titleId) : (el.alt || "");
          return { src: el.currentSrc || el.src, caption: cap };
        });
        openLightboxList(list, idx);
      });
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initLangSwitchers();
    initHeaderAndScroll();
    initDrawer();
    initReveal();
    initCatalogFilter();
    initDetailControls();
    initFaq();
    initInquiryForm();
    initLightboxTriggers();
    applyLanguage(state.lang);
  });
})();
