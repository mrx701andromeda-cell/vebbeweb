/**
 * Lipat Rapi — Interactive Frontend Controller
 * Handles bilingual ID/EN switching (with localStorage persistence),
 * sticky header, dropdown nav, mobile drawer, tabs, content filters,
 * gallery lightbox, testimonial slider, FAQ accordion, voucher copy,
 * pickup/estimate form demo validation, scroll reveal, and back-to-top.
 */
(function () {
  "use strict";

  var LANG_KEY = "lipat_rapi_lang";
  var currentLang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "id";

  function getDict(lang) {
    if (!window.LR_TRANSLATIONS) return {};
    return window.LR_TRANSLATIONS[lang] || window.LR_TRANSLATIONS.id || {};
  }

  function resolveKey(dict, key) {
    if (!key) return undefined;
    return dict[key];
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "id";
    localStorage.setItem(LANG_KEY, currentLang);
    document.documentElement.lang = currentLang;

    var dict = getDict(currentLang);
    var pageId = document.body.getAttribute("data-page") || "home";

    // Update page <title> and meta description if defined per page
    var titleKey = "meta." + pageId + ".title";
    var descKey = "meta." + pageId + ".desc";
    if (dict[titleKey]) {
      document.title = dict[titleKey];
    }
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict[descKey]) {
      metaDesc.setAttribute("content", dict[descKey]);
    }

    // Standard text nodes
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var val = resolveKey(dict, el.getAttribute("data-i18n"));
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    // HTML-safe translation strings (only trusted internal dictionary values)
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var val = resolveKey(dict, el.getAttribute("data-i18n-html"));
      if (typeof val === "string") {
        el.innerHTML = val;
      }
    });

    // Placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var val = resolveKey(dict, el.getAttribute("data-i18n-placeholder"));
      if (typeof val === "string") {
        el.setAttribute("placeholder", val);
      }
    });

    // Aria-labels
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var val = resolveKey(dict, el.getAttribute("data-i18n-aria"));
      if (typeof val === "string") {
        el.setAttribute("aria-label", val);
      }
    });

    // Image alt texts
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var val = resolveKey(dict, el.getAttribute("data-i18n-alt"));
      if (typeof val === "string") {
        el.setAttribute("alt", val);
      }
    });

    // Sync WhatsApp pre-filled message
    var waText = dict["wa.message"] || "Halo Lipat Rapi, saya ingin bertanya tentang layanan laundry.";
    document.querySelectorAll("[data-wa-link]").forEach(function (link) {
      var phone = link.getAttribute("data-wa-phone") || "6281200001070";
      link.setAttribute("href", "https://wa.me/" + phone + "?text=" + encodeURIComponent(waText));
    });

    // Active state on all ID/EN switch buttons
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      var isAct = btn.getAttribute("data-set-lang") === currentLang;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-pressed", String(isAct));
    });
  }

  function showToast(message) {
    var toast = document.getElementById("lr-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "lr-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () {
      toast.classList.remove("is-show");
    }, 2800);
  }

  function initHeaderAndNav() {
    var header = document.querySelector(".site-header");
    var backTop = document.querySelector(".back-to-top");

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle("is-scrolled", y > 18);
      if (backTop) backTop.classList.toggle("is-visible", y > 420);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backTop) {
      backTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Desktop dropdown toggle on click/keyboard
    document.querySelectorAll(".nav-item.has-dropdown").forEach(function (item) {
      var trigger = item.querySelector(".nav-trigger");
      if (!trigger) return;
      trigger.addEventListener("click", function (e) {
        e.preventDefault();
        var isOpen = item.getAttribute("data-open") === "true";
        document.querySelectorAll(".nav-item.has-dropdown").forEach(function (other) {
          other.setAttribute("data-open", "false");
          var t = other.querySelector(".nav-trigger");
          if (t) t.setAttribute("aria-expanded", "false");
        });
        item.setAttribute("data-open", String(!isOpen));
        trigger.setAttribute("aria-expanded", String(!isOpen));
      });
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".nav-item.has-dropdown")) {
        document.querySelectorAll(".nav-item.has-dropdown").forEach(function (item) {
          item.setAttribute("data-open", "false");
          var t = item.querySelector(".nav-trigger");
          if (t) t.setAttribute("aria-expanded", "false");
        });
      }
    });

    // Mobile drawer
    var drawer = document.getElementById("mobile-drawer");
    var openBtn = document.querySelector("[data-open-drawer]");
    var closeBtns = document.querySelectorAll("[data-close-drawer]");

    function setDrawer(open) {
      if (!drawer) return;
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
      if (openBtn) openBtn.setAttribute("aria-expanded", String(open));
    }

    if (openBtn) {
      openBtn.addEventListener("click", function () { setDrawer(true); });
    }
    closeBtns.forEach(function (b) {
      b.addEventListener("click", function () { setDrawer(false); });
    });

    // Mobile expandable submenus
    document.querySelectorAll("[data-mobile-group]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-mobile-group");
        var sub = document.getElementById(targetId);
        if (!sub) return;
        var expanded = sub.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(expanded));
      });
    });
  }

  function initLanguageSwitch() {
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-set-lang"));
      });
    });
    applyLanguage(currentLang);
  }

  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach(function (group) {
      var btns = group.querySelectorAll("[data-tab-target]");
      var panels = group.querySelectorAll("[data-tab-panel]");
      btns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var target = btn.getAttribute("data-tab-target");
          btns.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-selected", String(active));
          });
          panels.forEach(function (p) {
            p.classList.toggle("is-active", p.getAttribute("data-tab-panel") === target);
          });
        });
      });
    });
  }

  function initFilters() {
    document.querySelectorAll("[data-filter-group]").forEach(function (group) {
      var groupName = group.getAttribute("data-filter-group");
      var buttons = group.querySelectorAll("[data-filter]");
      var items = document.querySelectorAll('[data-filter-item="' + groupName + '"]');

      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var cat = btn.getAttribute("data-filter");
          buttons.forEach(function (b) {
            b.classList.toggle("is-active", b === btn);
            b.setAttribute("aria-pressed", String(b === btn));
          });
          items.forEach(function (item) {
            var cats = (item.getAttribute("data-category") || "").split(/\s+/);
            var show = cat === "all" || cats.indexOf(cat) !== -1;
            item.style.display = show ? "" : "none";
          });
        });
      });
    });
  }

  function initAccordion() {
    document.querySelectorAll(".acc-item").forEach(function (item) {
      var trigger = item.querySelector(".acc-trigger");
      if (!trigger) return;
      trigger.addEventListener("click", function () {
        var isOpen = item.getAttribute("data-open") === "true";
        item.setAttribute("data-open", String(!isOpen));
        trigger.setAttribute("aria-expanded", String(!isOpen));
      });
    });
  }

  function initSlider() {
    document.querySelectorAll("[data-slider]").forEach(function (slider) {
      var slides = Array.prototype.slice.call(slider.querySelectorAll(".slide-item"));
      if (slides.length === 0) return;
      var index = 0;
      var counter = slider.querySelector("[data-slider-counter]");

      function render() {
        slides.forEach(function (s, i) {
          s.classList.toggle("is-active", i === index);
        });
        if (counter) {
          counter.textContent = (index + 1) + " / " + slides.length;
        }
      }

      var prev = slider.querySelector("[data-slider-prev]");
      var next = slider.querySelector("[data-slider-next]");
      if (prev) {
        prev.addEventListener("click", function () {
          index = (index - 1 + slides.length) % slides.length;
          render();
        });
      }
      if (next) {
        next.addEventListener("click", function () {
          index = (index + 1) % slides.length;
          render();
        });
      }
      render();
    });
  }

  function initLightbox() {
    var lb = document.getElementById("lr-lightbox");
    if (!lb) return;
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox-item]"));
    if (items.length === 0) return;

    var imgEl = lb.querySelector(".lightbox-img");
    var titleEl = lb.querySelector("[data-lb-title]");
    var capEl = lb.querySelector("[data-lb-caption]");
    var countEl = lb.querySelector("[data-lb-count]");
    var activeIdx = 0;

    function getVisibleItems() {
      return items.filter(function (el) { return el.style.display !== "none"; });
    }

    function openAt(itemEl) {
      var visible = getVisibleItems();
      activeIdx = Math.max(0, visible.indexOf(itemEl));
      render(visible);
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function render(visible) {
      var el = visible[activeIdx];
      if (!el) return;
      var img = el.querySelector("img");
      var strong = el.querySelector(".gallery-caption strong");
      var span = el.querySelector(".gallery-caption span");
      if (img && imgEl) {
        imgEl.setAttribute("src", img.getAttribute("src"));
        imgEl.setAttribute("alt", img.getAttribute("alt") || "");
      }
      if (titleEl && strong) titleEl.textContent = strong.textContent;
      if (capEl && span) capEl.textContent = span.textContent;
      if (countEl) countEl.textContent = (activeIdx + 1) + " / " + visible.length;
    }

    function close() {
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    items.forEach(function (el) {
      el.addEventListener("click", function () { openAt(el); });
    });

    lb.querySelectorAll("[data-lb-close]").forEach(function (b) {
      b.addEventListener("click", close);
    });
    lb.addEventListener("click", function (e) {
      if (e.target === lb) close();
    });

    var prevBtn = lb.querySelector("[data-lb-prev]");
    var nextBtn = lb.querySelector("[data-lb-next]");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        var visible = getVisibleItems();
        activeIdx = (activeIdx - 1 + visible.length) % visible.length;
        render(visible);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        var visible = getVisibleItems();
        activeIdx = (activeIdx + 1) % visible.length;
        render(visible);
      });
    }

    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft" && prevBtn) prevBtn.click();
      if (e.key === "ArrowRight" && nextBtn) nextBtn.click();
    });
  }

  function initVoucherCopy() {
    document.querySelectorAll("[data-copy-code]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var code = btn.getAttribute("data-copy-code");
        var dict = getDict(currentLang);
        var msg = (dict["promo.copied"] || "Kode disalin:") + " " + code;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(function () {
            showToast(msg);
          }).catch(function () {
            showToast(msg);
          });
        } else {
          showToast(msg);
        }
      });
    });
  }

  function initPickupForm() {
    var form = document.getElementById("pickup-form");
    if (!form) return;
    var feedback = document.getElementById("pickup-feedback");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var dict = getDict(currentLang);
      var name = (form.querySelector("#pf-name").value || "").trim();
      var phone = (form.querySelector("#pf-phone").value || "").trim();
      var address = (form.querySelector("#pf-address").value || "").trim();
      var service = form.querySelector("#pf-service").value;
      var slot = form.querySelector("#pf-slot").value;
      var notes = (form.querySelector("#pf-notes").value || "").trim();

      if (!name || phone.length < 8 || !address) {
        if (feedback) {
          feedback.hidden = false;
          feedback.className = "form-notice is-error";
          feedback.textContent = dict["form.error"] || "Mohon lengkapi nama, nomor WhatsApp/telepon yang valid, dan alamat penjemputan.";
        }
        return;
      }

      if (feedback) {
        feedback.hidden = false;
        feedback.className = "form-notice is-success";
        var prefix = dict["form.success"] || "Ringkasan demonstrasi siap (tidak disimpan ke database).";
        feedback.textContent = prefix + " " + name + " | " + phone + " | " + service + " | " + slot + (notes ? " | " + notes : "");
      }
      showToast(dict["form.toast"] || "Ringkasan jadwal penjemputan ditampilkan.");
    });
  }

  function initPriceEstimator() {
    var form = document.getElementById("estimate-form");
    if (!form) return;
    var out = document.getElementById("estimate-output");

    function calc() {
      var rate = Number(form.querySelector("#est-service").value || 0);
      var qty = Math.max(1, Number(form.querySelector("#est-qty").value || 1));
      var delivery = form.querySelector("#est-delivery").checked ? 12000 : 0;
      var total = rate * qty + delivery;
      if (out) {
        out.textContent = "Rp " + total.toLocaleString("id-ID");
      }
    }
    form.addEventListener("input", calc);
    form.addEventListener("change", calc);
    calc();
  }

  function initScrollReveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (!nodes.length) return;
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("is-revealed"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    nodes.forEach(function (n) { io.observe(n); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeaderAndNav();
    initLanguageSwitch();
    initTabs();
    initFilters();
    initAccordion();
    initSlider();
    initLightbox();
    initVoucherCopy();
    initPickupForm();
    initPriceEstimator();
    initScrollReveal();
  });
})();
