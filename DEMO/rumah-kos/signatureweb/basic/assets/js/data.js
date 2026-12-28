/* ============================================================================
   RUMAH SELA — Data Terpusat & Logika Murni (Bilingual ID / EN)
   Catatan: Seluruh data bisnis (alamat, nomor WA, harga, fasilitas) adalah
   CONTOH DEMO yang wajib diganti dengan data aktual pemilik sebelum publikasi.
   ============================================================================ */

(function (root) {
  'use strict';

  const SITE_CONFIG = {
    brandName: 'Rumah Sela',
    demoDomain: 'https://DOMAIN-FINAL-RUMAHSELA.example',
    whatsappNumber: '6281200000800', // Contoh demo — ganti nomor WA asli
    whatsappDisplay: '+62 812-0000-0800',
    email: 'halo@rumahsela-demo.example',
    instagramHandle: '@rumahsela.hunian',
    instagramUrl: 'https://instagram.com/rumahsela.hunian',
    tiktokHandle: '@rumahsela.kos',
    tiktokUrl: 'https://tiktok.com/@rumahsela.kos',
    mapsUrl: 'https://maps.google.com/?q=-7.7618,110.3765',
    address: 'Jl. Sela Rimbun No. 18, Pogung Lor, Sinduadi, Mlati, Sleman, D.I. Yogyakarta 55284',
    extraOccupantMonthlyFee: 350000,
    carParkingMonthlyFee: 200000,
    motorcycleParkingMonthlyFee: 0,
  };

  // EXACTLY 10 photos in assets/images/
  const GALLERY_PHOTOS = [
    {
      id: 'photo-01',
      file: '01-hero-eksterior.jpg',
      category: 'bangunan',
      caption: {
        id: 'Fasad melengkung Rumah Sela dengan bukaan cahaya alami dan tanaman tropis.',
        en: 'Curved facade of Rumah Sela featuring natural daylight openings and tropical foliage.',
      },
      alt: {
        id: 'Eksterior bangunan Rumah Sela bernuansa putih awan dengan lengkungan dan roster biru kobalt',
        en: 'Exterior facade of Rumah Sela in cloud white plaster with archways and cobalt breeze blocks',
      },
    },
    {
      id: 'photo-02',
      file: '02-kamar-deluxe.jpg',
      category: 'kamar',
      caption: {
        id: 'Kamar Sela Teduh dan Pohon dengan pencahayaan taman langsung dan ranjang queen.',
        en: 'Sela Teduh and Pohon room with direct garden light and a queen-size bed.',
      },
      alt: {
        id: 'Interior kamar kos deluxe Rumah Sela dengan tempat tidur putih aksen biru kobalt dan jendela taman',
        en: 'Deluxe boarding room interior at Rumah Sela with white bedding, cobalt throw, and garden window',
      },
    },
    {
      id: 'photo-03',
      file: '03-kamar-standar.jpg',
      category: 'kamar',
      caption: {
        id: 'Kamar Sela Esensial yang ringkas, rapi, dan memiliki jendela sudut melengkung.',
        en: 'Compact, organized Sela Esensial room featuring a rounded-corner daylight window.',
      },
      alt: {
        id: 'Interior kamar kos standar Rumah Sela dengan ranjang single plus, meja belajar kayu, dan bantal biru kobalt',
        en: 'Standard boarding room interior at Rumah Sela with single-plus bed, wood desk, and cobalt cushion',
      },
    },
    {
      id: 'photo-04',
      file: '04-kamar-mandi.jpg',
      category: 'fasilitas',
      caption: {
        id: 'Kamar mandi bersih dengan sekat kaca, shower hujan, dan ventilasi skylight.',
        en: 'Spotless bathroom with frameless glass shower, rain showerhead, and skylight ventilation.',
      },
      alt: {
        id: 'Kamar mandi modern Rumah Sela keramik putih dengan shower kaca dan aksen grafit',
        en: 'Modern white-tiled bathroom at Rumah Sela with glass rain shower and graphite fixtures',
      },
    },
    {
      id: 'photo-05',
      file: '05-dapur-bersama.jpg',
      category: 'fasilitas',
      caption: {
        id: 'Dapur bersama dengan kompor induksi, kulkas dua pintu, dan meja makan kayu.',
        en: 'Shared kitchen equipped with induction cooktop, dual-door fridge, and oak dining table.',
      },
      alt: {
        id: 'Dapur bersama Rumah Sela menghadap taman dalam dengan backsplash biru kobalt',
        en: 'Shared kitchen at Rumah Sela facing an inner garden with cobalt ceramic backsplash',
      },
    },
    {
      id: 'photo-06',
      file: '06-ruang-bersama-parkir.jpg',
      category: 'fasilitas',
      caption: {
        id: 'Teras duduk komunal melengkung yang terhubung langsung ke area parkir berkanopi.',
        en: 'Curved communal seating terrace opening directly to the covered parking court.',
      },
      alt: {
        id: 'Ruang santai bersama melengkung dengan bantal biru kobalt di samping area parkir berkanopi Rumah Sela',
        en: 'Curved communal lounge with cobalt cushions beside Rumah Sela covered parking',
      },
    },
    {
      id: 'photo-07',
      file: '07-fasad-roster-cobalt.jpg',
      category: 'bangunan',
      caption: {
        id: 'Detail dinding roster biru kobalt yang menjaga sirkulasi udara silang tetap sejuk.',
        en: 'Glazed cobalt breeze-block wall detail maintaining natural cross-ventilation.',
      },
      alt: {
        id: 'Detail fasad roster keramik biru kobalt dan balkon tanaman hijau Rumah Sela',
        en: 'Detail of cobalt glazed breeze-block wall and planted curved balcony at Rumah Sela',
      },
    },
    {
      id: 'photo-08',
      file: '08-sudut-kerja-deluxe.jpg',
      category: 'kamar',
      caption: {
        id: 'Sudut kerja gantung berbahan kayu terang dan lampu baca grafit untuk fokus harian.',
        en: 'Floating light-oak study corner with graphite reading lamp designed for daily focus.',
      },
      alt: {
        id: 'Sudut meja kerja kayu melayang dan lemari putih di dalam kamar Rumah Sela',
        en: 'Floating oak study desk and built-in white wardrobe inside a Rumah Sela bedroom',
      },
    },
    {
      id: 'photo-09',
      file: '09-area-taman-dapur.jpg',
      category: 'fasilitas',
      caption: {
        id: 'Akses pintu kaca geser dari ruang makan menuju taman dalam yang teduh.',
        en: 'Sliding glass access connecting the dining corner directly to the shaded inner garden.',
      },
      alt: {
        id: 'Area makan pagi dekat pintu kaca menghadap taman hijau Rumah Sela',
        en: 'Morning dining corner beside sliding glass doors opening onto the Rumah Sela garden',
      },
    },
    {
      id: 'photo-10',
      file: '10-area-parkir-kanopi.jpg',
      category: 'fasilitas',
      caption: {
        id: 'Area parkir motor dan mobil terbatas di bawah kanopi baja grafit yang rapi.',
        en: 'Organized scooter and limited car parking beneath a matte graphite steel canopy.',
      },
      alt: {
        id: 'Area parkir motor dan mobil berkanopi baja grafit di lingkungan hijau Rumah Sela',
        en: 'Covered scooter and car parking under graphite steel canopies at Rumah Sela',
      },
    },
  ];

  const ROOM_TYPES = [
    {
      id: 'sela-esensial',
      number: '01',
      filterTags: ['all', 'solo', 'shared-bath'],
      bathroomType: 'shared',
      maxOccupants: 1,
      sizeSqm: 14,
      floor: { id: 'Lantai 1 & 2', en: 'Floors 1 & 2' },
      monthlyRate: 1350000,
      sixMonthRate: 7800000,
      annualRate: 14850000,
      deposit: 500000,
      heroPhoto: '03-kamar-standar.jpg',
      galleryPhotos: ['03-kamar-standar.jpg', '04-kamar-mandi.jpg', '05-dapur-bersama.jpg', '09-area-taman-dapur.jpg'],
      name: { id: 'Kamar Sela Esensial', en: 'Sela Esensial Room' },
      tagline: {
        id: 'Ringkas, terang, dan tenang untuk mahasiswa atau pekerja solo.',
        en: 'Compact, bright, and calm for solo students or professionals.',
      },
      summary: {
        id: 'Tata ruang efisien 14 m² dengan jendela sudut melengkung ke taman, meja belajar kayu, dan akses kamar mandi luar bersih (rasio 1 kamar mandi untuk 2 kamar).',
        en: 'Efficient 14 m² layout with a rounded garden-facing window, wooden study desk, and access to a spotless shared bathroom (1 bathroom per 2 rooms).',
      },
      bathroomLabel: { id: 'Kamar Mandi Luar (1:2)', en: 'Shared Bathroom (1:2)' },
      capacityLabel: { id: '1 Penghuni', en: '1 Occupant' },
      bedLabel: { id: 'Single Plus (120 × 200 cm)', en: 'Single Plus (120 × 200 cm)' },
      statusNote: {
        id: 'Tersedia berdasarkan konfirmasi WhatsApp',
        en: 'Available upon WhatsApp confirmation',
      },
      electricityNote: {
        id: 'Token listrik prabayar ditanggung penghuni',
        en: 'Prepaid electricity token paid by tenant',
      },
      amenities: {
        id: [
          'Ranjang single plus & seprai katun putih',
          'Meja kerja kayu & kursi ergonomis',
          'Lemari pakaian 2 pintu & rak dinding',
          'Jendela bukaan lebar dengan tirai blackout',
          'Kipas angin plafon / opsi AC sesuai unit',
          'Akses Wi-Fi fiber & dapur bersama',
          'Kamar mandi luar bersih (shower & air panas)',
          'Parkir motor gratis di area berkanopi',
        ],
        en: [
          'Single-plus bed & white cotton bedding',
          'Wooden study desk & ergonomic chair',
          'Two-door wardrobe & wall shelf',
          'Wide opening window with blackout blinds',
          'Ceiling fan / AC option depending on unit',
          'Fiber Wi-Fi & shared kitchen access',
          'Clean shared bathroom (rain shower & heater)',
          'Complimentary covered scooter parking',
        ],
      },
    },
    {
      id: 'sela-teduh',
      number: '02',
      filterTags: ['all', 'solo', 'ensuite'],
      bathroomType: 'ensuite',
      maxOccupants: 2,
      sizeSqm: 18,
      floor: { id: 'Lantai 1 & 2', en: 'Floors 1 & 2' },
      monthlyRate: 2150000,
      sixMonthRate: 12400000,
      annualRate: 23600000,
      deposit: 750000,
      heroPhoto: '02-kamar-deluxe.jpg',
      galleryPhotos: ['02-kamar-deluxe.jpg', '08-sudut-kerja-deluxe.jpg', '04-kamar-mandi.jpg', '06-ruang-bersama-parkir.jpg'],
      name: { id: 'Kamar Sela Teduh', en: 'Sela Teduh Room' },
      tagline: {
        id: 'Ruang privat berkamar mandi dalam dengan jendela penuh menghadap tanaman hijau.',
        en: 'Private en-suite room with full-height window facing lush courtyard greenery.',
      },
      summary: {
        id: 'Kamar favorit 18 m² dengan AC hemat daya, kamar mandi dalam bersekat kaca, meja kerja melayang, serta pencahayaan alami lembut sepanjang hari.',
        en: 'Signature 18 m² room with inverter AC, glass-partitioned en-suite bathroom, floating study desk, and soft natural daylight throughout the day.',
      },
      bathroomLabel: { id: 'Kamar Mandi Dalam', en: 'Private En-Suite' },
      capacityLabel: { id: '1 Penghuni (opsi +1)', en: '1 Occupant (+1 optional)' },
      bedLabel: { id: 'Queen (160 × 200 cm)', en: 'Queen (160 × 200 cm)' },
      statusNote: {
        id: 'Tersedia berdasarkan konfirmasi WhatsApp',
        en: 'Available upon WhatsApp confirmation',
      },
      electricityNote: {
        id: 'Token listrik prabayar ditanggung penghuni',
        en: 'Prepaid electricity token paid by tenant',
      },
      amenities: {
        id: [
          'Ranjang queen & linen putih + selimut kobalt',
          'AC inverter rendah daya & ventilasi silang',
          'Kamar mandi dalam (shower hujan & water heater)',
          'Meja kerja melayang & lampu baca grafit',
          'Lemari tanam pintu penuh (floor-to-ceiling)',
          'Jendela tinggi menghadap taman dalam',
          'Stopkontak kerja multi-titik & Wi-Fi kencang',
          'Akses penuh dapur, laundry & teras santai',
        ],
        en: [
          'Queen bed with white linen & cobalt throw',
          'Low-watt inverter AC & cross ventilation',
          'En-suite bathroom (rain shower & water heater)',
          'Floating study desk & graphite reading lamp',
          'Floor-to-ceiling built-in wardrobe',
          'Tall window overlooking the inner garden',
          'Multi-point desk outlets & high-speed Wi-Fi',
          'Full access to kitchen, laundry & terrace lounge',
        ],
      },
    },
    {
      id: 'sela-pohon',
      number: '03',
      filterTags: ['all', 'couple', 'ensuite', 'balcony'],
      bathroomType: 'ensuite',
      maxOccupants: 2,
      sizeSqm: 22,
      floor: { id: 'Lantai 2 (Corner)', en: 'Floor 2 (Corner)' },
      monthlyRate: 2750000,
      sixMonthRate: 15900000,
      annualRate: 30200000,
      deposit: 1000000,
      heroPhoto: '07-fasad-roster-cobalt.jpg',
      galleryPhotos: ['07-fasad-roster-cobalt.jpg', '02-kamar-deluxe.jpg', '08-sudut-kerja-deluxe.jpg', '04-kamar-mandi.jpg'],
      name: { id: 'Kamar Sela Pohon', en: 'Sela Pohon Suite' },
      tagline: {
        id: 'Unit sudut terluas dengan balkon tanaman gantung dan sirkulasi udara ganda.',
        en: 'Largest corner suite with a planted balcony ledge and dual-aspect airflow.',
      },
      summary: {
        id: 'Unit 22 m² di lantai dua dengan akses balkon hijau di balik dinding roster biru kobalt, kamar mandi dalam skylight, dan sudut kerja leluasa untuk 1–2 penghuni.',
        en: '22 m² second-floor corner unit with planted balcony beside the cobalt breeze-block wall, skylight en-suite bath, and spacious desk zone for 1–2 occupants.',
      },
      bathroomLabel: { id: 'Kamar Mandi Dalam (Skylight)', en: 'En-Suite Bath (Skylight)' },
      capacityLabel: { id: '1–2 Penghuni', en: '1–2 Occupants' },
      bedLabel: { id: 'Queen (160 × 200 cm)', en: 'Queen (160 × 200 cm)' },
      statusNote: {
        id: 'Unit terbatas — konfirmasi via WhatsApp',
        en: 'Limited units — confirm via WhatsApp',
      },
      electricityNote: {
        id: 'Token listrik prabayar ditanggung penghuni',
        en: 'Prepaid electricity token paid by tenant',
      },
      amenities: {
        id: [
          'Balkon hijau privat dengan tanaman rambat',
          'Ruang sudut 22 m² dengan dua sisi bukaan',
          'Ranjang queen, bantal ganda & seprai katun',
          'AC inverter, lemari tanam & cermin besar',
          'Kamar mandi dalam dengan skylight alami',
          'Meja kerja lebar untuk monitor eksternal',
          'Prioritas slot parkir mobil (sesuai ketersediaan)',
          'Akses penuh dapur, kulkas & ruang komunal',
        ],
        en: [
          'Private planted balcony with trailing greenery',
          '22 m² corner layout with dual-aspect windows',
          'Queen bed, double pillows & cotton bedding',
          'Inverter AC, built-in wardrobe & full mirror',
          'En-suite bathroom with natural skylight',
          'Wide study desk ready for an external monitor',
          'Priority car parking slot (subject to availability)',
          'Full access to kitchen, fridge & communal lounge',
        ],
      },
    },
  ];

  // Pure helper: format Indonesian Rupiah
  function formatIDR(amount) {
    const num = Math.round(Number(amount) || 0);
    return 'Rp ' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  // Pure helper: filter rooms
  function filterRooms(filterKey) {
    const key = filterKey || 'all';
    if (key === 'all') return ROOM_TYPES.slice();
    return ROOM_TYPES.filter(function (room) {
      return room.filterTags.indexOf(key) !== -1;
    });
  }

  // Pure helper: get room by slug/id
  function getRoomById(roomId) {
    const found = ROOM_TYPES.find(function (r) {
      return r.id === roomId;
    });
    return found || ROOM_TYPES[1];
  }

  // Pure helper: rent estimator calculation
  function calculateEstimate(options) {
    const room = getRoomById(options && options.roomId);
    const period = (options && options.period) || 'monthly';
    const occupants = Math.max(1, Math.min(2, Number(options && options.occupants) || 1));
    const includeCarParking = Boolean(options && options.includeCarParking);

    let months = 1;
    let baseRent = room.monthlyRate;
    if (period === 'six') {
      months = 6;
      baseRent = room.sixMonthRate;
    } else if (period === 'annual') {
      months = 12;
      baseRent = room.annualRate;
    }

    const canAddExtra = room.maxOccupants >= 2 && occupants === 2;
    const extraOccupantTotal = canAddExtra ? SITE_CONFIG.extraOccupantMonthlyFee * months : 0;
    const carParkingTotal = includeCarParking ? SITE_CONFIG.carParkingMonthlyFee * months : 0;
    const rentSubtotal = baseRent + extraOccupantTotal + carParkingTotal;
    const deposit = room.deposit;
    const firstPaymentTotal = rentSubtotal + deposit;
    const monthlyEquivalent = Math.round(rentSubtotal / months);
    const savingsVsMonthly = Math.max(0, room.monthlyRate * months - baseRent);

    return {
      roomId: room.id,
      period: period,
      months: months,
      occupants: canAddExtra ? 2 : 1,
      baseRent: baseRent,
      extraOccupantTotal: extraOccupantTotal,
      carParkingTotal: carParkingTotal,
      rentSubtotal: rentSubtotal,
      deposit: deposit,
      firstPaymentTotal: firstPaymentTotal,
      monthlyEquivalent: monthlyEquivalent,
      savingsVsMonthly: savingsVsMonthly,
    };
  }

  // Pure helper: build WhatsApp link
  function buildWhatsAppUrl(message) {
    return 'https://wa.me/' + SITE_CONFIG.whatsappNumber + '?text=' + encodeURIComponent(message || 'Halo Rumah Sela, saya ingin menanyakan ketersediaan kamar.');
  }

  const API = {
    SITE_CONFIG: SITE_CONFIG,
    GALLERY_PHOTOS: GALLERY_PHOTOS,
    ROOM_TYPES: ROOM_TYPES,
    formatIDR: formatIDR,
    filterRooms: filterRooms,
    getRoomById: getRoomById,
    calculateEstimate: calculateEstimate,
    buildWhatsAppUrl: buildWhatsAppUrl,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
  }
  root.RUMAH_SELA_DATA = API;
})(typeof window !== 'undefined' ? window : globalThis);
