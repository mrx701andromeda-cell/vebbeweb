/* Nawasena Realty — Pure Vanilla JavaScript (Zero Dependencies, Offline/file:// Safe) */
(function () {
  "use strict";

  var WA_NUMBER = "6281234567890";
  var state = {
    locale: "id",
    category: "all",
    location: "all",
    selectedPropId: "nr-01",
    projectTab: "active",
    zoneId: "z-a",
    floorId: "sora",
    galleryFilter: "all",
    lightboxIdx: null,
    reviewIdx: 0,
    openFaq: 0
  };

  var I18N = {
    id: {
      railSub: "Kurasi Properti · ID",
      ctaView: "Jadwalkan Survei",
      quickFilter: "Filter Cepat",
      heroEye: "Katalog Properti · Edisi Demo",
      heroH1: "Ruang tinggal & investasi yang dikurasi setenang galeri.",
      heroBody: "Nawasena Realty menyajikan daftar rumah, apartemen, kavling tanah, dan ruang komersial pilihan dengan spesifikasi terukur serta panduan legalitas yang ringkas.",
      heroCta1: "Jelajahi Katalog",
      heroCta2: "Simulasi KPR",
      heroCap: "NR-01 · Vara Residence, Bandung Utara — Foto contoh",
      heroCapR: "Hunian Tropis · 240 / 285 m²",
      kpiNote: "Seluruh angka pencapaian di bawah adalah data contoh untuk keperluan demo.",
      aboutEye: "Profil Developer / Agen",
      aboutH2: "Transparansi spesifikasi sebelum keputusan besar.",
      aboutBody: "Nawasena Realty adalah firma kurasi dan pemasaran properti fiktif (demo) yang menghubungkan calon pembeli dengan hunian tapak, apartemen, kavling siap bangun, dan ruang komersial terkurasi di empat koridor utama Indonesia.",
      catEye: "Katalog Properti",
      catH2: "Enam pilihan utama lintas kategori & kota.",
      catSub: "Saring berdasarkan tipe aset atau lokasi. Klik unit untuk memeriksa detail teknis dan langsung menjadwalkan survei.",
      locLbl: "Lokasi",
      allLoc: "Semua Lokasi",
      viewBtn: "Lihat Detail",
      emptyMsg: "Tidak ada properti pada kombinasi filter ini.",
      resetBtn: "Reset Filter",
      detailEye: "Detail Properti Terpilih",
      detailCta: "Tanyakan Unit Ini via Form",
      prjEye: "Proyek & Kawasan",
      prjH2: "Rencana tapak, progres berjalan, dan rekam jejak selesai.",
      tabAct: "Proyek Berjalan",
      tabDone: "Portofolio Selesai",
      spTitle: "Skema Tata Tapak Interaktif (Ilustrasi)",
      spHint: "Klik zona untuk detail",
      vid1Eye: "Pratinjau Video Kawasan (Slot 1/2)",
      vid1H3: "Tur Udara & Koridor Kawasan",
      vid1Body: "Slot embed eksternal dimuat hanya saat tombol ditekan agar halaman awal tetap ringan.",
      vidBtn: "Buka Pratinjau Video",
      fpEye: "Tipe Unit & Denah",
      fpH2: "Skema tata ruang & perbandingan spesifikasi.",
      amEye: "Fasilitas & Lingkungan",
      amH3: "Penunjang kawasan yang terhubung dengan keseharian.",
      payEye: "Skema Pembelian",
      payH2: "Pilihan pembayaran transparan & simulasi cicilan indikatif.",
      calcH3: "Simulasi KPR Ringkas (Indikatif)",
      calcNote: "Angka simulasi dihitung lokal di browser dan bersifat estimasi contoh; suku bunga aktual mengikuti kebijakan bank.",
      calcEst: "Estimasi Cicilan / Bulan",
      galEye: "Galeri & Visualisasi",
      galH2: "Dokumentasi unit, interior, kawasan, dan lahan.",
      vid2Eye: "Pratinjau Walkthrough Unit (Slot 2/2)",
      vid2Txt: "Walkthrough Interior Unit Contoh — Klik untuk Pratinjau",
      guideEye: "Panduan Pembeli",
      guideH2: "Lima tahapan transaksi yang rapi dari survei hingga serah terima.",
      revEye: "Testimoni Klien",
      artEye: "Artikel Properti",
      artH3: "Bacaan singkat seputar legalitas, pembiayaan, dan arsitektur.",
      readBtn: "Baca Ringkasan",
      faqEye: "FAQ & Legalitas",
      faqH3: "Pertanyaan umum seputar pembelian & dokumen.",
      ctaH2: "Perlu bantuan memilih unit yang paling sesuai?",
      ctaBody: "Tim konsultan kami dapat menyusun ringkasan 3 unit terbaik berdasarkan anggaran, lokasi kerja, dan target waktu huni Anda.",
      ctaBtn: "Konsultasi via WhatsApp",
      mapEye: "Lokasi & Akses",
      mapH3: "Terhubung dengan koridor utama, tol, dan fasilitas kota.",
      mapBtn: "Buka di Google Maps",
      cntEye: "Kontak & Survei",
      cntH2: "Atur jadwal kunjungan atau konsultasi properti.",
      cntSub: "Formulir divalidasi di browser lalu menyiapkan pesan terstruktur ke WhatsApp tim Nawasena Realty.",
      fName: "Nama Lengkap *",
      fEmail: "Email Aktif *",
      fWa: "Nomor WhatsApp *",
      fCat: "Kategori Minat *",
      fProp: "Properti Pilihan",
      fDate: "Rencana Tanggal Survei *",
      fMsg: "Catatan Tambahan",
      fBtn: "Siapkan Pesan WhatsApp",
      waReady: "Ringkasan pesan siap dikirim ke WhatsApp",
      waOpen: "Buka WhatsApp Sekarang",
      footDisc: "Website demo portofolio statis — harga, sertifikat, testimoni, alamat, dan nomor WhatsApp (6281234567890) merupakan data contoh.",
      unitsShown: "unit ditampilkan"
    },
    en: {
      railSub: "Curated Property · ID",
      ctaView: "Schedule Viewing",
      quickFilter: "Quick Filter",
      heroEye: "Property Catalog · Demo Edition",
      heroH1: "Residences & investments curated with gallery calm.",
      heroBody: "Nawasena Realty presents a focused selection of houses, lofts, terraced land plots, and boutique commercial spaces with clear specs and transparent legal checklists.",
      heroCta1: "Browse Catalog",
      heroCta2: "Mortgage Estimator",
      heroCap: "NR-01 · Vara Residence, North Bandung — Sample photo",
      heroCapR: "Tropical Residence · 240 / 285 m²",
      kpiNote: "All figures shown below are illustrative sample data for demonstration.",
      aboutEye: "Developer / Agency Profile",
      aboutH2: "Clear specifications before every major decision.",
      aboutBody: "Nawasena Realty is a demo property curation and advisory practice connecting buyers with residential homes, city lofts, ready-to-build plots, and boutique commercial spaces across four Indonesian corridors.",
      catEye: "Property Catalog",
      catH2: "Six curated listings across asset types & cities.",
      catSub: "Filter by asset category or location. Select any card to inspect full specifications and pre-fill a viewing request.",
      locLbl: "Location",
      allLoc: "All Locations",
      viewBtn: "View Details",
      emptyMsg: "No properties match this filter combination.",
      resetBtn: "Reset Filters",
      detailEye: "Selected Property Dossier",
      detailCta: "Inquire About This Unit",
      prjEye: "Projects & Estates",
      prjH2: "Site plan overview, active progress, and completed track record.",
      tabAct: "Active Projects",
      tabDone: "Completed Portfolio",
      spTitle: "Interactive Site Plan Schematic (Sample)",
      spHint: "Select zone for details",
      vid1Eye: "Estate Preview Video (Slot 1/2)",
      vid1H3: "Aerial & Estate Corridor Tour",
      vid1Body: "External video embed loads only on demand so initial page weight stays minimal.",
      vidBtn: "Open Video Preview",
      fpEye: "Unit Types & Floorplans",
      fpH2: "Spatial layouts & side-by-side unit specifications.",
      amEye: "Amenities & Surroundings",
      amH3: "Neighborhood conveniences connected to daily routines.",
      payEye: "Purchase Schemes",
      payH2: "Transparent payment plans & indicative mortgage estimator.",
      calcH3: "Indicative Mortgage Estimator (KPR)",
      calcNote: "Figures are calculated locally in your browser as illustrative estimates; actual rates follow partner bank policies.",
      calcEst: "Estimated Monthly Payment",
      galEye: "Gallery & Visualization",
      galH2: "Unit exteriors, interiors, estates, and land documentation.",
      vid2Eye: "Unit Walkthrough Preview (Slot 2/2)",
      vid2Txt: "Sample Interior Unit Walkthrough — Click to Preview",
      guideEye: "Buyer Guide",
      guideH2: "Five clear steps from site visit to key handover.",
      revEye: "Client Voices",
      artEye: "Property Articles",
      artH3: "Concise guides on legality, financing, and architecture.",
      readBtn: "Read Guide",
      faqEye: "FAQ & Legality",
      faqH3: "Common questions on purchasing & documentation.",
      ctaH2: "Need help shortlisting the right property?",
      ctaBody: "Our advisors can prepare a focused shortlist of three units matched to your budget, commute, and move-in timeline.",
      ctaBtn: "Consult via WhatsApp",
      mapEye: "Location & Access",
      mapH3: "Connected to main corridors, toll gates, and civic hubs.",
      mapBtn: "Open in Google Maps",
      cntEye: "Contact & Viewing",
      cntH2: "Book a private site visit or consultation.",
      cntSub: "The form validates locally in your browser and prepares a structured WhatsApp message for the Nawasena Realty desk.",
      fName: "Full Name *",
      fEmail: "Email Address *",
      fWa: "WhatsApp Number *",
      fCat: "Interest Category *",
      fProp: "Preferred Property",
      fDate: "Preferred Viewing Date *",
      fMsg: "Additional Notes",
      fBtn: "Prepare WhatsApp Message",
      waReady: "Your message summary is ready for WhatsApp",
      waOpen: "Open WhatsApp Now",
      footDisc: "Static demo website — all prices, titles, testimonials, addresses, and the WhatsApp number (6281234567890) are illustrative sample data.",
      unitsShown: "listings shown"
    }
  };

  var NAV_ITEMS = [
    { id: "beranda-properti", idTxt: "Beranda", enTxt: "Home" },
    { id: "katalog-properti", idTxt: "Katalog", enTxt: "Catalog" },
    { id: "proyek-kawasan", idTxt: "Kawasan", enTxt: "Estates" },
    { id: "tipe-unit-denah", idTxt: "Denah", enTxt: "Floorplans" },
    { id: "skema-pembelian", idTxt: "Skema", enTxt: "Payment" },
    { id: "galeri-visualisasi", idTxt: "Galeri", enTxt: "Gallery" },
    { id: "panduan-pembeli", idTxt: "Panduan", enTxt: "Guide" },
    { id: "kontak", idTxt: "Kontak", enTxt: "Contact" }
  ];

  var CATS = [
    { k: "all", id: "Semua", en: "All" },
    { k: "house", id: "Rumah", en: "House" },
    { k: "apartment", id: "Apartemen", en: "Apartment" },
    { k: "land", id: "Tanah", en: "Land" },
    { k: "commercial", id: "Komersial", en: "Commercial" }
  ];

  var PROPERTIES = [
    {
      id: "nr-01", code: "NR-01", cat: "house", loc: "bandung",
      catL: { id: "Rumah", en: "House" }, locL: { id: "Bandung Utara", en: "North Bandung" },
      title: "Vara Residence", sub: { id: "Rumah beton & batu slate dengan kolam reflektif", en: "Concrete & slate house with reflective court" },
      price: 3850000000, note: { id: "Harga contoh · Nego wajar", en: "Sample price · Negotiable" },
      status: { id: "Tersedia", en: "Available" }, tone: "available",
      img: "assets/images/hero-residence.webp", alt: "Vara Residence Bandung Utara",
      lt: "240 m²", lb: "285 m²", bed: "4 + 1", facing: { id: "Timur", en: "East" },
      cert: { id: "SHM (contoh)", en: "Freehold / SHM (sample)" },
      desc: {
        id: "Hunian dua lantai bergaya galeri di lereng utara Bandung dengan bukaan kaca penuh, sirkulasi silang alami, dan pemisahan jelas antara ruang publik serta privat.",
        en: "Two-story gallery residence in North Bandung featuring full-height glazing, natural cross ventilation, and clear separation between social and private zones."
      },
      hl: {
        id: ["Atap kantilever peneduh tropis", "Kolam reflektif halaman dalam", "Akses 12 menit ke Tol Pasteur (contoh)"],
        en: ["Deep cantilevered tropical shading", "Central reflective water court", "12 min to Pasteur toll gate (sample)"]
      }
    },
    {
      id: "nr-02", code: "NR-02", cat: "house", loc: "tangerang",
      catL: { id: "Rumah", en: "House" }, locL: { id: "Tangerang Selatan", en: "South Tangerang" },
      title: "Kana Gallery House", sub: { id: "Void dua lantai berplaster glacier white & teraso", en: "Double-height glacier plaster & terrazzo interior" },
      price: 2950000000, note: { id: "Harga contoh · Termasuk PPJB", en: "Sample price · Incl. PPJB note" },
      status: { id: "Unit Terbatas", en: "Limited Units" }, tone: "limited",
      img: "assets/images/living-gallery.webp", alt: "Kana Gallery House Tangerang Selatan",
      lt: "180 m²", lb: "220 m²", bed: "3 + 1", facing: { id: "Utara", en: "North" },
      cert: { id: "SHM & PBG (contoh)", en: "SHM & PBG Permit (sample)" },
      desc: {
        id: "Dirancang bagi keluarga yang menghargai cahaya pagi merata, garis interior hening, serta fleksibilitas ruang kerja di mezzanine lantai dua.",
        en: "Tailored for families who value even morning daylight, quiet architectural interiors, and a flexible mezzanine study above the main lounge."
      },
      hl: {
        id: ["Plafon ruang keluarga 6,2 meter", "Lantai teraso batu slate tahan lembap", "Jalur kabel utilitas bawah tanah"],
        en: ["6.2m double-height living ceiling", "Moisture-resistant slate terrazzo floor", "Underground utility network"]
      }
    },
    {
      id: "nr-03", code: "NR-03", cat: "house", loc: "yogyakarta",
      catL: { id: "Rumah", en: "House" }, locL: { id: "Yogyakarta", en: "Yogyakarta" },
      title: "Sora Courtyard Townhouse", sub: { id: "Klaster intim 18 unit dengan jalur pejalan teduh", en: "Intimate 18-unit cluster with shaded walkway" },
      price: 1680000000, note: { id: "Harga contoh · Indent 10 bulan", en: "Sample price · 10-month build" },
      status: { id: "Indent", en: "Pre-Sale" }, tone: "indent",
      img: "assets/images/courtyard-townhouse.webp", alt: "Sora Courtyard Townhouse Yogyakarta",
      lt: "120 m²", lb: "142 m²", bed: "3", facing: { id: "Selatan", en: "South" },
      cert: { id: "HGB bisa naik SHM (contoh)", en: "HGB upgradable to SHM (sample)" },
      desc: {
        id: "Klaster hunian modern dengan kepadatan rendah yang menyatukan privasi per unit dengan ruang komunal hijau di sepanjang sumbu utama kawasan.",
        en: "Low-density modern townhouse cluster pairing unit-level privacy with a continuous landscaped spine along the residential lane."
      },
      hl: {
        id: ["One-gate security 24 jam (contoh)", "Koridor pedestrian bebas parkir jalan", "Taman tengah bersama antarblok"],
        en: ["24-hour single-gate access (sample)", "Car-calmed landscaped walkway", "Shared central pocket park"]
      }
    },
    {
      id: "nr-04", code: "NR-04", cat: "apartment", loc: "jakarta",
      catL: { id: "Apartemen", en: "Apartment" }, locL: { id: "Jakarta Selatan", en: "South Jakarta" },
      title: "Sky Loft Sudirman", sub: { id: "Unit sudut lantai tinggi dengan dapur island slate", en: "High-floor corner loft with slate kitchen island" },
      price: 2450000000, note: { id: "Harga contoh · Semi-furnished", en: "Sample price · Semi-furnished" },
      status: { id: "Tersedia", en: "Available" }, tone: "available",
      img: "assets/images/apartment-loft.webp", alt: "Sky Loft Sudirman Jakarta Selatan",
      lt: "—", lb: "94 m² (SG)", bed: "2", facing: { id: "Barat Daya", en: "Southwest" },
      cert: { id: "Strata Title (contoh)", en: "Strata Title (sample)" },
      desc: {
        id: "Hunian vertikal efisien bagi profesional urban dengan dapur terbuka berlapis batu slate, kabinet kayu ash pucat, dan insulasi suara ganda.",
        en: "Efficient urban residence for city professionals finished with pale ash joinery, a matte slate kitchen island, and acoustic double glazing."
      },
      hl: {
        id: ["Jendela panorama 270° lantai ke plafon", "Jarak 400 m ke stasiun MRT (contoh)", "Akses kartu lift pribadi per lantai"],
        en: ["270° floor-to-ceiling glazing", "400m walk to MRT station (sample)", "Dedicated card-access elevator"]
      }
    },
    {
      id: "nr-05", code: "NR-05", cat: "commercial", loc: "bandung",
      catL: { id: "Komersial", en: "Commercial" }, locL: { id: "Bandung Utara", en: "North Bandung" },
      title: "Atelier Commercial Block", sub: { id: "Ruko butik 2 lantai untuk studio, klinik, atau galeri", en: "Two-story boutique storefront for studio or clinic" },
      price: 4200000000, note: { id: "Harga contoh · Cocok usaha & sewa", en: "Sample price · Retail & office" },
      status: { id: "Unit Terbatas", en: "Limited Units" }, tone: "limited",
      img: "assets/images/commercial-atelier.webp", alt: "Atelier Commercial Block Bandung Utara",
      lt: "135 m²", lb: "240 m²", bed: "2 lantai", facing: { id: "Barat", en: "West" },
      cert: { id: "HGB Komersial (contoh)", en: "Commercial HGB (sample)" },
      desc: {
        id: "Ruang usaha arsitektural di koridor utama dengan bukaan kaca lebar yang cocok untuk showroom desain, klinik estetika, kantor kreatif, atau kafe.",
        en: "Architectural commercial space along a primary boulevard tailored for design showrooms, boutique clinics, creative studios, or specialty cafes."
      },
      hl: {
        id: ["Kisi slate penahan panas matahari sore", "Trotoar lebar ramah pengunjung ritel", "Lahan parkir bersama 24 slot (contoh)"],
        en: ["Vertical slate fins block afternoon heat", "Wide pedestrian retail frontage", "24-bay shared visitor parking (sample)"]
      }
    },
    {
      id: "nr-06", code: "NR-06", cat: "land", loc: "yogyakarta",
      catL: { id: "Tanah", en: "Land" }, locL: { id: "Yogyakarta", en: "Yogyakarta" },
      title: "Teras Ridge Kavling", sub: { id: "Kavling siap bangun berteras dengan jalan aspal 8 m", en: "Ready-to-build terraced plots with 8m paved road" },
      price: 1150000000, note: { id: "Harga contoh · Rp3,8 Jt/m²", en: "Sample price · IDR 3.8M/m²" },
      status: { id: "Tersedia", en: "Available" }, tone: "available",
      img: "assets/images/hillside-land.webp", alt: "Teras Ridge Kavling Yogyakarta",
      lt: "300 m²", lb: "—", bed: "Siap bangun", facing: { id: "Timur Laut", en: "Northeast" },
      cert: { id: "SHM Pecah (contoh)", en: "Split SHM Title (sample)" },
      desc: {
        id: "Pilihan lahan berkontur yang telah dirapikan per blok, ideal bagi pemilik yang ingin merancang rumah kustom atau vila privat jangka panjang.",
        en: "Pre-graded terraced hillside plots ideal for owners planning a custom-designed residence or long-term private villa retreat."
      },
      hl: {
        id: ["Drainase beton & talud batu selesai", "Kontur berteras menghadap perbukitan", "Listrik & jaringan fiber tersedia (contoh)"],
        en: ["Completed concrete drainage & retaining walls", "Elevated ridge-view terraced contour", "Power & fiber ready at edge (sample)"]
      }
    }
  ];

  var PROJECTS = [
    { status: "active", code: "PRJ-01", year: "2026–2027", units: "24 Unit (contoh)", name: "Nawasena Ridge Bandung", loc: "Ciumbuleuit, Bandung Utara", phase: { id: "Tahap 2 · Infrastruktur & Fasad", en: "Phase 2 · Infrastructure & Facade" }, pct: 72, img: "assets/images/hero-residence.webp", sum: { id: "Kawasan hunian lereng berkontur rendah dengan tata hijau 40% dan drainase tertutup.", en: "Low-density hillside enclave with 40% green coverage and concealed drainage." } },
    { status: "active", code: "PRJ-02", year: "2026–2027", units: "18 Unit (contoh)", name: "Sora Urban Cluster", loc: "Sleman, Yogyakarta", phase: { id: "Tahap 1 · Pekerjaan Struktur", en: "Phase 1 · Structural Works" }, pct: 48, img: "assets/images/courtyard-townhouse.webp", sum: { id: "Pengembangan klaster kompak di koridor utara kampus dengan jalur pedestrian teduh.", en: "Compact cluster along the northern university corridor with shaded walkways." } },
    { status: "completed", code: "POR-01", year: "2024", units: "12 Unit Komersial", name: "Atelier Dago Strip", loc: "Dago Bawah, Bandung", phase: { id: "Selesai · Terhuni 100% (contoh)", en: "Completed · Fully Occupied (sample)" }, pct: 100, img: "assets/images/commercial-atelier.webp", sum: { id: "Blok ruko arsitektural dua lantai yang diserahterimakan tepat waktu pada Q4 2024.", en: "Two-story architectural retail block handed over on schedule in Q4 2024." } },
    { status: "completed", code: "POR-02", year: "2023", units: "36 Unit Loft", name: "Senopati Vertical Living", loc: "Kebayoran Baru, Jakarta Selatan", phase: { id: "Selesai · Strata Terbit (contoh)", en: "Completed · Strata Issued (sample)" }, pct: 100, img: "assets/images/apartment-loft.webp", sum: { id: "Koleksi loft kota dengan okupansi sewa jangka panjang stabil di pusat bisnis selatan.", en: "Boutique city loft collection maintaining steady long-stay leasing in South Jakarta." } }
  ];

  var ZONES = {
    "z-a": { code: "ZONA A", share: "52%", title: { id: "Cluster Residensial", en: "Residential Cluster" }, detail: { id: "Unit Rumah Vara & Sora dengan jalan lingkungan lebar 7 m (contoh).", en: "Vara & Sora homes connected by 7m internal roads (sample)." } },
    "z-b": { code: "ZONA B", share: "22%", title: { id: "Taman Linear & Resapan", en: "Linear Park & Basin" }, detail: { id: "Sabuk hijau pusat sebagai koridor angin, jalur lari ringan, dan resapan air.", en: "Central green spine for airflow, light jogging paths, and rainwater retention." } },
    "z-c": { code: "ZONA C", share: "12%", title: { id: "Clubhouse & Lounge", en: "Clubhouse & Lounge" }, detail: { id: "Ruang temu penghuni, kolam renang 18 m, dan studio kerja bersama.", en: "Resident lounge, 18m lap pool, and shared remote-work studio." } },
    "z-d": { code: "ZONA D", share: "14%", title: { id: "Gerbang & Komersial", en: "Gate & Retail Front" }, detail: { id: "Akses satu pintu dengan deretan ruko butik di tepi jalan utama.", en: "Single-gate entry framed by boutique storefronts along the main road." } }
  };

  var FLOORS = {
    kana: { code: "FP-A", name: "Kana 120", sub: { id: "Ideal untuk pasangan & keluarga muda", en: "Ideal for couples & young families" }, land: "120 m²", bldg: "142 m²", room: "3 KT / 2 KM", car: "1 / 2", price: "Rp1,68 M (contoh)", specs: { id: ["Struktur beton bertulang mutu K-250 (contoh)", "Kusen aluminium powder-coated hitam", "Sanitari standar keramik matte"], en: ["Reinforced concrete frame K-250 (sample)", "Black powder-coated aluminum frames", "Matte ceramic sanitary fixtures"] }, rooms: [
      { l: { id: "Taman", en: "Garden" }, s: "4x3m", x: 10, y: 10, w: 68, h: 42 }, { l: { id: "R. Keluarga", en: "Living" }, s: "5x4m", x: 84, y: 10, w: 120, h: 86, a: 1 }, { l: { id: "Dapur", en: "Kitchen" }, s: "3x3m", x: 210, y: 10, w: 80, h: 42 },
      { l: { id: "Carport", en: "Carport" }, s: "5x3m", x: 10, y: 58, w: 68, h: 82 }, { l: { id: "Teras", en: "Terrace" }, s: "4x2m", x: 84, y: 102, w: 120, h: 38 }, { l: { id: "K. Tidur 1", en: "Bed 1" }, s: "3.5x3m", x: 210, y: 58, w: 80, h: 82 }
    ]},
    sora: { code: "FP-B", name: "Sora 180", sub: { id: "Void dua lantai & mezzanine kerja", en: "Double-height void & mezzanine study" }, land: "180 m²", bldg: "220 m²", room: "4 KT / 3 KM", car: "2 / 2", price: "Rp2,95 M (contoh)", specs: { id: ["Lantai teraso batu slate di area utama", "Ceiling tinggi 6,2 m pada ruang tamu", "Jalur AC & water heater tertanam"], en: ["Slate terrazzo flooring in main hall", "6.2m double-height living ceiling", "Concealed AC & water heater piping"] }, rooms: [
      { l: { id: "Halaman", en: "Court" }, s: "5x4m", x: 10, y: 10, w: 70, h: 64 }, { l: { id: "Void Utama", en: "Main Void" }, s: "6x5m", x: 86, y: 10, w: 126, h: 84, a: 1 }, { l: { id: "K. Utama", en: "Master" }, s: "4.5x4m", x: 218, y: 10, w: 72, h: 84 },
      { l: { id: "Carport x2", en: "Carport x2" }, s: "5x5m", x: 10, y: 80, w: 70, h: 60 }, { l: { id: "Makan", en: "Dining" }, s: "4x3m", x: 86, y: 100, w: 126, h: 40 }, { l: { id: "Studio", en: "Study" }, s: "3x3m", x: 218, y: 100, w: 72, h: 40 }
    ]},
    vara: { code: "FP-C", name: "Vara 240", sub: { id: "Kolam reflektif & suite tamu terpisah", en: "Reflective court & private guest suite" }, land: "240 m²", bldg: "285 m²", room: "5 KT / 4 KM", car: "2 / 2", price: "Rp3,85 M (contoh)", specs: { id: ["Fasad batu slate alam & beton ekspos", "Kolam reflektif + sistem filtrasi dasar", "Kamar tidur tamu mandiri di lantai dasar"], en: ["Natural slate stone & concrete facade", "Reflective pool with baseline filtration", "Independent ground-floor guest suite"] }, rooms: [
      { l: { id: "Kolam", en: "Pool" }, s: "6x3m", x: 10, y: 10, w: 94, h: 44, a: 1 }, { l: { id: "Galeri", en: "Gallery" }, s: "7x4m", x: 110, y: 10, w: 104, h: 72 }, { l: { id: "Suite Tamu", en: "Guest" }, s: "4x4m", x: 220, y: 10, w: 70, h: 72 },
      { l: { id: "Taman", en: "Lawn" }, s: "6x3m", x: 10, y: 60, w: 94, h: 36 }, { l: { id: "Garasi", en: "Garage" }, s: "6x5m", x: 10, y: 102, w: 94, h: 38 }, { l: { id: "Dapur", en: "Kitchen" }, s: "5x3m", x: 110, y: 88, w: 104, h: 52 }, { l: { id: "Servis", en: "Service" }, s: "3x3m", x: 220, y: 88, w: 70, h: 52 }
    ]}
  };

  var GALLERY = [
    { cat: "exterior", img: "assets/images/hero-residence.webp", meta: "NR-01 · Bandung Utara", title: { id: "Vara Residence — Fasad Utara", en: "Vara Residence — North Facade" } },
    { cat: "interior", img: "assets/images/living-gallery.webp", meta: "NR-02 · Tangerang Selatan", title: { id: "Kana Gallery — Void Ruang Tamu", en: "Kana Gallery — Living Void" } },
    { cat: "estate", img: "assets/images/courtyard-townhouse.webp", meta: "NR-03 · Yogyakarta", title: { id: "Sora Courtyard — Jalur Pedestrian", en: "Sora Courtyard — Pedestrian Spine" } },
    { cat: "interior", img: "assets/images/apartment-loft.webp", meta: "NR-04 · Jakarta Selatan", title: { id: "Sky Loft — Dapur Island Slate", en: "Sky Loft — Slate Kitchen Island" } },
    { cat: "commercial", img: "assets/images/commercial-atelier.webp", meta: "NR-05 · Bandung Utara", title: { id: "Atelier Block — Etalase Utama", en: "Atelier Block — Main Storefront" } },
    { cat: "estate", img: "assets/images/hillside-land.webp", meta: "NR-06 · Yogyakarta", title: { id: "Teras Ridge — Lahan Berkontur", en: "Teras Ridge — Terraced Land" } }
  ];

  var REVIEWS = [
    { name: "Andra Wijaya", role: { id: "Pembeli Vara Residence (contoh)", en: "Vara Residence Buyer (sample)" }, quote: { id: "Ringkasan dokumen sertifikat dan perbandingan biaya disampaikan di pertemuan pertama. Kami bisa mengambil keputusan tanpa terburu-buru.", en: "Certificate summaries and cost breakdowns were shared on day one. We made our purchase decision calmly without pressure." } },
    { name: "Nadia Kusuma", role: { id: "Pembeli Sora Courtyard (contoh)", en: "Sora Courtyard Buyer (sample)" }, quote: { id: "Filter katalog menurut lokasi sangat membantu. Dalam dua kali survei saja kami sudah menemukan townhouse yang sesuai anggaran keluarga.", en: "Filtering listings by location saved us weeks. After just two viewings we found a townhouse matching our family budget." } },
    { name: "Bima Hartanto", role: { id: "Pembeli Komersial (contoh)", en: "Commercial Owner (sample)" }, quote: { id: "Untuk ruang studio desain kami, Atelier Block memiliki pencahayaan utara yang pas dan akses parkir jelas bagi klien yang datang.", en: "For our design studio, Atelier Block delivered clean daylight and straightforward client parking right off the main avenue." } }
  ];

  var ARTICLES = [
    { code: "ED-01", cat: { id: "Legalitas", en: "Legality" }, rt: { id: "3 mnt baca", en: "3 min read" }, title: { id: "Daftar Cek SHM, HGB, dan PBG Sebelum Tanda Jadi", en: "Checklist for SHM, HGB, and Building Permits" }, body: { id: ["Pastikan nomor dan luas tanah pada sertifikat (SHM/HGB) sesuai hasil ukur lapangan.", "Periksa izin bangunan (PBG/IMB) sesuai peruntukan hunian atau komersial.", "Lakukan pengecekan PBB dan status bebas sengketa melalui notaris/PPAT resmi."], en: ["Match certificate plot numbers and land area against field surveys.", "Confirm building permits align with residential or commercial usage.", "Verify latest tax receipts and title status through a licensed notary/PPAT."] } },
    { code: "ED-02", cat: { id: "Pembiayaan", en: "Financing" }, rt: { id: "4 mnt baca", en: "4 min read" }, title: { id: "Membandingkan Tunai Bertahap dan KPR", en: "Developer Installments vs. KPR Mortgages" }, body: { id: ["Tunai bertahap menghindari bunga bank mengambang bila arus kas menengah kuat.", "KPR memperpanjang tenor sehingga cicilan lebih ringan; siapkan dana cadangan 6–10% untuk biaya transaksi.", "Gunakan kalkulator di halaman ini sebagai estimasi awal sebelum pengajuan bank."], en: ["Installments avoid floating rates when medium-term cash flow is strong.", "KPR stretches terms for lower monthly loads; reserve 6–10% for closing costs.", "Use the estimator on this page as an indicative baseline before bank underwriting."] } },
    { code: "ED-03", cat: { id: "Arsitektur", en: "Architecture" }, rt: { id: "3 mnt baca", en: "3 min read" }, title: { id: "Menilai Orientasi Matahari & Sirkulasi Udara", en: "Checking Sun Orientation & Airflow" }, body: { id: ["Amati bukaan menghadap barat agar tetap teduh dengan kisi atau teritisan dalam.", "Uji sirkulasi silang dengan membuka dua jendela berseberangan saat survei.", "Periksa elevasi lantai terhadap jalan dan drainase lingkungan sekitar."], en: ["Look for louvers or deep overhangs protecting west-facing glazing.", "Test cross-ventilation by opening opposite windows during site visits.", "Inspect ground-floor elevation and neighborhood stormwater drainage."] } }
  ];

  var FAQS = [
    { q: { id: "Apakah seluruh harga dan data pada halaman ini bersifat final?", en: "Are all prices and figures on this page final?" }, a: { id: "Tidak. Seluruh harga, ukuran contoh, ulasan, dan progres adalah ilustrasi demo yang diganti dengan data aktual milik pengembang atau agen.", en: "No. All prices, metrics, reviews, and progress are illustrative demo data to be replaced with verified client records." } },
    { q: { id: "Dokumen legalitas apa yang bisa dilihat saat survei?", en: "Which legal documents can be reviewed during viewing?" }, a: { id: "Calon pembeli dapat meminta salinan informasi SHM/HGB/Strata Title, PBG/IMB, site plan, dan ketentuan PPJB bersama konsultan.", en: "Buyers may review copies of SHM/HGB/Strata details, PBG/IMB permits, site plans, and PPJB terms with our advisor." } },
    { q: { id: "Apakah simulasi KPR langsung mengajukan kredit ke bank?", en: "Does the mortgage calculator submit a loan application?" }, a: { id: "Tidak. Kalkulator berjalan lokal di browser sebagai estimasi indikatif; pengajuan resmi dilakukan langsung ke bank pilihan Anda.", en: "No. It runs purely in your browser for indicative figures; formal applications happen directly with your chosen bank." } },
    { q: { id: "Bagaimana prosedur penjadwalan survei lokasi?", en: "How do I schedule an on-site viewing?" }, a: { id: "Pilih unit di Katalog atau isi formulir Kontak beserta tanggal pilihan, lalu klik tombol kirim untuk melanjutkan ke WhatsApp.", en: "Select a unit or fill the Contact form with your preferred date, then continue directly to WhatsApp." } }
  ];

  function $(id) { return document.getElementById(id); }
  function fmtRp(n) { return "Rp" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function fmtShort(n) {
    if (n >= 1e9) {
      var v = (n / 1e9).toFixed(2).replace(/\.?0+$/, "");
      return state.locale === "id" ? "Rp" + v.replace(".", ",") + " M" : "IDR " + v + "B";
    }
    var j = Math.round(n / 1e6);
    return state.locale === "id" ? "Rp" + j + " Jt" : "IDR " + j + "M";
  }

  function applyStaticCopy() {
    var dict = I18N[state.locale];
    document.documentElement.lang = state.locale;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll(".lang-btn").forEach(function (b) {
      var active = b.getAttribute("data-lang") === state.locale;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
  }

  function renderNavAndFilters() {
    var html = NAV_ITEMS.map(function (n, i) {
      return '<a href="#' + n.id + '" class="rail-link" data-nav="' + n.id + '"><span>' + (state.locale === "id" ? n.idTxt : n.enTxt) + '</span><span class="idx">0' + (i + 1) + '</span></a>';
    }).join("");
    $("rail-nav").innerHTML = html;
    $("drawer-nav").innerHTML = html;

    var footHtml = NAV_ITEMS.map(function (n) {
      return '<a href="#' + n.id + '">' + (state.locale === "id" ? n.idTxt : n.enTxt) + '</a>';
    }).join("");
    $("footer-nav").innerHTML = footHtml;

    var quickHtml = CATS.map(function (c) {
      var act = state.category === c.k ? " is-active" : "";
      return '<button type="button" class="chip chip-lime' + act + '" data-quick-cat="' + c.k + '">' + c[state.locale] + '</button>';
    }).join("");
    $("rail-quick-filters").innerHTML = quickHtml;
    $("drawer-quick-filters").innerHTML = quickHtml;

    $("catalog-cat-tabs").innerHTML = CATS.map(function (c) {
      var act = state.category === c.k ? " is-active" : "";
      return '<button type="button" role="tab" aria-selected="' + (state.category === c.k) + '" class="chip' + act + '" data-cat-tab="' + c.k + '">' + c[state.locale] + '</button>';
    }).join("");

    var sel = $("location-filter");
    if (sel && sel.options.length > 0) sel.options[0].textContent = I18N[state.locale].allLoc;

    var propSel = $("nr-prop");
    if (propSel) {
      var prev = propSel.value;
      propSel.innerHTML = PROPERTIES.map(function (p) {
        var lbl = p.code + " — " + p.title;
        return '<option value="' + lbl + '">' + lbl + '</option>';
      }).join("");
      if (prev) propSel.value = prev;
    }
  }

  function renderCatalog() {
    var dict = I18N[state.locale];
    var list = PROPERTIES.filter(function (p) {
      return (state.category === "all" || p.cat === state.category) && (state.location === "all" || p.loc === state.location);
    });
    $("catalog-count").textContent = list.length + " / " + PROPERTIES.length + " " + dict.unitsShown;

    if (list.length === 0) {
      $("catalog-grid").innerHTML = '<div class="card-glacier" style="grid-column:1/-1;text-align:center;padding:48px 20px"><p class="lead">' + dict.emptyMsg + '</p><button type="button" class="btn-slate" style="margin-top:16px" id="btn-reset-cat">' + dict.resetBtn + '</button></div>';
      $("btn-reset-cat").addEventListener("click", function () {
        state.category = "all";
        state.location = "all";
        $("location-filter").value = "all";
        renderNavAndFilters();
        renderCatalog();
      });
    } else {
      $("catalog-grid").innerHTML = list.map(function (p) {
        var selClass = p.id === state.selectedPropId ? " is-selected" : "";
        var btnCls = p.id === state.selectedPropId ? "btn-lime" : "btn-slate";
        return '<article class="prop-card' + selClass + '">' +
          '<div class="prop-img"><img src="' + p.img + '" alt="' + p.alt + '" loading="lazy"></div>' +
          '<div class="prop-body">' +
            '<div>' +
              '<div class="prop-top">' +
                '<p class="mono" style="font-size:11px;color:#526170">' + p.code + ' · ' + p.catL[state.locale] + ' · ' + p.locL[state.locale] + '</p>' +
                '<span class="status-badge status-' + p.tone + '">' + p.status[state.locale] + '</span>' +
              '</div>' +
              '<h3 style="font-size:19px;font-weight:700;letter-spacing:-0.02em">' + p.title + '</h3>' +
              '<p class="muted" style="margin-top:4px">' + p.sub[state.locale] + '</p>' +
              '<dl class="prop-specs">' +
                '<div><dt>LT / LB</dt><dd class="tabular">' + p.lt + ' / ' + p.lb + '</dd></div>' +
                '<div><dt>' + (state.locale === "id" ? "Kamar" : "Rooms") + '</dt><dd>' + p.bed + '</dd></div>' +
                '<div><dt>' + (state.locale === "id" ? "Legalitas" : "Title") + '</dt><dd>' + p.cert[state.locale].replace(/ \(.*\)/, "") + '</dd></div>' +
              '</dl>' +
            '</div>' +
            '<div class="prop-foot">' +
              '<div><p class="prop-price">' + fmtShort(p.price) + '</p><p class="mono" style="font-size:10px;color:#526170">' + p.note[state.locale] + '</p></div>' +
              '<button type="button" class="' + btnCls + '" data-select-prop="' + p.id + '">' + dict.viewBtn + ' ↗</button>' +
            '</div>' +
          '</div>' +
        '</article>';
      }).join("");
    }
    renderDetail();
  }

  function renderDetail() {
    var dict = I18N[state.locale];
    var p = PROPERTIES.find(function (x) { return x.id === state.selectedPropId; }) || PROPERTIES[0];
    $("detail-properti").innerHTML =
      '<div class="dossier-img"><img src="' + p.img + '" alt="' + p.alt + '" loading="lazy"></div>' +
      '<div class="dossier-body">' +
        '<div>' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;margin-bottom:10px">' +
            '<p class="mono" style="font-size:11px;color:#C8F135">' + dict.detailEye + '</p>' +
            '<p class="mono" style="font-size:11px;color:#B7C4D0">' + p.code + ' · ' + p.locL[state.locale] + '</p>' +
          '</div>' +
          '<h3 style="font-size:clamp(1.4rem,2.2vw,1.9rem);font-weight:700;color:#fff">' + p.title + '</h3>' +
          '<p style="margin-top:10px;font-size:14px;line-height:1.65;color:#D4DCE3">' + p.desc[state.locale] + '</p>' +
          '<div class="dossier-stats">' +
            '<div><span>' + (state.locale === "id" ? "Luas Tanah" : "Land") + '</span><strong>' + p.lt + '</strong></div>' +
            '<div><span>' + (state.locale === "id" ? "Bangunan" : "Floor") + '</span><strong>' + p.lb + '</strong></div>' +
            '<div><span>' + (state.locale === "id" ? "Hadap" : "Facing") + '</span><strong>' + p.facing[state.locale] + '</strong></div>' +
            '<div><span>' + (state.locale === "id" ? "Sertifikat" : "Title") + '</span><strong>' + p.cert[state.locale] + '</strong></div>' +
          '</div>' +
          '<ul class="dossier-highlights" style="margin-top:16px">' + p.hl[state.locale].map(function (h) { return '<li><span style="color:#C8F135">✓</span> ' + h + '</li>'; }).join("") + '</ul>' +
        '</div>' +
        '<div class="dossier-foot">' +
          '<div><p class="mono tabular" style="font-size:24px;color:#fff">' + fmtShort(p.price) + '</p><p class="mono" style="font-size:11px;color:#9CB0C2">' + p.note[state.locale] + '</p></div>' +
          '<button type="button" class="btn-lime" id="btn-inquire-unit">' + dict.detailCta + ' ↗</button>' +
        '</div>' +
      '</div>';

    $("btn-inquire-unit").addEventListener("click", function () {
      $("nr-prop").value = p.code + " — " + p.title;
      $("kontak").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function renderProjectsAndZone() {
    document.querySelectorAll("[data-proj-tab]").forEach(function (b) {
      var act = b.getAttribute("data-proj-tab") === state.projectTab;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", String(act));
    });
    var list = PROJECTS.filter(function (p) { return p.status === state.projectTab; });
    $("projects-grid").innerHTML = list.map(function (p) {
      return '<article class="card" style="padding:0;overflow:hidden;display:flex;flex-direction:column">' +
        '<div class="proj-img"><img src="' + p.img + '" alt="' + p.name + '" loading="lazy"></div>' +
        '<div style="padding:20px;display:flex;flex-direction:column;gap:12px;flex:1;justify-content:space-between">' +
          '<div>' +
            '<p class="mono" style="font-size:11px;color:#526170">' + p.code + ' · ' + p.year + ' · ' + p.units + '</p>' +
            '<h3 style="font-size:18px;font-weight:700;margin-top:6px">' + p.name + '</h3>' +
            '<p class="muted">' + p.loc + '</p>' +
            '<p style="font-size:13px;line-height:1.6;color:#24303D;margin-top:8px">' + p.sum[state.locale] + '</p>' +
          '</div>' +
          '<div style="padding-top:12px;border-top:1px solid #E8EEF2">' +
            '<div class="mono" style="display:flex;justify-content:space-between;font-size:11px"><span>' + p.phase[state.locale] + '</span><span class="tabular">' + p.pct + '%</span></div>' +
            '<div class="progress-track"><div class="progress-fill' + (p.pct === 100 ? " is-done" : "") + '" style="width:' + p.pct + '%"></div></div>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join("");

    var z = ZONES[state.zoneId];
    $("zone-detail").innerHTML =
      '<p class="mono" style="font-size:11px;color:#526170">' + z.code + ' · ' + z.share + '</p>' +
      '<p style="font-size:15px;font-weight:600;margin-top:4px">' + z.title[state.locale] + '</p>' +
      '<p style="font-size:13px;line-height:1.55;color:#24303D;margin-top:6px">' + z.detail[state.locale] + '</p>';
    document.querySelectorAll("[data-zone]").forEach(function (el) {
      var act = el.getAttribute("data-zone") === state.zoneId;
      if (el.tagName === "rect") {
        el.setAttribute("fill", act ? "#C8F135" : (el.getAttribute("data-base-fill") || "#FFFFFF"));
      } else {
        el.classList.toggle("is-active", act);
      }
    });
  }

  function renderFloorplans() {
    var f = FLOORS[state.floorId];
    document.querySelectorAll("[data-fp-tab]").forEach(function (b) {
      var act = b.getAttribute("data-fp-tab") === state.floorId;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", String(act));
    });
    $("fp-meta").textContent = f.code + " · " + f.name;
    var svgRooms = f.rooms.map(function (r) {
      var cx = r.x + r.w / 2;
      var cy = r.y + r.h / 2;
      return '<rect x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" rx="1.5" fill="' + (r.a ? "#EAF8B0" : "#F6F9FB") + '" stroke="#151D26" stroke-width="1.25"/>' +
        '<text x="' + cx + '" y="' + (cy - 2) + '" text-anchor="middle" font-size="8.5" font-weight="600" fill="#151D26">' + r.l[state.locale] + '</text>' +
        '<text x="' + cx + '" y="' + (cy + 8) + '" text-anchor="middle" font-size="7" font-family="JetBrains Mono,monospace" fill="#526170">' + r.s + '</text>';
    }).join("");
    $("fp-svg").innerHTML = '<defs><pattern id="bpg" width="12" height="12" patternUnits="userSpaceOnUse"><path d="M 12 0 L 0 0 0 12" fill="none" stroke="#E8EEF2" stroke-width="0.6"/></pattern></defs><rect width="300" height="150" fill="url(#bpg)"/>' + svgRooms;

    $("fp-detail").innerHTML =
      '<div>' +
        '<p class="mono" style="font-size:11px;color:#526170">' + f.code + ' · ' + f.price + '</p>' +
        '<h3 style="font-size:22px;font-weight:700;margin-top:4px">' + f.name + '</h3>' +
        '<p class="muted">' + f.sub[state.locale] + '</p>' +
        '<dl class="dossier-stats" style="border-color:#E8EEF2;margin-top:16px">' +
          '<div><span style="color:#526170">' + (state.locale === "id" ? "Tanah" : "Land") + '</span><strong style="color:#151D26">' + f.land + '</strong></div>' +
          '<div><span style="color:#526170">' + (state.locale === "id" ? "Bangunan" : "Building") + '</span><strong style="color:#151D26">' + f.bldg + '</strong></div>' +
          '<div><span style="color:#526170">' + (state.locale === "id" ? "Kamar" : "Rooms") + '</span><strong style="color:#151D26">' + f.room + '</strong></div>' +
          '<div><span style="color:#526170">Carport / Lt</span><strong style="color:#151D26">' + f.car + '</strong></div>' +
        '</dl>' +
      '</div>' +
      '<ul style="padding-top:14px;border-top:1px solid #E8EEF2;display:grid;gap:6px;font-size:13px;color:#24303D">' + f.specs[state.locale].map(function (s) { return '<li>· ' + s + '</li>'; }).join("") + '</ul>';

    document.querySelectorAll("[data-fp-row]").forEach(function (tr) {
      tr.classList.toggle("is-active-row", tr.getAttribute("data-fp-row") === state.floorId);
    });
  }

  function updateMortgage() {
    var priceM = parseFloat($("kpr-price").value);
    var dpPct = parseFloat($("kpr-dp").value);
    var ratePct = parseFloat($("kpr-rate").value);
    var years = parseInt($("kpr-years").value, 10);
    $("kpr-price-lbl").textContent = "Rp" + priceM.toFixed(2).replace(".", ",") + " M";
    $("kpr-dp-lbl").textContent = dpPct + "%";
    $("kpr-rate-lbl").textContent = ratePct.toFixed(1) + "%";
    $("kpr-years-lbl").textContent = years + (state.locale === "id" ? " thn" : " yrs");

    var price = priceM * 1e9;
    var dp = Math.round(price * (dpPct / 100));
    var principal = Math.max(0, price - dp);
    var n = years * 12;
    var monthly = 0;
    if (ratePct === 0) monthly = Math.round(principal / n);
    else {
      var r = ratePct / 100 / 12;
      var fac = Math.pow(1 + r, n);
      monthly = Math.round((principal * r * fac) / (fac - 1));
    }
    var interest = Math.max(0, monthly * n - principal);
    $("kpr-monthly").textContent = fmtRp(monthly);
    $("kpr-dp-val").textContent = fmtRp(dp);
    $("kpr-principal-val").textContent = fmtRp(principal);
    $("kpr-interest-val").textContent = fmtRp(interest);
  }

  function getVisibleGallery() {
    return state.galleryFilter === "all" ? GALLERY : GALLERY.filter(function (g) { return g.cat === state.galleryFilter; });
  }

  function renderGallery() {
    var tabs = [
      { k: "all", id: "Semua (6)", en: "All (6)" },
      { k: "exterior", id: "Eksterior", en: "Exterior" },
      { k: "interior", id: "Interior", en: "Interior" },
      { k: "estate", id: "Kawasan", en: "Estate" },
      { k: "commercial", id: "Komersial", en: "Commercial" }
    ];
    $("gallery-tabs").innerHTML = tabs.map(function (t) {
      return '<button type="button" role="tab" aria-selected="' + (state.galleryFilter === t.k) + '" class="chip' + (state.galleryFilter === t.k ? " is-active" : "") + '" data-gal-tab="' + t.k + '">' + t[state.locale] + '</button>';
    }).join("");

    var list = getVisibleGallery();
    $("gallery-grid").innerHTML = list.map(function (g, i) {
      return '<button type="button" class="gallery-card" data-lb-open="' + i + '">' +
        '<div class="g-img"><img src="' + g.img + '" alt="' + g.title[state.locale] + '" loading="lazy"></div>' +
        '<div class="gallery-cap"><p class="mono" style="font-size:10px;color:#526170">' + g.meta + '</p><p style="font-size:14px;font-weight:600;margin-top:2px">' + g.title[state.locale] + '</p></div>' +
      '</button>';
    }).join("");
  }

  function renderLightbox() {
    var list = getVisibleGallery();
    var modal = $("lb-modal");
    if (state.lightboxIdx === null || !list[state.lightboxIdx]) {
      modal.classList.add("hidden");
      return;
    }
    var item = list[state.lightboxIdx];
    modal.classList.remove("hidden");
    $("lb-meta").textContent = (state.lightboxIdx + 1) + " / " + list.length + " · " + item.meta;
    $("lb-img").src = item.img;
    $("lb-img").alt = item.title[state.locale];
    $("lb-title").textContent = item.title[state.locale];
  }

  function renderReviewsArticlesFaq() {
    var r = REVIEWS[state.reviewIdx];
    $("rev-quote").textContent = "“" + r.quote[state.locale] + "”";
    $("rev-author").innerHTML = '<strong style="color:#151D26">' + r.name + '</strong> · ' + r.role[state.locale];
    $("rev-count").textContent = (state.reviewIdx + 1) + "/" + REVIEWS.length;

    $("articles-grid").innerHTML = ARTICLES.map(function (a, idx) {
      return '<article class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:14px">' +
        '<div><p class="mono" style="font-size:11px;color:#526170">' + a.code + ' · ' + a.cat[state.locale] + ' · ' + a.rt[state.locale] + '</p>' +
        '<h4 style="font-size:16px;font-weight:700;line-height:1.35;margin-top:8px">' + a.title[state.locale] + '</h4>' +
        '<p class="muted" style="margin-top:8px">' + a.body[state.locale][0] + '</p></div>' +
        '<button type="button" class="chip" style="align-self:flex-start" data-art-open="' + idx + '">' + I18N[state.locale].readBtn + '</button>' +
      '</article>';
    }).join("");

    $("faq-list").innerHTML = FAQS.map(function (f, idx) {
      var open = state.openFaq === idx;
      return '<div class="faq-item">' +
        '<button type="button" class="faq-trigger" aria-expanded="' + open + '" data-faq-idx="' + idx + '"><span>' + f.q[state.locale] + '</span><span>' + (open ? "−" : "+") + '</span></button>' +
        (open ? '<div class="faq-answer">' + f.a[state.locale] + '</div>' : '') +
      '</div>';
    }).join("");
  }

  function renderAll() {
    applyStaticCopy();
    renderNavAndFilters();
    renderCatalog();
    renderProjectsAndZone();
    renderFloorplans();
    updateMortgage();
    renderGallery();
    renderReviewsArticlesFaq();
  }

  // Event Delegation
  document.addEventListener("click", function (e) {
    var t = e.target.closest("button, a, rect");
    if (!t) return;

    if (t.hasAttribute("data-lang")) {
      state.locale = t.getAttribute("data-lang");
      renderAll();
      return;
    }
    if (t.hasAttribute("data-quick-cat")) {
      state.category = t.getAttribute("data-quick-cat");
      $("mobile-drawer").classList.add("hidden");
      renderNavAndFilters();
      renderCatalog();
      $("katalog-properti").scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (t.hasAttribute("data-cat-tab")) {
      state.category = t.getAttribute("data-cat-tab");
      renderNavAndFilters();
      renderCatalog();
      return;
    }
    if (t.hasAttribute("data-select-prop")) {
      state.selectedPropId = t.getAttribute("data-select-prop");
      renderCatalog();
      $("detail-properti").scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }
    if (t.hasAttribute("data-proj-tab")) {
      state.projectTab = t.getAttribute("data-proj-tab");
      renderProjectsAndZone();
      return;
    }
    if (t.hasAttribute("data-zone")) {
      state.zoneId = t.getAttribute("data-zone");
      renderProjectsAndZone();
      return;
    }
    if (t.hasAttribute("data-fp-tab")) {
      state.floorId = t.getAttribute("data-fp-tab");
      renderFloorplans();
      return;
    }
    if (t.hasAttribute("data-gal-tab")) {
      state.galleryFilter = t.getAttribute("data-gal-tab");
      state.lightboxIdx = null;
      renderGallery();
      renderLightbox();
      return;
    }
    if (t.hasAttribute("data-lb-open")) {
      state.lightboxIdx = parseInt(t.getAttribute("data-lb-open"), 10);
      renderLightbox();
      return;
    }
    if (t.hasAttribute("data-faq-idx")) {
      var fi = parseInt(t.getAttribute("data-faq-idx"), 10);
      state.openFaq = state.openFaq === fi ? null : fi;
      renderReviewsArticlesFaq();
      return;
    }
    if (t.hasAttribute("data-art-open")) {
      var art = ARTICLES[parseInt(t.getAttribute("data-art-open"), 10)];
      $("art-modal-meta").textContent = art.code + " · " + art.cat[state.locale] + " · " + art.rt[state.locale];
      $("art-modal-title").textContent = art.title[state.locale];
      $("art-modal-body").innerHTML = art.body[state.locale].map(function (p) { return '<p style="margin-bottom:12px">' + p + '</p>'; }).join("");
      $("art-modal").classList.remove("hidden");
      return;
    }
    if (t.hasAttribute("data-nav")) {
      $("mobile-drawer").classList.add("hidden");
    }
  });

  $("location-filter").addEventListener("change", function (e) {
    state.location = e.target.value;
    renderCatalog();
  });
  ["kpr-price", "kpr-dp", "kpr-rate", "kpr-years"].forEach(function (id) {
    $(id).addEventListener("input", updateMortgage);
  });

  // Tutup menu otomatis saat layar berubah ke ukuran desktop
  var desktopView = window.matchMedia("(min-width: 1024px)");
  var closeMenuOnDesktop = function () {
    if (desktopView.matches) $("mobile-drawer").classList.add("hidden");
  };
  if (desktopView.addEventListener) desktopView.addEventListener("change", closeMenuOnDesktop);
  else desktopView.addListener(closeMenuOnDesktop);

  $("btn-menu-open").addEventListener("click", function () { $("mobile-drawer").classList.remove("hidden"); });
  $("btn-menu-close").addEventListener("click", function () { $("mobile-drawer").classList.add("hidden"); });
  $("mobile-drawer").addEventListener("click", function (e) { if (e.target.id === "mobile-drawer") e.currentTarget.classList.add("hidden"); });

  $("rev-prev").addEventListener("click", function () { state.reviewIdx = (state.reviewIdx - 1 + REVIEWS.length) % REVIEWS.length; renderReviewsArticlesFaq(); });
  $("rev-next").addEventListener("click", function () { state.reviewIdx = (state.reviewIdx + 1) % REVIEWS.length; renderReviewsArticlesFaq(); });

  $("lb-close").addEventListener("click", function () { state.lightboxIdx = null; renderLightbox(); });
  $("lb-modal").addEventListener("click", function (e) { if (e.target.id === "lb-modal") { state.lightboxIdx = null; renderLightbox(); } });
  $("lb-prev").addEventListener("click", function () { var l = getVisibleGallery().length; state.lightboxIdx = (state.lightboxIdx - 1 + l) % l; renderLightbox(); });
  $("lb-next").addEventListener("click", function () { var l = getVisibleGallery().length; state.lightboxIdx = (state.lightboxIdx + 1) % l; renderLightbox(); });

  $("art-close").addEventListener("click", function () { $("art-modal").classList.add("hidden"); });
  $("art-modal").addEventListener("click", function (e) { if (e.target.id === "art-modal") e.currentTarget.classList.add("hidden"); });

  function openVideo(title) { $("vid-modal-title").textContent = title; $("vid-modal").classList.remove("hidden"); }
  $("btn-vid-1").addEventListener("click", function () { openVideo(I18N[state.locale].vid1Eye); });
  $("btn-vid-2").addEventListener("click", function () { openVideo(I18N[state.locale].vid2Eye); });
  $("vid-close").addEventListener("click", function () { $("vid-modal").classList.add("hidden"); });
  $("vid-modal").addEventListener("click", function (e) { if (e.target.id === "vid-modal") e.currentTarget.classList.add("hidden"); });

  $("fab-top").addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  window.addEventListener("scroll", function () { $("fab-top").classList.toggle("hidden", window.scrollY < 500); }, { passive: true });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      state.lightboxIdx = null;
      renderLightbox();
      $("mobile-drawer").classList.add("hidden");
      $("art-modal").classList.add("hidden");
      $("vid-modal").classList.add("hidden");
    } else if (state.lightboxIdx !== null) {
      var l = getVisibleGallery().length;
      if (e.key === "ArrowRight") { state.lightboxIdx = (state.lightboxIdx + 1) % l; renderLightbox(); }
      if (e.key === "ArrowLeft") { state.lightboxIdx = (state.lightboxIdx - 1 + l) % l; renderLightbox(); }
    }
  });

  // Contact Form Validation & WhatsApp Handoff
  $("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var isId = state.locale === "id";
    var name = $("nr-name").value.trim();
    var email = $("nr-email").value.trim();
    var wa = $("nr-wa").value.trim();
    var cat = $("nr-cat").value;
    var prop = $("nr-prop").value;
    var date = $("nr-date").value;
    var msg = $("nr-msg").value.trim();

    var eName = name.length < 3 ? (isId ? "Nama lengkap minimal 3 karakter." : "Full name must be at least 3 characters.") : "";
    var eEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? (isId ? "Masukkan email yang valid." : "Enter a valid email address.") : "";
    var digits = wa.replace(/\D/g, "");
    var eWa = (digits.length < 9 || digits.length > 15) ? (isId ? "Nomor WhatsApp 9–15 digit angka." : "WhatsApp must be 9–15 digits.") : "";
    var eDate = !date ? (isId ? "Pilih rencana tanggal survei." : "Choose a viewing date.") : "";

    $("err-name").textContent = eName;
    $("err-email").textContent = eEmail;
    $("err-wa").textContent = eWa;
    $("err-date").textContent = eDate;

    if (eName || eEmail || eWa || eDate) {
      $("wa-ready").classList.add("hidden");
      return;
    }

    var lines = isId
      ? ["Halo Nawasena Realty, saya ingin berkonsultasi:", "Nama: " + name, "Email: " + email, "WhatsApp: " + wa, "Kategori: " + cat, "Properti: " + prop, "Survei: " + date, "Catatan: " + (msg || "Mohon info ketersediaan.")]
      : ["Hello Nawasena Realty, I would like to inquire:", "Name: " + name, "Email: " + email, "WhatsApp: " + wa, "Category: " + cat, "Property: " + prop, "Viewing: " + date, "Notes: " + (msg || "Please share availability.")];

    var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
    $("wa-ready-url").textContent = url;
    $("wa-ready-link").href = url;
    $("wa-ready").classList.remove("hidden");
  });

  // Scroll Spy
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      var vis = entries.filter(function (en) { return en.isIntersecting; }).sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
      if (vis[0]) {
        var id = vis[0].target.id;
        document.querySelectorAll("[data-nav]").forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("data-nav") === id); });
      }
    }, { rootMargin: "-20% 0px -60% 0px", threshold: [0.1, 0.35] });
    NAV_ITEMS.forEach(function (n) { var el = $(n.id); if (el) io.observe(el); });
  }

  renderAll();
})();
