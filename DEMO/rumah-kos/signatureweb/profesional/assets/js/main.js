/**
 * Kost Pendar (D104) — Interactive Frontend Engine
 * Handles bilingual ID/EN switching (localStorage), mobile navigation drawer,
 * active page indicator, content filters, tabs, FAQ accordions, testimonial slider,
 * 18-photo lightbox modal, scroll reveal, back-to-top, and demo inquiry form.
 */

(function () {
  "use strict";

  const STORAGE_KEY = "kp_lang";
  const DEFAULT_LANG = "id";

  function getSavedLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === "en" || saved === "id" ? saved : DEFAULT_LANG;
    } catch {
      return DEFAULT_LANG;
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore storage restrictions */
    }
  }

  function getDict(lang) {
    if (typeof window.KP_TRANSLATIONS === "object" && window.KP_TRANSLATIONS !== null) {
      return window.KP_TRANSLATIONS[lang] || window.KP_TRANSLATIONS.id || {};
    }
    return {};
  }

  function applyLanguage(lang) {
    const dict = getDict(lang);
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k && Object.prototype.hasOwnProperty.call(dict, k)) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (k && Object.prototype.hasOwnProperty.call(dict, k)) el.setAttribute("placeholder", dict[k]);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const k = el.getAttribute("data-i18n-alt");
      if (k && Object.prototype.hasOwnProperty.call(dict, k)) el.setAttribute("alt", dict[k]);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const k = el.getAttribute("data-i18n-aria");
      if (k && Object.prototype.hasOwnProperty.call(dict, k)) el.setAttribute("aria-label", dict[k]);
    });

    const pageId = document.body.getAttribute("data-page");
    if (pageId) {
      if (dict[`seo.${pageId}.title`]) document.title = dict[`seo.${pageId}.title`];
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && dict[`seo.${pageId}.desc`]) metaDesc.setAttribute("content", dict[`seo.${pageId}.desc`]);
    }

    document.querySelectorAll("[data-lang-set]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-set") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const waText = dict["wa.message"] || "Halo Kost Pendar, saya ingin konfirmasi ketersediaan kamar dan jadwal survei.";
    document.querySelectorAll("[data-wa-link]").forEach((a) => {
      const base = a.getAttribute("data-wa-base") || "https://wa.me/6281298765432";
      a.setAttribute("href", `${base}?text=${encodeURIComponent(waText)}`);
    });

    if (typeof window.__kpRefreshLightbox === "function") {
      window.__kpRefreshLightbox();
    }
  }

  function initLanguage() {
    applyLanguage(getSavedLang());
    document.querySelectorAll("[data-lang-set]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-lang-set");
        if (next === "id" || next === "en") {
          saveLang(next);
          applyLanguage(next);
        }
      });
    });
  }

  function initNav() {
    const current = document.body.getAttribute("data-page");
    if (current) {
      document.querySelectorAll(`[data-nav="${current}"]`).forEach((el) => {
        el.classList.add("active");
        el.setAttribute("aria-current", "page");
      });
    }

    const backTop = document.querySelector(".fab-top");
    const onScroll = () => {
      if (backTop) backTop.classList.toggle("visible", window.scrollY > 340);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (backTop) {
      backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    const drawer = document.querySelector(".mobile-drawer");
    const openBtn = document.querySelector("[data-menu-open]");
    const closeBtns = document.querySelectorAll("[data-menu-close]");
    if (drawer && openBtn) {
      const open = () => {
        drawer.classList.add("open");
        drawer.setAttribute("aria-hidden", "false");
        openBtn.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
      };
      const close = () => {
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
        openBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      };
      openBtn.addEventListener("click", open);
      closeBtns.forEach((b) => b.addEventListener("click", close));
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") close();
      });
    }
  }

  function initFilters() {
    document.querySelectorAll("[data-filter-group]").forEach((group) => {
      const name = group.getAttribute("data-filter-group");
      const btns = group.querySelectorAll("[data-filter]");
      const items = document.querySelectorAll(`[data-filter-target="${name}"] [data-category]`);
      const countEl = document.querySelector(`[data-filter-count="${name}"]`);
      btns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.getAttribute("data-filter");
          btns.forEach((b) => {
            b.classList.toggle("active", b === btn);
            b.setAttribute("aria-pressed", String(b === btn));
          });
          let shown = 0;
          items.forEach((it) => {
            const cat = it.getAttribute("data-category") || "";
            const ok = val === "all" || cat.split(" ").includes(val);
            it.classList.toggle("is-hidden", !ok);
            if (ok) shown += 1;
          });
          if (countEl) countEl.textContent = String(shown);
        });
      });
    });
  }

  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach((wrap) => {
      const btns = wrap.querySelectorAll("[data-tab-target]");
      const panels = wrap.querySelectorAll("[data-tab-panel]");
      btns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-tab-target");
          btns.forEach((b) => {
            const act = b === btn;
            b.classList.toggle("active", act);
            b.setAttribute("aria-selected", String(act));
          });
          panels.forEach((p) => p.classList.toggle("active", p.getAttribute("data-tab-panel") === id));
        });
      });
    });
  }

  function initAccordions() {
    document.querySelectorAll(".accordion-item").forEach((item) => {
      const trig = item.querySelector(".accordion-trigger");
      if (!trig) return;
      trig.addEventListener("click", () => {
        const open = item.classList.toggle("open");
        trig.setAttribute("aria-expanded", String(open));
      });
    });
  }

  function initSliders() {
    document.querySelectorAll("[data-slider]").forEach((slider) => {
      const slides = Array.from(slider.querySelectorAll(".slide"));
      const dotsWrap = slider.querySelector(".slider-dots");
      const prevBtn = slider.querySelector("[data-slide-prev]");
      const nextBtn = slider.querySelector("[data-slide-next]");
      if (!slides.length) return;
      let idx = 0;
      const dots = [];
      if (dotsWrap) {
        dotsWrap.innerHTML = "";
        slides.forEach((_, i) => {
          const d = document.createElement("button");
          d.type = "button";
          d.className = "slider-dot";
          d.setAttribute("aria-label", `Slide ${i + 1}`);
          d.addEventListener("click", () => go(i));
          dotsWrap.appendChild(d);
          dots.push(d);
        });
      }
      function go(n) {
        idx = (n + slides.length) % slides.length;
        slides.forEach((s, i) => s.classList.toggle("active", i === idx));
        dots.forEach((d, i) => d.classList.toggle("active", i === idx));
      }
      if (prevBtn) prevBtn.addEventListener("click", () => go(idx - 1));
      if (nextBtn) nextBtn.addEventListener("click", () => go(idx + 1));
      go(0);
    });
  }

  function initLightbox() {
    const lb = document.getElementById("kp-lightbox");
    if (!lb) return;
    const imgEl = lb.querySelector("img");
    const titleEl = lb.querySelector("[data-lb-title]");
    const metaEl = lb.querySelector("[data-lb-meta]");
    const counterEl = lb.querySelector("[data-lb-counter]");
    const closeBtn = lb.querySelector("[data-lb-close]");
    const prevBtn = lb.querySelector("[data-lb-prev]");
    const nextBtn = lb.querySelector("[data-lb-next]");

    let triggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
    let idx = 0;

    function render() {
      if (!triggers.length || !imgEl) return;
      const el = triggers[idx];
      const dict = getDict(getSavedLang());
      const tk = el.getAttribute("data-lightbox-title-key");
      const mk = el.getAttribute("data-lightbox-meta-key");
      imgEl.src = el.getAttribute("data-lightbox-src") || "";
      imgEl.alt = (tk && dict[tk]) || "Kost Pendar";
      if (titleEl) titleEl.textContent = (tk && dict[tk]) || "";
      if (metaEl) metaEl.textContent = (mk && dict[mk]) || "";
      if (counterEl) counterEl.textContent = `${idx + 1} / ${triggers.length}`;
    }

    function openAt(i) {
      triggers = Array.from(document.querySelectorAll("[data-lightbox-src]:not(.is-hidden)"));
      if (!triggers.length) return;
      idx = Math.max(0, Math.min(i, triggers.length - 1));
      render();
      lb.classList.add("open");
      lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function close() {
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    triggers.forEach((el) => {
      el.addEventListener("click", () => {
        const visible = Array.from(document.querySelectorAll("[data-lightbox-src]:not(.is-hidden)"));
        openAt(Math.max(0, visible.indexOf(el)));
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prevBtn) prevBtn.addEventListener("click", () => { idx = (idx - 1 + triggers.length) % triggers.length; render(); });
    if (nextBtn) nextBtn.addEventListener("click", () => { idx = (idx + 1) % triggers.length; render(); });
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft" && prevBtn) prevBtn.click();
      if (e.key === "ArrowRight" && nextBtn) nextBtn.click();
    });
    window.__kpRefreshLightbox = () => { if (lb.classList.contains("open")) render(); };
  }

  function initDemoForms() {
    document.querySelectorAll("[data-demo-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const dict = getDict(getSavedLang());
        const feedback = form.querySelector(".form-msg");
        const name = (form.querySelector('[name="name"]')?.value || "").trim();
        const phone = (form.querySelector('[name="phone"]')?.value || "").trim();
        const room = form.querySelector('[name="room"]')?.value || "-";
        const moveIn = form.querySelector('[name="movein"]')?.value || "-";
        const duration = form.querySelector('[name="duration"]')?.value || "-";
        const notes = (form.querySelector('[name="notes"]')?.value || "").trim();

        if (!name || phone.length < 8) {
          if (feedback) {
            feedback.className = "form-msg show err";
            feedback.textContent = dict["form.error"] || "Mohon isi nama lengkap dan nomor WhatsApp minimal 8 digit.";
          }
          return;
        }

        const msg = `${dict["form.ok_prefix"] || "Permintaan konfirmasi demo tervalidasi (belum tersimpan di server):"} ${name} | ${room} | ${duration} | ${moveIn}.`;
        const waDraft = `Halo Kost Pendar, saya ${name} (${phone}). Saya ingin konfirmasi ketersediaan unit ${room}, rencana masuk ${moveIn}, durasi ${duration}. Catatan: ${notes || "-"}`;

        if (feedback) {
          feedback.className = "form-msg show ok";
          feedback.innerHTML = "";
          const p = document.createElement("p");
          p.style.margin = "0 0 10px 0";
          p.textContent = msg;
          const a = document.createElement("a");
          a.className = "btn btn-dark btn-sm";
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.href = `https://wa.me/6281298765432?text=${encodeURIComponent(waDraft)}`;
          a.textContent = dict["form.wa_btn"] || "Kirim Draf ke WhatsApp";
          feedback.appendChild(p);
          feedback.appendChild(a);
        }
      });
    });
  }

  function initReveal() {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in-view");
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
        el.classList.add("will-reveal");
        obs.observe(el);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initLanguage();
    initFilters();
    initTabs();
    initAccordions();
    initSliders();
    initLightbox();
    initDemoForms();
    initReveal();
  });
})();
