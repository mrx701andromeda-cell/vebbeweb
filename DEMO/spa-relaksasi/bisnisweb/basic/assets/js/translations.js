/* ==========================================================================
   RUANG HENING — D048 CONFIG, DATA & BILINGUAL DICTIONARY (ID / EN)
   Catatan: Seluruh alamat, kontak, domain, tarif, & profil terapis adalah DATA CONTOH.
   ========================================================================== */

window.RH_CONFIG = {
  brandName: 'Ruang Hening',
  whatsappNumber: '6281200000048', // Nomor contoh demo — ganti dengan nomor resmi
  whatsappDisplay: '+62 812-0000-0048',
  email: 'halo@ruanghening-demo.example',
  addressId: 'Jl. Hening Raya No. 28, Kemang Contoh, Jakarta Selatan 12730',
  addressEn: '28 Hening Raya Street, Sample Kemang, South Jakarta 12730',
  hoursId: 'Buka setiap hari: 10.00–21.00 WIB (Reservasi disarankan)',
  hoursEn: 'Open daily: 10:00–21:00 WIB (Appointment recommended)',
  domain: 'https://www.ruanghening-demo.example',
  mapsUrl: 'https://maps.google.com/?q=-6.260718,106.813301',
  instagram: 'https://instagram.com/ruanghening.demo'
};

