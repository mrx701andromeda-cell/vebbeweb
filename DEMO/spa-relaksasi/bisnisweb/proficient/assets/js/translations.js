/* ==========================================================================
   SANTIARA SPA — KAMUS BILINGUAL (ID / EN) & DATA TREATMENT
   Bahasa default: Bahasa Indonesia (id)
   Seluruh teks UI, metadata halaman, caption galeri, daftar treatment,
   paket, terapis, fasilitas, FAQ, testimoni, form, dan pesan WhatsApp
   terhubung ke objek terjemahan ini.
   ========================================================================== */

window.SANTIARA_CONFIG = {
  brandName: "Santiara Spa",
  whatsappNumber: "6281277008890", // GANTI dengan nomor WA internasional tanpa + / spasi
  emailDemo: "halo@santiaraspa-demo.id",
  phoneDisplay: "+62 812-7700-8890",
  defaultLang: "id",
  storageKey: "santiara_lang"
};

window.SANTIARA_TREATMENTS = {
  balinese: {
    key: "balinese",
    category: "massage",
    image: "03-pijat-aromaterapi.webp",
    gallery: ["03-pijat-aromaterapi.webp", "09-minyak-esensial-pijat.webp", "02-ruang-treatment-suite.webp"],
    price: "Rp 480.000",
    duration: { id: "90 Menit", en: "90 Minutes" },
    area: { id: "Seluruh Tubuh & Bahu", en: "Full Body & Shoulders" },
    pressure: { id: "Lembut hingga Sedang", en: "Gentle to Medium" },
    name: { id: "Pijat Aromaterapi Santiara", en: "Santiara Aromatherapy Massage" },
    catLabel: { id: "Massage", en: "Massage" },
    tagline: {
      id: "Ritme tekanan lembut berpadu minyak esensial kayu putih, lavender, dan kenanga.",
      en: "Unhurried flowing pressure paired with eucalyptus, lavender, and ylang-ylang oils."
    },
    desc: {
      id: "Terapi pijat menyeluruh dengan gerakan panjang yang tenang untuk meredakan ketegangan bahu, punggung atas, serta membantu menormalkan napas setelah aktivitas harian.",
      en: "A restorative full-body massage combining calm long strokes to release shoulder and upper-back tension while grounding your breathing after busy days."
    },
    benefits: {
      id: [
        "Membantu mengurai ketegangan otot punggung, leher, dan bahu",
        "Mendorong rasa rileks dan kualitas istirahat malam",
        "Pilihan tiga racikan minyak aromaterapi sesuai preferensi",
        "Termasuk handuk hangat pembuka dan teh herbal penutup"
      ],
      en: [
        "Helps ease tight muscles across the back, neck, and shoulders",
        "Encourages deeper calm and restful evening sleep",
        "Choice of three signature essential oil blends",
        "Includes warm opening towel ritual and herbal tea finish"
      ]
    },
    steps: {
      id: [
        "Pembersihan kaki air hangat dengan garam laut & kelopak",
        "Konsultasi tingkat tekanan dan pemilihan minyak aromaterapi",
        "Pijat seluruh tubuh 75 menit dengan teknik aliran panjang",
        "Kompres punggung hangat dan sesi teh jahe-serai di lounge"
      ],
      en: [
        "Warm foot cleansing ritual with sea salt and petals",
        "Brief pressure consultation and essential oil selection",
        "75-minute full-body flowing massage sequence",
        "Warm back compress followed by ginger-lemongrass tea in the lounge"
      ]
    },
    notes: {
      id: [
        "Tarif bersifat demo indikatif per tamu (konfirmasi akhir via WhatsApp)",
        "Harap datang 15 menit lebih awal untuk konsultasi singkat",
        "Informasikan riwayat cedera, alergi minyak, atau kehamilan sebelum sesi"
      ],
      en: [
        "Indicative demo rate per guest (confirm final price via WhatsApp)",
        "Please arrive 15 minutes early for a brief wellness check-in",
        "Share any injuries, oil sensitivities, or pregnancy prior to your session"
      ]
    }
  },
  stone: {
    key: "stone",
    category: "massage",
    image: "09-minyak-esensial-pijat.webp",
    gallery: ["09-minyak-esensial-pijat.webp", "03-pijat-aromaterapi.webp", "08-lengkungan-suite-privat.webp"],
    price: "Rp 560.000",
    duration: { id: "90 Menit", en: "90 Minutes" },
    area: { id: "Punggung, Lengan & Tungkai", en: "Back, Arms & Legs" },
    pressure: { id: "Sedang hingga Dalam", en: "Medium to Firm" },
    name: { id: "Terapi Batu Basalt Hangat", en: "Warm Basalt Stone Therapy" },
    catLabel: { id: "Massage", en: "Massage" },
    tagline: {
      id: "Kehangatan batu vulkanik halus membantu otot kaku kembali lentur dan ringan.",
      en: "Smooth heated volcanic stones soothe deep stiffness into lasting ease."
    },
    desc: {
      id: "Menggabungkan tekanan tangan terukur dengan batu basalt yang dijaga pada suhu nyaman di sepanjang tulang punggung dan bahu untuk rasa hangat menenangkan.",
      en: "Combines measured palm work with comfortably warmed basalt stones placed and glided along the spine and shoulders for grounding warmth."
    },
    benefits: {
      id: [
        "Menghangatkan otot yang tegang akibat duduk lama di depan layar",
        "Membantu memperlancar rasa nyaman pada punggung bawah",
        "Ritme perawatan pelan dengan suhu ruang yang dapat disesuaikan",
        "Minyak dasar nabati tanpa pewangi sintetis menyengat"
      ],
      en: [
        "Warms tight muscles from long hours at a desk or traveling",
        "Promotes comfort through the lower back and shoulder blades",
        "Slow, steady pacing with adjustable suite temperature",
        "Botanical carrier oils free from harsh synthetic fragrance"
      ]
    },
    steps: {
      id: [
        "Pembilasan kaki hangat dan inhalasi minyak kayu manis lembut",
        "Pemanasan otot punggung dengan pijat telapak tangan",
        "Aplikasi batu basalt hangat di titik tegang punggung & kaki",
        "Pendinginan lembut dan minum air mineral infus di lounge"
      ],
      en: [
        "Warm foot soak and gentle aromatic inhalation",
        "Initial muscle warming with rhythmic palm strokes",
        "Warm basalt stone gliding across back and leg tension points",
        "Gentle closing stretch and infused water at the lounge"
      ]
    },
    notes: {
      id: [
        "Kurang disarankan bila kulit sensitif terhadap panas berlebih",
        "Suhu batu selalu diuji ulang dan bisa diminta lebih ringan kapan saja",
        "Tarif demo indikatif per tamu, belum termasuk pajak/layanan jika berlaku"
      ],
      en: [
        "Not recommended for heat-sensitive skin conditions",
        "Stone warmth is tested continuously and adjusted to your comfort",
        "Indicative demo rate per guest excluding applicable taxes or service"
      ]
    }
  },
  scrub: {
    key: "scrub",
    category: "body",
    image: "08-lengkungan-suite-privat.webp",
    gallery: ["08-lengkungan-suite-privat.webp", "02-ruang-treatment-suite.webp", "12-baskom-batu-kelopak.webp"],
    price: "Rp 420.000",
    duration: { id: "75 Menit", en: "75 Minutes" },
    area: { id: "Seluruh Permukaan Kulit Tubuh", en: "Full Body Skin" },
    pressure: { id: "Lembut Eksfoliasi", en: "Gentle Exfoliation" },
    name: { id: "Lulur & Masker Tubuh Beras Putih", en: "White Rice Polish & Body Wrap" },
    catLabel: { id: "Body Treatment", en: "Body Treatment" },
    tagline: {
      id: "Eksfoliasi butiran halus beras, ekstrak melati, dan susu oat untuk kulit terasa bersih lembut.",
      en: "Fine milled rice grain exfoliation, jasmine extract, and oat milk wrap for silky comfort."
    },
    desc: {
      id: "Perawatan tubuh menyeluruh untuk mengangkat sel kulit kusam tanpa membuat permukaan kulit terasa kering, dilanjutkan masker penyejuk dan rain shower hangat.",
      en: "A gentle full-body polishing ritual that lifts dull surface texture without stripping moisture, finished with a soothing oat wrap and warm rain shower."
    },
    benefits: {
      id: [
        "Membantu menghaluskan tekstur kulit lengan, siku, dan kaki",
        "Memberikan sensasi lembap lembut setelah bilas hangat",
        "Cocok dipadukan sebelum sesi pijat aromaterapi atau berendam",
        "Dilengkapi akses private rain shower & body lotion botanical"
      ],
      en: [
        "Leaves arms, elbows, and legs noticeably smoother",
        "Maintains supple moisture after a warm rinse",
        "Pairs naturally before massage or floral soaking sessions",
        "Includes private rain shower and botanical body lotion"
      ]
    },
    steps: {
      id: [
        "Penguapan ringan atau kompres handuk hangat pembuka pori",
        "Pengaplikasian lulur beras putih halus secara merata",
        "Masker susu oat penenang selama 15 menit",
        "Bilas air hangat di rain shower privat dan pelembap akhir"
      ],
      en: [
        "Light warm towel compression to soften skin",
        "Gentle even application of finely milled rice polish",
        "15-minute cooling oat-milk body wrap",
        "Warm private rain shower rinse and hydrating lotion"
      ]
    },
    notes: {
      id: [
        "Hindari mencukur atau waxing minimal 24 jam sebelum eksfoliasi",
        "Informasikan bila sedang mengalami iritasi atau kulit terbakar matahari",
        "Tersedia pilihan handuk & jubah mandi steril di dalam suite"
      ],
      en: [
        "Avoid shaving or waxing within 24 hours prior to exfoliation",
        "Let our team know if skin is sunburned or irritated",
        "Fresh sterilized linens and bathrobes provided inside the suite"
      ]
    }
  },
  facial: {
    key: "facial",
    category: "facial",
    image: "05-facial-botanical-care.webp",
    gallery: ["05-facial-botanical-care.webp", "11-serum-botanical-silver.webp", "04-sauna-hydro-lounge.webp"],
    price: "Rp 510.000",
    duration: { id: "60 Menit", en: "60 Minutes" },
    area: { id: "Wajah, Leher & Dada Atas", en: "Face, Neck & Décolleté" },
    pressure: { id: "Sangat Lembut", en: "Feather-Light" },
    name: { id: "Perawatan Wajah Botanical Hydrate", en: "Botanical Hydrate Facial" },
    catLabel: { id: "Facial", en: "Facial" },
    tagline: {
      id: "Hidrasi lembut bebas bahan keras dengan serum tumbuhan, masker dingin, dan pijat kontur wajah.",
      en: "Gentle restorative hydration featuring botanical serums, cooling masks, and sculpting touch."
    },
    desc: {
      id: "Dirancang khusus untuk kulit lelah dan dehidrasi akibat udara AC maupun polusi kota. Fokus pada pembersihan lembut, pijat drainase ringan, dan penguncian kelembapan.",
      en: "Crafted for tired, dehydrated skin exposed to urban air and indoor cooling. Focused on calm double cleansing, light lymphatic massage, and moisture sealing."
    },
    benefits: {
      id: [
        "Menyegarkan tampilan kulit wajah yang lelah dan terasa kencang",
        "Pijat lembut di area rahang, pelipis, dan sekitar mata",
        "Tanpa tindakan ekstraksi keras atau bahan kimia agresif",
        "Menutup sesi dengan pelembap ringan dan tabir surya siang hari"
      ],
      en: [
        "Refreshes dull, tight, or travel-fatigued skin",
        "Calming contour touch around jaw, temples, and eye area",
        "Zero harsh extraction or aggressive chemical peels",
        "Concludes with light hydrator and daytime UV care"
      ]
    },
    steps: {
      id: [
        "Pembersihan ganda memakai susu botanical & air hangat",
        "Eksfoliasi enzimatik ringan dan uap halus 5 menit",
        "Pijat relaksasi wajah, leher, dan bahu atas dengan serum",
        "Masker hidrasi dingin diikuti krim pelembap penutup"
      ],
      en: [
        "Gentle double cleanse with botanical milk and warm water",
        "Mild enzymatic polish and brief warm mist",
        "Relaxing facial, neck, and upper-shoulder serum massage",
        "Cooling hydrating mask finished with moisture balm"
      ]
    },
    notes: {
      id: [
        "Bukan tindakan medis kulit; untuk keluhan klinis harap konsultasi dokter",
        "Aman digunakan oleh sebagian besar jenis kulit sensitif (non-klinis)",
        "Lepas lensa kontak sebelum perawatan area mata bila nyaman"
      ],
      en: [
        "Non-medical relaxation care; consult a dermatologist for clinical issues",
        "Formulated gently for most everyday and sensitive skin types",
        "Feel free to remove contact lenses prior to eye-contour massage"
      ]
    }
  },
  bath: {
    key: "bath",
    category: "ritual",
    image: "06-ritual-mandi-bunga.webp",
    gallery: ["06-ritual-mandi-bunga.webp", "12-baskom-batu-kelopak.webp", "01-hero-santiara-sanctuary.webp"],
    price: "Rp 780.000",
    duration: { id: "120 Menit", en: "120 Minutes" },
    area: { id: "Seluruh Tubuh & Pikiran", en: "Full Body & Mind" },
    pressure: { id: "Disesuaikan Tamu", en: "Customized" },
    name: { id: "Ritual Berendam Melati & Uap", en: "Jasmine Soak & Steam Ritual" },
    catLabel: { id: "Ritual", en: "Ritual" },
    tagline: {
      id: "Rangkaian dua jam lengkap: sesi uap hangat, pijat aromaterapi, lalu berendam melati di bak batu.",
      en: "A two-hour signature sequence: aromatic steam, full massage, and stone tub jasmine soak."
    },
    desc: {
      id: "Pengalaman khas Santiara Spa bagi tamu yang menginginkan jeda menyeluruh tanpa terburu-buru di dalam suite privat dengan bak rendam batu berpancuran perak.",
      en: "Our signature unhurried escape hosted inside a private sanctuary suite anchored by a pale stone soaking tub and brushed silver fixtures."
    },
    benefits: {
      id: [
        "Waktu penuh dua jam tanpa gangguan di suite privat",
        "Menggabungkan manfaat uap, pijat tubuh, dan rendam hangat",
        "Bunga melati segar serta garam mineral dipersiapkan per sesi",
        "Sajian teh hangat bunga telang & kudapan ringan di lounge"
      ],
      en: [
        "Two unhurried hours inside a private sanctuary suite",
        "Combines warm steam, full-body massage, and mineral soak",
        "Fresh jasmine petals and bath salts prepared per visit",
        "Warm butterfly-pea herbal tea and light bites afterward"
      ]
    },
    steps: {
      id: [
        "Sesi uap herbal hangat 15 menit untuk merelaksasi napas",
        "Pijat aromaterapi seluruh tubuh 60 menit",
        "Berendam air hangat kelopak melati 30 menit di bak batu",
        "Istirahat santai dengan sajian teh di tea lounge"
      ],
      en: [
        "15-minute warm herbal steam to soften breathing",
        "60-minute full-body aromatherapy massage",
        "30-minute warm jasmine stone-tub soaking ritual",
        "Unhurried tea lounge wind-down session"
      ]
    },
    notes: {
      id: [
        "Disarankan memesan minimal H-1 agar penataan kelopak segar siap",
        "Tersedia opsi versi Couple Suite pada halaman Paket Perawatan",
        "Harga contoh demo berlaku untuk 1 tamu"
      ],
      en: [
        "Advance inquiry (1 day prior) recommended for fresh floral prep",
        "Available as a Couple Suite option on our Packages page",
        "Indicative demo price shown per single guest"
      ]
    }
  },
  scalp: {
    key: "scalp",
    category: "massage",
    image: "10-sudut-teh-relaksasi.webp",
    gallery: ["10-sudut-teh-relaksasi.webp", "04-sauna-hydro-lounge.webp", "07-detail-kolam-refleksi.webp"],
    price: "Rp 340.000",
    duration: { id: "60 Menit", en: "60 Minutes" },
    area: { id: "Kepala, Leher, Bahu & Kaki", en: "Scalp, Neck, Shoulders & Feet" },
    pressure: { id: "Sedang Presisi", en: "Focused Medium" },
    name: { id: "Relaksasi Kepala, Bahu & Kaki", en: "Calm Head, Shoulder & Foot Relief" },
    catLabel: { id: "Massage", en: "Massage" },
    tagline: {
      id: "Solusi ringkas 60 menit di sela jadwal sibuk untuk menyegarkan kepala dan langkah.",
      en: "A focused 60-minute reset designed between busy schedules for head, neck, and tired feet."
    },
    desc: {
      id: "Perawatan terarah tanpa perlu mengganti seluruh pakaian, berfokus pada titik kaku di tengkuk, bahu, kulit kepala, serta telapak kaki.",
      en: "Targeted comfort requiring minimal prep, concentrating on tension across the nape, shoulders, scalp, and soles."
    },
    benefits: {
      id: [
        "Cepat dan efisien untuk jeda makan siang atau sepulang kerja",
        "Meringankan rasa berat di area bahu dan pelipis",
        "Tanpa minyak berlebih pada kulit kepala (opsi minyak kering tersedia)",
        "Termasuk air minum hangat & handuk penyegar"
      ],
      en: [
        "Efficient mid-day or after-work restorative pause",
        "Eases heaviness through the shoulders and temples",
        "Dry or light-oil scalp options available on request",
        "Includes warm herbal infusion and refreshing towel"
      ]
    },
    steps: {
      id: [
        "Pembersihan kaki hangat dan pijat telapak kaki 20 menit",
        "Fokus punggung atas, leher, dan belikat 25 menit",
        "Pijat kulit kepala dan pelipis lembut 15 menit",
        "Penutup minuman hangat ringan di lounge"
      ],
      en: [
        "Warm foot rinse and 20-minute sole pressure work",
        "25-minute upper-back, neck, and shoulder release",
        "15-minute calming scalp and temple massage",
        "Light warm tea closing at the lounge"
      ]
    },
    notes: {
      id: [
        "Cocok untuk tamu yang baru pertama kali mencoba layanan spa",
        "Dapat digabungkan dengan layanan Facial Botanical Hydrate",
        "Tarif bersifat demo indikatif per tamu"
      ],
      en: [
        "A welcoming choice for first-time spa guests",
        "Pairs seamlessly with our Botanical Hydrate Facial",
        "Indicative demo rate per guest"
      ]
    }
  }
};

