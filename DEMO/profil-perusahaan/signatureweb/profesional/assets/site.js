/* Template situs statis — perilaku situs
   Header & footer are rendered here so they live in one place.
   Data bisnis (nama, kontak, alamat, sosmed) TIDAK diubah di sini: edit config/site.json lalu jalankan build.py.
   Berkas ini hanya mengatur navigasi dan perilaku. */

(function () {
  "use strict";

  function escapeHtmlSafe(v) {
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  var SITE = window.SITE_CONFIG || {};
  var BRAND = {
    name: SITE.name || "",
    phone: SITE.phone || "",
    phoneHref: "tel:" + (SITE.phoneIntl || ""),
    whatsapp: SITE.whatsapp || "",
    email: SITE.email || "",
    address: SITE.addressFull || "",
    hours: SITE.hours || "",
    maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(SITE.addressFull || "")
  };

  var WA_TEXT = encodeURIComponent(SITE.waMessage || "");
  var WA = "https://wa.me/" + BRAND.whatsapp + "?text=" + WA_TEXT;

  var NAV = [
    { label: "Beranda", href: "index.html" },
    {
      label: "Tentang", group: "tentang", href: "profil.html",
      items: [
        { label: "Profil & Sejarah", href: "profil.html", desc: "Latar belakang, visi, misi, dan arah bisnis" },
        { label: "Tim & Manajemen", href: "tim.html", desc: "Pimpinan dan tenaga profesional di lapangan" },
        { label: "Sertifikasi & Pencapaian", href: "sertifikasi.html", desc: "Legalitas, standar, dan rekam jejak" }
      ]
    },
    {
      label: "Layanan", group: "layanan", href: "layanan.html",
      items: [
        { label: "Layanan Utama", href: "layanan.html", desc: "Empat kelompok jasa renovasi dan teknik" },
        { label: "Detail Layanan", href: "detail-layanan.html", desc: "Lingkup, proses, dan keluaran tiap layanan" },
        { label: "Solusi Industri", href: "solusi.html", desc: "Pendekatan per sektor dan kebutuhan klien" },
        { label: "Keunggulan & Standar", href: "keunggulan.html", desc: "Mutu, prosedur, dan komitmen pelayanan" }
      ]
    },
    {
      label: "Proyek", group: "proyek", href: "portofolio.html",
      items: [
        { label: "Portofolio & Proyek", href: "portofolio.html", desc: "Dokumentasi pekerjaan yang dapat dipublikasikan" },
        { label: "Studi Kasus", href: "studi-kasus.html", desc: "Masalah, pendekatan, dan hasil terukur" },
        { label: "Klien & Mitra", href: "klien.html", desc: "Pemilik proyek dan mitra kerja sama" }
      ]
    },
    { label: "Galeri", href: "galeri.html" }
  ];

  function header() {
    var items = NAV.map(function (item) {
      if (!item.items) {
        return '<li data-file="' + item.href + '"><a href="' + item.href + '">' + item.label + "</a></li>";
      }
      var menu = item.items.map(function (sub) {
        return '<a href="' + sub.href + '"><span>' + sub.label + "</span><small>" + sub.desc + "</small></a>";
      }).join("");
      return '<li class="has-menu" data-file="' + item.href + '" data-group="' + item.group + '">' +
        '<a href="' + item.href + '">' + item.label + '<span class="caret" aria-hidden="true"></span></a>' +
        '<div class="menu">' + menu + "</div></li>";
    }).join("");

    var mobile = NAV.map(function (item) {
      if (!item.items) return '<li><a href="' + item.href + '">' + item.label + "</a></li>";
      var subs = item.items.map(function (sub) {
        return '<a href="' + sub.href + '">' + sub.label + "</a>";
      }).join("");
      return "<li><details><summary>" + item.label + '<span aria-hidden="true">+</span></summary>' + subs + "</details></li>";
    }).join("");

    return '<header class="hdr"><div class="wrap hdr-in">' +
      '<a class="brand" href="index.html"><span class="brand-mark">' + escapeHtmlSafe(SITE.logoLetter || BRAND.name.charAt(0)) + '</span>' +
      '<span class="brand-text"><strong>' + escapeHtmlSafe(BRAND.name) + '</strong><small>' + escapeHtmlSafe(SITE.tagline || "") + '</small></span></a>' +
      '<nav class="nav" aria-label="Navigasi utama"><ul>' + items + "</ul></nav>" +
      '<div class="hdr-act"><a class="hdr-tel" href="' + BRAND.phoneHref + '">' + BRAND.phone + "</a>" +
      '<div class="language-switch" role="group" aria-label="Pilih bahasa"><button type="button" class="lang-btn is-current" data-lang="id" aria-pressed="true">ID</button><button type="button" class="lang-btn" data-lang="en" aria-pressed="false">EN</button></div>' +
      '<a class="btn btn--sm" href="detail-layanan.html#konsultasi">Konsultasi</a>' +
      '<button class="burger" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="mobile-menu"><span></span></button>' +
      "</div></div>" +
      '<div class="mmenu" id="mobile-menu"><ul>' + mobile + "</ul>" +
      '<div class="mmenu-foot"><a class="btn" href="detail-layanan.html#konsultasi">Ajukan kerja sama</a>' +
      '<a class="btn btn--line" href="' + WA + '" target="_blank" rel="noreferrer noopener">WhatsApp</a></div></div></header>';
  }

  function footer() {
    var columns = [
      {
        title: "Perusahaan",
        links: [
          { label: "Profil & Sejarah", href: "profil.html" },
          { label: "Tim & Manajemen", href: "tim.html" },
          { label: "Sertifikasi & Pencapaian", href: "sertifikasi.html" },
          { label: "Klien & Mitra", href: "klien.html" }
        ]
      },
      {
        title: "Layanan",
        links: [
          { label: "Manajemen Proyek Renovasi", href: "detail-layanan.html#manajemen-proyek" },
          { label: "Survei & Perencanaan", href: "detail-layanan.html#survei-perencanaan" },
          { label: "Supervisi & Mutu", href: "detail-layanan.html#supervisi-mutu" },
          { label: "Konsultasi Teknis", href: "detail-layanan.html#konsultasi-teknis" }
        ]
      },
      {
        title: "Proyek",
        links: [
          { label: "Portofolio & Proyek", href: "portofolio.html" },
          { label: "Studi Kasus", href: "studi-kasus.html" },
          { label: "Solusi Industri", href: "solusi.html" },
          { label: "Galeri Perusahaan", href: "galeri.html" }
        ]
      }
    ].map(function (col) {
      var links = col.links.map(function (l) {
        return '<li><a href="' + l.href + '">' + l.label + "</a></li>";
      }).join("");
      return '<div><p class="meta">' + col.title + '</p><ul>' + links + "</ul></div>";
    }).join("");

    var socials = (SITE.socials || []).map(function (s) {
      return '<a href="' + s.href + '" target="_blank" rel="noreferrer noopener">' + s.label + "</a>";
    }).join("");

    return '<footer class="ftr"><div class="wrap ftr-in">' +
      '<div class="ftr-top"><div><p class="meta">' + escapeHtmlSafe(SITE.footerSince || "") + '</p>' +
      '<p class="display">' + escapeHtmlSafe(BRAND.name) + '</p>' +
      "<p>" + escapeHtmlSafe(SITE.footerAbout || "") + "</p>" +
      '<a class="btn btn--ghost mt-32" href="' + WA + '" target="_blank" rel="noreferrer noopener">Diskusi lewat WhatsApp</a></div>' +
      '<div class="ftr-cols">' + columns + "</div></div>" +
      '<div class="ftr-mid"><div><p class="meta">Kantor</p><p class="mt-10"><a href="' + BRAND.maps + '" target="_blank" rel="noreferrer noopener">' + BRAND.address + "</a></p></div>" +
      '<div><p class="meta">Kontak</p><ul><li><a href="' + BRAND.phoneHref + '">' + BRAND.phone + "</a></li>" +
      '<li><a href="mailto:' + BRAND.email + '">' + BRAND.email + "</a></li></ul></div>" +
      '<div><p class="meta">Jam kerja</p><p class="mt-10">' + BRAND.hours + "</p>" +
      '<div class="socials">' + socials + "</div></div></div>" +
      '<div class="ftr-bottom"><p>© ' + escapeHtmlSafe(SITE.copyrightYear || "") + " " + escapeHtmlSafe(SITE.legalName || BRAND.name) + '. Seluruh hak dilindungi.</p>' +
      (SITE.footerDemoNote ? "<p>" + escapeHtmlSafe(SITE.footerDemoNote) + "</p>" : "") + "</div>" +
      "</div></footer>";
  }

  // ---- mount shared chrome ----
  var headerSlot = document.querySelector("[data-site-header]");
  if (headerSlot) headerSlot.outerHTML = header();
  var footerSlot = document.querySelector("[data-site-footer]");
  if (footerSlot) footerSlot.outerHTML = footer();



  // ---- bilingual interface: Indonesian (default) <-> English ----
  // Terjemahan memakai kamus lokal (assets/i18n-en.js), BUKAN Google Translate.
  // Jadi bekerja di semua halaman, tanpa internet tambahan, juga lewat file://.
  // Teks sumber HTML tetap Indonesia; bahasa dipilih lewat tombol ID / EN dan
  // disimpan di browser (localStorage) agar berlaku di semua halaman.
  var DICT = (window.KARSA_I18N && window.KARSA_I18N.en) || {};
  (function () { var x = SITE.i18nExtra || {}; for (var k in x) { if (Object.prototype.hasOwnProperty.call(x, k)) DICT[k] = x[k]; } })();
  var PATTERNS = [
    [/^Menampilkan (\d+) dari (\d+) proyek$/, "Showing $1 of $2 projects"],
    [/^Terima kasih, (.+)\.$/, "Thank you, $1."]
  ];
  var WA_MSG = {};
  if (SITE.waMessage && SITE.waMessageEn) WA_MSG[SITE.waMessage] = SITE.waMessageEn;
  WA_MSG["Halo " + BRAND.name + ", saya ingin berkonsultasi mengenai layanan renovasi."] = "Hello " + BRAND.name + ", I would like to consult about your renovation services.";
  var META_SELECTOR = 'meta[name="description"],meta[property="og:title"],meta[property="og:description"],meta[property="og:image:alt"],meta[name="twitter:title"],meta[name="twitter:description"],meta[name="twitter:image:alt"]';
  var ATTRS = ["alt", "aria-label", "placeholder", "title"];
  var activeLanguage = "id";
  var observer = null;

  function norm(text) { return String(text).replace(/\s+/g, " ").trim(); }

  function lookup(text) {
    var key = norm(text);
    if (!key) return null;
    if (Object.prototype.hasOwnProperty.call(DICT, key)) return DICT[key];
    for (var i = 0; i < PATTERNS.length; i++) {
      if (PATTERNS[i][0].test(key)) return key.replace(PATTERNS[i][0], PATTERNS[i][1]);
    }
    return null;
  }

  function translateTextNode(node, lang) {
    // Jika isi node diubah skrip lain (mis. penghitung filter), anggap itu teks sumber baru.
    if (node.__tr !== undefined && node.nodeValue !== node.__tr) { node.__orig = node.nodeValue; node.__tr = undefined; }
    if (node.__orig === undefined) node.__orig = node.nodeValue;
    var out = node.__orig;
    if (lang === "en") {
      var hit = lookup(node.__orig);
      if (hit !== null) {
        var lead = node.__orig.match(/^\s*/)[0];
        var trail = node.__orig.match(/\s*$/)[0];
        out = lead + hit + trail;
      }
    }
    node.__tr = out;
    if (node.nodeValue !== out) node.nodeValue = out;
  }

  function translateAttrs(el, lang) {
    ATTRS.forEach(function (attr) {
      if (!el.hasAttribute(attr)) return;
      var store = "data-i18n-" + attr;
      var cur = el.getAttribute(attr);
      var last = el.getAttribute(store + "-tr");
      if (last !== null && cur !== last) { el.removeAttribute(store); }   // diubah skrip lain
      if (!el.hasAttribute(store)) el.setAttribute(store, cur);
      var orig = el.getAttribute(store);
      var out = orig;
      if (lang === "en") { var hit = lookup(orig); if (hit !== null) out = hit; }
      el.setAttribute(store + "-tr", out);
      if (cur !== out) el.setAttribute(attr, out);
    });
  }

  function translateWaLink(a, lang) {
    var href = a.getAttribute("data-i18n-href") || a.getAttribute("href");
    if (!href || href.indexOf("https://wa.me/") !== 0 || href.indexOf("?text=") === -1) return;
    if (!a.hasAttribute("data-i18n-href")) a.setAttribute("data-i18n-href", href);
    var base = href.split("?text=")[0];
    var msg = "";
    try { msg = decodeURIComponent(href.split("?text=")[1]); } catch (e) { return; }
    var out = href;
    if (lang === "en" && WA_MSG[msg]) out = base + "?text=" + encodeURIComponent(WA_MSG[msg]);
    a.setAttribute("href", out);
  }

  function translateTree(root, lang) {
    if (!root) return;
    if (root.nodeType === 3) { translateTextNode(root, lang); return; }
    if (root.nodeType !== 1) return;
    var skip = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1 };
    if (skip[root.nodeName]) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (n.nodeType === 1 && skip[n.nodeName]) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    translateAttrs(root, lang);
    if (root.nodeName === "A") translateWaLink(root, lang);
    var n;
    while ((n = walker.nextNode())) {
      if (n.nodeType === 3) {
        if (n.nodeValue.trim() || n.__orig !== undefined) translateTextNode(n, lang);
      } else {
        translateAttrs(n, lang);
        if (n.nodeName === "A") translateWaLink(n, lang);
      }
    }
  }

  function translateHead(lang) {
    if (document.title) {
      if (document.documentElement.getAttribute("data-i18n-title") === null) document.documentElement.setAttribute("data-i18n-title", document.title);
      var t0 = document.documentElement.getAttribute("data-i18n-title");
      var t1 = lang === "en" ? lookup(t0) : null;
      document.title = t1 !== null ? t1 : t0;
    }
    document.querySelectorAll(META_SELECTOR).forEach(function (m) {
      if (!m.hasAttribute("data-i18n-content")) m.setAttribute("data-i18n-content", m.getAttribute("content") || "");
      var o = m.getAttribute("data-i18n-content");
      var h = lang === "en" ? lookup(o) : null;
      m.setAttribute("content", h !== null ? h : o);
    });
    document.documentElement.setAttribute("lang", lang === "en" ? "en" : "id");
  }

  function updateLanguageButtons(lang) {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      var selected = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-current", selected);
      btn.setAttribute("aria-pressed", String(selected));
    });
  }

  function startObserver() {
    if (!("MutationObserver" in window)) return;
    if (!observer) {
      observer = new MutationObserver(function (records) {
        if (activeLanguage !== "en") return;
        observer.disconnect();
        records.forEach(function (r) {
          if (r.type === "childList") r.addedNodes.forEach(function (n) { translateTree(n, "en"); });
          else if (r.type === "characterData") translateTextNode(r.target, "en");
          else if (r.type === "attributes" && r.target.nodeType === 1) translateAttrs(r.target, "en");
        });
        attach();
      });
    }
    attach();
  }
  function attach() {
    observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }

  // Cadangan untuk file:// (beberapa browser tidak membagikan localStorage antar-file):
  // tautan internal membawa ?lang=en|id agar pilihan bahasa tetap terbawa antar halaman.
  function carryLanguage(lang) {
    if (window.location.protocol !== "file:") return;
    document.querySelectorAll("a[href]").forEach(function (a) {
      var h = a.getAttribute("href");
      var m = h && h.match(/^([A-Za-z0-9_\-]+\.html)(\?[^#]*)?(#.*)?$/);
      if (!m) return;
      a.setAttribute("href", m[1] + "?lang=" + lang + (m[3] || ""));
    });
  }

  function setLanguage(lang, persist) {
    lang = lang === "en" ? "en" : "id";
    activeLanguage = lang;
    if (observer) observer.disconnect();
    carryLanguage(lang);
    translateTree(document.body, lang);
    translateHead(lang);
    updateLanguageButtons(lang);
    if (persist) { try { localStorage.setItem("karsa-language", lang); } catch (e) {} }
    startObserver();
  }

  (function initLanguage() {
    var lang = "id";
    var fromUrl = (window.location.search.match(/[?&]lang=(en|id)\b/) || [])[1];
    try { lang = localStorage.getItem("karsa-language") || "id"; } catch (e) {}
    if (fromUrl) lang = fromUrl;
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLanguage(btn.getAttribute("data-lang"), true);
      });
    });
    setLanguage(lang, !!fromUrl);
  })();

  // ---- active navigation ----
  var file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  var group = document.body.getAttribute("data-group");
  document.querySelectorAll(".nav > ul > li").forEach(function (li) {
    if (li.getAttribute("data-file") === file || (file === "detail-layanan.html" && li.getAttribute("data-group") === "layanan")) li.classList.add("is-active");
    else if (group && li.getAttribute("data-group") === group) li.classList.add("is-active");
  });

  // ---- mobile menu ----
  var burger = document.querySelector(".burger");
  var panel = document.getElementById("mobile-menu");
  if (burger && panel) {
    burger.addEventListener("click", function () {
      var open = panel.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    panel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        panel.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
    window.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && panel.classList.contains("is-open")) {
        panel.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
    });
  }

  // ---- reveal on scroll ----
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  // ---- floating buttons ----
  var fab = document.querySelector(".fab-wa");
  var top = document.querySelector(".to-top");
  function onScroll() {
    var y = window.scrollY;
    if (fab) fab.classList.toggle("is-visible", y > 420);
    if (top) top.classList.toggle("is-visible", y > 900);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (top) top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  // ---- service tabs ----
  var tabs = document.querySelectorAll('[role="tab"]');
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (other) {
        other.setAttribute("aria-selected", "false");
        other.setAttribute("tabindex", "-1");
        var p = document.getElementById(other.getAttribute("aria-controls"));
        if (p) p.hidden = true;
      });
      tab.setAttribute("aria-selected", "true");
      tab.setAttribute("tabindex", "0");
      var panelEl = document.getElementById(tab.getAttribute("aria-controls"));
      if (panelEl) panelEl.hidden = false;
    });
  });

  // ---- service tab deep links ----
  function activateServiceHash() {
    var hash = (window.location.hash || "").replace(/^#/, "");
    if (!hash) return;
    var target = document.getElementById("tab-" + hash);
    if (target) target.click();
  }
  activateServiceHash();
  window.addEventListener("hashchange", activateServiceHash);

  // ---- testimonial slider ----
  var testimonial = document.querySelector("[data-testimonial-slider]");
  if (testimonial) {
    var slides = Array.prototype.slice.call(testimonial.querySelectorAll("[data-testimonial-slide]"));
    var current = 0;
    var count = testimonial.querySelector("[data-testimonial-count]");
    function showTestimonial(next) {
      if (!slides.length) return;
      current = (next + slides.length) % slides.length;
      slides.forEach(function (slide, i) { slide.hidden = i !== current; });
      if (count) count.textContent = String(current + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
    }
    var prev = testimonial.querySelector("[data-testimonial-prev]");
    var next = testimonial.querySelector("[data-testimonial-next]");
    if (prev) prev.addEventListener("click", function () { showTestimonial(current - 1); });
    if (next) next.addEventListener("click", function () { showTestimonial(current + 1); });
    showTestimonial(0);
  }

  // ---- portfolio filter ----
  var pfFilters = document.querySelectorAll("[data-pf-filter]");
  if (pfFilters.length) {
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-pf-category]"));
    var count = document.querySelector("[data-pf-count]");
    pfFilters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var value = btn.getAttribute("data-pf-filter");
        pfFilters.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        var shown = 0;
        cards.forEach(function (card) {
          var match = value === "Semua" || card.getAttribute("data-pf-category") === value;
          card.hidden = !match;
          if (match) shown += 1;
        });
        if (count) count.textContent = "Menampilkan " + shown + " dari " + cards.length + " proyek";
      });
    });
  }

  // ---- gallery filter + lightbox ----
  var gallery = document.querySelector("[data-gallery]");
  if (gallery) {
    var gFilters = gallery.querySelectorAll("[data-g-filter]");
    var items = Array.prototype.slice.call(gallery.querySelectorAll("[data-g-category]"));
    gFilters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var value = btn.getAttribute("data-g-filter");
        gFilters.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        items.forEach(function (item) {
          item.hidden = !(value === "Semua" || item.getAttribute("data-g-category") === value);
        });
      });
    });

    var lb = document.getElementById("lightbox");
    var lbImg = lb ? lb.querySelector("img") : null;
    var lbTitle = lb ? lb.querySelector("strong") : null;
    var lbCap = lb ? lb.querySelector("figcaption span") : null;
    var visible = [];
    var index = 0;

    function render() {
      var item = visible[index];
      if (!item) return;
      var img = item.querySelector("img");
      lbImg.src = img.getAttribute("src");
      lbImg.alt = img.getAttribute("alt");
      lbTitle.textContent = item.getAttribute("data-title") || "";
      lbCap.textContent = item.getAttribute("data-caption") || "";
    }
    function open(item) {
      visible = items.filter(function (el) { return !el.hidden; });
      index = visible.indexOf(item);
      render();
      lb.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }
    function close() {
      lb.classList.remove("is-open");
      document.body.style.overflow = "";
    }
    items.forEach(function (item) {
      item.addEventListener("click", function () { open(item); });
    });
    if (lb) {
      lb.querySelector(".lb-close").addEventListener("click", close);
      lb.querySelector(".lb-prev").addEventListener("click", function () {
        index = (index - 1 + visible.length) % visible.length; render();
      });
      lb.querySelector(".lb-next").addEventListener("click", function () {
        index = (index + 1) % visible.length; render();
      });
      lb.addEventListener("click", function (event) { if (event.target === lb) close(); });
      window.addEventListener("keydown", function (event) {
        if (!lb.classList.contains("is-open")) return;
        if (event.key === "Escape") close();
        if (event.key === "ArrowLeft") { index = (index - 1 + visible.length) % visible.length; render(); }
        if (event.key === "ArrowRight") { index = (index + 1) % visible.length; render(); }
      });
    }
  }

  // ---- contact form ----
  var form = document.getElementById("contact-form");
  if (form) {
    var summary = document.getElementById("contact-summary");
    function setError(name, message) {
      var el = form.querySelector('[data-err="' + name + '"]');
      if (el) el.textContent = message || "";
    }
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(form);
      var values = {
        name: (data.get("name") || "").trim(),
        company: (data.get("company") || "").trim(),
        email: (data.get("email") || "").trim(),
        phone: (data.get("phone") || "").trim(),
        purpose: data.get("purpose") || "",
        propertyType: data.get("propertyType") || "",
        rooms: (data.get("rooms") || "").trim(),
        message: (data.get("message") || "").trim()
      };
      var errors = {};
      if (!values.name) errors.name = "Nama wajib diisi.";
      if (!values.company) errors.company = "Nama properti atau perusahaan wajib diisi.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = "Masukkan alamat email yang valid.";
      if (!values.purpose) errors.purpose = "Pilih tujuan permintaan.";
      if (!values.propertyType) errors.propertyType = "Pilih jenis properti.";
      if (values.message.length < 12) errors.message = "Ceritakan kebutuhan Anda minimal 12 karakter.";

      ["name", "company", "email", "purpose", "propertyType", "message"].forEach(function (key) {
        setError(key, errors[key] || "");
      });
      if (Object.keys(errors).length) return;

      var rows = [
        ["Nama", values.name],
        ["Properti / perusahaan", values.company],
        ["Email", values.email],
        ["Telepon", values.phone || "Tidak diisi"],
        ["Tujuan", values.purpose],
        ["Jenis properti", values.propertyType],
        ["Jumlah kamar", values.rooms || "Tidak diisi"]
      ];
      var list = rows.map(function (row) {
        return '<div><dt class="meta">' + row[0] + "</dt><dd>" + escapeHtml(row[1]) + "</dd></div>";
      }).join("");
      var firstName = values.name.split(" ")[0];
      var waMessage = encodeURIComponent(
        "Halo " + BRAND.name + ", saya " + values.name + " dari " + values.company + ". " + values.message
      );
      summary.innerHTML =
        '<span class="capsule">✓ Ringkasan permintaan</span>' +
        "<h3>Terima kasih, " + escapeHtml(firstName) + ".</h3>" +
        "<p>Isian Anda sudah tervalidasi dan ditampilkan di bawah ini. Situs ini adalah demo, sehingga permintaan belum terkirim ke tim " + escapeHtmlSafe(BRAND.name) + ".</p>" +
        '<dl class="summary-list">' + list + "</dl>" +
        '<div class="summary-msg"><p class="meta">Kebutuhan</p><p>' + escapeHtml(values.message) + "</p></div>" +
        '<p class="text-xs mt-16">Agar permintaan benar-benar terkirim dan tersimpan, formulir ini memerlukan integrasi email atau basis data.</p>' +
        '<div class="summary-actions">' +
        '<a class="btn" href="https://wa.me/' + BRAND.whatsapp + "?text=" + waMessage + '" target="_blank" rel="noreferrer noopener">Lanjutkan lewat WhatsApp</a>' +
        '<button class="btn btn--line" type="button" id="contact-reset">Isi formulir baru</button></div>';

      form.hidden = true;
      summary.hidden = false;
      summary.querySelector("#contact-reset").addEventListener("click", function () {
        form.reset();
        ["name", "company", "email", "purpose", "propertyType", "message"].forEach(function (key) { setError(key, ""); });
        form.hidden = false;
        summary.hidden = true;
        summary.innerHTML = "";
        form.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      summary.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char];
    });
  }
})();
