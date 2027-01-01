/* Uma Lazuardi Villa — Konfigurasi & Interaksi Statis (Vanilla JS) */
const SITE_CONFIG = {
  brandName: "Uma Lazuardi",
  whatsappNumber: "6281234567890", // Ganti dengan nomor WhatsApp villa tanpa + atau spasi
  email: "stay@umalazuardi-contoh.com",
  phoneDisplay: "+62 361 9000 0482 (Contoh)",
  videoEmbedUrl: "https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ?rel=0&autoplay=1", // Ganti dengan URL embed video tur villa
  mapLinkUrl: "https://maps.google.com/?q=Ubud+Gianyar+Bali",
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    tiktok: "https://tiktok.com"
  }
};

const GALLERY_SRCS = [
  "assets/images/01-uma-lazuardi-hero-pool.webp",
  "assets/images/02-uma-lazuardi-courtyard-suite.webp",
  "assets/images/03-uma-lazuardi-terracotta-living.webp",
  "assets/images/04-uma-lazuardi-family-pavilion.webp",
  "assets/images/05-uma-lazuardi-breakfast-terrace.webp",
  "assets/images/06-uma-lazuardi-sunset-garden.webp"
];

const I18N = {
  id: {
    metaTitle: "Uma Lazuardi — Villa Privat Tropis di Ubud (Demo)",
    metaDesc: "Demo website profil villa Uma Lazuardi: koleksi suite & paviliun privat, fasilitas kolam renang, galeri Lightbox, paket menginap contoh, dan reservasi via WhatsApp.",
    skip: "Lewati ke konten utama",
    railCollection: "KOLEKSI UNIT",
    nav: {
      home: "Beranda",
      about: "Tentang",
      units: "Tipe Villa",
      amenities: "Fasilitas",
      gallery: "Galeri",
      rates: "Paket & Tarif",
      contact: "Lokasi & Kontak"
    },
    filter: {
      all: "Semua",
      suite: "Suite",
      pavilion: "Paviliun",
      family: "Keluarga",
      exterior: "Eksterior",
      interior: "Interior",
      mood: "Suasana"
    },
    hero: {
      eyebrow: "Koleksi Villa Privat · Ubud, Bali (Contoh)",
      title: "Ketenangan tropis yang tertata dalam batu pasir dan cahaya pagi",
      lead: "Uma Lazuardi menghadirkan vila privat bernuansa biru lazuardi dan pasir linen untuk istirahat yang tenang bersama pasangan, keluarga, maupun rombongan kecil.",
      ctaBook: "Tanyakan Ketersediaan",
      ctaUnits: "Lihat Koleksi Unit",
      plateLeft: "Kolam renang tanpa batas menghadap lembah hijau",
      plateRight: "Pl. 01 · Contoh dokumentasi",
      s1Val: "3 Tipe Unit",
      s1Lab: "Pilihan privat (contoh)",
      s2Val: "2–6 Tamu",
      s2Lab: "Kapasitas per villa",
      s3Val: "15 Menit",
      s3Lab: "Dari pusat Ubud (contoh)",
      s4Val: "Privat 100%",
      s4Lab: "Kolam & taman sendiri"
    },
    about: {
      kicker: "Tentang Villa",
      title: "Dirancang menyerupai galeri hening di antara taman tropis",
      desc: "Berdiri di lahan berkontur alami (lokasi contoh), Uma Lazuardi membatasi jumlah unit agar setiap tamu merasakan privasi penuh sejak tiba hingga kembali.",
      plateLeft: "Kamar tidur utama dengan daun jendela zaitun gelap",
      plateRight: "Pl. 02 · Contoh",
      p1: "Material utama menggunakan batu kapur travertine warna pasir, dinding plester terakota hangat, serta kayu zaitun yang menua alami mengikuti iklim tropis.",
      p2: "Setiap sudut villa dijaga agar bebas dari keramaian berlebihan—ideal bagi tamu yang ingin beristirahat, bekerja dari jarak jauh dengan suasana tenang, atau merayakan momen keluarga.",
      f1Lab: "Konsep Properti",
      f1Val: "Boutique Private Villa",
      f2Lab: "Jumlah Unit (Contoh)",
      f2Val: "4 Villa Terpisah",
      f3Lab: "Waktu Check-in / Check-out",
      f3Val: "14.00 / 12.00 WITA",
      f4Lab: "Privasi Tamu",
      f4Val: "Akses Pagar & Kolam Privat"
    },
    units: {
      kicker: "Tipe Villa & Detail Unit",
      title: "Koleksi unit privat yang dapat disesuaikan kebutuhan rombongan",
      desc: "Pilih kategori di bawah untuk meninjau pilihan Suite, Paviliun, dan Villa Keluarga kami.",
      u1Name: "Courtyard Pool Suite",
      u1Meta: "1 Kamar · 2 Tamu · 120 m² (Contoh)",
      u1Desc: "Unit intim dengan ranjang king, taman dalam berdinding terakota, dan bak rendam batu terbuka.",
      u1Spec1: "1 Kamar tidur king",
      u1Spec2: "Kamar mandi semi-terbuka",
      u1Spec3: "Kolam renang privat",
      u1Spec4: "Teras sarapan pribadi",
      u1Price: "Rp2.800.000 / malam*",
      u2Name: "Terracotta Living Pavilion",
      u2Meta: "1–2 Kamar · 2–4 Tamu · 185 m² (Contoh)",
      u2Desc: "Paviliun ruang keluarga terbuka dengan pintu kaca zaitun lebar yang terhubung langsung ke taman.",
      u2Spec1: "Ruang tamu & makan lega",
      u2Spec2: "Dapur kering fungsional",
      u2Spec3: "Akses langsung ke taman",
      u2Spec4: "Meja kerja menghadap hijau",
      u2Price: "Rp3.900.000 / malam*",
      u3Name: "Garden Family Villa",
      u3Meta: "2 Kamar · 4–6 Tamu · 280 m² (Contoh)",
      u3Desc: "Villa keluarga beratap genteng terakota dengan kolam renang panjang dan halaman rumput luas.",
      u3Spec1: "2 Kamar tidur en-suite",
      u3Spec2: "Kolam lap 12 meter",
      u3Spec3: "Halaman bermain anak",
      u3Spec4: "Area duduk teras teduh",
      u3Price: "Rp5.600.000 / malam*",
      u4Name: "Lazuardi Valley Retreat",
      u4Meta: "3 Kamar · 6 Tamu · 340 m² (Contoh)",
      u4Desc: "Kombinasi penuh area paviliun utama dan suite lembah untuk liburan keluarga besar yang privat.",
      u4Spec1: "3 Kamar tidur privat",
      u4Spec2: "Infinity pool menghadap lembah",
      u4Spec3: "Dapur lengkap & ruang makan",
      u4Spec4: "Layanan tata graha harian",
      u4Price: "Rp7.800.000 / malam*",
      askBtn: "Tanyakan Unit",
      detailKicker: "Detail Modul Unit Standar",
      detailTitle: "Apa yang tersedia di setiap unit Uma Lazuardi",
      detailDesc: "Rincian tata ruang dan perlengkapan aktual disusun jelas agar tamu mengetahui kenyamanan sebelum memesan.",
      d1Title: "Kamar Tidur & Linen",
      d1Desc: "Kasur ukuran king/twin, seprai katun warna pasir, tirai penahan cahaya, dan pendingin udara hening.",
      d2Title: "Kamar Mandi Privat",
      d2Desc: "Pancuran air hangat, perlengkapan mandi alami, handuk kolam terpisah, dan bak rendam di unit tertentu.",
      d3Title: "Dapur & Ruang Keluarga",
      d3Desc: "Kulkas, ketel listrik, alat makan keramik, area sofa santai, dan meja makan kayu solid.",
      d4Title: "Kolam & Teras Luar",
      d4Desc: "Kursi jemur zaitun gelap, payung teduh, pancuran luar ruangan, dan pencahayaan malam lembut."
    },
    amenities: {
      kicker: "Fasilitas, Pengalaman & Layanan",
      title: "Fasilitas esensial yang tenang dan layanan tambahan sesuai permintaan",
      desc: "Nikmati ritme pagi yang santai di teras kolam maupun layanan penjemputan dan makan malam privat di dalam villa.",
      a1Title: "Kolam Renang Privat",
      a1Desc: "Perawatan air berkala dengan dek batu travertine yang tidak licin dan teduh di sore hari.",
      a2Title: "Taman & Sudut Senja",
      a2Desc: "Jalur batu pijakan dikelilingi palem dan tanaman tropis yang dirawat setiap pagi.",
      a3Title: "Wi-Fi & Sudut Kerja",
      a3Desc: "Koneksi internet serat optik stabil (contoh) dan meja kerja dekat cahaya alami.",
      a4Title: "Dapur & Ruang Makan",
      a4Desc: "Peralatan memasak ringan untuk sarapan santai maupun jamuan kecil keluarga.",
      a5Title: "Layanan Tata Graha",
      a5Desc: "Pembersihan harian pada jam yang disepakati agar privasi tamu tetap terjaga.",
      a6Title: "Pengalaman Menginap",
      a6Desc: "Sesi yoga pagi di dek taman, kelas keramik lokal, atau jalan santai menyusuri sawah sekitar.",
      videoBtnTitle: "Putar Tur Singkat Villa (Contoh)",
      videoBtnSub: "Klik untuk memuat video embed (maks. 1 video, ringan saat halaman dibuka).",
      videoMeta: "Video 01 / 01 · Tautan contoh dapat diganti",
      addonTitle: "Layanan Tambahan (Contoh)",
      addonSub: "Dapat dipesan saat konfirmasi via WhatsApp sebelum kedatangan.",
      ad1Name: "Sarapan Pagi di Teras (Lokal / Kontinental)",
      ad1Price: "Termasuk* / On Request",
      ad2Name: "Antar-Jemput Bandara Ngurah Rai",
      ad2Price: "Rp450.000 / jalan*",
      ad3Name: "Private Chef Makan Malam (min. 2 tamu)",
      ad3Price: "Mulai Rp650.000 / pax*",
      ad4Name: "Dekorasi Momen Spesial",
      ad4Price: "Sesuai Permintaan",
      expCap: "Sarapan pagi di teras travertine tepi kolam · Pl. 05 (Contoh)"
    },
    gallery: {
      kicker: "Galeri Villa",
      title: "Koleksi enam dokumentasi ruang, taman, dan suasana",
      desc: "Saring foto berdasarkan kategori lalu klik gambar mana pun untuk membuka tampilan penuh (Lightbox)."
    },
    rates: {
      kicker: "Paket & Penawaran Menginap (Contoh)",
      title: "Pilihan paket menginap dengan manfaat langsung via WhatsApp",
      desc: "Seluruh tarif di bawah adalah harga contoh untuk keperluan demo dan dapat berubah mengikuti musim liburan.",
      r1Tag: "Paket 01 · Pasangan",
      r1Title: "Retret Tenang 2 Malam",
      r1Desc: "Courtyard Pool Suite, sarapan harian untuk 2 tamu, dan sambutan minuman herbal segar.",
      r1Price: "Rp5.200.000*",
      r2Tag: "Paket 02 · Keluarga",
      r2Title: "Akhir Pekan Keluarga 3 Malam",
      r2Desc: "Garden Family Villa (maks. 4 dewasa), sarapan harian, dan 1x antar-jemput bandara satu arah.",
      r2Price: "Rp15.800.000*",
      r3Tag: "Paket 03 · Long Stay",
      r3Title: "Tinggal Lebih Lama (7 Malam+)",
      r3Desc: "Potongan tarif khusus menginap mingguan, laundry ringan, dan tata graha terjadwal.",
      r3Price: "Mulai Rp17.500.000*",
      rCta: "Cek Jadwal",
      disclaimer: "*Seluruh tarif, kapasitas, dan benefit di atas adalah data contoh demo Uma Lazuardi. Reservasi real-time & pembayaran dilakukan secara manual melalui WhatsApp resmi.",
      revKicker: "Ulasan Tamu · Contoh",
      faqTitle: "Pertanyaan Umum",
      faqDesc: "Informasi ringkas seputar check-in, kebijakan tamu, dan pemesanan via WhatsApp."
    },
    contact: {
      kicker: "Lokasi, Atraksi Sekitar & Kontak",
      title: "Rencanakan waktu menginap Anda bersama tim kami",
      desc: "Lokasi di bawah merupakan contoh di kawasan Ubud, Bali. Kirim tanggal rencana menginap melalui formulir untuk langsung diteruskan ke WhatsApp.",
      mapNote: "Contoh titik lokasi · Ubud, Gianyar, Bali",
      mapOpen: "Buka Google Maps",
      attrTitle: "Akses & Tempat Menarik Sekitar (Contoh)",
      at1: "Persawahan Tegallalang",
      at1Dist: "±10 menit",
      at2: "Pusat Pasar & Galeri Ubud",
      at2Dist: "±15 menit",
      at3: "Jalur Jalan Kaki Bukit Campuhan",
      at3Dist: "±18 menit",
      at4: "Bandara Internasional Ngurah Rai",
      at4Dist: "±75 menit",
      lblWa: "WHATSAPP RESERVASI",
      lblEmail: "EMAIL",
      lblAddr: "ALAMAT (CONTOH)",
      addrText: "Jl. Raya Lembah Hijau No. 18, Ubud, Gianyar, Bali 80571 — Alamat contoh demo.",
      formTitle: "Formulir Pertanyaan Menginap",
      fName: "Nama Tamu *",
      fNamePh: "Contoh: Ratna Sari",
      fPhone: "Nomor WhatsApp *",
      fPhonePh: "Contoh: 081234567890",
      fUnit: "Pilihan Tipe Villa",
      fDates: "Rencana Check-in / Check-out",
      fDatesPh: "Contoh: 12–15 Mei 2027 · 2 tamu",
      fMsg: "Catatan / Pertanyaan *",
      fMsgPh: "Tuliskan kebutuhan tambahan, jumlah anak, atau permintaan khusus...",
      fSubmit: "Kirim ke WhatsApp",
      fNote: "Data diperiksa di browser dan diteruskan langsung ke WhatsApp tanpa sistem booking otomatis atau penyimpanan database.",
      errName: "Mohon isi nama tamu (minimal 2 karakter).",
      errPhone: "Mohon masukkan nomor WhatsApp valid (8–15 digit).",
      errMsg: "Mohon tuliskan pertanyaan atau rencana menginap (minimal 8 karakter).",
      okMsg: "Pesan siap dikirim. Membuka WhatsApp..."
    },
    footer: {
      desc: "Uma Lazuardi — Demo website profil villa satu halaman bernuansa biru lazuardi, pasir linen, dan kuningan hangat.",
      colNav: "MENU",
      colNote: "CATATAN DEMO",
      note1: "Foto, tarif, ulasan tamu, jarak lokasi, dan kontak merupakan contoh untuk keperluan demonstrasi.",
      note2: "2 bahasa (ID/EN) · 6 foto WebP terkompresi.",
      copy: "© 2026 Uma Lazuardi (Demo)."
    },
    fabWa: "Tanya Villa",
    backTop: "Kembali ke atas",
    lbClose: "Tutup",
    lbPrev: "Foto sebelumnya",
    lbNext: "Foto berikutnya",
    galleryItems: [
      { title: "Kolam Infinity Menghadap Lembah", cat: "Eksterior", key: "exterior", alt: "Kolam renang tanpa batas villa bernuansa terakota dan batu pasir dengan pemandangan lembah hijau" },
      { title: "Courtyard Pool Suite", cat: "Interior", key: "interior", alt: "Kamar tidur villa minimalis dengan dinding terakota dan jendela kayu zaitun menghadap taman" },
      { title: "Paviliun Ruang Keluarga", cat: "Interior", key: "interior", alt: "Ruang tamu dan makan terbuka dengan lengkungan terakota dan pintu kaca rangka zaitun gelap" },
      { title: "Garden Family Villa", cat: "Eksterior", key: "exterior", alt: "Eksterior villa keluarga dua kamar beratap genteng terakota di tepi kolam renang panjang" },
      { title: "Sarapan di Teras Travertine", cat: "Suasana", key: "mood", alt: "Sajian sarapan pagi di meja batu travertine tepi kolam dengan keramik terakota" },
      { title: "Taman & Bak Rendam Senja", cat: "Suasana", key: "mood", alt: "Jalur taman villa saat senja dengan lampu dinding terakota dan bak rendam batu" }
    ],
    reviews: [
      {
        quote: "“Pagi hari di teras kolam benar-benar tenang. Cahaya matahari dan warna dinding terakotanya membuat suasana beristirahat terasa hangat dan jauh dari bising kota.”",
        name: "Ayu & Bagas (Contoh)",
        role: "Menginap di Courtyard Pool Suite · Jakarta"
      },
      {
        quote: "“Garden Family Villa sangat lega untuk anak-anak bermain di halaman. Komunikasi dengan tim villa lewat WhatsApp sejak sebelum tiba juga cepat dan ramah.”",
        name: "Keluarga Santoso (Contoh)",
        role: "Menginap 3 malam · Surabaya"
      },
      {
        quote: "“Bersih, rapi, dan penuh detail material alami yang nyaman dilihat. Tempat yang tepat jika mencari suasana privat di sekitar Ubud.”",
        name: "Claire Bennett (Contoh)",
        role: "Menginap di Terracotta Living Pavilion · Singapura"
      }
    ],
    faqs: [
      {
        q: "Bagaimana cara melakukan reservasi di Uma Lazuardi?",
        a: "Pilih tipe villa atau paket yang Anda inginkan lalu kirim rencana tanggal melalui formulir atau tombol WhatsApp. Tim kami akan mengonfirmasi ketersediaan secara manual."
      },
      {
        q: "Jam berapa waktu check-in dan check-out?",
        a: "Check-in dimulai pukul 14.00 WITA dan check-out maksimal pukul 12.00 WITA. Permintaan lebih awal atau lebih lambat menyesuaikan jadwal unit."
      },
      {
        q: "Apakah setiap unit memiliki kolam renang privat?",
        a: "Ya, seluruh unit yang ditampilkan pada katalog dilengkapi akses kolam renang dan halaman privat tanpa digabung dengan tamu lain."
      },
      {
        q: "Apakah tersedia layanan sarapan dan antar-jemput bandara?",
        a: "Tersedia. Sarapan pagi di teras dapat disesuaikan, dan layanan antar-jemput bandara dapat dijadwalkan saat konfirmasi kedatangan."
      },
      {
        q: "Apakah diperbolehkan membawa hewan peliharaan atau acara besar?",
        a: "Demi menjaga ketenangan bersama antar tamu, kami belum menerima hewan peliharaan dan membatasi kegiatan sesuai kapasitas maksimal unit."
      }
    ]
  },
  en: {
    metaTitle: "Uma Lazuardi — Private Tropical Villa in Ubud (Demo)",
    metaDesc: "Uma Lazuardi demo villa website: private suites & pavilions, pool amenities, Lightbox gallery, illustrative stay packages, and WhatsApp inquiries.",
    skip: "Skip to main content",
    railCollection: "UNIT COLLECTION",
    nav: {
      home: "Home",
      about: "Story",
      units: "Units",
      amenities: "Amenities",
      gallery: "Gallery",
      rates: "Packages",
      contact: "Location & Contact"
    },
    filter: {
      all: "All",
      suite: "Suite",
      pavilion: "Pavilion",
      family: "Family",
      exterior: "Exterior",
      interior: "Interior",
      mood: "Atmosphere"
    },
    hero: {
      eyebrow: "Private Villa Collection · Ubud, Bali (Example)",
      title: "Tropical stillness framed in pale limestone and morning light",
      lead: "Uma Lazuardi offers private villas dressed in lazuardi teal, ivory linen, and sunlit brass for unhurried stays with your partner, family, or small group.",
      ctaBook: "Check Availability",
      ctaUnits: "Browse Units",
      plateLeft: "Infinity lap pool overlooking quiet valley greenery",
      plateRight: "Pl. 01 · Sample documentation",
      s1Val: "3 Unit Types",
      s1Lab: "Private options (example)",
      s2Val: "2–6 Guests",
      s2Lab: "Capacity per villa",
      s3Val: "15 Mins",
      s3Lab: "To central Ubud (example)",
      s4Val: "100% Private",
      s4Lab: "Own pool & garden"
    },
    about: {
      kicker: "About the Villa",
      title: "Composed like a quiet gallery set within tropical gardens",
      desc: "Perched on gentle natural terrain (sample location), Uma Lazuardi keeps its residence count low so guests enjoy uninterrupted privacy from arrival to departure.",
      plateLeft: "Primary bedroom with dark olive timber louver shutters",
      plateRight: "Pl. 02 · Example",
      p1: "Surfaces pair honed sand travertine stone with warm terracotta lime-plaster walls and dark olive timber chosen to age gracefully in the island climate.",
      p2: "Every courtyard avoids visual noise—ideal for restorative breaks, calm remote work, or intimate family gatherings.",
      f1Lab: "Property Concept",
      f1Val: "Boutique Private Villa",
      f2Lab: "Total Units (Example)",
      f2Val: "4 Detached Villas",
      f3Lab: "Check-in / Check-out",
      f3Val: "14:00 / 12:00 WITA",
      f4Lab: "Guest Privacy",
      f4Val: "Private Gate & Pool Access"
    },
    units: {
      kicker: "Villa Units & Details",
      title: "Private residences tailored to your group size",
      desc: "Select a category below to explore Suite, Pavilion, and Family residences.",
      u1Name: "Courtyard Pool Suite",
      u1Meta: "1 Bedroom · 2 Guests · 120 m² (Example)",
      u1Desc: "Intimate suite featuring a king bed, terracotta-walled courtyard, and open-air stone soaking tub.",
      u1Spec1: "1 King bedroom",
      u1Spec2: "Semi-open bathroom",
      u1Spec3: "Private plunge pool",
      u1Spec4: "Private breakfast terrace",
      u1Price: "IDR 2,800,000 / night*",
      u2Name: "Terracotta Living Pavilion",
      u2Meta: "1–2 Bedrooms · 2–4 Guests · 185 m² (Example)",
      u2Desc: "Open-plan living pavilion framed by wide dark olive steel doors leading directly onto the lawn.",
      u2Spec1: "Generous living & dining",
      u2Spec2: "Functional kitchenette",
      u2Spec3: "Direct garden access",
      u2Spec4: "Daylit writing desk",
      u2Price: "IDR 3,900,000 / night*",
      u3Name: "Garden Family Villa",
      u3Meta: "2 Bedrooms · 4–6 Guests · 280 m² (Example)",
      u3Desc: "Terracotta-tiled family residence alongside a rectangular lap pool and expansive grass courtyard.",
      u3Spec1: "2 En-suite bedrooms",
      u3Spec2: "12-meter lap pool",
      u3Spec3: "Open lawn for children",
      u3Spec4: "Shaded veranda seating",
      u3Price: "IDR 5,600,000 / night*",
      u4Name: "Lazuardi Valley Retreat",
      u4Meta: "3 Bedrooms · 6 Guests · 340 m² (Example)",
      u4Desc: "Full combination of the living pavilion and valley suite for extended families seeking privacy.",
      u4Spec1: "3 Private bedrooms",
      u4Spec2: "Valley-facing infinity pool",
      u4Spec3: "Full kitchen & dining table",
      u4Spec4: "Daily housekeeping service",
      u4Price: "IDR 7,800,000 / night*",
      askBtn: "Inquire Unit",
      detailKicker: "Standard Residence Module",
      detailTitle: "Included across every Uma Lazuardi villa",
      detailDesc: "Structured room specifications ensure complete clarity before planning your stay.",
      d1Title: "Bedroom & Linens",
      d1Desc: "King or twin bedding, breathable sand-toned cotton linens, blackout drapery, and quiet air conditioning.",
      d2Title: "Private Bathrooms",
      d2Desc: "Warm rain shower, botanical bath amenities, separate pool towels, and stone tubs in select suites.",
      d3Title: "Kitchen & Lounge",
      d3Desc: "Refrigerator, electric kettle, ceramic tableware, linen sofa area, and solid wood dining table.",
      d4Title: "Pool & Terrace",
      d4Desc: "Dark olive sun loungers, shade umbrellas, outdoor rinse shower, and warm evening wall lighting."
    },
    amenities: {
      kicker: "Amenities, Experiences & Add-ons",
      title: "Thoughtful essentials and optional services on request",
      desc: "Enjoy unhurried mornings beside the pool or arrange airport transfers and private dinners inside your villa.",
      a1Title: "Private Swimming Pool",
      a1Desc: "Regular water care framed by slip-resistant travertine stone decking shaded through late afternoon.",
      a2Title: "Gardens & Dusk Courtyard",
      a2Desc: "Stepping-stone paths lined with palms and tropical foliage tended gently every morning.",
      a3Title: "Wi-Fi & Work Corner",
      a3Desc: "Stable fiber internet (example) and quiet writing surfaces near natural daylight.",
      a4Title: "Kitchen & Dining",
      a4Desc: "Light cooking essentials suited for relaxed breakfasts or intimate family meals.",
      a5Title: "Daily Housekeeping",
      a5Desc: "Service scheduled around your preferred hours to protect guest privacy.",
      a6Title: "Stay Experiences",
      a6Desc: "Morning garden yoga, local ceramic workshops, or guided walks across nearby rice terraces.",
      videoBtnTitle: "Play Villa Walkthrough Video (Example)",
      videoBtnSub: "Click to load embedded video (max. 1 video, keeps initial page light).",
      videoMeta: "Video 01 / 01 · Replaceable sample link",
      addonTitle: "Optional Services (Example)",
      addonSub: "Available upon confirmation via WhatsApp before arrival.",
      ad1Name: "Terrace Breakfast (Local / Continental)",
      ad1Price: "Included* / On Request",
      ad2Name: "Ngurah Rai Airport Transfer",
      ad2Price: "IDR 450,000 / way*",
      ad3Name: "Private Dinner Chef (min. 2 guests)",
      ad3Price: "From IDR 650,000 / pax*",
      ad4Name: "Special Occasion Setup",
      ad4Price: "On Request",
      expCap: "Morning breakfast on the travertine pool terrace · Pl. 05 (Example)"
    },
    gallery: {
      kicker: "Villa Gallery",
      title: "Six curated frames of architecture, gardens, and mood",
      desc: "Filter photographs by category or select any plate to open the full-screen Lightbox."
    },
    rates: {
      kicker: "Stay Packages & Offers (Example)",
      title: "Curated stays with direct inquiry via WhatsApp",
      desc: "All rates below are illustrative examples for demo purposes and vary by travel season.",
      r1Tag: "Package 01 · Couples",
      r1Title: "Quiet Escape · 2 Nights",
      r1Desc: "Courtyard Pool Suite, daily breakfast for 2 guests, and chilled herbal welcome drink.",
      r1Price: "IDR 5,200,000*",
      r2Tag: "Package 02 · Family",
      r2Title: "Family Weekend · 3 Nights",
      r2Desc: "Garden Family Villa (up to 4 adults), daily breakfast, and 1x one-way airport transfer.",
      r2Price: "IDR 15,800,000*",
      r3Tag: "Package 03 · Long Stay",
      r3Title: "Extended Stay (7 Nights+)",
      r3Desc: "Preferred weekly rate, light laundry allowance, and scheduled housekeeping.",
      r3Price: "From IDR 17,500,000*",
      rCta: "Check Dates",
      disclaimer: "*All prices, guest capacities, and inclusions above are illustrative demo examples. Availability checks and reservations are handled directly via WhatsApp.",
      revKicker: "Guest Reviews · Example",
      faqTitle: "Frequently Asked Questions",
      faqDesc: "Quick notes on check-in times, privacy guidelines, and WhatsApp inquiries."
    },
    contact: {
      kicker: "Location, Nearby Places & Contact",
      title: "Plan your stay with our reservation team",
      desc: "The map below marks a sample location in Ubud, Bali. Submit your dates to forward a structured message straight to WhatsApp.",
      mapNote: "Sample pin · Ubud, Gianyar, Bali",
      mapOpen: "Open Google Maps",
      attrTitle: "Nearby Access & Attractions (Example)",
      at1: "Tegallalang Rice Terraces",
      at1Dist: "±10 mins",
      at2: "Ubud Market & Art Galleries",
      at2Dist: "±15 mins",
      at3: "Campuhan Ridge Walk",
      at3Dist: "±18 mins",
      at4: "Ngurah Rai International Airport",
      at4Dist: "±75 mins",
      lblWa: "RESERVATION WHATSAPP",
      lblEmail: "EMAIL",
      lblAddr: "ADDRESS (EXAMPLE)",
      addrText: "Jl. Raya Lembah Hijau No. 18, Ubud, Gianyar, Bali 80571 — Demo placeholder address.",
      formTitle: "Stay Inquiry Form",
      fName: "Guest Name *",
      fNamePh: "Example: Sarah Lim",
      fPhone: "WhatsApp Number *",
      fPhonePh: "Example: +6281234567890",
      fUnit: "Preferred Villa",
      fDates: "Check-in / Check-out Dates",
      fDatesPh: "Example: 12–15 May 2027 · 2 guests",
      fMsg: "Notes / Questions *",
      fMsgPh: "Share extra beds, arrival time, or special requests...",
      fSubmit: "Send to WhatsApp",
      fNote: "Validated in your browser and sent directly to WhatsApp without real-time booking engines or databases.",
      errName: "Please enter the guest name (at least 2 characters).",
      errPhone: "Please enter a valid WhatsApp number (8–15 digits).",
      errMsg: "Please add a brief note or question (at least 8 characters).",
      okMsg: "Ready to send. Opening WhatsApp..."
    },
    footer: {
      desc: "Uma Lazuardi — Single-page demo villa profile dressed in lazuardi teal, ivory linen, and sunlit brass.",
      colNav: "MENU",
      colNote: "DEMO NOTE",
      note1: "Photography, rates, reviews, distances, and contact details are illustrative demo content.",
      note2: "Bilingual (ID/EN) · 6 compressed WebP photos.",
      copy: "© 2026 Uma Lazuardi (Demo)."
    },
    fabWa: "Ask Villa",
    backTop: "Back to top",
    lbClose: "Close",
    lbPrev: "Previous photo",
    lbNext: "Next photo",
    galleryItems: [
      { title: "Valley Infinity Pool", cat: "Exterior", key: "exterior", alt: "Luxury terracotta and limestone villa infinity pool overlooking tropical valley greenery" },
      { title: "Courtyard Pool Suite", cat: "Interior", key: "interior", alt: "Minimalist villa bedroom with terracotta plaster wall and olive wood shutters opening to garden" },
      { title: "Open Living Pavilion", cat: "Interior", key: "interior", alt: "Open-plan villa living and dining space with terracotta arches and dark olive sliding doors" },
      { title: "Garden Family Villa", cat: "Exterior", key: "exterior", alt: "Two-bedroom family villa exterior with terracotta tiled roof and rectangular lap pool" },
      { title: "Travertine Terrace Breakfast", cat: "Atmosphere", key: "mood", alt: "Private villa breakfast spread served on pale travertine poolside table with terracotta mugs" },
      { title: "Dusk Garden & Stone Tub", cat: "Atmosphere", key: "mood", alt: "Twilight villa courtyard path with warm terracotta wall sconces and outdoor stone soaking tub" }
    ],
    reviews: [
      {
        quote: "“Mornings by the pool felt genuinely unhurried. The natural daylight against the terracotta walls created a calm warmth far removed from city noise.”",
        name: "Ayu & Bagas (Example)",
        role: "Stayed in Courtyard Pool Suite · Jakarta"
      },
      {
        quote: "“The Garden Family Villa gave our children plenty of room to play on the lawn. WhatsApp communication before arrival was prompt and thoughtful.”",
        name: "Santoso Family (Example)",
        role: "3-night stay · Surabaya"
      },
      {
        quote: "“Clean, restful, and carefully detailed with honest natural materials. An ideal choice if you value quiet privacy near Ubud.”",
        name: "Claire Bennett (Example)",
        role: "Stayed in Terracotta Living Pavilion · Singapore"
      }
    ],
    faqs: [
      {
        q: "How do I reserve a stay at Uma Lazuardi?",
        a: "Choose your preferred villa or package and send your travel dates through the form or WhatsApp button. Our team confirms availability directly."
      },
      {
        q: "What are check-in and check-out times?",
        a: "Check-in starts at 14:00 WITA and check-out is until 12:00 WITA. Early or late requests depend on unit turnaround."
      },
      {
        q: "Does every villa include a private pool?",
        a: "Yes. Every unit in the catalog comes with its own private pool and walled garden not shared with other guests."
      },
      {
        q: "Are breakfast and airport transfers available?",
        a: "Yes. Terrace breakfasts can be arranged, and airport transfers may be scheduled when confirming your arrival."
      },
      {
        q: "Are pets or large events allowed?",
        a: "To preserve tranquility for neighboring guests, pets are not permitted and gatherings follow each unit’s maximum capacity."
      }
    ]
  }
};

