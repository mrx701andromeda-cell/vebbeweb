/* ==========================================================================
   MORAE RESIDENCE — KAMUS BILINGUAL (ID / EN)
   Bahasa default: Bahasa Indonesia (id)
   Seluruh teks antarmuka, metadata dinamis, caption galeri, form, dan data
   kamar terhubung ke objek MORAE_I18N di bawah ini.
   ========================================================================== */

window.MORAE_CONFIG = {
  brandName: "Morae Residence",
  whatsappNumber: "6281234567890", // GANTI dengan nomor WA internasional tanpa tanda + atau spasi
  emailDemo: "reservasi@moraeresidence-demo.id",
  phoneDisplay: "+62 812-3456-7890",
  defaultLang: "id",
  storageKey: "morae_lang"
};

window.MORAE_ROOMS = {
  studio: {
    key: "studio",
    image: "02-kamar-signature.webp",
    gallery: ["02-kamar-signature.webp", "08-detail-tempat-tidur.webp", "07-lounge-resepsionis.webp"],
    price: "Rp 1.250.000",
    area: "32 m²",
    guests: { id: "2 Tamu", en: "2 Guests" },
    bed: { id: "1 King Bed (180 × 200 cm)", en: "1 King Bed (180 × 200 cm)" },
    view: { id: "Taman Courtyard", en: "Courtyard Garden" },
    name: { id: "Morae Studio King", en: "Morae Studio King" },
    category: "room",
    tagline: {
      id: "Kamar bergaya arsitektural tenang dengan panel kayu fluted dan jendela lantai ke langit-langit.",
      en: "A calm architectural room featuring fluted timber paneling and floor-to-ceiling windows."
    },
    desc: {
      id: "Dirancang untuk pelancong bisnis maupun pasangan yang mengutamakan istirahat berkualitas. Dilengkapi seprai linen katun oat, pencahayaan hangat terarah, meja kerja solid espresso, serta kamar mandi batu alam dengan rain shower.",
      en: "Designed for business travelers and couples seeking restful sleep. Dressed in unbleached oat cotton linen, warm directional lighting, a solid espresso writing desk, and a natural stone bathroom with rain shower."
    },
    amenities: {
      id: [
        "Wi-Fi serat optik kecepatan tinggi",
        "Sarapan pagi untuk 2 orang di Ruang Rimbun",
        "Smart TV 50 inci & Bluetooth audio",
        "Mesin kopi drip & teh daun lokal",
        "Akses kolam courtyard & studio kebugaran",
        "Kamar mandi rain shower & perlengkapan mandi botani"
      ],
      en: [
        "High-speed fiber Wi-Fi",
        "Daily breakfast for 2 at Ruang Rimbun",
        "50-inch Smart TV & Bluetooth audio",
        "Pour-over coffee & local loose-leaf tea",
        "Courtyard pool & fitness studio access",
        "Walk-in rain shower & botanical bath amenities"
      ]
    },
    policies: {
      id: [
        "Check-in pukul 14.00 WIB · Check-out pukul 12.00 WIB",
        "Kamar bebas rokok di seluruh area dalam ruangan",
        "Harga demo indikatif per malam, belum termasuk pajak & layanan",
        "Pembatalan gratis hingga 48 jam sebelum kedatangan (contoh kebijakan)"
      ],
      en: [
        "Check-in 2:00 PM · Check-out 12:00 PM",
        "Non-smoking across all indoor areas",
        "Indicative demo nightly rate before applicable tax & service",
        "Free cancellation up to 48 hours prior to arrival (sample policy)"
      ]
    }
  },
  garden: {
    key: "garden",
    image: "08-detail-tempat-tidur.webp",
    gallery: ["08-detail-tempat-tidur.webp", "02-kamar-signature.webp", "10-fasad-balkon-hotel.webp"],
    price: "Rp 1.480.000",
    area: "36 m²",
    guests: { id: "2 Tamu", en: "2 Guests" },
    bed: { id: "1 King atau 2 Twin Bed", en: "1 King or 2 Twin Beds" },
    view: { id: "Balkon Hijau & Kolam", en: "Green Balcony & Pool" },
    name: { id: "Courtyard Deluxe", en: "Courtyard Deluxe" },
    category: "room",
    tagline: {
      id: "Akses balkon pribadi menghadap dinding vegetasi lumut dan pantulan air kolam courtyard.",
      en: "Private balcony opening onto the moss botanical wall and quiet courtyard lap pool."
    },
    desc: {
      id: "Pilihan favorit tamu akhir pekan yang menginginkan cahaya pagi alami dan udara segar pegunungan kota. Pilihan konfigurasi King atau Twin memudahkan perjalanan rekan kerja maupun sahabat.",
      en: "A weekend favorite offering abundant morning daylight and crisp hillside air. Flexible King or Twin bed configuration suits both leisure stays and colleagues traveling together."
    },
    amenities: {
      id: [
        "Balkon duduk pribadi menghadap courtyard",
        "Wi-Fi serat optik kecepatan tinggi",
        "Sarapan pagi untuk 2 orang",
        "Minibar non-alkohol lokal (isi ulang 1×)",
        "Jubah mandi katun waffle & sandal linen",
        "Layanan kamar pukul 07.00–22.00 WIB"
      ],
      en: [
        "Private seated balcony overlooking the courtyard",
        "High-speed fiber Wi-Fi",
        "Daily breakfast for 2",
        "Curated local non-alcoholic minibar (1× refill)",
        "Waffle-weave cotton robes & linen slippers",
        "In-room dining from 7:00 AM to 10:00 PM"
      ]
    },
    policies: {
      id: [
        "Check-in pukul 14.00 WIB · Check-out pukul 12.00 WIB",
        "Tersedia opsi tempat tidur tambahan (biaya tambahan sesuai konfirmasi)",
        "Harga demo indikatif per malam, konfirmasi ketersediaan via WhatsApp",
        "Hewan peliharaan belum dapat diakomodasi (contoh kebijakan)"
      ],
      en: [
        "Check-in 2:00 PM · Check-out 12:00 PM",
        "Extra bed option available (surcharge upon confirmation)",
        "Indicative demo nightly rate, confirm availability via WhatsApp",
        "Pets are currently not accommodated (sample policy)"
      ]
    }
  },
  corner: {
    key: "corner",
    image: "03-suite-eksekutif.webp",
    gallery: ["03-suite-eksekutif.webp", "09-sudut-baca-suite.webp", "06-spa-sanctuary.webp"],
    price: "Rp 2.150.000",
    area: "54 m²",
    guests: { id: "3 Tamu", en: "3 Guests" },
    bed: { id: "1 King Bed + Sofa Lounge", en: "1 King Bed + Lounge Sofa" },
    view: { id: "Panorama Kota & Pepohonan", en: "City Trees & Corner View" },
    name: { id: "Morae Corner Suite", en: "Morae Corner Suite" },
    category: "suite",
    tagline: {
      id: "Suite sudut dua sisi kaca dengan ruang duduk bouclé oat dan rak baca kayu espresso.",
      en: "A dual-aspect corner suite with an oat bouclé living lounge and espresso timber library shelf."
    },
    desc: {
      id: "Menawarkan pemisahan nyaman antara ruang istirahat dan ruang terima tamu pribadi. Cocok untuk kunjungan eksekutif jangka menengah, perayaan intim, maupun tamu yang menikmati ruang lega.",
      en: "Thoughtfully separates the sleeping sanctuary from a private living lounge. Ideal for extended executive stays, quiet celebrations, or guests who appreciate architectural breathing room."
    },
    amenities: {
      id: [
        "Ruang tamu terpisah dengan sofa bouclé & meja walnut",
        "Prioritas check-in awal (tergantung ketersediaan)",
        "1× sesi afternoon tea di Ruang Rimbun",
        "Kamar mandi luas dengan bak rendam batu gelap",
        "Sarapan untuk 2 orang (di restoran atau in-room)",
        "Voucher diskon 15% perawatan di Morae Spa (contoh benefit)"
      ],
      en: [
        "Separate living lounge with bouclé sofa & walnut table",
        "Priority early check-in (subject to availability)",
        "1× afternoon tea session at Ruang Rimbun",
        "Spacious stone bathroom with deep soaking tub",
        "Breakfast for 2 (restaurant or in-room)",
        "15% spa treatment privilege at Morae Spa (sample benefit)"
      ]
    },
    policies: {
      id: [
        "Check-in pukul 14.00 WIB · Check-out pukul 12.00 WIB",
        "Maksimal 3 dewasa atau 2 dewasa & 1 anak",
        "Deposit jaminan dibayarkan saat kedatangan (contoh kebijakan)",
        "Perubahan tanggal diperbolehkan 1× minimal H-3"
      ],
      en: [
        "Check-in 2:00 PM · Check-out 12:00 PM",
        "Maximum 3 adults or 2 adults & 1 child",
        "Refundable security deposit upon arrival (sample policy)",
        "One complimentary date change at least 3 days prior"
      ]
    }
  },
  residence: {
    key: "residence",
    image: "09-sudut-baca-suite.webp",
    gallery: ["09-sudut-baca-suite.webp", "03-suite-eksekutif.webp", "12-ruang-relaksasi.webp"],
    price: "Rp 2.850.000",
    area: "72 m²",
    guests: { id: "4 Tamu", en: "4 Guests" },
    bed: { id: "1 King Bed + 2 Twin Bed", en: "1 King Bed + 2 Twin Beds" },
    view: { id: "Lantai Atas · Taman & Kota", en: "Upper Floor · Garden & City" },
    name: { id: "Family Residence Suite", en: "Family Residence Suite" },
    category: "family",
    tagline: {
      id: "Dua kamar tidur saling terhubung dengan area makan intim untuk keluarga atau rombongan kecil.",
      en: "Two interconnected bedrooms paired with an intimate dining lounge for families or small groups."
    },
    desc: {
      id: "Hadir di lantai atas Morae Residence untuk memberikan privasi dan ketenangan optimal. Dilengkapi dapur kering ringkas, koleksi buku seni pilihan, serta ruang mandi ganda agar seluruh anggota keluarga merasa seperti di rumah kedua.",
      en: "Situated on the upper floor of Morae Residence for quiet privacy. Complete with a compact pantry, curated art books, and dual bathroom facilities so families settle in effortlessly."
    },
    amenities: {
      id: [
        "2 kamar tidur + ruang duduk & meja makan 4 kursi",
        "Sarapan pagi untuk hingga 4 tamu",
        "Pantry ringkas (ketel elektrik, perangkat saji keramik)",
        "Parkir kendaraan prioritas gratis",
        "Akses penuh kolam courtyard & ruang relaksasi",
        "Set amenities keluarga ramah anak sesuai permintaan"
      ],
      en: [
        "2 bedrooms + living lounge & 4-seat dining table",
        "Daily breakfast for up to 4 guests",
        "Compact pantry (electric kettle & stoneware set)",
        "Complimentary priority parking",
        "Full access to courtyard pool & wellness lounge",
        "Family-friendly amenity set on request"
      ]
    },
    policies: {
      id: [
        "Check-in pukul 14.00 WIB · Check-out pukul 12.00 WIB",
        "Anak di bawah 6 tahun menginap gratis dengan ranjang eksisting",
        "Reservasi grup atau acara kecil wajib konfirmasi sebelumnya",
        "Harga demo indikatif per malam, konfirmasi akhir melalui tim reservasi"
      ],
      en: [
        "Check-in 2:00 PM · Check-out 12:00 PM",
        "Children under 6 stay free using existing bedding",
        "Small gatherings or group bookings require prior confirmation",
        "Indicative demo nightly rate, final confirmation via reservation desk"
      ]
    }
  }
};

