/* ==========================================================================
   TARA MAHESWARI — SCRIPT UTAMA (main.js)
   Menangani pengalih bahasa ID/EN persisten (localStorage), drawer mobile,
   Lightbox galeri, FAQ accordion, filter portofolio, switcher studi kasus
   (?project=...), validasi form frontend -> WhatsApp, Back to Top,
   scroll-reveal compositor-only, dan guard fallback gambar.
   ========================================================================== */

(function () {
  "use strict";

  const CFG = window.TARA_CONFIG || {
    whatsappNumber: "6281394005812",
    defaultLang: "id",
    storageKey: "tara_lang"
  };

  function getLang() {
    try {
      const saved = localStorage.getItem(CFG.storageKey);
      if (saved === "id" || saved === "en") return saved;
    } catch (_) {}
    return CFG.defaultLang || "id";
  }

  function t(key, lang) {
    const active = lang || getLang();
    const d = (window.TARA_I18N && window.TARA_I18N[active]) || {};
    const fb = (window.TARA_I18N && window.TARA_I18N.id) || {};
    return d[key] !== undefined ? d[key] : (fb[key] !== undefined ? fb[key] : key);
  }

  function rootPrefix() {
    return document.body.dataset.root || "";
  }

  function waHref(msg) {
    return "https://wa.me/" + CFG.whatsappNumber + "?text=" + encodeURIComponent(msg);
  }

  /* ----------------------------------------------------------------------
     BILINGUAL SYNC
     ---------------------------------------------------------------------- */
  function applyLang(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"), lang);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder"), lang));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"), lang));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt"), lang));
    });

    const page = document.body.dataset.page;
    if (page) {
      const tk = "meta." + page + ".title";
      const dk = "meta." + page + ".desc";
      const nextT = t(tk, lang);
      const nextD = t(dk, lang);
      if (nextT !== tk) document.title = nextT;
      const md = document.querySelector('meta[name="description"]');
      if (md && nextD !== dk) md.setAttribute("content", nextD);
    }

    document.querySelectorAll("[data-wa-key]").forEach((a) => {
      a.setAttribute("href", waHref(t(a.getAttribute("data-wa-key"), lang)));
    });

    document.querySelectorAll(".lang-btn").forEach((b) => {
      const active = b.dataset.lang === lang;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });

    renderPortfolioGrid(lang);
    renderCaseStudy(lang);
    updateLightboxText(lang);
  }

  function setLang(lang) {
    if (lang !== "id" && lang !== "en") return;
    try { localStorage.setItem(CFG.storageKey, lang); } catch (_) {}
    applyLang(lang);
  }

  /* ----------------------------------------------------------------------
     MOBILE DRAWER
     ---------------------------------------------------------------------- */
  function initMobileNav() {
    const btn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (!btn || !drawer) return;

    function close() {
      drawer.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", t("nav.menuOpen"));
      document.body.style.overflow = "";
    }

    btn.addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      btn.setAttribute("aria-label", t(isOpen ? "nav.menuClose" : "nav.menuOpen"));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        close();
        btn.focus();
      }
    });
  }

  /* ----------------------------------------------------------------------
     LIGHTBOX GALLERY
     ---------------------------------------------------------------------- */
  let lbItems = [];
  let lbIdx = 0;

  function updateLightboxText(lang) {
    const modal = document.getElementById("taraLightbox");
    if (!modal || !modal.classList.contains("is-open") || !lbItems.length) return;
    const item = lbItems[lbIdx];
    const cap = document.getElementById("lbCaption");
    const cnt = document.getElementById("lbCount");
    if (cap) cap.textContent = item.key ? t(item.key, lang) : item.caption;
    if (cnt) cnt.textContent = (lbIdx + 1) + " / " + lbItems.length;
  }

  function openLightbox(idx) {
    const modal = document.getElementById("taraLightbox");
    const img = document.getElementById("lbImage");
    if (!modal || !img || !lbItems.length) return;
    lbIdx = (idx + lbItems.length) % lbItems.length;
    img.src = lbItems[lbIdx].src;
    img.alt = lbItems[lbIdx].key ? t(lbItems[lbIdx].key) : lbItems[lbIdx].caption;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    updateLightboxText(getLang());
  }

  function closeLightbox() {
    const modal = document.getElementById("taraLightbox");
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function initLightbox() {
    const triggers = Array.from(document.querySelectorAll("[data-lb-src]"));
    if (!triggers.length) return;

    let modal = document.getElementById("taraLightbox");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "taraLightbox";
      modal.className = "lb-overlay";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "Galeri Tara Maheswari");
      modal.innerHTML =
        '<div class="lb-box">' +
        '  <div class="lb-stage"><img id="lbImage" src="" alt="" /></div>' +
        '  <div class="lb-bar">' +
        '    <div><div id="lbCaption" style="font-family:var(--font-serif);font-size:1.15rem;"></div><div id="lbCount" class="tabular-nums" style="font-size:0.75rem;opacity:0.72;letter-spacing:0.08em;margin-top:2px;"></div></div>' +
        '    <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">' +
        '      <button type="button" id="lbPrev" class="lb-btn" data-i18n="common.prev">Sebelumnya</button>' +
        '      <button type="button" id="lbNext" class="lb-btn" data-i18n="common.next">Berikutnya</button>' +
        '      <button type="button" id="lbClose" class="lb-btn" data-i18n="common.close">Tutup</button>' +
        '    </div>' +
        '  </div>' +
        '</div>';
      document.body.appendChild(modal);
    }

    lbItems = triggers.map((el) => ({
      src: el.getAttribute("data-lb-src"),
      key: el.getAttribute("data-lb-key") || "",
      caption: el.getAttribute("data-lb-caption") || ""
    }));

    triggers.forEach((el, i) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openLightbox(i);
      });
    });

    document.getElementById("lbPrev").addEventListener("click", () => openLightbox(lbIdx - 1));
    document.getElementById("lbNext").addEventListener("click", () => openLightbox(lbIdx + 1));
    document.getElementById("lbClose").addEventListener("click", closeLightbox);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeLightbox(); });
    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(lbIdx - 1);
      if (e.key === "ArrowRight") openLightbox(lbIdx + 1);
    });
  }

  /* ----------------------------------------------------------------------
     FAQ ACCORDION
     ---------------------------------------------------------------------- */
  function initFaq() {
    document.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.getAttribute("aria-controls"));
        if (!target) return;
        const isOpen = btn.getAttribute("aria-expanded") === "true";
        const wrap = btn.closest(".faq-list");
        if (wrap) {
          wrap.querySelectorAll(".faq-trigger").forEach((o) => {
            if (o !== btn) {
              o.setAttribute("aria-expanded", "false");
              const p = document.getElementById(o.getAttribute("aria-controls"));
              if (p) p.classList.remove("is-open");
            }
          });
        }
        btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
        target.classList.toggle("is-open", !isOpen);
      });
    });
  }

  /* ----------------------------------------------------------------------
     PORTFOLIO GRID & FILTER
     ---------------------------------------------------------------------- */
  let activeFilter = "all";

  function renderPortfolioGrid(lang) {
    const grid = document.getElementById("portfolioGrid");
    if (!grid || !window.TARA_PROJECTS) return;
    const prefix = rootPrefix();
    const isHome = grid.dataset.mode === "home";
    const all = Object.values(window.TARA_PROJECTS);
    const list = isHome
      ? all.slice(0, 3)
      : all.filter((item) => activeFilter === "all" || item.category === activeFilter);

    grid.innerHTML = list
      .map((item) => {
        return (
          '<article class="folio-card">' +
          '  <div class="media-frame ratio-4-3">' +
          '    <img src="' + prefix + 'assets/images/' + item.image + '" alt="' + item.title[lang] + '" loading="lazy" />' +
          '  </div>' +
          '  <div class="folio-card-body">' +
          '    <div class="meta-row" style="margin-bottom:0.45rem;">' +
          '      <span>' + item.catLabel[lang] + '</span><span aria-hidden="true">·</span>' +
          '      <span class="tabular-nums">' + item.year + '</span>' +
          '    </div>' +
          '    <h3 style="font-size:1.5rem;font-weight:500;margin-bottom:0.5rem;">' + item.title[lang] + '</h3>' +
          '    <p style="margin:0 0 1rem 0;font-size:0.9rem;color:var(--ink-muted);">' + item.summary[lang] + '</p>' +
          '    <div class="folio-card-foot">' +
          '      <span style="font-size:0.76rem;color:var(--ink-muted);">' + item.role[lang] + '</span>' +
          '      <a href="' + prefix + 'pages/detail-studi-kasus.html?project=' + item.key + '" class="arrow-link">' + t("common.viewCase", lang) + ' <span aria-hidden="true">↗</span></a>' +
          '    </div>' +
          '  </div>' +
          '</article>'
        );
      })
      .join("");
  }

  function initPortfolioFilter() {
    const bar = document.getElementById("portfolioFilterBar");
    if (!bar) return;
    bar.querySelectorAll(".filter-btn").forEach((b) => {
      b.addEventListener("click", () => {
        activeFilter = b.dataset.projFilter || "all";
        bar.querySelectorAll(".filter-btn").forEach((o) => {
          const act = o === b;
          o.classList.toggle("is-active", act);
          o.setAttribute("aria-pressed", act ? "true" : "false");
        });
        renderPortfolioGrid(getLang());
      });
    });
  }

  /* ----------------------------------------------------------------------
     CASE STUDY DETAIL SWITCHER (?project=aeterna|monograf|kiln|...)
     ---------------------------------------------------------------------- */
  let currentProj = "aeterna";

  function readInitialProject() {
    const p = new URLSearchParams(window.location.search).get("project");
    if (p && window.TARA_PROJECTS && window.TARA_PROJECTS[p]) currentProj = p;
  }

  function renderCaseStudy(lang) {
    const root = document.getElementById("caseStudyRoot");
    if (!root || !window.TARA_PROJECTS) return;
    const item = window.TARA_PROJECTS[currentProj] || window.TARA_PROJECTS.aeterna;
    const prefix = rootPrefix();

    document.querySelectorAll("[data-proj-switch]").forEach((b) => {
      const act = b.getAttribute("data-proj-switch") === item.key;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-pressed", act ? "true" : "false");
    });

    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt("csTitle", item.title[lang]);
    setTxt("csSummary", item.summary[lang]);
    setTxt("csClient", item.client[lang]);
    setTxt("csYear", item.year);
    setTxt("csCat", item.catLabel[lang]);
    setTxt("csRole", item.role[lang]);
    setTxt("csTools", item.tools);
    setTxt("csBg", item.bg[lang]);
    setTxt("csChallenge", item.challenge[lang]);
    setTxt("csApproach", item.approach[lang]);

    const mainImg = document.getElementById("csMainImg");
    if (mainImg) {
      mainImg.src = prefix + "assets/images/" + item.gallery[0];
      mainImg.alt = item.title[lang];
    }

    const thumbs = document.getElementById("csThumbs");
    if (thumbs) {
      thumbs.innerHTML = item.gallery
        .map((fn, i) => {
          return (
            '<button type="button" class="cs-thumb-btn" data-src="' + prefix + 'assets/images/' + fn + '" style="padding:0;border:2px solid ' + (i === 0 ? "var(--brass-dark)" : "var(--line-ink)") + ';cursor:pointer;background:var(--ivory-warm);overflow:hidden;">' +
            '  <img src="' + prefix + 'assets/images/' + fn + '" alt="' + item.title[lang] + ' ' + (i + 1) + '" style="width:100%;aspect-ratio:4/3;object-fit:cover;" loading="lazy" />' +
            '</button>'
          );
        })
        .join("");
      thumbs.querySelectorAll(".cs-thumb-btn").forEach((tb) => {
        tb.addEventListener("click", () => {
          if (mainImg) mainImg.src = tb.getAttribute("data-src");
          thumbs.querySelectorAll(".cs-thumb-btn").forEach((o) => (o.style.borderColor = "var(--line-ink)"));
          tb.style.borderColor = "var(--brass-dark)";
        });
      });
    }

    const renderList = (id, arr) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = arr.map((x) => '<li style="padding:0.55rem 0;border-bottom:1px solid var(--line-ink);">' + x + "</li>").join("");
    };
    renderList("csProcess", item.process[lang]);
    renderList("csResults", item.results[lang]);

    const waBtn = document.getElementById("csDirectWa");
    if (waBtn) {
      const msg =
        lang === "en"
          ? "Hello Tara Maheswari, I would like to inquire about a project similar to " + item.title.en + "."
          : "Halo Tara Maheswari, saya ingin berdiskusi mengenai proyek serupa dengan " + item.title.id + ".";
      waBtn.setAttribute("href", waHref(msg));
    }
  }

  function initCaseStudySwitch() {
    document.querySelectorAll("[data-proj-switch]").forEach((b) => {
      b.addEventListener("click", () => {
        const key = b.getAttribute("data-proj-switch");
        if (window.TARA_PROJECTS && window.TARA_PROJECTS[key]) {
          currentProj = key;
          const url = new URL(window.location.href);
          url.searchParams.set("project", key);
          window.history.replaceState({}, "", url.toString());
          renderCaseStudy(getLang());
        }
      });
    });
  }

  /* ----------------------------------------------------------------------
     FRONTEND DEMO FORMS -> WHATSAPP HANDOFF
     ---------------------------------------------------------------------- */
  function initForms() {
    const pForm = document.getElementById("projectInquiryForm");
    if (pForm) {
      pForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const lang = getLang();
        const fb = document.getElementById("projectInquiryFeedback");
        const name = (pForm.querySelector("[name='clientName']")?.value || "").trim();
        const phone = (pForm.querySelector("[name='clientPhone']")?.value || "").trim();
        const svc = pForm.querySelector("[name='serviceType']")?.value || "Brand Identity";
        const msg = (pForm.querySelector("[name='brief']")?.value || "").trim();

        if (!name || !phone || !msg) {
          fb.className = "form-msg is-open is-err";
          fb.textContent = t("cs.form.errReq", lang);
          return;
        }
        if (phone.replace(/\D/g, "").length < 9) {
          fb.className = "form-msg is-open is-err";
          fb.textContent = t("cs.form.errPhone", lang);
          return;
        }
        const item = window.TARA_PROJECTS && window.TARA_PROJECTS[currentProj];
        const refTitle = item ? item.title[lang] : "Portofolio";
        const text =
          lang === "en"
            ? "Hello Tara Maheswari,\nName: " + name + "\nWhatsApp: " + phone + "\nReference: " + refTitle + "\nService: " + svc + "\nBrief: " + msg
            : "Halo Tara Maheswari,\nNama: " + name + "\nWhatsApp: " + phone + "\nReferensi: " + refTitle + "\nKebutuhan: " + svc + "\nRingkasan: " + msg;
        fb.className = "form-msg is-open is-ok";
        fb.innerHTML =
          '<strong style="display:block;margin-bottom:0.25rem;">' + t("cs.form.okTitle", lang) + '</strong>' +
          '<p style="margin:0 0 0.7rem 0;">' + t("cs.form.okDesc", lang) + '</p>' +
          '<a class="btn-tara btn-ink btn-tara-sm" target="_blank" rel="noopener noreferrer" href="' + waHref(text) + '">' + t("cs.form.okBtn", lang) + ' <span class="arr" aria-hidden="true">↗</span></a>';
      });
    }

    const cForm = document.getElementById("contactForm");
    if (cForm) {
      cForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const lang = getLang();
        const fb = document.getElementById("contactFeedback");
        const name = (cForm.querySelector("[name='cName']")?.value || "").trim();
        const phone = (cForm.querySelector("[name='cPhone']")?.value || "").trim();
        const msg = (cForm.querySelector("[name='cMsg']")?.value || "").trim();
        if (!name || !phone || !msg) {
          fb.className = "form-msg is-open is-err";
          fb.textContent = t("cs.form.errReq", lang);
          return;
        }
        if (phone.replace(/\D/g, "").length < 9) {
          fb.className = "form-msg is-open is-err";
          fb.textContent = t("cs.form.errPhone", lang);
          return;
        }
        const text =
          lang === "en"
            ? "Hello Tara Maheswari,\nName: " + name + "\nWhatsApp: " + phone + "\nMessage: " + msg
            : "Halo Tara Maheswari,\nNama: " + name + "\nWhatsApp: " + phone + "\nPesan: " + msg;
        fb.className = "form-msg is-open is-ok";
        fb.innerHTML =
          '<strong style="display:block;margin-bottom:0.25rem;">' + t("cs.form.okTitle", lang) + '</strong>' +
          '<p style="margin:0 0 0.7rem 0;">' + t("cs.form.okDesc", lang) + '</p>' +
          '<a class="btn-tara btn-ink btn-tara-sm" target="_blank" rel="noopener noreferrer" href="' + waHref(text) + '">' + t("cs.form.okBtn", lang) + ' <span class="arr" aria-hidden="true">↗</span></a>';
      });
    }
  }

  /* ----------------------------------------------------------------------
     BACK TO TOP, SCROLL REVEAL & IMG GUARD
     ---------------------------------------------------------------------- */
  function initTopAndReveal() {
    const topBtn = document.getElementById("backToTopBtn");
    if (topBtn) {
      window.addEventListener("scroll", () => topBtn.classList.toggle("is-visible", window.scrollY > 320), { passive: true });
      topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = document.querySelectorAll(".craft-reveal");
    if (!targets.length || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("js-ready");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    targets.forEach((el) => io.observe(el));
    setTimeout(() => targets.forEach((el) => el.classList.add("is-in")), 1200);
  }

  function initImgGuard() {
    document.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", () => {
        if (img.dataset.fb) return;
        img.dataset.fb = "1";
        img.style.background = "#e5dcc9";
        img.style.objectFit = "contain";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    readInitialProject();
    initMobileNav();
    initLightbox();
    initFaq();
    initPortfolioFilter();
    initCaseStudySwitch();
    initForms();
    initTopAndReveal();
    initImgGuard();

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.addEventListener("click", () => setLang(b.dataset.lang));
    });

    applyLang(getLang());
  });
})();
