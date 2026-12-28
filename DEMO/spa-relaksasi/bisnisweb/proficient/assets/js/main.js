/* ==========================================================================
   SANTIARA SPA — SCRIPT UTAMA (main.js)
   Menangani pengalih bahasa ID/EN persisten, menu drawer mobile,
   Lightbox galeri, FAQ accordion, filter treatment & tabel tarif,
   switcher detail treatment (?item=...), validasi form frontend -> WhatsApp,
   Back to Top, animasi scroll compositor-only, dan fallback gambar.
   ========================================================================== */

(function () {
  "use strict";

  const CFG = window.SANTIARA_CONFIG || {
    whatsappNumber: "6281277008890",
    defaultLang: "id",
    storageKey: "santiara_lang"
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
    const d = (window.SANTIARA_I18N && window.SANTIARA_I18N[active]) || {};
    const fb = (window.SANTIARA_I18N && window.SANTIARA_I18N.id) || {};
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

    renderTreatmentsGrid(lang);
    renderTreatmentsTable(lang);
    renderTreatmentDetail(lang);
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
    const modal = document.getElementById("santiaraLightbox");
    if (!modal || !modal.classList.contains("is-open") || !lbItems.length) return;
    const item = lbItems[lbIdx];
    const cap = document.getElementById("lbCaption");
    const cnt = document.getElementById("lbCount");
    if (cap) cap.textContent = item.key ? t(item.key, lang) : item.caption;
    if (cnt) cnt.textContent = (lbIdx + 1) + " / " + lbItems.length;
  }

  function openLightbox(idx) {
    const modal = document.getElementById("santiaraLightbox");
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
    const modal = document.getElementById("santiaraLightbox");
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function initLightbox() {
    const triggers = Array.from(document.querySelectorAll("[data-lb-src]"));
    if (!triggers.length) return;

    let modal = document.getElementById("santiaraLightbox");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "santiaraLightbox";
      modal.className = "lb-overlay";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "Galeri Santiara Spa");
      modal.innerHTML =
        '<div class="lb-dialog">' +
        '  <div class="lb-frame"><img id="lbImage" src="" alt="" /></div>' +
        '  <div class="lb-footer">' +
        '    <div><div id="lbCaption" style="font-weight:600;font-size:0.95rem;"></div><div id="lbCount" class="tabular-nums" style="font-size:0.8rem;opacity:0.74;margin-top:2px;"></div></div>' +
        '    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">' +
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
     TREATMENTS GRID, FILTER & TABLE
     ---------------------------------------------------------------------- */
  let activeCat = "all";

  function renderTreatmentsGrid(lang) {
    const grid = document.getElementById("treatmentsGrid");
    if (!grid || !window.SANTIARA_TREATMENTS) return;
    const prefix = rootPrefix();
    const isHome = grid.dataset.mode === "home";
    const all = Object.values(window.SANTIARA_TREATMENTS);
    const list = isHome
      ? all.slice(0, 3)
      : all.filter((item) => activeCat === "all" || item.category === activeCat);

    grid.innerHTML = list
      .map((item) => {
        return (
          '<article class="spa-card">' +
          '  <div class="media-box ratio-4-3">' +
          '    <img src="' + prefix + 'assets/images/' + item.image + '" alt="' + item.name[lang] + '" loading="lazy" />' +
          '  </div>' +
          '  <div class="spa-card-body">' +
          '    <div class="meta-line" style="margin-bottom:0.5rem;">' +
          '      <span>' + item.catLabel[lang] + '</span><span aria-hidden="true">·</span>' +
          '      <span class="tabular-nums">' + item.duration[lang] + '</span>' +
          '    </div>' +
          '    <h3 style="font-size:1.25rem;font-weight:600;margin-bottom:0.5rem;">' + item.name[lang] + '</h3>' +
          '    <p style="margin:0 0 1rem 0;font-size:0.91rem;color:var(--ink-soft);">' + item.tagline[lang] + '</p>' +
          '    <div class="spa-card-foot">' +
          '      <span class="price-num">' + item.price + '</span>' +
          '      <a href="' + prefix + 'pages/detail-treatment.html?item=' + item.key + '" class="btn-spa btn-navy btn-spa-sm">' + t("common.viewDetail", lang) + '</a>' +
          '    </div>' +
          '  </div>' +
          '</article>'
        );
      })
      .join("");
  }

  function initTreatmentFilter() {
    const bar = document.getElementById("treatmentFilterBar");
    if (!bar) return;
    bar.querySelectorAll(".filter-btn").forEach((b) => {
      b.addEventListener("click", () => {
        activeCat = b.dataset.treatFilter || "all";
        bar.querySelectorAll(".filter-btn").forEach((o) => {
          const act = o === b;
          o.classList.toggle("is-active", act);
          o.setAttribute("aria-pressed", act ? "true" : "false");
        });
        renderTreatmentsGrid(getLang());
      });
    });
  }

  function renderTreatmentsTable(lang) {
    const tbody = document.getElementById("treatmentTableBody");
    if (!tbody || !window.SANTIARA_TREATMENTS) return;
    const prefix = rootPrefix();
    tbody.innerHTML = Object.values(window.SANTIARA_TREATMENTS)
      .map((item) => {
        return (
          '<tr style="border-bottom:1px solid var(--line-dark);">' +
          '  <td style="padding:0.95rem 0.9rem;font-weight:600;"><a href="' + prefix + 'pages/detail-treatment.html?item=' + item.key + '" style="color:var(--navy);text-decoration:underline;">' + item.name[lang] + '</a></td>' +
          '  <td style="padding:0.95rem 0.9rem;color:var(--ink-soft);">' + item.catLabel[lang] + '</td>' +
          '  <td class="tabular-nums" style="padding:0.95rem 0.9rem;">' + item.duration[lang] + '</td>' +
          '  <td style="padding:0.95rem 0.9rem;color:var(--ink-soft);">' + item.area[lang] + '</td>' +
          '  <td class="tabular-nums" style="padding:0.95rem 0.9rem;font-weight:700;color:var(--navy);">' + item.price + '</td>' +
          '</tr>'
        );
      })
      .join("");
  }

  /* ----------------------------------------------------------------------
     TREATMENT DETAIL SWITCHER (?item=balinese|stone|scrub|facial|bath|scalp)
     ---------------------------------------------------------------------- */
  let currentTreat = "balinese";

  function readInitialTreatment() {
    const p = new URLSearchParams(window.location.search).get("item");
    if (p && window.SANTIARA_TREATMENTS && window.SANTIARA_TREATMENTS[p]) currentTreat = p;
  }

  function renderTreatmentDetail(lang) {
    const root = document.getElementById("treatmentDetailRoot");
    if (!root || !window.SANTIARA_TREATMENTS) return;
    const item = window.SANTIARA_TREATMENTS[currentTreat] || window.SANTIARA_TREATMENTS.balinese;
    const prefix = rootPrefix();

    document.querySelectorAll("[data-treat-switch]").forEach((b) => {
      const act = b.getAttribute("data-treat-switch") === item.key;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-pressed", act ? "true" : "false");
    });

    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt("treatName", item.name[lang]);
    setTxt("treatTagline", item.tagline[lang]);
    setTxt("treatDesc", item.desc[lang]);
    setTxt("specDur", item.duration[lang]);
    setTxt("specArea", item.area[lang]);
    setTxt("specPress", item.pressure[lang]);
    setTxt("specCat", item.catLabel[lang]);
    setTxt("specPrice", item.price);

    const mainImg = document.getElementById("treatMainImg");
    if (mainImg) {
      mainImg.src = prefix + "assets/images/" + item.gallery[0];
      mainImg.alt = item.name[lang];
    }

    const thumbs = document.getElementById("treatThumbs");
    if (thumbs) {
      thumbs.innerHTML = item.gallery
        .map((fn, i) => {
          return (
            '<button type="button" class="treat-thumb-btn" data-src="' + prefix + 'assets/images/' + fn + '" style="padding:0;border-radius:0.85rem;overflow:hidden;border:2px solid ' + (i === 0 ? "var(--navy)" : "transparent") + ';cursor:pointer;background:var(--pale);">' +
            '  <img src="' + prefix + 'assets/images/' + fn + '" alt="' + item.name[lang] + ' ' + (i + 1) + '" style="width:100%;aspect-ratio:4/3;object-fit:cover;" loading="lazy" />' +
            '</button>'
          );
        })
        .join("");
      thumbs.querySelectorAll(".treat-thumb-btn").forEach((tb) => {
        tb.addEventListener("click", () => {
          if (mainImg) mainImg.src = tb.getAttribute("data-src");
          thumbs.querySelectorAll(".treat-thumb-btn").forEach((o) => (o.style.borderColor = "transparent"));
          tb.style.borderColor = "var(--navy)";
        });
      });
    }

    const renderList = (id, arr) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = arr.map((x) => '<li style="padding:0.5rem 0;border-bottom:1px solid var(--line-dark);">' + x + "</li>").join("");
    };
    renderList("treatBenefits", item.benefits[lang]);
    renderList("treatSteps", item.steps[lang]);
    renderList("treatNotes", item.notes[lang]);

    const waBtn = document.getElementById("treatDirectWa");
    if (waBtn) {
      const msg =
        lang === "en"
          ? "Hello Santiara Spa, I would like to book " + item.name.en + " (" + item.duration.en + " - " + item.price + ")."
          : "Halo Santiara Spa, saya ingin menjadwalkan " + item.name.id + " (" + item.duration.id + " - " + item.price + ").";
      waBtn.setAttribute("href", waHref(msg));
    }
  }

  function initTreatmentSwitch() {
    document.querySelectorAll("[data-treat-switch]").forEach((b) => {
      b.addEventListener("click", () => {
        const key = b.getAttribute("data-treat-switch");
        if (window.SANTIARA_TREATMENTS && window.SANTIARA_TREATMENTS[key]) {
          currentTreat = key;
          const url = new URL(window.location.href);
          url.searchParams.set("item", key);
          window.history.replaceState({}, "", url.toString());
          renderTreatmentDetail(getLang());
        }
      });
    });
  }

  /* ----------------------------------------------------------------------
     FRONTEND DEMO FORMS -> WHATSAPP HANDOFF
     ---------------------------------------------------------------------- */
  function initForms() {
    const tForm = document.getElementById("treatmentInquiryForm");
    if (tForm) {
      tForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const lang = getLang();
        const fb = document.getElementById("treatmentInquiryFeedback");
        const name = (tForm.querySelector("[name='guestName']")?.value || "").trim();
        const phone = (tForm.querySelector("[name='guestPhone']")?.value || "").trim();
        const date = (tForm.querySelector("[name='visitDate']")?.value || "").trim();
        const time = tForm.querySelector("[name='visitTime']")?.value || "14:00";
        const guests = tForm.querySelector("[name='guests']")?.value || "1";
        const note = (tForm.querySelector("[name='note']")?.value || "").trim();

        if (!name || !phone || !date) {
          fb.className = "form-notice is-open is-err";
          fb.textContent = t("detail.form.errReq", lang);
          return;
        }
        if (phone.replace(/\D/g, "").length < 9) {
          fb.className = "form-notice is-open is-err";
          fb.textContent = t("detail.form.errPhone", lang);
          return;
        }
        const item = window.SANTIARA_TREATMENTS && window.SANTIARA_TREATMENTS[currentTreat];
        const label = item ? item.name[lang] : "Santiara Spa";
        const text =
          lang === "en"
            ? "Hello Santiara Spa,\nTreatment: " + label + "\nName: " + name + "\nWhatsApp: " + phone + "\nDate: " + date + "\nTime: " + time + "\nGuests: " + guests + (note ? "\nNotes: " + note : "")
            : "Halo Santiara Spa,\nTreatment: " + label + "\nNama: " + name + "\nWhatsApp: " + phone + "\nTanggal: " + date + "\nJam: " + time + "\nTamu: " + guests + (note ? "\nCatatan: " + note : "");
        fb.className = "form-notice is-open is-ok";
        fb.innerHTML =
          '<strong style="display:block;margin-bottom:0.3rem;">' + t("detail.form.okTitle", lang) + '</strong>' +
          '<p style="margin:0 0 0.75rem 0;">' + t("detail.form.okDesc", lang) + '</p>' +
          '<a class="btn-spa btn-navy btn-spa-sm" target="_blank" rel="noopener noreferrer" href="' + waHref(text) + '">' + t("detail.form.okBtn", lang) + '</a>';
      });
    }

    const cForm = document.getElementById("spaContactForm");
    if (cForm) {
      cForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const lang = getLang();
        const fb = document.getElementById("spaContactFeedback");
        const name = (cForm.querySelector("[name='cName']")?.value || "").trim();
        const phone = (cForm.querySelector("[name='cPhone']")?.value || "").trim();
        const msg = (cForm.querySelector("[name='cMsg']")?.value || "").trim();
        if (!name || !phone || !msg) {
          fb.className = "form-notice is-open is-err";
          fb.textContent = lang === "en" ? "Please complete your name, WhatsApp number, and message." : "Mohon lengkapi nama, nomor WhatsApp, dan pesan Anda.";
          return;
        }
        const text =
          lang === "en"
            ? "Hello Santiara Spa,\nName: " + name + "\nWhatsApp: " + phone + "\nMessage: " + msg
            : "Halo Santiara Spa,\nNama: " + name + "\nWhatsApp: " + phone + "\nPesan: " + msg;
        fb.className = "form-notice is-open is-ok";
        fb.innerHTML =
          '<strong style="display:block;margin-bottom:0.3rem;">' + t("detail.form.okTitle", lang) + '</strong>' +
          '<p style="margin:0 0 0.75rem 0;">' + t("detail.form.okDesc", lang) + '</p>' +
          '<a class="btn-spa btn-navy btn-spa-sm" target="_blank" rel="noopener noreferrer" href="' + waHref(text) + '">' + t("detail.form.okBtn", lang) + '</a>';
      });
    }
  }

  /* ----------------------------------------------------------------------
     BACK TO TOP & SCROLL REVEAL
     ---------------------------------------------------------------------- */
  function initTopAndReveal() {
    const topBtn = document.getElementById("backToTopBtn");
    if (topBtn) {
      window.addEventListener("scroll", () => topBtn.classList.toggle("is-visible", window.scrollY > 340), { passive: true });
      topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = document.querySelectorAll(".calm-reveal");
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
        img.style.background = "#132844";
        img.style.objectFit = "contain";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    readInitialTreatment();
    initMobileNav();
    initLightbox();
    initFaq();
    initTreatmentFilter();
    initTreatmentSwitch();
    initForms();
    initTopAndReveal();
    initImgGuard();

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.addEventListener("click", () => setLang(b.dataset.lang));
    });

    applyLang(getLang());
  });
})();
