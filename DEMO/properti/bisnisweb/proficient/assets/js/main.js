/* ==========================================================================
   LOKA PROPERTI — assets/js/main.js
   Logika situs: pengalih bahasa ID/EN, tautan WhatsApp, navigasi, animasi
   reveal, accordion FAQ, lightbox galeri, filter katalog, dan validasi
   formulir. Tanpa dependensi eksternal.
   Memerlukan assets/js/translations.js yang dimuat lebih dulu.
   ========================================================================== */

(function () {
  "use strict";

  /* Nomor WhatsApp — SATU-SATUNYA tempat nomor diatur.
     Format internasional tanpa tanda + dan tanpa spasi. */
  var WA_NUMBER = "6281234567890";

  var I18N = window.LOKA_I18N || {};
  var META = window.LOKA_META || {};
  var STORE_KEY = "loka-lang";
  var lang = "id";
  var filterState = { type: "all", loc: "all" };

  function t(key) {
    var pair = I18N[key];
    if (!pair) return null;
    return lang === "en" ? pair[1] : pair[0];
  }

  function pageFile() {
    var name = window.location.pathname.split("/").pop();
    return name && name.length ? name : "index.html";
  }

  /* ---------------- BAHASA ---------------- */
  function applyLang(next, persist) {
    lang = next === "en" ? "en" : "id";
    var idx = lang === "en" ? 1 : 0;

    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var pair = I18N[el.getAttribute("data-i18n")];
      if (pair) el.textContent = pair[idx];
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var pair = I18N[el.getAttribute("data-i18n-html")];
      if (pair) el.innerHTML = pair[idx];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var pair = I18N[el.getAttribute("data-i18n-placeholder")];
      if (pair) el.setAttribute("placeholder", pair[idx]);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var pair = I18N[el.getAttribute("data-i18n-aria")];
      if (pair) el.setAttribute("aria-label", pair[idx]);
    });

    var meta = META[pageFile()];
    if (meta && meta[lang]) {
      document.title = meta[lang].title;
      var desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute("content", meta[lang].desc);
    }

    document.querySelectorAll(".lang__btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    buildWaLinks();
    updateFilterCount();

    if (persist) {
      try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
    }
  }

  /* ---------------- WHATSAPP ---------------- */
  function buildWaLinks() {
    document.querySelectorAll("[data-wa]").forEach(function (el) {
      var text = t("wa." + el.getAttribute("data-wa")) || t("wa.general") || "";
      el.setAttribute("href", "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    });
  }

  /* ---------------- HEADER & MENU SELULER ---------------- */
  function initHeader() {
    var header = document.getElementById("siteHeader");
    var burger = document.getElementById("burger");
    var nav = document.getElementById("mobileNav");
    var close = document.getElementById("navClose");
    var toTop = document.getElementById("toTop");

    if (header) {
      var onScroll = function () {
        if (window.scrollY > 12) header.classList.add("is-stuck");
        else header.classList.remove("is-stuck");
        if (toTop) {
          if (window.scrollY > 520) toTop.classList.add("is-visible");
          else toTop.classList.remove("is-visible");
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    function openNav() {
      if (!nav || !burger) return;
      nav.classList.add("is-open");
      nav.setAttribute("aria-hidden", "false");
      burger.setAttribute("aria-expanded", "true");
      document.body.classList.add("is-locked");
    }
    function closeNav() {
      if (!nav || !burger) return;
      nav.classList.remove("is-open");
      nav.setAttribute("aria-hidden", "true");
      burger.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-locked");
    }

    if (burger) burger.addEventListener("click", openNav);
    if (close) close.addEventListener("click", closeNav);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });

    if (toTop) {
      toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ---------------- REVEAL SAAT DIGULIR ---------------- */
  function initReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;
    document.documentElement.classList.add("js-ready");

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- FAQ ACCORDION ---------------- */
  function initFaq() {
    var buttons = document.querySelectorAll(".faq__q");
    if (!buttons.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var panel = document.getElementById(btn.getAttribute("aria-controls"));
        var isOpen = btn.getAttribute("aria-expanded") === "true";

        buttons.forEach(function (other) {
          var otherPanel = document.getElementById(other.getAttribute("aria-controls"));
          other.setAttribute("aria-expanded", "false");
          if (otherPanel) otherPanel.style.maxHeight = null;
        });

        if (!isOpen) {
          btn.setAttribute("aria-expanded", "true");
          if (panel) panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });
  }

  /* ---------------- LIGHTBOX GALERI ---------------- */
  function initLightbox() {
    var box = document.getElementById("lightbox");
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-gallery]"));
    if (!box || !items.length) return;

    var img = document.getElementById("lightboxImg");
    var cap = document.getElementById("lightboxCap");
    var counter = document.getElementById("lightboxCount");
    var current = 0;
    var lastFocus = null;

    function render(i) {
      current = (i + items.length) % items.length;
      var el = items[current];
      var source = el.querySelector("img");
      var captionEl = el.querySelector(".gallery__cap");
      if (img && source) {
        img.src = source.getAttribute("src");
        img.alt = source.getAttribute("alt") || "";
      }
      if (cap) cap.textContent = captionEl ? captionEl.textContent : "";
      if (counter) counter.textContent = (current + 1) + " / " + items.length;
    }

    function open(i) {
      lastFocus = document.activeElement;
      render(i);
      box.classList.add("is-open");
      box.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-locked");
      var closeBtn = box.querySelector(".lightbox__close");
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      box.classList.remove("is-open");
      box.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-locked");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    items.forEach(function (el, i) {
      el.addEventListener("click", function () { open(i); });
    });

    box.querySelectorAll("[data-lb]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var action = btn.getAttribute("data-lb");
        if (action === "next") render(current + 1);
        else if (action === "prev") render(current - 1);
        else close();
      });
    });

    box.addEventListener("click", function (e) {
      if (e.target === box) close();
    });

    document.addEventListener("keydown", function (e) {
      if (!box.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") render(current + 1);
      if (e.key === "ArrowLeft") render(current - 1);
    });
  }

  /* ---------------- FILTER KATALOG ---------------- */
  function updateFilterCount() {
    var countEl = document.getElementById("filterCount");
    if (!countEl) return;
    var visible = document.querySelectorAll("#catalog .prop-card:not([hidden])").length;
    countEl.textContent = visible + " " + (t("kat.countLabel") || "");
    var empty = document.getElementById("filterEmpty");
    if (empty) empty.hidden = visible !== 0;
  }

  function initFilter() {
    var chips = document.querySelectorAll("[data-filter-type], [data-filter-loc]");
    if (!chips.length) return;
    var cards = document.querySelectorAll("#catalog .prop-card");

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var type = chip.getAttribute("data-filter-type");
        var loc = chip.getAttribute("data-filter-loc");

        if (type !== null) {
          filterState.type = type;
          document.querySelectorAll("[data-filter-type]").forEach(function (c) {
            c.setAttribute("aria-pressed", c === chip ? "true" : "false");
          });
        }
        if (loc !== null) {
          filterState.loc = loc;
          document.querySelectorAll("[data-filter-loc]").forEach(function (c) {
            c.setAttribute("aria-pressed", c === chip ? "true" : "false");
          });
        }

        cards.forEach(function (card) {
          var okType = filterState.type === "all" || card.getAttribute("data-type") === filterState.type;
          var okLoc = filterState.loc === "all" || card.getAttribute("data-loc") === filterState.loc;
          card.hidden = !(okType && okLoc);
        });

        updateFilterCount();
      });
    });

    updateFilterCount();
  }

  /* ---------------- FORMULIR KONTAK (DEMO) ---------------- */
  function initForm() {
    var form = document.getElementById("contactForm");
    if (!form) return;

    var status = document.getElementById("formStatus");

    function setError(field, message) {
      var holder = form.querySelector('[data-error-for="' + field + '"]');
      var input = form.elements[field];
      if (holder) holder.textContent = message || "";
      if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
      return !message;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = (form.elements.name.value || "").trim();
      var phone = (form.elements.phone.value || "").replace(/[^0-9]/g, "");
      var email = (form.elements.email.value || "").trim();
      var type = form.elements.type.value || "";
      var message = (form.elements.message.value || "").trim();

      var ok = true;
      ok = setError("name", name.length >= 2 ? "" : t("form.eName")) && ok;
      ok = setError("phone", phone.length >= 9 ? "" : t("form.ePhone")) && ok;
      ok = setError("email", !email || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? "" : t("form.eEmail")) && ok;
      ok = setError("message", message.length >= 10 ? "" : t("form.eMsg")) && ok;

      if (!ok || !status) return;

      var typeLabel = type ? (t("form.opt" + type) || type) : "-";
      status.innerHTML =
        "<strong>" + (t("form.okT") || "") + "</strong>" +
        (t("form.name") || "") + ": " + escapeHtml(name) + "<br>" +
        (t("form.phone") || "") + ": " + escapeHtml(phone) + "<br>" +
        (t("form.email") || "") + ": " + escapeHtml(email || "-") + "<br>" +
        (t("form.type") || "") + ": " + escapeHtml(typeLabel) + "<br>" +
        (t("form.msg") || "") + ": " + escapeHtml(message) + "<br><br>" +
        (t("form.okB") || "");
      status.classList.add("is-visible");
      status.setAttribute("tabindex", "-1");
      status.focus();
    });

    function escapeHtml(value) {
      return String(value).replace(/[&<>"']/g, function (ch) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
      });
    }
  }

  /* ---------------- INISIALISASI ---------------- */
  function init() {
    var saved = "id";
    try {
      var stored = localStorage.getItem(STORE_KEY);
      if (stored === "en" || stored === "id") saved = stored;
    } catch (e) {}

    document.querySelectorAll(".lang__btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(btn.getAttribute("data-lang"), true);
      });
    });

    applyLang(saved, false);
    initHeader();
    initReveal();
    initFaq();
    initLightbox();
    initFilter();
    initForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
