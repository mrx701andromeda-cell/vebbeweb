/* ==========================================================================
   SAGARA PROPERTI — Centralized Bilingual Dictionary & Demo Content Data
   Default Language: Bahasa Indonesia ('id') | Secondary: English ('en')
   CATATAN: Seluruh nama proyek, harga, alamat, kontak, dan testimoni di bawah
   merupakan DATA DEMO. Ganti dengan data resmi pelanggan sebelum publikasi.
   ========================================================================== */

window.SAGARA_CONFIG = {
  brandName: 'Sagara Properti',
  whatsappNumber: '6281234567890', // CONTOH DEMO — ganti nomor WA bisnis asli
  phoneDisplay: '+62 812-3456-7890',
  email: 'halo@sagaraproperti-demo.id',
  officeAddress: {
    id: 'Jl. Bukit Dago Timur No. 48, Cimenyan, Bandung Utara 40198 (Alamat Demo)',
    en: 'Jl. Bukit Dago Timur No. 48, Cimenyan, North Bandung 40198 (Demo Address)'
  },
  officeHours: {
    id: 'Senin – Minggu · 09.00 – 17.30 WIB',
    en: 'Monday – Sunday · 09:00 – 17:30 WIB'
  },
  socials: {
    instagram: 'https://instagram.com/sagaraproperti_demo',
    youtube: 'https://youtube.com/@sagaraproperti_demo',
    linkedin: 'https://linkedin.com/company/sagara-properti-demo'
  },
  mapsEmbedUrl: 'https://maps.google.com/maps?q=-6.8588,107.6305&z=14&output=embed',
  mapsExternalUrl: 'https://maps.google.com/?q=-6.8588,107.6305'
};

