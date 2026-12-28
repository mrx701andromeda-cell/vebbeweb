/* ==========================================================================
   PETA RASA TRAVEL — Client-Side Interactions
   Pure Vanilla JS (ES6) · Zero backend dependency · Demo-honest workflows
   ========================================================================== */

(function () {
  "use strict";

  const LANG_KEY = "peta_rasa_lang";
  const I18N = window.PETA_RASA_I18N || { id: {}, en: {} };
  const DESTS = window.PETA_RASA_DESTINATIONS || [];
  const PKGS = window.PETA_RASA_PACKAGES || [];
  const CFG = window.PETA_RASA_CONFIG || {};

  // Detect relative base path to assets/images/ depending on whether we are in /pages/
  const isSubPage = window.location.pathname.includes("/pages/");
  const IMG_BASE = isSubPage ? "../assets/images/" : "assets/images/";

  let currentLang = getSavedLang();
  let lastFocusedEl = null;

  function getSavedLang() {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      return saved === "en" ? "en" : "id";
    } catch {
      return "id";
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* ignore private mode errors */
    }
  }

  function t(key) {
    const dict = I18N[currentLang] || I18N.id;
    return dict[key] !== undefined ? dict[key] : (I18N.id[key] || key);
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---------- Apply Translations ---------- */
  function applyTranslations(lang) {
    currentLang = lang === "en" ? "en" : "id";
    saveLang(currentLang);
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val !== undefined) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      el.setAttribute("alt", t(key));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    // Update dynamic destination / package views if present on the current page
    renderDynamicDestinationDetail();
    renderDynamicPackageDetail();
    updateCatalogDynamicLabels();
    updateWhatsAppLinks();
  }

  function updateWhatsAppLinks() {
    const waNum = CFG.whatsappNumber || "6281200000770";
    const msg = currentLang === "en"
      ? "Hello Peta Rasa Travel, I would like to consult on a small-group itinerary."
      : "Halo Peta Rasa Travel, saya ingin berkonsultasi mengenai rencana perjalanan kelompok kecil.";
    document.querySelectorAll("[data-wa-link]").forEach((a) => {
      a.setAttribute("href", `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`);
    });
  }

  function updateCatalogDynamicLabels() {
    // Sync dynamic destination cards if present
    document.querySelectorAll("[data-dest-slug]").forEach((card) => {
      const slug = card.getAttribute("data-dest-slug");
      const d = DESTS.find((item) => item.slug === slug);
      if (!d) return;
      const titleEl = card.querySelector(".js-dest-title");
      const tagEl = card.querySelector(".js-dest-tagline");
      const regionEl = card.querySelector(".js-dest-region");
      const seasonEl = card.querySelector(".js-dest-season");
      const durEl = card.querySelector(".js-dest-duration");
      const imgEl = card.querySelector("img");
      if (titleEl) titleEl.textContent = currentLang === "en" ? d.nameEn : d.nameId;
      if (tagEl) tagEl.textContent = currentLang === "en" ? d.taglineEn : d.taglineId;
      if (regionEl) regionEl.textContent = currentLang === "en" ? d.regionEn : d.regionId;
      if (seasonEl) seasonEl.textContent = currentLang === "en" ? d.seasonEn : d.seasonId;
      if (durEl) durEl.textContent = currentLang === "en" ? d.durationEn : d.durationId;
      if (imgEl) imgEl.setAttribute("alt", currentLang === "en" ? d.altEn : d.altId);
    });

    // Sync dynamic package cards if present
    document.querySelectorAll("[data-pkg-id]").forEach((card) => {
      const id = card.getAttribute("data-pkg-id");
      const p = PKGS.find((item) => item.id === id);
      if (!p) return;
      const titleEl = card.querySelector(".js-pkg-title");
      const durEl = card.querySelector(".js-pkg-duration");
      const priceEl = card.querySelector(".js-pkg-price");
      const unitEl = card.querySelector(".js-pkg-unit");
      const sumEl = card.querySelector(".js-pkg-summary");
      const incEl = card.querySelector(".js-pkg-include");
      const excEl = card.querySelector(".js-pkg-exclude");
      const stayEl = card.querySelector(".js-pkg-stay");
      const termsEl = card.querySelector(".js-pkg-terms");
      if (titleEl) titleEl.textContent = currentLang === "en" ? p.titleEn : p.titleId;
      if (durEl) durEl.textContent = currentLang === "en" ? p.durationEn : p.durationId;
      if (priceEl) priceEl.textContent = currentLang === "en" ? p.priceEn : p.priceId;
      if (unitEl) unitEl.textContent = currentLang === "en" ? p.unitEn : p.unitId;
      if (sumEl) sumEl.textContent = currentLang === "en" ? p.summaryEn : p.summaryId;
      if (stayEl) stayEl.textContent = currentLang === "en" ? p.stayTierEn : p.stayTierId;
      if (termsEl) termsEl.textContent = currentLang === "en" ? p.termsEn : p.termsId;
      if (incEl) {
        const list = currentLang === "en" ? p.includeEn : p.includeId;
        incEl.innerHTML = list.map((x) => `<li>${esc(x)}</li>`).join("");
      }
      if (excEl) {
        const list = currentLang === "en" ? p.excludeEn : p.excludeId;
        excEl.innerHTML = list.map((x) => `<li>${esc(x)}</li>`).join("");
      }
    });
  }

  /* ---------- Language Switcher Wiring ---------- */
  function initLangSwitcher() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-lang");
        if (target === "id" || target === "en") {
          applyTranslations(target);
        }
      });
    });
  }

  /* ---------- Mobile Drawer ---------- */
  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!expanded);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ---------- Lightbox ---------- */
  function ensureLightbox() {
    let lb = document.getElementById("pr-lightbox");
    if (lb) return lb;
    lb = document.createElement("div");
    lb.id = "pr-lightbox";
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Preview gambar");
    lb.innerHTML = `
      <div class="lightbox-dialog">
        <div class="lightbox-img-wrap">
          <img id="pr-lb-img" src="" alt="">
        </div>
        <div class="lightbox-bar">
          <span id="pr-lb-cap" class="mono-meta"></span>
          <button type="button" id="pr-lb-close" class="lightbox-close">${esc(t("lightbox_close"))}</button>
        </div>
      </div>
    `;
    document.body.appendChild(lb);

    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });
    lb.querySelector("#pr-lb-close").addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lb.classList.contains("is-open")) closeLightbox();
    });
    return lb;
  }

  function openLightbox(src, caption) {
    const lb = ensureLightbox();
    lastFocusedEl = document.activeElement;
    const img = lb.querySelector("#pr-lb-img");
    const cap = lb.querySelector("#pr-lb-cap");
    const closeBtn = lb.querySelector("#pr-lb-close");
    img.src = src;
    img.alt = caption || "";
    cap.textContent = caption || "";
    closeBtn.textContent = t("lightbox_close");
    lb.classList.add("is-open");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeLightbox() {
    const lb = document.getElementById("pr-lightbox");
    if (!lb) return;
    lb.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function initLightboxTriggers() {
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-lightbox]");
      if (!trigger) return;
      const img = trigger.querySelector("img") || (trigger.tagName === "IMG" ? trigger : null);
      if (!img) return;
      const src = trigger.getAttribute("data-lightbox-src") || img.currentSrc || img.src;
      const cap = trigger.getAttribute("data-lightbox-cap") || img.getAttribute("alt") || "";
      openLightbox(src, cap);
    });
  }

  /* ---------- Image Error Fallback ---------- */
  function initImageFallbacks() {
    document.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", () => {
        const parent = img.parentElement;
        if (!parent || parent.dataset.fallbackDone) return;
        parent.dataset.fallbackDone = "1";
        const label = img.getAttribute("alt") || "Peta Rasa Travel";
        const box = document.createElement("div");
        box.className = "img-fallback";
        box.textContent = label;
        img.replaceWith(box);
      });
    });
  }

  /* ---------- Scroll Reveal & Back to Top ---------- */
  function initScrollHelpers() {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && revealEls.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-in"));
    }

    const topBtn = document.getElementById("fab-top");
    if (topBtn) {
      const onScroll = () => {
        topBtn.classList.toggle("is-visible", window.scrollY > 360);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      topBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ---------- Horizontal Category Strip & Filters ---------- */
  function initDestinationFilters() {
    const buttons = document.querySelectorAll("[data-dest-filter]");
    const cards = document.querySelectorAll("#dest-grid .dest-card");
    const emptyEl = document.getElementById("dest-empty");
    if (!buttons.length || !cards.length) return;

    function applyFilter(cat) {
      let visibleCount = 0;
      cards.forEach((card) => {
        const match = cat === "all" || card.getAttribute("data-category") === cat;
        card.classList.toggle("is-hidden", !match);
        if (match) visibleCount++;
      });
      buttons.forEach((btn) => {
        const isActive = btn.getAttribute("data-dest-filter") === cat;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
      if (emptyEl) emptyEl.hidden = visibleCount > 0;
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFilter(btn.getAttribute("data-dest-filter"));
      });
    });

    // Honor URL ?cat= parameter
    const params = new URLSearchParams(window.location.search);
    const catParam = params.get("cat");
    if (catParam && ["all", "bahari", "pegunungan", "budaya", "kuliner"].includes(catParam)) {
      applyFilter(catParam);
    }
  }

  function initPackageFilters() {
    const buttons = document.querySelectorAll("[data-pkg-filter]");
    const cards = document.querySelectorAll("#pkg-grid .pkg-card");
    if (!buttons.length || !cards.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const grp = btn.getAttribute("data-pkg-filter");
        cards.forEach((card) => {
          const match = grp === "all" || card.getAttribute("data-group") === grp;
          card.classList.toggle("is-hidden", !match);
        });
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
      });
    });
  }

  /* ---------- Accordion & Tabs ---------- */
  function initAccordions(scope = document) {
    scope.querySelectorAll(".accordion-btn").forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const item = btn.closest(".accordion-item");
        if (!item) return;
        const isOpen = item.classList.contains("is-open");
        item.classList.toggle("is-open", !isOpen);
        btn.setAttribute("aria-expanded", !isOpen ? "true" : "false");
      });
    });
  }

  function initTabs() {
    const tabBtns = document.querySelectorAll("[data-tab-target]");
    const tabPanels = document.querySelectorAll("[data-tab-panel]");
    if (!tabBtns.length || !tabPanels.length) return;

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab-target");
        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        tabPanels.forEach((p) => {
          p.classList.toggle("is-active", p.getAttribute("data-tab-panel") === target);
        });
      });
    });
  }

  /* ---------- Dynamic Destination Detail (pages/detail-destinasi.html) ---------- */
  function renderDynamicDestinationDetail() {
    const root = document.getElementById("dest-detail-root");
    if (!root || !DESTS.length) return;

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug") || DESTS[0].slug;
    const d = DESTS.find((item) => item.slug === slug) || DESTS[0];

    // Switcher chips
    const switcher = document.getElementById("dest-switcher");
    if (switcher) {
      switcher.innerHTML = DESTS.map((item) => {
        const active = item.slug === d.slug ? "is-active" : "";
        const label = currentLang === "en" ? item.nameEn : item.nameId;
        return `<a href="detail-destinasi.html?slug=${encodeURIComponent(item.slug)}" class="selector-chip ${active}">${esc(item.code)} · ${esc(label)}</a>`;
      }).join("");
    }

    const name = currentLang === "en" ? d.nameEn : d.nameId;
    const region = currentLang === "en" ? d.regionEn : d.regionId;
    const season = currentLang === "en" ? d.seasonEn : d.seasonId;
    const duration = currentLang === "en" ? d.durationEn : d.durationId;
    const desc = currentLang === "en" ? d.descEn : d.descId;
    const access = currentLang === "en" ? d.accessEn : d.accessId;
    const tips = currentLang === "en" ? d.tipsEn : d.tipsId;
    const activities = currentLang === "en" ? d.activitiesEn : d.activitiesId;
    const alt = currentLang === "en" ? d.altEn : d.altId;

    const titleEl = document.getElementById("dd-title");
    const descEl = document.getElementById("dd-desc");
    const codeEl = document.getElementById("dd-code");
    const coordsEl = document.getElementById("dd-coords");
    const regionEl = document.getElementById("dd-region");
    const seasonEl = document.getElementById("dd-season");
    const durEl = document.getElementById("dd-duration");
    const accessEl = document.getElementById("dd-access");
    const tipsEl = document.getElementById("dd-tips");
    const actEl = document.getElementById("dd-activities");
    const pkgLink = document.getElementById("dd-pkg-link");
    const imgSlot = document.getElementById("dest-img-slot");

    if (titleEl) titleEl.textContent = name;
    if (descEl) descEl.textContent = desc;
    if (codeEl) codeEl.textContent = d.code;
    if (coordsEl) coordsEl.textContent = d.coords;
    if (regionEl) regionEl.textContent = region;
    if (seasonEl) seasonEl.textContent = season;
    if (durEl) durEl.textContent = duration;
    if (accessEl) accessEl.textContent = access;
    if (tipsEl) tipsEl.textContent = tips;
    if (actEl) actEl.innerHTML = activities.map((x) => `<li>${esc(x)}</li>`).join("");
    if (pkgLink) pkgLink.setAttribute("href", `detail-paket.html?id=${encodeURIComponent(d.relatedPkg)}`);

    if (imgSlot) {
      const src = `${IMG_BASE}${d.image}`;
      imgSlot.innerHTML = `
        <button type="button" class="lightbox-trigger" data-lightbox data-lightbox-src="${esc(src)}" data-lightbox-cap="${esc(alt)}" aria-label="${esc(t("lightbox_open"))} ${esc(name)}">
          <img src="${esc(src)}" alt="${esc(alt)}" loading="eager">
          <span class="lightbox-hint">${esc(t("lightbox_open"))}</span>
        </button>
      `;
    }
  }

  /* ---------- Dynamic Package Detail & Itinerary (pages/detail-paket.html) ---------- */
  function renderDynamicPackageDetail() {
    const root = document.getElementById("pkg-detail-root");
    if (!root || !PKGS.length) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || PKGS[0].id;
    const p = PKGS.find((item) => item.id === id) || PKGS[0];

    const switcher = document.getElementById("pkg-switcher");
    if (switcher) {
      switcher.innerHTML = PKGS.map((item) => {
        const active = item.id === p.id ? "is-active" : "";
        const label = currentLang === "en" ? item.titleEn : item.titleId;
        return `<a href="detail-paket.html?id=${encodeURIComponent(item.id)}" class="selector-chip ${active}">${esc(item.code)} · ${esc(label)}</a>`;
      }).join("");
    }

    const title = currentLang === "en" ? p.titleEn : p.titleId;
    const summary = currentLang === "en" ? p.summaryEn : p.summaryId;
    const duration = currentLang === "en" ? p.durationEn : p.durationId;
    const price = currentLang === "en" ? p.priceEn : p.priceId;
    const unit = currentLang === "en" ? p.unitEn : p.unitId;
    const inc = currentLang === "en" ? p.includeEn : p.includeId;
    const exc = currentLang === "en" ? p.excludeEn : p.excludeId;
    const stay = currentLang === "en" ? p.stayTierEn : p.stayTierId;
    const terms = currentLang === "en" ? p.termsEn : p.termsId;

    const elTitle = document.getElementById("dp-title");
    const elCode = document.getElementById("dp-code");
    const elSum = document.getElementById("dp-summary");
    const elDur = document.getElementById("dp-duration");
    const elPrice = document.getElementById("dp-price");
    const elUnit = document.getElementById("dp-unit");
    const elInc = document.getElementById("dp-include");
    const elExc = document.getElementById("dp-exclude");
    const elStay = document.getElementById("dp-stay");
    const elTerms = document.getElementById("dp-terms");
    const elItin = document.getElementById("dp-itinerary");
    const imgSlot = document.getElementById("pkg-img-slot");
    const hiddenPkg = document.getElementById("inq-pkg-name");

    if (elTitle) elTitle.textContent = title;
    if (elCode) elCode.textContent = p.code;
    if (elSum) elSum.textContent = summary;
    if (elDur) elDur.textContent = duration;
    if (elPrice) elPrice.textContent = price;
    if (elUnit) elUnit.textContent = unit;
    if (elStay) elStay.textContent = stay;
    if (elTerms) elTerms.textContent = terms;
    if (hiddenPkg) hiddenPkg.value = title;

    if (elInc) elInc.innerHTML = inc.map((x) => `<li>${esc(x)}</li>`).join("");
    if (elExc) elExc.innerHTML = exc.map((x) => `<li>${esc(x)}</li>`).join("");

    if (elItin) {
      elItin.innerHTML = p.itinerary.map((step, idx) => {
        const isOpen = idx === 0;
        const stTitle = currentLang === "en" ? step.titleEn : step.titleId;
        const stDetail = currentLang === "en" ? step.detailEn : step.detailId;
        return `
          <div class="accordion-item ${isOpen ? "is-open" : ""}">
            <button type="button" class="accordion-btn" aria-expanded="${isOpen ? "true" : "false"}">
              <span><span class="mono-meta">${esc(t("dp_day_prefix"))} ${esc(step.day)}</span> — ${esc(stTitle)}</span>
              <span class="accordion-icon" aria-hidden="true">+</span>
            </button>
            <div class="accordion-panel">
              <p>${esc(stDetail)}</p>
            </div>
          </div>
        `;
      }).join("");
      initAccordions(elItin);
    }

    if (imgSlot) {
      const src = `${IMG_BASE}${p.image}`;
      imgSlot.innerHTML = `
        <button type="button" class="lightbox-trigger" data-lightbox data-lightbox-src="${esc(src)}" data-lightbox-cap="${esc(title)}" aria-label="${esc(t("lightbox_open"))} ${esc(title)}">
          <img src="${esc(src)}" alt="${esc(title)}" loading="eager">
          <span class="lightbox-hint">${esc(t("lightbox_open"))}</span>
        </button>
      `;
    }
  }

  /* ---------- Client-Side Inquiry Form ---------- */
  function initInquiryForm() {
    const form = document.getElementById("pr-inquiry-form");
    if (!form) return;
    const status = document.getElementById("pr-form-status");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (form.querySelector("#inq-name")?.value || "").trim();
      const email = (form.querySelector("#inq-email")?.value || "").trim();
      const date = (form.querySelector("#inq-date")?.value || "").trim();
      const pax = (form.querySelector("#inq-pax")?.value || "").trim();
      const notes = (form.querySelector("#inq-notes")?.value || "").trim();
      const pkg = (form.querySelector("#inq-pkg-name")?.value || "Peta Rasa Travel").trim();

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !emailValid || !date || !pax || Number(pax) < 1) {
        if (status) {
          status.className = "form-status is-visible is-error";
          status.textContent = t("f_err_required");
        }
        return;
      }

      const waNum = CFG.whatsappNumber || "6281200000770";
      const draft = currentLang === "en"
        ? `Hello Peta Rasa Travel, I would like to inquire about ${pkg}.%0AName: ${name}%0AEmail: ${email}%0ADate: ${date}%0ATravelers: ${pax}%0ANotes: ${notes || "-"}`
        : `Halo Peta Rasa Travel, saya ingin menanyakan paket ${pkg}.%0ANama: ${name}%0AEmail: ${email}%0ATanggal: ${date}%0AJumlah peserta: ${pax}%0ACatatan: ${notes || "-"}`;
      const waHref = `https://wa.me/${waNum}?text=${draft}`;

      if (status) {
        status.className = "form-status is-visible";
        status.innerHTML = `${esc(t("f_ok_prefix"))} <strong>${esc(pkg)}</strong> ${esc(t("f_ok_mid"))} <a href="${esc(waHref)}" target="_blank" rel="noopener noreferrer" class="btn-link">${esc(t("f_ok_link"))} →</a>`;
      }
    });
  }

  /* ---------- Horizontal Category Strip Home Navigation ---------- */
  function initHomeCategoryStrip() {
    document.querySelectorAll("[data-home-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-home-cat");
        window.location.href = `pages/destinasi-wisata.html?cat=${encodeURIComponent(cat)}`;
      });
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initLangSwitcher();
    initMobileMenu();
    initLightboxTriggers();
    initImageFallbacks();
    initScrollHelpers();
    initDestinationFilters();
    initPackageFilters();
    initAccordions();
    initTabs();
    initInquiryForm();
    initHomeCategoryStrip();
    applyTranslations(currentLang);
  });
})();
