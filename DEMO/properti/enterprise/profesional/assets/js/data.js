/**
 * TUMBUH ESTATE — Data Contoh Bilingual (ID/EN) & Sinkronisasi Demo CMS
 * Seluruh harga, legalitas, brosur, alamat, dan testimoni berlabel CONTOH (DEMO).
 */
(function () {
  const DEFAULT_DATA = {
    meta: {
      brandName: "Tumbuh Estate",
      whatsapp: "6281234567890",
      phone: "+62 812-3456-7890",
      email: "marketing@contoh-tumbuhestate.com",
      address: "Jl. Boulevard Hijau Kav. 08 (Contoh), Serpong, Tangerang Selatan",
      hours: {
        id: "Setiap Hari, 09.00 – 17.30 WIB (Galeri Pemasaran Contoh)",
        en: "Daily, 09:00 – 17:30 WIB (Sample Sales Gallery)"
      },
      social: {
        instagram: "https://instagram.com",
        youtube: "https://youtube.com",
        linkedin: "https://linkedin.com"
      },
      announcement: {
        active: true,
        text: {
          id: "Contoh Pengumuman: Tahap 2 Klaster Rimba Selatan kini dibuka untuk kunjungan lokasi pribadi & simulasi KPR.",
          en: "Sample Notice: Phase 2 of South Grove Cluster is now open for private site visits & mortgage estimates."
        },
        link: "pages/jadwalkan-survei-kontak.html"
      }
    },

    images: [
      { id: "IMG-01", file: "01-tumbuh-residence-hero.jpg", coords: "6°18'S 106°39'E", category: "hunian", title: { id: "Fasad Residence Tipe Canopy", en: "Canopy Residence Facade" }, alt: { id: "Rumah tropis modern beton dan kayu jati dengan kolam refleksi di Tumbuh Estate", en: "Modern tropical concrete and teak residence with reflection pool at Tumbuh Estate" }, pages: "Beranda, Katalog, Detail, Galeri" },
      { id: "IMG-02", file: "02-tumbuh-living-courtyard.jpg", coords: "6°18'S 106°40'E", category: "interior", title: { id: "Ruang Tamu Double-Height", en: "Double-Height Living Courtyard" }, alt: { id: "Interior ruang tamu modern langit-langit tinggi menghadap taman dalam", en: "Double-height luxury living room opening onto a private green courtyard" }, pages: "Beranda, Detail, Tipe Unit, Galeri" },
      { id: "IMG-03", file: "03-tumbuh-estate-aerial.jpg", coords: "6°19'S 106°39'E", category: "kawasan", title: { id: "Masterplan Hijau Kawasan", en: "Green Estate Masterplan" }, alt: { id: "Tampak udara kawasan perumahan hijau berkepadatan rendah dengan danau retensi", en: "Aerial view of a low-density green masterplanned residential estate" }, pages: "Beranda, Proyek, Lokasi, Portofolio, Galeri" },
      { id: "IMG-04", file: "04-tumbuh-commercial-plaza.jpg", coords: "6°17'S 106°41'E", category: "komersial", title: { id: "Koridor Komersial & Plaza", en: "Boutique Commercial Plaza" }, alt: { id: "Ruko dan plaza komersial batu alam modern beratap kisi kayu teduh", en: "Contemporary low-rise stone and timber boutique commercial courtyard" }, pages: "Katalog, Proyek, Fasilitas, Galeri" },
      { id: "IMG-05", file: "05-tumbuh-master-suite.jpg", coords: "6°18'S 106°40'E", category: "interior", title: { id: "Kamar Utama Berdinding Kayu", en: "Timber-Clad Master Suite" }, alt: { id: "Kamar tidur utama minimalis dengan kisi kayu ek dan jendela menghadap taman", en: "Minimalist master suite with slatted oak wall framing a misty garden canopy" }, pages: "Detail, Tipe Unit, Artikel, Galeri" },
      { id: "IMG-06", file: "06-tumbuh-clubhouse-twilight.jpg", coords: "6°18'S 106°39'E", category: "fasilitas", title: { id: "Clubhouse & Kolam Renang Senja", en: "Twilight Resident Clubhouse" }, alt: { id: "Paviliun clubhouse kayu dan baja hitam dengan kolam renang saat senja", en: "Private residential clubhouse pavilion overlooking a basalt lap pool at twilight" }, pages: "Fasilitas, Profil, Skema, Galeri" }
    ],

    videos: [
      { id: "VID-01", provider: "YouTube", duration: "03:18", embedUrl: "https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ", title: { id: "Tur Arsitektur Tipe Canopy (Contoh)", en: "Canopy Residence Tour (Sample)" }, caption: { id: "Slot video #1 dari maksimal 3 video embed.", en: "Video slot #1 of max 3 embeds." } },
      { id: "VID-02", provider: "YouTube", duration: "02:54", embedUrl: "https://www.youtube-nocookie.com/embed/ScMzIvxBSi4", title: { id: "Udara Kawasan & Danau Retensi (Contoh)", en: "Estate Aerial & Park (Sample)" }, caption: { id: "Slot video #2 dari maksimal 3 video embed.", en: "Video slot #2 of max 3 embeds." } },
      { id: "VID-03", provider: "Vimeo", duration: "02:15", embedUrl: "https://player.vimeo.com/video/76979871", title: { id: "Suasana Senja Clubhouse (Contoh)", en: "Clubhouse Twilight Mood (Sample)" }, caption: { id: "Slot video #3 dari maksimal 3 video embed.", en: "Video slot #3 of max 3 embeds." } }
    ],

    properties: [
      {
        id: "canopy-180",
        code: "TE-CNP-01",
        title: { id: "Tipe Canopy 180 — Courtyard House", en: "Canopy 180 — Courtyard House" },
        type: "rumah",
        typeLabel: { id: "Rumah Tapak", en: "Landed House" },
        location: "Serpong Selatan",
        coords: "6°18'S 106°39'E",
        price: 3850000000, // Contoh harga indikatif IDR
        landArea: 180,
        buildingArea: 215,
        bedrooms: 4,
        bathrooms: 3,
        carport: 2,
        floors: 2,
        certificate: "SHM (Contoh)",
        status: "tersedia",
        image: "01-tumbuh-residence-hero.jpg",
        summary: { id: "Hunian 2 lantai berfasad beton ekspos dan kayu jati dengan taman dalam pribadi serta sirkulasi silang alami.", en: "Two-story exposed concrete and teak residence centered around a private green courtyard with cross-ventilation." },
        specs: { id: ["Struktur beton bertulang tahan gempa", "Lantai batu kapur honed & parket kamar utama", "Kusen aluminium tipis kaca low-E", "Panel surya siap pasang (solar-ready)", "Tandon hujan & drainase resapan mandiri"], en: ["Seismic-grade reinforced concrete frame", "Honed limestone flooring & oak master suite", "Slim low-E glazed aluminum frames", "Solar-ready rooftop conduit", "Rainwater harvesting & bio-swale drainage"] }
      },
      {
        id: "veranda-120",
        code: "TE-VRD-02",
        title: { id: "Tipe Veranda 120 — Garden Villa", en: "Veranda 120 — Garden Villa" },
        type: "rumah",
        typeLabel: { id: "Rumah Tapak", en: "Landed House" },
        location: "Serpong Selatan",
        coords: "6°18'S 106°40'E",
        price: 2650000000,
        landArea: 120,
        buildingArea: 145,
        bedrooms: 3,
        bathrooms: 3,
        carport: 2,
        floors: 2,
        certificate: "SHM (Contoh)",
        status: "tersedia",
        image: "02-tumbuh-living-courtyard.jpg",
        summary: { id: "Tata ruang terbuka dengan ruang keluarga double-height yang menyatu langsung dengan teras belakang rindang.", en: "Open-plan residence featuring a double-height living area opening seamlessly onto a shaded rear garden." },
        specs: { id: ["Plafon ruang tamu 5,8 meter", "Dapur basah & kering terpisah", "Pintu geser penuh menuju teras belakang", "Smart lock pintu utama"], en: ["5.8-meter double-height living ceiling", "Separated wet & dry kitchens", "Full-width sliding terrace glass", "Keyless main door smart lock"] }
      },
      {
        id: "senja-plaza",
        code: "TE-KMR-03",
        title: { id: "Paviliun Komersial Senja Corner", en: "Senja Corner Commercial Pavilion" },
        type: "komersial",
        typeLabel: { id: "Komersial", en: "Commercial" },
        location: "Koridor Utara",
        coords: "6°17'S 106°41'E",
        price: 4950000000,
        landArea: 150,
        buildingArea: 280,
        bedrooms: 0,
        bathrooms: 3,
        carport: 4,
        floors: 2,
        certificate: "HGB (Contoh)",
        status: "dipesan",
        image: "04-tumbuh-commercial-plaza.jpg",
        summary: { id: "Ruang usaha butik menghadap plaza pejalan kaki teduh, cocok untuk kafe, studio arsitektur, atau klinik privat.", en: "Boutique retail pavilion fronting a shaded pedestrian courtyard, ideal for cafés, design studios, or private clinics." },
        specs: { id: ["Akses langsung jalur pedestrian boulevard", "Listrik 10.600 VA & jalur fiber optik", "Fasilitas parkir bersama 45+ kendaraan", "Fasad kisi kayu jati tahan cuaca"], en: ["Direct boulevard pedestrian frontage", "10.6 kVA power & fiber conduit", "45+ shared visitor parking bays", "Weather-treated teak louver facade"] }
      },
      {
        id: "rimba-apt-78",
        code: "TE-APT-04",
        title: { id: "Suite Rimba 78 — Low-Rise Living", en: "Rimba 78 — Low-Rise Garden Suite" },
        type: "apartemen",
        typeLabel: { id: "Apartemen", en: "Apartment" },
        location: "Taman Barat",
        coords: "6°19'S 106°39'E",
        price: 1680000000,
        landArea: 78,
        buildingArea: 78,
        bedrooms: 2,
        bathrooms: 2,
        carport: 1,
        floors: 1,
        certificate: "Strata Title (Contoh)",
        status: "tersedia",
        image: "05-tumbuh-master-suite.jpg",
        summary: { id: "Unit hunian vertikal rendah 4 lantai menghadap koridor hijau dengan balkon dalam dan cahaya pagi optimal.", en: "Four-story low-rise suite overlooking landscaped canopy parks with deep recessed balconies." },
        specs: { id: ["Balkon teduh selebar 1,8 meter", "Akses lift privat per 4 unit", "Lemari built-in kayu ek", "Akses langsung ke Clubhouse & Kolam"], en: ["1.8m shaded loggia balcony", "Low-density lift shared by 4 suites", "Integrated oak wardrobes", "Direct access to resident clubhouse"] }
      },
      {
        id: "kavling-danau",
        code: "TE-KVL-05",
        title: { id: "Kavling Siap Bangun Tepian Danau", en: "Lakeside Custom Build Plot" },
        type: "tanah",
        typeLabel: { id: "Tanah Kavling", en: "Land Plot" },
        location: "Danau Selatan",
        coords: "6°19'S 106°40'E",
        price: 2900000000,
        landArea: 260,
        buildingArea: 0,
        bedrooms: 0,
        bathrooms: 0,
        carport: 0,
        floors: 0,
        certificate: "SHM (Contoh)",
        status: "terjual",
        image: "03-tumbuh-estate-aerial.jpg",
        summary: { id: "Kavling sudut menghadap taman retensi air dengan infrastruktur kabel bawah tanah siap bangun.", en: "Corner custom-build plot facing the retention park with underground utilities ready for construction." },
        specs: { id: ["Lebar muka 13 m × panjang 20 m", "Utilitas listrik & air bawah tanah", "Panduan garis sempadan bangunan jelas", "Bebas banjir dengan elevasi alami"], en: ["13m frontage × 20m depth", "Underground power & water lines", "Clear architectural setback guide", "Elevated flood-resilient grading"] }
      },
      {
        id: "teak-240",
        code: "TE-TEK-06",
        title: { id: "Tipe Teak 240 — Corner Sanctuary", en: "Teak 240 — Corner Sanctuary" },
        type: "rumah",
        typeLabel: { id: "Rumah Tapak", en: "Landed House" },
        location: "Taman Barat",
        coords: "6°18'S 106°38'E",
        price: 4750000000,
        landArea: 240,
        buildingArea: 290,
        bedrooms: 4,
        bathrooms: 4,
        carport: 3,
        floors: 2,
        certificate: "SHM (Contoh)",
        status: "tersedia",
        image: "06-tumbuh-clubhouse-twilight.jpg",
        summary: { id: "Edisi terbatas menghadap jalur hijau clubhouse dengan kolam renang opsional dan ruang kerja terpisah.", en: "Limited corner residence facing the park spine with an optional lap pool and detached study pavilion." },
        specs: { id: ["Posisi hoek dengan dua fasad aktif", "Area kerja/studio terpisah di lantai 1", "Kamar utama lengkap walk-in closet", "Akses jalur lari kawasan 1,4 km"], en: ["Dual-frontage corner orientation", "Detached ground-floor study studio", "Master suite with walk-in wardrobe", "Direct 1.4 km jogging loop access"] }
      }
    ],

    projects: [
      { id: "prj-rimba", name: { id: "Klaster Rimba Selatan", en: "South Grove Cluster" }, phase: { id: "Tahap 2 · Pemasaran", en: "Phase 2 · Selling" }, area: "8,4 Ha", units: "64 Unit", progress: 68, image: "03-tumbuh-estate-aerial.jpg", desc: { id: "Kawasan hunian berkepadatan rendah dengan 42% ruang terbuka hijau, jalur lari teduh, dan danau retensi air hujan.", en: "Low-density sanctuary dedicating 42% of its footprint to native greenery, shaded loops, and rainwater gardens." } },
      { id: "prj-senja", name: { id: "Plaza Komersial Senja", en: "Senja Commercial Courtyard" }, phase: { id: "Tahap 1 · Hampir Selesai", en: "Phase 1 · Near Handover" }, area: "1,6 Ha", units: "18 Paviliun", progress: 91, image: "04-tumbuh-commercial-plaza.jpg", desc: { id: "Destinasi gaya hidup harian penghuni berisi kafe lokal, studio desain, apotek, dan ruang kerja bersama.", en: "Neighborhood courtyard housing artisan cafés, design studios, pharmacy, and quiet co-working lounges." } },
      { id: "prj-club", name: { id: "Paviliun Clubhouse Tumbuh", en: "Tumbuh Resident Clubhouse" }, phase: { id: "Beroperasi (Contoh)", en: "Operational (Sample)" }, area: "0,5 Ha", units: "Fasilitas Umum", progress: 100, image: "06-tumbuh-clubhouse-twilight.jpg", desc: { id: "Pusat kumpul warga dengan kolam renang 25 m batu basal, ruang baca, studio yoga, dan teras senja.", en: "Community pavilion offering a 25m basalt lap pool, reading room, yoga deck, and twilight lounge." } }
    ],

    facilities: [
      { title: { id: "42% Ruang Terbuka Hijau", en: "42% Open Green Footprint" }, metric: "3,5 Ha", image: "03-tumbuh-estate-aerial.jpg", desc: { id: "Koridor pohon rindang, taman resapan biopori, dan danau retensi alami penjaga iklim mikro.", en: "Native shade boulevards, bio-swales, and retention ponds regulating microclimate." } },
      { title: { id: "Clubhouse & Kolam Basal", en: "Clubhouse & Lap Pool" }, metric: "25 m", image: "06-tumbuh-clubhouse-twilight.jpg", desc: { id: "Kolam renang terbuka sepanjang 25 meter, ruang kebugaran cahaya alami, serta lounge penghuni.", en: "25-meter basalt pool, daylit fitness studio, and quiet residents' lounge." } },
      { title: { id: "Plaza Komersial Terkurasi", en: "Curated Retail Courtyard" }, metric: "18 Unit", image: "04-tumbuh-commercial-plaza.jpg", desc: { id: "Kebutuhan harian, kuliner, dan layanan kesehatan yang dapat dijangkau berjalan kaki 5 menit.", en: "Daily essentials, dining, and wellness outlets within a 5-minute shaded walk." } },
      { title: { id: "Keamanan & Utilitas Bawah Tanah", en: "Underground Grid & Security" }, metric: "24 Jam", image: "01-tumbuh-residence-hero.jpg", desc: { id: "Seluruh kabel listrik dan fiber optik ditanam di bawah tanah dengan satu gerbang akses terpantau.", en: "Fully buried electrical and fiber conduits paired with single-gate access monitoring." } }
    ],

    brochures: [
      { id: "BR-01", title: "Brosur Masterplan Tumbuh Estate 2027 (Contoh)", size: "4.2 MB · PDF", updated: "2026-12-10", url: "#" },
      { id: "BR-02", title: "Lembar Spesifikasi & Denah Tipe Canopy 180", size: "2.8 MB · PDF", updated: "2026-12-15", url: "#" },
      { id: "BR-03", title: "Panduan Skema KPR & Bank Rekanan (Contoh)", size: "1.9 MB · PDF", updated: "2026-12-18", url: "#" }
    ],

    locations: [
      { id: "LOC-01", title: { id: "Galeri Pemasaran Tumbuh Estate", en: "Tumbuh Estate Sales Gallery" }, dist: "0 menit", coords: "-6.3021, 106.6524", mapsUrl: "https://maps.google.com/?q=-6.3021,106.6524", desc: { id: "Titik temu utama kunjungan lokasi dan peninjauan maket kawasan (alamat contoh).", en: "Primary hub for private site tours and scale model briefings (sample address)." } },
      { id: "LOC-02", title: { id: "Akses Gerbang Tol Serpong–Balaraja", en: "Serpong–Balaraja Toll Gate" }, dist: "8 menit", coords: "-6.3100, 106.6400", mapsUrl: "https://maps.google.com/?q=-6.3100,106.6400", desc: { id: "Koneksi langsung menuju koridor Jakarta Selatan dan Bandara Soekarno-Hatta.", en: "Direct expressway access linking South Jakarta and Soekarno-Hatta Airport." } },
      { id: "LOC-03", title: { id: "Stasiun KRL Cisauk / Intermoda", en: "Cisauk Rail & Intermodal Hub" }, dist: "12 menit", coords: "-6.3248, 106.6410", mapsUrl: "https://maps.google.com/?q=-6.3248,106.6410", desc: { id: "Akses transportasi rel terpadu untuk mobilitas harian bebas macet.", en: "Integrated commuter rail access for predictable daily transit." } },
      { id: "LOC-04", title: { id: "Rumah Sakit & Sekolah Internasional", en: "Hospital & International Schools" }, dist: "10–15 menit", coords: "-6.2980, 106.6680", mapsUrl: "https://maps.google.com/?q=-6.2980,106.6680", desc: { id: "Dikelilingi fasilitas pendidikan, pasar modern, dan layanan kesehatan keluarga.", en: "Surrounded by established schools, fresh markets, and medical centers." } }
    ],

    articles: [
      { id: "ART-01", date: "2026-12-12", category: "Arsitektur", image: "02-tumbuh-living-courtyard.jpg", title: { id: "Mengapa Ventilasi Silang Mengurangi Biaya Energi Hingga 30% (Contoh)", en: "How Cross-Ventilation Reduces Cooling Demand (Sample)" }, excerpt: { id: "Penempatan bukaan taman dalam membantu aliran udara alami tanpa bergantung penuh pada pendingin ruangan.", en: "Positioning internal courtyard openings allows natural airflow throughout tropical afternoons." } },
      { id: "ART-02", date: "2026-12-04", category: "Legalitas", image: "01-tumbuh-residence-hero.jpg", title: { id: "Membedakan SHM, HGB, dan Strata Title Sebelum Membeli Properti", en: "Understanding SHM, HGB, and Strata Title in Indonesia" }, excerpt: { id: "Ringkasan praktis mengenai jenis sertifikat tanah dan bangunan yang wajib diperiksa calon pembeli.", en: "A practical primer on land and building ownership certificates every buyer should review." } },
      { id: "ART-03", date: "2026-11-26", category: "Keuangan", image: "05-tumbuh-master-suite.jpg", title: { id: "Strategi Menyiapkan DP & Biaya Awal KPR Secara Sehat", en: "Preparing Down Payment & Closing Costs Wisely" }, excerpt: { id: "Selain uang muka, pastikan anggaran Anda mencakup BPHTB, AJB, notaris, serta provisi bank.", en: "Beyond down payment, plan cleanly for BPHTB taxes, deed fees, notary, and bank charges." } }
    ],

    faqs: [
      { cat: "legalitas", q: { id: "Apa status sertifikat unit di Tumbuh Estate?", en: "What certificate types are issued?" }, a: { id: "Pada data demo ini, unit rumah tapak tercantum SHM (Contoh), komersial HGB, dan apartemen Strata Title. Pastikan seluruh data diganti sesuai dokumen legal proyek asli.", en: "In this demo, landed homes show SHM (sample), commercial plots HGB, and suites Strata Title. Replace with verified project documents before launch." } },
      { cat: "pembelian", q: { id: "Bagaimana tahapan pembelian unit properti?", en: "What are the purchase milestones?" }, a: { id: "Tahapan mengikuti alur: Calon Pembeli → Survei Lokasi → Negosiasi → Dipesan (Booking Fee manual) → Terjual / Akad.", en: "The workflow follows: Inquiry → Site Visit → Negotiation → Reserved (manual booking fee) → Sold / Closing." } },
      { cat: "kpr", q: { id: "Apakah simulasi KPR di website bersifat mengikat?", en: "Is the website KPR calculator binding?" }, a: { id: "Tidak. Simulasi cicilan KPR bersifat estimasi awal (bunga anuitas contoh) dan angka final mengikuti persetujuan bank rekanan pilihan Anda.", en: "No. The mortgage simulator provides an indicative estimate only; final rates follow your lender's formal approval." } },
      { cat: "survei", q: { id: "Bagaimana cara menjadwalkan survei privat?", en: "How do I schedule a private site tour?" }, a: { id: "Isi formulir di halaman Jadwalkan Survei & Kontak untuk mendapatkan kode kunjungan (contoh TE-2026-XXXX) dan konfirmasi melalui WhatsApp.", en: "Submit the Schedule Visit form to receive a visit code (e.g. TE-2026-XXXX) and confirm directly via WhatsApp." } }
    ],

    team: [
      { name: "Arif Wicaksono (Contoh)", role: { id: "Direktur Pengembangan", en: "Development Director" }, license: "IAI / REI (Contoh)", bio: { id: "Memimpin konsep tata ruang hijau dan kualitas konstruksi seluruh kawasan sejak 2015.", en: "Directs masterplan sustainability and build quality across phases since 2015." } },
      { name: "Dina Kartika (Contoh)", role: { id: "Kepala Pemasaran & KPR", en: "Head of Sales & Advisory" }, license: "AREBI (Contoh)", bio: { id: "Mendampingi calon pembeli mulai dari survei unit hingga persetujuan akad bank.", en: "Guides prospective buyers from private viewings through mortgage closing." } },
      { name: "Hendra Gunawan (Contoh)", role: { id: "Manajer Legalitas & Pertanahan", en: "Legal & Land Manager" }, license: "Notaris Mitra (Contoh)", bio: { id: "Mengelola kelengkapan izin PBG/IMB, pemecahan sertifikat, dan dokumen serah terima.", en: "Oversees building permits, title splits, and handover documentation." } }
    ],

    leads: [
      { code: "TE-2026-3101", name: "Reza Mahendra (Demo)", phone: "081211112233", email: "reza.demo@contoh.id", propertyId: "canopy-180", propertyTitle: "Tipe Canopy 180", visitDate: "2027-01-12", visitTime: "10:00", stage: "survei", scheme: "KPR", notes: "Tertarik hadap selatan dekat taman.", createdAt: "2026-12-21T08:10:00Z" },
      { code: "TE-2026-3102", name: "Indira Putri (Demo)", phone: "081244445566", email: "indira.demo@contoh.id", propertyId: "veranda-120", propertyTitle: "Tipe Veranda 120", visitDate: "2027-01-15", visitTime: "14:00", stage: "calon", scheme: "Tunai Bertahap", notes: "Minta simulasi DP 20%.", createdAt: "2026-12-23T11:30:00Z" },
      { code: "TE-2026-3103", name: "Fajar Nugroho (Demo)", phone: "081277778899", email: "fajar.demo@contoh.id", propertyId: "senja-plaza", propertyTitle: "Paviliun Komersial Senja", visitDate: "2027-01-10", visitTime: "11:00", stage: "dipesan", scheme: "KPR Komersial", notes: "Booking fee manual terverifikasi.", createdAt: "2026-12-18T14:20:00Z" },
      { code: "TE-2026-3104", name: "Lestari Wibowo (Demo)", phone: "081299990011", email: "lestari.demo@contoh.id", propertyId: "kavling-danau", propertyTitle: "Kavling Siap Bangun", visitDate: "2026-12-05", visitTime: "09:30", stage: "terjual", scheme: "Tunai Keras", notes: "AJB selesai dijadwalkan.", createdAt: "2026-11-28T09:00:00Z" }
    ],

    activityLog: [
      { time: "2026-12-23 11:30", text: "Prospek baru masuk: TE-2026-3102 (Tipe Veranda 120)" },
      { time: "2026-12-21 15:10", text: "Jadwal survei TE-2026-3101 dikonfirmasi untuk 12 Jan 2027" },
      { time: "2026-12-19 09:40", text: "Status unit TE-KMR-03 diperbarui menjadi Dipesan" }
    ],

    deletedItems: [],

    i18n: {
      id: {
        nav_home: "Beranda",
        nav_catalog_group: "Properti",
        nav_catalog: "Katalog Properti",
        nav_detail: "Detail Properti",
        nav_types: "Tipe Unit & Denah",
        nav_estate_group: "Kawasan",
        nav_projects: "Proyek & Kawasan",
        nav_facilities: "Fasilitas & Lingkungan",
        nav_location: "Lokasi & Akses",
        nav_portfolio: "Portofolio Proyek",
        nav_info_group: "Panduan",
        nav_scheme: "Skema Pembelian & KPR",
        nav_guide: "Panduan Pembeli",
        nav_articles: "Artikel Properti",
        nav_faq: "FAQ & Legalitas",
        nav_about_group: "Tentang",
        nav_profile: "Profil Developer/Agen",
        nav_gallery: "Galeri & Visualisasi",
        nav_survey: "Jadwalkan Survei",
        admin_btn: "Admin",
        footer_note: "Seluruh harga, legalitas, brosur, jadwal survei, dan profil pada website ini adalah data contoh (DEMO)."
      },
      en: {
        nav_home: "Home",
        nav_catalog_group: "Properties",
        nav_catalog: "Property Catalog",
        nav_detail: "Property Detail",
        nav_types: "Units & Floor Plans",
        nav_estate_group: "Estate",
        nav_projects: "Projects & Districts",
        nav_facilities: "Amenities & Parks",
        nav_location: "Location & Access",
        nav_portfolio: "Project Portfolio",
        nav_info_group: "Buyers",
        nav_scheme: "Financing & KPR",
        nav_guide: "Buyer's Guide",
        nav_articles: "Property Articles",
        nav_faq: "FAQ & Legality",
        nav_about_group: "About",
        nav_profile: "Developer Profile",
        nav_gallery: "Gallery & Renders",
        nav_survey: "Schedule Visit",
        admin_btn: "Admin",
        footer_note: "All prices, certificates, brochures, visit slots, and profiles displayed are illustrative DEMO data."
      }
    }
  };

  const STORAGE_KEY = "te_cms_state_v1";

  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Object.assign({}, DEFAULT_DATA, parsed, {
          meta: Object.assign({}, DEFAULT_DATA.meta, parsed.meta || {}),
          i18n: DEFAULT_DATA.i18n
        });
      }
    } catch {}
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  function saveData(next) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
    window.TE_DATA = next;
  }

  function resetData() {
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    window.TE_DATA = JSON.parse(JSON.stringify(DEFAULT_DATA));
    return window.TE_DATA;
  }

  window.TE_DATA = loadData();
  window.TE_STORE = { load: loadData, save: saveData, reset: resetData, key: STORAGE_KEY };
})();