document.documentElement.classList.add("js-ready");

let lang = "id";
try {
  const saved = localStorage.getItem("uma_lang");
  if (saved === "en" || saved === "id") lang = saved;
} catch (e) {}

let activeUnitFilter = "all";
let activeGalleryFilter = "all";
let reviewIdx = 0;
let lbIdx = 0;
let lastFocus = null;

function lookup(obj, path) {
  return path.split(".").reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), obj);
}

function waUrl(text) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function applyUnitFilter(filter) {
  activeUnitFilter = filter;
  document.querySelectorAll("[data-unit-filter]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.unitFilter === filter);
  });
  document.querySelectorAll(".unit-piece").forEach((card) => {
    const show = filter === "all" || card.dataset.category === filter;
    card.classList.toggle("is-hidden", !show);
  });
}

function applyGalleryFilter(filter) {
  activeGalleryFilter = filter;
  document.querySelectorAll("[data-gal-filter]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.galFilter === filter);
  });
  document.querySelectorAll(".gal-tile").forEach((card) => {
    const show = filter === "all" || card.dataset.galCat === filter;
    card.classList.toggle("is-hidden", !show);
  });
}

function updateReviewSlide() {
  const track = document.getElementById("review-track");
  if (track) track.style.transform = `translateX(-${reviewIdx * 100}%)`;
  document.querySelectorAll(".rev-dot").forEach((d, i) => {
    d.classList.toggle("is-active", i === reviewIdx);
  });
}

