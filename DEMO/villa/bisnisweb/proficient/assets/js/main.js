/* ==========================================================================
   SAVANA SEMBADA — SCRIPT UTAMA (main.js)
   Menangani pengalih bahasa ID/EN persisten, menu mobile, Lightbox galeri,
   FAQ accordion, filter tipe villa, switcher detail unit (?unit=...),
   filter layanan tambahan, validasi form frontend + WhatsApp, Back to Top,
   dan animasi scroll compositor-only.
   ========================================================================== */

(function () {
  "use strict";

  const CFG = window.SAVANA_CONFIG || {
    whatsappNumber: "6281390004455",
    defaultLang: "id",
    storageKey: "savana_lang"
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
    const d = (window.SAVANA_I18N && window.SAVANA_I18N[active]) || {};
    const fb = (window.SAVANA_I18N && window.SAVANA_I18N.id) || {};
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

    renderUnitsGrid(lang);
    renderUnitTable(lang);
    renderUnitDetail(lang);
    renderServices(lang);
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
    const modal = document.getElementById("savanaLightbox");
    if (!modal || !modal.classList.contains("is-open") || !lbItems.length) return;
    const item = lbItems[lbIdx];
    const cap = document.getElementById("lbCaption");
    const cnt = document.getElementById("lbCount");
    if (cap) cap.textContent = item.key ? t(item.key, lang) : item.caption;
    if (cnt) cnt.textContent = (lbIdx + 1) + " / " + lbItems.length;
  }

  function openLightbox(idx) {
    const modal = document.getElementById("savanaLightbox");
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
    const modal = document.getElementById("savanaLightbox");
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function initLightbox() {
    const triggers = Array.from(document.querySelectorAll("[data-lb-src]"));
    if (!triggers.length) return;

    let modal = document.getElementById("savanaLightbox");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "savanaLightbox";
      modal.className = "lb-backdrop";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", "Galeri Savana Sembada");
      modal.innerHTML =
        '<div class="lb-panel">' +
        '  <div class="lb-view"><img id="lbImage" src="" alt="" /></div>' +
        '  <div class="lb-bar">' +
        '    <div><div id="lbCaption" style="font-weight:600;font-size:0.95rem;"></div><div id="lbCount" class="tabular-nums" style="font-size:0.8rem;opacity:0.75;margin-top:2px;"></div></div>' +
        '    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">' +
        '      <button type="button" id="lbPrev" class="lb-ctrl" data-i18n="common.prev">Sebelumnya</button>' +
        '      <button type="button" id="lbNext" class="lb-ctrl" data-i18n="common.next">Berikutnya</button>' +
        '      <button type="button" id="lbClose" class="lb-ctrl" data-i18n="common.close">Tutup</button>' +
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
    document.querySelectorAll(".faq-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.getAttribute("aria-controls"));
        if (!target) return;
        const isOpen = btn.getAttribute("aria-expanded") === "true";
        const wrap = btn.closest(".faq-wrap");
        if (wrap) {
          wrap.querySelectorAll(".faq-btn").forEach((o) => {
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
     UNITS GRID, FILTER & TABLE
     ---------------------------------------------------------------------- */
  let activeUnitFilter = "all";

  function renderUnitsGrid(lang) {
    const grid = document.getElementById("villaUnitsGrid");
    if (!grid || !window.SAVANA_UNITS) return;
    const prefix = rootPrefix();
    const isHome = grid.dataset.mode === "home";
    const list = Object.values(window.SAVANA_UNITS).filter(
      (u) => isHome || activeUnitFilter === "all" || u.category === activeUnitFilter
    );

    grid.innerHTML = list
      .map((u) => {
        return (
          '<article class="villa-card">' +
          '  <div class="villa-media ratio-4-3">' +
          '    <img src="' + prefix + 'assets/images/' + u.image + '" alt="' + u.name[lang] + '" loading="lazy" />' +
          '  </div>' +
          '  <div class="villa-card-body">' +
          '    <div class="meta-row" style="margin-bottom:0.55rem;">' +
          '      <span class="tabular-nums">' + u.area + '</span><span aria-hidden="true">·</span>' +
          '      <span>' + u.bedrooms[lang] + '</span><span aria-hidden="true">·</span>' +
          '      <span>' + u.guests[lang] + '</span>' +
          '    </div>' +
          '    <h3 style="font-size:1.65rem;margin-bottom:0.55rem;">' + u.name[lang] + '</h3>' +
          '    <p style="margin:0 0 0.85rem 0;font-size:0.93rem;color:var(--graphite-soft);">' + u.tagline[lang] + '</p>' +
          '    <div style="font-size:0.84rem;color:var(--cobalt-deep);font-weight:500;">' + u.pool[lang] + ' · ' + u.kitchen[lang] + '</div>' +
          '    <div class="villa-card-foot">' +
          '      <div><span class="rate-text">' + u.price + '</span> <span style="font-size:0.8rem;color:var(--graphite-muted);">' + t("common.perNight", lang) + '</span></div>' +
          '      <a href="' + prefix + 'pages/detail-unit.html?unit=' + u.key + '" class="btn-s btn-cobalt btn-s-sm">' + t("common.viewUnit", lang) + '</a>' +
          '    </div>' +
          '  </div>' +
          '</article>'
        );
      })
      .join("");
  }

  function initUnitFilter() {
    const bar = document.getElementById("unitFilterBar");
    if (!bar) return;
    bar.querySelectorAll(".seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        activeUnitFilter = b.dataset.unitFilter || "all";
        bar.querySelectorAll(".seg-btn").forEach((o) => {
          const act = o === b;
          o.classList.toggle("is-active", act);
          o.setAttribute("aria-pressed", act ? "true" : "false");
        });
        renderUnitsGrid(getLang());
      });
    });
  }

  function renderUnitTable(lang) {
    const tbody = document.getElementById("unitComparisonBody");
    if (!tbody || !window.SAVANA_UNITS) return;
    const prefix = rootPrefix();
    tbody.innerHTML = Object.values(window.SAVANA_UNITS)
      .map((u) => {
        return (
          '<tr style="border-bottom:1px solid var(--line-soft);">' +
          '  <td style="padding:0.95rem 0.85rem;font-weight:600;"><a href="' + prefix + 'pages/detail-unit.html?unit=' + u.key + '" style="color:var(--cobalt-deep);text-decoration:underline;">' + u.name[lang] + '</a></td>' +
          '  <td class="tabular-nums" style="padding:0.95rem 0.85rem;">' + u.area + '</td>' +
          '  <td style="padding:0.95rem 0.85rem;">' + u.bedrooms[lang] + '</td>' +
          '  <td style="padding:0.95rem 0.85rem;">' + u.guests[lang] + '</td>' +
          '  <td style="padding:0.95rem 0.85rem;">' + u.pool[lang] + '</td>' +
          '  <td class="tabular-nums" style="padding:0.95rem 0.85rem;font-weight:700;">' + u.price + '</td>' +
          '</tr>'
        );
      })
      .join("");
  }

  /* ----------------------------------------------------------------------
     UNIT DETAIL SWITCHER (?unit=lembah|savana|sembada|horizon)
     ---------------------------------------------------------------------- */
  let currentUnit = "lembah";

  function readInitialUnit() {
    const p = new URLSearchParams(window.location.search).get("unit");
    if (p && window.SAVANA_UNITS && window.SAVANA_UNITS[p]) currentUnit = p;
  }

  function renderUnitDetail(lang) {
    const root = document.getElementById("unitDetailRoot");
    if (!root || !window.SAVANA_UNITS) return;
    const u = window.SAVANA_UNITS[currentUnit] || window.SAVANA_UNITS.lembah;
    const prefix = rootPrefix();

    document.querySelectorAll("[data-unit-switch]").forEach((b) => {
      const act = b.getAttribute("data-unit-switch") === u.key;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-pressed", act ? "true" : "false");
    });

    const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    setTxt("unitName", u.name[lang]);
    setTxt("unitTagline", u.tagline[lang]);
    setTxt("unitDesc", u.desc[lang]);
    setTxt("specArea", u.area);
    setTxt("specBed", u.bedrooms[lang]);
    setTxt("specGuests", u.guests[lang]);
    setTxt("specPool", u.pool[lang]);
    setTxt("specKitchen", u.kitchen[lang]);
    setTxt("specRate", u.price + " " + t("common.perNight", lang));

    const mainImg = document.getElementById("unitMainImg");
    if (mainImg) {
      mainImg.src = prefix + "assets/images/" + u.gallery[0];
      mainImg.alt = u.name[lang];
    }

    const thumbs = document.getElementById("unitThumbs");
    if (thumbs) {
      thumbs.innerHTML = u.gallery
        .map((fn, i) => {
          return (
            '<button type="button" class="unit-thumb-btn" data-src="' + prefix + 'assets/images/' + fn + '" style="padding:0;border-radius:0.85rem;overflow:hidden;border:2px solid ' + (i === 0 ? "var(--cobalt)" : "transparent") + ';cursor:pointer;background:var(--cloud-mist);">' +
            '  <img src="' + prefix + 'assets/images/' + fn + '" alt="' + u.name[lang] + ' ' + (i + 1) + '" style="width:100%;aspect-ratio:4/3;object-fit:cover;" loading="lazy" />' +
            '</button>'
          );
        })
        .join("");
      thumbs.querySelectorAll(".unit-thumb-btn").forEach((tb) => {
        tb.addEventListener("click", () => {
          if (mainImg) mainImg.src = tb.getAttribute("data-src");
          thumbs.querySelectorAll(".unit-thumb-btn").forEach((o) => (o.style.borderColor = "transparent"));
          tb.style.borderColor = "var(--cobalt)";
        });
      });
    }

    const feat = document.getElementById("unitFeatures");
    if (feat) feat.innerHTML = u.features[lang].map((x) => '<li style="padding:0.45rem 0;border-bottom:1px solid var(--line-soft);">' + x + "</li>").join("");
    const pol = document.getElementById("unitPolicies");
    if (pol) pol.innerHTML = u.policies[lang].map((x) => '<li style="padding:0.45rem 0;border-bottom:1px solid var(--line-soft);">' + x + "</li>").join("");

    const waBtn = document.getElementById("unitDirectWa");
    if (waBtn) {
      const msg =
        lang === "en"
          ? "Hello Savana Sembada, I would like to check availability for " + u.name.en + " (" + u.price + "/night)."
          : "Halo Savana Sembada, saya ingin mengecek ketersediaan " + u.name.id + " (" + u.price + "/malam).";
      waBtn.setAttribute("href", waHref(msg));
    }
  }

  function initUnitSwitch() {
    document.querySelectorAll("[data-unit-switch]").forEach((b) => {
      b.addEventListener("click", () => {
        const key = b.getAttribute("data-unit-switch");
        if (window.SAVANA_UNITS && window.SAVANA_UNITS[key]) {
          currentUnit = key;
          const url = new URL(window.location.href);
          url.searchParams.set("unit", key);
          window.history.replaceState({}, "", url.toString());
          renderUnitDetail(getLang());
        }
      });
    });
  }

  /* ----------------------------------------------------------------------
     SERVICES FILTER (pages/layanan.html)
     ---------------------------------------------------------------------- */
  let activeServiceCat = "all";

  function renderServices(lang) {
    const grid = document.getElementById("servicesGrid");
    if (!grid || !window.SAVANA_SERVICES) return;
    const list = window.SAVANA_SERVICES.filter((s) => activeServiceCat === "all" || s.cat === activeServiceCat);
    grid.innerHTML = list
      .map((s) => {
        const msg =
          lang === "en"
            ? "Hello Savana Sembada, I would like to ask about add-on service: " + s.name.en
            : "Halo Savana Sembada, saya ingin menanyakan layanan tambahan: " + s.name.id;
        return (
          '<article class="villa-card" style="padding:1.65rem;">' +
          '  <span class="meta-row" style="margin-bottom:0.45rem;">' + s.meta[lang] + '</span>' +
          '  <h2 style="font-size:1.55rem;margin-bottom:0.55rem;">' + s.name[lang] + '</h2>' +
          '  <p style="margin:0 0 1.25rem 0;font-size:0.93rem;color:var(--graphite-soft);">' + s.desc[lang] + '</p>' +
          '  <div class="villa-card-foot">' +
          '    <span class="tabular-nums" style="font-weight:700;color:var(--graphite);">' + s.price + '</span>' +
          '    <a href="' + waHref(msg) + '" target="_blank" rel="noopener noreferrer" class="btn-s btn-ghost btn-s-sm">' + t("common.inquireWa", lang) + '</a>' +
          '  </div>' +
          '</article>'
        );
      })
      .join("");
  }

  function initServiceFilter() {
    const bar = document.getElementById("serviceFilterBar");
    if (!bar) return;
    bar.querySelectorAll(".seg-btn").forEach((b) => {
      b.addEventListener("click", () => {
        activeServiceCat = b.dataset.srvFilter || "all";
        bar.querySelectorAll(".seg-btn").forEach((o) => {
          const act = o === b;
          o.classList.toggle("is-active", act);
          o.setAttribute("aria-pressed", act ? "true" : "false");
        });
        renderServices(getLang());
      });
    });
  }

  /* ----------------------------------------------------------------------
     FRONTEND DEMO FORMS -> WHATSAPP HANDOFF
     ---------------------------------------------------------------------- */
  function initForms() {
    const uForm = document.getElementById("unitInquiryForm");
    if (uForm) {
      uForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const lang = getLang();
        const fb = document.getElementById("unitInquiryFeedback");
        const name = (uForm.querySelector("[name='guestName']")?.value || "").trim();
        const phone = (uForm.querySelector("[name='guestPhone']")?.value || "").trim();
        const date = (uForm.querySelector("[name='checkinDate']")?.value || "").trim();
        const nights = uForm.querySelector("[name='nights']")?.value || "1";
        const guests = uForm.querySelector("[name='guests']")?.value || "2";
        const note = (uForm.querySelector("[name='note']")?.value || "").trim();

        if (!name || !phone || !date) {
          fb.className = "form-msg is-open is-err";
          fb.textContent = t("detail.form.errReq", lang);
          return;
        }
        if (phone.replace(/\D/g, "").length < 9) {
          fb.className = "form-msg is-open is-err";
          fb.textContent = t("detail.form.errPhone", lang);
          return;
        }
        const u = window.SAVANA_UNITS && window.SAVANA_UNITS[currentUnit];
        const unitLabel = u ? u.name[lang] : "Savana Sembada";
        const text =
          lang === "en"
            ? "Hello Savana Sembada,\nUnit: " + unitLabel + "\nName: " + name + "\nWhatsApp: " + phone + "\nCheck-in: " + date + "\nNights: " + nights + "\nGuests: " + guests + (note ? "\nNotes: " + note : "")
            : "Halo Savana Sembada,\nUnit: " + unitLabel + "\nNama: " + name + "\nWhatsApp: " + phone + "\nCheck-in: " + date + "\nDurasi: " + nights + " malam\nTamu: " + guests + (note ? "\nCatatan: " + note : "");
        fb.className = "form-msg is-open is-ok";
        fb.innerHTML =
          '<strong style="display:block;margin-bottom:0.3rem;">' + t("detail.form.okTitle", lang) + '</strong>' +
          '<p style="margin:0 0 0.75rem 0;">' + t("detail.form.okDesc", lang) + '</p>' +
          '<a class="btn-s btn-cobalt btn-s-sm" target="_blank" rel="noopener noreferrer" href="' + waHref(text) + '">' + t("detail.form.okBtn", lang) + '</a>';
      });
    }

    const gForm = document.getElementById("villaContactForm");
    if (gForm) {
      gForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const lang = getLang();
        const fb = document.getElementById("villaContactFeedback");
        const name = (gForm.querySelector("[name='cName']")?.value || "").trim();
        const phone = (gForm.querySelector("[name='cPhone']")?.value || "").trim();
        const msg = (gForm.querySelector("[name='cMsg']")?.value || "").trim();
        if (!name || !phone || !msg) {
          fb.className = "form-msg is-open is-err";
          fb.textContent = lang === "en" ? "Please complete your name, WhatsApp number, and message." : "Mohon lengkapi nama, nomor WhatsApp, dan pesan Anda.";
          return;
        }
        const text =
          lang === "en"
            ? "Hello Savana Sembada,\nName: " + name + "\nWhatsApp: " + phone + "\nMessage: " + msg
            : "Halo Savana Sembada,\nNama: " + name + "\nWhatsApp: " + phone + "\nPesan: " + msg;
        fb.className = "form-msg is-open is-ok";
        fb.innerHTML =
          '<strong style="display:block;margin-bottom:0.3rem;">' + t("detail.form.okTitle", lang) + '</strong>' +
          '<p style="margin:0 0 0.75rem 0;">' + t("detail.form.okDesc", lang) + '</p>' +
          '<a class="btn-s btn-cobalt btn-s-sm" target="_blank" rel="noopener noreferrer" href="' + waHref(text) + '">' + t("detail.form.okBtn", lang) + '</a>';
      });
    }
  }

  /* ----------------------------------------------------------------------
     BACK TO TOP & SCROLL REVEAL
     ---------------------------------------------------------------------- */
  function initTopAndReveal() {
    const topBtn = document.getElementById("backToTopBtn");
    if (topBtn) {
      window.addEventListener("scroll", () => topBtn.classList.toggle("is-visible", window.scrollY > 360), { passive: true });
      topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const targets = document.querySelectorAll(".stage-reveal");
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
        img.style.background = "#1d4ed8";
        img.style.objectFit = "contain";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    readInitialUnit();
    initMobileNav();
    initLightbox();
    initFaq();
    initUnitFilter();
    initUnitSwitch();
    initServiceFilter();
    initForms();
    initTopAndReveal();
    initImgGuard();

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.addEventListener("click", () => setLang(b.dataset.lang));
    });

    applyLang(getLang());
  });
})();