window.RH_TREATMENTS = [
  {
    id: 'pijat-aroma-nusantara',
    category: 'massage',
    durationMin: 90,
    price: 420000,
    image: 'assets/images/ruang-massage.jpg',
    gallery: [
      'assets/images/ruang-massage.jpg',
      'assets/images/body-ritual.jpg',
      'assets/images/tea-lounge.jpg'
    ],
    alt: {
      id: 'Ruang pijat aromaterapi Ruang Hening dengan dua ranjang kayu oak dan linen batu kapur',
      en: 'Ruang Hening aromatherapy massage suite with twin oak beds and limestone linen'
    },
    categoryLabel: { id: 'Massage', en: 'Massage' },
    name: { id: 'Pijat Aroma Nusantara', en: 'Archipelago Aroma Massage' },
    area: { id: 'Seluruh Tubuh', en: 'Full Body' },
    pressure: { id: 'Lembut hingga Sedang', en: 'Gentle to Medium' },
    shortDesc: {
      id: 'Tekanan telapak panjang yang menenangkan dipadukan minyak sereh, kenanga, dan cendana.',
      en: 'Flowing palm strokes paired with lemongrass, ylang-ylang, and sandalwood botanical oils.'
    },
    desc: {
      id: 'Dirancang untuk meredakan ketegangan bahu, punggung, dan leher setelah rutinitas padat. Sesi dimulai dengan perendaman kaki herbal hangat dan diakhiri teh jahe pandan di lounge.',
      en: 'Designed to ease tension across the shoulders, back, and neck after demanding weeks. Begins with a warm herbal foot soak and concludes with ginger-pandan tea in the lounge.'
    },
    benefits: {
      id: ['Membantu merilekskan otot tegang', 'Menghadirkan ketenangan napas', 'Melembapkan kulit dengan minyak botani'],
      en: ['Helps ease muscle tension', 'Encourages calmer breathing', 'Hydrates skin with botanical oil']
    },
    steps: {
      id: ['Konsultasi singkat & pemilihan aroma', 'Perendaman kaki bunga & garam mineral', 'Pijat seluruh tubuh 75 menit', 'Waktu istirahat & teh herbal hangat'],
      en: ['Brief consultation & aroma selection', 'Floral & mineral salt foot bath', '75-minute full-body massage', 'Quiet rest & warm herbal tea']
    },
    note: {
      id: 'Informasikan kondisi kulit sensitif, kehamilan, atau cedera sebelum sesi dimulai.',
      en: 'Please inform your therapist of sensitive skin, pregnancy, or injuries before the session.'
    }
  },
  {
    id: 'batu-basal-hangat',
    category: 'massage',
    durationMin: 90,
    price: 485000,
    image: 'assets/images/body-ritual.jpg',
    gallery: [
      'assets/images/body-ritual.jpg',
      'assets/images/ruang-massage.jpg',
      'assets/images/tea-lounge.jpg'
    ],
    alt: {
      id: 'Batu pijat basal vulkanik halus di atas nampan batu kapur dengan mangkuk tembaga herbal',
      en: 'Smooth volcanic basalt massage stones on honed limestone tray with copper herbal bowl'
    },
    categoryLabel: { id: 'Massage', en: 'Massage' },
    name: { id: 'Terapi Batu Basal Hangat', en: 'Warm Basalt Stone Therapy' },
    area: { id: 'Punggung, Bahu & Kaki', en: 'Back, Shoulders & Legs' },
    pressure: { id: 'Sedang hingga Dalam', en: 'Medium to Deep' },
    shortDesc: {
      id: 'Kehangatan batu sungai vulkanik membantu mengendurkan simpul lelah secara bertahap.',
      en: 'Gentle heat from smooth volcanic river stones steadily softens tired knots.'
    },
    desc: {
      id: 'Batu basal halus yang dipanaskan pada suhu nyaman diletakkan di titik utama punggung lalu digunakan dalam gerakan pijat ritmis bersama minyak botani hangat.',
      en: 'Heated basalt stones rest along key back lines before therapists perform rhythmic gliding strokes with warm botanical oils.'
    },
    benefits: {
      id: ['Memberikan rasa hangat menyeluruh', 'Mendukung kenyamanan area punggung bawah', 'Membantu tubuh terasa lebih ringan'],
      en: ['Provides soothing full-body warmth', 'Comforts lower-back stiffness', 'Leaves the body feeling lighter']
    },
    steps: {
      id: ['Pemanasan ringan & inhalasi minyak eukaliptus', 'Aplikasi batu hangat di garis punggung', 'Pijat ritmis lengan & tungkai', 'Kompres handuk hangat & teh'],
      en: ['Warm-up & eucalyptus breath ritual', 'Heated stone placement along the spine', 'Rhythmic arm & leg massage', 'Warm towel compress & tea']
    },
    note: {
      id: 'Suhu batu selalu disesuaikan dengan kenyamanan masing-masing tamu.',
      en: 'Stone temperature is always adjusted to each guest’s personal comfort.'
    }
  },
  {
    id: 'lulur-rempah-limestone',
    category: 'body',
    durationMin: 75,
    price: 360000,
    image: 'assets/images/body-ritual.jpg',
    gallery: [
      'assets/images/body-ritual.jpg',
      'assets/images/couple-bath.jpg',
      'assets/images/tea-lounge.jpg'
    ],
    alt: {
      id: 'Bahan lulur rempah alami dan botol minyak esensial pada baki batu kapur Ruang Hening',
      en: 'Artisanal herbal scrub ingredients and amber oil bottles on limestone tray'
    },
    categoryLabel: { id: 'Body Treatment', en: 'Body Treatment' },
    name: { id: 'Lulur Rempah & Masker Tubuh', en: 'Herbal Polish & Body Wrap' },
    area: { id: 'Seluruh Tubuh', en: 'Full Body' },
    pressure: { id: 'Eksfoliasi Lembut', en: 'Gentle Exfoliation' },
    shortDesc: {
      id: 'Perawatan eksfoliasi ringan dengan beras organik, temugiring, dan masker susu gandum.',
      en: 'Soft exfoliation with milled rice, ginger root, and soothing oat milk wrap.'
    },
    desc: {
      id: 'Membantu mengangkat sel kulit kering sehingga permukaan kulit terasa lebih halus dan lembap. Menggunakan racikan segar tanpa pewangi tajam.',
      en: 'Gently lifts dull dry skin for a smoother, nourished feel using freshly prepared blends free from harsh fragrance.'
    },
    benefits: {
      id: ['Menghaluskan tekstur permukaan kulit', 'Menyegarkan aroma tubuh secara alami', 'Menyiapkan kulit menyerap pelembap'],
      en: ['Smooths surface skin texture', 'Leaves a subtle natural aroma', 'Prepares skin for deep hydration']
    },
    steps: {
      id: ['Dry brushing lembut', 'Lulur rempah seluruh tubuh', 'Baluran masker susu gandum hangat', 'Bilas hangat & losion botani'],
      en: ['Soft dry brushing', 'Full-body herbal polish', 'Warm oat milk wrap', 'Warm rinse & botanical lotion']
    },
    note: {
      id: 'Tersedia opsi scrub ekstra lembut untuk kulit yang mudah kemerahan.',
      en: 'An ultra-gentle scrub blend is available for reactive skin types.'
    }
  },
  {
    id: 'facial-botani-hening',
    category: 'facial',
    durationMin: 60,
    price: 390000,
    image: 'assets/images/ruang-facial.jpg',
    gallery: [
      'assets/images/ruang-facial.jpg',
      'assets/images/body-ritual.jpg',
      'assets/images/tea-lounge.jpg'
    ],
    alt: {
      id: 'Ruang facial tenang dengan kursi batu kapur krem, relung serum botani, dan cahaya pagi',
      en: 'Quiet facial studio with cream limestone chair, curved serum niche, and morning light'
    },
    categoryLabel: { id: 'Facial', en: 'Facial' },
    name: { id: 'Facial Botani Menenangkan', en: 'Calming Botanical Facial' },
    area: { id: 'Wajah, Leher & Bahu Atas', en: 'Face, Neck & Upper Shoulders' },
    pressure: { id: 'Sangat Lembut', en: 'Feather Light' },
    shortDesc: {
      id: 'Pembersihan mendalam lembut, pijat drainase wajah, dan masker hidrasi berbahan alami.',
      en: 'Gentle deep cleansing, facial drainage massage, and botanical hydration mask.'
    },
    desc: {
      id: 'Cocok untuk kulit lelah akibat paparan AC dan aktivitas luar ruang. Tidak menggunakan prosedur invasif; fokus pada keseimbangan kelembapan dan relaksasi otot wajah.',
      en: 'Ideal for fatigued skin exposed to air conditioning and city commutes. Strictly non-invasive, focusing on hydration balance and gentle facial relaxation.'
    },
    benefits: {
      id: ['Membersihkan pori secara lembut', 'Meredakan rasa tegang di rahang & pelipis', 'Memberikan tampilan kulit segar terhidrasi'],
      en: ['Gently purifies skin surface', 'Eases jaw and temple tightness', 'Leaves skin visibly rested and hydrated']
    },
    steps: {
      id: ['Pembersihan ganda & kompres hangat', 'Eksfoliasi enzim lembut', 'Pijat drainase wajah & bahu', 'Masker botani & pelembap pelindung'],
      en: ['Double cleanse & warm compress', 'Gentle enzyme exfoliation', 'Facial & shoulder drainage massage', 'Botanical mask & barrier balm']
    },
    note: {
      id: 'Bukan tindakan medis kulit. Konsultasikan ke dokter untuk kondisi kulit khusus.',
      en: 'Not a medical dermatology procedure. Consult a physician for clinical skin concerns.'
    }
  },
  {
    id: 'ritual-berendam-bunga',
    category: 'ritual',
    durationMin: 120,
    price: 680000,
    image: 'assets/images/couple-bath.jpg',
    gallery: [
      'assets/images/couple-bath.jpg',
      'assets/images/ruang-massage.jpg',
      'assets/images/tea-lounge.jpg'
    ],
    alt: {
      id: 'Bak rendam batu kapur pahat dengan keran tembaga dan dinding keramik hijau hutan',
      en: 'Carved limestone soaking tub with copper fixtures against deep forest green tile wall'
    },
    categoryLabel: { id: 'Ritual', en: 'Ritual' },
    name: { id: 'Ritual Berendam & Pijat', en: 'Botanical Soak & Massage Ritual' },
    area: { id: 'Seluruh Tubuh', en: 'Full Body' },
    pressure: { id: 'Disesuaikan Tamu', en: 'Tailored to Guest' },
    shortDesc: {
      id: 'Rangkaian 2 jam penuh mencakup pijat aroma, lulur halus, dan berendam air hangat bunga.',
      en: 'Two-hour sanctuary journey pairing aroma massage, gentle polish, and floral stone bath.'
    },
    desc: {
      id: 'Ritual unggulan Ruang Hening di suite privat berbak batu kapur. Dirancang agar tamu dapat memutus sejenak kebisingan kota dalam suasana pencahayaan hangat.',
      en: 'Ruang Hening’s signature ritual inside a private limestone soaking suite, crafted to pause city noise under soft candlelit warmth.'
    },
    benefits: {
      id: ['Relaksasi tubuh menyeluruh tanpa terburu-buru', 'Privasi suite penuh selama 2 jam', 'Disertai sajian teh herbal & buah segar'],
      en: ['Unrushed whole-body restoration', 'Full private suite for 2 hours', 'Includes herbal tea & seasonal fruit']
    },
    steps: {
      id: ['Inhalasi aroma & mandi kaki', 'Pijat Aroma Nusantara 60 menit', 'Lulur rempah lembut', 'Berendam batu kapur & sesi teh'],
      en: ['Aroma breath & foot soak', '60-minute Archipelago massage', 'Soft herbal polish', 'Limestone soak & tea lounge']
    },
    note: {
      id: 'Harap konfirmasi reservasi minimal 1 hari sebelumnya untuk persiapan suite berendam.',
      en: 'Please request at least 1 day in advance to allow soaking suite preparation.'
    }
  },
  {
    id: 'jeda-sore-kepala-bahu',
    category: 'ritual',
    durationMin: 60,
    price: 295000,
    image: 'assets/images/tea-lounge.jpg',
    gallery: [
      'assets/images/tea-lounge.jpg',
      'assets/images/ruang-massage.jpg',
      'assets/images/body-ritual.jpg'
    ],
    alt: {
      id: 'Lounge teh relaksasi Ruang Hening dengan sofa hijau hutan modular dan teko tembaga',
      en: 'Ruang Hening tea relaxation lounge with rounded forest green chairs and copper kettle'
    },
    categoryLabel: { id: 'Ritual', en: 'Ritual' },
    name: { id: 'Jeda Kepala, Bahu & Teh', en: 'Head, Neck & Tea Pause' },
    area: { id: 'Kepala, Leher & Punggung Atas', en: 'Scalp, Neck & Upper Back' },
    pressure: { id: 'Lembut Terfokus', en: 'Focused Gentle' },
    shortDesc: {
      id: 'Pilihan singkat 60 menit untuk mengurai lelah layar dan diakhiri seduhan teh hangat.',
      en: 'Compact 60-minute reset targeting screen fatigue, followed by slow herbal tea.'
    },
    desc: {
      id: 'Sangat pas di sela jam kerja atau akhir pekan singkat. Berfokus pada titik lelah leher, bahu atas, pelipis, dan kulit kepala.',
      en: 'Ideal between work commitments or calm weekends, concentrating on neck, upper shoulder, temple, and scalp release.'
    },
    benefits: {
      id: ['Ringkas namun efektif menyegarkan pikiran', 'Menenangkan area tengkuk & pelipis', 'Waktu tenang tanpa gawai di lounge'],
      en: ['Compact yet restorative mental pause', 'Soothes neck and temple tightness', 'Screen-free quiet time in the lounge']
    },
    steps: {
      id: ['Kompres bahu herbal hangat', 'Pijat punggung atas & leher 30 menit', 'Pijat kepala & pelipis 15 menit', 'Sajian teh herbal di lounge'],
      en: ['Warm herbal shoulder compress', '30-minute upper-back & neck massage', '15-minute scalp & temple massage', 'Herbal tea service in the lounge']
    },
    note: {
      id: 'Tidak wajib mengganti pakaian penuh; tersedia kimono katun bersih.',
      en: 'Full undress is optional; clean cotton robes are provided.'
    }
  }
];

