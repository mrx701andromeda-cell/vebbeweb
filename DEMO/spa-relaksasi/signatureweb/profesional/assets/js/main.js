/* ==========================================================================
   LOKA PULIH — Core Interactive Engine (Vanilla JS, Zero Dependencies)
   Handles: ID/EN switching (localStorage), Sticky Header, Dropdowns,
            Mobile Drawer, Scroll Reveal, Filter, Tabs, Accordion,
            Testimonial Slider, Gallery Lightbox, Demo Reservation Form,
            and Back-to-Top button.
   ========================================================================== */
(function () {
  "use strict";

  const STORAGE_KEY = "loka_pulih_lang";
  const WA_NUMBER = "6281234567890"; // DEMO NUMBER — ganti di KONFIGURASI_DAN_INTEGRASI.md

  function getLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") return saved;
    } catch (_) {
      /* ignore storage errors */
    }
    return "id";
  }

  function setLang(lang) {
    if (lang !== "id" && lang !== "en") return;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      /* ignore */
    }
    applyTranslations(lang);
  }

  function t(key, lang) {
    const dict = (window.LOKA_TRANSLATIONS && window.LOKA_TRANSLATIONS[lang || getLang()]) || {};
    return dict[key] !== undefined ? dict[key] : null;
  }

  function applyTranslations(lang) {
    document.documentElement.lang = lang;

    // Update active state on all language toggle buttons
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      const isActive = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    // Update text content
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n"), lang);
      if (val !== null) el.textContent = val;
    });

    // Update placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-placeholder"), lang);
      if (val !== null) el.setAttribute("placeholder", val);
    });

    // Update aria-labels
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-aria"), lang);
      if (val !== null) el.setAttribute("aria-label", val);
    });

    // Update image alt text
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-alt"), lang);
      if (val !== null) el.setAttribute("alt", val);
    });

    // Update document title & meta description per page
    const pageId = document.body.getAttribute("data-page");
    if (pageId) {
      const pageTitle = t("meta." + pageId + ".title", lang);
      const pageDesc = t("meta." + pageId + ".desc", lang);
      if (pageTitle) document.title = pageTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && pageDesc) metaDesc.setAttribute("content", pageDesc);
    }

    // Update gallery count badge if present
    updateTreatmentCount();
    // Refresh active lightbox caption if open
    if (lbState.open) renderLightboxFrame();
  }

  /* Treatment Filter Count Helper */
  function updateTreatmentCount() {
    const countEl = document.querySelector("[data-filter-count]");
    if (!countEl) return;
    const grid = document.querySelector("[data-filter-grid]");
    if (!grid) return;
    const visible = grid.querySelectorAll("[data-category]:not(.hidden-item)").length;
    const lang = getLang();
    countEl.textContent = t("treat.count.prefix", lang) + " " + visible + " " + t("treat.count.suffix", lang);
  }

  /* Sticky Header & Back to Top */
  function initScrollChrome() {
    const header = document.querySelector(".site-header");
    const topBtn = document.querySelector(".float-top");

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("scrolled", y > 40);
      if (topBtn) topBtn.classList.toggle("show", y > 380);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (topBtn) {
      topBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* Desktop Dropdown Keyboard & Click Support */
  function initDropdowns() {
    const items = document.querySelectorAll(".nav-item");
    items.forEach(function (item) {
      const trigger = item.querySelector(".nav-trigger");
      if (!trigger) return;
      trigger.addEventListener("click", function (e) {
        if (window.innerWidth >= 1080) {
          const isOpen = item.classList.contains("open");
          items.forEach(function (other) { other.classList.remove("open"); });
          if (!isOpen) {
            e.preventDefault();
            item.classList.add("open");
            trigger.setAttribute("aria-expanded", "true");
          } else {
            trigger.setAttribute("aria-expanded", "false");
          }
        }
      });
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".nav-item")) {
        items.forEach(function (other) {
          other.classList.remove("open");
          const tr = other.querySelector(".nav-trigger");
          if (tr) tr.setAttribute("aria-expanded", "false");
        });
      }
    });
  }

  /* Mobile Drawer */
  function initMobileDrawer() {
    const openBtn = document.querySelector("[data-drawer-open]");
    const closeBtn = document.querySelector("[data-drawer-close]");
    const drawer = document.querySelector(".mobile-drawer");
    const backdrop = document.querySelector(".drawer-backdrop");
    if (!openBtn || !drawer || !backdrop) return;

    function open() {
      drawer.classList.add("open");
      backdrop.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      drawer.classList.remove("open");
      backdrop.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      openBtn.focus();
    }

    openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("open")) close();
    });
  }

  /* Scroll Reveal */
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* Category Filters (Treatments & Gallery) */
  function initFilters() {
    document.querySelectorAll("[data-filter-bar]").forEach(function (bar) {
      const targetGrid = document.querySelector(bar.getAttribute("data-filter-bar"));
      if (!targetGrid) return;
      const buttons = bar.querySelectorAll("[data-filter]");
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const val = btn.getAttribute("data-filter");
          buttons.forEach(function (b) {
            b.classList.toggle("active", b === btn);
            b.setAttribute("aria-pressed", b === btn ? "true" : "false");
          });
          targetGrid.querySelectorAll("[data-category]").forEach(function (card) {
            const match = val === "all" || card.getAttribute("data-category") === val;
            card.classList.toggle("hidden-item", !match);
          });
          updateTreatmentCount();
        });
      });
    });
  }

  /* Interactive Tabs (Treatment Details) */
  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach(function (wrap) {
      const btns = wrap.querySelectorAll("[data-tab-target]");
      const panels = wrap.querySelectorAll("[data-tab-panel]");
      btns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const target = btn.getAttribute("data-tab-target");
          btns.forEach(function (b) {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", active ? "true" : "false");
          });
          panels.forEach(function (p) {
            p.classList.toggle("active", p.getAttribute("data-tab-panel") === target);
          });
        });
      });
    });
  }

  /* FAQ Accordion */
  function initAccordion() {
    document.querySelectorAll(".accordion").forEach(function (acc) {
      const items = acc.querySelectorAll(".accordion-item");
      items.forEach(function (item) {
        const trigger = item.querySelector(".accordion-trigger");
        if (!trigger) return;
        trigger.addEventListener("click", function () {
          const willOpen = !item.classList.contains("open");
          items.forEach(function (other) {
            other.classList.remove("open");
            const bt = other.querySelector(".accordion-trigger");
            if (bt) bt.setAttribute("aria-expanded", "false");
          });
          if (willOpen) {
            item.classList.add("open");
            trigger.setAttribute("aria-expanded", "true");
          }
        });
      });
    });
  }

  /* Testimonial Slider */
  function initSliders() {
    document.querySelectorAll("[data-slider]").forEach(function (wrap) {
      const track = wrap.querySelector(".slider-track");
      const slides = wrap.querySelectorAll(".slide");
      const prevBtn = wrap.querySelector("[data-slide-prev]");
      const nextBtn = wrap.querySelector("[data-slide-next]");
      const counter = wrap.querySelector("[data-slide-counter]");
      if (!track || !slides.length) return;

      let idx = 0;
      function update() {
        track.style.transform = "translateX(-" + (idx * 100) + "%)";
        if (counter) {
          counter.textContent = "0" + (idx + 1) + " / 0" + slides.length;
        }
      }

      if (prevBtn) prevBtn.addEventListener("click", function () {
        idx = (idx - 1 + slides.length) % slides.length;
        update();
      });
      if (nextBtn) nextBtn.addEventListener("click", function () {
        idx = (idx + 1) % slides.length;
        update();
      });

      // Touch swipe support
      let startX = 0;
      track.addEventListener("touchstart", function (e) {
        startX = e.touches[0].clientX;
      }, { passive: true });
      track.addEventListener("touchend", function (e) {
        const diff = e.changedTouches[0].clientX - startX;
        if (Math.abs(diff) > 45) {
          idx = diff < 0 ? (idx + 1) % slides.length : (idx - 1 + slides.length) % slides.length;
          update();
        }
      }, { passive: true });

      update();
    });
  }

  /* Gallery Lightbox */
  const lbState = { open: false, items: [], index: 0, el: null };

  function renderLightboxFrame() {
    if (!lbState.el || !lbState.items.length) return;
    const item = lbState.items[lbState.index];
    const imgEl = lbState.el.querySelector("[data-lb-img]");
    const capEl = lbState.el.querySelector("[data-lb-caption]");
    const countEl = lbState.el.querySelector("[data-lb-count]");
    const lang = getLang();

    const img = item.querySelector("img");
    const capKey = item.getAttribute("data-caption-key");
    if (imgEl && img) {
      imgEl.src = img.currentSrc || img.src;
      imgEl.alt = (capKey && t(capKey, lang)) || img.alt || "";
    }
    if (capEl) {
      capEl.textContent = (capKey && t(capKey, lang)) || (img ? img.alt : "");
    }
    if (countEl) {
      const n = String(lbState.index + 1).padStart(2, "0");
      const tot = String(lbState.items.length).padStart(2, "0");
      countEl.textContent = n + " / " + tot;
    }
  }

  function initLightbox() {
    const lb = document.querySelector("[data-lightbox]");
    if (!lb) return;
    lbState.el = lb;

    const triggers = Array.from(document.querySelectorAll("[data-lb-trigger]"));
    if (!triggers.length) return;

    function openAt(trigger) {
      // Only navigate through currently visible items in active filter
      lbState.items = triggers.filter(function (el) { return !el.classList.contains("hidden-item"); });
      lbState.index = Math.max(0, lbState.items.indexOf(trigger));
      lbState.open = true;
      lb.classList.add("open");
      lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      renderLightboxFrame();
      const closeBtn = lb.querySelector("[data-lb-close]");
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      lbState.open = false;
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function step(delta) {
      if (!lbState.items.length) return;
      lbState.index = (lbState.index + delta + lbState.items.length) % lbState.items.length;
      renderLightboxFrame();
    }

    triggers.forEach(function (tr) {
      tr.addEventListener("click", function () { openAt(tr); });
    });

    const closeBtn = lb.querySelector("[data-lb-close]");
    const prevBtn = lb.querySelector("[data-lb-prev]");
    const nextBtn = lb.querySelector("[data-lb-next]");
    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prevBtn) prevBtn.addEventListener("click", function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { step(1); });

    lb.addEventListener("click", function (e) {
      if (e.target === lb || e.target.classList.contains("lb-stage")) close();
    });

    document.addEventListener("keydown", function (e) {
      if (!lbState.open) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  /* Demo Reservation Inquiry Form */
  function initReservationForm() {
    const form = document.querySelector("[data-reservation-form]");
    if (!form) return;
    const feedback = document.querySelector("[data-form-feedback]");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const lang = getLang();
      const name = (form.querySelector("#res-name")?.value || "").trim();
      const phone = (form.querySelector("#res-phone")?.value || "").trim();
      const service = (form.querySelector("#res-service")?.value || "").trim();
      const date = (form.querySelector("#res-date")?.value || "").trim();
      const time = (form.querySelector("#res-time")?.value || "").trim();
      const guests = (form.querySelector("#res-guests")?.value || "1").trim();
      const notes = (form.querySelector("#res-notes")?.value || "").trim();

      if (!feedback) return;

      if (!name || !phone || !date) {
        feedback.className = "form-feedback error show";
        feedback.textContent = t("res.err.required", lang);
        return;
      }

      const summaryText =
        (lang === "en"
          ? "Hello Loka Pulih, I would like to inquire about a session:\n"
          : "Halo Loka Pulih, saya ingin menanyakan ketersediaan jadwal:\n") +
        "- " + (lang === "en" ? "Name" : "Nama") + ": " + name + "\n" +
        "- WhatsApp: " + phone + "\n" +
        "- " + (lang === "en" ? "Service" : "Layanan") + ": " + service + "\n" +
        "- " + (lang === "en" ? "Date & Time" : "Tanggal & Jam") + ": " + date + " " + time + "\n" +
        "- " + (lang === "en" ? "Guests" : "Jumlah Tamu") + ": " + guests +
        (notes ? "\n- " + (lang === "en" ? "Notes" : "Catatan") + ": " + notes : "");

      const waUrl = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(summaryText);

      // Build safely using DOM APIs (no raw HTML injection)
      feedback.className = "form-feedback show";
      feedback.innerHTML = "";
      const titleEl = document.createElement("strong");
      titleEl.textContent = t("res.ok.title", lang);
      const bodyEl = document.createElement("p");
      bodyEl.style.margin = "8px 0 12px";
      bodyEl.textContent = t("res.ok.body", lang);
      const preEl = document.createElement("pre");
      preEl.style.whiteSpace = "pre-wrap";
      preEl.style.margin = "0 0 14px";
      preEl.style.fontFamily = "inherit";
      preEl.style.fontSize = "0.88rem";
      preEl.style.padding = "12px";
      preEl.style.background = "rgba(255,255,255,0.6)";
      preEl.style.border = "1px solid rgba(36,29,23,0.14)";
      preEl.textContent = summaryText;
      const waLink = document.createElement("a");
      waLink.href = waUrl;
      waLink.target = "_blank";
      waLink.rel = "noopener noreferrer";
      waLink.className = "btn btn-primary";
      waLink.textContent = t("res.ok.wa", lang);

      feedback.appendChild(titleEl);
      feedback.appendChild(bodyEl);
      feedback.appendChild(preEl);
      feedback.appendChild(waLink);
      feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  /* Bind Language Buttons */
  function initLangSwitch() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const nextLang = btn.getAttribute("data-lang-btn");
        setLang(nextLang);
      });
    });
  }

  /* Image graceful fallback handler */
  function initImageFallback() {
    document.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("error", function () {
        if (img.parentElement) img.parentElement.classList.add("img-fallback");
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initScrollChrome();
    initDropdowns();
    initMobileDrawer();
    initLangSwitch();
    applyTranslations(getLang());
    initReveal();
    initFilters();
    initTabs();
    initAccordion();
    initSliders();
    initLightbox();
    initReservationForm();
    initImageFallback();
  });
})();
