/* =====================================================================
   VELORA DRIVE — Vanilla JS (Zero framework, zero build step)
   Konfigurasi utama bisnis berada di objek CONFIG di bawah ini.
   ===================================================================== */
(function () {
  "use strict";

  const CONFIG = {
    whatsappNumber: "6281234567890", // Ganti dengan nomor WhatsApp bisnis tanpa tanda + atau spasi
    email: "halo@veloradrive-contoh.com",
    businessName: "Velora Drive",
    youtubeVideoId: "ysz5S6PUM-U", // Ganti dengan ID video YouTube profil armada Anda (contoh)
    storageKey: "velora_drive_lang"
  };

  /* -------------------- Data Armada (KHUSUS MOBIL, CONTOH) -------------------- */
  const FLEET_DATA = [
    {
      id: "city-glide",
      category: "city",
      image: "assets/images/02_city_hatchback.webp",
      name: "Velora Hatchback AT (Contoh)",
      year: "2024",
      seats: 5,
      luggage: 2,
      transmission: { id: "Otomatis (AT)", en: "Automatic (AT)" },
      fuel: { id: "Bensin 1.2L", en: "Petrol 1.2L" },
      dailyRate: 350000,
      weeklyRate: 2100000,
      monthlyRate: 6800000,
      driverOption: { id: "Lepas Kunci / Sopir", en: "Self-Drive / Chauffeur" },
      summary: {
        id: "Mobil perkotaan ringkas, irit bahan bakar, dan lincah untuk mobilitas harian, urusan kerja, atau kunjungan singkat di dalam kota.",
        en: "Compact urban hatchback offering fuel efficiency and nimble handling for daily commutes, meetings, and short city trips."
      },
      features: {
        id: ["Kamera parkir belakang", "Apple CarPlay / Android Auto", "Dual airbag & ABS", "AC dingin otomatis"],
        en: ["Rear parking camera", "Apple CarPlay / Android Auto", "Dual airbags & ABS", "Auto climate control"]
      },
      alt: {
        id: "Hatchback kota warna slate-teal terparkir di depan dinding beton minimalis",
        en: "Slate-teal compact city hatchback parked beside a minimalist concrete wall"
      }
    },
    {
      id: "family-mpv",
      category: "mpv",
      image: "assets/images/03_mpv_family.webp",
      name: "Velora Tourer MPV (Contoh)",
      year: "2024",
      seats: 7,
      luggage: 4,
      transmission: { id: "Otomatis (CVT)", en: "Automatic (CVT)" },
      fuel: { id: "Bensin 1.5L", en: "Petrol 1.5L" },
      dailyRate: 520000,
      weeklyRate: 3150000,
      monthlyRate: 9900000,
      driverOption: { id: "Lepas Kunci / Sopir", en: "Self-Drive / Chauffeur" },
      summary: {
        id: "MPV kabin lega berkapasitas 7 penumpang untuk perjalanan keluarga, antar-jemput bandara, maupun rombongan bisnis.",
        en: "Spacious 7-seat family MPV ideal for group travel, airport transfers, and corporate road trips."
      },
      features: {
        id: ["AC triple-blower merata", "Kursi baris kedua lega", "Port USB setiap baris", "Sensor parkir depan-belakang"],
        en: ["Triple-zone cabin AC", "Generous second-row legroom", "USB ports in every row", "Front & rear parking sensors"]
      },
      alt: {
        id: "MPV keluarga warna abu-perunggu di halaman travertine berarsitektur lengkung",
        en: "Bronze-grey family MPV parked on a cream travertine driveway with arches"
      }
    },
    {
      id: "coastal-suv",
      category: "suv",
      image: "assets/images/04_suv_touring.webp",
      name: "Velora Ridge SUV (Contoh)",
      year: "2025",
      seats: 7,
      luggage: 4,
      transmission: { id: "Otomatis 6-Speed", en: "6-Speed Automatic" },
      fuel: { id: "Diesel / Turbo", en: "Diesel / Turbo" },
      dailyRate: 780000,
      weeklyRate: 4800000,
      monthlyRate: 15200000,
      driverOption: { id: "Lepas Kunci / Sopir", en: "Self-Drive / Chauffeur" },
      summary: {
        id: "SUV tangguh dengan ground clearance tinggi untuk rute luar kota, jalur perbukitan, dan perjalanan jarak jauh yang mantap.",
        en: "Composed high-clearance SUV suited for intercity highways, coastal hills, and extended touring routes."
      },
      features: {
        id: ["Hill-start & stability control", "Bagasi luas lipat rata", "Cruise control adaptif", "Lampu LED proyektor"],
        en: ["Hill-start & stability control", "Flat-fold cargo deck", "Adaptive cruise control", "LED projector headlights"]
      },
      alt: {
        id: "SUV matte hitam melaju di jalur pesisir berbukit pada pagi hari",
        en: "Matte obsidian SUV parked along a scenic coastal hillside road in morning light"
      }
    },
    {
      id: "exec-sedan",
      category: "executive",
      image: "assets/images/01_hero_sedan.webp",
      name: "Velora Executive Sedan (Contoh)",
      year: "2025",
      seats: 4,
      luggage: 3,
      transmission: { id: "Otomatis 8-Speed", en: "8-Speed Automatic" },
      fuel: { id: "Bensin 2.0L", en: "Petrol 2.0L" },
      dailyRate: 1150000,
      weeklyRate: 7200000,
      monthlyRate: 23000000,
      driverOption: { id: "Termasuk Sopir", en: "Chauffeur Included" },
      summary: {
        id: "Sedan kelas eksekutif untuk penjemputan tamu VIP, agenda korporat, kunjungan diplomatik, maupun kebutuhan acara resmi.",
        en: "Executive flagship sedan curated for VIP arrivals, boardroom itineraries, diplomatic visits, and formal events."
      },
      features: {
        id: ["Kabin kedap suara", "Tirai privasi penumpang", "Air mineral & tisu kabin", "Sopir berseragam rapi"],
        en: ["Acoustic-insulated cabin", "Rear privacy sunshades", "Complimentary water & wipes", "Uniformed private chauffeur"]
      },
      alt: {
        id: "Sedan eksekutif warna abu-perak di depan fasad lengkung krem minimalis",
        en: "Charcoal-silver executive sedan parked before a cream arched colonnade"
      }
    },
    {
      id: "vip-cabin",
      category: "executive",
      image: "assets/images/05_exec_interior.webp",
      name: "Velora Comfort Lounge (Contoh)",
      year: "2024",
      seats: 4,
      luggage: 3,
      transmission: { id: "Otomatis (AT)", en: "Automatic (AT)" },
      fuel: { id: "Hybrid / Bensin", en: "Hybrid / Petrol" },
      dailyRate: 950000,
      weeklyRate: 5900000,
      monthlyRate: 18500000,
      driverOption: { id: "Termasuk Sopir", en: "Chauffeur Included" },
      summary: {
        id: "Fokus pada kenyamanan kabin kulit krem-charcoal, ruang kaki belakang lapang, dan suspensi halus sepanjang perjalanan bisnis.",
        en: "Tailored around stone-leather seating, generous rear legroom, and whisper-quiet ride comfort for executive transfers."
      },
      features: {
        id: ["Jok kulit ergonomis", "Sandaran tangan multifungsi", "Pengisian daya cepat USB-C", "Sanitasi kabin pra-jalan"],
        en: ["Ergonomic leather seating", "Rear center armrest console", "USB-C fast charging", "Pre-trip cabin sanitization"]
      },
      alt: {
        id: "Interior kabin mobil mewah berjok kulit krem dan charcoal dengan pencahayaan alami",
        en: "Spotless luxury car cabin interior with stone-beige and charcoal leather seats"
      }
    },
    {
      id: "airport-sedan",
      category: "mpv",
      image: "assets/images/06_airport_handover.webp",
      name: "Velora Arrival Transfer (Contoh)",
      year: "2024",
      seats: 5,
      luggage: 3,
      transmission: { id: "Otomatis (AT)", en: "Automatic (AT)" },
      fuel: { id: "Bensin 1.8L", en: "Petrol 1.8L" },
      dailyRate: 620000,
      weeklyRate: 3800000,
      monthlyRate: 11900000,
      driverOption: { id: "Dengan Sopir / Transfer", en: "Chauffeur / Transfer" },
      summary: {
        id: "Pilihan serah terima tepat waktu untuk kedatangan bandara, stasiun kereta cepat, maupun pengantaran langsung ke lobi hotel.",
        en: "Punctual meet-and-greet sedan dedicated to airport arrivals, rail stations, and direct hotel drop-offs."
      },
      features: {
        id: ["Pantau jadwal penerbangan", "Papan nama penjemputan", "Bagasi bersih 3 koper besar", "Toleransi tunggu sesuai kesepakatan"],
        en: ["Flight arrival tracking", "Optional name-board greeting", "Clean boot for 3 large bags", "Agreed waiting grace window"]
      },
      alt: {
        id: "Sedan gelap terparkir di bawah kanopi lengkung beton area kedatangan bandara",
        en: "Charcoal sedan waiting beneath a concrete arched airport arrival canopy"
      }
    }
  ];

  /* -------------------- Data Galeri (6 Foto Unik <= 8 Cap) -------------------- */
  const GALLERY_DATA = [
    {
      image: "assets/images/01_hero_sedan.webp",
      caption: {
        id: "Armada Sedan Eksekutif di fasad lengkung — contoh visual Velora Drive",
        en: "Executive Sedan beneath arched colonnade — Velora Drive showcase"
      }
    },
    {
      image: "assets/images/02_city_hatchback.webp",
      caption: {
        id: "Unit Hatchback Kota siap untuk mobilitas harian & agenda kerja",
        en: "Urban Hatchback ready for daily city errands and business schedules"
      }
    },
    {
      image: "assets/images/03_mpv_family.webp",
      caption: {
        id: "MPV Keluarga 7 penumpang untuk perjalanan nyaman bersama rombongan",
        en: "7-seat Family MPV built for relaxed group journeys"
      }
    },
    {
      image: "assets/images/04_suv_touring.webp",
      caption: {
        id: "SUV Touring untuk rute pesisir, dataran tinggi, dan perjalanan antarkota",
        en: "Touring SUV suited for coastal roads, highlands, and intercity trips"
      }
    },
    {
      image: "assets/images/05_exec_interior.webp",
      caption: {
        id: "Kebersihan dan kenyamanan kabin kulit yang selalu diperiksa sebelum berangkat",
        en: "Leather cabin detailing inspected before every scheduled departure"
      }
    },
    {
      image: "assets/images/06_airport_handover.webp",
      caption: {
        id: "Layanan antar-jemput bandara dan lobi hotel tepat waktu",
        en: "Punctual airport arrival and hotel lobby handover service"
      }
    }
  ];

  /* -------------------- Data Testimoni (CONTOH) -------------------- */
  const TESTIMONIALS = [
    {
      quote: {
        id: "“Serah terima mobil di bandara tepat waktu, kondisi kabin benar-benar bersih dan wangi. Perjalanan dinas tiga hari terasa sangat tenang.”",
        en: "“Airport handover was right on time and the cabin arrived spotless. Three days of client visits ran without a single hiccup.”"
      },
      author: "Raka Mahendra (Contoh)",
      role: { id: "Manajer Proyek · Kunjungan Korporat Jakarta", en: "Project Manager · Corporate Visit, Jakarta" }
    },
    {
      quote: {
        id: "“Kami sewa MPV keluarga untuk liburan akhir pekan. Proses verifikasi lewat WhatsApp jelas, biaya transparan sejak awal tanpa biaya tersembunyi.”",
        en: "“We rented the family MPV for a weekend trip. WhatsApp confirmation was straightforward and pricing stayed transparent from start to finish.”"
      },
      author: "Nadia Kartika (Contoh)",
      role: { id: "Pelanggan Keluarga · Paket Harian", en: "Family Traveler · Daily Package" }
    },
    {
      quote: {
        id: "“Untuk mobilitas tamu kantor bulanan, unit eksekutif Velora selalu terawat dengan sopir yang sangat memahami rute kota.”",
        en: "“For our monthly executive transport, Velora keeps every sedan immaculate with chauffeurs who know city routes effortlessly.”"
      },
      author: "Bima Prasetyo (Contoh)",
      role: { id: "Koordinator Operasional · Perusahaan Swasta", en: "Operations Coordinator · Private Firm" }
    },
    {
      quote: {
        id: "“SUV untuk perjalanan luar kota sangat prima di tanjakan maupun jalan tol. Pemeriksaan unit bersama di awal bikin rasa aman lebih tinggi.”",
        en: "“The touring SUV handled highway and hill climbs effortlessly. The joint pre-trip checklist gave our family complete peace of mind.”"
      },
      author: "Sinta Permata (Contoh)",
      role: { id: "Wisatawan Domestik · Paket Mingguan", en: "Domestic Traveler · Weekly Package" }
    }
  ];

  /* -------------------- Data FAQ -------------------- */
  const FAQ_DATA = [
    {
      q: {
        id: "Apakah Velora Drive hanya menyewakan mobil?",
        en: "Does Velora Drive rent cars only?"
      },
      a: {
        id: "Ya. Fokus layanan kami khusus penyewaan mobil—mulai dari city car, MPV keluarga, SUV, hingga sedan eksekutif dengan opsi lepas kunci atau sopir.",
        en: "Yes. We focus exclusively on car rentals—covering city hatchbacks, family MPVs, SUVs, and executive sedans with self-drive or chauffeur options."
      }
    },
    {
      q: {
        id: "Apa saja dokumen untuk sewa mobil lepas kunci?",
        en: "What documents are required for self-drive rental?"
      },
      a: {
        id: "Umumnya dibutuhkan e-KTP asli yang masih berlaku, SIM A aktif, dan verifikasi data pendukung (misalnya kartu identitas kerja/tiket perjalanan). Detail akhir dikonfirmasi lewat WhatsApp.",
        en: "You will generally need a valid national ID (e-KTP) or passport, an active driving license (SIM A / IDP), and one supporting verification document. Final details are confirmed via WhatsApp."
      }
    },
    {
      q: {
        id: "Bagaimana cara memeriksa ketersediaan unit mobil?",
        en: "How do I check car availability?"
      },
      a: {
        id: "Website ini tidak menggunakan sistem booking otomatis. Silakan kirim tanggal, durasi, dan unit pilihan melalui formulir atau tombol WhatsApp untuk pengecekan jadwal secara langsung.",
        en: "This website does not run an automated booking engine. Simply send your dates, duration, and preferred car via the form or WhatsApp button for live availability confirmation."
      }
    },
    {
      q: {
        id: "Apakah bisa antar-jemput mobil ke bandara atau hotel?",
        en: "Can you deliver or pick up the car at an airport or hotel?"
      },
      a: {
        id: "Bisa. Kami melayani pengantaran dan penjemputan di bandara, stasiun, maupun lobi hotel di area operasional sesuai jadwal yang disepakati beserta estimasi biaya antar yang transparan.",
        en: "Yes. We offer handover and collection at airports, train stations, and hotel lobbies within our operating zone based on an agreed schedule and transparent delivery fee."
      }
    },
    {
      q: {
        id: "Apakah harga yang tampil di halaman sudah final?",
        en: "Are the rates shown on this page final?"
      },
      a: {
        id: "Tarif yang tercantum di demo ini adalah harga contoh untuk gambaran paket harian, mingguan, dan bulanan. Penawaran akhir mengikuti unit, tanggal, dan kebutuhan rute Anda.",
        en: "Rates displayed in this demo are sample figures illustrating daily, weekly, and monthly packages. Final quotes depend on the chosen car, dates, and route requirements."
      }
    },
    {
      q: {
        id: "Apa yang terjadi jika mobil mengalami kendala di jalan?",
        en: "What happens if the car encounters an issue on the road?"
      },
      a: {
        id: "Tim bantuan darurat (contoh 24 jam) siap dihubungi untuk panduan teknis, pengiriman mekanik rekanan, atau penyesuaian unit pengganti sesuai syarat dan ketentuan kebijakan.",
        en: "Our sample 24-hour roadside support contact assists with technical guidance, partner mechanic dispatch, or replacement vehicle coordination under the rental policy."
      }
    }
  ];

  /* -------------------- Kamus Terjemahan Lengkap (ID / EN) -------------------- */
  const I18N = {
    id: {
      meta_title: "Velora Drive — Rental Mobil Pilihan | Harian, Mingguan & Eksekutif",
      meta_desc: "Layanan sewa mobil bersih dan terawat untuk kebutuhan dalam kota, keluarga, wisata, dan antar-jemput bandara. Tersedia opsi lepas kunci atau dengan sopir.",
      nav_home: "Beranda",
      nav_about: "Tentang",
      nav_fleet: "Armada",
      nav_packages: "Paket",
      nav_guide: "Panduan",
      nav_gallery: "Galeri",
      nav_contact: "Hubungi",
      mobile_menu_title: "Navigasi",
      hero_meta: "Rental Mobil · Lepas Kunci & Sopir · Area Kota & Bandara (Contoh)",
      hero_title_1: "SEWA MOBIL",
      hero_title_em: "TERAWAT",
      hero_title_2: "UNTUK SETIAP RUTE",
      hero_desc: "Armada mobil bersih, diperiksa sebelum keberangkatan, dan siap menemani perjalanan harian, agenda bisnis, maupun antar-jemput bandara tanpa proses rumit.",
      hero_cta_primary: "Cek Ketersediaan via WhatsApp",
      hero_cta_secondary: "Lihat Pilihan Mobil",
      hero_overlap_title: "Inspeksi 28 Titik",
      hero_overlap_desc: "Rem, ban, AC, dan kebersihan kabin dicek sebelum serah terima. (Contoh)",
      stat_1_num: "4 Kategori",
      stat_1_label: "City car, MPV, SUV, dan eksekutif",
      stat_2_num: "06.00 – 22.00",
      stat_2_label: "Jam layanan serah terima (contoh)",
      stat_3_num: "2 Opsi",
      stat_3_label: "Lepas kunci atau dengan sopir",
      stat_4_num: "100% Mobil",
      stat_4_label: "Fokus perawatan armada roda empat",
      about_kicker: "Tentang Velora Drive",
      about_title: "MOBIL SIAP PAKAI, KOMUNIKASI JELAS SEJAK AWAL",
      about_lead: "Velora Drive hadir sebagai layanan rental mobil contoh yang mengutamakan kebersihan kabin, ketepatan waktu serah terima, serta transparansi aturan sewa tanpa biaya tersembunyi.",
      about_note: "Catatan: Profil pengalaman, legalitas usaha, angka armada, serta jam operasional pada halaman ini merupakan data contoh untuk demo template.",
      val_1_title: "Armada Mobil Terawat",
      val_1_desc: "Servis berkala tercatat dengan fokus pada keselamatan berkendara dan kenyamanan ruang kabin.",
      val_2_title: "Transparansi Tarif & Aturan",
      val_2_desc: "Rincian biaya sewa, deposit, dan kebijakan overtime dijelaskan di awal sebelum konfirmasi.",
      val_3_title: "Tepat Waktu di Titik Temu",
      val_3_desc: "Penjadwalan antar-jemput di bandara, hotel, atau rumah disinkronkan melalui WhatsApp.",
      val_4_title: "Pendampingan Responsif",
      val_4_desc: "Tim admin dan kontak bantuan jalan siap membantu pertanyaan maupun kendala teknis selama masa sewa.",
      fleet_kicker: "Katalog Kendaraan",
      fleet_title: "PILIHAN ARMADA MOBIL (CONTOH)",
      fleet_lead: "Klik salah satu unit untuk menampilkan rincian spesifikasi, kapasitas, fitur kabin, dan estimasi tarif di panel detail di bawah.",
      filter_all: "Semua",
      filter_city: "City Car",
      filter_mpv: "MPV Keluarga",
      filter_suv: "SUV",
      filter_executive: "Eksekutif",
      card_per_day: "/ 24 jam (contoh)",
      card_detail_btn: "Lihat Detail",
      detail_kicker: "Detail Kendaraan",
      detail_spec_cat: "Kategori & Tahun",
      detail_spec_trans: "Transmisi",
      detail_spec_cap: "Kapasitas",
      detail_spec_fuel: "Bahan Bakar",
      detail_spec_service: "Pilihan Layanan",
      detail_spec_status: "Ketersediaan",
      detail_status_val: "Konfirmasi via WhatsApp",
      detail_rate_day: "Harian (contoh)",
      detail_rate_week: "Mingguan (contoh)",
      detail_rate_month: "Bulanan (contoh)",
      detail_cta: "Tanyakan Unit Ini via WhatsApp",
      detail_cta_form: "Isi Formulir Pertanyaan",
      detail_avail_note: "Harga dan tahun kendaraan di atas adalah contoh demo. Ketersediaan aktual dikonfirmasi langsung oleh admin.",
      pkg_kicker: "Paket & Harga Sewa",
      pkg_title: "PILIHAN DURASI FLEKSIBEL (HARGA CONTOH)",
      pkg_lead: "Seluruh harga bersifat ilustratif untuk memudahkan perbandingan durasi sewa harian, mingguan, dan bulanan. Tidak ada pembayaran otomatis di website.",
      pkg_1_tag: "Fleksibel",
      pkg_1_title: "Paket Harian",
      pkg_1_price: "Mulai Rp350.000",
      pkg_1_sub: "Per 24 jam · Lepas kunci / opsi sopir (contoh)",
      pkg_1_l1: "Cocok untuk agenda kerja singkat & wisata kota",
      pkg_1_l2: "Pemeriksaan fisik dan kebersihan pra-berangkat",
      pkg_1_l3: "Opsi perpanjangan durasi dengan konfirmasi awal",
      pkg_1_l4: "Tersedia layanan antar-jemput bandara & hotel",
      pkg_2_tag: "Paling Populer",
      pkg_2_title: "Paket Mingguan",
      pkg_2_price: "Mulai Rp2.100.000",
      pkg_2_sub: "Per 7 hari · Hemat dibanding tarif harian (contoh)",
      pkg_2_l1: "Ideal untuk liburan panjang atau proyek luar kota",
      pkg_2_l2: "Prioritas penjadwalan perawatan berkala unit",
      pkg_2_l3: "Bantuan konsultasi rute & titik serah terima",
      pkg_2_l4: "Ringkasan biaya jelas tanpa komponen tersembunyi",
      pkg_3_tag: "Korporat & Pribadi",
      pkg_3_title: "Paket Bulanan",
      pkg_3_price: "Mulai Rp6.800.000",
      pkg_3_sub: "Per 30 hari · Kontrak jelas & terjadwal (contoh)",
      pkg_3_l1: "Cocok untuk mobilitas operasional perusahaan",
      pkg_3_l2: "Servis rutin terjadwal ditangani pihak rental",
      pkg_3_l3: "Opsi unit pengganti sesuai syarat kebijakan",
      pkg_3_l4: "Tersedia invoice resmi sesuai kebutuhan (contoh)",
      pkg_cta: "Minta Penawaran WhatsApp",
      terms_kicker: "Syarat Penyewaan",
      terms_title: "KETENTUAN UMUM PENYEWA",
      terms_lead: "Dokumen sederhana untuk menjaga keamanan bersama dan kelancaran proses serah terima unit mobil.",
      term_1_t: "Identitas & SIM A Aktif",
      term_1_d: "Penyewa lepas kunci wajib menunjukkan e-KTP/Paspor asli serta SIM A yang masih berlaku saat serah terima.",
      term_2_t: "Usia Minimum & Verifikasi",
      term_2_d: "Usia minimum contoh 21 tahun dengan satu dokumen pendukung (ID kerja, kartu pelajar, atau bukti reservasi).",
      term_3_t: "Deposit Jaminan (Contoh)",
      term_3_d: "Deposit ringan disesuaikan kelas mobil dan dikembalikan penuh setelah unit diperiksa tanpa kendala.",
      term_4_t: "Aturan Penggunaan Mobil",
      term_4_d: "Dilarang merokok di kabin, membawa muatan berlebih, atau memindahtangankan unit kepada pihak ketiga.",
      deliv_kicker: "Layanan Antar-Jemput",
      deliv_title: "ANTAR KE BANDARA, HOTEL & STASIUN",
      deliv_lead: "Hemat waktu tanpa perlu datang ke garasi. Jadwal serah terima mengikuti jam kedatangan Anda (estimasi biaya contoh).",
      deliv_th_zone: "Titik Penjemputan",
      deliv_th_fee: "Estimasi Biaya (Contoh)",
      deliv_z1: "Pool Velora Drive (Ambil Sendiri)",
      deliv_f1: "Gratis",
      deliv_z2: "Area Pusat Kota & Hotel (< 10 km)",
      deliv_f2: "Rp75.000",
      deliv_z3: "Stasiun Kereta Utama / Terminal",
      deliv_f3: "Rp100.000",
      deliv_z4: "Bandara Internasional / Luar Ring",
      deliv_f4: "Rp150.000",
      deliv_cta: "Atur Jadwal Antar-Jemput",
      guide_kicker: "Panduan Penyewaan",
      guide_title: "5 LANGKAH MUDAH SEWA MOBIL",
      guide_lead: "Alur transparan dari pemilihan unit hingga pengembalian kendaraan.",
      step_1_t: "Pilih Unit & Tanggal",
      step_1_d: "Tentukan kategori mobil, tanggal mulai, dan durasi sewa dari katalog.",
      step_2_t: "Konfirmasi WhatsApp",
      step_2_d: "Admin mengecek jadwal aktual serta mengirimkan rincian tarif final.",
      step_3_t: "Verifikasi & DP",
      step_3_d: "Kirim dokumen identitas yang diperlukan dan selesaikan tanda jadi sesuai kesepakatan.",
      step_4_t: "Serah Terima & Cek",
      step_4_d: "Pemeriksaan bersama kondisi bodi, ban, BBM, dan kelengkapan kabin.",
      step_5_t: "Pengembalian Unit",
      step_5_d: "Kembalikan mobil di lokasi yang disepakati dengan pencatatan akhir transparan.",
      safety_kicker: "Asuransi & Keamanan",
      safety_title: "PERLINDUNGAN & PEMERIKSAAN STANDAR",
      safety_lead: "Setiap mobil melewati pemeriksaan rutin dan dilengkapi panduan tanggung jawab yang adil (ketentuan contoh).",
      saf_1_t: "Perlindungan Asuransi (Contoh)",
      saf_1_d: "Armada dilindungi skema asuransi kendaraan dasar dengan ketentuan risiko sendiri yang diinformasikan di kontrak.",
      saf_2_t: "Inspeksi Pra-Berangkat",
      saf_2_d: "Pengecekan tekanan ban, rem, wiper, cairan mesin, lampu, dan kebersihan interior sebelum kunci diserahkan.",
      saf_3_t: "Tanggung Jawab Penyewa",
      saf_3_d: "Penyewa menjaga kelengkapan STNK/kunci serta melapor segera bila terjadi insiden di perjalanan.",
      saf_4_t: "Bantuan Darurat (Contoh 24 Jam)",
      saf_4_d: "Nomor kontak khusus disediakan untuk panduan teknis, layanan derek rekanan, atau koordinasi unit pengganti.",
      area_kicker: "Area Layanan",
      area_title: "JANGKAUAN OPERASIONAL (CONTOH)",
      area_lead: "Wilayah layanan dapat disesuaikan sepenuhnya dengan kota operasional bisnis Anda.",
      area_1_l: "Zona Inti (Dalam Kota)",
      area_1_v: "Jakarta Pusat, Selatan & sekitarnya",
      area_2_l: "Zona Bandara & Transit",
      area_2_v: "Soekarno-Hatta, Halim & Stasiun Gambir",
      area_3_l: "Zona Penyangga",
      area_3_v: "Tangerang, Bekasi & Depok",
      area_4_l: "Rute Luar Kota",
      area_4_v: "Bandung, Bogor, Puncak (sesuai konfirmasi)",
      area_5_l: "Batas Jangkauan",
      area_5_v: "Jalur beraspal layak & konfirmasi awal",
      gal_kicker: "Galeri Armada",
      gal_title: "DOKUMENTASI MOBIL & INTERIOR",
      gal_lead: "Klik foto untuk memperbesar tampilan dalam mode Lightbox interaktif.",
      gal_zoom: "Perbesar",
      vid_kicker: "Video Profil (Maks. 1 Embed)",
      vid_title: "KENALI STANDAR SERAH TERIMA KAMI",
      vid_desc: "Area video dimuat secara ringan (lazy facade) agar halaman tetap cepat dibuka di hosting maupun jaringan seluler. Ganti ID video YouTube di file konfigurasi untuk menampilkan profil armada asli Anda.",
      vid_play_label: "Putar video profil contoh",
      testi_kicker: "Testimoni Pelanggan (Contoh)",
      testi_title: "CERITA DARI PENGGUNA LAYANAN",
      testi_note: "Seluruh ulasan di bawah ini adalah contoh teks untuk keperluan demonstrasi template.",
      faq_kicker: "FAQ",
      faq_title: "PERTANYAAN YANG SERING DIAJUKAN",
      faq_lead: "Jawaban singkat mengenai syarat, durasi, layanan antar-jemput, dan konfirmasi jadwal.",
      contact_kicker: "Kontak & Lokasi",
      contact_title: "HUBUNGI VELORA DRIVE",
      contact_lead: "Tim kami membantu pengecekan unit, estimasi rute, dan pertanyaan sewa melalui WhatsApp. Tidak ada transaksi otomatis di halaman ini.",
      c_wa_label: "WhatsApp Reservasi (Contoh)",
      c_email_label: "Email Bisnis (Contoh)",
      c_addr_label: "Alamat Pool / Garasi (Contoh)",
      c_addr_val: "Jl. Senopati Raya No. 48, Kebayoran Baru, Jakarta Selatan 12190",
      c_hours_label: "Jam Operasional (Contoh)",
      c_hours_val: "Setiap Hari, 06.00 – 22.00 WIB",
      form_title: "Formulir Pertanyaan via WhatsApp",
      form_sub: "Data divalidasi di browser lalu disusun menjadi pesan WhatsApp yang siap Anda kirim.",
      f_name: "Nama Lengkap",
      f_name_ph: "Contoh: Budi Santoso",
      f_phone: "Nomor WhatsApp",
      f_phone_ph: "Contoh: 081234567890",
      f_car: "Pilihan Unit Mobil",
      f_car_ph: "— Pilih kategori / unit mobil —",
      f_date: "Tanggal Rencana Pakai",
      f_days: "Durasi (Hari)",
      f_note: "Catatan / Rute (Opsional)",
      f_note_ph: "Misal: Antar ke bandara, butuh sopir, atau rute luar kota.",
      f_submit: "Kirim Pertanyaan ke WhatsApp",
      err_name: "Mohon isi nama lengkap minimal 2 karakter.",
      err_phone: "Masukkan nomor WhatsApp valid (9–15 digit angka).",
      err_car: "Pilih salah satu unit mobil terlebih dahulu.",
      err_date: "Pilih tanggal rencana pemakaian.",
      err_days: "Durasi sewa minimal 1 hari.",
      form_ok_prefix: "Pesan siap dikirim ke WhatsApp. Klik tautan di bawah jika jendela tidak terbuka otomatis:",
      form_ok_link: "Buka Chat WhatsApp Sekarang",
      footer_desc: "Layanan rental mobil pilihan dengan armada terawat, opsi lepas kunci maupun sopir, serta standar serah terima tepat waktu.",
      footer_nav_title: "Navigasi",
      footer_info_title: "Informasi",
      footer_contact_title: "Kontak (Contoh)",
      footer_terms: "Syarat Penyewaan",
      footer_delivery: "Antar-Jemput",
      footer_safety: "Asuransi & Keamanan",
      footer_area: "Area Layanan",
      footer_faq: "FAQ",
      footer_copy: "© 2026 Velora Drive. Seluruh harga, testimoni, dan identitas kontak adalah contoh demo.",
      back_top: "Ke Atas",
      wa_float: "WhatsApp",
      lb_close: "Tutup",
      lb_prev: "Sebelumnya",
      lb_next: "Berikutnya",
      seats_unit: "kursi",
      bags_unit: "koper"
    },
    en: {
      meta_title: "Velora Drive — Curated Car Rental | Daily, Weekly & Executive",
      meta_desc: "Well-maintained car rental service for city errands, family travel, corporate itineraries, and airport transfers. Self-drive and chauffeur options available.",
      nav_home: "Home",
      nav_about: "About",
      nav_fleet: "Fleet",
      nav_packages: "Rates",
      nav_guide: "Guide",
      nav_gallery: "Gallery",
      nav_contact: "Contact",
      mobile_menu_title: "Navigation",
      hero_meta: "Car Rental · Self-Drive & Chauffeur · City & Airport (Sample)",
      hero_title_1: "RELIABLE",
      hero_title_em: "CAR RENTAL",
      hero_title_2: "FOR EVERY ROUTE",
      hero_desc: "Spotless, road-checked cars prepared for daily city trips, business schedules, and punctual airport transfers with clear rental terms.",
      hero_cta_primary: "Check Availability on WhatsApp",
      hero_cta_secondary: "Browse Cars",
      hero_overlap_title: "28-Point Check",
      hero_overlap_desc: "Brakes, tires, AC, and cabin hygiene verified before handover. (Sample)",
      stat_1_num: "4 Classes",
      stat_1_label: "City, MPV, SUV, and executive cars",
      stat_2_num: "06:00 – 22:00",
      stat_2_label: "Handover service hours (sample)",
      stat_3_num: "2 Options",
      stat_3_label: "Self-drive or private chauffeur",
      stat_4_num: "Cars Only",
      stat_4_label: "Dedicated four-wheel fleet care",
      about_kicker: "About Velora Drive",
      about_title: "ROAD-READY CARS, CLEAR TERMS FROM DAY ONE",
      about_lead: "Velora Drive is a sample car rental brand focused on cabin cleanliness, punctual delivery, and upfront pricing with no hidden surprises.",
      about_note: "Note: Company profile, legal details, fleet figures, and operating hours displayed on this page are sample demo content.",
      val_1_title: "Maintained Fleet",
      val_1_desc: "Scheduled mechanical servicing centered on safety, tire condition, and clean interior comfort.",
      val_2_title: "Transparent Pricing",
      val_2_desc: "Daily rates, deposit terms, and overtime rules are clearly shared before confirmation.",
      val_3_title: "Punctual Handover",
      val_3_desc: "Airport, hotel, and residence delivery windows are coordinated directly via WhatsApp.",
      val_4_title: "Responsive Support",
      val_4_desc: "Admin and roadside support contacts remain reachable throughout your rental period.",
      fleet_kicker: "Vehicle Catalog",
      fleet_title: "AVAILABLE CAR FLEET (SAMPLE)",
      fleet_lead: "Select any car to review full specifications, passenger capacity, cabin features, and sample package rates below.",
      filter_all: "All",
      filter_city: "City Car",
      filter_mpv: "Family MPV",
      filter_suv: "SUV",
      filter_executive: "Executive",
      card_per_day: "/ 24 hrs (sample)",
      card_detail_btn: "View Details",
      detail_kicker: "Vehicle Details",
      detail_spec_cat: "Class & Year",
      detail_spec_trans: "Transmission",
      detail_spec_cap: "Capacity",
      detail_spec_fuel: "Fuel / Engine",
      detail_spec_service: "Service Mode",
      detail_spec_status: "Availability",
      detail_status_val: "Confirmed via WhatsApp",
      detail_rate_day: "Daily (sample)",
      detail_rate_week: "Weekly (sample)",
      detail_rate_month: "Monthly (sample)",
      detail_cta: "Inquire This Car on WhatsApp",
      detail_cta_form: "Open Inquiry Form",
      detail_avail_note: "Rates and model years above are demo examples. Actual availability is confirmed directly by our team.",
      pkg_kicker: "Packages & Rates",
      pkg_title: "FLEXIBLE RENTAL DURATIONS (SAMPLE RATES)",
      pkg_lead: "All prices shown are illustrative examples comparing daily, weekly, and monthly tiers. No online checkout occurs on this site.",
      pkg_1_tag: "Flexible",
      pkg_1_title: "Daily Package",
      pkg_1_price: "From Rp350,000",
      pkg_1_sub: "Per 24 hrs · Self-drive / chauffeur option (sample)",
      pkg_1_l1: "Suited for short business trips and city errands",
      pkg_1_l2: "Pre-departure safety and cabin cleaning check",
      pkg_1_l3: "Duration extension available with early notice",
      pkg_1_l4: "Optional airport and hotel lobby handover",
      pkg_2_tag: "Most Popular",
      pkg_2_title: "Weekly Package",
      pkg_2_price: "From Rp2,100,000",
      pkg_2_sub: "Per 7 days · Better value vs daily rate (sample)",
      pkg_2_l1: "Ideal for family holidays or extended site visits",
      pkg_2_l2: "Priority scheduling for routine fleet care",
      pkg_2_l3: "Route planning and flexible handover advice",
      pkg_2_l4: "Clear summary with no hidden line items",
      pkg_3_tag: "Corporate & Long-Term",
      pkg_3_title: "Monthly Package",
      pkg_3_price: "From Rp6,800,000",
      pkg_3_sub: "Per 30 days · Scheduled contract terms (sample)",
      pkg_3_l1: "Tailored for ongoing company mobility needs",
      pkg_3_l2: "Routine maintenance handled by the rental team",
      pkg_3_l3: "Replacement car option under policy terms",
      pkg_3_l4: "Formal invoice available on request (sample)",
      pkg_cta: "Request Quote on WhatsApp",
      terms_kicker: "Rental Terms",
      terms_title: "GENERAL RENTER REQUIREMENTS",
      terms_lead: "Straightforward documentation to keep every pickup smooth and mutually protected.",
      term_1_t: "Valid ID & Driver's License",
      term_1_d: "Self-drive renters present an original national ID/passport and an active driving license (SIM A / IDP) at pickup.",
      term_2_t: "Minimum Age & Verification",
      term_2_d: "Sample minimum age of 21 years plus one supporting verification document (work ID or travel booking).",
      term_3_t: "Refundable Deposit (Sample)",
      term_3_d: "Security deposit varies by car class and is refunded in full after a clean return inspection.",
      term_4_t: "Vehicle Care Rules",
      term_4_d: "No smoking inside cabins, no overloading, and no unauthorized sub-leasing to third parties.",
      deliv_kicker: "Delivery & Pickup",
      deliv_title: "AIRPORT, HOTEL & STATION HANDOVER",
      deliv_lead: "Skip the garage queue. Handover windows align with your arrival time (sample estimated fees).",
      deliv_th_zone: "Handover Location",
      deliv_th_fee: "Estimated Fee (Sample)",
      deliv_z1: "Velora Drive Pool (Self-Pickup)",
      deliv_f1: "Free",
      deliv_z2: "Inner City & Hotels (< 10 km)",
      deliv_f2: "Rp75,000",
      deliv_z3: "Main Rail Station / Terminal",
      deliv_f3: "Rp100,000",
      deliv_z4: "International Airport / Outer Ring",
      deliv_f4: "Rp150,000",
      deliv_cta: "Schedule Delivery Window",
      guide_kicker: "Rental Guide",
      guide_title: "5 SIMPLE STEPS TO BOOK A CAR",
      guide_lead: "Clear progression from picking your vehicle to returning it smoothly.",
      step_1_t: "Choose Car & Dates",
      step_1_d: "Select your preferred car class, pickup date, and trip duration.",
      step_2_t: "WhatsApp Confirmation",
      step_2_d: "Our team verifies actual schedule availability and shares the final quote.",
      step_3_t: "Verify & Deposit",
      step_3_d: "Submit required ID documents and confirm booking deposit per agreement.",
      step_4_t: "Handover Checklist",
      step_4_d: "Joint inspection of exterior body, tires, fuel level, and cabin items.",
      step_5_t: "Vehicle Return",
      step_5_d: "Drop off at the agreed point with transparent return sign-off.",
      safety_kicker: "Insurance & Safety",
      safety_title: "PROTECTION & STANDARD INSPECTIONS",
      safety_lead: "Every car undergoes routine checks supported by fair responsibility guidelines (sample terms).",
      saf_1_t: "Insurance Coverage (Sample)",
      saf_1_d: "Fleet vehicles carry standard coverage with deductible rules outlined clearly in the rental agreement.",
      saf_2_t: "Pre-Trip Inspection",
      saf_2_d: "Tire pressure, brakes, wipers, fluids, lighting, and cabin sanitation verified before every handover.",
      saf_3_t: "Renter Responsibility",
      saf_3_d: "Keep registration papers and keys secure, and notify support immediately if any incident occurs.",
      saf_4_t: "Emergency Support (Sample 24/7)",
      saf_4_d: "Dedicated contact line for roadside advice, partner towing, or replacement car coordination.",
      area_kicker: "Service Area",
      area_title: "OPERATING COVERAGE (SAMPLE)",
      area_lead: "Service boundaries can be customized easily to match your business city.",
      area_1_l: "Core Zone (City)",
      area_1_v: "Central & South Jakarta areas",
      area_2_l: "Airport & Transit",
      area_2_v: "Soekarno-Hatta, Halim & Gambir Station",
      area_3_l: "Metro Suburbs",
      area_3_v: "Tangerang, Bekasi & Depok",
      area_4_l: "Intercity Routes",
      area_4_v: "Bandung, Bogor, Puncak (by confirmation)",
      area_5_l: "Route Limits",
      area_5_v: "Paved roads & advance confirmation",
      gal_kicker: "Fleet Gallery",
      gal_title: "CAR & INTERIOR SHOWCASE",
      gal_lead: "Select any photograph to open the full-resolution interactive Lightbox.",
      gal_zoom: "View",
      vid_kicker: "Profile Video (Max 1 Embed)",
      vid_title: "SEE OUR HANDOVER STANDARD",
      vid_desc: "The video loads via a lightweight click-to-play facade so initial page load stays fast on shared hosting and mobile connections. Swap the YouTube ID in script.js to show your own fleet reel.",
      vid_play_label: "Play sample profile video",
      testi_kicker: "Customer Testimonials (Sample)",
      testi_title: "WHAT OUR RENTERS SAY",
      testi_note: "All customer quotes below are sample placeholder copy for template demonstration.",
      faq_kicker: "FAQ",
      faq_title: "FREQUENTLY ASKED QUESTIONS",
      faq_lead: "Quick answers on requirements, durations, delivery windows, and live confirmation.",
      contact_kicker: "Contact & Location",
      contact_title: "CONTACT VELORA DRIVE",
      contact_lead: "Our team assists with live availability checks, route estimates, and car recommendations on WhatsApp. No automated payment takes place here.",
      c_wa_label: "Reservation WhatsApp (Sample)",
      c_email_label: "Business Email (Sample)",
      c_addr_label: "Pool / Garage Address (Sample)",
      c_addr_val: "48 Senopati Raya Street, Kebayoran Baru, South Jakarta 12190",
      c_hours_label: "Operating Hours (Sample)",
      c_hours_val: "Daily, 06:00 – 22:00 WIB",
      form_title: "WhatsApp Inquiry Form",
      form_sub: "Inputs are validated in your browser and formatted into a ready-to-send WhatsApp message.",
      f_name: "Full Name",
      f_name_ph: "Example: Sarah Wijaya",
      f_phone: "WhatsApp Number",
      f_phone_ph: "Example: 081234567890",
      f_car: "Preferred Car",
      f_car_ph: "— Select a car class / model —",
      f_date: "Planned Pickup Date",
      f_days: "Duration (Days)",
      f_note: "Notes / Route (Optional)",
      f_note_ph: "E.g., airport delivery, chauffeur needed, or out-of-town trip.",
      f_submit: "Send Inquiry via WhatsApp",
      err_name: "Please enter your full name (at least 2 characters).",
      err_phone: "Enter a valid WhatsApp number (9–15 digits).",
      err_car: "Please select a car model first.",
      err_date: "Please choose your planned pickup date.",
      err_days: "Rental duration must be at least 1 day.",
      form_ok_prefix: "Your inquiry is ready for WhatsApp. Click the link below if it did not open automatically:",
      form_ok_link: "Open WhatsApp Chat Now",
      footer_desc: "Curated car rental service featuring clean vehicles, self-drive or chauffeur options, and punctual handover standards.",
      footer_nav_title: "Navigation",
      footer_info_title: "Information",
      footer_contact_title: "Contact (Sample)",
      footer_terms: "Rental Terms",
      footer_delivery: "Delivery & Pickup",
      footer_safety: "Insurance & Safety",
      footer_area: "Service Area",
      footer_faq: "FAQ",
      footer_copy: "© 2026 Velora Drive. All rates, testimonials, and contact details are demo samples.",
      back_top: "Back to Top",
      wa_float: "WhatsApp",
      lb_close: "Close",
      lb_prev: "Previous",
      lb_next: "Next",
      seats_unit: "seats",
      bags_unit: "bags"
    }
  };

  /* -------------------- State -------------------- */
  let lang = localStorage.getItem(CONFIG.storageKey) === "en" ? "en" : "id";
  let activeCategory = "all";
  let selectedCarId = FLEET_DATA[0].id;
  let lightboxIndex = 0;
  let testimonialIndex = 0;

  /* -------------------- Helpers -------------------- */
  const formatIDR = (amount) =>
    "Rp" + Number(amount).toLocaleString(lang === "id" ? "id-ID" : "en-US");

  const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.id[key] || key;

  const buildWaUrl = (message) =>
    "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(message);

  /* -------------------- Translation Engine -------------------- */
  function applyTranslations() {
    document.documentElement.lang = lang;
    document.title = t("meta_title");
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", t("meta_desc"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Update generic WhatsApp CTA links
    const defaultWaMsg =
      lang === "id"
        ? "Halo Velora Drive, saya ingin menanyakan ketersediaan sewa mobil dan estimasi tarif."
        : "Hello Velora Drive, I would like to inquire about car availability and rental rates.";
    document.querySelectorAll("[data-wa-general]").forEach((a) => {
      a.setAttribute("href", buildWaUrl(defaultWaMsg));
    });

    renderFleet();
    renderDetailPanel();
    populateCarSelect();
    renderGallery();
    renderTestimonial();
    renderFaq();
  }

  /* -------------------- Fleet Catalog -------------------- */
  function renderFleet() {
    const grid = document.getElementById("fleet-grid");
    if (!grid) return;

    const list =
      activeCategory === "all"
        ? FLEET_DATA
        : FLEET_DATA.filter((car) => car.category === activeCategory);

    grid.innerHTML = list
      .map((car) => {
        const isSel = car.id === selectedCarId;
        const catLabel = t("filter_" + car.category);
        return `
          <article class="fleet-card ${isSel ? "is-selected" : ""}">
            <div class="fleet-card-media">
              <img src="${car.image}" alt="${car.alt[lang]}" loading="lazy" width="840" height="630" />
            </div>
            <div class="fleet-card-body">
              <div class="fleet-meta">${catLabel} · ${car.year}</div>
              <h3>${car.name}</h3>
              <p class="fleet-specs-line tabular">${car.transmission[lang]} · ${car.seats} ${t("seats_unit")} · ${car.luggage} ${t("bags_unit")}</p>
              <div class="fleet-card-foot">
                <div class="price-block">
                  <strong class="tabular">${formatIDR(car.dailyRate)}</strong>
                  <span>${t("card_per_day")}</span>
                </div>
                <button type="button" class="btn btn--outline btn--sm" data-select-car="${car.id}">
                  ${t("card_detail_btn")}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-select-car]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedCarId = btn.getAttribute("data-select-car");
        renderFleet();
        renderDetailPanel();
        const selectEl = document.getElementById("inq-car");
        if (selectEl) selectEl.value = selectedCarId;
        const target = document.getElementById("detail-kendaraan");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    document.querySelectorAll("[data-filter]").forEach((btn) => {
      const isAct = btn.getAttribute("data-filter") === activeCategory;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-pressed", String(isAct));
    });
  }

  /* -------------------- Vehicle Detail Spotlight -------------------- */
  function renderDetailPanel() {
    const car = FLEET_DATA.find((c) => c.id === selectedCarId) || FLEET_DATA[0];
    const panel = document.getElementById("detail-panel");
    if (!panel || !car) return;

    const waMsg =
      lang === "id"
        ? `Halo Velora Drive, saya tertarik dengan unit ${car.name} (${formatIDR(car.dailyRate)}/hari contoh). Mohon info ketersediaan jadwal.`
        : `Hello Velora Drive, I am interested in ${car.name} (${formatIDR(car.dailyRate)}/day sample). Please confirm availability.`;

    panel.innerHTML = `
      <div class="detail-media">
        <img src="${car.image}" alt="${car.alt[lang]}" loading="lazy" width="840" height="630" />
      </div>
      <div class="detail-info">
        <span class="kicker">${t("detail_kicker")}</span>
        <h2>${car.name}</h2>
        <p class="detail-summary">${car.summary[lang]}</p>
        <dl class="detail-specs-grid">
          <div class="spec-row">
            <dt>${t("detail_spec_cat")}</dt>
            <dd class="tabular">${t("filter_" + car.category)} · ${car.year}</dd>
          </div>
          <div class="spec-row">
            <dt>${t("detail_spec_trans")}</dt>
            <dd>${car.transmission[lang]}</dd>
          </div>
          <div class="spec-row">
            <dt>${t("detail_spec_cap")}</dt>
            <dd class="tabular">${car.seats} ${t("seats_unit")} · ${car.luggage} ${t("bags_unit")}</dd>
          </div>
          <div class="spec-row">
            <dt>${t("detail_spec_fuel")}</dt>
            <dd>${car.fuel[lang]}</dd>
          </div>
          <div class="spec-row">
            <dt>${t("detail_spec_service")}</dt>
            <dd>${car.driverOption[lang]}</dd>
          </div>
          <div class="spec-row">
            <dt>${t("detail_spec_status")}</dt>
            <dd>${t("detail_status_val")}</dd>
          </div>
        </dl>
        <ul class="detail-features">
          ${car.features[lang].map((f) => `<li>${f}</li>`).join("")}
        </ul>
        <div class="detail-rates-row">
          <div class="rate-chip">
            <strong class="tabular">${formatIDR(car.dailyRate)}</strong>
            <span>${t("detail_rate_day")}</span>
          </div>
          <div class="rate-chip">
            <strong class="tabular">${formatIDR(car.weeklyRate)}</strong>
            <span>${t("detail_rate_week")}</span>
          </div>
          <div class="rate-chip">
            <strong class="tabular">${formatIDR(car.monthlyRate)}</strong>
            <span>${t("detail_rate_month")}</span>
          </div>
        </div>
        <div class="detail-actions">
          <a class="btn btn--primary" href="${buildWaUrl(waMsg)}" target="_blank" rel="noopener noreferrer">${t("detail_cta")}</a>
          <a class="btn btn--outline" href="#kontak">${t("detail_cta_form")}</a>
        </div>
        <p class="availability-note">${t("detail_avail_note")}</p>
      </div>
    `;
  }

  function populateCarSelect() {
    const sel = document.getElementById("inq-car");
    if (!sel) return;
    const prev = sel.value || selectedCarId;
    const daySuffix = lang === "en" ? "/day" : "/hari";
    sel.innerHTML =
      `<option value="">${t("f_car_ph")}</option>` +
      FLEET_DATA.map(
        (c) => `<option value="${c.id}">${c.name} — ${formatIDR(c.dailyRate)}${daySuffix}</option>`
      ).join("");
    if (prev && FLEET_DATA.some((c) => c.id === prev)) {
      sel.value = prev;
    }
  }

  /* -------------------- Gallery & Lightbox -------------------- */
  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    grid.innerHTML = GALLERY_DATA.map(
      (item, idx) => `
        <button type="button" class="gallery-tile" data-lb-index="${idx}" aria-label="${item.caption[lang]}">
          <img src="${item.image}" alt="${item.caption[lang]}" loading="lazy" width="840" height="630" />
          <span class="gallery-tile-cap">
            <span>${item.caption[lang].split("—")[0].trim()}</span>
            <span aria-hidden="true">${t("gal_zoom")}</span>
          </span>
        </button>
      `
    ).join("");

    grid.querySelectorAll("[data-lb-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightbox(Number(btn.getAttribute("data-lb-index")));
      });
    });

    updateLightboxContent();
  }

  function openLightbox(index) {
    lightboxIndex = (index + GALLERY_DATA.length) % GALLERY_DATA.length;
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    updateLightboxContent();
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (!lb) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function updateLightboxContent() {
    const item = GALLERY_DATA[lightboxIndex];
    const img = document.getElementById("lb-img");
    const cap = document.getElementById("lb-caption");
    const counter = document.getElementById("lb-counter");
    if (!item || !img || !cap || !counter) return;
    img.src = item.image;
    img.alt = item.caption[lang];
    cap.textContent = item.caption[lang];
    counter.textContent = `${lightboxIndex + 1} / ${GALLERY_DATA.length}`;
  }

  /* -------------------- Testimonial Slider -------------------- */
  function renderTestimonial() {
    const item = TESTIMONIALS[testimonialIndex];
    const quoteEl = document.getElementById("slider-quote");
    const authEl = document.getElementById("slider-author");
    const roleEl = document.getElementById("slider-role");
    const dotsEl = document.getElementById("slider-dots");
    if (!item || !quoteEl || !authEl || !roleEl || !dotsEl) return;

    quoteEl.textContent = item.quote[lang];
    authEl.textContent = item.author;
    roleEl.textContent = item.role[lang];

    dotsEl.innerHTML = TESTIMONIALS.map(
      (_, idx) => `
        <button type="button" class="slider-dot ${idx === testimonialIndex ? "is-active" : ""}"
          aria-label="Slide ${idx + 1}" aria-current="${idx === testimonialIndex ? "true" : "false"}"
          data-slide-idx="${idx}"></button>
      `
    ).join("");

    dotsEl.querySelectorAll("[data-slide-idx]").forEach((dot) => {
      dot.addEventListener("click", () => {
        testimonialIndex = Number(dot.getAttribute("data-slide-idx"));
        renderTestimonial();
      });
    });
  }

  /* -------------------- FAQ Accordion -------------------- */
  function renderFaq() {
    const list = document.getElementById("faq-list");
    if (!list) return;

    list.innerHTML = FAQ_DATA.map(
      (item, idx) => `
        <div class="faq-item">
          <button type="button" class="faq-trigger" aria-expanded="${idx === 0 ? "true" : "false"}" aria-controls="faq-panel-${idx}">
            <span>${item.q[lang]}</span>
            <svg class="faq-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
          <div id="faq-panel-${idx}" class="faq-panel ${idx === 0 ? "is-open" : ""}" role="region">
            <p>${item.a[lang]}</p>
          </div>
        </div>
      `
    ).join("");

    list.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        const panelId = btn.getAttribute("aria-controls");
        const panel = document.getElementById(panelId);
        btn.setAttribute("aria-expanded", String(!expanded));
        if (panel) panel.classList.toggle("is-open", !expanded);
      });
    });
  }

  /* -------------------- Contact Form Validation -------------------- */
  function setupContactForm() {
    const form = document.getElementById("inquiry-form");
    const feedback = document.getElementById("form-feedback");
    if (!form) return;

    const setError = (id, msg) => {
      const input = document.getElementById(id);
      const err = document.getElementById("err-" + id);
      if (input) input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) {
        err.textContent = msg || "";
        err.hidden = !msg;
      }
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (feedback) {
        feedback.hidden = true;
        feedback.innerHTML = "";
      }

      const name = (document.getElementById("inq-name").value || "").trim();
      const rawPhone = (document.getElementById("inq-phone").value || "").trim();
      const digits = rawPhone.replace(/\D/g, "");
      const carId = document.getElementById("inq-car").value || "";
      const date = document.getElementById("inq-date").value || "";
      const days = Number(document.getElementById("inq-days").value || 0);
      const note = (document.getElementById("inq-note").value || "").trim();

      let valid = true;
      if (name.length < 2) {
        setError("inq-name", t("err_name"));
        valid = false;
      } else setError("inq-name", "");

      if (digits.length < 9 || digits.length > 15) {
        setError("inq-phone", t("err_phone"));
        valid = false;
      } else setError("inq-phone", "");

      if (!carId) {
        setError("inq-car", t("err_car"));
        valid = false;
      } else setError("inq-car", "");

      if (!date) {
        setError("inq-date", t("err_date"));
        valid = false;
      } else setError("inq-date", "");

      if (!Number.isFinite(days) || days < 1) {
        setError("inq-days", t("err_days"));
        valid = false;
      } else setError("inq-days", "");

      if (!valid) return;

      const car = FLEET_DATA.find((c) => c.id === carId);
      const carName = car ? car.name : carId;
      const msg =
        lang === "id"
          ? `Halo Velora Drive,\nSaya ingin menanyakan sewa mobil:\n- Nama: ${name}\n- No. WA: ${rawPhone}\n- Unit: ${carName}\n- Tanggal: ${date}\n- Durasi: ${days} hari\n- Catatan: ${note || "-"}`
          : `Hello Velora Drive,\nI would like to inquire about a car rental:\n- Name: ${name}\n- WhatsApp: ${rawPhone}\n- Vehicle: ${carName}\n- Pickup Date: ${date}\n- Duration: ${days} day(s)\n- Notes: ${note || "-"}`;

      const url = buildWaUrl(msg);
      if (feedback) {
        feedback.hidden = false;
        feedback.innerHTML = `${t("form_ok_prefix")}<br><a href="${url}" target="_blank" rel="noopener noreferrer">${t("form_ok_link")}</a>`;
      }
    });
  }

  /* -------------------- Lite YouTube Video Embed -------------------- */
  function setupVideoEmbed() {
    const facade = document.getElementById("video-facade");
    const shell = document.getElementById("video-shell");
    if (!facade || !shell) return;
    facade.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${CONFIG.youtubeVideoId}?autoplay=1&rel=0`;
      iframe.title = "Velora Drive Video";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      shell.innerHTML = "";
      shell.appendChild(iframe);
    });
  }

  /* -------------------- Mobile Drawer & Scroll -------------------- */
  function setupNavigation() {
    const header = document.getElementById("site-header");
    const toggle = document.getElementById("menu-toggle");
    const closeBtn = document.getElementById("mobile-close");
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("mobile-backdrop");

    const setDrawer = (open) => {
      if (!drawer || !toggle) return;
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    };

    if (toggle) toggle.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    if (backdrop) backdrop.addEventListener("click", () => setDrawer(false));
    document.querySelectorAll(".mobile-nav-link, [data-close-drawer]").forEach((el) => {
      el.addEventListener("click", () => setDrawer(false));
    });

    window.addEventListener(
      "scroll",
      () => {
        if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    const btt = document.getElementById("back-to-top");
    if (btt) {
      btt.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    }

    document.addEventListener("keydown", (e) => {
      const lb = document.getElementById("lightbox");
      if (lb && lb.classList.contains("is-open")) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") {
          lightboxIndex = (lightboxIndex + 1) % GALLERY_DATA.length;
          updateLightboxContent();
        }
        if (e.key === "ArrowLeft") {
          lightboxIndex = (lightboxIndex - 1 + GALLERY_DATA.length) % GALLERY_DATA.length;
          updateLightboxContent();
        }
      } else if (drawer && drawer.classList.contains("is-open") && e.key === "Escape") {
        setDrawer(false);
      }
    });
  }

  /* -------------------- Scroll Reveal -------------------- */
  function setupReveal() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("is-pending");
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    nodes.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
        el.classList.add("is-pending");
      }
      obs.observe(el);
    });
  }

  /* -------------------- Init -------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        lang = btn.getAttribute("data-lang-btn") === "en" ? "en" : "id";
        localStorage.setItem(CONFIG.storageKey, lang);
        applyTranslations();
      });
    });

    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-filter") || "all";
        renderFleet();
      });
    });

    const lbClose = document.getElementById("lb-close");
    const lbPrev = document.getElementById("lb-prev");
    const lbNext = document.getElementById("lb-next");
    const lbBg = document.getElementById("lightbox");
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) {
      lbPrev.addEventListener("click", () => {
        lightboxIndex = (lightboxIndex - 1 + GALLERY_DATA.length) % GALLERY_DATA.length;
        updateLightboxContent();
      });
    }
    if (lbNext) {
      lbNext.addEventListener("click", () => {
        lightboxIndex = (lightboxIndex + 1) % GALLERY_DATA.length;
        updateLightboxContent();
      });
    }
    if (lbBg) {
      lbBg.addEventListener("click", (e) => {
        if (e.target === lbBg) closeLightbox();
      });
    }

    const sPrev = document.getElementById("slider-prev");
    const sNext = document.getElementById("slider-next");
    if (sPrev) {
      sPrev.addEventListener("click", () => {
        testimonialIndex = (testimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
        renderTestimonial();
      });
    }
    if (sNext) {
      sNext.addEventListener("click", () => {
        testimonialIndex = (testimonialIndex + 1) % TESTIMONIALS.length;
        renderTestimonial();
      });
    }

    applyTranslations();
    setupContactForm();
    setupVideoEmbed();
    setupNavigation();
    setupReveal();
  });
})();
