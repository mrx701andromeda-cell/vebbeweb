/* ==========================================================================
   Laras Boutique Stay — D087 Interactive Frontend Engine
   Handles: Bilingual ID/EN switch, Sticky header, Dropdowns, Mobile drawer,
            Tabs, Filters, Lightbox, Slider, FAQ Accordion, Booking Inquiry
            Drawer (Frontend Demo), Scroll Reveal, Back-to-Top.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "laras_lang";
  const WA_DEMO_NUMBER = "6281200000870";
  const DEFAULT_LANG = "id";

  document.documentElement.classList.add("js-ready");

  function getLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === "en" || saved === "id" ? saved : DEFAULT_LANG;
    } catch {
      return DEFAULT_LANG;
    }
  }

  function setLang(lang) {
    const safeLang = lang === "en" ? "en" : "id";
    try {
      localStorage.setItem(STORAGE_KEY, safeLang);
    } catch {
      // Ignore storage restrictions in private browsing
    }
    applyTranslations(safeLang);
  }

  function t(key) {
    const lang = getLang();
    const dict = (window.LARAS_I18N && window.LARAS_I18N[lang]) || {};
    const fallback = (window.LARAS_I18N && window.LARAS_I18N.id) || {};
    return dict[key] !== undefined ? dict[key] : fallback[key] || key;
  }

  function applyTranslations(lang) {
    const dict = (window.LARAS_I18N && window.LARAS_I18N[lang]) || {};
    document.documentElement.lang = lang;

    // Text content
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // Trusted HTML content (only used for hero <em> accent inside static dictionary)
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    // Placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    // ARIA labels
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    // Dynamic page title & meta description
    const pageKey = document.body.getAttribute("data-page");
    if (pageKey) {
      const titleKey = `page.${pageKey}.title`;
      const descKey = `page.${pageKey}.desc`;
      if (dict[titleKey]) {
        document.title = dict[titleKey];
      }
      if (dict[descKey]) {
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute("content", dict[descKey]);
      }
    }

    // Active state on language buttons
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const isMatch = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });

    // Update floating WhatsApp draft message
    const floatWa = document.querySelector("[data-float-wa]");
    if (floatWa) {
      const msg =
        lang === "en"
          ? "Hello Laras Boutique Stay, I would like to inquire about room availability and rates."
          : "Halo Laras Boutique Stay, saya ingin menanyakan informasi ketersediaan kamar dan tarif.";
      floatWa.setAttribute(
        "href",
        `https://wa.me/${WA_DEMO_NUMBER}?text=${encodeURIComponent(msg)}`
      );
    }

    // Update active gallery caption if lightbox open
    updateLightboxCaption();
  }

  // ---------- Sticky Header & Back to Top ----------
  const header = document.querySelector(".site-header");
  const backTopBtn = document.querySelector(".float-top");

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (header) header.classList.toggle("is-scrolled", y > 24);
    if (backTopBtn) backTopBtn.classList.toggle("is-visible", y > 420);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backTopBtn) {
    backTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ---------- Desktop Dropdown Menus ----------
  const dropdowns = document.querySelectorAll(".nav-drop");
  dropdowns.forEach((drop) => {
    const trigger = drop.querySelector(".nav-drop__trigger");
    if (!trigger) return;
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !drop.classList.contains("is-open");
      dropdowns.forEach((d) => {
        d.classList.remove("is-open");
        const bt = d.querySelector(".nav-drop__trigger");
        if (bt) bt.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        drop.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.addEventListener("click", () => {
    dropdowns.forEach((d) => {
      d.classList.remove("is-open");
      const bt = d.querySelector(".nav-drop__trigger");
      if (bt) bt.setAttribute("aria-expanded", "false");
    });
  });

  // ---------- Mobile Drawer ----------
  const menuToggle = document.querySelector("[data-menu-open]");
  const menuClose = document.querySelector("[data-menu-close]");
  const mobileDrawer = document.querySelector(".mobile-drawer");
  const drawerBackdrop = document.querySelector(".drawer-backdrop");

  function openDrawer() {
    if (!mobileDrawer || !drawerBackdrop) return;
    mobileDrawer.classList.add("is-open");
    drawerBackdrop.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    if (!mobileDrawer || !drawerBackdrop) return;
    mobileDrawer.classList.remove("is-open");
    drawerBackdrop.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (menuToggle) menuToggle.addEventListener("click", openDrawer);
  if (menuClose) menuClose.addEventListener("click", closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeDrawer);

  // ---------- Language Buttons ----------
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setLang(btn.getAttribute("data-lang-btn"));
    });
  });

  // ---------- Interactive Tabs ----------
  document.querySelectorAll("[data-tabs]").forEach((group) => {
    const btns = group.querySelectorAll("[data-tab-target]");
    const panels = group.querySelectorAll("[data-tab-panel]");
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab-target");
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        panels.forEach((p) => {
          p.classList.toggle(
            "is-active",
            p.getAttribute("data-tab-panel") === target
          );
        });
      });
    });

    // Support direct URL hash deep-links (e.g. detail-kamar.html#twin)
    const hashTarget = window.location.hash.replace("#", "");
    if (hashTarget) {
      const matchBtn = group.querySelector(`[data-tab-target="${hashTarget}"]`);
      if (matchBtn) matchBtn.click();
    }
  });

  // ---------- Content Filters ----------
  document.querySelectorAll("[data-filter-group]").forEach((group) => {
    const btns = group.querySelectorAll("[data-filter]");
    const targetSel = group.getAttribute("data-filter-target");
    const items = targetSel ? document.querySelectorAll(targetSel) : [];
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-filter");
        btns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        items.forEach((item) => {
          const cats = (item.getAttribute("data-category") || "").split(/\s+/);
          const show = val === "all" || cats.includes(val);
          item.classList.toggle("is-hidden", !show);
        });
      });
    });
  });

  // ---------- Gallery Lightbox ----------
  const lightbox = document.querySelector(".lightbox");
  const lbImg = document.querySelector("[data-lb-img]");
  const lbCap = document.querySelector("[data-lb-caption]");
  const lbCounter = document.querySelector("[data-lb-counter]");
  const lbItems = Array.from(document.querySelectorAll("[data-lightbox]"));
  let lbIndex = 0;

  function updateLightboxCaption() {
    if (!lightbox || !lightbox.classList.contains("is-open") || !lbItems[lbIndex])
      return;
    const item = lbItems[lbIndex];
    const capKey = item.getAttribute("data-caption-key");
    const fallbackCap = item.getAttribute("data-caption") || "";
    const text = capKey ? t(capKey) : fallbackCap;
    if (lbCap) lbCap.textContent = text;
    if (lbCounter) lbCounter.textContent = `${lbIndex + 1} / ${lbItems.length}`;
  }

  function showLightbox(index) {
    if (!lightbox || !lbItems.length) return;
    lbIndex = (index + lbItems.length) % lbItems.length;
    const item = lbItems[lbIndex];
    const src = item.getAttribute("data-src") || item.querySelector("img")?.src;
    const alt = item.querySelector("img")?.alt || "";
    if (lbImg && src) {
      lbImg.src = src;
      lbImg.alt = alt;
    }
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    updateLightboxCaption();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  lbItems.forEach((item, idx) => {
    item.addEventListener("click", () => showLightbox(idx));
  });

  if (lightbox) {
    lightbox.querySelector("[data-lb-close]")?.addEventListener("click", closeLightbox);
    lightbox.querySelector("[data-lb-prev]")?.addEventListener("click", () => showLightbox(lbIndex - 1));
    lightbox.querySelector("[data-lb-next]")?.addEventListener("click", () => showLightbox(lbIndex + 1));
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // ---------- Testimonial Slider ----------
  document.querySelectorAll("[data-slider]").forEach((slider) => {
    const slides = Array.from(slider.querySelectorAll("[data-slide]"));
    const dotsWrap = slider.querySelector("[data-slider-dots]");
    const prevBtn = slider.querySelector("[data-slider-prev]");
    const nextBtn = slider.querySelector("[data-slider-next]");
    if (!slides.length) return;
    let current = 0;

    if (dotsWrap) {
      dotsWrap.innerHTML = "";
      slides.forEach((_, idx) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "slider__dot" + (idx === 0 ? " is-active" : "");
        dot.setAttribute("aria-label", `Slide ${idx + 1}`);
        dot.addEventListener("click", () => goTo(idx));
        dotsWrap.appendChild(dot);
      });
    }

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((s, idx) => s.classList.toggle("is-active", idx === current));
      if (dotsWrap) {
        dotsWrap.querySelectorAll(".slider__dot").forEach((d, idx) => {
          d.classList.toggle("is-active", idx === current);
        });
      }
    }

    prevBtn?.addEventListener("click", () => goTo(current - 1));
    nextBtn?.addEventListener("click", () => goTo(current + 1));

    let timer = setInterval(() => goTo(current + 1), 6500);
    slider.addEventListener("mouseenter", () => clearInterval(timer));
    slider.addEventListener("mouseleave", () => {
      timer = setInterval(() => goTo(current + 1), 6500);
    });
  });

  // ---------- FAQ Accordion ----------
  document.querySelectorAll(".faq-item").forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      item.classList.toggle("is-open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  // ---------- Booking Inquiry Modal (Frontend Demo) ----------
  const bookingModal = document.querySelector("[data-booking-modal]");
  const bookingForm = document.querySelector("[data-booking-form]");
  const bookingFeedback = document.querySelector("[data-booking-feedback]");
  const roomSelect = bookingForm?.querySelector('select[name="room"]');

  function openBookingModal(prefill) {
    if (!bookingModal) return;
    closeDrawer();
    if (prefill && roomSelect) {
      roomSelect.value = prefill;
    }
    bookingModal.classList.add("is-open");
    bookingModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (bookingFeedback) {
      bookingFeedback.classList.remove("is-visible", "is-error");
      bookingFeedback.innerHTML = "";
    }
  }

  function closeBookingModal() {
    if (!bookingModal) return;
    bookingModal.classList.remove("is-open");
    bookingModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-booking]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openBookingModal(btn.getAttribute("data-booking-item"));
    });
  });

  bookingModal?.querySelector("[data-booking-close]")?.addEventListener("click", closeBookingModal);
  bookingModal?.addEventListener("click", (e) => {
    if (e.target === bookingModal) closeBookingModal();
  });

  if (bookingForm && bookingFeedback) {
    // Default helpful dates (today + 1, today + 3)
    const ciInput = bookingForm.querySelector('input[name="checkin"]');
    const coInput = bookingForm.querySelector('input[name="checkout"]');
    const fmt = (d) => d.toISOString().split("T")[0];
    if (ciInput && coInput && !ciInput.value) {
      const d1 = new Date();
      d1.setDate(d1.getDate() + 1);
      const d2 = new Date();
      d2.setDate(d2.getDate() + 3);
      ciInput.value = fmt(d1);
      coInput.value = fmt(d2);
    }

    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(bookingForm);
      const name = String(fd.get("name") || "").trim();
      const phone = String(fd.get("phone") || "").trim();
      const checkin = String(fd.get("checkin") || "").trim();
      const checkout = String(fd.get("checkout") || "").trim();
      const guests = String(fd.get("guests") || "2");
      const roomVal = String(fd.get("room") || "Laras Deluxe King");
      const notes = String(fd.get("notes") || "").trim();

      if (!name || !phone || !checkin || !checkout) {
        bookingFeedback.className = "form-feedback is-visible is-error";
        bookingFeedback.textContent = t("booking.err_required");
        return;
      }
      if (new Date(checkout) <= new Date(checkin)) {
        bookingFeedback.className = "form-feedback is-visible is-error";
        bookingFeedback.textContent = t("booking.err_dates");
        return;
      }

      const lang = getLang();
      const waText =
        lang === "en"
          ? `Hello Laras Boutique Stay,\nI would like to check availability:\n- Room/Package: ${roomVal}\n- Check-in: ${checkin}\n- Check-out: ${checkout}\n- Guests: ${guests}\n- Name: ${name}\n- Phone: ${phone}${notes ? `\n- Notes: ${notes}` : ""}`
          : `Halo Laras Boutique Stay,\nSaya ingin menanyakan ketersediaan:\n- Kamar/Paket: ${roomVal}\n- Check-in: ${checkin}\n- Check-out: ${checkout}\n- Jumlah Tamu: ${guests}\n- Nama: ${name}\n- WhatsApp: ${phone}${notes ? `\n- Catatan: ${notes}` : ""}`;

      const waUrl = `https://wa.me/${WA_DEMO_NUMBER}?text=${encodeURIComponent(waText)}`;
      bookingFeedback.className = "form-feedback is-visible";
      bookingFeedback.innerHTML = "";
      const strong = document.createElement("strong");
      strong.textContent = t("booking.success_title");
      const p = document.createElement("p");
      p.style.margin = "6px 0 12px";
      p.textContent = t("booking.success_desc");
      const link = document.createElement("a");
      link.href = waUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "btn btn--primary btn--sm";
      link.textContent = t("booking.send_wa");
      bookingFeedback.appendChild(strong);
      bookingFeedback.appendChild(p);
      bookingFeedback.appendChild(link);
    });
  }

  // ---------- Keyboard Escape / Lightbox arrows ----------
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      closeBookingModal();
      closeLightbox();
      dropdowns.forEach((d) => d.classList.remove("is-open"));
    }
    if (lightbox && lightbox.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") showLightbox(lbIndex - 1);
      if (e.key === "ArrowRight") showLightbox(lbIndex + 1);
    }
  });

  // ---------- Scroll Reveal ----------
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
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
    // Fallback safety timer so nothing stays hidden on fast scroll
    setTimeout(() => revealEls.forEach((el) => el.classList.add("is-in")), 1200);
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  // Initialize language on boot
  applyTranslations(getLang());
})();
