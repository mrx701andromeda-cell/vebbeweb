/**
 * Rute Cerita — Interactive Frontend Engine
 * Handles bilingual switching (ID/EN with localStorage), sticky header,
 * dropdown & mobile navigation, filters, tabs, FAQ accordion, testimonial
 * slider, gallery lightbox, scroll reveal, back-to-top, and demo inquiry form.
 */

(function () {
  "use strict";

  const STORAGE_KEY = "rc_lang";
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
    if (typeof window.RC_TRANSLATIONS === "object" && window.RC_TRANSLATIONS !== null) {
      return window.RC_TRANSLATIONS[lang] || window.RC_TRANSLATIONS.id || {};
    }
    return {};
  }

  function applyLanguage(lang) {
    const dict = getDict(lang);
    document.documentElement.lang = lang;

    // Text elements
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    // Placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    // Image alt text
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("alt", dict[key]);
      }
    });

    // Aria labels
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    // Update page <title> & meta description when switching client-side
    const pageId = document.body.getAttribute("data-page");
    if (pageId) {
      const titleKey = `seo.${pageId}.title`;
      const descKey = `seo.${pageId}.desc`;
      if (dict[titleKey]) document.title = dict[titleKey];
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && dict[descKey]) {
        metaDesc.setAttribute("content", dict[descKey]);
      }
    }

    // Update active state on all language buttons
    document.querySelectorAll("[data-lang-set]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-set") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Update WhatsApp pre-filled greeting
    const waText = dict["wa.message"] || "Halo Rute Cerita, saya ingin konsultasi rute perjalanan.";
    document.querySelectorAll("[data-wa-link]").forEach((a) => {
      const base = a.getAttribute("data-wa-base") || "https://wa.me/6281234567890";
      a.setAttribute("href", `${base}?text=${encodeURIComponent(waText)}`);
    });

    // Refresh lightbox caption if open
    if (typeof window.__rcRefreshLightbox === "function") {
      window.__rcRefreshLightbox();
    }
  }

  function initLanguageSwitcher() {
    const initial = getSavedLang();
    applyLanguage(initial);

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

  function initHeaderAndNav() {
    const header = document.querySelector(".site-header");
    const backTop = document.querySelector(".float-top");

    const onScroll = () => {
      const y = window.scrollY || 0;
      if (header) header.classList.toggle("scrolled", y > 18);
      if (backTop) backTop.classList.toggle("visible", y > 360);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backTop) {
      backTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Active nav highlight by data-page
    const currentPage = document.body.getAttribute("data-page");
    if (currentPage) {
      document.querySelectorAll(`[data-nav="${currentPage}"]`).forEach((el) => {
        el.classList.add("active");
        el.setAttribute("aria-current", "page");
      });
    }

    // Desktop dropdown
    document.querySelectorAll(".nav-dropdown").forEach((dd) => {
      const trigger = dd.querySelector(".dropdown-trigger");
      if (!trigger) return;
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = dd.classList.toggle("open");
        trigger.setAttribute("aria-expanded", String(isOpen));
      });
      document.addEventListener("click", (e) => {
        if (!dd.contains(e.target)) {
          dd.classList.remove("open");
          trigger.setAttribute("aria-expanded", "false");
        }
      });
    });

    // Mobile drawer
    const drawer = document.querySelector(".mobile-drawer");
    const openBtn = document.querySelector("[data-menu-open]");
    const closeBtns = document.querySelectorAll("[data-menu-close]");
    if (drawer && openBtn) {
      const openDrawer = () => {
        drawer.classList.add("open");
        drawer.setAttribute("aria-hidden", "false");
        openBtn.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
      };
      const closeDrawer = () => {
        drawer.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
        openBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      };
      openBtn.addEventListener("click", openDrawer);
      closeBtns.forEach((b) => b.addEventListener("click", closeDrawer));
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          closeDrawer();
          document.querySelectorAll(".nav-dropdown.open").forEach((dd) => {
            dd.classList.remove("open");
            const t = dd.querySelector(".dropdown-trigger");
            if (t) t.setAttribute("aria-expanded", "false");
          });
        }
      });
    }
  }

  function initFilters() {
    document.querySelectorAll("[data-filter-group]").forEach((group) => {
      const targetName = group.getAttribute("data-filter-group");
      const buttons = group.querySelectorAll("[data-filter]");
      const items = document.querySelectorAll(`[data-filter-target="${targetName}"] [data-category]`);
      const countEl = document.querySelector(`[data-filter-count="${targetName}"]`);

      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.getAttribute("data-filter");
          buttons.forEach((b) => {
            b.classList.toggle("active", b === btn);
            b.setAttribute("aria-pressed", String(b === btn));
          });
          let shown = 0;
          items.forEach((item) => {
            const cat = item.getAttribute("data-category") || "";
            const match = val === "all" || cat.split(" ").includes(val);
            item.classList.toggle("is-hidden", !match);
            if (match) shown += 1;
          });
          if (countEl) {
            countEl.textContent = String(shown);
          }
        });
      });
    });
  }

  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach((wrapper) => {
      const btns = wrapper.querySelectorAll("[data-tab-target]");
      const panels = wrapper.querySelectorAll("[data-tab-panel]");
      btns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-tab-target");
          btns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-selected", String(active));
          });
          panels.forEach((p) => {
            p.classList.toggle("active", p.getAttribute("data-tab-panel") === id);
          });
        });
      });
    });
  }

  function initAccordions() {
    document.querySelectorAll(".accordion-item").forEach((item) => {
      const trigger = item.querySelector(".accordion-trigger");
      if (!trigger) return;
      trigger.addEventListener("click", () => {
        const isOpen = item.classList.toggle("open");
        trigger.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  function initSliders() {
    document.querySelectorAll("[data-slider]").forEach((slider) => {
      const slides = Array.from(slider.querySelectorAll(".slide"));
      const dotsWrap = slider.querySelector(".slider-dots");
      const prevBtn = slider.querySelector("[data-slide-prev]");
      const nextBtn = slider.querySelector("[data-slide-next]");
      if (slides.length === 0) return;

      let idx = 0;
      const dots = [];

      if (dotsWrap) {
        dotsWrap.innerHTML = "";
        slides.forEach((_, i) => {
          const dot = document.createElement("button");
          dot.type = "button";
          dot.className = "slider-dot";
          dot.setAttribute("aria-label", `Slide ${i + 1}`);
          dot.addEventListener("click", () => go(i));
          dotsWrap.appendChild(dot);
          dots.push(dot);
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
    const lightbox = document.getElementById("rc-lightbox");
    if (!lightbox) return;

    const imgEl = lightbox.querySelector("img");
    const titleEl = lightbox.querySelector("[data-lb-title]");
    const metaEl = lightbox.querySelector("[data-lb-meta]");
    const counterEl = lightbox.querySelector("[data-lb-counter]");
    const closeBtn = lightbox.querySelector("[data-lb-close]");
    const prevBtn = lightbox.querySelector("[data-lb-prev]");
    const nextBtn = lightbox.querySelector("[data-lb-next]");

    let triggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
    let currentIndex = 0;

    function renderCurrent() {
      if (!triggers.length || !imgEl) return;
      const el = triggers[currentIndex];
      const src = el.getAttribute("data-lightbox-src");
      const titleKey = el.getAttribute("data-lightbox-title-key");
      const metaKey = el.getAttribute("data-lightbox-meta-key");
      const dict = getDict(getSavedLang());

      imgEl.src = src || "";
      imgEl.alt = (titleKey && dict[titleKey]) || el.getAttribute("data-lightbox-title") || "Rute Cerita";
      if (titleEl) titleEl.textContent = (titleKey && dict[titleKey]) || el.getAttribute("data-lightbox-title") || "";
      if (metaEl) metaEl.textContent = (metaKey && dict[metaKey]) || el.getAttribute("data-lightbox-meta") || "";
      if (counterEl) counterEl.textContent = `${currentIndex + 1} / ${triggers.length}`;
    }

    function openAt(i) {
      triggers = Array.from(document.querySelectorAll("[data-lightbox-src]:not(.is-hidden)"));
      if (!triggers.length) return;
      currentIndex = Math.max(0, Math.min(i, triggers.length - 1));
      renderCurrent();
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function close() {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    triggers.forEach((el) => {
      el.addEventListener("click", () => {
        const visible = Array.from(document.querySelectorAll("[data-lightbox-src]:not(.is-hidden)"));
        const idx = visible.indexOf(el);
        openAt(idx >= 0 ? idx : 0);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", close);
    if (prevBtn) prevBtn.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + triggers.length) % triggers.length;
      renderCurrent();
    });
    if (nextBtn) nextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % triggers.length;
      renderCurrent();
    });

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) close();
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft" && prevBtn) prevBtn.click();
      if (e.key === "ArrowRight" && nextBtn) nextBtn.click();
    });

    window.__rcRefreshLightbox = () => {
      if (lightbox.classList.contains("open")) renderCurrent();
    };
  }

  function initDemoForms() {
    document.querySelectorAll("[data-demo-form]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const dict = getDict(getSavedLang());
        const feedback = form.querySelector(".form-feedback");
        const nameInput = form.querySelector('[name="name"]');
        const emailInput = form.querySelector('[name="email"]');
        const phoneInput = form.querySelector('[name="phone"]');
        const destInput = form.querySelector('[name="destination"]');
        const guestsInput = form.querySelector('[name="guests"]');
        const dateInput = form.querySelector('[name="date"]');
        const notesInput = form.querySelector('[name="notes"]');

        const name = (nameInput?.value || "").trim();
        const email = (emailInput?.value || "").trim();
        const phone = (phoneInput?.value || "").trim();

        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        const phoneOk = phone.length >= 8;

        if (!name || !emailOk || !phoneOk) {
          if (feedback) {
            feedback.className = "form-feedback show error";
            feedback.textContent = dict["form.error"] || "Mohon lengkapi nama, email valid, dan nomor WhatsApp minimal 8 digit.";
          }
          return;
        }

        const dest = destInput?.value || "-";
        const guests = guestsInput?.value || "-";
        const date = dateInput?.value || "-";
        const notes = (notesInput?.value || "").trim();

        const summaryMsg = `${dict["form.success_prefix"] || "Permintaan demo tervalidasi (belum terkirim ke server)."} ${name} | ${dest} | ${guests} pax | ${date}.`;
        const waDraft = `Halo Rute Cerita, saya ${name} (${email}, ${phone}). Rencana rute: ${dest}, ${guests} peserta, tanggal: ${date}. Catatan: ${notes || "-"}`;

        if (feedback) {
          feedback.className = "form-feedback show success";
          feedback.innerHTML = "";
          const p = document.createElement("p");
          p.style.margin = "0 0 10px 0";
          p.textContent = summaryMsg;
          const a = document.createElement("a");
          a.className = "btn btn-primary btn-sm";
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.href = `https://wa.me/6281234567890?text=${encodeURIComponent(waDraft)}`;
          a.textContent = dict["form.wa_handoff"] || "Lanjutkan ke WhatsApp";
          feedback.appendChild(p);
          feedback.appendChild(a);
        }
      });
    });
  }

  function initScrollReveal() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        el.classList.add("will-reveal");
        observer.observe(el);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderAndNav();
    initLanguageSwitcher();
    initFilters();
    initTabs();
    initAccordions();
    initSliders();
    initLightbox();
    initDemoForms();
    initScrollReveal();
  });
})();
