/* ==========================================================================
   Atma Wellness — interactions
   Dipakai oleh index.html (static) dan oleh pratinjau aplikasi.
   ========================================================================== */

const WA = "6281234567890";

const TREAT = [
  {
    img: "assets/images/spa-massage.webp",
    altId: "Tangan terapis memijat punggung dengan minyak hangat",
    altEn: "A therapist's hands massaging a back with warm oil",
    capId: "Pijat Atma, ruang 3", capEn: "Pijat Atma, room 3",
    catId: "Pijat", catEn: "Massage",
    title: "Pijat Atma",
    descId: "Pijat dalam dengan tekanan sedang sampai kuat pada punggung, leher, dan kaki. Dimulai dari punggung, lalu berlanjut ke kaki dan kepala.",
    descEn: "Deep massage with medium to firm pressure on the back, neck and legs. It starts on the back, then moves to the legs and head.",
    durId: "90 menit", durEn: "90 minutes",
    price: "Rp 480.000",
    areaId: "Punggung, leher, kaki, kepala", areaEn: "Back, neck, legs, head",
    pressId: "Sedang–kuat", pressEn: "Medium–firm",
    benId: ["Meredakan ketegangan punggung dan leher", "Membantu tidur lebih dalam", "Melancarkan peredaran darah di kaki"],
    benEn: ["Relieves tension in the back and neck", "Helps you sleep deeper", "Improves circulation in the legs"],
    stepId: ["Konsultasi dan pemilihan minyak", "Pijat punggung dan leher, 40 menit", "Pijat kaki dan kepala, 35 menit", "Istirahat, teh, dan saran peregangan"],
    stepEn: ["Consultation and oil selection", "Back and neck massage, 40 minutes", "Leg and head massage, 35 minutes", "Rest, tea and stretching notes"],
    noteId: "Tidak disarankan pada trimester pertama kehamilan.",
    noteEn: "Not recommended during the first trimester of pregnancy."
  },
  {
    img: "assets/images/spa-facial.webp",
    altId: "Masker lempung rose diaplikasikan dengan kuas",
    altEn: "Rose clay mask applied with a brush",
    capId: "Facial Rose Clay, ruang 2", capEn: "Rose Clay Facial, room 2",
    catId: "Facial", catEn: "Facial",
    title: "Facial Rose Clay",
    descId: "Pembersihan lembut, eksfoliasi enzim, dan masker lempung rose, ditutup dengan pijat kepala sepuluh menit.",
    descEn: "Gentle cleansing, enzyme exfoliation and a rose clay mask, finished with a ten-minute scalp massage.",
    durId: "60 menit", durEn: "60 minutes",
    price: "Rp 450.000",
    areaId: "Wajah, leher, kepala", areaEn: "Face, neck, scalp",
    pressId: "Ringan", pressEn: "Light",
    benId: ["Membersihkan pori tanpa membuat kering", "Menyeimbangkan minyak di wajah", "Menenangkan kulit yang mudah merah"],
    benEn: ["Cleans pores without drying the skin", "Balances oil on the face", "Calms skin that reddens easily"],
    stepId: ["Pembersihan dan analisis kulit", "Eksfoliasi enzim, 10 menit", "Masker lempung rose, 15 menit", "Pelembap dan pijat kepala"],
    stepEn: ["Cleansing and skin check", "Enzyme exfoliation, 10 minutes", "Rose clay mask, 15 minutes", "Moisturiser and scalp massage"],
    noteId: "Beri tahu kami jika kulit Anda sedang dalam perawatan dokter.",
    noteEn: "Tell us if your skin is under a doctor's treatment."
  },
  {
    img: "assets/images/spa-bath.webp",
    altId: "Bak batu dengan kelopak rose mengapung di air hangat",
    altEn: "A stone tub with rose petals floating in warm water",
    capId: "Mandi Bunga Sore, lantai dua", capEn: "Flower Bath, upper floor",
    catId: "Ritual", catEn: "Ritual",
    title: "Mandi Bunga Sore",
    descId: "Rendam air hangat dengan kelopak rose dan garam laut, ditutup handuk dingin di leher dan segelas teh.",
    descEn: "A warm soak with rose petals and sea salt, finished with a cool towel on the neck and a glass of tea.",
    durId: "45 menit", durEn: "45 minutes",
    price: "Rp 320.000",
    areaId: "Seluruh tubuh", areaEn: "Whole body",
    pressId: "Tidak ada tekanan", pressEn: "No pressure",
    benId: ["Melembutkan kulit setelah lulur", "Menenangkan otot setelah perjalanan", "Membantu tidur lebih cepat"],
    benEn: ["Softens skin after a scrub", "Calms muscles after travel", "Helps you fall asleep sooner"],
    stepId: ["Bilas hangat dan handuk", "Rendam 25 menit dengan kelopak rose", "Kompres dingin di leher", "Teh dan waktu istirahat"],
    stepEn: ["Warm rinse and towel", "25-minute soak with rose petals", "Cool compress on the neck", "Tea and rest time"],
    noteId: "Suhu air dijaga di 38 derajat. Beri tahu kami jika sedang hamil.",
    noteEn: "Water is kept at 38 degrees. Let us know if you are pregnant."
  },
  {
    img: "assets/images/spa-sauna.webp",
    altId: "Sauna kayu cedar dengan handuk terlipat",
    altEn: "A cedar sauna with folded towels",
    capId: "Ritual Tidur Nyenyak, ruang 6", capEn: "Deep Sleep Ritual, room 6",
    catId: "Ritual", catEn: "Ritual",
    title: "Ritual Tidur Nyenyak",
    descId: "Pijat lambat dengan tekanan ringan, kompres hangat di punggung, sauna singkat, dan teh sebelum pulang.",
    descEn: "Slow massage with light pressure, a warm compress on the back, a short sauna, and tea before you leave.",
    durId: "120 menit", durEn: "120 minutes",
    price: "Rp 690.000",
    areaId: "Punggung, kaki, kepala", areaEn: "Back, legs, head",
    pressId: "Ringan–sedang", pressEn: "Light–medium",
    benId: ["Menurunkan ketegangan sebelum tidur", "Menenangkan sistem saraf", "Membantu tamu dengan jadwal padat"],
    benEn: ["Eases tension before sleep", "Calms the nervous system", "Helps guests with heavy schedules"],
    stepId: ["Konsultasi dan teh jahe", "Pijat lambat, 60 menit", "Kompres hangat dan sauna, 20 menit", "Teh dan saran tidur"],
    stepEn: ["Consultation and ginger tea", "Slow massage, 60 minutes", "Warm compress and sauna, 20 minutes", "Tea and sleep notes"],
    noteId: "Sebaiknya tidak dijadwalkan langsung setelah makan besar.",
    noteEn: "Best not scheduled straight after a large meal."
  }
];

