/* ==========================================================================
   Cakrawala.id — interactions
   language · header · menu · reveal · parallax · tabs · gallery · slider
   faq · forms · booking bar
   ========================================================================== */
(function () {
  "use strict";

  var WA = "6281290005050";
  var LANG_KEY = "cakrawala-lang";

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ------------------------------------------------------------------ language */
  function applyLang(lang) {
    var l = lang === "en" ? "en" : "id";
    var html = document.documentElement;
    html.setAttribute("data-lang", l);
    html.setAttribute("lang", l);

    var body = document.body;
    var title = body.getAttribute("data-title-" + l);
    var desc = body.getAttribute("data-desc-" + l);
    if (title) document.title = title;
    if (desc) {
      var m = document.querySelector('meta[name="description"]');
      if (m) m.setAttribute("content", desc);
      var ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute("content", desc);
    }
    if (title) {
      var ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute("content", title);
    }
    var ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute("content", l === "en" ? "en_US" : "id_ID");

    $$("[data-ph-id]").forEach(function (el) {
      var v = el.getAttribute("data-ph-" + l);
      if (v) el.setAttribute("placeholder", v);
    });
    $$("[data-lb-id]").forEach(function (el) {
      var v = el.getAttribute("data-lb-" + l);
      if (v) el.setAttribute("aria-label", v);
    });
    $$("option[data-id]").forEach(function (el) {
      var v = el.getAttribute("data-" + l);
      if (v) el.textContent = v;
    });
    $$(".lang-btn").forEach(function (b) {
      var on = b.getAttribute("data-lang-btn") === l;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });

    try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: l } }));
  }

  function initLang() {
    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}
    applyLang(saved === "en" ? "en" : "id");
    $$(".lang-btn").forEach(function (b) {
      b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang-btn")); });
    });
  }

  /* -------------------------------------------------------------------- header */
  function initHeader() {
    var hdr = $("#siteHeader");
    var top = $("#backTop");
    if (!hdr) return;
    function onScroll() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      hdr.classList.toggle("is-stuck", y > 24);
      if (top) top.classList.toggle("is-visible", y > 520);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* --------------------------------------------------------------- mobile menu */
  function initMenu() {
    var burger = $("#burger");
    var menu = $("#mobileMenu");
    if (!burger || !menu) return;

    function close() {
      burger.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
      document.body.style.overflow = "";
    }
    function open() {
      burger.classList.add("is-open");
      burger.setAttribute("aria-expanded", "true");
      menu.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }
    burger.addEventListener("click", function () {
      if (menu.classList.contains("is-open")) close();
      else open();
    });
    $$(".mmenu-link, .mmenu-foot a", menu).forEach(function (a) {
      a.addEventListener("click", close);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  /* ------------------------------------------------------------------ anchors */
  function initAnchors() {
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href");
        if (!id || id === "#") return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        var hdr = document.getElementById("siteHeader");
        var offset = (hdr ? hdr.offsetHeight : 70) + 10;
        var y = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: y, behavior: "smooth" });
        history.replaceState(null, "", id);
      });
    });
  }

  /* ------------------------------------------------------------------- reveal */
  function initReveal() {
    var items = $$("[data-reveal]");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -60px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------- parallax */
  function initParallax() {
    var layers = $$("[data-speed]");
    if (!layers.length) return;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    var ticking = false;
    function update() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (y < window.innerHeight * 1.6) {
        layers.forEach(function (el) {
          var speed = parseFloat(el.getAttribute("data-speed")) || 0;
          el.style.transform = "translate3d(0," + (y * speed).toFixed(2) + "px,0)";
        });
      }
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* --------------------------------------------------------------------- tabs */
  function initTabs() {
    $$(".tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var group = btn.closest(".tabs");
        if (!group) return;
        $$(".tab-btn", group).forEach(function (b) {
          b.setAttribute("aria-selected", "false");
          b.setAttribute("tabindex", "-1");
        });
        btn.setAttribute("aria-selected", "true");
        btn.setAttribute("tabindex", "0");
        $$(".tab-panel", group).forEach(function (p) {
          p.classList.toggle("is-active", p.id === btn.getAttribute("aria-controls"));
        });
      });
    });
  }

  /* ------------------------------------------------------------------ gallery */
  function initGallery() {
    var gallery = $("#gallery");
    var lb = $("#lightbox");
    if (!gallery) return;

    /* filter */
    $$(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-filter");
        $$(".filter-btn").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
        $$(".g-item", gallery).forEach(function (item) {
          var show = f === "all" || item.getAttribute("data-group") === f;
          item.classList.toggle("is-hidden", !show);
        });
      });
    });

    if (!lb) return;
    var lbImg = $(".lb-img", lb);
    var lbCap = $(".lb-cap", lb);
    var current = -1;

    function visible() {
      return $$(".g-item", gallery).filter(function (i) { return !i.classList.contains("is-hidden"); });
    }
    function paint(index) {
      var list = visible();
      if (!list.length) return;
      current = (index + list.length) % list.length;
      var item = list[current];
      var img = item.querySelector("img");
      lbImg.setAttribute("src", item.getAttribute("data-full"));
      lbImg.setAttribute("alt", img ? img.getAttribute("alt") : "");
      var lang = document.documentElement.getAttribute("data-lang");
      var capEl = item.querySelector(".g-cap");
      var cap = capEl ? capEl.getAttribute("data-cap-" + lang) || capEl.textContent.trim() : "";
      lbCap.textContent = cap;
    }
    function openAt(item) {
      var list = visible();
      paint(list.indexOf(item));
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    function close() {
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    $$(".g-item", gallery).forEach(function (item) {
      item.addEventListener("click", function () { openAt(item); });
      item.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openAt(item);
        }
      });
    });

    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", function () { paint(current - 1); });
    $(".lb-next", lb).addEventListener("click", function () { paint(current + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") paint(current - 1);
      if (e.key === "ArrowRight") paint(current + 1);
    });

    /* keep captions in sync when the language changes while open */
    document.addEventListener("langchange", function () {
      if (lb.classList.contains("is-open") && current > -1) paint(current);
    });
  }

  /* ------------------------------------------------------------------ slider */
  function initSlider() {
    var track = $("#slideTrack");
    if (!track) return;
    var slides = $$(".slide", track);
    var dotsWrap = $("#sliderDots");
    var i = 0;
    var timer = null;

    slides.forEach(function (s, n) {
      var d = document.createElement("button");
      d.type = "button";
      d.className = "dot" + (n === 0 ? " is-active" : "");
      d.setAttribute("aria-label", "Testimoni " + (n + 1));
      d.addEventListener("click", function () { go(n); restart(); });
      if (dotsWrap) dotsWrap.appendChild(d);
    });

    function go(n) {
      i = (n + slides.length) % slides.length;
      track.style.transform = "translateX(" + -i * 100 + "%)";
      $$(".dot", dotsWrap).forEach(function (d, k) { d.classList.toggle("is-active", k === i); });
    }
    function restart() {
      if (timer) clearInterval(timer);
      timer = setInterval(function () { go(i + 1); }, 6500);
    }

    var prev = $("#slidePrev");
    var next = $("#slideNext");
    if (prev) prev.addEventListener("click", function () { go(i - 1); restart(); });
    if (next) next.addEventListener("click", function () { go(i + 1); restart(); });

    var box = track.closest(".slider");
    if (box) {
      box.addEventListener("mouseenter", function () { if (timer) clearInterval(timer); });
      box.addEventListener("mouseleave", restart);
    }
    restart();
  }

  /* --------------------------------------------------------------------- faq */
  function initFaq() {
    $$(".faq-item").forEach(function (item) {
      var btn = $(".faq-q", item);
      var panel = $(".faq-a", item);
      if (!btn || !panel) return;
      btn.addEventListener("click", function () {
        var isOpen = item.classList.contains("is-open");
        $$(".faq-item").forEach(function (other) {
          other.classList.remove("is-open");
          var q = $(".faq-q", other);
          var a = $(".faq-a", other);
          if (q) q.setAttribute("aria-expanded", "false");
          if (a) a.style.maxHeight = "0px";
        });
        if (!isOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = panel.scrollHeight + 40 + "px";
        }
      });
    });
    window.addEventListener("resize", function () {
      $$(".faq-item.is-open .faq-a").forEach(function (a) {
        a.style.maxHeight = a.scrollHeight + 40 + "px";
      });
    });
  }

  /* ------------------------------------------------------------- booking bar */
  function initBooking() {
    var bar = $("#booking");
    if (!bar) return;
    var toggle = $(".booking-toggle", bar);
    var form = $("#bookingForm");

    function show() {
      var y = window.pageYOffset || document.documentElement.scrollTop;
      bar.classList.toggle("is-visible", y > 180);
    }
    show();
    window.addEventListener("scroll", show, { passive: true });

    if (toggle) {
      toggle.addEventListener("click", function () {
        bar.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", bar.classList.contains("is-open") ? "true" : "false");
      });
    }

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var dest = $("#bkDest");
        var date = $("#bkDate");
        var pax = $("#bkPax");
        var lang = document.documentElement.getAttribute("data-lang");
        var destText = dest && dest.selectedIndex > -1 ? dest.options[dest.selectedIndex].textContent.trim() : "";
        var msg = lang === "en"
          ? "Hello Cakrawala.id, I would like to check availability.\nDestination: " + destText + "\nDate: " + (date && date.value ? date.value : "-") + "\nParticipants: " + (pax && pax.value ? pax.value : "1") + " pax"
          : "Halo Cakrawala.id, saya ingin cek ketersediaan.\nDestinasi: " + destText + "\nTanggal: " + (date && date.value ? date.value : "-") + "\nJumlah peserta: " + (pax && pax.value ? pax.value : "1") + " orang";
        window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      });
    }
  }

  /* -------------------------------------------------------------------- form */
  function initContactForm() {
    var form = $("#contactForm");
    if (!form) return;

    var emailRe = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
    var phoneRe = /^[0-9+\s()-]{8,20}$/;

    function fieldOf(input) { return input.closest(".field"); }
    function fail(input, msg) {
      var f = fieldOf(input);
      if (!f) return;
      f.classList.add("has-error");
      var err = f.querySelector(".field-error");
      if (err && msg) err.textContent = msg;
      input.setAttribute("aria-invalid", "true");
    }
    function clear(input) {
      var f = fieldOf(input);
      if (!f) return;
      f.classList.remove("has-error");
      input.removeAttribute("aria-invalid");
    }

    $$("input, textarea, select", form).forEach(function (input) {
      input.addEventListener("input", function () { clear(input); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var lang = document.documentElement.getAttribute("data-lang");
      var name = $("#cfName");
      var phone = $("#cfPhone");
      var email = $("#cfEmail");
      var date = $("#cfDate");
      var pax = $("#cfPax");
      var topic = $("#cfTopic");
      var msg = $("#cfMessage");
      var ok = true;

      if (!name.value.trim()) {
        fail(name, lang === "en" ? "Please enter your name." : "Mohon isi nama Anda.");
        ok = false;
      }
      if (!phoneRe.test(phone.value.trim())) {
        fail(phone, lang === "en" ? "Enter a valid WhatsApp number." : "Masukkan nomor WhatsApp yang valid.");
        ok = false;
      }
      if (email.value.trim() && !emailRe.test(email.value.trim())) {
        fail(email, lang === "en" ? "Enter a valid email address." : "Masukkan email yang valid.");
        ok = false;
      }
      if (!date.value) {
        fail(date, lang === "en" ? "Choose a departure date." : "Pilih tanggal keberangkatan.");
        ok = false;
      }
      if (!msg.value.trim()) {
        fail(msg, lang === "en" ? "Tell us what you need." : "Ceritakan kebutuhan Anda.");
        ok = false;
      }
      if (!ok) {
        var first = form.querySelector(".has-error input, .has-error textarea, .has-error select");
        if (first) first.focus();
        return;
      }

      var topicText = topic && topic.selectedIndex > -1 ? topic.options[topic.selectedIndex].textContent.trim() : "";
      var text = lang === "en"
        ? "Hello Cakrawala.id, I would like to plan a trip.\nName: " + name.value.trim() + "\nWhatsApp: " + phone.value.trim() + (email.value.trim() ? "\nEmail: " + email.value.trim() : "") + "\nDeparture date: " + date.value + "\nParticipants: " + (pax.value || "1") + "\nTrip type: " + topicText + "\nNotes: " + msg.value.trim()
        : "Halo Cakrawala.id, saya ingin merencanakan trip.\nNama: " + name.value.trim() + "\nWhatsApp: " + phone.value.trim() + (email.value.trim() ? "\nEmail: " + email.value.trim() : "") + "\nTanggal berangkat: " + date.value + "\nJumlah peserta: " + (pax.value || "1") + "\nJenis trip: " + topicText + "\nCatatan: " + msg.value.trim();

      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      var note = $("#formOk");
      if (note) note.classList.add("is-shown");
    });
  }

  /* ------------------------------------------------------------------- misc */
  function initMisc() {
    var top = $("#backTop");
    if (top) top.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

    /* active nav link on scroll */
    var links = $$(".nav-link[href^='#']");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove("is-active"); });
        var link = map[en.target.id];
        if (link) link.classList.add("is-active");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) io.observe(sec);
    });
  }

  /* -------------------------------------------------------------- page veil */
  function initVeil() {
    var html = document.documentElement;
    html.classList.add("veil-in");
    window.setTimeout(function () {
      html.classList.add("veil-out");
      window.setTimeout(function () { html.classList.remove("veil-in", "veil-out"); }, 600);
    }, 60);
  }

  function boot() {
    initLang();
    initVeil();
    initHeader();
    initMenu();
    initAnchors();
    initReveal();
    initParallax();
    initTabs();
    initGallery();
    initSlider();
    initFaq();
    initBooking();
    initContactForm();
    initMisc();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