window.MORAE_I18N = {
  id: {
    // Global Navigation & Chrome
    "skip.main": "Loncat ke konten utama",
    "nav.home": "Beranda",
    "nav.about": "Tentang",
    "nav.rooms": "Kamar",
    "nav.detail": "Detail",
    "nav.facilities": "Fasilitas",
    "nav.dining": "Dining",
    "nav.packages": "Paket",
    "nav.experience": "Pengalaman",
    "nav.reserve": "Reservasi",
    "nav.menuOpen": "Buka menu navigasi",
    "nav.menuClose": "Tutup menu navigasi",
    "wa.float": "WhatsApp",
    "top.label": "Kembali ke atas",
    "wa.defaultMsg": "Halo Morae Residence, saya ingin menanyakan ketersediaan kamar dan informasi reservasi.",

    // Horizontal Category Strip
    "strip.rooms": "Tipe Kamar",
    "strip.detail": "Detail Suite",
    "strip.facilities": "Kolam & Spa",
    "strip.dining": "Restoran & Kopi",
    "strip.packages": "Paket Menginap",
    "strip.experience": "Aktivitas & Lokasi",

    // Common UI Labels
    "common.viewDetail": "Lihat Detail",
    "common.bookWa": "Tanya via WhatsApp",
    "common.perNight": "/ malam",
    "common.demoNote": "Data demo indikatif — bukan sistem pemesanan otomatis aktif.",
    "common.prev": "Sebelumnya",
    "common.next": "Berikutnya",
    "common.close": "Tutup",

    // Footer
    "footer.tagline": "Hotel butik urban berkarakter arsitektur tenang dengan sentuhan material alam, taman courtyard, dan layanan hangat di Bandung Utara.",
    "footer.demoNotice": "Website ini merupakan demo portofolio. Alamat, harga, testimoni, dan nomor kontak adalah contoh ilustrasi yang perlu diganti data resmi klien.",
    "footer.colPages": "Halaman Utama",
    "footer.colStay": "Akomodasi & Layanan",
    "footer.colContact": "Kontak & Lokasi",
    "footer.address": "Jl. Ciumbuleuit Tengah No. 48, Cidadap, Bandung 40142",
    "footer.hours": "Resepsionis 24 jam · Check-in 14.00 · Check-out 12.00 WIB",
    "footer.rights": "© 2026 Morae Residence. Hak cipta dilindungi.",
    "footer.socialNote": "Instagram · Facebook · WhatsApp",

    // SEO Meta Titles & Descriptions
    "meta.home.title": "Morae Residence — Hotel Butik Urban Modern di Bandung Utara",
    "meta.home.desc": "Morae Residence adalah hotel butik urban bergaya arsitektur tenang dengan 4 kategori kamar, kolam courtyard, restoran Ruang Rimbun, dan spa sanctuary.",
    "meta.about.title": "Tentang Kami — Morae Residence",
    "meta.about.desc": "Kenali profil, filosofi hospitality, cerita arsitektur, visi misi, serta keunggulan layanan Morae Residence.",
    "meta.rooms.title": "Tipe Kamar & Suite — Morae Residence",
    "meta.rooms.desc": "Jelajahi 4 kategori kamar dan suite Morae Residence lengkap dengan kapasitas, luas ruang, konfigurasi tempat tidur, dan harga indikatif.",
    "meta.detail.title": "Detail Kamar — Morae Residence",
    "meta.detail.desc": "Informasi lengkap foto, fasilitas, spesifikasi tempat tidur, kebijakan menginap, dan reservasi WhatsApp untuk kamar Morae Residence.",
    "meta.facilities.title": "Fasilitas Hotel — Morae Residence",
    "meta.facilities.desc": "Kolam courtyard, spa sanctuary, studio kebugaran, ruang rapat intim, dan area parkir aman di Morae Residence.",
    "meta.dining.title": "Restoran & Dining — Morae Residence",
    "meta.dining.desc": "Menu sarapan, hidangan sepanjang hari, bar kopi artisan, serta layanan kamar di restoran Ruang Rimbun Morae Residence.",
    "meta.packages.title": "Paket Menginap — Morae Residence",
    "meta.packages.desc": "Pilihan paket menginap akhir pekan, perjalanan bisnis, dan retreat tenang beserta benefit, periode, dan ketentuan demo.",
    "meta.experience.title": "Pengalaman, Aktivitas & Kontak — Morae Residence",
    "meta.experience.desc": "Rekomendasi aktivitas properti, destinasi sekitar, informasi kontak, WhatsApp reservasi, dan peta lokasi Morae Residence.",

    // HOME PAGE (index.html)
    "home.hero.kicker": "Hotel Butik Urban · Bandung Utara",
    "home.hero.title": "Ruang menginap tenang di antara beton hangat dan taman lumut.",
    "home.hero.lead": "Morae Residence menghadirkan pengalaman hotel kota yang terkurasi: proporsi ruang jujur, material batu travertine dan kayu espresso, serta ketenangan yang jarang ditemui di pusat aktivitas.",
    "home.hero.ctaPrimary": "Jelajahi Tipe Kamar",
    "home.hero.ctaSecondary": "Tanya Ketersediaan",
    "home.hero.caption": "Lobby utama dengan meja resepsionis walnut & dinding plester moss green.",
    "home.fact1.val": "38",
    "home.fact1.lbl": "Kamar & Suite (data demo)",
    "home.fact2.val": "14.00",
    "home.fact2.lbl": "Check-in · Check-out 12.00 WIB",
    "home.fact3.val": "18 m",
    "home.fact3.lbl": "Kolam Courtyard Air Hangat",
    "home.fact4.val": "24 Jam",
    "home.fact4.lbl": "Resepsionis & Bantuan Tamu",

    "home.bento.kicker": "01. Keunggulan Utama",
    "home.bento.title": "Dirancang untuk istirahat yang sungguh-sungguh terasa.",
    "home.bento.sub": "Setiap sudut properti menghindari keramaian visual. Yang tersisa hanya cahaya alami, akustik tenang, dan layanan yang hadir tepat waktu.",
    "home.bento1.num": "01",
    "home.bento1.title": "Arsitektur Courtyard Bernapas",
    "home.bento1.text": "Bangunan bertingkat rendah yang melingkupi taman lumut vertikal dan kolam renang tenang di tengah properti, melindungi tamu dari kebisingan jalan utama.",
    "home.bento2.num": "02",
    "home.bento2.title": "Material Jujur & Akustik Kedap",
    "home.bento2.text": "Dinding plester hangat, linen katun unbleached, dan kaca ganda menjaga kualitas tidur dari pagi hingga malam.",
    "home.bento3.num": "03",
    "home.bento3.title": "Ruang Rimbun All-Day Dining",
    "home.bento3.text": "Sarapan bergaya kurasi dan bar kopi sangrai lokal yang terbuka langsung ke teras taman.",
    "home.bento4.num": "04",
    "home.bento4.title": "Akses Mudah ke Pusat Kreatif",
    "home.bento4.text": "Berada di koridor sejuk Ciumbuleuit Tengah, berjarak 12–20 menit berkendara dari galeri, kafe, dan sentra bisnis kota.",

    "home.rooms.kicker": "02. Akomodasi Pilihan",
    "home.rooms.title": "Empat kategori kamar dengan karakter ruang berbeda.",
    "home.rooms.allBtn": "Lihat Semua Tipe Kamar",

    "home.offer.kicker": "03. Penawaran Menginap",
    "home.offer.title": "Rencanakan jeda singkat lebih hemat dan terencana.",
    "home.offer.desc": "Nikmati paket akhir pekan termasuk sarapan untuk 2 orang, voucher kopi sore, serta late check-out berdasarkan ketersediaan.",
    "home.offer.meta": "Berlaku untuk reservasi langsung melalui WhatsApp (contoh promo demo)",
    "home.offer.cta": "Lihat Paket Menginap",

    "home.gallery.kicker": "04. Galeri Properti",
    "home.gallery.title": "Potret suasana kamar, kolam, restoran, dan sudut relaksasi.",
    "home.gallery.hint": "Klik foto mana pun untuk memperbesar tampilan Lightbox.",

    "home.testi.kicker": "05. Ulasan Tamu (Contoh Demo)",
    "home.testi.title": "Catatan pengalaman tamu yang menginap bersama kami.",
    "home.testi1.quote": "“Pencahayaan kamar dan ketenangan courtyard-nya membuat perjalanan kerja dua malam terasa jauh lebih rileks. Kopi pagi di Ruang Rimbun juga sangat berkesan.”",
    "home.testi1.author": "Nadia Prameswari",
    "home.testi1.role": "Arsitek Interior · Jakarta (Ulasan contoh)",
    "home.testi2.quote": "“Kami menginap di Family Residence Suite bersama dua anak. Ruang duduknya lega, bersih, dan staf resepsionis sangat sigap membantu kebutuhan perjalanan.”",
    "home.testi2.author": "Bima Santosa",
    "home.testi2.role": "Konsultan Bisnis · Surabaya (Ulasan contoh)",
    "home.testi3.quote": "“Bukan hotel generik yang bising. Material kayu dan batu alamnya terasa hangat, kolamnya rapi, dan lokasinya memudahkan akses ke area utara kota.”",
    "home.testi3.author": "Clara Wijaya",
    "home.testi3.role": "Kurator Seni · Yogyakarta (Ulasan contoh)",

    "home.faq.kicker": "06. Pertanyaan Umum",
    "home.faq.title": "Informasi penting sebelum kedatangan Anda.",
    "faq1.q": "Bagaimana cara melakukan reservasi di Morae Residence?",
    "faq1.a": "Pada versi demo ini, reservasi diarahkan langsung melalui tombol WhatsApp atau formulir pertanyaan di halaman ini dan halaman Pengalaman & Kontak. Tim reservasi akan mengonfirmasi ketersediaan dan total biaya.",
    "faq2.q": "Pukul berapa waktu check-in dan check-out?",
    "faq2.a": "Check-in standar dimulai pukul 14.00 WIB dan check-out hingga pukul 12.00 WIB. Permintaan check-in awal atau check-out lebih siang bergantung pada ketersediaan kamar hari tersebut.",
    "faq3.q": "Apakah tarif sudah termasuk sarapan dan fasilitas kolam?",
    "faq3.a": "Ya, seluruh kategori kamar pada paket demo ini sudah mencakup sarapan pagi di restoran Ruang Rimbun serta akses kolam courtyard dan studio kebugaran.",
    "faq4.q": "Apakah tersedia area parkir untuk tamu menginap?",
    "faq4.a": "Tersedia area parkir bawah tanah dan valet terbatas khusus tamu menginap serta pengunjung restoran (konfirmasi terlebih dahulu untuk rombongan).",

    "home.cta.kicker": "07. Reservasi & Lokasi",
    "home.cta.title": "Siap menjadwalkan masa menginap berikutnya?",
    "home.cta.lead": "Hubungi meja reservasi kami melalui WhatsApp untuk pengecekan tanggal, permintaan khusus, atau kebutuhan rombongan.",
    "home.cta.wa": "Chat Reservasi WhatsApp",
    "home.cta.exp": "Panduan Lokasi & Kontak",

    // Gallery Captions (12 photos mapped cleanly)
    "gal.01": "Lobby Utama & Meja Resepsionis Walnut",
    "gal.02": "Kamar Morae Studio King",
    "gal.03": "Ruang Tamu Morae Corner Suite",
    "gal.04": "Kolam Renang Courtyard & Taman Vertikal",
    "gal.05": "Restoran All-Day Dining Ruang Rimbun",
    "gal.06": "Morae Spa Sanctuary & Bak Batu Alam",
    "gal.07": "Sudut Duduk Lounge Resepsionis",
    "gal.08": "Detail Linen Oat & Lampu Keramik",
    "gal.09": "Rak Buku & Sudut Baca Suite",
    "gal.10": "Fasad Balkon Kaca & Arsitektur Hotel",
    "gal.11": "Bar Kopi Artisan & Lampu Kuningan",
    "gal.12": "Ruang Relaksasi & Cahaya Alami",

    // ABOUT PAGE (pages/tentang.html)
    "about.crumb": "Tentang Hotel",
    "about.kicker": "Profil & Cerita Properti",
    "about.title": "Ketenangan arsitektural yang dibangun dengan ritme kota.",
    "about.lead": "Morae Residence lahir dari gagasan sederhana: hotel bisnis dan rekreasi tidak harus terasa kaku atau berisik. Kami merancang hunian sementara yang memadukan presisi ruang urban dengan kesejukan taman dalam ruang.",
    "about.story.kicker": "01. Latar Belakang",
    "about.story.title": "Dari studi proporsi menuju rumah singgah berkarakter.",
    "about.story.p1": "Terletak di lereng hijau Ciumbuleuit Tengah, Morae Residence dirancang dengan pendekatan neo-brutalist hangat. Struktur beton ekspos berpadu dengan batu travertine oat, kayu walnut espresso, serta vegetasi lumut yang meredam suara dan suhu udara secara alami.",
    "about.story.p2": "Dengan kapasitas terbatas hanya 38 kamar dan suite (data ilustrasi demo), setiap tamu mendapatkan ruang gerak lega serta pelayanan personal sejak penyambutan di lobby hingga keberangkatan.",
    "about.vision.kicker": "02. Visi & Misi",
    "about.vision.title": "Menjadi pilihan utama bagi tamu yang menghargai desain jujur dan layanan tulus.",
    "about.vision.card1t": "Visi",
    "about.vision.card1p": "Menghadirkan standar akomodasi butik urban yang tenang, berkelanjutan, dan relevan bagi pelancong modern Indonesia maupun mancanegara.",
    "about.vision.card2t": "Misi",
    "about.vision.card2p": "Menjaga kualitas ruang melalui perawatan material alami, menyajikan kuliner berbasis bahan lokal musiman, dan membangun tim hospitality yang sigap serta hangat.",
    "about.values.kicker": "03. Nilai Layanan",
    "about.values.title": "Empat prinsip yang memandu setiap detail kunjungan.",
    "about.v1.t": "Ketenangan Terjaga",
    "about.v1.p": "Akustik ruang, pencahayaan malam lembut, serta pengaturan jumlah tamu agar suasana properti selalu kondusif untuk beristirahat.",
    "about.v2.t": "Material Terawat",
    "about.v2.p": "Linen katun oat yang dicuci lembut, kayu solid terawat, serta produk mandi botani dengan aroma ringan tanpa pewangi tajam.",
    "about.v3.t": "Kehangatan Tanpa Berlebihan",
    "about.v3.p": "Tim resepsionis dan concierge membantu kebutuhan Anda dengan sopan, jelas, dan cepat tanpa protokol yang menyulitkan.",
    "about.v4.t": "Dekat dengan Konteks Lokal",
    "about.v4.p": "Bekerja sama dengan pemanggang kopi, pengrajin keramik, serta petani sayur lokal di sekitar Bandung Utara sebagai bagian dari pengalaman menginap.",
    "about.cta.title": "Ingin melihat langsung ruang menginap kami?",
    "about.cta.btn": "Lihat Daftar Tipe Kamar",

    // ROOMS PAGE (pages/tipe-kamar.html)
    "rooms.crumb": "Tipe Kamar",
    "rooms.kicker": "Akomodasi Morae Residence",
    "rooms.title": "Pilih ruang istirahat sesuai ritme perjalanan Anda.",
    "rooms.lead": "Seluruh kamar dilengkapi Wi-Fi serat optik, sarapan di Ruang Rimbun, dan akses penuh ke kolam courtyard. Gunakan filter kategori untuk membandingkan ukuran dan kapasitas.",
    "rooms.filter.all": "Semua Kategori",
    "rooms.filter.room": "Kamar",
    "rooms.filter.suite": "Suite",
    "rooms.filter.family": "Keluarga",
    "rooms.empty": "Tidak ada kamar pada kategori ini.",
    "rooms.table.title": "Ringkasan Perbandingan Kamar",
    "rooms.table.colName": "Kategori",
    "rooms.table.colArea": "Luas",
    "rooms.table.colCap": "Kapasitas",
    "rooms.table.colBed": "Tempat Tidur",
    "rooms.table.colRate": "Tarif Indikatif*",
    "rooms.table.note": "*Seluruh tarif di atas adalah data demo untuk demonstrasi desain. Konfirmasi harga akhir mengikuti tanggal menginap dan kebijakan resmi klien.",

    // ROOM DETAIL PAGE (pages/detail-kamar.html)
    "detail.crumb": "Detail Kamar",
    "detail.kicker": "Spesifikasi Lengkap Kamar",
    "detail.title": "Jelajahi detail ruang, fasilitas, dan kebijakan menginap.",
    "detail.switchLabel": "Pilih Kamar:",
    "detail.spec.area": "Luas Kamar",
    "detail.spec.guests": "Kapasitas",
    "detail.spec.bed": "Konfigurasi Tempat Tidur",
    "detail.spec.view": "Arah Pandang",
    "detail.spec.rate": "Tarif Demo Indikatif",
    "detail.amenities.title": "Fasilitas Termasuk",
    "detail.policies.title": "Kebijakan Menginap (Contoh)",
    "detail.form.title": "Cek Ketersediaan Kamar",
    "detail.form.sub": "Formulir demonstrasi frontend — tidak menyimpan data ke database. Setelah validasi, Anda dapat meneruskan ringkasan langsung ke WhatsApp.",
    "detail.form.name": "Nama Lengkap",
    "detail.form.namePh": "Contoh: Dimas Aditya",
    "detail.form.phone": "Nomor WhatsApp",
    "detail.form.phonePh": "0812xxxxxxxx",
    "detail.form.checkin": "Tanggal Check-in",
    "detail.form.nights": "Jumlah Malam",
    "detail.form.guests": "Jumlah Tamu",
    "detail.form.note": "Catatan Khusus (opsional)",
    "detail.form.notePh": "Permintaan lantai tinggi, twin bed, atau jam tiba...",
    "detail.form.submit": "Siapkan Pesan Reservasi",
    "detail.form.errRequired": "Mohon lengkapi nama lengkap, nomor WhatsApp, dan tanggal check-in.",
    "detail.form.errPhone": "Mohon masukkan nomor WhatsApp yang valid (minimal 9 digit angka).",
    "detail.form.okTitle": "Ringkasan Pertanyaan Siap Dikirim (Demo)",
    "detail.form.okDesc": "Data tidak dikirim ke server otomatis. Klik tombol di bawah untuk membuka WhatsApp dengan detail pilihan Anda.",
    "detail.form.okWa": "Kirim Ringkasan ke WhatsApp",

    // FACILITIES PAGE (pages/fasilitas.html)
    "fac.crumb": "Fasilitas Hotel",
    "fac.kicker": "Ruang Bersama & Layanan",
    "fac.title": "Fasilitas yang mendukung ritme istirahat dan produktivitas.",
    "fac.lead": "Dari kolam renang air hangat di tengah courtyard hingga ruang spa sunyi dan area kerja bersama, seluruh fasilitas dirancang agar mudah diakses dan tidak pernah terasa sesak.",
    "fac.f1.title": "Kolam Renang Courtyard",
    "fac.f1.meta": "06.00 – 20.00 WIB · Lantai Dasar",
    "fac.f1.desc": "Kolam lintasan sepanjang 18 meter berbingkai dinding vegetasi lumut dan dek kayu espresso dengan handuk katun oat siap pakai.",
    "fac.f2.title": "Morae Spa Sanctuary",
    "fac.f2.meta": "10.00 – 21.00 WIB · Dengan Reservasi",
    "fac.f2.desc": "Ruang terapi privat berbalut plester kapur hangat, bak rendam batu alam, serta pilihan pijat relaksasi aromaterapi botani.",
    "fac.f3.title": "Ruang Rapat & Acara Intim",
    "fac.f3.meta": "Kapasitas hingga 24 orang · Lantai 2",
    "fac.f3.desc": "Dilengkapi layar presentasi, pencahayaan alami, papan tulis akustik, serta opsi jamuan kopi dan makan siang dari Ruang Rimbun.",
    "fac.f4.title": "Studio Kebugaran Ringkas",
    "fac.f4.meta": "06.00 – 22.00 WIB · Khusus Tamu",
    "fac.f4.desc": "Peralatan kardio modern, area beban bebas, matras peregangan, dan air infus botani dingin untuk menjaga rutinitas kebugaran Anda.",
    "fac.f5.title": "Lounge Lobby & Area Baca",
    "fac.f5.meta": "Buka 24 Jam · Lantai Dasar",
    "fac.f5.desc": "Sofa modular nyaman di sisi jendela besar, stopkontak tersembunyi, dan kurasi majalah arsitektur serta buku seni.",
    "fac.f6.title": "Parkir Aman & Valet Terbatas",
    "fac.f6.meta": "Buka 24 Jam · Area Basement",
    "fac.f6.desc": "Area parkir tertutup berpenjaga 24 jam dengan akses lift langsung menuju lobby resepsionis dan lantai kamar.",
    "fac.gallery.title": "Dokumentasi Ruang & Fasilitas",

    // DINING PAGE (pages/restoran.html)
    "dining.crumb": "Restoran & Dining",
    "dining.kicker": "Kuliner & Bar Kopi",
    "dining.title": "Ruang Rimbun: dapur musiman, kopi lokal, dan suasana taman.",
    "dining.lead": "Terbuka untuk tamu menginap maupun pengunjung umum. Kami menyajikan hidangan Indonesia modern dan klasik yang diolah segar setiap hari.",
    "dining.h1.title": "Sarapan Kurasi",
    "dining.h1.meta": "06.30 – 10.30 WIB",
    "dining.h1.desc": "Pilihan hidangan hangat a la carte dipadukan meja roti artisan, buah musiman, dan jus peras segar.",
    "dining.h2.title": "All-Day Dining & Kopi",
    "dining.h2.meta": "11.00 – 22.00 WIB",
    "dining.h2.desc": "Makan siang bisnis, sore santai di bar espresso, hingga makan malam intim menghadap courtyard.",
    "dining.h3.title": "Layanan Kamar (In-Room)",
    "dining.h3.meta": "07.00 – 22.00 WIB",
    "dining.h3.desc": "Nikmati menu pilihan langsung di kamar atau balkon pribadi Anda tanpa biaya pengantaran tambahan (contoh demo).",
    "dining.menu.kicker": "Menu Ringkas (Contoh)",
    "dining.menu.title": "Jelajahi hidangan pilihan kami.",
    "dining.tab.breakfast": "Sarapan",
    "dining.tab.allday": "Hidangan Utama",
    "dining.tab.drinks": "Kopi & Teh",
    "dining.cta.title": "Ingin memesan meja atau layanan kamar?",
    "dining.cta.btn": "Reservasi Meja via WhatsApp",

    // PACKAGES PAGE (pages/paket.html)
    "pkg.crumb": "Paket Menginap",
    "pkg.kicker": "Penawaran Terkurasi",
    "pkg.title": "Paket menginap untuk akhir pekan, bekerja tenang, atau momen spesial.",
    "pkg.lead": "Seluruh paket di bawah adalah penawaran ilustratif demo. Detail periode, harga, dan kuota dapat disesuaikan penuh dengan program promosi aktual hotel.",
    "pkg1.name": "Weekend Moss Retreat",
    "pkg1.meta": "2 Hari 1 Malam · Berlaku Jumat–Minggu",
    "pkg1.price": "Rp 1.390.000",
    "pkg1.b1": "Menginap di Morae Studio King atau Courtyard Deluxe",
    "pkg1.b2": "Sarapan pagi untuk 2 orang di Ruang Rimbun",
    "pkg1.b3": "1× sesi afternoon tea & kue artisan sore",
    "pkg1.b4": "Late check-out hingga pukul 14.00 WIB (sesuai ketersediaan)",
    "pkg2.name": "Quiet Workcation 3D2N",
    "pkg2.meta": "3 Hari 2 Malam · Senin–Kamis",
    "pkg2.price": "Rp 2.250.000",
    "pkg2.b1": "2 malam di Morae Studio King dengan meja kerja optimal",
    "pkg2.b2": "Sarapan harian untuk 1–2 orang + 2 voucher kopi",
    "pkg2.b3": "Laundry ringan 4 potong per masa menginap",
    "pkg2.b4": "Akses ruang duduk tenang & Wi-Fi prioritas",
    "pkg3.name": "Suite Sanctuary & Spa",
    "pkg3.meta": "2 Hari 1 Malam · Setiap Hari",
    "pkg3.price": "Rp 2.650.000",
    "pkg3.b1": "1 malam di Morae Corner Suite dengan bak rendam batu",
    "pkg3.b2": "1× perawatan pijat relaksasi 60 menit untuk 2 orang",
    "pkg3.b3": "Sarapan di restoran atau langsung di suite",
    "pkg3.b4": "Minibar lokal pelengkap tanpa biaya tambahan",
    "pkg.terms.title": "Syarat & Ketentuan Umum (Contoh Demo)",
    "pkg.terms.1": "Pemesanan dilakukan langsung melalui WhatsApp resmi hotel dengan menyebutkan nama paket.",
    "pkg.terms.2": "Harga demo belum termasuk pajak pemerintah & biaya layanan yang berlaku.",
    "pkg.terms.3": "Tidak berlaku pada periode libur nasional / high season kecuali dinyatakan khusus.",
    "pkg.terms.4": "Perubahan jadwal maksimal 1× hingga 72 jam sebelum tanggal kedatangan.",
    "pkg.cta": "Tanyakan Paket Ini",

    // EXPERIENCES & CONTACT PAGE (pages/pengalaman.html)
    "exp.crumb": "Pengalaman & Kontak",
    "exp.kicker": "Aktivitas, Area Sekitar & Lokasi",
    "exp.title": "Jelajahi suasana sekitar properti dan hubungi tim kami.",
    "exp.lead": "Temukan pilihan aktivitas santai selama menginap, titik menarik di sekitar Bandung Utara, serta akses langsung ke peta lokasi dan kontak resmi Morae Residence.",
    "exp.act.kicker": "01. Aktivitas & Layanan Tambahan",
    "exp.act.title": "Pengalaman terkurasi di dalam maupun luar properti.",
    "exp.a1.t": "Sesi Seduh Kopi Pagi",
    "exp.a1.m": "Setiap Sabtu · 08.30 WIB",
    "exp.a1.p": "Kenali karakter biji kopi Jawa Barat bersama barista Ruang Rimbun langsung di bar espresso courtyard.",
    "exp.a2.t": "Yoga & Peregangan Taman",
    "exp.a2.m": "Setiap Minggu · 07.00 WIB",
    "exp.a2.p": "Kelas ringan berdurasi 45 menit di tepi kolam courtyard untuk mengawali pagi dengan rileks.",
    "exp.a3.t": "Antar-Jemput Stasiun & Bandara",
    "exp.a3.m": "Berdasarkan Permintaan",
    "exp.a3.p": "Layanan mobil privat menuju Stasiun Bandung atau titik transit utama dengan jadwal terkonfirmasi.",
    "exp.a4.t": "Panduan Jalan Kaki Arsitektur",
    "exp.a4.m": "Peta Cetak Gratis",
    "exp.a4.p": "Dapatkan peta rute pilihan menuju kafe independen, galeri seni, dan ruang hijau di sekitar Ciumbuleuit.",
    "exp.contact.kicker": "02. Kontak & Peta Lokasi",
    "exp.contact.title": "Temukan kami di Bandung Utara.",
    "exp.contact.addrLbl": "Alamat Properti (Demo)",
    "exp.contact.waLbl": "WhatsApp Reservasi (Demo)",
    "exp.contact.emailLbl": "Email Resmi (Demo)",
    "exp.contact.hoursLbl": "Operasional",
    "exp.contact.socialLbl": "Media Sosial (Demo)",
    "exp.contact.mapBtn": "Buka di Google Maps",
    "exp.form.title": "Kirim Pertanyaan Umum",
    "exp.form.sub": "Formulir demo frontend — menampilkan ringkasan validasi tanpa penyimpanan server.",
    "exp.form.subject": "Topik Pertanyaan",
    "exp.form.msg": "Pesan Anda",
    "exp.form.msgPh": "Tulis rencana tanggal, jumlah tamu, atau pertanyaan lainnya...",
    "exp.form.submit": "Validasi & Siapkan Pesan"
  },

  en: {
    // Global Navigation & Chrome
    "skip.main": "Skip to main content",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.rooms": "Rooms",
    "nav.detail": "Detail",
    "nav.facilities": "Facilities",
    "nav.dining": "Dining",
    "nav.packages": "Packages",
    "nav.experience": "Experience",
    "nav.reserve": "Reserve",
    "nav.menuOpen": "Open navigation menu",
    "nav.menuClose": "Close navigation menu",
    "wa.float": "WhatsApp",
    "top.label": "Back to top",
    "wa.defaultMsg": "Hello Morae Residence, I would like to inquire about room availability and reservation details.",

    // Horizontal Category Strip
    "strip.rooms": "Room Types",
    "strip.detail": "Suite Details",
    "strip.facilities": "Pool & Spa",
    "strip.dining": "Dining & Coffee",
    "strip.packages": "Stay Packages",
    "strip.experience": "Experiences & Map",

    // Common UI Labels
    "common.viewDetail": "View Details",
    "common.bookWa": "Inquire on WhatsApp",
    "common.perNight": "/ night",
    "common.demoNote": "Indicative demo data — not a live automated booking engine.",
    "common.prev": "Previous",
    "common.next": "Next",
    "common.close": "Close",

    // Footer
    "footer.tagline": "An urban boutique hotel defined by calm architectural form, natural stone and timber, a courtyard garden, and warm North Bandung hospitality.",
    "footer.demoNotice": "This website is a portfolio demo. Address, rates, testimonials, and contact details are illustrative examples to be replaced with official client data.",
    "footer.colPages": "Main Pages",
    "footer.colStay": "Stay & Services",
    "footer.colContact": "Contact & Location",
    "footer.address": "Jl. Ciumbuleuit Tengah No. 48, Cidadap, Bandung 40142",
    "footer.hours": "24-hour front desk · Check-in 2:00 PM · Check-out 12:00 PM",
    "footer.rights": "© 2026 Morae Residence. All rights reserved.",
    "footer.socialNote": "Instagram · Facebook · WhatsApp",

    // SEO Meta Titles & Descriptions
    "meta.home.title": "Morae Residence — Modern Urban Boutique Hotel in North Bandung",
    "meta.home.desc": "Morae Residence is a calm neo-brutalist urban boutique hotel offering 4 room categories, a courtyard lap pool, Ruang Rimbun dining, and a spa sanctuary.",
    "meta.about.title": "About Us — Morae Residence",
    "meta.about.desc": "Discover the story, hospitality philosophy, architectural vision, mission, and service values behind Morae Residence.",
    "meta.rooms.title": "Rooms & Suites — Morae Residence",
    "meta.rooms.desc": "Explore 4 room and suite categories at Morae Residence with capacity, floor area, bed configurations, and indicative rates.",
    "meta.detail.title": "Room Detail — Morae Residence",
    "meta.detail.desc": "Full photography, included amenities, bed configuration, stay policies, and WhatsApp inquiry details for Morae Residence rooms.",
    "meta.facilities.title": "Hotel Facilities — Morae Residence",
    "meta.facilities.desc": "Courtyard lap pool, spa sanctuary, fitness studio, intimate meeting room, and secure underground parking at Morae Residence.",
    "meta.dining.title": "Restaurant & Dining — Morae Residence",
    "meta.dining.desc": "Curated breakfast, all-day dining, artisan coffee bar, and in-room service at Ruang Rimbun restaurant.",
    "meta.packages.title": "Stay Packages — Morae Residence",
    "meta.packages.desc": "Weekend retreats, quiet workcation packages, and suite spa stays with demo benefits, periods, and terms.",
    "meta.experience.title": "Experiences, Activities & Contact — Morae Residence",
    "meta.experience.desc": "Property activities, neighborhood guide, contact details, WhatsApp reservations, and Google Maps location for Morae Residence.",

    // HOME PAGE (index.html)
    "home.hero.kicker": "Urban Boutique Hotel · North Bandung",
    "home.hero.title": "Quiet stays framed by warm concrete and moss gardens.",
    "home.hero.lead": "Morae Residence offers a composed city hotel experience: honest proportions, travertine stone and espresso walnut timber, and rare stillness just minutes from creative districts.",
    "home.hero.ctaPrimary": "Explore Room Types",
    "home.hero.ctaSecondary": "Check Availability",
    "home.hero.caption": "Main lobby featuring sculpted walnut desk & moss green plaster niche.",
    "home.fact1.val": "38",
    "home.fact1.lbl": "Rooms & Suites (demo data)",
    "home.fact2.val": "2:00 PM",
    "home.fact2.lbl": "Check-in · Check-out 12:00 PM",
    "home.fact3.val": "18 m",
    "home.fact3.lbl": "Heated Courtyard Lap Pool",
    "home.fact4.val": "24 Hours",
    "home.fact4.lbl": "Front Desk & Guest Care",

    "home.bento.kicker": "01. Key Advantages",
    "home.bento.title": "Shaped for rest that actually feels unhurried.",
    "home.bento.sub": "Every corner removes visual noise. What remains is natural daylight, quiet acoustics, and attentive hospitality delivered without fuss.",
    "home.bento1.num": "01",
    "home.bento1.title": "Breathing Courtyard Architecture",
    "home.bento1.text": "A low-rise urban mass wrapping around a vertical moss wall and lap pool, naturally shielding guest rooms from street noise.",
    "home.bento2.num": "02",
    "home.bento2.title": "Honest Materials & Acoustic Calm",
    "home.bento2.text": "Limewash plaster, unbleached oat linen, and double-glazed windows preserve deep sleep from dusk to morning.",
    "home.bento3.num": "03",
    "home.bento3.title": "Ruang Rimbun All-Day Dining",
    "home.bento3.text": "Curated breakfast plates and a locally roasted espresso bar opening straight onto the garden terrace.",
    "home.bento4.num": "04",
    "home.bento4.title": "Effortless Access to North Bandung",
    "home.bento4.text": "Positioned along breezy Ciumbuleuit Tengah, 12–20 minutes by car from art galleries, roasteries, and business hubs.",

    "home.rooms.kicker": "02. Featured Accommodations",
    "home.rooms.title": "Four room categories with distinct spatial moods.",
    "home.rooms.allBtn": "View All Room Types",

    "home.offer.kicker": "03. Stay Offer",
    "home.offer.title": "Plan a shorter pause with thoughtful value.",
    "home.offer.desc": "Enjoy weekend packages including breakfast for 2, afternoon coffee voucher, and late check-out subject to availability.",
    "home.offer.meta": "Available for direct inquiries via WhatsApp (sample demo offer)",
    "home.offer.cta": "View Stay Packages",

    "home.gallery.kicker": "04. Property Gallery",
    "home.gallery.title": "Inside our rooms, courtyard pool, dining room, and spa.",
    "home.gallery.hint": "Select any photograph to open the full Lightbox viewer.",

    "home.testi.kicker": "05. Guest Notes (Demo Sample)",
    "home.testi.title": "Reflections from guests who slowed down with us.",
    "home.testi1.quote": "“The room lighting and courtyard hush turned a two-night work trip into a genuine reset. Morning coffee at Ruang Rimbun stood out too.”",
    "home.testi1.author": "Nadia Prameswari",
    "home.testi1.role": "Interior Architect · Jakarta (Sample review)",
    "home.testi2.quote": "“We booked the Family Residence Suite with two kids. Spacious lounge, spotless finishes, and an attentive front desk throughout our stay.”",
    "home.testi2.author": "Bima Santosa",
    "home.testi2.role": "Business Consultant · Surabaya (Sample review)",
    "home.testi3.quote": "“Far from a generic noisy hotel. Natural timber and stone feel grounded, the lap pool stays calm, and North Bandung is right outside.”",
    "home.testi3.author": "Clara Wijaya",
    "home.testi3.role": "Art Curator · Yogyakarta (Sample review)",

    "home.faq.kicker": "06. Frequently Asked Questions",
    "home.faq.title": "Practical details before your arrival.",
    "faq1.q": "How do I book a stay at Morae Residence?",
    "faq1.a": "In this demo version, bookings go directly through WhatsApp or the inquiry forms on this page and the Experience & Contact page. Our reservation desk confirms room availability and total rate.",
    "faq2.q": "What are the check-in and check-out times?",
    "faq2.a": "Standard check-in begins at 2:00 PM and check-out is by 12:00 PM. Early check-in or late check-out requests depend on daily availability.",
    "faq3.q": "Are breakfast and courtyard pool access included?",
    "faq3.a": "Yes, all room categories in this demo package include daily breakfast at Ruang Rimbun along with access to the courtyard pool and fitness studio.",
    "faq4.q": "Is guest parking available on site?",
    "faq4.a": "Secured underground parking and limited valet service are available for staying guests and dining visitors (advance notice recommended for groups).",

    "home.cta.kicker": "07. Reservations & Location",
    "home.cta.title": "Ready to plan your next quiet stay?",
    "home.cta.lead": "Reach our reservation desk on WhatsApp for date checks, room preferences, or small group requests.",
    "home.cta.wa": "Chat on WhatsApp",
    "home.cta.exp": "Location & Contact Guide",

    // Gallery Captions
    "gal.01": "Main Lobby & Sculpted Walnut Reception",
    "gal.02": "Morae Studio King Bedroom",
    "gal.03": "Morae Corner Suite Living Lounge",
    "gal.04": "Courtyard Lap Pool & Moss Wall",
    "gal.05": "Ruang Rimbun All-Day Dining Room",
    "gal.06": "Morae Spa Sanctuary & Stone Soaking Basin",
    "gal.07": "Reception Lounge Seating Corner",
    "gal.08": "Oat Linen & Ceramic Bedside Detail",
    "gal.09": "Suite Reading Shelf & Timber Study",
    "gal.10": "Glass Balcony Facade & Hotel Architecture",
    "gal.11": "Artisan Espresso Bar & Brass Pendants",
    "gal.12": "Wellness Lounge & Natural Daylight",

    // ABOUT PAGE
    "about.crumb": "About Hotel",
    "about.kicker": "Profile & Property Story",
    "about.title": "Architectural stillness shaped around the city’s rhythm.",
    "about.lead": "Morae Residence began with a straightforward premise: a business and leisure hotel does not need to feel loud or impersonal. We built a refuge pairing urban clarity with an inward-facing garden.",
    "about.story.kicker": "01. Background",
    "about.story.title": "From spatial proportion to a grounded place to return to.",
    "about.story.p1": "Set on the leafy slope of Ciumbuleuit Tengah, Morae Residence embraces warm neo-brutalist architecture. Exposed concrete beams meet oat travertine floors, espresso walnut joinery, and vertical moss planting that softens both sound and afternoon warmth.",
    "about.story.p2": "Kept intentionally intimate at 38 rooms and suites (illustrative demo figure), every guest enjoys uncrowded spaces and personal attention from welcome to departure.",
    "about.vision.kicker": "02. Vision & Mission",
    "about.vision.title": "To remain a trusted urban retreat for travelers who value honest design.",
    "about.vision.card1t": "Vision",
    "about.vision.card1p": "To set a calm, sustainable boutique hospitality standard for modern domestic and international travelers in Indonesia.",
    "about.vision.card2t": "Mission",
    "about.vision.card2p": "Maintain tactile natural spaces, serve seasonal locally sourced dining, and foster a hospitality team known for clarity and warmth.",
    "about.values.kicker": "03. Service Values",
    "about.values.title": "Four principles guiding every guest touchpoint.",
    "about.v1.t": "Preserved Calm",
    "about.v1.p": "Thoughtful acoustics, soft evening illumination, and balanced occupancy keep every floor restful day and night.",
    "about.v2.t": "Cared-For Materials",
    "about.v2.p": "Softly laundered oat cotton linens, oiled solid timber, and mild botanical bath formulations with subtle scent.",
    "about.v3.t": "Warmth Without Pretense",
    "about.v3.p": "Our front desk and concierge handle every request promptly, politely, and transparently.",
    "about.v4.t": "Rooted in Local Craft",
    "about.v4.p": "Partnering with West Java coffee roasters, ceramic studios, and nearby growers as part of every stay.",
    "about.cta.title": "Ready to step inside our rooms?",
    "about.cta.btn": "Browse All Room Types",

    // ROOMS PAGE
    "rooms.crumb": "Room Types",
    "rooms.kicker": "Morae Residence Accommodations",
    "rooms.title": "Choose the space that matches your pace.",
    "rooms.lead": "Every room includes fiber Wi-Fi, daily breakfast at Ruang Rimbun, and full courtyard pool access. Use the category filter to compare sizes and occupancy.",
    "rooms.filter.all": "All Categories",
    "rooms.filter.room": "Rooms",
    "rooms.filter.suite": "Suites",
    "rooms.filter.family": "Family",
    "rooms.empty": "No rooms match this category.",
    "rooms.table.title": "Quick Room Comparison",
    "rooms.table.colName": "Category",
    "rooms.table.colArea": "Area",
    "rooms.table.colCap": "Capacity",
    "rooms.table.colBed": "Bed Setup",
    "rooms.table.colRate": "Indicative Rate*",
    "rooms.table.note": "*All rates shown are demo figures for design showcase purposes. Final pricing follows actual dates and official client policy.",

    // ROOM DETAIL PAGE
    "detail.crumb": "Room Detail",
    "detail.kicker": "Full Room Specification",
    "detail.title": "Inspect space details, included amenities, and policies.",
    "detail.switchLabel": "Select Room:",
    "detail.spec.area": "Floor Area",
    "detail.spec.guests": "Occupancy",
    "detail.spec.bed": "Bed Configuration",
    "detail.spec.view": "Aspect / View",
    "detail.spec.rate": "Indicative Demo Rate",
    "detail.amenities.title": "Included Amenities",
    "detail.policies.title": "Stay Policies (Sample)",
    "detail.form.title": "Check Room Availability",
    "detail.form.sub": "Frontend demonstration form — no data is stored in a database. After validation, forward your summary straight to WhatsApp.",
    "detail.form.name": "Full Name",
    "detail.form.namePh": "Example: Dimas Aditya",
    "detail.form.phone": "WhatsApp Number",
    "detail.form.phonePh": "0812xxxxxxxx",
    "detail.form.checkin": "Check-in Date",
    "detail.form.nights": "Nights",
    "detail.form.guests": "Guests",
    "detail.form.note": "Special Requests (optional)",
    "detail.form.notePh": "High floor, twin bed preference, arrival time...",
    "detail.form.submit": "Prepare Reservation Message",
    "detail.form.errRequired": "Please complete your full name, WhatsApp number, and check-in date.",
    "detail.form.errPhone": "Please enter a valid WhatsApp number (at least 9 digits).",
    "detail.form.okTitle": "Inquiry Summary Ready (Demo)",
    "detail.form.okDesc": "No data was sent to a server. Click below to open WhatsApp with your selected stay summary.",
    "detail.form.okWa": "Send Summary on WhatsApp",

    // FACILITIES PAGE
    "fac.crumb": "Facilities",
    "fac.kicker": "Shared Spaces & Services",
    "fac.title": "Facilities shaped for both quiet rest and focused work.",
    "fac.lead": "From the heated courtyard lap pool to our silent spa sanctuary and lounge corners, every shared space stays accessible and uncrowded.",
    "fac.f1.title": "Courtyard Lap Pool",
    "fac.f1.meta": "6:00 AM – 8:00 PM · Ground Level",
    "fac.f1.desc": "An 18-meter dark stone lap pool framed by a vertical moss wall, espresso timber loungers, and folded oat towels.",
    "fac.f2.title": "Morae Spa Sanctuary",
    "fac.f2.meta": "10:00 AM – 9:00 PM · By Appointment",
    "fac.f2.desc": "Private treatment rooms wrapped in warm limewash plaster, stone soaking basins, and botanical aromatherapy massages.",
    "fac.f3.title": "Intimate Meeting Room",
    "fac.f3.meta": "Up to 24 guests · Level 2",
    "fac.f3.desc": "Fitted with presentation display, natural daylight, acoustic panels, and curated coffee breaks from Ruang Rimbun.",
    "fac.f4.title": "Compact Fitness Studio",
    "fac.f4.meta": "6:00 AM – 10:00 PM · Guests Only",
    "fac.f4.desc": "Modern cardio machines, free weights, stretching mats, and chilled botanical infused water.",
    "fac.f5.title": "Lobby Lounge & Reading Area",
    "fac.f5.meta": "Open 24 Hours · Ground Level",
    "fac.f5.desc": "Modular bouclé seating beside tall courtyard windows, discreet power outlets, and curated architecture titles.",
    "fac.f6.title": "Secured Parking & Limited Valet",
    "fac.f6.meta": "Open 24 Hours · Basement",
    "fac.f6.desc": "24-hour guarded covered parking with direct elevator access to the reception lobby and guest floors.",
    "fac.gallery.title": "Spaces & Facilities Gallery",

    // DINING PAGE
    "dining.crumb": "Restaurant & Dining",
    "dining.kicker": "Kitchen & Espresso Bar",
    "dining.title": "Ruang Rimbun: seasonal cooking, local coffee, garden calm.",
    "dining.lead": "Open to staying guests and walk-in visitors alike. Serving modern and classic Indonesian dishes prepared fresh daily.",
    "dining.h1.title": "Curated Breakfast",
    "dining.h1.meta": "6:30 AM – 10:30 AM",
    "dining.h1.desc": "Warm a la carte plates paired with artisan bakery loaves, seasonal fruit, and cold-pressed juices.",
    "dining.h2.title": "All-Day Dining & Coffee",
    "dining.h2.meta": "11:00 AM – 10:00 PM",
    "dining.h2.desc": "Relaxed business lunches, afternoon pour-overs at the espresso bar, and intimate courtyard dinners.",
    "dining.h3.title": "In-Room Dining",
    "dining.h3.meta": "7:00 AM – 10:00 PM",
    "dining.h3.desc": "Order selected dishes straight to your room or private balcony with no delivery surcharge (demo example).",
    "dining.menu.kicker": "Selected Menu (Sample)",
    "dining.menu.title": "Explore our seasonal offerings.",
    "dining.tab.breakfast": "Breakfast",
    "dining.tab.allday": "All-Day Mains",
    "dining.tab.drinks": "Coffee & Tea",
    "dining.cta.title": "Reserve a table or request in-room dining?",
    "dining.cta.btn": "Book a Table via WhatsApp",

    // PACKAGES PAGE
    "pkg.crumb": "Stay Packages",
    "pkg.kicker": "Curated Offers",
    "pkg.title": "Stay packages for quiet weekends, deep focus, or slow celebrations.",
    "pkg.lead": "All packages below are illustrative demo offers. Validity dates, pricing, and quotas can be tailored directly to the hotel's live promotions.",
    "pkg1.name": "Weekend Moss Retreat",
    "pkg1.meta": "2 Days 1 Night · Friday–Sunday",
    "pkg1.price": "Rp 1.390.000",
    "pkg1.b1": "Stay in Morae Studio King or Courtyard Deluxe",
    "pkg1.b2": "Daily breakfast for 2 at Ruang Rimbun",
    "pkg1.b3": "1× afternoon tea & artisan pastry session",
    "pkg1.b4": "Late check-out until 2:00 PM (subject to availability)",
    "pkg2.name": "Quiet Workcation 3D2N",
    "pkg2.meta": "3 Days 2 Nights · Monday–Thursday",
    "pkg2.price": "Rp 2.250.000",
    "pkg2.b1": "2 nights in Morae Studio King with full desk setup",
    "pkg2.b2": "Daily breakfast for 1–2 guests + 2 coffee vouchers",
    "pkg2.b3": "Complimentary light laundry (4 pieces per stay)",
    "pkg2.b4": "Quiet lounge access & priority fiber Wi-Fi",
    "pkg3.name": "Suite Sanctuary & Spa",
    "pkg3.meta": "2 Days 1 Night · Daily",
    "pkg3.price": "Rp 2.650.000",
    "pkg3.b1": "1 night in Morae Corner Suite with stone soaking tub",
    "pkg3.b2": "1× 60-minute relaxation massage for 2 guests",
    "pkg3.b3": "Breakfast served in Ruang Rimbun or in-suite",
    "pkg3.b4": "Complimentary curated local minibar",
    "pkg.terms.title": "General Terms & Conditions (Demo Sample)",
    "pkg.terms.1": "Book directly via official WhatsApp mentioning the chosen package name.",
    "pkg.terms.2": "Demo rates exclude applicable government tax and service charges.",
    "pkg.terms.3": "Blackout dates apply during national holidays unless stated otherwise.",
    "pkg.terms.4": "One complimentary reschedule permitted up to 72 hours prior to arrival.",
    "pkg.cta": "Inquire This Package",

    // EXPERIENCES & CONTACT PAGE
    "exp.crumb": "Experience & Contact",
    "exp.kicker": "Activities, Surroundings & Map",
    "exp.title": "Explore nearby highlights and reach our team.",
    "exp.lead": "Browse gentle on-site activities, neighborhood recommendations in North Bandung, direct contact channels, and our map location.",
    "exp.act.kicker": "01. Activities & Add-On Services",
    "exp.act.title": "Curated experiences inside and beyond the courtyard.",
    "exp.a1.t": "Morning Pour-Over Session",
    "exp.a1.m": "Every Saturday · 8:30 AM",
    "exp.a1.p": "Taste seasonal West Java coffee lots with our Ruang Rimbun barista at the courtyard espresso bar.",
    "exp.a2.t": "Garden Stretch & Breathwork",
    "exp.a2.m": "Every Sunday · 7:00 AM",
    "exp.a2.p": "A gentle 45-minute poolside session designed to ease into the morning calmly.",
    "exp.a3.t": "Station & Airport Transfers",
    "exp.a3.m": "On Request",
    "exp.a3.p": "Private car transfers connecting to Bandung Station or regional transit hubs with confirmed scheduling.",
    "exp.a4.t": "Neighborhood Walking Map",
    "exp.a4.m": "Complimentary Print Map",
    "exp.a4.p": "Pick up our curated walking route linking independent cafés, galleries, and leafy streets around Ciumbuleuit.",
    "exp.contact.kicker": "02. Contact & Location Map",
    "exp.contact.title": "Find us in North Bandung.",
    "exp.contact.addrLbl": "Property Address (Demo)",
    "exp.contact.waLbl": "Reservation WhatsApp (Demo)",
    "exp.contact.emailLbl": "Official Email (Demo)",
    "exp.contact.hoursLbl": "Operating Hours",
    "exp.contact.socialLbl": "Social Channels (Demo)",
    "exp.contact.mapBtn": "Open in Google Maps",
    "exp.form.title": "Send a General Inquiry",
    "exp.form.sub": "Frontend demo form — displays validated summary with no server storage.",
    "exp.form.subject": "Inquiry Topic",
    "exp.form.msg": "Your Message",
    "exp.form.msgPh": "Share your preferred dates, guest count, or questions...",
    "exp.form.submit": "Validate & Prepare Message"
  }
};

