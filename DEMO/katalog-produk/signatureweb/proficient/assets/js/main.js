/* ==========================================================================
   MEREKALA — main.js
   Interaksi frontend: navigasi, bilingual ID/EN, filter katalog, lightbox,
   tab, slider testimoni, formulir demo, scroll reveal, back to top.
   Tanpa framework, tanpa dependensi, tanpa backend.
   ========================================================================== */
(function () {
  "use strict";

  var STORAGE_KEY = "merekala-lang";
  var DEFAULT_LANG = "id";
  var dict = (window.MEREKALA_I18N && window.MEREKALA_I18N.en) || {};
  var originals = new WeakMap();

  /* ---------- Bahasa ---------- */
  function currentLang() {
    try {
      return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : DEFAULT_LANG;
    } catch (e) {
      return DEFAULT_LANG;
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* localStorage bisa diblokir; pilihan tetap berlaku selama halaman terbuka */
    }
  }

  function remember(el) {
    if (!originals.has(el)) {
      originals.set(el, {
        text: el.textContent,
        placeholder: el.getAttribute("placeholder"),
        aria: el.getAttribute("aria-label"),
        alt: el.getAttribute("alt"),
        content: el.getAttribute("content"),
        title: el.getAttribute("title")
      });
    }
    return originals.get(el);
  }

  function applyLanguage(lang) {
    var isEn = lang === "en";
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var base = remember(el);
      var key = el.getAttribute("data-i18n");
      el.textContent = isEn && dict[key] ? dict[key] : base.text;
    });

    ["placeholder", "aria", "alt", "content", "title"].forEach(function (attr) {
      document.querySelectorAll("[data-i18n-" + attr + "]").forEach(function (el) {
        var base = remember(el);
        var key = el.getAttribute("data-i18n-" + attr);
        var value = isEn && dict[key] ? dict[key] : base[attr];
        if (value !== null && value !== undefined) {
          el.setAttribute(attr === "aria" ? "aria-label" : attr, value);
        }
      });
    });

    var titleEl = document.querySelector("title[data-i18n]");
    if (titleEl) {
      var tBase = remember(titleEl);
      document.title = isEn && dict[titleEl.getAttribute("data-i18n")]
        ? dict[titleEl.getAttribute("data-i18n")]
        : tBase.text;
    }

    document.querySelectorAll("[data-wa-message]").forEach(function (link) {
      var base = remember(link);
      var key = link.getAttribute("data-wa-message");
      var message = isEn && dict[key] ? dict[key] : base.title;
      var number = link.getAttribute("data-wa-number") || "";
      if (number) {
        link.setAttribute("href", "https://wa.me/" + number + "?text=" + encodeURIComponent(message || ""));
      }
    });

    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    document.querySelectorAll("[data-lang-note]").forEach(function (el) {
      el.textContent = isEn ? "English" : "Bahasa Indonesia";
    });
  }

  function initLanguage() {
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang");
        saveLang(lang);
        applyLanguage(lang);
      });
    });
    applyLanguage(currentLang());
  }

  /* ---------- Header & menu mobile ---------- */
  function initHeader() {
    var header = document.getElementById("siteHeader");
    var toggle = document.querySelector(".nav-toggle");
    var panel = document.getElementById("mobileNav");

    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-stuck", window.scrollY > 12);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    if (!toggle || !panel) return;

    var close = function () {
      toggle.classList.remove("is-open");
      panel.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-locked");
    };

    toggle.addEventListener("click", function () {
      var open = !panel.classList.contains("is-open");
      toggle.classList.toggle("is-open", open);
      panel.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("is-locked", open);
    });

    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", close);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1080) close();
    });
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-in");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Filter katalog ---------- */
  function initCatalogFilter() {
    var group = document.querySelector("[data-filter-group]");
    var catalog = document.querySelector("[data-catalog]");
    if (!group || !catalog) return;

    var cards = Array.prototype.slice.call(catalog.querySelectorAll("[data-category]"));
    var countEl = catalog.parentElement.querySelector("[data-count]");
    var totalEl = catalog.parentElement.querySelector("[data-total]");
    var empty = catalog.parentElement.querySelector("[data-empty]");

    if (totalEl) totalEl.textContent = String(cards.length);

    var apply = function (filter) {
      var shown = 0;
      cards.forEach(function (card) {
        var match = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("is-filtered-out", !match);
        if (match) shown += 1;
      });
      if (countEl) countEl.textContent = String(shown);
      if (empty) empty.classList.toggle("is-visible", shown === 0);
    };

    group.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        group.querySelectorAll("[data-filter]").forEach(function (other) {
          other.classList.remove("is-active");
          other.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
        apply(btn.getAttribute("data-filter"));
      });
    });

    apply("all");

    var param = "";
    try {
      param = new URLSearchParams(window.location.search).get("kategori") || "";
    } catch (e) {
      param = "";
    }
    if (param) {
      var match = group.querySelector('[data-filter="' + param + '"]');
      if (match) match.click();
    }
  }

  /* ---------- Lightbox ---------- */
  function initLightbox() {
    var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
    var box = document.getElementById("lightbox");
    if (!triggers.length || !box) return;

    var img = box.querySelector("[data-lightbox-image]");
    var caption = box.querySelector("[data-lightbox-caption]");
    var index = 0;

    var render = function () {
      var trigger = triggers[index];
      var full = trigger.getAttribute("data-full") || trigger.getAttribute("href");
      var isEn = currentLang() === "en";
      var altKey = trigger.getAttribute("data-alt-key");
      var capKey = trigger.getAttribute("data-caption-key");
      img.setAttribute("src", full);
      img.setAttribute("alt", (isEn && altKey && dict[altKey]) || trigger.getAttribute("data-alt") || "");
      caption.textContent = (isEn && capKey && dict[capKey]) || trigger.getAttribute("data-caption") || "";
    };

    var open = function (i) {
      index = i;
      render();
      box.classList.add("is-open");
      box.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-locked");
      var closeBtn = box.querySelector(".lightbox__close");
      if (closeBtn) closeBtn.focus();
    };

    var close = function () {
      box.classList.remove("is-open");
      box.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-locked");
    };

    var step = function (dir) {
      index = (index + dir + triggers.length) % triggers.length;
      render();
    };

    triggers.forEach(function (trigger, i) {
      trigger.addEventListener("click", function (e) {
        e.preventDefault();
        open(i);
      });
    });

    box.querySelectorAll("[data-lightbox-close]").forEach(function (btn) {
      btn.addEventListener("click", close);
    });
    box.addEventListener("click", function (e) {
      if (e.target === box) close();
    });
    var prev = box.querySelector("[data-lightbox-prev]");
    var next = box.querySelector("[data-lightbox-next]");
    if (prev) prev.addEventListener("click", function () { step(-1); });
    if (next) next.addEventListener("click", function () { step(1); });

    document.addEventListener("keydown", function (e) {
      if (!box.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  /* ---------- Tabs ---------- */
  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach(function (group) {
      var buttons = Array.prototype.slice.call(group.querySelectorAll("[data-tab]"));
      var panels = Array.prototype.slice.call(group.querySelectorAll("[data-panel]"));

      var select = function (name) {
        buttons.forEach(function (btn) {
          var active = btn.getAttribute("data-tab") === name;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", active ? "true" : "false");
          btn.setAttribute("tabindex", active ? "0" : "-1");
        });
        panels.forEach(function (panel) {
          panel.classList.toggle("is-active", panel.getAttribute("data-panel") === name);
        });
      };

      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          select(btn.getAttribute("data-tab"));
        });
        btn.addEventListener("keydown", function (e) {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault();
          var i = buttons.indexOf(btn);
          var next = e.key === "ArrowRight" ? (i + 1) % buttons.length : (i - 1 + buttons.length) % buttons.length;
          buttons[next].focus();
          select(buttons[next].getAttribute("data-tab"));
        });
      });

      if (buttons.length) select(buttons[0].getAttribute("data-tab"));
    });
  }

  /* ---------- Slider testimoni ---------- */
  function initSliders() {
    document.querySelectorAll("[data-slider]").forEach(function (slider) {
      var track = slider.querySelector("[data-slider-track]");
      var slides = Array.prototype.slice.call(slider.querySelectorAll(".slide"));
      var dotsWrap = slider.querySelector("[data-slider-dots]");
      var index = 0;

      if (!track || slides.length === 0) return;

      var dots = slides.map(function (_, i) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "dot" + (i === 0 ? " is-active" : "");
        dot.setAttribute("aria-label", "Testimoni " + (i + 1));
        dot.addEventListener("click", function () {
          go(i);
        });
        if (dotsWrap) dotsWrap.appendChild(dot);
        return dot;
      });

      function go(next) {
        index = (next + slides.length) % slides.length;
        track.style.transform = "translateX(-" + index * 100 + "%)";
        dots.forEach(function (dot, i) {
          dot.classList.toggle("is-active", i === index);
        });
      }

      var prev = slider.querySelector("[data-slider-prev]");
      var next = slider.querySelector("[data-slider-next]");
      if (prev) prev.addEventListener("click", function () { go(index - 1); });
      if (next) next.addEventListener("click", function () { go(index + 1); });
    });
  }

  /* ---------- Galeri detail produk ---------- */
  function initDetailGallery() {
    var main = document.querySelector("[data-detail-main]");
    var thumbs = Array.prototype.slice.call(document.querySelectorAll("[data-detail-thumb]"));
    if (!main || !thumbs.length) return;

    thumbs.forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        thumbs.forEach(function (t) {
          t.classList.remove("is-active");
        });
        thumb.classList.add("is-active");
        main.setAttribute("src", thumb.getAttribute("data-src"));
        main.setAttribute("alt", thumb.getAttribute("data-alt") || "");
      });
    });
  }

  /* ---------- Pilihan varian ---------- */
  function initVariants() {
    document.querySelectorAll("[data-variants]").forEach(function (group) {
      group.querySelectorAll(".variant").forEach(function (btn) {
        btn.addEventListener("click", function () {
          group.querySelectorAll(".variant").forEach(function (other) {
            other.classList.remove("is-active");
            other.setAttribute("aria-pressed", "false");
          });
          btn.classList.add("is-active");
          btn.setAttribute("aria-pressed", "true");
          var target = document.querySelector("[data-variant-label]");
          if (target) target.textContent = btn.getAttribute("data-label") || btn.textContent;
        });
      });
    });
  }

  /* ---------- Formulir demo ---------- */
  function initForm() {
    var form = document.querySelector("[data-demo-form]");
    if (!form) return;

    var status = form.querySelector("[data-form-status]");
    var summary = form.querySelector("[data-form-summary]");

    var setError = function (field, hasError) {
      var wrap = field.closest(".field");
      if (wrap) wrap.classList.toggle("has-error", hasError);
      field.setAttribute("aria-invalid", hasError ? "true" : "false");
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      var data = {};

      Array.prototype.slice.call(form.querySelectorAll("[data-required]")).forEach(function (field) {
        var value = (field.value || "").trim();
        var ok = value.length > 0;
        if (ok && field.getAttribute("data-minlength")) {
          ok = value.length >= parseInt(field.getAttribute("data-minlength"), 10);
        }
        setError(field, !ok);
        if (!ok) valid = false;
        data[field.getAttribute("name")] = value;
      });

      var email = form.querySelector('input[type="email"]');
      if (email && email.value.trim() && email.validity && !email.validity.valid) {
        setError(email, true);
        valid = false;
      }

      if (!valid) {
        var firstError = form.querySelector(".field.has-error input, .field.has-error textarea, .field.has-error select");
        if (firstError) firstError.focus();
        return;
      }

      if (summary) {
        summary.innerHTML = "";
        [
          ["nama", data.nama],
          ["kontak", data.kontak],
          ["produk", data.produk],
          ["pesan", data.pesan]
        ].forEach(function (pair) {
          if (!pair[1]) return;
          var row = document.createElement("div");
          var dt = document.createElement("dt");
          var dd = document.createElement("dd");
          dt.textContent = pair[0];
          dd.textContent = pair[1];
          row.appendChild(dt);
          row.appendChild(dd);
          summary.appendChild(row);
        });
      }

      if (status) {
        status.classList.add("is-visible");
        status.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      form.reset();
    });
  }

  /* ---------- Back to top ---------- */
  function initBackToTop() {
    var btn = document.querySelector(".to-top");
    if (!btn) return;

    var onScroll = function () {
      btn.classList.toggle("is-visible", window.scrollY > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Tahun footer ---------- */
  function initYear() {
    var year = String(new Date().getFullYear());
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = year;
    });
  }

  /* ---------- Jalankan ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initLanguage();
    initHeader();
    initReveal();
    initCatalogFilter();
    initLightbox();
    initTabs();
    initSliders();
    initDetailGallery();
    initVariants();
    initForm();
    initBackToTop();
    initYear();
  });
})();