function renderLists() {
  const d = I18N[lang];

  // Sync gallery captions & alts
  document.querySelectorAll("[data-lb-idx]").forEach((el) => {
    const i = Number(el.dataset.lbIdx);
    const item = d.galleryItems[i];
    if (!item) return;
    const img = el.querySelector("img");
    const t = el.querySelector("[data-g-title]");
    const c = el.querySelector("[data-g-cat]");
    if (img) img.alt = item.alt;
    if (t) t.textContent = item.title;
    if (c) c.textContent = item.cat;
  });

  // Sync reused photo alts
  const altMap = [
    ["hero-img", 0],
    ["about-img", 1],
    ["u1-img", 1],
    ["u2-img", 2],
    ["u3-img", 3],
    ["u4-img", 0],
    ["video-poster", 3],
    ["exp-img", 4]
  ];
  altMap.forEach(([id, idx]) => {
    const el = document.getElementById(id);
    if (el) el.alt = d.galleryItems[idx].alt;
  });

  // Unit select options
  const sel = document.getElementById("f-unit");
  if (sel) {
    const prev = sel.selectedIndex >= 0 ? sel.selectedIndex : 0;
    sel.innerHTML = "";
    [d.units.u1Name, d.units.u2Name, d.units.u3Name, d.units.u4Name].forEach((name) => {
      const o = document.createElement("option");
      o.value = name;
      o.textContent = name;
      sel.appendChild(o);
    });
    sel.selectedIndex = Math.min(prev, sel.options.length - 1);
  }

  // Review Slider
  const track = document.getElementById("review-track");
  const dots = document.getElementById("review-dots");
  if (track && dots) {
    track.innerHTML = "";
    dots.innerHTML = "";
    d.reviews.forEach((r, i) => {
      const s = document.createElement("div");
      s.className = "review-slide";
      const q = document.createElement("p");
      q.className = "review-quote";
      q.textContent = r.quote;
      const author = document.createElement("div");
      const strong = document.createElement("strong");
      strong.style.display = "block";
      strong.style.fontSize = "14.5px";
      strong.textContent = r.name;
      const span = document.createElement("span");
      span.className = "meta";
      span.textContent = r.role;
      author.appendChild(strong);
      author.appendChild(span);
      s.appendChild(q);
      s.appendChild(author);
      track.appendChild(s);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `rev-dot${i === reviewIdx ? " is-active" : ""}`;
      dot.setAttribute("aria-label", `${lang === "id" ? "Ulasan" : "Review"} ${i + 1}`);
      dot.addEventListener("click", () => { reviewIdx = i; updateReviewSlide(); });
      dots.appendChild(dot);
    });
    updateReviewSlide();
  }

  // FAQ Accordion
  const faqList = document.getElementById("faq-list");
  if (faqList) {
    faqList.innerHTML = "";
    d.faqs.forEach((item, i) => {
      const row = document.createElement("div");
      row.className = `faq-row${i === 0 ? " is-open" : ""}`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "faq-btn";
      btn.setAttribute("aria-expanded", i === 0 ? "true" : "false");
      const txt = document.createElement("span");
      txt.textContent = item.q;
      const plus = document.createElement("span");
      plus.setAttribute("aria-hidden", "true");
      plus.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';
      btn.appendChild(txt);
      btn.appendChild(plus);

      const body = document.createElement("div");
      body.className = "faq-body";
      body.textContent = item.a;

      btn.addEventListener("click", () => {
        const opened = row.classList.contains("is-open");
        faqList.querySelectorAll(".faq-row").forEach((el) => {
          el.classList.remove("is-open");
          el.querySelector(".faq-btn")?.setAttribute("aria-expanded", "false");
        });
        if (!opened) {
          row.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });

      row.appendChild(btn);
      row.appendChild(body);
      faqList.appendChild(row);
    });
  }

  if (document.getElementById("lightbox")?.classList.contains("is-open")) updateLightbox();
}

function setLanguage(next) {
  lang = next;
  try { localStorage.setItem("uma_lang", lang); } catch (e) {}
  document.documentElement.lang = lang;

  const d = I18N[lang];
  document.title = d.metaTitle;
  document.querySelector('meta[name="description"]')?.setAttribute("content", d.metaDesc);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = lookup(d, el.dataset.i18n);
    if (typeof v === "string") el.textContent = v;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const v = lookup(d, el.dataset.i18nPlaceholder);
    if (typeof v === "string") el.setAttribute("placeholder", v);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const v = lookup(d, el.dataset.i18nAria);
    if (typeof v === "string") el.setAttribute("aria-label", v);
  });

  document.querySelectorAll(".lang-btn").forEach((b) => {
    const active = b.dataset.lang === lang;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-pressed", active ? "true" : "false");
  });

  document.querySelectorAll("[data-wa-btn]").forEach((a) => {
    const item = a.dataset.waItem;
    const msg = item
      ? (lang === "id"
          ? `Halo Uma Lazuardi, saya ingin menanyakan ketersediaan "${item}".`
          : `Hello Uma Lazuardi, I would like to check availability for "${item}".`)
      : (lang === "id"
          ? "Halo Uma Lazuardi, saya ingin bertanya tentang ketersediaan villa."
          : "Hello Uma Lazuardi, I would like to inquire about villa availability.");
    a.href = waUrl(msg);
  });

  renderLists();
}

