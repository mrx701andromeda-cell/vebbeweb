/* ==========================================================================
   NAYA LARASATI — D106 Interactive Engine (Vanilla JS)
   ========================================================================== */
(function () {
  "use strict";

  const STORAGE_KEY = "naya_larasati_lang";
  const WA_NUMBER = "6281201062026"; // DEMO NUMBER — ganti di KONFIGURASI_DAN_INTEGRASI.md

  function getLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") return saved;
    } catch (_) { /* ignore */ }
    return "id";
  }

  function setLang(lang) {
    if (lang !== "id" && lang !== "en") return;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) { /* ignore */ }
    applyTranslations(lang);
  }

  function t(key, lang) {
    const dict = (window.NAYA_TRANSLATIONS && window.NAYA_TRANSLATIONS[lang || getLang()]) || {};
    return dict[key] !== undefined ? dict[key] : null;
  }

  function applyTranslations(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      const active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n"), lang);
      if (val !== null) el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-placeholder"), lang);
      if (val !== null) el.setAttribute("placeholder", val);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-aria"), lang);
      if (val !== null) el.setAttribute("aria-label", val);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-alt"), lang);
      if (val !== null) el.setAttribute("alt", val);
    });
    const pid = document.body.getAttribute("data-page");
    if (pid) {
      const ttl = t("meta." + pid + ".title", lang);
      const dsc = t("meta." + pid + ".desc", lang);
      if (ttl) document.title = ttl;
      const md = document.querySelector('meta[name="description"]');
      if (md && dsc) md.setAttribute("content", dsc);
    }
    updateCount();
    if (lb.open) renderLB();
  }

  function updateCount() {
    const el = document.querySelector("[data-filter-count]");
    const grid = document.querySelector("[data-filter-grid]");
    if (!el || !grid) return;
    const n = grid.querySelectorAll("[data-category]:not(.hidden-item)").length;
    const lang = getLang();
    el.textContent = t("ui.showing", lang) + " " + n + " " + t("ui.projects", lang);
  }

  function initScroll() {
    const header = document.querySelector(".site-header");
    const topBtn = document.querySelector(".float-top");
    function onScroll() {
      const y = window.scrollY || 0;
      if (header) header.classList.toggle("scrolled", y > 28);
      if (topBtn) topBtn.classList.toggle("show", y > 360);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (topBtn) topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function initDropdowns() {
    const groups = document.querySelectorAll(".nav-group");
    groups.forEach(function (g) {
      const btn = g.querySelector(".nav-btn");
      if (!btn) return;
      btn.addEventListener("click", function (e) {
        if (window.innerWidth >= 1080) {
          const open = g.classList.contains("open");
          groups.forEach(function (o) { o.classList.remove("open"); });
          if (!open) {
            e.preventDefault();
            g.classList.add("open");
            btn.setAttribute("aria-expanded", "true");
          } else {
            btn.setAttribute("aria-expanded", "false");
          }
        }
      });
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".nav-group")) {
        groups.forEach(function (o) {
          o.classList.remove("open");
          const b = o.querySelector(".nav-btn");
          if (b) b.setAttribute("aria-expanded", "false");
        });
      }
    });
  }

  function initDrawer() {
    const openBtn = document.querySelector("[data-drawer-open]");
    const closeBtn = document.querySelector("[data-drawer-close]");
    const drawer = document.querySelector(".mobile-drawer");
    const back = document.querySelector(".drawer-backdrop");
    if (!openBtn || !drawer || !back) return;
    function open() {
      drawer.classList.add("open");
      back.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }
    function close() {
      drawer.classList.remove("open");
      back.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      openBtn.focus();
    }
    openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    back.addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("open")) close();
    });
  }

  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("is-visible"); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  }

  function initFilters() {
    document.querySelectorAll("[data-filter-bar]").forEach(function (bar) {
      const grid = document.querySelector(bar.getAttribute("data-filter-bar"));
      if (!grid) return;
      const btns = bar.querySelectorAll("[data-filter]");
      btns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const val = btn.getAttribute("data-filter");
          btns.forEach(function (b) {
            b.classList.toggle("active", b === btn);
            b.setAttribute("aria-pressed", b === btn ? "true" : "false");
          });
          grid.querySelectorAll("[data-category]").forEach(function (card) {
            card.classList.toggle("hidden-item", !(val === "all" || card.getAttribute("data-category") === val));
          });
          updateCount();
        });
      });
    });
  }

  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach(function (wrap) {
      const btns = wrap.querySelectorAll("[data-tab-target]");
      const panels = wrap.querySelectorAll("[data-tab-panel]");
      btns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const target = btn.getAttribute("data-tab-target");
          btns.forEach(function (b) {
            const act = b === btn;
            b.classList.toggle("active", act);
            b.setAttribute("aria-selected", act ? "true" : "false");
          });
          panels.forEach(function (p) {
            p.classList.toggle("active", p.getAttribute("data-tab-panel") === target);
          });
        });
      });
    });
  }

  function initAccordion() {
    document.querySelectorAll(".accordion").forEach(function (acc) {
      const items = acc.querySelectorAll(".accordion-item");
      items.forEach(function (item) {
        const trig = item.querySelector(".accordion-trigger");
        if (!trig) return;
        trig.addEventListener("click", function () {
          const willOpen = !item.classList.contains("open");
          items.forEach(function (o) {
            o.classList.remove("open");
            const bt = o.querySelector(".accordion-trigger");
            if (bt) bt.setAttribute("aria-expanded", "false");
          });
          if (willOpen) {
            item.classList.add("open");
            trig.setAttribute("aria-expanded", "true");
          }
        });
      });
    });
  }

  function initSliders() {
    document.querySelectorAll("[data-slider]").forEach(function (wrap) {
      const track = wrap.querySelector(".slider-track");
      const slides = wrap.querySelectorAll(".slide");
      const prev = wrap.querySelector("[data-slide-prev]");
      const next = wrap.querySelector("[data-slide-next]");
      const cnt = wrap.querySelector("[data-slide-counter]");
      if (!track || !slides.length) return;
      let idx = 0;
      function upd() {
        track.style.transform = "translateX(-" + idx * 100 + "%)";
        if (cnt) cnt.textContent = "0" + (idx + 1) + " / 0" + slides.length;
      }
      if (prev) prev.addEventListener("click", function () { idx = (idx - 1 + slides.length) % slides.length; upd(); });
      if (next) next.addEventListener("click", function () { idx = (idx + 1) % slides.length; upd(); });
      upd();
    });
  }

  const lb = { open: false, items: [], index: 0, el: null };
  function renderLB() {
    if (!lb.el || !lb.items.length) return;
    const item = lb.items[lb.index];
    const img = item.querySelector("img");
    const capK = item.getAttribute("data-caption-key");
    const lang = getLang();
    const imgEl = lb.el.querySelector("[data-lb-img]");
    const capEl = lb.el.querySelector("[data-lb-caption]");
    const cntEl = lb.el.querySelector("[data-lb-count]");
    if (imgEl && img) {
      imgEl.src = img.currentSrc || img.src;
      imgEl.alt = (capK && t(capK, lang)) || img.alt || "";
    }
    if (capEl) capEl.textContent = (capK && t(capK, lang)) || "";
    if (cntEl) cntEl.textContent = String(lb.index + 1).padStart(2, "0") + " / " + String(lb.items.length).padStart(2, "0");
  }

  function initLightbox() {
    const el = document.querySelector("[data-lightbox]");
    if (!el) return;
    lb.el = el;
    const triggers = Array.from(document.querySelectorAll("[data-lb-trigger]"));
    function openAt(tr) {
      lb.items = triggers.filter(function (x) { return !x.classList.contains("hidden-item"); });
      lb.index = Math.max(0, lb.items.indexOf(tr));
      lb.open = true;
      el.classList.add("open");
      el.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      renderLB();
      const c = el.querySelector("[data-lb-close]");
      if (c) c.focus();
    }
    function close() {
      lb.open = false;
      el.classList.remove("open");
      el.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
    function step(d) {
      if (!lb.items.length) return;
      lb.index = (lb.index + d + lb.items.length) % lb.items.length;
      renderLB();
    }
    triggers.forEach(function (tr) { tr.addEventListener("click", function () { openAt(tr); }); });
    el.querySelector("[data-lb-close]")?.addEventListener("click", close);
    el.querySelector("[data-lb-prev]")?.addEventListener("click", function () { step(-1); });
    el.querySelector("[data-lb-next]")?.addEventListener("click", function () { step(1); });
    el.addEventListener("click", function (e) { if (e.target === el || e.target.classList.contains("lb-stage")) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.open) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  function initForm() {
    const form = document.querySelector("[data-contact-form]");
    const fb = document.querySelector("[data-form-feedback]");
    if (!form || !fb) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const lang = getLang();
      const name = (form.querySelector("#ct-name")?.value || "").trim();
      const contact = (form.querySelector("#ct-contact")?.value || "").trim();
      const scope = (form.querySelector("#ct-scope")?.value || "").trim();
      const timeline = (form.querySelector("#ct-timeline")?.value || "").trim();
      const msg = (form.querySelector("#ct-msg")?.value || "").trim();
      if (!name || !contact || !msg) {
        fb.className = "form-feedback error show";
        fb.textContent = t("ct.err", lang);
        return;
      }
      const txt =
        (lang === "en" ? "Hi Naya Larasati, project brief summary:\n" : "Halo Naya Larasati, ringkasan brief proyek:\n") +
        "- " + (lang === "en" ? "Name" : "Nama") + ": " + name + "\n" +
        "- " + (lang === "en" ? "Contact" : "Kontak") + ": " + contact + "\n" +
        "- " + (lang === "en" ? "Scope" : "Kebutuhan") + ": " + scope + "\n" +
        "- " + (lang === "en" ? "Timeline" : "Jadwal") + ": " + timeline + "\n" +
        "- " + (lang === "en" ? "Summary" : "Ringkasan") + ": " + msg;
      fb.className = "form-feedback show";
      fb.innerHTML = "";
      const st = document.createElement("strong");
      st.textContent = t("ct.ok.t", lang);
      const p = document.createElement("p");
      p.style.margin = "8px 0 12px";
      p.textContent = t("ct.ok.b", lang);
      const pre = document.createElement("pre");
      pre.style.whiteSpace = "pre-wrap";
      pre.style.margin = "0 0 14px";
      pre.style.fontFamily = "inherit";
      pre.style.padding = "12px";
      pre.style.background = "#FFFFFF";
      pre.style.borderRadius = "10px";
      pre.style.border = "1px solid rgba(24,28,35,0.12)";
      pre.textContent = txt;
      const a = document.createElement("a");
      a.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(txt);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "btn btn-cobalt";
      a.textContent = t("ct.ok.wa", lang);
      fb.append(st, p, pre, a);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initScroll();
    initDropdowns();
    initDrawer();
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () { setLang(btn.getAttribute("data-lang-btn")); });
    });
    applyTranslations(getLang());
    initReveal();
    initFilters();
    initTabs();
    initAccordion();
    initSliders();
    initLightbox();
    initForm();
  });
})();
