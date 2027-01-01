(function () {
  "use strict";

  var WA_NUMBER = "6281234567890";
  var state = {
    lang: "id",
    roomFilter: "all",
    selectedRoom: "signature-suite",
    showcaseTab: "facilities",
    galleryFilter: "all",
    lightboxIndex: -1,
    reviewIndex: 0
  };

  var ROOMS = [
    {
      id: "quiet-deluxe", idx: "01", cat: "kamar",
      name: { id: "Quiet Deluxe Room", en: "Quiet Deluxe Room" },
      summary: { id: "Kamar king bernuansa kenari gelap dengan meja kerja terpisah dan jendela penuh cahaya.", en: "Smoked walnut king bedroom featuring a dedicated writing desk and full daylight window." },
      desc: { id: "Dirancang bagi tamu solo atau pasangan untuk kunjungan kerja maupun akhir pekan singkat. Panel kepala ranjang kayu walnut dipadukan tirai linen ganda untuk tidur berkualitas.", en: "Tailored for solo guests or couples on brief work trips or weekend retreats. Dark walnut paneling pairs with blackout-lined linen drapes for restorative rest." },
      img: "assets/images/deluxe-quiet.webp",
      alt: { id: "Interior Quiet Deluxe Room dengan panel kayu walnut gelap", en: "Quiet Deluxe Room interior with smoked walnut headboard" },
      area: "34 m²", cap: { id: "2 Tamu", en: "2 Guests" }, bed: { id: "1 King Bed", en: "1 King Bed" },
      view: { id: "Taman Dalam / Kota", en: "Inner Courtyard / City" }, rate: 1650000,
      amenities: {
        id: ["Wi-Fi serat optik kecepatan tinggi", "Rain shower & perlengkapan mandi botani", "Smart TV 50 inci & speaker akustik", "Mesin kopi kapsul & pilihan teh daun"],
        en: ["High-speed fiber Wi-Fi", "Rain shower & botanical bath amenities", "50-inch smart TV & acoustic speaker", "Espresso machine & loose-leaf tea set"]
      },
      policies: {
        id: ["Bebas asap rokok di seluruh area kamar", "Pembatalan fleksibel hingga H-3 (contoh)", "Deposit jaminan Rp500.000 saat check-in (contoh)"],
        en: ["Strictly non-smoking interior", "Flexible cancellation up to 3 days prior (sample)", "IDR 500.000 refundable deposit on arrival (sample)"]
      }
    },
    {
      id: "courtyard-twin", idx: "02", cat: "kamar",
      name: { id: "Courtyard Twin Room", en: "Courtyard Twin Room" },
      summary: { id: "Dua tempat tidur single nyaman dengan lantai kayu hangat dan akses cepat menuju taman.", en: "Two comfortable twin beds over warm timber flooring with calm courtyard orientation." },
      desc: { id: "Pilihan ideal bagi rekan kerja atau sahabat yang menginginkan ketenangan visual dan ruang penyimpanan rapi selama menginap di kota.", en: "An ideal layout for colleagues or friends seeking clean storage, soft acoustics, and generous floor circulation." },
      img: "assets/images/deluxe-quiet.webp",
      alt: { id: "Ilustrasi material kamar Courtyard Twin", en: "Material preview of Courtyard Twin Room" },
      note: { id: "Ilustrasi interior kamar (menggunakan foto aset Quiet Deluxe).", en: "Interior preview (reusing Quiet Deluxe photography)." },
      area: "36 m²", cap: { id: "2 Tamu", en: "2 Guests" }, bed: { id: "2 Twin Beds", en: "2 Twin Beds" },
      view: { id: "Koridor Hijau", en: "Garden Corridor" }, rate: 1750000,
      amenities: {
        id: ["Dua set perlengkapan tidur linen lembut", "Meja kerja dengan port USB-C terintegrasi", "Area shower terpisah dengan batu alam", "Sarapan pagi di Atelier untuk 2 tamu"],
        en: ["Twin beds dressed in breathable linen", "Work desk with integrated USB-C ports", "Walk-in natural stone shower", "Daily Atelier breakfast for 2 guests"]
      },
      policies: {
        id: ["Tidak tersedia ranjang tambahan di kategori ini", "Check-in awal mengikuti ketersediaan unit", "Deposit jaminan Rp500.000 saat check-in (contoh)"],
        en: ["Extra bed is not available for this category", "Early check-in subject to room readiness", "IDR 500.000 refundable deposit on arrival (sample)"]
      }
    },
    {
      id: "signature-suite", idx: "03", cat: "suite",
      name: { id: "Serein Signature Suite", en: "Serein Signature Suite" },
      summary: { id: "Suite sudut bermandikan cahaya pagi dengan dinding limewash gading dan area duduk santai.", en: "Sunlit corner suite with ivory limewash walls, low oak bed, and dedicated lounge seating." },
      desc: { id: "Kategori unggulan Serein Hotel yang mengutamakan ruang bernapas. Tirai tipis setinggi plafon menyaring cahaya lembut pagi di atas lantai batu kapur pucat.", en: "Our flagship suite prioritizing airy volume and quiet tactile warmth. Floor-to-ceiling sheer drapes filter morning daylight across pale limestone floors." },
      img: "assets/images/suite-ivory.webp",
      alt: { id: "Serein Signature Suite dengan dinding limewash gading", en: "Serein Signature Suite with ivory limewash walls" },
      area: "58 m²", cap: { id: "2–3 Tamu", en: "2–3 Guests" }, bed: { id: "1 Super King Bed", en: "1 Super King Bed" },
      view: { id: "Perbukitan & Kolam", en: "Hills & Reflecting Pool" }, rate: 2850000,
      amenities: {
        id: ["Area duduk santai & meja kopi batu alam", "Bak berendam freestanding (bathtub)", "Sarapan Atelier atau in-room breakfast", "Akses prioritas ke sesi sore spa"],
        en: ["Lounge corner with sculpted stone table", "Freestanding soaking bathtub", "Atelier or complimentary in-room breakfast", "Priority booking for afternoon spa slots"]
      },
      policies: {
        id: ["Tersedia 1 extra bed atas permintaan (biaya contoh)", "Perubahan tanggal gratis 1x hingga H-5 (contoh)", "Deposit jaminan Rp1.000.000 saat check-in (contoh)"],
        en: ["One extra bed available on request (sample fee)", "One complimentary date change up to 5 days prior (sample)", "IDR 1.000.000 refundable deposit on arrival (sample)"]
      }
    },
    {
      id: "atelier-residence", idx: "04", cat: "residence",
      name: { id: "Atelier Pool Residence", en: "Atelier Pool Residence" },
      summary: { id: "Unit tinggal luas untuk masa inap panjang dengan akses dekat kolam dan ruang keluarga privat.", en: "Spacious extended-stay residence with private lounge zone and direct wellness wing access." },
      desc: { id: "Dirancang untuk keluarga kecil maupun tamu eksekutif yang tinggal beberapa malam. Menyediakan ruang santap privat serta area kerja tenang yang terpisah dari kamar tidur utama.", en: "Built for small families or executives staying multiple nights. Includes a private dining nook and acoustic study separated from the primary bedroom." },
      img: "assets/images/spa-pool.webp",
      alt: { id: "Akses kolam batu kapur Atelier Pool Residence", en: "Limestone pool wing accessible from Atelier Pool Residence" },
      note: { id: "Menampilkan sayap kolam tenang yang terhubung (aset foto kolam).", en: "Showing connected pool wing (reusing pool asset)." },
      area: "92 m²", cap: { id: "4 Tamu", en: "4 Guests" }, bed: { id: "1 King + 1 Sofa Lounge", en: "1 King + 1 Daybed" },
      view: { id: "Kolam & Kolonade", en: "Pool & Colonnade" }, rate: 5200000,
      amenities: {
        id: ["Ruang tamu & meja makan 4 kursi", "Pantry ringkas dengan peralatan seduh lengkap", "Antar-jemput bandara/stasiun 1x (contoh)", "Laundry 4 potong per hari termasuk"],
        en: ["Living room & 4-seat dining table", "Minimalist pantry with full brew ware", "One-way station/airport transfer (sample)", "Complimentary 4-piece daily laundry"]
      },
      policies: {
        id: ["Check-out fleksibel hingga 13.00 bila tersedia", "Tidak diperbolehkan pesta privat", "Deposit jaminan Rp1.500.000 saat check-in (contoh)"],
        en: ["Flexible check-out until 13:00 subject to availability", "Private events are not permitted", "IDR 1.500.000 refundable deposit on arrival (sample)"]
      }
    }
  ];

  var GALLERY = [
    { cat: "arsitektur", img: "assets/images/hero-facade.webp", title: { id: "Fasad & Kolam Pantul", en: "Facade & Reflecting Pool" }, cap: { id: "Dinding batu travertine dan bingkai perunggu gelap saat senja.", en: "Warm travertine elevations framed in ink-black bronze at dusk." } },
    { cat: "arsitektur", img: "assets/images/lobby-atrium.webp", title: { id: "Atrium Lobi Dua Lantai", en: "Double-Height Lobby Atrium" }, cap: { id: "Tangga baja hitam melengkung di bawah skylight alami.", en: "Sculptural ink-black steel stair beneath skylight shadows." } },
    { cat: "kamar", img: "assets/images/suite-ivory.webp", title: { id: "Serein Signature Suite", en: "Serein Signature Suite" }, cap: { id: "Tekstur dinding limewash gading dan cahaya pagi.", en: "Ivory limewash plaster warmed by morning sunlight." } },
    { cat: "kamar", img: "assets/images/deluxe-quiet.webp", title: { id: "Quiet Deluxe Room", en: "Quiet Deluxe Room" }, cap: { id: "Kontras kayu walnut gelap dengan pencahayaan kuningan.", en: "Contrast of smoked walnut paneling and brass lighting." } },
    { cat: "dining", img: "assets/images/restaurant-atelier.webp", title: { id: "Atelier Dining Room", en: "Atelier Dining Room" }, cap: { id: "Jarak meja lega dan cahaya hangat untuk makan malam intim.", en: "Generously spaced dark oak tables lit by brass table lamps." } },
    { cat: "wellness", img: "assets/images/spa-pool.webp", title: { id: "Kolam Batu Kapur & Spa", en: "Limestone Pool & Wellness" }, cap: { id: "Kolonade tenang yang menyatukan ruang renang dalam dan luar.", en: "Bronze colonnade uniting indoor and outdoor limestone waters." } }
  ];

  var REVIEWS = [
    { rating: "5.0 / 5.0", stay: { id: "Menginap di Signature Suite", en: "Stayed in Signature Suite" }, quote: { id: "Akhirnya menemukan hotel yang benar-benar menghargai keheningan. Suara lalu lintas nyaris tidak terdengar dan pencahayaan kamar saat malam terasa sangat menenangkan.", en: "Finally a city hotel that genuinely respects silence. Street noise completely fades away and the warm evening lighting feels restorative." }, author: "Raka Mahendra", role: { id: "Arsitek · Contoh Ulasan", en: "Architect · Sample Review" } },
    { rating: "4.9 / 5.0", stay: { id: "Menginap di Quiet Deluxe Room", en: "Stayed in Quiet Deluxe Room" }, quote: { id: "Meja kerjanya nyaman untuk panggilan bisnis sepanjang pagi, lalu sore hari bisa langsung turun ke kolam batu kapur yang sepi. Komunikasi WhatsApp timnya juga sangat sigap.", en: "The writing desk worked beautifully for morning calls, followed by a quiet afternoon beside the limestone pool. WhatsApp concierge replies were effortless." }, author: "Clarissa Tan", role: { id: "Konsultan Produk · Contoh Ulasan", en: "Product Consultant · Sample Review" } },
    { rating: "5.0 / 5.0", stay: { id: "Paket Atelier Dinner & Suite", en: "Atelier Dinner & Suite Package" }, quote: { id: "Makan malam di Atelier tidak terasa terburu-buru. Jarak antarmeja lega, menu lokalnya disajikan ringan dan bersih, cocok untuk merayakan ulang tahun pernikahan kami.", en: "Dinner at Atelier never felt rushed. Spacious tables, refined seasonal plates, and attentive pacing made our anniversary memorable." }, author: "Dimas & Ayu Hartono", role: { id: "Pasangan Tamu · Contoh Ulasan", en: "Guest Couple · Sample Review" } },
    { rating: "4.9 / 5.0", stay: { id: "Menginap di Atelier Residence", en: "Stayed in Atelier Residence" }, quote: { id: "Detail material seperti sakelar kuningan, tekstur dinding, hingga pilihan teh daun membuat masa inap tiga malam terasa seperti pulang ke galeri tinggal pribadi.", en: "Every small touch—from brass fixtures to textured walls and loose-leaf tea—made three nights feel like staying inside a quiet private residence." }, author: "Elena Lindqvist", role: { id: "Editor Desain · Contoh Ulasan", en: "Design Editor · Sample Review" } }
  ];

  var VIDEOS = [
    { id: "film-arch", idx: "01", dur: "01:42", poster: "assets/images/hero-facade.webp", title: { id: "Film Arsitektur: Cahaya & Batu", en: "Architectural Film: Light & Stone" }, summary: { id: "Cuplikan suasana fajar hingga senja di fasad travertine dan atrium. (Tautan contoh — ganti dengan URL video klien).", en: "A quiet sequence moving from skylight morning to dusk across the travertine facade. (Sample link)." }, url: "https://www.youtube.com/" },
    { id: "film-pool", idx: "02", dur: "01:18", poster: "assets/images/spa-pool.webp", title: { id: "Ritual Pagi di Kolam & Atelier", en: "Morning Rituals: Pool & Atelier" }, summary: { id: "Perjalanan singkat dari sesi berenang pagi hingga sarapan hangat di Atelier. (Tautan contoh).", en: "A calm morning walk from the limestone pool to fresh breakfast service at Atelier. (Sample link)." }, url: "https://www.youtube.com/" }
  ];

  function fmtIdr(amount) {
    var num = amount.toLocaleString("id-ID");
    return state.lang === "id" ? "Rp" + num + " / malam" : "IDR " + num + " / night";
  }

  function calcNights(a, b) {
    if (!a || !b) return 0;
    var s = Date.parse(a + "T00:00:00Z");
    var e = Date.parse(b + "T00:00:00Z");
    if (isNaN(s) || isNaN(e) || e <= s) return 0;
    return Math.round((e - s) / 86400000);
  }

  function applyLang() {
    document.documentElement.lang = state.lang;
    document.title = state.lang === "id"
      ? "Serein Hotel — Akomodasi Butik Tenang & Elegan"
      : "Serein Hotel — Quiet Boutique Hotel & Suites";
    document.querySelectorAll("[data-id]").forEach(function (el) {
      el.textContent = el.getAttribute("data-" + state.lang);
    });
    document.querySelectorAll("[data-ph-id]").forEach(function (el) {
      el.setAttribute("placeholder", el.getAttribute("data-ph-" + state.lang));
    });
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    var floatWa = document.getElementById("float-wa");
    if (floatWa) {
      var txt = state.lang === "id"
        ? "Halo Serein Hotel, saya ingin menanyakan informasi kamar."
        : "Hello Serein Hotel, I would like to inquire about rooms.";
      floatWa.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(txt);
    }
    renderRooms();
    renderGallery();
    renderReview();
    updateNightsLabel();
  }

  function renderRooms() {
    var visible = state.roomFilter === "all"
      ? ROOMS
      : ROOMS.filter(function (r) { return r.cat === state.roomFilter; });
    if (!visible.some(function (r) { return r.id === state.selectedRoom; }) && visible.length) {
      state.selectedRoom = visible[0].id;
    }
    var grid = document.getElementById("rooms-grid");
    if (grid) {
      grid.innerHTML = visible.map(function (r) {
        var sel = r.id === state.selectedRoom;
        return '<button type="button" class="room-card' + (sel ? " selected" : "") + '" data-room-id="' + r.id + '">' +
          '<div class="room-thumb"><img loading="lazy" src="' + r.img + '" alt="' + r.alt[state.lang] + '"></div>' +
          '<div class="room-card-body"><div>' +
          '<div class="room-meta-row"><span class="mono" style="color:var(--brass)">' + r.idx + '</span><span class="mono">' + r.area + " · " + r.cap[state.lang] + '</span></div>' +
          "<h3>" + r.name[state.lang] + "</h3>" +
          "<p>" + r.summary[state.lang] + "</p></div>" +
          '<div class="room-card-foot"><span class="mono">' + fmtIdr(r.rate) + '</span><span style="text-transform:uppercase;letter-spacing:.08em;color:' + (sel ? "var(--brass)" : "var(--ink-muted)") + '">' + (sel ? (state.lang === "id" ? "Dipilih" : "Active") : (state.lang === "id" ? "Detail" : "Inspect")) + "</span></div></div></button>";
      }).join("");
      grid.querySelectorAll(".room-card").forEach(function (card) {
        card.addEventListener("click", function () {
          state.selectedRoom = card.getAttribute("data-room-id");
          renderRooms();
        });
      });
    }

    var active = visible.find(function (r) { return r.id === state.selectedRoom; }) || ROOMS[0];
    var detail = document.getElementById("detail-kamar");
    if (detail) {
      var noteHtml = active.note ? '<p class="panel-glass reuse-note">' + active.note[state.lang] + "</p>" : "";
      detail.innerHTML =
        '<div class="room-detail-media"><img loading="lazy" src="' + active.img + '" alt="' + active.alt[state.lang] + '">' + noteHtml + "</div>" +
        '<div class="room-detail-body"><div>' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:.5rem;font-size:.75rem">' +
        '<span class="eyebrow">' + (state.lang === "id" ? "Detail Kamar Terpilih" : "Selected Room Specification") + "</span>" +
        '<span class="mono muted">' + (state.lang === "id" ? "Tarif contoh · " : "Sample rate · ") + '<strong style="color:var(--ink)">' + fmtIdr(active.rate) + "</strong></span></div>" +
        '<h3 class="h3-editorial">' + active.name[state.lang] + "</h3>" +
        '<p class="muted" style="margin-top:.75rem;font-size:.9375rem">' + active.desc[state.lang] + "</p>" +
        '<div class="spec-strip">' +
        "<div><label>" + (state.lang === "id" ? "Luas" : "Area") + "</label><p class='mono'>" + active.area + "</p></div>" +
        "<div><label>" + (state.lang === "id" ? "Ranjang" : "Bed") + "</label><p>" + active.bed[state.lang] + "</p></div>" +
        "<div><label>" + (state.lang === "id" ? "Kapasitas" : "Capacity") + "</label><p>" + active.cap[state.lang] + "</p></div></div>" +
        '<div class="detail-lists">' +
        '<div><h4 style="font-size:.75rem;letter-spacing:.12em;text-transform:uppercase">' + (state.lang === "id" ? "Fasilitas Termasuk" : "In-Room Amenities") + '</h4><ul class="bullet-list">' + active.amenities[state.lang].map(function (a) { return "<li>" + a + "</li>"; }).join("") + "</ul></div>" +
        '<div><h4 style="font-size:.75rem;letter-spacing:.12em;text-transform:uppercase">' + (state.lang === "id" ? "Kebijakan Kamar" : "Room Policies") + '</h4><ul class="bullet-list">' + active.policies[state.lang].map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul></div></div></div>" +
        '<div class="detail-foot"><span class="muted" style="font-size:.75rem">' + (state.lang === "id" ? "Pemandangan: " : "View: ") + '<strong style="color:var(--ink)">' + active.view[state.lang] + "</strong></span>" +
        '<button type="button" class="btn btn-ink" id="inquire-room-btn">' + (state.lang === "id" ? "Tanya Kamar Ini ↗" : "Inquire This Room ↗") + "</button></div></div>";
      var iq = document.getElementById("inquire-room-btn");
      if (iq) {
        iq.addEventListener("click", function () {
          selectForInquiry(active.name[state.lang]);
        });
      }
    }
  }

  function renderGallery() {
    var visible = state.galleryFilter === "all"
      ? GALLERY
      : GALLERY.filter(function (g) { return g.cat === state.galleryFilter; });
    var grid = document.getElementById("gallery-grid");
    if (!grid) return;
    grid.innerHTML = visible.map(function (item, idx) {
      return '<button type="button" class="gal-card" data-gal-idx="' + idx + '">' +
        '<div class="gal-thumb"><img loading="lazy" src="' + item.img + '" alt="' + item.cap[state.lang] + '">' +
        '<span class="panel-glass gal-expand" aria-hidden="true">⤢</span></div>' +
        '<div class="gal-body"><div class="room-meta-row"><span style="text-transform:uppercase;letter-spacing:.08em">' + item.cat + '</span><span class="mono">0' + (idx + 1) + "</span></div>" +
        "<h3>" + item.title[state.lang] + "</h3><p>" + item.cap[state.lang] + "</p></div></button>";
    }).join("");
    grid.querySelectorAll(".gal-card").forEach(function (card) {
      card.addEventListener("click", function () {
        state.lightboxIndex = Number(card.getAttribute("data-gal-idx"));
        openLightbox(visible);
      });
    });
  }

  function openLightbox(list) {
    var modal = document.getElementById("lightbox-modal");
    var item = list[state.lightboxIndex];
    if (!modal || !item) return;
    document.getElementById("lb-counter").textContent = (state.lightboxIndex + 1) + " / " + list.length;
    document.getElementById("lb-img").src = item.img;
    document.getElementById("lb-img").alt = item.cap[state.lang];
    document.getElementById("lb-title").textContent = item.title[state.lang];
    document.getElementById("lb-cap").textContent = item.cap[state.lang];
    modal.classList.add("open");
  }

  function getVisibleGallery() {
    return state.galleryFilter === "all"
      ? GALLERY
      : GALLERY.filter(function (g) { return g.cat === state.galleryFilter; });
  }

  function renderReview() {
    var r = REVIEWS[state.reviewIndex];
    document.getElementById("rev-counter").textContent = "0" + (state.reviewIndex + 1) + " / 0" + REVIEWS.length;
    document.getElementById("rev-meta").textContent = r.rating + " · " + r.stay[state.lang];
    document.getElementById("rev-quote").textContent = "“" + r.quote[state.lang] + "”";
    document.getElementById("rev-author").textContent = r.author;
    document.getElementById("rev-role").textContent = r.role[state.lang];
  }

  function selectForInquiry(name) {
    var sel = document.getElementById("roomName");
    if (sel) sel.value = name;
    document.getElementById("form-confirm").classList.add("hidden");
    document.getElementById("inquiry-form").classList.remove("hidden");
    document.getElementById("kontak").scrollIntoView({ behavior: "smooth" });
  }

  function updateNightsLabel() {
    var ci = document.getElementById("checkIn").value;
    var co = document.getElementById("checkOut").value;
    var n = calcNights(ci, co);
    var out = document.getElementById("nights-label");
    if (!out) return;
    out.textContent = n > 0
      ? (state.lang === "id" ? "Durasi terhitung: " + n + " malam" : "Calculated stay: " + n + " nights")
      : (state.lang === "id" ? "Pilih tanggal check-in dan check-out" : "Select check-in and check-out dates");
  }

  document.addEventListener("DOMContentLoaded", function () {
    // Scroll state for header & back-to-top
    window.addEventListener("scroll", function () {
      document.getElementById("site-header").classList.toggle("scrolled", window.scrollY > 24);
      document.getElementById("float-top").classList.toggle("visible", window.scrollY > 480);
    }, { passive: true });

    document.getElementById("float-top").addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Language buttons
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.lang = btn.getAttribute("data-lang");
        applyLang();
      });
    });

    // Mobile drawer
    var drawer = document.getElementById("mobile-drawer");
    // Tutup menu setiap kali lebar layar berubah
    var lastWidth = window.innerWidth;
    window.addEventListener("resize", function () {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      drawer.classList.remove("open");
    });
    document.getElementById("menu-open").addEventListener("click", function () { drawer.classList.add("open"); });
    document.getElementById("menu-close").addEventListener("click", function () { drawer.classList.remove("open"); });
    drawer.addEventListener("click", function (e) { if (e.target === drawer) drawer.classList.remove("open"); });
    drawer.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { drawer.classList.remove("open"); }); });

    // Room filters
    document.querySelectorAll("[data-room-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.roomFilter = btn.getAttribute("data-room-filter");
        document.querySelectorAll("[data-room-filter]").forEach(function (b) {
          var act = b === btn;
          b.classList.toggle("active", act);
          b.setAttribute("aria-selected", String(act));
        });
        renderRooms();
      });
    });

    // Showcase tabs (Facilities vs Dining)
    document.querySelectorAll("[data-showcase-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-showcase-tab");
        document.querySelectorAll("[data-showcase-tab]").forEach(function (b) {
          var act = b === btn;
          b.classList.toggle("active", act);
          b.setAttribute("aria-selected", String(act));
        });
        document.getElementById("panel-facilities").classList.toggle("hidden", target !== "facilities");
        document.getElementById("restoran-dining").classList.toggle("hidden", target !== "dining");
      });
    });

    // Video modal
    var vidModal = document.getElementById("video-modal");
    document.querySelectorAll("[data-video-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var v = VIDEOS.find(function (x) { return x.id === btn.getAttribute("data-video-id"); });
        if (!v) return;
        document.getElementById("vid-meta").textContent = v.idx + " · " + v.dur;
        document.getElementById("vid-title").textContent = v.title[state.lang];
        document.getElementById("vid-poster").src = v.poster;
        document.getElementById("vid-summary").textContent = v.summary[state.lang];
        document.getElementById("vid-link").href = v.url;
        vidModal.classList.add("open");
      });
    });
    document.getElementById("vid-close").addEventListener("click", function () { vidModal.classList.remove("open"); });
    vidModal.addEventListener("click", function (e) { if (e.target === vidModal) vidModal.classList.remove("open"); });

    // Package buttons
    document.querySelectorAll("[data-pkg-name]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectForInquiry(btn.getAttribute("data-pkg-name"));
      });
    });

    // Gallery filters & Lightbox controls
    document.querySelectorAll("[data-gal-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.galleryFilter = btn.getAttribute("data-gal-filter");
        document.querySelectorAll("[data-gal-filter]").forEach(function (b) {
          var act = b === btn;
          b.classList.toggle("active", act);
          b.setAttribute("aria-selected", String(act));
        });
        renderGallery();
      });
    });
    var lbModal = document.getElementById("lightbox-modal");
    document.getElementById("lb-close").addEventListener("click", function () { lbModal.classList.remove("open"); });
    document.getElementById("lb-prev").addEventListener("click", function () {
      var list = getVisibleGallery();
      state.lightboxIndex = (state.lightboxIndex - 1 + list.length) % list.length;
      openLightbox(list);
    });
    document.getElementById("lb-next").addEventListener("click", function () {
      var list = getVisibleGallery();
      state.lightboxIndex = (state.lightboxIndex + 1) % list.length;
      openLightbox(list);
    });
    lbModal.addEventListener("click", function (e) { if (e.target === lbModal) lbModal.classList.remove("open"); });

    // Escape & arrows keyboard handler
    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        lbModal.classList.remove("open");
        vidModal.classList.remove("open");
        drawer.classList.remove("open");
      } else if (lbModal.classList.contains("open")) {
        var list = getVisibleGallery();
        if (e.key === "ArrowRight") {
          state.lightboxIndex = (state.lightboxIndex + 1) % list.length;
          openLightbox(list);
        } else if (e.key === "ArrowLeft") {
          state.lightboxIndex = (state.lightboxIndex - 1 + list.length) % list.length;
          openLightbox(list);
        }
      }
    });

    // Review slider
    document.getElementById("rev-prev").addEventListener("click", function () {
      state.reviewIndex = (state.reviewIndex - 1 + REVIEWS.length) % REVIEWS.length;
      renderReview();
    });
    document.getElementById("rev-next").addEventListener("click", function () {
      state.reviewIndex = (state.reviewIndex + 1) % REVIEWS.length;
      renderReview();
    });

    // FAQ accordion
    document.querySelectorAll(".faq-trigger").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        var expanded = trigger.getAttribute("aria-expanded") === "true";
        document.querySelectorAll(".faq-trigger").forEach(function (t) {
          t.setAttribute("aria-expanded", "false");
          t.querySelector(".faq-icon").textContent = "+";
          document.getElementById(t.getAttribute("aria-controls")).classList.add("hidden");
        });
        if (!expanded) {
          trigger.setAttribute("aria-expanded", "true");
          trigger.querySelector(".faq-icon").textContent = "−";
          document.getElementById(trigger.getAttribute("aria-controls")).classList.remove("hidden");
        }
      });
    });

    // Form live nights + validation + WhatsApp handoff
    document.getElementById("checkIn").addEventListener("change", updateNightsLabel);
    document.getElementById("checkOut").addEventListener("change", updateNightsLabel);

    var form = document.getElementById("inquiry-form");
    var confirmBox = document.getElementById("form-confirm");
    var lastMessage = "";

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fullName = document.getElementById("fullName").value.trim();
      var email = document.getElementById("email").value.trim();
      var phone = document.getElementById("phone").value.trim();
      var roomName = document.getElementById("roomName").value;
      var checkIn = document.getElementById("checkIn").value;
      var checkOut = document.getElementById("checkOut").value;
      var guests = Number(document.getElementById("guests").value);
      var notes = document.getElementById("notes").value.trim();
      var digits = phone.replace(/[^\d]/g, "");
      var nights = calcNights(checkIn, checkOut);

      var errs = {};
      if (fullName.length < 2) errs.fullName = state.lang === "id" ? "Nama lengkap wajib diisi." : "Full name is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errs.email = state.lang === "id" ? "Masukkan email yang valid." : "Enter a valid email address.";
      if (digits.length < 9 || digits.length > 15) errs.phone = state.lang === "id" ? "Nomor WA harus 9–15 digit." : "Phone must have 9–15 digits.";
      if (!checkIn) errs.checkIn = state.lang === "id" ? "Tanggal check-in wajib diisi." : "Check-in date is required.";
      if (!checkOut || nights <= 0) errs.checkOut = state.lang === "id" ? "Check-out harus setelah check-in." : "Check-out must be after check-in.";
      if (!guests || guests < 1 || guests > 8) errs.guests = state.lang === "id" ? "Jumlah tamu 1–8 orang." : "Guests must be 1–8.";

      ["fullName", "email", "phone", "checkIn", "checkOut", "guests"].forEach(function (k) {
        var el = document.getElementById("err-" + k);
        if (el) el.textContent = errs[k] || "";
      });
      if (Object.keys(errs).length > 0) return;

      lastMessage = state.lang === "id"
        ? [
            "Halo Serein Hotel, saya ingin menanyakan ketersediaan menginap:",
            "- Nama: " + fullName,
            "- Email: " + email,
            "- No. HP/WA: " + phone,
            "- Tipe Kamar/Paket: " + roomName,
            "- Check-in: " + checkIn,
            "- Check-out: " + checkOut + " (" + nights + " malam)",
            "- Jumlah Tamu: " + guests + " orang",
            "- Catatan: " + (notes || "Tidak ada catatan khusus")
          ].join("\n")
        : [
            "Hello Serein Hotel, I would like to inquire about room availability:",
            "- Name: " + fullName,
            "- Email: " + email,
            "- Phone/WA: " + phone,
            "- Room/Package: " + roomName,
            "- Check-in: " + checkIn,
            "- Check-out: " + checkOut + " (" + nights + " nights)",
            "- Guests: " + guests,
            "- Notes: " + (notes || "None")
          ].join("\n");

      document.getElementById("confirm-text").textContent = lastMessage;
      document.getElementById("confirm-wa").href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lastMessage);
      form.classList.add("hidden");
      confirmBox.classList.remove("hidden");
    });

    document.getElementById("confirm-copy").addEventListener("click", function () {
      if (!lastMessage || !navigator.clipboard) return;
      var btn = document.getElementById("confirm-copy");
      navigator.clipboard.writeText(lastMessage).then(function () {
        btn.textContent = state.lang === "id" ? "Disalin" : "Copied";
        setTimeout(function () { btn.textContent = state.lang === "id" ? "Salin Pesan" : "Copy Text"; }, 2200);
      });
    });

    document.getElementById("confirm-edit").addEventListener("click", function () {
      confirmBox.classList.add("hidden");
      form.classList.remove("hidden");
    });

    applyLang();
  });
})();
