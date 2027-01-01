/* =====================================================================
   Svara Sanctuary — Spa & Relaksasi (Bilingual ID / EN Interactive Logic)
   Vanilla JS without frameworks or external dependencies.
   ===================================================================== */

(function () {
  'use strict';

  var WA_NUMBER = '6281234567890'; // Ganti dengan nomor WhatsApp bisnis Anda
  var STORAGE_KEY = 'svara-sanctuary-lang';

  var TREATMENTS = [
    {
      id: 'thermal-sanctuary',
      idx: '01',
      category: 'Ritual',
      image: 'assets/images/01-hero-sanctuary.webp',
      alt: {
        id: 'Kolam berendam air hangat bernuansa biru kobalt dan dinding batu grafit di Svara Sanctuary',
        en: 'Cobalt-toned thermal soaking pool with graphite limestone walls at Svara Sanctuary'
      },
      name: {
        id: 'Ritual Perendaman Thermal (Contoh)',
        en: 'Thermal Soaking Ritual (Sample)'
      },
      brief: {
        id: 'Perendaman air hangat & relaksasi napas dalam',
        en: 'Warm mineral soak & slow breath reset'
      },
      area: { id: 'Seluruh Tubuh', en: 'Full Body' },
      pressure: { id: 'Sangat Lembut', en: 'Gentle & Still' },
      price60: 420000,
      price90: 580000,
      desc: {
        id: 'Sesi pembuka untuk menenangkan sistem saraf melalui kehangatan air mineral, uap halus, dan pencahayaan tenang sebelum pijat tubuh atau sebagai sesi istirahat tunggal.',
        en: 'A restorative thermal immersion designed to calm the nervous system through warm mineral water, soft steam, and quiet architectural light.'
      },
      steps: {
        id: ['Minuman sambutan herbal hangat', 'Bilas hujan batu grafit', 'Berendam tenang 30–45 menit', 'Istirahat teh di ruang lounge'],
        en: ['Warm herbal welcome infusion', 'Graphite rain shower rinse', 'Unrushed 30–45 min thermal soak', 'Quiet tea rest in the lounge']
      }
    },
    {
      id: 'deep-stone-massage',
      idx: '02',
      category: 'Massage',
      image: 'assets/images/02-massage-suite.webp',
      alt: {
        id: 'Ruang pijat privat berlapis linen putih dengan batu basal hangat dan botol minyak biru kobalt',
        en: 'Minimalist private massage suite with white linen bed, warm basalt stones, and cobalt oil vessel'
      },
      name: {
        id: 'Pijat Batu Basal & Aromaterapi (Contoh)',
        en: 'Warm Basalt Stone Massage (Sample)'
      },
      brief: {
        id: 'Melepas ketegangan bahu, punggung, dan leher',
        en: 'Releases neck, shoulder, and lower back tension'
      },
      area: { id: 'Punggung, Bahu & Kaki', en: 'Back, Shoulders & Legs' },
      pressure: { id: 'Sedang – Dalam', en: 'Medium – Firm' },
      price60: 450000,
      price90: 620000,
      desc: {
        id: 'Kombinasi pijatan berirama pelan dan batu basal vulkanik hangat untuk melancarkan sirkulasi serta meredakan pegal akibat aktivitas panjang.',
        en: 'Slow rhythmic massage paired with smooth heated volcanic basalt stones to restore circulation and ease deeply held fatigue.'
      },
      steps: {
        id: ['Konsultasi singkat titik pegal', 'Aroma minyak esensial pilihan', 'Pijat tubuh & batu hangat', 'Kompres handuk hangat penutup'],
        en: ['Brief pressure & focus consultation', 'Choice of botanical oil blend', 'Full-body rhythmic stone massage', 'Warm linen towel finish']
      }
    },
    {
      id: 'mineral-body-polish',
      idx: '03',
      category: 'Body',
      image: 'assets/images/03-body-ritual.webp',
      alt: {
        id: 'Baki batu grafit dengan mangkuk biru kobalt berisi lulur garam mineral dan minyak botani',
        en: 'Graphite stone tray with cobalt ceramic bowl of sea salt scrub and botanical oil'
      },
      name: {
        id: 'Lulur Garam Mineral & Botani (Contoh)',
        en: 'Mineral Sea Salt Body Polish (Sample)'
      },
      brief: {
        id: 'Eksfoliasi lembut agar kulit halus & segar',
        en: 'Gentle exfoliation for calm, luminous skin'
      },
      area: { id: 'Seluruh Permukaan Kulit', en: 'Full Body Skin' },
      pressure: { id: 'Lembut – Sedang', en: 'Soft – Medium' },
      price60: 390000,
      price90: 540000,
      desc: {
        id: 'Perawatan scrub garam laut halus berpadu minyak nabati hangat untuk membantu mengangkat sel kulit mati dan mengembalikan kelembapan alami kulit.',
        en: 'Fine mineral sea salt blended with warm botanical oils gently refines skin texture while sealing in lasting hydration.'
      },
      steps: {
        id: ['Dry brushing ringan awal', 'Aplikasi lulur garam mineral', 'Bilas air hangat di suite privat', 'Olesan pelembap botani akhir'],
        en: ['Gentle preliminary dry brushing', 'Mineral sea salt polish application', 'Warm private suite rinse', 'Botanical body balm finish']
      }
    },
    {
      id: 'botanical-gua-sha',
      idx: '04',
      category: 'Facial',
      image: 'assets/images/04-facial-botanical.webp',
      alt: {
        id: 'Meja perawatan wajah batu abu dengan botol serum kaca buram, gua sha, dan anggrek putih',
        en: 'Serene facial station with frosted glass serum bottles, gua sha stone tools, and white orchid'
      },
      name: {
        id: 'Facial Botani & Gua Sha (Contoh)',
        en: 'Botanical Gua Sha Facial (Sample)'
      },
      brief: {
        id: 'Menenangkan kulit wajah dan melancarkan drainase',
        en: 'Soothes tired skin and sculpts facial contours'
      },
      area: { id: 'Wajah, Rahang & Leher', en: 'Face, Jaw & Neck' },
      pressure: { id: 'Sangat Lembut', en: 'Feather Light' },
      price60: 480000,
      price90: 660000,
      desc: {
        id: 'Rangkaian pembersihan lembut, serum botani dingin, dan pijat batu gua sha untuk mengurangi sembab ringan serta memberi tampilan kulit lebih rileks.',
        en: 'A calming cleanse paired with cooling botanical serums and rhythmic gua sha sculpting to soften puffiness and revive radiance.'
      },
      steps: {
        id: ['Double cleansing tanpa alkohol', 'Uap hangat & masker hidrasi', 'Pijat drainase batu gua sha', 'Serum penutup & tabir surya ringan'],
        en: ['Gentle non-stripping double cleanse', 'Soft steam & hydrating veil', 'Sculpting gua sha lymphatic flow', 'Barrier serum & light finish']
      }
    },
    {
      id: 'thermal-steam-suite',
      idx: '05',
      category: 'Ritual',
      image: 'assets/images/05-sauna-thermal.webp',
      alt: {
        id: 'Ruang sauna dan rain shower batu grafit gelap dengan bangku kayu terang dan wadah keramik kobalt',
        en: 'Graphite stone rain shower and thermal bath suite with pale timber bench and cobalt ceramics'
      },
      name: {
        id: 'Suite Sauna & Rain Shower (Contoh)',
        en: 'Steam, Sauna & Rain Suite (Sample)'
      },
      brief: {
        id: 'Detoks ringan dan pelepasan lelah otot',
        en: 'Gentle heat therapy for muscle release'
      },
      area: { id: 'Pernapasan & Otot', en: 'Breath & Muscles' },
      pressure: { id: 'Tanpa Pijatan', en: 'Self-Paced Heat' },
      price60: 360000,
      price90: 490000,
      desc: {
        id: 'Ruang uap dan shower hujan berdinding batu grafit alami dengan suhu terjaga, memberikan jeda sunyi bagi tubuh setelah pekan kerja padat.',
        en: 'A private graphite stone steam and rainfall suite calibrated for quiet heat recovery after demanding weeks.'
      },
      steps: {
        id: ['Persiapan jubah katun & sandal', 'Sesi hangat 15 menit bertahap', 'Bilas rain shower sejuk', 'Hidrasi air mineral & teh'],
        en: ['Fresh cotton robe preparation', 'Two gentle 15-minute heat rounds', 'Cooling rainfall shower transition', 'Mineral water & herbal infusion']
      }
    },
    {
      id: 'sanctuary-tea-reset',
      idx: '06',
      category: 'Body',
      image: 'assets/images/06-tea-lounge.webp',
      alt: {
        id: 'Ruang lounge relaksasi dengan daybed linen putih dan teko teh keramik biru kobalt menghadap taman hijau',
        en: 'Tranquil linen daybed lounge with cobalt ceramic teapot overlooking a misty stone garden'
      },
      name: {
        id: 'Restorasi Bahu & Lounge Teh (Contoh)',
        en: 'Shoulder Release & Tea Ritual (Sample)'
      },
      brief: {
        id: 'Jeda singkat tengah hari tanpa perlu ganti penuh',
        en: 'Restorative midday reset for neck & shoulders'
      },
      area: { id: 'Kepala, Leher & Bahu', en: 'Scalp, Neck & Shoulders' },
      pressure: { id: 'Sedang', en: 'Medium' },
      price60: 320000,
      price90: 460000,
      desc: {
        id: 'Cocok untuk kunjungan singkat 60 menit guna merilekskan ketegangan di area atas tubuh, diakhiri sesi minum teh herbal di lounge taman.',
        en: 'Designed for unhurried midday breaks focusing on upper-body release, concluding with quiet herbal tea overlooking the garden.'
      },
      steps: {
        id: ['Peregangan leher perlahan', 'Pijat kepala & titik bahu', 'Kompres hangat aroma kayu', 'Penyajian teh herbal di lounge'],
        en: ['Gentle neck decompression', 'Scalp & shoulder point massage', 'Warm cedar compress', 'Quiet courtyard herbal tea service']
      }
    }
  ];

  var UI = {
    id: {
      docTitle: 'Svara Sanctuary — Spa & Relaksasi (Contoh Demo)',
      navHome: 'Beranda',
      navAbout: 'Tentang',
      navTreatments: 'Treatment',
      navGallery: 'Galeri',
      navContact: 'Kontak',
      navCta: 'Reservasi',
      heroEyebrow: 'Ruang Hening · Spa & Relaksasi · Contoh Demo',
      heroTitleStart: 'Keheningan yang ',
      heroTitleEm: 'memulihkan',
      heroTitleEnd: ' tubuh dan pikiran.',
      heroDesc: 'Perawatan pijat, lulur mineral, facial botani, serta terapi air hangat dalam arsitektur batu grafit yang tenang. Reservasi langsung melalui WhatsApp.',
      heroBtnPrimary: 'Lihat Treatment',
      heroBtnSecondary: 'Reservasi WhatsApp',
      stageCapHero: 'RUANG 01 · KOLAM THERMAL',
      hs1T: 'Treatment Unggulan',
      hs1S: 'Pijat Batu Basal & Gua Sha',
      hs2T: 'Ruang Privat',
      hs2S: 'Ketenangan penuh tiap sesi',
      hs3T: 'Fasilitas Lengkap',
      hs3S: 'Thermal, sauna & tea lounge',
      hs4T: 'Promo Contoh',
      hs4S: 'Potongan 10% kunjungan pertama',
      aboutEyebrow: 'Tentang Svara Sanctuary',
      aboutTitleStart: 'Filosofi jeda yang ',
      aboutTitleEm: 'sederhana',
      aboutTitleEnd: ' dan terukur.',
      aboutSub: 'Setiap ruangan dirancang dengan cahaya alami terkendali, tekstur batu dingin, dan layanan terapis berpengalaman.',
      aboutP1: 'Svara Sanctuary memadukan teknik sentuhan tradisional dengan ketenangan ruang bergaya monokrom kobalt dan batu alam. Kami membatasi jumlah tamu per jam agar suasana tetap lengang dan terjaga privasinya.',
      aboutP2: 'Seluruh harga, nama terapis, promo, testimoni, serta alamat pada situs ini merupakan data contoh yang mudah diganti dengan informasi bisnis Anda.',
      quoteText: '“Dua jam di sini terasa seperti keluar kota sejenak. Aroma lembut, ruangan sangat bersih, dan alur perawatannya tidak terburu-buru.”',
      quoteCite: 'Rina W. · Testimoni Tamu (Contoh)',
      treatEyebrow: 'Daftar Treatment',
      treatTitleStart: 'Pilihan perawatan ',
      treatTitleEm: 'terkurasi.',
      treatSub: 'Pilih kategori lalu klik salah satu treatment untuk memeriksa manfaat, durasi, langkah perawatan, serta estimasi harga.',
      filterAll: 'Semua',
      viewDetail: 'Detail',
      detailEyebrow: 'Detail Treatment Terpilih',
      dur60: '60 Menit',
      dur90: '90 Menit',
      specArea: 'Area Tubuh',
      specPress: 'Tekanan',
      specDur: 'Durasi Dipilih',
      specInc: 'Termasuk',
      specIncVal: 'Jubah & Teh Herbal',
      priceSuffix: 'Estimasi tarif contoh · termasuk handuk & teh herbal',
      detailWaBtn: 'Reservasi Sesi Ini',
      pkgEyebrow: 'Paket Perawatan',
      pkgTitleStart: 'Rangkaian lengkap untuk ',
      pkgTitleEm: 'individu & pasangan.',
      pkgSub: 'Seluruh paket berikut merupakan contoh penawaran. Konfirmasi jadwal dilakukan secara manual via WhatsApp.',
      thPkg: 'Nama Paket',
      thDur: 'Durasi',
      thInc: 'Termasuk',
      thPrice: 'Harga (Contoh)',
      p1N: 'Quiet Reset (Individu)',
      p1D: '90 Menit',
      p1I: 'Thermal soak + Pijat batu basal + Teh',
      p1P: 'Rp680.000',
      p2N: 'Svara Couple Suite',
      p2D: '120 Menit',
      p2I: 'Suite privat berdua + Pijat + Lulur + Lounge',
      p2P: 'Rp1.450.000',
      p3N: 'Botanical Radiance',
      p3D: '120 Menit',
      p3I: 'Lulur mineral + Facial Gua Sha + Teh hangat',
      p3P: 'Rp920.000',
      p4N: 'Signature Sanctuary',
      p4D: '150 Menit',
      p4I: 'Thermal + Pijat penuh + Lulur + Facial ringan',
      p4P: 'Rp1.280.000',
      teamEyebrow: 'Terapis & Keahlian',
      teamTitleStart: 'Ditangani secara tenang dan ',
      teamTitleEm: 'profesional.',
      teamSub: 'Profil berikut merupakan contoh tim terapis dengan standar kebersihan dan privasi tamu.',
      th1R: 'Lead Body Therapist (Contoh)',
      th1N: 'Ayu Prameswari',
      th1D: 'Berpengalaman 7 tahun pada teknik pijat relaksasi jaringan dalam dan terapi batu vulkanik hangat.',
      th2R: 'Facial Specialist (Contoh)',
      th2N: 'Nadia Kusuma',
      th2D: 'Berfokus pada drainase limfatik wajah, teknik gua sha lembut, dan perawatan kulit sensitif berbahan botani.',
      th3R: 'Wellness Host & Hygiene (Contoh)',
      th3N: 'Darma Putra',
      th3D: 'Memastikan sterilisasi ruang, kesiapan suhu air thermal, dan alur penyambutan tamu yang tepat waktu.',
      facEyebrow: 'Fasilitas Spa',
      facTitleStart: 'Material batu, air hangat, dan ',
      facTitleEm: 'ruang bernapas.',
      facSub: 'Seluruh fasilitas aktual dirancang bersih dan minimalis untuk mengurangi rangsangan berlebih.',
      f1K: 'Suite Treatment Privat',
      f1V: 'Ruang tunggal & couple (contoh 6 ruang)',
      f2K: 'Kolam Thermal',
      f2V: 'Suhu hangat terjaga 37–39°C',
      f3K: 'Sauna & Rain Shower',
      f3V: 'Ruang uap kering & bilas batu alam',
      f4K: 'Lounge Teh Herbal',
      f4V: 'Daybed linen menghadap taman hijau',
      f5K: 'Amenities',
      f5V: 'Jubah katun, sandal & perawatan mandi',
      ritualEyebrow: 'Pengalaman & Ritual',
      ritualTitleStart: 'Lima tahapan alur kunjungan yang ',
      ritualTitleEm: 'tenang.',
      ritualSub: 'Disarankan datang 15 menit lebih awal agar proses persiapan berjalan santai.',
      r1T: 'Kedatangan',
      r1D: 'Penyambutan tenang dan handuk dingin/hangat sesuai cuaca.',
      r2T: 'Konsultasi Singkat',
      r2D: 'Penyesuaian tekanan pijat, area fokus, dan aroma minyak.',
      r3T: 'Persiapan Suite',
      r3D: 'Ganti jubah katun lembut dan bilas ringan sebelum sesi.',
      r4T: 'Treatment Utama',
      r4D: 'Sesi perawatan tanpa gangguan sesuai durasi pilihan.',
      r5T: 'Aftercare & Teh',
      r5D: 'Istirahat sejenak di lounge dengan seduhan teh herbal hangat.',
      galEyebrow: 'Galeri',
      galTitleStart: 'Dokumentasi ruang & ',
      galTitleEm: 'detail suasana.',
      galSub: 'Enam foto asli resolusi tajam berformat WebP ringan dalam satu bentuk bingkai lengkung cekung khas Svara Sanctuary.',
      contactEyebrow: 'Kontak & Reservasi',
      contactTitleStart: 'Atur jadwal jeda ',
      contactTitleEm: 'Anda berikutnya.',
      contactDesc: 'Hubungi meja resepsionis melalui WhatsApp atau lengkapi formulir singkat di samping untuk menyiapkan pesan reservasi.',
      cPhoneLab: 'WhatsApp',
      cAddrLab: 'Alamat (Contoh)',
      cHoursLab: 'Jam Buka',
      cHoursVal: 'Setiap hari · 10.00 – 21.00 WIB',
      cIgLab: 'Instagram',
      mapLink: 'Buka di Google Maps',
      formTitle: 'Formulir Reservasi Cepat',
      formLead: 'Validasi di browser dan diteruskan ke WhatsApp resmi (tanpa database/payment gateway).',
      fName: 'Nama Lengkap',
      fPhone: 'Nomor WhatsApp',
      fTreat: 'Pilihan Treatment',
      fDur: 'Durasi',
      fDate: 'Tanggal Kunjungan',
      fMsg: 'Catatan / Permintaan Khusus',
      fSubmit: 'Kirim Reservasi via WA',
      errReq: 'Mohon isi nama lengkap, nomor WhatsApp, dan tanggal kunjungan.',
      okSent: 'Pesan reservasi siap dibuka melalui WhatsApp.',
      footerCopy: '© 2025 Svara Sanctuary — Demo Website Spa & Relaksasi.',
      footerNote: 'Seluruh harga, testimoni, profil terapis, dan kontak bersifat contoh.'
    },
    en: {
      docTitle: 'Svara Sanctuary — Spa & Relaxation (Demo Site)',
      navHome: 'Home',
      navAbout: 'About',
      navTreatments: 'Treatments',
      navGallery: 'Gallery',
      navContact: 'Contact',
      navCta: 'Reserve',
      heroEyebrow: 'Quiet Sanctuary · Spa & Wellness · Demo',
      heroTitleStart: 'Stillness designed to ',
      heroTitleEm: 'restore',
      heroTitleEnd: ' body and mind.',
      heroDesc: 'Restorative massages, mineral body polishes, botanical facials, and warm thermal bathing inside serene graphite stone architecture.',
      heroBtnPrimary: 'View Treatments',
      heroBtnSecondary: 'Reserve via WhatsApp',
      stageCapHero: 'STAGE 01 · THERMAL POOL',
      hs1T: 'Signature Rituals',
      hs1S: 'Basalt Stone & Gua Sha',
      hs2T: 'Private Suites',
      hs2S: 'Unrushed solitude every visit',
      hs3T: 'Full Facilities',
      hs3S: 'Thermal, sauna & tea lounge',
      hs4T: 'Sample Offer',
      hs4S: '10% off your first booking',
      aboutEyebrow: 'About Svara Sanctuary',
      aboutTitleStart: 'A quiet philosophy of ',
      aboutTitleEm: 'measured',
      aboutTitleEnd: ' rest.',
      aboutSub: 'Every room balances softened daylight, cool natural stone, and attentive hands-on care.',
      aboutP1: 'Svara Sanctuary pairs grounded manual therapy with tranquil cobalt and graphite architectural spaces. Hourly guest capacity is intentionally limited so every corner stays unhurried and private.',
      aboutP2: 'All rates, therapist profiles, offers, testimonials, and contact details on this page are sample placeholders ready to be replaced.',
      quoteText: '“Two hours here felt like stepping out of the city entirely. Soft scent, spotless rooms, and completely unhurried care.”',
      quoteCite: 'Rina W. · Guest Reflection (Sample)',
      treatEyebrow: 'Treatment Menu',
      treatTitleStart: 'Curated bodywork & ',
      treatTitleEm: 'rituals.',
      treatSub: 'Filter by category and select any treatment to inspect benefits, duration options, steps, and sample pricing.',
      filterAll: 'All',
      viewDetail: 'Details',
      detailEyebrow: 'Selected Treatment Details',
      dur60: '60 Minutes',
      dur90: '90 Minutes',
      specArea: 'Focus Area',
      specPress: 'Pressure',
      specDur: 'Selected Duration',
      specInc: 'Included',
      specIncVal: 'Robe & Herbal Tea',
      priceSuffix: 'Sample estimated rate · includes robe & herbal tea',
      detailWaBtn: 'Reserve This Session',
      pkgEyebrow: 'Care Packages',
      pkgTitleStart: 'Composed journeys for ',
      pkgTitleEm: 'solo & couple visits.',
      pkgSub: 'Sample package offerings shown below. Final scheduling is confirmed directly via WhatsApp.',
      thPkg: 'Package',
      thDur: 'Duration',
      thInc: 'Included Rituals',
      thPrice: 'Rate (Sample)',
      p1N: 'Quiet Reset (Solo)',
      p1D: '90 Mins',
      p1I: 'Thermal soak + Basalt stone massage + Tea',
      p1P: 'IDR 680,000',
      p2N: 'Svara Couple Suite',
      p2D: '120 Mins',
      p2I: 'Private double suite + Massage + Polish + Lounge',
      p2P: 'IDR 1,450,000',
      p3N: 'Botanical Radiance',
      p3D: '120 Mins',
      p3I: 'Mineral polish + Gua Sha facial + Warm tea',
      p3P: 'IDR 920,000',
      p4N: 'Signature Sanctuary',
      p4D: '150 Mins',
      p4I: 'Thermal + Full massage + Polish + Mini facial',
      p4P: 'IDR 1,280,000',
      teamEyebrow: 'Therapists & Standards',
      teamTitleStart: 'Quiet expertise guided by ',
      teamTitleEm: 'care.',
      teamSub: 'Sample therapist team profiles reflecting our training, hygiene, and guest privacy standards.',
      th1R: 'Lead Body Therapist (Sample)',
      th1N: 'Ayu Prameswari',
      th1D: 'Seven years specializing in slow deep-tissue release and heated volcanic basalt stone rituals.',
      th2R: 'Facial Specialist (Sample)',
      th2N: 'Nadia Kusuma',
      th2D: 'Focused on lymphatic facial flow, gentle gua sha sculpting, and calming botanical skincare.',
      th3R: 'Wellness Host & Hygiene (Sample)',
      th3N: 'Darma Putra',
      th3D: 'Oversees suite sanitization, thermal bath calibration, and serene guest arrival pacing.',
      facEyebrow: 'Spa Facilities',
      facTitleStart: 'Stone, warm water, and ',
      facTitleEm: 'breathing room.',
      facSub: 'Thoughtfully stripped back spaces crafted to quiet visual and acoustic noise.',
      f1K: 'Private Treatment Suites',
      f1V: 'Solo & couple rooms (sample 6 suites)',
      f2K: 'Thermal Soaking Pool',
      f2V: 'Calibrated warm mineral water 37–39°C',
      f3K: 'Sauna & Rain Shower',
      f3V: 'Heat recovery room & stone rain rinse',
      f4K: 'Herbal Tea Lounge',
      f4V: 'Linen daybeds facing the stone garden',
      f5K: 'Amenities',
      f5V: 'Waffle cotton robes, slippers & bath care',
      ritualEyebrow: 'Experience & Ritual',
      ritualTitleStart: 'Five calm stages from arrival to ',
      ritualTitleEm: 'aftercare.',
      ritualSub: 'Arriving 15 minutes prior to your appointment keeps preparation completely unrushed.',
      r1T: 'Arrival',
      r1D: 'Quiet welcome with chilled or warm linen towel.',
      r2T: 'Brief Consultation',
      r2D: 'Align on pressure level, focus areas, and botanical scent.',
      r3T: 'Suite Preparation',
      r3D: 'Change into a fresh cotton robe with a warm rinse.',
      r4T: 'Main Treatment',
      r4D: 'Uninterrupted bodywork paced to your chosen duration.',
      r5T: 'Aftercare & Tea',
      r5D: 'Rest in the garden lounge over warm herbal infusion.',
      galEyebrow: 'Gallery',
      galTitleStart: 'Spaces & quiet ',
      galTitleEm: 'atmosphere.',
      galSub: 'Six lightweight HD WebP photographs framed consistently in Svara Sanctuary’s concave apothecary plaque.',
      contactEyebrow: 'Contact & Reservation',
      contactTitleStart: 'Plan your next hour of ',
      contactTitleEm: 'stillness.',
      contactDesc: 'Message our reception desk on WhatsApp or prepare a quick reservation note using the form.',
      cPhoneLab: 'WhatsApp',
      cAddrLab: 'Address (Sample)',
      cHoursLab: 'Hours',
      cHoursVal: 'Daily · 10:00 – 21:00 WIB',
      cIgLab: 'Instagram',
      mapLink: 'Open in Google Maps',
      formTitle: 'Quick Reservation Form',
      formLead: 'Validated in your browser and prepared for WhatsApp (no database or payment gateway).',
      fName: 'Full Name',
      fPhone: 'WhatsApp Number',
      fTreat: 'Preferred Treatment',
      fDur: 'Duration',
      fDate: 'Preferred Date',
      fMsg: 'Notes / Preferences',
      fSubmit: 'Send Reservation via WA',
      errReq: 'Please enter your name, WhatsApp number, and preferred date.',
      okSent: 'Your reservation message is ready for WhatsApp.',
      footerCopy: '© 2025 Svara Sanctuary — Spa & Relaxation Demo Site.',
      footerNote: 'All rates, testimonials, therapist profiles, and contacts are sample content.'
    }
  };

  var state = {
    lang: 'id',
    category: 'ALL',
    selectedId: TREATMENTS[1].id,
    duration: 90
  };

  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') state.lang = saved;
  } catch (e) {}

  function formatPrice(val) {
    var s = Math.round(val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return state.lang === 'en' ? 'IDR ' + s : 'Rp' + s;
  }

  function buildWa(text) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
  }

  function getSelected() {
    for (var i = 0; i < TREATMENTS.length; i++) {
      if (TREATMENTS[i].id === state.selectedId) return TREATMENTS[i];
    }
    return TREATMENTS[0];
  }

  function renderText() {
    var t = UI[state.lang];
    document.documentElement.lang = state.lang;
    document.title = t.docTitle;

    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute('data-i18n');
      if (k && t[k] !== undefined) els[i].textContent = t[k];
    }

    var btns = document.querySelectorAll('[data-lang-btn]');
    for (var j = 0; j < btns.length; j++) {
      var act = btns[j].getAttribute('data-lang-btn') === state.lang;
      btns[j].classList.toggle('is-active', act);
      btns[j].setAttribute('aria-pressed', act ? 'true' : 'false');
    }

    var notesEl = document.getElementById('field-notes');
    if (notesEl) {
      notesEl.setAttribute(
        'placeholder',
        state.lang === 'en' ? 'Quiet suite, pressure preference...' : 'Permintaan tekanan pijat, aroma favorit...'
      );
    }

    var generalMsg = state.lang === 'en'
      ? 'Hello Svara Sanctuary, I would like to reserve a spa session.'
      : 'Halo Svara Sanctuary, saya ingin menanyakan jadwal reservasi spa.';
    var url = buildWa(generalMsg);
    ['nav-wa-link', 'hero-wa-link', 'contact-wa-link'].forEach(function (id) {
      var node = document.getElementById(id);
      if (node) node.href = url;
    });
  }

  function renderTreatments() {
    var grid = document.getElementById('treatment-grid');
    if (!grid) return;
    var t = UI[state.lang];
    var list = state.category === 'ALL'
      ? TREATMENTS
      : TREATMENTS.filter(function (x) { return x.category === state.category; });

    grid.innerHTML = list.map(function (item) {
      var sel = item.id === state.selectedId;
      return (
        '<button type="button" class="treat-card' + (sel ? ' is-selected' : '') + '" data-treat-id="' + item.id + '">' +
          '<div class="frame-sv-wrap">' +
            '<div class="frame-sv">' +
              '<img src="' + item.image + '" alt="' + item.alt[state.lang] + '" loading="lazy" />' +
            '</div>' +
          '</div>' +
          '<div class="treat-meta-top">' +
            '<span class="treat-cat">' + item.category + '</span>' +
            '<span class="treat-idx">' + item.idx + '</span>' +
          '</div>' +
          '<h3 class="treat-name">' + item.name[state.lang] + '</h3>' +
          '<p class="treat-brief">' + item.brief[state.lang] + '</p>' +
          '<div class="treat-bottom">' +
            '<span class="treat-price tabular">' + formatPrice(item.price60) + '</span>' +
            '<span class="treat-link">' + t.viewDetail + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    var filterBtns = document.querySelectorAll('[data-filter]');
    for (var i = 0; i < filterBtns.length; i++) {
      filterBtns[i].classList.toggle('is-active', filterBtns[i].getAttribute('data-filter') === state.category);
    }

    var cards = grid.querySelectorAll('[data-treat-id]');
    for (var j = 0; j < cards.length; j++) {
      cards[j].addEventListener('click', function () {
        state.selectedId = this.getAttribute('data-treat-id');
        renderTreatments();
        renderDetail();
        var sel = document.getElementById('field-treatment');
        if (sel) sel.value = state.selectedId;
        var det = document.getElementById('detail-treatment');
        if (det) det.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  function renderDetail() {
    var item = getSelected();
    var img = document.getElementById('detail-img');
    var name = document.getElementById('detail-name');
    var cat = document.getElementById('detail-cat');
    var desc = document.getElementById('detail-desc');
    var area = document.getElementById('detail-area');
    var press = document.getElementById('detail-pressure');
    var durEl = document.getElementById('detail-dur');
    var steps = document.getElementById('detail-steps');
    var price = document.getElementById('detail-price');
    var wa = document.getElementById('detail-wa-btn');

    if (img) { img.src = item.image; img.alt = item.alt[state.lang]; }
    if (name) name.textContent = item.name[state.lang];
    if (cat) cat.textContent = item.idx + ' · ' + item.category;
    if (desc) desc.textContent = item.desc[state.lang];
    if (area) area.textContent = item.area[state.lang];
    if (press) press.textContent = item.pressure[state.lang];
    if (durEl) durEl.textContent = state.duration + (state.lang === 'en' ? ' Minutes' : ' Menit');
    if (steps) {
      steps.innerHTML = item.steps[state.lang].map(function (s) {
        return '<li>' + s + '</li>';
      }).join('');
    }
    var amt = state.duration === 90 ? item.price90 : item.price60;
    if (price) price.textContent = formatPrice(amt);

    var dBtns = document.querySelectorAll('[data-duration]');
    for (var i = 0; i < dBtns.length; i++) {
      var act = Number(dBtns[i].getAttribute('data-duration')) === state.duration;
      dBtns[i].classList.toggle('is-active', act);
      dBtns[i].setAttribute('aria-pressed', act ? 'true' : 'false');
    }

    var msg = state.lang === 'en'
      ? 'Hello Svara Sanctuary, I would like to reserve ' + item.name.en + ' (' + state.duration + ' mins, est. ' + formatPrice(amt) + ').'
      : 'Halo Svara Sanctuary, saya ingin reservasi ' + item.name.id + ' (' + state.duration + ' menit, estimasi ' + formatPrice(amt) + ').';
    if (wa) wa.href = buildWa(msg);
  }

  function renderGallery() {
    var grid = document.getElementById('gallery-grid');
    if (!grid) return;
    grid.innerHTML = TREATMENTS.map(function (item) {
      return (
        '<figure class="gallery-item">' +
          '<div class="frame-sv">' +
            '<img src="' + item.image + '" alt="' + item.alt[state.lang] + '" loading="lazy" />' +
          '</div>' +
          '<figcaption>' +
            '<strong>' + item.name[state.lang] + '</strong>' +
            '<span class="tabular">' + item.idx + '</span>' +
          '</figcaption>' +
        '</figure>'
      );
    }).join('');
  }

  function renderFormOptions() {
    var sel = document.getElementById('field-treatment');
    if (!sel) return;
    var val = sel.value || state.selectedId;
    sel.innerHTML = TREATMENTS.map(function (item) {
      return '<option value="' + item.id + '">' + item.name[state.lang] + '</option>';
    }).join('');
    sel.value = val;
  }

  function setLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'id';
    try { localStorage.setItem(STORAGE_KEY, state.lang); } catch (e) {}
    renderText();
    renderTreatments();
    renderDetail();
    renderGallery();
    renderFormOptions();
  }

  function setupEvents() {
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(this.getAttribute('data-lang-btn'));
      });
    });

    document.querySelectorAll('[data-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.category = this.getAttribute('data-filter') || 'ALL';
        renderTreatments();
      });
    });

    document.querySelectorAll('[data-duration]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.duration = Number(this.getAttribute('data-duration')) === 90 ? 90 : 60;
        renderDetail();
      });
    });

    var toggle = document.getElementById('menu-toggle');
    var mobileNav = document.getElementById('mobile-nav');
    if (toggle && mobileNav) {
      var setMenu = function (open) {
        mobileNav.classList.toggle('is-open', open);
        document.documentElement.classList.toggle('menu-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      toggle.addEventListener('click', function () {
        setMenu(!mobileNav.classList.contains('is-open'));
      });
      mobileNav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { setMenu(false); });
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setMenu(false);
      });
      // Harus sama dengan breakpoint di style.css (max-width: 1023px)
      var desktopQuery = window.matchMedia('(min-width: 1024px)');
      var onBreakpoint = function (e) { if (e.matches) setMenu(false); };
      if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', onBreakpoint);
      else desktopQuery.addListener(onBreakpoint);
    }

    var form = document.getElementById('spa-inquiry-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var t = UI[state.lang];
        var name = document.getElementById('field-name').value.trim();
        var phone = document.getElementById('field-phone').value.trim();
        var treatId = document.getElementById('field-treatment').value;
        var dur = document.getElementById('field-dur').value;
        var date = document.getElementById('field-date').value.trim();
        var notes = document.getElementById('field-notes').value.trim();
        var feedback = document.getElementById('form-feedback');

        if (!name || !phone || !date) {
          feedback.className = 'field-error';
          feedback.textContent = t.errReq;
          return;
        }

        var item = TREATMENTS[0];
        for (var i = 0; i < TREATMENTS.length; i++) {
          if (TREATMENTS[i].id === treatId) item = TREATMENTS[i];
        }

        var msg = state.lang === 'en'
          ? 'Hello Svara Sanctuary,\nName: ' + name + '\nWhatsApp: ' + phone + '\nTreatment: ' + item.name.en + '\nDuration: ' + dur + '\nDate: ' + date + '\nNotes: ' + (notes || '-')
          : 'Halo Svara Sanctuary,\nNama: ' + name + '\nWhatsApp: ' + phone + '\nTreatment: ' + item.name.id + '\nDurasi: ' + dur + '\nTanggal: ' + date + '\nCatatan: ' + (notes || '-');

        feedback.className = 'field-success';
        feedback.textContent = t.okSent;
        window.location.href = buildWa(msg);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupEvents();
    setLanguage(state.lang);
  });
})();
