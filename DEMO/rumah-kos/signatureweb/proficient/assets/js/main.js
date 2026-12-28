/* ==========================================================================
   KOS TUMBUH — VANILLA JS CONTROLLER
   Bilingual engine, nav/dropdown/drawer, room catalog, room detail,
   pricing tabs + estimator, availability roster + form, gallery lightbox,
   testimonial slider, FAQ accordion.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "kt_lang";
  const ROOT = document.body.dataset.root || "";
  const IMG_DIR = ROOT + "assets/images/";

  function getLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "id") return saved;
    } catch (_) {}
    return "id";
  }

  let lang = getLang();

  function t(key) {
    const dict = (window.KT_I18N && window.KT_I18N[lang]) || {};
    return dict[key] !== undefined ? dict[key] : key;
  }

  function formatIDR(n) {
    return "Rp " + Math.round(n).toLocaleString("id-ID");
  }

  function waUrl(msg) {
    return "https://wa.me/" + window.KT_DATA.brand.whatsappNumber + "?text=" + encodeURIComponent(msg);
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function statusBadge(status) {
    const cls = status === "open" ? "status-label--open" : status === "ask" ? "status-label--ask" : "status-label--full";
    const key = status === "open" ? "common.stOpen" : status === "ask" ? "common.stAsk" : "common.stFull";
    return `<span class="status-label ${cls}">${t(key)}</span>`;
  }

  /* 1. BILINGUAL SWITCH */
  function applyLang(next) {
    lang = next === "en" ? "en" : "id";
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
    document.documentElement.lang = lang;

    const pk = document.body.dataset.page;
    if (pk && window.KT_I18N[lang]["meta." + pk + ".title"]) {
      document.title = t("meta." + pk + ".title");
      const md = document.querySelector('meta[name="description"]');
      if (md) md.setAttribute("content", t("meta." + pk + ".desc"));
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (window.KT_I18N[lang][k] !== undefined) el.textContent = t(k);
    });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
      const k = el.getAttribute("data-i18n-ph");
      if (window.KT_I18N[lang][k] !== undefined) el.setAttribute("placeholder", t(k));
    });
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-brand-addr]").forEach((el) => {
      el.textContent = window.KT_DATA.brand.address[lang];
    });
    document.querySelectorAll("[data-brand-hours]").forEach((el) => {
      el.textContent = window.KT_DATA.brand.hours[lang];
    });
    document.querySelectorAll(".lang-switch").forEach((el) => {
      el.setAttribute("aria-label", lang === "en" ? "Select language" : "Pilih bahasa");
    });
    document.querySelectorAll(".mobile-drawer__close").forEach((el) => {
      el.setAttribute("aria-label", lang === "en" ? "Close menu" : "Tutup menu");
    });

    const msg =
      lang === "en"
        ? "Hello Kos Tumbuh, I would like to ask about room availability (demo)."
        : "Halo Kos Tumbuh, saya ingin menanyakan ketersediaan kamar (demo).";
    document.querySelectorAll("[data-wa-default]").forEach((a) => a.setAttribute("href", waUrl(msg)));

    document.dispatchEvent(new CustomEvent("kt:lang", { detail: { lang } }));
  }

  function initLang() {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => applyLang(btn.getAttribute("data-lang-btn")));
    });
  }

  /* 2. CHROME (HEADER, DROPDOWN, DRAWER, TOP BUTTON, REVEAL) */
  function initChrome() {
    const header = document.querySelector(".site-header");
    const topBtn = document.querySelector(".fab-top");
    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 20);
      if (topBtn) topBtn.classList.toggle("is-visible", y > 380);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    if (topBtn) topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    document.querySelectorAll(".nav-dropdown").forEach((dd) => {
      const trig = dd.querySelector(".nav-dropdown__trigger");
      if (!trig) return;
      trig.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = dd.classList.toggle("is-open");
        trig.setAttribute("aria-expanded", String(open));
      });
    });
    document.addEventListener("click", () => {
      document.querySelectorAll(".nav-dropdown.is-open").forEach((dd) => {
        dd.classList.remove("is-open");
        const trig = dd.querySelector(".nav-dropdown__trigger");
        if (trig) trig.setAttribute("aria-expanded", "false");
      });
    });

    const drawer = document.querySelector(".mobile-drawer");
    const openBtn = document.querySelector("[data-drawer-open]");
    if (drawer && openBtn) {
      const setOpen = (state) => {
        drawer.classList.toggle("is-open", state);
        drawer.setAttribute("aria-hidden", String(!state));
        openBtn.setAttribute("aria-expanded", String(state));
        document.body.style.overflow = state ? "hidden" : "";
      };
      openBtn.addEventListener("click", () => setOpen(true));
      drawer.querySelectorAll("[data-drawer-close]").forEach((el) => el.addEventListener("click", () => setOpen(false)));
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("is-open")) setOpen(false);
      });
    }

    document.documentElement.classList.add("js-ready");
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && reveals.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      reveals.forEach((el) => io.observe(el));
      setTimeout(() => reveals.forEach((el) => el.classList.add("is-visible")), 1300);
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* 3. ROOM CARD HELPER */
  function roomCardHTML(r, href) {
    return `
      <article class="room-card">
        <a href="${href}" class="room-card__media" aria-label="${esc(r.title[lang])}">
          <img src="${IMG_DIR + r.image}" alt="${esc(r.title[lang])}" loading="lazy" width="600" height="450">
        </a>
        <div class="room-card__body">
          <div class="meta-line">
            <span>${esc(r.code)}</span>
            <span aria-hidden="true">·</span>
            <span>${lang === "en" ? "Floor" : "Lantai"} ${esc(r.floor)}</span>
            <span aria-hidden="true">·</span>
            ${statusBadge(r.availability)}
          </div>
          <h3 class="room-card__title"><a href="${href}">${esc(r.title[lang])}</a></h3>
          <p class="mb-0" style="font-size:0.89rem;color:var(--charcoal-muted);">${esc(r.subtitle[lang])}</p>
          <div class="room-card__specs">
            <div><strong>${r.size} m²</strong><span>${t("common.size")}</span></div>
            <div><strong>${esc(r.capacity[lang])}</strong><span>${t("common.cap")}</span></div>
            <div><strong>${lang === "en" ? "Ensuite" : "Dalam"}</strong><span>${t("common.bath")}</span></div>
          </div>
          <div class="room-card__foot">
            <span class="price-tag">${formatIDR(r.priceMonthly)}</span>
            <a href="${href}" class="text-link">${t("common.viewDetail")} <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </article>
    `;
  }

  function initHomeRooms() {
    const grid = document.getElementById("home-rooms-grid");
    if (!grid) return;
    const render = () => {
      const picks = [window.KT_DATA.rooms[0], window.KT_DATA.rooms[2], window.KT_DATA.rooms[3]];
      grid.innerHTML = picks.map((r) => roomCardHTML(r, "pages/detail-kamar.html?id=" + r.id)).join("");
    };
    render();
    document.addEventListener("kt:lang", render);
  }

  /* 4. ROOM TYPES PAGE FILTER + MATRIX */
  function initRoomTypes() {
    const grid = document.getElementById("rooms-grid");
    if (!grid) return;
    const countEl = document.getElementById("rooms-count");
    const tblBody = document.getElementById("rooms-matrix-body");
    const btns = document.querySelectorAll("[data-room-cat]");
    let cat = "all";

    const render = () => {
      btns.forEach((b) => {
        const active = b.getAttribute("data-room-cat") === cat;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      const list = window.KT_DATA.rooms.filter((r) => cat === "all" || r.category === cat);
      if (countEl) {
        const lbl = lang === "en" ? (list.length === 1 ? "type shown" : "types shown") : t("tipe.count");
        countEl.textContent = `${list.length} ${lbl}`;
      }
      grid.innerHTML = list.map((r) => roomCardHTML(r, "detail-kamar.html?id=" + r.id)).join("");
      if (tblBody) {
        tblBody.innerHTML = window.KT_DATA.rooms
          .map(
            (r) => `
          <tr>
            <td><strong><a href="detail-kamar.html?id=${r.id}" style="color:var(--plum);">${esc(r.title[lang])}</a></strong></td>
            <td class="tabular">${r.size} m²</td>
            <td>${esc(r.bath[lang])}</td>
            <td>${esc(r.capacity[lang])}</td>
            <td class="tabular"><strong>${formatIDR(r.priceMonthly)}</strong></td>
            <td>${statusBadge(r.availability)}</td>
          </tr>
        `
          )
          .join("");
      }
    };
    btns.forEach((b) =>
      b.addEventListener("click", () => {
        cat = b.getAttribute("data-room-cat");
        render();
      })
    );
    render();
    document.addEventListener("kt:lang", render);
  }

  /* 5. ROOM DETAIL PAGE */
  function initRoomDetail() {
    const root = document.getElementById("room-detail-root");
    if (!root) return;
    const switcher = document.getElementById("room-switcher");
    const related = document.getElementById("room-related");
    const params = new URLSearchParams(window.location.search);
    let roomId = params.get("id") || window.KT_DATA.rooms[2].id;
    let activeTab = "info";
    let imgIdx = 0;

    const getRoom = () => window.KT_DATA.rooms.find((r) => r.id === roomId) || window.KT_DATA.rooms[0];

    const render = () => {
      const r = getRoom();
      if (imgIdx >= r.gallery.length) imgIdx = 0;
      if (switcher) {
        switcher.innerHTML = window.KT_DATA.rooms
          .map((x) => `<option value="${x.id}" ${x.id === r.id ? "selected" : ""}>${esc(x.code)} — ${esc(x.title[lang])} (${formatIDR(x.priceMonthly)})</option>`)
          .join("");
      }

      let tabContent = "";
      if (activeTab === "info") {
        tabContent = `
          <p style="max-width:66ch;color:var(--charcoal-muted);">${esc(r.summary[lang])}</p>
          <div class="grid-4 mt-3">
            <div><div style="font-size:0.78rem;color:var(--charcoal-muted);">${t("detail.lblFloor")}</div><strong>${esc(r.floor)}</strong></div>
            <div><div style="font-size:0.78rem;color:var(--charcoal-muted);">${t("detail.lblCap")}</div><strong>${esc(r.capacity[lang])}</strong></div>
            <div><div style="font-size:0.78rem;color:var(--charcoal-muted);">${t("detail.lblDep")}</div><strong class="tabular">${formatIDR(r.deposit)}</strong></div>
            <div><div style="font-size:0.78rem;color:var(--charcoal-muted);">${t("detail.lblStatus")}</div>${statusBadge(r.availability)}</div>
          </div>
        `;
      } else if (activeTab === "spec") {
        tabContent = `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>${t("detail.colItem")}</th><th>${t("detail.colDesc")}</th></tr></thead>
              <tbody>${r.specs[lang].map(([k, v]) => `<tr><th scope="row" style="width:32%;">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody>
            </table>
          </div>
        `;
      } else {
        tabContent = `<div class="note-box">${esc(t("detail.termsText"))}</div>`;
      }

      const msg =
        lang === "en"
          ? `Hello Kos Tumbuh, I would like to confirm availability for ${r.title[lang]} (${formatIDR(r.priceMonthly)}/month).`
          : `Halo Kos Tumbuh, saya ingin mengonfirmasi ketersediaan ${r.title[lang]} (${formatIDR(r.priceMonthly)}/bulan).`;

      root.innerHTML = `
        <div class="stagger-grid">
          <div>
            <div class="media-rounded" style="aspect-ratio:4/3;">
              <img src="${IMG_DIR + r.gallery[imgIdx]}" alt="${esc(r.title[lang])}">
            </div>
            <div class="thumb-row">
              ${r.gallery
                .map(
                  (f, i) =>
                    `<button type="button" class="thumb-btn ${i === imgIdx ? "is-active" : ""}" data-rthumb="${i}" aria-label="${esc(r.title[lang])} ${i + 1}">
                      <img src="${IMG_DIR + f}" alt="${esc(r.title[lang])} ${i + 1}">
                    </button>`
                )
                .join("")}
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:16px;">
            <div class="meta-line"><span>${esc(r.code)}</span><span>·</span>${statusBadge(r.availability)}</div>
            <h2 class="display-lg">${esc(r.title[lang])}</h2>
            <div class="display-md tabular" style="color:var(--plum);">${formatIDR(r.priceMonthly)} <span style="font-size:0.9rem;font-weight:500;color:var(--charcoal-muted);">${t("common.perMonth")}</span></div>
            <p class="lead">${esc(r.subtitle[lang])}</p>
            <div class="room-card__specs">
              <div><strong>${r.size} m²</strong><span>${t("common.size")}</span></div>
              <div><strong>${esc(r.capacity[lang])}</strong><span>${t("common.cap")}</span></div>
              <div><strong>${esc(r.bath[lang])}</strong><span>${t("common.bath")}</span></div>
            </div>
            <div class="flex-row mt-1">
              <a class="btn btn-plum" href="${waUrl(msg)}" target="_blank" rel="noopener noreferrer">${t("detail.ctaWa")}</a>
              <a class="btn btn-outline" href="harga-sewa.html?kamar=${r.id}">${t("detail.ctaCalc")}</a>
              <a class="btn btn-outline" href="ketersediaan.html">${t("detail.ctaAvail")}</a>
            </div>
          </div>
        </div>
        <div class="mt-5">
          <div class="filter-group mb-2" role="tablist">
            <button type="button" class="tab-btn ${activeTab === "info" ? "is-active" : ""}" data-rtab="info" role="tab" aria-selected="${activeTab === "info"}">${t("detail.tabInfo")}</button>
            <button type="button" class="tab-btn ${activeTab === "spec" ? "is-active" : ""}" data-rtab="spec" role="tab" aria-selected="${activeTab === "spec"}">${t("detail.tabSpec")}</button>
            <button type="button" class="tab-btn ${activeTab === "terms" ? "is-active" : ""}" data-rtab="terms" role="tab" aria-selected="${activeTab === "terms"}">${t("detail.tabTerms")}</button>
          </div>
          <div class="calc-panel">${tabContent}</div>
        </div>
      `;

      root.querySelectorAll("[data-rthumb]").forEach((b) =>
        b.addEventListener("click", () => {
          imgIdx = Number(b.getAttribute("data-rthumb"));
          render();
        })
      );
      root.querySelectorAll("[data-rtab]").forEach((b) =>
        b.addEventListener("click", () => {
          activeTab = b.getAttribute("data-rtab");
          render();
        })
      );

      if (related) {
        related.innerHTML = window.KT_DATA.rooms
          .filter((x) => x.id !== r.id)
          .slice(0, 3)
          .map((x) => roomCardHTML(x, "detail-kamar.html?id=" + x.id))
          .join("");
      }
    };

    if (switcher) {
      switcher.addEventListener("change", () => {
        roomId = switcher.value;
        imgIdx = 0;
        const url = new URL(window.location.href);
        url.searchParams.set("id", roomId);
        window.history.replaceState({}, "", url.toString());
        render();
      });
    }
    render();
    document.addEventListener("kt:lang", render);
  }

  /* 6. PRICING TABLE TOGGLE + RENT ESTIMATOR */
  function initPricing() {
    const tbl = document.getElementById("pricing-body");
    const periodBtns = document.querySelectorAll("[data-price-mode]");
    const roomSel = document.getElementById("calc-room");
    const perSel = document.getElementById("calc-period");
    const carChk = document.getElementById("calc-car");
    if (!tbl && !roomSel) return;

    let mode = "month";
    const params = new URLSearchParams(window.location.search);

    const renderTable = () => {
      periodBtns.forEach((b) => {
        const active = b.getAttribute("data-price-mode") === mode;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      if (!tbl) return;
      tbl.innerHTML = window.KT_DATA.rooms
        .map((r) => {
          const val = mode === "year" ? r.priceAnnual : r.priceMonthly;
          const unit = mode === "year" ? (lang === "en" ? "/ year" : "/ tahun") : t("common.perMonth");
          return `
          <tr>
            <td><strong><a href="detail-kamar.html?id=${r.id}" style="color:var(--plum);">${esc(r.title[lang])}</a></strong></td>
            <td class="tabular"><strong>${formatIDR(val)}</strong> <span style="font-size:0.8rem;color:var(--charcoal-muted);">${unit}</span></td>
            <td class="tabular">${formatIDR(r.deposit)}</td>
            <td style="font-size:0.85rem;color:var(--charcoal-muted);">${t("harga.incTxt")}</td>
          </tr>
        `;
        })
        .join("");
    };

    const populateRoomSelect = () => {
      if (!roomSel) return;
      const cur = roomSel.value || params.get("kamar") || "deluxe-16";
      roomSel.innerHTML = window.KT_DATA.rooms
        .map((r) => `<option value="${r.id}" ${r.id === cur ? "selected" : ""}>${esc(r.title[lang])} — ${formatIDR(r.priceMonthly)}/bln</option>`)
        .join("");
    };

    const compute = () => {
      if (!roomSel || !perSel) return;
      const r = window.KT_DATA.rooms.find((x) => x.id === roomSel.value) || window.KT_DATA.rooms[0];
      const months = Number(perSel.value) || 1;
      const baseRent = months === 12 ? r.priceAnnual : r.priceMonthly * months;
      const parkFee = carChk && carChk.checked ? 200000 * months : 0;
      const dep = r.deposit;
      document.getElementById("out-rent").textContent = formatIDR(baseRent);
      document.getElementById("out-park").textContent = formatIDR(parkFee);
      document.getElementById("out-dep").textContent = formatIDR(dep);
      document.getElementById("out-total").textContent = formatIDR(baseRent + parkFee + dep);
    };

    periodBtns.forEach((b) =>
      b.addEventListener("click", () => {
        mode = b.getAttribute("data-price-mode");
        renderTable();
      })
    );
    if (roomSel) roomSel.addEventListener("change", compute);
    if (perSel) perSel.addEventListener("change", compute);
    if (carChk) carChk.addEventListener("change", compute);

    populateRoomSelect();
    renderTable();
    compute();
    document.addEventListener("kt:lang", () => {
      populateRoomSelect();
      renderTable();
      compute();
    });
  }

  /* 7. GALLERY + LIGHTBOX (14 EXACT ASSETS) */
  function initGallery() {
    const grid = document.getElementById("kt-gallery-grid");
    if (!grid) return;
    const btns = document.querySelectorAll("[data-gal-cat]");
    const countEl = document.getElementById("kt-gallery-count");
    const lb = document.getElementById("lightbox");
    const lbImg = document.getElementById("lb-img");
    const lbTitle = document.getElementById("lb-title");
    const lbMeta = document.getElementById("lb-meta");
    const lbCount = document.getElementById("lb-count");

    let activeCat = "all";
    let items = [];
    let idx = 0;

    const showLb = () => {
      const it = items[idx];
      if (!it || !lb) return;
      lbImg.src = IMG_DIR + it.file;
      lbImg.alt = it.title[lang];
      lbTitle.textContent = it.title[lang];
      lbMeta.textContent = it.meta[lang];
      lbCount.textContent = `${idx + 1} / ${items.length}`;
    };

    const openLb = (i) => {
      idx = i;
      showLb();
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    };
    const closeLb = () => {
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };

    const render = () => {
      btns.forEach((b) => {
        const active = b.getAttribute("data-gal-cat") === activeCat;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      items = window.KT_DATA.gallery.filter((g) => activeCat === "all" || g.cat === activeCat);
      if (countEl) {
        const lbl = lang === "en" ? (items.length === 1 ? "asset shown" : "assets shown") : t("gal.countSuffix");
        countEl.textContent = `${items.length} ${lbl}`;
      }
      grid.innerHTML = items
        .map((g, i) => {
          const span = g.span === "wide" ? "gallery-tile--wide" : g.span === "half" ? "gallery-tile--half" : "";
          return `
            <button type="button" class="gallery-tile ${span}" data-lb-open="${i}" aria-label="${esc(g.title[lang])}">
              <img src="${IMG_DIR + g.file}" alt="${esc(g.title[lang])}" loading="lazy">
              <div class="gallery-tile__cap">
                <div>
                  <div class="gallery-tile__title">${esc(g.title[lang])}</div>
                  <div class="gallery-tile__meta">${esc(g.meta[lang])}</div>
                </div>
                <span aria-hidden="true">↗</span>
              </div>
            </button>
          `;
        })
        .join("");
      grid.querySelectorAll("[data-lb-open]").forEach((b) =>
        b.addEventListener("click", () => openLb(Number(b.getAttribute("data-lb-open"))))
      );
    };

    btns.forEach((b) =>
      b.addEventListener("click", () => {
        activeCat = b.getAttribute("data-gal-cat");
        render();
      })
    );
    if (lb) {
      lb.querySelector("[data-lb-close]").addEventListener("click", closeLb);
      lb.querySelector("[data-lb-prev]").addEventListener("click", () => {
        idx = (idx - 1 + items.length) % items.length;
        showLb();
      });
      lb.querySelector("[data-lb-next]").addEventListener("click", () => {
        idx = (idx + 1) % items.length;
        showLb();
      });
      lb.addEventListener("click", (e) => {
        if (e.target === lb) closeLb();
      });
      document.addEventListener("keydown", (e) => {
        if (!lb.classList.contains("is-open")) return;
        if (e.key === "Escape") closeLb();
        if (e.key === "ArrowLeft") {
          idx = (idx - 1 + items.length) % items.length;
          showLb();
        }
        if (e.key === "ArrowRight") {
          idx = (idx + 1) % items.length;
          showLb();
        }
      });
    }

    render();
    document.addEventListener("kt:lang", () => {
      render();
      if (lb && lb.classList.contains("is-open")) showLb();
    });
  }

  /* 8. TESTIMONIAL SLIDER */
  function initTestimonials() {
    const wrap = document.getElementById("kt-testi");
    if (!wrap) return;
    const q = wrap.querySelector("#kt-t-quote");
    const n = wrap.querySelector("#kt-t-name");
    const r = wrap.querySelector("#kt-t-role");
    const ix = wrap.querySelector("#kt-t-idx");
    const list = window.KT_DATA.testimonials;
    let i = 0;
    const render = () => {
      const it = list[i];
      q.textContent = `“${it.quote[lang]}”`;
      n.textContent = it.name;
      r.textContent = it.role[lang];
      ix.textContent = `0${i + 1} / 0${list.length}`;
    };
    wrap.querySelector("[data-t-prev]").addEventListener("click", () => {
      i = (i - 1 + list.length) % list.length;
      render();
    });
    wrap.querySelector("[data-t-next]").addEventListener("click", () => {
      i = (i + 1) % list.length;
      render();
    });
    render();
    document.addEventListener("kt:lang", render);
  }

  /* 9. FAQ ACCORDION */
  function initFAQ() {
    const root = document.getElementById("kt-faq");
    if (!root) return;
    let open = 0;
    const render = () => {
      root.innerHTML = window.KT_DATA.faqs
        .map(
          (f, i) => `
        <div class="faq-item ${i === open ? "is-open" : ""}">
          <button type="button" class="faq-trigger" aria-expanded="${i === open}" data-faq="${i}">
            <span>${esc(f.q[lang])}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </button>
          <div class="faq-panel"><p class="mb-0">${esc(f.a[lang])}</p></div>
        </div>
      `
        )
        .join("");
      root.querySelectorAll("[data-faq]").forEach((b) =>
        b.addEventListener("click", () => {
          const i = Number(b.getAttribute("data-faq"));
          open = open === i ? -1 : i;
          render();
        })
      );
    };
    render();
    document.addEventListener("kt:lang", render);
  }

  /* 10. AVAILABILITY ROSTER + SURVEY FORM */
  function initAvailability() {
    const tbody = document.getElementById("avail-body");
    const btns = document.querySelectorAll("[data-avail-filter]");
    const form = document.getElementById("survey-form");
    if (!tbody && !form) return;

    let filter = "all";
    const renderRoster = () => {
      btns.forEach((b) => {
        const active = b.getAttribute("data-avail-filter") === filter;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      if (!tbody) return;
      const rows = window.KT_DATA.unitsRoster.filter((u) => filter === "all" || u.status === filter);
      tbody.innerHTML = rows
        .map((u) => {
          const r = window.KT_DATA.rooms.find((x) => x.id === u.typeId);
          return `
          <tr>
            <td class="tabular"><strong>${esc(u.unit)}</strong></td>
            <td><a href="detail-kamar.html?id=${u.typeId}" style="color:var(--plum);font-weight:600;">${esc(r ? r.title[lang] : u.typeId)}</a></td>
            <td class="tabular">${esc(u.floor)}</td>
            <td class="tabular">${esc(u.price)}</td>
            <td>${statusBadge(u.status)}</td>
            <td style="font-size:0.85rem;color:var(--charcoal-muted);">${esc(lang === "en" ? u.noteEn : u.noteId)}</td>
          </tr>
        `;
        })
        .join("");
    };
    btns.forEach((b) =>
      b.addEventListener("click", () => {
        filter = b.getAttribute("data-avail-filter");
        renderRoster();
      })
    );
    renderRoster();

    if (form) {
      const roomSel = document.getElementById("sf-room");
      const fillRoomOpts = () => {
        const cur = roomSel.value;
        roomSel.innerHTML =
          `<option value="">${t("form.roomPh")}</option>` +
          window.KT_DATA.rooms.map((r) => `<option value="${esc(r.title[lang])}" ${cur === r.title[lang] ? "selected" : ""}>${esc(r.title[lang])} (${formatIDR(r.priceMonthly)})</option>`).join("");
      };
      fillRoomOpts();
      document.addEventListener("kt:lang", () => {
        renderRoster();
        fillRoomOpts();
      });

      const notice = document.getElementById("sf-notice");
      const setErr = (id, m) => {
        const el = document.getElementById(id);
        if (el) el.textContent = m;
      };
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("sf-name").value.trim();
        const phone = document.getElementById("sf-phone").value.trim();
        const room = roomSel.value;
        const date = document.getElementById("sf-date").value;
        const note = document.getElementById("sf-note").value.trim();

        let ok = true;
        setErr("err-sf-name", "");
        setErr("err-sf-phone", "");
        setErr("err-sf-room", "");
        if (name.length < 2) {
          setErr("err-sf-name", t("form.errName"));
          ok = false;
        }
        if (phone.replace(/\D/g, "").length < 8) {
          setErr("err-sf-phone", t("form.errPhone"));
          ok = false;
        }
        if (!room) {
          setErr("err-sf-room", t("form.errRoom"));
          ok = false;
        }
        if (!ok) {
          notice.classList.add("is-hidden");
          return;
        }

        const msg =
          lang === "en"
            ? `Hello Kos Tumbuh, I would like to confirm availability & book a viewing.\nName: ${name}\nWhatsApp: ${phone}\nRoom Type: ${room}${date ? "\nPreferred Date: " + date : ""}${note ? "\nNotes: " + note : ""}`
            : `Halo Kos Tumbuh, saya ingin mengonfirmasi ketersediaan kamar & menjadwalkan survei.\nNama: ${name}\nWhatsApp: ${phone}\nTipe Kamar: ${room}${date ? "\nRencana Tanggal: " + date : ""}${note ? "\nCatatan: " + note : ""}`;

        notice.innerHTML = `
          <strong>${t("form.okTitle")}</strong>
          <p class="mt-1 mb-2">${t("form.okBody")}</p>
          <div class="meta-line mb-2"><span>${esc(name)}</span><span>·</span><span>${esc(phone)}</span><span>·</span><span>${esc(room)}</span></div>
          <a class="btn btn-plum btn-sm" href="${waUrl(msg)}" target="_blank" rel="noopener noreferrer">${t("form.okWaBtn")}</a>
        `;
        notice.classList.remove("is-hidden");
      });
    } else {
      document.addEventListener("kt:lang", renderRoster);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLang();
    initChrome();
    applyLang(lang);
    initHomeRooms();
    initRoomTypes();
    initRoomDetail();
    initPricing();
    initGallery();
    initTestimonials();
    initFAQ();
    initAvailability();
  });
})();
