/* Linenova — Laundry & Perawatan Pakaian (demo) */
(function () {
  "use strict";

  var WA_NUMBER = "6281234567890";

  /* ---------- i18n ---------- */
  var I18N = {
    id: {
      "nav.home": "Beranda", "nav.about": "Tentang", "nav.services": "Layanan & Harga",
      "nav.flow": "Cara Order", "nav.gallery": "Galeri", "nav.testimonials": "Testimoni", "nav.contact": "Kontak",
      "hero.micro": "Bab 01 — Layanan Jemput Pakaian",
      "hero.h1": "Pakaian bersih wangi, <em>tanpa</em> Anda repot.",
      "hero.lead": "Linenova menjemput, mencuci, merapikan, dan mengantar kembali pakaian Anda. Cukup pesan lewat WhatsApp — sisanya kami urus.",
      "hero.ctaOrder": "Order via WhatsApp", "hero.ctaPrices": "Lihat Layanan",
      "hero.p1": "Gratis antar-jemput area #AREA#",
      "hero.p2": "Selesai 24–48 jam, tapi express 6 jam juga ada",
      "hero.p3": "Deterjen hipoalerenik tanpa pewangi keras",
      "hero.seal": "CLEAN · SINCE 2019 · DEMO",
      "about.micro": "Bab 02 — Tentang Linenova",
      "about.h2": "Laundry keluarga yang tumbuh jadi andalan kampung.",
      "about.p1": "Linenova dimulai tahun 2019 (contoh) dari satu mesin di teras rumah. Sekarang kami melayani ratusan pelanggan tetap setiap minggu — dari anak kos sampai kafe dan vila.",
      "about.p2": "Kami percaya laundry bukan soal mesin, tapi soal kepercayaan: pakaian dicatat, dipisah per bahan, dan kembali dengan kondisi sama seperti saat diserahkan.",
      "about.l1": "Pencatatan item per pelanggan sebelum dicuci",
      "about.l2": "Pemisahan pakaian putih / berwarna / sensitif",
      "about.l3": "Kompensasi jelas bila ada kerusakan (contoh: hingga 5x biaya layanan)",
      "about.cta": "Tanya Dulu Lewat WhatsApp",
      "services.micro": "Bab 03 — Daftar Layanan & Harga",
      "services.h2": "Layanan yang bisa Anda pesan hari ini.",
      "services.note": "Harga di bawah adalah contoh ilustrasi untuk demo, bukan harga final.",
      "svc1.p": "Cuci + kering + lipat rapi. Minimal order 3 kg. Selesai 48 jam.",
      "svc1.l1": "Cocok untuk sehari-hari", "svc1.l2": "Deterjen biasa atau hipoalerenik",
      "svc.badge": "Terlaris",
      "svc2.p": "Untuk jas, kebaya, gaun, dan bahan sensitif. Dipegang petugas khusus.",
      "svc2.l1": "Pelarut lembut, aman untuk wol & sutra", "svc2.l2": "Termasuk setrika uap akhir",
      "svc3.p": "Pakaian sudah bersih tapi kusut? Kami setrika dan lipat atau gantung sesuai permintaan.",
      "svc3.l1": "Minimal order 5 pcs", "svc3.l2": "Selesai 24 jam",
      "svc4.p": "Deep clean sepatu kanvas, kulit, dan sepatu olahraga. Termasuk deodorizer.",
      "svc4.l1": "Sikat manual per bagian", "svc4.l2": "Kering alami, bukan tumpukan panas",
      "svc.cta": "Order Sekarang",
      "care.micro": "Bab 03b — Detail Perawatan",
      "care.h3": "Setiap bahan diperlakukan berbeda.",
      "care.p": "Sebelum pencucian, petugas kami memilah berdasarkan label perawatan dan jenis kain. Berikut garis besarnya.",
      "care.c1t": "Katun & linen", "care.c1d": "Mesin suhu normal, deterjen standar, dijemur teduh.",
      "care.c2t": "Wol & sutra", "care.c2d": "Proses lembut, kantong pelindung, dihindarkan dari panas langsung.",
      "care.c3t": "Bahan sensitif / bordir", "care.c3d": "Cuci tangan atau dry clean, dilipat dengan kertas pelindung.",
      "care.c4t": "Barang besar", "care.c4d": "Bed cover, selimut, dan boneka diproses mesin kapasitas besar.",
      "prices.micro": "Bab 03c — Catatan Harga",
      "prices.caption": "Tarif contoh (demo) untuk item khusus.",
      "prices.thItem": "Item", "prices.thPrice": "Tarif contoh", "prices.thNote": "Catatan",
      "prices.r1i": "Bed cover king", "prices.r1n": "Selesai 2×24 jam",
      "prices.r2i": "Jas / blazer", "prices.r2n": "Dry clean + hanger",
      "prices.r3i": "Tas kanvas", "prices.r3n": "Cek dulu bila ada kulit",
      "prices.r4i": "Express 6 jam", "prices.r4p": "+50% dari tarif", "prices.r4n": "Tersedia jam 08.00–15.00",
      "prices.fine": "Minimum order cuci kiloan 3 kg. Harga dapat berubah; angka di sini hanya ilustrasi demo.",
      "adv.micro": "Bab 04 — Kenapa Linenova",
      "adv.h2": "Alasan pelanggan kembali minggu depan.",
      "adv.a1t": "Antar-jemput gratis", "adv.a1d": "Untuk area sekitar outlet, tanpa minimum biaya tambahan. Cukup atur jam di WhatsApp.",
      "adv.a2t": "Tertata, bukan asal masuk mesin", "adv.a2d": "Pemilahan warna, bahan, dan tingkat kotoran sebelum pencucian dimulai.",
      "adv.a3t": "Wangi, tapi tidak menyengat", "adv.a3d": "Deterjen hipoalerenik dan pewangi ringan yang nyaman untuk kulit sensitif.",
      "adv.a4t": "Catatan digital per order", "adv.a4d": "Anda menerima rincian item dan estimasi selesai langsung di WhatsApp.",
      "flow.micro": "Bab 05 — Alur Pemesanan",
      "flow.h2": "Empat langkah, pakaian kembali wangi.",
      "flow.s1t": "Hubungi kami", "flow.s1d": "Klik tombol WhatsApp, sebutkan layanan dan alamat penjemputan.",
      "flow.s2t": "Penjemputan & pencatatan", "flow.s2d": "Kurir menjemput dan mencatat item bersama Anda sebelum membawa pergi.",
      "flow.s3t": "Proses & quality check", "flow.s3d": "Cuci, keringkan, setrika, lalu periksa ulang sebelum dikemas.",
      "flow.s4t": "Pengantaran", "flow.s4d": "Pakaian dikirim kembali sesuai jadwal dan dibayar saat diterima (contoh).",
      "flow.ctaText": "Siap mulai? Jadwalkan penjemputan pertama Anda.",
      "flow.cta": "Jadwalkan Penjemputan",
      "pickup.micro": "Bab 06 — Pickup & Delivery",
      "pickup.h2": "Area jemput-antar.",
      "pickup.p1": "Kami melayani area #AREA# sekitar outlet (contoh radius 5 km). Di luar area, kirim via kurir online juga bisa.",
      "pickup.p2": "Jadwal jemput: Senin–Sabtu, 08.00–17.00. Pengantaran menyusul 1–2 hari setelah proses selesai.",
      "pickup.l1": "Gratis untuk order minimal 3 kg",
      "pickup.l2": "Di bawah 3 kg, biaya tambahan Rp 5.000 (contoh)",
      "pickup.l3": "Slot malam tersedia untuk pelanggan langganan",
      "pickup.cta": "Cek Area Anda",
      "std.micro": "Bab 07 — Standar & Penanganan",
      "std.h2": "Cara kami menangani pakaian Anda.",
      "std.s1t": "Pemilahan ketat", "std.s1d": "Putih, warna terang, gelap, dan bahan sensitif tidak pernah berbagi satu mesin.",
      "std.s2t": "Perawatan noda", "std.s2d": "Noda membandel diberi treatment manual sebelum masuk pencucian utama.",
      "std.s3t": "Setrika bertahap", "std.s3d": "Suhu setrika disesuaikan label bahan; detail bordir disetrika dari sisi dalam.",
      "std.s4t": "Barang istimewa", "std.s4d": "Pakaian premium dikemas gantung dengan pelindung plastik, bukan dilipat paksa.",
      "sub.micro": "Bab 08 — Paket Langganan",
      "sub.h2": "Lebih hemat dengan langganan bulanan.",
      "sub.note": "Harga dan benefit di bawah hanya contoh untuk demo.",
      "sub.p1t": "Paket Hemat", "sub.p1l1": "Sampai 12 kg per bulan", "sub.p1l2": "Antar-jemput gratis 2× / bulan", "sub.p1l3": "Selesai standar 48 jam",
      "sub.badge": "Populer",
      "sub.p2t": "Paket Keluarga", "sub.p2l1": "Sampai 25 kg per bulan", "sub.p2l2": "Antar-jemput gratis tanpa batas", "sub.p2l3": "1× dry clean gratis (maks. 3 pcs)",
      "sub.p3t": "Paket Bisnis", "sub.p3l1": "Untuk kafe, vila, kos, dan salon", "sub.p3l2": "Serasah, seragam, dan linen", "sub.p3l3": "Laporan penggunaan bulanan",
      "sub.cta": "Pilih Paket",
      "gal.micro": "Bab 09 — Galeri & Fasilitas",
      "gal.h2": "Mesin, area kerja, dan hasil akhirnya.",
      "gal.note": "Foto bersumber dari stok bebas lisensi sebagai ilustrasi demo.",
      "tst.micro": "Bab 10 — Testimoni",
      "tst.h2": "Kata pelanggan kami.",
      "tst.note": "Testimoni di bawah adalah contoh, bukan ulasan asli.",
      "tst.r1": "Ibu rumah tangga (contoh)", "tst.r2": "Karyawan swasta (contoh)", "tst.r3": "Mahasiswa (contoh)",
      "faq.micro": "Bab 10b — FAQ",
      "faq.h3": "Pertanyaan yang sering muncul.",
      "faq.q1": "Berapa lama proses cuci kiloan?",
      "faq.a1": "Standar 48 jam. Tersedia layanan express 24 jam dan 6 jam dengan biaya tambahan (contoh).",
      "faq.q2": "Apakah pakaian saya bisa tercampur dengan milik pelanggan lain?",
      "faq.a2": "Tidak. Setiap order dicuci terpisah dan dicatat sebelum masuk proses.",
      "faq.q3": "Bagaimana jika ada pakaian rusak atau hilang?",
      "faq.a3": "Laporkan maksimal 3×24 jam setelah pakaian diterima. Kompensasi mengikuti ketentuan yang disepakati saat pencatatan (contoh: hingga 5× biaya layanan).",
      "faq.q4": "Bagaimana cara pembayarannya?",
      "faq.a4": "Bayar saat pakaian diterima: tunai atau transfer. Langganan dibayar di awal bulan (contoh).",
      "ct.micro": "Bab 11 — Kontak",
      "ct.h2": "Mulai dari satu pesan.",
      "ct.p": "Ceritakan kebutuhan Anda lewat formulir di samping — pesan diteruskan langsung ke WhatsApp kami.",
      "ct.address": "Alamat", "ct.hours": "Jam operasional", "ct.hoursVal": "Setiap hari, 07.00–21.00", "ct.social": "Media sosial",
      "form.name": "Nama", "form.phone": "No. WhatsApp", "form.service": "Layanan", "form.pick": "— Pilih layanan —",
      "form.o1": "Cuci kiloan", "form.o2": "Dry clean", "form.o3": "Setrika saja", "form.o4": "Perawatan sepatu", "form.o5": "Paket langganan",
      "form.msg": "Pesan", "form.send": "Kirim via WhatsApp",
      "form.note": "Formulir ini membuka WhatsApp dengan pesan Anda terisi otomatis.",
      "err.name": "Mohon isi nama Anda.",
      "err.phone": "Mohon isi nomor WhatsApp yang valid.",
      "err.service": "Mohon pilih salah satu layanan.",
      "err.msg": "Mohon tulis pesan Anda (maks. 500 karakter).",
      "foot.tag": "Laundry & perawatan pakaian. Situs demo untuk paket Landing Page Proficient VEBBEWEB.",
      "foot.demo": "Seluruh teks, harga, dan testimoni di halaman ini adalah contoh, bukan janji layanan.",
      "foot.rights": "Demo VEBBEWEB.",
      "wa.greeting": "Halo Linenova, saya ingin bertanya."
    },
    en: {
      "nav.home": "Home", "nav.about": "About", "nav.services": "Services & Prices",
      "nav.flow": "How to Order", "nav.gallery": "Gallery", "nav.testimonials": "Testimonials", "nav.contact": "Contact",
      "hero.micro": "Chapter 01 — Laundry Pickup Service",
      "hero.h1": "Fresh, clean clothes — <em>zero</em> hassle.",
      "hero.lead": "Linenova picks up, washes, folds, and returns your clothes. Just order via WhatsApp — we handle the rest.",
      "hero.ctaOrder": "Order via WhatsApp", "hero.ctaPrices": "View Services",
      "hero.p1": "Free pickup around the #AREA# area",
      "hero.p2": "Done in 24–48 hours, with a 6-hour express option",
      "hero.p3": "Hypoallergenic detergent, no harsh fragrance",
      "hero.seal": "CLEAN · SINCE 2019 · DEMO",
      "about.micro": "Chapter 02 — About Linenova",
      "about.h2": "A family laundry that grew into a neighborhood favorite.",
      "about.p1": "Linenova started in 2019 (example) with a single machine on a home porch. Today we serve hundreds of weekly regulars — from students to cafés and villas.",
      "about.p2": "We believe laundry is about trust, not machines: every item is recorded, separated by fabric, and returned exactly as handed over.",
      "about.l1": "Per-customer item records before washing",
      "about.l2": "Whites / colors / delicates always separated",
      "about.l3": "Clear compensation policy for damage (example: up to 5x the service fee)",
      "about.cta": "Ask Us on WhatsApp First",
      "services.micro": "Chapter 03 — Services & Prices",
      "services.h2": "Services you can order today.",
      "services.note": "Prices below are illustrative examples for this demo, not final prices.",
      "svc1.p": "Wash + dry + neat fold. 3 kg minimum, ready in 48 hours.",
      "svc1.l1": "Great for everyday wear", "svc1.l2": "Regular or hypoallergenic detergent",
      "svc.badge": "Most Popular",
      "svc2.p": "For suits, kebaya, gowns, and delicate fabrics. Handled by trained staff.",
      "svc2.l1": "Gentle solvent, safe for wool & silk", "svc2.l2": "Includes final steam pressing",
      "svc3.p": "Clothes already clean but wrinkled? We press, then fold or hang as you prefer.",
      "svc3.l1": "5-piece minimum", "svc3.l2": "Ready in 24 hours",
      "svc4.p": "Deep cleaning for canvas, leather, and athletic shoes. Includes deodorizing.",
      "svc4.l1": "Hand-scrubbed section by section", "svc4.l2": "Air dried, never heat stacked",
      "svc.cta": "Order Now",
      "care.micro": "Chapter 03b — Care Details",
      "care.h3": "Every fabric gets its own treatment.",
      "care.p": "Before washing, our staff sorts items by care label and fabric type. Here is the outline.",
      "care.c1t": "Cotton & linen", "care.c1d": "Normal-temperature machine, standard detergent, shade dried.",
      "care.c2t": "Wool & silk", "care.c2d": "Gentle cycle, protective bags, kept away from direct heat.",
      "care.c3t": "Delicates / embroidery", "care.c3d": "Hand washed or dry cleaned, folded with protective paper.",
      "care.c4t": "Bulky items", "care.c4d": "Duvets, blankets, and plush toys run in large-capacity machines.",
      "prices.micro": "Chapter 03c — Price Notes",
      "prices.caption": "Example (demo) rates for special items.",
      "prices.thItem": "Item", "prices.thPrice": "Example rate", "prices.thNote": "Notes",
      "prices.r1i": "King-size duvet cover", "prices.r1n": "Ready in 2×24 hours",
      "prices.r2i": "Suit / blazer", "prices.r2n": "Dry clean + hanger",
      "prices.r3i": "Canvas bag", "prices.r3n": "Checked first if leather-trimmed",
      "prices.r4i": "6-hour express", "prices.r4p": "+50% of the rate", "prices.r4n": "Available 08.00–15.00",
      "prices.fine": "Wash minimum is 3 kg. Prices may change; figures here are demo illustrations only.",
      "adv.micro": "Chapter 04 — Why Linenova",
      "adv.h2": "Why customers come back next week.",
      "adv.a1t": "Free pickup & delivery", "adv.a1d": "Around the outlet area, with no extra minimum charge. Just set a time on WhatsApp.",
      "adv.a2t": "Sorted, not machine-dumped", "adv.a2d": "Colors, fabrics, and soil levels are separated before washing begins.",
      "adv.a3t": "Fresh scent, never sharp", "adv.a3d": "Hypoallergenic detergent with a light fragrance that suits sensitive skin.",
      "adv.a4t": "Digital order records", "adv.a4d": "You receive item details and a completion estimate right on WhatsApp.",
      "flow.micro": "Chapter 05 — How to Order",
      "flow.h2": "Four steps, fresh clothes again.",
      "flow.s1t": "Contact us", "flow.s1d": "Tap the WhatsApp button, mention your service and pickup address.",
      "flow.s2t": "Pickup & recording", "flow.s2d": "Our courier collects and records the items with you before leaving.",
      "flow.s3t": "Process & quality check", "flow.s3d": "Wash, dry, press, then double-check everything before packing.",
      "flow.s4t": "Delivery", "flow.s4d": "Clothes return on schedule; pay on receipt (example).",
      "flow.ctaText": "Ready to start? Schedule your first pickup.",
      "flow.cta": "Schedule a Pickup",
      "pickup.micro": "Chapter 06 — Pickup & Delivery",
      "pickup.h2": "Pickup & delivery area.",
      "pickup.p1": "We cover the #AREA# area around the outlet (example: a 5 km radius). Outside it, online courier drop-off also works.",
      "pickup.p2": "Pickup hours: Mon–Sat, 08.00–17.00. Delivery follows 1–2 days after processing.",
      "pickup.l1": "Free for orders of 3 kg or more",
      "pickup.l2": "Under 3 kg, a Rp 5,000 surcharge applies (example)",
      "pickup.l3": "Evening slots available for subscribers",
      "pickup.cta": "Check Your Area",
      "std.micro": "Chapter 07 — Standards & Handling",
      "std.h2": "How we treat your clothes.",
      "std.s1t": "Strict sorting", "std.s1d": "Whites, brights, darks, and delicates never share a machine.",
      "std.s2t": "Stain treatment", "std.s2d": "Stubborn stains get manual pre-treatment before the main wash.",
      "std.s3t": "Staged pressing", "std.s3d": "Iron heat follows the fabric label; embroidery is pressed from the inside.",
      "std.s4t": "Special items", "std.s4d": "Premium garments are returned on hangers with plastic covers, never force-folded.",
      "sub.micro": "Chapter 08 — Subscription Plans",
      "sub.h2": "Save more with monthly plans.",
      "sub.note": "Prices and benefits below are demo examples only.",
      "sub.p1t": "Starter Plan", "sub.p1l1": "Up to 12 kg per month", "sub.p1l2": "Free pickup & delivery 2× / month", "sub.p1l3": "Standard 48-hour turnaround",
      "sub.badge": "Popular",
      "sub.p2t": "Family Plan", "sub.p2l1": "Up to 25 kg per month", "sub.p2l2": "Unlimited free pickup & delivery", "sub.p2l3": "1 free dry clean (up to 3 pieces)",
      "sub.p3t": "Business Plan", "sub.p3l1": "For cafés, villas, boarding houses, salons", "sub.p3l2": "Bedding, uniforms, and linen", "sub.p3l3": "Monthly usage report",
      "sub.cta": "Choose Plan",
      "gal.micro": "Chapter 09 — Gallery & Facilities",
      "gal.h2": "Machines, work areas, and final results.",
      "gal.note": "Photos are royalty-free stock used as demo illustrations.",
      "tst.micro": "Chapter 10 — Testimonials",
      "tst.h2": "What our customers say.",
      "tst.note": "The testimonials below are examples, not real reviews.",
      "tst.r1": "Stay-at-home mom (example)", "tst.r2": "Office worker (example)", "tst.r3": "Student (example)",
      "faq.micro": "Chapter 10b — FAQ",
      "faq.h3": "Questions that come up often.",
      "faq.q1": "How long does a regular wash take?",
      "faq.a1": "Standard is 48 hours. 24-hour and 6-hour express options are available with a surcharge (example).",
      "faq.q2": "Could my clothes mix with another customer's?",
      "faq.a2": "No. Every order is washed separately and recorded before processing.",
      "faq.q3": "What if an item is damaged or lost?",
      "faq.a3": "Report within 3×24 hours of delivery. Compensation follows the terms agreed at recording (example: up to 5× the service fee).",
      "faq.q4": "How do I pay?",
      "faq.a4": "Pay on delivery: cash or transfer. Subscriptions are billed at the start of the month (example).",
      "ct.micro": "Chapter 11 — Contact",
      "ct.h2": "Start with a single message.",
      "ct.p": "Tell us what you need through the form — your message goes straight to our WhatsApp.",
      "ct.address": "Address", "ct.hours": "Opening hours", "ct.hoursVal": "Every day, 07.00–21.00", "ct.social": "Social media",
      "form.name": "Name", "form.phone": "WhatsApp number", "form.service": "Service", "form.pick": "— Choose a service —",
      "form.o1": "Regular wash", "form.o2": "Dry cleaning", "form.o3": "Pressing only", "form.o4": "Shoe care", "form.o5": "Subscription plan",
      "form.msg": "Message", "form.send": "Send via WhatsApp",
      "form.note": "This form opens WhatsApp with your message pre-filled.",
      "err.name": "Please enter your name.",
      "err.phone": "Please enter a valid WhatsApp number.",
      "err.service": "Please choose a service.",
      "err.msg": "Please write your message (max. 500 characters).",
      "foot.tag": "Laundry & garment care. Demo site for the VEBBEWEB Proficient Landing Page package.",
      "foot.demo": "All copy, prices, and testimonials on this page are examples, not service promises.",
      "foot.rights": "VEBBEWEB demo.",
      "wa.greeting": "Hello Linenova, I'd like to ask something."
    }
  };

  var currentLang = "id";

  function applyLang(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    var dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (dict[key]) el.innerHTML = dict[key];
    });
    document.querySelectorAll("[data-alt-id][data-alt-en]").forEach(function (el) {
      el.alt = el.getAttribute("data-alt-" + lang);
    });
    var toggle = document.getElementById("langToggle");
    if (toggle) toggle.textContent = lang === "id" ? "EN" : "ID";
    try { localStorage.setItem("lineno-lang", lang); } catch (e) {}
  }

  (function initLang() {
    var saved = null;
    try { saved = localStorage.getItem("lineno-lang"); } catch (e) {}
    if (saved && I18N[saved]) applyLang(saved);
    var toggle = document.getElementById("langToggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        applyLang(currentLang === "id" ? "en" : "id");
      });
    }
  })();

  /* ---------- sticky header + back to top ---------- */
  var header = document.getElementById("siteHeader");
  var toTop = document.getElementById("toTop");
  function onScroll() {
    var y = window.scrollY || 0;
    if (header) header.classList.toggle("scrolled", y > 30);
    if (toTop) toTop.hidden = y < 500;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- mobile menu ---------- */
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  function closeMenu() {
    if (mainNav) mainNav.classList.remove("open");
    if (navToggle) {
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  }
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var open = mainNav.classList.toggle("open");
      navToggle.classList.toggle("open", open);
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mainNav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }

  /* ---------- reveal on scroll ---------- */
  if ("IntersectionObserver" in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) { revealObs.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- active nav + side rail ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("section[id]"));
  var railDots = Array.prototype.slice.call(document.querySelectorAll(".rail-dot"));
  var navLinks = mainNav ? Array.prototype.slice.call(mainNav.querySelectorAll("a")) : [];
  if ("IntersectionObserver" in window) {
    var sectionObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinks.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + id);
        });
        railDots.forEach(function (d) {
          d.classList.toggle("active", d.getAttribute("data-target") === id);
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { sectionObs.observe(s); });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var expanded = btn.getAttribute("aria-expanded") === "true";
      var panel = btn.nextElementSibling;
      document.querySelectorAll(".faq-q").forEach(function (other) {
        if (other !== btn) {
          other.setAttribute("aria-expanded", "false");
          var p = other.nextElementSibling;
          if (p) p.style.maxHeight = "0px";
        }
      });
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      if (panel) panel.style.maxHeight = expanded ? "0px" : panel.scrollHeight + "px";
    });
  });

  /* ---------- testimonial slider ---------- */
  (function () {
    var track = document.getElementById("testiTrack");
    if (!track) return;
    var slides = Array.prototype.slice.call(track.querySelectorAll(".testi-slide"));
    var dotsWrap = document.getElementById("testiDots");
    var idx = 0, timer = null;
    if (dotsWrap) {
      slides.forEach(function (_, i) {
        var b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", "Testimoni " + (i + 1));
        b.addEventListener("click", function () { go(i); restart(); });
        dotsWrap.appendChild(b);
      });
    }
    var dots = dotsWrap ? Array.prototype.slice.call(dotsWrap.querySelectorAll("button")) : [];
    function go(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle("active", i === idx); });
      dots.forEach(function (d, i) { d.classList.toggle("active", i === idx); });
    }
    function restart() {
      if (timer) clearInterval(timer);
      timer = setInterval(function () { go(idx + 1); }, 6000);
    }
    var prev = document.getElementById("testiPrev");
    var next = document.getElementById("testiNext");
    if (prev) prev.addEventListener("click", function () { go(idx - 1); restart(); });
    if (next) next.addEventListener("click", function () { go(idx + 1); restart(); });
    go(0);
    restart();
  })();

  /* ---------- lightbox ---------- */
  (function () {
    var lightbox = document.getElementById("lightbox");
    if (!lightbox) return;
    var lbImg = document.getElementById("lbImg");
    var lbCap = document.getElementById("lbCap");
    var items = Array.prototype.slice.call(document.querySelectorAll(".gal-item"));
    var current = 0;
    function show(n) {
      current = (n + items.length) % items.length;
      var item = items[current];
      if (!item) return;
      lbImg.src = item.getAttribute("data-full");
      lbImg.alt = item.querySelector("img") ? item.querySelector("img").alt : "";
      lbCap.textContent = item.getAttribute("data-caption-" + currentLang) || item.getAttribute("data-caption-id") || "";
    }
    function open(n) {
      show(n);
      lightbox.hidden = false;
      document.body.classList.add("lb-open");
      document.getElementById("lbClose").focus();
    }
    function close() {
      lightbox.hidden = true;
      document.body.classList.remove("lb-open");
    }
    items.forEach(function (item, i) {
      item.addEventListener("click", function () { open(i); });
    });
    document.getElementById("lbClose").addEventListener("click", close);
    document.getElementById("lbPrev").addEventListener("click", function () { show(current - 1); });
    document.getElementById("lbNext").addEventListener("click", function () { show(current + 1); });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) close();
    });
    document.addEventListener("keydown", function (e) {
      if (lightbox.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  })();

  /* ---------- WhatsApp form ---------- */
  (function () {
    var form = document.getElementById("waForm");
    if (!form) return;
    function setError(input, msg) {
      var holder = form.querySelector('[data-error-for="' + input.id + '"]');
      if (holder) holder.textContent = msg || "";
      input.classList.toggle("invalid", !!msg);
    }
    function validate(input, msgKey) {
      var ok = input.checkValidity() && input.value.trim() !== "";
      setError(input, ok ? "" : I18N[currentLang][msgKey]);
      return ok;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("fName");
      var phone = document.getElementById("fPhone");
      var service = document.getElementById("fService");
      var msg = document.getElementById("fMsg");
      var checks = [
        validate(name, "err.name"),
        validate(phone, "err.phone"),
        validate(service, "err.service"),
        validate(msg, "err.msg")
      ];
      if (checks.indexOf(false) !== -1) {
        var firstBad = form.querySelector(".invalid");
        if (firstBad) firstBad.focus();
        return;
      }
      var text =
        I18N[currentLang]["wa.greeting"] + "\n" +
        name.value.trim() + " (" + phone.value.trim() + ")\n" +
        service.value + "\n" + msg.value.trim();
      window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    });
    ["fName", "fPhone", "fService", "fMsg"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("input", function () { setError(el, ""); });
    });
  })();

  /* ---------- footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
