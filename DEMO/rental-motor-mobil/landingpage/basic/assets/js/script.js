/* =====================================================================
   Lintas Roda — Rental Mobil (Bilingual ID / EN Interactive Logic)
   Vanilla JS without frameworks or external dependencies.
   ===================================================================== */

(function () {
  'use strict';

  var WA_NUMBER = '6281234567890'; // Ganti dengan nomor WhatsApp bisnis Anda
  var STORAGE_KEY = 'lintas-roda-lang';
  var DRIVER_FEE = 200000; // Contoh biaya sopir per 12 jam / hari

  var FLEET = [
    {
      id: 'suv-velar',
      category: 'SUV',
      image: 'assets/images/01-hero-armada.webp',
      alt: {
        id: 'SUV hijau zaitun Lintas Roda terparkir di depan vila beton saat pagi hari',
        en: 'Olive-green Lintas Roda executive SUV parked outside a concrete villa in morning light'
      },
      name: {
        id: 'SUV Eksekutif — Kelas Velar (Contoh)',
        en: 'Executive SUV — Velar Class (Sample)'
      },
      shortMeta: {
        id: '5 Penumpang · Otomatis · Bensin',
        en: '5 Seats · Automatic · Petrol'
      },
      availability: { id: 'Tersedia (Contoh)', en: 'Available (Sample)' },
      transmission: { id: 'Otomatis 8-Percepatan', en: '8-Speed Automatic' },
      capacity: { id: '5 Penumpang + 3 Koper', en: '5 Passengers + 3 Suitcases' },
      fuel: { id: 'Bensin / Hybrid Ringan', en: 'Petrol / Mild Hybrid' },
      year: '2024 (Contoh)',
      dailySelfDrive: 1850000,
      weeklySelfDrive: 11200000,
      monthlySelfDrive: 36500000,
      desc: {
        id: 'Pilihan tenang untuk perjalanan bisnis lintas kota maupun akhir pekan bersama pasangan. Kabin kedap suara, suspensi adaptif, dan kondisi interior selalu diperiksa sebelum serah terima.',
        en: 'A composed choice for intercity business travel or quiet weekend escapes. Sound-insulated cabin, adaptive suspension, and thoroughly inspected interiors before every handover.'
      },
      features: {
        id: ['Kamera 360° & sensor parkir', 'Pendingin kabin 2 zona', 'Jok kulit & pembersihan uap', 'Asuransi dasar (sesuai syarat)'],
        en: ['360° camera & parking sensors', 'Dual-zone climate control', 'Leather cabin, steam-sanitized', 'Basic coverage (terms apply)']
      }
    },
    {
      id: 'mpv-keluarga',
      category: 'MPV',
      image: 'assets/images/02-mpv-keluarga.webp',
      alt: {
        id: 'MPV keluarga warna perak hangat di halaman batu dengan pencahayaan siang',
        en: 'Warm silver family MPV parked in a sunlit stone courtyard'
      },
      name: {
        id: 'MPV Keluarga — Kelas Carnival (Contoh)',
        en: 'Family MPV — Carnival Class (Sample)'
      },
      shortMeta: {
        id: '7 Penumpang · Otomatis · Diesel',
        en: '7 Seats · Automatic · Diesel'
      },
      availability: { id: 'Tersedia (Contoh)', en: 'Available (Sample)' },
      transmission: { id: 'Otomatis 8-Percepatan', en: '8-Speed Automatic' },
      capacity: { id: '7 Penumpang + 4 Koper', en: '7 Passengers + 4 Suitcases' },
      fuel: { id: 'Diesel Irit', en: 'Efficient Diesel' },
      year: '2024 (Contoh)',
      dailySelfDrive: 1350000,
      weeklySelfDrive: 8400000,
      monthlySelfDrive: 27800000,
      desc: {
        id: 'Dirancang untuk rombongan keluarga, tamu VIP, dan penjemputan bandara berbagasi besar. Pintu geser elektrik dan baris kedua lega membuat perjalanan panjang tetap santai.',
        en: 'Designed for family trips, VIP guests, and airport transfers with generous luggage. Power sliding doors and spacious captain seats keep longer journeys effortless.'
      },
      features: {
        id: ['Pintu geser elektrik kiri-kanan', 'Bagasi lapang 4 koper besar', 'USB charging di setiap baris', 'Air mineral & tisu kabin'],
        en: ['Dual power sliding doors', 'Room for 4 large suitcases', 'USB charging on every row', 'Bottled water & cabin tissues']
      }
    },
    {
      id: 'suv-sport',
      category: 'SUV',
      image: 'assets/images/03-suv-eksekutif.webp',
      alt: {
        id: 'SUV abu tua di dalam paviliun beton minimalis dengan cahaya samping lembut',
        en: 'Dark charcoal SUV inside a minimalist concrete pavilion in soft side light'
      },
      name: {
        id: 'SUV Touring — Kelas F-Pace (Contoh)',
        en: 'Touring SUV — F-Pace Class (Sample)'
      },
      shortMeta: {
        id: '5 Penumpang · Otomatis · AWD',
        en: '5 Seats · Automatic · AWD'
      },
      availability: { id: 'Terjadwal (Contoh)', en: 'Scheduled (Sample)' },
      transmission: { id: 'Otomatis AWD', en: 'AWD Automatic' },
      capacity: { id: '5 Penumpang + 3 Koper', en: '5 Passengers + 3 Suitcases' },
      fuel: { id: 'Bensin Turbo', en: 'Turbo Petrol' },
      year: '2023 (Contoh)',
      dailySelfDrive: 1550000,
      weeklySelfDrive: 9500000,
      monthlySelfDrive: 31500000,
      desc: {
        id: 'Pengendalian stabil untuk rute tol dan tanjakan luar kota dengan posisi duduk tinggi yang lapang. Cocok untuk kunjungan proyek, inspeksi properti, atau liburan keluarga kecil.',
        en: 'Composed handling across highways and highland roads with an elevated driving view. Well suited for site visits, property tours, or small family getaways.'
      },
      features: {
        id: ['Penggerak semua roda (AWD)', 'Sunroof panoramik', 'Navigasi Apple CarPlay / Android', 'Ban & rem dicek rutin'],
        en: ['All-wheel drive (AWD)', 'Panoramic roof', 'CarPlay & Android Auto', 'Routine tire & brake checks']
      }
    },
    {
      id: 'citycar-kompak',
      category: 'City Car',
      image: 'assets/images/04-citycar-kompak.webp',
      alt: {
        id: 'Mobil hatchback kompak warna putih mutiara di samping dinding batu krem hangat',
        en: 'Pearl-ivory compact hatchback beside a warm oat stone architectural wall'
      },
      name: {
        id: 'City Car Kompak — Kelas Polo (Contoh)',
        en: 'Compact City Car — Polo Class (Sample)'
      },
      shortMeta: {
        id: '4–5 Penumpang · Otomatis · Bensin',
        en: '4–5 Seats · Automatic · Petrol'
      },
      availability: { id: 'Tersedia (Contoh)', en: 'Available (Sample)' },
      transmission: { id: 'Otomatis DSG', en: 'Automatic DSG' },
      capacity: { id: '4–5 Penumpang + 2 Koper', en: '4–5 Passengers + 2 Suitcases' },
      fuel: { id: 'Bensin Irit', en: 'Fuel-Efficient Petrol' },
      year: '2024 (Contoh)',
      dailySelfDrive: 480000,
      weeklySelfDrive: 2950000,
      monthlySelfDrive: 9800000,
      desc: {
        id: 'Ringkas dan hemat bahan bakar untuk mobilitas dalam kota, meeting harian, dan parkir di area padat. Tersedia lepas kunci bagi penyewa yang memenuhi persyaratan dokumen.',
        en: 'Agile and fuel-efficient for daily city errands, client meetings, and tight urban parking. Available for self-drive rentals upon document verification.'
      },
      features: {
        id: ['Konsumsi bahan bakar efisien', 'Radius putar ringkas', 'Kamera mundur jernih', 'Koneksi Bluetooth & USB-C'],
        en: ['Efficient fuel economy', 'Compact turning radius', 'Clear reverse camera', 'Bluetooth & USB-C ports']
      }
    },
    {
      id: 'sedan-bisnis',
      category: 'Sedan',
      image: 'assets/images/05-sedan-bisnis.webp',
      alt: {
        id: 'Sedan eksekutif warna cokelat perunggu gelap di drop-off hotel travertine',
        en: 'Dark espresso-bronze executive sedan beneath a travertine hotel porte-cochere'
      },
      name: {
        id: 'Sedan Eksekutif — Kelas Seri 7 (Contoh)',
        en: 'Executive Sedan — 7 Series Class (Sample)'
      },
      shortMeta: {
        id: '4 Penumpang · Otomatis · Bisnis',
        en: '4 Seats · Automatic · Business'
      },
      availability: { id: 'Tersedia (Contoh)', en: 'Available (Sample)' },
      transmission: { id: 'Otomatis 8-Percepatan', en: '8-Speed Automatic' },
      capacity: { id: '4 Penumpang + 2 Koper', en: '4 Passengers + 2 Suitcases' },
      fuel: { id: 'Bensin Eksekutif', en: 'Executive Petrol' },
      year: '2024 (Contoh)',
      dailySelfDrive: 2250000,
      weeklySelfDrive: 13800000,
      monthlySelfDrive: 44000000,
      desc: {
        id: 'Tampilan formal bersahaja untuk penjemputan direksi, tamu kedutaan, pernikahan, dan acara korporat. Sangat disarankan menggunakan layanan dengan sopir berpengalaman.',
        en: 'Understated formal presence for executive airport transfers, corporate delegations, and private events. Best paired with our dedicated chauffeur service.'
      },
      features: {
        id: ['Ruang kaki belakang ekstra lega', 'Tirai privasi kaca belakang', 'Protokol penjemputan tepat waktu', 'Sopir berbahasa Inggris opsional'],
        en: ['Extended rear legroom', 'Rear privacy sunshades', 'Punctual meet-and-greet', 'English-speaking driver option']
      }
    },
    {
      id: 'kabin-chauffeur',
      category: 'MPV',
      image: 'assets/images/06-interior-kabin.webp',
      alt: {
        id: 'Interior kabin kulit cokelat bersih dengan pemandangan jalan pepohonan hijau',
        en: 'Spotless saddle-brown leather car cabin overlooking a sunlit tree-lined road'
      },
      name: {
        id: 'Paket Kabin Bisnis — MPV/SUV (Contoh)',
        en: 'Business Cabin Package — MPV/SUV (Sample)'
      },
      shortMeta: {
        id: '4–6 Penumpang · Otomatis · Sopir',
        en: '4–6 Seats · Automatic · Chauffeur'
      },
      availability: { id: 'Tersedia (Contoh)', en: 'Available (Sample)' },
      transmission: { id: 'Otomatis Premium', en: 'Premium Automatic' },
      capacity: { id: '4–6 Penumpang + 3 Koper', en: '4–6 Passengers + 3 Suitcases' },
      fuel: { id: 'Diesel / Hybrid', en: 'Diesel / Hybrid' },
      year: '2025 (Contoh)',
      dailySelfDrive: 1150000,
      weeklySelfDrive: 7100000,
      monthlySelfDrive: 23500000,
      desc: {
        id: 'Dirancang bagi Anda yang mengutamakan kenyamanan duduk di kabin tanpa repot menyetir. Cocok untuk agenda multi-titik satu hari, tamu hotel, atau perjalanan bandara pulang-pergi.',
        en: 'Tailored for guests who prefer to relax in the cabin without driving. Ideal for multi-stop daily schedules, hotel transfers, and round-trip airport journeys.'
      },
      features: {
        id: ['Sterilisasi kabin sebelum jalan', 'Charger laptop & kabel multi', 'Rute fleksibel dalam kota', 'Opsi sewa 12 jam atau harian'],
        en: ['Pre-trip cabin sanitization', 'Fast charging & multi cables', 'Flexible city itinerary', '12-hour or full-day options']
      }
    }
  ];

  var UI = {
    id: {
      docTitle: 'Lintas Roda — Rental Mobil Terawat & Layanan Sopir (Contoh Demo)',
      navHome: 'Beranda',
      navFleet: 'Armada',
      navServices: 'Layanan',
      navGallery: 'Galeri',
      navContact: 'Kontak',
      navCta: 'Pesan WA',
      heroKicker: 'Rental Mobil Jakarta Selatan · Contoh Demo',
      heroTitle: 'Perjalanan tenang dengan armada mobil yang selalu terawat.',
      heroDesc: 'Pilihan MPV keluarga, SUV eksekutif, city car, hingga sedan bisnis. Tersedia opsi lepas kunci atau dengan sopir berpengalaman serta layanan antar-jemput bandara.',
      heroBtnPrimary: 'Lihat Armada',
      heroBtnSecondary: 'Konsultasi WhatsApp',
      heroMeta: 'Seluruh tarif, ketersediaan, nomor WhatsApp, dan alamat pada demo ini bersifat contoh.',
      hl1Val: '100% Mobil',
      hl1Lab: 'Fokus armada roda empat',
      hl2Val: '2 Opsi',
      hl2Lab: 'Lepas kunci & dengan sopir',
      hl3Val: '24 Jam',
      hl3Lab: 'Layanan serah terima terjaga',
      hl4Val: 'Terjadwal',
      hl4Lab: 'Antar-jemput bandara & hotel',
      aboutKicker: 'Tentang Lintas Roda',
      aboutTitle: 'Mengutamakan kebersihan kabin, kejelasan syarat, dan ketepatan waktu.',
      aboutP1: 'Lintas Roda berfokus penuh pada layanan sewa mobil harian, mingguan, dan bulanan untuk kebutuhan keluarga, perjalanan dinas, maupun penjemputan tamu. Setiap unit menjalani pemeriksaan fungsi dan pembersihan kabin sebelum diserahkan.',
      aboutP2: 'Seluruh angka tahun, cakupan wilayah, dan tarif pada halaman ini merupakan data contoh yang mudah diganti sesuai operasional bisnis rental Anda.',
      stat1Val: '8+ Th',
      stat1Lab: 'Contoh pengalaman',
      stat2Val: 'Jabodetabek',
      stat2Lab: 'Area layanan utama',
      stat3Val: '6 Kelas',
      stat3Lab: 'Pilihan mobil fokus',
      aboutCapLeft: 'Standar inspeksi interior sebelum serah terima unit.',
      aboutCapRight: 'Foto dokumentasi kabin · 06 / 06',
      fleetKicker: 'Katalog Armada',
      fleetTitle: 'Pilih unit sesuai kebutuhan perjalanan.',
      fleetSub: 'Klik salah satu mobil untuk melihat spesifikasi lengkap, perbandingan tarif lepas kunci dan dengan sopir, lalu hubungi via WhatsApp.',
      filterAll: 'Semua',
      detailKicker: 'Detail Kendaraan Terpilih',
      modeSelf: 'Lepas Kunci',
      modeDriver: 'Dengan Sopir',
      specTrans: 'Transmisi',
      specCap: 'Kapasitas',
      specFuel: 'Bahan Bakar',
      specYear: 'Tahun Unit',
      priceSuffixSelf: '/ hari · Lepas kunci (contoh)',
      priceSuffixDriver: '/ hari · Termasuk jasa sopir +Rp200.000 (contoh)',
      priceWaBtn: 'Tanya Ketersediaan',
      fromPrefix: 'Mulai',
      dayUnit: '/hari',
      viewDetail: 'Detail',
      ratesKicker: 'Paket Sewa & Tarif',
      ratesTitle: 'Skema durasi fleksibel tanpa biaya tersembunyi.',
      ratesSub: 'Estimasi tarif contoh di luar BBM, tol, dan parkir. Konfirmasi final dilakukan melalui WhatsApp sesuai tanggal sewa.',
      thPkg: 'Kategori Paket',
      thDur: 'Durasi',
      thUnit: 'Pilihan Unit',
      thRate: 'Estimasi Tarif (Contoh)',
      r1Pkg: 'Harian Kota',
      r1Dur: '12 / 24 Jam',
      r1Unit: 'City Car / MPV / SUV',
      r1Rate: 'Rp480.000 – Rp2.250.000',
      r2Pkg: 'Mingguan Dinas',
      r2Dur: '7 Hari Penuh',
      r2Unit: 'Semua kategori mobil',
      r2Rate: 'Rp2.950.000 – Rp13.800.000',
      r3Pkg: 'Bulanan Korporat',
      r3Dur: '30 Hari / Kontrak',
      r3Unit: 'Armada operasional tetap',
      r3Rate: 'Rp9.800.000 – Rp44.000.000',
      r4Pkg: 'Tambahan Sopir',
      r4Dur: 'Per 12 Jam',
      r4Unit: 'Berlaku semua unit',
      r4Rate: '+Rp200.000 / hari',
      ledgerNote: 'Catatan: Tarif di atas merupakan contoh demo. Pajak, overtime, dan rute luar kota dikonfirmasi sebelum keberangkatan.',
      termsKicker: 'Syarat Penyewaan',
      termsTitle: 'Persyaratan jelas untuk keamanan kedua pihak.',
      termsDesc: 'Dokumen asli diverifikasi secara tertutup hanya saat serah terima unit. Syarat berikut merupakan contoh umum rental mobil dan dapat disesuaikan.',
      t1K: 'Identitas',
      t1V: 'KTP / Paspor aktif',
      t2K: 'Lisensi Mengemudi',
      t2V: 'SIM A aktif (lepas kunci)',
      t3K: 'Usia Minimum',
      t3V: '21 tahun ke atas',
      t4K: 'Jaminan / Deposit',
      t4V: 'Contoh Rp1.000.000 (dikembalikan)',
      t5K: 'Aturan Umum',
      t5V: 'Dilarang merokok & melebihi kapasitas',
      delivKicker: 'Antar-Jemput',
      delivTitle: 'Serah terima tepat di bandara, hotel, atau rumah Anda.',
      delivDesc: 'Tim kami membantu pengantaran dan penjemputan armada di area Jakarta Selatan, pusat bisnis, hingga bandara sesuai jadwal konfirmasi.',
      d1K: 'Kemang · SCBD · Senayan',
      d1V: 'Rp100.000 (contoh)',
      d2K: 'Bandara Halim (HLP)',
      d2V: 'Rp150.000 (contoh)',
      d3K: 'Bandara Soekarno-Hatta (CGK)',
      d3V: 'Rp250.000 (contoh)',
      d4K: 'Jadwal Layanan',
      d4V: '06.00 – 22.00 WIB (luar jam by request)',
      guideKicker: 'Panduan Penyewaan',
      guideTitle: 'Lima langkah ringkas dari pemesanan hingga pengembalian.',
      s1T: 'Pilih Mobil & Tanggal',
      s1D: 'Tentukan tipe mobil, opsi lepas kunci atau sopir, serta durasi sewa.',
      s2T: 'Konfirmasi Jadwal',
      s2D: 'Tim memverifikasi ketersediaan unit dan mengirim rincian estimasi via WhatsApp.',
      s3T: 'Pembayaran Resmi',
      s3D: 'Lakukan pembayaran DP atau pelunasan ke rekening resmi bisnis (bukan lewat website).',
      s4T: 'Serah Terima Unit',
      s4D: 'Cek bersama kondisi bodi, indikator BBM, serta kelengkapan surat kendaraan.',
      s5T: 'Pengembalian Mudah',
      s5D: 'Kembalikan unit sesuai jam kesepakatan di garasi atau titik jemput.',
      galKicker: 'Galeri Armada',
      galTitle: 'Dokumentasi pilihan mobil & interior.',
      galSub: 'Enam foto utama resolusi tajam dengan bobot ringan, ditata dalam satu bentuk bingkai diagonal khas Lintas Roda.',
      contactKicker: 'Kontak & Lokasi',
      contactTitle: 'Siap membantu jadwal perjalanan Anda.',
      contactDesc: 'Hubungi admin melalui WhatsApp atau isi formulir singkat di samping untuk menyiapkan pesan pemesanan otomatis.',
      cPhoneLab: 'WhatsApp',
      cAddrLab: 'Garasi (Contoh)',
      cHoursLab: 'Jam Operasional',
      cHoursVal: 'Setiap hari · 06.00 – 22.00 WIB',
      cIgLab: 'Instagram',
      mapLink: 'Buka Lokasi di Google Maps',
      formTitle: 'Formulir Pemesanan Cepat',
      formLead: 'Validasi langsung di browser dan diteruskan ke WhatsApp resmi (tidak disimpan di server).',
      fName: 'Nama Lengkap',
      fPhone: 'Nomor WhatsApp',
      fUnit: 'Unit Mobil',
      fMode: 'Opsi Layanan',
      fDate: 'Tanggal Mulai',
      fDur: 'Durasi (Hari)',
      fMsg: 'Titik Antar / Catatan',
      fSubmit: 'Kirim via WhatsApp',
      errRequired: 'Mohon lengkapi nama, nomor WhatsApp aktif, dan tanggal mulai sewa.',
      okSent: 'Pesan siap dikirim ke WhatsApp. Jika jendela baru tidak terbuka, gunakan tautan WhatsApp di samping.',
      footerCopy: '© 2025 Lintas Roda — Demo Website Rental Mobil.',
      footerNote: 'Seluruh harga, nomor telepon, alamat, dan detail armada bersifat contoh.'
    },
    en: {
      docTitle: 'Lintas Roda — Curated Car Rental & Chauffeur Service (Demo)',
      navHome: 'Home',
      navFleet: 'Fleet',
      navServices: 'Services',
      navGallery: 'Gallery',
      navContact: 'Contact',
      navCta: 'WhatsApp',
      heroKicker: 'South Jakarta Car Rental · Demo Site',
      heroTitle: 'Calm journeys in meticulously kept cars.',
      heroDesc: 'Family MPVs, executive SUVs, compact city cars, and business sedans. Available for self-drive or with an experienced chauffeur, plus scheduled airport transfers.',
      heroBtnPrimary: 'Browse Fleet',
      heroBtnSecondary: 'Consult on WhatsApp',
      heroMeta: 'All rates, availability, phone numbers, and addresses on this demo are sample figures.',
      hl1Val: 'Cars Only',
      hl1Lab: 'Dedicated four-wheel fleet',
      hl2Val: '2 Modes',
      hl2Lab: 'Self-drive & with chauffeur',
      hl3Val: '24 Hours',
      hl3Lab: 'Scheduled handover support',
      hl4Val: 'On-Time',
      hl4Lab: 'Airport & hotel delivery',
      aboutKicker: 'About Lintas Roda',
      aboutTitle: 'Quietly focused on clean cabins, clear terms, and punctual handover.',
      aboutP1: 'Lintas Roda focuses exclusively on daily, weekly, and monthly car rentals for families, business trips, and guest transfers. Every car completes a mechanical check and cabin refresh before handover.',
      aboutP2: 'All years, service coverage, and rates on this page are sample data designed to be replaced with your own rental business details.',
      stat1Val: '8+ Yrs',
      stat1Lab: 'Sample experience',
      stat2Val: 'Greater JKT',
      stat2Lab: 'Primary service area',
      stat3Val: '6 Classes',
      stat3Lab: 'Focused car lineup',
      aboutCapLeft: 'Interior inspection standard before every guest handover.',
      aboutCapRight: 'Cabin documentation · 06 / 06',
      fleetKicker: 'Fleet Catalog',
      fleetTitle: 'Select a vehicle suited to your itinerary.',
      fleetSub: 'Choose any car to inspect full specifications, compare self-drive and chauffeur rates, and inquire directly via WhatsApp.',
      filterAll: 'All',
      detailKicker: 'Selected Vehicle Details',
      modeSelf: 'Self-Drive',
      modeDriver: 'With Driver',
      specTrans: 'Transmission',
      specCap: 'Capacity',
      specFuel: 'Fuel Type',
      specYear: 'Model Year',
      priceSuffixSelf: '/ day · Self-drive (sample)',
      priceSuffixDriver: '/ day · Includes driver +IDR 200,000 (sample)',
      priceWaBtn: 'Check Availability',
      fromPrefix: 'From',
      dayUnit: '/day',
      viewDetail: 'Details',
      ratesKicker: 'Packages & Rates',
      ratesTitle: 'Flexible duration tiers with transparent estimates.',
      ratesSub: 'Sample rates exclude fuel, tolls, and parking. Final quotes are confirmed via WhatsApp based on your travel dates.',
      thPkg: 'Package Tier',
      thDur: 'Duration',
      thUnit: 'Vehicle Scope',
      thRate: 'Estimated Rate (Sample)',
      r1Pkg: 'Daily City',
      r1Dur: '12 / 24 Hours',
      r1Unit: 'City Car / MPV / SUV',
      r1Rate: 'IDR 480,000 – 2,250,000',
      r2Pkg: 'Weekly Business',
      r2Dur: '7 Full Days',
      r2Unit: 'All car categories',
      r2Rate: 'IDR 2,950,000 – 13,800,000',
      r3Pkg: 'Monthly Corporate',
      r3Dur: '30 Days / Contract',
      r3Unit: 'Dedicated fleet unit',
      r3Rate: 'IDR 9,800,000 – 44,000,000',
      r4Pkg: 'Chauffeur Add-on',
      r4Dur: 'Per 12 Hours',
      r4Unit: 'Applies to all units',
      r4Rate: '+IDR 200,000 / day',
      ledgerNote: 'Note: Rates above are sample demo values. Taxes, overtime, and out-of-town routes are confirmed prior to departure.',
      termsKicker: 'Rental Terms',
      termsTitle: 'Clear guidelines built for mutual peace of mind.',
      termsDesc: 'Original documents are verified privately during handover only. These terms represent standard car rental guidelines and can be adjusted.',
      t1K: 'Identification',
      t1V: 'Valid National ID / Passport',
      t2K: 'Driver License',
      t2V: 'Valid SIM A / Intl. Permit',
      t3K: 'Minimum Age',
      t3V: '21 years or older',
      t4K: 'Refundable Deposit',
      t4V: 'Sample IDR 1,000,000',
      t5K: 'House Rules',
      t5V: 'No smoking & respect seat limits',
      delivKicker: 'Delivery & Pickup',
      delivTitle: 'Punctual handover at airports, hotels, or your residence.',
      delivDesc: 'Our team coordinates vehicle delivery and return across South Jakarta, central business districts, and major airports on your confirmed schedule.',
      d1K: 'Kemang · SCBD · Senayan',
      d1V: 'IDR 100,000 (sample)',
      d2K: 'Halim Airport (HLP)',
      d2V: 'IDR 150,000 (sample)',
      d3K: 'Soekarno-Hatta Airport (CGK)',
      d3V: 'IDR 250,000 (sample)',
      d4K: 'Service Hours',
      d4V: '06:00 – 22:00 WIB (after-hours by request)',
      guideKicker: 'How It Works',
      guideTitle: 'Five straightforward steps from inquiry to return.',
      s1T: 'Choose Car & Dates',
      s1D: 'Pick your vehicle class, self-drive or chauffeur mode, and rental duration.',
      s2T: 'Schedule Confirmation',
      s2D: 'Our team confirms availability and shares your estimate via WhatsApp.',
      s3T: 'Official Payment',
      s3D: 'Complete deposit or payment via official bank account (not on the website).',
      s4T: 'Vehicle Handover',
      s4D: 'Walk around the exterior, verify fuel level, and review vehicle documents.',
      s5T: 'Simple Return',
      s5D: 'Return the vehicle at the agreed time to our garage or pickup point.',
      galKicker: 'Fleet Gallery',
      galTitle: 'Selected vehicle & cabin photography.',
      galSub: 'Six lightweight HD photographs framed consistently in Lintas Roda’s signature diagonal chamfer plate.',
      contactKicker: 'Contact & Location',
      contactTitle: 'Ready to coordinate your upcoming journey.',
      contactDesc: 'Reach our desk on WhatsApp or complete the short form to prepare an inquiry message automatically.',
      cPhoneLab: 'WhatsApp',
      cAddrLab: 'Garage (Sample)',
      cHoursLab: 'Hours',
      cHoursVal: 'Daily · 06:00 – 22:00 WIB',
      cIgLab: 'Instagram',
      mapLink: 'Open Location in Google Maps',
      formTitle: 'Quick Inquiry Form',
      formLead: 'Validated in your browser and prepared for WhatsApp (not stored on a server).',
      fName: 'Full Name',
      fPhone: 'WhatsApp Number',
      fUnit: 'Preferred Car',
      fMode: 'Service Mode',
      fDate: 'Start Date',
      fDur: 'Duration (Days)',
      fMsg: 'Pickup Area / Notes',
      fSubmit: 'Send via WhatsApp',
      errRequired: 'Please enter your name, active WhatsApp number, and rental start date.',
      okSent: 'Your message is ready for WhatsApp. If no new tab opened, use the direct WhatsApp button on the left.',
      footerCopy: '© 2025 Lintas Roda — Car Rental Demo Website.',
      footerNote: 'All rates, phone numbers, addresses, and fleet specifications are sample content.'
    }
  };

  var state = {
    lang: 'id',
    category: 'ALL',
    selectedId: FLEET[0].id,
    driverMode: 'self'
  };

  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') {
      state.lang = saved;
    }
  } catch (e) {
    /* ignore storage errors */
  }

  function formatRupiah(amount) {
    var formatted = Math.round(amount)
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return state.lang === 'en' ? 'IDR ' + formatted : 'Rp' + formatted;
  }

  function buildWaUrl(text) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
  }

  function getSelectedVehicle() {
    for (var i = 0; i < FLEET.length; i++) {
      if (FLEET[i].id === state.selectedId) return FLEET[i];
    }
    return FLEET[0];
  }

  function renderText() {
    var t = UI[state.lang];
    document.documentElement.lang = state.lang;
    document.title = t.docTitle;

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (key && t[key] !== undefined) {
        nodes[i].textContent = t[key];
      }
    }

    var langBtns = document.querySelectorAll('[data-lang-btn]');
    for (var j = 0; j < langBtns.length; j++) {
      var isAct = langBtns[j].getAttribute('data-lang-btn') === state.lang;
      langBtns[j].classList.toggle('is-active', isAct);
      langBtns[j].setAttribute('aria-pressed', isAct ? 'true' : 'false');
    }

    var notesEl = document.getElementById('field-notes');
    if (notesEl) {
      notesEl.setAttribute(
        'placeholder',
        state.lang === 'en'
          ? 'Pickup at CGK Airport Terminal 3 / hotel...'
          : 'Antar ke Bandara CGK Terminal 3 / hotel...'
      );
    }

    var heroWa = document.getElementById('hero-wa-link');
    var navWa = document.getElementById('nav-wa-link');
    var contactWa = document.getElementById('contact-wa-link');
    var generalMsg = state.lang === 'en'
      ? 'Hello Lintas Roda, I would like to inquire about car rental availability.'
      : 'Halo Lintas Roda, saya ingin menanyakan ketersediaan sewa mobil.';
    var url = buildWaUrl(generalMsg);
    if (heroWa) heroWa.href = url;
    if (navWa) navWa.href = url;
    if (contactWa) contactWa.href = url;
  }

  function renderFleet() {
    var grid = document.getElementById('fleet-grid');
    if (!grid) return;
    var t = UI[state.lang];
    var list = state.category === 'ALL'
      ? FLEET
      : FLEET.filter(function (v) { return v.category === state.category; });

    grid.innerHTML = list.map(function (v) {
      var selected = v.id === state.selectedId;
      return (
        '<button type="button" class="fleet-card' + (selected ? ' is-selected' : '') + '" data-vehicle-id="' + v.id + '">' +
          '<div class="frame-lr-ring">' +
            '<div class="frame-lr">' +
              '<img src="' + v.image + '" alt="' + v.alt[state.lang] + '" loading="lazy" decoding="async" />' +
            '</div>' +
          '</div>' +
          '<div class="fleet-card-top">' +
            '<span class="fleet-cat">' + v.category + '</span>' +
            '<span class="fleet-status">' + v.availability[state.lang] + '</span>' +
          '</div>' +
          '<h3 class="fleet-name">' + v.name[state.lang] + '</h3>' +
          '<div class="fleet-specs-line">' + v.shortMeta[state.lang] + '</div>' +
          '<div class="fleet-price-row">' +
            '<span class="fleet-price tabular">' + t.fromPrefix + ' ' + formatRupiah(v.dailySelfDrive) + ' ' + t.dayUnit + '</span>' +
            '<span class="fleet-cta">' + t.viewDetail + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    var filterBtns = document.querySelectorAll('[data-filter]');
    for (var i = 0; i < filterBtns.length; i++) {
      filterBtns[i].classList.toggle('is-active', filterBtns[i].getAttribute('data-filter') === state.category);
    }

    var cards = grid.querySelectorAll('[data-vehicle-id]');
    for (var j = 0; j < cards.length; j++) {
      cards[j].addEventListener('click', function () {
        state.selectedId = this.getAttribute('data-vehicle-id');
        renderFleet();
        renderDetail();
        var selectUnit = document.getElementById('field-unit');
        if (selectUnit) selectUnit.value = state.selectedId;
        var detailEl = document.getElementById('detail-kendaraan');
        if (detailEl) detailEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  function renderDetail() {
    var v = getSelectedVehicle();
    var t = UI[state.lang];
    var img = document.getElementById('detail-img');
    var name = document.getElementById('detail-name');
    var desc = document.getElementById('detail-desc');
    var cat = document.getElementById('detail-cat');
    var trans = document.getElementById('detail-trans');
    var cap = document.getElementById('detail-cap');
    var fuel = document.getElementById('detail-fuel');
    var year = document.getElementById('detail-year');
    var feats = document.getElementById('detail-features');
    var price = document.getElementById('detail-price');
    var suffix = document.getElementById('detail-price-suffix');
    var waBtn = document.getElementById('detail-wa-btn');

    if (img) {
      img.src = v.image;
      img.alt = v.alt[state.lang];
    }
    if (name) name.textContent = v.name[state.lang];
    if (desc) desc.textContent = v.desc[state.lang];
    if (cat) cat.textContent = v.category + ' · ' + v.availability[state.lang];
    if (trans) trans.textContent = v.transmission[state.lang];
    if (cap) cap.textContent = v.capacity[state.lang];
    if (fuel) fuel.textContent = v.fuel[state.lang];
    if (year) year.textContent = v.year;
    if (feats) {
      feats.innerHTML = v.features[state.lang].map(function (f) {
        return '<li>' + f + '</li>';
      }).join('');
    }

    var rate = state.driverMode === 'driver' ? v.dailySelfDrive + DRIVER_FEE : v.dailySelfDrive;
    if (price) price.textContent = formatRupiah(rate);
    if (suffix) suffix.textContent = state.driverMode === 'driver' ? t.priceSuffixDriver : t.priceSuffixSelf;

    var modeBtns = document.querySelectorAll('[data-driver-mode]');
    for (var i = 0; i < modeBtns.length; i++) {
      var act = modeBtns[i].getAttribute('data-driver-mode') === state.driverMode;
      modeBtns[i].classList.toggle('is-active', act);
      modeBtns[i].setAttribute('aria-pressed', act ? 'true' : 'false');
    }

    var modeLabel = state.driverMode === 'driver'
      ? (state.lang === 'en' ? 'With Driver' : 'Dengan Sopir')
      : (state.lang === 'en' ? 'Self-Drive' : 'Lepas Kunci');
    var msg = state.lang === 'en'
      ? 'Hello Lintas Roda, I would like to check availability for ' + v.name.en + ' (' + modeLabel + ', est. ' + formatRupiah(rate) + '/day).'
      : 'Halo Lintas Roda, saya ingin cek ketersediaan unit ' + v.name.id + ' (' + modeLabel + ', estimasi ' + formatRupiah(rate) + '/hari).';
    if (waBtn) waBtn.href = buildWaUrl(msg);
  }

  function renderGalleryCaptions() {
    var grid = document.getElementById('gallery-grid');
    if (!grid) return;
    grid.innerHTML = FLEET.map(function (v, idx) {
      var num = '0' + (idx + 1);
      return (
        '<figure class="gallery-item">' +
          '<div class="frame-lr">' +
            '<img src="' + v.image + '" alt="' + v.alt[state.lang] + '" loading="lazy" decoding="async" />' +
          '</div>' +
          '<figcaption>' +
            '<strong>' + v.name[state.lang] + '</strong>' +
            '<span class="tabular">' + num + '</span>' +
          '</figcaption>' +
        '</figure>'
      );
    }).join('');
  }

  function renderFormUnits() {
    var sel = document.getElementById('field-unit');
    if (!sel) return;
    var current = sel.value || state.selectedId;
    sel.innerHTML = FLEET.map(function (v) {
      return '<option value="' + v.id + '">' + v.name[state.lang] + '</option>';
    }).join('');
    sel.value = current;
  }

  function setLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'id';
    try { localStorage.setItem(STORAGE_KEY, state.lang); } catch (e) {}
    renderText();
    renderFleet();
    renderDetail();
    renderGalleryCaptions();
    renderFormUnits();
  }

  function setupEvents() {
    var langBtns = document.querySelectorAll('[data-lang-btn]');
    for (var i = 0; i < langBtns.length; i++) {
      langBtns[i].addEventListener('click', function () {
        setLanguage(this.getAttribute('data-lang-btn'));
      });
    }

    var filterBtns = document.querySelectorAll('[data-filter]');
    for (var j = 0; j < filterBtns.length; j++) {
      filterBtns[j].addEventListener('click', function () {
        state.category = this.getAttribute('data-filter') || 'ALL';
        renderFleet();
      });
    }

    var modeBtns = document.querySelectorAll('[data-driver-mode]');
    for (var k = 0; k < modeBtns.length; k++) {
      modeBtns[k].addEventListener('click', function () {
        state.driverMode = this.getAttribute('data-driver-mode') === 'driver' ? 'driver' : 'self';
        renderDetail();
      });
    }

    var toggle = document.getElementById('menu-toggle');
    var mobileNav = document.getElementById('mobile-nav');
    if (toggle && mobileNav) {
      toggle.addEventListener('click', function () {
        var open = mobileNav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      // Tutup menu otomatis saat layar berpindah ke ukuran desktop
      var desktopQuery = window.matchMedia('(min-width: 1024px)');
      var closeMenuOnDesktop = function (e) {
        if (!e.matches) return;
        mobileNav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      };
      if (desktopQuery.addEventListener) {
        desktopQuery.addEventListener('change', closeMenuOnDesktop);
      } else if (desktopQuery.addListener) {
        desktopQuery.addListener(closeMenuOnDesktop);
      }
      var mLinks = mobileNav.querySelectorAll('a');
      for (var m = 0; m < mLinks.length; m++) {
        mLinks[m].addEventListener('click', function () {
          mobileNav.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      }
    }

    var form = document.getElementById('rental-inquiry-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var t = UI[state.lang];
        var name = document.getElementById('field-name').value.trim();
        var phone = document.getElementById('field-phone').value.trim();
        var unitId = document.getElementById('field-unit').value;
        var mode = document.getElementById('field-mode').value;
        var date = document.getElementById('field-date').value.trim();
        var duration = document.getElementById('field-duration').value.trim() || '1';
        var notes = document.getElementById('field-notes').value.trim();
        var feedback = document.getElementById('form-feedback');

        if (!name || !phone || !date) {
          feedback.className = 'field-error';
          feedback.textContent = t.errRequired;
          return;
        }

        var unitObj = FLEET[0];
        for (var idx = 0; idx < FLEET.length; idx++) {
          if (FLEET[idx].id === unitId) unitObj = FLEET[idx];
        }

        var msg = state.lang === 'en'
          ? 'Hello Lintas Roda,\nName: ' + name + '\nWhatsApp: ' + phone + '\nCar: ' + unitObj.name.en + '\nService: ' + mode + '\nStart Date: ' + date + '\nDuration: ' + duration + ' day(s)\nNotes: ' + (notes || '-')
          : 'Halo Lintas Roda,\nNama: ' + name + '\nWhatsApp: ' + phone + '\nUnit: ' + unitObj.name.id + '\nLayanan: ' + mode + '\nTanggal Mulai: ' + date + '\nDurasi: ' + duration + ' hari\nCatatan: ' + (notes || '-');

        feedback.className = 'field-success';
        feedback.textContent = t.okSent;
        window.location.href = buildWaUrl(msg);
      });
    }

    // Active section scroll spy
    if ('IntersectionObserver' in window) {
      var navLinks = document.querySelectorAll('.desktop-nav .nav-link');
      var sectionMap = [
        { id: 'beranda-rental', href: '#beranda-rental' },
        { id: 'katalog-kendaraan', href: '#katalog-kendaraan' },
        { id: 'paket-sewa', href: '#paket-sewa' },
        { id: 'galeri', href: '#galeri' },
        { id: 'kontak', href: '#kontak' }
      ];
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var target = '#' + entry.target.id;
            navLinks.forEach(function (a) {
              a.classList.toggle('is-active', a.getAttribute('href') === target);
            });
          }
        });
      }, { rootMargin: '-40% 0px -50% 0px' });

      sectionMap.forEach(function (item) {
        var el = document.getElementById(item.id);
        if (el) obs.observe(el);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupEvents();
    setLanguage(state.lang);
  });
})();