window.SAGARA_PROPERTIES = [
  {
    id: 'villa-sagara-240',
    category: 'rumah',
    locationKey: 'bandung',
    priceNum: 4850000000,
    landArea: 240,
    buildArea: 218,
    bedrooms: 4,
    bathrooms: 3,
    carport: 2,
    floors: 2,
    code: 'SGR-V01',
    status: { id: 'Tersedia · 3 Unit', en: 'Available · 3 Units' },
    legal: { id: 'SHM & PBG (Data Demo)', en: 'Freehold Title & Permit (Demo)' },
    title: { id: 'Villa Sagara 240', en: 'Villa Sagara 240' },
    locationLabel: { id: 'Bandung Utara · Sagara Hills', en: 'North Bandung · Sagara Hills' },
    summary: {
      id: 'Hunian berkontur dengan dinding bata terakota bakar, ruang tamu double-height, serta kolam refleksi basalt privat menghadap lembah.',
      en: 'Contoured residence featuring fired terracotta brickwork, a double-height living pavilion, and a private basalt reflecting pool.'
    },
    description: {
      id: 'Dirancang mengikuti kemiringan alami lahan di Dago Timur, Villa Sagara 240 mengutamakan ventilasi silang dan pencahayaan timur yang lembut. Dinding bata terakota meredam suhu siang hari tanpa ketergantungan penuh pada pendingin ruangan.',
      en: 'Shaped around the natural slope of East Dago, Villa Sagara 240 prioritizes cross ventilation and soft morning light. Exposed terracotta masonry moderates daytime heat while framing lush courtyard views.'
    },
    images: [
      '01-hero-residensi.jpg',
      '02-interior-ruang-tamu.jpg',
      '08-denah-tipe-sagara.svg'
    ],
    specs: {
      structure: { id: 'Beton bertulang & baja ringan', en: 'Reinforced concrete & light steel' },
      facade: { id: 'Bata terakota ekspose & plester kapur', en: 'Exposed terracotta brick & lime plaster' },
      floor: { id: 'Travertine pasir honed 60x120 cm', en: 'Honed sand travertine 60x120 cm' },
      window: { id: 'Aluminium anodized bronze + kaca tempered', en: 'Bronze anodized aluminum + tempered glass' },
      power: { id: '5.500 VA · Siap panel surya', en: '5,500 VA · Solar-ready conduit' },
      water: { id: 'PDAM + sumur resapan & bio-tank', en: 'Municipal water + infiltration well' }
    }
  },
  {
    id: 'townhouse-taraka-148',
    category: 'rumah',
    locationKey: 'bandung',
    priceNum: 2790000000,
    landArea: 112,
    buildArea: 148,
    bedrooms: 3,
    bathrooms: 3,
    carport: 2,
    floors: 2,
    code: 'SGR-T02',
    status: { id: 'Tersedia · 5 Unit', en: 'Available · 5 Units' },
    legal: { id: 'SHM & PBG (Data Demo)', en: 'Freehold Title & Permit (Demo)' },
    title: { id: 'Townhouse Taraka 148', en: 'Townhouse Taraka 148' },
    locationLabel: { id: 'Bandung Utara · Klaster B', en: 'North Bandung · Cluster B' },
    summary: {
      id: 'Rumah dua lantai berhalaman dalam (inner courtyard) yang memisahkan zona keluarga dan area kerja secara tenang.',
      en: 'Two-story courtyard townhouse separating family living zones and quiet study spaces with vertical airflow.'
    },
    description: {
      id: 'Townhouse Taraka memaksimalkan tapak 7x16 meter dengan taman tengah terbuka sebagai paru-paru rumah. Balkon kisi terakota di lantai atas memberi privasi penuh sekaligus menjaga pemandangan ke kanopi pohon zaitun.',
      en: 'Townhouse Taraka optimizes a 7x16 meter footprint around a central garden court that cools every room. Upper terracotta louver balconies preserve privacy while opening views to the surrounding canopy.'
    },
    images: [
      '02-interior-ruang-tamu.jpg',
      '09-denah-tipe-taraka.svg',
      '13-palet-material.svg'
    ],
    specs: {
      structure: { id: 'Beton bertulang tahan gempa', en: 'Seismic-ready reinforced concrete' },
      facade: { id: 'Kisi terakota & cat mineral pasir', en: 'Terracotta louvers & mineral sand coat' },
      floor: { id: 'Homogeneous tile matte travertine', en: 'Matte travertine porcelain tile' },
      window: { id: 'Kusen bronze 2.0 mm kedap suara', en: 'Acoustic 2.0 mm bronze frames' },
      power: { id: '4.400 VA · Jalur EV charger', en: '4,400 VA · EV charger conduit' },
      water: { id: 'Air bersih kawasan + tandon 1.500 L', en: 'Estate water + 1,500 L reserve tank' }
    }
  },
  {
    id: 'louver-suites-92',
    category: 'apartemen',
    locationKey: 'jakarta',
    priceNum: 3250000000,
    landArea: 92,
    buildArea: 92,
    bedrooms: 2,
    bathrooms: 2,
    carport: 1,
    floors: 1,
    code: 'SGR-A03',
    status: { id: 'Pre-Sale · 6 Unit', en: 'Pre-Sale · 6 Units' },
    legal: { id: 'SHMSRS Strata (Data Demo)', en: 'Strata Title Demo' },
    title: { id: 'The Louver House — Karsa 92', en: 'The Louver House — Karsa 92' },
    locationLabel: { id: 'Jakarta Selatan · Kemang Timur', en: 'South Jakarta · East Kemang' },
    summary: {
      id: 'Apartemen low-rise butik dengan hanya 4 unit per lantai, fasad kisi terakota berirama, dan loggia sudut selebar 1,8 meter.',
      en: 'Boutique low-rise apartment with only 4 residences per floor, rhythmic terracotta louver facade, and a 1.8m corner loggia.'
    },
    description: {
      id: 'Menghindari kesan menara beton masif, The Louver House hanya terdiri atas lima lantai berteras tanaman. Tipe Karsa 92 menempati sudut bangunan dengan jendela tiga sisi dan tinggi plafon bersih 3,2 meter.',
      en: 'Rejecting massive concrete towers, The Louver House rises just five planted stories. Type Karsa 92 occupies a bright corner with three-sided glazing and a 3.2-meter clear ceiling height.'
    },
    images: [
      '03-fasad-apartemen.jpg',
      '10-denah-tipe-karsa.svg',
      '02-interior-ruang-tamu.jpg'
    ],
    specs: {
      structure: { id: 'Flat slab beton ekspos pasir', en: 'Sand-toned exposed concrete flat slab' },
      facade: { id: 'Kisi vertikal tanah liat bakar', en: 'Vertical fired-clay louver fins' },
      floor: { id: 'Kayu jati rekayasa & batu alam', en: 'Engineered teak & natural stone' },
      window: { id: 'Kaca double-glazed penahan panas', en: 'Thermal double-glazed corner panes' },
      power: { id: '4.400 VA + backup lift & koridor', en: '4,400 VA + lobby/lift backup power' },
      water: { id: 'Central booster & filtrasi UV', en: 'Central booster & UV filtration' }
    }
  },
  {
    id: 'kavling-bukit-sagara',
    category: 'tanah',
    locationKey: 'ubud',
    priceNum: 1950000000,
    landArea: 320,
    buildArea: 0,
    bedrooms: 0,
    bathrooms: 0,
    carport: 0,
    floors: 0,
    code: 'SGR-L04',
    status: { id: 'Tersedia · 4 Kavling', en: 'Available · 4 Plots' },
    legal: { id: 'SHM Pekarangan (Data Demo)', en: 'Residential Freehold Plot (Demo)' },
    title: { id: 'Kavling Kontur Bukit Sagara', en: 'Sagara Ridge Contoured Plot' },
    locationLabel: { id: 'Ubud & Gianyar · Punggungan Barat', en: 'Ubud & Gianyar · West Ridge' },
    summary: {
      id: 'Lahan siap bangun dengan dinding penahan batu alam terasering, akses batu permeabel, serta pandangan terbuka ke lembah hijau.',
      en: 'Build-ready terraced ridge plots featuring dry-laid stone retaining walls, permeable access lanes, and open valley horizons.'
    },
    description: {
      id: 'Dirancang bagi pemilik yang ingin membangun villa pribadi dengan arsitek pilihan sendiri. Seluruh utilitas bawah tanah, saluran drainase kontur, dan dinding penahan tanah telah dirampungkan pada tahap infrastruktur.',
      en: 'Curated for owners commissioning a bespoke private villa with their own architect. Underground utilities, contour drainage channels, and stone retaining walls are completed under estate infrastructure.'
    },
    images: [
      '04-kavling-tanah-bukit.jpg',
      '07-siteplan-master.svg',
      '11-tampak-potongan.svg'
    ],
    specs: {
      structure: { id: 'Dinding penahan batu alam selesai', en: 'Finished stone retaining walls' },
      facade: { id: 'Panduan tinggi bangunan maks. 2 lantai', en: '2-story height guideline' },
      floor: { id: 'KDB maksimal 40% (ruang hijau 60%)', en: 'Max 40% ground coverage (60% green)' },
      window: { id: 'Akses jalan paving batu lebar 6 meter', en: '6-meter permeable stone lane' },
      power: { id: 'Jaringan PLN & fiber optik bawah tanah', en: 'Underground power & fiber optic' },
      water: { id: 'Jalur air bersih mandiri tersedia', en: 'Estate water stub installed' }
    }
  },
  {
    id: 'arcade-komersial-kemang',
    category: 'komersial',
    locationKey: 'jakarta',
    priceNum: 5600000000,
    landArea: 120,
    buildArea: 210,
    bedrooms: 0,
    bathrooms: 2,
    carport: 3,
    floors: 2,
    code: 'SGR-C05',
    status: { id: 'Tersedia · 2 Unit', en: 'Available · 2 Units' },
    legal: { id: 'SHGB Komersial (Data Demo)', en: 'Commercial Leasehold Title (Demo)' },
    title: { id: 'Sagara Arcade Pavilion', en: 'Sagara Arcade Pavilion' },
    locationLabel: { id: 'Jakarta Selatan · Koridor Kemang', en: 'South Jakarta · Kemang Corridor' },
    summary: {
      id: 'Ruang usaha dua lantai berarkade lengkung bata terakota dan selasar teduh untuk galeri, butik, kafe, atau studio kreatif.',
      en: 'Two-story terracotta-arched commercial pavilion with shaded limestone colonnades tailored for galleries, boutiques, or studios.'
    },
    description: {
      id: 'Setiap unit memiliki etalase kaca berbingkai baja zaitun menghadap taman komunal pejalan kaki. Ideal untuk brand yang mencari suasana arsitektural tenang dan karakter ruang berkelas.',
      en: 'Each unit pairs olive-steel storefront glazing with a shaded landscaped courtyard. Built for discerning brands seeking architectural calm and pedestrian hospitality appeal.'
    },
    images: [
      '05-ruang-komersial.jpg',
      '13-palet-material.svg',
      '12-peta-koridor-akses.svg'
    ],
    specs: {
      structure: { id: 'Bentang bebas kolom 6 meter', en: '6-meter column-free retail span' },
      facade: { id: 'Arkade lengkung bata & kubah plester', en: 'Terracotta masonry arches & plaster vaults' },
      floor: { id: 'Limestone honed tahan lalu lintas tinggi', en: 'High-traffic honed limestone flooring' },
      window: { id: 'Pintu kaca lipat baja zaitun', en: 'Olive-steel folding glass storefront' },
      power: { id: '11.000 VA 3-fasa siap usaha F&B', en: '11,000 VA 3-phase F&B-ready power' },
      water: { id: 'Grease trap & jalur pembuangan terpisah', en: 'Grease trap & dedicated waste line' }
    }
  },
  {
    id: 'pavilion-clubhouse-villa',
    category: 'rumah',
    locationKey: 'ubud',
    priceNum: 6200000000,
    landArea: 310,
    buildArea: 265,
    bedrooms: 4,
    bathrooms: 4,
    carport: 2,
    floors: 2,
    code: 'SGR-V06',
    status: { id: 'Terbatas · 1 Unit', en: 'Limited · 1 Unit' },
    legal: { id: 'SHM & PBG (Data Demo)', en: 'Freehold Title & Permit (Demo)' },
    title: { id: 'Villa Twilight Terrace 265', en: 'Villa Twilight Terrace 265' },
    locationLabel: { id: 'Ubud & Gianyar · Tepi Lembah', en: 'Ubud & Gianyar · Valley Edge' },
    summary: {
      id: 'Edisi kolektor dengan kolam renang batu basalt memanjang, pergola kayu gelap, dan teras matahari travertine menghadap hutan.',
      en: 'Collector-grade residence offering a dark basalt lap pool, dark timber pergola, and travertine terrace overlooking the valley.'
    },
    description: {
      id: 'Hanya dirancang satu unit di sisi paling tenang kawasan. Menggabungkan detail arsitektur pavilion resor dengan kenyamanan tinggal jangka panjang untuk keluarga maupun properti retret privat.',
      en: 'Conceived as a single signature residence along the quietest ridge line. Merges serene resort pavilion geometry with durable everyday livability.'
    },
    images: [
      '06-kolam-clubhouse.jpg',
      '01-hero-residensi.jpg',
      '11-tampak-potongan.svg'
    ],
    specs: {
      structure: { id: 'Beton bertulang & atap kayu ulin/jati', en: 'Reinforced concrete & hardwood roof' },
      facade: { id: 'Plester terakota mineral & kayu gelap', en: 'Terracotta mineral plaster & dark timber' },
      floor: { id: 'Deck batu travertine anti-slip', en: 'Anti-slip travertine exterior deck' },
      window: { id: 'Pintu geser kaca penuh floor-to-ceiling', en: 'Full-height pocket sliding glass' },
      power: { id: '7.700 VA + panel cadangan genset', en: '7,700 VA + generator transfer switch' },
      water: { id: 'Sistem daur ulang air hujan lanskap', en: 'Rainwater harvesting for garden' }
    }
  }
];

