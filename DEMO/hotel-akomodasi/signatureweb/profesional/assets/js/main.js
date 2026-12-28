/* ==========================================================================
   OMAH SVARNA (D099) — Main Interactive Controller
   Bilingual ID/EN · Mobile Rail Drawer · Filters · Tabs · Lightbox · Slider
   Accordion · Voucher Copy · Stay Estimator · Demo Inquiry Form
   ========================================================================== */

(function () {
  "use strict";

  var LANG_KEY = "omah_svarna_lang";
  var DEFAULT_LANG = "id";
  var WA_NUMBER = "6281200000990"; // Demo placeholder — replace before launch

  var ROOM_RATES = {
    twin: { id: "Deluxe Twin", en: "Deluxe Twin", rate: 980000 },
    suite: { id: "Svarna King Suite", en: "Svarna King Suite", rate: 1480000 },
    exec: { id: "Executive Corner", en: "Executive Corner", rate: 1920000 }
  };

  function getLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === "id" || saved === "en") return saved;
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function setLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {}
    applyLanguage(lang);
  }

  function tUi(key, lang) {
    var dict = window.OS_TRANSLATIONS && window.OS_TRANSLATIONS.ui;
    return (dict && dict[lang] && dict[lang][key]) || "";
  }

  function showToast(msg) {
    var el = document.getElementById("osToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(function () {
      el.classList.remove("show");
    }, 2600);
  }

  function updateWhatsApp(lang) {
    var links = document.querySelectorAll("[data-wa-link]");
    if (!links.length) return;
    var greeting = tUi("wa_greeting", lang) || "Halo Omah Svarna (Demo):";
    var pageTitle = document.title;
    var msg = encodeURIComponent(greeting + " " + pageTitle);
    links.forEach(function (a) {
      a.setAttribute("href", "https://wa.me/" + WA_NUMBER + "?text=" + msg);
    });
  }

  function applyLanguage(lang) {
    var T = window.OS_TRANSLATIONS;
    if (!T) return;

    document.documentElement.lang = lang;

    // Meta title & description per page
    var pageId = document.body.getAttribute("data-page-id");
    if (pageId && T.meta[lang] && T.meta[lang][pageId]) {
      var m = T.meta[lang][pageId];
      document.title = m.title;
      var descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) descMeta.setAttribute("content", m.desc);
    }

    // UI elements
    document.querySelectorAll("[data-ui]").forEach(function (el) {
      var key = el.getAttribute("data-ui");
      var val = tUi(key, lang);
      if (val) el.textContent = val;
    });

    // Content i18n
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var val = T.i18n[lang] && T.i18n[lang][key];
      if (val) el.textContent = val;
    });

    // Optional inline bilingual nodes
    document.querySelectorAll("[data-id][data-en]").forEach(function (el) {
      el.textContent = el.getAttribute("data-" + lang);
    });

    // Active language button state
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      var isActive = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    // Lightbox buttons text
    var lbPrev = document.querySelector("[data-lb-prev]");
    var lbNext = document.querySelector("[data-lb-next]");
    var lbClose = document.querySelector("[data-lb-close]");
    if (lbPrev) lbPrev.textContent = tUi("lb_prev", lang);
    if (lbNext) lbNext.textContent = tUi("lb_next", lang);
    if (lbClose) lbClose.textContent = tUi("lb_close", lang);

    // Update gallery caption if lightbox open
    if (typeof window._osRefreshLightboxCaption === "function") {
      window._osRefreshLightboxCaption(lang);
    }

    updateWhatsApp(lang);
  }

  /* Language buttons */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-set-lang]");
    if (!btn) return;
    setLang(btn.getAttribute("data-set-lang"));
  });

  /* Mobile Rail Drawer */
  function setupDrawer() {
    var rail = document.getElementById("sideRail");
    var backdrop = document.getElementById("railBackdrop");
    var openBtn = document.getElementById("menuTrigger");
    var closeBtn = document.getElementById("railClose");
    if (!rail) return;

    function open() {
      rail.classList.add("open");
      if (backdrop) backdrop.classList.add("open");
      if (openBtn) openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }
    function close() {
      rail.classList.remove("open");
      if (backdrop) backdrop.classList.remove("open");
      if (openBtn) openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    if (openBtn) openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    if (backdrop) backdrop.addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && rail.classList.contains("open")) close();
    });
  }

  /* Generic Filter Groups (Rooms & Gallery) */
  function setupFilters() {
    document.querySelectorAll("[data-filter-group]").forEach(function (bar) {
      var groupName = bar.getAttribute("data-filter-group");
      var items = document.querySelectorAll('[data-filter-item="' + groupName + '"]');
      bar.querySelectorAll("[data-filter-val]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var val = btn.getAttribute("data-filter-val");
          bar.querySelectorAll("[data-filter-val]").forEach(function (b) {
            b.classList.remove("active");
            b.setAttribute("aria-pressed", "false");
          });
          btn.classList.add("active");
          btn.setAttribute("aria-pressed", "true");

          items.forEach(function (item) {
            var cat = item.getAttribute("data-cat") || "";
            var show = val === "all" || cat.indexOf(val) !== -1;
            item.classList.toggle("is-hidden", !show);
            item.style.display = show ? "" : "none";
          });
        });
      });
    });
  }

  /* Tabs (Room detail & Dining menu) */
  function setupTabs() {
    document.querySelectorAll("[data-tab-group]").forEach(function (bar) {
      var group = bar.getAttribute("data-tab-group");
      var panels = document.querySelectorAll('[data-tab-panel="' + group + '"]');
      bar.querySelectorAll("[data-tab-target]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var target = btn.getAttribute("data-tab-target");
          bar.querySelectorAll("[data-tab-target]").forEach(function (b) {
            b.classList.remove("active");
            b.setAttribute("aria-selected", "false");
          });
          btn.classList.add("active");
          btn.setAttribute("aria-selected", "true");
          panels.forEach(function (p) {
            p.classList.toggle("active", p.id === target);
          });
        });
      });

      var hashId = window.location.hash ? window.location.hash.slice(1) : "";
      if (hashId) {
        var matchedBtn = bar.querySelector('[data-tab-target="' + hashId + '"]');
        if (matchedBtn) matchedBtn.click();
      }
    });
  }

  /* Lightbox for Gallery (supports all 18 WebP photos) */
  function setupLightbox() {
    var lb = document.getElementById("osLightbox");
    if (!lb) return;
    var lbImg = lb.querySelector("#lbImg");
    var lbCap = lb.querySelector("#lbCap");
    var lbCount = lb.querySelector("#lbCount");
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox-item]"));
    var currentIdx = 0;

    function getVisibleItems() {
      var vis = items.filter(function (el) { return el.style.display !== "none" && !el.classList.contains("is-hidden"); });
      return vis.length ? vis : items;
    }

    function render(idx) {
      var list = getVisibleItems();
      if (!list.length) return;
      currentIdx = (idx + list.length) % list.length;
      var el = list[currentIdx];
      var src = el.getAttribute("data-src");
      var lang = getLang();
      var cap = el.getAttribute("data-cap-" + lang) || el.getAttribute("data-cap-id") || "";
      lbImg.src = src;
      lbImg.alt = cap;
      lbCap.textContent = cap;
      lbCount.textContent = (currentIdx + 1) + " / " + list.length;
    }

    window._osRefreshLightboxCaption = function (lang) {
      if (!lb.classList.contains("open")) return;
      var list = getVisibleItems();
      if (!list[currentIdx]) return;
      var el = list[currentIdx];
      lbCap.textContent = el.getAttribute("data-cap-" + lang) || el.getAttribute("data-cap-id") || "";
    };

    items.forEach(function (el) {
      el.addEventListener("click", function () {
        var list = getVisibleItems();
        var pos = list.indexOf(el);
        render(pos >= 0 ? pos : 0);
        lb.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });

    function close() {
      lb.classList.remove("open");
      document.body.style.overflow = "";
    }

    lb.querySelector("[data-lb-prev]").addEventListener("click", function () { render(currentIdx - 1); });
    lb.querySelector("[data-lb-next]").addEventListener("click", function () { render(currentIdx + 1); });
    lb.querySelector("[data-lb-close]").addEventListener("click", close);
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") render(currentIdx - 1);
      if (e.key === "ArrowRight") render(currentIdx + 1);
    });
  }

  /* FAQ Accordion */
  function setupFaq() {
    document.querySelectorAll(".faq-trigger").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var item = btn.closest(".faq-item");
        var icon = btn.querySelector(".faq-icon");
        var isOpen = item.classList.toggle("open");
        btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        if (icon) icon.textContent = isOpen ? "−" : "+";
      });
    });
  }

  /* Testimonial Slider */
  function setupSlider() {
    var shell = document.querySelector("[data-review-slider]");
    if (!shell) return;
    var slides = shell.querySelectorAll(".review-slide");
    var dots = shell.querySelectorAll(".slider-dot");
    var idx = 0;

    function go(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle("active", i === idx); });
      dots.forEach(function (d, i) {
        d.classList.toggle("active", i === idx);
        d.setAttribute("aria-pressed", i === idx ? "true" : "false");
      });
    }

    var prev = shell.querySelector("[data-slide-prev]");
    var next = shell.querySelector("[data-slide-next]");
    if (prev) prev.addEventListener("click", function () { go(idx - 1); });
    if (next) next.addEventListener("click", function () { go(idx + 1); });
    dots.forEach(function (d, i) { d.addEventListener("click", function () { go(i); }); });
    go(0);
  }

  /* Voucher Copy */
  function setupCopyVoucher() {
    document.querySelectorAll("[data-copy-code]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var code = btn.getAttribute("data-copy-code");
        var lang = getLang();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(function () {
            showToast(tUi("copied_msg", lang) + ": " + code);
          }).catch(function () {
            showToast(code);
          });
        } else {
          showToast(tUi("copied_msg", lang) + ": " + code);
        }
      });
    });
  }

  /* Quick Stay Estimator (Home) */
  function setupEstimator() {
    var form = document.getElementById("quickEstimateForm");
    if (!form) return;
    var out = document.getElementById("estimateResult");
    var outText = document.getElementById("estimateText");

    var today = new Date();
    var tomorrow = new Date(today.getTime() + 86400000);
    var dayAfter = new Date(today.getTime() + 86400000 * 3);
    var fmt = function (d) { return d.toISOString().slice(0, 10); };
    if (!form.checkin.value) form.checkin.value = fmt(tomorrow);
    if (!form.checkout.value) form.checkout.value = fmt(dayAfter);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var lang = getLang();
      var d1 = new Date(form.checkin.value);
      var d2 = new Date(form.checkout.value);
      var nights = Math.round((d2 - d1) / 86400000);
      if (isNaN(nights) || nights < 1) {
        outText.textContent = tUi("est_empty", lang);
        out.classList.add("visible");
        return;
      }
      var roomKey = form.roomType.value;
      var info = ROOM_RATES[roomKey] || ROOM_RATES.suite;
      var total = info.rate * nights;
      var formatted = "Rp " + total.toLocaleString("id-ID");
      if (lang === "en") {
        outText.textContent = info.en + " · " + nights + " night(s) · Sample est.: " + formatted + " (demo, excl. taxes)";
      } else {
        outText.textContent = info.id + " · " + nights + " malam · Estimasi contoh: " + formatted + " (demo, belum pajak)";
      }
      out.classList.add("visible");
    });
  }

  /* Demo Reservation Inquiry Form */
  function setupDemoForm() {
    var form = document.getElementById("reservationDemoForm");
    if (!form) return;
    var status = document.getElementById("formStatus");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var lang = getLang();
      var name = form.guestName.value.trim();
      var contact = form.guestContact.value.trim();
      var dIn = form.checkIn.value;
      var dOut = form.checkOut.value;
      var room = form.roomType.value;

      if (!name || !contact || !dIn || !dOut || !room) {
        status.className = "form-status error";
        status.textContent = tUi("form_err_req", lang);
        return;
      }

      var nights = Math.round((new Date(dOut) - new Date(dIn)) / 86400000);
      if (isNaN(nights) || nights < 1) {
        status.className = "form-status error";
        status.textContent = tUi("form_err_dates", lang);
        return;
      }

      var label = (ROOM_RATES[room] && ROOM_RATES[room][lang]) || room;
      try {
        localStorage.setItem("omah_svarna_last_inquiry", JSON.stringify({
          name: name, contact: contact, dIn: dIn, dOut: dOut, nights: nights, room: label, ts: new Date().toISOString()
        }));
      } catch (err) {}

      status.className = "form-status success";
      status.textContent = tUi("form_ok_prefix", lang) + " " + name + " (" + label + ", " + nights + " malam: " + dIn + " → " + dOut + "). " + tUi("form_ok_suffix", lang);
      showToast(lang === "en" ? "Demo inquiry validated locally" : "Permintaan demo berhasil dicatat");
      form.reset();
    });
  }

  /* Back to Top */
  function setupBackToTop() {
    var btn = document.getElementById("topBtn");
    if (!btn) return;
    window.addEventListener("scroll", function () {
      btn.classList.toggle("visible", window.scrollY > 360);
    }, { passive: true });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Scroll Reveal */
  function setupReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* Init */
  document.addEventListener("DOMContentLoaded", function () {
    setupDrawer();
    setupFilters();
    setupTabs();
    setupLightbox();
    setupFaq();
    setupSlider();
    setupCopyVoucher();
    setupEstimator();
    setupDemoForm();
    setupBackToTop();
    setupReveal();
    applyLanguage(getLang());
  });
})();