window.MORAE_MENU = {
  breakfast: [
    {
      name: { id: "Bubur Ayam Rempah Bandung", en: "Spiced Bandung Chicken Congee" },
      desc: { id: "Kaldu ayam kampung jernih, cakwe panggang, bawang goreng renyah, telur setengah matang.", en: "Clear free-range chicken broth, crisp cruller, shallots, soft-poached egg." },
      price: "Rp 68.000"
    },
    {
      name: { id: "Roti Sourdough Alpukat & Telur Kampung", en: "Sourdough Avocado & Free-Range Eggs" },
      desc: { id: "Alpukat tumbuk jeruk nipis, dukkah wijen sangrai, daun ketumbar segar.", en: "Crushed lime avocado, toasted sesame dukkah, fresh coriander." },
      price: "Rp 78.000"
    },
    {
      name: { id: "Granola Oat Panggang & Yoghurt Madu Hutan", en: "Toasted Oat Granola & Forest Honey Yogurt" },
      desc: { id: "Buah beri musiman, irisan pisang karamel, biji labu panggang.", en: "Seasonal berries, caramelized banana, roasted pumpkin seeds." },
      price: "Rp 62.000"
    },
    {
      name: { id: "Nasi Kuning Daun Pandan Mini", en: "Pandan Turmeric Morning Rice" },
      desc: { id: "Ayam suwir serundeng, sambal terasi lembut, tempe orek tipis.", en: "Coconut shredded chicken, mild chili relish, crisp sweet tempeh." },
      price: "Rp 72.000"
    }
  ],
  allday: [
    {
      name: { id: "Nasi Bakar Jamur & Kemangi", en: "Charred Mushroom & Basil Rice" },
      desc: { id: "Jamur tiram dan shiitake tumis bawang putih, dibungkus daun pisang bakar, sambal matah.", en: "Garlic-seared oyster and shiitake mushrooms wrapped in charred banana leaf with matah relish." },
      price: "Rp 92.000"
    },
    {
      name: { id: "Iga Panggang Madu Hutan & Rempah", en: "Forest Honey Spiced Short Ribs" },
      desc: { id: "Iga sapi empuk dimasak perlahan 6 jam, sayur hijau tumis, nasi putih pulen.", en: "Six-hour braised beef short ribs glazed with wild honey, sautéed greens, steamed rice." },
      price: "Rp 168.000"
    },
    {
      name: { id: "Pasta Tagliatelle Lada Hitam & Ayam Asap", en: "Black Pepper Tagliatelle & Smoked Chicken" },
      desc: { id: "Saus krim ringan, keju parut tua, daun peterseli panggang.", en: "Light cream emulsion, aged hard cheese, crisp parsley." },
      price: "Rp 118.000"
    },
    {
      name: { id: "Sup Buntut Bening Courtyard", en: "Courtyard Clear Oxtail Soup" },
      desc: { id: "Wortel dan kentang rebus lembut, tomat hijau, emping melinjo, sambal rawit.", en: "Tender root vegetables, green tomato, melinjo crisps, chili condiment." },
      price: "Rp 145.000"
    }
  ],
  drinks: [
    {
      name: { id: "Espresso Tonic Yuzu", en: "Yuzu Espresso Tonic" },
      desc: { id: "Single origin Jawa Barat, air tonik dingin, kulit yuzu segar.", en: "West Java single-origin espresso, chilled tonic water, fresh yuzu peel." },
      price: "Rp 48.000"
    },
    {
      name: { id: "Kopi Susu Gula Aren Morae", en: "Morae Palm Sugar Latte" },
      desc: { id: "Double ristretto, susu segar dingin, sirup aren panggang rendah manis.", en: "Double ristretto, cold whole milk, lightly sweetened roasted palm nectar." },
      price: "Rp 45.000"
    },
    {
      name: { id: "Teh Hijau Melati Dingin", en: "Cold-Brew Jasmine Green Tea" },
      desc: { id: "Seduhan lambat 12 jam dari kebun teh dataran tinggi Priangan.", en: "Twelve-hour slow steep using Priangan highland tea leaves." },
      price: "Rp 38.000"
    },
    {
      name: { id: "Wedang Jahe Serai Hangat", en: "Warm Lemongrass Ginger Infusion" },
      desc: { id: "Jahe merah memar, batang serai, perasan jeruk nipis, madu lokal.", en: "Crushed red ginger, lemongrass stalk, fresh lime, raw local honey." },
      price: "Rp 42.000"
    }
  ]
};
