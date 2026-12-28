/**
 * Sela Wellness — Seed Data & CMS Local Storage Store
 * Mode: DEMO (localStorage key: sela_wellness_cms_v1)
 */
(function () {
  var STORAGE_KEY = (window.SELA_CONFIG && window.SELA_CONFIG.STORAGE_KEY) || 'sela_wellness_cms_v1';

  var DEFAULT_DATA = {
    version: 1,
    settings: {
      brand: 'Sela Wellness',
      taglineId: 'Ruang jeda untuk tubuh yang kembali ringan.',
      taglineEn: 'A quiet sanctuary where the body remembers stillness.',
      announcementId: 'Musim Hening — Gunakan kode SELA10 untuk potongan 10% pada reservasi ritual pertama Anda.',
      announcementEn: 'Season of Stillness — Apply code SELA10 for 10% off your first sanctuary ritual.',
      announcementActive: true,
      waMain: '6281200001201',
      waSecondary: '6281200001202',
      email: 'halo@contoh-selawellness.id',
      seoTitle: 'Sela Wellness — Holistic Spa & Sanctuary Ubud & Jakarta',
      seoDescription: 'Spa holistik dan sanctuary relaksasi bergaya tropis kontemporer. Pesan ritual pijat, herbal compress, facial botanikal, sauna cedar, dan gift voucher.'
    },
    treatments: [
      {
        id: 'balinese-stillness',
        code: 'TR-01',
        name: 'Balinese Stillness Massage',
        nameEn: 'Balinese Stillness Massage',
        category: 'massage',
        categoryLabel: 'Pijat & Tubuh',
        duration: 90,
        price: 780000,
        image: '03-ritual-pijat-herbal.webp',
        goal: 'tension',
        intensity: 'medium',
        shortId: 'Tekanan lembut hingga sedang dengan minyak hangat sereh dan cendana untuk melepas ketegangan bahu serta punggung.',
        shortEn: 'Flowing palm strokes with warm lemongrass and sandalwood oil to release deep shoulder and back tension.',
        areas: 'Punggung, bahu, leher, lengan, dan telapak kaki',
        steps: [
          'Pencucian kaki dengan air hangat, garam laut, dan irisan jeruk purut (10 menit)',
          'Pijat tubuh menyeluruh dengan teknik akupresur panjang (65 menit)',
          'Kompres handuk hangat herbal dan sesi napas penutup (15 menit)'
        ],
        featured: true,
        popularScore: 98,
        active: true
      },
      {
        id: 'warm-basalt-ritual',
        code: 'TR-02',
        name: 'Volcanic Basalt Stone Ritual',
        nameEn: 'Volcanic Basalt Stone Ritual',
        category: 'herbal',
        categoryLabel: 'Ritual Herbal',
        duration: 120,
        price: 1050000,
        image: '02-ruang-treatment-kayu.webp',
        goal: 'sleep',
        intensity: 'medium',
        shortId: 'Batu basal hangat yang ditempatkan di titik energi tulang belakang dipadukan dengan kompres rempah kukus.',
        shortEn: 'Heated volcanic basalt stones aligned along the spine combined with steamed botanical poultices.',
        areas: 'Tulang belakang, pinggang, bahu, betis, dan pelipis',
        steps: [
          'Ritual uap herbal pembuka dan teh jahe hangat (15 menit)',
          'Terapi batu basal hangat pada garis otot utama (60 menit)',
          'Kompres herbal kukus jahe merah, kunyit, dan daun pandan (30 menit)',
          'Istirahat hening dengan selimut linen hangat (15 menit)'
        ],
        featured: true,
        popularScore: 92,
        active: true
      },
      {
        id: 'botanical-clay-facial',
        code: 'TR-03',
        name: 'Botanical Clay & Gua Sha Facial',
        nameEn: 'Botanical Clay & Gua Sha Facial',
        category: 'facial',
        categoryLabel: 'Perawatan Wajah',
        duration: 75,
        price: 690000,
        image: '04-facial-botanical-glow.webp',
        goal: 'glow',
        intensity: 'gentle',
        shortId: 'Masker tanah liat putih, serum botanikal lokal, serta pijat limfatik giok untuk mengembalikan kilau alami kulit.',
        shortEn: 'White kaolin clay mask, botanical serum, and cooling jade gua sha lymphatic drainage for luminous calm.',
        areas: 'Wajah, rahang, leher, dan tulang selangka',
        steps: [
          'Pembersihan ganda dengan balm chamomile dan uap lembut (15 menit)',
          'Eksfoliasi enzim beras dan masker clay botanikal (25 menit)',
          'Pijat wajah limfatik dengan giok dingin dan minyak tamanu (25 menit)',
          'Toning air mawar dan pelembap pelindung (10 menit)'
        ],
        featured: true,
        popularScore: 89,
        active: true
      },
      {
        id: 'kamboja-body-scrub',
        code: 'TR-04',
        name: 'Kamboja Rice & Sandalwood Polish',
        nameEn: 'Kamboja Rice & Sandalwood Polish',
        category: 'scrub',
        categoryLabel: 'Body Scrub',
        duration: 90,
        price: 740000,
        image: '06-lounge-teh-herbal.webp',
        goal: 'glow',
        intensity: 'medium',
        shortId: 'Lulur lembut dari tepung beras organik, kelopak kamboja, dan serbuk cendana untuk menghaluskan tekstur kulit.',
        shortEn: 'A silky body polish crafted from organic rice flour, frangipani petals, and fine sandalwood powder.',
        areas: 'Seluruh tubuh dan perawatan hidrasi setelah bilas',
        steps: [
          'Dry brushing ringan untuk melancarkan sirkulasi (15 menit)',
          'Aplikasi lulur beras dan cendana ke seluruh tubuh (35 menit)',
          'Bilas air hangat dan baluran body butter almond (25 menit)',
          'Teh herbal sereh hangat di lounge taman (15 menit)'
        ],
        featured: false,
        popularScore: 84,
        active: true
      },
      {
        id: 'sanctuary-couple-suite',
        code: 'TR-05',
        name: 'Sela Sanctuary Couple Ritual',
        nameEn: 'Sela Sanctuary Couple Ritual',
        category: 'couple',
        categoryLabel: 'Couple Suite',
        duration: 150,
        price: 1980000,
        image: '01-hero-sanctuary-pool.webp',
        goal: 'sleep',
        intensity: 'gentle',
        shortId: 'Perjalanan privat untuk dua orang mencakup sauna cedar, pijat aromaterapi pilihan, serta teh rempah di taman tenang.',
        shortEn: 'A private two-guest journey with cedar sauna immersion, bespoke aromatherapy massage, and herbal tea.',
        areas: 'Tubuh penuh, kulit kepala, wajah ringan, dan akses termal privat',
        steps: [
          'Sesi sauna kayu cedar privat dan mandi air hujan (25 menit)',
          'Pijat aromaterapi pilihan dua tamu secara bersamaan (75 menit)',
          'Masker wajah botanikal dingin dan pijat kepala (30 menit)',
          'Hidangan buah musiman dan teh jahe hangat di suite (20 menit)'
        ],
        featured: true,
        popularScore: 95,
        active: true
      },
      {
        id: 'cedar-breath-reset',
        code: 'TR-06',
        name: 'Cedar Heat & Deep Breath Reset',
        nameEn: 'Cedar Heat & Deep Breath Reset',
        category: 'herbal',
        categoryLabel: 'Ritual Herbal',
        duration: 60,
        price: 520000,
        image: '05-sauna-kayu-cedar.webp',
        goal: 'tension',
        intensity: 'deep',
        shortId: 'Kombinasi terapi panas sauna cedar, bilas kontras sejuk, dan pijat fokus leher–bahu bagi Anda dengan jadwal padat.',
        shortEn: 'Focused cedarwood heat therapy, cool rain contrast rinse, and targeted neck-shoulder release.',
        areas: 'Leher, bahu atas, punggung atas, dan sistem pernapasan',
        steps: [
          'Pemanasan tubuh di sauna kayu cedar beraroma eucalyptus (20 menit)',
          'Bilas hujan batu vulkanik hangat-sejuk (10 menit)',
          'Pijat fokus pelepas ketegangan leher dan belikat (30 menit)'
        ],
        featured: false,
        popularScore: 81,
        active: true
      }
    ],
    packages: [
      {
        id: 'pkg-half-day',
        name: 'Half-Day Stillness Escape',
        duration: 180,
        guests: '1 Tamu',
        includes: 'Sauna Cedar 25 mnt, Balinese Stillness 90 mnt, Botanical Facial 60 mnt, Teh & Snack Herbal',
        price: 1580000,
        savings: 'Hemat Rp 230.000'
      },
      {
        id: 'pkg-deep-rest',
        name: 'Deep Rest Evening Ritual',
        duration: 150,
        guests: '1 Tamu',
        includes: 'Volcanic Basalt Stone 120 mnt, Foot Bath Rempah, Aromaterapi Lavender Tidur',
        price: 1190000,
        savings: 'Hemat Rp 140.000'
      },
      {
        id: 'pkg-couple-retreat',
        name: 'Two Souls Sanctuary',
        duration: 180,
        guests: '2 Tamu',
        includes: 'Couple Suite Privat, Sauna Cedar, Pijat 90 mnt, Lulur Kamboja, Lounge Teh Taman',
        price: 2350000,
        savings: 'Hemat Rp 380.000'
      },
      {
        id: 'pkg-monthly-balance',
        name: 'Monthly Balance Series (3x Sesi)',
        duration: 90,
        guests: '1 Tamu (Masa Berlaku 90 Hari)',
        includes: '3× sesi pilihan durasi 90 menit + gratis 1× upgrade minyak botanikal per kunjungan',
        price: 2050000,
        savings: 'Hemat Rp 290.000'
      }
    ],
    addons: [
      { id: 'ao-sauna', name: 'Akses Sauna Kayu Cedar (30 mnt)', duration: 30, price: 180000 },
      { id: 'ao-scalp', name: 'Pijat Kepala & Minyak Kemiri (20 mnt)', duration: 20, price: 150000 },
      { id: 'ao-compress', name: 'Kompres Rempah Kukus Ekstra (20 mnt)', duration: 20, price: 165000 },
      { id: 'ao-foot', name: 'Foot Bath Garam Laut & Reflexology (25 mnt)', duration: 25, price: 175000 }
    ],
    therapists: [
      {
        id: 'ayu-lestari',
        name: 'Ayu Lestari',
        initials: 'AL',
        role: 'Lead Holistic Therapist',
        experience: '11 tahun pengalaman',
        specialty: 'Balinese Stillness, Herbal Compress, Pranatal Gentle Care',
        certifications: 'CIBTAC Holistic Massage · Sertifikasi Herbal Nusantara',
        shift: '09.00 – 18.00',
        location: 'Ubud'
      },
      {
        id: 'raka-wijaya',
        name: 'Raka Wijaya',
        initials: 'RW',
        role: 'Senior Bodywork Specialist',
        experience: '9 tahun pengalaman',
        specialty: 'Deep Tissue Release, Volcanic Basalt Stone, Cedar Reset',
        certifications: 'ITEC Sports & Recovery Bodywork · Breathwork Guide',
        shift: '11.00 – 20.00',
        location: 'Ubud'
      },
      {
        id: 'dewi-kusuma',
        name: 'Dewi Kusuma',
        initials: 'DK',
        role: 'Botanical Esthetician',
        experience: '8 tahun pengalaman',
        specialty: 'Botanical Clay Facial, Gua Sha Limfatik, Skin Barrier Care',
        certifications: 'Diploma Dermal Botanical Care · Facial Lymphatic Method',
        shift: '10.00 – 19.00',
        location: 'Kemang'
      },
      {
        id: 'nadia-santoso',
        name: 'Nadia Santoso',
        initials: 'NS',
        role: 'Ritual & Aromatherapy Curator',
        experience: '7 tahun pengalaman',
        specialty: 'Couple Ritual, Body Polish Kamboja, Blending Minyak Esensial',
        certifications: 'NAHA Aromatherapy Level 2 · Sanctuary Guest Host',
        shift: '12.00 – 21.00',
        location: 'Kemang'
      }
    ],
    facilities: [
      { id: 'fac-pool', name: 'Kolam Termal Batu Basalt', temp: '36–38°C', desc: 'Kolam refleksi dalam ruang bernuansa tenang dengan kelopak kamboja segar dan cahaya langit alami.', image: '01-hero-sanctuary-pool.webp' },
      { id: 'fac-suite', name: 'Private Sanctuary Suites', temp: '24°C', desc: 'Enam ruang treatment kedap suara berbahan kayu jati, linen alami, dan kamar mandi hujan privat.', image: '02-ruang-treatment-kayu.webp' },
      { id: 'fac-sauna', name: 'Sauna Kayu Cedar & Rain Shower', temp: '68–75°C', desc: 'Ruang panas kering berdinding cedar melengkung dengan pancuran air batu vulkanik untuk detoksifikasi ringan.', image: '05-sauna-kayu-cedar.webp' },
      { id: 'fac-tea', name: 'Quiet Botanical Tea Lounge', temp: 'Open-air', desc: 'Area duduk teduh menghadap taman tropis tempat teh jahe hangat, serai, dan pandan diseduh setiap sesi selesai.', image: '06-lounge-teh-herbal.webp' },
      { id: 'fac-apothecary', name: 'Apothecary & Blending Bar', temp: '22°C', desc: 'Sudut konsultasi aroma di mana tamu memilih sendiri minyak dasar dan esensial sebelum ritual dimulai.', image: '03-ritual-pijat-herbal.webp' }
    ],
    videos: [
      { id: 'vid-1', title: 'Suasana Pagi di Kolam Termal Sela', duration: '01:24', poster: '01-hero-sanctuary-pool.webp', note: 'Video pratinjau lokal — ganti dengan URL YouTube/MP4 Anda pada halaman Galeri.' },
      { id: 'vid-2', title: 'Meracik Kompres Rempah & Minyak Cendana', duration: '02:05', poster: '03-ritual-pijat-herbal.webp', note: 'Video pratinjau lokal — ganti dengan embed resmi saat publikasi.' },
      { id: 'vid-3', title: 'Transisi Hangat di Sauna Kayu Cedar', duration: '01:12', poster: '05-sauna-kayu-cedar.webp', note: 'Video pratinjau lokal — siap dihubungkan ke aset hosting Anda.' }
    ],
    vouchers: [
      { code: 'SELA10', title: 'Potongan 10% Reservasi Pertama', type: 'percent', value: 10, minSpend: 500000, quota: 40, used: 14, validUntil: '2026-12-31', active: true },
      { code: 'DAMAI150K', title: 'Potongan Rp 150.000 Paket Ritual', type: 'fixed', value: 150000, minSpend: 1000000, quota: 25, used: 9, validUntil: '2026-09-30', active: true }
    ],
    bookings: [
      {
        code: 'SW-2026-001',
        guestName: 'Rina Prameswari',
        phone: '0812-3456-7801',
        treatmentId: 'balinese-stillness',
        therapistId: 'ayu-lestari',
        date: '2026-12-26',
        time: '10:00',
        duration: 90,
        addons: ['ao-scalp'],
        voucher: 'SELA10',
        total: 837000,
        status: 'Konfirmasi',
        notes: 'Preferensi tekanan sedang di area bahu kanan.'
      },
      {
        code: 'SW-2026-002',
        guestName: 'Bagas Mahendra',
        phone: '0811-2233-4402',
        treatmentId: 'warm-basalt-ritual',
        therapistId: 'raka-wijaya',
        date: '2026-12-26',
        time: '13:00',
        duration: 120,
        addons: [],
        voucher: '',
        total: 1050000,
        status: 'Booking',
        notes: 'Datang 15 menit lebih awal untuk teh penyambut.'
      },
      {
        code: 'SW-2026-003',
        guestName: 'Citra Anindya',
        phone: '0813-9900-5503',
        treatmentId: 'botanical-clay-facial',
        therapistId: 'dewi-kusuma',
        date: '2026-12-26',
        time: '11:00',
        duration: 75,
        addons: ['ao-foot'],
        voucher: '',
        total: 865000,
        status: 'Treatment',
        notes: 'Kulit sensitif terhadap wewangian sitrus kuat.'
      },
      {
        code: 'SW-2026-004',
        guestName: 'Dimas & Laras',
        phone: '0815-6677-8804',
        treatmentId: 'sanctuary-couple-suite',
        therapistId: 'nadia-santoso',
        date: '2026-12-26',
        time: '15:00',
        duration: 150,
        addons: [],
        voucher: 'DAMAI150K',
        total: 1830000,
        status: 'Konfirmasi',
        notes: 'Perayaan ulang tahun pernikahan.'
      },
      {
        code: 'SW-2026-005',
        guestName: 'Maya Wulandari',
        phone: '0817-1234-5605',
        treatmentId: 'kamboja-body-scrub',
        therapistId: 'ayu-lestari',
        date: '2026-12-25',
        time: '14:00',
        duration: 90,
        addons: ['ao-sauna'],
        voucher: '',
        total: 920000,
        status: 'Selesai',
        notes: 'Selesai dengan ulasan positif.'
      }
    ],
    testimonials: [
      { name: 'Rina Prameswari', city: 'Jakarta', treatment: 'Balinese Stillness Massage', rating: 5, text: 'Begitu melangkah melewati koridor batu basal dan mencium aroma sereh hangat, bahu saya langsung terasa turun. Benar-benar ruang jeda yang jarang ditemukan.' },
      { name: 'Hendra Gunawan', city: 'Surabaya', treatment: 'Volcanic Basalt Stone Ritual', rating: 5, text: 'Terapisnya memahami titik lelah punggung saya tanpa perlu banyak instruksi. Setelah kompres herbal selesai, tidur malam saya jauh lebih nyenyak.' },
      { name: 'Citra Anindya', city: 'Bali', treatment: 'Botanical Clay & Gua Sha Facial', rating: 5, text: 'Kulit wajah terasa lebih segar dan tenang tanpa rasa tertarik. Sesi ditutup dengan teh jahe hangat menghadap taman yang sangat damai.' },
      { name: 'Dimas & Laras', city: 'Bandung', treatment: 'Sela Sanctuary Couple Ritual', rating: 5, text: 'Suite privatnya sangat rapi, hening, dan tidak terburu-buru. Salah satu pengalaman spa pasangan terbaik yang pernah kami coba.' }
    ],
    faqs: [
      { q: 'Apakah saya perlu tiba lebih awal sebelum jadwal treatment?', a: 'Kami menyarankan tiba 15–20 menit sebelum sesi dimulai agar Anda sempat menikmati teh penyambut, mengisi kartu preferensi tekanan pijat, dan berganti pakaian dengan santai.' },
      { q: 'Bagaimana sistem pencegahan jadwal bentrok terapis bekerja?', a: 'Setiap kali Anda memilih tanggal, terapis, dan jam, sistem memeriksa durasi treatment beserta tambahan add-on terhadap jadwal aktif terapis tersebut sehingga tidak terjadi pemesanan ganda.' },
      { q: 'Bisakah saya mengganti atau membatalkan reservasi?', a: 'Perubahan jadwal dapat dilakukan tanpa biaya hingga 6 jam sebelum waktu kedatangan dengan menghubungi WhatsApp resepsionis dan menyebutkan kode booking Anda (mis. SW-2026-001).' },
      { q: 'Apakah treatment aman untuk ibu hamil?', a: 'Kami menyediakan penyesuaian posisi bantal dan minyak bebas esensial tajam untuk kehamilan trimester kedua dan ketiga. Mohon informasikan pada kolom catatan reservasi.' },
      { q: 'Berapa lama masa berlaku gift voucher Sela Wellness?', a: 'Gift voucher berlaku selama 6 bulan sejak tanggal penerbitan dan dapat digunakan di cabang Ubud maupun Kemang dengan reservasi terlebih dahulu.' },
      { q: 'Apakah tersedia pilihan tekanan pijat yang bisa disesuaikan?', a: 'Tentu. Sebelum sesi dimulai, terapis akan mengonfirmasi tingkat tekanan (lembut, sedang, atau dalam) serta area tubuh yang ingin difokuskan atau dihindari.' }
    ],
    activityLog: [
      { time: '10:12', text: 'Reservasi SW-2026-001 dikonfirmasi untuk Ayu Lestari (10:00).' },
      { time: '09:40', text: 'Voucher SELA10 digunakan pada reservasi ritual perdana.' },
      { time: '09:05', text: 'Kuota foto galeri terverifikasi: 7 dari 30 slot WebP aktif.' }
    ],
    trash: []
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadStore() {
    if (typeof localStorage === 'undefined') return deepClone(DEFAULT_DATA);
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_DATA));
        return deepClone(DEFAULT_DATA);
      }
      var parsed = JSON.parse(raw);
      return Object.assign(deepClone(DEFAULT_DATA), parsed);
    } catch (e) {
      return deepClone(DEFAULT_DATA);
    }
  }

  function saveStore(data) {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function resetStore() {
    var fresh = deepClone(DEFAULT_DATA);
    saveStore(fresh);
    return fresh;
  }

  window.SelaData = {
    STORAGE_KEY: STORAGE_KEY,
    DEFAULT_DATA: DEFAULT_DATA,
    load: loadStore,
    save: saveStore,
    reset: resetStore
  };
})();
