/* ========================================================================
   TIRTA SENJA — SPA & RELAKSASI BOTANI (Standalone Vanilla JavaScript)
   Tanpa framework, tanpa build step. Bisa dibuka langsung dari index.html.
   ======================================================================== */
(function () {
  "use strict";

  var WHATSAPP_NUMBER = "6281200000000"; // Ganti dengan nomor WhatsApp resmi (tanpa +)
  var state = {
    lang: "id",
    treatmentFilter: "all",
    selectedTreatmentId: "pijat-rempah-hangat",
    detailTab: "benefits",
    galleryFilter: "all",
    lightboxIndex: null,
    reviewIndex: 0,
    faqOpen: 0
  };

  /* Data Bilingual (ID default & EN) */
  var I18N = {
    id: {
      pageTitle: "Tirta Senja – Spa & Relaksasi Botani",
      "nav.home": "Beranda",
      "nav.about": "Tentang",
      "nav.treatments": "Perawatan",
      "nav.packages": "Paket",
      "nav.facilities": "Fasilitas",
      "nav.gallery": "Galeri",
      "nav.guide": "Panduan",
      "nav.contact": "Kontak",
      "nav.cta": "Reservasi",
      "nav.langLabel": "Bahasa",
      "brand.demoBanner": "Data demo: nama, tarif, ulasan, alamat, dan nomor WhatsApp adalah contoh.",
      "brand.hours": "Setiap hari · 10.00 – 21.00 WIB (contoh)",
      "brand.address": "Jl. Kemang Utara No. 18, Jakarta Selatan (Alamat Contoh)",
      "hero.kicker": "Spa & Relaksasi Botani · Jakarta Selatan (Demo)",
      "hero.title": "Ruang Tenang untuk Pulang ke Tubuh Sendiri",
      "hero.subtitle": "Menghadirkan pijat rempah hangat, lulur garam mineral, sauna kayu, dan facial botani dalam ruangan privat beraroma tenang tanpa terburu-buru.",
      "hero.ctaPrimary": "Reservasi Sesi",
      "hero.ctaSecondary": "Lihat Menu Perawatan",
      "hero.imgAlt": "Kolam rendam tenang dengan cahaya skylight alami dan dinding batu lembut di Tirta Senja",
      "hero.s1v": "6 Ruang",
      "hero.s1l": "Ruang Perawatan Privat",
      "hero.s2v": "60–180 mnt",
      "hero.s2l": "Durasi Ritual",
      "hero.s3v": "Botani Alami",
      "hero.s3l": "Minyak & Lulur",
      "hero.s4l": "Penilaian Contoh",
      "about.eyebrow": "Filosofi Tirta Senja",
      "about.heading": "Menghadirkan Ketenangan Melalui Sentuhan, Uap Hangat, dan Aroma Alami",
      "about.intro": "Tirta Senja hadir sebagai jeda lembut di tengah ritme kota. Terinspirasi dari tradisi mandi rempah Nusantara yang dipadukan tata ruang bersih masa kini, setiap kunjungan dimulai tanpa antre dan diakhiri dengan secangkir teh herbal hangat.",
      "about.visionLabel": "Visi",
      "about.visionText": "Menjadi rumah spa pilihan yang menenangkan indera sekaligus merawat kebugaran tubuh secara konsisten dan aman.",
      "about.missionLabel": "Misi",
      "about.pillarsTitle": "Nilai yang Kami Jaga",
      "therapists.eyebrow": "Terapis & Keahlian (Contoh)",
      "therapists.title": "Sentuhan Hangat dari Tim Terlatih",
      "therapists.note": "Nama, masa praktik, dan pelatihan berikut adalah data contoh demo.",
      "treatments.eyebrow": "Menu Perawatan",
      "treatments.title": "Rangkaian Sentuhan untuk Memulihkan Energi",
      "detail.label": "Rincian Perawatan",
      "detail.tabBenefits": "Manfaat",
      "detail.tabSteps": "Tahapan",
      "detail.tabNotes": "Area & Catatan",
      "detail.included": "Termasuk kimono, sandal, handuk hangat & teh herbal.",
      "detail.bookBtn": "Reservasi Sesi Ini",
      "packages.eyebrow": "Paket & Tarif",
      "packages.title": "Waktu Istirahat yang Lebih Menyeluruh",
      "packages.subtitle": "Seluruh tarif di bawah adalah harga contoh demo dan dapat disesuaikan dengan layanan tambahan.",
      "addons.title": "Tambahan Layanan",
      "addons.subtitle": "Dapat digabungkan dengan sesi utama pilihan Anda (tarif contoh).",
      "addons.colService": "Layanan",
      "addons.colDuration": "Durasi",
      "addons.colRate": "Tarif",
      "facilities.eyebrow": "Fasilitas Sanctuary",
      "facilities.title": "Dirancang untuk Menjaga Ketenangan",
      "ritual.eyebrow": "Pengalaman & Alur Ritual",
      "ritual.title": "Lima Langkah Tanpa Terburu-buru",
      "gallery.eyebrow": "Galeri Ruang",
      "gallery.title": "Suasana, Cahaya, dan Tekstur Alami",
      "gallery.photoNote": "6 foto WebP ringan (total 182 KB, ±95,9% lebih hemat dari 4,4 MB).",
      "reviews.eyebrow": "Ulasan Tamu (Contoh)",
      "policies.title": "Panduan & Kebijakan Layanan",
      "faq.eyebrow": "Lokasi & FAQ",
      "faq.title": "Akses Mudah & Informasi Penting",
      "faq.openMaps": "Buka Google Maps",
      "ctaBand.title": "Berikan Waktu Tenang untuk Diri Anda Hari Ini",
      "ctaBand.text": "Reservasi mudah langsung melalui WhatsApp admin tanpa perlu membuat akun.",
      "ctaBand.btn": "Reservasi via WhatsApp",
      "contact.eyebrow": "Kontak & Reservasi",
      "contact.title": "Hubungi Meja Reservasi Kami",
      "contact.desc": "Formulir divalidasi di browser lalu membuka pesan WhatsApp terformat. Data kontak di bawah adalah contoh demo.",
      "form.name": "Nama Lengkap *",
      "form.namePh": "Contoh: Rina Sari",
      "form.phone": "Nomor WhatsApp *",
      "form.service": "Pilihan Perawatan / Paket",
      "form.date": "Tanggal Kunjungan *",
      "form.pref": "Preferensi Terapis",
      "form.prefAny": "Bebas (menyesuaikan jadwal)",
      "form.prefFemale": "Terapis wanita",
      "form.prefMale": "Terapis pria",
      "form.notes": "Catatan Tambahan (opsional)",
      "form.notesPh": "Jam yang diinginkan, alergi minyak, atau keluhan otot tertentu...",
      "form.submit": "Kirim Jadwal via WhatsApp"
    },
    en: {
      pageTitle: "Tirta Senja – Botanical Day Spa & Sanctuary",
      "nav.home": "Home",
      "nav.about": "About",
      "nav.treatments": "Treatments",
      "nav.packages": "Packages",
      "nav.facilities": "Sanctuary",
      "nav.gallery": "Gallery",
      "nav.guide": "Guide",
      "nav.contact": "Contact",
      "nav.cta": "Book Now",
      "nav.langLabel": "Language",
      "brand.demoBanner": "Demo notice: brand, rates, reviews, address, and WhatsApp number are samples.",
      "brand.hours": "Daily · 10:00 AM – 9:00 PM WIB (sample)",
      "brand.address": "18 Kemang Utara St., South Jakarta (Sample Address)",
      "hero.kicker": "Botanical Day Spa & Sanctuary · South Jakarta (Demo)",
      "hero.title": "A Quiet Place to Return to Yourself",
      "hero.subtitle": "Experience warm herbal massage, mineral body polish, cedar sauna, and botanical facials inside hushed private suites at an unhurried pace.",
      "hero.ctaPrimary": "Book a Session",
      "hero.ctaSecondary": "Explore Treatments",
      "hero.imgAlt": "Tranquil skylit soaking pool framed by calm stone walls at Tirta Senja",
      "hero.s1v": "6 Suites",
      "hero.s1l": "Private Suites",
      "hero.s2v": "60–180 min",
      "hero.s2l": "Ritual Duration",
      "hero.s3v": "Botanicals",
      "hero.s3l": "Oils & Scrubs",
      "hero.s4l": "Sample Rating",
      "about.eyebrow": "Our Philosophy",
      "about.heading": "Restoring Ease Through Touch, Warmth, and Gentle Botanicals",
      "about.intro": "Tirta Senja offers a gentle pause from fast city days. Inspired by Indonesian herbal bathing traditions paired with serene modern interiors, every visit unfolds calmly from welcome towel to warm herbal tea.",
      "about.visionLabel": "Vision",
      "about.visionText": "To be a trusted sanctuary that calms the senses while caring for physical comfort with consistency and warmth.",
      "about.missionLabel": "Mission",
      "about.pillarsTitle": "What Sets Us Apart",
      "therapists.eyebrow": "Our Therapists (Sample)",
      "therapists.title": "Warm Hands, Thoughtful Care",
      "therapists.note": "Names, tenure, and training listed below are demo samples.",
      "treatments.eyebrow": "Treatment Menu",
      "treatments.title": "Botanical Therapies for Deep Calm",
      "detail.label": "Treatment Detail",
      "detail.tabBenefits": "Benefits",
      "detail.tabSteps": "Ritual Steps",
      "detail.tabNotes": "Areas & Notes",
      "detail.included": "Includes robe, slippers, warm towels & herbal tea.",
      "detail.bookBtn": "Book This Ritual",
      "packages.eyebrow": "Packages & Rates",
      "packages.title": "Unhurried Ritual Packages",
      "packages.subtitle": "All prices shown below are demo samples prior to optional add-ons.",
      "addons.title": "Optional Add-ons",
      "addons.subtitle": "Pair gently with any main treatment (sample rates).",
      "addons.colService": "Add-on",
      "addons.colDuration": "Duration",
      "addons.colRate": "Rate",
      "facilities.eyebrow": "Sanctuary Spaces",
      "facilities.title": "Quiet Comfort in Every Corner",
      "ritual.eyebrow": "Your Visit Journey",
      "ritual.title": "Five Unhurried Moments",
      "gallery.eyebrow": "Sanctuary Gallery",
      "gallery.title": "Light, Stone & Botanical Calm",
      "gallery.photoNote": "6 lightweight WebP photos (182 KB total, ~95.9% lighter than 4.4 MB).",
      "reviews.eyebrow": "Guest Words (Sample)",
      "policies.title": "Etiquette & Care Policies",
      "faq.eyebrow": "Location & FAQ",
      "faq.title": "Finding Us & Common Questions",
      "faq.openMaps": "Open Google Maps",
      "ctaBand.title": "Give Yourself a Quiet Pause Today",
      "ctaBand.text": "Book effortlessly via WhatsApp with our front desk — no account needed.",
      "ctaBand.btn": "Book via WhatsApp",
      "contact.eyebrow": "Contact & Booking",
      "contact.title": "Connect With Our Sanctuary",
      "contact.desc": "Form input validates locally and opens a formatted WhatsApp message. Details below are demo placeholders.",
      "form.name": "Full Name *",
      "form.namePh": "e.g. Rina Sari",
      "form.phone": "WhatsApp Number *",
      "form.service": "Treatment / Package",
      "form.date": "Preferred Date *",
      "form.pref": "Therapist Preference",
      "form.prefAny": "Any available therapist",
      "form.prefFemale": "Female therapist",
      "form.prefMale": "Male therapist",
      "form.notes": "Notes (optional)",
      "form.notesPh": "Preferred time, oil allergies, or specific focus areas...",
      "form.submit": "Send Request via WhatsApp"
    }
  };

  var MISSIONS = {
    id: [
      "Menanyakan tingkat tekanan dan pilihan aroma favorit sebelum sesi dimulai.",
      "Menjaga privasi serta jeda 20 menit untuk pembersihan ruang antar tamu.",
      "Memakai bahan nabati lembut dan linen bersih satu kali pakai tiap sesi."
    ],
    en: [
      "Tailor massage pressure and aroma blends before every treatment starts.",
      "Protect quiet privacy with a 20-minute suite reset between guests.",
      "Use gentle botanical blends and freshly laundered linens for each visit."
    ]
  };

  var PILLARS = [
    { t: { id: "Suasana Tenang", en: "Unhurried Calm" }, d: { id: "Setiap ruang diatur satu tamu per jadwal tanpa suasana bising atau terburu-buru.", en: "Dedicated appointments ensure quiet suites without rushed transitions." } },
    { t: { id: "Tekanan Personal", en: "Gentle to Firm" }, d: { id: "Sentuhan dapat disesuaikan dari lembut menenangkan hingga lebih dalam di bahu & punggung.", en: "Every massage adjusts smoothly from soft relaxation to deeper release." } },
    { t: { id: "Kebersihan Terjaga", en: "Fresh Linen Care" }, d: { id: "Handuk, sprei, kimono, dan sandal diganti penuh setiap pergantian pengunjung.", en: "Towels, robes, linens, and slippers are refreshed for every guest." } },
    { t: { id: "Teh Herbal Penutup", en: "Herbal Tea Pause" }, d: { id: "Nikmati seduhan jahe-serai atau teh pandan hangat di lounge setelah perawatan selesai.", en: "Conclude gently with warm ginger-lemongrass or mint tea in the lounge." } }
  ];

  var THERAPISTS = [
    { init: "LD", name: "Larasati Dewi (Contoh)", role: { id: "Terapis Utama", en: "Lead Therapist" }, spec: { id: "Pijat Rempah & Relaksasi Bahu", en: "Herbal Bodywork & Shoulder Relief" }, exp: { id: "8 tahun praktik (contoh) · Pelatihan pijat tradisional Nusantara & aromaterapi aman", en: "8 yrs practice (sample) · Traditional Indonesian massage & safe essential oil training" } },
    { init: "RS", name: "Rendra Saputra (Contoh)", role: { id: "Spesialis Terapi Hangat", en: "Thermal & Stone Specialist" }, spec: { id: "Batu Basalt & Pemulihan Punggung", en: "Warm Basalt & Back Comfort" }, exp: { id: "6 tahun praktik (contoh) · Sertifikasi contoh terapi batu hangat & perawatan otot", en: "6 yrs practice (sample) · Sample certification in heated stone & muscle care" } },
    { init: "CA", name: "Citra Anjani (Contoh)", role: { id: "Terapis Facial Botani", en: "Botanical Facialist" }, spec: { id: "Facial Lembut & Kulit Sensitif", en: "Gentle Facial & Sensitive Skin" }, exp: { id: "5 tahun praktik (contoh) · Pelatihan perawatan wajah non-invasif & pijat limfatik", en: "5 yrs practice (sample) · Non-invasive facial care & lymphatic massage training" } }
  ];

  var TREATMENT_FILTERS = [
    { id: "all", label: { id: "Semua", en: "All" } },
    { id: "massage", label: { id: "Pijat", en: "Massage" } },
    { id: "body", label: { id: "Lulur & Tubuh", en: "Body Ritual" } },
    { id: "hydro", label: { id: "Sauna & Uap", en: "Thermal & Tea" } },
    { id: "facial", label: { id: "Facial", en: "Facial" } }
  ];

  var TREATMENTS = [
    {
      id: "pijat-rempah-hangat", code: "TS-01", cat: "massage", dur: 90, price: "Rp380.000",
      img: "assets/images/tirta-massage-suite.webp",
      alt: { id: "Ruang pijat privat bernuansa tenang di Tirta Senja", en: "Calm private massage room at Tirta Senja" },
      name: { id: "Pijat Rempah Hangat", en: "Warm Herbal Massage" },
      sum: { id: "Pijat tradisional berirama lembut hingga sedang dengan minyak serai dan kayu putih hangat untuk melegakan leher, bahu, dan punggung lelah.", en: "Flowing traditional strokes with warm lemongrass and eucalyptus oil to ease tired necks, shoulders, and lower backs." },
      benefits: { id: ["Melonggarkan otot bahu & punggung yang kaku", "Membantu tubuh lebih rileks sebelum tidur malam", "Aroma herbal lembut menenangkan pikiran"], en: ["Softens tight shoulder and back muscles", "Encourages deeper, restful sleep", "Calming herbal scent eases mental fatigue"] },
      steps: { id: ["Rendam kaki air garam hangat", "Kompres handuk uap di area punggung", "Pijat seluruh tubuh dengan minyak hangat", "Peregangan ringan & sajian teh herbal"], en: ["Warm sea-salt foot bath", "Steamed towel compress along the back", "Full-body warm herbal oil massage", "Gentle stretch & herbal tea"] },
      areas: { id: "Leher, Bahu, Punggung, Lengan, Kaki", en: "Neck, Shoulders, Back, Arms, Legs" },
      notes: { id: "Tarif contoh demo. Harap beri tahu terapis bila memiliki cedera atau sedang hamil.", en: "Sample demo rate. Please share any injuries or pregnancy prior to treatment." }
    },
    {
      id: "lulur-garam-citrus", code: "TS-02", cat: "body", dur: 90, price: "Rp410.000",
      img: "assets/images/tirta-body-scrub.webp",
      alt: { id: "Wadah keramik berisi lulur garam mineral dan minyak botani", en: "Ceramic bowls holding mineral sea-salt scrub and botanical oil" },
      name: { id: "Lulur Garam Jeruk Purut", en: "Citrus Sea-Salt Body Polish" },
      sum: { id: "Eksfoliasi halus menggunakan garam mineral laut, kulit jeruk purut, dan minyak nabati yang dilanjutkan olesan lotion hangat untuk kulit terasa lembut.", en: "Silky exfoliation blending mineral sea salt, kaffir lime zest, and botanical oils followed by a soothing warm lotion finish." },
      benefits: { id: ["Mengangkat sel kulit mati secara lembut", "Menjaga kelembapan alami permukaan kulit", "Memberi kesegaran aroma citrus yang ringan"], en: ["Gently polishes dull skin texture", "Locks in clean botanical moisture", "Leaves a fresh, subtle citrus aroma"] },
      steps: { id: ["Pijat relaksasi singkat 30 menit", "Aplikasi lulur garam & jeruk purut", "Bilas air hangat di rain shower privat", "Olesan pelembap botani seluruh tubuh"], en: ["30-minute calming massage", "Mineral salt & citrus polish", "Warm rinse inside private rain shower", "Full-body botanical moisturizer"] },
      areas: { id: "Seluruh Tubuh (kecuali wajah)", en: "Full Body (excluding face)" },
      notes: { id: "Tarif contoh demo. Kurang disarankan segera setelah bercukur atau kulit teriritasi.", en: "Sample demo rate. Best avoided immediately after shaving or sunburn." }
    },
    {
      id: "sauna-bilas-uap", code: "TS-03", cat: "hydro", dur: 60, price: "Rp290.000",
      img: "assets/images/tirta-hydro-sauna.webp",
      alt: { id: "Ruang sauna kayu terang berdinding kaca kabut dan shower air hangat", en: "Warm cedar timber sauna beside a stone rain shower" },
      name: { id: "Sauna Kayu & Bilas Hangat", en: "Cedar Sauna & Steam Rinse" },
      sum: { id: "Sesi pemanasan tenang di ruang sauna kayu cedar diikuti bilas rain shower hangat-sejuk untuk melepas penat sehabis aktivitas seharian.", en: "Quiet heat session inside our timber sauna paired with a gentle warm-to-cool rain shower rinse to shed daily fatigue." },
      benefits: { id: ["Membantu membuka pori dan menyegarkan napas", "Membuat otot terasa lebih ringan sebelum pijat", "Transisi nyaman untuk menenangkan pikiran"], en: ["Opens pores and refreshes breathing", "Softens muscles before bodywork", "Provides a gentle mental reset"] },
      steps: { id: ["Air mineral & persiapan handuk bersih", "Sesi sauna 12–15 menit bertahap", "Bilas lembut di rain shower", "Istirahat sejenak dengan teh hangat"], en: ["Mineral hydration & fresh towels", "Guided 12–15 min sauna cycle", "Gentle rain shower rinse", "Calm pause with warm tea"] },
      areas: { id: "Seluruh Tubuh & Pernapasan", en: "Full Body & Breathwork" },
      notes: { id: "Tarif contoh demo. Konsultasikan ke dokter bagi pemilik riwayat tekanan darah tinggi.", en: "Sample demo rate. Guests with cardiovascular conditions should consult a physician first." }
    },
    {
      id: "facial-botani-tenang", code: "TS-04", cat: "facial", dur: 75, price: "Rp360.000",
      img: "assets/images/tirta-facial-care.webp",
      alt: { id: "Ruang facial tenang dengan dinding lengkung putih dan serum kaca", en: "Calm botanical facial studio with curved white wall" },
      name: { id: "Facial Botani Tenang", en: "Soothing Botanical Facial" },
      sum: { id: "Perawatan wajah lembut tanpa ekstraksi kasar yang menitikberatkan hidrasi kulit, masker penenang, dan pijat wajah ringan.", en: "Gentle, non-harsh facial therapy focused on restoring hydration, calming redness, and soothing lymphatic facial massage." },
      benefits: { id: ["Kulit wajah terasa lebih lembap dan kenyal", "Membantu mengendurkan ketegangan rahang & pelipis", "Bonus pijat bahu atas dan kulit kepala"], en: ["Restores comfortable skin hydration", "Relaxes jaw and temple tension", "Includes upper shoulder and scalp finish"] },
      steps: { id: ["Pembersihan ganda & uap lembut", "Pijat drainase wajah berirama pelan", "Masker dingin bahan botani", "Serum hidrasi & pijat kepala ringan"], en: ["Double cleanse & soft steam", "Slow lymphatic facial massage", "Cooling botanical mask", "Hydration serum & scalp touch"] },
      areas: { id: "Wajah, Leher, Bahu Atas, Kepala", en: "Face, Neck, Upper Shoulders, Scalp" },
      notes: { id: "Tarif contoh demo. Aman untuk kulit sensitif; infokan bila ada alergi bahan tertentu.", en: "Sample demo rate. Gentle for sensitive skin; please share any known allergies." }
    },
    {
      id: "terapi-batu-basalt", code: "TS-05", cat: "massage", dur: 90, price: "Rp440.000",
      img: "assets/images/tirta-body-scrub.webp",
      alt: { id: "Batu sungai basalt halus untuk terapi hangat", en: "Smooth warm river basalt stones on stone tray" },
      name: { id: "Terapi Batu Basalt Hangat", en: "Warm Basalt Stone Massage" },
      sum: { id: "Perpaduan pijat lembut berirama lambat dengan kehangatan alami batu basalt sungai untuk menenangkan punggung dan pinggang yang lelah.", en: "Slow, calming strokes combined with comforting heat from smooth river basalt stones to soothe tired backs." },
      benefits: { id: ["Rasa hangat stabil menenangkan sistem saraf", "Cocok saat tubuh kedinginan atau kurang istirahat", "Mengendurkan punggung tanpa tekanan berlebihan"], en: ["Steady warmth deeply calms nervous tension", "Comforting after long flights or fatigue", "Releases back tightness gently"] },
      steps: { id: ["Olesan minyak hangat beraroma lembut", "Penempatan batu hangat di sepanjang punggung", "Sapuan pijat batu ke otot-otot utama", "Handuk hangat penutup & teh herbal"], en: ["Gentle warm aromatic oil application", "Warm stone placement along the spine", "Gliding stone strokes across tired muscles", "Warm wrap & herbal tea"] },
      areas: { id: "Punggung, Pinggang, Bahu, Telapak Kaki", en: "Back, Lower Spine, Shoulders, Soles" },
      notes: { id: "Tarif contoh demo. Suhu batu selalu diperiksa dahulu sebelum menyentuh kulit.", en: "Sample demo rate. Stone warmth is carefully checked before skin contact." }
    },
    {
      id: "ritual-senja-teh", code: "TS-06", cat: "hydro", dur: 120, price: "Rp540.000",
      img: "assets/images/tirta-tea-lounge.webp",
      alt: { id: "Lounge teh herbal tenang dengan kursi lengkung lembut", en: "Quiet herbal tea lounge with curved chairs" },
      name: { id: "Ritual Senja & Teh Herbal", en: "Dusk Unwind & Tea Hour" },
      sum: { id: "Rangkaian sore hari yang memadukan sauna singkat, pijat relaksasi 60 menit, dan waktu istirahat panjang di lounge teh herbal kami.", en: "An early-evening sequence blending a gentle sauna warm-up, 60-minute calming massage, and unhurried tea lounge time." },
      benefits: { id: ["Membantu melepas beban kerja sebelum malam", "Menurunkan tempo napas dan pikiran", "Sudah termasuk sajian teh & camilan ringan"], en: ["Transitions gently from workday rush to dusk calm", "Slows breath and quiets the mind", "Includes herbal tea and light warm bites"] },
      steps: { id: ["Sauna & bilas hangat (30 mnt)", "Pijat relaksasi aromaterapi (60 mnt)", "Istirahat tenang di lounge teh (30 mnt)"], en: ["Sauna & warm rinse (30 min)", "Calming aromatherapy massage (60 min)", "Quiet tea lounge stay (30 min)"] },
      areas: { id: "Seluruh Tubuh & Pikiran", en: "Full Body & Mind" },
      notes: { id: "Tarif contoh demo. Tersedia untuk kedatangan pukul 16.00 – 19.00 WIB.", en: "Sample demo rate. Available for arrival slots from 4:00 PM to 7:00 PM." }
    }
  ];

  var PACKAGES = [
    {
      tag: { id: "Paling Diminati", en: "Guest Favorite" }, name: { id: "Jeda Pribadi", en: "Solo Sanctuary" }, dur: { id: "120 menit", en: "120 minutes" }, price: "Rp520.000", featured: true,
      list: { id: ["Akses Sauna Kayu & Rain Shower (30 mnt)", "Pijat Rempah Hangat (60 mnt)", "Pijat Kepala & Telapak Kaki (30 mnt)", "Teh herbal & camilan hangat di lounge"], en: ["Cedar Sauna & Rain Shower access (30 min)", "Warm Herbal Massage (60 min)", "Head, Neck & Foot release (30 min)", "Herbal tea & warm light bite in lounge"] },
      terms: { id: "Harga contoh per 1 tamu. Termasuk kimono, sandal & perlengkapan mandi.", en: "Sample rate per guest. Robe, slippers & bath amenities included." }
    },
    {
      tag: { id: "Paket Pasangan", en: "For Two" }, name: { id: "Harmoni Berdua", en: "Couple Retreat" }, dur: { id: "150 menit", en: "150 minutes" }, price: "Rp1.180.000", featured: false,
      list: { id: ["Ruang Couple Suite privat untuk berdua", "Pijat relaksasi bersamaan (90 mnt)", "Lulur Garam Jeruk Purut & bilas hangat (40 mnt)", "Dua set teh herbal & buah segar (20 mnt)"], en: ["Private twin-table Couple Suite", "Synchronized calming massage (90 min)", "Citrus Sea-Salt Scrub & rinse (40 min)", "Dual herbal tea service & fruit plate (20 min)"] },
      terms: { id: "Harga contoh untuk 2 tamu. Disarankan reservasi minimal H-2.", en: "Sample rate for 2 guests. Booking 2 days ahead recommended." }
    },
    {
      tag: { id: "Ritual Lengkap", en: "Full Ritual" }, name: { id: "Tirta Senja Lengkap", en: "Complete Serenity" }, dur: { id: "180 menit", en: "180 minutes" }, price: "Rp790.000", featured: false,
      list: { id: ["Sauna kayu & bilas hangat (30 mnt)", "Terapi Batu Basalt Hangat (60 mnt)", "Lulur garam mineral seluruh tubuh (30 mnt)", "Facial Botani Tenang & tea lounge (60 mnt)"], en: ["Cedar sauna & warm rinse (30 min)", "Warm Basalt Stone Massage (60 min)", "Full-body mineral salt scrub (30 min)", "Soothing Botanical Facial & tea lounge (60 min)"] },
      terms: { id: "Harga contoh per 1 tamu. Berlaku setiap hari sesuai slot tersedia.", en: "Sample rate per guest. Available daily subject to open slots." }
    }
  ];

  var ADDONS = [
    { name: { id: "Tambahan Waktu Pijat", en: "Extra Massage Time" }, dur: { id: "+30 mnt", en: "+30 min" }, price: "Rp145.000" },
    { name: { id: "Pijat Kepala & Minyak Rambut", en: "Scalp & Warm Hair Oil" }, dur: { id: "+20 mnt", en: "+20 min" }, price: "Rp95.000" },
    { name: { id: "Kompres Rempah Hangat", en: "Warm Herbal Compress" }, dur: { id: "+20 mnt", en: "+20 min" }, price: "Rp110.000" },
    { name: { id: "Masker Mata Dingin", en: "Cooling Eye Mask" }, dur: { id: "+15 mnt", en: "+15 min" }, price: "Rp65.000" },
    { name: { id: "Sesi Sauna Tambahan", en: "Private Sauna Session" }, dur: { id: "45 mnt", en: "45 min" }, price: "Rp150.000" }
  ];

  var PROMOS = [
    { label: { id: "Promo Contoh", en: "Sample Offer" }, title: { id: "Tenang Pagi (-15%)", en: "Morning Calm (-15%)" }, desc: { id: "Potongan 15% untuk kunjungan Senin–Kamis pukul 10.00–13.00 WIB (treatment satuan ≥ 90 menit).", en: "15% off Monday–Thursday arrivals between 10:00 AM and 1:00 PM (single sessions ≥ 90 min)." }, valid: { id: "Periode contoh · berlaku hingga akhir bulan", en: "Sample period · valid through month end" } },
    { label: { id: "Kartu Hadiah", en: "Gift Voucher" }, title: { id: "Voucher Tirta Senja", en: "Tirta Senja Gift Card" }, desc: { id: "Pilihan nominal contoh Rp350.000, Rp600.000, atau Rp1.000.000 dalam kartu cetak elegan atau e-voucher WhatsApp.", en: "Available in sample values of IDR 350k, 600k, or 1M as a printed card or WhatsApp e-voucher." }, valid: { id: "Berlaku 6 bulan · dapat dihadiahkan", en: "Valid for 6 months · transferable" } }
  ];

  var FACILITIES = [
    { img: "assets/images/hero-tirta-sanctuary.webp", name: { id: "Kolam Rendam & Teras Cahaya", en: "Skylit Soaking Courtyard" }, desc: { id: "Air hangat tenang dengan dinding batu lembut dan cahaya langit alami untuk mengendurkan lelah kaki.", en: "Warm soaking basin surrounded by soft stone walls and natural overhead light." } },
    { img: "assets/images/tirta-massage-suite.webp", name: { id: "Kamar Perawatan Privat", en: "Private Treatment Suites" }, desc: { id: "Enam kamar tenang (4 solo & 2 couple) dilengkapi loker pribadi, pengatur suhu lembut, dan linen bersih.", en: "Six hushed suites (4 solo & 2 couple) with lockers, soft lighting, and fresh linens." } },
    { img: "assets/images/tirta-hydro-sauna.webp", name: { id: "Sauna Kayu & Rain Shower", en: "Cedar Sauna & Rain Shower" }, desc: { id: "Area bilas air hangat dengan sabun herbal ringan, sampo botani, handuk hangat, dan pengering rambut.", en: "Warm rain shower stocked with gentle herbal wash, clean towels, and amenities." } },
    { img: "assets/images/tirta-tea-lounge.webp", name: { id: "Lounge Teh Herbal", en: "Quiet Tea Lounge" }, desc: { id: "Sudut santai tanpa bising ponsel setelah perawatan, menyajikan seduhan jahe-serai dan camilan ringan.", en: "Phone-free resting corner offering warm lemongrass-ginger tea after every session." } }
  ];

  var RITUAL_STEPS = [
    { num: "01", title: { id: "Kedatangan", en: "Arrival" }, desc: { id: "Hadir 15 menit lebih awal, berganti kimono & sandal lembut, lalu terima handuk hangat.", en: "Arrive 15 minutes early, slip into soft robes, and receive a warm welcome towel." } },
    { num: "02", title: { id: "Konsultasi", en: "Consultation" }, desc: { id: "Pilih aroma minyak botanical, tingkat tekanan pijat, serta area tubuh yang ingin difokuskan.", en: "Select your botanical oil, preferred pressure, and areas needing extra care." } },
    { num: "03", title: { id: "Persiapan", en: "Preparation" }, desc: { id: "Rendam kaki garam hangat atau bilas ringan agar otot mulai rileks sebelum sesi utama.", en: "A warm sea-salt foot soak or gentle shower helps muscles soften." } },
    { num: "04", title: { id: "Perawatan", en: "Treatment" }, desc: { id: "Nikmati waktu hening di kamar redup tanpa dering ponsel maupun gangguan suara luar.", en: "Rest peacefully in a dimly lit suite shielded from noise and notifications." } },
    { num: "05", title: { id: "Teh & Aftercare", en: "Tea & Aftercare" }, desc: { id: "Tutup kunjungan perlahan di lounge dengan teh herbal hangat dan saran hidrasi sederhana.", en: "Unwind slowly in the lounge with warm tea and simple hydration advice." } }
  ];

  var GALLERY_FILTERS = [
    { id: "all", label: { id: "Semua", en: "All" } },
    { id: "interior", label: { id: "Interior", en: "Interior" } },
    { id: "suite", label: { id: "Ruang Privat", en: "Suites" } },
    { id: "ritual", label: { id: "Bahan Ritual", en: "Rituals" } },
    { id: "lounge", label: { id: "Lounge", en: "Lounge" } }
  ];

  var GALLERY = [
    { cat: "interior", src: "assets/images/hero-tirta-sanctuary.webp", title: { id: "Kolam Rendam & Cahaya Alami", en: "Skylit Soaking Courtyard" }, cap: { id: "Ruang air tenang yang menyambut setiap langkah masuk.", en: "Calm water sanctuary bathed in soft overhead daylight." } },
    { cat: "suite", src: "assets/images/tirta-massage-suite.webp", title: { id: "Kamar Pijat Privat", en: "Private Massage Suite" }, cap: { id: "Linen putih segar, lampu lembut, dan suasana hening.", en: "Fresh white linens, indirect warmth, and quiet privacy." } },
    { cat: "interior", src: "assets/images/tirta-hydro-sauna.webp", title: { id: "Sauna Kayu & Rain Shower", en: "Cedar Sauna & Shower" }, cap: { id: "Perpaduan uap kayu cedar hangat dan bilas air lembut.", en: "Warm timber steam paired with soothing rain shower." } },
    { cat: "ritual", src: "assets/images/tirta-body-scrub.webp", title: { id: "Lulur Garam & Batu Basalt", en: "Salt Scrub & Basalt Kit" }, cap: { id: "Racikan garam laut mineral, minyak nabati, dan batu hangat.", en: "Mineral sea salt, botanical oil, and smooth river basalt." } },
    { cat: "suite", src: "assets/images/tirta-facial-care.webp", title: { id: "Ruang Facial Botani", en: "Botanical Facial Studio" }, cap: { id: "Sudut lengkung putih bercahaya pagi untuk perawatan wajah lembut.", en: "Curved morning-lit alcove crafted for gentle facial care." } },
    { cat: "lounge", src: "assets/images/tirta-tea-lounge.webp", title: { id: "Lounge Teh Herbal", en: "Herbal Tea Lounge" }, cap: { id: "Tempat berlama-lama dengan seduhan jahe-serai hangat.", en: "A calm resting room with freshly steeped herbal tea." } }
  ];

  var VIDEOS = [
    { title: { id: "Cuplikan Suasana & Kolam Rendam", en: "Sanctuary & Courtyard Preview" }, desc: { id: "Slot video embed opsional (YouTube/Vimeo). Isi dengan tautan video resmi spa Anda bila tersedia.", en: "Optional external video slot (YouTube/Vimeo). Connect your official clip when ready." } },
    { title: { id: "Cerita Perawatan & Aroma Botani", en: "Botanical Ritual Preview" }, desc: { id: "Slot video embed kedua (maks. 2 video sesuai paket) tanpa link rusak.", en: "Second optional video slot (max 2 videos per package) with zero dead links." } }
  ];

  var REVIEWS = [
    { name: "Niken Maharani (Contoh)", meta: { id: "Desainer Interior · Kunjungan Sore · Pijat Rempah Hangat", en: "Interior Designer · Evening Visit · Warm Herbal Massage" }, quote: { id: "“Begitu masuk langsung terasa tenang. Aroma minyak rempahnya lembut dan tidak menyengat, pulang-pulang bahu terasa jauh lebih ringan.”", en: "“Calm from the very first step inside. The warm herbal oil was subtle and soothing, leaving my shoulders noticeably lighter.”" } },
    { name: "Bagas Kurniawan (Contoh)", meta: { id: "Karyawan · Akhir Pekan · Harmoni Berdua", en: "Consultant · Weekend Visit · Couple Retreat" }, quote: { id: "“Tempatnya bersih, ruangannya hening, dan terapisnya ramah tanpa banyak bicara saat sesi berlangsung. Teh jahe penutupnya juga nikmat.”", en: "“Spotless suites, genuine silence, and thoughtful therapists who let you rest peacefully. The ginger tea afterward was lovely.”" } },
    { name: "Alya Putri (Contoh)", meta: { id: "Ibu Rumah Tangga · Rutin Bulanan · Facial Botani Tenang", en: "Home Studio · Monthly Visit · Soothing Botanical Facial" }, quote: { id: "“Suka banget karena facial-nya lembut tanpa rasa sakit. Wajah langsung terasa lembap dan segar, reservasi WhatsApp-nya juga cepat.”", en: "“Loved how gentle and soothing the facial felt. Skin stayed hydrated and refreshed, and WhatsApp booking was effortless.”" } }
  ];

  var POLICIES = [
    { title: { id: "Reservasi & Kehadiran", en: "Booking & Arrival" }, text: { id: "Disarankan memesan minimal H-1 agar jadwal ruang tersedia. Mohon hadir 15 menit sebelum sesi dimulai.", en: "Booking a day ahead helps secure your preferred suite. Please arrive 15 minutes early." } },
    { title: { id: "Keterlambatan", en: "Late Arrivals" }, text: { id: "Keterlambatan di atas 15 menit dapat menyesuaikan sisa durasi agar jadwal tamu berikutnya tetap terjaga.", en: "Arrivals over 15 minutes late may shorten treatment time to respect the next guest." } },
    { title: { id: "Perubahan Jadwal", en: "Rescheduling" }, text: { id: "Perubahan jadwal gratis dapat dilakukan paling lambat 6 jam sebelum sesi melalui WhatsApp admin.", en: "Complimentary rescheduling is available up to 6 hours prior via WhatsApp." } },
    { title: { id: "Kesehatan & Etika", en: "Health & Etiquette" }, text: { id: "Beri tahu bila sedang hamil, alergi minyak, atau cedera. Mohon jaga suara pelan dan ponsel dalam mode senyap.", en: "Please share pregnancy, allergies, or injuries. Kindly keep voices soft and phones silent." } }
  ];

  var FAQS = [
    { q: { id: "Apakah Tirta Senja terbuka untuk pria dan wanita?", en: "Do you welcome both men and women?" }, a: { id: "Ya, seluruh ruang perawatan kami bersifat privat sehingga nyaman untuk tamu pria, wanita, maupun pasangan.", en: "Yes, every suite is private, welcoming solo male, female, and couple guests comfortably." } },
    { q: { id: "Perlu membawa baju ganti atau handuk sendiri?", en: "Should I bring my own robe or towel?" }, a: { id: "Tidak perlu. Kami sudah menyiapkan kimono bersih, sandal, handuk hangat, dan sabun mandi botani.", en: "No need. Clean robes, slippers, towels, and botanical bath wash are ready for you." } },
    { q: { id: "Apakah boleh meminta preferensi terapis pria/wanita?", en: "Can I request a therapist preference?" }, a: { id: "Boleh. Cantumkan pilihan Anda di formulir reservasi WhatsApp, menyesuaikan ketersediaan jadwal hari itu.", en: "Of course. Note your preference in the WhatsApp booking form subject to daily schedule." } },
    { q: { id: "Bagaimana cara memesan gift voucher untuk hadiah?", en: "How do I order a gift voucher?" }, a: { id: "Cukup hubungi kami via WhatsApp, pilih nominal atau paket, lalu voucher cetak atau digital siap dikirim.", en: "Message our desk on WhatsApp to select a value or package for printed or digital delivery." } },
    { q: { id: "Apakah tersedia parkir di lokasi?", en: "Is parking available?" }, a: { id: "Tersedia area parkir motor dan beberapa slot mobil di halaman depan dengan bantuan petugas (data contoh).", en: "Motorbike bays and limited car spaces are available right out front (sample info)." } }
  ];

  function $(id) { return document.getElementById(id); }

  function bookItem(label) {
    var select = $("ts-service");
    if (select) {
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].value === label) {
          select.selectedIndex = i;
          break;
        }
      }
    }
    var contact = $("kontak");
    if (contact) contact.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function applyStaticI18n() {
    var dict = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (dict[key]) el.setAttribute("alt", dict[key]);
    });
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      var active = btn.getAttribute("data-lang-btn") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    var waFloat = $("float-wa");
    if (waFloat) {
      var msg = state.lang === "id"
        ? "Halo Tirta Senja, saya ingin menanyakan jadwal perawatan spa."
        : "Hello Tirta Senja, I would like to inquire about treatment availability.";
      waFloat.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
    }
  }

  function renderAbout() {
    var mList = $("mission-list");
    mList.innerHTML = MISSIONS[state.lang].map(function (pt, idx) {
      return '<li><span class="num-serif">0' + (idx + 1) + '</span><span>' + pt + '</span></li>';
    }).join("");

    $("pillars-grid").innerHTML = PILLARS.map(function (p) {
      return '<div class="pillar-item"><h4>' + p.t[state.lang] + '</h4><p>' + p.d[state.lang] + '</p></div>';
    }).join("");

    $("therapists-grid").innerHTML = THERAPISTS.map(function (t) {
      return (
        '<article class="therapist-card">' +
          '<div class="therapist-top">' +
            '<div class="therapist-avatar">' + t.init + '</div>' +
            '<div><h4 class="therapist-name">' + t.name + '</h4><p class="therapist-role">' + t.role[state.lang] + '</p></div>' +
          '</div>' +
          '<div class="therapist-meta"><p>' + t.spec[state.lang] + '</p><p>' + t.exp[state.lang] + '</p></div>' +
        '</article>'
      );
    }).join("");
  }

  function renderTreatments() {
    var filterBar = $("treatment-filters");
    filterBar.innerHTML = TREATMENT_FILTERS.map(function (f) {
      var active = f.id === state.treatmentFilter;
      return '<button type="button" class="filter-btn' + (active ? ' is-active' : '') + '" data-tfilter="' + f.id + '" aria-pressed="' + active + '">' + f.label[state.lang] + '</button>';
    }).join("");

    var list = state.treatmentFilter === "all"
      ? TREATMENTS
      : TREATMENTS.filter(function (t) { return t.cat === state.treatmentFilter; });

    var unit = state.lang === "id" ? "mnt" : "min";
    var rateLbl = state.lang === "id" ? "Harga contoh" : "Sample rate";

    $("treatments-grid").innerHTML = list.map(function (t) {
      var sel = t.id === state.selectedTreatmentId;
      var btnTxt = sel ? (state.lang === "id" ? "Ditampilkan" : "Viewing") : (state.lang === "id" ? "Lihat detail" : "Details");
      return (
        '<article class="treatment-card' + (sel ? ' is-selected' : '') + '" data-tid="' + t.id + '">' +
          '<div class="card-media"><img src="' + t.img + '" alt="' + t.alt[state.lang] + '" width="820" height="612" loading="lazy" decoding="async"></div>' +
          '<div class="card-body">' +
            '<div>' +
              '<div class="meta-line tabular"><span>' + t.code + '</span><span class="inline-info"><img src="assets/icons/clock.svg" alt="" width="14" height="14">' + t.dur + ' ' + unit + '</span></div>' +
              '<h3 class="card-title">' + t.name[state.lang] + '</h3>' +
              '<p class="card-desc">' + t.sum[state.lang] + '</p>' +
            '</div>' +
            '<div class="card-foot">' +
              '<div><span class="price-label">' + rateLbl + '</span><span class="price-val tabular">' + t.price + '</span></div>' +
              '<button type="button" class="mini-pill-btn' + (sel ? ' active' : '') + '" data-tid="' + t.id + '">' + btnTxt + '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    renderDetailSpotlight();
  }

  function renderDetailSpotlight() {
    var item = TREATMENTS.find(function (t) { return t.id === state.selectedTreatmentId; }) || TREATMENTS[0];
    $("detail-img").src = item.img;
    $("detail-img").alt = item.alt[state.lang];
    $("detail-code").textContent = item.code;
    $("detail-duration").textContent = item.dur + (state.lang === "id" ? " menit" : " minutes");
    $("detail-title").textContent = item.name[state.lang];
    $("detail-price").textContent = item.price;
    $("detail-summary").textContent = item.sum[state.lang];

    document.querySelectorAll("[data-detail-tab]").forEach(function (btn) {
      var active = btn.getAttribute("data-detail-tab") === state.detailTab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    var panel = $("detail-panel");
    if (state.detailTab === "benefits") {
      panel.innerHTML = '<ul class="detail-list">' + item.benefits[state.lang].map(function (b) {
        return '<li><img src="assets/icons/check.svg" alt="" width="16" height="16"><span>' + b + '</span></li>';
      }).join("") + '</ul>';
    } else if (state.detailTab === "steps") {
      panel.innerHTML = '<ol class="detail-list">' + item.steps[state.lang].map(function (s, i) {
        return '<li><span class="num-serif">0' + (i + 1) + '</span><span>' + s + '</span></li>';
      }).join("") + '</ol>';
    } else {
      var focusLbl = state.lang === "id" ? "Area fokus: " : "Focus areas: ";
      panel.innerHTML = '<p><strong>' + focusLbl + '</strong>' + item.areas[state.lang] + '</p><p class="small-muted">' + item.notes[state.lang] + '</p>';
    }
  }

  function renderPackagesAndAddons() {
    var pickTxt = state.lang === "id" ? "Pilih Paket Ini" : "Select Package";
    $("packages-grid").innerHTML = PACKAGES.map(function (p) {
      var btnCls = p.featured ? "btn btn-light btn-block" : "btn btn-primary btn-block";
      var checkIcon = p.featured ? "assets/icons/check-light.svg" : "assets/icons/check.svg";
      return (
        '<article class="package-card' + (p.featured ? ' featured' : '') + '">' +
          '<div>' +
            '<div class="pkg-top"><span class="pkg-tag">' + p.tag[state.lang] + '</span><span class="pkg-dur">' + p.dur[state.lang] + '</span></div>' +
            '<h3 class="pkg-name">' + p.name[state.lang] + '</h3>' +
            '<p class="pkg-price tabular">' + p.price + '</p>' +
            '<ul class="pkg-list">' + p.list[state.lang].map(function (li) {
              return '<li><img src="' + checkIcon + '" alt="" width="16" height="16"><span>' + li + '</span></li>';
            }).join("") + '</ul>' +
          '</div>' +
          '<div><p class="pkg-terms">' + p.terms[state.lang] + '</p><button type="button" class="' + btnCls + '" data-book="' + p.name[state.lang] + '">' + pickTxt + '</button></div>' +
        '</article>'
      );
    }).join("");

    $("addons-tbody").innerHTML = ADDONS.map(function (a) {
      return '<tr><td><strong>' + a.name[state.lang] + '</strong></td><td class="tabular">' + a.dur[state.lang] + '</td><td class="text-right tabular"><strong>' + a.price + '</strong></td></tr>';
    }).join("");

    var askTxt = state.lang === "id" ? "Tanya via WhatsApp" : "Inquire via WhatsApp";
    $("promo-gift-voucher").innerHTML = PROMOS.map(function (pv) {
      return (
        '<article class="promo-card">' +
          '<p class="promo-label">' + pv.label[state.lang] + '</p>' +
          '<h3 class="promo-title">' + pv.title[state.lang] + '</h3>' +
          '<p>' + pv.desc[state.lang] + '</p>' +
          '<p class="promo-valid">' + pv.valid[state.lang] + '</p>' +
          '<button type="button" class="text-link-plain" data-book="' + pv.title[state.lang] + '">' + askTxt + '</button>' +
        '</article>'
      );
    }).join("");
  }

  function renderFacilitiesAndRitual() {
    $("facilities-grid").innerHTML = FACILITIES.map(function (f) {
      return (
        '<article class="facility-card">' +
          '<div class="facility-media"><img src="' + f.img + '" alt="' + f.name[state.lang] + '" width="820" height="612" loading="lazy" decoding="async"></div>' +
          '<div class="facility-body"><h3>' + f.name[state.lang] + '</h3><p>' + f.desc[state.lang] + '</p></div>' +
        '</article>'
      );
    }).join("");

    $("ritual-grid").innerHTML = RITUAL_STEPS.map(function (st) {
      return '<div class="ritual-step"><span class="num-serif">' + st.num + '</span><h4>' + st.title[state.lang] + '</h4><p>' + st.desc[state.lang] + '</p></div>';
    }).join("");
  }

  function getVisibleGallery() {
    return state.galleryFilter === "all"
      ? GALLERY
      : GALLERY.filter(function (g) { return g.cat === state.galleryFilter; });
  }

  function renderGallery() {
    $("gallery-filters").innerHTML = GALLERY_FILTERS.map(function (gf) {
      var active = gf.id === state.galleryFilter;
      return '<button type="button" class="filter-btn' + (active ? ' is-active' : '') + '" data-gfilter="' + gf.id + '" aria-pressed="' + active + '">' + gf.label[state.lang] + '</button>';
    }).join("");

    var items = getVisibleGallery();
    $("gallery-grid").innerHTML = items.map(function (g, idx) {
      return (
        '<button type="button" class="gallery-card" data-gidx="' + idx + '">' +
          '<div class="card-media"><img src="' + g.src + '" alt="' + g.title[state.lang] + '" width="820" height="612" loading="lazy" decoding="async"></div>' +
          '<div class="gallery-body"><h3>' + g.title[state.lang] + '</h3><p>' + g.cap[state.lang] + '</p></div>' +
        '</button>'
      );
    }).join("");

    $("video-slots").innerHTML = VIDEOS.map(function (v, idx) {
      var kicker = state.lang === "id" ? "Slot Video Opsional 0" + (idx + 1) : "Optional Video Slot 0" + (idx + 1);
      return (
        '<div class="video-slot">' +
          '<div class="video-icon"><img src="assets/icons/play.svg" alt="" width="16" height="16"></div>' +
          '<div><p class="video-slot-kicker">' + kicker + '</p><h3>' + v.title[state.lang] + '</h3><p>' + v.desc[state.lang] + '</p></div>' +
        '</div>'
      );
    }).join("");
  }

  function renderLightbox() {
    var box = $("lightbox");
    if (state.lightboxIndex === null) {
      box.classList.add("hidden");
      return;
    }
    var items = getVisibleGallery();
    var photo = items[state.lightboxIndex];
    if (!photo) { box.classList.add("hidden"); return; }
    $("lb-img").src = photo.src;
    $("lb-img").alt = photo.title[state.lang];
    $("lb-title").textContent = photo.title[state.lang];
    $("lb-caption").textContent = photo.cap[state.lang];
    $("lb-counter").textContent = (state.lightboxIndex + 1) + "/" + items.length;
    box.classList.remove("hidden");
  }

  function renderReviewsAndPolicies() {
    var r = REVIEWS[state.reviewIndex];
    $("review-quote").textContent = r.quote[state.lang];
    $("review-author").textContent = r.name;
    $("review-meta").textContent = r.meta[state.lang];
    $("rev-counter").textContent = "0" + (state.reviewIndex + 1) + " / 0" + REVIEWS.length;

    $("policies-grid").innerHTML = POLICIES.map(function (pol, i) {
      return '<div class="policy-card"><span class="num-serif">0' + (i + 1) + '</span><h4>' + pol.title[state.lang] + '</h4><p>' + pol.text[state.lang] + '</p></div>';
    }).join("");
  }

  function renderFaq() {
    $("faq-accordion").innerHTML = FAQS.map(function (item, idx) {
      var open = state.faqOpen === idx;
      return (
        '<div class="faq-item">' +
          '<button type="button" class="faq-trigger" data-faq="' + idx + '" aria-expanded="' + open + '">' +
            '<span>' + item.q[state.lang] + '</span>' +
            '<img src="assets/icons/chevron-down.svg" alt="" width="18" height="18">' +
          '</button>' +
          (open ? '<p class="faq-answer">' + item.a[state.lang] + '</p>' : '') +
        '</div>'
      );
    }).join("");
  }

  function renderServiceSelect() {
    var sel = $("ts-service");
    var prev = sel.value;
    var opts = TREATMENTS.map(function (t) { return t.name[state.lang]; })
      .concat(PACKAGES.map(function (p) { return p.name[state.lang]; }))
      .concat([state.lang === "id" ? "Voucher / Promo" : "Gift Voucher / Promo"]);
    sel.innerHTML = opts.map(function (label) {
      return '<option value="' + label + '">' + label + '</option>';
    }).join("");
    if (prev && opts.indexOf(prev) !== -1) sel.value = prev;
  }

  function renderAll() {
    applyStaticI18n();
    renderAbout();
    renderTreatments();
    renderPackagesAndAddons();
    renderFacilitiesAndRitual();
    renderGallery();
    renderReviewsAndPolicies();
    renderFaq();
    renderServiceSelect();
    renderLightbox();
  }

  /* Drawer Controls */
  function setDrawerOpen(open) {
    var drawer = $("mobile-drawer");
    var toggle = $("menu-toggle");
    drawer.classList.toggle("hidden", !open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".icon-menu").classList.toggle("hidden", open);
    toggle.querySelector(".icon-close").classList.toggle("hidden", !open);
  }

  /* Bind Events */
  document.addEventListener("click", function (e) {
    var langBtn = e.target.closest("[data-lang-btn]");
    if (langBtn) {
      state.lang = langBtn.getAttribute("data-lang-btn");
      renderAll();
      return;
    }

    var tf = e.target.closest("[data-tfilter]");
    if (tf) {
      state.treatmentFilter = tf.getAttribute("data-tfilter");
      renderTreatments();
      return;
    }

    var tid = e.target.closest("[data-tid]");
    if (tid) {
      state.selectedTreatmentId = tid.getAttribute("data-tid");
      state.detailTab = "benefits";
      renderTreatments();
      if (window.innerWidth < 1024) {
        $("detail-treatment").scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    var dtab = e.target.closest("[data-detail-tab]");
    if (dtab) {
      state.detailTab = dtab.getAttribute("data-detail-tab");
      renderDetailSpotlight();
      return;
    }

    var book = e.target.closest("[data-book]");
    if (book) {
      bookItem(book.getAttribute("data-book"));
      return;
    }

    var gf = e.target.closest("[data-gfilter]");
    if (gf) {
      state.galleryFilter = gf.getAttribute("data-gfilter");
      state.lightboxIndex = null;
      renderGallery();
      renderLightbox();
      return;
    }

    var gcard = e.target.closest("[data-gidx]");
    if (gcard) {
      state.lightboxIndex = parseInt(gcard.getAttribute("data-gidx"), 10);
      renderLightbox();
      return;
    }

    var fq = e.target.closest("[data-faq]");
    if (fq) {
      var idx = parseInt(fq.getAttribute("data-faq"), 10);
      state.faqOpen = state.faqOpen === idx ? null : idx;
      renderFaq();
      return;
    }

    if (e.target.closest(".drawer-link") || e.target.closest(".drawer-cta")) {
      setDrawerOpen(false);
    }
  });

  $("menu-toggle").addEventListener("click", function () {
    setDrawerOpen($("mobile-drawer").classList.contains("hidden"));
  });

  $("detail-book-btn").addEventListener("click", function () {
    var item = TREATMENTS.find(function (t) { return t.id === state.selectedTreatmentId; }) || TREATMENTS[0];
    bookItem(item.name[state.lang]);
  });

  $("rev-prev").addEventListener("click", function () {
    state.reviewIndex = (state.reviewIndex - 1 + REVIEWS.length) % REVIEWS.length;
    renderReviewsAndPolicies();
  });

  $("rev-next").addEventListener("click", function () {
    state.reviewIndex = (state.reviewIndex + 1) % REVIEWS.length;
    renderReviewsAndPolicies();
  });

  $("lb-close").addEventListener("click", function () { state.lightboxIndex = null; renderLightbox(); });
  $("lightbox").addEventListener("click", function (e) {
    if (e.target === $("lightbox")) { state.lightboxIndex = null; renderLightbox(); }
  });
  $("lb-prev").addEventListener("click", function () {
    var items = getVisibleGallery();
    state.lightboxIndex = (state.lightboxIndex - 1 + items.length) % items.length;
    renderLightbox();
  });
  $("lb-next").addEventListener("click", function () {
    var items = getVisibleGallery();
    state.lightboxIndex = (state.lightboxIndex + 1) % items.length;
    renderLightbox();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setDrawerOpen(false);
      if (state.lightboxIndex !== null) { state.lightboxIndex = null; renderLightbox(); }
    }
    if (state.lightboxIndex !== null) {
      var items = getVisibleGallery();
      if (e.key === "ArrowLeft") {
        state.lightboxIndex = (state.lightboxIndex - 1 + items.length) % items.length;
        renderLightbox();
      } else if (e.key === "ArrowRight") {
        state.lightboxIndex = (state.lightboxIndex + 1) % items.length;
        renderLightbox();
      }
    }
  });

  /* Form Validation -> WhatsApp */
  $("booking-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var fb = $("form-feedback");
    var name = $("ts-name").value.trim();
    var phone = $("ts-phone").value.replace(/[^\d+]/g, "");
    var service = $("ts-service").value;
    var date = $("ts-date").value;
    var pref = $("ts-pref").value;
    var notes = $("ts-notes").value.trim();

    if (name.length < 2) {
      fb.className = "form-feedback error";
      fb.textContent = state.lang === "id" ? "Mohon isi nama lengkap minimal 2 karakter." : "Please enter a full name (at least 2 characters).";
      return;
    }
    if (phone.replace(/\D/g, "").length < 9) {
      fb.className = "form-feedback error";
      fb.textContent = state.lang === "id" ? "Mohon isi nomor WhatsApp yang valid." : "Please enter a valid WhatsApp phone number.";
      return;
    }
    if (!date) {
      fb.className = "form-feedback error";
      fb.textContent = state.lang === "id" ? "Mohon pilih rencana tanggal kunjungan." : "Please choose your preferred visit date.";
      return;
    }

    var lines = [
      state.lang === "id" ? "Halo Tirta Senja, saya ingin menjadwalkan sesi spa:" : "Hello Tirta Senja, I would like to request a spa session:",
      (state.lang === "id" ? "Nama: " : "Name: ") + name,
      "WhatsApp: " + phone,
      (state.lang === "id" ? "Perawatan: " : "Treatment: ") + service,
      (state.lang === "id" ? "Tanggal: " : "Date: ") + date,
      (state.lang === "id" ? "Preferensi terapis: " : "Therapist preference: ") + pref
    ];
    if (notes) lines.push((state.lang === "id" ? "Catatan: " : "Notes: ") + notes);

    var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
    fb.className = "form-feedback ok";
    fb.innerHTML = (state.lang === "id"
      ? "Pesan siap dikirim ke WhatsApp. Jika tab baru tidak terbuka, "
      : "Your message is ready for WhatsApp. If no new tab opened, ") +
      '<a href="' + url + '" target="_blank" rel="noopener noreferrer" class="text-link">' +
      (state.lang === "id" ? "klik di sini" : "click here") + "</a>.";
    window.open(url, "_blank", "noopener,noreferrer");
  });

  /* Header shadow & Back-to-Top */
  $("back-to-top").addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", function () {
    var y = window.scrollY;
    $("site-header").classList.toggle("scrolled", y > 20);
    $("back-to-top").classList.toggle("hidden", y <= 550);
  }, { passive: true });

  /* Scrollspy & Reveal Observer */
  if ("IntersectionObserver" in window) {
    var navIds = ["beranda-spa","tentang-spa","daftar-treatment","paket-perawatan","fasilitas-spa","galeri-spa","lokasi-faq","kontak"];
    var spy = new IntersectionObserver(function (entries) {
      var top = entries.filter(function (en) { return en.isIntersecting; })
        .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; })[0];
      if (!top) return;
      var id = top.target.id;
      document.querySelectorAll(".nav-link, .drawer-link").forEach(function (a) {
        a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
      });
    }, { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] });

    navIds.forEach(function (id) {
      var el = $(id);
      if (el) spy.observe(el);
    });

    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          revObs.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });

    document.querySelectorAll(".reveal").forEach(function (el) { revObs.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* Init */
  renderAll();
})();
