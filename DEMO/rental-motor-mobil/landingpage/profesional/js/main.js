/* ==========================================================================
   Karsa Oto — Pure Vanilla JavaScript (Landing Page Professional)
   Features: Bilingual ID/EN, Smooth Section Transitions, Active Scroll Spy,
             Mobile Drawer, Vertical Service Tabs, Fleet & Gallery Filters,
             14-Photo Lightbox, 2 YouTube Facade Embeds, Monograph Testimonial
             Slider + Counter, FAQ Accordion, & Validated Booking Form
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'karsa_oto_lang';
  var WA_NUMBER = '628118890440';

  /* All 14 Fleet & Service Photos (Every plate censored, Legal WebP Assets) */
  var GALLERY_PHOTOS = [
    {
      src: 'assets/images/car-01.webp',
      id: 'Jajaran SUV dan Sedan Eksekutif Karsa Oto di Teras Lobi Gedung Modern',
      en: 'Karsa Oto Executive SUV & Sedan Fleet Outside Modern Building Lobby'
    },
    {
      src: 'assets/images/car-02.webp',
      id: 'Lounge Penyambutan & Concierge Penyerahan Unit Kebayoran Baru',
      en: 'Kebayoran Baru Vehicle Handover Lounge & Concierge Reception'
    },
    {
      src: 'assets/images/car-03.webp',
      id: 'Genesis G80 Sedan Eksekutif di Jalur Pesisir Tebing Bali',
      en: 'Genesis G80 Executive Sedan Along Bali Coastal Cliff Road'
    },
    {
      src: 'assets/images/car-04.webp',
      id: 'Kabin Mewah Luxury MPV dengan Kursi Captain Seat & Panoramic Sunroof',
      en: 'Luxury MPV Cabin Featuring Cream Captain Seats & Panoramic Sunroof'
    },
    {
      src: 'assets/images/car-05.webp',
      id: 'SUV Listrik Modern Bebas Ganjil-Genap dengan Jarak Tempuh 450 km',
      en: 'Modern Electric Crossover SUV Exempt from Odd-Even Traffic Rules'
    },
    {
      src: 'assets/images/car-06.webp',
      id: 'Layanan Chauffeur Profesional Berseragam Resmi & Ramah Tamu VIP',
      en: 'Suited Professional Chauffeur Service for Corporate & VIP Guests'
    },
    {
      src: 'assets/images/car-07.webp',
      id: 'Kokpit Depan Kelas Bisnis dengan Panel Kayu & Jok Kulit Berjahit',
      en: 'Business Class Cockpit with Walnut Trim & Hand-Stitched Leather'
    },
    {
      src: 'assets/images/car-08-mpv.webp',
      id: 'Toyota Alphard Executive Lounge Putih untuk Keluarga & Delegasi',
      en: 'White Toyota Alphard Executive Lounge for Families & Delegations'
    },
    {
      src: 'assets/images/car-09-sedan.webp',
      id: 'BMW Seri 5 G60 Biru Metalik dengan Kenyamanan Kelas Eksekutif',
      en: 'Blue Metallic BMW 5 Series G60 Executive Business Sedan'
    },
    {
      src: 'assets/images/car-10-coupe.webp',
      id: 'Dasbor Ergonomis & Pemeriksaan Kesiapan Kemudi di Pool Armada',
      en: 'Ergonomic Driver Cockpit & Fleet Pool Departure Readiness'
    },
    {
      src: 'assets/images/car-11.webp',
      id: 'Innova Zenix Q Hybrid Family MPV untuk Perjalanan Keluarga & Wisata',
      en: 'Silver Innova Zenix Q Hybrid MPV for Family Travel & Scenic Trips'
    },
    {
      src: 'assets/images/car-12.webp',
      id: 'Range Rover & Premium 4x4 SUV Siap Menjangkau Rute Resor Bali',
      en: 'Black Luxury 4x4 SUV Parked at Modern Bali Villa Courtyard'
    },
    {
      src: 'assets/images/car-13.webp',
      id: 'Penjemputan Bandara Internasional dengan Layanan Bagasi Pengemudi',
      en: 'International Airport Arrival Meet-and-Greet Chauffeur Transfer'
    },
    {
      src: 'assets/images/car-14.webp',
      id: 'Teknisi Melakukan Inspeksi Teknis 32 Titik Sebelum Serah Terima Unit',
      en: 'Technician Conducting 32-Point Pre-Dispatch Inspection in Service Bay'
    }
  ];

  var SERVICE_TABS = {
    self: {
      modeValue: 'Lepas Kunci',
      img: 'assets/images/car-05.webp',
      altKey: 'alt_05',
      id: {
        kicker: 'Privasi Maksimal · Minimal Sewa 24 Jam',
        title: 'Sewa Lepas Kunci Harian & Mingguan',
        desc: 'Ideal bagi penyewa yang mengutamakan kendali penuh serta privasi berkendara bersama keluarga atau agenda pribadi. Unit diantar langsung ke kediaman, kantor, maupun hotel dengan verifikasi dokumen digital ringkas.',
        bullets: [
          'Verifikasi cepat: e-KTP, SIM A aktif, kartu identitas kerja/NPWP, dan bukti domisili',
          'Tersedia pilihan unit listrik & hybrid bebas pembatasan ganjil-genap Jakarta',
          'Gratis pengantaran dan penjemputan dalam kota untuk durasi sewa minimal 3 hari'
        ],
        cta: 'Ajukan Sewa Lepas Kunci'
      },
      en: {
        kicker: 'Full Privacy · 24-Hour Minimum Rental',
        title: 'Daily & Weekly Self-Drive Rental',
        desc: 'Ideal for travelers who prefer full driving independence with family or private schedules. Vehicles arrive directly at your residence, office, or hotel following streamlined verification.',
        bullets: [
          'Fast digital checks: National ID/Passport, active SIM A/IDP, work ID, and itinerary',
          'Jakarta odd-even exempt electric and hybrid vehicle lineup available',
          'Complimentary city delivery and pickup for rentals of 3 days or longer'
        ],
        cta: 'Request Self-Drive Unit'
      }
    },
    driver: {
      modeValue: 'Dengan Pengemudi',
      img: 'assets/images/car-06.webp',
      altKey: 'alt_06',
      id: {
        kicker: 'Layanan Chauffeur · Paket 12 Jam & Full-Day',
        title: 'Perjalanan Tenang Bersama Pengemudi Berpengalaman',
        desc: 'Hemat tenaga dari kepadatan lalu lintas dan pencarian parkir. Pengemudi kami menguasai rute bisnis Jakarta–Bandung serta jalur wisata Bali dengan standar etika tamu VIP.',
        bullets: [
          'Pengemudi berseragam rapi, santun, dan fasih berkomunikasi bahasa Inggris dasar',
          'Pilihan tarif dasar (BBM & tol per struk) atau paket All-In satu tagihan',
          'Kabin dilengkapi air mineral dingin, tisu basah, dan kabel pengisi daya ponsel'
        ],
        cta: 'Pesan Dengan Pengemudi'
      },
      en: {
        kicker: 'Chauffeur Service · 12-Hour & Full-Day Packages',
        title: 'Effortless Journeys with Seasoned Chauffeurs',
        desc: 'Leave city congestion and parking coordination behind. Our uniformed drivers navigate Jakarta–Bandung business corridors and Bali resort routes with quiet executive etiquette.',
        bullets: [
          'Uniformed chauffeurs fluent in Indonesian and conversational English',
          'Choose base rate (actual fuel/toll receipts) or consolidated All-In billing',
          'Cabin stocked with chilled mineral water and multi-port device chargers'
        ],
        cta: 'Book Chauffeur Service'
      }
    },
    airport: {
      modeValue: 'Antar-Jemput Bandara',
      img: 'assets/images/car-13.webp',
      altKey: 'alt_13',
      id: {
        kicker: 'Tepat Waktu · Pantau Jadwal Penerbangan Real-Time',
        title: 'Antar-Jemput Bandara Soekarno-Hatta, Halim & Ngurah Rai',
        desc: 'Penjemputan langsung di pintu kedatangan lengkap dengan papan nama tamu serta bantuan bagasi. Masa tunggu fleksibel tanpa kekhawatiran saat jadwal penerbangan bergeser.',
        bullets: [
          'Pemantauan nomor penerbangan otomatis dengan gratis tunggu 60 menit pertama',
          'Titik temu di Terminal 1–3 Soetta, Halim, maupun Kedatangan Bali',
          'Cocok bagi tamu direksi, keluarga rombongan, hingga wisatawan mancanegara'
        ],
        cta: 'Jadwalkan Penjemputan Bandara'
      },
      en: {
        kicker: 'On-Time Arrival · Live Flight Tracking Included',
        title: 'Soekarno-Hatta, Halim & Ngurah Rai Airport Transfers',
        desc: 'Meet-and-greet service directly at arrivals with personalized name signage and luggage support. Complimentary waiting flexibility whenever flight schedules shift.',
        bullets: [
          'Automated flight tracking with complimentary first 60 minutes arrival wait time',
          'Pickup coverage across Terminals 1–3 CGK, Halim, and Bali arrival halls',
          'Tailored for corporate executives, traveling families, and VIP guests'
        ],
        cta: 'Schedule Airport Pickup'
      }
    },
    corp: {
      modeValue: 'Kontrak Korporat',
      img: 'assets/images/car-03.webp',
      altKey: 'alt_03',
      id: {
        kicker: 'Sewa Bulanan & Tahunan · Faktur Pajak Resmi PPN',
        title: 'Pengadaan Armada Operasional Direksi & Perusahaan',
        desc: 'Kurangi beban penyusutan aset dan biaya perawatan armada kantor. Karsa Oto menangani servis berkala bengkel resmi, perpanjangan pajak, asuransi, dan mobil pengganti selama kontrak.',
        bullets: [
          'Pembayaran termin korporat disertai e-Faktur PPN dan kuitansi resmi',
          'Penggantian ban, aki, serta servis rutin seluruhnya di bengkel resmi APM',
          'Unit cadangan otomatis tersedia setiap kali mobil utama masuk perawatan'
        ],
        cta: 'Minta Penawaran Korporat'
      },
      en: {
        kicker: 'Monthly & Annual Leases · Official VAT Invoicing',
        title: 'Executive & Corporate Fleet Leasing Programs',
        desc: 'Eliminate balance-sheet depreciation and fleet administration overhead. Karsa Oto manages dealer servicing, annual registration, comprehensive coverage, and backup vehicles.',
        bullets: [
          'Corporate invoice terms supported with official VAT tax invoices (e-Faktur)',
          'Authorized dealer servicing, tires, and battery replacements fully covered',
          'Automatic replacement car dispatch during scheduled maintenance windows'
        ],
        cta: 'Request Corporate Quote'
      }
    }
  };

  var I18N = {
    id: {
      meta_title: 'Karsa Oto – Rental Mobil Eksekutif & Keluarga Jakarta Bali',
      meta_desc: 'Karsa Oto menghadirkan layanan sewa mobil mewah, MPV keluarga, sedan eksekutif, dan SUV listrik di Jakarta Selatan dan Bali dengan inspeksi 32 titik serta pengemudi profesional.',
      skip_link: 'Lewati ke konten utama',
      nav_about: 'Tentang',
      nav_services: 'Layanan',
      nav_fleet: 'Armada',
      nav_packages: 'Paket',
      nav_process: 'Proses',
      nav_gallery: 'Galeri',
      nav_faq: 'FAQ',
      nav_contact: 'Kontak',
      nav_cta: 'Pesan Unit',
      hero_kicker: 'Jakarta Selatan · Denpasar Bali · Sejak 2019',
      hero_title: 'Standar Baru Mobilitas Eksekutif & Perjalanan Privat',
      hero_subtitle: 'Setiap unit Karsa Oto dirawat setara koleksi pribadi—armada keluaran 2023–2026 dengan inspeksi teknis 32 titik, pilihan lepas kunci maupun pengemudi berpengalaman, serta kontrak sewa yang jelas sejak awal.',
      hero_cta_primary: 'Jelajahi Koleksi Armada',
      hero_cta_secondary: 'Konsultasi Pemesanan',
      metric_units: 'Armada 2023–2026 Siap Jalan',
      metric_check: 'Pemeriksaan Bengkel Resmi',
      metric_replace: 'Jaminan Mobil Pengganti',
      metric_insurance: 'Asuransi Komprehensif Penuh',
      hero_inset_kicker: 'Standar Kabin',
      hero_inset_title: 'Sterilisasi Ozon & Detailing Interior →',
      about_eyebrow: 'Tentang Karsa Oto',
      about_title: 'Bermula dari Kurasi Garasi Pribadi, Menetapkan Standar Kenyamanan Lintas Kota',
      about_p1: 'Berdiri di Jakarta Selatan sejak 2019, Karsa Oto dibangun dari satu prinsip sederhana: mobil sewaan seharusnya memiliki kesegaran kabin, kehalusan suspensi, dan ketepatan dokumen yang sama nyamannya seperti kendaraan milik sendiri.',
      about_p2: 'Baik untuk agenda direksi di pusat bisnis Jakarta maupun perjalanan keluarga menelusuri pesisir Bali, seluruh kendaraan kami berstatus perawatan bengkel resmi APM dan diserahkan dalam kondisi tangki penuh.',
      vision_label: 'Visi',
      vision_text: 'Menjadi mitra mobilitas darat paling terpercaya di Indonesia melalui keandalan armada terkurasi dan keramahan concierge berstandar butik.',
      mission_label: 'Misi',
      mission_text: 'Menerapkan inspeksi teknis 32 titik tanpa kompromi, membina pengemudi berlisensi resmi, serta menjamin keterbukaan kontrak tanpa biaya terselubung.',
      about_caption: 'Pool & Lounge Penyerahan Unit · Kebayoran Baru, Jakarta Selatan',
      srv_eyebrow: 'Skema Layanan',
      srv_title: 'Pilihan Layanan Terukur Sesuai Ritme Agenda',
      srv_link_pricing: 'Bandingkan Paket & Tarif →',
      tab_self: 'Lepas Kunci',
      tab_driver: 'Dengan Pengemudi',
      tab_airport: 'Antar-Jemput Bandara',
      tab_corp: 'Kontrak Korporat',
      fleet_eyebrow: 'Koleksi Armada',
      fleet_title: 'Armada Terawat Siap Jalan di Jakarta & Bali',
      filter_all: 'Semua (6)',
      filter_mpv: 'MPV & Lounge',
      filter_sedan: 'Sedan Eksekutif',
      filter_suv: 'SUV & Listrik',
      cat_mpv: 'Luxury MPV · 2025',
      price_alphard: 'Rp 2.850.000 / hari',
      desc_alphard: 'Kursi ottoman elektrik berlapis kulit premium, sunroof ganda, dan suspensi hening untuk keluarga atau tamu VVIP.',
      spec_alphard: '7 Penumpang · Hybrid e-CVT · Termasuk Pengemudi',
      cat_sedan: 'Executive Sedan · 2025',
      price_bmw: 'Rp 3.100.000 / hari',
      desc_bmw: 'Siluet bisnis berwibawa dengan peredaman kabin kelas utama untuk mobilitas direksi, penjemputan bandara, atau acara resmi.',
      spec_bmw: '4 Penumpang · Steptronic 8-Speed · Opsi Lepas Kunci',
      cat_ev: 'Electric SUV · 2025',
      price_ev: 'Rp 1.450.000 / hari',
      desc_ev: 'Bebas aturan ganjil-genap DKI Jakarta, kabin datar lega tanpa getaran mesin, serta jarak tempuh 450 km sekali isi daya.',
      spec_ev: '5 Penumpang · Listrik Murni · Pengisian Daya Gratis Pool',
      cat_family: 'Family Hybrid · 2025',
      price_zenix: 'Rp 950.000 / hari',
      desc_zenix: 'Kabin lega berkursi captain seat dengan efisiensi bahan bakar tinggi untuk perjalanan keluarga serta perjalanan dinas luar kota.',
      spec_zenix: '6–7 Penumpang · Hybrid CVT · Opsi Lepas Kunci',
      cat_flagship: 'Flagship EV · 2025',
      price_g80: 'Rp 3.200.000 / hari',
      desc_g80: 'Kabin senyap berlapis kulit Nappa dan tirai elektrik belakang untuk tamu diplomatik, acara kenegaraan, serta konferensi puncak.',
      spec_g80: '4 Penumpang · AWD Listrik · Layanan Chauffeur',
      cat_touring: 'Premium 4x4 SUV · 2024',
      price_suv: 'Rp 1.850.000 / hari',
      desc_suv: 'Ground clearance ideal untuk kontur perbukitan Ubud, Uluwatu, maupun Puncak dengan ruang bagasi besar untuk peralatan keluarga.',
      spec_suv: '5–7 Penumpang · Otomatis 4x4 · Opsi Lepas Kunci',
      btn_book_unit: 'Pesan Unit Ini',
      adv_eyebrow: 'Mengapa Karsa Oto',
      adv_title: 'Enam Kepastian Layanan di Setiap Kunci yang Diserahkan',
      adv_aside: 'Semua komitmen operasional kami dicantumkan tertulis di perjanjian sewa resmi.',
      adv_1_t: 'Inspeksi Teknis 32 Titik',
      adv_1_d: 'Tekanan ban, ketebalan kampas rem, aki, cairan radiator, hingga kesejukan AC diperiksa sebelum setiap keberangkatan.',
      adv_2_t: 'Sterilisasi Ozon Antar-Sewa',
      adv_2_d: 'Seluruh jok, setir, dan saluran udara disanitasi uap kering agar kabin bebas asap rokok serta aman bagi anak.',
      adv_3_t: 'Jaminan Unit Pengganti Cepat',
      adv_3_d: 'Bila terjadi kendala teknis di jalan, unit pengganti setara atau lebih tinggi dikirim dalam waktu maksimal 2 jam.',
      adv_4_t: 'Kontrak Transparan Tanpa Pungutan',
      adv_4_d: 'Seluruh tarif dasar, uang lembur pengemudi, cakupan asuransi, dan batas area tertulis gamblang sebelum pembayaran DP.',
      adv_5_t: 'Pilihan Armada Bebas Ganjil-Genap',
      adv_5_d: 'Unit EV berpelat khusus serta mobil Hybrid siap menembus jalur utama Jakarta tanpa terhambat jadwal ganjil-genap.',
      adv_6_t: 'Dukungan Darurat & Concierge 24 Jam',
      adv_6_d: 'Tim koordinator di Jakarta Selatan dan Bali selalu aktif memantau jadwal penerbangan serta siap membantu kapan pun dibutuhkan.',
      pkg_eyebrow: 'Paket & Tarif',
      pkg_title: 'Struktur Tarif Terbuka Sesuai Kebutuhan',
      pkg_aside: 'Berlaku tarif khusus mingguan dan bulanan untuk kebutuhan proyek serta korporat.',
      pkg_from: 'Mulai',
      pkg_per_day: '/hari',
      pkg_per_12h: '/12 jam',
      pkg_per_month: '/bulan',
      pkg_btn: 'Pilih Paket Ini',
      pkg1_kicker: 'Sewa Mandiri 24 Jam',
      pkg1_title: 'Paket Harian Lepas Kunci',
      pkg1_b1: 'Armada Innova Zenix Hybrid, SUV 4x4, atau Hyundai Ioniq 5',
      pkg1_b2: 'Pemakaian fleksibel penuh selama 24 jam per hari sewa',
      pkg1_b3: 'Termasuk asuransi komprehensif All-Risk resmi',
      pkg1_b4: 'Gratis antar-jemput dalam kota untuk sewa minimal 3 hari',
      pkg2_kicker: 'Paling Diminati · VIP & Keluarga',
      pkg2_title: 'Paket Eksekutif Dengan Pengemudi',
      pkg2_b1: 'Pengemudi berseragam resmi, santun, dan berbahasa Inggris dasar',
      pkg2_b2: 'Air mineral dingin, tisu basah, dan pengisi daya ponsel multi-port',
      pkg2_b3: 'Pemantauan jadwal penerbangan gratis pada layanan bandara',
      pkg2_b4: 'Tersedia opsi All-In (termasuk BBM, tol, dan biaya parkir resmi)',
      pkg3_kicker: 'B2B · Kontrak Bulanan & Tahunan',
      pkg3_title: 'Paket Armada Korporat',
      pkg3_b1: 'Faktur pajak e-Faktur PPN resmi serta termin tagihan korporat',
      pkg3_b2: 'Seluruh servis rutin, ban, aki, dan STNK ditangani penuh Karsa Oto',
      pkg3_b3: 'Unit cadangan otomatis saat kendaraan masuk jadwal servis',
      pkg3_b4: 'Manajer akun khusus untuk pengelolaan multi-unit perusahaan',
      proc_eyebrow: 'Alur Pemesanan',
      proc_title: 'Empat Tahap Serah Terima Tanpa Hambatan',
      proc_aside: 'Persetujuan verifikasi digital rata-rata selesai dalam 15 menit pada jam operasional.',
      step1_t: 'Konsultasi & Kunci Jadwal',
      step1_d: 'Pilih unit, kota pemakaian, serta tanggal sewa melalui formulir atau WhatsApp untuk memastikan ketersediaan jadwal real-time.',
      step2_t: 'Verifikasi Dokumen Ringkas',
      step2_d: 'Untuk lepas kunci, cukup kirim foto e-KTP/Paspor, SIM A aktif, serta kartu identitas kerja atau itinerary perjalanan.',
      step3_t: 'Inspeksi & Sterilisasi Unit',
      step3_d: 'Tim bengkel kami menyelesaikan daftar periksa teknis 32 titik dan sterilisasi ozon kabin dua jam sebelum pengantaran.',
      step4_t: 'Serah Terima di Lokasi Anda',
      step4_d: 'Unit diantar tepat waktu ke kediaman, kantor, bandara, atau vila disertai dokumentasi kondisi bersama secara digital.',
      insp_kicker: 'Jaminan Kesiapan Teknis',
      insp_title: 'Serah Terima Tepat Waktu dengan Laporan Kondisi Tertulis',
      insp_desc: 'Setiap unit yang meninggalkan pool Karsa Oto wajib melewati validasi komputerisasi tekanan angin, sisa ketebalan rem, kelistrikan baterai hybrid/EV, serta pencatatan bodi bersama penyewa melalui foto berstempel waktu.',
      insp_cta: 'Cek Ketersediaan Tanggal',
      gal_eyebrow: 'Dokumentasi Armada (14 Foto)',
      gal_title: 'Galeri Unit, Detail Kabin & Operasional Lapangan',
      gal_f_all: 'Semua (14)',
      gal_f_cabin: 'Kabin & Kokpit',
      gal_f_ext: 'Eksterior',
      gal_f_srv: 'Layanan',
      gal_open_all: 'Lihat Seluruh 14 Foto dalam Lightbox',
      cap_01: 'Barisan Eksekutif Jakarta',
      cap_02: 'Lounge Serah Terima',
      cap_03: 'Genesis G80 Rute Bali',
      cap_04: 'Kabin Captain Seat',
      cap_05: 'Unit Listrik Bebas Ganjil-Genap',
      cap_06: 'Chauffeur Berseragam',
      cap_07: 'Kokpit Kelas Bisnis',
      cap_08: 'Armada Alphard Delegasi',
      cap_09: 'BMW Seri 5 G60',
      cap_10: 'Kesiapan Kemudi',
      cap_11: 'Innova Zenix Hybrid',
      cap_12: 'SUV 4x4 Resor Bali',
      cap_13: 'Antar-Jemput Bandara VIP',
      cap_14: 'Inspeksi 32 Titik',
      vid_eyebrow: 'Dokumentasi Video',
      vid_title: 'Standar Persiapan Armada & Pengalaman Kabin',
      vid_play: 'Putar Video',
      vid_1_alt: 'Cuplikan video pemeriksaan teknis 32 titik armada Karsa Oto',
      vid_1_t: 'Prosedur Inspeksi 32 Titik & Sterilisasi Kabin',
      vid_1_d: 'Penjelasan alur pemeriksaan kelayakan mekanis, kelistrikan EV/Hybrid, hingga sanitasi kabin sebelum unit dikirim.',
      vid_2_alt: 'Cuplikan video kenyamanan kabin Captain Seat MPV Karsa Oto',
      vid_2_t: 'Ulasan Kabin Alphard HEV & Standar Layanan Chauffeur',
      vid_2_d: 'Mengintip kenyamanan kursi captain seat, kelengkapan fasilitas perjalanan bisnis, serta ketepatan waktu di bandara.',
      testi_eyebrow: 'Ulasan Pelanggan',
      testi_title: 'Kepercayaan dari Tamu Korporat & Keluarga',
      t1_quote: '“Sejak beralih ke Karsa Oto untuk seluruh agenda tamu direksi di Jakarta, tidak pernah sekalipun terjadi keterlambatan penjemputan di Terminal 3. Kabin Alphard dan Genesis G80 selalu wangi bersih tanpa asap rokok.”',
      t1_name: 'Prasetyo Nugroho',
      t1_role: 'Kepala Operasional Korporat · SCBD Jakarta',
      t2_quote: '“Kami sewa Innova Zenix Hybrid lepas kunci 5 hari di Bali untuk liburan keluarga besar. Dokumen diverifikasi cepat secara daring, dan unit tiba tepat waktu di lobi vila daerah Seminyak.”',
      t2_name: 'Nadia Kusuma',
      t2_role: 'Arsitek Prinsipal · Bandung',
      t3_quote: '“Hyundai Ioniq 5 dari Karsa Oto sangat memudahkan rapat maraton di kawasan Sudirman dan Kuningan karena bebas ganjil-genap. Kontrak sewanya pun lugas tanpa tambahan biaya aneh saat pengembalian.”',
      t3_name: 'Rendy Halim',
      t3_role: 'Managing Partner Konsultan · Jakarta Selatan',
      t4_quote: '“Pengemudi kami selama kunjungan investor di Ubud dan Nusa Dua sangat menguasai rute alternatif saat jam padat dan selalu hadir 15 menit lebih awal sebelum jadwal jalan.”',
      t4_name: 'Claire Wijaya',
      t4_role: 'Direktur Acara & Hospitality · Denpasar',
      faq_eyebrow: 'Pertanyaan Umum',
      faq_title: 'Ketentuan Sewa & Pertanyaan Populer',
      faq_aside: 'Masih memiliki kebutuhan rute khusus, permintaan car seat bayi, atau faktur pajak perusahaan? Tim reservasi kami siap memberi penjelasan rinci sebelum Anda mengonfirmasi unit.',
      faq_cta: 'Hubungi Tim Reservasi →',
      faq1_q: 'Apa saja dokumen yang dibutuhkan untuk sewa mobil lepas kunci?',
      faq1_a: 'Anda cukup menyiapkan e-KTP atau Paspor, SIM A aktif (atau International Driving Permit untuk WNA), identitas pekerjaan atau NPWP, serta tiket penerbangan pulang-pergi / reservasi akomodasi bila berstatus tamu luar kota.',
      faq2_q: 'Bagaimana ketentuan asuransi dan jaminan selama masa pemakaian?',
      faq2_a: 'Seluruh armada dilindungi asuransi All-Risk komprehensif. Jika terjadi insiden lalu lintas di luar kelalaian pelanggaran aturan hukum, penyewa hanya menanggung biaya klaim risiko sendiri (own risk) resmi sesuai polis yang tertera pada kontrak.',
      faq3_q: 'Apakah tersedia pengiriman unit langsung ke Bandara Soekarno-Hatta atau Ngurah Rai?',
      faq3_a: 'Ya, kami melayani serah terima langsung di area kedatangan Terminal 1, 2, 3 Bandara Soekarno-Hatta, Halim Perdanakusuma, dan Bandara Internasional I Gusti Ngurah Rai Bali lengkap dengan pemantauan nomor penerbangan.',
      faq4_q: 'Apakah layanan pengemudi mencakup opsi tarif All-In (BBM, tol, parkir)?',
      faq4_a: 'Anda dapat memilih tarif dasar (BBM, tol, dan parkir dibayarkan langsung sesuai struk aktual) maupun paket All-In agar seluruh tagihan perjalanan perusahaan tercetak praktis dalam satu invoice.',
      faq5_q: 'Bagaimana bila jadwal kepulangan diperpanjang atau mobil butuh bantuan darurat?',
      faq5_a: 'Perpanjangan durasi dapat dikonfirmasi minimal 6 jam sebelum waktu kembali selesai lewat WhatsApp. Apabila ada gangguan teknis di jalan, unit pengganti setara segera diberangkatkan dari pool terdekat.',
      cta_eyebrow: 'Reservasi Prioritas',
      cta_title: 'Pastikan Ketersediaan Unit Pilihan Anda Hari Ini',
      cta_desc: 'Konsultasikan rute, jumlah penumpang, serta durasi sewa langsung kepada koordinator armada Karsa Oto Jakarta & Bali.',
      cta_primary: 'Isi Formulir Pemesanan',
      cta_secondary: 'Chat WhatsApp',
      cnt_eyebrow: 'Hubungi Karsa Oto',
      cnt_title: 'Pool Resmi & Meja Reservasi Jakarta · Bali',
      cnt_desc: 'Tim kami beroperasi setiap hari pukul 06.00–22.00 WIB/WITA untuk pengantaran unit, dengan jalur bantuan darurat siaga 24 jam penuh bagi penyewa aktif.',
      cnt_jkt_label: 'Kantor & Pool Jakarta Selatan',
      cnt_bali_label: 'Pool Operasional Bali',
      cnt_channels_label: 'Telepon, WhatsApp & Surel',
      cnt_social_label: 'Media Sosial',
      form_kicker: 'Reservasi Tervalidasi',
      form_title: 'Formulir Pengajuan Unit Karsa Oto',
      form_note: 'Validasi dilakukan langsung pada peramban untuk menjaga privasi dan meneruskan rincian resmi ke WhatsApp koordinator kami.',
      lbl_name: 'Nama Lengkap *',
      ph_name: 'Contoh: Hendra Gunawan',
      lbl_phone: 'Nomor WhatsApp *',
      lbl_unit: 'Pilihan Armada *',
      opt_choose_unit: '-- Pilih Unit --',
      lbl_mode: 'Skema Layanan *',
      opt_self: 'Lepas Kunci (24 Jam)',
      opt_driver: 'Dengan Pengemudi',
      opt_airport: 'Antar-Jemput Bandara',
      opt_corp: 'Kontrak Bulanan / Korporat',
      lbl_start: 'Tanggal Mulai *',
      lbl_end: 'Tanggal Selesai *',
      lbl_notes: 'Kota Penyerahan, Alamat, atau Permintaan Khusus',
      ph_notes: 'Contoh: Antar ke Hotel daerah Senopati jam 08.00 WIB, tambahan kursi bayi.',
      btn_submit: 'Verifikasi & Buat Pesan WhatsApp',
      footer_about: 'Penyedia layanan sewa mobil eksekutif, keluarga, dan korporat dengan inspeksi 32 titik di Jakarta Selatan dan Bali sejak 2019.',
      footer_nav: 'Bagian Halaman',
      footer_info: 'Informasi & Bantuan',
      footer_why: 'Standar Layanan',
      footer_testi: 'Testimoni Klien',
      footer_office: 'Kontak Resmi',
      footer_copy: '© 2026 Karsa Oto Indonesia. Seluruh hak cipta dilindungi.',
      wa_label: 'Chat WhatsApp',
      wa_greeting: 'Halo Karsa Oto, saya ingin menanyakan ketersediaan unit sewa.',
      alt_01: 'Jajaran SUV dan sedan eksekutif Karsa Oto di teras lobi gedung modern saat senja',
      alt_02: 'Lounge penyambutan dan serah terima unit Karsa Oto dengan jajaran sedan terawat',
      alt_03: 'Genesis G80 sedan eksekutif melaju di jalur pesisir tebing Bali',
      alt_04: 'Interior Captain Seat MPV Luxury dengan sunroof panoramik',
      alt_05: 'SUV listrik modern berwarna biru gelap di jalan berpalem tropis',
      alt_06: 'Pengemudi berseragam rapi melayani tamu bisnis',
      alt_07: 'Detail kokpit depan berlapis kulit jahitan halus dan panel kayu eksekutif',
      alt_08: 'Toyota Alphard Executive Lounge putih berjajar untuk penjemputan VIP',
      alt_09: 'Sedan eksekutif BMW Seri 5 biru metalik di area gedung bisnis',
      alt_10: 'Dasbor dan setir kemudi yang dicek menjelang keberangkatan',
      alt_11: 'MPV Hybrid Innova Zenix Q berwarna perak melintas di jalur lintas kota',
      alt_12: 'SUV 4x4 hitam elegan terparkir di halaman vila modern Bali',
      alt_13: 'Penyambutan kedatangan bandara dengan pengemudi membantu bagasi',
      alt_14: 'Teknisi Karsa Oto melakukan pemeriksaan teknis 32 titik di ruang perawatan sebelum serah terima unit',
      err_name: 'Mohon isi nama lengkap minimal 2 karakter.',
      err_phone: 'Masukkan nomor WhatsApp aktif (9–15 digit angka).',
      err_unit: 'Silakan pilih unit armada terlebih dahulu.',
      err_start: 'Pilih tanggal mulai sewa.',
      err_end: 'Tanggal selesai tidak boleh mendahului tanggal mulai.',
      form_success: 'Rincian pengajuan berhasil diverifikasi. Lanjutkan ke WhatsApp untuk mengunci jadwal unit Anda:',
      form_wa_btn: 'Buka WhatsApp Reservasi →'
    },
    en: {
      meta_title: 'Karsa Oto – Executive & Family Car Rental Jakarta & Bali',
      meta_desc: 'Curated luxury MPVs, executive sedans, and electric SUVs across South Jakarta and Bali with 32-point dealer inspections and professional chauffeurs.',
      skip_link: 'Skip to main content',
      nav_about: 'About',
      nav_services: 'Services',
      nav_fleet: 'Fleet',
      nav_packages: 'Rates',
      nav_process: 'Process',
      nav_gallery: 'Gallery',
      nav_faq: 'FAQ',
      nav_contact: 'Contact',
      nav_cta: 'Reserve',
      hero_kicker: 'South Jakarta · Denpasar Bali · Est. 2019',
      hero_title: 'A Higher Standard of Executive & Private Mobility',
      hero_subtitle: 'Every Karsa Oto vehicle is maintained to private-collection standards—2023–2026 models with 32-point workshop inspections, self-drive or chauffeur options, and transparent rental agreements.',
      hero_cta_primary: 'Explore Fleet Collection',
      hero_cta_secondary: 'Booking Consultation',
      metric_units: '2023–2026 Vehicles Ready',
      metric_check: 'Pre-Dispatch Workshop Checks',
      metric_replace: 'Replacement Unit SLA',
      metric_insurance: 'Comprehensive Coverage',
      hero_inset_kicker: 'Cabin Standard',
      hero_inset_title: 'Ozone Sanitization & Interior Detailing →',
      about_eyebrow: 'About Karsa Oto',
      about_title: 'Rooted in Private-Garage Care, Built for Intercity Comfort',
      about_p1: 'Founded in South Jakarta in 2019, Karsa Oto began with a clear standard: rental cars should deliver the same spotless cabins, refined suspension, and tidy documentation as a cherished personal vehicle.',
      about_p2: 'Whether coordinating executive visits in central Jakarta or scenic family itineraries in Bali, every car follows authorized dealer servicing and arrives with a full tank or battery.',
      vision_label: 'Vision',
      vision_text: 'To stand as Indonesia’s most dependable ground-mobility partner through impeccably curated vehicles and boutique concierge hospitality.',
      mission_label: 'Mission',
      mission_text: 'Executing uncompromising 32-point technical checks, mentoring licensed chauffeurs, and guaranteeing clear contracts free of hidden charges.',
      about_caption: 'Dispatch Lounge & Pool · Kebayoran Baru, South Jakarta',
      srv_eyebrow: 'Service Modes',
      srv_title: 'Tailored Rental Formats Aligned to Your Schedule',
      srv_link_pricing: 'Compare Plans & Rates →',
      tab_self: 'Self-Drive',
      tab_driver: 'With Chauffeur',
      tab_airport: 'Airport Transfer',
      tab_corp: 'Corporate Lease',
      fleet_eyebrow: 'Fleet Collection',
      fleet_title: 'Inspected Vehicles Ready in Jakarta & Bali',
      filter_all: 'All (6)',
      filter_mpv: 'MPV & Lounge',
      filter_sedan: 'Executive Sedan',
      filter_suv: 'SUV & Electric',
      cat_mpv: 'Luxury MPV · 2025',
      price_alphard: 'IDR 2,850,000 / day',
      desc_alphard: 'Electric leather ottoman seats, dual sunroofs, and whisper-quiet hybrid suspension for VIP guests and families.',
      spec_alphard: '7 Seats · Hybrid e-CVT · Chauffeur Included',
      cat_sedan: 'Executive Sedan · 2025',
      price_bmw: 'IDR 3,100,000 / day',
      desc_bmw: 'Authoritative executive proportions with serene cabin insulation for board meetings, airport arrivals, and formal events.',
      spec_bmw: '4 Seats · 8-Speed Steptronic · Self-Drive Option',
      cat_ev: 'Electric SUV · 2025',
      price_ev: 'IDR 1,450,000 / day',
      desc_ev: 'Exempt from Jakarta odd-even restrictions, offering flat-floor comfort, zero engine vibration, and 450 km range.',
      spec_ev: '5 Seats · Pure Electric · Free Pool Charging',
      cat_family: 'Family Hybrid · 2025',
      price_zenix: 'IDR 950,000 / day',
      desc_zenix: 'Spacious captain-seat cabin delivering exceptional fuel efficiency for family holidays and regional assignments.',
      spec_zenix: '6–7 Seats · Hybrid CVT · Self-Drive Option',
      cat_flagship: 'Flagship EV · 2025',
      price_g80: 'IDR 3,200,000 / day',
      desc_g80: 'Hushed Nappa-leather cabin with motorized rear privacy blinds tailored for diplomatic visits and executive summits.',
      spec_g80: '4 Seats · Electric AWD · Chauffeur Included',
      cat_touring: 'Premium 4x4 SUV · 2024',
      price_suv: 'IDR 1,850,000 / day',
      desc_suv: 'Confident ground clearance for Ubud, Uluwatu, and highland routes with generous luggage room for longer stays.',
      spec_suv: '5–7 Seats · Automatic 4x4 · Self-Drive Option',
      btn_book_unit: 'Select This Vehicle',
      adv_eyebrow: 'Why Karsa Oto',
      adv_title: 'Six Written Assurances Delivered with Every Set of Keys',
      adv_aside: 'Every operational commitment is stated plainly in your official rental agreement.',
      adv_1_t: '32-Point Technical Inspection',
      adv_1_d: 'Tire pressure, brake pad life, battery health, coolant levels, and cabin climate cooling are verified prior to dispatch.',
      adv_2_t: 'Inter-Rental Ozone Sanitization',
      adv_2_d: 'Seats, steering wheels, and ventilation ducts undergo dry-steam ozone treatment for crisp, smoke-free cabins.',
      adv_3_t: 'Rapid Replacement Guarantee',
      adv_3_d: 'In the rare event of a mechanical issue, an equal or higher-tier replacement vehicle is dispatched within 2 hours.',
      adv_4_t: 'Transparent Written Agreements',
      adv_4_d: 'Base tariffs, chauffeur overtime terms, insurance limits, and coverage boundaries are agreed clearly before any deposit.',
      adv_5_t: 'Odd-Even Exempt City Access',
      adv_5_d: 'Blue-plate electric and select hybrid models move through central Jakarta boulevards without plate-schedule detours.',
      adv_6_t: '24/7 Concierge & Roadside Care',
      adv_6_d: 'Local coordinators in South Jakarta and Bali monitor flight arrivals continuously and remain reachable around the clock.',
      pkg_eyebrow: 'Packages & Rates',
      pkg_title: 'Clear Rate Tiers Built Around Real Itineraries',
      pkg_aside: 'Preferred weekly and monthly rate schedules apply for extended projects and corporate contracts.',
      pkg_from: 'From',
      pkg_per_day: '/day',
      pkg_per_12h: '/12 hrs',
      pkg_per_month: '/month',
      pkg_btn: 'Choose This Plan',
      pkg1_kicker: '24-Hour Independent Use',
      pkg1_title: 'Daily Self-Drive Plan',
      pkg1_b1: 'Innova Zenix Hybrid, 4x4 SUV, or Hyundai Ioniq 5 lineup',
      pkg1_b2: 'Full 24-hour rolling rental flexibility per booked day',
      pkg1_b3: 'Comprehensive All-Risk insurance coverage included',
      pkg1_b4: 'Complimentary city pickup & drop-off on 3+ day rentals',
      pkg2_kicker: 'Most Requested · VIP & Family',
      pkg2_title: 'Executive Chauffeur Plan',
      pkg2_b1: 'Uniformed, punctual drivers fluent in conversational English',
      pkg2_b2: 'Chilled bottled water, wet wipes, and multi-device chargers',
      pkg2_b3: 'Live flight-delay monitoring for all airport pickups',
      pkg2_b4: 'Optional All-In corporate rate (fuel, tolls & parking combined)',
      pkg3_kicker: 'B2B · Monthly & Annual Contracts',
      pkg3_title: 'Corporate Fleet Program',
      pkg3_b1: 'Official VAT e-Faktur documentation & corporate credit terms',
      pkg3_b2: 'Scheduled dealer maintenance, tires, batteries, and tax included',
      pkg3_b3: 'Automatic backup vehicle dispatch during service windows',
      pkg3_b4: 'Dedicated account coordinator for multi-unit corporate rosters',
      proc_eyebrow: 'Booking Flow',
      proc_title: 'Four Smooth Steps from Inquiry to Handover',
      proc_aside: 'Digital self-drive verification typically completes within 15 minutes during service hours.',
      step1_t: 'Consultation & Date Hold',
      step1_d: 'Confirm your vehicle, city, and schedule via form or WhatsApp so our pool team locks real-time availability.',
      step2_t: 'Streamlined Digital Check',
      step2_d: 'For self-drive bookings, upload your ID/Passport, active SIM A or IDP, and work badge or travel itinerary.',
      step3_t: 'Pre-Dispatch Inspection',
      step3_d: 'Workshop technicians complete the 32-point check and cabin ozone sanitization two hours before delivery.',
      step4_t: 'On-Time Location Handover',
      step4_d: 'Receive your car at home, office, airport, or villa accompanied by a shared timestamped photo condition log.',
      insp_kicker: 'Technical Assurance',
      insp_title: 'Punctual Handover Supported by a Logged Condition Report',
      insp_desc: 'Every car departing a Karsa Oto pool completes digital tire-pressure checks, brake inspection, hybrid/EV battery diagnostics, and a shared photographic walkaround.',
      insp_cta: 'Check Date Availability',
      gal_eyebrow: 'Fleet Archive (14 Photos)',
      gal_title: 'Vehicle Gallery, Cabin Details & Field Operations',
      gal_f_all: 'All (14)',
      gal_f_cabin: 'Cabins & Cockpits',
      gal_f_ext: 'Exteriors',
      gal_f_srv: 'Operations',
      gal_open_all: 'Open Full 14-Photo Lightbox',
      cap_01: 'Jakarta Executive Lineup',
      cap_02: 'Handover Reception Lounge',
      cap_03: 'Genesis G80 Coastal Bali',
      cap_04: 'Captain Seat Cabin',
      cap_05: 'Odd-Even Exempt EV',
      cap_06: 'Uniformed Chauffeur',
      cap_07: 'Business Class Cockpit',
      cap_08: 'Delegation Alphard Fleet',
      cap_09: 'BMW 5 Series G60',
      cap_10: 'Steering Pre-Check',
      cap_11: 'Innova Zenix Hybrid',
      cap_12: 'Bali Villa 4x4 SUV',
      cap_13: 'VIP Airport Arrival',
      cap_14: '32-Point Inspection',
      vid_eyebrow: 'Video Features',
      vid_title: 'Preparation Standards & Cabin Experience',
      vid_play: 'Play Video',
      vid_1_alt: 'Video preview of Karsa Oto 32-point workshop vehicle inspection',
      vid_1_t: '32-Point Workshop Check & Cabin Sterilization',
      vid_1_d: 'Walkthrough of our mechanical verification, EV battery checks, and interior ozone sanitization before dispatch.',
      vid_2_alt: 'Video preview of Karsa Oto executive Alphard cabin comfort',
      vid_2_t: 'Alphard HEV Cabin Tour & Chauffeur Protocol',
      vid_2_d: 'Look inside the captain-seat interior, onboard guest amenities, and punctual airport pickup workflow.',
      testi_eyebrow: 'Client Notes',
      testi_title: 'Trusted by Corporate Hosts & Traveling Families',
      t1_quote: '“Since moving our visiting executives in Jakarta to Karsa Oto, Terminal 3 pickups have run like clockwork. Both their Alphard and Genesis cabins arrive spotless without lingering smoke.”',
      t1_name: 'Prasetyo Nugroho',
      t1_role: 'Corporate Operations Lead · SCBD Jakarta',
      t2_quote: '“We rented the Innova Zenix Hybrid self-drive for 5 days in Bali with extended family. Digital verification took minutes and the car arrived right on schedule at our Seminyak villa.”',
      t2_name: 'Nadia Kusuma',
      t2_role: 'Principal Architect · Bandung',
      t3_quote: '“Having Karsa Oto’s Hyundai Ioniq 5 simplified back-to-back Sudirman and Kuningan meetings without odd-even headaches, backed by straightforward billing at return.”',
      t3_name: 'Rendy Halim',
      t3_role: 'Consulting Managing Partner · South Jakarta',
      t4_quote: '“Our chauffeur throughout an investor roadshow between Ubud and Nusa Dua knew every quiet shortcut and consistently arrived 15 minutes ahead of call time.”',
      t4_name: 'Claire Wijaya',
      t4_role: 'Hospitality & Event Director · Denpasar',
      faq_eyebrow: 'Common Questions',
      faq_title: 'Rental Terms & Frequently Asked Questions',
      faq_aside: 'Need multi-city routing, child booster seats, or corporate VAT invoicing? Reach out to our coordinators for clear guidance before confirming your dates.',
      faq_cta: 'Speak with Reservations →',
      faq1_q: 'What documents are needed for self-drive rentals?',
      faq1_a: 'Please prepare a valid National ID or Passport, active SIM A or International Driving Permit, proof of employment or tax ID, and return flight/accommodation confirmation for out-of-town travelers.',
      faq2_q: 'How do insurance coverage and deductibles work?',
      faq2_a: 'Every car carries comprehensive All-Risk coverage. For standard traffic incidents unrelated to regulatory violations, renters are only liable for the official per-claim own-risk deductible stated in the contract.',
      faq3_q: 'Do you deliver vehicles directly to Soekarno-Hatta or Ngurah Rai Airport?',
      faq3_a: 'Yes. We provide direct handovers and chauffeur pickups at Soekarno-Hatta Terminals 1–3, Halim Perdanakusuma, and Bali Ngurah Rai International Airport with live flight tracking.',
      faq4_q: 'Can chauffeur bookings include fuel, tolls, and parking in one bill?',
      faq4_a: 'Yes. Choose either our base daily rate (actual receipts settled directly) or a consolidated All-In billing package so corporate trips appear on a single itemized invoice.',
      faq5_q: 'What happens if I extend my trip or need urgent roadside help?',
      faq5_a: 'Notify our WhatsApp coordinator at least 6 hours ahead to extend your rental. If a technical issue arises, our nearest pool dispatches an equivalent or upgraded replacement vehicle promptly.',
      cta_eyebrow: 'Priority Reservations',
      cta_title: 'Lock In Your Preferred Vehicle & Schedule Today',
      cta_desc: 'Confirm passenger count, routing, and pickup location directly with Karsa Oto dispatch coordinators in Jakarta & Bali.',
      cta_primary: 'Complete Booking Form',
      cta_secondary: 'Chat on WhatsApp',
      cnt_eyebrow: 'Contact Karsa Oto',
      cnt_title: 'Official Pools & Reservation Desk · Jakarta & Bali',
      cnt_desc: 'Handovers operate daily from 06:00 to 22:00 WIB/WITA, supported by a 24-hour emergency desk for all active rentals.',
      cnt_jkt_label: 'South Jakarta Office & Pool',
      cnt_bali_label: 'Bali Operations Pool',
      cnt_channels_label: 'Phone, WhatsApp & Email',
      cnt_social_label: 'Social Channels',
      form_kicker: 'Validated Inquiry',
      form_title: 'Karsa Oto Reservation Request Form',
      form_note: 'Form checks run locally in your browser to keep details private while preparing a structured summary for WhatsApp dispatch.',
      lbl_name: 'Full Name *',
      ph_name: 'Example: Hendra Gunawan',
      lbl_phone: 'WhatsApp Number *',
      lbl_unit: 'Preferred Vehicle *',
      opt_choose_unit: '-- Choose Vehicle --',
      lbl_mode: 'Service Format *',
      opt_self: 'Self-Drive (24 Hours)',
      opt_driver: 'With Chauffeur',
      opt_airport: 'Airport Transfer',
      opt_corp: 'Monthly / Corporate Lease',
      lbl_start: 'Start Date *',
      lbl_end: 'Return Date *',
      lbl_notes: 'Pickup City, Address, or Special Notes',
      ph_notes: 'Example: Deliver to hotel in Senopati at 08:00 WIB, add infant seat.',
      btn_submit: 'Verify & Prepare WhatsApp Booking',
      footer_about: 'Curated executive, family, and corporate car rental with 32-point workshop inspections across South Jakarta and Bali since 2019.',
      footer_nav: 'Sections',
      footer_info: 'Support & Info',
      footer_why: 'Service Standards',
      footer_testi: 'Client Notes',
      footer_office: 'Offices',
      footer_copy: '© 2026 Karsa Oto Indonesia. All rights reserved.',
      wa_label: 'WhatsApp Chat',
      wa_greeting: 'Hello Karsa Oto, I would like to inquire about vehicle availability.',
      alt_01: 'Karsa Oto executive SUV and sedan fleet parked at modern building terrace at dusk',
      alt_02: 'Karsa Oto reception lounge and vehicle handover area with maintained sedans',
      alt_03: 'Genesis G80 executive sedan along Bali coastal cliff highway',
      alt_04: 'Luxury MPV captain seats with panoramic sunroof interior',
      alt_05: 'Dark blue modern electric SUV parked beneath tropical palms',
      alt_06: 'Uniformed professional chauffeur welcoming executive passenger',
      alt_07: 'Business-class stitched leather dashboard and walnut trim cockpit',
      alt_08: 'White Toyota Alphard Executive Lounge units lined up for VIP transfer',
      alt_09: 'Metallic blue BMW 5 Series executive sedan outside corporate lobby',
      alt_10: 'Ergonomic driver cockpit checked prior to fleet departure',
      alt_11: 'Silver Innova Zenix Q Hybrid MPV cruising scenic Indonesian highway',
      alt_12: 'Black luxury 4x4 SUV parked at a modern Bali villa driveway',
      alt_13: 'Airport arrival meet-and-greet chauffeur assisting with guest luggage',
      alt_14: 'Karsa Oto technician completing 32-point diagnostic inspection before handover',
      err_name: 'Please enter your full name (at least 2 characters).',
      err_phone: 'Enter a valid WhatsApp number (9 to 15 digits).',
      err_unit: 'Please select a vehicle from the list.',
      err_start: 'Select your rental start date.',
      err_end: 'Return date cannot be earlier than start date.',
      form_success: 'Your request details are verified. Open WhatsApp below to lock your vehicle schedule:',
      form_wa_btn: 'Open Reservation WhatsApp →'
    }
  };

  var currentLang = 'id';
  var activeServiceKey = 'self';
  var activeSlide = 0;
  var lightboxIndex = 0;

  function t(key) {
    var dict = I18N[currentLang] || I18N.id;
    return dict[key] || I18N.id[key] || '';
  }

  function getStoredLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'id' || saved === 'en') return saved;
    } catch (_) {
      /* ignore storage access restrictions */
    }
    return 'id';
  }

  function saveStoredLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      /* ignore */
    }
  }

  function renderServiceTabContent(tabKey, animate) {
    var item = SERVICE_TABS[tabKey] || SERVICE_TABS.self;
    var copy = item[currentLang] || item.id;
    activeServiceKey = tabKey;

    var panel = document.getElementById('service-tab-panel');
    var kickerEl = document.getElementById('srv-panel-kicker');
    var titleEl = document.getElementById('srv-panel-title');
    var descEl = document.getElementById('srv-panel-desc');
    var listEl = document.getElementById('srv-panel-list');
    var ctaEl = document.getElementById('srv-panel-cta');
    var imgEl = document.getElementById('srv-panel-img');

    var updateDom = function () {
      if (kickerEl) kickerEl.textContent = copy.kicker;
      if (titleEl) titleEl.textContent = copy.title;
      if (descEl) descEl.textContent = copy.desc;

      if (listEl) {
        while (listEl.firstChild) {
          listEl.removeChild(listEl.firstChild);
        }
        copy.bullets.forEach(function (bulletText) {
          var li = document.createElement('li');
          li.textContent = bulletText;
          listEl.appendChild(li);
        });
      }

      if (ctaEl) {
        ctaEl.textContent = copy.cta;
        ctaEl.setAttribute('data-select-mode', item.modeValue);
      }

      if (imgEl) {
        imgEl.src = item.img;
        imgEl.alt = t(item.altKey);
      }

      if (panel) panel.classList.remove('is-switching');
    };

    if (animate && panel) {
      panel.classList.add('is-switching');
      window.setTimeout(updateDom, 110);
    } else {
      updateDom();
    }
  }

  function applyLanguage(lang, animate) {
    var targetLang = lang === 'en' ? 'en' : 'id';
    currentLang = targetLang;
    saveStoredLang(targetLang);

    var root = document.documentElement;
    root.lang = targetLang;

    if (animate) {
      root.classList.add('is-lang-transitioning');
    }

    var apply = function () {
      var titleText = t('meta_title');
      var descText = t('meta_desc');
      if (titleText) {
        document.title = titleText;
        var ogTitle = document.querySelector('meta[property="og:title"]');
        var twTitle = document.querySelector('meta[name="twitter:title"]');
        if (ogTitle) ogTitle.setAttribute('content', titleText);
        if (twTitle) twTitle.setAttribute('content', titleText);
      }
      if (descText) {
        var metaDesc = document.querySelector('meta[name="description"]');
        var ogDesc = document.querySelector('meta[property="og:description"]');
        var twDesc = document.querySelector('meta[name="twitter:description"]');
        if (metaDesc) metaDesc.setAttribute('content', descText);
        if (ogDesc) ogDesc.setAttribute('content', descText);
        if (twDesc) twDesc.setAttribute('content', descText);
      }

      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var key = el.getAttribute('data-i18n');
        var val = t(key);
        if (val) el.textContent = val;
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
        var key = el.getAttribute('data-i18n-placeholder');
        var val = t(key);
        if (val) el.setAttribute('placeholder', val);
      });

      document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
        var key = el.getAttribute('data-i18n-alt');
        var val = t(key);
        if (val) el.setAttribute('alt', val);
      });

      document.querySelectorAll('.lang-btn[data-lang]').forEach(function (btn) {
        var isSelected = btn.getAttribute('data-lang') === currentLang;
        btn.classList.toggle('is-active', isSelected);
        btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      });

      var waHref = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(t('wa_greeting'));
      var waFab = document.getElementById('whatsapp-fab');
      var ctaWa = document.getElementById('cta-wa-btn');
      if (waFab) waFab.setAttribute('href', waHref);
      if (ctaWa) ctaWa.setAttribute('href', waHref);

      renderServiceTabContent(activeServiceKey, false);

      var lightbox = document.getElementById('lightbox');
      if (lightbox && !lightbox.hidden) {
        renderLightboxSlide();
      }

      if (animate) {
        window.setTimeout(function () {
          root.classList.remove('is-lang-transitioning');
        }, 50);
      }
    };

    if (animate) {
      window.setTimeout(apply, 90);
    } else {
      apply();
    }
  }

  function initLanguageSwitch() {
    applyLanguage(getStoredLang(), false);

    document.querySelectorAll('.lang-btn[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = btn.getAttribute('data-lang');
        if (next && next !== currentLang) {
          applyLanguage(next, true);
        }
      });
    });
  }

  function scrollToSection(sectionId) {
    var target = document.getElementById(sectionId);
    if (!target) return;

    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    target.classList.remove('is-targeted');
    void target.offsetWidth;
    target.classList.add('is-targeted');
  }

  function initHeaderScrollSpyAndDrawer() {
    var header = document.getElementById('site-header');
    var backTopBtn = document.getElementById('back-to-top');
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-nav-drawer');
    var navLinks = document.querySelectorAll('.nav-link[data-section], .mobile-nav-link[data-section]');

    var updateScroll = function () {
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle('is-scrolled', y > 16);
      if (backTopBtn) backTopBtn.hidden = y < 420;
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    if (backTopBtn) {
      backTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    var closeDrawer = function () {
      if (!drawer || !toggleBtn) return;
      drawer.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      window.setTimeout(function () {
        if (!drawer.classList.contains('is-open')) {
          drawer.hidden = true;
        }
      }, 180);
    };

    if (toggleBtn && drawer) {
      toggleBtn.addEventListener('click', function () {
        var expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        if (expanded) {
          closeDrawer();
        } else {
          drawer.hidden = false;
          toggleBtn.setAttribute('aria-expanded', 'true');
          window.requestAnimationFrame(function () {
            drawer.classList.add('is-open');
          });
        }
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
          closeDrawer();
          toggleBtn.focus();
        }
      });
    }

    document.addEventListener('click', function (event) {
      var anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      var hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      var id = hash.slice(1);
      if (document.getElementById(id)) {
        event.preventDefault();
        closeDrawer();
        scrollToSection(id);
      }
    });

    if (typeof IntersectionObserver !== 'undefined') {
      var sections = document.querySelectorAll('main > section[id]');
      var setActiveNav = function (activeId) {
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('data-section') === activeId);
        });
      };

      var spy = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveNav(entry.target.id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px' }
      );

      sections.forEach(function (sec) {
        spy.observe(sec);
      });
    }
  }

  function initScrollReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!nodes.length) return;

    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      nodes.forEach(function (n) { n.classList.add('is-revealed'); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    nodes.forEach(function (n) { observer.observe(n); });
  }

  function initServiceTabs() {
    var tabs = document.querySelectorAll('[data-service-tab]');
    if (!tabs.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-service-tab');
        if (!key || key === activeServiceKey) return;

        tabs.forEach(function (other) {
          var isSelected = other === tab;
          other.classList.toggle('is-active', isSelected);
          other.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        });

        renderServiceTabContent(key, true);
      });
    });
  }

  function initFilters() {
    var fleetTabs = document.querySelectorAll('[data-fleet-filter]');
    var fleetCatalog = document.getElementById('fleet-catalog');
    if (fleetTabs.length && fleetCatalog) {
      var fleetCards = fleetCatalog.querySelectorAll('.atelier-card[data-category]');
      fleetTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var filter = tab.getAttribute('data-fleet-filter');
          fleetTabs.forEach(function (other) {
            var active = other === tab;
            other.classList.toggle('is-active', active);
            other.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          fleetCards.forEach(function (card) {
            var show = filter === 'all' || card.getAttribute('data-category') === filter;
            card.hidden = !show;
            if (show) card.classList.add('is-revealed');
          });
        });
      });
    }

    var galTabs = document.querySelectorAll('[data-gallery-filter]');
    var galGrid = document.getElementById('gallery-grid');
    if (galTabs.length && galGrid) {
      var tiles = galGrid.querySelectorAll('.gallery-tile[data-gal-cat]');
      galTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          var filter = tab.getAttribute('data-gallery-filter');
          galTabs.forEach(function (other) {
            var active = other === tab;
            other.classList.toggle('is-active', active);
            other.setAttribute('aria-selected', active ? 'true' : 'false');
          });
          tiles.forEach(function (tile) {
            var show = filter === 'all' || tile.getAttribute('data-gal-cat') === filter;
            tile.hidden = !show;
            if (show) tile.classList.add('is-revealed');
          });
        });
      });
    }
  }

  function renderLightboxSlide() {
    var imgEl = document.getElementById('lightbox-img');
    var capEl = document.getElementById('lightbox-caption');
    var counterEl = document.getElementById('lightbox-counter');
    if (!imgEl || !capEl || !counterEl) return;

    var item = GALLERY_PHOTOS[lightboxIndex];
    var caption = currentLang === 'en' ? item.en : item.id;

    imgEl.src = item.src;
    imgEl.alt = caption;
    capEl.textContent = caption;
    counterEl.textContent = (lightboxIndex + 1) + ' / ' + GALLERY_PHOTOS.length;
  }

  function initGalleryLightbox() {
    var lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    var closeBtn = document.getElementById('lightbox-close');
    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');
    var openAllBtn = document.getElementById('open-full-gallery');
    var backdrop = lightbox.querySelector('[data-lightbox-close]');
    var lastFocused = null;
    var touchStartX = 0;

    var openModal = function (index) {
      lightboxIndex = (index + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
      lastFocused = document.activeElement;
      renderLightboxSlide();
      lightbox.hidden = false;
      document.body.classList.add('is-lightbox-open');
      window.requestAnimationFrame(function () {
        lightbox.classList.add('is-visible');
        if (closeBtn) closeBtn.focus();
      });
    };

    var closeModal = function () {
      lightbox.classList.remove('is-visible');
      document.body.classList.remove('is-lightbox-open');
      window.setTimeout(function () {
        if (!lightbox.classList.contains('is-visible')) {
          lightbox.hidden = true;
        }
      }, 190);
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    };

    var step = function (delta) {
      lightboxIndex = (lightboxIndex + delta + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
      renderLightboxSlide();
    };

    document.querySelectorAll('[data-lightbox-index]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var idx = parseInt(trigger.getAttribute('data-lightbox-index'), 10);
        openModal(isNaN(idx) ? 0 : idx);
      });
    });

    if (openAllBtn) {
      openAllBtn.addEventListener('click', function () {
        openModal(0);
      });
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);
    if (prevBtn) prevBtn.addEventListener('click', function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { step(1); });

    document.addEventListener('keydown', function (event) {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') closeModal();
      else if (event.key === 'ArrowLeft') step(-1);
      else if (event.key === 'ArrowRight') step(1);
    });

    lightbox.addEventListener('touchstart', function (event) {
      if (event.changedTouches && event.changedTouches[0]) {
        touchStartX = event.changedTouches[0].screenX;
      }
    }, { passive: true });

    lightbox.addEventListener('touchend', function (event) {
      if (!event.changedTouches || !event.changedTouches[0]) return;
      var dx = event.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  function initVideoFacades() {
    document.querySelectorAll('.video-card[data-video-id]').forEach(function (card) {
      var btn = card.querySelector('.video-play-btn');
      var facade = card.querySelector('.video-facade');
      if (!btn || !facade) return;

      btn.addEventListener('click', function () {
        var vidId = card.getAttribute('data-video-id');
        var vidTitle = card.getAttribute('data-video-title') || 'Video Karsa Oto';
        if (!vidId) return;

        var iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(vidId) + '?autoplay=1&rel=0';
        iframe.title = vidTitle;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;

        while (facade.firstChild) {
          facade.removeChild(facade.firstChild);
        }
        facade.appendChild(iframe);
      });
    });
  }

  function initTestimonialSlider() {
    var viewport = document.getElementById('testimonial-slider');
    if (!viewport) return;

    var slides = viewport.querySelectorAll('.testimonial-slide');
    var dots = document.querySelectorAll('.slider-dot[data-slide-to]');
    var prevBtn = document.getElementById('testi-prev');
    var nextBtn = document.getElementById('testi-next');
    var counterEl = document.getElementById('slider-counter');
    var touchStartX = 0;

    if (!slides.length) return;

    var showSlide = function (index) {
      activeSlide = (index + slides.length) % slides.length;

      slides.forEach(function (slide, idx) {
        var active = idx === activeSlide;
        slide.hidden = !active;
        slide.classList.toggle('is-active', active);
      });

      dots.forEach(function (dot, idx) {
        var active = idx === activeSlide;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      if (counterEl) {
        counterEl.textContent = '0' + (activeSlide + 1) + ' / 0' + slides.length;
      }
    };

    if (prevBtn) prevBtn.addEventListener('click', function () { showSlide(activeSlide - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { showSlide(activeSlide + 1); });

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var idx = parseInt(dot.getAttribute('data-slide-to'), 10);
        if (!isNaN(idx)) showSlide(idx);
      });
    });

    viewport.addEventListener('touchstart', function (event) {
      if (event.changedTouches && event.changedTouches[0]) {
        touchStartX = event.changedTouches[0].screenX;
      }
    }, { passive: true });

    viewport.addEventListener('touchend', function (event) {
      if (!event.changedTouches || !event.changedTouches[0]) return;
      var dx = event.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 45) showSlide(activeSlide + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  function initFaqAccordion() {
    var accordion = document.getElementById('faq-accordion');
    if (!accordion) return;

    var triggers = accordion.querySelectorAll('.faq-trigger');
    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var expanded = trigger.getAttribute('aria-expanded') === 'true';
        var panelId = trigger.getAttribute('aria-controls');
        var panel = panelId ? document.getElementById(panelId) : null;

        triggers.forEach(function (other) {
          if (other !== trigger) {
            other.setAttribute('aria-expanded', 'false');
            var otherId = other.getAttribute('aria-controls');
            var otherPanel = otherId ? document.getElementById(otherId) : null;
            if (otherPanel) otherPanel.hidden = true;
          }
        });

        trigger.setAttribute('aria-expanded', expanded ? 'false' : 'true');
        if (panel) panel.hidden = expanded;
      });
    });
  }

  function initContextualBookingAndForm() {
    var form = document.getElementById('rental-form');
    if (!form) return;

    var nameEl = document.getElementById('cust-name');
    var phoneEl = document.getElementById('cust-phone');
    var unitEl = document.getElementById('cust-unit');
    var modeEl = document.getElementById('cust-mode');
    var startEl = document.getElementById('rent-start');
    var endEl = document.getElementById('rent-end');
    var notesEl = document.getElementById('cust-notes');
    var feedbackEl = document.getElementById('form-feedback');

    document.addEventListener('click', function (event) {
      var bookBtn = event.target.closest('[data-book-unit]');
      if (bookBtn && unitEl) {
        var unitVal = bookBtn.getAttribute('data-book-unit');
        unitEl.value = unitVal;
        scrollToSection('kontak');
        window.setTimeout(function () {
          if (nameEl) nameEl.focus({ preventScroll: true });
        }, 420);
        return;
      }

      var modeBtn = event.target.closest('[data-select-mode]');
      if (modeBtn && modeEl) {
        event.preventDefault();
        var modeVal = modeBtn.getAttribute('data-select-mode');
        modeEl.value = modeVal;
        scrollToSection('kontak');
        window.setTimeout(function () {
          if (nameEl) nameEl.focus({ preventScroll: true });
        }, 420);
      }
    });

    var today = new Date().toISOString().split('T')[0];
    if (startEl) startEl.min = today;
    if (endEl) endEl.min = today;

    if (startEl && endEl) {
      startEl.addEventListener('change', function () {
        if (startEl.value) {
          endEl.min = startEl.value;
          if (endEl.value && endEl.value < startEl.value) {
            endEl.value = startEl.value;
          }
        }
      });
    }

    var clearErrors = function () {
      [nameEl, phoneEl, unitEl, startEl, endEl].forEach(function (el) {
        if (el) el.classList.remove('is-invalid');
      });
      ['err-name', 'err-phone', 'err-unit', 'err-start', 'err-end'].forEach(function (id) {
        var err = document.getElementById(id);
        if (err) err.textContent = '';
      });
    };

    var setError = function (inputEl, errId, key) {
      if (inputEl) inputEl.classList.add('is-invalid');
      var err = document.getElementById(errId);
      if (err) err.textContent = t(key);
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      clearErrors();
      if (feedbackEl) feedbackEl.hidden = true;

      var valid = true;
      var nameVal = nameEl ? nameEl.value.trim() : '';
      var phoneVal = phoneEl ? phoneEl.value.trim() : '';
      var digits = phoneVal.replace(/\D/g, '');
      var unitVal = unitEl ? unitEl.value : '';
      var modeVal = modeEl ? modeEl.options[modeEl.selectedIndex].text : '';
      var startVal = startEl ? startEl.value : '';
      var endVal = endEl ? endEl.value : '';
      var notesVal = notesEl ? notesEl.value.trim() : '';

      if (nameVal.length < 2) {
        setError(nameEl, 'err-name', 'err_name');
        valid = false;
      }
      if (digits.length < 9 || digits.length > 15) {
        setError(phoneEl, 'err-phone', 'err_phone');
        valid = false;
      }
      if (!unitVal) {
        setError(unitEl, 'err-unit', 'err_unit');
        valid = false;
      }
      if (!startVal) {
        setError(startEl, 'err-start', 'err_start');
        valid = false;
      }
      if (!endVal || (startVal && endVal < startVal)) {
        setError(endEl, 'err-end', 'err_end');
        valid = false;
      }

      if (!valid) return;

      var waLines = currentLang === 'en'
        ? [
            'Hello Karsa Oto Reservations,',
            'Name: ' + nameVal,
            'WhatsApp: ' + phoneVal,
            'Vehicle: ' + unitVal,
            'Service: ' + modeVal,
            'Dates: ' + startVal + ' to ' + endVal,
            notesVal ? 'Notes: ' + notesVal : ''
          ]
        : [
            'Halo Tim Reservasi Karsa Oto,',
            'Nama: ' + nameVal,
            'WhatsApp: ' + phoneVal,
            'Armada: ' + unitVal,
            'Layanan: ' + modeVal,
            'Tanggal Sewa: ' + startVal + ' s/d ' + endVal,
            notesVal ? 'Catatan: ' + notesVal : ''
          ];

      var waHref = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(waLines.filter(Boolean).join('\n'));

      if (feedbackEl) {
        while (feedbackEl.firstChild) {
          feedbackEl.removeChild(feedbackEl.firstChild);
        }

        var msgP = document.createElement('p');
        msgP.style.margin = '0';
        msgP.textContent = t('form_success');

        var linkEl = document.createElement('a');
        linkEl.className = 'form-feedback-wa';
        linkEl.href = waHref;
        linkEl.target = '_blank';
        linkEl.rel = 'noopener noreferrer';
        linkEl.textContent = t('form_wa_btn');

        feedbackEl.appendChild(msgP);
        feedbackEl.appendChild(linkEl);
        feedbackEl.hidden = false;
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLanguageSwitch();
    initHeaderScrollSpyAndDrawer();
    initScrollReveal();
    initServiceTabs();
    initFilters();
    initGalleryLightbox();
    initVideoFacades();
    initTestimonialSlider();
    initFaqAccordion();
    initContextualBookingAndForm();
  });
})();
