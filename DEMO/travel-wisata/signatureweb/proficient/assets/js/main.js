/**
 * Rona Rimba Tour — Main Interactive Script (D089)
 * Frontend-only interactions: Bilingual ID/EN engine, sticky header, mobile drawer,
 * content filters, tabs, accordions, testimonial slider, lightbox gallery,
 * private-trip demo form validation, back-to-top, scroll reveal, and image fallbacks.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "rona_rimba_lang";
  var DEFAULT_LANG = "id";
  var WA_NUMBER = "6281234567890"; // Ganti dengan nomor WhatsApp resmi (format internasional tanpa +)

  var GALLERY_ITEMS = [
    { src: "foto-01.webp", key: "gal.f01", cat: "marine" },
    { src: "foto-02.webp", key: "gal.f02", cat: "marine" },
    { src: "foto-03.webp", key: "gal.f03", cat: "marine" },
    { src: "foto-04.webp", key: "gal.f04", cat: "highland" },
    { src: "foto-05.webp", key: "gal.f05", cat: "highland" },
    { src: "foto-06.webp", key: "gal.f06", cat: "highland" },
    { src: "foto-07.webp", key: "gal.f07", cat: "marine" },
    { src: "foto-08.webp", key: "gal.f08", cat: "marine" },
    { src: "foto-09.webp", key: "gal.f09", cat: "culture" },
    { src: "foto-10.webp", key: "gal.f10", cat: "culture" },
    { src: "foto-11.webp", key: "gal.f11", cat: "culture" },
    { src: "foto-12.webp", key: "gal.f12", cat: "culture" },
    { src: "foto-13.webp", key: "gal.f13", cat: "highland" },
    { src: "foto-14.webp", key: "gal.f14", cat: "highland" }
  ];

  function getStoredLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") return saved;
    } catch (e) { /* ignore storage errors */ }
    return DEFAULT_LANG;
  }

  function setStoredLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* ignore storage errors */ }
  }

  function t(key, lang) {
    var active = lang || currentLang;
    var dict = window.RONA_TRANSLATIONS && window.RONA_TRANSLATIONS[active];
    if (dict && Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    var fallback = window.RONA_TRANSLATIONS && window.RONA_TRANSLATIONS.id;
    return (fallback && fallback[key]) || key;
  }

  var currentLang = getStoredLang();
  var lightboxIndex = 0;

  function applyTranslations(lang) {
    currentLang = lang === "en" ? "en" : "id";
    setStoredLang(currentLang);
    document.documentElement.lang = currentLang;

    var pageKey = document.body.getAttribute("data-page");
    if (pageKey) {
      var metaTitle = t("meta." + pageKey + ".title", currentLang);
      var metaDesc = t("meta." + pageKey + ".desc", currentLang);
      if (metaTitle && metaTitle !== "meta." + pageKey + ".title") {
        document.title = metaTitle;
      }
      var descEl = document.querySelector('meta[name="description"]');
      if (descEl && metaDesc && metaDesc !== "meta." + pageKey + ".desc") {
        descEl.setAttribute("content", metaDesc);
      }
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = t(key, currentLang);
      if (el.getAttribute("data-i18n-html") === "true") {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder"), currentLang));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"), currentLang));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt"), currentLang));
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      var isActive = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    // Update floating WhatsApp pre-filled message
    var waMsg = currentLang === "en"
      ? "Hello Rona Rimba Tour, I would like to inquire about tour packages and available dates."
      : "Halo Rona Rimba Tour, saya ingin berkonsultasi mengenai paket perjalanan dan jadwal yang tersedia.";
    document.querySelectorAll("[data-wa-link]").forEach(function (a) {
      a.setAttribute("href", "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(waMsg));
    });

    // Update lightbox caption if open
    var lb = document.getElementById("lightbox");
    if (lb && lb.classList.contains("is-open")) {
      updateLightboxView();
    }
  }

  /* ---------- Sticky Header & Back-to-Top ---------- */
  function initScrollUI() {
    var header = document.querySelector(".site-header");
    var topBtn = document.getElementById("backToTop");

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-scrolled", y > 24);
      if (topBtn) topBtn.classList.toggle("is-visible", y > 420);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (topBtn) {
      topBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ---------- Mobile Drawer ---------- */
  function initMobileMenu() {
    var toggle = document.getElementById("menuToggle");
    var drawer = document.getElementById("mobileDrawer");
    var backdrop = document.getElementById("mobileBackdrop");
    var closeBtn = document.getElementById("drawerClose");
    if (!toggle || !drawer || !backdrop) return;

    function openMenu() {
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      drawer.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeMenu() {
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      drawer.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    toggle.addEventListener("click", openMenu);
    backdrop.addEventListener("click", closeMenu);
    if (closeBtn) closeBtn.addEventListener("click", closeMenu);

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeMenu();
      }
    });
  }

  /* ---------- Language Switchers ---------- */
  function initLangSwitch() {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang");
        applyTranslations(lang);
      });
    });
  }

  /* ---------- Content Filter ---------- */
  function initFilters() {
    document.querySelectorAll("[data-filter-bar]").forEach(function (bar) {
      var targetId = bar.getAttribute("data-filter-target");
      var container = document.getElementById(targetId);
      if (!container) return;

      var buttons = bar.querySelectorAll("[data-filter]");
      var items = container.querySelectorAll("[data-category]");

      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var selected = btn.getAttribute("data-filter");
          buttons.forEach(function (b) {
            b.classList.toggle("is-active", b === btn);
            b.setAttribute("aria-pressed", b === btn ? "true" : "false");
          });
          items.forEach(function (item) {
            var cats = (item.getAttribute("data-category") || "").split(" ");
            var show = selected === "all" || cats.indexOf(selected) !== -1;
            item.classList.toggle("hidden-by-filter", !show);
          });
        });
      });
    });
  }

  /* ---------- Interactive Tabs ---------- */
  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach(function (wrapper) {
      var buttons = wrapper.querySelectorAll(".tab-btn");
      var panels = wrapper.querySelectorAll(".tab-panel");

      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var target = btn.getAttribute("data-tab");
          buttons.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-selected", active ? "true" : "false");
          });
          panels.forEach(function (p) {
            var match = p.getAttribute("data-tab-panel") === target || target === "all";
            p.classList.toggle("is-active", match);
          });
        });
      });
    });
  }

  /* ---------- Accordion ---------- */
  function initAccordions() {
    document.querySelectorAll("[data-accordion]").forEach(function (acc) {
      var items = acc.querySelectorAll(".accordion-item");
      items.forEach(function (item) {
        var trigger = item.querySelector(".accordion-trigger");
        if (!trigger) return;
        trigger.addEventListener("click", function () {
          var isOpen = item.classList.contains("is-open");
          items.forEach(function (other) {
            other.classList.remove("is-open");
            var tBtn = other.querySelector(".accordion-trigger");
            if (tBtn) tBtn.setAttribute("aria-expanded", "false");
          });
          if (!isOpen) {
            item.classList.add("is-open");
            trigger.setAttribute("aria-expanded", "true");
          }
        });
      });
    });
  }

  /* ---------- Testimonial Slider ---------- */
  function initTestimonialSlider() {
    var stage = document.querySelector("[data-slider]");
    if (!stage) return;
    var slides = stage.querySelectorAll(".testimonial-slide");
    var dots = stage.querySelectorAll(".slider-dot");
    var prevBtn = stage.querySelector("[data-slide-prev]");
    var nextBtn = stage.querySelector("[data-slide-next]");
    if (!slides.length) return;

    var idx = 0;

    function go(nextIdx) {
      idx = (nextIdx + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle("is-active", i === idx); });
      dots.forEach(function (d, i) {
        d.classList.toggle("is-active", i === idx);
        d.setAttribute("aria-selected", i === idx ? "true" : "false");
      });
    }

    if (prevBtn) prevBtn.addEventListener("click", function () { go(idx - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { go(idx + 1); });
    dots.forEach(function (d, i) { d.addEventListener("click", function () { go(i); }); });
  }

  /* ---------- Lightbox Gallery ---------- */
  function getBaseImgPath() {
    var path = window.location.pathname || "";
    return path.indexOf("/pages/") !== -1 ? "../assets/images/" : "assets/images/";
  }

  function updateLightboxView() {
    var lb = document.getElementById("lightbox");
    if (!lb) return;
    var item = GALLERY_ITEMS[lightboxIndex];
    var img = lb.querySelector("#lightboxImg");
    var cap = lb.querySelector("#lightboxCaption");
    var counter = lb.querySelector("#lightboxCounter");
    if (img) {
      img.src = getBaseImgPath() + item.src;
      img.alt = t(item.key, currentLang);
    }
    if (cap) cap.textContent = t(item.key, currentLang);
    if (counter) counter.textContent = (lightboxIndex + 1) + " / " + GALLERY_ITEMS.length;
  }

  function initLightbox() {
    var lb = document.getElementById("lightbox");
    if (!lb) return;

    var closeBtn = lb.querySelector("#lightboxClose");
    var prevBtn = lb.querySelector("#lightboxPrev");
    var nextBtn = lb.querySelector("#lightboxNext");

    function openLb(index) {
      lightboxIndex = Math.max(0, Math.min(index, GALLERY_ITEMS.length - 1));
      updateLightboxView();
      lb.classList.add("is-open");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeLb() {
      lb.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    document.querySelectorAll("[data-lightbox-index]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-lightbox-index"), 10);
        if (!isNaN(idx)) openLb(idx);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLb);
    if (prevBtn) prevBtn.addEventListener("click", function () {
      lightboxIndex = (lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
      updateLightboxView();
    });
    if (nextBtn) nextBtn.addEventListener("click", function () {
      lightboxIndex = (lightboxIndex + 1) % GALLERY_ITEMS.length;
      updateLightboxView();
    });

    lb.addEventListener("click", function (e) {
      if (e.target === lb) closeLb();
    });

    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") {
        lightboxIndex = (lightboxIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
        updateLightboxView();
      }
      if (e.key === "ArrowRight") {
        lightboxIndex = (lightboxIndex + 1) % GALLERY_ITEMS.length;
        updateLightboxView();
      }
    });
  }

  /* ---------- Private / Group Inquiry Demo Form ---------- */
  function initInquiryForm() {
    var form = document.getElementById("inquiryForm");
    var result = document.getElementById("inquiryResult");
    if (!form || !result) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (form.fullName.value || "").trim();
      var email = (form.email.value || "").trim();
      var phone = (form.phone.value || "").trim();
      var groupType = form.groupType.options[form.groupType.selectedIndex].text;
      var pax = parseInt(form.pax.value, 10);
      var date = (form.travelDate.value || "").trim();
      var dest = (form.destination.value || "").trim();
      var notes = (form.notes.value || "").trim();

      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !emailOk || !phone || isNaN(pax) || pax < 1) {
        result.className = "form-result is-error is-visible";
        result.innerHTML = "<strong>" + t("pg.err_required", currentLang) + "</strong>";
        return;
      }

      var summaryLines = currentLang === "en"
        ? [
            "Hello Rona Rimba Tour, I would like to request a custom trip quote (Demo):",
            "Name: " + name,
            "Email: " + email,
            "WhatsApp: " + phone,
            "Group Type: " + groupType,
            "Guests: " + pax,
            date ? "Dates: " + date : "",
            dest ? "Destination/Theme: " + dest : "",
            notes ? "Notes: " + notes : ""
          ].filter(Boolean)
        : [
            "Halo Rona Rimba Tour, saya ingin berkonsultasi mengenai perjalanan privat/grup (Demo):",
            "Nama: " + name,
            "Email: " + email,
            "WhatsApp: " + phone,
            "Jenis Rombongan: " + groupType,
            "Jumlah Peserta: " + pax + " orang",
            date ? "Perkiraan Tanggal: " + date : "",
            dest ? "Destinasi/Tema: " + dest : "",
            notes ? "Catatan: " + notes : ""
          ].filter(Boolean);

      var waHref = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(summaryLines.join("\n"));

      result.className = "form-result is-visible";
      result.innerHTML = "";
      var h = document.createElement("h3");
      h.style.marginBottom = "6px";
      h.textContent = t("pg.ok_title", currentLang);
      var p = document.createElement("p");
      p.style.marginBottom = "12px";
      p.textContent = t("pg.ok_body", currentLang);
      var pre = document.createElement("p");
      pre.style.fontFamily = "var(--font-mono)";
      pre.style.fontSize = "0.8rem";
      pre.style.whiteSpace = "pre-line";
      pre.textContent = summaryLines.join("\n");
      var btn = document.createElement("a");
      btn.className = "btn btn--teal";
      btn.href = waHref;
      btn.target = "_blank";
      btn.rel = "noopener noreferrer";
      btn.textContent = t("pg.ok_wa", currentLang);

      result.appendChild(h);
      result.appendChild(p);
      result.appendChild(pre);
      result.appendChild(btn);
    });
  }

  /* ---------- Scroll Reveal ---------- */
  function initScrollReveal() {
    var nodes = document.querySelectorAll("[data-reveal]");
    if (!nodes.length) return;
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("js-reveal");
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px -5px 0px" });

    nodes.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < vh + 40) {
        el.classList.add("is-revealed");
      } else {
        io.observe(el);
      }
    });

    // Safety fallback so content never stays hidden on constrained mobile iframes
    window.setTimeout(function () {
      nodes.forEach(function (el) { el.classList.add("is-revealed"); });
    }, 1500);
  }

  /* ---------- Image Fallback Safety ---------- */
  function initImageFallbacks() {
    document.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("error", function () {
        if (img.dataset.fallbackDone) return;
        img.dataset.fallbackDone = "1";
        img.parentElement && img.parentElement.classList.add("img-fallback");
        img.style.opacity = "0";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTranslations(currentLang);
    initScrollUI();
    initMobileMenu();
    initLangSwitch();
    initFilters();
    initTabs();
    initAccordions();
    initTestimonialSlider();
    initLightbox();
    initInquiryForm();
    initScrollReveal();
    initImageFallbacks();
  });
})();
