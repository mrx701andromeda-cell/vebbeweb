/* ==========================================================================
   KIRANA LODGING — Interaksi Utama & Sistem Bilingual (main.js)
   Pure Vanilla JS (tanpa framework / bundler)
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const LANG_KEY = "kirana_lang";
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
    } catch (_) {
      /* ignore storage errors in restricted contexts */
    }
    applyLanguage(lang);
  }

  function t(key, lang) {
    const l = lang || getLang();
    const dict = (window.KIRANA_I18N && window.KIRANA_I18N[l]) || {};
    return dict[key] !== undefined ? dict[key] : key;
  }

  function buildWaUrl(message) {
    const num = (window.KIRANA_CONFIG && window.KIRANA_CONFIG.whatsappNumber) || "6281234567890";
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(message);
  }

  function showToast(msg) {
    let el = document.getElementById("kirana-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("open");
    clearTimeout(el._timer);
    el._timer = setTimeout(function () {
      el.classList.remove("open");
    }, 2600);
  }

  /* Apply translations across DOM */
  function applyLanguage(lang) {
    const dict = window.KIRANA_I18N && window.KIRANA_I18N[lang];
    if (!dict) return;

    document.documentElement.lang = lang;

    // Text content
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    // Placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    // Alt text
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-alt");
      if (dict[key] !== undefined) el.setAttribute("alt", dict[key]);
    });

    // Aria labels
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    // Page title & meta description
    const pageKey = document.body.getAttribute("data-page");
    if (pageKey) {
      const titleKey = "meta_" + pageKey + "_title";
      const descKey = "meta_" + pageKey + "_desc";
      if (dict[titleKey]) document.title = dict[titleKey];
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && dict[descKey]) metaDesc.setAttribute("content", dict[descKey]);
    }

    // Active state on language buttons
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      const isCurrent = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", String(isCurrent));
    });

    // Update contextual WhatsApp buttons
    document.querySelectorAll("[data-wa-link]").forEach(function (a) {
      const customKey = a.getAttribute("data-wa-msg-key") || "wa_default_msg";
      a.setAttribute("href", buildWaUrl(dict[customKey] || dict.wa_default_msg));
    });

    // Refresh dynamic Room Detail view if present
    if (document.body.getAttribute("data-page") === "detail") {
      const activeRoom = window._activeRoomId || "deluxe-king";
      renderRoomDetail(activeRoom, lang);
    }

    // Refresh homepage interactive Room Chapter Stage if present
    if (document.getElementById("rs-img")) {
      renderHomeRoomStage(window._activeStageRoom || "deluxe-king", lang);
    }

    // Refresh lightbox caption if open
    if (typeof window._refreshLightboxCaption === "function") {
      window._refreshLightboxCaption();
    }
  }

  /* Language Toggle Buttons */
  function initLanguageToggle() {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-lang") || DEFAULT_LANG);
      });
    });
  }

  /* Sticky Header Shadow */
  function initStickyHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    function onScroll() {
      header.classList.toggle("scrolled", window.scrollY > 24);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Advanced Mobile Drawer */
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
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        closeDrawer();
      }
    });
  }

  /* Back to Top */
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

  /* Scroll Reveal Observer */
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
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    els.forEach(function (el) { io.observe(el); });
  }

  /* Generic Interactive Tabs */
  function initTabs() {
    document.querySelectorAll("[data-tabs-group]").forEach(function (group) {
      const buttons = group.querySelectorAll("[role='tab']");
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const targetId = btn.getAttribute("aria-controls");
          buttons.forEach(function (b) {
            b.setAttribute("aria-selected", String(b === btn));
          });
          const scope = group.parentElement || document;
          scope.querySelectorAll("[role='tabpanel']").forEach(function (panel) {
            panel.classList.toggle("active", panel.id === targetId);
          });
          if (btn.hasAttribute("data-room-tab")) {
            const roomId = btn.getAttribute("data-room-tab");
            window._activeRoomId = roomId;
            renderRoomDetail(roomId, getLang());
            try {
              const url = new URL(window.location.href);
              url.searchParams.set("room", roomId);
              window.history.replaceState({}, "", url.toString());
            } catch (_) {}
          }
        });
      });
    });
  }

  /* Generic Content Filter */
  function initFilters() {
    document.querySelectorAll("[data-filter-bar]").forEach(function (bar) {
      const targetSelector = bar.getAttribute("data-filter-target");
      const buttons = bar.querySelectorAll(".filter-btn");
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const filter = btn.getAttribute("data-filter");
          buttons.forEach(function (b) {
            b.setAttribute("aria-pressed", String(b === btn));
          });
          document.querySelectorAll(targetSelector).forEach(function (item) {
            const cat = item.getAttribute("data-category");
            const show = filter === "all" || cat === filter;
            item.style.display = show ? "" : "none";
          });
        });
      });
    });
  }

  /* FAQ / Policy Accordion */
  function initAccordions() {
    document.querySelectorAll(".accordion-trigger").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        const expanded = trigger.getAttribute("aria-expanded") === "true";
        const panelId = trigger.getAttribute("aria-controls");
        const panel = document.getElementById(panelId);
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

  /* Lightbox Gallery */
  function initLightbox() {
    const triggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
    const modal = document.getElementById("kirana-lightbox");
    if (!triggers.length || !modal) return;

    const imgEl = modal.querySelector("#lb-img");
    const titleEl = modal.querySelector("#lb-title");
    const catEl = modal.querySelector("#lb-cat");
    const countEl = modal.querySelector("#lb-count");
    const closeBtn = modal.querySelector("#lb-close");
    const prevBtn = modal.querySelector("#lb-prev");
    const nextBtn = modal.querySelector("#lb-next");

    let currentIdx = 0;

    function getVisibleTriggers() {
      return triggers.filter(function (el) {
        return el.style.display !== "none" && el.offsetParent !== null;
      });
    }

    function updateModal() {
      const list = getVisibleTriggers();
      if (!list.length) return;
      const item = list[currentIdx] || list[0];
      const src = item.getAttribute("data-lightbox-src");
      const titleKey = item.getAttribute("data-title-key");
      const catKey = item.getAttribute("data-cat-key");
      const lang = getLang();
      imgEl.setAttribute("src", src);
      imgEl.setAttribute("alt", t(titleKey, lang));
      if (titleEl) titleEl.textContent = titleKey ? t(titleKey, lang) : (item.getAttribute("data-title") || "");
      if (catEl) catEl.textContent = catKey ? t(catKey, lang) : "";
      if (countEl) countEl.textContent = (currentIdx + 1) + " / " + list.length;
    }

    window._refreshLightboxCaption = function () {
      if (modal.classList.contains("open")) updateModal();
    };

    function openAt(triggerEl) {
      const list = getVisibleTriggers();
      currentIdx = Math.max(0, list.indexOf(triggerEl));
      updateModal();
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      modal.classList.remove("open");
      document.body.style.overflow = "";
    }

    function step(delta) {
      const list = getVisibleTriggers();
      if (!list.length) return;
      currentIdx = (currentIdx + delta + list.length) % list.length;
      updateModal();
    }

    triggers.forEach(function (el) {
      el.addEventListener("click", function () { openAt(el); });
    });
    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prevBtn) prevBtn.addEventListener("click", function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { step(1); });

    modal.addEventListener("click", function (e) {
      if (e.target === modal) close();
    });

    document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  /* Copy Promo Code Buttons */
  function initPromoCopy() {
    document.querySelectorAll("[data-copy-code]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const code = btn.getAttribute("data-copy-code");
        const prefix = t("copied_toast") + " ";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(function () {
            showToast(prefix + code);
          }).catch(function () {
            showToast(prefix + code);
          });
        } else {
          showToast(prefix + code);
        }
      });
    });
  }

  /* Quick Availability Strip (Home) */
  function initHomeBookingStrip() {
    const form = document.getElementById("quick-availability-form");
    const modal = document.getElementById("booking-modal");
    if (!form || !modal) return;

    const inInput = document.getElementById("qa-checkin");
    const outInput = document.getElementById("qa-checkout");
    const errEl = document.getElementById("qa-error");

    // Pre-fill reasonable default dates (tomorrow / +2 nights)
    const today = new Date();
    const d1 = new Date(today);
    d1.setDate(today.getDate() + 1);
    const d2 = new Date(today);
    d2.setDate(today.getDate() + 3);
    const fmt = function (d) { return d.toISOString().split("T")[0]; };
    if (inInput && !inInput.value) inInput.value = fmt(d1);
    if (outInput && !outInput.value) outInput.value = fmt(d2);

    const closeBtn = document.getElementById("bm-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        modal.classList.remove("open");
        document.body.style.overflow = "";
      });
    }
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        modal.classList.remove("open");
        document.body.style.overflow = "";
      }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const lang = getLang();
      const cin = new Date(inInput.value);
      const cout = new Date(outInput.value);
      const nights = Math.round((cout - cin) / 86400000);
      if (!inInput.value || !outInput.value || isNaN(nights) || nights < 1) {
        if (errEl) errEl.textContent = t("err_dates", lang);
        return;
      }
      if (errEl) errEl.textContent = "";

      const roomKey = document.getElementById("qa-room").value;
      const guests = document.getElementById("qa-guests").value;
      const roomObj = window.KIRANA_ROOMS[roomKey] || window.KIRANA_ROOMS["deluxe-king"];
      const numericRate = parseInt(roomObj.rate.replace(/[^\d]/g, ""), 10) || 850000;
      const total = "Rp " + (numericRate * nights).toLocaleString("id-ID");

      document.getElementById("bm-room").textContent = roomObj.name[lang];
      document.getElementById("bm-dates").textContent = inInput.value + " → " + outInput.value;
      document.getElementById("bm-nights").textContent = nights + " " + t("modal_nights_unit", lang);
      document.getElementById("bm-guests").textContent = guests + " " + (lang === "id" ? "Tamu" : "Guest(s)");
      document.getElementById("bm-estimate").textContent = total + " (" + t("demo_badge", lang) + ")";

      const msg = lang === "id"
        ? "Halo Kirana Lodging, saya ingin menanyakan simulasi reservasi (data demo): " + roomObj.name.id + ", " + inInput.value + " s/d " + outInput.value + " (" + nights + " malam, " + guests + " tamu)."
        : "Hello Kirana Lodging, I would like to inquire about a stay (demo data): " + roomObj.name.en + ", " + inInput.value + " to " + outInput.value + " (" + nights + " nights, " + guests + " guests).";
      document.getElementById("bm-wa").setAttribute("href", buildWaUrl(msg));

      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  }

  /* Interactive Room Chapter Stage (Home) */
  function renderHomeRoomStage(roomId, lang) {
    const rooms = window.KIRANA_ROOMS;
    if (!rooms || !rooms[roomId]) roomId = "deluxe-king";
    const room = rooms[roomId];
    const l = lang || getLang();

    const imgEl = document.getElementById("rs-img");
    const nameEl = document.getElementById("rs-name");
    const descEl = document.getElementById("rs-desc");
    const sizeEl = document.getElementById("rs-size");
    const capEl = document.getElementById("rs-cap");
    const bedEl = document.getElementById("rs-bed");
    const viewEl = document.getElementById("rs-view");
    const rateEl = document.getElementById("rs-rate");
    const linkEl = document.getElementById("rs-detail-link");
    const waEl = document.getElementById("rs-wa-link");
    if (!imgEl || !nameEl) return;

    const nextSrc = "assets/images/" + room.image;
    if (imgEl.getAttribute("src") !== nextSrc) {
      imgEl.style.opacity = "0.28";
      window.setTimeout(function () {
        imgEl.setAttribute("src", nextSrc);
        imgEl.setAttribute("alt", room.name[l]);
        imgEl.style.opacity = "1";
      }, 130);
    } else {
      imgEl.setAttribute("alt", room.name[l]);
    }

    nameEl.textContent = room.name[l];
    if (descEl) descEl.textContent = room.desc[l];
    if (sizeEl) sizeEl.textContent = room.size;
    if (capEl) capEl.textContent = room.guests[l];
    if (bedEl) bedEl.textContent = room.bed[l];
    if (viewEl) viewEl.textContent = room.view[l];
    if (rateEl) rateEl.textContent = room.rate;
    if (linkEl) linkEl.setAttribute("href", "pages/detail-kamar.html?room=" + roomId);
    if (waEl) {
      const msg = l === "id"
        ? "Halo Kirana Lodging, saya tertarik dengan " + room.name.id + " (" + room.rate + " contoh/malam). Mohon informasi ketersediaannya."
        : "Hello Kirana Lodging, I am interested in the " + room.name.en + " (" + room.rate + " sample/night). Could you share availability?";
      waEl.setAttribute("href", buildWaUrl(msg));
    }

    document.querySelectorAll("[data-stage-room]").forEach(function (btn) {
      btn.setAttribute("aria-selected", String(btn.getAttribute("data-stage-room") === roomId));
    });
  }

  function initHomeRoomStage() {
    const buttons = document.querySelectorAll("[data-stage-room]");
    if (!buttons.length || !document.getElementById("rs-img")) return;
    window._activeStageRoom = "deluxe-king";
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-stage-room") || "deluxe-king";
        window._activeStageRoom = id;
        renderHomeRoomStage(id, getLang());
      });
    });
    renderHomeRoomStage(window._activeStageRoom, getLang());
  }

  /* Dynamic Room Detail Renderer (detail-kamar.html) */
  function renderRoomDetail(roomId, lang) {
    const rooms = window.KIRANA_ROOMS;
    if (!rooms || !rooms[roomId]) roomId = "deluxe-king";
    const room = rooms[roomId];
    const l = lang || getLang();

    const mainImg = document.getElementById("rd-img");
    const bathImg = document.getElementById("rd-bath-img");
    const nameEl = document.getElementById("rd-name");
    const descEl = document.getElementById("rd-desc");
    const rateEl = document.getElementById("rd-rate");
    const sizeEl = document.getElementById("rd-size");
    const capEl = document.getElementById("rd-cap");
    const bedEl = document.getElementById("rd-bed");
    const floorEl = document.getElementById("rd-floor");
    const viewEl = document.getElementById("rd-view");
    const listEl = document.getElementById("rd-amenities");
    const waBtn = document.getElementById("rd-wa");

    if (!nameEl) return;

    if (mainImg) {
      mainImg.setAttribute("src", "../assets/images/" + room.image);
      mainImg.setAttribute("alt", room.name[l]);
      mainImg.setAttribute("data-lightbox-src", "../assets/images/" + room.image);
      mainImg.setAttribute("data-title", room.name[l]);
    }
    if (bathImg) {
      bathImg.setAttribute("src", "../assets/images/" + room.bathImage);
      bathImg.setAttribute("alt", t("img_07_alt", l));
    }
    nameEl.textContent = room.name[l];
    descEl.textContent = room.desc[l];
    rateEl.textContent = room.rate;
    sizeEl.textContent = room.size;
    capEl.textContent = room.guests[l];
    bedEl.textContent = room.bed[l];
    floorEl.textContent = room.floor[l];
    viewEl.textContent = room.view[l];

    if (listEl) {
      listEl.innerHTML = "";
      room.amenities[l].forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        listEl.appendChild(li);
      });
    }

    if (waBtn) {
      const msg = l === "id"
        ? "Halo Kirana Lodging, saya tertarik dengan kamar " + room.name.id + " (" + room.rate + " contoh/malam). Mohon info ketersediaannya."
        : "Hello Kirana Lodging, I am interested in the " + room.name.en + " (" + room.rate + " sample/night). Could you share availability?";
      waBtn.setAttribute("href", buildWaUrl(msg));
    }

    document.querySelectorAll("[data-room-tab]").forEach(function (tab) {
      tab.setAttribute("aria-selected", String(tab.getAttribute("data-room-tab") === roomId));
    });
  }

  function initRoomDetailPage() {
    if (document.body.getAttribute("data-page") !== "detail") return;
    let initial = "deluxe-king";
    try {
      const q = new URLSearchParams(window.location.search).get("room");
      if (q && window.KIRANA_ROOMS[q]) initial = q;
    } catch (_) {}
    window._activeRoomId = initial;
    renderRoomDetail(initial, getLang());

    const form = document.getElementById("room-inquiry-form");
    const resultBox = document.getElementById("ri-result");
    if (!form || !resultBox) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const lang = getLang();
      const name = document.getElementById("ri-name").value.trim();
      const email = document.getElementById("ri-email").value.trim();
      const phone = document.getElementById("ri-phone").value.trim();
      const notes = document.getElementById("ri-notes").value.trim();

      let valid = true;
      const eName = document.getElementById("err-ri-name");
      const eEmail = document.getElementById("err-ri-email");
      const ePhone = document.getElementById("err-ri-phone");

      if (!name) { eName.textContent = t("form_err_name", lang); valid = false; } else eName.textContent = "";
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { eEmail.textContent = t("form_err_email", lang); valid = false; } else eEmail.textContent = "";
      if (!phone || phone.replace(/\D/g, "").length < 8) { ePhone.textContent = t("form_err_phone", lang); valid = false; } else ePhone.textContent = "";

      if (!valid) return;

      const room = window.KIRANA_ROOMS[window._activeRoomId || "deluxe-king"];
      resultBox.style.display = "block";
      document.getElementById("ri-res-title").textContent = t("form_success_t", lang);
      document.getElementById("ri-res-desc").textContent = t("form_success_d", lang);
      document.getElementById("ri-res-summary").textContent =
        name + " · " + room.name[lang] + " · " + email + " · " + phone + (notes ? " — " + notes : "");
      const waMsg = lang === "id"
        ? "Halo Kirana Lodging, saya " + name + " (" + phone + ", " + email + ") ingin menanyakan kamar " + room.name.id + ". Catatan: " + (notes || "-")
        : "Hello Kirana Lodging, I am " + name + " (" + phone + ", " + email + ") inquiring about " + room.name.en + ". Notes: " + (notes || "-");
      document.getElementById("ri-res-wa").setAttribute("href", buildWaUrl(waMsg));
      resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  /* Safe Fallback if any image ever fails to load */
  function initImageFallback() {
    document.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("error", function () {
        const parent = img.parentElement;
        if (parent) parent.classList.add("media-fallback");
        img.style.opacity = "0.08";
      });
    });
  }

  /* Boot */
  document.addEventListener("DOMContentLoaded", function () {
    initLanguageToggle();
    initStickyHeader();
    initMobileDrawer();
    initBackToTop();
    initScrollReveal();
    initTabs();
    initFilters();
    initAccordions();
    initSlider();
    initPromoCopy();
    initHomeBookingStrip();
    initHomeRoomStage();
    initRoomDetailPage();
    initLightbox();
    initImageFallback();
    applyLanguage(getLang());
  });
})();
