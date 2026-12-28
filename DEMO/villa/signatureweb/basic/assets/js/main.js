/* ==========================================================================
   LEMBAYUNG VILLA — Client-Side Interactions
   Pure Vanilla JS (ES6) · Side-rail drawer · Bilingual ID/EN · Demo workflows
   ========================================================================== */

(function () {
  "use strict";

  const LANG_KEY = "lembayung_villa_lang";
  const I18N = window.LEMBAYUNG_I18N || { id: {}, en: {} };
  const UNITS = window.LEMBAYUNG_UNITS || [];
  const CFG = window.LEMBAYUNG_CONFIG || {};

  const isSubPage = window.location.pathname.includes("/pages/");
  const IMG_BASE = isSubPage ? "../assets/images/" : "assets/images/";

  let currentLang = getSavedLang();
  let lastFocusedEl = null;

  function getSavedLang() {
    try {
      return window.localStorage.getItem(LANG_KEY) === "en" ? "en" : "id";
    } catch {
      return "id";
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* ignore */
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

  function applyTranslations(lang) {
    currentLang = lang === "en" ? "en" : "id";
    saveLang(currentLang);
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      el.textContent = t(k);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    updateUnitCards();
    renderDynamicUnitDetail();
    updateWhatsAppLinks();
  }

  function updateWhatsAppLinks() {
    const num = CFG.whatsappNumber || "6281200000780";
    const msg = currentLang === "en"
      ? "Hello Lembayung Villa, I would like to check availability and rates."
      : "Halo Lembayung Villa, saya ingin menanyakan ketersediaan tanggal dan tarif unit.";
    document.querySelectorAll("[data-wa-link]").forEach((a) => {
      a.setAttribute("href", `https://wa.me/${num}?text=${encodeURIComponent(msg)}`);
    });
  }

  function updateUnitCards() {
    document.querySelectorAll("[data-unit-card]").forEach((el) => {
      const id = el.getAttribute("data-unit-card");
      const u = UNITS.find((x) => x.id === id);
      if (!u) return;
      const set = (sel, val) => {
        const node = el.querySelector(sel);
        if (node) node.textContent = val;
      };
      set(".js-u-name", currentLang === "en" ? u.nameEn : u.nameId);
      set(".js-u-bed", currentLang === "en" ? u.bedroomsEn : u.bedroomsId);
      set(".js-u-cap", currentLang === "en" ? u.guestsEn : u.guestsId);
      set(".js-u-sum", currentLang === "en" ? u.summaryEn : u.summaryId);
      set(".js-u-rate", currentLang === "en" ? u.rateEn : u.rateId);
      set(".js-u-unit", currentLang === "en" ? u.unitEn : u.unitId);
      const img = el.querySelector("img");
      if (img) img.setAttribute("alt", currentLang === "en" ? u.altEn : u.altId);
    });
  }

  function renderDynamicUnitDetail() {
    const root = document.getElementById("unit-detail-root");
    if (!root || !UNITS.length) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || UNITS[0].id;
    const u = UNITS.find((x) => x.id === id) || UNITS[0];

    const switcher = document.getElementById("unit-switcher");
    if (switcher) {
      switcher.innerHTML = UNITS.map((item) => {
        const active = item.id === u.id ? "is-active" : "";
        return `<a href="detail-unit.html?id=${encodeURIComponent(item.id)}" class="switcher-link ${active}">${esc(item.id)} · ${esc(currentLang === "en" ? item.nameEn : item.nameId)}</a>`;
      }).join("");
    }

    const set = (elId, val) => {
      const node = document.getElementById(elId);
      if (node) node.textContent = val;
    };

    const name = currentLang === "en" ? u.nameEn : u.nameId;
    const alt = currentLang === "en" ? u.altEn : u.altId;

    set("du-code", u.id);
    set("du-title", name);
    set("du-summary", currentLang === "en" ? u.summaryEn : u.summaryId);
    set("du-rate", currentLang === "en" ? u.rateEn : u.rateId);
    set("du-rate-unit", currentLang === "en" ? u.unitEn : u.unitId);
    set("du-bed", currentLang === "en" ? u.bedroomsEn : u.bedroomsId);
    set("du-cap", currentLang === "en" ? u.guestsEn : u.guestsId);
    set("du-size", u.size);
    set("du-pool", currentLang === "en" ? u.poolEn : u.poolId);
    set("du-bath", currentLang === "en" ? u.bathEn : u.bathId);
    set("du-kitchen", currentLang === "en" ? u.kitchenEn : u.kitchenId);

    const amenEl = document.getElementById("du-amenities");
    if (amenEl) {
      const list = currentLang === "en" ? u.amenitiesEn : u.amenitiesId;
      amenEl.innerHTML = list.map((a) => `<li>${esc(a)}</li>`).join("");
    }

    const bookLink = document.getElementById("du-book-link");
    if (bookLink) {
      bookLink.setAttribute("href", `paket-penawaran.html?unit=${encodeURIComponent(name)}#reservasi`);
    }

    const imgSlot = document.getElementById("unit-img-slot");
    if (imgSlot) {
      const src = `${IMG_BASE}${u.image}`;
      imgSlot.innerHTML = `
        <button type="button" class="lightbox-trigger" data-lightbox data-lightbox-src="${esc(src)}" data-lightbox-cap="${esc(alt)}" aria-label="${esc(t("zoom_lbl"))} ${esc(name)}">
          <img src="${esc(src)}" alt="${esc(alt)}" loading="eager">
          <span class="zoom-tag">${esc(t("zoom_lbl"))}</span>
        </button>
      `;
    }
  }

  function initLangSwitcher() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (lang === "id" || lang === "en") applyTranslations(lang);
      });
    });
  }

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

    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function ensureLightbox() {
    let lb = document.getElementById("lv-lightbox");
    if (lb) return lb;
    lb = document.createElement("div");
    lb.id = "lv-lightbox";
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Preview foto");
    lb.innerHTML = `
      <div class="lightbox-dialog">
        <div class="lightbox-img-wrap">
          <img id="lv-lb-img" src="" alt="">
        </div>
        <div class="lightbox-bar">
          <span id="lv-lb-cap" class="annotation"></span>
          <button type="button" id="lv-lb-close" class="lightbox-close">${esc(t("close_lbl"))}</button>
        </div>
      </div>
    `;
    document.body.appendChild(lb);
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
    lb.querySelector("#lv-lb-close").addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lb.classList.contains("is-open")) closeLightbox();
    });
    return lb;
  }

  function openLightbox(src, cap) {
    const lb = ensureLightbox();
    lastFocusedEl = document.activeElement;
    lb.querySelector("#lv-lb-img").src = src;
    lb.querySelector("#lv-lb-img").alt = cap || "";
    lb.querySelector("#lv-lb-cap").textContent = cap || "";
    lb.querySelector("#lv-lb-close").textContent = t("close_lbl");
    lb.classList.add("is-open");
    document.body.style.overflow = "hidden";
    lb.querySelector("#lv-lb-close").focus();
  }

  function closeLightbox() {
    const lb = document.getElementById("lv-lightbox");
    if (!lb) return;
    lb.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") lastFocusedEl.focus();
  }

  function initLightboxTriggers() {
    document.addEventListener("click", (e) => {
      const trg = e.target.closest("[data-lightbox]");
      if (!trg) return;
      const img = trg.querySelector("img");
      const src = trg.getAttribute("data-lightbox-src") || (img ? (img.currentSrc || img.src) : "");
      const cap = trg.getAttribute("data-lightbox-cap") || (img ? img.alt : "");
      if (src) openLightbox(src, cap);
    });
  }

  function initImageFallbacks() {
    document.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", () => {
        const p = img.parentElement;
        if (!p || p.dataset.fbDone) return;
        p.dataset.fbDone = "1";
        const box = document.createElement("div");
        box.className = "img-fallback";
        box.textContent = img.getAttribute("alt") || "Lembayung Villa";
        img.replaceWith(box);
      });
    });
  }

  function initUnitFilters() {
    const btns = document.querySelectorAll("[data-unit-filter]");
    const cards = document.querySelectorAll("#unit-grid .unit-card");
    if (!btns.length || !cards.length) return;
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const grp = btn.getAttribute("data-unit-filter");
        cards.forEach((card) => {
          const match = grp === "all" || card.getAttribute("data-group") === grp;
          card.classList.toggle("is-hidden", !match);
        });
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
      });
    });
  }

  function initTabs() {
    const btns = document.querySelectorAll("[data-tab-target]");
    const panels = document.querySelectorAll("[data-tab-panel]");
    if (!btns.length || !panels.length) return;
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab-target");
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        panels.forEach((p) => {
          p.classList.toggle("is-active", p.getAttribute("data-tab-panel") === target);
        });
      });
    });
  }

  function initAccordions() {
    document.querySelectorAll(".accordion-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".accordion-item");
        if (!item) return;
        const open = !item.classList.contains("is-open");
        item.classList.toggle("is-open", open);
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
  }

  function initReservationForm() {
    const form = document.getElementById("lv-inquiry-form");
    if (!form) return;
    const status = document.getElementById("lv-form-status");
    const unitSelect = form.querySelector("#inq-unit");

    const params = new URLSearchParams(window.location.search);
    const preUnit = params.get("unit");
    if (preUnit && unitSelect) {
      for (const opt of unitSelect.options) {
        if (opt.value.toLowerCase() === preUnit.toLowerCase()) {
          opt.selected = true;
          break;
        }
      }
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (form.querySelector("#inq-name")?.value || "").trim();
      const email = (form.querySelector("#inq-email")?.value || "").trim();
      const unit = (unitSelect?.value || "Lembayung Villa").trim();
      const checkin = (form.querySelector("#inq-checkin")?.value || "").trim();
      const nights = (form.querySelector("#inq-nights")?.value || "").trim();
      const notes = (form.querySelector("#inq-notes")?.value || "").trim();

      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !checkin || Number(nights) < 1) {
        if (status) {
          status.className = "form-status is-visible is-error";
          status.textContent = t("f_err");
        }
        return;
      }

      const wa = CFG.whatsappNumber || "6281200000780";
      const text = currentLang === "en"
        ? `Hello Lembayung Villa, I would like to inquire about ${unit}.%0AName: ${name}%0AEmail: ${email}%0ACheck-in: ${checkin}%0ANights: ${nights}%0ANotes: ${notes || "-"}`
        : `Halo Lembayung Villa, saya ingin menanyakan ketersediaan ${unit}.%0ANama: ${name}%0AEmail: ${email}%0ACheck-in: ${checkin}%0AJumlah malam: ${nights}%0ACatatan: ${notes || "-"}`;
      const href = `https://wa.me/${wa}?text=${text}`;

      if (status) {
        status.className = "form-status is-visible";
        status.innerHTML = `${esc(t("f_ok_1"))} <strong>${esc(unit)}</strong> ${esc(t("f_ok_2"))} <a href="${esc(href)}" target="_blank" rel="noopener noreferrer" class="text-link">${esc(t("f_ok_link"))} →</a>`;
      }
    });
  }

  function initScrollHelpers() {
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && reveals.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("is-in");
              io.unobserve(en.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-in"));
    }

    const topBtn = document.getElementById("fab-top");
    if (topBtn) {
      const sync = () => topBtn.classList.toggle("is-visible", window.scrollY > 360);
      window.addEventListener("scroll", sync, { passive: true });
      sync();
      topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLangSwitcher();
    initMobileMenu();
    initLightboxTriggers();
    initImageFallbacks();
    initUnitFilters();
    initTabs();
    initAccordions();
    initReservationForm();
    initScrollHelpers();
    applyTranslations(currentLang);
  });
})();
