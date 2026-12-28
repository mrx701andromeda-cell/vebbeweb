/* ==========================================================================
   Sora Objects (D105) — Frontend Interaction Engine (Zero Dependencies)
   Handles: Bilingual ID/EN + localStorage, Sticky Dropdowns, Mobile Drawer,
            Filters, Tabs, SKU Switcher, Finish Swatch Preview, Bundle Toggle,
            Gallery Lightbox (Click + Keyboard), Slider, FAQ Accordion,
            Order Inquiry Estimator + Summary Modal + WhatsApp Builder.
   ========================================================================== */
(function () {
  "use strict";

  const WA_NUMBER = "6281345678910";
  const LANG_KEY = "sora_lang";

  /* Demo Product Catalog Data (Single Source of Truth for PDP & Estimator) */
  const PRODUCT_DATA = {
    "SO-L01": {
      price: 2450000,
      img: "product-lamp-dome.jpg",
      catId: "Pencahayaan",
      catEn: "Lighting",
      nameId: "Lampu Meja Kubah Kuningan",
      nameEn: "Aged Brass Dome Lamp",
      statusId: "Tersedia (Demo)",
      statusEn: "In Stock (Demo)",
      dim: "280 × 280 × 440 mm",
      weight: "2,4 kg",
      materialId: "Kuningan sikat tanpa pernis & kabel linen",
      materialEn: "Unlacquered brushed brass & linen cord",
      finishId: "Kuningan Tua · Hitam Ink",
      finishEn: "Aged Brass · Ink Black",
      leadId: "2 – 4 hari kerja",
      leadEn: "2 – 4 working days",
      careId: "Lap dengan kain kering lembut. Gunakan bohlam LED E27 hangat maks. 9W. Hindari bahan kimia abrasif agar patina merata.",
      careEn: "Wipe with a dry soft cloth. Use max 9W warm E27 LED bulb. Avoid abrasive cleaners to preserve even patina.",
      descId: "Siluet kubah melengkung pada batang silinder ramping memantulkan cahaya hangat langsung ke permukaan meja kerja atau nakas.",
      descEn: "A curved dome perched atop a slender cylindrical stem directs warm diffused glare-free light across desks and bedside plinths."
    },
    "SO-L02": {
      price: 1850000,
      img: "product-sconce-globe.jpg",
      catId: "Pencahayaan",
      catEn: "Lighting",
      nameId: "Lampu Sconce Globe Opal",
      nameEn: "Opal Globe Sconce",
      statusId: "Tersedia (Demo)",
      statusEn: "In Stock (Demo)",
      dim: "180 × 165 × 260 mm",
      weight: "1,7 kg",
      materialId: "Baja hitam powder-coated & kaca opal frosted",
      materialEn: "Powder-coated blackened steel & frosted opal glass",
      finishId: "Hitam Ink",
      finishEn: "Ink Black",
      leadId: "2 – 4 hari kerja",
      leadEn: "2 – 4 working days",
      careId: "Bersihkan bola kaca dengan kain mikrofiber lembap lalu keringkan. Matikan daya sebelum mengganti bohlam.",
      careEn: "Clean glass diffuser with damp microfiber cloth and dry thoroughly. Disconnect power before replacing bulb.",
      descId: "Rangka baja bersudut tegas membingkai bola kaca opal bercahaya lembut — dapat diletakkan di rak maupun dipasang pada dinding.",
      descEn: "A sharp blackened steel chassis cradles a softly glowing opal sphere suitable for either tabletop placement or wall mounting."
    },
    "SO-T01": {
      price: 1350000,
      img: "product-teapot-ivory.jpg",
      catId: "Wadah & Meja",
      catEn: "Tableware",
      nameId: "Set Teko Keramik Ivory",
      nameEn: "Ivory Stoneware Tea Set",
      statusId: "Tersedia (Demo)",
      statusEn: "In Stock (Demo)",
      dim: "Teko 650 ml · 2 Cangkir 160 ml",
      weight: "1,3 kg",
      materialId: "Stoneware bakar tinggi & pegangan baja hitam",
      materialEn: "High-fired stoneware & blackened steel handle",
      finishId: "Keramik Ivory",
      finishEn: "Ivory Stoneware",
      leadId: "2 – 3 hari kerja",
      leadEn: "2 – 3 working days",
      careId: "Cuci manual dengan sabun ringan. Lepas pegangan baja saat direndam dan hindari perubahan suhu mendadak.",
      careEn: "Hand wash with mild soap. Keep steel handle dry after rinsing and avoid abrupt thermal shock.",
      descId: "Permukaan keramik bintik matte tanpa kilau berlebihan berpadu dengan pegangan baja tipis yang seimbang saat menuang.",
      descEn: "Matte speckled stoneware paired with a slim blackened steel bail handle balanced for effortless pouring."
    },
    "SO-T02": {
      price: 920000,
      img: "product-carafe-ink.jpg",
      catId: "Wadah & Meja",
      catEn: "Tableware",
      nameId: "Karafe Tuang Matte Ink",
      nameEn: "Matte Ink Pouring Carafe",
      statusId: "Tersedia (Demo)",
      statusEn: "In Stock (Demo)",
      dim: "Ø 95 × 245 mm (900 ml)",
      weight: "0,9 kg",
      materialId: "Keramik stoneware matte & tatakan kuningan tua",
      materialEn: "Matte stoneware ceramic & aged-brass coaster",
      finishId: "Hitam Ink · Kuningan Tua",
      finishEn: "Ink Black · Aged Brass",
      leadId: "2 – 3 hari kerja",
      leadEn: "2 – 3 working days",
      careId: "Bilas segera setelah dipakai dan keringkan terbalik. Tatakan kuningan cukup dilap kering.",
      careEn: "Rinse promptly after use and air-dry upright. Wipe the brass coaster with a dry cloth.",
      descId: "Bentuk silinder meruncing nyaman digenggam dengan mulut tuang bersih, dilengkapi tatakan kuningan melingkar.",
      descEn: "A tapered matte-black pouring vessel finished with a crisp spout and circular aged-brass coaster."
    },
    "SO-F01": {
      price: 3950000,
      img: "product-stool-oak.jpg",
      catId: "Furnitur",
      catEn: "Furniture",
      nameId: "Bangku Rendah Mortise Oak",
      nameEn: "Mortise Oak Low Stool",
      statusId: "Tersedia (Demo)",
      statusEn: "In Stock (Demo)",
      dim: "440 × 270 × 450 mm",
      weight: "6,8 kg",
      materialId: "Kayu oak solid finishing asap & minyak matte",
      materialEn: "Solid smoked oak finished with matte oil",
      finishId: "Oak Asap",
      finishEn: "Smoked Oak",
      leadId: "4 – 7 hari kerja",
      leadEn: "4 – 7 working days",
      careId: "Jauhkan dari paparan sinar matahari langsung dan kelembapan tinggi. Rawat dengan minyak kayu alami setiap 12 bulan.",
      careEn: "Keep out of direct harsh sunlight and standing moisture. Re-oil lightly with natural wax oil every 12 months.",
      descId: "Bangku serbaguna bersambungan pasak mortise terbuka yang berfungsi sebagai tempat duduk tambahan maupun meja sisi.",
      descEn: "A solid timber stool showcasing exposed wedge-mortise joinery designed to serve as extra seating or a low plinth."
    },
    "SO-D01": {
      price: 1180000,
      img: "product-tray-brass.jpg",
      catId: "Meja Kerja",
      catEn: "Desk Tools",
      nameId: "Baki Pena Kuningan Mesin",
      nameEn: "Machined Brass Pen Tray",
      statusId: "Tersedia (Demo)",
      statusEn: "In Stock (Demo)",
      dim: "220 × 70 × 18 mm · Ø 68 mm",
      weight: "1,1 kg",
      materialId: "Kuningan padat hasil bubut CNC & alas felt",
      materialEn: "CNC-milled solid brass with felt underside",
      finishId: "Kuningan Tua",
      finishEn: "Aged Brass",
      leadId: "2 – 4 hari kerja",
      leadEn: "2 – 4 working days",
      careId: "Permukaan tanpa lapisan cat akan membentuk patina hangat alami seiring sentuhan tangan.",
      careEn: "Unlacquered milled surfaces develop a rich, warm patina over time with daily contact.",
      descId: "Baki alat tulis bertepi bersih lengkap dengan pemberat kertas bundar untuk merapikan meja kerja minimalis.",
      descEn: "Precision-milled pen tray accompanied by a solid circular paperweight for quiet desk organization."
    }
  };

  const FINISH_INFO = {
    ink: {
      img: "product-clock-ink.jpg",
      nameId: "Hitam Ink (Powder-Coated & Anodized)",
      nameEn: "Ink Black (Powder-Coated & Anodized)",
      descId: "Permukaan matte gelap rendah pantulan yang memberi kontras tegas terhadap dinding plaster maupun meja batu kapur.",
      descEn: "A low-sheen deep charcoal finish that establishes crisp architectural contrast against pale plaster and limestone."
    },
    brass: {
      img: "product-tray-brass.jpg",
      nameId: "Kuningan Tua (Brushed Unlacquered)",
      nameEn: "Aged Brass (Brushed Unlacquered)",
      descId: "Disikat searah dan dibiarkan tanpa pernis tebal agar warna keemasan lembut menua secara alami.",
      descEn: "Directionally brushed and left unlacquered so subtle warmth and organic patina deepen gradually."
    },
    oak: {
      img: "product-stool-oak.jpg",
      nameId: "Kayu Oak Asap (Solid Oil Matte)",
      nameEn: "Smoked Oak (Matte Natural Oil)",
      descId: "Serat kayu oak padat yang digelapkan secara merata untuk menonjolkan kehangatan struktur sambungan mortise.",
      descEn: "Solid kiln-dried oak toned deep through smoking to highlight tight grain and exposed joinery."
    },
    ivory: {
      img: "product-teapot-ivory.jpg",
      nameId: "Keramik Ivory (Speckled Stoneware)",
      nameEn: "Ivory Stoneware (Speckled Matte)",
      descId: "Glasir hangat berbintik mineral halus hasil pembakaran tinggi yang tenang dan nyaman digenggam.",
      descEn: "A warm mineral-speckled high-fired glaze offering calm visual softness and tactile grip."
    }
  };

  function getLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === "en" ? "en" : "id";
    } catch (e) {
      return "id";
    }
  }

  function t(key, lang) {
    const dict = window.SORA_TRANSLATIONS || {};
    const l = lang || getLang();
    return (dict[l] && dict[l][key]) || (dict.id && dict.id[key]) || "";
  }

  function formatIDR(num) {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  function updateWaLinks(lang) {
    const msg = lang === "en"
      ? "Hello Sora Objects, I would like to ask about catalog availability and ordering."
      : "Halo Sora Objects, saya ingin bertanya mengenai ketersediaan katalog dan cara pemesanan.";
    const url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
    document.querySelectorAll("[data-wa-link]").forEach(function (el) {
      el.setAttribute("href", url);
    });
  }

  function applyLanguage(lang) {
    const current = lang === "en" ? "en" : "id";
    try { localStorage.setItem(LANG_KEY, current); } catch (e) {}
    document.documentElement.lang = current;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const val = t(key, current);
      if (val) {
        if (el.hasAttribute("data-i18n-html")) el.innerHTML = val;
        else el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-placeholder"), current);
      if (val) el.setAttribute("placeholder", val);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-aria"), current);
      if (val) el.setAttribute("aria-label", val);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const val = t(el.getAttribute("data-i18n-alt"), current);
      if (val) el.setAttribute("alt", val);
    });

    /* Update dynamic page meta */
    const pageKey = document.body.getAttribute("data-page");
    if (pageKey) {
      const titleVal = t("meta." + pageKey + ".title", current);
      const descVal = t("meta." + pageKey + ".desc", current);
      if (titleVal) document.title = titleVal;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc && descVal) metaDesc.setAttribute("content", descVal);
    }

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      const isActive = btn.getAttribute("data-lang-btn") === current;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    updateWaLinks(current);
    document.dispatchEvent(new CustomEvent("sora:langchange", { detail: { lang: current } }));
  }

  function initLangSwitch() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang-btn"));
      });
    });
  }

  function initNavigation() {
    const activePage = document.body.getAttribute("data-page");
    document.querySelectorAll("[data-nav-page]").forEach(function (link) {
      if (link.getAttribute("data-nav-page") === activePage) {
        link.classList.add("active");
        const parentItem = link.closest(".nav-item");
        if (parentItem) {
          const btn = parentItem.querySelector(".nav-dropdown-btn");
          if (btn) btn.classList.add("active");
        }
      }
    });

    const dropdowns = document.querySelectorAll("[data-dropdown]");
    function closeAllDropdowns() {
      dropdowns.forEach(function (d) {
        d.setAttribute("data-open", "false");
        const b = d.querySelector(".nav-dropdown-btn");
        if (b) b.setAttribute("aria-expanded", "false");
      });
    }
    dropdowns.forEach(function (d) {
      const btn = d.querySelector(".nav-dropdown-btn");
      if (!btn) return;
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const open = d.getAttribute("data-open") === "true";
        closeAllDropdowns();
        if (!open) {
          d.setAttribute("data-open", "true");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
    document.addEventListener("click", closeAllDropdowns);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAllDropdowns();
    });

    /* Mobile drawer */
    const openBtn = document.getElementById("mobileMenuOpen");
    const closeBtn = document.getElementById("mobileMenuClose");
    const drawer = document.getElementById("mobileDrawer");
    const backdrop = drawer ? drawer.querySelector(".mobile-drawer-backdrop") : null;
    function setDrawer(open) {
      if (!drawer) return;
      drawer.setAttribute("aria-hidden", String(!open));
      if (openBtn) openBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }
    if (openBtn) openBtn.addEventListener("click", function () { setDrawer(true); });
    if (closeBtn) closeBtn.addEventListener("click", function () { setDrawer(false); });
    if (backdrop) backdrop.addEventListener("click", function () { setDrawer(false); });
  }

  function initFilters() {
    document.querySelectorAll("[data-filter-group]").forEach(function (bar) {
      const group = bar.getAttribute("data-filter-group");
      const target = document.querySelector('[data-filter-target="' + group + '"]');
      if (!target) return;
      const items = target.querySelectorAll("[data-category]");
      const btns = bar.querySelectorAll("[data-filter]");

      function applyFilter(val) {
        btns.forEach(function (b) {
          const on = b.getAttribute("data-filter") === val;
          b.classList.toggle("active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        items.forEach(function (item) {
          const show = val === "all" || item.getAttribute("data-category") === val;
          item.classList.toggle("is-hidden", !show);
        });
      }

      btns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          applyFilter(btn.getAttribute("data-filter"));
        });
      });

      const params = new URLSearchParams(window.location.search);
      const qCat = params.get("cat");
      if (qCat && group === "catalog") {
        const matchBtn = bar.querySelector('[data-filter="' + qCat + '"]');
        if (matchBtn) applyFilter(qCat);
      }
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

  function initProductDetail() {
    const switcher = document.getElementById("skuSwitcher");
    if (!switcher) return;
    const prefix = document.body.getAttribute("data-asset-prefix") || "../assets/images/";
    const params = new URLSearchParams(window.location.search);
    let currentSku = params.get("sku");
    if (!currentSku || !PRODUCT_DATA[currentSku]) currentSku = "SO-L01";

    function renderSku(sku) {
      const d = PRODUCT_DATA[sku];
      if (!d) return;
      currentSku = sku;
      const lang = getLang();
      const img = document.getElementById("pdpImg");
      if (img) {
        img.src = prefix + d.img;
        img.alt = lang === "en" ? d.nameEn : d.nameId;
      }
      const setText = function (id, val) {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };
      setText("pdpMeta", (lang === "en" ? d.catEn : d.catId) + " · " + sku);
      setText("pdpTitle", lang === "en" ? d.nameEn : d.nameId);
      setText("pdpPrice", formatIDR(d.price));
      setText("pdpDesc", lang === "en" ? d.descEn : d.descId);
      setText("specSku", sku);
      setText("specCat", lang === "en" ? d.catEn : d.catId);
      setText("specStatus", lang === "en" ? d.statusEn : d.statusId);
      setText("specDim", d.dim);
      setText("specWeight", d.weight);
      setText("specMat", lang === "en" ? d.materialEn : d.materialId);
      setText("specFinish", lang === "en" ? d.finishEn : d.finishId);
      setText("specLead", lang === "en" ? d.leadEn : d.leadId);
      setText("pdpCare", lang === "en" ? d.careEn : d.careId);

      const cta = document.getElementById("pdpOrderLink");
      if (cta) cta.href = "./panduan-pemesanan.html?sku=" + encodeURIComponent(sku) + "#formulir";

      switcher.querySelectorAll("[data-sku]").forEach(function (b) {
        const on = b.getAttribute("data-sku") === sku;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
    }

    switcher.querySelectorAll("[data-sku]").forEach(function (b) {
      b.addEventListener("click", function () {
        renderSku(b.getAttribute("data-sku"));
      });
    });

    document.addEventListener("sora:langchange", function () { renderSku(currentSku); });
    renderSku(currentSku);
  }

  function initFinishSwatches() {
    const group = document.getElementById("finishSwatchGroup");
    if (!group) return;
    const prefix = document.body.getAttribute("data-asset-prefix") || "../assets/images/";
    let current = "brass";
    function render(key) {
      const item = FINISH_INFO[key];
      if (!item) return;
      current = key;
      const lang = getLang();
      const img = document.getElementById("finishPreviewImg");
      const title = document.getElementById("finishPreviewTitle");
      const desc = document.getElementById("finishPreviewDesc");
      if (img) {
        img.src = prefix + item.img;
        img.alt = lang === "en" ? item.nameEn : item.nameId;
      }
      if (title) title.textContent = lang === "en" ? item.nameEn : item.nameId;
      if (desc) desc.textContent = lang === "en" ? item.descEn : item.descId;
      group.querySelectorAll("[data-finish]").forEach(function (b) {
        const on = b.getAttribute("data-finish") === key;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
    }
    group.querySelectorAll("[data-finish]").forEach(function (b) {
      b.addEventListener("click", function () { render(b.getAttribute("data-finish")); });
    });
    document.addEventListener("sora:langchange", function () { render(current); });
    render(current);
  }

  function initBundleToggle() {
    const bar = document.querySelector("[data-promo-toggle]");
    if (!bar) return;
    const btns = bar.querySelectorAll("[data-mode]");
    const priceEls = document.querySelectorAll("[data-base-price]");
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const mode = btn.getAttribute("data-mode");
        btns.forEach(function (b) {
          const on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        priceEls.forEach(function (el) {
          const base = Number(el.getAttribute("data-base-price") || 0);
          const finalVal = mode === "bundle" ? Math.round(base * 0.88) : base;
          el.textContent = formatIDR(finalVal);
        });
      });
    });
  }

  function initLightbox() {
    const lb = document.getElementById("galleryLightbox");
    if (!lb) return;
    const lbImg = document.getElementById("lightboxImg");
    const lbTitle = document.getElementById("lightboxTitle");
    const lbCat = document.getElementById("lightboxCat");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");
    const closeBtn = document.getElementById("lightboxClose");
    const triggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
    let idx = 0;

    function getVisible() {
      return triggers.filter(function (el) { return !el.classList.contains("is-hidden"); });
    }
    function showAt(newIdx) {
      const list = getVisible();
      if (!list.length) return;
      idx = (newIdx + list.length) % list.length;
      const el = list[idx];
      const lang = getLang();
      if (lbImg) {
        lbImg.src = el.getAttribute("data-lightbox-src");
        lbImg.alt = t(el.getAttribute("data-title-key"), lang);
      }
      if (lbTitle) lbTitle.textContent = t(el.getAttribute("data-title-key"), lang);
      if (lbCat) lbCat.textContent = t(el.getAttribute("data-cat-key"), lang) + " · " + (idx + 1) + "/" + list.length;
      lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    function closeLb() {
      lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
    triggers.forEach(function (el) {
      el.addEventListener("click", function () {
        const list = getVisible();
        showAt(list.indexOf(el));
      });
    });
    if (prevBtn) prevBtn.addEventListener("click", function () { showAt(idx - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { showAt(idx + 1); });
    if (closeBtn) closeBtn.addEventListener("click", closeLb);
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", function (e) {
      if (lb.getAttribute("aria-hidden") !== "false") return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") showAt(idx - 1);
      if (e.key === "ArrowRight") showAt(idx + 1);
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
      dots.forEach(function (d, k) {
        d.addEventListener("click", function () { go(k); });
      });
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

  function initInquiryForm() {
    const form = document.getElementById("inquiryForm");
    if (!form) return;
    const skuSel = document.getElementById("inqSku");
    const qtyEl = document.getElementById("inqQty");
    const estEl = document.getElementById("inqEstimate");
    const modal = document.getElementById("inquiryModal");
    const modalBody = document.getElementById("inquiryModalBody");
    const modalWa = document.getElementById("inquiryModalWa");
    const modalClose = document.getElementById("inquiryModalClose");

    const params = new URLSearchParams(window.location.search);
    const qSku = params.get("sku");
    if (qSku && skuSel) {
      const opt = skuSel.querySelector('option[value="' + qSku + '"]');
      if (opt) skuSel.value = qSku;
    }

    function updateEstimate() {
      if (!skuSel || !qtyEl || !estEl) return;
      const opt = skuSel.options[skuSel.selectedIndex];
      const unit = opt ? Number(opt.getAttribute("data-price") || 0) : 0;
      const qty = Math.max(1, parseInt(qtyEl.value || "1", 10) || 1);
      estEl.textContent = formatIDR(unit * qty);
    }
    if (skuSel) skuSel.addEventListener("change", updateEstimate);
    if (qtyEl) qtyEl.addEventListener("input", updateEstimate);
    updateEstimate();

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const lang = getLang();
      let valid = true;
      const setErr = function (id, msg) {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
      };
      const name = (document.getElementById("inqName").value || "").trim();
      const email = (document.getElementById("inqEmail").value || "").trim();
      const phone = (document.getElementById("inqPhone").value || "").trim();
      const qty = parseInt(qtyEl.value || "0", 10);
      const finish = (document.getElementById("inqFinish").value || "").trim();
      const notes = (document.getElementById("inqNotes").value || "").trim();
      const opt = skuSel.options[skuSel.selectedIndex];
      const skuLabel = opt ? opt.textContent : "";
      const totalStr = estEl ? estEl.textContent : "";

      setErr("errName", name ? "" : t("ord.err.required", lang));
      setErr("errEmail", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : t("ord.err.email", lang));
      setErr("errPhone", phone ? "" : t("ord.err.required", lang));
      setErr("errQty", qty >= 1 ? "" : t("ord.err.qty", lang));

      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !phone || !(qty >= 1)) valid = false;
      if (!valid) return;

      const summary = [
        (lang === "en" ? "Name" : "Nama") + ": " + name,
        "Email: " + email,
        "WhatsApp: " + phone,
        (lang === "en" ? "Object" : "Objek") + ": " + skuLabel,
        (lang === "en" ? "Finish" : "Finishing") + ": " + finish,
        (lang === "en" ? "Quantity" : "Jumlah") + ": " + qty,
        (lang === "en" ? "Est. Total (Demo)" : "Estimasi (Demo)") + ": " + totalStr,
        notes ? ((lang === "en" ? "Notes" : "Catatan") + ": " + notes) : ""
      ].filter(Boolean).join("\n");

      if (modalBody) modalBody.textContent = summary;
      if (modalWa) modalWa.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(summary);
      if (modal) modal.setAttribute("aria-hidden", "false");
    });

    if (modalClose && modal) {
      modalClose.addEventListener("click", function () { modal.setAttribute("aria-hidden", "true"); });
      modal.addEventListener("click", function (e) { if (e.target === modal) modal.setAttribute("aria-hidden", "true"); });
    }
  }

  function initImageFallback() {
    document.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("error", function () {
        const div = document.createElement("div");
        div.className = "img-fallback";
        div.style.minHeight = "180px";
        div.textContent = img.getAttribute("alt") || "Sora Objects";
        if (img.parentNode) img.parentNode.replaceChild(div, img);
      }, { once: true });
    });
  }

  function initBackToTopAndReveal() {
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
    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && reveals.length) {
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add("in-view"); });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLangSwitch();
    initNavigation();
    initFilters();
    initTabs();
    initProductDetail();
    initFinishSwatches();
    initBundleToggle();
    initLightbox();
    initSliders();
    initAccordions();
    initInquiryForm();
    initImageFallback();
    initBackToTopAndReveal();
    applyLanguage(getLang());
  });
})();
