(function () {
  var WA = "6281234567890";
  var lang = "id";

  var CARS = [
    { id: "executive-suv", cat: "suv", name: "Executive Touring SUV", trId: "Otomatis (AT)", trEn: "Automatic (AT)", seats: 5, bags: 4, fuelId: "Bensin / Hybrid", fuelEn: "Petrol / Hybrid", d: "Rp1.350.000", w: "Rp8.400.000", m: "Rp26.500.000", yr: "2025", img: "assets/images/01-hero-suv-executive.webp", noteId: "Ideal untuk tamu VIP, perjalanan bisnis antar kota, dan agenda eksekutif.", noteEn: "Ideal for VIP guests, intercity business trips, and executive itineraries." },
    { id: "family-mpv", cat: "mpv", name: "Cloud White Luxury MPV", trId: "Otomatis (CVT)", trEn: "Automatic (CVT)", seats: 7, bags: 4, fuelId: "Bensin", fuelEn: "Petrol", d: "Rp1.150.000", w: "Rp7.200.000", m: "Rp22.000.000", yr: "2024", img: "assets/images/02-mpv-keluarga.webp", noteId: "Kabin lapang 7 penumpang dengan captain seat untuk liburan keluarga.", noteEn: "Roomy 7-seat cabin with captain chairs for family holidays." },
    { id: "city-cobalt", cat: "city", name: "Cobalt Compact Hatchback", trId: "Otomatis (CVT)", trEn: "Automatic (CVT)", seats: 5, bags: 2, fuelId: "Bensin Irit", fuelEn: "Eco Petrol", d: "Rp380.000", w: "Rp2.400.000", m: "Rp7.800.000", yr: "2024", img: "assets/images/03-city-car-cobalt.webp", noteId: "Lincah untuk mobilitas dalam kota dan parkir ringkas.", noteEn: "Agile for urban commutes and effortless city parking." },
    { id: "electric-crossover", cat: "suv", name: "Highland Electric Crossover", trId: "Otomatis (EV)", trEn: "Automatic (EV)", seats: 5, bags: 3, fuelId: "Listrik Murni", fuelEn: "Full Electric", d: "Rp950.000", w: "Rp5.900.000", m: "Rp18.500.000", yr: "2025", img: "assets/images/05-suv-electric.webp", noteId: "Senyap, ramah lingkungan, bertenaga halus untuk rute kota maupun perbukitan.", noteEn: "Quiet, zero-emission drive with smooth torque for city and highland routes." },
    { id: "sedan-chauffeur", cat: "suv", name: "Graphite Executive Sedan", trId: "Otomatis (AT)", trEn: "Automatic (AT)", seats: 4, bags: 3, fuelId: "Bensin", fuelEn: "Petrol", d: "Rp1.500.000", w: "Rp9.200.000", m: "Rp29.000.000", yr: "2024", img: "assets/images/06-layanan-antar-jemput.webp", noteId: "Khusus dengan sopir profesional untuk antar-jemput bandara dan protokol bisnis.", noteEn: "Chauffeur-driven sedan for airport transfers and formal corporate visits." },
    { id: "interior-comfort", cat: "mpv", name: "Panoramic Comfort Edition", trId: "Otomatis (AT)", trEn: "Automatic (AT)", seats: 5, bags: 3, fuelId: "Bensin / Hybrid", fuelEn: "Petrol / Hybrid", d: "Rp790.000", w: "Rp4.950.000", m: "Rp15.800.000", yr: "2024", img: "assets/images/04-interior-kabin.webp", noteId: "Kabin higienis beraroma netral dengan atap kaca lapang.", noteEn: "Sanitized cabin with an airy panoramic sunroof for relaxed drives." }
  ];

  var PKGS = {
    daily: { id: ["Paket Harian (24 Jam)", "Mulai Rp380.000 / hari (contoh lepas kunci)", "Cocok untuk kunjungan singkat, perjalanan bisnis satu hari, atau akhir pekan.", ["Durasi hitung per 24 jam sejak serah terima unit.", "Gratis inspeksi 24 titik & perlengkapan darurat standar.", "Opsi tambah sopir Rp200.000 / 12 jam (contoh).", "Toleransi keterlambatan 60 menit dengan konfirmasi."]], en: ["Daily Package (24 Hours)", "From Rp380.000 / day (sample self-drive)", "Suited for brief city visits, business trips, or weekend drives.", ["Calculated per 24-hour block starting at handover.", "Includes 24-point safety check and road kit.", "Optional chauffeur Rp200.000 / 12 hrs (sample).", "60-minute grace window upon advance notice."]] },
    weekly: { id: ["Paket Mingguan (7 Hari)", "Hemat hingga 12% dari tarif harian (contoh)", "Dirancang untuk liburan keluarga panjang atau proyek dinas luar kota.", ["Tarif tetap 7 hari penuh tanpa kenaikan akhir pekan.", "Gratis cuci & cek cairan di hari ke-4.", "Prioritas unit pengganti bila ada kendala teknis.", "Gratis antar-jemput bandara/stasiun dalam kota."]], en: ["Weekly Package (7 Days)", "Save up to 12% vs. daily rate (sample)", "Tailored for extended family holidays or out-of-town assignments.", ["Locked rate for 7 days with no weekend surge.", "Complimentary wash & fluid check on day four.", "Priority replacement car if needed.", "Free city-radius airport/station drop-off."]] },
    monthly: { id: ["Paket Bulanan / Korporat (30 Hari)", "Hemat hingga 28% · Kontrak fleksibel (contoh)", "Solusi kendaraan operasional perusahaan dan mobilitas harian.", ["Jadwal servis berkala bengkel resmi termasuk.", "Dukungan faktur & administrasi perusahaan.", "Unit cadangan setara selama mobil diservis.", "Opsi driver khusus bulanan tersedia."]], en: ["Monthly / Corporate (30 Days)", "Save up to 28% · Flexible terms (sample)", "Hassle-free operational mobility for companies and executives.", ["Scheduled authorized servicing included.", "Formal invoicing and corporate admin support.", "Comparable standby car during servicing.", "Dedicated monthly chauffeur option."]] }
  };

  var REVIEWS = [
    { qId: "Mobil datang tepat waktu di stasiun, kabin benar-benar bersih tanpa bau parfum menyengat. Proses cek bodi sangat transparan.", qEn: "The car arrived right on time at the station with a spotless, odor-free cabin. Handover felt truly transparent.", name: "Dian Maharani", metaId: "Arsitek · Jakarta (Contoh) · MPV 4 hari", metaEn: "Architect · Jakarta (Sample) · 4-day MPV" },
    { qId: "Tim kami memakai paket bulanan untuk proyek di Bandung. Unit cadangan siap saat servis rutin.", qEn: "Our team uses a monthly plan in Bandung. Standby cars during servicing kept us right on schedule.", name: "Bima Santoso", metaId: "Manajer Operasional (Contoh) · Paket Bulanan", metaEn: "Operations Manager (Sample) · Monthly Plan" },
    { qId: "Sopir ramah dan menguasai jalur Lembang, sangat membantu perjalanan akhir pekan keluarga.", qEn: "Our chauffeur knew every Lembang lane and made our family weekend effortless.", name: "Nadia Wibowo", metaId: "Tamu Keluarga · Surabaya (Contoh) · SUV + Sopir", metaEn: "Family Guest · Surabaya (Sample) · SUV + Driver" },
    { qId: "Mencoba SUV listrik sehari—senyap dan halus. Panduan pengisian daya dijelaskan jelas.", qEn: "Drove the electric SUV for a day—silent and composed with clear charging tips.", name: "Hendra Gunawan", metaId: "Konsultan · Bandung (Contoh) · EV Crossover", metaEn: "Consultant · Bandung (Sample) · EV Crossover" }
  ];

  var curFilter = "all", curCar = CARS[0], curPkg = "daily", curRev = 0, curLb = -1;

  function renderDetail(car) {
    curCar = car;
    var elImg = document.getElementById("det-img");
    if (elImg) { elImg.src = car.img; elImg.alt = car.name; }
    document.getElementById("det-name").textContent = car.name;
    document.getElementById("det-note").textContent = lang === "id" ? car.noteId : car.noteEn;
    document.getElementById("det-tr").textContent = lang === "id" ? car.trId : car.trEn;
    document.getElementById("det-seats").textContent = car.seats + (lang === "id" ? " kursi" : " seats");
    document.getElementById("det-bags").textContent = car.bags + (lang === "id" ? " koper" : " bags");
    document.getElementById("det-fuel").textContent = lang === "id" ? car.fuelId : car.fuelEn;
    document.getElementById("det-d").textContent = car.d;
    document.getElementById("det-w").textContent = car.w;
    document.getElementById("det-m").textContent = car.m;
    var wa = document.getElementById("det-wa");
    if (wa) {
      var msg = lang === "id" ? "Halo Sagara Drive, saya ingin cek ketersediaan " + car.name : "Hello Sagara Drive, I want to check availability for " + car.name;
      wa.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg);
    }
    var sel = document.getElementById("f-car");
    if (sel) sel.value = car.name;
  }

  function renderCatalog() {
    var grid = document.getElementById("fleet-grid");
    if (!grid) return;
    var list = curFilter === "all" ? CARS : CARS.filter(function (c) { return c.cat === curFilter; });
    grid.innerHTML = list.map(function (c) {
      var selCls = c.id === curCar.id ? " is-selected" : "";
      var tr = lang === "id" ? c.trId : c.trEn;
      var fl = lang === "id" ? c.fuelId : c.fuelEn;
      var nt = lang === "id" ? c.noteId : c.noteEn;
      var seats = c.seats + (lang === "id" ? " kursi" : " seats");
      var perDay = lang === "id" ? "/ hari (contoh)" : "/ day (sample)";
      var btnTxt = lang === "id" ? "Lihat Detail" : "View Details";
      return '<article class="car-card' + selCls + '">' +
        '<div class="sd-leaf-frame"><div class="sd-leaf-viewport"><img src="' + c.img + '" alt="' + c.name + '" loading="lazy"></div></div>' +
        '<div class="car-meta tabular">' + tr + ' · ' + seats + ' · ' + fl + '</div>' +
        '<h3 class="h3" style="margin-top:6px">' + c.name + '</h3>' +
        '<p style="margin-top:8px;font-size:14px;color:var(--graphite-muted)">' + nt + '</p>' +
        '<div class="car-foot"><div><div class="car-price tabular">' + c.d + '</div><div style="font-size:11px;color:var(--graphite-muted)">' + perDay + '</div></div>' +
        '<button type="button" class="btn-outline" data-pick="' + c.id + '">' + btnTxt + '</button></div></article>';
    }).join("");
    grid.querySelectorAll("[data-pick]").forEach(function (b) {
      b.addEventListener("click", function () {
        var found = CARS.filter(function (x) { return x.id === b.getAttribute("data-pick"); })[0];
        if (found) {
          renderDetail(found);
          renderCatalog();
          document.getElementById("detail-kendaraan").scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  function renderPkg() {
    var d = PKGS[curPkg][lang];
    document.getElementById("pkg-title").textContent = d[0];
    document.getElementById("pkg-price").textContent = d[1];
    document.getElementById("pkg-desc").textContent = d[2];
    document.getElementById("pkg-list").innerHTML = d[3].map(function (i) { return '<li><strong style="color:var(--cobalt)">+</strong><span>' + i + '</span></li>'; }).join("");
  }

  function renderReview() {
    var r = REVIEWS[curRev];
    document.getElementById("rev-q").textContent = "“" + (lang === "id" ? r.qId : r.qEn) + "”";
    document.getElementById("rev-name").textContent = r.name;
    document.getElementById("rev-meta").textContent = lang === "id" ? r.metaId : r.metaEn;
    document.getElementById("rev-count").textContent = "0" + (curRev + 1) + " / 0" + REVIEWS.length;
  }

  function applyLang(next) {
    lang = next === "en" ? "en" : "id";
    document.documentElement.lang = lang;
    document.title = lang === "id" ? "Sagara Drive — Rental Mobil Terawat & Antar-Jemput" : "Sagara Drive — Well-Kept Passenger Car Rental";
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    document.querySelectorAll("[data-id][data-en]").forEach(function (el) {
      el.textContent = el.getAttribute("data-" + lang);
    });
    renderCatalog(); renderDetail(curCar); renderPkg(); renderReview();
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) { b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang")); }); });
  document.querySelectorAll("[data-cat]").forEach(function (b) {
    b.addEventListener("click", function () {
      curFilter = b.getAttribute("data-cat");
      document.querySelectorAll("[data-cat]").forEach(function (x) { x.classList.toggle("is-active", x === b); });
      renderCatalog();
    });
  });
  document.querySelectorAll("[data-pkg]").forEach(function (b) {
    b.addEventListener("click", function () {
      curPkg = b.getAttribute("data-pkg");
      document.querySelectorAll("[data-pkg]").forEach(function (x) { x.classList.toggle("is-active", x === b); });
      renderPkg();
    });
  });
  document.getElementById("rev-prev").addEventListener("click", function () { curRev = (curRev - 1 + REVIEWS.length) % REVIEWS.length; renderReview(); });
  document.getElementById("rev-next").addEventListener("click", function () { curRev = (curRev + 1) % REVIEWS.length; renderReview(); });

  // FAQ Accordion
  document.querySelectorAll(".faq-q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.parentElement;
      item.classList.toggle("is-open");
    });
  });

  // Mobile Menu
  var mBtn = document.getElementById("menu-btn"), mNav = document.getElementById("nav-mobile");
  if (mBtn && mNav) {
    mBtn.addEventListener("click", function () { mNav.classList.toggle("is-open"); });
    // Tutup menu setiap kali lebar layar berubah
    var lastWidth = window.innerWidth;
    window.addEventListener("resize", function () {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      mNav.classList.remove("is-open");
    });
    mNav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { mNav.classList.remove("is-open"); }); });
  }

  // Lightbox
  var lb = document.getElementById("lightbox");
  function openLb(i) {
    curLb = (i + CARS.length) % CARS.length;
    var c = CARS[curLb];
    document.getElementById("lb-img").src = c.img;
    document.getElementById("lb-img").alt = c.name;
    document.getElementById("lb-title").textContent = c.name;
    document.getElementById("lb-count").textContent = "0" + (curLb + 1) + " / 0" + CARS.length;
    lb.classList.add("is-open");
  }
  document.querySelectorAll("[data-lb]").forEach(function (el) { el.addEventListener("click", function () { openLb(parseInt(el.getAttribute("data-lb"), 10)); }); });
  document.getElementById("lb-close").addEventListener("click", function () { lb.classList.remove("is-open"); });
  document.getElementById("lb-prev").addEventListener("click", function () { openLb(curLb - 1); });
  document.getElementById("lb-next").addEventListener("click", function () { openLb(curLb + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) lb.classList.remove("is-open"); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") lb.classList.remove("is-open");
    if (e.key === "ArrowRight") openLb(curLb + 1);
    if (e.key === "ArrowLeft") openLb(curLb - 1);
  });

  // Back to top
  var topBtn = document.getElementById("top-float");
  window.addEventListener("scroll", function () { topBtn.classList.toggle("is-visible", window.scrollY > 520); }, { passive: true });
  topBtn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  // Form -> WhatsApp
  var form = document.getElementById("booking-form"), fMsg = document.getElementById("form-msg");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nm = document.getElementById("f-name").value.trim();
    var ct = document.getElementById("f-contact").value.trim();
    var car = document.getElementById("f-car").value;
    var dt = document.getElementById("f-dates").value.trim();
    var md = document.getElementById("f-mode").value;
    var nt = document.getElementById("f-notes").value.trim();
    if (!nm || ct.length < 6 || !dt) {
      fMsg.textContent = lang === "id" ? "Mohon lengkapi nama, kontak yang valid, dan tanggal sewa." : "Please complete your name, valid contact, and rental dates.";
      return;
    }
    fMsg.textContent = lang === "id" ? "Membuka WhatsApp dengan ringkasan pesanan Anda." : "Opening WhatsApp with your booking inquiry.";
    var txt = (lang === "id" ? "Halo Sagara Drive, saya ingin konfirmasi rental mobil." : "Hello Sagara Drive, I want to confirm a car rental.") +
      "\n\nNama: " + nm + "\nKontak: " + ct + "\nUnit: " + car + "\nTanggal: " + dt + "\nLayanan: " + md + (nt ? "\nCatatan: " + nt : "");
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(txt), "_blank", "noopener,noreferrer");
  });

  applyLang("id");
})();
