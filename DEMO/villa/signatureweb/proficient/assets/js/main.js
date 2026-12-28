/* ============================================================================
   TELAGA HOUSE — Main Frontend JavaScript
   Fitur: Bilingual ID/EN + localStorage, Sticky & Active Nav, Dropdown,
   Mobile Drawer, Gallery Filter & Lightbox, Tabs, Testimonial Slider,
   FAQ Accordion, Demo Inquiry Form Validation, Scroll Reveal, Back to Top.
   ============================================================================ */

(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  var LANG_KEY = "telaga_house_lang";
  var DEFAULT_LANG = "id";
  var WA_DEMO_NUMBER = "6281200000090";

  function getNested(obj, path) {
    if (!obj || !path) return undefined;
    return path.split(".").reduce(function (acc, part) {
      return acc && typeof acc === "object" && part in acc ? acc[part] : undefined;
    }, obj);
  }

  function getSavedLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === "id" || saved === "en") return saved;
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function setSavedLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {}
  }

  var currentLang = getSavedLang();

  function applyLanguage(lang) {
    if (!window.TELAGA_TRANSLATIONS || !window.TELAGA_TRANSLATIONS[lang]) return;
    currentLang = lang;
    setSavedLang(lang);
    document.documentElement.lang = lang;

    var dict = window.TELAGA_TRANSLATIONS[lang];

    // Update page <title> and <meta name="description">
    var pageKey = document.body.getAttribute("data-page");
    if (pageKey && dict.meta && dict.meta[pageKey]) {
      document.title = dict.meta[pageKey].title;
      var descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute("content", dict.meta[pageKey].desc);
      var ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute("content", dict.meta[pageKey].title);
      var ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute("content", dict.meta[pageKey].desc);
    }

    // Update all text elements
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = getNested(dict, key);
      if (typeof val === "string") el.textContent = val;
    });

    // Update placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      var val = getNested(dict, key);
      if (typeof val === "string") el.setAttribute("placeholder", val);
    });

    // Update aria-labels
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      var val = getNested(dict, key);
      if (typeof val === "string") el.setAttribute("aria-label", val);
    });

    // Update image alt text if mapped
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      var val = getNested(dict, key);
      if (typeof val === "string") el.setAttribute("alt", val);
    });

    // Sync active toggle state
    document.querySelectorAll("[data-lang-switch]").forEach(function (btn) {
      var isMatch = btn.getAttribute("data-lang-switch") === lang;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    // Refresh lightbox caption if open
    var lb = document.getElementById("lightboxModal");
    if (lb && lb.classList.contains("is-open") && typeof window.__updateLightboxCaption === "function") {
      window.__updateLightboxCaption();
    }
  }

  // Bind language buttons
  document.querySelectorAll("[data-lang-switch]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-lang-switch");
      if (target === "id" || target === "en") applyLanguage(target);
    });
  });

  // Sticky Header & Back to Top
  var header = document.querySelector(".site-header");
  var topBtn = document.getElementById("backToTop");

  function onScroll() {
    var y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle("is-scrolled", y > 20);
    if (topBtn) topBtn.classList.toggle("is-visible", y > 360);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (topBtn) {
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Active navigation detection
  var currentFile = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-desktop a, .mobile-nav-list a").forEach(function (link) {
    var href = link.getAttribute("href") || "";
    var targetFile = href.split("/").pop().split("#")[0];
    if (targetFile && targetFile === currentFile) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Desktop Dropdown Menu
  document.querySelectorAll(".nav-dropdown").forEach(function (drop) {
    var trigger = drop.querySelector(".nav-dropdown-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = drop.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  document.addEventListener("click", function () {
    document.querySelectorAll(".nav-dropdown.is-open").forEach(function (drop) {
      drop.classList.remove("is-open");
      var t = drop.querySelector(".nav-dropdown-trigger");
      if (t) t.setAttribute("aria-expanded", "false");
    });
  });

  // Mobile Drawer
  var mobileToggle = document.getElementById("mobileMenuToggle");
  var mobileDrawer = document.getElementById("mobileDrawer");
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener("click", function () {
      var isOpen = mobileDrawer.classList.toggle("is-open");
      mobileToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.style.overflow = isOpen ? "hidden" : "";
      mobileToggle.innerHTML = isOpen ? "&times;" : "&#9776;";
    });
    mobileDrawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        mobileDrawer.classList.remove("is-open");
        mobileToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
        mobileToggle.innerHTML = "&#9776;";
      });
    });
  }

  // Interactive Tabs
  document.querySelectorAll("[data-tabs]").forEach(function (group) {
    var buttons = group.querySelectorAll(".tab-btn");
    var panels = group.querySelectorAll(".tab-panel");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-tab-target");
        buttons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        panels.forEach(function (p) {
          p.classList.toggle("is-active", p.id === targetId);
        });
      });
    });
  });

  // Content Filter (Units & Gallery)
  document.querySelectorAll("[data-filter-group]").forEach(function (group) {
    var groupId = group.getAttribute("data-filter-group");
    var buttons = group.querySelectorAll(".filter-btn");
    var items = document.querySelectorAll('[data-filter-item="' + groupId + '"]');
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.getAttribute("data-filter");
        buttons.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        items.forEach(function (item) {
          var itemCat = item.getAttribute("data-category") || "";
          var match = cat === "all" || itemCat.split(" ").indexOf(cat) !== -1;
          item.classList.toggle("is-hidden", !match);
          if (item.style) item.style.display = match ? "" : "none";
        });
      });
    });
  });

  // Gallery Lightbox
  var lightbox = document.getElementById("lightboxModal");
  var lbImg = document.getElementById("lightboxImg");
  var lbCaption = document.getElementById("lightboxCaption");
  var lbCount = document.getElementById("lightboxCounter");
  var lbClose = document.getElementById("lightboxClose");
  var lbPrev = document.getElementById("lightboxPrev");
  var lbNext = document.getElementById("lightboxNext");
  var lbItems = [];
  var lbIndex = 0;

  function visibleGalleryItems() {
    return Array.prototype.slice.call(document.querySelectorAll("[data-lightbox-trigger]")).filter(function (el) {
      return el.style.display !== "none" && !el.classList.contains("is-hidden");
    });
  }

  function renderLightbox() {
    if (!lbItems.length || !lbImg) return;
    var el = lbItems[lbIndex];
    var src = el.getAttribute("data-src") || (el.querySelector("img") ? el.querySelector("img").src : "");
    var capKey = el.getAttribute("data-caption-key");
    var dict = window.TELAGA_TRANSLATIONS ? window.TELAGA_TRANSLATIONS[currentLang] : null;
    var capText = capKey && dict ? getNested(dict, capKey) : (el.getAttribute("data-caption") || "");
    lbImg.src = src;
    lbImg.alt = capText;
    if (lbCaption) lbCaption.textContent = capText;
    if (lbCount) lbCount.textContent = (lbIndex + 1) + " / " + lbItems.length;
  }
  window.__updateLightboxCaption = renderLightbox;

  function openLightbox(trigger) {
    lbItems = visibleGalleryItems();
    lbIndex = Math.max(0, lbItems.indexOf(trigger));
    renderLightbox();
    if (lightbox) {
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
      if (lbClose) lbClose.focus();
    }
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  if (lightbox) {
    document.querySelectorAll("[data-lightbox-trigger]").forEach(function (btn) {
      btn.addEventListener("click", function () { openLightbox(btn); });
    });
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () {
      lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
      renderLightbox();
    });
    if (lbNext) lbNext.addEventListener("click", function () {
      lbIndex = (lbIndex + 1) % lbItems.length;
      renderLightbox();
    });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft" && lbPrev) lbPrev.click();
      if (e.key === "ArrowRight" && lbNext) lbNext.click();
    });
  }

  // Testimonial Slider
  document.querySelectorAll("[data-slider]").forEach(function (slider) {
    var slides = slider.querySelectorAll(".slide-item");
    var dots = slider.querySelectorAll(".slider-dot");
    var prev = slider.querySelector("[data-slide-prev]");
    var next = slider.querySelector("[data-slide-next]");
    var idx = 0;

    function show(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle("is-active", i === idx); });
      dots.forEach(function (d, i) {
        d.classList.toggle("is-active", i === idx);
        d.setAttribute("aria-selected", i === idx ? "true" : "false");
      });
    }

    if (prev) prev.addEventListener("click", function () { show(idx - 1); });
    if (next) next.addEventListener("click", function () { show(idx + 1); });
    dots.forEach(function (d, i) {
      d.addEventListener("click", function () { show(i); });
    });
  });

  // FAQ Accordion
  document.querySelectorAll(".accordion-item").forEach(function (item) {
    var trigger = item.querySelector(".accordion-trigger");
    var icon = item.querySelector(".accordion-icon");
    if (!trigger) return;
    trigger.addEventListener("click", function () {
      var open = item.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
      if (icon) icon.textContent = open ? "−" : "+";
    });
  });

  // Demo Inquiry Form (Client-side validation + WhatsApp handoff)
  var inquiryForm = document.getElementById("inquiryForm");
  if (inquiryForm) {
    inquiryForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var dict = window.TELAGA_TRANSLATIONS[currentLang] || window.TELAGA_TRANSLATIONS.id;
      var feedback = document.getElementById("formFeedback");
      var name = (document.getElementById("inqName").value || "").trim();
      var email = (document.getElementById("inqEmail").value || "").trim();
      var phone = (document.getElementById("inqPhone").value || "").trim();
      var unit = document.getElementById("inqUnit").value;
      var checkin = document.getElementById("inqCheckin").value;
      var guests = document.getElementById("inqGuests").value;
      var msg = (document.getElementById("inqMsg").value || "").trim();

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !emailOk || !phone || !checkin) {
        feedback.className = "form-feedback is-visible is-error";
        feedback.textContent = dict.location.errRequired;
        return;
      }

      var summaryLines = [
        "Telaga House — Inquiry (Demo)",
        "Nama/Name: " + name,
        "Email: " + email,
        "WhatsApp: " + phone,
        "Unit: " + unit,
        "Check-in: " + checkin,
        "Tamu/Guests: " + guests
      ];
      if (msg) summaryLines.push("Catatan/Notes: " + msg);
      var waUrl = "https://wa.me/" + WA_DEMO_NUMBER + "?text=" + encodeURIComponent(summaryLines.join("\n"));

      feedback.className = "form-feedback is-visible";
      feedback.innerHTML = "";
      var p = document.createElement("p");
      p.style.margin = "0 0 8px";
      p.style.fontWeight = "700";
      p.textContent = dict.location.okPrefix;
      var detail = document.createElement("p");
      detail.style.margin = "0 0 12px";
      detail.textContent = name + " · " + unit + " · " + checkin + " (" + guests + ")";
      var link = document.createElement("a");
      link.href = waUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "btn btn-primary btn-sm";
      link.textContent = dict.location.okWaBtn;
      feedback.appendChild(p);
      feedback.appendChild(detail);
      feedback.appendChild(link);
    });
  }

  // Scroll Reveal Observer
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-revealed"); });
  }

  // Dynamic Year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // Apply saved/default language immediately
  applyLanguage(currentLang);
})();
