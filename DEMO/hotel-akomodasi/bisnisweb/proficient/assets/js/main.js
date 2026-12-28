/* ==========================================================================
   MORAE RESIDENCE — SCRIPT UTAMA (main.js)
   Fungsi:
   - Pengalih bahasa ID/EN persisten (localStorage) + pembaruan metadata aktif
   - Menu mobile responsif (keyboard Escape & focus handling)
   - Galeri interaktif Lightbox (Next/Prev/Keyboard/Counter/Bilingual caption)
   - Accordion FAQ aksesibel
   - Filter kategori kamar (pages/tipe-kamar.html)
   - Switcher detail kamar via URL query ?room=... (pages/detail-kamar.html)
   - Tab menu restoran (pages/restoran.html)
   - Validasi formulir demo frontend + tautan WhatsApp pre-filled
   - Tombol Back to Top, scroll animation (compositor-only), image fallback
   ========================================================================== */

(function () {
  "use strict";

  const CFG = window.MORAE_CONFIG || {
    whatsappNumber: "6281234567890",
    defaultLang: "id",
    storageKey: "morae_lang"
  };

  function getLang() {
    try {
      const saved = localStorage.getItem(CFG.storageKey);
      if (saved === "id" || saved === "en") return saved;
    } catch (_) {
      // Abaikan jika localStorage diblokir
    }
    return CFG.defaultLang || "id";
  }

  function t(key, lang) {
    const active = lang || getLang();
    const dict = (window.MORAE_I18N && window.MORAE_I18N[active]) || {};
    const fallback = (window.MORAE_I18N && window.MORAE_I18N.id) || {};
    return dict[key] !== undefined ? dict[key] : (fallback[key] !== undefined ? fallback[key] : key);
  }

  function assetPrefix() {
    return document.body.dataset.root || "";
  }

  function waUrl(message) {
    return "https://wa.me/" + CFG.whatsappNumber + "?text=" + encodeURIComponent(message);
  }

  /* ----------------------------------------------------------------------
     APPLY BILINGUAL TRANSLATIONS
     ---------------------------------------------------------------------- */
  function applyTranslations(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key, lang);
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

    // Update page title & meta description for active language
    const pageKey = document.body.dataset.page;
    if (pageKey) {
      const titleKey = "meta." + pageKey + ".title";
      const descKey = "meta." + pageKey + ".desc";
      const nextTitle = t(titleKey, lang);
      const nextDesc = t(descKey, lang);
      if (nextTitle !== titleKey) document.title = nextTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && nextDesc !== descKey) metaDesc.setAttribute("content", nextDesc);
    }

    // Sync WhatsApp quick links
    document.querySelectorAll("[data-wa-key]").forEach((link) => {
      const key = link.getAttribute("data-wa-key");
      const msg = t(key, lang);
      link.setAttribute("href", waUrl(msg));
    });

    // Sync active toggle buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    // Re-render dynamic data-driven modules
    renderRoomDetail(lang);
    renderRoomComparison(lang);
    renderRoomCards(lang);
    renderDiningMenu(lang);
    updateLightboxCaption(lang);
  }

  function setLang(lang) {
    if (lang !== "id" && lang !== "en") return;
    try {
      localStorage.setItem(CFG.storageKey, lang);
    } catch (_) {
      // Abaikan
    }
    applyTranslations(lang);
  }

  /* ----------------------------------------------------------------------
     MOBILE NAVIGATION DRAWER
     ---------------------------------------------------------------------- */
  function initMobileNav() {
    const btn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (!btn || !drawer) return;

    function closeMenu() {
      drawer.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", t("nav.menuOpen"));
      document.body.style.overflow = "";
    }

    btn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", t(open ? "nav.menuClose" : "nav.menuOpen"));
      document.body.style.overflow = open ? "hidden" : "";
    });

    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeMenu();
        btn.focus();
      }
    });
  }

  /* ----------------------------------------------------------------------
     INTERACTIVE GALLERY LIGHTBOX
     ---------------------------------------------------------------------- */
  let lightboxItems = [];
  let lightboxIndex = 0;

  function updateLightboxCaption(lang) {
    const lb = document.getElementById("moraeLightbox");
    if (!lb || !lb.classList.contains("is-open") || !lightboxItems.length) return;
    const current = lightboxItems[lightboxIndex];
    const cap = document.getElementById("lightboxCaption");
    const counter = document.getElementById("lightboxCounter");
    if (cap) cap.textContent = current.captionKey ? t(current.captionKey, lang) : current.caption;
    if (counter) counter.textContent = (lightboxIndex + 1) + " / " + lightboxItems.length;
  }

  function showLightbox(index) {
    const lb = document.getElementById("moraeLightbox");
    const img = document.getElementById("lightboxImg");
    if (!lb || !img || !lightboxItems.length) return;
    lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
    const item = lightboxItems[lightboxIndex];
    img.src = item.src;
    img.alt = item.captionKey ? t(item.captionKey) : item.caption;
    lb.classList.add("is-open");
    document.body.style.overflow = "hidden";
    updateLightboxCaption(getLang());
  }

  function closeLightbox() {
    const lb = document.getElementById("moraeLightbox");
    if (!lb) return;
    lb.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function initLightbox() {
    const triggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
    if (!triggers.length) return;

    // Ensure modal container exists
    let lb = document.getElementById("moraeLightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "moraeLightbox";
      lb.className = "lightbox-backdrop";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.setAttribute("aria-label", "Galeri foto Morae Residence");
      lb.innerHTML =
        '<div class="lightbox-dialog">' +
        '  <div class="lightbox-media"><img id="lightboxImg" src="" alt="" /></div>' +
        '  <div class="lightbox-bar">' +
        '    <div><div id="lightboxCaption" style="font-weight:700;font-size:0.95rem;"></div><div id="lightboxCounter" class="tabular-nums" style="font-size:0.8rem;opacity:0.75;margin-top:2px;"></div></div>' +
        '    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">' +
        '      <button type="button" id="lbPrev" class="lightbox-btn" data-i18n="common.prev">Sebelumnya</button>' +
        '      <button type="button" id="lbNext" class="lightbox-btn" data-i18n="common.next">Berikutnya</button>' +
        '      <button type="button" id="lbClose" class="lightbox-btn" data-i18n="common.close">Tutup</button>' +
        '    </div>' +
        '  </div>' +
        '</div>';
      document.body.appendChild(lb);
    }

    lightboxItems = triggers.map((el) => ({
      src: el.getAttribute("data-lightbox-src"),
      captionKey: el.getAttribute("data-lightbox-key") || "",
      caption: el.getAttribute("data-lightbox-caption") || ""
    }));

    triggers.forEach((el, idx) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        showLightbox(idx);
      });
    });

    const prevBtn = document.getElementById("lbPrev");
    const nextBtn = document.getElementById("lbNext");
    const closeBtn = document.getElementById("lbClose");
    if (prevBtn) prevBtn.addEventListener("click", () => showLightbox(lightboxIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showLightbox(lightboxIndex + 1));
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);

    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showLightbox(lightboxIndex - 1);
      if (e.key === "ArrowRight") showLightbox(lightboxIndex + 1);
    });
  }

  /* ----------------------------------------------------------------------
     FAQ ACCORDION
     ---------------------------------------------------------------------- */
  function initFaq() {
    document.querySelectorAll(".faq-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const panelId = trigger.getAttribute("aria-controls");
        const panel = document.getElementById(panelId);
        if (!panel) return;
        const expanded = trigger.getAttribute("aria-expanded") === "true";

        // Close sibling items inside same list
        const list = trigger.closest(".faq-list");
        if (list) {
          list.querySelectorAll(".faq-trigger").forEach((other) => {
            if (other !== trigger) {
              other.setAttribute("aria-expanded", "false");
              const p = document.getElementById(other.getAttribute("aria-controls"));
              if (p) p.classList.remove("is-open");
            }
          });
        }

        trigger.setAttribute("aria-expanded", expanded ? "false" : "true");
        panel.classList.toggle("is-open", !expanded);
      });
    });
  }

  /* ----------------------------------------------------------------------
     ROOM LIST & FILTER (index.html preview + pages/tipe-kamar.html)
     ---------------------------------------------------------------------- */
  let activeRoomFilter = "all";

  function renderRoomCards(lang) {
    const container = document.getElementById("roomCardsGrid");
    if (!container || !window.MORAE_ROOMS) return;
    const prefix = assetPrefix();
    const detailLinkPrefix = prefix + "pages/detail-kamar.html?room=";
    const isHome = container.dataset.limit === "4";
    const rooms = Object.values(window.MORAE_ROOMS).filter((r) => {
      if (isHome) return true;
      return activeRoomFilter === "all" || r.category === activeRoomFilter;
    });

    if (!rooms.length) {
      container.innerHTML =
        '<div class="frame-hard" style="padding:2rem;grid-column:1/-1;text-align:center;">' +
        t("rooms.empty", lang) +
        "</div>";
      return;
    }

    container.innerHTML = rooms
      .map((r, i) => {
        const cutClass = i % 2 === 0 ? "cutout-arch-tr" : "";
        return (
          '<article class="morae-card card-hover">' +
          '  <div class="media-frame aspect-4-3 ' + cutClass + '" style="border-bottom:2px solid var(--espresso);">' +
          '    <img src="' + prefix + 'assets/images/' + r.image + '" alt="' + r.name[lang] + '" loading="lazy" />' +
          '  </div>' +
          '  <div class="morae-card-body">' +
          '    <div class="meta-line" style="margin-bottom:0.55rem;">' +
          '      <span class="tabular-nums">' + r.area + '</span>' +
          '      <span class="meta-sep" aria-hidden="true">·</span>' +
          '      <span>' + r.guests[lang] + '</span>' +
          '    </div>' +
          '    <h3 style="font-size:1.3rem;margin-bottom:0.55rem;">' + r.name[lang] + '</h3>' +
          '    <p style="font-size:0.92rem;color:var(--espresso-soft);margin:0 0 1rem 0;">' + r.tagline[lang] + '</p>' +
          '    <div class="meta-line" style="margin-bottom:0.75rem;font-size:0.8rem;">' + r.bed[lang] + '</div>' +
          '    <div class="morae-card-footer">' +
          '      <div><span class="price-figure">' + r.price + '</span> <span style="font-size:0.8rem;color:var(--espresso-soft);">' + t("common.perNight", lang) + '</span></div>' +
          '      <a href="' + detailLinkPrefix + r.key + '" class="btn btn-primary btn-sm">' + t("common.viewDetail", lang) + '</a>' +
          '    </div>' +
          '  </div>' +
          '</article>'
        );
      })
      .join("");
  }

  function initRoomFilter() {
    const bar = document.getElementById("roomFilterBar");
    if (!bar) return;
    bar.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeRoomFilter = btn.dataset.filter || "all";
        bar.querySelectorAll(".filter-tab").forEach((b) => {
          const act = b === btn;
          b.classList.toggle("is-active", act);
          b.setAttribute("aria-pressed", act ? "true" : "false");
        });
        renderRoomCards(getLang());
      });
    });
  }

  function renderRoomComparison(lang) {
    const tbody = document.getElementById("roomComparisonBody");
    if (!tbody || !window.MORAE_ROOMS) return;
    const prefix = assetPrefix();
    tbody.innerHTML = Object.values(window.MORAE_ROOMS)
      .map((r) => {
        return (
          '<tr style="border-bottom:1px solid rgba(35,27,22,0.18);">' +
          '  <td style="padding:0.9rem 0.75rem;font-weight:700;"><a href="' + prefix + 'pages/detail-kamar.html?room=' + r.key + '" style="text-decoration:underline;">' + r.name[lang] + '</a></td>' +
          '  <td class="tabular-nums" style="padding:0.9rem 0.75rem;">' + r.area + '</td>' +
          '  <td style="padding:0.9rem 0.75rem;">' + r.guests[lang] + '</td>' +
          '  <td style="padding:0.9rem 0.75rem;">' + r.bed[lang] + '</td>' +
          '  <td class="tabular-nums" style="padding:0.9rem 0.75rem;font-weight:700;">' + r.price + '</td>' +
          '</tr>'
        );
      })
      .join("");
  }

  /* ----------------------------------------------------------------------
     ROOM DETAIL SWITCHER (pages/detail-kamar.html)
     ---------------------------------------------------------------------- */
  let currentRoomKey = "studio";

  function readInitialRoom() {
    const params = new URLSearchParams(window.location.search);
    const paramRoom = params.get("room");
    if (paramRoom && window.MORAE_ROOMS && window.MORAE_ROOMS[paramRoom]) {
      currentRoomKey = paramRoom;
    }
  }

  function renderRoomDetail(lang) {
    const root = document.getElementById("roomDetailRoot");
    if (!root || !window.MORAE_ROOMS) return;
    const room = window.MORAE_ROOMS[currentRoomKey] || window.MORAE_ROOMS.studio;
    const prefix = assetPrefix();

    // Sync switcher tabs
    document.querySelectorAll("[data-room-switch]").forEach((btn) => {
      const act = btn.getAttribute("data-room-switch") === room.key;
      btn.classList.toggle("is-active", act);
      btn.setAttribute("aria-pressed", act ? "true" : "false");
    });

    const elName = document.getElementById("detailRoomName");
    const elTag = document.getElementById("detailRoomTagline");
    const elDesc = document.getElementById("detailRoomDesc");
    const elArea = document.getElementById("detailSpecArea");
    const elGuests = document.getElementById("detailSpecGuests");
    const elBed = document.getElementById("detailSpecBed");
    const elView = document.getElementById("detailSpecView");
    const elRate = document.getElementById("detailSpecRate");
    const elMainImg = document.getElementById("detailMainImg");
    const elThumbs = document.getElementById("detailThumbs");
    const elAmen = document.getElementById("detailAmenities");
    const elPol = document.getElementById("detailPolicies");
    const elWaBtn = document.getElementById("detailDirectWa");

    if (elName) elName.textContent = room.name[lang];
    if (elTag) elTag.textContent = room.tagline[lang];
    if (elDesc) elDesc.textContent = room.desc[lang];
    if (elArea) elArea.textContent = room.area;
    if (elGuests) elGuests.textContent = room.guests[lang];
    if (elBed) elBed.textContent = room.bed[lang];
    if (elView) elView.textContent = room.view[lang];
    if (elRate) elRate.textContent = room.price + " " + t("common.perNight", lang);

    if (elMainImg) {
      elMainImg.src = prefix + "assets/images/" + room.gallery[0];
      elMainImg.alt = room.name[lang];
    }

    if (elThumbs) {
      elThumbs.innerHTML = room.gallery
        .map((imgName, idx) => {
          return (
            '<button type="button" class="frame-hard detail-thumb-btn" data-thumb-src="' + prefix + 'assets/images/' + imgName + '" style="padding:0;cursor:pointer;overflow:hidden;border-width:' + (idx === 0 ? "3px" : "2px") + ';border-color:' + (idx === 0 ? "var(--moss)" : "var(--espresso)") + ';">' +
            '  <img src="' + prefix + 'assets/images/' + imgName + '" alt="' + room.name[lang] + ' - ' + (idx + 1) + '" style="width:100%;aspect-ratio:4/3;object-fit:cover;" loading="lazy" />' +
            '</button>'
          );
        })
        .join("");
      elThumbs.querySelectorAll(".detail-thumb-btn").forEach((tb) => {
        tb.addEventListener("click", () => {
          if (elMainImg) elMainImg.src = tb.getAttribute("data-thumb-src");
          elThumbs.querySelectorAll(".detail-thumb-btn").forEach((o) => {
            o.style.borderWidth = "2px";
            o.style.borderColor = "var(--espresso)";
          });
          tb.style.borderWidth = "3px";
          tb.style.borderColor = "var(--moss)";
        });
      });
    }

    if (elAmen) {
      elAmen.innerHTML = room.amenities[lang]
        .map((item) => '<li style="padding:0.4rem 0;border-bottom:1px solid rgba(35,27,22,0.14);">' + item + "</li>")
        .join("");
    }

    if (elPol) {
      elPol.innerHTML = room.policies[lang]
        .map((item) => '<li style="padding:0.4rem 0;border-bottom:1px solid rgba(35,27,22,0.14);">' + item + "</li>")
        .join("");
    }

    if (elWaBtn) {
      const msg =
        lang === "en"
          ? "Hello Morae Residence, I would like to check availability for " + room.name.en + " (" + room.price + "/night)."
          : "Halo Morae Residence, saya ingin menanyakan ketersediaan kamar " + room.name.id + " (" + room.price + "/malam).";
      elWaBtn.setAttribute("href", waUrl(msg));
    }
  }

  function initRoomDetailSwitch() {
    document.querySelectorAll("[data-room-switch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-room-switch");
        if (window.MORAE_ROOMS && window.MORAE_ROOMS[key]) {
          currentRoomKey = key;
          const url = new URL(window.location.href);
          url.searchParams.set("room", key);
          window.history.replaceState({}, "", url.toString());
          renderRoomDetail(getLang());
        }
      });
    });
  }

  /* ----------------------------------------------------------------------
     DINING MENU TABS (pages/restoran.html)
     ---------------------------------------------------------------------- */
  let activeMenuTab = "breakfast";

  function renderDiningMenu(lang) {
    const list = document.getElementById("diningMenuList");
    if (!list || !window.MORAE_MENU) return;
    const items = window.MORAE_MENU[activeMenuTab] || [];
    list.innerHTML = items
      .map((item) => {
        return (
          '<div class="menu-row">' +
          '  <div>' +
          '    <h3 style="font-size:1.08rem;margin-bottom:0.25rem;">' + item.name[lang] + '</h3>' +
          '    <p style="margin:0;font-size:0.88rem;color:var(--espresso-soft);">' + item.desc[lang] + '</p>' +
          '  </div>' +
          '  <span class="tabular-nums" style="font-weight:700;white-space:nowrap;font-family:var(--font-display);">' + item.price + '</span>' +
          '</div>'
        );
      })
      .join("");
  }

  function initDiningTabs() {
    const bar = document.getElementById("diningTabBar");
    if (!bar) return;
    bar.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMenuTab = btn.dataset.menuTab || "breakfast";
        bar.querySelectorAll(".filter-tab").forEach((b) => {
          const act = b === btn;
          b.classList.toggle("is-active", act);
          b.setAttribute("aria-pressed", act ? "true" : "false");
        });
        renderDiningMenu(getLang());
      });
    });
  }

  /* ----------------------------------------------------------------------
     DEMO INQUIRY FORMS (Client-side validation + WhatsApp handoff)
     ---------------------------------------------------------------------- */
  function initForms() {
    const resForm = document.getElementById("roomInquiryForm");
    if (resForm) {
      resForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const lang = getLang();
        const fb = document.getElementById("roomInquiryFeedback");
        const name = (resForm.querySelector("[name='guestName']")?.value || "").trim();
        const phone = (resForm.querySelector("[name='guestPhone']")?.value || "").trim();
        const checkin = (resForm.querySelector("[name='checkinDate']")?.value || "").trim();
        const nights = resForm.querySelector("[name='nights']")?.value || "1";
        const guests = resForm.querySelector("[name='guests']")?.value || "2";
        const note = (resForm.querySelector("[name='note']")?.value || "").trim();
        const digits = phone.replace(/\D/g, "");

        if (!name || !phone || !checkin) {
          fb.className = "form-feedback is-visible is-error";
          fb.textContent = t("detail.form.errRequired", lang);
          return;
        }
        if (digits.length < 9) {
          fb.className = "form-feedback is-visible is-error";
          fb.textContent = t("detail.form.errPhone", lang);
          return;
        }

        const room = (window.MORAE_ROOMS && window.MORAE_ROOMS[currentRoomKey]) || null;
        const roomLabel = room ? room.name[lang] : "Morae Residence";
        const waText =
          lang === "en"
            ? "Hello Morae Residence,\nI would like to inquire about:\n- Room: " + roomLabel + "\n- Name: " + name + "\n- Phone: " + phone + "\n- Check-in: " + checkin + "\n- Nights: " + nights + "\n- Guests: " + guests + (note ? "\n- Notes: " + note : "")
            : "Halo Morae Residence,\nSaya ingin menanyakan ketersediaan:\n- Kamar: " + roomLabel + "\n- Nama: " + name + "\n- WhatsApp: " + phone + "\n- Check-in: " + checkin + "\n- Durasi: " + nights + " malam\n- Tamu: " + guests + (note ? "\n- Catatan: " + note : "");

        fb.className = "form-feedback is-visible is-success";
        fb.innerHTML =
          '<strong style="display:block;margin-bottom:0.35rem;">' + t("detail.form.okTitle", lang) + '</strong>' +
          '<p style="margin:0 0 0.85rem 0;font-size:0.88rem;">' + t("detail.form.okDesc", lang) + '</p>' +
          '<a class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer" href="' + waUrl(waText) + '">' + t("detail.form.okWa", lang) + '</a>';
      });
    }

    const genForm = document.getElementById("generalInquiryForm");
    if (genForm) {
      genForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const lang = getLang();
        const fb = document.getElementById("generalInquiryFeedback");
        const name = (genForm.querySelector("[name='contactName']")?.value || "").trim();
        const phone = (genForm.querySelector("[name='contactPhone']")?.value || "").trim();
        const topic = (genForm.querySelector("[name='contactTopic']")?.value || "").trim();
        const msg = (genForm.querySelector("[name='contactMsg']")?.value || "").trim();

        if (!name || !phone || !msg) {
          fb.className = "form-feedback is-visible is-error";
          fb.textContent =
            lang === "en"
              ? "Please fill in your name, WhatsApp number, and message."
              : "Mohon lengkapi nama, nomor WhatsApp, dan pesan Anda.";
          return;
        }

        const waText =
          lang === "en"
            ? "Hello Morae Residence,\nTopic: " + topic + "\nName: " + name + "\nPhone: " + phone + "\nMessage: " + msg
            : "Halo Morae Residence,\nTopik: " + topic + "\nNama: " + name + "\nWhatsApp: " + phone + "\nPesan: " + msg;

        fb.className = "form-feedback is-visible is-success";
        fb.innerHTML =
          '<strong style="display:block;margin-bottom:0.35rem;">' + t("detail.form.okTitle", lang) + '</strong>' +
          '<p style="margin:0 0 0.85rem 0;font-size:0.88rem;">' + t("detail.form.okDesc", lang) + '</p>' +
          '<a class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer" href="' + waUrl(waText) + '">' + t("detail.form.okWa", lang) + '</a>';
      });
    }
  }

  /* ----------------------------------------------------------------------
     BACK TO TOP & SCROLL REVEAL
     ---------------------------------------------------------------------- */
  function initBackToTop() {
    const btn = document.getElementById("backToTopBtn");
    if (!btn) return;
    window.addEventListener("scroll", () => {
      btn.classList.toggle("is-visible", window.scrollY > 360);
    }, { passive: true });
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function initScrollReveal() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = document.querySelectorAll(".reveal");
    if (!els.length || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("js-anim");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    els.forEach((el) => io.observe(el));

    // Safety fallback so nothing remains hidden
    setTimeout(() => {
      els.forEach((el) => el.classList.add("is-in"));
    }, 1200);
  }

  /* ----------------------------------------------------------------------
     IMAGE FALLBACK GUARD
     ---------------------------------------------------------------------- */
  function initImageFallback() {
    document.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = "1";
        img.style.backgroundColor = "#3f523e";
        img.style.objectFit = "contain";
      });
    });
  }

  /* ----------------------------------------------------------------------
     BOOT
     ---------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    readInitialRoom();
    initMobileNav();
    initLightbox();
    initFaq();
    initRoomFilter();
    initRoomDetailSwitch();
    initDiningTabs();
    initForms();
    initBackToTop();
    initScrollReveal();
    initImageFallback();

    // Wire language buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });

    // Apply initial language (ID default, persists via localStorage)
    applyTranslations(getLang());
  });
})();