/* TEPAT 14 ASET VISUAL (01–14) — seluruh file di assets/images/ terpakai */
window.SAGARA_GALLERY = [
  {
    id: 'img-01',
    file: '01-hero-residensi.jpg',
    cat: 'arsitektur',
    coord: 'PLATE 01 · 16:9',
    title: { id: 'Villa Sagara 240 — Perspektif Senja', en: 'Villa Sagara 240 — Golden Hour' },
    caption: { id: 'Fasad bata terakota, plester pasir, dan kolam refleksi menghadap lembah Bandung Utara.', en: 'Terracotta brick masonry, sand lime plaster, and reflecting pool facing the North Bandung valley.' }
  },
  {
    id: 'img-02',
    file: '02-interior-ruang-tamu.jpg',
    cat: 'interior',
    coord: 'PLATE 02 · 4:3',
    title: { id: 'Ruang Tamu Double-Height & Taman Dalam', en: 'Double-Height Living & Courtyard' },
    caption: { id: 'Lantai travertine honed, panel kayu zaitun gelap, dan kisi vertikal terakota.', en: 'Honed travertine floors, dark olive millwork, and fluted terracotta screens.' }
  },
  {
    id: 'img-03',
    file: '03-fasad-apartemen.jpg',
    cat: 'arsitektur',
    coord: 'PLATE 03 · 3:4',
    title: { id: 'The Louver House — Fasad Kisi Terakota', en: 'The Louver House — Terracotta Louvers' },
    caption: { id: 'Apartemen low-rise butik dengan balkon tanaman berteras dan sirip peneduh matahari.', en: 'Boutique low-rise residences with stepped greenery balconies and sun-shading fins.' }
  },
  {
    id: 'img-04',
    file: '04-kavling-tanah-bukit.jpg',
    cat: 'kawasan',
    coord: 'PLATE 04 · 16:9',
    title: { id: 'Kavling Kontur Bukit — Foto Udara', en: 'Ridge Contoured Plots — Aerial' },
    caption: { id: 'Penataan lahan siap bangun dengan dinding penahan batu alam dan jalan permeabel.', en: 'Build-ready terraced parcels lined with natural stone walls and permeable lanes.' }
  },
  {
    id: 'img-05',
    file: '05-ruang-komersial.jpg',
    cat: 'arsitektur',
    coord: 'PLATE 05 · 4:3',
    title: { id: 'Sagara Arcade — Selasar Lengkung Bata', en: 'Sagara Arcade — Brick Colonnade' },
    caption: { id: 'Ruang ritel dan galeri butik dengan lengkungan bata terakota serta kusen baja zaitun.', en: 'Boutique retail gallery framed by terracotta arches and dark olive steel glazing.' }
  },
  {
    id: 'img-06',
    file: '06-kolam-clubhouse.jpg',
    cat: 'kawasan',
    coord: 'PLATE 06 · 16:9',
    title: { id: 'Clubhouse & Lap Pool Batu Basalt', en: 'Clubhouse & Basalt Lap Pool' },
    caption: { id: 'Kolam renang 25 meter di tepi pergola kayu gelap dengan pencahayaan lentera senja.', en: '25-meter basalt lap pool framed by dark timber pergolas and warm dusk lanterns.' }
  },
  {
    id: 'img-07',
    file: '07-siteplan-master.svg',
    cat: 'denah',
    coord: 'SHEET A-01 · 1:1000',
    title: { id: 'Master Site Plan 12,4 Hektar', en: '12.4-Hectare Master Site Plan' },
    caption: { id: 'Pemetaan klaster Villa, Townhouse, Clubhouse, Kavling Bukit, serta sabuk hijau.', en: 'Zoning map showing Villa, Townhouse, Clubhouse, Ridge Plots, and green belts.' }
  },
  {
    id: 'img-08',
    file: '08-denah-tipe-sagara.svg',
    cat: 'denah',
    coord: 'SHEET A-02 · 1:100',
    title: { id: 'Denah Villa Sagara 240 (Lantai 1 & 2)', en: 'Villa Sagara 240 Floor Plan' },
    caption: { id: 'Tata ruang 4 kamar tidur dengan void ruang tamu, dapur terpisah, dan kolam privat.', en: 'Four-bedroom layout featuring a living void, separate kitchen, and private pool.' }
  },
  {
    id: 'img-09',
    file: '09-denah-tipe-taraka.svg',
    cat: 'denah',
    coord: 'SHEET A-03 · 1:100',
    title: { id: 'Denah Townhouse Taraka 148', en: 'Townhouse Taraka 148 Floor Plan' },
    caption: { id: 'Konfigurasi 3 kamar tidur dengan inner courtyard dan ventilasi silang tiga sisi.', en: 'Three-bedroom plan organized around a cooling inner courtyard.' }
  },
  {
    id: 'img-10',
    file: '10-denah-tipe-karsa.svg',
    cat: 'denah',
    coord: 'SHEET A-04 · 1:100',
    title: { id: 'Denah Apartemen Karsa 92', en: 'Karsa 92 Apartment Floor Plan' },
    caption: { id: 'Unit sudut satu lantai seluas 92 m² dengan loggia selebar 1,8 meter.', en: 'Single-level 92 m² corner residence with a 1.8m shaded loggia.' }
  },
  {
    id: 'img-11',
    file: '11-tampak-potongan.svg',
    cat: 'denah',
    coord: 'SHEET S-01 · 1:125',
    title: { id: 'Potongan Arsitektural & Ventilasi', en: 'Sectional Elevation & Airflow' },
    caption: { id: 'Studi elevasi teras kontur, overstek atap lebar, dan alur sirkulasi udara alami.', en: 'Contour elevation study detailing deep roof overhangs and natural cross-ventilation.' }
  },
  {
    id: 'img-12',
    file: '12-peta-koridor-akses.svg',
    cat: 'kawasan',
    coord: 'MAP D-01 · RADIAL',
    title: { id: 'Diagram Konektivitas & Radius Akses', en: 'Radial Connectivity Diagram' },
    caption: { id: 'Ilustrasi jangkauan waktu 5–30 menit menuju tol, transit, rumah sakit, dan sekolah.', en: 'Illustrative 5–30 minute radius to toll access, transit, hospital, and schools.' }
  },
  {
    id: 'img-13',
    file: '13-palet-material.svg',
    cat: 'interior',
    coord: 'BOARD M-01 · SPEC',
    title: { id: 'Palet Material Tropis Ekspose', en: 'Exposed Tropical Material Board' },
    caption: { id: 'Bata terakota bakar, travertine pasir, basalt zaitun, dan kisi kayu jati oven.', en: 'Fired terracotta brick, honed travertine, olive basalt, and kiln-dried teak.' }
  },
  {
    id: 'img-14',
    file: '14-progres-konstruksi.svg',
    cat: 'kawasan',
    coord: 'CHART P-01 · TIMELINE',
    title: { id: 'Peta Jalan & Progres Pembangunan', en: 'Development Timeline & Progress' },
    caption: { id: 'Visualisasi tahapan infrastruktur, konstruksi hunian, clubhouse, dan area komersial.', en: 'Illustrative phase schedule for infrastructure, homes, clubhouse, and retail arcade.' }
  }
];