function initSite() {
  const root = document.querySelector(".aw");
  if (!root) return () => {};

  document.documentElement.classList.add("aw-js");

  const cleanups = [];
  const on = (target, ev, fn, opt) => {
    if (!target) return;
    target.addEventListener(ev, fn, opt);
    cleanups.push(() => target.removeEventListener(ev, fn, opt));
  };
  const $ = (sel, ctx = root) => ctx.querySelector(sel);
  const $$ = (sel, ctx = root) => Array.from(ctx.querySelectorAll(sel));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- language ---------------- */
  const LANG_KEY = "aw-lang";
  let lang = "id";
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === "en" || saved === "id") lang = saved;
  } catch (e) { /* storage blocked */ }

  const textNodes = $$("[data-en]");
  textNodes.forEach((el) => { el.dataset.idText = el.textContent; });

  const attrNodes = [];
  ["placeholder", "aria-label", "title", "alt"].forEach((attr) => {
    $$("[data-en-" + attr + "]").forEach((el) => {
      attrNodes.push({ el, attr, en: el.getAttribute("data-en-" + attr), id: el.getAttribute(attr) });
    });
  });

  const langBtns = $$(".aw-lang__btn");
  let treatIndex = 0;

  const setLang = (next) => {
    lang = next === "en" ? "en" : "id";
    try { window.localStorage.setItem(LANG_KEY, lang); } catch (e) { /* ignore */ }
    document.documentElement.lang = lang;

    textNodes.forEach((el) => {
      const value = lang === "en" ? el.dataset.en : el.dataset.idText;
      if (value != null) el.textContent = value;
    });
    attrNodes.forEach(({ el, attr, en, id }) => {
      el.setAttribute(attr, lang === "en" ? en : id);
    });
    langBtns.forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.title = lang === "en"
      ? "Atma Wellness — Spa & Relaxation in Kemang, Jakarta"
      : "Atma Wellness — Spa & Relaksasi di Kemang, Jakarta";

    renderTreat(treatIndex);
  };

  /* ---------------- treatment detail ---------------- */
  const dImg = $("#aw-d-img");
  const dCap = $("#aw-d-cap");
  const dCat = $("#aw-d-cat");
  const dTitle = $("#aw-d-title");
  const dDesc = $("#aw-d-desc");
  const dDur = $("#aw-d-dur");
  const dPrice = $("#aw-d-price");
  const dArea = $("#aw-d-area");
  const dPress = $("#aw-d-pressure");
  const dBen = $("#aw-d-benefits");
  const dSteps = $("#aw-d-steps");
  const dNote = $("#aw-d-note");
  const tabs = $$(".aw-tab");

  function renderTreat(i) {
    const t = TREAT[i];
    if (!t) return;
    const en = lang === "en";
    if (dImg) { dImg.src = t.img; dImg.alt = en ? t.altEn : t.altId; }
    if (dCap) dCap.textContent = en ? t.capEn : t.capId;
    if (dCat) dCat.textContent = en ? t.catEn : t.catId;
    if (dTitle) dTitle.textContent = t.title;
    if (dDesc) dDesc.textContent = en ? t.descEn : t.descId;
    if (dDur) dDur.textContent = en ? t.durEn : t.durId;
    if (dPrice) dPrice.textContent = t.price;
    if (dArea) dArea.textContent = en ? t.areaEn : t.areaId;
    if (dPress) dPress.textContent = en ? t.pressEn : t.pressId;
    if (dNote) dNote.textContent = en ? t.noteEn : t.noteId;
    if (dBen) {
      dBen.innerHTML = (en ? t.benEn : t.benId).map((x) => "<li>" + x + "</li>").join("");
    }
    if (dSteps) {
      dSteps.innerHTML = (en ? t.stepEn : t.stepId)
        .map((x, n) => "<li><span>" + String(n + 1).padStart(2, "0") + "</span><p>" + x + "</p></li>")
        .join("");
    }
    tabs.forEach((tab, n) => {
      const active = n === i;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  tabs.forEach((tab, i) => {
    on(tab, "click", () => { treatIndex = i; renderTreat(i); });
  });

  langBtns.forEach((btn) => on(btn, "click", () => setLang(btn.dataset.lang)));

  /* ---------------- header & menu ---------------- */
  const header = $("#aw-header");
  const burger = $("#aw-burger");
  const nav = $("#aw-nav");
  const navLinks = $$("a", nav);

  const closeMenu = () => {
    if (!nav) return;
    nav.classList.remove("is-open");
    header && header.classList.remove("is-menu");
    burger && burger.setAttribute("aria-expanded", "false");
    burger && burger.setAttribute("aria-label", lang === "en" ? "Open menu" : "Buka menu");
    document.body.style.overflow = "";
  };
  const openMenu = () => {
    if (!nav) return;
    nav.classList.add("is-open");
    header && header.classList.add("is-menu");
    burger && burger.setAttribute("aria-expanded", "true");
    burger && burger.setAttribute("aria-label", lang === "en" ? "Close menu" : "Tutup menu");
    document.body.style.overflow = "hidden";
  };
  if (burger) {
    on(burger, "click", () => {
      nav && nav.classList.contains("is-open") ? closeMenu() : openMenu();
    });
  }
  navLinks.forEach((a) => on(a, "click", closeMenu));

  const topBtn = $("#aw-top");
  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (topBtn) topBtn.classList.toggle("is-visible", y > 640);
  };
  on(window, "scroll", onScroll, { passive: true });
  on(window, "resize", () => { if (window.innerWidth > 960) closeMenu(); });
  on(document, "keydown", (e) => { if (e.key === "Escape") closeMenu(); });
  onScroll();

  if (topBtn) {
    on(topBtn, "click", () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));
  }

  const navMap = new Map();
  navLinks.forEach((a) => {
    const id = (a.getAttribute("href") || "").replace("#", "");
    const sec = id ? document.getElementById(id) : null;
    if (sec) navMap.set(sec, a);
  });
  if ("IntersectionObserver" in window && navMap.size) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((a) => a.classList.remove("is-active"));
          const link = navMap.get(entry.target);
          if (link) link.classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    navMap.forEach((_, sec) => spy.observe(sec));
    cleanups.push(() => spy.disconnect());
  }

  /* ---------------- reveal ---------------- */
  const revealItems = $$(".aw-reveal");
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealItems.forEach((el) => io.observe(el));
    const fallback = window.setTimeout(() => {
      revealItems.forEach((el) => el.classList.add("is-in"));
    }, 1400);
    cleanups.push(() => { window.clearTimeout(fallback); io.disconnect(); });
  } else {
    revealItems.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------------- lightbox ---------------- */
  const galItems = $$(".aw-gal__i");
  const lb = $("#aw-lb");
  const lbImg = $("#aw-lb-img");
  const lbCap = $("#aw-lb-cap");
  const lbCount = $("#aw-lb-count");
  let lbIndex = 0;
  let lastFocus = null;

  const lbShow = (i) => {
    const total = galItems.length;
    lbIndex = (i + total) % total;
    const tile = galItems[lbIndex];
    const img = tile && tile.querySelector("img");
    const cap = tile && tile.querySelector(".aw-gal__cap");
    if (img && lbImg) { lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt || ""; }
    if (lbCap) lbCap.textContent = cap ? cap.textContent : "";
    if (lbCount) lbCount.textContent = (lbIndex + 1) + " / " + total;
  };
  const lbOpen = (i) => {
    if (!lb) return;
    lastFocus = document.activeElement;
    lbShow(i);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    const close = $("#aw-lb-close");
    close && close.focus();
  };
  const lbClose = () => {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  galItems.forEach((tile, i) => on(tile, "click", () => lbOpen(i)));
  on($("#aw-lb-close"), "click", lbClose);
  on($("#aw-lb-prev"), "click", () => lbShow(lbIndex - 1));
  on($("#aw-lb-next"), "click", () => lbShow(lbIndex + 1));
  on(lb, "click", (e) => { if (e.target === lb) lbClose(); });
  on(document, "keydown", (e) => {
    if (!lb || lb.hidden) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowLeft") lbShow(lbIndex - 1);
    if (e.key === "ArrowRight") lbShow(lbIndex + 1);
  });

  /* ---------------- testimonial slider ---------------- */
  const track = $("#aw-track");
  const slides = track ? Array.from(track.children) : [];
  const dotsWrap = $("#aw-dots");
  let slideIndex = 0;

  const goSlide = (i) => {
    if (!track || !slides.length) return;
    slideIndex = (i + slides.length) % slides.length;
    track.style.transform = "translateX(-" + slideIndex * 100 + "%)";
    if (dotsWrap) {
      Array.from(dotsWrap.children).forEach((dot, n) => {
        dot.classList.toggle("is-active", n === slideIndex);
        dot.setAttribute("aria-selected", String(n === slideIndex));
      });
    }
  };

  if (dotsWrap && slides.length) {
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", "Testimoni " + (i + 1));
      if (i === 0) dot.classList.add("is-active");
      dot.addEventListener("click", () => goSlide(i));
      dotsWrap.appendChild(dot);
    });
    on($("#aw-prev"), "click", () => goSlide(slideIndex - 1));
    on($("#aw-next"), "click", () => goSlide(slideIndex + 1));

    let startX = null;
    on(track, "touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
    on(track, "touchend", (e) => {
      if (startX === null) return;
      const delta = e.changedTouches[0].clientX - startX;
      if (Math.abs(delta) > 45) goSlide(slideIndex + (delta < 0 ? 1 : -1));
      startX = null;
    });
  }

  /* ---------------- FAQ ---------------- */
  $$(".aw-faq__item").forEach((item) => {
    const btn = item.querySelector(".aw-faq__q");
    const panel = item.querySelector(".aw-faq__a");
    if (!btn || !panel) return;
    on(btn, "click", () => {
      const isOpen = item.classList.contains("is-open");
      $$(".aw-faq__item", item.parentElement).forEach((other) => {
        other.classList.remove("is-open");
        const ob = other.querySelector(".aw-faq__q");
        const op = other.querySelector(".aw-faq__a");
        ob && ob.setAttribute("aria-expanded", "false");
        if (op) op.style.maxHeight = "";
      });
      if (!isOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = (panel.scrollHeight + 32) + "px";
      }
    });
  });

  /* ---------------- contact form ---------------- */
  const form = $("#aw-form");
  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(v);
  const isPhone = (v) => /^[+]?[\d\s()\-]{8,}$/.test(v);

  const fieldError = (name, hasError) => {
    const err = form && form.querySelector('[data-err="' + name + '"]');
    if (!err) return;
    err.closest(".aw-field").classList.toggle("has-error", hasError);
  };

  if (form) {
    on(form, "submit", (e) => {
      e.preventDefault();
      const name = (form.querySelector("#aw-name").value || "").trim();
      const contact = (form.querySelector("#aw-contact").value || "").trim();
      const pick = form.querySelector("#aw-pick").value || "";
      const msg = (form.querySelector("#aw-msg").value || "").trim();

      const badName = name.length < 2;
      const badContact = !(isEmail(contact) || isPhone(contact));
      const badMsg = msg.length < 10;

      fieldError("name", badName);
      fieldError("contact", badContact);
      fieldError("msg", badMsg);

      const note = form.querySelector(".aw-form__note");
      if (badName || badContact || badMsg) {
        const first = form.querySelector(".has-error input, .has-error textarea");
        if (first) first.focus();
        return;
      }

      const text = lang === "en"
        ? "Hello Atma Wellness, my name is " + name + ". I would like to book: " + pick + ". " + msg + " You can reach me at " + contact + "."
        : "Halo Atma Wellness, saya " + name + ". Saya ingin memesan: " + pick + ". " + msg + " Kontak saya: " + contact + ".";

      window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      form.classList.add("is-sent");
      if (note) {
        note.dataset.idText = lang === "en"
          ? "Your message is ready in WhatsApp. If nothing opened, allow pop-ups for this page."
          : "Pesan Anda sudah siap di WhatsApp. Jika tidak terbuka, izinkan pop-up untuk halaman ini.";
        note.dataset.en = "Your message is ready in WhatsApp. If nothing opened, allow pop-ups for this page.";
        note.textContent = note.dataset.idText;
      }
      form.reset();
    });
  }

  /* ---------------- year ---------------- */
  const yearEl = $("#aw-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------------- boot ---------------- */
  setLang(lang);
  goSlide(0);

  return () => {
    cleanups.forEach((fn) => fn());
    closeMenu();
    document.body.style.overflow = "";
  };
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSite);
} else {
  initSite();
}