window.SANTIARA_I18N = {
  id: {
    // Global & Nav
    "skip.main": "Loncat ke konten utama",
    "nav.home": "Beranda",
    "nav.about": "Tentang",
    "nav.treatments": "Treatment",
    "nav.detail": "Detail",
    "nav.packages": "Paket",
    "nav.therapists": "Terapis",
    "nav.facilities": "Fasilitas",
    "nav.experience": "Ritual & Kontak",
    "nav.book": "Reservasi",
    "nav.menuOpen": "Buka menu navigasi",
    "nav.menuClose": "Tutup menu navigasi",
    "wa.float": "WhatsApp",
    "top.label": "Kembali ke atas",
    "wa.defaultMsg": "Halo Santiara Spa, saya ingin menanyakan jadwal ketersediaan treatment dan reservasi.",

    // Common
    "common.viewDetail": "Lihat Detail",
    "common.bookWa": "Tanya via WhatsApp",
    "common.prev": "Sebelumnya",
    "common.next": "Berikutnya",
    "common.close": "Tutup",
    "common.demoNote": "Data tarif, profil terapis, ulasan, dan alamat pada situs ini adalah contoh demo untuk diganti data resmi pemilik.",

    // Footer
    "footer.tagline": "Ruang spa dan relaksasi kontemporer di Jakarta Selatan — mengutamakan keheningan, sentuhan tenang, dan ritme perawatan yang tidak tergesa-gesa.",
    "footer.demoNote": "Website portofolio demo. Harga, profil, testimoni, serta kontak merupakan data ilustrasi contoh.",
    "footer.colExplore": "Halaman",
    "footer.colCare": "Perawatan",
    "footer.colContact": "Kontak & Jam Buka",
    "footer.address": "Jl. Kemang Selatan Raya No. 48, Jakarta Selatan 12730",
    "footer.hours": "Setiap hari, 10.00 – 21.00 WIB (reservasi terakhir 19.30 WIB)",
    "footer.rights": "© 2026 Santiara Spa. Hak cipta dilindungi.",

    // Meta SEO
    "meta.home.title": "Santiara Spa — Ruang Relaksasi & Wellness Kontemporer di Jakarta",
    "meta.home.desc": "Santiara Spa menghadirkan pijat aromaterapi, terapi batu hangat, facial botanical, dan ritual berendam melati di suasana tenang berpalet midnight navy.",
    "meta.about.title": "Tentang Spa — Santiara Spa",
    "meta.about.desc": "Pelajari filosofi wellness, konsep keheningan ruang, visi, misi, dan pengalaman perawatan di Santiara Spa.",
    "meta.treatments.title": "Daftar Treatment — Santiara Spa",
    "meta.treatments.desc": "Jelajahi kategori massage, body treatment, facial botanical, dan ritual berendam lengkap dengan durasi serta tarif demo.",
    "meta.detail.title": "Detail Treatment — Santiara Spa",
    "meta.detail.desc": "Informasi lengkap manfaat, durasi, langkah perawatan, area tubuh, tarif, dan formulir cek jadwal via WhatsApp.",
    "meta.packages.title": "Paket Perawatan — Santiara Spa",
    "meta.packages.desc": "Pilihan paket couple, relaxation, dan signature ritual lengkap dengan benefit, durasi, dan ketentuan contoh.",
    "meta.therapists.title": "Terapis & Keahlian — Santiara Spa",
    "meta.therapists.desc": "Kenali profil demo terapis, fokus keahlian perawatan, standar higienitas, serta etika layanan Santiara Spa.",
    "meta.facilities.title": "Fasilitas Spa — Santiara Spa",
    "meta.facilities.desc": "Ruang suite privat, rain shower, sauna, ruang uap lembut, tea lounge, dan galeri fasilitas Santiara Spa.",
    "meta.experience.title": "Pengalaman, Ritual & Kontak — Santiara Spa",
    "meta.experience.desc": "Alur kedatangan hingga aftercare, peta lokasi Google Maps, formulir pertanyaan, dan kontak reservasi Santiara Spa.",

    // HOME
    "home.hero.kicker": "Wellness Sanctuary · Kemang Selatan, Jakarta",
    "home.hero.title": "Ruang hening untuk memperlambat napas dan meredakan lelah.",
    "home.hero.lead": "Perawatan tubuh, pijat aromaterapi, serta ritual rendam hangat di dalam suite privat berdesain tenang — dirancang tanpa keramaian dan tanpa tergesa-gesa.",
    "home.hero.ctaPrimary": "Jelajahi Treatment",
    "home.hero.ctaSecondary": "Tanya Jadwal",
    "home.stat1.val": "6 Ritual",
    "home.stat1.lbl": "Massage, Body, Facial & Soak",
    "home.stat2.val": "60–120 mnt",
    "home.stat2.lbl": "Durasi Fokus per Sesi",
    "home.stat3.val": "Suite Privat",
    "home.stat3.lbl": "Kamar Individu & Couple",
    "home.stat4.val": "10.00–21.00",
    "home.stat4.lbl": "Buka Setiap Hari (WIB)",

    "home.feat.kicker": "Treatment Unggulan",
    "home.feat.title": "Pilihan perawatan untuk mengembalikan rasa ringan.",
    "home.feat.allBtn": "Lihat Semua Treatment",

    "home.ben.kicker": "Mengapa Santiara Spa",
    "home.ben.title": "Setiap detail ruang disusun untuk menenangkan indera.",
    "home.ben1.t": "Ketenangan Suite Privat",
    "home.ben1.p": "Tidak ada bilik tirai tipis. Seluruh sesi berlangsung di ruang tertutup dengan tata cahaya lembut dan peredam suara.",
    "home.ben2.t": "Racikan Minyak Terukur",
    "home.ben2.p": "Tiga pilihan minyak aromaterapi botanical bebas pewangi tajam yang dapat disesuaikan dengan kebutuhan tubuh.",
    "home.ben3.t": "Higienitas Linen & Alat",
    "home.ben3.p": "Linen katun, jubah mandi, dan batu vulkanik selalu disterilisasi ulang di setiap pergantian tamu.",
    "home.ben4.t": "Alur Tanpa Tergesa",
    "home.ben4.p": "Setiap sesi dilengkapi konsultasi singkat di awal dan waktu istirahat di tea lounge setelah perawatan.",

    "home.fac.kicker": "Fasilitas Spa",
    "home.fac.title": "Kolam refleksi, sauna uap, dan lounge teh yang teduh.",
    "home.fac.lead": "Tamu dapat menikmati fasilitas pemanasan lembut serta teh herbal sebelum maupun sesudah treatment agar efek rileks bertahan lebih lama.",
    "home.fac.btn": "Lihat Fasilitas Spa",

    "home.promo.kicker": "Paket Perawatan (Demo)",
    "home.promo.title": "Jeda dua jam berdua atau paket signature pribadi.",
    "home.promo.lead": "Hemat waktu memilih dengan rangkaian paket terkurasi mulai dari sesi pijat 90 menit hingga ritual mandi melati couple.",
    "home.promo.btn": "Lihat Paket Perawatan",

    "home.gal.kicker": "Galeri Suasana",
    "home.gal.title": "Sudut ruang treatment, fasilitas, dan detail ritual.",
    "home.gal.hint": "Klik foto mana pun untuk membuka tampilan Lightbox.",

    "home.rev.kicker": "Cerita Tamu (Ulasan Contoh Demo)",
    "home.rev.title": "Kesan setelah meluangkan waktu beristirahat.",
    "rev1.q": "“Pencahayaannya lembut sekali dan ruangannya benar-benar sunyi. Bahu saya terasa jauh lebih ringan setelah pijat aromaterapi 90 menit.”",
    "rev1.a": "Nadia Prameswari",
    "rev1.r": "Tamu Signature Massage · Jakarta (Contoh)",
    "rev2.q": "“Menyukai fakta bahwa terapis selalu menanyakan tekanan pijat dan tidak banyak bicara saat sesi dimulai. Teh jahenya enak.”",
    "rev2.a": "Dimas Aryanto",
    "rev2.r": "Tamu Batu Basalt · Tangerang (Contoh)",
    "rev3.q": "“Paket couple sangat nyaman dan privat. Mulai dari pembersihan kaki sampai berendam melati terasa tertata rapi.”",
    "rev3.a": "Laras & Bima",
    "rev3.r": "Paket Couple Suite · Bekasi (Contoh)",

    "home.faq.kicker": "Pertanyaan Umum",
    "home.faq.title": "Informasi praktis sebelum kunjungan Anda.",
    "faq1.q": "Apakah harus melakukan reservasi sebelum datang?",
    "faq1.a": "Sangat disarankan agar suite privat dan terapis dapat disiapkan terlebih dahulu. Anda dapat mengecek slot jadwal langsung melalui tombol WhatsApp.",
    "faq2.q": "Bagaimana cara memilih tingkat tekanan pijat?",
    "faq2.a": "Sebelum treatment dimulai, terapis akan melakukan konsultasi singkat mengenai area tubuh yang pegal, preferensi tekanan, dan pilihan minyak aromaterapi.",
    "faq3.q": "Apakah tersedia ruang perawatan untuk pasangan (couple)?",
    "faq3.a": "Ya, kami memiliki Couple Suite tertutup dengan dua ranjang pijat dan fasilitas bak rendam batu untuk paket pasangan.",
    "faq4.q": "Apakah formulir di website ini langsung mengunci jadwal?",
    "faq4.a": "Belum. Website ini adalah demo statis frontend; formulir akan memvalidasi data dan menyiapkan pesan WhatsApp agar dikonfirmasi tim resepsionis.",

    "home.cta.kicker": "Reservasi Langsung",
    "home.cta.title": "Luangkan satu jeda tenang minggu ini.",
    "home.cta.lead": "Hubungi tim Santiara Spa untuk memastikan jam tersedia atau menanyakan rekomendasi treatment sesuai kebutuhan tubuh.",
    "home.cta.wa": "Chat via WhatsApp",
    "home.cta.map": "Lokasi & Jam Buka",

    // Gallery Captions (12 WebP)
    "gal.01": "Kolam Refleksi & Lounge Midnight Navy",
    "gal.02": "Couple Treatment Suite Berdinding Lengkung",
    "gal.03": "Baki Perak Aromaterapi & Batu Basalt",
    "gal.04": "Ruang Uap Kaca Kabut & Sauna Kayu",
    "gal.05": "Meja Perawatan Facial Botanical",
    "gal.06": "Bak Rendam Batu dengan Kelopak Melati",
    "gal.07": "Pantulan Tenang di Tepi Kolam Dalam",
    "gal.08": "Detail Lengkungan Cahaya Suite Privat",
    "gal.09": "Minyak Esensial & Batu Pijat Vulkanik",
    "gal.10": "Layanan Teh Herbal di Bangku Perak",
    "gal.11": "Mangkuk Serum Perak & Pipet Botanical",
    "gal.12": "Tekstur Air Melati & Pancuran Brushed Silver",

    // ABOUT
    "about.crumb": "Tentang Spa",
    "about.kicker": "Filosofi & Konsep Wellness",
    "about.title": "Ketenangan bukan kemewahan yang bising — ia lahir dari kesederhanaan.",
    "about.lead": "Santiara Spa hadir sebagai tempat beristirahat urban yang menghindari suara ramai, lampu menyilaukan, dan jadwal layanan yang terburu-buru.",
    "about.s1.kicker": "Cerita Ruang",
    "about.s1.title": "Terinspirasi keheningan malam dan kejernihan air.",
    "about.s1.p1": "Palet midnight navy, biru pucat, dan sentuhan perak sikat dipilih untuk membantu mata beristirahat segera sejak langkah pertama masuk. Garis lengkung plester dan pencahayaan tidak langsung menciptakan rasa aman tanpa terasa sempit.",
    "about.s1.p2": "Setiap keputusan operasional kami berpijak pada satu prinsip: jumlah slot tamu dijaga terbatas agar suhu ruang, wangi alami, dan kesiapan terapis selalu berada pada standar terbaik.",
    "about.v1.t": "Visi",
    "about.v1.p": "Menjadi ruang relaksasi kota yang konsisten menghadirkan jeda fisik dan ketenangan batin melalui standar kebersihan dan sentuhan yang tulus.",
    "about.v2.t": "Misi",
    "about.v2.p": "Menyediakan perawatan non-medis terukur, menjaga privasi setiap suite, dan merawat kenyamanan tamu dari kedatangan hingga kepulangan.",
    "about.v3.t": "Nilai Layanan",
    "about.v3.p": "Tenang, higienis, menghormati batas kenyamanan tamu, serta transparan dalam durasi maupun biaya perawatan.",
    "about.cta.title": "Kenali tim terapis dan standar perawatan kami.",
    "about.cta.btn": "Lihat Terapis & Keahlian",

    // TREATMENTS
    "treat.crumb": "Daftar Treatment",
    "treat.kicker": "Menu Perawatan Aktual",
    "treat.title": "Pilih perawatan sesuai kebutuhan tubuh dan waktu Anda.",
    "treat.lead": "Saring berdasarkan kategori massage, perawatan tubuh, facial botanical, atau ritual berendam. Klik kartu untuk melihat langkah lengkapnya.",
    "treat.f.all": "Semua",
    "treat.f.massage": "Massage",
    "treat.f.body": "Body Treatment",
    "treat.f.facial": "Facial",
    "treat.f.ritual": "Ritual",
    "treat.tbl.title": "Ringkasan Durasi & Tarif Demo",
    "treat.tbl.name": "Nama Treatment",
    "treat.tbl.cat": "Kategori",
    "treat.tbl.dur": "Durasi",
    "treat.tbl.area": "Area Fokus",
    "treat.tbl.price": "Tarif Demo*",

    // TREATMENT DETAIL
    "detail.crumb": "Detail Treatment",
    "detail.kicker": "Rincian Sesi & Langkah",
    "detail.title": "Pahami manfaat dan alur sebelum memilih jadwal.",
    "detail.spec.dur": "Durasi",
    "detail.spec.area": "Area Tubuh",
    "detail.spec.press": "Tingkat Tekanan",
    "detail.spec.cat": "Kategori",
    "detail.spec.price": "Tarif Demo*",
    "detail.ben.title": "Manfaat Utama",
    "detail.step.title": "Tahapan Perawatan",
    "detail.note.title": "Catatan Layanan",
    "detail.form.title": "Siapkan Permintaan Jadwal",
    "detail.form.sub": "Formulir demo frontend — tidak menyimpan ke database. Ringkasan siap diteruskan ke WhatsApp.",
    "detail.form.name": "Nama Lengkap",
    "detail.form.namePh": "Contoh: Rina Wijaya",
    "detail.form.phone": "Nomor WhatsApp",
    "detail.form.phonePh": "0812xxxxxxxx",
    "detail.form.date": "Tanggal Kunjungan",
    "detail.form.time": "Perkiraan Jam",
    "detail.form.guests": "Jumlah Tamu",
    "detail.form.note": "Preferensi / Catatan (opsional)",
    "detail.form.notePh": "Tekanan lembut, alergi minyak, atau ruang couple...",
    "detail.form.btn": "Siapkan Pesan WhatsApp",
    "detail.form.errReq": "Mohon lengkapi nama lengkap, nomor WhatsApp, dan tanggal kunjungan.",
    "detail.form.errPhone": "Nomor WhatsApp tidak valid (minimal 9 digit angka).",
    "detail.form.okTitle": "Ringkasan Permintaan Siap (Demo)",
    "detail.form.okDesc": "Data tidak dikirim ke server otomatis. Klik tombol berikut untuk melanjutkan melalui WhatsApp.",
    "detail.form.okBtn": "Kirim ke WhatsApp",

    // PACKAGES
    "pkg.crumb": "Paket Perawatan",
    "pkg.kicker": "Rangkaian Terkurasi (Demo)",
    "pkg.title": "Paket hemat untuk relaksasi pribadi maupun berdua.",
    "pkg.lead": "Seluruh paket di bawah merupakan contoh demo. Harga akhir, masa berlaku, dan ketentuan reservasi mengikuti kebijakan resmi Santiara Spa.",
    "pkg1.meta": "120 Menit · 1 Tamu",
    "pkg1.name": "Stillness Escape",
    "pkg1.price": "Rp 790.000",
    "pkg1.i1": "15 menit sesi uap herbal pembuka",
    "pkg1.i2": "60 menit Pijat Aromaterapi Santiara",
    "pkg1.i3": "45 menit Lulur Beras Putih & Rain Shower",
    "pkg1.i4": "Teh herbal hangat & kudapan ringan di lounge",
    "pkg2.meta": "150 Menit · 2 Tamu (Couple Suite)",
    "pkg2.name": "Sanctuary for Two",
    "pkg2.price": "Rp 1.650.000",
    "pkg2.i1": "Akses penuh Couple Suite tertutup 2,5 jam",
    "pkg2.i2": "90 menit Terapi Batu Basalt Hangat untuk berdua",
    "pkg2.i3": "30 menit berendam melati hangat di bak batu",
    "pkg2.i4": "Sajian teh bunga telang & handuk dingin penyegar",
    "pkg3.meta": "180 Menit · 1 Tamu",
    "pkg3.name": "Santiara Signature Reset",
    "pkg3.price": "Rp 1.180.000",
    "pkg3.i1": "90 menit Pijat Aromaterapi seluruh tubuh",
    "pkg3.i2": "60 menit Facial Botanical Hydrate",
    "pkg3.i3": "30 menit ritual rendam hangat melati",
    "pkg3.i4": "Akses lounge teh & konsultasi minyak pilihan",
    "pkg.cta": "Tanya Paket Ini",
    "pkg.terms.title": "Ketentuan Paket (Contoh Demo)",
    "pkg.terms.1": "Pemesanan paket disarankan minimal H-1 melalui WhatsApp resmi.",
    "pkg.terms.2": "Perubahan jam atau tanggal berlaku 1× maksimal 6 jam sebelum jadwal.",
    "pkg.terms.3": "Tarif demo tidak berlaku pada periode libur nasional tertentu tanpa konfirmasi.",
    "pkg.terms.4": "Keterlambatan hadir lebih dari 20 menit dapat menyesuaikan durasi sesi.",

    // THERAPISTS
    "ther.crumb": "Terapis & Keahlian",
    "ther.kicker": "Tim Praktisi (Profil Contoh Demo)",
    "ther.title": "Sentuhan terlatih yang menghormati ritme tubuh Anda.",
    "ther.lead": "Profil di bawah merupakan contoh representasi demo untuk menunjukkan spesialisasi dan standar kerja profesional. Ganti dengan data asli terapis saat publikasi.",
    "ther1.name": "Ayu Kartika",
    "ther1.role": "Senior Therapist · 8 Thn Pengalaman (Contoh)",
    "ther1.p": "Berfokus pada teknik pijat aromaterapi aliran panjang serta penanganan ketegangan bahu dan punggung atas.",
    "ther2.name": "Dewi Suryani",
    "ther2.role": "Body & Stone Specialist · 6 Thn Pengalaman (Contoh)",
    "ther2.p": "Ahli dalam pengaturan suhu batu basalt hangat, ritual lulur beras putih, dan urutan berendam herbal.",
    "ther3.name": "Ratri Wulandari",
    "ther3.role": "Facial Therapist · 5 Thn Pengalaman (Contoh)",
    "ther3.p": "Mendalami perawatan hidrasi botanical non-klinis serta pijat lembut drainase area wajah dan pelipis.",
    "ther4.name": "Sari Maharani",
    "ther4.role": "Guest Wellness Host · 4 Thn Pengalaman (Contoh)",
    "ther4.p": "Menangani konsultasi awal, pemilihan racikan minyak esensial, serta kenyamanan tamu di area tea lounge.",
    "ther.std.title": "Standar Profesional & Higienitas",
    "ther.s1.t": "Privasi Terjaga Penuh",
    "ther.s1.p": "Teknik draping linen rapi memastikan kenyamanan tamu di setiap tahapan sesi.",
    "ther.s2.t": "Sterilisasi Berkala",
    "ther.s2.p": "Ruangan, gagang pintu, batu basalt, serta mangkuk perawatan dibersihkan sebelum tamu berikutnya masuk.",
    "ther.s3.t": "Komunikasi Sopan & Tenang",
    "ther.s3.p": "Hanya berinteraksi seperlunya saat menanyakan tekanan dan suhu agar suasana hening terjaga.",

    // FACILITIES
    "fac.crumb": "Fasilitas Spa",
    "fac.kicker": "Ruang & Amenities Aktual",
    "fac.title": "Dirancang agar setiap perpindahan ruang terasa tenang.",
    "fac.lead": "Dari ruang suite privat hingga sudut teh hangat, seluruh area Santiara Spa dijaga bersih, minim kebisingan, dan beraroma lembut.",
    "fac.c1.m": "Individu & Pasangan",
    "fac.c1.t": "Suite Treatment Privat",
    "fac.c1.p": "Ruang tertutup berperedam suara dengan ranjang rendah berlapis linen katun biru pucat.",
    "fac.c2.m": "Kamar Mandi Dalam Suite",
    "fac.c2.t": "Rain Shower & Amenities",
    "fac.c2.p": "Pancuran air hangat bertekanan lembut lengkap dengan sabun botanical dan handuk tebal steril.",
    "fac.c3.m": "Area Termal",
    "fac.c3.t": "Sauna Kayu & Ruang Uap",
    "fac.c3.p": "Pemanasan lembut sebelum pijat untuk membantu tubuh lebih siap melepaskan rasa kaku.",
    "fac.c4.m": "Khas Ritual Signature",
    "fac.c4.t": "Bak Rendam Batu Melati",
    "fac.c4.p": "Bathtub batu abu lembut berpancuran brushed silver di ruang berplafon cahaya teduh.",
    "fac.c5.m": "Sebelum & Sesudah Sesi",
    "fac.c5.t": "Tea Lounge & Kolam Refleksi",
    "fac.c5.p": "Bangku lengkung dan layanan teh jahe-serai hangat untuk menenangkan transisi kembali ke aktivitas.",
    "fac.c6.m": "Kenyamanan Tamu",
    "fac.c6.t": "Loker Pribadi & Parkir",
    "fac.c6.p": "Penyimpanan barang pribadi berkunci, sandal spa bersih, dan akses parkir kendaraan mudah di lokasi.",
    "fac.gal.title": "Galeri Fasilitas Spa",

    // EXPERIENCE & CONTACT
    "exp.crumb": "Ritual & Kontak",
    "exp.kicker": "Alur Pengalaman & Lokasi",
    "exp.title": "Lima langkah tenang sejak tiba hingga pulang.",
    "exp.lead": "Kenali tahapan pengalaman di Santiara Spa, temukan peta lokasi Google Maps, dan hubungi kami untuk menjadwalkan kunjungan.",
    "exp.st1.t": "Kedatangan & Handuk Hangat",
    "exp.st1.p": "Tamu disambut tanpa antrean ramai, menerima handuk hangat aromatik, lalu diantar ke area lounge.",
    "exp.st2.t": "Konsultasi Singkat",
    "exp.st2.p": "Kami mencatat area tubuh yang tegang, preferensi tekanan pijat, dan pilihan racikan minyak esensial.",
    "exp.st3.t": "Persiapan Suite & Kaki",
    "exp.st3.p": "Waktu pribadi untuk berganti jubah mandi diikuti pembersihan kaki air hangat beraroma garam laut.",
    "exp.st4.t": "Sesi Treatment Utama",
    "exp.st4.p": "Perawatan berlangsung dengan pencahayaan rendah, suhu terukur, dan musik latar pelan yang tidak mengganggu.",
    "exp.st5.t": "Aftercare & Tea Lounge",
    "exp.st5.p": "Sesi ditutup dengan teh herbal hangat serta saran hidrasi ringan agar rasa rileks bertahan lebih lama.",
    "exp.loc.kicker": "Kontak & Peta Lokasi (Demo)",
    "exp.loc.title": "Kunjungi Santiara Spa.",
    "exp.loc.addrLbl": "Alamat Demo",
    "exp.loc.hoursLbl": "Jam Operasional",
    "exp.loc.waLbl": "WhatsApp Reservasi",
    "exp.loc.emailLbl": "Email Resmi",
    "exp.loc.mapBtn": "Buka Google Maps",
    "exp.form.title": "Kirim Pesan",
    "exp.form.sub": "Formulir demo frontend — tidak menyimpan ke database.",
    "exp.form.msg": "Pesan Anda",
    "exp.form.msgPh": "Tulis pilihan treatment, tanggal, atau pertanyaan Anda...",
    "exp.form.btn": "Validasi & Siapkan Pesan"
  },

  en: {
    // Global & Nav
    "skip.main": "Skip to main content",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.treatments": "Treatments",
    "nav.detail": "Detail",
    "nav.packages": "Packages",
    "nav.therapists": "Therapists",
    "nav.facilities": "Facilities",
    "nav.experience": "Ritual & Map",
    "nav.book": "Reserve",
    "nav.menuOpen": "Open navigation menu",
    "nav.menuClose": "Close navigation menu",
    "wa.float": "WhatsApp",
    "top.label": "Back to top",
    "wa.defaultMsg": "Hello Santiara Spa, I would like to inquire about treatment availability and booking.",

    // Common
    "common.viewDetail": "View Detail",
    "common.bookWa": "Inquire on WhatsApp",
    "common.prev": "Previous",
    "common.next": "Next",
    "common.close": "Close",
    "common.demoNote": "Rates, therapist profiles, reviews, and address shown here are illustrative demo data to be replaced with official owner info.",

    // Footer
    "footer.tagline": "A contemporary wellness spa in South Jakarta — centered on stillness, calm touch, and unhurried restorative rituals.",
    "footer.demoNote": "Portfolio demo website. Pricing, profiles, reviews, and contact details are sample placeholders.",
    "footer.colExplore": "Pages",
    "footer.colCare": "Care",
    "footer.colContact": "Contact & Hours",
    "footer.address": "Jl. Kemang Selatan Raya No. 48, South Jakarta 12730",
    "footer.hours": "Daily, 10:00 AM – 9:00 PM (last booking 7:30 PM)",
    "footer.rights": "© 2026 Santiara Spa. All rights reserved.",

    // Meta SEO
    "meta.home.title": "Santiara Spa — Contemporary Wellness Sanctuary in Jakarta",
    "meta.home.desc": "Santiara Spa offers aromatherapy massage, warm basalt therapy, botanical facials, and jasmine soaking rituals in a serene midnight navy setting.",
    "meta.about.title": "About the Spa — Santiara Spa",
    "meta.about.desc": "Explore the wellness philosophy, serene spatial design, vision, mission, and calm standards of Santiara Spa.",
    "meta.treatments.title": "Treatment Menu — Santiara Spa",
    "meta.treatments.desc": "Browse massage, body treatments, botanical facials, and soaking rituals with durations and indicative demo pricing.",
    "meta.detail.title": "Treatment Detail — Santiara Spa",
    "meta.detail.desc": "Detailed benefits, duration, ritual steps, body focus, rates, and WhatsApp schedule inquiry form.",
    "meta.packages.title": "Spa Packages — Santiara Spa",
    "meta.packages.desc": "Curated solo, couple, and signature packages with durations, inclusions, and sample terms.",
    "meta.therapists.title": "Therapists & Expertise — Santiara Spa",
    "meta.therapists.desc": "Meet our sample therapist profiles, areas of focus, hygiene protocol, and calm service standards.",
    "meta.facilities.title": "Spa Facilities — Santiara Spa",
    "meta.facilities.desc": "Private suites, rain showers, timber sauna, gentle steam room, tea lounge, and amenities at Santiara Spa.",
    "meta.experience.title": "Ritual Journey & Location — Santiara Spa",
    "meta.experience.desc": "Step-by-step arrival to aftercare journey, Google Maps location, inquiry form, and Santiara Spa contacts.",

    // HOME
    "home.hero.kicker": "Wellness Sanctuary · Kemang Selatan, Jakarta",
    "home.hero.title": "A quiet sanctuary to slow your breath and release fatigue.",
    "home.hero.lead": "Restorative bodywork, aromatherapy massage, and warm soaking rituals hosted inside serene private suites — unhurried and free from crowds.",
    "home.hero.ctaPrimary": "Explore Treatments",
    "home.hero.ctaSecondary": "Check Schedule",
    "home.stat1.val": "6 Rituals",
    "home.stat1.lbl": "Massage, Body, Facial & Soak",
    "home.stat2.val": "60–120 min",
    "home.stat2.lbl": "Dedicated Session Time",
    "home.stat3.val": "Private Suites",
    "home.stat3.lbl": "Solo & Couple Rooms",
    "home.stat4.val": "10:00–21:00",
    "home.stat4.lbl": "Open Daily (WIB)",

    "home.feat.kicker": "Featured Treatments",
    "home.feat.title": "Selected rituals to restore lightness and calm.",
    "home.feat.allBtn": "View All Treatments",

    "home.ben.kicker": "Why Santiara Spa",
    "home.ben.title": "Every spatial detail is calibrated for quiet rest.",
    "home.ben1.t": "True Private Suites",
    "home.ben1.p": "No thin curtains or shared cubicles. Every session takes place inside an acoustic enclosed suite with soft lighting.",
    "home.ben2.t": "Balanced Botanical Oils",
    "home.ben2.p": "Three measured botanical blends free from harsh perfumes, matched gently to your preference.",
    "home.ben3.t": "Sterilized Linens & Tools",
    "home.ben3.p": "Cotton linens, robes, and volcanic stones are refreshed and sanitized between every guest.",
    "home.ben4.t": "Unhurried Pacing",
    "home.ben4.p": "Every appointment includes a brief arrival check-in and quiet time in the tea lounge afterward.",

    "home.fac.kicker": "Spa Facilities",
    "home.fac.title": "Reflection pool, steam sauna, and calm tea lounge.",
    "home.fac.lead": "Guests may unwind with gentle heat therapy and herbal infusions before or after treatments so relief lingers longer.",
    "home.fac.btn": "View Spa Facilities",

    "home.promo.kicker": "Care Packages (Demo)",
    "home.promo.title": "Two unhurried hours together or solo signature resets.",
    "home.promo.lead": "Choose effortlessly from curated sequences ranging from 90-minute massages to couple jasmine soaking suites.",
    "home.promo.btn": "View Spa Packages",

    "home.gal.kicker": "Atmosphere Gallery",
    "home.gal.title": "Frames of suites, thermal spaces, and ritual details.",
    "home.gal.hint": "Click any photo to open the Lightbox viewer.",

    "home.rev.kicker": "Guest Notes (Demo Samples)",
    "home.rev.title": "Reflections after stepping away from the rush.",
    "rev1.q": "“The lighting is wonderfully soft and the room is truly quiet. My shoulders felt noticeably lighter after the 90-minute aromatherapy session.”",
    "rev1.a": "Nadia Prameswari",
    "rev1.r": "Signature Massage Guest · Jakarta (Sample)",
    "rev2.q": "“Appreciated how the therapist confirmed pressure first and kept the room silent throughout. The ginger tea was a thoughtful finish.”",
    "rev2.a": "Dimas Aryanto",
    "rev2.r": "Warm Stone Guest · Tangerang (Sample)",
    "rev3.q": "“Our couple suite felt calm and entirely private. From the warm foot rinse to the jasmine soak, everything flowed cleanly.”",
    "rev3.a": "Laras & Bima",
    "rev3.r": "Couple Suite Guests · Bekasi (Sample)",

    "home.faq.kicker": "Frequently Asked Questions",
    "home.faq.title": "Helpful details before your visit.",
    "faq1.q": "Do I need a reservation before visiting?",
    "faq1.a": "Reservations are strongly encouraged so a private suite and therapist are prepared for you. Message us on WhatsApp to check available slots.",
    "faq2.q": "How do I choose my massage pressure?",
    "faq2.a": "Prior to each session, your therapist checks in on sore areas, preferred pressure level, and essential oil choice.",
    "faq3.q": "Are couple treatment suites available?",
    "faq3.a": "Yes, we offer an enclosed Couple Suite with two treatment beds and a stone soaking tub for paired packages.",
    "faq4.q": "Does this website form confirm bookings automatically?",
    "faq4.a": "Not yet. This is a static frontend demo; forms validate your details and prepare a WhatsApp message for receptionist confirmation.",

    "home.cta.kicker": "Direct Inquiry",
    "home.cta.title": "Reserve a quiet pause this week.",
    "home.cta.lead": "Reach our team on WhatsApp to confirm open times or ask for treatment recommendations.",
    "home.cta.wa": "Chat on WhatsApp",
    "home.cta.map": "Location & Hours",

    // Gallery Captions
    "gal.01": "Reflection Pool & Midnight Navy Lounge",
    "gal.02": "Curved Arch Couple Treatment Suite",
    "gal.03": "Brushed Silver Aromatherapy Tray & Basalt Stones",
    "gal.04": "Misty Glass Steam Alcove & Timber Sauna",
    "gal.05": "Botanical Facial Care Station",
    "gal.06": "Stone Soaking Tub with Jasmine Petals",
    "gal.07": "Still Water Reflections at the Sanctuary",
    "gal.08": "Private Suite Warm Illuminated Arch",
    "gal.09": "Essential Oils & Volcanic Massage Stones",
    "gal.10": "Herbal Tea Service on Brushed Silver Bench",
    "gal.11": "Silver Serum Bowls & Botanical Droppers",
    "gal.12": "Jasmine Water Texture & Brushed Silver Faucet",

    // ABOUT
    "about.crumb": "About Spa",
    "about.kicker": "Wellness Philosophy & Concept",
    "about.title": "Stillness is not loud luxury — it lives in restraint.",
    "about.lead": "Santiara Spa was designed as a calm city retreat free from harsh lights, noisy corridors, and rushed appointments.",
    "about.s1.kicker": "Spatial Story",
    "about.s1.title": "Inspired by twilight calm and clear still water.",
    "about.s1.p1": "Midnight navy, pale blue, and brushed silver surfaces help your eyes settle the moment you step inside. Curved plaster walls and indirect lighting foster comfort without heaviness.",
    "about.s1.p2": "Every operational choice protects pace: limited daily appointments keep room warmth, natural scent, and therapist readiness consistently refined.",
    "about.v1.t": "Vision",
    "about.v1.p": "To be a dependable urban sanctuary offering physical ease and mental calm through cleanliness and sincere care.",
    "about.v2.t": "Mission",
    "about.v2.p": "Deliver measured non-medical bodywork, protect complete suite privacy, and guide every visit warmly from arrival to tea.",
    "about.v3.t": "Service Values",
    "about.v3.p": "Quiet, hygienic, respectful of guest boundaries, and transparent in duration and pricing.",
    "about.cta.title": "Meet our team and care standards.",
    "about.cta.btn": "View Therapists & Expertise",

    // TREATMENTS
    "treat.crumb": "Treatment Menu",
    "treat.kicker": "Actual Care Offerings",
    "treat.title": "Choose a ritual matched to your body and schedule.",
    "treat.lead": "Filter by massage, body treatment, botanical facial, or soaking ritual. Select any card for full step-by-step details.",
    "treat.f.all": "All",
    "treat.f.massage": "Massage",
    "treat.f.body": "Body Treatment",
    "treat.f.facial": "Facial",
    "treat.f.ritual": "Ritual",
    "treat.tbl.title": "Duration & Demo Rate Summary",
    "treat.tbl.name": "Treatment Name",
    "treat.tbl.cat": "Category",
    "treat.tbl.dur": "Duration",
    "treat.tbl.area": "Focus Area",
    "treat.tbl.price": "Demo Rate*",

    // TREATMENT DETAIL
    "detail.crumb": "Treatment Detail",
    "detail.kicker": "Session Breakdown & Steps",
    "detail.title": "Preview benefits and flow before booking.",
    "detail.spec.dur": "Duration",
    "detail.spec.area": "Body Area",
    "detail.spec.press": "Pressure Level",
    "detail.spec.cat": "Category",
    "detail.spec.price": "Demo Rate*",
    "detail.ben.title": "Key Benefits",
    "detail.step.title": "Ritual Steps",
    "detail.note.title": "Service Notes",
    "detail.form.title": "Prepare Schedule Request",
    "detail.form.sub": "Frontend demo form — no database storage. Summary forwards cleanly to WhatsApp.",
    "detail.form.name": "Full Name",
    "detail.form.namePh": "Example: Rina Wijaya",
    "detail.form.phone": "WhatsApp Number",
    "detail.form.phonePh": "0812xxxxxxxx",
    "detail.form.date": "Preferred Date",
    "detail.form.time": "Preferred Time",
    "detail.form.guests": "Guests",
    "detail.form.note": "Preferences / Notes (optional)",
    "detail.form.notePh": "Gentle pressure, oil sensitivity, or couple suite...",
    "detail.form.btn": "Prepare WhatsApp Message",
    "detail.form.errReq": "Please complete your full name, WhatsApp number, and preferred date.",
    "detail.form.errPhone": "Please enter a valid WhatsApp number (minimum 9 digits).",
    "detail.form.okTitle": "Request Summary Ready (Demo)",
    "detail.form.okDesc": "No data was stored on a server. Click below to continue on WhatsApp.",
    "detail.form.okBtn": "Send to WhatsApp",

    // PACKAGES
    "pkg.crumb": "Spa Packages",
    "pkg.kicker": "Curated Sequences (Demo)",
    "pkg.title": "Thoughtful packages for solo calm or time for two.",
    "pkg.lead": "All packages below are illustrative demo offers. Final pricing, validity, and terms follow official Santiara Spa policy.",
    "pkg1.meta": "120 Minutes · 1 Guest",
    "pkg1.name": "Stillness Escape",
    "pkg1.price": "Rp 790.000",
    "pkg1.i1": "15-minute warm herbal steam welcome",
    "pkg1.i2": "60-minute Santiara Aromatherapy Massage",
    "pkg1.i3": "45-minute White Rice Polish & Rain Shower",
    "pkg1.i4": "Warm herbal tea & light lounge snack",
    "pkg2.meta": "150 Minutes · 2 Guests (Couple Suite)",
    "pkg2.name": "Sanctuary for Two",
    "pkg2.price": "Rp 1.650.000",
    "pkg2.i1": "Full private Couple Suite access for 2.5 hours",
    "pkg2.i2": "90-minute Warm Basalt Stone Therapy for two",
    "pkg2.i3": "30-minute warm jasmine stone-tub soak",
    "pkg2.i4": "Butterfly-pea infusion & cooling towels",
    "pkg3.meta": "180 Minutes · 1 Guest",
    "pkg3.name": "Santiara Signature Reset",
    "pkg3.price": "Rp 1.180.000",
    "pkg3.i1": "90-minute full-body Aromatherapy Massage",
    "pkg3.i2": "60-minute Botanical Hydrate Facial",
    "pkg3.i3": "30-minute warm jasmine soaking ritual",
    "pkg3.i4": "Tea lounge access & custom oil consultation",
    "pkg.cta": "Inquire This Package",
    "pkg.terms.title": "Package Terms (Demo Sample)",
    "pkg.terms.1": "Booking at least 1 day prior via official WhatsApp is recommended.",
    "pkg.terms.2": "One complimentary reschedule permitted up to 6 hours before arrival.",
    "pkg.terms.3": "Demo rates exclude select public holiday blackout dates.",
    "pkg.terms.4": "Arrivals over 20 minutes late may adjust session duration accordingly.",

    // THERAPISTS
    "ther.crumb": "Therapists & Expertise",
    "ther.kicker": "Practitioner Team (Demo Sample)",
    "ther.title": "Trained touch that listens to your body’s pace.",
    "ther.lead": "Profiles below are illustrative demo entries showing specialties and professional standards. Replace with verified staff profiles before launch.",
    "ther1.name": "Ayu Kartika",
    "ther1.role": "Senior Therapist · 8 Yrs Experience (Sample)",
    "ther1.p": "Specializes in flowing aromatherapy massage and upper-back tension release.",
    "ther2.name": "Dewi Suryani",
    "ther2.role": "Body & Stone Specialist · 6 Yrs Experience (Sample)",
    "ther2.p": "Focused on balanced basalt stone warmth, rice polish rituals, and soaking prep.",
    "ther3.name": "Ratri Wulandari",
    "ther3.role": "Facial Therapist · 5 Yrs Experience (Sample)",
    "ther3.p": "Trained in gentle non-clinical botanical hydration and lymphatic facial touch.",
    "ther4.name": "Sari Maharani",
    "ther4.role": "Guest Wellness Host · 4 Yrs Experience (Sample)",
    "ther4.p": "Guides arrival check-ins, essential oil matching, and tea lounge hospitality.",
    "ther.std.title": "Professional & Hygiene Standards",
    "ther.s1.t": "Respectful Privacy",
    "ther.s1.p": "Careful linen draping maintains complete comfort at every stage of treatment.",
    "ther.s2.t": "Consistent Sanitization",
    "ther.s2.p": "Suites, handles, basalt stones, and mixing bowls are sanitized prior to each guest.",
    "ther.s3.t": "Calm Quiet Conduct",
    "ther.s3.p": "Minimal conversation limited to comfort checks so restful silence remains intact.",

    // FACILITIES
    "fac.crumb": "Spa Facilities",
    "fac.kicker": "Actual Spaces & Amenities",
    "fac.title": "Shaped so every transition between rooms feels calm.",
    "fac.lead": "From enclosed suites to our quiet tea lounge, every zone stays spotless, softly lit, and free of harsh scents.",
    "fac.c1.m": "Solo & Couple",
    "fac.c1.t": "Private Treatment Suites",
    "fac.c1.p": "Sound-softened enclosed rooms with low beds dressed in pale blue cotton linens.",
    "fac.c2.m": "In-Suite Bathrooms",
    "fac.c2.t": "Rain Shower & Amenities",
    "fac.c2.p": "Gentle warm rainfall showers paired with botanical cleansers and fresh thick towels.",
    "fac.c3.m": "Thermal Zone",
    "fac.c3.t": "Timber Sauna & Steam Room",
    "fac.c3.p": "Gentle pre-treatment warmth that prepares tense muscles to let go easily.",
    "fac.c4.m": "Signature Ritual",
    "fac.c4.t": "Stone Jasmine Soaking Tub",
    "fac.c4.p": "Matte grey carved soaking tub paired with brushed silver fixtures under soft overhead light.",
    "fac.c5.m": "Before & After",
    "fac.c5.t": "Tea Lounge & Reflection Pool",
    "fac.c5.p": "Curved seating and warm ginger-lemongrass tea easing your return to the day.",
    "fac.c6.m": "Guest Comfort",
    "fac.c6.t": "Private Lockers & Parking",
    "fac.c6.p": "Keyed personal storage, fresh spa slippers, and convenient on-site parking.",
    "fac.gal.title": "Spa Facilities Gallery",

    // EXPERIENCE & CONTACT
    "exp.crumb": "Ritual & Contact",
    "exp.kicker": "Journey Flow & Location",
    "exp.title": "Five calm steps from arrival to aftercare.",
    "exp.lead": "Preview the guest rhythm at Santiara Spa, explore our Google Maps pin, and reach out to arrange your visit.",
    "exp.st1.t": "Arrival & Warm Towel",
    "exp.st1.p": "Unrushed welcome free of crowded queues, paired with a warm aromatic towel in the lounge.",
    "exp.st2.t": "Brief Consultation",
    "exp.st2.p": "We note sore zones, preferred pressure level, and chosen botanical oil blend.",
    "exp.st3.t": "Suite & Foot Prep",
    "exp.st3.p": "Private time to change into a robe followed by a warm sea-salt foot cleansing ritual.",
    "exp.st4.t": "Core Treatment Session",
    "exp.st4.p": "Hosted under soft twilight illumination, measured temperature, and gentle ambient sound.",
    "exp.st5.t": "Aftercare & Tea Lounge",
    "exp.st5.p": "Concludes with warm herbal tea and light hydration notes so calm lasts beyond your visit.",
    "exp.loc.kicker": "Contact & Map Location (Demo)",
    "exp.loc.title": "Visit Santiara Spa.",
    "exp.loc.addrLbl": "Demo Address",
    "exp.loc.hoursLbl": "Opening Hours",
    "exp.loc.waLbl": "Reservation WhatsApp",
    "exp.loc.emailLbl": "Official Email",
    "exp.loc.mapBtn": "Open Google Maps",
    "exp.form.title": "Send a Message",
    "exp.form.sub": "Frontend demo form — no server database storage.",
    "exp.form.msg": "Your Message",
    "exp.form.msgPh": "Share preferred treatment, date, or questions...",
    "exp.form.btn": "Validate & Prepare Message"
  }
};