window.RH_PACKAGES = [
  {
    id: 'relaxation-escape',
    featured: false,
    duration: '120 Menit',
    durationEn: '120 Minutes',
    price: 690000,
    tag: { id: 'Relaxation', en: 'Relaxation' },
    name: { id: 'Paket Hening Mandiri', en: 'Solo Quiet Escape' },
    desc: {
      id: 'Sesi tunggal yang dirancang untuk memulihkan fokus dan istirahat di hari yang tenang.',
      en: 'Solo session crafted to restore clarity and calm on an unhurried afternoon.'
    },
    items: {
      id: ['Pijat Aroma Nusantara (60 menit)', 'Facial Botani Menenangkan (45 menit)', 'Handuk hangat & aromaterapi pilihan', 'Sajian teh herbal di lounge (15 menit)'],
      en: ['Archipelago Aroma Massage (60 min)', 'Calming Botanical Facial (45 min)', 'Warm towel & chosen aroma blend', 'Herbal tea in lounge (15 min)']
    }
  },
  {
    id: 'signature-sanctuary',
    featured: true,
    duration: '180 Menit',
    durationEn: '180 Minutes',
    price: 980000,
    tag: { id: 'Signature', en: 'Signature' },
    name: { id: 'Ritual Signature Ruang Hening', en: 'Ruang Hening Signature Ritual' },
    desc: {
      id: 'Pengalaman lengkap paling menyeluruh di suite privat dari ujung kepala hingga kaki.',
      en: 'Our most complete private suite experience from head to toe.'
    },
    items: {
      id: ['Mandi kaki herbal & inhalasi', 'Terapi Batu Basal Hangat (75 menit)', 'Lulur Rempah & Masker Tubuh (45 menit)', 'Berendam bunga batu kapur (30 menit)', 'Facial kilat & sajian teh + buah segar'],
      en: ['Herbal foot soak & breath ritual', 'Warm Basalt Stone Therapy (75 min)', 'Herbal Polish & Body Wrap (45 min)', 'Limestone floral soak (30 min)', 'Express facial, tea & seasonal fruit']
    }
  },
  {
    id: 'couple-serenity',
    featured: false,
    duration: '150 Menit / 2 Tamu',
    durationEn: '150 Minutes / 2 Guests',
    price: 1450000,
    tag: { id: 'Couple', en: 'Couple' },
    name: { id: 'Paket Pasangan Serasi', en: 'Couple Serenity Suite' },
    desc: {
      id: 'Suite privat berdua lengkap dengan dua ranjang kayu oak dan bak rendam batu kapur.',
      en: 'Private suite for two featuring twin oak beds and a carved limestone soaking tub.'
    },
    items: {
      id: ['Akses private couple suite penuh', 'Pijat Aroma Nusantara berdua (90 menit)', 'Berendam air hangat bunga bersama (30 menit)', 'Dua cangkir teh herbal & camilan ringan'],
      en: ['Full private couple suite access', 'Dual Archipelago massage (90 min)', 'Shared warm floral bath (30 min)', 'Two cups of herbal tea & light bites']
    }
  }
];

