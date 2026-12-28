/**
 * RUMAH EMBUN — Database Demo Lokal (localStorage) Dwibahasa ID/EN
 * Seluruh angka, alamat, tarif, ulasan, dan jadwal merupakan data CONTOH (DEMO).
 */
(function () {
  const STORAGE_KEY = 'rumah_embun_cms_v1';
  const PHOTO_QUOTA_MAX = 30;

  const DEFAULT_DATA = {
    meta: {
      mode: 'demo',
      photoQuotaMax: PHOTO_QUOTA_MAX,
      updatedAt: '2026-04-12'
    },
    villa: {
      name: 'Rumah Embun',
      legalName: 'Rumah Embun Sanctuary (Contoh)',
      tagline: {
        id: 'Retret Tropis di Tepi Kabut Lembah',
        en: 'A Tropical Sanctuary Along the Misty Valley'
      },
      description: {
        id: 'Empat paviliun villa privat dari kayu jati dan batu kapur alam yang menghadap terasering hijau dan kabut pagi dataran tinggi (Contoh Lokasi: Ubud Utara, Bali).',
        en: 'Four private teakwood and natural limestone villa pavilions overlooking emerald terraces and highland morning mist (Illustrative Location: North Ubud, Bali).'
      },
      phone: '+62 361 555 0198 (Contoh)',
      whatsapp: '6281234567890',
      email: 'halo@contoh-rumahembun.id',
      address: 'Jl. Lembah Tirta No. 14, Keliki, Ubud Utara, Bali 80561 (Alamat Contoh)',
      hours: {
        id: 'Resepsionis & Butler: 07.00–22.00 WITA · Check-in 14.00 · Check-out 12.00',
        en: 'Concierge & Butler: 07:00–22:00 WITA · Check-in 14:00 · Check-out 12:00'
      },
      coords: { lat: -8.4631, lng: 115.2634 },
      socials: {
        instagram: 'https://instagram.com/contoh-rumahembun',
        youtube: 'https://youtube.com/@contoh-rumahembun',
        pinterest: 'https://pinterest.com/contoh-rumahembun'
      },
      seo: {
        siteUrl: 'https://domain-villa-anda.com',
        defaultTitle: 'Rumah Embun — Villa Tropis Privat & Retret Lembah (Contoh)',
        defaultDesc: 'Empat paviliun villa privat berkolam renang infinity dengan pemandangan kabut lembah, layanan sarapan terapung, antar-jemput bandara, dan reservasi langsung.'
      }
    },
    announcement: {
      active: true,
      text: {
        id: 'Penawaran Musim Hijau (Contoh): Diskon 15% untuk menginap minimal 3 malam termasuk sarapan pagi.',
        en: 'Green Season Offer (Sample): 15% off stays of 3 nights or more including daily breakfast.'
      },
      linkLabel: { id: 'Lihat Promo', en: 'View Offer' },
      linkUrl: 'pages/penawaran-khusus.html',
      startDate: '2026-01-01',
      endDate: '2026-12-31'
    },
    kpis: [
      { value: '4', label: { id: 'Paviliun Privat', en: 'Private Pavilions' }, note: { id: 'Data Contoh', en: 'Sample' } },
      { value: '185 m²', label: { id: 'Luas Rata-Rata', en: 'Average Area' }, note: { id: 'Termasuk Taman', en: 'Incl. Garden' } },
      { value: '4.9/5', label: { id: 'Rating Tamu', en: 'Guest Rating' }, note: { id: '86 Ulasan Contoh', en: '86 Sample Reviews' } },
      { value: '25 mnt', label: { id: 'Dari Pusat Ubud', en: 'From Ubud Center' }, note: { id: 'Estimasi Contoh', en: 'Illustrative' } }
    ],
    seasonalRates: [
      { id: 'low', name: { id: 'Musim Tenang', en: 'Calm Season' }, months: { id: 'Feb – Mei & Okt – Nov', en: 'Feb – May & Oct – Nov' }, multiplier: 1.0, minNights: 1 },
      { id: 'high', name: { id: 'Musim Libur', en: 'High Season' }, months: { id: 'Jun – Sep & Akhir Pekan', en: 'Jun – Sep & Weekends' }, multiplier: 1.2, minNights: 2 },
      { id: 'peak', name: { id: 'Puncak Akhir Tahun', en: 'Peak Festive Season' }, months: { id: '20 Des – 5 Jan', en: 'Dec 20 – Jan 5' }, multiplier: 1.4, minNights: 3 }
    ],
    units: [
      {
        id: 'u1', slug: 'villa-kabut-pagi', status: 'published', featured: true,
        name: { id: 'Villa Kabut Pagi', en: 'Morning Mist Villa' },
        category: 'pasangan',
        bedrooms: 1, bathrooms: 1, maxGuests: 2, areaSqm: 145,
        baseRate: 3200000, minNights: 1,
        pool: { id: 'Infinity Pool Privat 8 m × 3,5 m', en: 'Private Infinity Pool 8 m × 3.5 m' },
        view: { id: 'Terasering Sawah & Lembah Kabut', en: 'Rice Terrace & Misty Valley' },
        summary: {
          id: 'Paviliun satu kamar tidur paling intim di tepi tebing barat dengan dek kayu menghadap kabut pagi.',
          en: 'Our most intimate one-bedroom pavilion perched on the western ridge with a timber deck facing morning fog.'
        },
        description: {
          id: 'Dirancang khusus untuk pasangan yang mendambakan ketenangan penuh. Tempat tidur kanopi kayu jati menghadap langsung ke pintu kaca geser setinggi langit-langit, kamar mandi semi-terbuka dengan bak batu sungai, dan kolam renang infinity berbatu hijau Sukabumi.',
          en: 'Tailored for couples seeking complete stillness. A teak canopy bed opens through floor-to-ceiling sliding glass doors to the terrace, paired with a semi-outdoor river-stone tub and green Sukabumi stone infinity pool.'
        },
        layout: [
          { id: 'Kamar tidur utama king canopy dengan linen organik', en: 'King canopy master bedroom with organic linen' },
          { id: 'Kamar mandi semi-terbuka dengan bak rendam batu alam', en: 'Semi-outdoor bathroom with river-stone soaking tub' },
          { id: 'Dek kayu pribadi & kursi santai tepi kolam', en: 'Private timber deck & poolside loungers' },
          { id: 'Pantry mini dengan mesin espresso & teh herbal lokal', en: 'Compact pantry with espresso machine & herbal tea' }
        ],
        image: '01-hero-villa-embun.webp',
        gallery: ['01-hero-villa-embun.webp', '02-paviliun-kamar-utama.webp', '05-kamar-mandi-terbuka.webp'],
        bookedRanges: [
          { start: '2026-12-26', end: '2026-12-29', label: 'RE-2026-002' },
          { start: '2027-01-03', end: '2027-01-05', label: 'RE-2026-006' }
        ],
        cleaningDates: ['2026-12-30']
      },
      {
        id: 'u2', slug: 'villa-lembah-pakis', status: 'published', featured: true,
        name: { id: 'Villa Lembah Pakis', en: 'Fern Valley Villa' },
        category: 'pasangan',
        bedrooms: 1, bathrooms: 1, maxGuests: 3, areaSqm: 165,
        baseRate: 3650000, minNights: 1,
        pool: { id: 'Kolam Taman Hangat 9 m × 4 m', en: 'Heated Garden Pool 9 m × 4 m' },
        view: { id: 'Taman Pakis Tropis & Aliran Sungai', en: 'Tropical Fern Garden & Creek' },
        summary: {
          id: 'Suasana rimbun di bawah kanopi pohon kamboja dengan ruang duduk terbuka dan bak mandi berpagar batu kapur.',
          en: 'Nestled beneath frangipani canopies with an open-air lounge and limestone-walled garden bath.'
        },
        description: {
          id: 'Mengutamakan kedekatan dengan taman tropis. Dinding kaca besar menghubungkan kamar tidur dan dek kayu, lengkap dengan sofa santai panjang untuk membaca sambil mendengar suara aliran air lembah.',
          en: 'Celebrating closeness to the tropical garden. Expansive glass walls connect bedroom and deck, complemented by a generous daybed for quiet reading overlooking the valley stream.'
        },
        layout: [
          { id: 'Suite tidur luas dengan opsi tambahan 1 daybed tamu', en: 'Spacious sleeping suite with optional 1 extra daybed' },
          { id: 'Ruang baca terbuka menghadap taman pakis privat', en: 'Open reading terrace facing private fern garden' },
          { id: 'Kamar mandi luar ruang dengan shower hujan kuningan', en: 'Outdoor bath courtyard with brushed brass rain shower' },
          { id: 'Kolam taman batu alam berpemanas lembut', en: 'Gently heated natural stone garden pool' }
        ],
        image: '02-paviliun-kamar-utama.webp',
        gallery: ['02-paviliun-kamar-utama.webp', '03-kolam-renang-taman.webp', '05-kamar-mandi-terbuka.webp'],
        bookedRanges: [
          { start: '2026-12-24', end: '2026-12-27', label: 'RE-2026-003' }
        ],
        cleaningDates: ['2026-12-28']
      },
      {
        id: 'u3', slug: 'villa-teras-batu', status: 'published', featured: true,
        name: { id: 'Villa Teras Batu', en: 'Stone Terrace Villa' },
        category: 'keluarga',
        bedrooms: 2, bathrooms: 2, maxGuests: 4, areaSqm: 210,
        baseRate: 4850000, minNights: 2,
        pool: { id: 'Infinity Pool Keluarga 12 m × 4 m', en: 'Family Infinity Pool 12 m × 4 m' },
        view: { id: 'Panorama Bukit & Kolam Utama', en: 'Ridge Panorama & Pool Deck' },
        summary: {
          id: 'Dua kamar tidur terhubung oleh ruang makan terbuka beratap bambu tinggi—nyaman untuk keluarga kecil.',
          en: 'Two bedrooms connected by a vaulted bamboo open-air dining pavilion—ideal for small families.'
        },
        description: {
          id: 'Menyatukan privasi dua suite tidur dengan kebersamaan di ruang keluarga luas bermeja makan kayu solid untuk 6 orang. Dilengkapi dapur lengkap apabila Anda memesan layanan chef privat.',
          en: 'Balances privacy across two bedroom suites with a welcoming living and dining pavilion seating six. Equipped with a full kitchen ready for private chef dining.'
        },
        layout: [
          { id: '2 kamar tidur king & twin dengan kamar mandi dalam', en: '2 bedrooms (king & twin) with en-suite bathrooms' },
          { id: 'Ruang tamu & meja makan jati terbuka kapasitas 6 orang', en: 'Open-air living room & 6-seat teak dining pavilion' },
          { id: 'Dapur bersih lengkap untuk persiapan chef privat', en: 'Full pantry & kitchen prepared for private chef service' },
          { id: 'Kolam infinity 12 m dengan area duduk dangkal', en: '12 m infinity pool with shallow lounging step' }
        ],
        image: '04-ruang-tamu-terbuka.webp',
        gallery: ['04-ruang-tamu-terbuka.webp', '03-kolam-renang-taman.webp', '02-paviliun-kamar-utama.webp'],
        bookedRanges: [
          { start: '2026-12-30', end: '2027-01-02', label: 'RE-2026-001' }
        ],
        cleaningDates: ['2027-01-03']
      },
      {
        id: 'u4', slug: 'villa-langit-utara', status: 'published', featured: true,
        name: { id: 'Villa Langit Utara', en: 'Northern Sky Residence' },
        category: 'keluarga',
        bedrooms: 3, bathrooms: 3, maxGuests: 6, areaSqm: 265,
        baseRate: 6900000, minNights: 2,
        pool: { id: 'Kolam Panoramik 14 m × 4,5 m', en: 'Panoramic Pool 14 m × 4.5 m' },
        view: { id: 'Pemandangan 180° Lembah & Gunung', en: '180° Valley & Highland Vista' },
        summary: {
          id: 'Kediaman utama tiga kamar di titik tertinggi lahan dengan teras makan senja dan dapur penuh.',
          en: 'Our flagship three-bedroom residence at the highest ridge with a lantern terrace and full kitchen.'
        },
        description: {
          id: 'Pilihan utama untuk kumpul keluarga besar maupun retret eksekutif privat. Memiliki dua lantai berstruktur kayu jati dan batu alam, kolam renang terpanjang di properti, serta teras makan menghadap lautan kabut senja.',
          en: 'Our signature residence for multigenerational gatherings or intimate executive retreats. Features timber-and-limestone architecture, our longest infinity pool, and a sunset lantern dining terrace.'
        },
        layout: [
          { id: '3 suite kamar tidur berpandangan lembah penuh', en: '3 valley-facing en-suite bedrooms' },
          { id: 'Teras makan senja beratap kayu & lentera kuningan', en: 'Covered timber sunset dining terrace with brass lanterns' },
          { id: 'Ruang keluarga akustik nyaman untuk berkumpul', en: 'Spacious open living salon designed for quiet gatherings' },
          { id: 'Akses parkir privat untuk 2 kendaraan', en: 'Private gated parking for 2 vehicles' }
        ],
        image: '03-kolam-renang-taman.webp',
        gallery: ['03-kolam-renang-taman.webp', '06-sarapan-teras-senja.webp', '04-ruang-tamu-terbuka.webp', '05-kamar-mandi-terbuka.webp'],
        bookedRanges: [],
        cleaningDates: ['2026-12-27']
      }
    ],
    facilities: [
      {
        id: 'f1', code: '01', image: '03-kolam-renang-taman.webp',
        title: { id: 'Kolam Renang Batu Sukabumi', en: 'Sukabumi Stone Infinity Pool' },
        summary: { id: 'Setiap unit memiliki kolam privat berair lembut menghadap langsung ke lembah hijau.', en: 'Every pavilion features a private mineral-filtered infinity pool overlooking the valley.' }
      },
      {
        id: 'f2', code: '02', image: '04-ruang-tamu-terbuka.webp',
        title: { id: 'Paviliun Keluarga & Dapur', en: 'Open Living Pavilion & Kitchen' },
        summary: { id: 'Sirkulasi udara alami, furnitur kayu jati solid, serta dapur bersih untuk makan malam privat.', en: 'Cross-ventilated timber salon with solid teak furnishings and a full kitchen for private dining.' }
      },
      {
        id: 'f3', code: '03', image: '05-kamar-mandi-terbuka.webp',
        title: { id: 'Bak Batu Sungai & Taman Spa', en: 'River-Stone Tub & Courtyard Spa' },
        summary: { id: 'Kamar mandi semi-terbuka berpagar batu kapur dan pakis tropis untuk ritual berendam tenang.', en: 'Semi-outdoor limestone courtyards framed by ferns for unhurried herbal soaking rituals.' }
      },
      {
        id: 'f4', code: '04', image: '06-sarapan-teras-senja.webp',
        title: { id: 'Teras Sarapan & Lentera Senja', en: 'Morning Mist & Lantern Terrace' },
        summary: { id: 'Meja kayu menghadap lautan kabut pagi dengan layanan kopi seduh lokal dan teh rempah.', en: 'Elevated timber deck facing rising mist with single-origin coffee and spiced herbal infusions.' }
      }
    ],
    experiences: [
      {
        id: 'e1', time: '06:30', image: '01-hero-villa-embun.webp',
        title: { id: 'Jalan Pagi Menyusuri Terasering', en: 'Sunrise Ridge & Terrace Walk' },
        desc: { id: 'Rute santai 45 menit ditemani pemandu lokal melewati kebun kopi, sawah bertingkat, dan mata air desa.', en: 'A gentle 45-minute guided morning walk through coffee gardens, rice terraces, and village springs.' }
      },
      {
        id: 'e2', time: '08:30', image: '06-sarapan-teras-senja.webp',
        title: { id: 'Sarapan Teras Kabut & Kopi Lokal', en: 'Mist Terrace Artisan Breakfast' },
        desc: { id: 'Menu musiman berbahan panen kebun sekitar disajikan langsung di teras privat atau terapung di kolam.', en: 'Seasonal farm-to-table morning spread served on your private terrace or floating across the pool.' }
      },
      {
        id: 'e3', time: '16:00', image: '05-kamar-mandi-terbuka.webp',
        title: { id: 'Ritual Pijat & Mandi Bunga Hangat', en: 'Herbal Soak & Twilight Massage' },
        desc: { id: 'Perawatan relaksasi 90 menit menggunakan minyak aromaterapi rempah dan air hangat bunga kamboja.', en: 'A 90-minute restorative treatment using warm botanical oils followed by a frangipani stone bath.' }
      }
    ],
    addons: [
      { id: 'a1', name: { id: 'Floating Breakfast / Sarapan Teras', en: 'Floating or Terrace Breakfast' }, price: 350000, unit: { id: 'per 2 tamu', en: 'per 2 guests' }, desc: { id: 'Pilihan menu Nusantara atau Kontinental dengan jus segar dan kopi seduh.', en: 'Choice of Indonesian or Continental breakfast with cold-pressed juice and pour-over coffee.' } },
      { id: 'a2', name: { id: 'Antar-Jemput Bandara (Mobil Privat)', en: 'Private Airport Transfer' }, price: 650000, unit: { id: 'per perjalanan', en: 'per way' }, desc: { id: 'Kendaraan SUV nyaman berkapasitas 4 penumpang berikut air mineral dingin.', en: 'Comfortable private SUV for up to 4 passengers with chilled bottled water.' } },
      { id: 'a3', name: { id: 'Makan Malam Chef Privat (3 Hidangan)', en: 'Private Chef 3-Course Dinner' }, price: 1450000, unit: { id: 'per pasangan', en: 'per couple' }, desc: { id: 'Dimasak langsung di dapur villa dengan penataan lentera di teras.', en: 'Prepared fresh inside your villa kitchen with lantern terrace table styling.' } },
      { id: 'a4', name: { id: 'Sesi Pijat Tropis 90 Menit', en: '90-Min Tropical Massage' }, price: 520000, unit: { id: 'per orang', en: 'per person' }, desc: { id: 'Terapis bersertifikat datang langsung ke paviliun tidur Anda.', en: 'Certified therapist visiting your private pavilion.' } },
      { id: 'a5', name: { id: 'Housekeeping & Turndown Tambahan', en: 'Extra Housekeeping & Turndown' }, price: 250000, unit: { id: 'per sesi', en: 'per session' }, desc: { id: 'Pembersihan ekstra sore hari termasuk penggantian handuk dan penataan aromaterapi.', en: 'Additional afternoon refresh with fresh linens and botanical diffuser.' } },
      { id: 'a6', name: { id: 'Tur Kebun & Air Terjun Lokal', en: 'Guided Garden & Waterfall Excursion' }, price: 780000, unit: { id: 'per grup (maks. 4)', en: 'per group (max 4)' }, desc: { id: 'Perjalanan setengah hari ditemani sopir-pemandu ramah.', en: 'Half-day curated excursion with private driver-guide.' } }
    ],
    packages: [
      {
        id: 'p1', slug: 'retret-pasangan-2-malam', badge: { id: 'Terpopuler (Contoh)', en: 'Popular (Sample)' },
        title: { id: 'Retret Pasangan 2 Malam', en: 'Two-Night Couple Sanctuary' },
        unit: { id: 'Villa Kabut Pagi', en: 'Morning Mist Villa' },
        nights: 2, price: 6900000,
        benefits: [
          { id: '2 malam di Villa Kabut Pagi (1 kamar tidur)', en: '2 nights in Morning Mist Villa (1 bedroom)' },
          { id: '1x Floating Breakfast + 1x Sarapan Teras', en: '1x Floating Breakfast + 1x Terrace Breakfast' },
          { id: '1x Pijat Tropis 90 menit untuk pasangan', en: '1x 90-min Couple Tropical Massage' },
          { id: 'Mandi bunga kamboja hangat saat tiba', en: 'Complimentary warm frangipani floral bath' }
        ],
        terms: { id: 'Berlaku musim tenang. Konfirmasi manual via transfer bank setelah kode reservasi terbit.', en: 'Valid during calm season. Manual bank transfer confirmation after booking code issuance.' }
      },
      {
        id: 'p2', slug: 'liburan-keluarga-lembah', badge: { id: 'Keluarga (Contoh)', en: 'Family (Sample)' },
        title: { id: 'Liburan Keluarga Lembah', en: 'Valley Family Escape' },
        unit: { id: 'Villa Teras Batu', en: 'Stone Terrace Villa' },
        nights: 3, price: 14200000,
        benefits: [
          { id: '3 malam di Villa Teras Batu (2 kamar tidur, maks. 4 tamu)', en: '3 nights in Stone Terrace Villa (2 bedrooms, max 4 guests)' },
          { id: 'Sarapan harian di ruang makan terbuka', en: 'Daily breakfast served in the open dining pavilion' },
          { id: 'Antar-jemput bandara pulang-pergi', en: 'Round-trip private airport transfer' },
          { id: '1x Tur jalan pagi terasering bersama pemandu', en: '1x Guided morning rice terrace walk' }
        ],
        terms: { id: 'Harga contoh belum termasuk layanan tambahan di luar paket.', en: 'Sample package rate excludes optional add-ons outside the inclusions.' }
      },
      {
        id: 'p3', slug: 'residen-eksekutif-privat', badge: { id: 'Rombongan (Contoh)', en: 'Group (Sample)' },
        title: { id: 'Kediaman Privat 3 Kamar', en: 'Three-Bedroom Private Retreat' },
        unit: { id: 'Villa Langit Utara', en: 'Northern Sky Residence' },
        nights: 2, price: 15500000,
        benefits: [
          { id: '2 malam di Villa Langit Utara (maks. 6 tamu)', en: '2 nights in Northern Sky Residence (max 6 guests)' },
          { id: '1x Makan malam 3 hidangan oleh chef privat', en: '1x Three-course private chef terrace dinner' },
          { id: 'Sarapan harian & sesi kopi sore', en: 'Daily breakfast & afternoon highland coffee ritual' },
          { id: 'Akses parkir privat & butler 14 jam', en: 'Private gated parking & 14-hour butler care' }
        ],
        terms: { id: 'Minimal menginap 2 malam. Deposit manual 50% saat konfirmasi.', en: 'Minimum stay 2 nights. 50% manual confirmation deposit.' }
      }
    ],
    promos: [
      {
        id: 'pr1', code: 'EMBUN15', validUntil: '2026-11-30', active: true,
        image: '01-hero-villa-embun.webp',
        title: { id: 'Diskon 15% Menginap 3+ Malam', en: '15% Off 3+ Night Stays' },
        desc: { id: 'Nikmati potongan tarif dasar 15% untuk reservasi minimal 3 malam di semua unit pada musim tenang.', en: 'Enjoy 15% off base nightly rates when staying 3 or more nights across any villa during calm season.' }
      },
      {
        id: 'pr2', code: 'HONEYMOON', validUntil: '2026-12-15', active: true,
        image: '06-sarapan-teras-senja.webp',
        title: { id: 'Gratis Makan Malam Lentera untuk Bulan Madu', en: 'Complimentary Lantern Dinner for Honeymooners' },
        desc: { id: 'Bonus 1x makan malam romantis di teras untuk pemesanan langsung Retret Pasangan minimal 2 malam.', en: 'Receive one complimentary lantern-lit dinner when booking our Couple Sanctuary for 2+ nights.' }
      }
    ],
    attractions: [
      { id: 'at1', distance: '8 menit berkendara (Contoh)', name: { id: 'Terasering Sawah Tegallalang', en: 'Tegallalang Rice Terraces' }, desc: { id: 'Lanskap sawah bertingkat ikonik dengan cahaya matahari terbaik pukul 06.30–08.00.', en: 'Iconic stepped rice paddies best experienced in soft light from 06:30 to 08:00.' }, mapQuery: 'Tegallalang+Rice+Terrace+Bali' },
      { id: 'at2', distance: '14 menit berkendara (Contoh)', name: { id: 'Air Terjun Manuaba', en: 'Manuaba Waterfall' }, desc: { id: 'Air terjun tersembunyi di tengah hutan pakis dengan jalur trekking ringan.', en: 'Secluded waterfall tucked inside lush fern forest along an easy stone path.' }, mapQuery: 'Manuaba+Waterfall+Bali' },
      { id: 'at3', distance: '18 menit berkendara (Contoh)', name: { id: 'Pura Tirta Empul', en: 'Tirta Empul Water Temple' }, desc: { id: 'Kompleks mata air suci bersejarah dari abad ke-10.', en: 'Historic 10th-century sacred spring water sanctuary.' }, mapQuery: 'Tirta+Empul+Temple+Bali' },
      { id: 'at4', distance: '25 menit berkendara (Contoh)', name: { id: 'Pusat Seni & Pasar Ubud', en: 'Ubud Art Market & Center' }, desc: { id: 'Galeri seni, butik kriya lokal, dan restoran independen.', en: 'Independent art galleries, local craft boutiques, and dining.' }, mapQuery: 'Ubud+Palace+Bali' }
    ],
    gallery: [
      { id: 'g1', room: 'eksterior', image: '01-hero-villa-embun.webp', caption: { id: 'Fasad kayu jati & kolam infinity menghadap kabut pagi', en: 'Teakwood pavilion & infinity pool overlooking morning mist' } },
      { id: 'g2', room: 'kamar', image: '02-paviliun-kamar-utama.webp', caption: { id: 'Suite kamar tidur utama dengan pintu kaca menuju dek taman', en: 'Master bedroom suite opening straight onto garden deck' } },
      { id: 'g3', room: 'kolam', image: '03-kolam-renang-taman.webp', caption: { id: 'Kolam batu hijau Sukabumi & kursi santai kayu', en: 'Green Sukabumi stone infinity pool & timber loungers' } },
      { id: 'g4', room: 'ruang-tamu', image: '04-ruang-tamu-terbuka.webp', caption: { id: 'Ruang keluarga & makan terbuka beratap anyaman bambu', en: 'Open-air living and dining pavilion under woven bamboo roof' } },
      { id: 'g5', room: 'kamar-mandi', image: '05-kamar-mandi-terbuka.webp', caption: { id: 'Bak rendam batu sungai di halaman taman pakis', en: 'River-stone soaking tub inside a lush fern courtyard' } },
      { id: 'g6', room: 'kuliner', image: '06-sarapan-teras-senja.webp', caption: { id: 'Meja sarapan & lentera senja di teras kayu', en: 'Morning breakfast & twilight lantern table on the timber terrace' } }
    ],
    videos: [
      { id: 'v1', youtubeId: 'ScMzIvxBSi4', thumb: '01-hero-villa-embun.webp', duration: '02:15', title: { id: 'Tur Suasana Pagi di Rumah Embun (Video Contoh)', en: 'Morning Atmosphere Tour at Rumah Embun (Sample Video)' } },
      { id: 'v2', youtubeId: 'aqz-KE-bpKQ', thumb: '03-kolam-renang-taman.webp', duration: '01:48', title: { id: 'Melihat Lebih Dekat Kolam & Taman Lembah (Contoh)', en: 'Inside the Valley Pool & Gardens (Sample)' } },
      { id: 'v3', youtubeId: 'jNQXAC9IVRw', thumb: '06-sarapan-teras-senja.webp', duration: '01:30', title: { id: 'Ritual Sarapan & Makan Malam Privat (Contoh)', en: 'Private Breakfast & Lantern Dining (Sample)' } }
    ],
    reviews: [
      { id: 'r1', name: 'Nadia & Bagas Pratama', origin: 'Jakarta (Ulasan Contoh)', unit: 'Villa Kabut Pagi', rating: 5, date: '2026-03-14', text: { id: 'Bangun pagi disambut kabut tipis di atas sawah tanpa suara kendaraan adalah pengalaman yang sulit dilupakan. Sarapan hangat datang tepat waktu dan staf sangat menghormati privasi kami.', en: 'Waking up to thin mist drifting over the terraces in total silence was unforgettable. Breakfast arrived promptly and the team respected our privacy effortlessly.' } },
      { id: 'r2', name: 'Claire Beaumont', origin: 'Singapore (Sample Review)', unit: 'Villa Langit Utara', rating: 5, date: '2026-02-28', text: { id: 'Kami membawa tiga generasi keluarga ke sini. Ruang makan terbukanya luas, kolamnya bersih, dan makan malam chef privat pada malam terakhir menjadi sorotan seluruh perjalanan.', en: 'We brought three generations here. The open dining pavilion felt serene, the pool was spotless, and the private chef dinner on our final night became the highlight of the trip.' } },
      { id: 'r3', name: 'Hendra Wijaya', origin: 'Surabaya (Ulasan Contoh)', unit: 'Villa Teras Batu', rating: 5, date: '2026-01-19', text: { id: 'Arsitektur kayunya hangat dan sangat terawat. Kamar mandi batu alamnya terasa seperti spa pribadi setiap sore. Proses cek ketersediaan hingga konfirmasi WhatsApp sangat mudah.', en: 'Warm timber craftsmanship kept in immaculate shape. The stone courtyard bath felt like a private spa every afternoon. Checking dates and confirming via WhatsApp was seamless.' } }
    ],
    policies: [
      { title: { id: 'Waktu Check-in & Check-out', en: 'Check-in & Check-out Times' }, body: { id: 'Check-in mulai pukul 14.00 WITA dan check-out maksimal pukul 12.00 WITA. Permintaan datang lebih awal atau pulang lebih lambat menyesuaikan jadwal pembersihan unit.', en: 'Check-in begins at 14:00 WITA and check-out is at 12:00 WITA. Early arrival or late departure depends on the unit housekeeping schedule.' } },
      { title: { id: 'Kapasitas Tamu & Anak', en: 'Guest Capacity & Children' }, body: { id: 'Setiap unit memiliki batas kapasitas tamu dewasa sesuai spesifikasi (2–6 tamu). Anak di bawah 6 tahun dapat berbagi tempat tidur yang tersedia tanpa biaya tambahan.', en: 'Each pavilion maintains a strict adult capacity (2–6 guests). Children under 6 stay complimentary when sharing existing bedding.' } },
      { title: { id: 'Deposit & Pembayaran Manual', en: 'Deposit & Manual Confirmation' }, body: { id: 'Website ini tidak memproses pembayaran kartu secara otomatis. Setelah kode reservasi terbit, tim akan mengonfirmasi ketersediaan dan mengirimkan instruksi transfer bank resmi (DP 50%).', en: 'This website does not process automated online card charges. Once your booking code is issued, our concierge confirms dates and sends manual bank transfer instructions (50% deposit).' } },
      { title: { id: 'Kebersihan & Jadwal Jeda Unit', en: 'Housekeeping & Turnover Hygiene' }, body: { id: 'Setiap pergantian tamu diikuti jadwal pembersihan menyeluruh selama minimal satu siklus untuk penggantian linen organik, disinfeksi permukaan, dan perawatan kolam.', en: 'Every guest departure is followed by a thorough turnover cleaning cycle covering organic linen replacement, surface sanitizing, and mineral pool care.' } },
      { title: { id: 'Ketenangan & Kebijakan Merokok', en: 'Quiet Hours & Smoking Policy' }, body: { id: 'Jam tenang dimulai pukul 22.00 WITA demi kenyamanan tamu lain. Merokok hanya diperbolehkan di area dek luar terbuka.', en: 'Quiet hours begin at 22:00 WITA to preserve serenity across the valley. Smoking is strictly limited to outdoor decks.' } }
    ],
    faqs: [
      { q: { id: 'Bagaimana cara memastikan tanggal yang saya pilih benar-benar tersedia?', en: 'How do I verify my chosen dates are available?' }, a: { id: 'Gunakan Kalender Ketersediaan di halaman Tipe Villa, Detail Unit, atau Kontak & Reservasi. Tanggal bertanda terisi atau jadwal pembersihan dikunci otomatis agar tidak terjadi jadwal ganda.', en: 'Check the Availability Calendar on the Units, Unit Detail, or Reservation pages. Occupied and cleaning dates are automatically blocked to prevent double bookings.' } },
      { q: { id: 'Apakah tersedia pembayaran kartu otomatis di website?', en: 'Do you support automated online card checkout?' }, a: { id: 'Tidak. Seluruh permintaan reservasi diterbitkan dengan kode unik dan dikonfirmasi manual melalui WhatsApp atau email resmi beserta instruksi transfer.', en: 'No. Reservations generate a unique request code and are confirmed manually via WhatsApp or official email with bank transfer instructions.' } },
      { q: { id: 'Apakah sarapan sudah termasuk dalam tarif malam?', en: 'Is breakfast included in the nightly rate?' }, a: { id: 'Pada paket promo tertentu sarapan sudah termasuk. Untuk reservasi tarif dasar, Anda dapat menambahkan Floating Breakfast atau Sarapan Teras pada langkah layanan tambahan.', en: 'Selected packages include daily breakfast. On base nightly rates, you can add Floating or Terrace Breakfast in the add-on step.' } },
      { q: { id: 'Berapa minimal malam untuk akhir pekan atau libur panjang?', en: 'What is the minimum stay on weekends or holidays?' }, a: { id: 'Musim tenang minimal 1 malam (kecuali Villa Teras Batu & Langit Utara min. 2 malam). Musim libur minimal 2 malam dan puncak akhir tahun minimal 3 malam.', en: 'Calm season requires 1 night minimum (2 nights for Stone Terrace & Northern Sky). High season requires 2 nights and peak festive dates require 3 nights.' } },
      { q: { id: 'Apakah tersedia layanan antar-jemput dari Bandara Ngurah Rai?', en: 'Is airport pickup available from Ngurah Rai Airport?' }, a: { id: 'Ya, kami menyediakan mobil SUV privat dengan estimasi perjalanan sekitar 90 menit (contoh). Cukup centang layanan tambahan saat mengajukan reservasi.', en: 'Yes, private SUV transfers take approximately 90 minutes (illustrative). Simply select the airport transfer add-on in your booking request.' } }
    ],
    team: [
      { name: 'Putu Mahendra (Contoh)', role: { id: 'Pengelola Properti', en: 'Property Director' }, bio: { id: 'Mengawasi kualitas perawatan bangunan kayu jati, taman tropis, dan standar sambutan tamu.', en: 'Oversees teak architecture upkeep, botanical gardens, and guest arrival standards.' } },
      { name: 'Kadek Ratna (Contoh)', role: { id: 'Kepala Concierge', en: 'Head Concierge' }, bio: { id: 'Membantu perencanaan makan malam privat, transportasi bandara, hingga aktivitas desa sekitar.', en: 'Coordinates private dining, airport transfers, and curated local village excursions.' } },
      { name: 'Made Suryawan (Contoh)', role: { id: 'Kepala Housekeeping & Taman', en: 'Housekeeping & Garden Lead' }, bio: { id: 'Memastikan jadwal kebersihan antar tamu dan kualitas air kolam mineral selalu terjaga.', en: 'Manages turnover cleaning schedules and daily mineral pool balance.' } }
    ],
    reservations: [
      { id: 'RE-2026-001', guest: 'Siti Rahma (Contoh)', email: 'siti@contoh.id', phone: '628111000111', unitId: 'u3', unitName: 'Villa Teras Batu', checkIn: '2026-12-30', checkOut: '2027-01-02', guests: 4, addons: ['Antar-Jemput Bandara'], estimate: 19980000, status: 'konfirmasi', notes: 'DP 50% terverifikasi manual (demo).', createdAt: '2026-04-08' },
      { id: 'RE-2026-002', guest: 'Daniel Tan (Sample)', email: 'daniel@example.com', phone: '628112223334', unitId: 'u1', unitName: 'Villa Kabut Pagi', checkIn: '2026-12-26', checkOut: '2026-12-29', guests: 2, addons: ['Floating Breakfast / Sarapan Teras'], estimate: 13790000, status: 'menginap', notes: 'Tamu honeymoon, siapkan bunga kamboja.', createdAt: '2026-04-05' },
      { id: 'RE-2026-003', guest: 'Raka Mahesa (Contoh)', email: 'raka@contoh.id', phone: '628139990001', unitId: 'u2', unitName: 'Villa Lembah Pakis', checkIn: '2026-12-24', checkOut: '2026-12-27', guests: 2, addons: [], estimate: 15330000, status: 'pembersihan', notes: 'Check-out selesai, dijadwalkan deep clean.', createdAt: '2026-04-02' },
      { id: 'RE-2026-004', guest: 'Amara Putri (Contoh)', email: 'amara@contoh.id', phone: '628157778889', unitId: 'u4', unitName: 'Villa Langit Utara', checkIn: '2027-01-10', checkOut: '2027-01-12', guests: 5, addons: ['Makan Malam Chef Privat (3 Hidangan)'], estimate: 15250000, status: 'permintaan', notes: 'Menunggu balasan ketersediaan chef.', createdAt: '2026-04-12' },
      { id: 'RE-2026-005', guest: 'Kevin Gunawan (Contoh)', email: 'kevin@contoh.id', phone: '628176665554', unitId: 'u1', unitName: 'Villa Kabut Pagi', checkIn: '2026-11-12', checkOut: '2026-11-14', guests: 2, addons: [], estimate: 6400000, status: 'batal', notes: 'Tamu menggeser rencana liburan.', createdAt: '2026-03-29' }
    ],
    cleaningSchedules: [
      { id: 'cl1', date: '2026-12-27', unitName: 'Villa Langit Utara', type: 'Perawatan Rutin & Kolam', pic: 'Tim Taman A', status: 'terjadwal' },
      { id: 'cl2', date: '2026-12-28', unitName: 'Villa Lembah Pakis', type: 'Deep Clean Pergantian Tamu', pic: 'Made Suryawan', status: 'berlangsung' },
      { id: 'cl3', date: '2026-12-30', unitName: 'Villa Kabut Pagi', type: 'Deep Clean & Ganti Linen', pic: 'Tim Housekeeping B', status: 'terjadwal' },
      { id: 'cl4', date: '2027-01-03', unitName: 'Villa Teras Batu', type: 'Deep Clean Pergantian Tamu', pic: 'Made Suryawan', status: 'terjadwal' }
    ],
    trash: [],
    activityLog: [
      { time: '2026-04-12 10:15', actor: 'Sistem Demo', text: 'Permintaan reservasi baru: RE-2026-004 (Villa Langit Utara)' },
      { time: '2026-04-10 15:30', actor: 'Admin Demo', text: 'Jadwal deep clean Villa Lembah Pakis diperbarui' },
      { time: '2026-04-08 09:20', actor: 'Admin Demo', text: 'Status RE-2026-001 diubah menjadi Konfirmasi' },
      { time: '2026-04-01 08:00', actor: 'Admin Demo', text: 'Promo Musim Hijau EMBUN15 diaktifkan' }
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  window.loadVillaData = function () {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) { /* ignore */ }
    const fresh = clone(DEFAULT_DATA);
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh)); } catch (_) { /* ignore */ }
    return fresh;
  };

  window.saveVillaData = function (data) {
    data.meta = data.meta || {};
    data.meta.updatedAt = new Date().toISOString().slice(0, 10);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  window.resetVillaData = function () {
    const fresh = clone(DEFAULT_DATA);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    return fresh;
  };

  window.getVillaDefaultData = function () {
    return clone(DEFAULT_DATA);
  };
})();
