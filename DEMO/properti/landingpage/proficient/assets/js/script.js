/* ==========================================================================
   Nava Habitat — Vanilla JavaScript Interactions
   Bilingual ID/EN, Property Filter & Detail Switcher, Lightbox,
   Video Click-to-Load Facade, Testimonials Slider, FAQ Accordion,
   Form Validation -> WhatsApp Handoff
   ========================================================================== */

(function () {
  'use strict';

  const CONFIG = {
    whatsappNumber: '6281234567890',
    youtubeVideoId: 'M7lc1UVf-VE', // Ganti dengan ID video YouTube tur kawasan Anda
    defaultLang: 'id'
  };

  const I18N = {
    id: {
      pageTitle: 'Nava Habitat — Hunian Kontemporer, Apartemen & Ruang Komersial (Demo)',
      skipLink: 'Langsung ke konten utama',
      navProfile: 'Profil',
      navCatalog: 'Katalog',
      navDistrict: 'Kawasan',
      navGallery: 'Galeri',
      navLocation: 'Lokasi',
      navContact: 'Kontak',
      navCta: 'Jadwalkan Survei',
      menuOpenAria: 'Buka menu navigasi',
      heroKicker: 'Kurasi Hunian & Ruang Komersial • Demo',
      heroTitle: 'Ruang tumbuh yang <em>teduh</em>, jujur pada material',
      heroLead: 'Nava Habitat menghadirkan rumah taman, apartemen loft, kavling siap bangun, dan ruang usaha berarsitektur hangat di kawasan strategis. Data listing, harga, dan kontak bersifat contoh.',
      heroCtaPrimary: 'Konsultasi & Survei',
      heroCtaSecondary: 'Lihat Katalog Unit',
      chip1Label: 'Harga mulai (contoh)',
      chip1Value: 'Rp1,45 Miliar',
      chip2Label: 'Tipe pilihan',
      chip2Value: 'Rumah · Loft · Ruko',
      chip3Label: 'Akses utama (contoh)',
      chip3Value: '10 Menit ke Tol',
      profKicker: 'Profil Developer & Agen',
      profTitle: 'Merancang hunian yang nyaman ditempati lintas generasi',
      profDesc: 'Berdiri sebagai studio pengembang dan pendamping transaksi properti, Nava Habitat mengutamakan tata ruang silang udara, pencahayaan alami, serta dokumen legalitas yang jelas sebelum unit dipasarkan. Seluruh angka pencapaian dan nomor registrasi di bawah merupakan data contoh.',
      metric1: 'Tahun pengalaman (contoh)',
      metric2: 'Unit terserahterimakan (contoh)',
      metric3: 'Bank mitra KPR (contoh)',
      cred1Title: 'Legalitas Terverifikasi (Contoh)',
      cred1Desc: 'Setiap proyek dilengkapi status SHM/HGB induk dan IMB/PBG contoh yang dapat diperiksa saat kunjungan galeri pemasaran.',
      cred2Title: 'Pendampingan Pembelian Penuh',
      cred2Desc: 'Mulai dari survei lokasi, perbandingan tipe unit, pengajuan KPR bank rekanan, hingga proses akad dan serah terima kunci.',
      cred3Title: 'Transparansi Biaya & Serah Terima',
      cred3Desc: 'Rincian booking fee, estimasi pajak pembeli, dan jadwal progres pembangunan disampaikan tertulis sejak awal.',
      catKicker: 'Katalog Properti',
      catTitle: 'Pilih unit sesuai kebutuhan hunian atau investasi',
      catSub: 'Saring berdasarkan kategori maupun lokasi kawasan. Klik salah satu kartu untuk menampilkan spesifikasi lengkap pada panel detail di bawahnya.',
      filterAll: 'Semua',
      filterHouse: 'Rumah',
      filterApt: 'Apartemen',
      filterLand: 'Tanah',
      filterComm: 'Komersial',
      locAll: 'Semua Lokasi',
      emptyFilter: 'Belum ada unit pada kombinasi tipe dan lokasi ini. Silakan ubah filter di atas.',
      cardDetailCta: 'Lihat detail →',
      specLand: 'Luas Tanah / Semi-Gross',
      specBuild: 'Luas Bangunan',
      specRooms: 'Kamar',
      specLegal: 'Legalitas (contoh)',
      detailAskBtn: 'Jadwalkan Survei Unit Ini',
      detailSampleNote: 'Catatan: Harga, status ketersediaan, dan legalitas unit di atas merupakan data contoh.',
      distKicker: 'Proyek & Kawasan',
      distTitle: 'Satu koridor hijau dengan ritme hidup yang tenang',
      distSub: 'Kawasan Nava Habitat dirancang dengan 38% ruang terbuka hijau (contoh), jalur pedestrian teduh, serta drainase terpadu. Berikut ringkasan progres tahap pembangunan saat ini.',
      phase1Tag: 'Tahap 1 · 100% Selesai (Contoh)',
      phase1Title: 'Klaster Taman Utara',
      phase1Desc: 'Infrastruktur jalan lingkungan, kabel bawah tanah, dan 42 unit rumah taman telah siap huni.',
      phase2Tag: 'Tahap 2 · 72% Berjalan (Contoh)',
      phase2Title: 'Arka Loft & Courtyard',
      phase2Desc: 'Pekerjaan fasad bata ekspos dan interior unit contoh sedang diselesaikan menjelang kuartal mendatang.',
      phase3Tag: 'Tahap 3 · 40% Persiapan (Contoh)',
      phase3Title: 'Nava Commercial Arcade',
      phase3Desc: 'Deretan ruang usaha dua lantai menghadap boulevard utama untuk kafe, klinik, dan studio kreatif.',
      planKicker: 'Tipe Unit & Denah',
      planTitle: 'Tata letak fungsional dengan perbandingan jelas',
      planSub: 'Ilustrasi skema denah dan angka luas bersifat contoh untuk membantu calon pembeli membandingkan proporsi ruang sebelum menerima brosur teknis resmi.',
      plan1Title: 'Tipe Sela 96',
      plan1Meta: 'LT 96 m² · LB 112 m² · 3 KT · 2 KM',
      plan2Title: 'Tipe Arun 140',
      plan2Meta: 'LT 140 m² · LB 168 m² · 4 KT · 3 KM',
      plan3Title: 'Tipe Loft 62',
      plan3Meta: 'Semi-Gross 62 m² · 1+1 KT · Mezzanine',
      planBtn: 'Tanya Tipe Ini',
      thUnit: 'Tipe Unit',
      thLand: 'Luas Tanah / Semi-Gross',
      thBuild: 'Luas Bangunan',
      thRoom: 'Kamar',
      thPrice: 'Harga Mulai (Contoh)',
      facKicker: 'Fasilitas & Lingkungan',
      facTitle: 'Dirancang untuk keseharian yang lega dan aman',
      facSub: 'Fasilitas lingkungan dan estimasi jarak akses disusun dari konsep kawasan demo Nava Habitat. Pastikan kembali detail final saat survei lokasi.',
      fac1Title: 'Taman Linear & Jogging Track',
      fac1Desc: 'Jalur teduh sepanjang 600 meter (contoh) yang menghubungkan setiap klaster tanpa menyeberangi jalan utama.',
      fac2Title: 'Keamanan Satu Pintu 24 Jam',
      fac2Desc: 'Sistem kartu akses penghuni, CCTV area gerbang, serta pos jaga yang terintegrasi untuk kenyamanan keluarga.',
      fac3Title: 'Dekat Akses Transit & Tol',
      fac3Desc: 'Estimasi 10–15 menit (contoh) ke gerbang tol dalam kota, stasiun komuter, dan koridor busway.',
      fac4Title: 'Clubhouse & Ruang Kerja Bersama',
      fac4Desc: 'Paviliun warga dengan area baca, ruang rapat kecil, dan teras menghadap kolam refleksi.',
      schKicker: 'Skema Pembelian',
      schTitle: 'Opsi pembayaran yang jelas sejak awal',
      schSub: 'Seluruh persentase uang muka, tenor, dan simulasi biaya di bawah adalah contoh informasi umum. Ketentuan akhir mengikuti kebijakan penjual dan persetujuan bank.',
      sch1Title: 'Tunai Bertahap',
      sch1Num: '12–24 Bulan',
      sch1L1: 'Tanda jadi (booking fee) contoh Rp15 juta',
      sch1L2: 'Uang muka dicicil sesuai kesepakatan SPK',
      sch1L3: 'Tanpa proses penilaian kredit bank',
      sch2Title: 'KPR Bank Mitra',
      sch2Num: 'DP Mulai 10%*',
      sch2L1: 'Pilihan tenor hingga 20 tahun (contoh)',
      sch2L2: 'Pendampingan berkas ke 6 bank rekanan',
      sch2L3: 'Estimasi biaya akad & BPHTB dijelaskan tertulis',
      sch3Title: 'Tunai Keras',
      sch3Num: 'Pelunasan H+30',
      sch3L1: 'Proses transaksi ringkas dan terjadwal',
      sch3L2: 'Prioritas pemilihan posisi kavling/unit',
      sch3L3: 'Potensi penawaran khusus sesuai stok unit',
      schBtn: 'Minta Simulasi',
      schNote: '*Angka DP, tenor, dan booking fee merupakan contoh demonstrasi dan dapat berubah mengikuti kebijakan pengembang/bank.',
      galKicker: 'Galeri & Visualisasi',
      galTitle: 'Dokumentasi arsitektur, interior, dan kawasan',
      galSub: 'Klik foto mana saja untuk memperbesar dalam Lightbox interaktif. Anda juga dapat memuat video tur singkat kawasan di bawah (maksimal 1 video embed).',
      videoKicker: 'Tur Virtual',
      videoTitle: 'Suasana sore di koridor hijau Nava Habitat',
      videoDesc: 'Video eksternal dimuat hanya saat tombol putar diklik agar halaman tetap ringan saat dibuka dari ponsel. ID video YouTube dapat diganti di file konfigurasi.',
      videoPlayAria: 'Putar video tur kawasan',
      locKicker: 'Lokasi & Akses',
      locTitle: 'Terhubung ke titik penting kota',
      locDesc: 'Marketing gallery berada di koridor Kemang Selatan (alamat contoh). Estimasi waktu tempuh berikut bersifat ilustratif pada kondisi lalu lintas normal.',
      acc1: 'Gerbang Tol Dalam Kota (contoh)',
      acc2: 'Stasiun Komuter & Halte Transit (contoh)',
      acc3: 'Rumah Sakit & Klinik Utama (contoh)',
      acc4: 'Sekolah Internasional & Kampus (contoh)',
      portKicker: 'Portofolio Proyek',
      portTitle: 'Jejak pengembangan selesai & berjalan',
      portSub: 'Daftar proyek berikut merupakan contoh portofolio untuk memperlihatkan struktur informasi pengembang atau agen properti.',
      port1Meta: 'Selesai · 2023 (Contoh)',
      port1Title: 'Sore Residence',
      port1Desc: 'Klaster butik berisi 28 rumah halaman tengah dengan sistem ventilasi silang di Bintaro Jaya.',
      port2Meta: 'Berjalan · 2025 (Contoh)',
      port2Title: 'Nava Park & Arcade',
      port2Desc: 'Kawasan terpadu rumah tapak, apartemen loft, dan koridor komersial ramah pejalan kaki di Kemang Selatan.',
      port3Meta: 'Selesai · 2022 (Contoh)',
      port3Title: 'Kala Townhouse',
      port3Desc: 'Hunian perkotaan ringkas 3 lantai untuk keluarga muda dekat akses komuter di Serpong / BSD.',
      testiKicker: 'Ulasan Penghuni (Contoh)',
      testiTitle: 'Cerita singkat dari mereka yang sudah survei',
      faqKicker: 'Pertanyaan Umum',
      faqTitle: 'Hal yang sering ditanyakan sebelum survei',
      contactKicker: 'Kontak & Jadwal Survei',
      contactTitle: 'Diskusikan unit pilihan bersama tim kami',
      contactSub: 'Formulir ini divalidasi di browser dan langsung menyusun pesan siap kirim ke WhatsApp pemasaran (nomor demo dapat diganti).',
      labelName: 'Nama Lengkap *',
      phName: 'Nama Anda',
      errName: 'Mohon isi nama lengkap.',
      labelPhone: 'Nomor WhatsApp *',
      phPhone: '0812xxxxxxxx',
      errPhone: 'Mohon masukkan nomor WhatsApp aktif.',
      labelInterest: 'Kebutuhan Utama *',
      optEmpty: 'Pilih kategori properti',
      optHouse: 'Rumah Tapak',
      optApt: 'Apartemen Loft',
      optLand: 'Kavling / Tanah',
      optComm: 'Ruang Komersial',
      errInterest: 'Mohon pilih kategori properti.',
      labelDate: 'Rencana Tanggal Survei',
      labelNotes: 'Pesan atau Unit yang Diminati',
      phNotes: 'Contoh: ingin brosur Tipe Sela 96 & simulasi KPR.',
      btnSubmitWa: 'Siapkan Pesan WhatsApp',
      waPreviewTitle: 'Pesan siap dikirim via WhatsApp:',
      waSendBtn: 'Buka WhatsApp Sekarang',
      infoPhoneLabel: 'WhatsApp Pemasaran (contoh)',
      infoEmailLabel: 'Email (contoh)',
      infoHoursLabel: 'Jam Galeri Pemasaran (contoh)',
      infoHoursVal: 'Setiap hari, 09.00 – 18.00 WIB',
      infoAddrLabel: 'Alamat Kantor (contoh)',
      infoAddrVal: 'Jl. Kemang Arsitektur No. 18, Jakarta Selatan 12730',
      socialLabel: 'Media Sosial (contoh)',
      footerInvite: 'Temukan ruang tinggal yang terasa tepat sejak langkah pertama.',
      footerDesc: 'Website demo statis satu halaman untuk kategori Properti. Seluruh harga, legalitas, alamat, ulasan, dan nomor kontak adalah contoh.',
      footerColNav: 'Jelajah Halaman',
      footerLinkPlans: 'Tipe Unit & Denah',
      footerLinkSchemes: 'Skema Pembelian',
      footerColMore: 'Informasi',
      footerCopy: '© 2026 Nava Habitat (Demo). Hak cipta dilindungi.',
      footerDisclaimer: 'Data ilustrasi — ganti sebelum publikasi resmi.',
      footerAddrShort: 'Jl. Kemang Arsitektur No. 18, Jakarta Selatan (contoh)',
      waFab: 'Tanya Unit',
      backTopAria: 'Kembali ke atas',
      altHero: 'Fasad rumah kontemporer Nava Habitat dengan cahaya sore dan taman rindang',
      altBedroom: 'Interior kamar tidur utama bernuansa hangat dengan bukaan jendela ke taman',
      altDistrict: 'Pemandangan kawasan taman hijau Nava Habitat dengan jalur pejalan kaki dan klaster rumah',
      altVideoThumb: 'Cuplikan video tur kawasan Nava Habitat'
    },
    en: {
      pageTitle: 'Nava Habitat — Contemporary Homes, Lofts & Commercial Spaces (Demo)',
      skipLink: 'Skip to main content',
      navProfile: 'Profile',
      navCatalog: 'Catalog',
      navDistrict: 'District',
      navGallery: 'Gallery',
      navLocation: 'Location',
      navContact: 'Contact',
      navCta: 'Schedule Tour',
      menuOpenAria: 'Open navigation menu',
      heroKicker: 'Curated Homes & Commercial Spaces • Demo',
      heroTitle: 'Calm spaces <em>crafted</em> with honest materials',
      heroLead: 'Nava Habitat presents courtyard homes, loft apartments, ready-to-build plots, and warm commercial arcades in well-connected neighborhoods. Listings, prices, and contact details are samples.',
      heroCtaPrimary: 'Consult & Visit',
      heroCtaSecondary: 'Browse Catalog',
      chip1Label: 'Starting from (sample)',
      chip1Value: 'IDR 1.45B',
      chip2Label: 'Unit types',
      chip2Value: 'Homes · Lofts · Retail',
      chip3Label: 'Primary access (sample)',
      chip3Value: '10 Min to Toll',
      profKicker: 'Developer & Agent Profile',
      profTitle: 'Shaping comfortable homes built for generations',
      profDesc: 'Operating as a boutique developer and property advisory, Nava Habitat prioritizes cross-ventilation, natural daylight, and transparent documentation prior to launch. All figures and credentials below are sample placeholders.',
      metric1: 'Years of experience (sample)',
      metric2: 'Delivered units (sample)',
      metric3: 'Mortgage partner banks (sample)',
      cred1Title: 'Verified Legal Title (Sample)',
      cred1Desc: 'Every development includes sample master SHM/HGB and building permits available for review during your gallery visit.',
      cred2Title: 'End-to-End Advisory',
      cred2Desc: 'From site tours and floorplan comparisons to bank mortgage submissions and smooth key handover.',
      cred3Title: 'Transparent Pricing & Timeline',
      cred3Desc: 'Booking fees, estimated buyer taxes, and construction milestones are presented in writing from day one.',
      catKicker: 'Property Catalog',
      catTitle: 'Select a unit tailored for living or investment',
      catSub: 'Filter by property category or neighborhood. Select any card to view full specifications in the detail panel below.',
      filterAll: 'All',
      filterHouse: 'Houses',
      filterApt: 'Apartments',
      filterLand: 'Land',
      filterComm: 'Commercial',
      locAll: 'All Locations',
      emptyFilter: 'No units match this category and location yet. Please adjust the filters above.',
      cardDetailCta: 'View details →',
      specLand: 'Land / Semi-Gross',
      specBuild: 'Building Area',
      specRooms: 'Rooms',
      specLegal: 'Title (sample)',
      detailAskBtn: 'Book a Visit for This Unit',
      detailSampleNote: 'Note: Prices, availability status, and title info shown above are sample data.',
      distKicker: 'Projects & District',
      distTitle: 'A leafy corridor paced for unhurried daily life',
      distSub: 'Nava Habitat reserves 38% open green space (sample), shaded pedestrian paths, and integrated drainage. Review current phase milestones below.',
      phase1Tag: 'Phase 1 · 100% Complete (Sample)',
      phase1Title: 'North Garden Cluster',
      phase1Desc: 'Internal roads, underground utilities, and 42 courtyard homes are move-in ready.',
      phase2Tag: 'Phase 2 · 72% Ongoing (Sample)',
      phase2Title: 'Arka Loft & Courtyard',
      phase2Desc: 'Exposed brick facades and show-unit interiors are wrapping up ahead of next quarter.',
      phase3Tag: 'Phase 3 · 40% Preparation (Sample)',
      phase3Title: 'Nava Commercial Arcade',
      phase3Desc: 'Two-story retail fronts along the main boulevard designed for cafes, clinics, and creative studios.',
      planKicker: 'Unit Types & Floorplans',
      planTitle: 'Functional layouts with clear comparisons',
      planSub: 'Schematic plans and floor areas are sample references to compare spatial proportions before requesting technical brochures.',
      plan1Title: 'Type Sela 96',
      plan1Meta: 'Land 96 m² · Build 112 m² · 3 BR · 2 BA',
      plan2Title: 'Type Arun 140',
      plan2Meta: 'Land 140 m² · Build 168 m² · 4 BR · 3 BA',
      plan3Title: 'Type Loft 62',
      plan3Meta: 'Semi-Gross 62 m² · 1+1 BR · Mezzanine',
      planBtn: 'Ask About This Type',
      thUnit: 'Unit Type',
      thLand: 'Land / Semi-Gross',
      thBuild: 'Building Area',
      thRoom: 'Rooms',
      thPrice: 'Starting Price (Sample)',
      facKicker: 'Facilities & Surroundings',
      facTitle: 'Designed for calm, secure everyday living',
      facSub: 'Shared amenities and approximate travel times reflect the Nava Habitat demo masterplan. Confirm final specs during your site tour.',
      fac1Title: 'Linear Park & Jogging Track',
      fac1Desc: 'A shaded 600-meter loop (sample) connecting each cluster away from primary traffic lanes.',
      fac2Title: '24/7 Single-Gate Security',
      fac2Desc: 'Resident access cards, gate CCTV, and staffed security posts for family peace of mind.',
      fac3Title: 'Transit & Toll Connectivity',
      fac3Desc: 'Estimated 10–15 minutes (sample) to city toll gates, commuter rail, and bus rapid transit.',
      fac4Title: 'Clubhouse & Coworking Lounge',
      fac4Desc: 'Neighborhood pavilion offering a reading lounge, small meeting room, and reflection pool deck.',
      schKicker: 'Purchase Schemes',
      schTitle: 'Clear payment options from the first conversation',
      schSub: 'All down payment percentages, tenors, and sample fees below are general illustrations. Final terms follow seller and bank policies.',
      sch1Title: 'Cash Installments',
      sch1Num: '12–24 Months',
      sch1L1: 'Sample booking fee IDR 15 million',
      sch1L2: 'Staged down payment per agreement',
      sch1L3: 'No bank credit assessment required',
      sch2Title: 'Partner Bank Mortgage',
      sch2Num: 'DP From 10%*',
      sch2L1: 'Tenor options up to 20 years (sample)',
      sch2L2: 'Guided submission to 6 partner banks',
      sch2L3: 'Estimated deed & tax fees detailed in writing',
      sch3Title: 'Full Cash',
      sch3Num: 'Settle in 30 Days',
      sch3L1: 'Streamlined, scheduled transaction flow',
      sch3L2: 'Priority selection of preferred plot/unit',
      sch3L3: 'Special consideration based on stock availability',
      schBtn: 'Request Simulation',
      schNote: '*Down payment, tenor, and booking fee values are demo samples subject to developer/bank policies.',
      galKicker: 'Gallery & Visuals',
      galTitle: 'Architecture, interiors, and neighborhood scenes',
      galSub: 'Click any photo to open the interactive Lightbox. You may also load the short district tour video below (1 embed max).',
      videoKicker: 'Virtual Tour',
      videoTitle: 'Late afternoon along Nava Habitat green corridor',
      videoDesc: 'The external video loads only when you click play, keeping mobile loading fast. Update the YouTube ID in the configuration file.',
      videoPlayAria: 'Play district tour video',
      locKicker: 'Location & Access',
      locTitle: 'Connected to essential city landmarks',
      locDesc: 'Our marketing gallery sits along the South Kemang corridor (sample address). Estimated travel times assume normal traffic.',
      acc1: 'Inner-City Toll Gate (sample)',
      acc2: 'Commuter Station & Transit Stop (sample)',
      acc3: 'Hospital & Primary Clinic (sample)',
      acc4: 'International School & Campus (sample)',
      portKicker: 'Project Portfolio',
      portTitle: 'Completed and ongoing developments',
      portSub: 'The portfolio entries below are sample examples demonstrating developer or agency project documentation.',
      port1Meta: 'Completed · 2023 (Sample)',
      port1Title: 'Sore Residence',
      port1Desc: 'Boutique cluster of 28 courtyard homes featuring cross-ventilation in Bintaro Jaya.',
      port2Meta: 'Ongoing · 2025 (Sample)',
      port2Title: 'Nava Park & Arcade',
      port2Desc: 'Mixed-use enclave uniting landed homes, loft apartments, and walkable retail in South Kemang.',
      port3Meta: 'Completed · 2022 (Sample)',
      port3Title: 'Kala Townhouse',
      port3Desc: 'Compact 3-story urban townhouses tailored for young families near commuter rail in Serpong / BSD.',
      testiKicker: 'Buyer Impressions (Sample)',
      testiTitle: 'Short notes from visitors who toured the site',
      faqKicker: 'FAQ',
      faqTitle: 'Common questions before scheduling a tour',
      contactKicker: 'Contact & Site Visit',
      contactTitle: 'Discuss your preferred unit with our team',
      contactSub: 'This form validates in the browser and drafts a ready-to-send WhatsApp message (replace demo number before launch).',
      labelName: 'Full Name *',
      phName: 'Your name',
      errName: 'Please enter your full name.',
      labelPhone: 'WhatsApp Number *',
      phPhone: '0812xxxxxxxx',
      errPhone: 'Please enter an active WhatsApp number.',
      labelInterest: 'Primary Interest *',
      optEmpty: 'Select property category',
      optHouse: 'Landed House',
      optApt: 'Loft Apartment',
      optLand: 'Land Plot',
      optComm: 'Commercial Space',
      errInterest: 'Please select a property category.',
      labelDate: 'Preferred Visit Date',
      labelNotes: 'Message or Unit of Interest',
      phNotes: 'Example: request brochure for Type Sela 96 & mortgage simulation.',
      btnSubmitWa: 'Prepare WhatsApp Message',
      waPreviewTitle: 'Message ready for WhatsApp:',
      waSendBtn: 'Open WhatsApp Now',
      infoPhoneLabel: 'Marketing WhatsApp (sample)',
      infoEmailLabel: 'Email (sample)',
      infoHoursLabel: 'Gallery Hours (sample)',
      infoHoursVal: 'Daily, 09:00 – 18:00 WIB',
      infoAddrLabel: 'Office Address (sample)',
      infoAddrVal: 'Jl. Kemang Arsitektur No. 18, South Jakarta 12730',
      socialLabel: 'Social Media (sample)',
      footerInvite: 'Find a living space that feels right from your very first visit.',
      footerDesc: 'Single-page static demo website for the Property category. All prices, legal titles, addresses, testimonials, and contact details are samples.',
      footerColNav: 'Explore Page',
      footerLinkPlans: 'Unit Types & Plans',
      footerLinkSchemes: 'Purchase Schemes',
      footerColMore: 'Information',
      footerCopy: '© 2026 Nava Habitat (Demo). All rights reserved.',
      footerDisclaimer: 'Illustrative sample data — replace before official publication.',
      footerAddrShort: 'Jl. Kemang Arsitektur No. 18, South Jakarta (sample)',
      waFab: 'Ask Unit',
      backTopAria: 'Back to top',
      altHero: 'Contemporary facade of Nava Habitat in warm afternoon sunlight and garden trees',
      altBedroom: 'Warm primary bedroom interior opening onto a shaded green courtyard',
      altDistrict: 'Green park corridor inside Nava Habitat with pedestrian paths and low-rise residences',
      altVideoThumb: 'Preview frame of Nava Habitat district tour video'
    }
  };

  const PROPERTIES = [
    {
      id: 'sela-courtyard',
      type: 'house',
      location: 'kemang',
      locationLabel: 'Kemang Selatan',
      image: 'assets/images/unit-rumah-taman.webp',
      alt: { id: 'Rumah taman kontemporer Sela Courtyard', en: 'Sela Courtyard contemporary garden house' },
      title: { id: 'Sela Courtyard 96', en: 'Sela Courtyard 96' },
      status: { id: 'Tersedia (Contoh)', en: 'Available (Sample)' },
      price: { id: 'Rp2,15 Miliar', en: 'IDR 2.15B' },
      land: '96 m²',
      build: '112 m²',
      rooms: '3 KT / 2 KM',
      legal: { id: 'SHM Pecah', en: 'SHM Freehold' },
      desc: {
        id: 'Rumah dua lantai dengan taman dalam yang memaksimalkan pencahayaan alami dan aliran udara silang untuk keluarga muda.',
        en: 'Two-story home anchored by an internal courtyard that brings daylight and cross-breezes deep into the living areas.'
      }
    },
    {
      id: 'arka-loft',
      type: 'apartment',
      location: 'kemang',
      locationLabel: 'Kemang Selatan',
      image: 'assets/images/unit-apartemen-loft.webp',
      alt: { id: 'Interior unit apartemen loft dengan plafon tinggi', en: 'High-ceiling loft apartment interior' },
      title: { id: 'Arka Loft 62', en: 'Arka Loft 62' },
      status: { id: 'Unit Contoh Siap', en: 'Show Unit Ready' },
      price: { id: 'Rp1,45 Miliar', en: 'IDR 1.45B' },
      land: '62 m² (SG)',
      build: '62 m²',
      rooms: '1+1 KT / 1 KM',
      legal: { id: 'Strata / HGB', en: 'Strata Title' },
      desc: {
        id: 'Apartemen mezzanine dengan jendela tinggi menghadap pepohonan kawasan, cocok untuk profesional maupun investasi sewa.',
        en: 'Mezzanine apartment featuring double-height windows overlooking mature trees, suited for professionals or rental yield.'
      }
    },
    {
      id: 'nava-arcade',
      type: 'commercial',
      location: 'bintaro',
      locationLabel: 'Bintaro Jaya',
      image: 'assets/images/unit-komersial-arcade.webp',
      alt: { id: 'Deretan ruang usaha dua lantai Nava Commercial Arcade', en: 'Two-story retail fronts at Nava Commercial Arcade' },
      title: { id: 'Nava Commercial Arcade', en: 'Nava Commercial Arcade' },
      status: { id: 'Sisa 4 Unit (Contoh)', en: '4 Units Left (Sample)' },
      price: { id: 'Rp3,60 Miliar', en: 'IDR 3.60B' },
      land: '75 m²',
      build: '148 m²',
      rooms: '2 Lantai / 2 KM',
      legal: { id: 'HGB Komersial', en: 'Commercial HGB' },
      desc: {
        id: 'Ruang usaha menghadap boulevard utama dengan selasar pejalan kaki lebar, ideal untuk kafe, klinik, atau galeri.',
        en: 'Retail shopfront along the main boulevard with wide pedestrian arcades, ideal for cafes, clinics, or studios.'
      }
    },
    {
      id: 'arun-signature',
      type: 'house',
      location: 'bintaro',
      locationLabel: 'Bintaro Jaya',
      image: 'assets/images/hero-nava-hunian.webp',
      alt: { id: 'Fasad hunian tipe Arun Signature 140', en: 'Arun Signature 140 residence facade' },
      title: { id: 'Arun Signature 140', en: 'Arun Signature 140' },
      status: { id: 'Siap Huni (Contoh)', en: 'Move-In Ready' },
      price: { id: 'Rp3,20 Miliar', en: 'IDR 3.20B' },
      land: '140 m²',
      build: '168 m²',
      rooms: '4 KT / 3 KM',
      legal: { id: 'SHM Pecah', en: 'SHM Freehold' },
      desc: {
        id: 'Unit pojok dengan dua carport, teras belakang privat, dan kamar tamu lantai dasar untuk kenyamanan orang tua.',
        en: 'Corner residence with dual carport, private rear terrace, and a ground-floor guest suite ideal for multi-generational living.'
      }
    },
    {
      id: 'kavling-taman-barat',
      type: 'land',
      location: 'bsd',
      locationLabel: 'Serpong / BSD',
      image: 'assets/images/kawasan-taman-nava.webp',
      alt: { id: 'Kavling siap bangun menghadap taman kawasan', en: 'Ready-to-build residential plot facing park corridor' },
      title: { id: 'Kavling Taman Barat', en: 'West Park Plot' },
      status: { id: 'Pre-Launch (Contoh)', en: 'Pre-Launch (Sample)' },
      price: { id: 'Rp1,68 Miliar', en: 'IDR 1.68B' },
      land: '160 m²',
      build: 'Siap Bangun',
      rooms: 'Hadap Timur',
      legal: { id: 'SHM Induk', en: 'Master SHM' },
      desc: {
        id: 'Tanah matang berkontur datar dengan jaringan air bersih, listrik bawah tanah, dan akses langsung ke jalur hijau.',
        en: 'Flat, serviced residential plot with underground power, water hookups, and direct frontage onto the green corridor.'
      }
    },
    {
      id: 'sanctuary-suite',
      type: 'apartment',
      location: 'bsd',
      locationLabel: 'Serpong / BSD',
      image: 'assets/images/interior-kamar-utama.webp',
      alt: { id: 'Suite kamar tidur utama menghadap taman tenang', en: 'Calm primary bedroom suite facing greenery' },
      title: { id: 'Kala Suite 2BR', en: 'Kala Suite 2BR' },
      status: { id: 'Booking Dibuka (Contoh)', en: 'Open for Booking' },
      price: { id: 'Rp1,82 Miliar', en: 'IDR 1.82B' },
      land: '78 m² (SG)',
      build: '78 m²',
      rooms: '2 KT / 2 KM',
      legal: { id: 'Strata / HGB', en: 'Strata Title' },
      desc: {
        id: 'Unit dua kamar dengan balkon lega dan akses dekat ke fasilitas clubhouse serta stasiun komuter.',
        en: 'Two-bedroom residence featuring a generous balcony with quick access to the clubhouse and commuter rail.'
      }
    }
  ];

  const GALLERY = [
    { src: 'assets/images/hero-nava-hunian.webp', id: 'Fasad Hunian Utama', en: 'Primary Residence Facade', tag: { id: 'Eksterior', en: 'Exterior' } },
    { src: 'assets/images/unit-rumah-taman.webp', id: 'Taman Dalam Sela', en: 'Sela Internal Courtyard', tag: { id: 'Rumah', en: 'House' } },
    { src: 'assets/images/unit-apartemen-loft.webp', id: 'Ruang Tengah Arka Loft', en: 'Arka Loft Living Room', tag: { id: 'Apartemen', en: 'Apartment' } },
    { src: 'assets/images/interior-kamar-utama.webp', id: 'Kamar Utama Bernuansa Kayu', en: 'Timber-Toned Master Suite', tag: { id: 'Interior', en: 'Interior' } },
    { src: 'assets/images/unit-komersial-arcade.webp', id: 'Koridor Komersial Boulevard', en: 'Boulevard Retail Arcade', tag: { id: 'Komersial', en: 'Commercial' } },
    { src: 'assets/images/kawasan-taman-nava.webp', id: 'Jalur Hijau Kawasan', en: 'District Green Corridor', tag: { id: 'Kawasan', en: 'District' } }
  ];

  const TESTIMONIALS = [
    {
      quote: {
        id: '“Pencahayaan alaminya sangat terasa sejak pintu dibuka. Penjelasan rincian biaya dan dokumen di awal juga rapi tanpa istilah yang membingungkan.”',
        en: '“Natural light fills every corner the moment you step inside. Cost breakdowns and legal documents were laid out clearly from our very first meeting.”'
      },
      author: 'Raka & Nadia Pratama (Contoh)',
      role: { id: 'Calon Penghuni · Klaster Taman Utara', en: 'Prospective Homeowners · North Garden Cluster' }
    },
    {
      quote: {
        id: '“Kami menyukai konsep koridor pejalan kaki yang terpisah dari jalan utama. Anak-anak bisa bermain di taman sore dengan tenang.”',
        en: '“We love the dedicated pedestrian corridor separated from vehicle lanes. Our kids can enjoy the park comfortably every afternoon.”'
      },
      author: 'Dina Kusuma (Contoh)',
      role: { id: 'Pembeli · Tipe Arun 140', en: 'Buyer · Type Arun 140' }
    },
    {
      quote: {
        id: '“Akses Nava Arcade sangat cocok untuk studio desain kami. Tim membantu proses simulasi pembayaran dengan cepat melalui WhatsApp.”',
        en: '“Nava Arcade gives our design studio great boulevard visibility. The team walked us through payment simulations quickly via WhatsApp.”'
      },
      author: 'Hendra Wijaya (Contoh)',
      role: { id: 'Pemilik Usaha · Nava Commercial Arcade', en: 'Business Owner · Nava Commercial Arcade' }
    }
  ];

  const FAQS = [
    {
      q: { id: 'Bagaimana cara menjadwalkan survei lokasi?', en: 'How do I schedule a site visit?' },
      a: {
        id: 'Isi formulir jadwal survei pada bagian Kontak atau tekan tombol WhatsApp mengambang. Tim pemasaran akan mengonfirmasi jam kunjungan terbaik Anda.',
        en: 'Submit the visit form in the Contact section or tap the floating WhatsApp button. Our team will confirm a convenient time slot.'
      }
    },
    {
      q: { id: 'Apakah harga dan skema KPR di website ini sudah mengikat?', en: 'Are the prices and mortgage terms binding?' },
      a: {
        id: 'Seluruh harga, DP, tenor, dan promo di website demo ini adalah contoh. Penawaran resmi mengikuti daftar harga dan persetujuan bank terbaru saat pemesanan.',
        en: 'All prices, down payments, tenors, and terms shown here are demo samples. Official quotes follow the latest pricelist and bank approval at booking.'
      }
    },
    {
      q: { id: 'Dokumen legalitas apa yang dapat diperiksa pembeli?', en: 'What legal documents can buyers inspect?' },
      a: {
        id: 'Pada proyek resmi, calon pembeli dapat meninjau sertifikat induk (SHM/HGB), izin bangunan (PBG/IMB), serta draf perjanjian jual beli di galeri pemasaran.',
        en: 'For live projects, buyers may inspect the master title deed (SHM/HGB), building permit (PBG/IMB), and draft purchase agreement at the sales gallery.'
      }
    },
    {
      q: { id: 'Apakah tersedia pilihan unit siap huni maupun inden?', en: 'Are both ready-to-move and off-plan units available?' },
      a: {
        id: 'Katalog memuat contoh unit siap huni (Tahap 1) serta unit berjalan dan kavling siap bangun (Tahap 2 & 3). Gunakan filter kategori untuk melihat status setiap unit.',
        en: 'The catalog includes sample ready homes (Phase 1) alongside ongoing lofts and plots (Phases 2 & 3). Use the category filter to check each unit status.'
      }
    },
    {
      q: { id: 'Bisakah website demo ini diubah ke nama brand properti saya?', en: 'Can this demo website be customized with my brand?' },
      a: {
        id: 'Tentu. Seluruh teks Indonesia/Inggris, foto WebP, koordinat peta, nomor WhatsApp, dan ID video YouTube dapat diperbarui dengan mudah sesuai panduan penggantian.',
        en: 'Yes. All ID/EN copy, WebP photos, map coordinates, WhatsApp number, and YouTube video ID can be updated easily using the included replacement guide.'
      }
    }
  ];

  // State
  let lang = CONFIG.defaultLang;
  let activeType = 'all';
  let activeLocation = 'all';
  let selectedPropId = PROPERTIES[0].id;
  let activeTesti = 0;
  let activeLbIndex = 0;

  // Helpers
  const t = (key) => (I18N[lang] && I18N[lang][key]) || key;
  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  function applyStaticI18n() {
    document.documentElement.lang = lang;
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = I18N[lang][key];
      if (val !== undefined) el.innerHTML = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (I18N[lang][key]) el.setAttribute('placeholder', I18N[lang][key]);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (I18N[lang][key]) el.setAttribute('aria-label', I18N[lang][key]);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (I18N[lang][key]) el.setAttribute('alt', I18N[lang][key]);
    });

    document.querySelectorAll('.nh-lang__btn').forEach((btn) => {
      const isAct = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });
  }

  function renderCatalog() {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;

    const filtered = PROPERTIES.filter((p) => {
      const typeOk = activeType === 'all' || p.type === activeType;
      const locOk = activeLocation === 'all' || p.location === activeLocation;
      return typeOk && locOk;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="nh-empty-msg">${escapeHtml(t('emptyFilter'))}</p>`;
      return;
    }

    if (!filtered.some((p) => p.id === selectedPropId)) {
      selectedPropId = filtered[0].id;
    }

    grid.innerHTML = filtered
      .map((p) => {
        const isActive = p.id === selectedPropId;
        return `
          <button type="button" class="nh-prop-card${isActive ? ' is-active' : ''}" data-prop-id="${escapeHtml(p.id)}" aria-pressed="${isActive}">
            <div class="nh-prop-card__media">
              <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt[lang])}" width="860" height="645" loading="lazy" />
            </div>
            <div class="nh-prop-card__body">
              <span class="nh-prop-card__meta">${escapeHtml(p.locationLabel)} · ${escapeHtml(p.status[lang])}</span>
              <h3 class="nh-prop-card__title">${escapeHtml(p.title[lang])}</h3>
              <p class="nh-prop-card__specs nh-num">LT ${escapeHtml(p.land)} · LB ${escapeHtml(p.build)} · ${escapeHtml(p.rooms)}</p>
              <div class="nh-prop-card__foot">
                <span class="nh-prop-card__price nh-num">${escapeHtml(p.price[lang])}</span>
                <span class="nh-prop-card__more">${escapeHtml(t('cardDetailCta'))}</span>
              </div>
            </div>
          </button>
        `;
      })
      .join('');

    grid.querySelectorAll('[data-prop-id]').forEach((card) => {
      card.addEventListener('click', () => {
        selectedPropId = card.getAttribute('data-prop-id');
        renderCatalog();
        renderDetailPanel();
        const detailEl = document.getElementById('detail-properti');
        if (detailEl && window.innerWidth < 900) {
          detailEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    renderDetailPanel();
  }

  function renderDetailPanel() {
    const panel = document.getElementById('detailPanel');
    if (!panel) return;
    const p = PROPERTIES.find((x) => x.id === selectedPropId) || PROPERTIES[0];

    panel.innerHTML = `
      <div class="nh-detail-panel__media">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.alt[lang])}" width="860" height="645" loading="lazy" />
      </div>
      <div class="nh-detail-panel__body">
        <div class="nh-detail-panel__top">
          <span class="nh-detail-panel__status">${escapeHtml(p.status[lang])} · ${escapeHtml(p.locationLabel)}</span>
          <span class="nh-detail-panel__price nh-num">${escapeHtml(p.price[lang])}</span>
        </div>
        <h3 class="nh-detail-panel__title">${escapeHtml(p.title[lang])}</h3>
        <p class="nh-sub">${escapeHtml(p.desc[lang])}</p>
        <div class="nh-detail-specs">
          <div class="nh-spec-cell">
            <span>${escapeHtml(t('specLand'))}</span>
            <strong class="nh-num">${escapeHtml(p.land)}</strong>
          </div>
          <div class="nh-spec-cell">
            <span>${escapeHtml(t('specBuild'))}</span>
            <strong class="nh-num">${escapeHtml(p.build)}</strong>
          </div>
          <div class="nh-spec-cell">
            <span>${escapeHtml(t('specRooms'))}</span>
            <strong class="nh-num">${escapeHtml(p.rooms)}</strong>
          </div>
          <div class="nh-spec-cell">
            <span>${escapeHtml(t('specLegal'))}</span>
            <strong>${escapeHtml(p.legal[lang])}</strong>
          </div>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center;">
          <button type="button" class="nh-btn nh-btn--plum" id="detailAskBtn">
            <span>${escapeHtml(t('detailAskBtn'))}</span>
            <span class="nh-btn__arrow" aria-hidden="true">↗</span>
          </button>
        </div>
        <p class="nh-sample-note">${escapeHtml(t('detailSampleNote'))}</p>
      </div>
    `;

    const askBtn = document.getElementById('detailAskBtn');
    if (askBtn) {
      askBtn.addEventListener('click', () => {
        prefillInquiry(`${p.title[lang]} (${p.locationLabel})`, p.type);
      });
    }
  }

  function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;
    grid.innerHTML = GALLERY.map((item, idx) => `
      <button type="button" class="nh-gal-btn" data-lb-idx="${idx}" aria-label="${escapeHtml(item[lang])}">
        <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item[lang])}" width="860" height="645" loading="lazy" />
        <span class="nh-gal-btn__cap">
          <span>${escapeHtml(item[lang])}</span>
          <span>${escapeHtml(item.tag[lang])}</span>
        </span>
      </button>
    `).join('');

    grid.querySelectorAll('[data-lb-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox(Number(btn.getAttribute('data-lb-idx')));
      });
    });
  }

  function openLightbox(index) {
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    activeLbIndex = (index + GALLERY.length) % GALLERY.length;
    const item = GALLERY[activeLbIndex];
    document.getElementById('lbImage').src = item.src;
    document.getElementById('lbImage').alt = item[lang];
    document.getElementById('lbCaption').textContent = `${item[lang]} — ${item.tag[lang]}`;
    document.getElementById('lbCount').textContent = `${activeLbIndex + 1} / ${GALLERY.length}`;
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderTestimonials() {
    const item = TESTIMONIALS[activeTesti];
    document.getElementById('testiQuote').textContent = item.quote[lang];
    document.getElementById('testiAuthor').textContent = item.author;
    document.getElementById('testiRole').textContent = item.role[lang];

    const dots = document.getElementById('testiDots');
    dots.innerHTML = TESTIMONIALS.map((_, idx) => `
      <button type="button" class="nh-dot${idx === activeTesti ? ' is-active' : ''}" data-dot="${idx}" role="tab" aria-selected="${idx === activeTesti}" aria-label="Slide ${idx + 1}"></button>
    `).join('');

    dots.querySelectorAll('[data-dot]').forEach((d) => {
      d.addEventListener('click', () => {
        activeTesti = Number(d.getAttribute('data-dot'));
        renderTestimonials();
      });
    });
  }

  function renderFaqs() {
    const wrap = document.getElementById('faqAccordion');
    if (!wrap) return;
    wrap.innerHTML = FAQS.map((item, idx) => `
      <div class="nh-faq-item${idx === 0 ? ' is-open' : ''}">
        <button type="button" class="nh-faq-btn" aria-expanded="${idx === 0}">
          <span>${escapeHtml(item.q[lang])}</span>
          <span class="nh-faq-mark" aria-hidden="true">+</span>
        </button>
        <div class="nh-faq-body">
          <div><p>${escapeHtml(item.a[lang])}</p></div>
        </div>
      </div>
    `).join('');

    wrap.querySelectorAll('.nh-faq-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const isOpen = item.classList.contains('is-open');
        wrap.querySelectorAll('.nh-faq-item').forEach((el) => {
          el.classList.remove('is-open');
          el.querySelector('.nh-faq-btn').setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  function prefillInquiry(topic, typeKey) {
    const notes = document.getElementById('fNotes');
    const select = document.getElementById('fInterest');
    if (notes) {
      notes.value = lang === 'id'
        ? `Halo Nava Habitat, saya ingin informasi detail & jadwal survei untuk: ${topic}.`
        : `Hello Nava Habitat, I would like full details & a tour schedule for: ${topic}.`;
    }
    if (select && typeKey) {
      const map = {
        house: 'Rumah Tapak',
        apartment: 'Apartemen Loft',
        land: 'Kavling / Tanah',
        commercial: 'Ruang Komersial'
      };
      if (map[typeKey]) select.value = map[typeKey];
    }
    const contact = document.getElementById('kontak');
    if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function initEvents() {
    // Language Switcher
    document.querySelectorAll('.nh-lang__btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-lang');
        if (nextLang === lang) return;
        lang = nextLang;
        applyStaticI18n();
        renderCatalog();
        renderGallery();
        renderTestimonials();
        renderFaqs();
      });
    });

    // Type Tabs
    document.querySelectorAll('#typeFilterTabs .nh-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        activeType = tab.getAttribute('data-type');
        document.querySelectorAll('#typeFilterTabs .nh-tab').forEach((el) => {
          const isAct = el === tab;
          el.classList.toggle('is-active', isAct);
          el.setAttribute('aria-selected', String(isAct));
        });
        renderCatalog();
      });
    });

    // Location Select
    const locSelect = document.getElementById('locationFilter');
    if (locSelect) {
      locSelect.addEventListener('change', () => {
        activeLocation = locSelect.value;
        renderCatalog();
      });
    }

    // Prefill buttons (floorplans & schemes)
    document.querySelectorAll('[data-prefill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        prefillInquiry(btn.getAttribute('data-prefill'));
      });
    });

    // Testimonial arrows
    document.getElementById('testiPrev').addEventListener('click', () => {
      activeTesti = (activeTesti - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
      renderTestimonials();
    });
    document.getElementById('testiNext').addEventListener('click', () => {
      activeTesti = (activeTesti + 1) % TESTIMONIALS.length;
      renderTestimonials();
    });

    // Lightbox controls
    document.getElementById('lbClose').addEventListener('click', closeLightbox);
    document.getElementById('lbPrev').addEventListener('click', () => openLightbox(activeLbIndex - 1));
    document.getElementById('lbNext').addEventListener('click', () => openLightbox(activeLbIndex + 1));
    document.getElementById('lightbox').addEventListener('click', (e) => {
      if (e.target.id === 'lightbox') closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      const lb = document.getElementById('lightbox');
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(activeLbIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(activeLbIndex + 1);
    });

    // Click-to-load YouTube video facade (<= 1 embed)
    const playBtn = document.getElementById('playVideoBtn');
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        const stage = document.getElementById('videoStage');
        stage.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${CONFIG.youtubeVideoId}?autoplay=1&rel=0" title="Video Tur Kawasan Nava Habitat" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      });
    }

    // Mobile Drawer
    const drawer = document.getElementById('mobileDrawer');
    const burger = document.getElementById('burgerBtn');
    const drawerClose = document.getElementById('drawerClose');

    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    burger.addEventListener('click', () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      burger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    });
    drawerClose.addEventListener('click', closeDrawer);
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) closeDrawer();
    });
    drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeDrawer));

    // Form Validation -> WhatsApp
    const form = document.getElementById('inquiryForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameEl = document.getElementById('fName');
        const phoneEl = document.getElementById('fPhone');
        const interestEl = document.getElementById('fInterest');
        const dateEl = document.getElementById('fDate');
        const notesEl = document.getElementById('fNotes');

        const nameOk = nameEl.value.trim().length >= 2;
        const phoneOk = /^[0-9+\-\s()]{8,}$/.test(phoneEl.value.trim());
        const interestOk = interestEl.value.trim() !== '';

        nameEl.closest('.nh-field').classList.toggle('has-error', !nameOk);
        phoneEl.closest('.nh-field').classList.toggle('has-error', !phoneOk);
        interestEl.closest('.nh-field').classList.toggle('has-error', !interestOk);

        if (!nameOk || !phoneOk || !interestOk) return;

        const msg = lang === 'id'
          ? `Halo Nava Habitat,\nSaya ${nameEl.value.trim()} (${phoneEl.value.trim()}).\nKebutuhan: ${interestEl.value}\n${dateEl.value ? `Rencana Survei: ${dateEl.value}\n` : ''}${notesEl.value.trim() ? `Catatan: ${notesEl.value.trim()}` : ''}`
          : `Hello Nava Habitat,\nI am ${nameEl.value.trim()} (${phoneEl.value.trim()}).\nInterest: ${interestEl.value}\n${dateEl.value ? `Preferred Tour Date: ${dateEl.value}\n` : ''}${notesEl.value.trim() ? `Notes: ${notesEl.value.trim()}` : ''}`;

        document.getElementById('waPreviewText').textContent = msg.trim();
        document.getElementById('waSendLink').href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg.trim())}`;
        document.getElementById('waPreview').classList.add('is-visible');
      });
    }

    // Header Scroll & Back to Top
    const header = document.getElementById('siteHeader');
    const backBtn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 24);
      backBtn.classList.toggle('is-visible', y > 420);
    }, { passive: true });
    backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Scroll Reveal
    if ('IntersectionObserver' in window) {
      document.documentElement.classList.add('js-ready');
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      document.querySelectorAll('.nh-reveal').forEach((el) => io.observe(el));
    }
  }

  applyStaticI18n();
  renderCatalog();
  renderGallery();
  renderTestimonials();
  renderFaqs();
  initEvents();
})();