window.RH_THERAPISTS = [
  {
    code: 'SW',
    tone: 'forest',
    name: 'Sari Wulandari (Profil Contoh)',
    role: { id: 'Terapis Senior · Massage', en: 'Senior Therapist · Massage' },
    exp: { id: 'Pengalaman ilustrasi 7+ tahun', en: 'Illustrative 7+ years practice' },
    specialty: { id: 'Pijat Aroma Nusantara & Batu Basal Hangat', en: 'Archipelago Aroma & Warm Basalt Stone' },
    bio: {
      id: 'Mengutamakan ritme tekanan yang stabil dan komunikasi ringan agar tamu mudah merasa aman sepanjang sesi.',
      en: 'Focuses on steady pressure rhythms and gentle check-ins so guests feel fully at ease.'
    }
  },
  {
    code: 'NA',
    tone: 'copper',
    name: 'Nadia Arum (Profil Contoh)',
    role: { id: 'Spesialis Facial & Botani', en: 'Facial & Botanical Specialist' },
    exp: { id: 'Pengalaman ilustrasi 5+ tahun', en: 'Illustrative 5+ years practice' },
    specialty: { id: 'Facial Botani Menenangkan & Lulur Rempah', en: 'Calming Botanical Facial & Body Polish' },
    bio: {
      id: 'Berpengalaman dalam perawatan kulit non-invasif menggunakan bahan alami yang ramah bagi kulit sensitif.',
      en: 'Experienced in non-invasive skin rituals utilizing gentle botanical blends suited to delicate skin.'
    }
  },
  {
    code: 'RM',
    tone: 'limestone',
    name: 'Ratna Maheswari (Profil Contoh)',
    role: { id: 'Koordinator Ritual Suite', en: 'Suite Ritual Coordinator' },
    exp: { id: 'Pengalaman ilustrasi 6+ tahun', en: 'Illustrative 6+ years practice' },
    specialty: { id: 'Ritual Berendam & Paket Pasangan', en: 'Soaking Rituals & Couple Suites' },
    bio: {
      id: 'Menjaga konsistensi kebersihan suite privat, suhu air, pencahayaan, serta alur pelayanan tamu sejak kedatangan.',
      en: 'Oversees private suite hygiene, bath temperature, lighting, and seamless guest flow from arrival.'
    }
  }
];