window.SAGARA_I18N = {
  id: {
    pageTitles: {
      home: 'Sagara Properti — Hunian & Kawasan Arsitektural',
      profil: 'Profil Developer & Filosofi | Sagara Properti',
      katalog: 'Katalog Properti | Sagara Properti',
      detail: 'Detail Properti & Spesifikasi | Sagara Properti',
      proyek: 'Proyek & Kawasan | Sagara Properti',
      unit: 'Tipe Unit & Denah | Sagara Properti',
      fasilitas: 'Fasilitas & Lingkungan | Sagara Properti',
      skema: 'Skema Pembelian & Simulasi KPR | Sagara Properti',
      galeri: 'Galeri & Visualisasi Proyek | Sagara Properti',
      lokasi: 'Lokasi, Akses & Konsultasi | Sagara Properti'
    },
    pageDescs: {
      home: 'Sagara Properti menghadirkan hunian berkontur, apartemen butik, kavling bukit, dan ruang komersial berarsitektur terakota di lokasi strategis.',
      profil: 'Kenali sejarah, visi misi, pendekatan arsitektur tropis, dan kredensial legalitas demo dari Sagara Properti.',
      katalog: 'Telusuri katalog rumah, apartemen, tanah kavling, dan ruang komersial Sagara Properti dengan filter lokasi dan harga.',
      detail: 'Informasi lengkap luas tanah, bangunan, spesifikasi material, foto, denah, serta status ketersediaan unit Sagara Properti.',
      proyek: 'Daftar proyek dan konsep masterplan 12,4 hektar Sagara Hills beserta peta jalan progres konstruksi demo.',
      unit: 'Bandingkan tipe unit Villa Sagara 240, Townhouse Taraka 148, dan Loft Karsa 92 lengkap dengan denah arsitektural.',
      fasilitas: 'Fasilitas kawasan Sagara Properti meliputi clubhouse, kolam basalt 25m, jalur hijau, dan keamanan terpadu.',
      skema: 'Pilihan skema pembelian tunai keras, cicilan bertahap, dan simulasi KPR interaktif untuk perencanaan hunian Anda.',
      galeri: 'Galeri visual interaktif 14 aset foto arsitektur, interior, site plan, denah, material, dan progres proyek Sagara Properti.',
      lokasi: 'Peta lokasi demo, diagram aksesibilitas, informasi sekitar, tanya jawab umum, dan formulir jadwal kunjungan Sagara Properti.'
    },
    nav: {
      home: 'Beranda',
      profil: 'Profil',
      katalog: 'Katalog',
      detail: 'Detail Unit',
      proyek: 'Proyek',
      unit: 'Unit & Denah',
      fasilitas: 'Fasilitas',
      skema: 'Skema',
      galeri: 'Galeri',
      lokasi: 'Lokasi & Kontak'
    },
    rail: {
      hero: 'Prolog',
      chapters: 'Nilai',
      categories: 'Kategori',
      featured: 'Pilihan',
      proof: 'Testimoni',
      faq: 'FAQ'
    },
    common: {
      skip: 'Lewati ke konten utama',
      demoBadge: 'Data Demo · Portofolio',
      waFloat: 'Konsultasi WA',
      backTop: 'Kembali ke atas',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      viewDetail: 'Lihat Detail',
      viewAllCatalog: 'Lihat Semua Katalog',
      scheduleVisit: 'Jadwalkan Kunjungan',
      consultWa: 'Tanya via WhatsApp',
      downloadNote: 'Seluruh harga, luas, dan status bersifat contoh demo.',
      landLabel: 'LT',
      buildLabel: 'LB',
      bedLabel: 'KT',
      bathLabel: 'KM',
      floorLabel: 'Lantai',
      carportLabel: 'Carport',
      close: 'Tutup',
      prev: 'Sebelumnya',
      next: 'Berikutnya',
      unitCountSuffix: 'properti ditampilkan',
      emptyFilter: 'Tidak ada properti yang sesuai dengan filter saat ini. Silakan ubah kategori atau lokasi.'
    },
    footer: {
      tagline: 'Pengembang dan kurator properti arsitektural yang merancang ruang hidup tropis berdampingan dengan lanskap alami.',
      colPages: 'HALAMAN UTAMA',
      colExplore: 'EKSPLORASI',
      colContact: 'KANTOR PEMASARAN (DEMO)',
      rights: '© 2026 Sagara Properti. Seluruh data di website demo ini bersifat ilustratif.'
    },
    home: {
      kicker: 'BAB 00 · MONOGRAFI RESIDENSIAL',
      heroTitle: 'Ruang Hidup yang Dibentuk oleh Tanah, Cahaya & Terakota',
      heroLead: 'Kurasi hunian berkontur, apartemen butik low-rise, kavling bukit siap bangun, serta ruang komersial berarkade di lokasi pilihan.',
      heroCta1: 'Jelajahi Katalog',
      heroCta2: 'Jadwalkan Kunjungan',
      specTitle: 'RINGKASAN KAWASAN DEMO',
      specRow1k: 'Luas Masterplan', specRow1v: '12,4 Ha',
      specRow2k: 'Rasio Ruang Hijau', specRow2v: '60% Lahan',
      specRow3k: 'Kategori Properti', specRow3v: '4 Segmen',
      specRow4k: 'Ketersediaan Unit', specRow4v: '21 Unit Demo',
      m1v: '12,4 Ha', m1l: 'Lahan Terkontur & Sabuk Hijau',
      m2v: '60%', m2l: 'Alokasi Lanskap & Resapan',
      m3v: '4', m3l: 'Kategori Hunian & Komersial',
      m4v: '14', m4l: 'Dokumentasi & Plat Gambar',
      ch1k: 'BAB 01 · PENDEKATAN ARSITEKTUR',
      ch1Title: 'Mengapa Memilih Sagara Properti',
      ch1Lead: 'Kami merancang bangunan yang menua dengan elegan di iklim tropis lembap—mengurangi ketergantungan pada perawatan cat sekaligus menjaga suhu ruang tetap sejuk.',
      adv1t: 'Orientasi & Ventilasi Silang Alami',
      adv1d: 'Tata massa menghadap koridor angin utama dengan overstek atap lebar untuk meredam tampias hujan dan panas siang.',
      adv2t: 'Palet Material Lokal Tahan Lama',
      adv2d: 'Bata terakota bakar suhu tinggi, plester kapur mineral, travertine honed, dan batu basalt zaitun berkarakter hangat.',
      adv3t: 'Kepadatan Rendah & Privasi Terjaga',
      adv3d: 'Setiap klaster dibatasi jumlah unitnya dengan jalur pejalan kaki teduh dan jaringan utilitas listrik bawah tanah.',
      adv4t: 'Transparansi Dokumen & Proses',
      adv4d: 'Pendampingan verifikasi legalitas SHM/PBG (sesuai data klien aktual), jadwal kunjungan privat, hingga opsi KPR.',
      ch2k: 'BAB 02 · KATEGORI PROPERTI',
      ch2Title: 'Empat Tipologi Ruang',
      catHouseT: 'Rumah & Villa', catHouseD: 'Hunian tapak dua lantai berkontur dengan taman dalam dan opsi kolam privat.',
      catAptT: 'Apartemen Butik', catAptD: 'Unit low-rise eksklusif berfasad kisi terakota dengan hanya 4 unit per lantai.',
      catLandT: 'Tanah Kavling', catLandD: 'Kavling bukit siap bangun lengkap dengan dinding penahan batu alam terasering.',
      catComT: 'Ruang Komersial', catComD: 'Pavilion ritel dua lantai berarkade lengkung untuk galeri, kafe, atau studio.',
      ch3k: 'BAB 03 · LISTING UNGGULAN',
      ch3Title: 'Pilihan Kurasi Bulan Ini',
      ch3Lead: 'Klik salah satu properti untuk melihat foto, spesifikasi material, denah, serta simulasi skema pembelian.',
      ch4k: 'BAB 04 · TESTIMONI PEMILIK (CONTOH DEMO)',
      ch4Title: 'Cerita dari Penghuni & Mitra',
      ch5k: 'BAB 05 · PERTANYAAN UMUM',
      ch5Title: 'Hal yang Sering Ditanyakan',
      ctaBandTitle: 'Ingin Melihat Lokasi Secara Langsung?',
      ctaBandText: 'Tim pemasaran kami siap memandu tur kawasan dan sesi diskusi denah sesuai waktu Anda.',
      ctaBandBtn: 'Hubungi & Atur Jadwal'
    },
    testimonials: [
      {
        quote: '“Proporsi ruang tamu dan pencahayaan paginya sangat tenang. Bahkan saat tengah hari, udara di dekat taman dalam tetap sejuk tanpa harus selalu menyalakan AC.”',
        name: 'Bramantyo Wijaya (Contoh Demo)',
        role: 'Arsitek Interior · Penghuni Klaster A'
      },
      {
        quote: '“Seluruh proses dari peninjauan site plan, penjelasan spesifikasi material, sampai diskusi skema cicilan bertahap disampaikan dengan rapi dan transparan.”',
        name: 'Nadia Kusuma (Contoh Demo)',
        role: 'Pemilik Galeri · Unit Sagara Arcade'
      },
      {
        quote: '“Kami memilih kavling kontur karena infrastruktur penahan tanah dan jalur drainasenya sudah selesai tertata. Sangat memudahkan tahap perancangan bersama arsitek kami.”',
        name: 'Hendra & Ratna Pratama (Contoh Demo)',
        role: 'Pembeli Kavling Bukit · Ubud Ridge'
      }
    ],
    faqs: [
      {
        q: 'Apakah seluruh data harga dan status unit di website ini bersifat real-time?',
        a: 'Website ini adalah demo portofolio Sagara Properti. Harga, jumlah unit tersisa, dan jadwal serah terima yang tampil merupakan data ilustrasi. Untuk ketersediaan resmi saat produksi, silakan konfirmasi melalui WhatsApp tim pemasaran.'
      },
      {
        q: 'Skema pembayaran apa saja yang umumnya tersedia?',
        a: 'Umumnya tersedia tiga pilihan utama: Tunai Keras (cash keras), Cicilan Bertahap langsung ke developer, serta KPR melalui bank rekanan. Anda dapat mencoba simulasi cicilan awal di halaman Skema Pembelian.'
      },
      {
        q: 'Apakah pembeli dapat mengunjungi lokasi dan melihat contoh material?',
        a: 'Ya. Kunjungan lapangan dan peninjauan papan sampel material (bata terakota, batu travertine, basalt, dan kisi kayu) dapat dijadwalkan Senin hingga Minggu melalui halaman Lokasi & Akses.'
      },
      {
        q: 'Bagaimana status legalitas unit yang dipasarkan?',
        a: 'Setiap properti disertai penjelasan status sertifikat (contoh: SHM, SHMSRS, atau SHGB). Dokumen legalitas aktual wajib diverifikasi langsung bersama notaris/PPAT sebelum transaksi.'
      }
    ],
    profil: {
      kicker: 'HALAMAN 02 · PROFIL PENGEMBANG',
      title: 'Membangun Ruang Berumur Panjang dengan Kejujuran Material',
      lead: 'Sagara Properti didirikan sebagai pengembang butik yang memadukan kepekaan tapak lokal, disiplin teknik sipil, dan kurasi arsitektur tropis modern.',
      storyK: '01. PERJALANAN BRAND',
      storyT: 'Dari Lahan Berkontur Menjadi Komunitas Tenang',
      storyP1: 'Alih-alih meratakan bukit menjadi petak seragam, Sagara Properti bekerja mengikuti garis kontur asli. Pendekatan ini mempertahankan aliran air alami, memperkaya pemandangan tiap rumah, dan memberi identitas visual yang hangat.',
      storyP2: 'Seluruh data tahun berdiri, nama pimpinan, serta pencapaian pada halaman ini merupakan kerangka demo yang siap diganti dengan rekam jejak resmi perusahaan Anda.',
      visionT: 'Visi',
      visionD: 'Menghadirkan kawasan hunian dan komersial rendah kepadatan yang selaras dengan iklim tropis serta memiliki nilai jangka panjang.',
      missionT: 'Misi',
      missionD: 'Menerapkan material tahan cuaca, tata ruang berventilasi alami, manajemen infrastruktur rapi, dan komunikasi transparan bersama setiap pembeli.',
      valuesK: '02. EMPAT PRINSIP KERJA',
      v1t: 'Kontekstual Terhadap Tapak', v1d: 'Desain bangunan menyesuaikan arah matahari, angin, dan kontur tanah.',
      v2t: 'Kualitas Detail Terukur', v2d: 'Pengawasan ketat dari struktur fondasi hingga kerapian nat bata dan kusen.',
      v3t: 'Keberlanjutan Pasif', v3d: '60% ruang terbuka hijau, sumur resapan, dan material minim emisi cat.',
      v4t: 'Layanan Terarah', v4d: 'Pendampingan personal dari konsultasi awal sampai serah terima kunci.',
      credK: '03. KREDENSIAL & LAYANAN (CONTOH DEMO)',
      credT: 'Lingkup Layanan Sagara Properti',
      c1t: 'Pengembangan Kawasan Terpadu', c1d: 'Perencanaan masterplan, infrastruktur jalan batu permeabel, drainase kontur, dan lanskap.',
      c2t: 'Kurasi & Pemasaran Unit', c2d: 'Konsultasi pemilihan rumah, apartemen butik, kavling, serta ruang ritel komersial.',
      c3t: 'Pendampingan Legalitas & KPR', c3d: 'Koordinasi berkas PPJB, AJB, serta simulasi pembiayaan bersama perbankan mitra.'
    },
    katalog: {
      kicker: 'HALAMAN 03 · KATALOG PROPERTI',
      title: 'Jelajahi Koleksi Hunian, Kavling & Komersial',
      lead: 'Gunakan penyaring kategori, lokasi, dan pengurutan harga untuk menemukan tipologi ruang yang sesuai kebutuhan Anda.',
      catAll: 'Semua',
      catRumah: 'Rumah',
      catApt: 'Apartemen',
      catTanah: 'Tanah',
      catKom: 'Komersial',
      locAll: 'Semua Lokasi',
      locBandung: 'Bandung Utara',
      locJakarta: 'Jakarta Selatan',
      locUbud: 'Ubud & Gianyar',
      sortDefault: 'Urutan Kurasi',
      sortLow: 'Harga Terendah',
      sortHigh: 'Harga Tertinggi',
      sortArea: 'Luas Tanah Terbesar'
    },
    detail: {
      kicker: 'HALAMAN 04 · DETAIL PROPERTI',
      title: 'Spesifikasi & Informasi Unit',
      lead: 'Pilih unit di bawah atau dari halaman Katalog untuk memeriksa foto, luas, material, legalitas demo, dan rincian teknis.',
      switcherLabel: 'PILIH UNIT LAIN',
      tabSpecs: 'Spesifikasi Teknis',
      tabEnv: 'Lingkungan & Akses',
      tabPay: 'Ringkasan Pembelian',
      envText1: 'Terletak di zona rendah kepadatan dengan jarak ±8 menit ke gerbang tol utama, ±12 menit menuju rumah sakit rujukan, dan ±15 menit ke fasilitas pendidikan.',
      envText2: 'Jaringan kabel listrik dan serat optik ditanam di bawah tanah sehingga garis pandang lanskap kawasan tetap bersih tanpa tiang udara.',
      payText1: 'Tersedia opsi Tunai Keras, Cicilan Bertahap 12–24 bulan ke pengembang, serta KPR bank dengan estimasi uang muka mulai 15–20% (ilustrasi demo).',
      payBtn: 'Buka Simulasi KPR',
      labelStructure: 'Struktur Utama',
      labelFacade: 'Fasad & Eksterior',
      labelFloor: 'Penutup Lantai',
      labelWindow: 'Kusen & Kaca',
      labelPower: 'Daya Listrik',
      labelWater: 'Sistem Air'
    },
    proyek: {
      kicker: 'HALAMAN 05 · PROYEK & KAWASAN',
      title: 'Masterplan & Peta Jalan Pengembangan',
      lead: 'Setiap kawasan dirancang sebagai ekosistem berkesinambungan antara ruang privat, ruang komunal hijau, dan aksesibilitas kota.',
      planK: '01. TATA KAWASAN 12,4 HEKTAR',
      planT: 'Zonasi Terstruktur Sagara Hills',
      planD: 'Pembagian empat klaster utama memisahkan sirkulasi hunian privat dari aktivitas publik di Sagara Arcade dan area Clubhouse.',
      progK: '02. PROGRES & TAHAPAN (ILUSTRASI DEMO)',
      progT: 'Tahapan Pembangunan 2025 – 2027',
      progD: 'Diagram berikut menampilkan contoh pelaporan progres konstruksi. Perbarui angka dan foto lapangan secara berkala sesuai proyek aktual.',
      p1t: 'Sagara Hills — Bandung Utara', p1d: 'Kawasan residensial utama seluas 12,4 Ha mencakup Villa Sagara, Townhouse Taraka, dan Clubhouse basalt.',
      p2t: 'The Louver House — Jakarta Selatan', p2d: 'Hunian vertikal butik lima lantai berfasad kisi terakota dengan akses langsung ke koridor Kemang.',
      p3t: 'Sagara Ridge — Ubud & Gianyar', p3d: 'Koleksi kavling kontur menghadap lembah serta satu unit villa edisi kolektor dengan pemandangan terbuka.'
    },
    unit: {
      kicker: 'HALAMAN 06 · TIPE UNIT & DENAH',
      title: 'Perbandingan Tata Ruang & Dimensi',
      lead: 'Tinjau pembagian zona ruang, orientasi cahaya alami, dan rasio ruang terbuka dari tiga tipologi hunian utama.',
      tab1: 'Villa Sagara 240',
      tab2: 'Townhouse Taraka 148',
      tab3: 'Loft Karsa 92',
      compK: 'TABEL PERBANDINGAN',
      compT: 'Ringkasan Spesifikasi Antar Tipe',
      thMetric: 'Parameter',
      rLand: 'Luas Tanah / Semi-Gross',
      rBuild: 'Luas Bangunan',
      rBed: 'Kamar Tidur',
      rBath: 'Kamar Mandi',
      rCeiling: 'Tinggi Plafon Ruang Utama',
      rOutdoor: 'Fitur Luar Ruang',
      rPrice: 'Harga Mulai (Demo)'
    },
    fasilitas: {
      kicker: 'HALAMAN 07 · FASILITAS & LINGKUNGAN',
      title: 'Ekosistem Harian yang Tenang & Fungsional',
      lead: 'Lebih dari setengah luas kawasan didedikasikan sebagai ruang hijau, resapan air, dan fasilitas komunal untuk seluruh penghuni.',
      matK: '02. STANDAR MATERIAL KAWASAN',
      matT: 'Material Tropis yang Teruji Iklim',
      matD: 'Seluruh elemen publik—dari selasar arcade hingga deck kolam—memakai material jujur yang meredam panas dan tidak licin saat hujan.',
      f1t: 'Clubhouse & Lap Pool 25m', f1d: 'Kolam renang batu basalt gelap, dek travertine, ruang lounge kayu, dan pergola teduh.',
      f2t: 'Sabuk Hijau & Jalur Lari', f2d: 'Rute jalan kaki 1,4 km di bawah naungan pohon zaitun dan vegetasi tropis lokal.',
      f3t: 'Keamanan Satu Gerbang 24 Jam', f3d: 'Akses penghuni terpantau CCTV titik penting dan pos keamanan berlapis di gerbang utama.',
      f4t: 'Utilitas Bawah Tanah', f4d: 'Kabel listrik, pipa air bersih, drainase tertutup, dan serat optik tertanam rapi.',
      f5t: 'Sumur Resapan & Taman Hujan', f5d: 'Tata kontur membantu menampung limpasan hujan dan menjaga cadangan air tanah.',
      f6t: 'Sagara Arcade & Komunitas', f6d: 'Area ritel kurasi yang menyediakan kedai kopi, ruang baca, dan kebutuhan harian.'
    },
    skema: {
      kicker: 'HALAMAN 08 · SKEMA PEMBELIAN',
      title: 'Transparansi Harga & Simulasi Pembiayaan',
      lead: 'Pelajari opsi pembayaran tunai keras, cicilan bertahap, serta hitung estimasi angsuran KPR awal secara mandiri.',
      tabCash: 'Tunai Keras',
      tabInst: 'Cicilan Bertahap',
      tabKpr: 'KPR Perbankan',
      simK: 'SIMULATOR KPR INTERAKTIF (FRONTEND DEMO)',
      simT: 'Hitung Estimasi Angsuran Bulanan',
      lblPrice: 'Harga Properti (Rp)',
      lblDp: 'Persentase Uang Muka / DP',
      lblTenor: 'Tenor Pinjaman (Tahun)',
      lblRate: 'Estimasi Bunga / Tahun (%)',
      resTitle: 'ESTIMASI CICILAN PER BULAN',
      resDp: 'Uang Muka (DP)',
      resLoan: 'Pokok Pinjaman',
      resInterest: 'Total Estimasi Bunga',
      resTotal: 'Total Pembayaran Pokok + Bunga',
      resNote: 'Perhitungan memakai rumus anuitas standar dan bersifat simulasi indikatif demo. Suku bunga, biaya akad, BPHTB, AJB, serta persetujuan kredit mengikuti ketentuan bank aktual.',
      costT: 'Rincian Komponen Biaya Tambahan (Checklist Umum)',
      cost1: 'Booking Fee / Tanda Jadi (mengurangi harga jual sesuai ketentuan penjual)',
      cost2: 'BPHTB (Bea Perolehan Hak atas Tanah dan Bangunan)',
      cost3: 'Biaya Notaris / PPAT, Balik Nama & Pengecekan Sertifikat',
      cost4: 'Biaya Provisi, Administrasi & Asuransi KPR (jika memakai pembiayaan bank)'
    },
    galeri: {
      kicker: 'HALAMAN 09 · GALERI & VISUALISASI',
      title: 'Arsip 14 Visual Arsitektur, Denah & Kawasan',
      lead: 'Klik setiap gambar untuk membuka tampilan layar penuh (Lightbox) dengan navigasi panah dan keyboard.',
      fAll: 'Semua (14)',
      fArs: 'Arsitektur',
      fInt: 'Interior & Material',
      fDen: 'Denah & Site Plan',
      fKaw: 'Kawasan & Peta'
    },
    lokasi: {
      kicker: 'HALAMAN 10 · LOKASI, AKSES & KONSULTASI',
      title: 'Konektivitas Strategis & Jadwal Kunjungan',
      lead: 'Sagara Hills berlokasi di punggungan tenang Bandung Utara dengan akses cepat menuju koridor tol, pendidikan, dan layanan kesehatan.',
      mapT: 'Peta Lokasi Demo (Google Maps)',
      openMap: 'Buka di Google Maps',
      accK: '02. WAKTU TEMPUH ILUSTRATIF',
      accT: 'Akses Utama & Fasilitas Sekitar',
      a1: 'Gerbang Tol Selatan', a1d: '± 3,2 km · 8 menit berkendara',
      a2: 'Rumah Sakit Rujukan & Klinik', a2d: '± 5,4 km · 12 menit berkendara',
      a3: 'Stasiun Transit / LRT', a3d: '± 6,8 km · 14 menit berkendara',
      a4: 'Sekolah & Kampus Internasional', a4d: '± 7,1 km · 15 menit berkendara',
      a5: 'Distrik Bisnis & Kuliner Kota', a5d: '± 11,0 km · 25 menit berkendara',
      a6: 'Akses Bandara Utama', a6d: '± 26,0 km · 35 menit berkendara',
      formK: '03. FORMULIR KONSULTASI (DEMO FRONTEND)',
      formT: 'Ajukan Jadwal Kunjungan Lokasi',
      formDesc: 'Formulir ini melakukan validasi sisi klien dan menampilkan ringkasan konfirmasi tanpa menyimpan data ke server. Untuk pengiriman nyata, gunakan tautan WhatsApp yang muncul setelah konfirmasi.',
      lblName: 'Nama Lengkap',
      phName: 'Contoh: Aditya Rahman',
      lblPhone: 'Nomor WhatsApp / Telepon',
      phPhone: 'Contoh: 081234567890',
      lblEmail: 'Alamat Email',
      phEmail: 'Contoh: nama@email.com',
      lblUnit: 'Minat Kategori / Unit',
      lblDate: 'Preferensi Hari Kunjungan',
      lblMsg: 'Catatan atau Pertanyaan',
      phMsg: 'Tuliskan preferensi jadwal atau unit yang ingin ditinjau...',
      submitBtn: 'Buat Ringkasan Jadwal (Demo)',
      errName: 'Mohon isi nama lengkap minimal 3 karakter.',
      errPhone: 'Mohon masukkan nomor telepon/WhatsApp yang valid (minimal 9 digit).',
      errEmail: 'Mohon masukkan format alamat email yang benar.',
      errMsg: 'Mohon tuliskan pesan atau kebutuhan singkat Anda.',
      okTitle: 'Ringkasan Permintaan Berhasil Disiapkan (Mode Demo Frontend)',
      okDesc: 'Data di bawah ini hanya ditampilkan di layar Anda dan belum dikirim ke database/server. Klik tombol WhatsApp untuk meneruskan pesan ke tim demo.',
      okWaBtn: 'Kirim Ringkasan ke WhatsApp'
    }
  },
  en: {
    pageTitles: {
      home: 'Sagara Properti — Architectural Homes & Estates',
      profil: 'Developer Profile & Philosophy | Sagara Properti',
      katalog: 'Property Catalog | Sagara Properti',
      detail: 'Property Details & Specifications | Sagara Properti',
      proyek: 'Projects & Masterplan | Sagara Properti',
      unit: 'Unit Types & Floor Plans | Sagara Properti',
      fasilitas: 'Facilities & Environment | Sagara Properti',
      skema: 'Purchase Schemes & Mortgage Simulator | Sagara Properti',
      galeri: 'Gallery & Visualizations | Sagara Properti',
      lokasi: 'Location, Access & Consultation | Sagara Properti'
    },
    pageDescs: {
      home: 'Sagara Properti curates contoured hillside homes, boutique low-rise apartments, build-ready plots, and terracotta-arched commercial spaces.',
      profil: 'Explore our brand journey, architectural vision, tropical material approach, and demo developer credentials.',
      katalog: 'Browse houses, boutique apartments, hillside land plots, and commercial pavilions with live category and location filters.',
      detail: 'Detailed land/building areas, material specifications, gallery views, floor plans, and demo availability status.',
      proyek: 'Explore the 12.4-hectare Sagara Hills masterplan zoning, estate concept, and illustrative construction progress timeline.',
      unit: 'Compare Villa Sagara 240, Townhouse Taraka 148, and Loft Karsa 92 with architectural floor plans and room metrics.',
      fasilitas: 'Estate amenities including the 25m basalt lap pool clubhouse, green walking trails, underground utilities, and gated security.',
      skema: 'Review cash, staged installment, and bank mortgage options alongside an interactive monthly payment estimator.',
      galeri: 'Interactive gallery featuring all 14 architectural photographs, interiors, floor plans, material boards, and progress charts.',
      lokasi: 'Demo location map, regional access times, frequently asked questions, and a private site-visit request form.'
    },
    nav: {
      home: 'Home',
      profil: 'Profile',
      katalog: 'Catalog',
      detail: 'Property Detail',
      proyek: 'Projects',
      unit: 'Units & Plans',
      fasilitas: 'Facilities',
      skema: 'Pricing',
      galeri: 'Gallery',
      lokasi: 'Location & Contact'
    },
    rail: {
      hero: 'Intro',
      chapters: 'Values',
      categories: 'Categories',
      featured: 'Featured',
      proof: 'Reviews',
      faq: 'FAQ'
    },
    common: {
      skip: 'Skip to main content',
      demoBadge: 'Demo Data · Portfolio',
      waFloat: 'WhatsApp Chat',
      backTop: 'Back to top',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      viewDetail: 'View Details',
      viewAllCatalog: 'View Full Catalog',
      scheduleVisit: 'Schedule a Visit',
      consultWa: 'Ask via WhatsApp',
      downloadNote: 'All prices, areas, and statuses are illustrative demo data.',
      landLabel: 'Land',
      buildLabel: 'Build',
      bedLabel: 'BR',
      bathLabel: 'BA',
      floorLabel: 'Floors',
      carportLabel: 'Parking',
      close: 'Close',
      prev: 'Previous',
      next: 'Next',
      unitCountSuffix: 'properties shown',
      emptyFilter: 'No properties match the selected filter. Please adjust the category or location.'
    },
    footer: {
      tagline: 'Architectural property developer and curator crafting calm tropical living spaces shaped around natural contours.',
      colPages: 'MAIN PAGES',
      colExplore: 'EXPLORE',
      colContact: 'MARKETING OFFICE (DEMO)',
      rights: '© 2026 Sagara Properti. All content on this demo website is illustrative.'
    },
    home: {
      kicker: 'CHAPTER 00 · RESIDENTIAL MONOGRAPH',
      heroTitle: 'Living Spaces Shaped by Terrain, Light & Terracotta',
      heroLead: 'A curated portfolio of contoured residences, boutique low-rise apartments, hillside land plots, and arched commercial pavilions.',
      heroCta1: 'Explore Catalog',
      heroCta2: 'Schedule a Visit',
      specTitle: 'ESTATE SNAPSHOT (DEMO)',
      specRow1k: 'Masterplan Area', specRow1v: '12.4 Ha',
      specRow2k: 'Green Belt Ratio', specRow2v: '60% Open',
      specRow3k: 'Property Types', specRow3v: '4 Segments',
      specRow4k: 'Demo Availability', specRow4v: '21 Units',
      m1v: '12.4 Ha', m1l: 'Contoured Estate & Green Belt',
      m2v: '60%', m2l: 'Landscape & Water Retention',
      m3v: '4', m3l: 'Residential & Retail Categories',
      m4v: '14', m4l: 'Photos & Architectural Plates',
      ch1k: 'CHAPTER 01 · ARCHITECTURAL APPROACH',
      ch1Title: 'Why Choose Sagara Properti',
      ch1Lead: 'We design buildings that age gracefully in humid tropical climates—reducing repainting maintenance while keeping interiors naturally cool.',
      adv1t: 'Orientation & Cross Ventilation',
      adv1d: 'Massing aligns with prevailing breezes under generous roof overhangs that shield interiors from midday sun and rain.',
      adv2t: 'Honest Local Material Palette',
      adv2d: 'High-fired terracotta brick, mineral lime plaster, honed travertine, and dark olive basalt built to endure.',
      adv3t: 'Low Density & Quiet Privacy',
      adv3d: 'Small clusters linked by shaded walking paths with power and fiber infrastructure tucked underground.',
      adv4t: 'Transparent Process & Title Notes',
      adv4d: 'Clear guidance through legal verification, private site tours, and financing options with partner banks.',
      ch2k: 'CHAPTER 02 · PROPERTY CATEGORIES',
      ch2Title: 'Four Spatial Typologies',
      catHouseT: 'Houses & Villas', catHouseD: 'Two-story contoured homes with inner courtyards and private basalt pool options.',
      catAptT: 'Boutique Apartments', catAptD: 'Exclusive low-rise terracotta-louvered residences with just four units per floor.',
      catLandT: 'Land Plots', catLandD: 'Build-ready hillside parcels finished with natural stone retaining walls.',
      catComT: 'Commercial Spaces', catComD: 'Two-story terracotta-arched pavilions tailored for galleries, cafes, or studios.',
      ch3k: 'CHAPTER 03 · FEATURED LISTINGS',
      ch3Title: 'Curated Highlights This Month',
      ch3Lead: 'Select any property to inspect full photography, material specifications, floor plans, and payment schemes.',
      ch4k: 'CHAPTER 04 · OWNER STORIES (DEMO SAMPLE)',
      ch4Title: 'Voices from Residents & Partners',
      ch5k: 'CHAPTER 05 · FREQUENTLY ASKED QUESTIONS',
      ch5Title: 'Common Inquiries',
      ctaBandTitle: 'Ready to Walk the Estate in Person?',
      ctaBandText: 'Our advisory team is ready to host a private tour and floor-plan walkthrough at your convenience.',
      ctaBandBtn: 'Contact & Book Tour'
    },
    testimonials: [
      {
        quote: '“The living room proportions and morning light feel remarkably calm. Even at noon, air around the inner garden stays cool without running the AC constantly.”',
        name: 'Bramantyo Wijaya (Demo Sample)',
        role: 'Interior Architect · Cluster A Resident'
      },
      {
        quote: '“Every step—from reviewing the master site plan and material board to discussing staged installments—was presented clearly and transparently.”',
        name: 'Nadia Kusuma (Demo Sample)',
        role: 'Gallery Owner · Sagara Arcade Unit'
      },
      {
        quote: '“We chose a contoured ridge plot because the retaining walls and drainage were already complete, making design work with our architect effortless.”',
        name: 'Hendra & Ratna Pratama (Demo Sample)',
        role: 'Ridge Plot Owners · Ubud Ridge'
      }
    ],
    faqs: [
      {
        q: 'Are prices and unit availability on this website live?',
        a: 'This site is a portfolio demo for Sagara Properti. Prices, remaining counts, and handover schedules are illustrative. Confirm official live figures with the marketing team via WhatsApp.'
      },
      {
        q: 'Which purchase schemes are typically offered?',
        a: 'Three primary options are supported: Full Cash, Staged Developer Installments, and Bank Mortgage (KPR). Estimate monthly payments on the Purchase Schemes page.'
      },
      {
        q: 'Can visitors tour the site and inspect material samples?',
        a: 'Yes. Private estate tours and reviews of our material board (terracotta brick, travertine, basalt, and teak louvers) can be scheduled Monday to Sunday via the Location & Contact page.'
      },
      {
        q: 'How is property legality documented?',
        a: 'Each listing notes its certificate type (demo examples: SHM, SHMSRS, SHGB). Actual production deeds must always be verified directly through an authorized notary/PPAT prior to closing.'
      }
    ],
    profil: {
      kicker: 'PAGE 02 · DEVELOPER PROFILE',
      title: 'Building Enduring Spaces with Honest Materials',
      lead: 'Sagara Properti operates as a boutique developer uniting local site sensitivity, civil engineering discipline, and contemporary tropical architecture.',
      storyK: '01. BRAND JOURNEY',
      storyT: 'From Contoured Hills to Quiet Communities',
      storyP1: 'Rather than flattening hills into uniform grids, Sagara Properti builds with the land’s natural gradient. This protects rainwater flow, frames open valley views, and gives each residence a warm identity.',
      storyP2: 'Founding dates, leadership profiles, and portfolio figures on this page serve as structured demo content ready to be replaced with official company records.',
      visionT: 'Vision',
      visionD: 'To deliver low-density residential and commercial neighborhoods that respect tropical climates and hold lasting architectural value.',
      missionT: 'Mission',
      missionD: 'Combine weather-resilient materials, passively ventilated layouts, tidy underground infrastructure, and transparent buyer guidance.',
      valuesK: '02. FOUR GUIDING PRINCIPLES',
      v1t: 'Site-Responsive Design', v1d: 'Orientation accounts for sun paths, prevailing winds, and natural elevation.',
      v2t: 'Measured Craftsmanship', v2d: 'Close supervision from structural foundations to masonry joints and window seals.',
      v3t: 'Passive Sustainability', v3d: '60% open green space, infiltration wells, and low-maintenance mineral finishes.',
      v4t: 'Dedicated Guidance', v4d: 'Personal advisory from first discovery tour through final key handover.',
      credK: '03. CREDENTIALS & SERVICES (DEMO)',
      credT: 'Core Scope of Sagara Properti',
      c1t: 'Integrated Estate Development', c1d: 'Masterplanning, permeable stone roads, contour drainage, and native landscaping.',
      c2t: 'Curation & Sales Advisory', c2d: 'Tailored guidance across villas, boutique apartments, ridge plots, and retail spaces.',
      c3t: 'Legal & Financing Coordination', c3d: 'Document checklists for deeds, permits, and partner-bank mortgage applications.'
    },
    katalog: {
      kicker: 'PAGE 03 · PROPERTY CATALOG',
      title: 'Browse Homes, Land Plots & Commercial Units',
      lead: 'Filter by typology, location, or sort order to locate the space that fits your residential or business plans.',
      catAll: 'All',
      catRumah: 'Houses',
      catApt: 'Apartments',
      catTanah: 'Land Plots',
      catKom: 'Commercial',
      locAll: 'All Locations',
      locBandung: 'North Bandung',
      locJakarta: 'South Jakarta',
      locUbud: 'Ubud & Gianyar',
      sortDefault: 'Curated Order',
      sortLow: 'Lowest Price',
      sortHigh: 'Highest Price',
      sortArea: 'Largest Land Area'
    },
    detail: {
      kicker: 'PAGE 04 · PROPERTY DETAIL',
      title: 'Specifications & Unit Overview',
      lead: 'Switch units below or return to the Catalog to examine photography, dimensions, material specifications, and demo status.',
      switcherLabel: 'SELECT ANOTHER UNIT',
      tabSpecs: 'Technical Specifications',
      tabEnv: 'Surroundings & Access',
      tabPay: 'Purchase Summary',
      envText1: 'Situated in a low-density corridor ±8 minutes from the main toll gate, ±12 minutes to hospitals, and ±15 minutes to international schools.',
      envText2: 'Power and fiber-optic lines run underground, keeping landscape sightlines calm and unobstructed.',
      payText1: 'Options include Full Cash, 12–24 month Staged Installments, and Bank Mortgage starting at an illustrative 15–20% down payment.',
      payBtn: 'Open Mortgage Simulator',
      labelStructure: 'Primary Structure',
      labelFacade: 'Facade & Exterior',
      labelFloor: 'Flooring Finish',
      labelWindow: 'Frames & Glazing',
      labelPower: 'Electrical Capacity',
      labelWater: 'Water System'
    },
    proyek: {
      kicker: 'PAGE 05 · PROJECTS & MASTERPLAN',
      title: 'Masterplan & Development Roadmap',
      lead: 'Each estate functions as a connected ecosystem balancing private residences, lush shared grounds, and urban access.',
      planK: '01. 12.4-HECTARE ZONING',
      planT: 'Structured Clusters at Sagara Hills',
      planD: 'Four distinct zones gently separate quiet private homes from community life around the Clubhouse and Sagara Arcade.',
      progK: '02. PROGRESS & PHASES (DEMO SAMPLE)',
      progT: '2025 – 2027 Build Schedule',
      progD: 'The visual chart below demonstrates progress reporting. Replace figures and site photos with verified project updates.',
      p1t: 'Sagara Hills — North Bandung', p1d: 'Flagship 12.4-hectare masterplan uniting Villa Sagara, Townhouse Taraka, and the basalt Clubhouse.',
      p2t: 'The Louver House — South Jakarta', p2d: 'Five-story boutique residential block clad in terracotta fins near East Kemang.',
      p3t: 'Sagara Ridge — Ubud & Gianyar', p3d: 'Hillside build-ready land plots alongside a signature valley-edge collector villa.'
    },
    unit: {
      kicker: 'PAGE 06 · UNIT TYPES & FLOOR PLANS',
      title: 'Spatial Layouts & Dimension Comparison',
      lead: 'Examine zoning, daylight orientation, and open-space ratios across our three core architectural typologies.',
      tab1: 'Villa Sagara 240',
      tab2: 'Townhouse Taraka 148',
      tab3: 'Loft Karsa 92',
      compK: 'COMPARISON MATRIX',
      compT: 'Side-by-Side Unit Summary',
      thMetric: 'Specification',
      rLand: 'Land / Semi-Gross Area',
      rBuild: 'Building Area',
      rBed: 'Bedrooms',
      rBath: 'Bathrooms',
      rCeiling: 'Main Living Ceiling',
      rOutdoor: 'Outdoor Feature',
      rPrice: 'Starting Price (Demo)'
    },
    fasilitas: {
      kicker: 'PAGE 07 · FACILITIES & ENVIRONMENT',
      title: 'Calm, Functional Everyday Infrastructure',
      lead: 'More than half of the estate is preserved for green belts, stormwater infiltration, and shared resident spaces.',
      matK: '02. ESTATE MATERIAL STANDARD',
      matT: 'Climate-Tested Tropical Materials',
      matD: 'From arched colonnades to pool decks, honest textures minimize heat gain and remain slip-resistant during monsoon seasons.',
      f1t: 'Clubhouse & 25m Lap Pool', f1d: 'Dark basalt lap pool, honed travertine deck, timber lounge, and shaded pergola.',
      f2t: 'Green Belt & Running Trail', f2d: '1.4 km walking loop beneath mature olive and native tropical shade trees.',
      f3t: 'Single-Gate 24-Hour Security', f3d: 'Monitored key points and staffed entry pavilion for quiet resident access.',
      f4t: 'Underground Utilities', f4d: 'Buried electrical conduits, closed drainage channels, and fiber-optic lines.',
      f5t: 'Infiltration Wells & Rain Gardens', f5d: 'Contoured swales capture monsoon runoff to replenish local groundwater.',
      f6t: 'Sagara Arcade & Community Hub', f6d: 'Curated neighborhood pavilion housing coffee, reading corners, and essentials.'
    },
    skema: {
      kicker: 'PAGE 08 · PURCHASE SCHEMES',
      title: 'Pricing Transparency & Financing Simulator',
      lead: 'Explore cash, staged installment, and bank mortgage options, and test estimated monthly payments below.',
      tabCash: 'Full Cash',
      tabInst: 'Staged Installments',
      tabKpr: 'Bank Mortgage',
      simK: 'INTERACTIVE MORTGAGE ESTIMATOR (FRONTEND DEMO)',
      simT: 'Calculate Indicative Monthly Payment',
      lblPrice: 'Property Price (IDR)',
      lblDp: 'Down Payment Percentage (%)',
      lblTenor: 'Loan Term (Years)',
      lblRate: 'Estimated Annual Rate (%)',
      resTitle: 'ESTIMATED MONTHLY INSTALLMENT',
      resDp: 'Down Payment (DP)',
      resLoan: 'Loan Principal',
      resInterest: 'Estimated Total Interest',
      resTotal: 'Total Principal + Interest',
      resNote: 'Uses standard annuity amortization for indicative demo estimation only. Actual interest rates, taxes, notary fees, and loan approval follow partner bank terms.',
      costT: 'Typical Additional Closing Items (Checklist)',
      cost1: 'Booking Fee (credited toward purchase price per seller terms)',
      cost2: 'BPHTB (Land & Building Acquisition Duty)',
      cost3: 'Notary / PPAT, Title Transfer & Deed Verification Fees',
      cost4: 'Bank Provision, Administration & Mortgage Insurance (if financed)'
    },
    galeri: {
      kicker: 'PAGE 09 · GALLERY & VISUALIZATION',
      title: 'Archive of 14 Architectural Plates & Photos',
      lead: 'Click any tile to launch the fullscreen Lightbox viewer with arrow and keyboard navigation.',
      fAll: 'All (14)',
      fArs: 'Architecture',
      fInt: 'Interior & Material',
      fDen: 'Plans & Site Plan',
      fKaw: 'Estate & Maps'
    },
    lokasi: {
      kicker: 'PAGE 10 · LOCATION, ACCESS & CONSULTATION',
      title: 'Strategic Connectivity & Site Visits',
      lead: 'Positioned on a quiet North Bandung ridge with quick access to toll corridors, schools, and healthcare.',
      mapT: 'Demo Location Map (Google Maps)',
      openMap: 'Open in Google Maps',
      accK: '02. ILLUSTRATIVE TRAVEL TIMES',
      accT: 'Primary Access & Nearby Amenities',
      a1: 'South Toll Gate', a1d: '± 3.2 km · 8 min drive',
      a2: 'Referral Hospital & Clinic', a2d: '± 5.4 km · 12 min drive',
      a3: 'Transit / LRT Station', a3d: '± 6.8 km · 14 min drive',
      a4: 'International Schools & Campus', a4d: '± 7.1 km · 15 min drive',
      a5: 'Business & Dining District', a5d: '± 11.0 km · 25 min drive',
      a6: 'Main Airport Access', a6d: '± 26.0 km · 35 min drive',
      formK: '03. CONSULTATION FORM (FRONTEND DEMO)',
      formT: 'Request a Private Site Visit',
      formDesc: 'This form validates inputs on the client side and shows an instant confirmation summary without storing data on a server. Use the WhatsApp button afterward to send your inquiry.',
      lblName: 'Full Name',
      phName: 'e.g., Aditya Rahman',
      lblPhone: 'WhatsApp / Phone Number',
      phPhone: 'e.g., 081234567890',
      lblEmail: 'Email Address',
      phEmail: 'e.g., name@email.com',
      lblUnit: 'Preferred Category / Unit',
      lblDate: 'Preferred Visit Day',
      lblMsg: 'Notes or Questions',
      phMsg: 'Share your preferred schedule or units you would like to review...',
      submitBtn: 'Generate Visit Summary (Demo)',
      errName: 'Please enter your full name (at least 3 characters).',
      errPhone: 'Please provide a valid phone/WhatsApp number (at least 9 digits).',
      errEmail: 'Please enter a valid email address.',
      errMsg: 'Please enter a short note or question.',
      okTitle: 'Request Summary Prepared (Frontend Demo Mode)',
      okDesc: 'The summary below is shown only in your browser and was not sent to a database or server. Click WhatsApp below to forward it to the demo team.',
      okWaBtn: 'Send Summary via WhatsApp'
    }
  }
};
