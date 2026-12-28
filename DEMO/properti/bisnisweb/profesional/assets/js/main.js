/* ==========================================================================
   KOTAKITA REALTY (D067) — Interaksi Frontend & Sistem Bilingual (main.js)
   Pure Vanilla JS (tanpa framework / bundler)
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const LANG_KEY = "kotakita_lang";
  const DEFAULT_LANG = "id";

  function getLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === "en" || saved === "id" ? saved : DEFAULT_LANG;
    } catch (_) {
      return DEFAULT_LANG;
    }
  }

  function setLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (_) {}
    applyLanguage(lang);
  }

  function t(key, lang) {
    const l = lang || getLang();
    const dict = (window.KOTAKITA_I18N && window.KOTAKITA_I18N[l]) || {};
    return dict[key] !== undefined ? dict[key] : key;
  }

  function buildWaUrl(message) {
    const num = (window.KOTAKITA_CONFIG && window.KOTAKITA_CONFIG.whatsappNumber) || "628112345067";
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(message);
  }

  function formatIDR(val) {
    return "Rp " + Math.round(val).toLocaleString("id-ID");
  }

  function applyLanguage(lang) {
    const dict = window.KOTAKITA_I18N && window.KOTAKITA_I18N[lang];
    if (!dict) return;

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-alt");
      if (dict[key] !== undefined) el.setAttribute("alt", dict[key]);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    const pageKey = document.body.getAttribute("data-page");
    if (pageKey) {
      if (dict["meta_" + pageKey + "_title"]) document.title = dict["meta_" + pageKey + "_title"];
      const desc = document.querySelector('meta[name="description"]');
      if (desc && dict["meta_" + pageKey + "_desc"]) desc.setAttribute("content", dict["meta_" + pageKey + "_desc"]);
    }

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });

    document.querySelectorAll("[data-wa-link]").forEach(function (a) {
      a.setAttribute("href", buildWaUrl(dict.wa_default_msg));
    });

    if (document.body.getAttribute("data-page") === "detail") {
      renderPropertyDetail(window._activePropId || "ciumbuleuit-pavilion", lang);
    }

    if (typeof window._refreshLightbox === "function") {
      window._refreshLightbox();
    }
  }

  function initLanguageToggle() {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-lang") || DEFAULT_LANG);
      });
    });
  }

  function initStickyHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    function onScroll() {
      header.classList.toggle("scrolled", window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initMobileDrawer() {
    const toggle = document.getElementById("mobile-menu-toggle");
    const closeBtn = document.getElementById("mobile-menu-close");
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("mobile-drawer-backdrop");
    if (!toggle || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add("open");
      backdrop.classList.add("open");
      toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }
    function closeDrawer() {
      drawer.classList.remove("open");
      backdrop.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      toggle.focus();
    }

    toggle.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);
    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        drawer.classList.remove("open");
        backdrop.classList.remove("open");
        document.body.style.overflow = "";
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("open")) closeDrawer();
    });
  }

  function initBackToTop() {
    const btn = document.getElementById("fab-top");
    if (!btn) return;
    window.addEventListener("scroll", function () {
      btn.classList.toggle("visible", window.scrollY > 420);
    }, { passive: true });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in-view"); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  function initTabs() {
    document.querySelectorAll("[data-tabs-group]").forEach(function (group) {
      const buttons = group.querySelectorAll("[role='tab']");
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const targetId = btn.getAttribute("aria-controls");
          buttons.forEach(function (b) { b.setAttribute("aria-selected", String(b === btn)); });
          const scope = group.parentElement || document;
          scope.querySelectorAll("[role='tabpanel']").forEach(function (panel) {
            panel.classList.toggle("active", panel.id === targetId);
          });
          if (btn.hasAttribute("data-unit-tab")) {
            const propId = btn.getAttribute("data-unit-tab");
            window._activePropId = propId;
            renderPropertyDetail(propId, getLang());
            try {
              const url = new URL(window.location.href);
              url.searchParams.set("unit", propId);
              window.history.replaceState({}, "", url.toString());
            } catch (_) {}
          }
        });
      });
    });
  }

  /* Dual Filter (Type + Location) for Property Catalog */
  function initCatalogFilters() {
    const items = document.querySelectorAll(".catalog-item");
    if (!items.length) return;

    const typeBtns = document.querySelectorAll("[data-type-filter]");
    const locSelect = document.getElementById("location-filter");
    const emptyEl = document.getElementById("catalog-empty");
    let activeType = "all";

    function applyFilter() {
      const activeLoc = locSelect ? locSelect.value : "all";
      let visibleCount = 0;
      items.forEach(function (el) {
        const matchType = activeType === "all" || el.getAttribute("data-type") === activeType;
        const matchLoc = activeLoc === "all" || el.getAttribute("data-location") === activeLoc;
        const show = matchType && matchLoc;
        el.style.display = show ? "" : "none";
        if (show) visibleCount += 1;
      });
      if (emptyEl) emptyEl.style.display = visibleCount === 0 ? "block" : "none";
    }

    typeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeType = btn.getAttribute("data-type-filter") || "all";
        typeBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        applyFilter();
      });
    });
    if (locSelect) locSelect.addEventListener("change", applyFilter);
  }

  /* Simple Category Filter (Gallery) */
  function initFilters() {
    document.querySelectorAll("[data-filter-bar]").forEach(function (bar) {
      const sel = bar.getAttribute("data-filter-target");
      const buttons = bar.querySelectorAll(".filter-btn");
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const val = btn.getAttribute("data-filter");
          buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
          document.querySelectorAll(sel).forEach(function (item) {
            item.style.display = (val === "all" || item.getAttribute("data-category") === val) ? "" : "none";
          });
        });
      });
    });
  }

  /* FAQ Accordion */
  function initAccordions() {
    document.querySelectorAll(".accordion-trigger").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        const expanded = trigger.getAttribute("aria-expanded") === "true";
        const panel = document.getElementById(trigger.getAttribute("aria-controls"));
        trigger.setAttribute("aria-expanded", String(!expanded));
        if (panel) panel.classList.toggle("open", !expanded);
      });
    });
  }

  /* Testimonial Slider */
  function initSlider() {
    const wrap = document.querySelector("[data-slider]");
    if (!wrap) return;
    const slides = wrap.querySelectorAll(".testimonial-slide");
    const dots = wrap.querySelectorAll(".slider-dot");
    const prev = wrap.querySelector("[data-slider-prev]");
    const next = wrap.querySelector("[data-slider-next]");
    if (!slides.length) return;
    let idx = 0;
    function show(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle("active", i === idx); });
      dots.forEach(function (d, i) { d.setAttribute("aria-selected", String(i === idx)); });
    }
    if (prev) prev.addEventListener("click", function () { show(idx - 1); });
    if (next) next.addEventListener("click", function () { show(idx + 1); });
    dots.forEach(function (d, i) { d.addEventListener("click", function () { show(i); }); });
    show(0);
  }

  /* Interactive KPR / Monthly Installment Calculator */
  function initKprCalculator() {
    const priceIn = document.getElementById("kpr-price");
    const dpIn = document.getElementById("kpr-dp");
    const tenorIn = document.getElementById("kpr-tenor");
    const rateIn = document.getElementById("kpr-rate");
    const outMonthly = document.getElementById("kpr-monthly-out");
    const outDp = document.getElementById("kpr-dp-out");
    const outLoan = document.getElementById("kpr-loan-out");
    const outInt = document.getElementById("kpr-interest-out");
    if (!priceIn || !outMonthly) return;

    function calc() {
      const price = Math.max(100000000, parseFloat(priceIn.value) || 0);
      const dpPct = Math.min(80, Math.max(5, parseFloat(dpIn.value) || 20));
      const years = Math.min(30, Math.max(1, parseFloat(tenorIn.value) || 15));
      const annualRate = Math.min(20, Math.max(0.5, parseFloat(rateIn.value) || 6.5));

      const dpAmount = price * (dpPct / 100);
      const principal = price - dpAmount;
      const monthlyRate = annualRate / 100 / 12;
      const n = years * 12;
      const monthly = principal * (monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
      const totalInterest = (monthly * n) - principal;

      outMonthly.textContent = formatIDR(monthly);
      if (outDp) outDp.textContent = formatIDR(dpAmount);
      if (outLoan) outLoan.textContent = formatIDR(principal);
      if (outInt) outInt.textContent = formatIDR(totalInterest);
    }

    const presetSel = document.getElementById("kpr-preset");
    if (presetSel) {
      presetSel.addEventListener("change", function () {
        if (presetSel.value) {
          priceIn.value = presetSel.value;
          calc();
        }
      });
    }

    [priceIn, dpIn, tenorIn, rateIn].forEach(function (inp) {
      if (inp) inp.addEventListener("input", calc);
    });
    calc();
  }

  /* Dynamic Property Detail Renderer */
  function renderPropertyDetail(propId, lang) {
    const props = window.KOTAKITA_PROPERTIES;
    if (!props || !props[propId]) propId = "ciumbuleuit-pavilion";
    const p = props[propId];
    const l = lang || getLang();

    const nameEl = document.getElementById("pd-name");
    if (!nameEl) return;

    const imgEl = document.getElementById("pd-img");
    const intEl = document.getElementById("pd-int-img");
    if (imgEl) {
      imgEl.setAttribute("src", "../assets/images/" + p.image);
      imgEl.setAttribute("alt", p.name[l]);
      imgEl.setAttribute("data-lightbox-src", "../assets/images/" + p.image);
    }
    if (intEl) {
      intEl.setAttribute("src", "../assets/images/" + p.interiorImage);
      intEl.setAttribute("alt", p.name[l] + " Interior");
    }

    nameEl.textContent = p.name[l];
    const set = function (id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    set("pd-ref", p.ref);
    set("pd-status", p.status[l]);
    set("pd-loc", p.locLabel[l]);
    set("pd-desc", p.desc[l]);
    set("pd-price", p.priceText);
    set("pd-lt", p.lt);
    set("pd-lb", p.lb);
    set("pd-beds", p.beds);
    set("pd-baths", p.baths);
    set("pd-carport", p.carport);
    set("pd-cert", p.cert[l]);

    const listEl = document.getElementById("pd-specs");
    if (listEl) {
      listEl.innerHTML = "";
      p.specs[l].forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        listEl.appendChild(li);
      });
    }

    const waBtn = document.getElementById("pd-wa");
    if (waBtn) {
      const msg = l === "id"
        ? "Halo KotaKita Realty, saya tertarik dengan properti " + p.name.id + " (Ref. " + p.ref + ", harga contoh " + p.priceText + "). Mohon informasi detail dan jadwal kunjungan."
        : "Hello KotaKita Realty, I am interested in " + p.name.en + " (Ref. " + p.ref + ", sample price " + p.priceText + "). Could you share details and viewing availability?";
      waBtn.setAttribute("href", buildWaUrl(msg));
    }

    document.querySelectorAll("[data-unit-tab]").forEach(function (tab) {
      tab.setAttribute("aria-selected", String(tab.getAttribute("data-unit-tab") === propId));
    });
  }

  function initInquiryForm(formId, resultId, summaryId, waId, contextFn) {
    const form = document.getElementById(formId);
    const result = document.getElementById(resultId);
    if (!form || !result) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const l = getLang();
      const name = form.querySelector(".inp-name").value.trim();
      const email = form.querySelector(".inp-email").value.trim();
      const phone = form.querySelector(".inp-phone").value.trim();
      const notes = form.querySelector(".inp-notes").value.trim();

      const eName = form.querySelector(".err-name");
      const eEmail = form.querySelector(".err-email");
      const ePhone = form.querySelector(".err-phone");

      let ok = true;
      if (!name) { if (eName) eName.textContent = t("err_name", l); ok = false; } else if (eName) eName.textContent = "";
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { if (eEmail) eEmail.textContent = t("err_email", l); ok = false; } else if (eEmail) eEmail.textContent = "";
      if (!phone || phone.replace(/\D/g, "").length < 8) { if (ePhone) ePhone.textContent = t("err_phone", l); ok = false; } else if (ePhone) ePhone.textContent = "";
      if (!ok) return;

      const ctx = contextFn(l);
      result.style.display = "block";
      const sumEl = document.getElementById(summaryId);
      if (sumEl) sumEl.textContent = name + " · " + ctx + " · " + email + " · " + phone + (notes ? " — " + notes : "");
      const waBtn = document.getElementById(waId);
      if (waBtn) {
        const msg = l === "id"
          ? "Halo KotaKita Realty, saya " + name + " (" + phone + ", " + email + ") ingin menjadwalkan kunjungan terkait " + ctx + ". Catatan: " + (notes || "-")
          : "Hello KotaKita Realty, I am " + name + " (" + phone + ", " + email + ") requesting a viewing regarding " + ctx + ". Notes: " + (notes || "-");
        waBtn.setAttribute("href", buildWaUrl(msg));
      }
      result.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  function initPropertyDetailPage() {
    if (document.body.getAttribute("data-page") !== "detail") return;
    let initial = "ciumbuleuit-pavilion";
    try {
      const q = new URLSearchParams(window.location.search).get("unit");
      if (q && window.KOTAKITA_PROPERTIES[q]) initial = q;
    } catch (_) {}
    window._activePropId = initial;
    renderPropertyDetail(initial, getLang());
    initInquiryForm("property-inquiry-form", "pi-result", "pi-summary", "pi-wa", function (l) {
      const p = window.KOTAKITA_PROPERTIES[window._activePropId || "ciumbuleuit-pavilion"];
      return p.name[l] + " (" + p.ref + ")";
    });
  }

  function initLocationForm() {
    initInquiryForm("location-visit-form", "lv-result", "lv-summary", "lv-wa", function (l) {
      return l === "id" ? "Kunjungan Kantor Demo Ciumbuleuit" : "Ciumbuleuit Demo Office Visit";
    });
  }

  /* Lightbox Gallery */
  function initLightbox() {
    const triggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
    const modal = document.getElementById("kk-lightbox");
    if (!triggers.length || !modal) return;

    const imgEl = modal.querySelector("#lb-img");
    const titleEl = modal.querySelector("#lb-title");
    const catEl = modal.querySelector("#lb-cat");
    const countEl = modal.querySelector("#lb-count");
    const closeBtn = modal.querySelector("#lb-close");
    const prevBtn = modal.querySelector("#lb-prev");
    const nextBtn = modal.querySelector("#lb-next");
    let currentIdx = 0;

    function getVisible() {
      return triggers.filter(function (el) {
        return el.style.display !== "none" && el.offsetParent !== null;
      });
    }
    function update() {
      const list = getVisible();
      if (!list.length) return;
      const item = list[currentIdx] || list[0];
      const src = item.getAttribute("data-lightbox-src");
      const tKey = item.getAttribute("data-title-key");
      const cKey = item.getAttribute("data-cat-key");
      const l = getLang();
      imgEl.setAttribute("src", src);
      imgEl.setAttribute("alt", tKey ? t(tKey, l) : "");
      if (titleEl) titleEl.textContent = tKey ? t(tKey, l) : "";
      if (catEl) catEl.textContent = cKey ? t(cKey, l) : "";
      if (countEl) countEl.textContent = (currentIdx + 1) + " / " + list.length;
    }
    window._refreshLightbox = function () { if (modal.classList.contains("open")) update(); };
    function openAt(el) {
      const list = getVisible();
      currentIdx = Math.max(0, list.indexOf(el));
      update();
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }
    function close() {
      modal.classList.remove("open");
      document.body.style.overflow = "";
    }
    function step(d) {
      const list = getVisible();
      if (!list.length) return;
      currentIdx = (currentIdx + d + list.length) % list.length;
      update();
    }

    triggers.forEach(function (el) { el.addEventListener("click", function () { openAt(el); }); });
    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prevBtn) prevBtn.addEventListener("click", function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { step(1); });
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  function initImageFallback() {
    document.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("error", function () {
        if (img.parentElement) img.parentElement.classList.add("media-fallback");
        img.style.opacity = "0.08";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLanguageToggle();
    initStickyHeader();
    initMobileDrawer();
    initBackToTop();
    initScrollReveal();
    initTabs();
    initCatalogFilters();
    initFilters();
    initAccordions();
    initSlider();
    initKprCalculator();
    initPropertyDetailPage();
    initLocationForm();
    initLightbox();
    initImageFallback();
    applyLanguage(getLang());
  });
})();