window.RH_TRANSLATIONS = {
  id: {
    brandSub: 'Spa & Relaksasi',
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      treatments: 'Treatment',
      detail: 'Detail',
      packages: 'Paket',
      therapists: 'Terapis',
      cta: 'Reservasi Demo'
    },
    common: {
      seeDetail: 'Lihat Detail',
      askWa: 'Reservasi via WhatsApp',
      minutes: 'Menit',
      duration: 'Durasi',
      priceSample: 'Tarif Contoh',
      area: 'Area Tubuh',
      pressure: 'Tekanan',
      backToTop: 'Ke atas',
      waFloat: 'Tanya Spa',
      demoNote: 'Catatan: Seluruh alamat, nomor kontak, tarif, profil terapis, dan kutipan pada situs ini adalah data contoh / demo untuk keperluan pratinjau portofolio.'
    },
    home: {
      eyebrow: 'Ruang Relaksasi Privat · Jakarta (Lokasi Contoh)',
      heroTitle: 'Hening Sejenak, Pulihkan Irama Tubuh Anda.',
      heroLead: 'Sebuah ruang spa modern bernuansa hutan dalam, batu kapur hangat, dan sentuhan tembaga lembut. Tanpa tergesa, tanpa bising berlebih.',
      heroCta1: 'Jelajahi Treatment',
      heroCta2: 'Lihat Paket Perawatan',
      block1Tag: 'Konsep',
      block1Title: 'Suite Privat & Bahan Botani',
      block1Desc: 'Setiap sesi dimulai dengan konsultasi singkat, pilihan aroma alami, serta istirahat teh herbal di lounge.',
      block2Tag: 'Promo Ilustrasi',
      block2Title: 'Jeda Hari Kerja — Hemat 15% (Contoh)',
      block2Desc: 'Berlaku Senin–Kamis pukul 10.00–15.00 WIB sesuai konfirmasi jadwal (ketentuan ilustrasi).',
      stripAll: 'Semua Layanan',
      stripMassage: 'Massage',
      stripBody: 'Body Treatment',
      stripFacial: 'Facial',
      stripRitual: 'Ritual',
      featTag: 'Kurasi Unggulan',
      featTitle: 'Treatment Pilihan Tamu',
      featLead: 'Empat sesi terfavorit untuk melepaskan lelah bahu, punggung, hingga pikiran.',
      featLink: 'Semua Treatment',
      benTag: 'Mengapa Ruang Hening',
      benTitle: 'Ritual Tenang Dengan Standar Rapi',
      b1T: 'Linen & Suite Higienis',
      b1D: 'Seluruh linen dan handuk diganti baru untuk setiap tamu di tiap pergantian sesi.',
      b2T: 'Aroma Botani Lembut',
      b2D: 'Racikan minyak esensial alami tanpa wangi sintetis menyengat.',
      b3T: 'Privasi Terjaga',
      b3D: 'Ruang perawatan terpisah dengan peredaman suara dan pencahayaan hangat.',
      b4T: 'Sesi Teh Herbal',
      b4D: 'Setiap layanan mencakup waktu duduk singkat dengan seduhan herbal hangat.',
      quoteTag: 'Catatan Pengalaman (Ilustrasi)',
      quoteText: '“Begitu pintu kayu ditutup, suara jalan raya langsung mereda. Perpaduan air hangat dan teh jahe di akhir sesi membuat bahu terasa jauh lebih ringan.”',
      quoteAuthor: '— Tamu Pratinjau (Kutipan Ilustrasi Demo)',
      ctaTitle: 'Siap Merencanakan Waktu Hening Anda?',
      ctaDesc: 'Ketersediaan slot terapis dikonfirmasi melalui WhatsApp. Pilih layanan terlebih dahulu untuk mendapatkan estimasi durasi dan tarif.',
      ctaBtn: 'Atur Jadwal via WhatsApp'
    },
    about: {
      bc: 'Tentang Spa',
      tag: 'Filosofi Wellness',
      title: 'Ketenangan Adalah Kemewahan Yang Sederhana.',
      lead: 'Ruang Hening lahir dari keinginan menciptakan tempat singgah yang tidak ramai, beraroma alami, dan memperlakukan setiap menit tamu dengan perhatian penuh.',
      p1Title: 'Desain Yang Menenangkan Indra',
      p1Body: 'Pemilihan warna hijau hutan dalam, permukaan batu kapur bertekstur halus, dan aksen tembaga kusam membantu mata beristirahat begitu Anda melangkah masuk.',
      p2Title: 'Bahan Lokal Terkurasi',
      p2Body: 'Kami memprioritaskan racikan sereh, temugiring, kenanga, dan garam mineral ringan. Seluruh klaim manfaat bersifat relaksasi kebugaran, bukan tindakan medis.',
      teamTitle: 'Kenali Tim Terapis & Keahlian',
      teamDesc: 'Lihat profil contoh, pelatihan internal, serta standar kenyamanan dan privasi yang diterapkan pada setiap sesi.',
      teamBtn: 'Halaman Terapis'
    },
    treatments: {
      bc: 'Daftar Treatment',
      tag: 'Menu Layanan',
      title: 'Katalog Perawatan Tubuh & Wajah',
      lead: 'Pilih kategori melalui strip horizontal di bawah untuk menemukan durasi dan karakter perawatan yang paling sesuai.',
      showing: 'Menampilkan',
      items: 'layanan'
    },
    detail: {
      bc: 'Detail Treatment',
      tag: 'Rincian Layanan',
      title: 'Manfaat, Tahapan & Reservasi Demo',
      lead: 'Pilih salah satu treatment untuk melihat durasi, area fokus, langkah perawatan, catatan keamanan, dan formulir permintaan jadwal demo.',
      benefitsTitle: 'Manfaat Relaksasi',
      stepsTitle: 'Langkah Perawatan',
      noteTitle: 'Catatan Layanan',
      formTitle: 'Permintaan Reservasi (Simulasi Demo)',
      fName: 'Nama Lengkap',
      fPhone: 'Nomor WhatsApp',
      fDate: 'Tanggal Pilihan',
      fTime: 'Preferensi Waktu',
      fTime1: 'Pagi (10.00–12.00)',
      fTime2: 'Siang (12.00–16.00)',
      fTime3: 'Sore (16.00–20.00)',
      fSubmit: 'Buat Ringkasan Jadwal',
      fNotice: 'Formulir ini bekerja di sisi browser (tanpa database atau sistem booking otomatis). Setelah tervalidasi, Anda dapat meneruskan ringkasan ke WhatsApp.',
      errMsg: 'Mohon isi nama lengkap, nomor WhatsApp yang valid, dan tanggal pilihan.',
      okTitle: 'Ringkasan permintaan jadwal siap (Demo).',
      okBody: 'Data belum dikirim otomatis ke server. Klik tautan WhatsApp di bawah untuk melanjutkan konfirmasi slot.'
    },
    packages: {
      bc: 'Paket Perawatan',
      tag: 'Kurasi Bundling',
      title: 'Paket Couple, Relaxation & Signature',
      lead: 'Rangkaian lengkap dalam satu kunjungan dengan durasi lebih lega dan sajian teh herbal di lounge.',
      termsTitle: 'Ketentuan & Informasi Penting',
      t1: 'Seluruh tarif paket di atas adalah data contoh dan dapat berubah sesuai kebijakan resmi pengelola.',
      t2: 'Ketersediaan suite pasangan atau bak rendam batu kapur memerlukan konfirmasi minimal 1 hari sebelumnya.',
      t3: 'Harap tiba 10–15 menit sebelum jadwal agar sesi konsultasi aroma tidak mengurangi waktu perawatan.',
      faqTitle: 'Pertanyaan Umum',
      q1: 'Apakah bisa memilih tekanan pijat sesuai selera?',
      a1: 'Tentu. Terapis akan menanyakan preferensi tekanan (lembut, sedang, atau fokus dalam) sebelum perawatan dimulai.',
      q2: 'Apakah paket couple harus dilakukan oleh pasangan?',
      a2: 'Tidak. Private couple suite dapat digunakan oleh pasangan, sahabat, maupun anggota keluarga (maksimal 2 tamu).',
      q3: 'Bagaimana cara mengubah atau membatalkan jadwal?',
      a3: 'Hubungi WhatsApp pengelola minimal 4 jam sebelum waktu sesi yang telah dikonfirmasi.',
      mapTitle: 'Lokasi & Kontak (Contoh)',
      openMaps: 'Buka Google Maps'
    },
    therapists: {
      bc: 'Terapis & Keahlian',
      tag: 'Standar Profesional',
      title: 'Sentuhan Terlatih, Privasi Terjaga.',
      lead: 'Seluruh profil di bawah adalah contoh representasi tim terapis. Ganti dengan nama, pelatihan, dan sertifikasi aktual sebelum publikasi.',
      stdTitle: 'Standar Layanan Ruang Hening',
      s1T: 'Kebersihan Suite & Alat',
      s1D: 'Pergantian linen sekali pakai per sesi serta pembersihan permukaan batu dan wadah minyak setiap selesai digunakan.',
      s2T: 'Etika & Kenyamanan Tamu',
      s2D: 'Pendampingan sopan dengan teknik draping tertutup yang menjaga privasi tubuh sepanjang sesi.',
      s3T: 'Pelatihan Internal Berkala',
      s3D: 'Sesi penyegaran teknik relaksasi dan komunikasi tamu secara berkala (tidak mengklaim lisensi medis).',
      contactTitle: 'Hubungi & Lokasi Spa (Contoh)'
    },
    footer: {
      desc: 'Spa & relaksasi modern berpalet hutan dalam, batu kapur, dan tembaga lembut. Data kontak, alamat, tarif, dan profil pada pratinjau ini bersifat contoh.',
      navTitle: 'Navigasi',
      infoTitle: 'Layanan',
      contactTitle: 'Kontak (Contoh)',
      copy: '© 2026 Ruang Hening. Hak cipta dilindungi.',
      preview: 'Pratinjau Statis · Data Contoh'
    }
  },
  en: {
    brandSub: 'Spa & Relaxation',
    nav: {
      home: 'Home',
      about: 'About',
      treatments: 'Treatments',
      detail: 'Detail',
      packages: 'Packages',
      therapists: 'Therapists',
      cta: 'Demo Booking'
    },
    common: {
      seeDetail: 'View Detail',
      askWa: 'Book via WhatsApp',
      minutes: 'Minutes',
      duration: 'Duration',
      priceSample: 'Sample Rate',
      area: 'Focus Area',
      pressure: 'Pressure',
      backToTop: 'Back to top',
      waFloat: 'Inquire',
      demoNote: 'Note: All addresses, contacts, rates, therapist profiles, and quotes on this site are sample/demo data for portfolio preview.'
    },
    home: {
      eyebrow: 'Private Sanctuary · Jakarta (Sample Location)',
      heroTitle: 'Pause Quietly, Restore Your Body’s Rhythm.',
      heroLead: 'A modern wellness sanctuary in deep forest green, honed limestone, and muted copper. Unhurried, warm, and shielded from city rush.',
      heroCta1: 'Explore Treatments',
      heroCta2: 'View Packages',
      block1Tag: 'Concept',
      block1Title: 'Private Suites & Botanicals',
      block1Desc: 'Every session opens with a brief consultation, chosen natural aroma, and slow herbal tea in the lounge.',
      block2Tag: 'Sample Offer',
      block2Title: 'Weekday Pause — 15% Off (Sample)',
      block2Desc: 'Available Mon–Thu, 10:00–15:00 WIB upon schedule confirmation (illustrative terms).',
      stripAll: 'All Services',
      stripMassage: 'Massage',
      stripBody: 'Body Treatment',
      stripFacial: 'Facial',
      stripRitual: 'Ritual',
      featTag: 'Curated Highlights',
      featTitle: 'Guest-Favorite Treatments',
      featLead: 'Four signature sessions to ease shoulder, back, and mental fatigue.',
      featLink: 'All Treatments',
      benTag: 'Why Ruang Hening',
      benTitle: 'Quiet Rituals, Careful Standards',
      b1T: 'Fresh Linens & Hygiene',
      b1D: 'All bed linens and towels are replaced fresh for every single guest.',
      b2T: 'Gentle Botanical Scents',
      b2D: 'Natural essential oil blends free from harsh synthetic perfume.',
      b3T: 'Protected Privacy',
      b3D: 'Dedicated private rooms with soft acoustics and warm lighting.',
      b4T: 'Herbal Tea Ritual',
      b4D: 'Every visit includes slow quiet time with warm herbal infusions.',
      quoteTag: 'Experience Note (Illustrative)',
      quoteText: '“Once the timber door closes, traffic disappears. Warm water and ginger tea at the end leave the shoulders remarkably lighter.”',
      quoteAuthor: '— Preview Guest (Illustrative Demo Quote)',
      ctaTitle: 'Ready To Plan Your Quiet Hour?',
      ctaDesc: 'Therapist slots are confirmed via WhatsApp. Pick a treatment first to check duration and sample rates.',
      ctaBtn: 'Arrange via WhatsApp'
    },
    about: {
      bc: 'About Spa',
      tag: 'Wellness Philosophy',
      title: 'Stillness Is A Simple Luxury.',
      lead: 'Ruang Hening was created as an uncrowded retreat scented with botanicals where every guest minute receives calm attention.',
      p1Title: 'Design That Rests The Senses',
      p1Body: 'Deep forest walls, honed limestone surfaces, and muted copper glow allow your eyes to unwind the moment you step inside.',
      p2Title: 'Curated Local Ingredients',
      p2Body: 'We favor lemongrass, ginger root, ylang-ylang, and gentle mineral salts. All benefits are restorative wellness claims, never medical procedures.',
      teamTitle: 'Meet Our Therapists & Craft',
      teamDesc: 'Explore sample profiles, internal training practices, and hygiene standards guiding every session.',
      teamBtn: 'Therapists Page'
    },
    treatments: {
      bc: 'Treatments',
      tag: 'Service Menu',
      title: 'Body & Facial Treatment Catalog',
      lead: 'Use the horizontal category strip below to find the duration and style that fits your day.',
      showing: 'Showing',
      items: 'treatments'
    },
    detail: {
      bc: 'Treatment Detail',
      tag: 'Service Specs',
      title: 'Benefits, Steps & Demo Request',
      lead: 'Choose any treatment to inspect duration, focus area, ritual steps, service notes, and the client-side booking simulator.',
      benefitsTitle: 'Relaxation Benefits',
      stepsTitle: 'Treatment Sequence',
      noteTitle: 'Service Notes',
      formTitle: 'Reservation Inquiry (Demo Simulation)',
      fName: 'Full Name',
      fPhone: 'WhatsApp Number',
      fDate: 'Preferred Date',
      fTime: 'Time Preference',
      fTime1: 'Morning (10:00–12:00)',
      fTime2: 'Midday (12:00–16:00)',
      fTime3: 'Evening (16:00–20:00)',
      fSubmit: 'Create Schedule Summary',
      fNotice: 'This form operates client-side only (no database or automated booking). Once validated, send your summary via WhatsApp.',
      errMsg: 'Please enter your full name, a valid WhatsApp number, and a preferred date.',
      okTitle: 'Schedule summary ready (Demo).',
      okBody: 'Nothing is sent automatically to a server. Click the WhatsApp link below to confirm availability.'
    },
    packages: {
      bc: 'Packages',
      tag: 'Curated Bundles',
      title: 'Couple, Relaxation & Signature Packages',
      lead: 'Extended journeys in one unhurried visit complete with warm herbal tea in the lounge.',
      termsTitle: 'Terms & Helpful Notes',
      t1: 'All package rates shown are sample placeholders and subject to official confirmation.',
      t2: 'Couple suite and limestone bath bookings require confirmation at least 1 day in advance.',
      t3: 'Please arrive 10–15 minutes early so consultation does not shorten your treatment time.',
      faqTitle: 'Frequently Asked Questions',
      q1: 'Can I request my preferred massage pressure?',
      a1: 'Yes. Your therapist checks pressure preferences (gentle, medium, or deeper focus) prior to starting.',
      q2: 'Is the couple suite only for romantic couples?',
      a2: 'Not at all. Two friends or family members are equally welcome in our private twin-bed suite.',
      q3: 'How do I reschedule or cancel?',
      a3: 'Please notify our WhatsApp desk at least 4 hours prior to your confirmed appointment.',
      mapTitle: 'Location & Contact (Sample)',
      openMaps: 'Open Google Maps'
    },
    therapists: {
      bc: 'Therapists & Craft',
      tag: 'Professional Standards',
      title: 'Trained Hands, Thoughtful Privacy.',
      lead: 'Profiles below are illustrative placeholders. Replace with real therapist names, training, and verified credentials before launch.',
      stdTitle: 'Ruang Hening Service Standards',
      s1T: 'Suite & Tool Hygiene',
      s1D: 'Fresh linens per guest and careful sanitizing of limestone trays and oil vessels between sessions.',
      s2T: 'Guest Etiquette & Comfort',
      s2D: 'Courteous guidance with proper draping protocols preserving privacy throughout every treatment.',
      s3T: 'Ongoing Technique Practice',
      s3D: 'Periodic internal refreshers in relaxation techniques and guest communication (non-medical).',
      contactTitle: 'Contact & Spa Location (Sample)'
    },
    footer: {
      desc: 'Modern spa & relaxation sanctuary in deep forest, limestone, and muted copper. Contact details, rates, and profiles in this preview are sample data.',
      navTitle: 'Navigation',
      infoTitle: 'Services',
      contactTitle: 'Contact (Sample)',
      copy: '© 2026 Ruang Hening. All rights reserved.',
      preview: 'Static Preview · Sample Data'
    }
  }
};
