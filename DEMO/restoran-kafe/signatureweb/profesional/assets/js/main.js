/* ==========================================================================
   Piring Pertama (D098) — Frontend Interaction Engine (Zero Dependencies)
   Handles: Bilingual ID/EN + localStorage, Split Masthead Dropdowns,
            Top-Down Mobile Sheet Drawer, Menu & Gallery Filters, Tabs,
            Interactive Dish Detail + Add-on Price Calculator, Drinks Hot/Iced
            Filter, Lightbox (Click + Keyboard), Testimonial Slider, FAQ
            Accordion, Reservation Request Modal + WhatsApp Link Builder.
   ========================================================================== */
(function () {
  "use strict";

  const WA_NUMBER = "6281298765432";
  const LANG_KEY = "piring_lang";

  const DISH_DATA = {
    "D-01": {
      price: 58000,
      img: "dish-sourdough-flatbread.jpg",
      catId: "Pembuka",
      catEn: "Starter",
      nameId: "Roti Sourdough Tomat Panggang",
      nameEn: "Blistered Tomato Sourdough",
      portionId: "1 piring (2 – 3 potong berbagi)",
      portionEn: "1 plate (2 – 3 sharing slices)",
      spiceId: "Tidak pedas",
      spiceEn: "Not spicy",
      allergenId: "Gluten, Susu",
      allergenEn: "Gluten, Dairy",
      compId: "Adonan tepung organik fermentasi 24 jam, mentega kocok thyme & rosemary, tomat ceri panggang, garam laut.",
      compEn: "24-hour fermented organic dough, whipped thyme & rosemary butter, roasted cherry tomatoes, flaky sea salt.",
      pairId: "Sangat cocok disandingkan dengan Tonik Jeruk Rempah dingin atau Kopi Susu Gula Aren Oat.",
      pairEn: "Pairs effortlessly with chilled Spiced Citrus Tonic or Palm Sugar Oat Latte.",
      descId: "Roti pipih hangat dengan kulit renyah beraroma arang lembut, diolesi mentega herbal dan tomat ceri manis.",
      descEn: "Warm blistered flatbread finished over gentle char, topped with whipped herb butter and jammy tomatoes."
    },
    "D-02": {
      price: 54000,
      img: "dish-mushroom-skewers.jpg",
      catId: "Pembuka · Vegetarian",
      catEn: "Starter · Vegetarian",
      nameId: "Sate Jamur Crispy Rempah",
      nameEn: "Spiced Crispy Mushroom Skewers",
      portionId: "4 tusuk berbagi",
      portionEn: "4 sharing skewers",
      spiceId: "Sedang lembut (1/5)",
      spiceEn: "Mild warmth (1/5)",
      allergenId: "Wijen, Kedelai",
      allergenEn: "Sesame, Soy",
      compId: "Jamur king oyster & kancing cokelat, minyak bawang putih panggang, daun dill & peterseli segar, saus wijen cabai.",
      compEn: "King oyster & cremini mushrooms, roasted garlic oil, fresh dill & parsley, sesame-chili dipping cream.",
      pairId: "Serasi dengan Pandan Matcha Oat Latte atau menu pembuka roti sourdough.",
      pairEn: "Delicious alongside Pandan Matcha Oat Latte or warm sourdough bread.",
      descId: "Sate jamur renyah beraroma rempah panggang yang menjadi favorit tamu vegetarian maupun non-vegetarian.",
      descEn: "Crisp herb-roasted mushroom skewers beloved by both vegetarian and meat-loving tables."
    },
    "D-03": {
      price: 98000,
      img: "dish-roasted-chicken.jpg",
      catId: "Menu Utama · Andalan",
      catEn: "Main Course · Signature",
      nameId: "Ayam Panggang Herbal Lumut",
      nameEn: "Moss Herb Roasted Chicken",
      portionId: "1 porsi utama (220 g)",
      portionEn: "1 main plate (220 g)",
      spiceId: "Ringan aromatik (1/5)",
      spiceEn: "Mild aromatic (1/5)",
      allergenId: "Bebas gluten (info demo)",
      allergenEn: "Gluten-free (demo note)",
      compId: "Dada ayam kampung panggang arang, daun bawang bakar, kentang panggang kecil, minyak daun ketumbar & oregano segar.",
      compEn: "Charcoal-roasted free-range chicken breast, blistered scallions, baby potatoes, fresh cilantro-oregano herb oil.",
      pairId: "Nikmati bersama Pour-Over V60 hangat atau Tonik Jeruk Rempah dingin.",
      pairEn: "Enjoy with warm V60 Pour-Over or chilled Spiced Citrus Tonic.",
      descId: "Sajian panggangan signature dengan kulit harum keemasan dan kesegaran minyak herbal hijau khas Piring Pertama.",
      descEn: "Our signature open-fire plate combining golden herb skin with bright green garden oil."
    },
    "D-04": {
      price: 138000,
      img: "dish-braised-ribs.jpg",
      catId: "Menu Utama · Populer",
      catEn: "Main Course · Popular",
      nameId: "Iga Sapi Ungkep Rempah",
      nameEn: "Spiced Braised Beef Ribs",
      portionId: "1 mangkuk lengkap nasi",
      portionEn: "1 complete rice bowl",
      spiceId: "Rempah hangat (2/5)",
      spiceEn: "Warm spice (2/5)",
      allergenId: "Kedelai",
      allergenEn: "Soy",
      compId: "Iga sapi pendek ungkep 4 jam, kecap rempah kayu manis & cengkih, nasi melati pulen, ketumbar segar, bawang goreng.",
      compEn: "4-hour braised beef short ribs, cinnamon-clove soy glaze, steamed jasmine rice, cilantro, crispy shallots.",
      pairId: "Padukan dengan Teh Chamomile & Serai atau Tonik Jeruk Rempah.",
      pairEn: "Balance with Chamomile & Lemongrass Tea or Spiced Citrus Tonic.",
      descId: "Daging iga empuk berbalut glasir rempah gurih-manis di atas nasi melati hangat beraroma.",
      descEn: "Fork-tender glazed short ribs nestled over fragrant jasmine rice and crisp shallots."
    },
    "D-05": {
      price: 52000,
      img: "dessert-palm-cheesecake.jpg",
      catId: "Penutup · Andalan",
      catEn: "Dessert · Signature",
      nameId: "Burnt Cheesecake Gula Aren",
      nameEn: "Palm Sugar Burnt Cheesecake",
      portionId: "1 potong tebal",
      portionEn: "1 generous slice",
      spiceId: "Tidak pedas",
      spiceEn: "Not spicy",
      allergenId: "Susu, Telur",
      allergenEn: "Dairy, Egg",
      compId: "Krim keju panggang suhu tinggi, gula aren organik, ekstrak vanila lokal, daun mint segar.",
      compEn: "High-heat baked cream cheese, organic palm sugar caramel, local vanilla, fresh mint garnish.",
      pairId: "Teman terbaik untuk Espresso Ganda Keramik atau Seduh Manual V60.",
      pairEn: "Ideal alongside Double Ceramic Espresso or warm V60 Pour-Over.",
      descId: "Tekstur lembut lumer di tengah berpadu lapisan karamel gula aren yang wangi dan tidak berlebihan manisnya.",
      descEn: "Custardy center wrapped in caramelized palm sugar crust with balanced sweetness."
    },
    "D-06": {
      price: 49000,
      img: "dessert-chocolate-tart.jpg",
      catId: "Penutup · Baru",
      catEn: "Dessert · New",
      nameId: "Tart Cokelat Kapulaga Lapis",
      nameEn: "Cardamom Dark Chocolate Tart",
      portionId: "1 buah tart personal",
      portionEn: "1 individual tart",
      spiceId: "Aroma rempah manis",
      spiceEn: "Sweet warm spice",
      allergenId: "Gluten, Susu, Telur",
      allergenEn: "Gluten, Dairy, Egg",
      compId: "Ganache cokelat hitam lokal 70%, kulit pastry lipat mentega, kapulaga sangrai halus.",
      compEn: "70% local dark chocolate ganache, flaky laminated butter pastry, toasted green cardamom.",
      pairId: "Cocok dinikmati bersama Kopi Susu Gula Aren Oat hangat maupun dingin.",
      pairEn: "Pairs warmly with hot or iced Palm Sugar Oat Latte.",
      descId: "Perpaduan kontras antara cokelat hitam pekat dan kerenyahan lapisan pastry panggang pagi.",
      descEn: "Rich dark cocoa ganache framed by flaky laminated layers baked fresh each morning."
    }
  };

  function getLang() {
    try {
      return localStorage.getItem(LANG_KEY) === "en" ? "en" : "id";
    } catch (e) {
      return "id";
    }
  }

  function t(key, lang) {
    const dict = window.PIRING_TRANSLATIONS || {};
    const l = lang || getLang();
    return (dict[l] && dict[l][key]) || (dict.id && dict.id[key]) || "";
  }

  function formatIDR(num) {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  function updateWaLinks(lang) {
    const msg = lang === "en"
      ? "Hello Piring Pertama, I would like to ask about table availability or menu options."
      : "Halo Piring Pertama, saya ingin bertanya mengenai reservasi meja atau pilihan menu.";
    const url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
    document.querySelectorAll("[data-wa-link]").forEach(function (el) {
      el.setAttribute("href", url);
    });
  }

  function applyLanguage(lang) {
    const cur = lang === "en" ? "en" : "id";
    try { localStorage.setItem(LANG_KEY, cur); } catch (e) {}
    document.documentElement.lang = cur;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n"), cur);
      if (val) el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-placeholder"), cur);
      if (val) el.setAttribute("placeholder", val);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-aria"), cur);
      if (val) el.setAttribute("aria-label", val);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-alt"), cur);
      if (val) el.setAttribute("alt", val);
    });

    const pageKey = document.body.getAttribute("data-page");
    if (pageKey) {
      const tt = t("meta." + pageKey + ".title", cur);
      const dd = t("meta." + pageKey + ".desc", cur);
      if (tt) document.title = tt;
      const md = document.querySelector('meta[name="description"]');
      if (md && dd) md.setAttribute("content", dd);
    }

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      const on = btn.getAttribute("data-lang-btn") === cur;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", String(on));
    });

    updateWaLinks(cur);
    document.dispatchEvent(new CustomEvent("piring:langchange", { detail: { lang: cur } }));
  }

  function initLang() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang-btn"));
      });
    });
  }

  function initNav() {
    const activePage = document.body.getAttribute("data-page");
    document.querySelectorAll("[data-nav-page]").forEach(function (el) {
      if (el.getAttribute("data-nav-page") === activePage) {
        el.classList.add("active");
        const item = el.closest(".nav-item");
        if (item) {
          const btn = item.querySelector(".nav-drop-btn");
          if (btn) btn.classList.add("active");
        }
      }
    });

    const drops = document.querySelectorAll("[data-dropdown]");
    function closeAll() {
      drops.forEach(function (d) {
        d.setAttribute("data-open", "false");
        const b = d.querySelector(".nav-drop-btn");
        if (b) b.setAttribute("aria-expanded", "false");
      });
    }
    drops.forEach(function (d) {
      const b = d.querySelector(".nav-drop-btn");
      if (!b) return;
      b.addEventListener("click", function (e) {
        e.stopPropagation();
        const isOpen = d.getAttribute("data-open") === "true";
        closeAll();
        if (!isOpen) {
          d.setAttribute("data-open", "true");
          b.setAttribute("aria-expanded", "true");
        }
      });
    });
    document.addEventListener("click", closeAll);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });

    const sheet = document.getElementById("mobileSheet");
    const openBtn = document.getElementById("mobileMenuOpen");
    const closeBtn = document.getElementById("mobileMenuClose");
    const backdrop = sheet ? sheet.querySelector(".mobile-sheet-backdrop") : null;
    function setSheet(open) {
      if (!sheet) return;
      sheet.setAttribute("aria-hidden", String(!open));
      if (openBtn) openBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }
    if (openBtn) openBtn.addEventListener("click", function () { setSheet(true); });
    if (closeBtn) closeBtn.addEventListener("click", function () { setSheet(false); });
    if (backdrop) backdrop.addEventListener("click", function () { setSheet(false); });
  }

  function initFilters() {
    document.querySelectorAll("[data-filter-group]").forEach(function (bar) {
      const group = bar.getAttribute("data-filter-group");
      const targets = document.querySelectorAll('[data-filter-target="' + group + '"] [data-category]');
      const btns = bar.querySelectorAll("[data-filter]");
      function apply(val) {
        btns.forEach(function (b) {
          const on = b.getAttribute("data-filter") === val;
          b.classList.toggle("active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        targets.forEach(function (item) {
          const cats = (item.getAttribute("data-category") || "").split(/\s+/);
          const show = val === "all" || cats.indexOf(val) !== -1;
          item.classList.toggle("is-hidden", !show);
        });
      }
      btns.forEach(function (b) {
        b.addEventListener("click", function () { apply(b.getAttribute("data-filter")); });
      });
    });
  }

  function initTabs() {
    document.querySelectorAll("[data-tabs]").forEach(function (wrap) {
      const btns = wrap.querySelectorAll("[data-tab]");
      const panels = wrap.querySelectorAll("[data-tab-panel]");
      btns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          const id = btn.getAttribute("data-tab");
          btns.forEach(function (b) {
            const on = b === btn;
            b.classList.toggle("active", on);
            b.setAttribute("aria-selected", String(on));
          });
          panels.forEach(function (p) {
            p.classList.toggle("active", p.getAttribute("data-tab-panel") === id);
          });
        });
      });
    });
  }

  function initDishDetail() {
    const switcher = document.getElementById("dishSwitcher");
    if (!switcher) return;
    const prefix = document.body.getAttribute("data-asset-prefix") || "../assets/images/";
    const params = new URLSearchParams(window.location.search);
    let current = params.get("menu");
    if (!current || !DISH_DATA[current]) current = "D-03";

    const addons = Array.from(document.querySelectorAll("[data-addon-price]"));
    function updateTotal() {
      const base = DISH_DATA[current].price;
      const extra = addons.reduce(function (sum, cb) {
        return cb.checked ? sum + Number(cb.getAttribute("data-addon-price") || 0) : sum;
      }, 0);
      const totalEl = document.getElementById("dishTotal");
      if (totalEl) totalEl.textContent = formatIDR(base + extra);
    }

    function render(id) {
      const d = DISH_DATA[id];
      if (!d) return;
      current = id;
      const lang = getLang();
      const img = document.getElementById("dishImg");
      if (img) {
        img.src = prefix + d.img;
        img.alt = lang === "en" ? d.nameEn : d.nameId;
      }
      const set = function (elId, txt) {
        const el = document.getElementById(elId);
        if (el) el.textContent = txt;
      };
      set("dishCat", lang === "en" ? d.catEn : d.catId);
      set("dishTitle", lang === "en" ? d.nameEn : d.nameId);
      set("dishPrice", formatIDR(d.price));
      set("dishDesc", lang === "en" ? d.descEn : d.descId);
      set("dishPortion", lang === "en" ? d.portionEn : d.portionId);
      set("dishSpice", lang === "en" ? d.spiceEn : d.spiceId);
      set("dishAllergen", lang === "en" ? d.allergenEn : d.allergenId);
      set("dishComp", lang === "en" ? d.compEn : d.compId);
      set("dishPair", lang === "en" ? d.pairEn : d.pairId);
      switcher.querySelectorAll("[data-dish]").forEach(function (b) {
        const on = b.getAttribute("data-dish") === id;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      updateTotal();
    }

    switcher.querySelectorAll("[data-dish]").forEach(function (b) {
      b.addEventListener("click", function () { render(b.getAttribute("data-dish")); });
    });
    addons.forEach(function (cb) { cb.addEventListener("change", updateTotal); });
    document.addEventListener("piring:langchange", function () { render(current); });
    render(current);
  }

  function initLightbox() {
    const lb = document.getElementById("galleryLightbox");
    if (!lb) return;
    const img = document.getElementById("lightboxImg");
    const title = document.getElementById("lightboxTitle");
    const cat = document.getElementById("lightboxCat");
    const prev = document.getElementById("lightboxPrev");
    const next = document.getElementById("lightboxNext");
    const close = document.getElementById("lightboxClose");
    const triggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
    let idx = 0;

    function visible() {
      return triggers.filter(function (el) { return !el.classList.contains("is-hidden"); });
    }
    function show(i) {
      const list = visible();
      if (!list.length) return;
      idx = (i + list.length) % list.length;
      const el = list[idx];
      const lang = getLang();
      if (img) {
        img.src = el.getAttribute("data-lightbox-src");
        img.alt = t(el.getAttribute("data-title-key"), lang);
      }
      if (title) title.textContent = t(el.getAttribute("data-title-key"), lang);
      if (cat) cat.textContent = t(el.getAttribute("data-cat-key"), lang) + " · " + (idx + 1) + "/" + list.length;
      lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    function hide() {
      lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
    triggers.forEach(function (el) {
      el.addEventListener("click", function () { show(visible().indexOf(el)); });
    });
    if (prev) prev.addEventListener("click", function () { show(idx - 1); });
    if (next) next.addEventListener("click", function () { show(idx + 1); });
    if (close) close.addEventListener("click", hide);
    lb.addEventListener("click", function (e) { if (e.target === lb) hide(); });
    document.addEventListener("keydown", function (e) {
      if (lb.getAttribute("aria-hidden") !== "false") return;
      if (e.key === "Escape") hide();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  function initSliders() {
    document.querySelectorAll("[data-slider]").forEach(function (slider) {
      const slides = slider.querySelectorAll(".slide");
      const dots = slider.querySelectorAll(".slider-dot");
      const prev = slider.querySelector("[data-slider-prev]");
      const next = slider.querySelector("[data-slider-next]");
      let cur = 0;
      function go(i) {
        cur = (i + slides.length) % slides.length;
        slides.forEach(function (s, k) { s.classList.toggle("active", k === cur); });
        dots.forEach(function (d, k) {
          d.classList.toggle("active", k === cur);
          d.setAttribute("aria-selected", String(k === cur));
        });
      }
      if (prev) prev.addEventListener("click", function () { go(cur - 1); });
      if (next) next.addEventListener("click", function () { go(cur + 1); });
      dots.forEach(function (d, k) { d.addEventListener("click", function () { go(k); }); });
      go(0);
    });
  }

  function initAccordions() {
    document.querySelectorAll(".accordion-item").forEach(function (item) {
      const btn = item.querySelector(".accordion-btn");
      if (!btn) return;
      btn.addEventListener("click", function () {
        const open = item.getAttribute("data-open") === "true";
        item.setAttribute("data-open", String(!open));
        btn.setAttribute("aria-expanded", String(!open));
      });
    });
  }

  function initReservationForm() {
    const form = document.getElementById("reservationForm");
    if (!form) return;
    const modal = document.getElementById("resModal");
    const body = document.getElementById("resModalBody");
    const waBtn = document.getElementById("resModalWa");
    const closeBtn = document.getElementById("resModalClose");

    const params = new URLSearchParams(window.location.search);
    const qArea = params.get("area");
    const areaSel = document.getElementById("resArea");
    if (qArea && areaSel) {
      const opt = areaSel.querySelector('option[data-area-key="' + qArea + '"]');
      if (opt) areaSel.value = opt.value;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const lang = getLang();
      const name = (document.getElementById("resName").value || "").trim();
      const phone = (document.getElementById("resPhone").value || "").trim();
      const date = (document.getElementById("resDate").value || "").trim();
      const time = (document.getElementById("resTime").value || "").trim();
      const guests = parseInt(document.getElementById("resGuests").value || "0", 10);
      const area = (document.getElementById("resArea").value || "").trim();
      const notes = (document.getElementById("resNotes").value || "").trim();

      const err = function (id, msg) {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
      };
      err("errResName", name ? "" : t("res.err.req", lang));
      err("errResPhone", phone ? "" : t("res.err.req", lang));
      err("errResDate", date ? "" : t("res.err.req", lang));
      err("errResGuests", guests >= 1 ? "" : t("res.err.guests", lang));

      if (!name || !phone || !date || !(guests >= 1)) return;

      const summary = [
        (lang === "en" ? "Table Reservation Request (Demo)" : "Permintaan Reservasi Meja (Demo)"),
        (lang === "en" ? "Name" : "Nama") + ": " + name,
        "WhatsApp: " + phone,
        (lang === "en" ? "Date" : "Tanggal") + ": " + date + " · " + time,
        (lang === "en" ? "Guests" : "Jumlah Tamu") + ": " + guests,
        (lang === "en" ? "Area" : "Pilihan Area") + ": " + area,
        notes ? ((lang === "en" ? "Notes" : "Catatan") + ": " + notes) : ""
      ].filter(Boolean).join("\n");

      if (body) body.textContent = summary;
      if (waBtn) waBtn.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(summary);
      if (modal) modal.setAttribute("aria-hidden", "false");
    });

    if (closeBtn && modal) {
      closeBtn.addEventListener("click", function () { modal.setAttribute("aria-hidden", "true"); });
      modal.addEventListener("click", function (e) { if (e.target === modal) modal.setAttribute("aria-hidden", "true"); });
    }
  }

  function initFallbackAndMotion() {
    document.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("error", function () {
        const div = document.createElement("div");
        div.className = "img-fallback";
        div.textContent = img.getAttribute("alt") || "Piring Pertama";
        if (img.parentNode) img.parentNode.replaceChild(div, img);
      }, { once: true });
    });

    const topBtn = document.getElementById("backToTop");
    if (topBtn) {
      window.addEventListener("scroll", function () {
        topBtn.classList.toggle("visible", window.scrollY > 420);
      }, { passive: true });
      topBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    document.documentElement.classList.add("js-ready");
    const items = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && items.length) {
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      items.forEach(function (el) { io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add("in-view"); });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLang();
    initNav();
    initFilters();
    initTabs();
    initDishDetail();
    initLightbox();
    initSliders();
    initAccordions();
    initReservationForm();
    initFallbackAndMotion();
    applyLanguage(getLang());
  });
})();
