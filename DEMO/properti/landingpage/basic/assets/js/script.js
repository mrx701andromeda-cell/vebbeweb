/* ==========================================================================
   RUANG ARUNIKA — Vanilla JS Interactivity (No Frameworks)
   Fitur: Pengalih bahasa ID | EN, menu mobile, filter katalog, detail unit
          sorotan, tab denah SVG dwibahasa, validasi formulir & tautan WA.
   ========================================================================== */

(function () {
  "use strict";

  const WHATSAPP_NUMBER = "6281234567890"; // Ganti dengan nomor WhatsApp aktif Anda
  const LANG_STORAGE_KEY = "ruang_arunika_lang";

  const I18N = {
    id: {
      metaTitle: "Ruang Arunika — Pengembang & Kurator Properti Tropis Modern",
      brandAria: "Ruang Arunika — Beranda",
      navAria: "Navigasi utama",
      mobileNavAria: "Navigasi perangkat seluler",
      langGroupAria: "Pilih bahasa",
      openMenuAria: "Buka menu navigasi",
      closeMenuAria: "Tutup menu navigasi",
      "nav.home": "Beranda",
      "nav.profile": "Profil",
      "nav.catalog": "Katalog",
      "nav.area": "Kawasan",
      "nav.gallery": "Galeri",
      contactCta: "Hubungi Kami",
      "hero.eyebrowCity": "Bandung & Sekitarnya",
      "hero.eyebrowRole": "Pengembang & Kurator Properti",
      "hero.titleBefore": "Hunian Terukur dengan",
      "hero.titleAccent": "Cahaya Pagi",
      "hero.titleAfter": "& Tata Ruang Hijau",
      "hero.lead": "Ruang Arunika merancang dan memasarkan properti tropis modern — dari rumah tapak, apartemen butik, kavling matang, hingga ruang usaha kreatif yang dirancang untuk kenyamanan jangka panjang.",
      "hero.ctaPrimary": "Jadwalkan Konsultasi",
      "hero.ctaSecondary": "Lihat Katalog Properti",
      "hero.metricVal1": "12–18 Bln",
      "hero.metrics.0": "Proyek aktif (contoh)",
      "hero.metrics.1": "Serah terima (contoh)",
      "hero.metrics.2": "Dampingan legal (contoh)",
      "hero.imageAlt": "Residensi tropis modern Ruang Arunika dengan beton ekspos dan kolam refleksi saat fajar",
      "hero.captionLeft": "Klaster Utama · Orientasi Timur",
      "hero.captionRight": "6.885°S · 107.613°E (Contoh)",
      "hero.categoriesAria": "Pilih kategori properti",
      "hero.quick.0.index": "01 · Hunian",
      "hero.quick.0.spec": "LT 90–150 m²",
      "hero.quick.0.title": "Rumah Tapak",
      "hero.quick.0.desc": "Klaster dua lantai dengan taman dalam & sirkulasi silang.",
      "hero.quick.1.index": "02 · Vertikal",
      "hero.quick.1.spec": "SG 54 m²",
      "hero.quick.1.title": "Apartemen",
      "hero.quick.1.desc": "Loft mid-rise berbalkon lengkung rimbun.",
      "hero.quick.2.index": "03 · Lahan",
      "hero.quick.2.spec": "LT 135 m²",
      "hero.quick.2.title": "Tanah Kavling",
      "hero.quick.2.desc": "Kavling datar siap bangun di sisi jalur hijau.",
      "hero.quick.3.index": "04 · Niaga",
      "hero.quick.3.spec": "LB 132 m²",
      "hero.quick.3.title": "Komersial",
      "hero.quick.3.desc": "Atelier dua lantai untuk studio, klinik, & ritel.",
      "profile.imageAlt": "Meja kerja studio Ruang Arunika dengan maket rumah kayu, cetak biru, dan tanaman tropis",
      "profile.kicker": "Tentang Ruang Arunika · Profil Developer & Agen",
      "profile.title": "Presisi Arsitektur yang Membumi di Iklim Tropis",
      "profile.body": "Berawal dari studio perancangan ruang tinggal, Ruang Arunika memadukan ketelitian gambar kerja dengan pemilihan lahan berhawa sejuk. Setiap proyek disusun dengan spesifikasi material terbuka, dokumentasi legalitas jelas, serta pendampingan transaksi dari survei hingga serah terima kunci.",
      "profile.cred.0.label": "Pengalaman (Contoh)",
      "profile.cred.0.value": "Sejak 2017 · 4 kawasan terkurasi",
      "profile.cred.1.label": "Legalitas Usaha (Contoh)",
      "profile.cred.1.value": "PT Arunika Graha Mandiri [NIB Contoh]",
      "profile.cred.2.label": "Layanan Utama",
      "profile.cred.2.value": "Pengembangan, kurasi listing & KPR",
      "profile.cred.3.label": "Area Fokus",
      "profile.cred.3.value": "Bandung Utara, Setiabudi & Cibiru",
      "profile.adv.0.index": "01 · Keunggulan Desain",
      "profile.adv.0.title": "Orientasi Cahaya & Ventilasi Silang Alami",
      "profile.adv.0.desc": "Bukaan jendela tinggi, kanopi peneduh terukur, dan taman dalam mengurangi panas siang serta menghemat penggunaan pendingin ruang sepanjang tahun.",
      "profile.adv.1.index": "02 · Keunggulan Transparansi",
      "profile.adv.1.title": "Spesifikasi & Biaya Terbuka",
      "profile.adv.1.desc": "Rincian material bangunan, batas luas tanah, dan komponen pajak dijelaskan sejak awal sebelum pemesanan unit.",
      "profile.adv.2.index": "03 · Pendampingan",
      "profile.adv.2.title": "Bantuan KPR & Legalitas",
      "profile.adv.2.desc": "Tim kami membantu pengecekan berkas, simulasi cicilan, hingga proses AJB dan balik nama bersama notaris rekanan (contoh).",
      "profile.adv.3.index": "04 · Lingkungan Berkelanjutan",
      "profile.adv.3.title": "Drainase Tertutup, Sumur Resapan & Jalur Teduh",
      "profile.adv.3.desc": "Setiap kawasan menyisihkan porsi ruang terbuka hijau, perkerasan berpori untuk resapan hujan, dan jalur pedestrian aman bagi keluarga.",
      "catalog.kicker": "Katalog Properti · Produk & Pilihan Aset",
      "catalog.title": "Pilihan Unit & Lahan Terkurasi",
      "catalog.desc": "Saring daftar berdasarkan jenis properti atau kawasan. Seluruh harga dan status ketersediaan ditampilkan sebagai data contoh.",
      "catalog.filterGroupAria": "Filter tipe properti",
      "catalog.types.semua": "Semua",
      "catalog.types.rumah": "Rumah",
      "catalog.types.apartemen": "Apartemen",
      "catalog.types.tanah": "Tanah",
      "catalog.types.komersial": "Komersial",
      "catalog.locationLabel": "Lokasi",
      "catalog.loc.semua": "Semua Lokasi",
      "catalog.loc.bandung-utara": "Bandung Utara",
      "catalog.loc.setiabudi": "Setiabudi",
      "catalog.loc.cibiru-timur": "Cibiru Timur",
      "catalog.dataSample": "Data contoh",
      "catalog.priceSample": "Harga contoh",
      "catalog.viewSpecs": "Lihat Spesifikasi",
      "catalog.emptyBefore": "Tidak ada unit yang cocok dengan kombinasi tipe dan lokasi yang dipilih. Ubah filter ke",
      "catalog.emptyHighlight": "Semua Lokasi",
      "catalog.emptyAfter": "untuk melihat seluruh katalog.",
      "catalog.detailKicker": "Detail Properti Pilihan",
      "catalog.landLabel": "Luas Tanah",
      "catalog.buildingLabel": "Luas Bangunan",
      "catalog.roomsLabel": "Kamar & Sanitasi",
      "catalog.utilityLabel": "Utilitas",
      "catalog.askWa": "Tanya Unit via WhatsApp",
      "catalog.seeFloorplan": "Lihat Denah & Perbandingan",
      "catalog.testimonialsAria": "Testimoni contoh pembeli",
      "catalog.testi.0.quote": "“Proses peninjauan lahan hingga pembahasan gambar denah terasa transparan. Semua spesifikasi bangunan dijelaskan dalam lembar tertulis sebelum tanda tangan.”",
      "catalog.testi.0.role": "Arsitek & Pembeli Unit (Testimoni Contoh)",
      "catalog.testi.1.quote": "“Saya memilih kawasan ini karena jalur pejalan kaki teduh dan pencahayaan ruang keluarga yang terang sepanjang pagi tanpa perlu menyalakan lampu.”",
      "catalog.testi.1.role": "Pemilik Studio Desain (Testimoni Contoh)",
      "kawasan.kicker": "Proyek & Kawasan · Masterplan Hijau",
      "kawasan.title": "Kawasan Hunian Tenang dengan Poros Taman Tengah",
      "kawasan.desc": "Penataan blok kavling mengikuti kontur alami lahan agar setiap hunian menikmati jarak pandang lega, bayangan pohon peneduh, serta sistem drainase terpisah dari jalan utama.",
      "kawasan.prog.0.label": "Pematangan Lahan & Jalan Lingkungan",
      "kawasan.prog.0.pct": "100% (Contoh)",
      "kawasan.prog.1.label": "Taman Pusat & Jalur Pedestrian",
      "kawasan.prog.1.pct": "85% (Contoh)",
      "kawasan.prog.2.label": "Konstruksi Rumah Tahap 1",
      "kawasan.prog.2.pct": "62% (Contoh)",
      "kawasan.imageAlt": "Suasana jalur pedestrian taman kawasan hijau Ruang Arunika pada pagi hari",
      "kawasan.fpKicker": "Tipe Unit & Denah Skematik",
      "kawasan.fpTitle": "Perbandingan Tata Ruang Hunian Tapak",
      "kawasan.fpTablistAria": "Pilih tipe denah rumah",
      "kawasan.ltLabel": "Luas Tanah",
      "kawasan.lbLabel": "Luas Bangunan",
      "kawasan.roomsLabel": "Komposisi Ruang",
      "kawasan.priceLabel": "Estimasi Harga",
      "kawasan.fpNote": "Catatan: Denah berupa ilustrasi konseptual dan dapat menyesuaikan gambar kerja akhir pengembang.",
      "kawasan.tableAria": "Tabel perbandingan tipe unit contoh",
      "kawasan.cols.0": "Tipe Unit",
      "kawasan.cols.1": "Luas Tanah",
      "kawasan.cols.2": "Luas Bangunan",
      "kawasan.cols.3": "Kamar Tidur",
      "kawasan.cols.4": "Carport",
      "kawasan.cols.5": "Harga Contoh",
      "kawasan.fac.0.title": "Taman & Jalur Hijau",
      "kawasan.fac.0.desc": "Ruang terbuka teduh dengan bangku istirahat dan jalur pejalan kaki antarklaster.",
      "kawasan.fac.1.title": "Keamanan Satu Gerbang",
      "kawasan.fac.1.desc": "Akses keluar-masuk terpantau serta penerangan jalan hemat energi di setiap sudut.",
      "kawasan.fac.2.title": "Akses Pendidikan",
      "kawasan.fac.2.desc": "Sekitar 10–15 menit menuju sekolah dan kampus utama di utara Bandung (estimasi contoh).",
      "kawasan.fac.3.title": "Koridor Tol & Niaga",
      "kawasan.fac.3.desc": "Dekat gerbang tol, fasilitas kesehatan, dan sentra kuliner harian (jarak contoh).",
      "schemes.kicker": "Skema Pembelian · Ilustrasi Contoh",
      "schemes.title": "Pilihan Pembayaran Sesuai Rencana Keuangan",
      "schemes.desc": "Rincian uang muka, tenor, dan cicilan bersifat contoh. Penawaran resmi disesuaikan dengan dokumen penjual dan bank rekanan.",
      "schemes.cards.0.tag": "Opsi A",
      "schemes.cards.0.title": "Tunai Keras",
      "schemes.cards.0.rate": "Pelunasan 1× (30 hari · contoh)",
      "schemes.cards.0.items.0": "Proses pengikatan lebih singkat",
      "schemes.cards.0.items.1": "Penjadwalan serah terima prioritas",
      "schemes.cards.0.items.2": "Dukungan verifikasi legalitas & AJB",
      "schemes.cards.0.cta": "Minta Simulasi Contoh",
      "schemes.cards.1.tag": "Opsi B · Populer (Contoh)",
      "schemes.cards.1.title": "KPR Bank Rekanan",
      "schemes.cards.1.rate": "DP mulai 10% · Tenor s.d. 20 thn (contoh)",
      "schemes.cards.1.items.0": "Pendampingan pengumpulan dokumen KPR",
      "schemes.cards.1.items.1": "Estimasi cicilan transparan sejak survei",
      "schemes.cards.1.items.2": "Pilihan akad syariah maupun konvensional",
      "schemes.cards.1.cta": "Konsultasi KPR",
      "schemes.cards.2.tag": "Opsi C",
      "schemes.cards.2.title": "Tunai Bertahap",
      "schemes.cards.2.rate": "Cicilan developer 12–24× (contoh)",
      "schemes.cards.2.items.0": "Pembayaran langsung ke rekening resmi",
      "schemes.cards.2.items.1": "Jadwal termin mengikuti progres bangunan",
      "schemes.cards.2.items.2": "Tanpa proses penilaian bank",
      "schemes.cards.2.cta": "Tanya Ketentuan",
      "schemes.note": "Catatan biaya contoh: Harga unit umumnya belum termasuk BPHTB, biaya AJB/notaris, balik nama, dan biaya administrasi KPR sesuai ketentuan yang berlaku.",
      "gallery.kicker": "Galeri Kurasi · Dokumentasi 6 Foto Unik",
      "gallery.title": "Potret Arsitektur & Ruang Hidup",
      "gallery.desc": "Koleksi enam dokumentasi visual utama dalam bingkai organik non-kotak yang mencerminkan karakter ruang terbuka Ruang Arunika.",
      "gallery.items.0.title": "01. Fasad Utama Saat Fajar",
      "gallery.items.0.tag": "Eksterior",
      "gallery.items.0.alt": "Residensi tropis modern Ruang Arunika saat matahari terbit",
      "gallery.items.1.title": "02. Studio & Maket",
      "gallery.items.1.tag": "Perancangan",
      "gallery.items.1.alt": "Studio perancangan Ruang Arunika dengan maket kayu dan cetak biru",
      "gallery.items.2.title": "03. Klaster Tipe 96",
      "gallery.items.2.tag": "Hunian Tapak",
      "gallery.items.2.alt": "Fasad rumah dua lantai Klaster Arunika Tipe 96",
      "gallery.items.3.title": "04. Balkon Loft Terrace",
      "gallery.items.3.tag": "Apartemen",
      "gallery.items.3.alt": "Balkon melengkung apartemen butik Arunika dengan tanaman menjuntai",
      "gallery.items.4.title": "05. Taman & Kavling",
      "gallery.items.4.tag": "Kawasan Hijau",
      "gallery.items.4.alt": "Jalur pejalan kaki berbatu di taman kawasan hijau",
      "gallery.items.5.title": "06. Koridor Atelier Niaga",
      "gallery.items.5.tag": "Komersial",
      "gallery.items.5.alt": "Koridor ruang komersial dan atelier dua lantai Ruang Arunika",
      "gallery.visitKicker": "Kunjungan Lokasi",
      "gallery.visitTitle": "Ingin Melihat Cahaya & Tata Ruang Secara Langsung?",
      "gallery.visitDesc": "Jadwalkan kunjungan pagi hari antara pukul 08.30–11.00 WIB agar Anda dapat merasakan arah matahari dan sirkulasi udara di unit contoh.",
      "gallery.visitCta": "Atur Jadwal Survei",
      "contact.kicker": "Kontak & Galeri Pemasaran",
      "contact.title": "Mulai Diskusi Properti Anda",
      "contact.desc": "Hubungi tim pemasaran kami melalui WhatsApp atau formulir di samping untuk meminta brosur ringkas dan ketersediaan unit terbaru.",
      "contact.addressLabel": "Alamat Galeri Pemasaran (Contoh)",
      "contact.waLabel": "WhatsApp (Nomor Contoh)",
      "contact.emailLabel": "Email (Contoh)",
      "contact.hoursLabel": "Jam Layanan",
      "contact.hoursValue": "Senin–Minggu, 08.30–17.00 WIB (Contoh)",
      "contact.socialAria": "Tautan media sosial",
      "contact.mapTitle": "Peta lokasi contoh galeri pemasaran Ruang Arunika di Bandung",
      "contact.formTitle": "Formulir Konsultasi WhatsApp",
      "contact.formDesc": "Data Anda divalidasi langsung di browser dan diteruskan ke pesan WhatsApp tanpa disimpan ke basis data server.",
      "contact.nameLabel": "Nama Lengkap",
      "contact.namePlaceholder": "Contoh: Aditya Mahendra",
      "contact.phoneLabel": "Nomor WhatsApp",
      "contact.phonePlaceholder": "Contoh: 081234567890",
      "contact.interestLabel": "Kategori Properti yang Diminati",
      "contact.messageLabel": "Pesan atau Rencana Kunjungan",
      "contact.messagePlaceholder": "Tuliskan pertanyaan atau hari yang diinginkan untuk survei lokasi.",
      "contact.submitBtn": "Siapkan Pesan WhatsApp",
      "footer.desc": "Pengembang dan kurator properti tropis modern di Bandung. Seluruh angka, harga, legalitas, dan testimoni merupakan contoh demonstrasi.",
      "footer.navAria": "Tautan bagian halaman",
      "footer.address": "Jl. Arunika Raya No. 18, Bandung (Contoh)",
      "footer.copyright": "© 2026 Ruang Arunika. Seluruh data demo bersifat contoh.",
      "footer.langIndicator": "Bahasa: Indonesia",
      "footer.waAria": "Hubungi Ruang Arunika melalui WhatsApp",
      interestOptions: [
        "Rumah Tapak — Klaster Arunika Tipe 96",
        "Apartemen — Loft Arunika Terrace",
        "Tanah Kavling — Kavling Taman Timur",
        "Komersial — Atelier Niaga Arunika",
        "Konsultasi Umum / Survei Kawasan"
      ],
      unitTabPrefix: "Tipe",
      errName: "Mohon isi nama lengkap minimal 3 karakter.",
      errPhone: "Gunakan format nomor Indonesia yang valid (contoh: 081234567890).",
      errMessage: "Tuliskan kebutuhan atau jadwal survei minimal 8 karakter.",
      errSummary: "Periksa kembali data yang masih perlu dilengkapi sebelum mengirim ke WhatsApp.",
      successText: "Pesan konsultasi siap dikirim. Klik tautan di bawah untuk membuka WhatsApp dengan format otomatis:",
      continueWa: "Lanjutkan ke WhatsApp",
      waGreeting: "Halo Ruang Arunika, saya ingin berkonsultasi mengenai properti.",
      waUnitTemplate: function (name, loc) {
        return "Halo Ruang Arunika, saya tertarik mendapatkan informasi spesifikasi dan jadwal survei untuk " + name + " (" + loc + ").";
      },
      waFormTemplate: function (name, phone, interest, message) {
        return "Halo Ruang Arunika, saya " + name + " (" + phone + ").\nMinat properti: " + interest + ".\nPesan: " + message;
      }
    },
    en: {
      metaTitle: "Ruang Arunika — Modern Tropical Property Developer & Curator",
      brandAria: "Ruang Arunika — Home",
      navAria: "Primary navigation",
      mobileNavAria: "Mobile navigation",
      langGroupAria: "Select language",
      openMenuAria: "Open navigation menu",
      closeMenuAria: "Close navigation menu",
      "nav.home": "Home",
      "nav.profile": "Profile",
      "nav.catalog": "Listings",
      "nav.area": "Estate",
      "nav.gallery": "Gallery",
      contactCta: "Contact Us",
      "hero.eyebrowCity": "Bandung & Surroundings",
      "hero.eyebrowRole": "Property Developer & Curator",
      "hero.titleBefore": "Measured Living with",
      "hero.titleAccent": "Morning Light",
      "hero.titleAfter": "& Green Courts",
      "hero.lead": "Ruang Arunika designs and markets modern tropical real estate — from landed houses, boutique apartments, and serviced plots to creative commercial ateliers built for lasting comfort.",
      "hero.ctaPrimary": "Book a Consultation",
      "hero.ctaSecondary": "Browse Listings",
      "hero.metricVal1": "12–18 Mos",
      "hero.metrics.0": "Active projects (sample)",
      "hero.metrics.1": "Est. handover (sample)",
      "hero.metrics.2": "Legal guidance (sample)",
      "hero.imageAlt": "Modern tropical residence by Ruang Arunika with board-formed concrete and reflection pool at dawn",
      "hero.captionLeft": "Primary Cluster · East-Facing",
      "hero.captionRight": "6.885°S · 107.613°E (Sample)",
      "hero.categoriesAria": "Choose property category",
      "hero.quick.0.index": "01 · Homes",
      "hero.quick.0.spec": "Land 90–150 m²",
      "hero.quick.0.title": "Landed Houses",
      "hero.quick.0.desc": "Two-story clusters with inner courts & cross ventilation.",
      "hero.quick.1.index": "02 · Vertical",
      "hero.quick.1.spec": "SG 54 m²",
      "hero.quick.1.title": "Apartments",
      "hero.quick.1.desc": "Mid-rise lofts with curved planted balconies.",
      "hero.quick.2.index": "03 · Land",
      "hero.quick.2.spec": "Plot 135 m²",
      "hero.quick.2.title": "Serviced Plots",
      "hero.quick.2.desc": "Level ready-to-build lots along the green spine.",
      "hero.quick.3.index": "04 · Retail",
      "hero.quick.3.spec": "Floor 132 m²",
      "hero.quick.3.title": "Commercial",
      "hero.quick.3.desc": "Two-level ateliers for studios, clinics & retail.",
      "profile.imageAlt": "Ruang Arunika architectural desk with timber scale model, rolled blueprints, and tropical foliage",
      "profile.kicker": "About Ruang Arunika · Developer & Agency Profile",
      "profile.title": "Architectural Precision Rooted in the Tropics",
      "profile.body": "Starting as a residential design studio, Ruang Arunika pairs drafting-table rigor with cool highland sites. Every release provides transparent material specs, clear title documentation, and guided transactions from site walk to key handover.",
      "profile.cred.0.label": "Track Record (Sample)",
      "profile.cred.0.value": "Since 2017 · 4 curated estates",
      "profile.cred.1.label": "Business Entity (Sample)",
      "profile.cred.1.value": "PT Arunika Graha Mandiri [Sample NIB]",
      "profile.cred.2.label": "Core Services",
      "profile.cred.2.value": "Development, curation & mortgage advisory",
      "profile.cred.3.label": "Focus Areas",
      "profile.cred.3.value": "North Bandung, Setiabudi & Cibiru",
      "profile.adv.0.index": "01 · Design Advantage",
      "profile.adv.0.title": "Daylight Orientation & Natural Cross Breeze",
      "profile.adv.0.desc": "Tall window bays, calibrated overhangs, and inner gardens lower midday heat gain and reduce year-round cooling loads.",
      "profile.adv.1.index": "02 · Transparency",
      "profile.adv.1.title": "Open Specifications & Cost Breakdown",
      "profile.adv.1.desc": "Material schedules, exact plot boundaries, and applicable tax components are shared upfront prior to booking.",
      "profile.adv.2.index": "03 · Advisory",
      "profile.adv.2.title": "Mortgage & Legal Assistance",
      "profile.adv.2.desc": "Our advisors guide document checks, repayment estimates, deed execution, and title transfer with partner notaries (sample).",
      "profile.adv.3.index": "04 · Sustainable Infrastructure",
      "profile.adv.3.title": "Covered Drainage, Infiltration Wells & Shaded Walks",
      "profile.adv.3.desc": "Each enclave preserves dedicated green space, permeable paving for rainwater recharge, and safe pedestrian paths.",
      "catalog.kicker": "Property Catalog · Curated Assets",
      "catalog.title": "Selected Units & Ready Plots",
      "catalog.desc": "Filter listings by property type or neighborhood. All prices and availability statuses are displayed as illustrative sample data.",
      "catalog.filterGroupAria": "Filter property type",
      "catalog.types.semua": "All",
      "catalog.types.rumah": "Houses",
      "catalog.types.apartemen": "Apartments",
      "catalog.types.tanah": "Land",
      "catalog.types.komersial": "Commercial",
      "catalog.locationLabel": "Location",
      "catalog.loc.semua": "All Locations",
      "catalog.loc.bandung-utara": "North Bandung",
      "catalog.loc.setiabudi": "Setiabudi",
      "catalog.loc.cibiru-timur": "East Cibiru",
      "catalog.dataSample": "Sample data",
      "catalog.priceSample": "Sample price",
      "catalog.viewSpecs": "View Specs",
      "catalog.emptyBefore": "No units match this type and location filter. Switch back to",
      "catalog.emptyHighlight": "All Locations",
      "catalog.emptyAfter": "to view the full catalog.",
      "catalog.detailKicker": "Selected Property Datasheet",
      "catalog.landLabel": "Land Area",
      "catalog.buildingLabel": "Building Area",
      "catalog.roomsLabel": "Rooms & Baths",
      "catalog.utilityLabel": "Utilities",
      "catalog.askWa": "Inquire via WhatsApp",
      "catalog.seeFloorplan": "View Floorplan & Compare",
      "catalog.testimonialsAria": "Sample buyer testimonials",
      "catalog.testi.0.quote": "“From walking the site to reviewing the drafting plans, everything was straightforward. Every building spec was written clearly before signing.”",
      "catalog.testi.0.role": "Architect & Homeowner (Sample Testimonial)",
      "catalog.testi.1.quote": "“We chose this neighborhood for its shaded pedestrian paths and how bright the living room stays all morning without turning on lights.”",
      "catalog.testi.1.role": "Design Studio Principal (Sample Testimonial)",
      "kawasan.kicker": "Projects & Estate · Green Masterplan",
      "kawasan.title": "A Calm Residential Estate Around a Central Park",
      "kawasan.desc": "Plot blocks follow the natural contour of the land so every home enjoys open sightlines, tree shade, and dedicated stormwater drainage separated from the main drive.",
      "kawasan.prog.0.label": "Land Grading & Estate Roads",
      "kawasan.prog.0.pct": "100% (Sample)",
      "kawasan.prog.1.label": "Central Park & Pedestrian Paths",
      "kawasan.prog.1.pct": "85% (Sample)",
      "kawasan.prog.2.label": "Phase 1 Home Construction",
      "kawasan.prog.2.pct": "62% (Sample)",
      "kawasan.imageAlt": "Shaded stone pedestrian path through the green park of Ruang Arunika estate in morning light",
      "kawasan.fpKicker": "Unit Types & Schematic Floorplans",
      "kawasan.fpTitle": "Landed Home Spatial Comparison",
      "kawasan.fpTablistAria": "Select home floorplan type",
      "kawasan.ltLabel": "Land Area",
      "kawasan.lbLabel": "Floor Area",
      "kawasan.roomsLabel": "Room Layout",
      "kawasan.priceLabel": "Est. Price",
      "kawasan.fpNote": "Note: Floorplans are conceptual diagrams and remain subject to final developer construction drawings.",
      "kawasan.tableAria": "Sample unit type comparison table",
      "kawasan.cols.0": "Unit Type",
      "kawasan.cols.1": "Land Area",
      "kawasan.cols.2": "Floor Area",
      "kawasan.cols.3": "Bedrooms",
      "kawasan.cols.4": "Carport",
      "kawasan.cols.5": "Sample Price",
      "kawasan.fac.0.title": "Parks & Green Spine",
      "kawasan.fac.0.desc": "Shaded pocket lawns with seating benches and connected walkways between clusters.",
      "kawasan.fac.1.title": "Single-Gate Security",
      "kawasan.fac.1.desc": "Monitored entry gate paired with low-glare energy-saving street lighting.",
      "kawasan.fac.2.title": "Education Access",
      "kawasan.fac.2.desc": "Roughly 10–15 minutes to schools and major universities in North Bandung (sample est.).",
      "kawasan.fac.3.title": "Toll & Retail Corridor",
      "kawasan.fac.3.desc": "Convenient access to highway exits, healthcare clinics, and daily dining (sample dist.).",
      "schemes.kicker": "Purchase Schemes · Illustrative Examples",
      "schemes.title": "Payment Options Aligned With Your Plan",
      "schemes.desc": "Down payments, tenors, and installments shown below are illustrative examples. Final terms follow seller agreements and partner banks.",
      "schemes.cards.0.tag": "Option A",
      "schemes.cards.0.title": "Full Cash",
      "schemes.cards.0.rate": "Single settlement (30 days · sample)",
      "schemes.cards.0.items.0": "Streamlined contract execution",
      "schemes.cards.0.items.1": "Priority handover scheduling",
      "schemes.cards.0.items.2": "Legal verification & deed support",
      "schemes.cards.0.cta": "Request Sample Quote",
      "schemes.cards.1.tag": "Option B · Popular (Sample)",
      "schemes.cards.1.title": "Partner Bank Mortgage",
      "schemes.cards.1.rate": "DP from 10% · Up to 20 yrs (sample)",
      "schemes.cards.1.items.0": "Guided mortgage document review",
      "schemes.cards.1.items.1": "Transparent monthly estimate upfront",
      "schemes.cards.1.items.2": "Sharia and conventional financing options",
      "schemes.cards.1.cta": "Consult on Mortgage",
      "schemes.cards.2.tag": "Option C",
      "schemes.cards.2.title": "Staged Installment",
      "schemes.cards.2.rate": "Developer plan 12–24× (sample)",
      "schemes.cards.2.items.0": "Direct payments to official account",
      "schemes.cards.2.items.1": "Milestones tied to build progress",
      "schemes.cards.2.items.2": "No bank underwriting step required",
      "schemes.cards.2.cta": "Ask About Terms",
      "schemes.note": "Sample cost note: Listed prices generally exclude acquisition tax (BPHTB), notary/deed fees (AJB), title transfer, and bank mortgage fees under prevailing regulations.",
      "gallery.kicker": "Curated Gallery · 6 Unique Photos",
      "gallery.title": "Architectural Frames & Living Spaces",
      "gallery.desc": "A collection of six primary visuals presented in organic non-rectangular cutouts reflecting Ruang Arunika’s open spatial language.",
      "gallery.items.0.title": "01. Main Facade at Dawn",
      "gallery.items.0.tag": "Exterior",
      "gallery.items.0.alt": "Modern tropical residence by Ruang Arunika at sunrise",
      "gallery.items.1.title": "02. Studio & Scale Model",
      "gallery.items.1.tag": "Design",
      "gallery.items.1.alt": "Ruang Arunika design desk with timber house model and blueprints",
      "gallery.items.2.title": "03. Cluster Type 96",
      "gallery.items.2.tag": "Landed Home",
      "gallery.items.2.alt": "Two-story facade of Cluster Arunika Type 96",
      "gallery.items.3.title": "04. Loft Terrace Balconies",
      "gallery.items.3.tag": "Apartment",
      "gallery.items.3.alt": "Curved concrete balconies with trailing greenery at Loft Terrace",
      "gallery.items.4.title": "05. Park & Ready Plots",
      "gallery.items.4.tag": "Green Estate",
      "gallery.items.4.alt": "Stone pedestrian path across the landscaped green estate",
      "gallery.items.5.title": "06. Atelier Retail Row",
      "gallery.items.5.tag": "Commercial",
      "gallery.items.5.alt": "Two-story boutique commercial ateliers along a shaded sidewalk",
      "gallery.visitKicker": "Site Visit",
      "gallery.visitTitle": "Want to Experience the Morning Light in Person?",
      "gallery.visitDesc": "Schedule a morning walkthrough between 08:30–11:00 WIB to feel the sun orientation and natural airflow inside the show unit.",
      "gallery.visitCta": "Schedule a Walkthrough",
      "contact.kicker": "Contact & Marketing Gallery",
      "contact.title": "Start Your Property Conversation",
      "contact.desc": "Reach our marketing advisors via WhatsApp or the form alongside to request a concise brochure and current sample availability.",
      "contact.addressLabel": "Marketing Gallery Address (Sample)",
      "contact.waLabel": "WhatsApp (Sample Number)",
      "contact.emailLabel": "Email (Sample)",
      "contact.hoursLabel": "Service Hours",
      "contact.hoursValue": "Mon–Sun, 08:30–17:00 WIB (Sample)",
      "contact.socialAria": "Social media links",
      "contact.mapTitle": "Sample Google Maps location of Ruang Arunika marketing gallery in Bandung",
      "contact.formTitle": "WhatsApp Inquiry Form",
      "contact.formDesc": "Your entry is validated directly in your browser and prepared as a WhatsApp message without storing anything on a server.",
      "contact.nameLabel": "Full Name",
      "contact.namePlaceholder": "Example: Aditya Mahendra",
      "contact.phoneLabel": "WhatsApp Number",
      "contact.phonePlaceholder": "Example: 081234567890",
      "contact.interestLabel": "Property Category of Interest",
      "contact.messageLabel": "Message or Preferred Visit Time",
      "contact.messagePlaceholder": "Share your question or preferred day for a site walkthrough.",
      "contact.submitBtn": "Prepare WhatsApp Message",
      "footer.desc": "Modern tropical property developer and curator in Bandung. All figures, prices, legal records, and testimonials are illustrative samples.",
      "footer.navAria": "Page section links",
      "footer.address": "Jl. Arunika Raya No. 18, Bandung (Sample)",
      "footer.copyright": "© 2026 Ruang Arunika. All demo data is illustrative.",
      "footer.langIndicator": "Language: English",
      "footer.waAria": "Contact Ruang Arunika on WhatsApp",
      interestOptions: [
        "Landed House — Cluster Arunika Type 96",
        "Apartment — Loft Arunika Terrace",
        "Serviced Plot — East Garden Plot",
        "Commercial — Atelier Niaga Arunika",
        "General Consultation / Site Visit"
      ],
      unitTabPrefix: "Type",
      errName: "Please enter your full name (at least 3 characters).",
      errPhone: "Use a valid Indonesian phone format (e.g., 081234567890).",
      errMessage: "Please enter your inquiry or visit plan (at least 8 characters).",
      errSummary: "Please review the highlighted fields before continuing to WhatsApp.",
      successText: "Your inquiry is ready. Click the link below to open WhatsApp with your formatted message:",
      continueWa: "Continue to WhatsApp",
      waGreeting: "Hello Ruang Arunika, I would like to inquire about your properties.",
      waUnitTemplate: function (name, loc) {
        return "Hello Ruang Arunika, I am interested in specs and a site visit schedule for " + name + " (" + loc + ").";
      },
      waFormTemplate: function (name, phone, interest, message) {
        return "Hello Ruang Arunika, I am " + name + " (" + phone + ").\nProperty interest: " + interest + ".\nMessage: " + message;
      }
    }
  };

  const PROPERTIES = [
    {
      id: "arunika-96",
      type: "rumah",
      location: "bandung-utara",
      image: "assets/images/klaster-rumah.webp",
      frameClass: "frame-chamfer",
      id_copy: {
        name: "Klaster Arunika Tipe 96",
        typeLabel: "Rumah Tapak",
        locationLabel: "Bandung Utara",
        alt: "Fasad rumah tropis modern dua lantai Klaster Arunika Tipe 96 dengan taman depan",
        price: "Rp1,48 Miliar",
        priceNote: "Harga contoh · belum termasuk biaya pajak",
        specs: ["LT 120 m²", "LB 96 m²", "3+1 KT", "3 KM"],
        land: "120 m²",
        building: "96 m²",
        beds: "3 + 1 Kamar",
        baths: "3 Kamar Mandi",
        power: "2.200 VA",
        water: "Artetis & PDAM",
        status: "Unit contoh · Siap huni tahap 1",
        summary: "Rumah dua lantai berorientasi timur agar cahaya pagi masuk ke ruang keluarga tanpa menyilaukan area kerja di lantai atas."
      },
      en_copy: {
        name: "Cluster Arunika Type 96",
        typeLabel: "Landed House",
        locationLabel: "North Bandung",
        alt: "Facade of two-story modern tropical Cluster Arunika Type 96 home with landscaped front garden",
        price: "IDR 1.48B",
        priceNote: "Sample price · excludes taxes",
        specs: ["Land 120 m²", "Floor 96 m²", "3+1 BR", "3 BA"],
        land: "120 m²",
        building: "96 m²",
        beds: "3 + 1 Bedrooms",
        baths: "3 Bathrooms",
        power: "2,200 VA",
        water: "Deep Well & PDAM",
        status: "Sample unit · Phase 1 ready",
        summary: "An east-facing two-story house designed to bring gentle morning daylight into the family court without glare in the upstairs workspace."
      }
    },
    {
      id: "sky-loft-54",
      type: "apartemen",
      location: "setiabudi",
      image: "assets/images/apartemen-sky.webp",
      frameClass: "frame-niche",
      id_copy: {
        name: "Loft Arunika Terrace",
        typeLabel: "Apartemen",
        locationLabel: "Setiabudi",
        alt: "Fasad apartemen butik Arunika dengan balkon beton melengkung dan tanaman menjuntai",
        price: "Rp890 Juta",
        priceNote: "Harga contoh · strata title contoh",
        specs: ["SG 54 m²", "2 KT", "1 KM", "Balkon Taman"],
        land: "— (Hunian Vertikal)",
        building: "54 m² (Semi-gross)",
        beds: "2 Kamar",
        baths: "1 Kamar Mandi",
        power: "2.200 VA",
        water: "PDAM Kawasan",
        status: "Unit contoh · Tersedia 6 unit",
        summary: "Apartemen mid-rise berkepadatan rendah dengan balkon lengkung bertanam, sirkulasi silang, dan akses cepat ke koridor Setiabudi."
      },
      en_copy: {
        name: "Loft Arunika Terrace",
        typeLabel: "Apartment",
        locationLabel: "Setiabudi",
        alt: "Boutique mid-rise apartment facade with curved concrete balconies and trailing plants",
        price: "IDR 890M",
        priceNote: "Sample price · sample strata title",
        specs: ["SG 54 m²", "2 BR", "1 BA", "Garden Balcony"],
        land: "— (Vertical Living)",
        building: "54 m² (Semi-gross)",
        beds: "2 Bedrooms",
        baths: "1 Bathroom",
        power: "2,200 VA",
        water: "Estate PDAM",
        status: "Sample unit · 6 available",
        summary: "A low-density mid-rise loft featuring curved planted balconies, cross ventilation, and quick access to the Setiabudi corridor."
      }
    },
    {
      id: "kavling-hijau",
      type: "tanah",
      location: "cibiru-timur",
      image: "assets/images/kawasan-hijau.webp",
      frameClass: "frame-contour",
      id_copy: {
        name: "Kavling Taman Timur",
        typeLabel: "Tanah Kavling",
        locationLabel: "Cibiru Timur",
        alt: "Jalur pedestrian berbatu di kawasan kavling tanah hijau Ruang Arunika",
        price: "Rp540 Juta",
        priceNote: "Harga contoh · per 135 m²",
        specs: ["LT 135 m²", "9 × 15 m", "Siap Bangun"],
        land: "135 m² (9 × 15 m)",
        building: "Siap bangun (KDB 60%)",
        beds: "Lahan matang",
        baths: "Saluran & akses siap",
        power: "Jaringan PLN tersedia",
        water: "Sumber kawasan",
        status: "Unit contoh · SHM pecah contoh",
        summary: "Lahan datar siap bangun di sisi jalur hijau kawasan dengan akses jalan lingkungan lebar 7 meter dan drainase tertutup."
      },
      en_copy: {
        name: "East Garden Plot",
        typeLabel: "Serviced Plot",
        locationLabel: "East Cibiru",
        alt: "Stone pedestrian walkway beside ready-to-build green residential plots at Ruang Arunika",
        price: "IDR 540M",
        priceNote: "Sample price · per 135 m²",
        specs: ["Land 135 m²", "9 × 15 m", "Ready to Build"],
        land: "135 m² (9 × 15 m)",
        building: "Ready to build (60% BCR)",
        beds: "Serviced lot",
        baths: "Drainage & access ready",
        power: "PLN grid available",
        water: "Estate supply",
        status: "Sample unit · Sample split SHM",
        summary: "Level ready-to-build land alongside the estate green spine with a 7-meter internal road and covered stormwater drainage."
      }
    },
    {
      id: "atelier-20",
      type: "komersial",
      location: "bandung-utara",
      image: "assets/images/komersial-atelier.webp",
      frameClass: "frame-ticket",
      id_copy: {
        name: "Atelier Niaga Arunika",
        typeLabel: "Komersial",
        locationLabel: "Bandung Utara",
        alt: "Deretan ruang komersial dan atelier dua lantai dengan jalur pejalan kaki teduh",
        price: "Rp2,15 Miliar",
        priceNote: "Harga contoh · cocok untuk studio & kafe",
        specs: ["LT 75 m²", "LB 132 m²", "2 Lantai", "4.400 VA"],
        land: "75 m² (5 × 15 m)",
        building: "132 m² (2 lantai)",
        beds: "Ruang kerja fleksibel",
        baths: "2 Toilet",
        power: "4.400 VA",
        water: "PDAM & tandon",
        status: "Unit contoh · Pre-order tahap 2",
        summary: "Ruang usaha modern berkonsep galeri kaca tinggi dengan trotoar teduh untuk studio desain, klinik butik, atau kedai kopi."
      },
      en_copy: {
        name: "Atelier Niaga Arunika",
        typeLabel: "Commercial",
        locationLabel: "North Bandung",
        alt: "Row of two-story boutique commercial ateliers with shaded pedestrian sidewalk",
        price: "IDR 2.15B",
        priceNote: "Sample price · ideal for studio & cafe",
        specs: ["Land 75 m²", "Floor 132 m²", "2 Levels", "4,400 VA"],
        land: "75 m² (5 × 15 m)",
        building: "132 m² (2 floors)",
        beds: "Flexible workspace",
        baths: "2 Restrooms",
        power: "4,400 VA",
        water: "PDAM & cistern",
        status: "Sample unit · Phase 2 pre-order",
        summary: "Contemporary gallery-style retail frontage with double-height glazing and shaded sidewalks suited for design studios, clinics, or cafes."
      }
    }
  ];

  const FLOORPLANS = {
    "68": {
      lt: "90 m² (6 × 15 m)",
      lb: "68 m² (2 Lantai)",
      id_copy: {
        label: "Tipe 68",
        title: "Tipe 68 · Lahan 90 m²",
        subtitle: "Cocok untuk keluarga muda yang mengutamakan ruang keluarga terbuka dan taman belakang.",
        beds: "2 KT",
        carport: "1 Mobil",
        rooms: "2 KT · 2 KM · Carport 1",
        price: "Rp1,09 Miliar (Contoh)",
        priceShort: "Rp1,09 Miliar",
        aria: "Skema denah arsitektural Tipe 68",
        axisTop: "Lebar Kavling · 6,0 m (Skema Contoh)",
        axisSide: "15,0 m",
        rLiving: "Ruang Keluarga",
        dLiving: "3,6 × 5,2 m",
        rCarport: "Carport & Teras",
        rMaster: "Kamar Utama",
        dMaster: "3,4 × 3,8 m",
        rKitchen: "Dapur",
        rGarden: "Taman"
      },
      en_copy: {
        label: "Type 68",
        title: "Type 68 · 90 m² Plot",
        subtitle: "Ideal for young families prioritizing an open living space and calm rear garden.",
        beds: "2 BR",
        carport: "1 Car",
        rooms: "2 BR · 2 BA · 1-Carport",
        price: "IDR 1.09B (Sample)",
        priceShort: "IDR 1.09B",
        aria: "Architectural floorplan diagram Type 68",
        axisTop: "Plot Width · 6.0 m (Sample Plan)",
        axisSide: "15.0 m",
        rLiving: "Living Room",
        dLiving: "3.6 × 5.2 m",
        rCarport: "Carport & Porch",
        rMaster: "Master Suite",
        dMaster: "3.4 × 3.8 m",
        rKitchen: "Kitchen",
        rGarden: "Garden"
      }
    },
    "96": {
      lt: "120 m² (8 × 15 m)",
      lb: "96 m² (2 Lantai)",
      id_copy: {
        label: "Tipe 96",
        title: "Tipe 96 · Lahan 120 m²",
        subtitle: "Unit unggulan dengan void tengah untuk pencahayaan alami, dapur kering-basah, dan ruang kerja terpisah.",
        beds: "3+1 KT",
        carport: "2 Mobil",
        rooms: "3+1 KT · 3 KM · Carport 2",
        price: "Rp1,48 Miliar (Contoh)",
        priceShort: "Rp1,48 Miliar",
        aria: "Skema denah arsitektural Tipe 96",
        axisTop: "Lebar Kavling · 8,0 m (Skema Contoh)",
        axisSide: "15,0 m",
        rLiving: "Ruang Tamu",
        dLiving: "3,5 × 4,8 m",
        rCarport: "Carport 2 Mobil",
        rDining: "Makan + Void",
        dDining: "3,0 × 4,2 m",
        rStudy: "Ruang Kerja",
        rMaster: "Kamar Utama",
        dMaster: "3,8 × 4,0 m",
        rGarden: "Taman Dalam"
      },
      en_copy: {
        label: "Type 96",
        title: "Type 96 · 120 m² Plot",
        subtitle: "Flagship layout featuring a central daylight void, wet/dry kitchen, and dedicated study.",
        beds: "3+1 BR",
        carport: "2 Cars",
        rooms: "3+1 BR · 3 BA · 2-Carport",
        price: "IDR 1.48B (Sample)",
        priceShort: "IDR 1.48B",
        aria: "Architectural floorplan diagram Type 96",
        axisTop: "Plot Width · 8.0 m (Sample Plan)",
        axisSide: "15.0 m",
        rLiving: "Lounge",
        dLiving: "3.5 × 4.8 m",
        rCarport: "2-Car Carport",
        rDining: "Dining + Void",
        dDining: "3.0 × 4.2 m",
        rStudy: "Home Study",
        rMaster: "Master Suite",
        dMaster: "3.8 × 4.0 m",
        rGarden: "Inner Court"
      }
    },
    "124": {
      lt: "150 m² (10 × 15 m)",
      lb: "124 m² (2 Lantai)",
      id_copy: {
        label: "Tipe 124",
        title: "Tipe 124 · Lahan 150 m²",
        subtitle: "Hunian sudut lapang dengan halaman samping, kamar tidur lantai dasar untuk tamu atau orang tua, dan teras luas.",
        beds: "4+1 KT",
        carport: "2 Mobil",
        rooms: "4+1 KT · 4 KM · Carport 2",
        price: "Rp1,92 Miliar (Contoh)",
        priceShort: "Rp1,92 Miliar",
        aria: "Skema denah arsitektural Tipe 124",
        axisTop: "Lebar Kavling · 10,0 m (Skema Contoh)",
        axisSide: "15,0 m",
        rSide: "Taman Samping",
        rLiving: "Ruang Keluarga",
        dLiving: "4,2 × 5,0 m",
        rCarport: "Carport & Foyer",
        rGuest: "KT Tamu",
        rKitchen: "Dapur Basah",
        rDining: "Ruang Makan & Teras Belakang"
      },
      en_copy: {
        label: "Type 124",
        title: "Type 124 · 150 m² Plot",
        subtitle: "Generous corner home with side garden, ground-floor guest suite, and wide terrace.",
        beds: "4+1 BR",
        carport: "2 Cars",
        rooms: "4+1 BR · 4 BA · 2-Carport",
        price: "IDR 1.92B (Sample)",
        priceShort: "IDR 1.92B",
        aria: "Architectural floorplan diagram Type 124",
        axisTop: "Plot Width · 10.0 m (Sample Plan)",
        axisSide: "15.0 m",
        rSide: "Side Garden",
        rLiving: "Living Room",
        dLiving: "4.2 × 5.0 m",
        rCarport: "Carport & Foyer",
        rGuest: "Guest Room",
        rKitchen: "Wet Kitchen",
        rDining: "Dining & Rear Terrace"
      }
    }
  };

  function buildWhatsAppUrl(message) {
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  }

  function resolveInitialLang() {
    try {
      return localStorage.getItem(LANG_STORAGE_KEY) === "en" ? "en" : "id";
    } catch {
      return "id";
    }
  }

  function buildFloorplanSvg(unitKey, c) {
    if (unitKey === "68") {
      return (
        '<svg class="blueprint-svg" viewBox="0 0 420 260" role="img" aria-label="' + c.aria + '">' +
        '<defs><pattern id="bpGrid68" width="20" height="20" patternUnits="userSpaceOnUse">' +
        '<path d="M20 0H0V20" fill="none" stroke="#1739b7" stroke-opacity="0.08" stroke-width="1"/></pattern></defs>' +
        '<rect width="420" height="260" fill="url(#bpGrid68)"/>' +
        '<rect x="44" y="34" width="332" height="192" fill="#ffffff" stroke="#1739b7" stroke-width="3"/>' +
        '<line x1="194" y1="34" x2="194" y2="226" stroke="#1739b7" stroke-width="2"/>' +
        '<line x1="194" y1="130" x2="376" y2="130" stroke="#1739b7" stroke-width="2"/>' +
        '<line x1="44" y1="158" x2="194" y2="158" stroke="#1739b7" stroke-width="1.5" stroke-dasharray="5 4"/>' +
        '<rect x="296" y="130" width="80" height="96" fill="#eef3ff" stroke="#1739b7" stroke-width="1.5"/>' +
        '<path d="M126 158 A24 24 0 0 1 150 134" fill="none" stroke="#1739b7" stroke-width="1.4"/>' +
        '<text x="119" y="96" text-anchor="middle" fill="#141821" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="600">' + c.rLiving + '</text>' +
        '<text x="119" y="114" text-anchor="middle" fill="#505b70" font-family="IBM Plex Mono, monospace" font-size="10.5">' + c.dLiving + '</text>' +
        '<text x="119" y="196" text-anchor="middle" fill="#141821" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">' + c.rCarport + '</text>' +
        '<text x="285" y="84" text-anchor="middle" fill="#141821" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600">' + c.rMaster + '</text>' +
        '<text x="285" y="102" text-anchor="middle" fill="#505b70" font-family="IBM Plex Mono, monospace" font-size="10.5">' + c.dMaster + '</text>' +
        '<text x="245" y="182" text-anchor="middle" fill="#141821" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600">' + c.rKitchen + '</text>' +
        '<text x="336" y="182" text-anchor="middle" fill="#1739b7" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600">' + c.rGarden + '</text>' +
        '<text x="210" y="20" text-anchor="middle" fill="#1739b7" font-family="IBM Plex Mono, monospace" font-size="11">' + c.axisTop + '</text>' +
        '<text x="22" y="132" text-anchor="middle" fill="#1739b7" font-family="IBM Plex Mono, monospace" font-size="10.5" transform="rotate(-90 22 132)">' + c.axisSide + '</text>' +
        '</svg>'
      );
    }
    if (unitKey === "124") {
      return (
        '<svg class="blueprint-svg" viewBox="0 0 420 260" role="img" aria-label="' + c.aria + '">' +
        '<defs><pattern id="bpGrid124" width="20" height="20" patternUnits="userSpaceOnUse">' +
        '<path d="M20 0H0V20" fill="none" stroke="#1739b7" stroke-opacity="0.08" stroke-width="1"/></pattern></defs>' +
        '<rect width="420" height="260" fill="url(#bpGrid124)"/>' +
        '<rect x="34" y="34" width="352" height="192" fill="#ffffff" stroke="#1739b7" stroke-width="3"/>' +
        '<rect x="34" y="34" width="54" height="192" fill="#eef3ff" stroke="#1739b7" stroke-width="1.5"/>' +
        '<line x1="210" y1="34" x2="210" y2="226" stroke="#1739b7" stroke-width="2"/>' +
        '<line x1="88" y1="128" x2="386" y2="128" stroke="#1739b7" stroke-width="2"/>' +
        '<line x1="300" y1="34" x2="300" y2="128" stroke="#1739b7" stroke-width="2"/>' +
        '<text x="61" y="132" text-anchor="middle" fill="#1739b7" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="600" transform="rotate(-90 61 132)">' + c.rSide + '</text>' +
        '<text x="149" y="84" text-anchor="middle" fill="#141821" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600">' + c.rLiving + '</text>' +
        '<text x="149" y="102" text-anchor="middle" fill="#505b70" font-family="IBM Plex Mono, monospace" font-size="10">' + c.dLiving + '</text>' +
        '<text x="149" y="182" text-anchor="middle" fill="#141821" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600">' + c.rCarport + '</text>' +
        '<text x="255" y="84" text-anchor="middle" fill="#141821" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600">' + c.rGuest + '</text>' +
        '<text x="343" y="84" text-anchor="middle" fill="#141821" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600">' + c.rKitchen + '</text>' +
        '<text x="298" y="182" text-anchor="middle" fill="#141821" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600">' + c.rDining + '</text>' +
        '<text x="210" y="20" text-anchor="middle" fill="#1739b7" font-family="IBM Plex Mono, monospace" font-size="11">' + c.axisTop + '</text>' +
        '<text x="16" y="132" text-anchor="middle" fill="#1739b7" font-family="IBM Plex Mono, monospace" font-size="10.5" transform="rotate(-90 16 132)">' + c.axisSide + '</text>' +
        '</svg>'
      );
    }
    return (
      '<svg class="blueprint-svg" viewBox="0 0 420 260" role="img" aria-label="' + c.aria + '">' +
      '<defs><pattern id="bpGrid96" width="20" height="20" patternUnits="userSpaceOnUse">' +
      '<path d="M20 0H0V20" fill="none" stroke="#1739b7" stroke-opacity="0.08" stroke-width="1"/></pattern></defs>' +
      '<rect width="420" height="260" fill="url(#bpGrid96)"/>' +
      '<rect x="38" y="34" width="344" height="192" fill="#ffffff" stroke="#1739b7" stroke-width="3"/>' +
      '<line x1="168" y1="34" x2="168" y2="226" stroke="#1739b7" stroke-width="2"/>' +
      '<line x1="276" y1="34" x2="276" y2="226" stroke="#1739b7" stroke-width="2"/>' +
      '<line x1="168" y1="138" x2="382" y2="138" stroke="#1739b7" stroke-width="2"/>' +
      '<rect x="276" y="138" width="106" height="88" fill="#eef3ff" stroke="#1739b7" stroke-width="1.5"/>' +
      '<rect x="38" y="156" width="130" height="70" fill="#f8fafd" stroke="#1739b7" stroke-width="1.5" stroke-dasharray="5 4"/>' +
      '<text x="103" y="96" text-anchor="middle" fill="#141821" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="600">' + c.rLiving + '</text>' +
      '<text x="103" y="114" text-anchor="middle" fill="#505b70" font-family="IBM Plex Mono, monospace" font-size="10">' + c.dLiving + '</text>' +
      '<text x="103" y="196" text-anchor="middle" fill="#141821" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600">' + c.rCarport + '</text>' +
      '<text x="222" y="88" text-anchor="middle" fill="#141821" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">' + c.rDining + '</text>' +
      '<text x="222" y="106" text-anchor="middle" fill="#505b70" font-family="IBM Plex Mono, monospace" font-size="10">' + c.dDining + '</text>' +
      '<text x="222" y="186" text-anchor="middle" fill="#141821" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600">' + c.rStudy + '</text>' +
      '<text x="329" y="88" text-anchor="middle" fill="#141821" font-family="Plus Jakarta Sans, sans-serif" font-size="12" font-weight="600">' + c.rMaster + '</text>' +
      '<text x="329" y="106" text-anchor="middle" fill="#505b70" font-family="IBM Plex Mono, monospace" font-size="10">' + c.dMaster + '</text>' +
      '<text x="329" y="186" text-anchor="middle" fill="#1739b7" font-family="Plus Jakarta Sans, sans-serif" font-size="11.5" font-weight="600">' + c.rGarden + '</text>' +
      '<text x="210" y="20" text-anchor="middle" fill="#1739b7" font-family="IBM Plex Mono, monospace" font-size="11">' + c.axisTop + '</text>' +
      '<text x="18" y="132" text-anchor="middle" fill="#1739b7" font-family="IBM Plex Mono, monospace" font-size="10.5" transform="rotate(-90 18 132)">' + c.axisSide + '</text>' +
      '</svg>'
    );
  }

  /* ---- State ---- */
  const state = {
    lang: resolveInitialLang(),
    type: "semua",
    location: "semua",
    selectedId: "arunika-96",
    floorplanKey: "96"
  };

  /* ---- 1. Mobile Navigation Drawer ---- */
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    const t = I18N[state.lang];
    mobileDrawer.classList.toggle("is-open", open);
    document.documentElement.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? t.closeMenuAria : t.openMenuAria);
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", function () {
      setDrawerOpen(!mobileDrawer.classList.contains("is-open"));
    });

    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setDrawerOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setDrawerOpen(false);
    });

    // Tutup menu saat pindah ke desktop (harus sama dengan max-width: 1024px di style.css)
    const desktopQuery = window.matchMedia("(min-width: 1025px)");
    const onBreakpoint = function (event) { if (event.matches) setDrawerOpen(false); };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", onBreakpoint);
    else desktopQuery.addListener(onBreakpoint);
  }

  /* ---- 2. Katalog Filter & Quick-Jump ---- */
  const typeButtons = document.querySelectorAll("[data-filter-type]");
  const locationSelect = document.getElementById("locationFilter");
  const propertyCards = document.querySelectorAll(".property-card");
  const catalogEmpty = document.getElementById("catalogEmpty");

  function applyCatalogFilter() {
    let visibleCount = 0;

    propertyCards.forEach(function (card) {
      const cardType = card.getAttribute("data-type");
      const cardLoc = card.getAttribute("data-location");
      const matchesType = state.type === "semua" || cardType === state.type;
      const matchesLoc = state.location === "semua" || cardLoc === state.location;
      const show = matchesType && matchesLoc;

      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    typeButtons.forEach(function (btn) {
      const active = btn.getAttribute("data-filter-type") === state.type;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (catalogEmpty) {
      catalogEmpty.hidden = visibleCount > 0;
    }
  }

  typeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.type = btn.getAttribute("data-filter-type") || "semua";
      applyCatalogFilter();
    });
  });

  if (locationSelect) {
    locationSelect.addEventListener("change", function () {
      state.location = locationSelect.value || "semua";
      applyCatalogFilter();
    });
  }

  document.querySelectorAll("[data-jump-filter]").forEach(function (jumpBtn) {
    jumpBtn.addEventListener("click", function () {
      const nextType = jumpBtn.getAttribute("data-jump-filter") || "semua";
      state.type = nextType;
      state.location = "semua";
      if (locationSelect) locationSelect.value = "semua";
      applyCatalogFilter();
      const target = document.getElementById("katalog-properti");
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* ---- 3. Render Property Cards & Detail Panel ---- */
  function renderPropertyCards() {
    const copyKey = state.lang === "en" ? "en_copy" : "id_copy";
    propertyCards.forEach(function (card) {
      const id = card.getAttribute("data-id");
      const item = PROPERTIES.find(function (p) { return p.id === id; });
      if (!item) return;
      const c = item[copyKey];

      const img = card.querySelector('[data-prop-field="alt"]');
      if (img) img.setAttribute("alt", c.alt);

      const locEl = card.querySelector('[data-prop-field="locationLabel"]');
      if (locEl) locEl.textContent = c.locationLabel;

      const typeEl = card.querySelector('[data-prop-field="typeLabel"]');
      if (typeEl) typeEl.textContent = c.typeLabel;

      const nameEl = card.querySelector('[data-prop-field="name"]');
      if (nameEl) nameEl.textContent = c.name;

      const priceEl = card.querySelector('[data-prop-field="price"]');
      if (priceEl) priceEl.textContent = c.price;

      const specsEl = card.querySelector('[data-prop-field="specs"]');
      if (specsEl) {
        specsEl.innerHTML = "";
        c.specs.forEach(function (spec) {
          const span = document.createElement("span");
          span.textContent = spec;
          specsEl.appendChild(span);
        });
      }
    });
  }

  function renderPropertyDetail(propertyId) {
    const item = PROPERTIES.find(function (p) { return p.id === propertyId; }) || PROPERTIES[0];
    const c = item[state.lang === "en" ? "en_copy" : "id_copy"];
    const t = I18N[state.lang];
    state.selectedId = item.id;

    const imgEl = document.getElementById("detailImage");
    const frameEl = document.getElementById("detailFrame");
    if (imgEl) {
      imgEl.src = item.image;
      imgEl.alt = c.alt;
    }
    if (frameEl) {
      frameEl.className = "frame " + item.frameClass;
    }

    const setText = function (id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("detailMeta", c.locationLabel + " · " + c.typeLabel + " · " + c.status);
    setText("detailTitle", c.name);
    setText("detailSummary", c.summary);
    setText("detailPrice", c.price + " (" + c.priceNote + ")");
    setText("detailLand", c.land);
    setText("detailBuilding", c.building);
    setText("detailRooms", c.beds + " / " + c.baths);
    setText("detailUtility", c.power + " · " + c.water);

    const waBtn = document.getElementById("detailWaLink");
    if (waBtn) {
      waBtn.href = buildWhatsAppUrl(t.waUnitTemplate(c.name, c.locationLabel));
    }

    propertyCards.forEach(function (card) {
      card.classList.toggle("is-selected", card.getAttribute("data-id") === item.id);
    });
  }

  document.querySelectorAll("[data-select-unit]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const unitId = btn.getAttribute("data-select-unit");
      renderPropertyDetail(unitId);
      const detail = document.getElementById("detail-properti");
      if (detail) detail.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* ---- 4. Tipe Unit & Denah SVG Tabs ---- */
  const unitTabButtons = document.querySelectorAll("[data-floorplan-tab]");

  function renderFloorplanTable() {
    const copyKey = state.lang === "en" ? "en_copy" : "id_copy";
    document.querySelectorAll("[data-compare-row]").forEach(function (row) {
      const key = row.getAttribute("data-compare-row");
      const plan = FLOORPLANS[key];
      if (!plan) return;
      const c = plan[copyKey];

      const labelCell = row.querySelector('[data-cell="label"]');
      const bedsCell = row.querySelector('[data-cell="beds"]');
      const carportCell = row.querySelector('[data-cell="carport"]');
      const priceCell = row.querySelector('[data-cell="price"]');

      if (labelCell) labelCell.textContent = c.label;
      if (bedsCell) bedsCell.textContent = c.beds;
      if (carportCell) carportCell.textContent = c.carport;
      if (priceCell) priceCell.textContent = c.priceShort;
    });
  }

  function renderFloorplan(unitKey) {
    const safeKey = FLOORPLANS[unitKey] ? unitKey : "96";
    state.floorplanKey = safeKey;
    const plan = FLOORPLANS[safeKey];
    const c = plan[state.lang === "en" ? "en_copy" : "id_copy"];
    const t = I18N[state.lang];

    const svgWrap = document.getElementById("floorplanSvgWrap");
    if (svgWrap) svgWrap.innerHTML = buildFloorplanSvg(safeKey, c);

    const setText = function (id, val) {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("fpTitle", c.title);
    setText("fpSubtitle", c.subtitle);
    setText("fpLt", plan.lt);
    setText("fpLb", plan.lb);
    setText("fpRooms", c.rooms);
    setText("fpPrice", c.price);

    unitTabButtons.forEach(function (btn) {
      const key = btn.getAttribute("data-floorplan-tab");
      const active = key === safeKey;
      btn.textContent = t.unitTabPrefix + " " + key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    document.querySelectorAll("[data-compare-row]").forEach(function (row) {
      row.classList.toggle("is-current", row.getAttribute("data-compare-row") === safeKey);
    });
  }

  unitTabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderFloorplan(btn.getAttribute("data-floorplan-tab") || "96");
    });
  });

  /* ---- 5. Validasi Formulir Konsultasi -> WhatsApp ---- */
  const form = document.getElementById("inquiryForm");
  const statusBox = document.getElementById("formStatus");
  const interestSelect = document.getElementById("inputInterest");

  function setFieldError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  }

  function clearFormFeedback() {
    setFieldError("errName", "");
    setFieldError("errPhone", "");
    setFieldError("errMessage", "");
    if (statusBox) {
      statusBox.hidden = true;
      statusBox.textContent = "";
    }
  }

  function renderInterestOptions() {
    if (!interestSelect) return;
    const prevIdx = interestSelect.selectedIndex >= 0 ? interestSelect.selectedIndex : 0;
    const opts = I18N[state.lang].interestOptions;
    interestSelect.innerHTML = "";
    opts.forEach(function (label) {
      const opt = document.createElement("option");
      opt.value = label;
      opt.textContent = label;
      interestSelect.appendChild(opt);
    });
    interestSelect.selectedIndex = Math.min(prevIdx, opts.length - 1);
  }

  if (form && statusBox) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const t = I18N[state.lang];

      const name = (document.getElementById("inputName").value || "").trim();
      const phone = (document.getElementById("inputPhone").value || "").replace(/\s+/g, "").trim();
      const interest = (interestSelect ? interestSelect.value : "").trim();
      const message = (document.getElementById("inputMessage").value || "").trim();

      let valid = true;
      setFieldError("errName", "");
      setFieldError("errPhone", "");
      setFieldError("errMessage", "");

      if (name.length < 3) {
        setFieldError("errName", t.errName);
        valid = false;
      }

      if (!/^(\+62|62|08)[0-9]{8,13}$/.test(phone)) {
        setFieldError("errPhone", t.errPhone);
        valid = false;
      }

      if (message.length < 8) {
        setFieldError("errMessage", t.errMessage);
        valid = false;
      }

      if (!valid) {
        statusBox.hidden = false;
        statusBox.className = "form-status is-error";
        statusBox.textContent = t.errSummary;
        return;
      }

      const waHref = buildWhatsAppUrl(t.waFormTemplate(name, phone, interest, message));
      statusBox.hidden = false;
      statusBox.className = "form-status is-success";
      statusBox.innerHTML = "";

      const msgNode = document.createTextNode(t.successText);
      const br = document.createElement("br");
      const link = document.createElement("a");
      link.href = waHref;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = t.continueWa + " (" + name + ")";

      statusBox.appendChild(msgNode);
      statusBox.appendChild(br);
      statusBox.appendChild(link);
    });
  }

  /* ---- 6. Language Switcher (ID | EN) ---- */
  function setLanguage(lang, persist) {
    const nextLang = lang === "en" ? "en" : "id";
    state.lang = nextLang;
    const t = I18N[nextLang];

    document.documentElement.lang = nextLang;
    document.title = t.metaTitle;

    if (persist !== false) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      } catch {
        // Ignore storage errors in restricted contexts
      }
    }

    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      const active = btn.getAttribute("data-set-lang") === nextLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(t, key)) {
        el.textContent = t[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && Object.prototype.hasOwnProperty.call(t, key)) {
        el.setAttribute("placeholder", t[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-alt");
      if (key && Object.prototype.hasOwnProperty.call(t, key)) {
        el.setAttribute("alt", t[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      if (key && Object.prototype.hasOwnProperty.call(t, key)) {
        el.setAttribute("aria-label", t[key]);
      }
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-title");
      if (key && Object.prototype.hasOwnProperty.call(t, key)) {
        el.setAttribute("title", t[key]);
      }
    });

    if (menuToggle && mobileDrawer) {
      const isOpen = mobileDrawer.classList.contains("is-open");
      menuToggle.setAttribute("aria-label", isOpen ? t.closeMenuAria : t.openMenuAria);
    }

    const waFloat = document.getElementById("waFloatBtn");
    if (waFloat) {
      waFloat.href = buildWhatsAppUrl(t.waGreeting);
    }

    renderInterestOptions();
    renderPropertyCards();
    renderPropertyDetail(state.selectedId);
    renderFloorplanTable();
    renderFloorplan(state.floorplanKey);
    clearFormFeedback();
  }

  document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const next = btn.getAttribute("data-set-lang") || "id";
      if (next !== state.lang) setLanguage(next, true);
    });
  });

  // Initial boot
  setLanguage(state.lang, false);
  applyCatalogFilter();
})();
