/* ==========================================================================
   Purnama Villas — Main Interactive Engine (Vanilla JS)
   Zero dependencies · Works locally, on static hosts, and via Vite preview
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "purnama_lang";
  const WA_NUMBER = "6281234567890";

  const UNIT_DATA = {
    candra: {
      name: "Villa Candra",
      rate: 2450000,
      maxGuests: 2,
      area: "140 m²",
      pool: "6 × 3 m",
      bedsId: "1 King Bed",
      bedsEn: "1 King Bed",
      capId: "Maks. 2 Tamu",
      capEn: "Max 2 Guests",
      mainImg: "villa-bedroom-suite.jpg",
      sideImg: "villa-private-pool.jpg",
      blueprintTitleId: "Denah Skematik — Villa Candra (1 Kamar)",
      blueprintTitleEn: "Schematic Plan — Villa Candra (1 Bedroom)"
    },
    surya: {
      name: "Villa Surya",
      rate: 4200000,
      maxGuests: 4,
      area: "245 m²",
      pool: "9 × 3,5 m",
      bedsId: "2 King Bed",
      bedsEn: "2 King Beds",
      capId: "Maks. 4 Tamu",
      capEn: "Max 4 Guests",
      mainImg: "villa-living-pavilion.jpg",
      sideImg: "villa-garden-courtyard.jpg",
      blueprintTitleId: "Denah Skematik — Villa Surya (2 Kamar)",
      blueprintTitleEn: "Schematic Plan — Villa Surya (2 Bedrooms)"
    },
    samudra: {
      name: "Villa Samudra",
      rate: 6850000,
      maxGuests: 6,
      area: "380 m²",
      pool: "12 × 4 m",
      bedsId: "3 King Bed",
      bedsEn: "3 King Beds",
      capId: "Maks. 6 Tamu",
      capEn: "Max 6 Guests",
      mainImg: "hero-villa-twilight.jpg",
      sideImg: "villa-dining-kitchen.jpg",
      blueprintTitleId: "Denah Skematik — Villa Samudra (3 Kamar)",
      blueprintTitleEn: "Schematic Plan — Villa Samudra (3 Bedrooms)"
    }
  };

  function getLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === "en" ? "en" : "id";
    } catch (_) {
      return "id";
    }
  }

  function t(key, lang) {
    const active = lang || getLang();
    const dict = (window.PURNAMA_TRANSLATIONS && window.PURNAMA_TRANSLATIONS[active]) || {};
    const fallback = (window.PURNAMA_TRANSLATIONS && window.PURNAMA_TRANSLATIONS.id) || {};
    return dict[key] !== undefined ? dict[key] : (fallback[key] !== undefined ? fallback[key] : key);
  }

  function formatRupiah(amount, lang) {
    const num = new Intl.NumberFormat(lang === "en" ? "en-US" : "id-ID").format(Math.round(amount));
    return (lang === "en" ? "IDR " : "Rp ") + num;
  }

  /* ========================================================================
     1. Bilingual Engine (ID / EN)
     ======================================================================== */
  function applyLanguage(lang) {
    const safeLang = lang === "en" ? "en" : "id";
    try {
      localStorage.setItem(STORAGE_KEY, safeLang);
    } catch (_) {}

    document.documentElement.lang = safeLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key, safeLang);
      if (val && val !== key) {
        if (el.hasAttribute("data-i18n-html")) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      el.setAttribute("placeholder", t(key, safeLang));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", t(key, safeLang));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      el.setAttribute("alt", t(key, safeLang));
    });

    // Dynamic page title & meta description
    const pageId = document.body.getAttribute("data-page");
    if (pageId) {
      const titleVal = t("meta." + pageId + ".title", safeLang);
      const descVal = t("meta." + pageId + ".desc", safeLang);
      if (titleVal && !titleVal.startsWith("meta.")) {
        document.title = titleVal;
      }
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && descVal && !descVal.startsWith("meta.")) {
        metaDesc.setAttribute("content", descVal);
      }
    }

    // Active language button styling
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang-btn") === safeLang;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    // Update WhatsApp pre-filled message links
    const waMsg = safeLang === "en"
      ? "Hello Purnama Villas, I would like to inquire about villa availability and stay rates (demo inquiry)."
      : "Halo Purnama Villas, saya ingin menanyakan ketersediaan villa dan tarif menginap (pertanyaan demo).";
    document.querySelectorAll("[data-wa-link]").forEach((a) => {
      a.setAttribute("href", "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(waMsg));
    });

    // Re-sync dynamic widgets
    document.dispatchEvent(new CustomEvent("purnama:langchange", { detail: { lang: safeLang } }));
  }

  function initLangSwitchers() {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang-btn"));
      });
    });
    applyLanguage(getLang());
  }

  /* ========================================================================
     2. Sticky Header, Dropdowns & Mobile Drawer
     ======================================================================== */
  function initHeader() {
    const header = document.querySelector(".site-header");
    if (header) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 18);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    // Active page highlight
    const pageId = document.body.getAttribute("data-page");
    if (pageId) {
      document.querySelectorAll("[data-nav-page]").forEach((link) => {
        if (link.getAttribute("data-nav-page") === pageId) {
          link.classList.add("active");
          link.setAttribute("aria-current", "page");
          const parentGroup = link.closest(".nav-item");
          if (parentGroup) {
            const btn = parentGroup.querySelector(".nav-dropdown-btn");
            if (btn) btn.classList.add("active");
          }
        }
      });
    }

    // Desktop dropdowns
    const navItems = document.querySelectorAll(".nav-item[data-dropdown]");
    const closeAllDropdowns = (except) => {
      navItems.forEach((item) => {
        if (item !== except) {
          item.setAttribute("data-open", "false");
          const btn = item.querySelector(".nav-dropdown-btn");
          if (btn) btn.setAttribute("aria-expanded", "false");
        }
      });
    };

    navItems.forEach((item) => {
      const btn = item.querySelector(".nav-dropdown-btn");
      if (!btn) return;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = item.getAttribute("data-open") === "true";
        closeAllDropdowns(item);
        item.setAttribute("data-open", String(!isOpen));
        btn.setAttribute("aria-expanded", String(!isOpen));
      });
      item.addEventListener("mouseenter", () => {
        if (window.innerWidth >= 1080) {
          closeAllDropdowns(item);
          item.setAttribute("data-open", "true");
          btn.setAttribute("aria-expanded", "true");
        }
      });
      item.addEventListener("mouseleave", () => {
        if (window.innerWidth >= 1080) {
          item.setAttribute("data-open", "false");
          btn.setAttribute("aria-expanded", "false");
        }
      });
    });

    document.addEventListener("click", () => closeAllDropdowns());
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllDropdowns();
    });

    // Mobile drawer
    const drawer = document.getElementById("mobileDrawer");
    const openBtn = document.getElementById("mobileMenuOpen");
    const closeBtn = document.getElementById("mobileMenuClose");
    const backdrop = drawer ? drawer.querySelector(".mobile-drawer-backdrop") : null;

    const setDrawer = (open) => {
      if (!drawer) return;
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("nav-locked", open);
      if (openBtn) openBtn.setAttribute("aria-expanded", String(open));
    };

    if (openBtn) openBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    if (backdrop) backdrop.addEventListener("click", () => setDrawer(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer && drawer.classList.contains("open")) {
        setDrawer(false);
      }
    });
  }

  /* ========================================================================
     3. Scroll Reveal & Back to Top
     ======================================================================== */
  function initMotion() {
    document.documentElement.classList.add("js-ready");
    const nodes = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      nodes.forEach((n) => obs.observe(n));
    } else {
      nodes.forEach((n) => n.classList.add("is-visible"));
    }

    const backTop = document.getElementById("backToTop");
    if (backTop) {
      window.addEventListener("scroll", () => {
        backTop.classList.toggle("visible", window.scrollY > 420);
      }, { passive: true });
      backTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ========================================================================
     4. Content Filter Bars
     ======================================================================== */
  function initFilters() {
    document.querySelectorAll("[data-filter-group]").forEach((bar) => {
      const groupName = bar.getAttribute("data-filter-group");
      const targetGrid = document.querySelector('[data-filter-target="' + groupName + '"]');
      if (!targetGrid) return;
      const items = targetGrid.querySelectorAll("[data-category]");
      const buttons = bar.querySelectorAll("[data-filter]");

      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.getAttribute("data-filter");
          buttons.forEach((b) => {
            b.classList.toggle("active", b === btn);
            b.setAttribute("aria-pressed", String(b === btn));
          });
          items.forEach((item) => {
            const cat = item.getAttribute("data-category") || "";
            const show = val === "all" || cat.split(/\s+/).includes(val);
            item.classList.toggle("hidden", !show);
          });
        });
      });
    });
  }

  /* ========================================================================
     5. Generic Tabs & Villa Detail Switcher
     ======================================================================== */
  function initTabs() {
    document.querySelectorAll("[data-tab-group]").forEach((bar) => {
      const group = bar.getAttribute("data-tab-group");
      const buttons = bar.querySelectorAll("[data-tab-btn]");
      const panels = document.querySelectorAll('[data-tab-panel="' + group + '"]');

      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.getAttribute("data-tab-btn");
          buttons.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
          });
          panels.forEach((panel) => {
            panel.classList.toggle("active", panel.getAttribute("data-tab-name") === target);
          });
        });
      });
    });

    // Villa Detail page dynamic unit switcher
    const unitSwitcher = document.querySelector("[data-unit-switcher]");
    if (unitSwitcher) {
      const assetPrefix = document.body.getAttribute("data-asset-prefix") || "../assets/images/";

      const renderUnit = (key) => {
        const u = UNIT_DATA[key] || UNIT_DATA.candra;
        const lang = getLang();

        unitSwitcher.querySelectorAll("[data-unit-btn]").forEach((b) => {
          b.classList.toggle("active", b.getAttribute("data-unit-btn") === key);
        });

        const setText = (id, text) => {
          const el = document.getElementById(id);
          if (el) el.textContent = text;
        };

        setText("unitTitle", u.name);
        setText("unitTag", t("unit." + key + ".tag", lang));
        setText("unitDesc", t("unit." + key + ".short", lang));
        setText("unitArea", u.area);
        setText("unitCapacity", lang === "en" ? u.capEn : u.capId);
        setText("unitPool", u.pool);
        setText("unitBeds", lang === "en" ? u.bedsEn : u.bedsId);
        setText("unitRate", formatRupiah(u.rate, lang));
        setText("blueprintTitle", lang === "en" ? u.blueprintTitleEn : u.blueprintTitleId);

        const mainImg = document.getElementById("unitMainImg");
        const sideImg = document.getElementById("unitSideImg");
        if (mainImg) {
          mainImg.src = assetPrefix + u.mainImg;
          mainImg.alt = u.name;
        }
        if (sideImg) {
          sideImg.src = assetPrefix + u.sideImg;
          sideImg.alt = u.name + " exterior";
        }
      };

      const params = new URLSearchParams(window.location.search);
      let currentUnit = UNIT_DATA[params.get("unit")] ? params.get("unit") : "candra";

      unitSwitcher.querySelectorAll("[data-unit-btn]").forEach((btn) => {
        btn.addEventListener("click", () => {
          currentUnit = btn.getAttribute("data-unit-btn");
          renderUnit(currentUnit);
        });
      });

      document.addEventListener("purnama:langchange", () => renderUnit(currentUnit));
      renderUnit(currentUnit);
    }

    // Packages Seasonal Pricing Toggle
    const seasonBar = document.querySelector("[data-season-toggle]");
    if (seasonBar) {
      let factor = 1;
      const updatePrices = () => {
        const lang = getLang();
        document.querySelectorAll("[data-base-price]").forEach((el) => {
          const base = Number(el.getAttribute("data-base-price")) || 0;
          el.textContent = formatRupiah(base * factor, lang);
        });
      };
      seasonBar.querySelectorAll("[data-season]").forEach((btn) => {
        btn.addEventListener("click", () => {
          seasonBar.querySelectorAll("[data-season]").forEach((b) => b.classList.toggle("active", b === btn));
          factor = btn.getAttribute("data-season") === "peak" ? 1.2 : 1;
          updatePrices();
        });
      });
      document.addEventListener("purnama:langchange", updatePrices);
      updatePrices();
    }
  }

  /* ========================================================================
     6. Gallery Lightbox
     ======================================================================== */
  function initLightbox() {
    const lightbox = document.getElementById("galleryLightbox");
    const triggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
    if (!lightbox || !triggers.length) return;

    const imgEl = lightbox.querySelector("#lightboxImg");
    const titleEl = lightbox.querySelector("#lightboxTitle");
    const catEl = lightbox.querySelector("#lightboxCat");
    const closeBtn = lightbox.querySelector("#lightboxClose");
    const prevBtn = lightbox.querySelector("#lightboxPrev");
    const nextBtn = lightbox.querySelector("#lightboxNext");

    let currentIdx = 0;

    const showItem = (index) => {
      const visibleTriggers = triggers.filter((el) => !el.classList.contains("hidden"));
      const pool = visibleTriggers.length ? visibleTriggers : triggers;
      currentIdx = (index + pool.length) % pool.length;
      const item = pool[currentIdx];
      const lang = getLang();

      imgEl.src = item.getAttribute("data-lightbox-src");
      const titleKey = item.getAttribute("data-title-key");
      const catKey = item.getAttribute("data-cat-key");
      titleEl.textContent = titleKey ? t(titleKey, lang) : (item.getAttribute("data-title") || "");
      catEl.textContent = catKey ? t(catKey, lang) : "";
    };

    const open = (trigger) => {
      const visibleTriggers = triggers.filter((el) => !el.classList.contains("hidden"));
      const pool = visibleTriggers.length ? visibleTriggers : triggers;
      const idx = Math.max(0, pool.indexOf(trigger));
      showItem(idx);
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-locked");
      if (closeBtn) closeBtn.focus();
    };

    const close = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-locked");
    };

    triggers.forEach((tr) => tr.addEventListener("click", () => open(tr)));
    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prevBtn) prevBtn.addEventListener("click", () => showItem(currentIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showItem(currentIdx + 1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) close();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") showItem(currentIdx - 1);
      if (e.key === "ArrowRight") showItem(currentIdx + 1);
    });
  }

  /* ========================================================================
     7. Testimonial Slider
     ======================================================================== */
  function initSliders() {
    document.querySelectorAll("[data-slider]").forEach((slider) => {
      const track = slider.querySelector(".slider-track");
      const slides = slider.querySelectorAll(".slider-slide");
      const dots = slider.querySelectorAll(".slider-dot");
      const prev = slider.querySelector("[data-slider-prev]");
      const next = slider.querySelector("[data-slider-next]");
      if (!track || slides.length < 2) return;

      let idx = 0;
      let timer = null;

      const go = (target) => {
        idx = (target + slides.length) % slides.length;
        track.style.transform = "translateX(-" + (idx * 100) + "%)";
        dots.forEach((d, i) => {
          d.classList.toggle("active", i === idx);
          d.setAttribute("aria-current", i === idx ? "true" : "false");
        });
      };

      const start = () => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        stop();
        timer = setInterval(() => go(idx + 1), 6500);
      };

      const stop = () => {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      };

      if (prev) prev.addEventListener("click", () => { go(idx - 1); start(); });
      if (next) next.addEventListener("click", () => { go(idx + 1); start(); });
      dots.forEach((d, i) => d.addEventListener("click", () => { go(i); start(); }));
      slider.addEventListener("mouseenter", stop);
      slider.addEventListener("mouseleave", start);

      go(0);
      start();
    });
  }

  /* ========================================================================
     8. FAQ Accordion
     ======================================================================== */
  function initAccordions() {
    document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const item = trigger.closest(".accordion-item");
        if (!item) return;
        const isOpen = item.getAttribute("data-open") === "true";
        const parent = item.closest(".accordion");
        if (parent) {
          parent.querySelectorAll(".accordion-item").forEach((sib) => {
            sib.setAttribute("data-open", "false");
            const b = sib.querySelector(".accordion-trigger");
            if (b) b.setAttribute("aria-expanded", "false");
          });
        }
        item.setAttribute("data-open", String(!isOpen));
        trigger.setAttribute("aria-expanded", String(!isOpen));
      });
    });
  }

  /* ========================================================================
     9. Booking Inquiry Form (Client-Side Demo + Estimator + Summary Modal)
     ======================================================================== */
  function initBookingForm() {
    const form = document.getElementById("bookingForm");
    if (!form) return;

    const unitSel = form.querySelector("#bkUnit");
    const checkinEl = form.querySelector("#bkCheckin");
    const checkoutEl = form.querySelector("#bkCheckout");
    const guestsEl = form.querySelector("#bkGuests");
    const estValEl = document.getElementById("bkEstimateVal");
    const modal = document.getElementById("bookingModal");
    const modalClose = document.getElementById("bookingModalClose");
    const modalWa = document.getElementById("bookingModalWa");

    // Pre-fill unit from query string if present
    const params = new URLSearchParams(window.location.search);
    if (params.get("unit") && UNIT_DATA[params.get("unit")] && unitSel) {
      unitSel.value = params.get("unit");
    }

    const computeStay = () => {
      const unitKey = unitSel ? unitSel.value : "candra";
      const unit = UNIT_DATA[unitKey] || UNIT_DATA.candra;
      const inVal = checkinEl ? checkinEl.value : "";
      const outVal = checkoutEl ? checkoutEl.value : "";
      if (!inVal || !outVal) return { nights: 0, total: 0, unit };
      const d1 = new Date(inVal + "T00:00:00");
      const d2 = new Date(outVal + "T00:00:00");
      const diff = Math.round((d2 - d1) / 86400000);
      if (diff <= 0) return { nights: 0, total: 0, unit };
      return { nights: diff, total: diff * unit.rate, unit };
    };

    const renderEstimate = () => {
      if (!estValEl) return;
      const lang = getLang();
      const { nights, total } = computeStay();
      if (nights > 0) {
        estValEl.textContent = formatRupiah(total, lang) + " (" + nights + " " + t("nights_word", lang) + ")";
      } else {
        estValEl.textContent = t("form.estimate_empty", lang);
      }
    };

    [unitSel, checkinEl, checkoutEl].forEach((el) => {
      if (el) el.addEventListener("change", renderEstimate);
    });
    document.addEventListener("purnama:langchange", renderEstimate);
    renderEstimate();

    const setInvalid = (fieldId, bad) => {
      const el = document.getElementById(fieldId);
      const wrap = el ? el.closest(".field") : null;
      if (wrap) wrap.classList.toggle("invalid", bad);
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const lang = getLang();
      const name = (form.querySelector("#bkName")?.value || "").trim();
      const email = (form.querySelector("#bkEmail")?.value || "").trim();
      const phone = (form.querySelector("#bkPhone")?.value || "").trim();
      const notes = (form.querySelector("#bkNotes")?.value || "").trim();
      const guests = guestsEl ? guestsEl.value : "2";
      const { nights, total, unit } = computeStay();

      const badName = name.length < 2;
      const badEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      const badPhone = phone.replace(/\D/g, "").length < 8;
      const badDates = nights <= 0;

      setInvalid("bkName", badName);
      setInvalid("bkEmail", badEmail);
      setInvalid("bkPhone", badPhone);
      setInvalid("bkCheckout", badDates);

      if (badName || badEmail || badPhone || badDates) return;

      const setText = (id, val) => {
        const node = document.getElementById(id);
        if (node) node.textContent = val;
      };

      setText("sumGuest", name + " (" + email + ")");
      setText("sumUnit", unit.name);
      setText("sumDates", checkinEl.value + " → " + checkoutEl.value);
      setText("sumNights", nights + " " + t("nights_word", lang));
      setText("sumGuests", guests + " " + t("guests_word", lang));
      setText("sumEstimate", formatRupiah(total, lang));

      const waText = lang === "en"
        ? `Hello Purnama Villas (Demo Inquiry),\nName: ${name}\nUnit: ${unit.name}\nDates: ${checkinEl.value} to ${checkoutEl.value} (${nights} nights)\nGuests: ${guests}\nSample Estimate: ${formatRupiah(total, lang)}\nNotes: ${notes || "-"}`
        : `Halo Purnama Villas (Permintaan Demo),\nNama: ${name}\nUnit: ${unit.name}\nTanggal: ${checkinEl.value} s.d. ${checkoutEl.value} (${nights} malam)\nJumlah Tamu: ${guests}\nEstimasi Contoh: ${formatRupiah(total, lang)}\nCatatan: ${notes || "-"}`;

      if (modalWa) {
        modalWa.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(waText);
      }

      if (modal) {
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-locked");
      }
    });

    const closeModal = () => {
      if (!modal) return;
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-locked");
    };

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modal) modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && modal.classList.contains("open")) closeModal();
    });
  }

  /* ========================================================================
     10. Image Resilient Fallback
     ======================================================================== */
  function initImageFallbacks() {
    document.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", () => {
        if (img.parentElement) img.parentElement.classList.add("img-fallback");
        img.style.opacity = "0";
      });
    });
  }

  /* Boot */
  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    initLangSwitchers();
    initMotion();
    initFilters();
    initTabs();
    initLightbox();
    initSliders();
    initAccordions();
    initBookingForm();
    initImageFallbacks();
  });
})();
