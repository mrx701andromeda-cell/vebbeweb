/* ==========================================================================
   KOSTARA LIVING — Interactive Script (Vanilla JS, Zero Dependencies)
   Konfigurasi cepat: ubah whatsappNumber dan youtubeVideoId di CONFIG.
   ========================================================================== */

(function () {
  'use strict';

  const CONFIG = {
    whatsappNumber: '6281234567890', // Ganti nomor WA tanpa + atau spasi
    youtubeVideoId: '',              // Isi ID 11 karakter YouTube resmi Anda jika punya video tur
    defaultLang: 'id'
  };

  const I18N = {
    id: {
      meta_title: 'Kostara Living — Rumah Kos & Co-Living Modern Dekat Kampus & Kantor',
      meta_desc: 'Kostara Living adalah contoh demo website rumah kos & co-living modern dengan kamar studio, deluxe balkon, dapur bersama, ruang kerja, aturan jelas, dan konfirmasi survei via WhatsApp.',
      skip_link: 'Lewati ke konten utama',
      nav_about: 'Hunian',
      nav_rooms: 'Kamar',
      nav_facilities: 'Fasilitas',
      nav_pricing: 'Harga',
      nav_gallery: 'Galeri',
      nav_contact: 'Kontak',
      nav_cta: 'Survei',
      drawer_meta: 'Campur / Putra / Putri (contoh konfigurasi) · Konfirmasi WA',

      hero_kicker: 'Jl. Cempaka Utara No. 12 · Sleman (Lokasi Contoh)',
      hero_title: 'Hunian kos tertata untuk belajar dan bekerja dengan tenang.',
      hero_sub: 'Kostara Living menghadirkan 24 kamar modern (contoh) dengan pencahayaan alami, kamar mandi dalam, ruang kerja bersama, dan tata tertib yang jelas bagi mahasiswa serta pekerja muda.',
      hero_cta_primary: 'Jadwalkan Survei',
      hero_cta_secondary: 'Cek Ketersediaan',
      hero_price_sub: 'Mulai / bulan (contoh)',
      hero_cap: 'Fasad Utama · 3 Lantai · Roster Alami',
      s1_l: 'Total Unit Kamar',
      s1_s: 'Contoh kapasitas bangunan',
      s2_l: 'Status Perlu Konfirmasi',
      s2_s: 'Contoh unit kosong bulan ini',
      hero_spec_title: 'Kelengkapan Dasar Semua Unit',
      hs_1: 'Kamar Mandi Dalam',
      hs_2: 'AC & Water Heater',
      hs_3: 'Wi-Fi Fiber',
      hs_4: 'Meja Kerja',
      hero_spec_link: 'Lihat Tipe →',

      ab_kicker: 'Tentang Hunian',
      ab_title: 'Dikelola langsung dengan standar kebersihan konsisten',
      ab_lead: 'Setiap sudut bangunan dirancang dengan ventilasi silang, jalur koridor terang, dan sistem akses terkontrol agar penghuni merasa aman setiap saat.',
      ab_story_h: 'Profil Pengelola & Konsep',
      ab_p1: 'Kostara Living hadir sebagai rumah kos yang tertib dan manusiawi — dikelola tim pengelola di lokasi yang siap membantu urusan perawatan kamar, penerimaan paket, maupun pertanyaan penghuni baru.',
      ab_p2: 'Desain menggunakan bukaan jendela besar dan roster terakota agar sirkulasi udara tetap segar sepanjang hari tanpa ketergantungan penuh pada pendingin ruangan.',
      sp_type_k: 'Tipe Hunian',
      sp_type_v: 'Kos Putra & Putri Terpisah (Contoh)',
      sp_min_k: 'Masa Sewa Minimum',
      sp_min_v: '1 Bulan (Tersedia Opsi Tahunan)',
      sp_visit_k: 'Jam Survei Lokasi',
      sp_visit_v: '09.00 – 19.00 WIB (Konfirmasi WA)',
      sp_sec_k: 'Sistem Akses',
      sp_sec_v: 'Kunci Kartu & CCTV Koridor 24 Jam',
      pl1_t: 'Lingkungan Tenang',
      pl1_d: 'Jalan perumahan rindang, bebas bising jalur utama kendaraan besar.',
      pl2_t: 'Biaya Transparan',
      pl2_d: 'Rincian tarif, deposit, dan token listrik dijelaskan tertulis di awal.',
      pl3_t: 'Perawatan Cepat',
      pl3_d: 'Pengelola siap menerima laporan lampu, keran, atau AC melalui WhatsApp.',
      pl4_t: 'Dekat Fasilitas Harian',
      pl4_d: 'Akses jalan kaki ke minimarket, laundry, warung makan, dan halte.',

      rm_kicker: 'Tipe Kamar',
      rm_title: 'Pilihan ruang sesuai kebutuhan Anda',
      flt_all: 'Semua',
      flt_studio: 'Studio',
      flt_deluxe: 'Deluxe',
      r1_strip: '16 m² · 1 Penghuni',
      r1_t: 'Studio Standar',
      r1_d: 'Tata ruang ringkas dan terang menghadap taman dalam, ideal untuk mahasiswa atau pekerja tunggal.',
      r2_strip: '22 m² · Balkon Privat',
      r2_t: 'Deluxe Balcony',
      r2_d: 'Kamar lebih lapang dengan pintu geser ke balkon tanaman, lemari tinggi, dan area kerja nyaman.',
      r3_strip: '28 m² · 1–2 Penghuni',
      r3_t: 'Corner Executive',
      r3_d: 'Unit sudut lantai atas dengan dua sisi bukaan jendela, lemari pakaian ganda, dan kulkas mini pribadi.',
      lbl_bath: 'Kamar Mandi',
      val_ensuite: 'Dalam (Shower)',
      val_ensuite_wh: 'Dalam + Water Heater',
      lbl_bed: 'Tempat Tidur',
      per_mo: '/bln',
      btn_detail: 'Detail →',
      btn_close: 'Tutup',

      det_cap1: 'Area Tidur',
      det_cap2: 'Kamar Mandi Dalam',
      det_kicker: 'Lembar Detail Kamar Pilihan',
      det_title: 'Deluxe Balcony (RM-02)',
      dg_area: 'Ukuran',
      dg_price: 'Tarif Contoh',
      dg_dep: 'Deposit Contoh',
      dg_stat: 'Status',
      dg_stat_v: 'Perlu Konfirmasi WA',
      ck1: 'AC split inverter',
      ck2: 'Water heater & kaca shower',
      ck3: 'Meja kerja & kursi',
      ck4: 'Lemari pakaian penuh',
      ck5: 'Listrik token prabayar',
      ck6: 'Balkon tanaman privat',
      det_cta: 'Konfirmasi via WhatsApp',
      det_note: '*Harga & deposit adalah contoh.',

      fc_kicker: 'Fasilitas Bersama',
      fc_title: 'Area komunal bersih, fungsional, dan terawat',
      fc_lead: 'Mendukung aktivitas masak ringan, bekerja jarak jauh, maupun mencuci pakaian tanpa harus meninggalkan area hunian.',
      fc_cap1: 'Ruang Kerja & Teras Bersama · Akses 24 Jam',
      fc_cap2: 'Dapur Bersama & Meja Makan Komunal',
      ft1_t: 'Dapur & Kulkas Bersama',
      ft1_d: 'Kompor induksi, dispenser air minum, wastafel, dan rak penyimpanan berlabel per kamar.',
      ft2_t: 'Laundry & Area Jemur',
      ft2_d: 'Mesin cuci bersama dengan jadwal pemakaian rapi dan ruang jemur beratap terang.',
      ft3_t: 'Parkir Motor & Mobil',
      ft3_d: 'Parkir motor beratap gratis; slot parkir mobil terbatas berdasarkan konfirmasi awal.',
      ft4_t: 'Wi-Fi Fiber Stabil',
      ft4_d: 'Titik akses di tiap lantai untuk mendukung kuliah daring, rapat video, dan kerja.',
      ft5_t: 'Ruang Tamu & Loker Paket',
      ft5_d: 'Area duduk di lantai dasar untuk menerima tamu serta rak aman khusus kurir paket.',
      ft6_t: 'Keamanan & CCTV',
      ft6_d: 'Pintu utama akses kartu penghuni, penerangan otomatis malam, dan pantauan CCTV koridor.',

      pr_kicker: 'Harga & Periode Sewa',
      pr_title: 'Skema sewa jelas tanpa biaya tersembunyi',
      pr_lead: 'Seluruh nominal di bawah adalah contoh demo. Pembayaran dilakukan melalui transfer resmi setelah survei & konfirmasi pengelola.',
      rc1_p: 'BULANAN · MIN. 1 BULAN',
      rc1_t: 'Sewa Bulanan',
      start_mo: ' mulai / bln',
      rc1_b1: '— Fleksibel untuk magang atau masa percobaan kerja',
      rc1_b2: '— Deposit contoh Rp750.000 – Rp1.000.000',
      rc1_b3: '— Termasuk air, Wi-Fi, dan sampah',
      rc1_b4: '— Listrik token mandiri tiap kamar',
      rc2_p: 'HEMAT 1 BULAN · 12 BULAN',
      rc2_t: 'Sewa Tahunan',
      start_yr: ' mulai / thn',
      rc2_b1: '— Setara bayar 11 bulan untuk tinggal 12 bulan',
      rc2_b2: '— Prioritas pemilihan nomor kamar & lantai',
      rc2_b3: '— Harga terkunci selama masa sewa aktif',
      rc2_b4: '— Pembersihan AC berkala terjadwal',
      rc3_p: 'BIAYA TAMBAHAN (CONTOH)',
      rc3_t: 'Add-On Opsional',
      rc3_price: 'Sesuai Pilihan',
      rc3_b1: '— Parkir mobil: Rp200.000 / bln (slot terbatas)',
      rc3_b2: '— Penghuni kedua (Executive): Rp400.000 / bln',
      rc3_b3: '— Ganti sprei mingguan: Rp75.000 / bln',
      rc3_b4: '— Denda keterlambatan sesuai kesepakatan tertulis',
      rc_cta: 'Tanya Rincian',

      av_kicker: 'Ketersediaan Kamar (Bukan Inventori Real-Time)',
      th_code: 'Kode',
      th_type: 'Tipe Kamar',
      th_size: 'Ukuran',
      th_rate: 'Tarif Contoh / Bln',
      th_status: 'Status Contoh',
      th_action: 'Aksi',
      st_avail2: '2 Unit · Perlu Konfirmasi',
      st_avail1: '1 Unit · Perlu Konfirmasi',
      st_wait: 'Daftar Tunggu (Contoh)',
      btn_check: 'Cek WA',
      av_note: '*Tabel di atas adalah contoh tampilan statis. Ketersediaan aktual wajib dikonfirmasi langsung melalui WhatsApp pengelola.',

      loc_kicker: 'Lokasi & Lingkungan',
      loc_title: 'Akses ringkas ke kampus dan area kerja',
      loc_lead: 'Estimasi waktu tempuh contoh menggunakan kendaraan roda dua dalam kondisi lalu lintas normal.',
      dl1: 'Kawasan Kampus Utama (contoh)',
      dl2: 'Area Perkantoran & Coworking',
      dl3: 'Minimarket & Apotek Terdekat',
      dl4: 'Halte Transportasi Umum',
      dl5: 'Rumah Sakit & Pusat Belanja',

      rul_kicker: 'Aturan Penghuni',
      rul_title: 'Tata tertib demi kenyamanan bersama',
      rl1_t: 'Jam Bertamu',
      rl1_d: 'Tamu diterima di ruang tamu lantai dasar pukul 08.00–22.00 WIB; tidak diperkenankan menginap tanpa izin pengelola.',
      rl2_t: 'Jam Tenang & Privasi',
      rl2_d: 'Menjaga volume suara mulai pukul 22.00 WIB agar waktu istirahat penghuni lain tidak terganggu.',
      rl3_t: 'Bebas Asap di Dalam Kamar',
      rl3_d: 'Dilarang merokok di kamar tidur maupun koridor; area merokok tersedia di sudut teras luar.',
      rl4_t: 'Kebersihan Dapur & Sampah',
      rl4_d: 'Cuci peralatan setelah dipakai dan buang sampah terpilah pada tempat yang disediakan.',
      rl5_t: 'Pembayaran & Pemberitahuan Pindah',
      rl5_d: 'Jatuh tempo sewa sesuai tanggal masuk; konfirmasi berhenti sewa minimal 30 hari sebelumnya agar deposit dapat dikembalikan.',

      gal_kicker: 'Galeri Hunian',
      gal_title: 'Arsip foto ruang & fasilitas',
      gflt_room: 'Kamar',
      gflt_shared: 'Area Bersama',
      gflt_ext: 'Fasad',
      g0_t: 'Fasad Utama',
      g1_t: 'Studio Standar',
      g2_t: 'Deluxe Balcony',
      g3_t: 'Kamar Mandi Dalam',
      g4_t: 'Dapur Bersama',
      g5_t: 'Ruang Kerja & Teras',

      vid_k: 'Slot Video Tur (Maks. 1 Embed)',
      vid_t: 'Video Walkthrough Hunian',
      vid_d: 'Tidak memuat video pihak ketiga secara bawaan demi keamanan hak cipta. Masukkan ID video YouTube resmi properti Anda pada `CONFIG.youtubeVideoId` di `assets/js/script.js`.',
      vid_btn: 'Muat Video Tur',
      vid_empty: 'Belum ada ID YouTube resmi yang diatur. Isi `youtubeVideoId` di assets/js/script.js lalu muat ulang halaman.',

      rev_kicker: 'Testimoni Penghuni',
      rev_title: 'Catatan dari penghuni demo',
      t1_q: '“Kamarnya terang dan tidak pengap meski tanpa menyalakan AC seharian. Meja kerjanya pas untuk kuliah daring dan tugas akhir.”',
      t1_m: 'Mahasiswa · Studio Standar (Contoh Ulasan)',
      t2_q: '“Dapur bersamanya rapi karena tiap penghuni disiplin mencuci alat makan. Pengelola juga tanggap saat ada lampu koridor redup.”',
      t2_m: 'Desainer Grafis · Deluxe Balcony (Contoh Ulasan)',
      t3_q: '“Ruang kerja di lantai atas membantu banget kalau lagi WFH. Koneksinya stabil untuk rapat video dan suasananya tenang.”',
      t3_m: 'Analis Data · Corner Executive (Contoh Ulasan)',
      rev_note: '*Nama dan kutipan di atas adalah contoh demo.',

      faq_kicker: 'Pertanyaan Umum',
      faq_title: 'Hal yang sering ditanyakan',
      fq1_q: 'Apakah harga sewa sudah termasuk listrik?',
      fq1_a: 'Belum termasuk listrik. Setiap kamar memiliki meteran token prabayar terpisah sehingga pemakaian lebih adil dan transparan. Air bersih, Wi-Fi, dan iuran sampah sudah termasuk.',
      fq2_q: 'Bagaimana alur survei dan booking kamar?',
      fq2_a: 'Kirim formulir survei di bagian Kontak. Pesan akan diteruskan ke WhatsApp pengelola untuk mengecek ketersediaan unit dan menyepakati jadwal survei langsung atau video call.',
      fq3_q: 'Apakah ada jam malam untuk penghuni?',
      fq3_a: 'Tidak ada jam malam ketat bagi penghuni karena akses pintu utama menggunakan kartu pribadi 24 jam. Namun tamu wajib pulang maksimal pukul 22.00 WIB.',
      fq4_q: 'Kapan uang deposit dikembalikan?',
      fq4_a: 'Sebagai kebijakan contoh, deposit dikembalikan penuh maksimal 3 hari kerja setelah serah terima kunci apabila tidak ada kerusakan fasilitas kamar dan pemberitahuan pindah dilakukan H-30.',
      fq5_q: 'Apakah boleh membawa hewan peliharaan?',
      fq5_a: 'Untuk menjaga kenyamanan dan kebersihan seluruh penghuni, hewan peliharaan belum diperbolehkan di dalam kamar maupun area bersama.',

      cn_kicker: 'Kontak & Jadwal Survei',
      cn_title: 'Konfirmasi kamar langsung dengan pengelola',
      cn_lead: 'Seluruh nomor WhatsApp, email, dan alamat pada bagian ini adalah contoh demo sebelum diganti data resmi.',
      cn_wa_k: 'WhatsApp (Contoh)',
      cn_em_k: 'Email (Contoh)',
      cn_ad_k: 'Alamat (Contoh)',
      cn_ad_v: 'Jl. Cempaka Utara No. 12, Sleman',
      cn_so_k: 'Media Sosial',
      cn_map_link: 'Buka Rute Google Maps →',

      fm_t: 'Formulir Tanya Kamar / Survei',
      fm_s: 'Divalidasi langsung di browser dan diteruskan ke WhatsApp pengelola.',
      lb_name: 'Nama Lengkap *',
      lb_phone: 'Nomor WhatsApp *',
      lb_room: 'Tipe Kamar Diminati *',
      lb_movein: 'Rencana Mulai Masuk *',
      lb_dur: 'Rencana Periode Sewa',
      lb_survey: 'Metode Survei',
      lb_notes: 'Pertanyaan / Kebutuhan Parkir (Opsional)',
      ph_name: 'Contoh: Citra Lestari',
      ph_notes: 'Contoh: Butuh slot parkir motor/mobil atau rencana survei Sabtu pagi...',
      fm_priv: 'Data tidak disimpan di server demo.',
      fm_btn: 'Kirim ke WhatsApp',
      fm_open: 'Buka Pesan WhatsApp Sekarang →',

      ft_desc: 'Contoh demo website rumah kos & co-living modern. Ringan, responsif, dan terstruktur jelas untuk memudahkan calon penghuni melakukan survei.',
      ft_nav: 'NAVIGASI',
      ft_info: 'BAGIAN PENTING',
      ft_l1: 'Detail Kamar',
      ft_l2: 'Ketersediaan Unit',
      ft_l3: 'Aturan Penghuni',
      ft_l4: 'Ulasan & FAQ',
      ft_copy: 'Seluruh data adalah contoh demo.',
      ft_top: 'Ke atas ↑',

      err_name: 'Mohon isi nama lengkap minimal 2 karakter.',
      err_phone: 'Masukkan nomor WhatsApp yang valid (9–15 digit).',
      err_movein: 'Pilih perkiraan tanggal mulai masuk.',
      fm_ok: 'Pesan survei & konfirmasi kamar siap dikirim ke WhatsApp pengelola.',
      wa_msgs: {
        deluxe: 'Halo Kostara Living, saya ingin konfirmasi ketersediaan kamar Deluxe Balcony.',
        float: 'Halo Kostara Living, saya ingin tanya ketersediaan kamar kos.'
      }
    },

    en: {
      meta_title: 'Kostara Living — Modern Boarding House & Co-Living Residence',
      meta_desc: 'Kostara Living is a demo modern boarding house & co-living landing page featuring studio rooms, deluxe balcony units, shared kitchen, coworking lounge, and WhatsApp tour requests.',
      skip_link: 'Skip to main content',
      nav_about: 'Residence',
      nav_rooms: 'Rooms',
      nav_facilities: 'Facilities',
      nav_pricing: 'Pricing',
      nav_gallery: 'Gallery',
      nav_contact: 'Contact',
      nav_cta: 'Book Tour',
      drawer_meta: 'Co-ed / Male / Female (sample setup) · WA Confirm',

      hero_kicker: 'Jl. Cempaka Utara No. 12 · Sleman (Sample Location)',
      hero_title: 'Orderly modern living built for calm study and focus.',
      hero_sub: 'Kostara Living offers 24 modern rooms (sample) with natural daylight, private ensuite bathrooms, a shared coworking lounge, and clear house rules for students and young professionals.',
      hero_cta_primary: 'Schedule a Tour',
      hero_cta_secondary: 'Check Availability',
      hero_price_sub: 'Starting / month (sample)',
      hero_cap: 'Main Facade · 3 Floors · Breeze-Block Screen',
      s1_l: 'Total Rooms',
      s1_s: 'Sample building capacity',
      s2_l: 'Requires Confirmation',
      s2_s: 'Sample open units this month',
      hero_spec_title: 'Standard Inclusions Across Units',
      hs_1: 'Ensuite Bath',
      hs_2: 'AC & Water Heater',
      hs_3: 'Fiber Wi-Fi',
      hs_4: 'Study Desk',
      hero_spec_link: 'View Rooms →',

      ab_kicker: 'About the Residence',
      ab_title: 'Managed on-site with consistent cleanliness standards',
      ab_lead: 'Every corner is planned with cross-ventilation, bright corridors, and controlled entry access so residents feel safe day and night.',
      ab_story_h: 'Management & Concept',
      ab_p1: 'Kostara Living runs as a calm, well-maintained residence with an on-site manager ready to assist with maintenance, parcel deliveries, and new resident onboarding.',
      ab_p2: 'Generous windows and terracotta breeze-blocks encourage natural airflow throughout the day without relying solely on air conditioning.',
      sp_type_k: 'Residence Type',
      sp_type_v: 'Separate Men & Women Wings (Sample)',
      sp_min_k: 'Minimum Lease',
      sp_min_v: '1 Month (Annual Rate Available)',
      sp_visit_k: 'Viewing Hours',
      sp_visit_v: '09:00 – 19:00 WIB (WA Confirmation)',
      sp_sec_k: 'Access Control',
      sp_sec_v: 'Keycard Entry & 24h Corridor CCTV',
      pl1_t: 'Quiet Street',
      pl1_d: 'Tree-lined residential lane free from heavy traffic noise.',
      pl2_t: 'Transparent Costs',
      pl2_d: 'Monthly rent, deposits, and prepaid electricity stated clearly upfront.',
      pl3_t: 'Fast Maintenance',
      pl3_d: 'Report lamp, plumbing, or AC issues directly over WhatsApp.',
      pl4_t: 'Walkable Essentials',
      pl4_d: 'Quick walk to minimarkets, laundry shops, eateries, and transit stops.',

      rm_kicker: 'Room Types',
      rm_title: 'Modular spaces tailored to your routine',
      flt_all: 'All',
      flt_studio: 'Studio',
      flt_deluxe: 'Deluxe',
      r1_strip: '16 m² · 1 Resident',
      r1_t: 'Studio Standard',
      r1_d: 'Bright compact layout overlooking the inner garden, suited for students or solo professionals.',
      r2_strip: '22 m² · Private Balcony',
      r2_t: 'Deluxe Balcony',
      r2_d: 'Generous layout with sliding glass doors to a planted balcony, tall wardrobe, and study desk.',
      r3_strip: '28 m² · 1–2 Residents',
      r3_t: 'Corner Executive',
      r3_d: 'Top-floor corner room with dual-aspect daylight, double wardrobe, and personal mini fridge.',
      lbl_bath: 'Bathroom',
      val_ensuite: 'Ensuite (Shower)',
      val_ensuite_wh: 'Ensuite + Water Heater',
      lbl_bed: 'Bed Setup',
      per_mo: '/mo',
      btn_detail: 'Details →',
      btn_close: 'Close',

      det_cap1: 'Sleeping Area',
      det_cap2: 'Ensuite Bathroom',
      det_kicker: 'Featured Room Specification Sheet',
      det_title: 'Deluxe Balcony (RM-02)',
      dg_area: 'Size',
      dg_price: 'Sample Rate',
      dg_dep: 'Sample Deposit',
      dg_stat: 'Status',
      dg_stat_v: 'Confirm via WA',
      ck1: 'Inverter split AC',
      ck2: 'Water heater & glass shower',
      ck3: 'Work desk & chair',
      ck4: 'Full-height wardrobe',
      ck5: 'Prepaid electricity meter',
      ck6: 'Private planted balcony',
      det_cta: 'Confirm via WhatsApp',
      det_note: '*Rates & deposits are illustrative samples.',

      fc_kicker: 'Shared Facilities',
      fc_title: 'Clean, practical communal areas',
      fc_lead: 'Designed for light home cooking, remote work, and laundry without leaving the building.',
      fc_cap1: 'Coworking Lounge & Terrace · 24h Access',
      fc_cap2: 'Shared Kitchen & Communal Dining Table',
      ft1_t: 'Shared Kitchen & Fridge',
      ft1_d: 'Induction stove, drinking water dispenser, sink, and labeled storage per room.',
      ft2_t: 'Laundry & Drying Deck',
      ft2_d: 'Shared washing machine with tidy scheduling and covered sunlit drying racks.',
      ft3_t: 'Scooter & Car Parking',
      ft3_d: 'Free covered scooter parking; limited car slots upon prior confirmation.',
      ft4_t: 'Reliable Fiber Wi-Fi',
      ft4_d: 'Access points on every floor for online classes, video calls, and daily work.',
      ft5_t: 'Guest Lounge & Parcel Rack',
      ft5_d: 'Ground-floor seating for visitors plus a secure drop-off shelf for deliveries.',
      ft6_t: 'Security & CCTV',
      ft6_d: 'Resident keycard entry, dusk-to-dawn lighting, and monitored hallway CCTV.',

      pr_kicker: 'Pricing & Lease Terms',
      pr_title: 'Clear rent tiers with no hidden fees',
      pr_lead: 'All rates below are demo samples. Payments happen only via official transfer after viewing and manager confirmation.',
      rc1_p: 'MONTHLY · MIN. 1 MONTH',
      rc1_t: 'Monthly Lease',
      start_mo: ' from / mo',
      rc1_b1: '— Flexible for internships or work probation periods',
      rc1_b2: '— Sample deposit Rp750,000 – Rp1,000,000',
      rc1_b3: '— Includes water, Wi-Fi, and waste collection',
      rc1_b4: '— Independent prepaid electricity per room',
      rc2_p: 'SAVE 1 MONTH · 12 MONTHS',
      rc2_t: 'Annual Lease',
      start_yr: ' from / yr',
      rc2_b1: '— Pay 11 months for a full 12-month stay',
      rc2_b2: '— Priority choice of floor and room number',
      rc2_b3: '— Locked monthly rate throughout the active lease',
      rc2_b4: '— Scheduled routine AC cleaning included',
      rc3_p: 'OPTIONAL ADD-ONS (SAMPLE)',
      rc3_t: 'Extra Services',
      rc3_price: 'By Selection',
      rc3_b1: '— Car parking: Rp200,000 / mo (limited slots)',
      rc3_b2: '— Second resident (Executive): Rp400,000 / mo',
      rc3_b3: '— Weekly linen change: Rp75,000 / mo',
      rc3_b4: '— Late fee terms stated clearly in agreement',
      rc_cta: 'Ask Details',

      av_kicker: 'Room Availability (Non Real-Time Snapshot)',
      th_code: 'Code',
      th_type: 'Room Type',
      th_size: 'Size',
      th_rate: 'Sample Rate / Mo',
      th_status: 'Sample Status',
      th_action: 'Action',
      st_avail2: '2 Units · Confirm WA',
      st_avail1: '1 Unit · Confirm WA',
      st_wait: 'Waitlist (Sample)',
      btn_check: 'Check WA',
      av_note: '*Static demo table. Actual room availability must be confirmed directly with the manager via WhatsApp.',

      loc_kicker: 'Location & Neighborhood',
      loc_title: 'Quick commute to campuses and offices',
      loc_lead: 'Estimated sample travel times by scooter under normal traffic.',
      dl1: 'Main University District (sample)',
      dl2: 'Office & Coworking Hub',
      dl3: 'Nearest Minimarket & Pharmacy',
      dl4: 'Public Transit Stop',
      dl5: 'Hospital & Shopping Center',

      rul_kicker: 'House Rules',
      rul_title: 'Simple guidelines for shared comfort',
      rl1_t: 'Visiting Hours',
      rl1_d: 'Visitors welcomed in the ground-floor lounge 08:00–22:00 WIB; no overnight guests without approval.',
      rl2_t: 'Quiet Hours & Privacy',
      rl2_d: 'Keep noise low after 22:00 WIB to respect fellow residents resting.',
      rl3_t: 'Smoke-Free Interiors',
      rl3_d: 'No smoking inside rooms or corridors; designated outdoor corner provided.',
      rl4_t: 'Kitchen & Waste Care',
      rl4_d: 'Wash utensils right after use and sort waste into the labeled bins.',
      rl5_t: 'Payment & Move-Out Notice',
      rl5_d: 'Rent due on monthly move-in date; give 30 days notice prior to move-out for full deposit refund.',

      gal_kicker: 'Residence Gallery',
      gal_title: 'Photo contact sheet of spaces',
      gflt_room: 'Rooms',
      gflt_shared: 'Shared Areas',
      gflt_ext: 'Facade',
      g0_t: 'Main Facade',
      g1_t: 'Studio Standard',
      g2_t: 'Deluxe Balcony',
      g3_t: 'Ensuite Bathroom',
      g4_t: 'Shared Kitchen',
      g5_t: 'Coworking & Terrace',

      vid_k: 'Tour Video Slot (Max. 1 Embed)',
      vid_t: 'Residence Walkthrough Video',
      vid_d: 'No third-party video is loaded by default to protect copyright compliance. Add your official YouTube video ID inside `CONFIG.youtubeVideoId` in `assets/js/script.js`.',
      vid_btn: 'Load Tour Video',
      vid_empty: 'No official YouTube ID configured yet. Add `youtubeVideoId` in assets/js/script.js and refresh.',

      rev_kicker: 'Resident Reviews',
      rev_title: 'Notes from demo residents',
      t1_q: '“Bright rooms that stay fresh even without running AC all day. The desk setup fits online classes and thesis work nicely.”',
      t1_m: 'University Student · Studio Standard (Sample Review)',
      t2_q: '“The shared kitchen stays spotless because everyone cleans up promptly. Management fixes hallway lights right away.”',
      t2_m: 'Graphic Designer · Deluxe Balcony (Sample Review)',
      t3_q: '“The upstairs coworking table helps a ton on WFH days. Stable Wi-Fi for video calls and a calm atmosphere.”',
      t3_m: 'Data Analyst · Corner Executive (Sample Review)',
      rev_note: '*Names and quotes above are illustrative demo samples.',

      faq_kicker: 'FAQ',
      faq_title: 'Common questions before moving in',
      fq1_q: 'Is electricity included in the monthly rent?',
      fq1_a: 'Electricity is billed separately via each room’s prepaid token meter for fairness. Water, fiber Wi-Fi, and waste collection are included.',
      fq2_q: 'How do tours and room reservations work?',
      fq2_a: 'Submit the form below and your request opens in WhatsApp so the manager can confirm live availability and set an in-person or video tour.',
      fq3_q: 'Is there a curfew for residents?',
      fq3_a: 'No curfew for residents thanks to 24-hour keycard entry. Guests are asked to leave by 22:00 WIB.',
      fq4_q: 'When is the security deposit refunded?',
      fq4_a: 'Under sample policy, deposits are refunded within 3 business days after key handover if rooms are intact and 30 days notice was given.',
      fq5_q: 'Are pets permitted?',
      fq5_a: 'To maintain cleanliness and comfort for all residents, pets are not permitted in rooms or shared spaces.',

      cn_kicker: 'Contact & Tour Booking',
      cn_title: 'Confirm room availability with our manager',
      cn_lead: 'All WhatsApp numbers, emails, and addresses shown here are demo examples prior to official launch.',
      cn_wa_k: 'WhatsApp (Sample)',
      cn_em_k: 'Email (Sample)',
      cn_ad_k: 'Address (Sample)',
      cn_ad_v: 'Jl. Cempaka Utara No. 12, Sleman',
      cn_so_k: 'Social Media',
      cn_map_link: 'Open Google Maps Directions →',

      fm_t: 'Room Inquiry / Tour Form',
      fm_s: 'Validated in your browser and forwarded directly to manager WhatsApp.',
      lb_name: 'Full Name *',
      lb_phone: 'WhatsApp Number *',
      lb_room: 'Preferred Room Type *',
      lb_movein: 'Planned Move-In Date *',
      lb_dur: 'Planned Lease Period',
      lb_survey: 'Tour Preference',
      lb_notes: 'Questions / Parking Needs (Optional)',
      ph_name: 'Example: Citra Lestari',
      ph_notes: 'Example: Need scooter/car parking or Saturday morning tour...',
      fm_priv: 'No data is stored on any demo server.',
      fm_btn: 'Send to WhatsApp',
      fm_open: 'Open WhatsApp Message Now →',

      ft_desc: 'Demo modern boarding house & co-living website. Lightweight, responsive, and clearly structured for easy tour booking.',
      ft_nav: 'NAVIGATION',
      ft_info: 'QUICK LINKS',
      ft_l1: 'Room Details',
      ft_l2: 'Unit Availability',
      ft_l3: 'House Rules',
      ft_l4: 'Reviews & FAQ',
      ft_copy: 'All data is for demo illustration only.',
      ft_top: 'Back to top ↑',

      err_name: 'Please enter your full name (at least 2 characters).',
      err_phone: 'Enter a valid WhatsApp number (9–15 digits).',
      err_movein: 'Please select a target move-in date.',
      fm_ok: 'Your tour & availability message is ready to send via WhatsApp.',
      wa_msgs: {
        deluxe: 'Hello Kostara Living, I would like to confirm availability for Deluxe Balcony.',
        float: 'Hello Kostara Living, I have a question about room availability.'
      }
    }
  };

  const ROOMS_DATA = {
    studio: {
      code: 'RM-01',
      img: './assets/images/02-kamar-studio.webp',
      id: {
        kicker: '16 m² · 1 Penghuni',
        title: 'Studio Standar',
        desc: 'Kamar terang berorientasi taman dalam dengan ranjang kayu oak, rak dinding ramping, dan meja kerja menghadap cahaya jendela.',
        specs: [['Ukuran', '16 m²'], ['Tarif Contoh', 'Rp1.650.000 / bln'], ['Deposit Contoh', 'Rp750.000'], ['Kamar Mandi', 'Dalam (Shower)']],
        amenities: ['AC split', 'Meja belajar & kursi', 'Lemari pakaian built-in', 'Wi-Fi fiber', 'Listrik token terpisah', 'Sprei dasar saat masuk'],
        policy: 'Minimal sewa 1 bulan · Tamu s/d 22.00 WIB · Dilarang merokok di dalam kamar · Seluruh tarif adalah contoh.',
        wa: 'Halo Kostara Living, saya ingin tanya ketersediaan kamar Studio Standar (RM-01).'
      },
      en: {
        kicker: '16 m² · 1 Resident',
        title: 'Studio Standard',
        desc: 'Bright garden-facing room featuring an oak platform bed, slim wall shelving, and a daylight study desk.',
        specs: [['Size', '16 m²'], ['Sample Rate', 'Rp1,650,000 / mo'], ['Sample Deposit', 'Rp750,000'], ['Bathroom', 'Ensuite (Shower)']],
        amenities: ['Split AC', 'Study desk & chair', 'Built-in wardrobe', 'Fiber Wi-Fi', 'Separate prepaid meter', 'Starter bedding set'],
        policy: 'Min. 1 month lease · Visitors until 22:00 WIB · Smoke-free indoors · All rates are illustrative samples.',
        wa: 'Hello Kostara Living, I would like to check availability for Studio Standard (RM-01).'
      }
    },
    deluxe: {
      code: 'RM-02',
      img: './assets/images/03-kamar-deluxe.webp',
      id: {
        kicker: '22 m² · Balkon Privat',
        title: 'Deluxe Balcony',
        desc: 'Unit lebih luas dengan tempat tidur Queen, sandaran kepala marun tua, lemari pakaian tinggi, dan pintu kaca geser menuju balkon tanaman.',
        specs: [['Ukuran', '22 m²'], ['Tarif Contoh', 'Rp2.250.000 / bln'], ['Deposit Contoh', 'Rp1.000.000'], ['Kamar Mandi', 'Dalam + Water Heater']],
        amenities: ['AC inverter', 'Water heater & partisi kaca', 'Balkon tanaman privat', 'Meja kerja lebar', 'Lemari tinggi', 'Listrik token mandiri'],
        policy: 'Minimal sewa 1 bulan · Tersedia diskon tahunan contoh · Status kamar wajib dikonfirmasi pengelola.',
        wa: 'Halo Kostara Living, saya ingin konfirmasi ketersediaan kamar Deluxe Balcony (RM-02).'
      },
      en: {
        kicker: '22 m² · Private Balcony',
        title: 'Deluxe Balcony',
        desc: 'Larger unit featuring a queen bed, oxblood headboard panel, full-height wardrobe, and sliding glass doors to a planted balcony.',
        specs: [['Size', '22 m²'], ['Sample Rate', 'Rp2,250,000 / mo'], ['Sample Deposit', 'Rp1,000,000'], ['Bathroom', 'Ensuite + Water Heater']],
        amenities: ['Inverter AC', 'Water heater & glass shower', 'Private planted balcony', 'Wide work desk', 'Tall wardrobe', 'Prepaid power meter'],
        policy: 'Min. 1 month lease · Sample annual discount available · Confirm room status via manager.',
        wa: 'Hello Kostara Living, I would like to confirm availability for Deluxe Balcony (RM-02).'
      }
    },
    corner: {
      code: 'RM-03',
      img: './assets/images/01-fasad-kos.webp',
      id: {
        kicker: '28 m² · 1–2 Penghuni',
        title: 'Corner Executive',
        desc: 'Kamar sudut lantai atas dengan pencahayaan dua sisi, sirkulasi udara optimal, ruang simpan ganda, dan fasilitas kulkas mini pribadi.',
        specs: [['Ukuran', '28 m²'], ['Tarif Contoh', 'Rp2.850.000 / bln'], ['Deposit Contoh', 'Rp1.250.000'], ['Kamar Mandi', 'Dalam + Water Heater']],
        amenities: ['Kulkas mini pribadi', 'Lemari pakaian ganda', 'AC inverter & water heater', 'Meja kerja luas', 'Dua sisi jendela', 'Balkon sudut'],
        policy: 'Tambahan penghuni kedua Rp400.000/bln (contoh) · Daftar tunggu dikonfirmasi langsung via WhatsApp.',
        wa: 'Halo Kostara Living, saya ingin tanya status daftar tunggu Corner Executive (RM-03).'
      },
      en: {
        kicker: '28 m² · 1–2 Residents',
        title: 'Corner Executive',
        desc: 'Top-floor corner room with dual-aspect daylight, cross-ventilation, double wardrobe, and personal mini fridge.',
        specs: [['Size', '28 m²'], ['Sample Rate', 'Rp2,850,000 / mo'], ['Sample Deposit', 'Rp1,250,000'], ['Bathroom', 'Ensuite + Water Heater']],
        amenities: ['Personal mini fridge', 'Double wardrobe', 'Inverter AC & water heater', 'Generous work desk', 'Dual-aspect windows', 'Corner balcony'],
        policy: 'Optional 2nd resident Rp400,000/mo (sample) · Confirm waitlist directly via WhatsApp.',
        wa: 'Hello Kostara Living, I would like to check the waitlist for Corner Executive (RM-03).'
      }
    }
  };

  const GALLERY_ITEMS = [
    { src: './assets/images/01-fasad-kos.webp', id: { t: '01A · Fasad Utama', d: 'Tampak depan bangunan 3 lantai dengan panel roster terakota.' }, en: { t: '01A · Main Facade', d: 'Three-story exterior with terracotta breeze-block screening.' } },
    { src: './assets/images/02-kamar-studio.webp', id: { t: '02A · Studio Standar', d: 'Tata ruang ringkas 16 m² lengkap meja belajar dan cahaya alami.' }, en: { t: '02A · Studio Standard', d: 'Compact 16 m² room with built-in desk and daylight window.' } },
    { src: './assets/images/03-kamar-deluxe.webp', id: { t: '03A · Deluxe Balcony', d: 'Kamar 22 m² dengan pintu geser ke balkon tanaman.' }, en: { t: '03A · Deluxe Balcony', d: '22 m² suite opening directly onto a planted balcony.' } },
    { src: './assets/images/04-kamar-mandi.webp', id: { t: '04A · Kamar Mandi Dalam', d: 'Partisi kaca shower, keran kuningan lembut, dan ubin krem.' }, en: { t: '04A · Ensuite Bathroom', d: 'Glass shower enclosure, matte brass fixtures, and warm tile.' } },
    { src: './assets/images/05-dapur-bersama.webp', id: { t: '05A · Dapur Bersama', d: 'Kabinet marun gelap, kompor induksi, dan meja makan panjang.' }, en: { t: '05A · Shared Kitchen', d: 'Oxblood cabinetry, induction stove, and communal oak table.' } },
    { src: './assets/images/06-ruang-kerja-lounge.webp', id: { t: '06A · Ruang Kerja & Teras', d: 'Area kerja bersama lantai atas dengan tanaman indoor dan akses teras.' }, en: { t: '06A · Coworking & Terrace', d: 'Upper-level study lounge with indoor plants and terrace deck.' } }
  ];

  let currentLang = CONFIG.defaultLang;
  let currentReview = 0;
  let currentLightbox = 0;

  try {
    const saved = window.localStorage.getItem('kostara_lang');
    if (saved === 'id' || saved === 'en') currentLang = saved;
  } catch (e) { /* safe fallback */ }

  function waUrl(text) {
    return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text);
  }

  function setScrollLocked(locked) {
    document.documentElement.classList.toggle('scroll-locked', locked);
    document.body.classList.toggle('scroll-locked', locked);
    document.documentElement.style.overflow = locked ? 'hidden' : '';
    document.body.style.overflow = locked ? 'hidden' : '';
  }

  /* Language */
  function applyLang(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.title = dict.meta_title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.meta_desc);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) el.textContent = dict[k];
    });

    const fName = document.getElementById('fName');
    const fNotes = document.getElementById('fNotes');
    if (fName) fName.placeholder = dict.ph_name;
    if (fNotes) fNotes.placeholder = dict.ph_notes;

    document.querySelectorAll('.wa-dynamic').forEach(function (a) {
      const key = a.getAttribute('data-wa-key');
      if (dict.wa_msgs[key]) a.href = waUrl(dict.wa_msgs[key]);
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    try { window.localStorage.setItem('kostara_lang', lang); } catch (e) { /* ignore */ }
  }

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () { applyLang(btn.getAttribute('data-lang')); });
  });

  /* Active nav & back-to-top */
  const topBtn = document.getElementById('backToTopBtn');
  const navLinks = Array.prototype.slice.call(document.querySelectorAll('.primary-nav .nav-link'));
  const sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);

  function handleScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (topBtn) topBtn.classList.toggle('is-visible', y > 480);
    let active = '';
    sections.forEach(function (sec) {
      const r = sec.getBoundingClientRect();
      if (r.top <= 140 && r.bottom >= 100) active = '#' + sec.id;
    });
    navLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === active); });
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
  if (topBtn) topBtn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* Mobile Drawer with scroll containment */
  const drawer = document.getElementById('mobileDrawer');
  const menuOpen = document.getElementById('menuOpenBtn');
  const menuClose = document.getElementById('menuCloseBtn');
  const backdrop = document.getElementById('drawerBackdrop');

  function setDrawerOpen(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    if (menuOpen) menuOpen.setAttribute('aria-expanded', String(open));
    setScrollLocked(open);
    if (open) {
      const panel = drawer.querySelector('.mobile-drawer__panel');
      if (panel) panel.scrollTop = 0;
    }
  }
  if (menuOpen) menuOpen.addEventListener('click', function () { setDrawerOpen(true); });
  if (menuClose) menuClose.addEventListener('click', function () { setDrawerOpen(false); });
  if (backdrop) backdrop.addEventListener('click', function () { setDrawerOpen(false); });
  document.querySelectorAll('.mobile-drawer a').forEach(function (a) {
    a.addEventListener('click', function () { setDrawerOpen(false); });
  });

  /* Room Filter & Pre-fill */
  document.querySelectorAll('[data-room-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const f = btn.getAttribute('data-room-filter');
      document.querySelectorAll('[data-room-filter]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      document.querySelectorAll('.room-card').forEach(function (c) {
        c.classList.toggle('is-hidden', f !== 'all' && c.getAttribute('data-room-cat') !== f);
      });
    });
  });

  document.querySelectorAll('.book-room-link').forEach(function (a) {
    a.addEventListener('click', function () {
      const sel = document.getElementById('fRoom');
      const val = a.getAttribute('data-room-name');
      if (sel && val) sel.value = val;
    });
  });

  /* Room Detail Modal */
  const roomModal = document.getElementById('roomModal');
  function openRoomModal(id) {
    const data = ROOMS_DATA[id];
    if (!data || !roomModal) return;
    const t = data[currentLang];
    document.getElementById('roomModalImg').src = data.img;
    document.getElementById('roomModalImg').alt = t.title;
    document.getElementById('roomModalCode').textContent = data.code;
    document.getElementById('roomModalKicker').textContent = t.kicker;
    document.getElementById('roomModalTitle').textContent = t.title;
    document.getElementById('roomModalDesc').textContent = t.desc;
    document.getElementById('roomModalPolicy').textContent = t.policy;
    document.getElementById('roomModalWa').href = waUrl(t.wa);

    const specs = document.getElementById('roomModalSpecs');
    specs.innerHTML = '';
    t.specs.forEach(function (p) {
      const d = document.createElement('div');
      d.className = 'detail-grid-cell';
      d.innerHTML = '<span>' + p[0] + '</span><strong class="tabular">' + p[1] + '</strong>';
      specs.appendChild(d);
    });

    const am = document.getElementById('roomModalAmenities');
    am.innerHTML = '';
    t.amenities.forEach(function (item) {
      const li = document.createElement('li');
      li.textContent = item;
      am.appendChild(li);
    });

    roomModal.classList.add('is-open');
    roomModal.setAttribute('aria-hidden', 'false');
    setScrollLocked(true);
  }
  document.querySelectorAll('.open-room-modal').forEach(function (btn) {
    btn.addEventListener('click', function () { openRoomModal(btn.getAttribute('data-room-id')); });
  });

  /* Gallery Filter & Lightbox */
  document.querySelectorAll('[data-gal-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const f = btn.getAttribute('data-gal-filter');
      document.querySelectorAll('[data-gal-filter]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      document.querySelectorAll('.gallery-tile').forEach(function (tile) {
        tile.classList.toggle('is-hidden', f !== 'all' && tile.getAttribute('data-gal-cat') !== f);
      });
    });
  });

  const lbModal = document.getElementById('lightboxModal');
  function renderLightbox(idx) {
    currentLightbox = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[currentLightbox];
    const t = item[currentLang];
    document.getElementById('lightboxImg').src = item.src;
    document.getElementById('lightboxImg').alt = t.t;
    document.getElementById('lightboxTitle').textContent = t.t;
    document.getElementById('lightboxDesc').textContent = t.d;
    document.getElementById('lightboxCounter').textContent = (currentLightbox + 1) + ' / ' + GALLERY_ITEMS.length;
  }

  document.querySelectorAll('.gallery-tile').forEach(function (tile) {
    tile.addEventListener('click', function () {
      renderLightbox(parseInt(tile.getAttribute('data-gal-index'), 10) || 0);
      lbModal.classList.add('is-open');
      lbModal.setAttribute('aria-hidden', 'false');
      setScrollLocked(true);
    });
  });
  document.getElementById('lightboxPrev').addEventListener('click', function () { renderLightbox(currentLightbox - 1); });
  document.getElementById('lightboxNext').addEventListener('click', function () { renderLightbox(currentLightbox + 1); });

  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal.is-open, .mobile-drawer.is-open')) setScrollLocked(false);
  }
  document.querySelectorAll('[data-close-modal]').forEach(function (el) {
    el.addEventListener('click', function () { closeModal(el.getAttribute('data-close-modal')); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal('roomModal');
      closeModal('lightboxModal');
      setDrawerOpen(false);
    } else if (lbModal && lbModal.classList.contains('is-open')) {
      if (e.key === 'ArrowRight') renderLightbox(currentLightbox + 1);
      if (e.key === 'ArrowLeft') renderLightbox(currentLightbox - 1);
    }
  });

  /* Single Legal Video Slot (no third-party embed unless owner configures youtubeVideoId) */
  const loadVideoBtn = document.getElementById('loadVideoBtn');
  const videoFrameWrap = document.getElementById('videoFrameWrap');
  const videoNotice = document.getElementById('videoNotice');
  if (loadVideoBtn && videoFrameWrap) {
    loadVideoBtn.addEventListener('click', function () {
      const id = (CONFIG.youtubeVideoId || '').trim();
      if (!id) {
        if (videoNotice) videoNotice.classList.add('is-visible');
        return;
      }
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
      iframe.title = 'Video Tur Kostara Living';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.loading = 'lazy';
      videoFrameWrap.innerHTML = '';
      videoFrameWrap.appendChild(iframe);
      if (videoNotice) videoNotice.classList.remove('is-visible');
    });
  }

  /* Testimonial Slider */
  const rTrack = document.getElementById('reviewTrack');
  const rDots = document.getElementById('sliderDots');
  const rSlides = rTrack ? Array.prototype.slice.call(rTrack.children) : [];

  function buildDots() {
    if (!rDots) return;
    rDots.innerHTML = '';
    rSlides.forEach(function (_, i) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'slider-dot' + (i === currentReview ? ' is-active' : '');
      b.setAttribute('aria-label', 'Slide ' + (i + 1));
      b.addEventListener('click', function () { goSlide(i); });
      rDots.appendChild(b);
    });
  }
  function goSlide(idx) {
    if (!rTrack || !rSlides.length) return;
    currentReview = (idx + rSlides.length) % rSlides.length;
    rTrack.style.transform = 'translateX(-' + (currentReview * 100) + '%)';
    Array.prototype.slice.call(rDots.children).forEach(function (d, i) { d.classList.toggle('is-active', i === currentReview); });
  }
  buildDots();
  document.getElementById('prevReviewBtn').addEventListener('click', function () { goSlide(currentReview - 1); });
  document.getElementById('nextReviewBtn').addEventListener('click', function () { goSlide(currentReview + 1); });

  /* FAQ Accordion */
  document.querySelectorAll('.faq-trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      const open = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item').forEach(function (o) {
        o.classList.remove('is-open');
        o.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* Form Validation -> WhatsApp */
  const form = document.getElementById('inquiryForm');
  const fMovein = document.getElementById('fMovein');
  if (fMovein) {
    const t = new Date();
    t.setDate(t.getDate() + 3);
    fMovein.value = t.toISOString().slice(0, 10);
  }
  function setErr(name, msg) {
    const w = document.querySelector('[data-field="' + name + '"]');
    if (!w) return;
    w.classList.toggle('has-error', Boolean(msg));
    w.querySelector('.field-error').textContent = msg || '';
  }
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const d = I18N[currentLang];
      let ok = true;
      const name = document.getElementById('fName').value.trim();
      const phone = document.getElementById('fPhone').value.replace(/[^\d+]/g, '');
      const digits = phone.replace(/\D/g, '');
      const room = document.getElementById('fRoom').value;
      const movein = fMovein.value;
      const duration = document.getElementById('fDuration').value;
      const survey = document.getElementById('fSurvey').value;
      const notes = document.getElementById('fNotes').value.trim();

      if (name.length < 2) { setErr('name', d.err_name); ok = false; } else setErr('name', '');
      if (digits.length < 9 || digits.length > 15) { setErr('phone', d.err_phone); ok = false; } else setErr('phone', '');
      if (!movein) { setErr('movein', d.err_movein); ok = false; } else setErr('movein', '');
      if (!ok) return;

      const lines = currentLang === 'id'
        ? ['Halo Kostara Living, saya ingin survei / tanya kamar:', '- Nama: ' + name, '- No. WA: ' + phone, '- Tipe: ' + room, '- Mulai masuk: ' + movein, '- Periode: ' + duration, '- Survei: ' + survey, notes ? '- Catatan: ' + notes : '']
        : ['Hello Kostara Living, I would like to book a tour / ask about a room:', '- Name: ' + name, '- WhatsApp: ' + phone, '- Room: ' + room, '- Move-in: ' + movein, '- Lease: ' + duration, '- Tour: ' + survey, notes ? '- Notes: ' + notes : ''];

      document.getElementById('formFeedbackText').textContent = d.fm_ok;
      document.getElementById('formWaLink').href = waUrl(lines.filter(Boolean).join('\n'));
      document.getElementById('formFeedback').classList.add('is-visible');
    });
  }

  /* Scroll Reveal */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-anim');
    const io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  }

  applyLang(currentLang);
})();