function updateLightbox() {
  const item = I18N[lang].galleryItems[lbIdx];
  const img = document.getElementById("lb-img");
  const title = document.getElementById("lb-title");
  const count = document.getElementById("lb-count");
  if (img) {
    img.src = GALLERY_SRCS[lbIdx];
    img.alt = item.alt;
  }
  if (title) title.textContent = `${item.title} · ${item.cat}`;
  if (count) count.textContent = `${lbIdx + 1} / ${GALLERY_SRCS.length}`;
}

function openLightbox(idx) {
  lbIdx = idx;
  lastFocus = document.activeElement;
  updateLightbox();
  document.getElementById("lightbox")?.classList.add("is-open");
  document.body.style.overflow = "hidden";
  document.getElementById("lb-close")?.focus();
}

function closeLightbox() {
  document.getElementById("lightbox")?.classList.remove("is-open");
  document.body.style.overflow = "";
  lastFocus?.focus?.();
}

document.addEventListener("DOMContentLoaded", () => {
  // Inject contact config
  const waText = document.getElementById("contact-wa");
  if (waText) {
    waText.textContent = SITE_CONFIG.phoneDisplay;
    waText.href = waUrl("Halo Uma Lazuardi, saya ingin bertanya tentang reservasi villa.");
  }
  const em = document.getElementById("contact-email");
  if (em) {
    em.textContent = SITE_CONFIG.email;
    em.href = `mailto:${SITE_CONFIG.email}`;
  }
  const mapOpen = document.getElementById("map-open");
  if (mapOpen) mapOpen.href = SITE_CONFIG.mapLinkUrl;

  Object.entries(SITE_CONFIG.social).forEach(([k, u]) => {
    const el = document.querySelector(`[data-social="${k}"]`);
    if (el) el.href = u;
  });

  // Language switchers (desktop rail + mobile topbar)
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.addEventListener("click", () => setLanguage(b.dataset.lang));
  });

  // Unit & Gallery filters
  document.querySelectorAll("[data-unit-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyUnitFilter(btn.dataset.unitFilter);
    });
  });

  document.querySelectorAll("[data-gal-filter]").forEach((btn) => {
    btn.addEventListener("click", () => applyGalleryFilter(btn.dataset.galFilter));
  });

  // Mobile Menu Drawer
  const menuBtn = document.getElementById("menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  const setDrawer = (open) => {
    drawer?.classList.toggle("is-open", open);
    menuBtn?.setAttribute("aria-expanded", open ? "true" : "false");
    drawer?.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
    if (open && drawer) drawer.scrollTop = 0;
  };
  menuBtn?.addEventListener("click", () => setDrawer(!drawer.classList.contains("is-open")));
  drawer?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setDrawer(false)));
  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024 && drawer?.classList.contains("is-open")) setDrawer(false);
  });

  // Video lazy facade (Max 1 embed)
  document.getElementById("video-play-btn")?.addEventListener("click", () => {
    const stage = document.getElementById("video-stage");
    if (!stage) return;
    const iframe = document.createElement("iframe");
    iframe.src = SITE_CONFIG.videoEmbedUrl;
    iframe.title = lang === "id" ? "Video Tur Uma Lazuardi" : "Uma Lazuardi Villa Tour";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.loading = "lazy";
    stage.innerHTML = "";
    stage.appendChild(iframe);
  });

  // Lightbox
  document.querySelectorAll("[data-lb-idx]").forEach((el) => {
    el.addEventListener("click", () => openLightbox(Number(el.dataset.lbIdx)));
  });
  document.getElementById("lb-close")?.addEventListener("click", closeLightbox);
  document.getElementById("lb-prev")?.addEventListener("click", () => {
    lbIdx = (lbIdx - 1 + GALLERY_SRCS.length) % GALLERY_SRCS.length;
    updateLightbox();
  });
  document.getElementById("lb-next")?.addEventListener("click", () => {
    lbIdx = (lbIdx + 1) % GALLERY_SRCS.length;
    updateLightbox();
  });
  document.getElementById("lightbox")?.addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    const open = document.getElementById("lightbox")?.classList.contains("is-open");
    if (e.key === "Escape") {
      if (open) closeLightbox();
      if (drawer?.classList.contains("is-open")) setDrawer(false);
    } else if (open && e.key === "ArrowLeft") {
      lbIdx = (lbIdx - 1 + GALLERY_SRCS.length) % GALLERY_SRCS.length;
      updateLightbox();
    } else if (open && e.key === "ArrowRight") {
      lbIdx = (lbIdx + 1) % GALLERY_SRCS.length;
      updateLightbox();
    }
  });

  // Review Slider
  document.getElementById("rev-prev")?.addEventListener("click", () => {
    const total = I18N[lang].reviews.length;
    reviewIdx = (reviewIdx - 1 + total) % total;
    updateReviewSlide();
  });
  document.getElementById("rev-next")?.addEventListener("click", () => {
    const total = I18N[lang].reviews.length;
    reviewIdx = (reviewIdx + 1) % total;
    updateReviewSlide();
  });
  let touchX = 0;
  document.getElementById("review-viewport")?.addEventListener("touchstart", (e) => {
    touchX = e.changedTouches[0].clientX;
  }, { passive: true });
  document.getElementById("review-viewport")?.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) {
      const total = I18N[lang].reviews.length;
      reviewIdx = dx < 0 ? (reviewIdx + 1) % total : (reviewIdx - 1 + total) % total;
      updateReviewSlide();
    }
  }, { passive: true });

  // Floating navbar scrolled state + Back to Top & active section highlight
  const siteNav = document.getElementById("site-nav");
  const topBtn = document.getElementById("fab-top");
  const onScroll = () => {
    const y = window.scrollY;
    siteNav?.classList.toggle("is-scrolled", y > 40);
    topBtn?.classList.toggle("is-visible", y > 400);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  topBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  if ("IntersectionObserver" in window) {
    const sections = document.querySelectorAll("main > section[id]");
    const links = document.querySelectorAll(".nav-links a");
    const navObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${en.target.id}`));
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach((s) => navObs.observe(s));

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const reveals = document.querySelectorAll(".reveal");
      reveals.forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight * 0.96) el.classList.add("is-hidden");
      });
      const revObs = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.remove("is-hidden");
            revObs.unobserve(en.target);
          }
        });
      }, { threshold: 0.08 });
      reveals.forEach((el) => revObs.observe(el));
    }
  }

  // WhatsApp Inquiry Form Validation
  document.getElementById("inquiry-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = I18N[lang].contact;
    const name = document.getElementById("f-name").value.trim();
    const phone = document.getElementById("f-phone").value.trim();
    const digits = phone.replace(/\D/g, "");
    const unit = document.getElementById("f-unit").value;
    const dates = document.getElementById("f-dates").value.trim();
    const msg = document.getElementById("f-msg").value.trim();
    const status = document.getElementById("form-msg");

    const setErr = (k, text) => {
      document.getElementById(`fld-${k}`)?.classList.toggle("has-error", Boolean(text));
      const el = document.getElementById(`err-${k}`);
      if (el) el.textContent = text || "";
    };

    let ok = true;
    if (name.length < 2) { setErr("name", d.errName); ok = false; } else setErr("name", "");
    if (digits.length < 8 || digits.length > 15) { setErr("phone", d.errPhone); ok = false; } else setErr("phone", "");
    if (msg.length < 8) { setErr("msg", d.errMsg); ok = false; } else setErr("msg", "");

    if (!ok) {
      status.classList.remove("is-visible");
      return;
    }

    const lines = lang === "id"
      ? [
          `Halo ${SITE_CONFIG.brandName}, saya ingin bertanya ketersediaan villa:`,
          `Nama: ${name}`,
          `WhatsApp: ${phone}`,
          `Unit: ${unit}`,
          dates ? `Rencana tanggal: ${dates}` : null,
          `Catatan: ${msg}`
        ]
      : [
          `Hello ${SITE_CONFIG.brandName}, I would like to inquire about a stay:`,
          `Name: ${name}`,
          `WhatsApp: ${phone}`,
          `Villa: ${unit}`,
          dates ? `Dates: ${dates}` : null,
          `Notes: ${msg}`
        ];

    status.textContent = d.okMsg;
    status.classList.add("is-visible");

    const a = document.createElement("a");
    a.href = waUrl(lines.filter(Boolean).join("\n"));
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.click();
  });

  setLanguage(lang);
});
