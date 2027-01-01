(function () {
  'use strict';

  var CONFIG = {
    whatsappNumber: '6281234567890',
    displayPhone: '+62 812-3456-7890',
    email: 'halo@cakrawalatrip.contoh',
    address: {
      id: 'Jl. Pantai Pede No. 18, Labuan Bajo, Nusa Tenggara Timur (Alamat Contoh)',
      en: '18 Pantai Pede St., Labuan Bajo, East Nusa Tenggara, Indonesia (Sample Address)'
    }
  };

  var I18N = {
    skipToContent: { id: 'Loncat ke konten utama', en: 'Skip to main content' },
    navHome: { id: 'Beranda', en: 'Home' },
    navAbout: { id: 'Tentang', en: 'About' },
    navDest: { id: 'Destinasi', en: 'Destinations' },
    navPack: { id: 'Paket', en: 'Packages' },
    navExp: { id: 'Aktivitas', en: 'Experiences' },
    navGal: { id: 'Galeri', en: 'Gallery' },
    navFaq: { id: 'FAQ', en: 'FAQ' },
    navContact: { id: 'Kontak', en: 'Contact' },
    displayLang: { id: 'Bahasa Tampilan', en: 'Display Language' },
    heroEyebrow: { id: 'Kurasi Perjalanan Nusantara · Sejak 2019 (Contoh)', en: 'Indonesian Archipelago Journeys · Est. 2019 (Sample)' },
    heroTitle: { id: 'Menyusuri cakrawala dengan ritme yang tenang.', en: 'Archipelago voyages designed at an unhurried pace.' },
    heroDesc: {
      id: 'Cakrawala Trip merancang perjalanan laut, pegunungan, dan budaya di Labuan Bajo, Raja Ampat, Bromo, serta Ubud—rute jernih, kapasitas terbatas, dan koordinasi langsung bersama pemandu lokal.',
      en: 'Cakrawala Trip crafts ocean, volcanic, and cultural journeys across Labuan Bajo, Raja Ampat, Bromo, and Ubud—capped groups, honest schedules, and local expedition leads.'
    },
    heroPrimaryBtn: { id: 'Konsultasi Rute via WhatsApp ↗', en: 'Plan Route on WhatsApp ↗' },
    heroSecondaryBtn: { id: 'Lihat Paket Pilihan ↓', en: 'Explore Packages ↓' },
    heroCoord: { id: '08°39′S 119°35′E · Musim Ideal Apr–Okt', en: '08°39′S 119°35′E · Peak Apr–Oct' },
    stat1: { id: 'Rute Terkurasi (Contoh)', en: 'Curated Routes (Sample)' },
    stat2: { id: 'Ulasan Wisatawan (Contoh)', en: 'Guest Rating (Sample)' },
    stat3: { id: 'Maks. Peserta Open Trip', en: 'Max Open Trip Group' },
    stat4: { id: 'Dukungan Lapangan Aktif', en: 'Active Trip Support' },
    statsNote: { id: 'Angka pada ringkasan di bawah merupakan data contoh untuk demo.', en: 'Metrics shown below are illustrative sample figures for this demo.' },
    aboutCredit: { id: 'Ubud Highlands, Bali · Kurasi rute darat & budaya', en: 'Ubud Highlands, Bali · Curated overland & cultural routes' },
    aboutKicker: { id: 'Tentang Operator', en: 'About the Operator' },
    aboutTitle: { id: 'Perjalanan yang dipikirkan matang, dari fajar pertama hingga kepulangan.', en: 'Thoughtful travel crafted from first light to return.' },
    aboutP1: {
      id: 'Berawal dari ketertarikan pada rute laut dan pegunungan Indonesia Timur, Cakrawala Trip hadir membantu wisatawan menikmati lanskap ikonik tanpa kepadatan rombongan besar. Setiap jadwal kami disusun realistis agar Anda punya ruang menikmati tempat yang disinggahi.',
      en: 'Born from a love of Eastern Indonesia’s coastal and volcanic corridors, Cakrawala Trip helps travelers experience iconic landscapes away from crowded mass itineraries.'
    },
    visionTitle: { id: 'Visi', en: 'Vision' },
    visionText: {
      id: 'Menjadi mitra perjalanan pilihan untuk menjelajahi Indonesia secara bertanggung jawab, tenang, dan berkesan.',
      en: 'To be a trusted travel companion for experiencing Indonesia responsibly, calmly, and memorably.'
    },
    missionTitle: { id: 'Misi', en: 'Mission' },
    destKicker: { id: 'Destinasi Wisata', en: 'Destinations' },
    destTitle: { id: 'Pilih lanskap yang ingin Anda jelajahi.', en: 'Choose the landscape calling you next.' },
    packKicker: { id: 'Paket & Itinerary', en: 'Packages & Itinerary' },
    packTitle: { id: 'Pilihan perjalanan jelas, harga indikatif transparan.', en: 'Clear travel packages with transparent sample rates.' },
    packDisclaimer: { id: 'Seluruh harga di bawah merupakan tarif contoh (indikatif) dan dapat berubah sesuai tanggal serta jumlah peserta.', en: 'All rates shown below are illustrative sample figures and vary by season and group size.' },
    privateKicker: { id: 'Perjalanan Privat & Grup', en: 'Private & Group Charters' },
    privateTitle: { id: 'Jadwal fleksibel untuk keluarga, bulan madu, hingga retret kantor (2–60 peserta).', en: 'Flexible pacing for families, honeymoons, and corporate retreats (2–60 guests).' },
    privateDesc: {
      id: 'Atur tanggal keberangkatan sendiri, pilih kelas kapal phinisi atau vila, serta sesuaikan menu makanan maupun aktivitas ramah anak.',
      en: 'Choose your own dates, select phinisi cabins or villas, and tailor dietary options or family-friendly pacing.'
    },
    privateBtn: { id: 'Minta Penawaran Privat ↗', en: 'Request Private Quote ↗' },
    processKicker: { id: 'Proses Kerja', en: 'How It Works' },
    processTitle: { id: 'Empat langkah sederhana menuju keberangkatan.', en: 'Four calm steps toward departure.' },
    expKicker: { id: 'Aktivitas & Akomodasi', en: 'Experiences & Stays' },
    expTitle: { id: 'Ritme perjalanan, armada terawat, dan panduan lengkap.', en: 'Purposeful activities, vetted vessels, and essential preparation.' },
    transportLabel: { id: 'Transportasi & Akomodasi', en: 'Transport & Accommodations' },
    guideLabel: { id: 'Panduan Perjalanan', en: 'Travel Guide' },
    videoLabel: { id: 'Cuplikan Video (Maks. 2 Embed Ringan)', en: 'Video Glimpses (Max 2 Lazy Embeds)' },
    galKicker: { id: 'Galeri Perjalanan', en: 'Travel Gallery' },
    galTitle: { id: 'Dokumentasi visual dari laut, kaldera, dan pesisir.', en: 'Visual notes from ocean corridors, calderas, and quiet coasts.' },
    testiKicker: { id: 'Testimoni Wisatawan', en: 'Guest Reflections' },
    testiNote: { id: 'Seluruh ulasan dan nama di bawah adalah contoh konten untuk demo.', en: 'All reviews and guest names below are illustrative demo examples.' },
    faqKicker: { id: 'FAQ & Kebijakan', en: 'FAQ & Policy' },
    faqTitle: { id: 'Pertanyaan yang paling sering diajukan.', en: 'Frequently asked questions.' },
    ctaBandTitle: { id: 'Siap menyusun rute perjalanan Anda berikutnya?', en: 'Ready to shape your next Indonesian journey?' },
    ctaBandDesc: {
      id: 'Ceritakan destinasi impian dan kisaran tanggal Anda. Tim kami membalas langsung dengan saran rute serta estimasi biaya yang realistis.',
      en: 'Share your dream destination and rough dates. Our team replies directly with tailored routing and realistic pricing.'
    },
    ctaBandBtn: { id: 'Mulai Konsultasi WhatsApp ↗', en: 'Start WhatsApp Consultation ↗' },
    pickupTitle: { id: 'Area & Titik Penjemputan', en: 'Service Areas & Pickup Points' },
    contactKicker: { id: 'Kontak & Konsultasi', en: 'Contact & Inquiry' },
    contactTitle: { id: 'Hubungi tim Cakrawala Trip.', en: 'Reach the Cakrawala Trip team.' },
    lblName: { id: 'Nama Lengkap *', en: 'Full Name *' },
    lblPhone: { id: 'Nomor WhatsApp *', en: 'WhatsApp Number *' },
    lblEmail: { id: 'Email (Opsional)', en: 'Email (Optional)' },
    lblPkg: { id: 'Pilihan Paket', en: 'Preferred Package' },
    lblDate: { id: 'Perkiraan Tanggal', en: 'Target Date' },
    lblGuests: { id: 'Jumlah Peserta *', en: 'Number of Guests *' },
    lblNotes: { id: 'Catatan / Permintaan Khusus', en: 'Notes / Special Requests' },
    lblSubmit: { id: 'Kirim Konsultasi via WhatsApp ↗', en: 'Send Inquiry via WhatsApp ↗' },
    formHint: { id: 'Validasi otomatis di browser · diteruskan ke WhatsApp.', en: 'Validated in browser · sent via WhatsApp.' },
    footerTagline: {
      id: 'Perjalanan laut, gunung, dan budaya Nusantara yang dirancang dengan ritme tenang serta koordinasi transparan.',
      en: 'Ocean, mountain, and cultural journeys across Indonesia designed with unhurried pacing and transparent coordination.'
    },
    footerNavTitle: { id: 'Navigasi', en: 'Navigation' },
    footerExploreTitle: { id: 'Jelajahi', en: 'Explore' },
    footerContactTitle: { id: 'Kontak Contoh', en: 'Sample Contact' },
    footerRights: {
      id: '© 2026 Cakrawala Trip. Seluruh harga, testimoni, legalitas, dan alamat merupakan contoh demo.',
      en: '© 2026 Cakrawala Trip. All rates, reviews, legal details, and addresses are sample demo content.'
    },
    backToTop: { id: 'Kembali ke atas ↑', en: 'Back to top ↑' }
  };

  var MISSIONS = {
    id: [
      'Menyajikan informasi paket dan biaya secara terbuka tanpa biaya tersembunyi.',
      'Bekerja bersama kapten, pemandu, dan pengrajin lokal yang berpengalaman.',
      'Membatasi jumlah peserta di setiap perjalanan demi kenyamanan dan kelestarian.'
    ],
    en: [
      'Present transparent schedules and inclusions with zero hidden surcharges.',
      'Collaborate closely with seasoned local captains, guides, and artisans.',
      'Cap group sizes on every departure for guest comfort and ecological care.'
    ]
  };

  var ADVANTAGES = [
    { num: '01.', title: { id: 'Kapasitas Terbatas', en: 'Intimate Group Caps' }, desc: { id: 'Open trip dibatasi maksimal 14 orang agar akses kapal dan titik pandang tetap nyaman.', en: 'Shared sailings cap at 14 guests so decks and viewpoints stay comfortable.' } },
    { num: '02.', title: { id: 'Transparansi Fasilitas', en: 'Clear Inclusions' }, desc: { id: 'Rincian termasuk dan tidak termasuk disampaikan tertulis sejak penawaran pertama.', en: 'Inclusions and exclusions are spelled out clearly from the first quote.' } },
    { num: '03.', title: { id: 'Pemandu Lokal', en: 'Seasoned Local Leads' }, desc: { id: 'Tim lapangan memahami arus laut, musim terbaik, serta etika desa wisata setempat.', en: 'Field guides know local currents, seasonal windows, and village etiquette.' } },
    { num: '04.', title: { id: 'Komunikasi Satu Pintu', en: 'Direct Concierge' }, desc: { id: 'Konsultasi hingga pendampingan hari keberangkatan terhubung langsung lewat WhatsApp.', en: 'From initial inquiry to departure day, reach one dedicated team on WhatsApp.' } }
  ];

  var DESTINATIONS = [
    { id: 'komodo', cat: 'marine', name: { id: 'Labuan Bajo & Taman Nasional Komodo', en: 'Labuan Bajo & Komodo National Park' }, region: { id: 'Nusa Tenggara Timur', en: 'East Nusa Tenggara' }, season: { id: 'April – Oktober', en: 'April – October' }, dur: { id: '3 – 4 Hari', en: '3 – 4 Days' }, img: 'assets/images/hero-komodo-voyage.webp', summary: { id: 'Perjalanan layar phinisi melewati punggungan Pulau Padar, satwa purba, dan terumbu karang tenang.', en: 'A phinisi voyage crossing Padar Island ridges, Komodo habitats, and tranquil reefs.' }, access: { id: 'Terbang ke Bandara Komodo (LBJ) lalu 15 menit ke dermaga.', en: 'Fly to Komodo Airport (LBJ), 15 minutes to harbor.' }, acts: { id: ['Trekking fajar Pulau Padar', 'Pengamatan Komodo bersama ranger', 'Snorkeling Pink Beach'], en: ['Padar sunrise hike', 'Guided ranger walk', 'Pink Beach snorkeling'] }, tip: { id: 'Gunakan sepatu trekking anti-slip dan tabir surya ramah terumbu.', en: 'Wear grippy shoes and reef-safe sunscreen.' } },
    { id: 'raja-ampat', cat: 'marine', name: { id: 'Kepulauan Wayag & Raja Ampat', en: 'Wayag Islands & Raja Ampat' }, region: { id: 'Papua Barat Daya', en: 'Southwest Papua' }, season: { id: 'Oktober – April', en: 'October – April' }, dur: { id: '4 – 5 Hari', en: '4 – 5 Days' }, img: 'assets/images/dest-raja-ampat.webp', summary: { id: 'Labirin pulau karst di perairan sebening kaca dengan biodiversitas laut tertinggi.', en: 'Limestone karst islets emerging from calm waters with rich marine biodiversity.' }, access: { id: 'Terbang ke Sorong (SOQ) dilanjutkan kapal cepat ke Waisai.', en: 'Fly to Sorong (SOQ) followed by a fast ferry to Waisai.' }, acts: { id: ['Titik pandang Piaynemo', 'Snorkeling laguna Wayag', 'Desa wisata Arborek'], en: ['Piaynemo viewpoint', 'Wayag lagoon snorkel', 'Arborek village visit'] }, tip: { id: 'Bawa uang tunai secukupnya karena akses ATM di pulau terbatas.', en: 'Carry modest cash as island ATMs are limited.' } },
    { id: 'bromo', cat: 'mountain', name: { id: 'Kaldera Bromo & Lautan Pasir', en: 'Mount Bromo Caldera & Sand Sea' }, region: { id: 'Jawa Timur', en: 'East Java' }, season: { id: 'Mei – September', en: 'May – September' }, dur: { id: '2 Hari 1 Malam', en: '2 Days 1 Night' }, img: 'assets/images/dest-bromo-sunrise.webp', summary: { id: 'Lanskap vulkanik berkabut perak dini hari dengan jeep 4WD melintasi lautan pasir.', en: 'Dramatic volcanic ridges draped in silver dawn mist crossed by 4WD jeep.' }, access: { id: 'Penjemputan darat dari Malang atau Surabaya menuju Cemoro Lawang.', en: 'Overland pickup from Malang or Surabaya to Cemoro Lawang.' }, acts: { id: ['Blue hour Penanjakan', 'Eksplorasi kawah aktif', 'Kopi pagi tepi kaldera'], en: ['Penanjakan blue hour', 'Active crater walk', 'Morning rim coffee'] }, tip: { id: 'Siapkan jaket windproof berlapis dan sarung tangan.', en: 'Pack layered windproof outerwear and gloves.' } },
    { id: 'coral', cat: 'marine', name: { id: 'Taman Karang & Laut Dalam', en: 'Coral Garden & Outer Reef' }, region: { id: 'Nusantara Timur', en: 'Eastern Archipelago' }, season: { id: 'Maret – Oktober', en: 'March – October' }, dur: { id: '3 Hari 2 Malam', en: '3 Days 2 Nights' }, img: 'assets/images/exp-snorkeling-reef.webp', summary: { id: 'Eksplorasi bawah air tenang bersama pemandu snorkeling berpengalaman.', en: 'Calm guided reef excursions in crystal-clear eastern Indonesian waters.' }, access: { id: 'Berangkat dari dermaga pagi menggunakan speedboat terbatas.', en: 'Morning speedboat departure from the designated pier.' }, acts: { id: ['Drift snorkeling terumbu', 'Briefing konservasi laut', 'Dokumentasi opsional'], en: ['Coral drift snorkel', 'Conservation briefing', 'Optional photos'] }, tip: { id: 'Jangan menyentuh karang dan gunakan pelampung bila diperlukan.', en: 'Avoid touching coral and wear a vest if needed.' } },
    { id: 'ubud', cat: 'culture', name: { id: 'Terasering & Lembah Ubud', en: 'Ubud Terraces & Highlands' }, region: { id: 'Bali', en: 'Bali' }, season: { id: 'April – Oktober', en: 'April – October' }, dur: { id: '2 – 3 Hari', en: '2 – 3 Days' }, img: 'assets/images/culture-ubud-terrace.webp', summary: { id: 'Retret tenang di perbukitan Bali Tengah memadukan sawah, kerajinan, dan kuliner lokal.', en: 'Quiet upland retreat blending morning terraces, artisan crafts, and local dining.' }, access: { id: 'Mobil pribadi ber-AC ±1,5 jam dari Bandara Ngurah Rai (DPS).', en: 'Approx. 1.5-hour private transfer from DPS airport.' }, acts: { id: ['Jalan pagi di terasering', 'Studio seni & tenun', 'Kopi & kuliner Bali'], en: ['Dawn terrace walk', 'Artisan studio visit', 'Coffee tasting'] }, tip: { id: 'Kenakan busana sopan saat mengunjungi pura atau desa adat.', en: 'Wear modest attire inside temple grounds.' } },
    { id: 'villa', cat: 'culture', name: { id: 'Retret Pesisir & Vila Arsitektural', en: 'Coastal Villa & Slow Retreat' }, region: { id: 'Bali & Flores', en: 'Bali & Flores' }, season: { id: 'Sepanjang Tahun', en: 'Year-Round' }, dur: { id: '3 Hari 2 Malam', en: '3 Days 2 Nights' }, img: 'assets/images/stay-boutique-villa.webp', summary: { id: 'Menginap santai di vila tropis tenang menghadap laut terbuka.', en: 'Slow-paced stays in curated coastal villas overlooking open water.' }, access: { id: 'Antar-jemput privat langsung dari bandara atau dermaga.', en: 'Private door-to-door transfer from airport or harbor.' }, acts: { id: ['Vila tepi tebing', 'Makan malam laut segar', 'Tur pesisir fleksibel'], en: ['Cliffside stay', 'Coastal dinner', 'Flexible excursions'] }, tip: { id: 'Cocok untuk bulan madu maupun keluarga kecil.', en: 'Ideal for honeymoons and small families.' } }
  ];

  var PACKAGES = [
    { id: 'komodo-open', type: 'open', title: { id: 'Pelayaran Komodo Phinisi', en: 'Komodo Phinisi Voyage' }, sub: { id: 'Open Trip · 3 Hari 2 Malam', en: 'Open Trip · 3 Days 2 Nights' }, price: { id: 'Rp3.450.000', en: 'IDR 3,450,000' }, unit: { id: '/ orang (contoh)', en: '/ guest (sample)' }, cap: { id: 'Maks. 14 peserta', en: 'Max 14 guests' }, inc: { id: ['Kabin AC kapal phinisi', 'Makan 7x di atas kapal', 'Alat snorkeling', 'Pemandu lokal'], en: ['AC phinisi cabin', '7 onboard meals', 'Snorkeling gear', 'Local guide'] }, exc: { id: ['Tiket pesawat ke LBJ', 'Tiket masuk TN Komodo', 'Pengeluaran pribadi'], en: ['Flights to LBJ', 'Park entry fees', 'Personal expenses'] }, itin: [{ day: { id: 'Hari 01', en: 'Day 01' }, title: { id: 'Labuan Bajo — Kelor — Rinca', en: 'Labuan Bajo — Kelor — Rinca' }, desc: { id: 'Penjemputan, briefing kapal, pendakian singkat Kelor, dan pengamatan satwa.', en: 'Pickup, safety briefing, Kelor hike, and wildlife walk.' }, stay: { id: 'Kabin Phinisi', en: 'Phinisi Cabin' } }, { day: { id: 'Hari 02', en: 'Day 02' }, title: { id: 'Padar — Pink Beach — Manta Point', en: 'Padar — Pink Beach — Manta Point' }, desc: { id: 'Trekking fajar Padar, snorkeling air jernih, dan senja di teluk tenang.', en: 'Padar dawn hike, snorkeling, and sunset anchorage.' }, stay: { id: 'Kabin Phinisi', en: 'Phinisi Cabin' } }, { day: { id: 'Hari 03', en: 'Day 03' }, title: { id: 'Kanawa — Labuan Bajo', en: 'Kanawa — Labuan Bajo' }, desc: { id: 'Berenang santai pagi hari di Kanawa dan kembali ke dermaga.', en: 'Morning reef swim at Kanawa and harbor return.' }, stay: { id: 'Pengantaran Bandara', en: 'Airport Drop-off' } }] },
    { id: 'bromo-private', type: 'private', title: { id: 'Kaldera Bromo Private', en: 'Bromo Caldera Private' }, sub: { id: 'Private Trip · 2 Hari 1 Malam', en: 'Private Trip · 2 Days 1 Night' }, price: { id: 'Rp2.150.000', en: 'IDR 2,150,000' }, unit: { id: '/ orang (min. 4, contoh)', en: '/ guest (min. 4, sample)' }, cap: { id: '2 – 6 peserta', en: '2 – 6 guests' }, inc: { id: ['SUV privat & jeep 4WD', 'Penginapan 1 malam', 'Sarapan & kopi pagi', 'Jadwal fleksibel'], en: ['Private SUV & 4WD jeep', '1-night mountain lodge', 'Breakfast & coffee', 'Flexible pace'] }, exc: { id: ['Tiket menuju Malang/SBY', 'Makan siang/malam', 'Drone opsional'], en: ['Intercity tickets', 'Personal meals', 'Optional drone'] }, itin: [{ day: { id: 'Hari 01', en: 'Day 01' }, title: { id: 'Malang / Surabaya — Tengger', en: 'Malang / Surabaya — Tengger' }, desc: { id: 'Penjemputan siang hari menuju lodge lereng Bromo dan istirahat.', en: 'Midday transfer to Bromo lodge and rest.' }, stay: { id: 'Lodge Pegunungan', en: 'Mountain Lodge' } }, { day: { id: 'Hari 02', en: 'Day 02' }, title: { id: 'Penanjakan — Kawah — Kembali', en: 'Penanjakan — Crater — Return' }, desc: { id: 'Keberangkatan 03.00 WIB naik jeep 4WD, lautan pasir, lalu kembali.', en: '03:00 4WD departure, sand sea walk, and return.' }, stay: { id: 'Pengantaran Kota', en: 'City Drop-off' } }] },
    { id: 'raja-ampat-private', type: 'private', title: { id: 'Eksplorasi Raja Ampat Wayag', en: 'Raja Ampat Wayag Expedition' }, sub: { id: 'Private · 4 Hari 3 Malam', en: 'Private · 4 Days 3 Nights' }, price: { id: 'Rp6.850.000', en: 'IDR 6,850,000' }, unit: { id: '/ orang (contoh)', en: '/ guest (sample)' }, cap: { id: '4 – 10 peserta', en: '4 – 10 guests' }, inc: { id: ['Vila pesisir 3 malam', 'Speedboat pribadi', 'Pemandu snorkeling', 'Makan sesuai jadwal'], en: ['3 nights coastal villa', 'Private speedboat', 'Snorkel guide', 'Scheduled meals'] }, exc: { id: ['Tiket pesawat ke Sorong', 'PIN Raja Ampat', 'Sewa alat scuba'], en: ['Flights to Sorong', 'Park permit (PIN)', 'Scuba gear'] }, itin: [{ day: { id: 'Hari 01', en: 'Day 01' }, title: { id: 'Sorong — Waisai', en: 'Sorong — Waisai' }, desc: { id: 'Penjemputan bandara, kapal cepat ke Waisai, check-in vila.', en: 'Airport meet, Waisai ferry, villa check-in.' }, stay: { id: 'Vila Pesisir', en: 'Coastal Villa' } }, { day: { id: 'Hari 02', en: 'Day 02' }, title: { id: 'Piaynemo & Arborek', en: 'Piaynemo & Arborek' }, desc: { id: 'Titik pandang karst dan snorkeling desa wisata.', en: 'Karst viewpoint and village snorkeling.' }, stay: { id: 'Vila Pesisir', en: 'Coastal Villa' } }, { day: { id: 'Hari 03', en: 'Day 03' }, title: { id: 'Wayag Utara', en: 'Northern Wayag' }, desc: { id: 'Eksplorasi laguna Wayag dan tebing pandang.', en: 'Wayag lagoons and viewpoint.' }, stay: { id: 'Vila Pesisir', en: 'Coastal Villa' } }, { day: { id: 'Hari 04', en: 'Day 04' }, title: { id: 'Kepulangan', en: 'Return' }, desc: { id: 'Kembali ke Sorong dan pengantaran bandara.', en: 'Fast boat back to Sorong airport.' }, stay: { id: 'Bandara SOQ', en: 'SOQ Airport' } }] },
    { id: 'corporate-retreat', type: 'group', title: { id: 'Grup Korporasi & Retret Tim', en: 'Corporate Retreat & Group Charter' }, sub: { id: 'Kustom · 3 – 5 Hari', en: 'Custom · 3 – 5 Days' }, price: { id: 'Mulai Rp2.900.000', en: 'From IDR 2,900,000' }, unit: { id: '/ orang (min. 15, contoh)', en: '/ guest (min. 15, sample)' }, cap: { id: '15 – 60 peserta', en: '15 – 60 guests' }, inc: { id: ['Charter armada khusus', 'Agenda team building', 'Penyesuaian konsumsi', 'Tour leader khusus'], en: ['Full fleet charter', 'Team sessions', 'Custom dining', 'Tour leader'] }, exc: { id: ['Tiket antar-kota asal', 'Pembicara eksternal', 'Aktivitas tambahan'], en: ['Origin tickets', 'External speakers', 'Extras'] }, itin: [{ day: { id: 'Tahap 01', en: 'Phase 01' }, title: { id: 'Briefing & Konsep', en: 'Briefing & Concept' }, desc: { id: 'Penyelarasan tujuan, tanggal, dan anggaran grup.', en: 'Align goals, dates, and group budget.' }, stay: { id: 'Vila / Hotel Grup', en: 'Group Stay' } }, { day: { id: 'Tahap 02', en: 'Phase 02' }, title: { id: 'Pelaksanaan Terpandu', en: 'Guided Execution' }, desc: { id: 'Seluruh logistik dikoordinasikan tim lapangan.', en: 'All logistics managed by field crew.' }, stay: { id: 'Rute Kustom', en: 'Custom Route' } }] }
  ];

  var PROCESS = [
    { num: '01', title: { id: 'Konsultasi Rute', en: 'Route Consultation' }, desc: { id: 'Sampaikan destinasi pilihan, jumlah peserta, dan tanggal melalui WhatsApp.', en: 'Share destination, group size, and dates via WhatsApp.' } },
    { num: '02', title: { id: 'Rancangan Itinerary', en: 'Tailored Itinerary' }, desc: { id: 'Kami kirimkan rundown harian dan estimasi biaya transparan.', en: 'Receive a day-by-day rundown with clear costing.' } },
    { num: '03', title: { id: 'Konfirmasi & Persiapan', en: 'Confirmation & Prep' }, desc: { id: 'Kunci jadwal armada & vila disertai panduan perlengkapan.', en: 'Lock vessel and villa dates with packing guidance.' } },
    { num: '04', title: { id: 'Perjalanan Terpandu', en: 'Guided Departure' }, desc: { id: 'Didampingi kru dan pemandu lokal hingga kepulangan.', en: 'Traveled smoothly with dedicated local guides.' } }
  ];

  var ACTIVITIES = [
    { t: { id: '01. Snorkeling & Eksplorasi Karang', en: '01. Snorkeling & Reef Discovery' }, dur: { id: '2 – 3 Jam', en: '2 – 3 Hours' }, d: { id: 'Sesi berenang terpandu di titik tenang dengan briefing keselamatan.', en: 'Guided swims across calm reefs with full safety briefings.' } },
    { t: { id: '02. Trekking Punggungan & Fajar', en: '02. Ridge & Sunrise Trekking' }, dur: { id: '1,5 – 2,5 Jam', en: '1.5 – 2.5 Hours' }, d: { id: 'Pendakian ringan di Pulau Padar maupun lereng kaldera Bromo.', en: 'Paced ridge climbs timed for first-light conditions.' } },
    { t: { id: '03. Budaya & Desa Wisata', en: '03. Culture & Living Villages' }, dur: { id: 'Setengah Hari', en: 'Half Day' }, d: { id: 'Kunjungan beretika ke pengrajin tenun dan desa adat setempat.', en: 'Respectful visits to weaving collectives and villages.' } },
    { t: { id: '04. Kuliner Pesisir & Kopi Lokal', en: '04. Coastal Dining & Coffee' }, dur: { id: 'Dalam Jadwal', en: 'Built In' }, d: { id: 'Hasil laut segar di dek kapal dan sangrai kopi dataran tinggi.', en: 'Fresh deck seafood paired with highland coffee.' } }
  ];

  var TRANSPORT = [
    { id: 'sea', label: { id: 'Laut & Phinisi', en: 'Sea & Phinisi' }, title: { id: 'Kapal Phinisi & Speedboat Resmi', en: 'Timber Phinisi & Licensed Boats' }, desc: { id: 'Armada melewati pemeriksaan rutin lengkap dengan pelampung dan radio laut.', en: 'Routinely inspected vessels equipped with life vests and marine radios.' }, specs: { id: ['Kabin AC & kamar mandi dalam', 'Dek berjemur & ruang makan', 'Kapasitas terbatas 8–16 tamu', 'Tender boat penghubung'], en: ['AC en-suite cabins', 'Sun deck & lounge', 'Capped 8–16 guests', 'Dedicated tender boat'] } },
    { id: 'land', label: { id: 'Darat & SUV', en: 'Land & 4WD' }, title: { id: 'SUV Ber-AC & Jeep 4WD Kaldera', en: 'AC SUVs & 4WD Caldera Jeeps' }, desc: { id: 'Pengemudi lokal berpengalaman untuk jalur Bali, Malang, dan Surabaya.', en: 'Local drivers skilled on Bali and East Java mountain roads.' }, specs: { id: ['Kendaraan bersih ber-AC', 'Jeep 4WD resmi Bromo', 'Opsi Hiace untuk grup', 'Antar-jemput tepat waktu'], en: ['Clean AC fleet', 'Licensed Bromo 4WD', 'Minibus for groups', 'Punctual transfers'] } },
    { id: 'stay', label: { id: 'Vila & Resort', en: 'Villas & Stays' }, title: { id: 'Akomodasi Butik Tenang', en: 'Curated Boutique Stays' }, desc: { id: 'Properti skala kecil berarsitektur tropis dekat laut atau perbukitan.', en: 'Intimate tropical properties set near quiet coasts or hills.' }, specs: { id: ['Hotel bintang 3–4 hingga vila', 'Sarapan lokal & vegetarian', 'Jauh dari kebisingan kota', 'Opsi upgrade kamar'], en: ['3–4 star to private villas', 'Local & veg breakfast', 'Calm locations', 'Room upgrade options'] } }
  ];

  var GUIDE = [
    { title: { id: 'Perlengkapan Utama', en: 'Essential Packing' }, items: { id: ['Sepatu trekking anti-slip', 'Jaket windproof & pakaian ringan', 'Tabir surya ramah terumbu'], en: ['Grippy trekking shoes', 'Windproof shell & light layers', 'Reef-safe sunscreen'] } },
    { title: { id: 'Cuaca & Musim Ideal', en: 'Weather & Timing' }, items: { id: ['Komodo & Bromo: Apr–Okt', 'Raja Ampat: Okt–Apr', 'Rute menyesuaikan prakiraan angin'], en: ['Komodo & Bromo: Apr–Oct', 'Raja Ampat: Oct–Apr', 'Routes flex with marine weather'] } },
    { title: { id: 'Etika & Keselamatan', en: 'Etiquette & Safety' }, items: { id: ['Minim sampah plastik sekali pakai', 'Jaga jarak dengan satwa liar', 'Patuhi arahan pemandu laut'], en: ['Avoid single-use plastic', 'Respect wildlife distance', 'Follow marine guide advice'] } }
  ];

  var VIDEOS = [
    { id: 'v1', yt: 'ScMzIvxBSi4', dur: '02:18', thumb: 'assets/images/hero-komodo-voyage.webp', title: { id: 'Cuplikan Pelayaran Fajar Labuan Bajo (Demo)', en: 'Labuan Bajo Dawn Voyage Reel (Demo)' }, cap: { id: 'Klik untuk memutar video eksternal YouTube secara ringan', en: 'Click to lazily load external YouTube embed' } },
    { id: 'v2', yt: 'LXb3EKWsInQ', dur: '01:54', thumb: 'assets/images/dest-raja-ampat.webp', title: { id: 'Eksplorasi Karst & Laut Raja Ampat (Demo)', en: 'Raja Ampat Karst & Reef Glimpse (Demo)' }, cap: { id: 'Embed baru dimuat saat tombol putar diklik', en: 'Embed loads only when you click play' } }
  ];

  var GALLERY = [
    { cat: 'marine', img: 'assets/images/hero-komodo-voyage.webp', title: { id: 'Fajar Pulau Padar & Phinisi', en: 'Padar Island Dawn & Phinisi' }, loc: { id: 'Labuan Bajo, NTT', en: 'Labuan Bajo, NTT' } },
    { cat: 'marine', img: 'assets/images/dest-raja-ampat.webp', title: { id: 'Gugusan Karst Wayag', en: 'Wayag Limestone Karsts' }, loc: { id: 'Raja Ampat', en: 'Raja Ampat' } },
    { cat: 'mountain', img: 'assets/images/dest-bromo-sunrise.webp', title: { id: 'Kabut Perak Kaldera Bromo', en: 'Silver Mist over Bromo' }, loc: { id: 'Jawa Timur', en: 'East Java' } },
    { cat: 'marine', img: 'assets/images/exp-snorkeling-reef.webp', title: { id: 'Taman Karang Pagi Hari', en: 'Morning Coral Garden' }, loc: { id: 'Kepulauan Timur', en: 'Eastern Archipelago' } },
    { cat: 'stay', img: 'assets/images/stay-boutique-villa.webp', title: { id: 'Vila Pesisir & Kolam Senja', en: 'Cliffside Villa at Dusk' }, loc: { id: 'Bali & Flores', en: 'Bali & Flores' } },
    { cat: 'stay', img: 'assets/images/culture-ubud-terrace.webp', title: { id: 'Terasering Kabut Ubud', en: 'Misty Terraces of Ubud' }, loc: { id: 'Bali Tengah', en: 'Central Bali' } }
  ];

  var TESTIMONIALS = [
    { name: 'Raka Mahendra', role: { id: 'Arsitek · Contoh', en: 'Architect · Sample' }, trip: { id: 'Pelayaran Komodo Phinisi', en: 'Komodo Phinisi Voyage' }, q: { id: 'Alur perjalanan terasa tenang dan tidak terburu-buru. Pemandu tahu jam terbaik naik ke Pulau Padar saat kabut masih menyisakan cahaya biru.', en: 'The pacing felt calm and unhurried. Our guide timed the Padar climb right at first light when mist still softened the ridges.' } },
    { name: 'Nadia Kusuma', role: { id: 'Manajer Produk · Contoh', en: 'Product Manager · Sample' }, trip: { id: 'Kaldera Bromo Private', en: 'Bromo Private Trip' }, q: { id: 'Semua komunikasi sejak konsultasi WhatsApp hingga penjemputan di Malang sangat jelas. Tidak ada biaya tersembunyi di lapangan.', en: 'Everything from initial WhatsApp planning to pickup in Malang was transparent with no surprise costs.' } },
    { name: 'Daniel & Maya Hartono', role: { id: 'Keluarga · Contoh', en: 'Family · Sample' }, trip: { id: 'Retret Ubud & Vila Pesisir', en: 'Ubud & Coastal Retreat' }, q: { id: 'Pilihan vila dan tempo perjalanan ramah untuk orang tua dan anak-anak. Tim responsif saat kami meminta penyesuaian menu makanan.', en: 'Both the villa selection and daily tempo suited parents and kids effortlessly.' } }
  ];

  var FAQS = [
    { q: { id: 'Bagaimana ketentuan pembayaran dan uang muka?', en: 'How do deposits and payment terms work?' }, a: { id: 'Reservasi umumnya dikunci dengan uang muka sesuai kesepakatan jadwal (contoh: 50% saat pemesanan) dan pelunasan sebelum hari keberangkatan.', en: 'Reservations are typically secured with a deposit (sample: 50% upon booking) with the balance settled prior to departure.' } },
    { q: { id: 'Apakah jadwal bisa diubah jika cuaca buruk?', en: 'Can itineraries shift due to weather conditions?' }, a: { id: 'Keselamatan menjadi prioritas utama. Rute akan dialihkan ke lokasi alternatif aman atau dijadwalkan ulang sesuai kebijakan operator.', en: 'Safety comes first. Routes pivot to sheltered alternatives or reschedule per policy.' } },
    { q: { id: 'Apakah tersedia perjalanan privat untuk keluarga atau kantor?', en: 'Do you arrange private trips for families or teams?' }, a: { id: 'Ya, mulai dari 2 orang hingga grup korporasi 60 peserta dengan rute fleksibel.', en: 'Yes, from 2 private guests up to corporate groups of 60 with flexible routing.' } },
    { q: { id: 'Bagaimana kebijakan perubahan jadwal atau pembatalan?', en: 'What is the rescheduling or cancellation policy?' }, a: { id: 'Perubahan tanggal dapat diajukan maksimal H-14 mengikuti ketersediaan armada dan akomodasi (ketentuan contoh).', en: 'Date changes may be requested up to 14 days prior subject to availability (sample policy).' } },
    { q: { id: 'Apakah formulir langsung memproses pembayaran online?', en: 'Does the form process online payments directly?' }, a: { id: 'Tidak. Data divalidasi di browser lalu diteruskan sebagai pesan terstruktur ke WhatsApp tim kami.', en: 'No. Validated entries open a pre-formatted WhatsApp inquiry for live availability checks.' } }
  ];

  var PICKUPS = [
    { area: { id: 'Labuan Bajo (NTT)', en: 'Labuan Bajo (NTT)' }, pts: { id: 'Bandara Komodo (LBJ) · Hotel Pantai Pede · Dermaga Marina', en: 'Komodo Airport (LBJ) · Pantai Pede hotels · Marina Pier' }, note: { id: 'Termasuk paket Komodo', en: 'Included in Komodo' } },
    { area: { id: 'Malang & Surabaya', en: 'Malang & Surabaya' }, pts: { id: 'Stasiun Kota Baru · Bandara Juanda (SUB) · Hotel pusat', en: 'Kota Baru Station · Juanda Airport · Central hotels' }, note: { id: 'Sesuai jadwal konfirmasi', en: 'Per booking schedule' } },
    { area: { id: 'Bali (Denpasar & Ubud)', en: 'Bali (Denpasar & Ubud)' }, pts: { id: 'Bandara Ngurah Rai (DPS) · Kuta · Seminyak · Ubud', en: 'DPS Airport · Kuta · Seminyak · Ubud' }, note: { id: 'Antar-jemput privat', en: 'Private transfers' } },
    { area: { id: 'Sorong (Papua Barat Daya)', en: 'Sorong (Southwest Papua)' }, pts: { id: 'Bandara DEO Sorong (SOQ) · Pelabuhan Rakyat', en: 'SOQ Airport · Ferry Port' }, note: { id: 'Terhubung kapal ke Waisai', en: 'Linked to Waisai ferry' } }
  ];

  var state = {
    lang: 'id',
    destFilter: 'all',
    destId: 'komodo',
    packFilter: 'all',
    packId: 'komodo-open',
    dayIdx: 0,
    transportId: 'sea',
    galFilter: 'all',
    lbIdx: null,
    testiIdx: 0,
    faqIdx: 0
  };

  function el(id) { return document.getElementById(id); }

  function updateWaLinks() {
    var msg = state.lang === 'id'
      ? 'Halo Cakrawala Trip, saya ingin konsultasi rencana perjalanan.'
      : 'Hello Cakrawala Trip, I would like to consult on a travel plan.';
    var url = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(msg);
    document.querySelectorAll('[data-wa-link]').forEach(function (a) { a.setAttribute('href', url); });
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      if (I18N[key]) node.textContent = I18N[key][state.lang];
    });
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang-btn') === state.lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    el('contact-address').textContent = CONFIG.address[state.lang];
    updateWaLinks();
  }

  function renderMissionsAndAdvantages() {
    el('mission-list').innerHTML = MISSIONS[state.lang].map(function (m) { return '<li>' + m + '</li>'; }).join('');
    el('advantages-grid').innerHTML = ADVANTAGES.map(function (a) {
      return '<div class="adv-item"><span class="num tabular">' + a.num + '</span><h3>' + a.title[state.lang] + '</h3><p>' + a.desc[state.lang] + '</p></div>';
    }).join('');
  }

  function renderDestinations() {
    var labels = {
      all: { id: 'Semua', en: 'All' },
      marine: { id: 'Laut & Pulau', en: 'Marine & Islands' },
      mountain: { id: 'Gunung', en: 'Mountains' },
      culture: { id: 'Budaya & Retret', en: 'Culture & Retreat' }
    };
    el('dest-filters').innerHTML = Object.keys(labels).map(function (k) {
      return '<button type="button" role="tab" aria-selected="' + (state.destFilter === k) + '" class="filter-btn' + (state.destFilter === k ? ' is-active' : '') + '" data-df="' + k + '">' + labels[k][state.lang] + '</button>';
    }).join('');
    el('dest-filters').querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        state.destFilter = b.getAttribute('data-df');
        var list = state.destFilter === 'all' ? DESTINATIONS : DESTINATIONS.filter(function (d) { return d.cat === state.destFilter; });
        if (list.length) state.destId = list[0].id;
        renderDestinations();
      });
    });

    var list = state.destFilter === 'all' ? DESTINATIONS : DESTINATIONS.filter(function (d) { return d.cat === state.destFilter; });
    var active = list.filter(function (d) { return d.id === state.destId; })[0] || list[0];

    el('dest-grid').innerHTML = list.map(function (d) {
      return '<button type="button" class="dest-card' + (active.id === d.id ? ' is-selected' : '') + '" data-dest="' + d.id + '">' +
        '<img src="' + d.img + '" alt="' + d.name[state.lang] + '" loading="lazy" />' +
        '<div class="dest-card-body"><span class="dest-meta">' + d.region[state.lang] + ' · ' + d.dur[state.lang] + '</span>' +
        '<h3>' + d.name[state.lang] + '</h3><p class="desc">' + d.summary[state.lang] + '</p>' +
        '<div class="dest-card-foot"><span>' + d.season[state.lang] + '</span><span>' + (state.lang === 'id' ? 'Lihat Detail ↗' : 'View Detail ↗') + '</span></div></div></button>';
    }).join('');

    el('dest-grid').querySelectorAll('[data-dest]').forEach(function (btn) {
      btn.addEventListener('click', function () { state.destId = btn.getAttribute('data-dest'); renderDestinations(); });
    });

    el('detail-destinasi').innerHTML =
      '<img src="' + active.img + '" alt="' + active.name[state.lang] + '" loading="lazy" />' +
      '<div class="dest-detail-copy"><div><p class="kicker kicker-light">' + active.region[state.lang] + ' · ' + active.season[state.lang] + '</p>' +
      '<h3>' + active.name[state.lang] + '</h3><p class="hero-desc" style="margin-top:10px">' + active.summary[state.lang] + '</p>' +
      '<div class="detail-cols" style="margin-top:20px"><div><h4>' + (state.lang === 'id' ? 'Akses Perjalanan' : 'Access') + '</h4><p>' + active.access[state.lang] + '</p></div>' +
      '<div><h4>' + (state.lang === 'id' ? 'Aktivitas Utama' : 'Key Activities') + '</h4><p>' + active.acts[state.lang].map(function (x) { return '· ' + x; }).join('<br>') + '</p></div></div></div>' +
      '<div class="detail-foot"><span><strong>' + (state.lang === 'id' ? 'Tips: ' : 'Tip: ') + '</strong>' + active.tip[state.lang] + '</span>' +
      '<button type="button" class="btn btn-accent" id="btn-ask-dest">' + (state.lang === 'id' ? 'Tanya Rute Ini ↗' : 'Inquire Route ↗') + '</button></div></div>';

    el('btn-ask-dest').addEventListener('click', function () { jumpToContactWithPkg(active.name[state.lang]); });
  }

  function renderPackages() {
    var labels = {
      all: { id: 'Semua Paket', en: 'All Packages' },
      open: { id: 'Open Trip', en: 'Open Trip' },
      private: { id: 'Private Trip', en: 'Private Trip' },
      group: { id: 'Grup & Korporasi', en: 'Groups' }
    };
    el('pack-filters').innerHTML = Object.keys(labels).map(function (k) {
      return '<button type="button" role="tab" aria-selected="' + (state.packFilter === k) + '" class="filter-btn' + (state.packFilter === k ? ' is-active' : '') + '" data-pf="' + k + '">' + labels[k][state.lang] + '</button>';
    }).join('');
    el('pack-filters').querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        state.packFilter = b.getAttribute('data-pf');
        var list = state.packFilter === 'all' ? PACKAGES : PACKAGES.filter(function (p) { return p.type === state.packFilter; });
        if (list.length) { state.packId = list[0].id; state.dayIdx = 0; }
        renderPackages();
      });
    });

    var list = state.packFilter === 'all' ? PACKAGES : PACKAGES.filter(function (p) { return p.type === state.packFilter; });
    var active = list.filter(function (p) { return p.id === state.packId; })[0] || list[0];

    el('pack-grid').innerHTML = list.map(function (p) {
      return '<article class="pack-card' + (p.id === active.id ? ' is-selected' : '') + '"><div>' +
        '<div class="pack-head"><span class="sub">' + p.sub[state.lang] + '</span><span class="cap">' + p.cap[state.lang] + '</span></div>' +
        '<h3>' + p.title[state.lang] + '</h3><div class="pack-price"><strong class="tabular">' + p.price[state.lang] + '</strong><span>' + p.unit[state.lang] + '</span></div>' +
        '<div class="pack-cols"><div><h4>' + (state.lang === 'id' ? 'Termasuk' : 'Included') + '</h4><ul>' + p.inc[state.lang].map(function (i) { return '<li>· ' + i + '</li>'; }).join('') + '</ul></div>' +
        '<div><h4>' + (state.lang === 'id' ? 'Tidak Termasuk' : 'Excluded') + '</h4><ul>' + p.exc[state.lang].map(function (i) { return '<li>· ' + i + '</li>'; }).join('') + '</ul></div></div></div>' +
        '<div class="pack-actions"><button type="button" class="btn btn-navy" data-inquire="' + p.title[state.lang] + '">' + (state.lang === 'id' ? 'Konsultasi Paket ↗' : 'Inquire ↗') + '</button>' +
        '<button type="button" class="btn btn-outline-dark" data-itin="' + p.id + '">' + (state.lang === 'id' ? 'Rundown Harian' : 'Daily Itinerary') + '</button></div></article>';
    }).join('');

    el('pack-grid').querySelectorAll('[data-inquire]').forEach(function (b) {
      b.addEventListener('click', function () { jumpToContactWithPkg(b.getAttribute('data-inquire')); });
    });
    el('pack-grid').querySelectorAll('[data-itin]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.packId = b.getAttribute('data-itin');
        state.dayIdx = 0;
        renderPackages();
        el('detail-paket-itinerary').scrollIntoView({ behavior: 'smooth' });
      });
    });

    var day = active.itin[state.dayIdx] || active.itin[0];
    el('detail-paket-itinerary').innerHTML =
      '<div class="itin-head"><div><p class="kicker">' + (state.lang === 'id' ? 'Rundown Harian' : 'Daily Itinerary') + '</p><h3 style="font-family:var(--font-serif);font-size:30px">' + active.title[state.lang] + '</h3></div>' +
      '<div class="itin-tabs">' + active.itin.map(function (st, i) {
        return '<button type="button" class="itin-tab' + (i === state.dayIdx ? ' is-active' : '') + '" data-day="' + i + '">' + st.day[state.lang] + '</button>';
      }).join('') + '</div></div>' +
      '<div class="itin-body"><div><p class="kicker tabular">' + day.day[state.lang] + '</p><h4>' + day.title[state.lang] + '</h4><p class="body-text" style="margin-top:8px">' + day.desc[state.lang] + '</p></div>' +
      '<div class="itin-stay"><span class="dest-meta">' + (state.lang === 'id' ? 'Akomodasi / Akhir Hari' : 'Stay / Day End') + '</span><h4 style="margin-top:4px">' + day.stay[state.lang] + '</h4></div></div>';

    el('detail-paket-itinerary').querySelectorAll('[data-day]').forEach(function (b) {
      b.addEventListener('click', function () { state.dayIdx = Number(b.getAttribute('data-day')); renderPackages(); });
    });

    var sel = el('cf-pkg');
    var currentVal = sel.value;
    sel.innerHTML = PACKAGES.map(function (p) { return '<option value="' + p.title[state.lang] + '">' + p.title[state.lang] + '</option>'; }).join('') +
      '<option value="' + (state.lang === 'id' ? 'Rute Kustom / Lainnya' : 'Custom Route / Other') + '">' + (state.lang === 'id' ? 'Rute Kustom / Lainnya' : 'Custom Route / Other') + '</option>';
    if (currentVal) sel.value = currentVal;
  }

  function renderProcess() {
    el('process-grid').innerHTML = PROCESS.map(function (st) {
      return '<div class="process-item"><span class="num tabular">' + st.num + '</span><h3>' + st.title[state.lang] + '</h3><p>' + st.desc[state.lang] + '</p></div>';
    }).join('');
  }

  function renderActivitiesTransportGuideVideos() {
    el('activities-list').innerHTML = ACTIVITIES.map(function (a) {
      return '<div class="act-item"><div class="act-head"><h3>' + a.t[state.lang] + '</h3><span>' + a.dur[state.lang] + '</span></div><p>' + a.d[state.lang] + '</p></div>';
    }).join('');

    el('transport-tabs').innerHTML = TRANSPORT.map(function (t) {
      return '<button type="button" role="tab" aria-selected="' + (state.transportId === t.id) + '" class="filter-btn' + (state.transportId === t.id ? ' is-active' : '') + '" data-tr="' + t.id + '">' + t.label[state.lang] + '</button>';
    }).join('');
    el('transport-tabs').querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () { state.transportId = b.getAttribute('data-tr'); renderActivitiesTransportGuideVideos(); });
    });
    var tr = TRANSPORT.filter(function (t) { return t.id === state.transportId; })[0] || TRANSPORT[0];
    el('transport-panel').innerHTML = '<div><h4>' + tr.title[state.lang] + '</h4><p>' + tr.desc[state.lang] + '</p></div><ul class="transport-specs">' + tr.specs[state.lang].map(function (s) { return '<li>· ' + s + '</li>'; }).join('') + '</ul>';

    el('guide-grid').innerHTML = GUIDE.map(function (g) {
      return '<div class="guide-card"><h4>' + g.title[state.lang] + '</h4><ul>' + g.items[state.lang].map(function (x) { return '<li>· ' + x + '</li>'; }).join('') + '</ul></div>';
    }).join('');

    el('video-grid').innerHTML = VIDEOS.map(function (v) {
      return '<div class="video-card"><div class="video-stage" id="vstage-' + v.id + '">' +
        '<button type="button" class="video-facade" data-yt="' + v.yt + '" data-target="vstage-' + v.id + '" aria-label="Putar ' + v.title[state.lang] + '">' +
        '<img src="' + v.thumb + '" alt="' + v.title[state.lang] + '" loading="lazy" />' +
        '<span class="play-circle" aria-hidden="true">▶</span><span class="video-dur tabular">' + v.dur + '</span></button></div>' +
        '<div class="video-meta"><h4>' + v.title[state.lang] + '</h4><p>' + v.cap[state.lang] + '</p></div></div>';
    }).join('');
    el('video-grid').querySelectorAll('[data-yt]').forEach(function (b) {
      b.addEventListener('click', function () {
        var stage = el(b.getAttribute('data-target'));
        stage.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + b.getAttribute('data-yt') + '?autoplay=1&rel=0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen title="Video embed"></iframe>';
      });
    });
  }

  function currentGalleryList() {
    return state.galFilter === 'all' ? GALLERY : GALLERY.filter(function (g) { return g.cat === state.galFilter; });
  }

  function renderGallery() {
    var labels = { all: { id: 'Semua', en: 'All' }, marine: { id: 'Laut & Pulau', en: 'Marine' }, mountain: { id: 'Gunung', en: 'Mountains' }, stay: { id: 'Vila & Budaya', en: 'Stays & Culture' } };
    el('gal-filters').innerHTML = Object.keys(labels).map(function (k) {
      return '<button type="button" role="tab" aria-selected="' + (state.galFilter === k) + '" class="filter-btn' + (state.galFilter === k ? ' is-active' : '') + '" data-gf="' + k + '">' + labels[k][state.lang] + '</button>';
    }).join('');
    el('gal-filters').querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () { state.galFilter = b.getAttribute('data-gf'); renderGallery(); });
    });

    var list = currentGalleryList();
    el('gallery-grid').innerHTML = list.map(function (g, i) {
      return '<button type="button" class="gal-item" data-gi="' + i + '"><img src="' + g.img + '" alt="' + g.title[state.lang] + '" loading="lazy" />' +
        '<div class="gal-overlay"><strong>' + g.title[state.lang] + '</strong><span>' + g.loc[state.lang] + '</span></div></button>';
    }).join('');
    el('gallery-grid').querySelectorAll('[data-gi]').forEach(function (b) {
      b.addEventListener('click', function () { openLightbox(Number(b.getAttribute('data-gi'))); });
    });
  }

  function openLightbox(idx) {
    var list = currentGalleryList();
    if (!list.length) return;
    state.lbIdx = (idx + list.length) % list.length;
    var item = list[state.lbIdx];
    el('lb-img').src = item.img;
    el('lb-img').alt = item.title[state.lang];
    el('lb-title').textContent = item.title[state.lang];
    el('lb-meta').textContent = item.loc[state.lang] + ' · ' + (state.lbIdx + 1) + ' / ' + list.length;
    el('lightbox').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    state.lbIdx = null;
    el('lightbox').hidden = true;
    if (el('mobile-drawer').hidden) document.body.style.overflow = '';
  }

  function renderTestimonials() {
    var t = TESTIMONIALS[state.testiIdx];
    el('testi-box').innerHTML = '<p>“' + t.q[state.lang] + '”</p><footer><strong>' + t.name + '</strong> · ' + t.role[state.lang] + ' · ' + t.trip[state.lang] + '</footer>';
    el('testi-dots').innerHTML = TESTIMONIALS.map(function (_, i) {
      return '<button type="button" class="dot' + (i === state.testiIdx ? ' is-active' : '') + '" data-ti="' + i + '" aria-label="Testimoni ' + (i + 1) + '"></button>';
    }).join('');
    el('testi-dots').querySelectorAll('[data-ti]').forEach(function (b) {
      b.addEventListener('click', function () { state.testiIdx = Number(b.getAttribute('data-ti')); renderTestimonials(); });
    });
  }

  function renderFaqs() {
    el('faq-list').innerHTML = FAQS.map(function (f, i) {
      var open = state.faqIdx === i;
      return '<div class="faq-item"><button type="button" class="faq-q" aria-expanded="' + open + '" data-fi="' + i + '"><span>' + f.q[state.lang] + '</span><span aria-hidden="true">' + (open ? '−' : '+') + '</span></button>' +
        '<div class="faq-a"' + (open ? '' : ' hidden') + '>' + f.a[state.lang] + '</div></div>';
    }).join('');
    el('faq-list').querySelectorAll('[data-fi]').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = Number(b.getAttribute('data-fi'));
        state.faqIdx = state.faqIdx === idx ? -1 : idx;
        renderFaqs();
      });
    });
  }

  function renderPickups() {
    el('pickup-grid').innerHTML = PICKUPS.map(function (p) {
      return '<div class="pickup-item"><h3>' + p.area[state.lang] + '</h3><p>' + p.pts[state.lang] + '</p><span>' + p.note[state.lang] + '</span></div>';
    }).join('');
  }

  function renderAll() {
    applyStaticI18n();
    renderMissionsAndAdvantages();
    renderDestinations();
    renderPackages();
    renderProcess();
    renderActivitiesTransportGuideVideos();
    renderGallery();
    renderTestimonials();
    renderFaqs();
    renderPickups();
  }

  function jumpToContactWithPkg(title) {
    var sel = el('cf-pkg');
    var exists = Array.prototype.some.call(sel.options, function (o) { return o.value === title; });
    if (!exists) {
      var opt = document.createElement('option');
      opt.value = title;
      opt.textContent = title;
      sel.appendChild(opt);
    }
    sel.value = title;
    el('kontak').scrollIntoView({ behavior: 'smooth' });
  }

  // MOBILE & TABLET DRAWER + BULLETPROOF DESKTOP RESIZE FIX
  var drawer = el('mobile-drawer');
  var toggleBtn = el('menu-toggle');
  var desktopMq = window.matchMedia('(min-width: 1024px)');

  function setDrawerOpen(open) {
    var shouldOpen = open && !desktopMq.matches;
    drawer.hidden = !shouldOpen;
    toggleBtn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
    document.body.style.overflow = shouldOpen ? 'hidden' : '';
  }

  toggleBtn.addEventListener('click', function () { setDrawerOpen(drawer.hidden); });
  el('drawer-close').addEventListener('click', function () { setDrawerOpen(false); });
  drawer.querySelectorAll('[data-close-drawer]').forEach(function (a) {
    a.addEventListener('click', function () { setDrawerOpen(false); });
  });

  function resetOnDesktop() {
    if (desktopMq.matches) {
      drawer.hidden = true;
      toggleBtn.setAttribute('aria-expanded', 'false');
      if (el('lightbox').hidden) document.body.style.overflow = '';
    }
  }
  if (desktopMq.addEventListener) desktopMq.addEventListener('change', resetOnDesktop);
  window.addEventListener('resize', resetOnDesktop);

  // Language switcher buttons
  document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.lang = btn.getAttribute('data-lang-btn');
      renderAll();
    });
  });

  // Testimonial controls & private button
  el('testi-prev').addEventListener('click', function () { state.testiIdx = (state.testiIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length; renderTestimonials(); });
  el('testi-next').addEventListener('click', function () { state.testiIdx = (state.testiIdx + 1) % TESTIMONIALS.length; renderTestimonials(); });
  el('btn-private-quote').addEventListener('click', function () {
    jumpToContactWithPkg(state.lang === 'id' ? 'Permintaan Paket Privat / Grup' : 'Private / Group Charter Request');
  });

  // Lightbox controls
  el('lb-close').addEventListener('click', closeLightbox);
  el('lightbox').addEventListener('click', function (e) { if (e.target === el('lightbox')) closeLightbox(); });
  el('lb-prev').addEventListener('click', function () { openLightbox(state.lbIdx - 1); });
  el('lb-next').addEventListener('click', function () { openLightbox(state.lbIdx + 1); });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!drawer.hidden) setDrawerOpen(false);
      if (!el('lightbox').hidden) closeLightbox();
    }
    if (!el('lightbox').hidden && e.key === 'ArrowRight') openLightbox(state.lbIdx + 1);
    if (!el('lightbox').hidden && e.key === 'ArrowLeft') openLightbox(state.lbIdx - 1);
  });

  // Contact form validation -> WhatsApp
  el('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = el('cf-name').value.trim();
    var phone = el('cf-phone').value.trim();
    var cleanPhone = phone.replace(/[^\d]/g, '');
    var email = el('cf-email').value.trim();
    var pkg = el('cf-pkg').value;
    var date = el('cf-date').value;
    var guests = Number(el('cf-guests').value);
    var notes = el('cf-notes').value.trim();

    var ok = true;
    el('err-name').textContent = '';
    el('err-phone').textContent = '';
    el('err-email').textContent = '';
    el('err-guests').textContent = '';

    if (name.length < 2) { el('err-name').textContent = state.lang === 'id' ? 'Mohon isi nama lengkap minimal 2 karakter.' : 'Enter your full name (min 2 chars).'; ok = false; }
    if (cleanPhone.length < 8 || cleanPhone.length > 15) { el('err-phone').textContent = state.lang === 'id' ? 'Nomor WhatsApp harus 8–15 digit.' : 'Enter a valid phone (8–15 digits).'; ok = false; }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { el('err-email').textContent = state.lang === 'id' ? 'Format email belum sesuai.' : 'Invalid email address.'; ok = false; }
    if (!guests || guests < 1) { el('err-guests').textContent = state.lang === 'id' ? 'Minimal 1 peserta.' : 'At least 1 guest.'; ok = false; }
    if (!ok) { el('form-status').hidden = true; return; }

    var msg = (state.lang === 'id'
      ? ['Halo Cakrawala Trip, saya ingin konsultasi perjalanan:', '- Nama: ' + name, '- WhatsApp: ' + phone, email ? '- Email: ' + email : '', '- Paket/Rute: ' + pkg, date ? '- Tanggal: ' + date : '', '- Peserta: ' + guests + ' orang', notes ? '- Catatan: ' + notes : '']
      : ['Hello Cakrawala Trip, I would like to plan a journey:', '- Name: ' + name, '- WhatsApp: ' + phone, email ? '- Email: ' + email : '', '- Package/Route: ' + pkg, date ? '- Date: ' + date : '', '- Guests: ' + guests, notes ? '- Notes: ' + notes : '']
    ).filter(Boolean).join('\n');

    var url = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(msg);
    var status = el('form-status');
    status.innerHTML = (state.lang === 'id' ? 'Data valid! ' : 'Inputs valid! ') + '<a href="' + url + '" target="_blank" rel="noopener noreferrer" style="font-weight:700;text-decoration:underline">' + (state.lang === 'id' ? 'Buka WhatsApp ↗' : 'Open WhatsApp ↗') + '</a>';
    status.hidden = false;

    var link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  });

  // Back to top + scroll spy
  var sections = ['beranda-travel', 'tentang-operator', 'destinasi-wisata', 'paket-perjalanan', 'aktivitas-pengalaman', 'galeri-perjalanan', 'faq-kebijakan', 'kontak'];
  function onScroll() {
    var y = window.scrollY;
    el('site-header').classList.toggle('scrolled', y > 16);
    el('back-to-top').hidden = y < 520;
    var current = sections[0];
    sections.forEach(function (id) {
      var node = el(id);
      if (node && node.getBoundingClientRect().top <= 140) current = id;
    });
    document.querySelectorAll('.nav-link').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-nav') === current);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  el('back-to-top').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  el('footer-top-btn').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  // Scroll reveal
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (r) { io.observe(r); });
  } else {
    reveals.forEach(function (r) { r.classList.add('is-visible'); });
  }

  // Init
  renderAll();
  onScroll();
})();
