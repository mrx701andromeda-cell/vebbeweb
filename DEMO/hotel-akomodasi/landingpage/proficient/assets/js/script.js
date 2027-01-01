/* ==========================================================================
   AURELIA STAY — Interactive Script (Vanilla JS, Zero Dependencies)
   Konfigurasi cepat: ubah WHATSAPP_NUMBER dan YOUTUBE_VIDEO_ID di bawah.
   ========================================================================== */

(function () {
  'use strict';

  const CONFIG = {
    whatsappNumber: '6281234567890', // Ganti dengan nomor WhatsApp bisnis tanpa tanda + atau spasi
    youtubeVideoId: 'LXb3EKWsInQ',   // Ganti dengan ID video YouTube properti Anda
    defaultLang: 'id'
  };

  /* -------------------- Bilingual Dictionary (ID & EN) -------------------- */
  const I18N = {
    id: {
      meta_title: 'Aurelia Stay — Boutique Hotel & Akomodasi Organik di Perbukitan',
      meta_desc: 'Aurelia Stay adalah contoh demo website hotel butik & akomodasi bernuansa biophilic organik dengan suite lembah, vila kolam pribadi, dining konservatori, dan reservasi via WhatsApp.',
      skip_link: 'Lewati ke konten utama',
      nav_about: 'Tentang',
      nav_rooms: 'Kamar',
      nav_facilities: 'Fasilitas',
      nav_packages: 'Paket',
      nav_gallery: 'Galeri',
      nav_contact: 'Kontak',
      nav_cta: 'Pesan Kamar',

      hero_location: 'Lereng Selatan Merapi · 620 mdpl (Lokasi Contoh)',
      hero_title: 'Ruang istirahat tenang di pelukan kontur alam.',
      hero_lead: 'Aurelia Stay memadukan arsitektur organik, halaman botani terbuka, dan layanan hangat personal bagi tamu yang merindukan jeda dari ritme kota.',
      hero_cta_primary: 'Jelajahi Tipe Kamar',
      hero_cta_secondary: 'Tanya via WhatsApp →',
      hero_fig_title: 'Paviliun Lembah & Kolam Infinity',
      hero_fig_meta: 'Check-in 14.00 · Check-out 12.00 · Akses privat 24 jam',
      hero_fig_btn: 'Lihat Galeri',

      metric_1_label: 'Suite & Vila Privat',
      metric_1_sub: 'Contoh kapasitas properti',
      metric_2_label: 'Elevasi Sejuk',
      metric_2_sub: 'Contoh ketinggian lokasi',
      metric_3_label: 'Jam Layanan Tamu',
      metric_3_sub: 'Resepsionis & layanan kamar',
      metric_4_label: 'Rating Ulasan Contoh',
      metric_4_sub: 'Skala 5 dari ulasan demo',

      about_pin_note: '45 menit contoh dari pusat kota',
      about_pin_link: 'Peta →',
      about_kicker: 'Tentang Hotel & Filosofi',
      about_title: 'Dibangun mengikuti garis tanah, bukan melawannya.',
      about_p1: 'Aurelia Stay dirancang sebagai tempat singgah berskala intim yang menghormati ketenangan lingkungan sekitar. Dinding kapur hangat, kayu jati daur ulang, dan halaman tanaman lokal menciptakan suhu sejuk alami serta pencahayaan lembut dari pagi hingga senja.',
      about_p2: 'Seluruh operasional berfokus pada keramahan tanpa tergesa — mulai dari penyambutan teh herbal hangat saat kedatangan hingga rekomendasi rute jalan pagi di sekitar lembah.',
      val_1_title: 'Privasi & Skala Intim',
      val_1_desc: 'Jarak antar paviliun lapang sehingga suara alam tetap mendominasi sepanjang hari.',
      val_2_title: 'Material Alami Lokal',
      val_2_desc: 'Batu andesit, plester kapur, dan tekstil katun lembut hasil perajin daerah.',
      val_3_title: 'Dapur Kebun Sendiri',
      val_3_desc: 'Bahan sarapan dan minuman rempah dipanen bertahap dari kebun sekitar properti.',
      val_4_title: 'Konfirmasi Langsung WA',
      val_4_desc: 'Tanya ketersediaan tanggal, permintaan khusus, dan jadwal antar jemput tanpa antre.',

      rooms_kicker: 'Akomodasi Pilihan',
      rooms_title: 'Tipe kamar & vila bernuansa tenang',
      rooms_lead: 'Pilih ruang sesuai jumlah tamu dan kebutuhan privasi Anda. Klik setiap kamar untuk melihat konfigurasi lengkap dan kebijakan menginap.',
      filter_all: 'Semua',
      filter_suite: 'Suite',
      filter_villa: 'Vila',
      per_night_example: '/ malam (contoh)',
      btn_room_detail: 'Detail Kamar →',
      btn_inquire: 'Tanya',
      btn_close: 'Tutup',

      r1_kicker: 'Suite · 48 m² · 2 Tamu',
      r1_title: 'Canopy Garden Suite',
      r1_desc: 'Jendela setinggi langit-langit menghadap tajuk hutan lembah dengan tempat tidur King dan teras baca privat.',
      r2_kicker: 'Vila · 84 m² · 2–3 Tamu',
      r2_title: 'Ridge Pool Villa',
      r2_desc: 'Vila mandiri dengan kolam celup pribadi, bathtub batu pahat, dan dek kayu terbuka ke arah punggung bukit.',
      r3_kicker: 'Vila Keluarga · 108 m² · 4 Tamu',
      r3_title: 'Sanctuary Family Loft',
      r3_desc: 'Dua kamar tidur terhubung dengan ruang duduk lapang, dapur kecil, dan balkon ganda menghadap lembah barat.',

      detail_kicker: 'Sorotan Detail Kamar',
      detail_title: 'Ridge Pool Villa',
      detail_meta: 'Tarif contoh Rp3.200.000 / malam · Termasuk sarapan untuk 2 tamu',
      spec_area_l: 'Luas Ruang',
      spec_cap_l: 'Kapasitas',
      spec_cap_v: 'Maks. 3 Tamu',
      spec_bed_l: 'Konfigurasi Kasur',
      spec_policy_l: 'Kebijakan',
      spec_policy_v: 'Check-in 14.00 · Bebas asap',
      am_1: 'Kolam celup pribadi',
      am_2: 'Bathtub batu & rain shower',
      am_3: 'Wi-Fi serat optik cepat',
      am_4: 'Set seduh teh & kopi lokal',
      am_5: 'Pendingin ruang hening',
      am_6: 'Brankas & jubah katun',
      detail_cta: 'Cek Tanggal via WhatsApp',
      detail_more: 'Lihat Kebijakan Lengkap →',
      price_disclaimer: '*Seluruh tarif dan ketersediaan pada demo ini adalah contoh; konfirmasi harga final melalui WhatsApp properti.',

      fac_kicker: 'Fasilitas Hotel',
      fac_title: 'Dirancang untuk memulihkan tempo hari Anda',
      fac_lead: 'Dari kolam infinity berair sejuk hingga ruang kumpul intim berkapasitas kecil, setiap fasilitas terhubung langsung dengan taman botani.',
      f1_t: 'Kolam Infinity & Dek Santai',
      f1_d: 'Buka pukul 06.30–20.00 dengan handuk linen dan air mineral dingin.',
      f2_t: 'Spa Botani & Aromaterapi',
      f2_d: 'Perawatan pijat tradisional dan rendam rempah hangat berbasis reservasi.',
      f3_t: 'Pavilion Yoga & Gym Ringan',
      f3_d: 'Matras, beban fungsional, dan area peregangan berpanorama lembah.',
      f4_t: 'Ruang Acara Intim (40 Pax)',
      f4_d: 'Cocok untuk retret tim kecil, makan malam keluarga, atau lamaran privat.',
      f5_t: 'Parkir Valet & Antar Jemput',
      f5_d: 'Area parkir gratis serta opsi penjemputan stasiun/bandara (biaya tambahan).',

      din_kicker: 'Restoran & Dining',
      din_title: 'Kaca Konservatori & Layanan Kamar',
      din_lead: 'Menyajikan hidangan Nusantara modern dan comfort food musiman di bawah atap kayu lengkung penuh tanaman gantung. Jam buka 07.00–22.00; layanan kamar 24 jam.',
      m1_name: 'Sup Iga Rempah Lereng',
      m1_note: 'Kaldu bening rempah utuh, kentang panggang, acar segar',
      m2_name: 'Gurame Bakar Kecombrang',
      m2_note: 'Sambal matah kecombrang, lalap kebun, nasi liwet wangi',
      m3_name: 'Seduhan Teh Aurelia',
      m3_note: 'Campuran serai, kelopak rosella, dan madu hutan hangat',
      menu_disclaimer: '*Daftar menu dan harga adalah contoh tampilan demo.',

      exp_kicker: 'Pengalaman & Aktivitas',
      exp_title: 'Jeda bermakna selama menginap',
      e1_t: 'Jalan Pagi Kontur Lembah',
      e1_d: 'Rute ringan berpemandu melewati jalur pinus dan kebun warga saat kabut pagi masih turun.',
      e1_m: 'Setiap Sabtu & Minggu · 06.30 WIB (contoh)',
      e2_t: 'Lokakarya Teh & Rempah',
      e2_d: 'Mengenal racikan teh herbal khas dataran tinggi dan membawa pulang satu kantong racikan sendiri.',
      e2_m: 'Sore hari · Durasi 60 menit (contoh)',
      e3_t: 'Malam Api Unggun Kebun',
      e3_d: 'Obrolan hangat di pelataran batu ditemani wedang jahe dan kudapan ubi bakar tradisional.',
      e3_m: 'Saat cuaca cerah · 19.30–21.30 WIB (contoh)',

      pkg_kicker: 'Paket Menginap',
      pkg_title: 'Pilihan paket menginap terkurasi',
      pkg_lead: 'Setiap paket menggabungkan akomodasi, sajian konservatori, dan pengalaman pilihan dengan harga yang lebih hemat. Seluruh nominal di bawah adalah contoh demo.',
      pkg_unit_example: 'Harga contoh per paket',
      pkg_cta: 'Pesan Paket Ini',
      p1_meta: '2 Hari 1 Malam · 2 Tamu',
      p1_title: 'Tenang Akhir Pekan',
      p1_b1: '1 malam di Canopy Garden Suite',
      p1_b2: 'Sarapan Conservatory untuk 2 orang',
      p1_b3: 'Sesi teh sore & kudapan lokal',
      p1_b4: 'Akses kolam infinity & pavilion yoga',
      p2_meta: 'Paling Diminati · 3 Hari 2 Malam',
      p2_title: 'Retret Lembah',
      p2_b1: '2 malam di Ridge Pool Villa',
      p2_b2: 'Sarapan harian & 1x makan malam romantis',
      p2_b3: 'Pijat Spa Botani 60 menit untuk 2 tamu',
      p2_b4: 'Late check-out hingga 14.00 (sesuai ketersediaan)',
      p3_meta: '3 Hari 2 Malam · 4 Tamu',
      p3_title: 'Kumpul Keluarga',
      p3_b1: '2 malam di Sanctuary Family Loft',
      p3_b2: 'Sarapan harian untuk 4 anggota keluarga',
      p3_b3: 'Jalan pagi berpemandu & tur kebun',
      p3_b4: '1x sesi api unggun & wedang hangat',

      promo_kicker: 'Penawaran Khusus (Contoh Demo)',
      promo_title: 'Hemat 15% untuk menginap tengah pekan',
      promo_desc_a: 'Sebutkan kode contoh',
      promo_desc_b: 'saat menghubungi tim reservasi WhatsApp untuk menginap Minggu–Rabu. Periode contoh berlaku 1 Januari – 31 Maret 2027 (bukan libur nasional).',
      promo_cta: 'Klaim via WhatsApp',

      gal_kicker: 'Galeri Properti',
      gal_title: 'Sudut ruang, cahaya, dan lanskap',
      gal_lead: 'Seluruh galeri menampilkan 6 foto teroptimasi format WebP. Klik foto mana saja untuk memperbesar dalam tampilan Lightbox.',
      gal_all: 'Semua',
      gal_rooms: 'Kamar',
      gal_facilities: 'Fasilitas',
      gal_dining: 'Restoran',
      g0_cat: 'Arsitektur & Lanskap',
      g0_title: 'Paviliun Lembah & Kolam Infinity',
      g1_cat: 'Area Publik',
      g1_title: 'Halaman Tengah & Lobi Terbuka',
      g2_cat: 'Kamar',
      g2_title: 'Canopy Garden Suite',
      g3_cat: 'Vila',
      g3_title: 'Ridge Pool Villa & Teras',
      g4_cat: 'Restoran',
      g4_title: 'Konservatori Kaca Senja',
      g5_cat: 'Fasilitas',
      g5_title: 'Dek Kolam Infinity & Spa Botani',

      video_title: 'Jelajah Suasana Properti (Contoh Video)',
      video_sub: 'Klik untuk memuat 1 video embed YouTube — ganti ID video di script.js',

      rev_kicker: 'Ulasan Tamu',
      rev_title: 'Cerita singkat setelah pulang',
      t1_quote: '“Pagi hari di Ridge Pool Villa benar-benar hening. Kabut tipis lewat persis di depan teras sambil menyeruput teh serai hangat.”',
      t1_meta: 'Bandung · Ridge Pool Villa (Contoh Ulasan)',
      t2_quote: '“Makan malam di rumah kaca konservatori menjadi sorotan perjalanan kami. Pelayanannya ramah, tidak kaku, dan menu rempahnya sangat berkesan.”',
      t2_meta: 'Jakarta · Canopy Garden Suite (Contoh Ulasan)',
      t3_quote: '“Kami menginap bersama orang tua dan anak-anak di Sanctuary Loft. Ruang duduknya lapang dan rute jalan pagi sangat aman untuk segala usia.”',
      t3_meta: 'Surabaya · Sanctuary Family Loft (Contoh Ulasan)',
      t4_quote: '“Proses tanya jadwal lewat WhatsApp cepat sekali. Sebelum berangkat, tim sudah mengirim panduan rute yang jelas menuju area perbukitan.”',
      t4_meta: 'Semarang · Tenang Akhir Pekan (Contoh Ulasan)',
      rev_disclaimer: '*Seluruh nama dan ulasan di atas adalah contoh demo sebelum ulasan resmi tamu dimasukkan.',

      faq_kicker: 'Pertanyaan Umum',
      faq_title: 'Sebelum Anda tiba',
      fq1_q: 'Jam berapa waktu check-in dan check-out?',
      fq1_a: 'Waktu check-in standar dimulai pukul 14.00 WIB dan check-out maksimal pukul 12.00 WIB. Early check-in atau late check-out dapat diajukan lebih awal melalui WhatsApp sesuai ketersediaan kamar.',
      fq2_q: 'Bagaimana cara melakukan reservasi di website ini?',
      fq2_a: 'Website ini tidak memproses pembayaran online otomatis. Anda cukup mengisi formulir pertanyaan di bagian Kontak, lalu pesan detail tanggal dan kamar akan diteruskan langsung ke WhatsApp resmi tim reservasi kami.',
      fq3_q: 'Apakah sarapan sudah termasuk dalam tarif kamar?',
      fq3_a: 'Ya, seluruh contoh paket dan tipe kamar mencakup sarapan di Restoran Konservatori (pukul 07.00–10.30 WIB) sesuai kapasitas standar kamar, serta pilihan menu vegetarian berdasarkan permintaan.',
      fq4_q: 'Apakah tersedia tempat tidur tambahan dan ramah anak?',
      fq4_a: 'Tersedia opsi extra bed pada Ridge Pool Villa dan Sanctuary Family Loft dengan biaya tambahan (contoh). Area keluarga dirancang lapang; pendampingan orang tua tetap disarankan di dekat kolam infinity.',
      fq5_q: 'Bagaimana kebijakan perubahan jadwal atau pembatalan?',
      fq5_a: 'Sebagai kebijakan contoh, perubahan tanggal bebas biaya dapat diajukan hingga 7 hari sebelum kedatangan. Ketentuan final akan diinformasikan tertulis oleh resepsionis saat konfirmasi WhatsApp.',
      fq6_q: 'Apakah tersedia parkir mobil dan layanan antar jemput?',
      fq6_a: 'Tersedia area parkir gratis dengan pengawasan 24 jam. Kami juga dapat membantu mengatur kendaraan antar jemput dari stasiun atau bandara terdekat dengan konfirmasi H-2.',

      cnt_kicker: 'Kontak & Lokasi',
      cnt_title: 'Mari rencanakan waktu istirahat Anda',
      cnt_lead: 'Kirim pertanyaan tanggal menginap atau permintaan khusus melalui formulir di samping. Seluruh detail kontak berikut adalah contoh demo.',
      cnt_wa_label: 'WhatsApp Reservasi (Contoh)',
      cnt_email_label: 'Email (Contoh)',
      cnt_addr_label: 'Alamat Properti (Contoh)',
      cnt_addr_val: 'Jl. Kontur Merapi No. 18, Sleman, DI Yogyakarta 55582',
      cnt_hours_label: 'Jam Resepsionis',
      cnt_hours_val: 'Setiap hari · 24 jam (Konfirmasi WA 07.00–22.00 WIB)',
      cnt_open_map: 'Buka Google Maps →',

      form_title: 'Formulir Pertanyaan Reservasi',
      form_sub: 'Pesan divalidasi di browser lalu diteruskan ke WhatsApp resmi.',
      lbl_name: 'Nama Lengkap *',
      lbl_phone: 'Nomor WhatsApp *',
      lbl_checkin: 'Tanggal Check-in *',
      lbl_checkout: 'Tanggal Check-out *',
      lbl_room: 'Pilihan Kamar / Paket *',
      lbl_guests: 'Jumlah Tamu *',
      lbl_notes: 'Catatan / Kode Promo (Opsional)',
      ph_name: 'Contoh: Nadia Darmawan',
      ph_notes: 'Contoh: Rencana tiba sore, minta info kode LEMBAH15...',
      form_privacy: 'Data tidak disimpan di server demo.',
      form_submit: 'Kirim via WhatsApp',
      form_wa_open: 'Buka Pesan WhatsApp Sekarang →',

      footer_about: 'Contoh demo website hotel butik & akomodasi organik bernuansa biophilic. Dirancang cepat, ringan, dan responsif untuk seluruh perangkat.',
      footer_nav_h: 'Navigasi',
      footer_info_h: 'Informasi Demo',
      footer_l1: 'Detail & Kebijakan Kamar',
      footer_l2: 'Restoran Konservatori',
      footer_l3: 'Penawaran Khusus',
      footer_l4: 'Ulasan & FAQ',
      footer_rights: 'Seluruh data contoh bersifat ilustrasi demo.',
      footer_top: 'Kembali ke atas ↑',
      wa_float: 'WhatsApp',

      err_name: 'Mohon isi nama lengkap minimal 2 karakter.',
      err_phone: 'Masukkan nomor WhatsApp yang valid (9–15 digit).',
      err_checkin: 'Pilih tanggal check-in.',
      err_checkout: 'Tanggal check-out harus setelah tanggal check-in.',
      err_guests: 'Jumlah tamu minimal 1 dan maksimal 12 orang.',
      form_ok: 'Pesan pertanyaan siap dikirim ke WhatsApp resmi Aurelia Stay.',

      wa_msgs: {
        hero: 'Halo Aurelia Stay, saya ingin bertanya mengenai ketersediaan kamar.',
        ridge: 'Halo Aurelia Stay, saya ingin mengecek ketersediaan Ridge Pool Villa.',
        pkg1: 'Halo Aurelia Stay, saya tertarik dengan paket Tenang Akhir Pekan.',
        pkg2: 'Halo Aurelia Stay, saya tertarik dengan paket Retret Lembah.',
        pkg3: 'Halo Aurelia Stay, saya tertarik dengan paket Kumpul Keluarga.',
        promo: 'Halo Aurelia Stay, saya ingin klaim promo contoh LEMBAH15 untuk menginap tengah pekan.',
        float: 'Halo Aurelia Stay, saya ingin bertanya mengenai penginapan.'
      }
    },

    en: {
      meta_title: 'Aurelia Stay — Organic Boutique Hotel & Hillside Sanctuary',
      meta_desc: 'Aurelia Stay is a demo boutique hotel & biophilic accommodation landing page featuring valley suites, private pool villas, conservatory dining, and WhatsApp inquiries.',
      skip_link: 'Skip to main content',
      nav_about: 'About',
      nav_rooms: 'Rooms',
      nav_facilities: 'Facilities',
      nav_packages: 'Packages',
      nav_gallery: 'Gallery',
      nav_contact: 'Contact',
      nav_cta: 'Book Stay',

      hero_location: 'Southern Merapi Slopes · 620 m ASL (Sample Location)',
      hero_title: 'Calm hillside rest shaped by natural contours.',
      hero_lead: 'Aurelia Stay pairs organic architecture, open botanical courtyards, and unhurried hospitality for guests seeking stillness away from the city.',
      hero_cta_primary: 'Explore Rooms',
      hero_cta_secondary: 'Ask via WhatsApp →',
      hero_fig_title: 'Valley Pavilions & Infinity Pool',
      hero_fig_meta: 'Check-in 14:00 · Check-out 12:00 · Private 24-hour access',
      hero_fig_btn: 'View Gallery',

      metric_1_label: 'Private Suites & Villas',
      metric_1_sub: 'Sample property capacity',
      metric_2_label: 'Cool Elevation',
      metric_2_sub: 'Sample hillside altitude',
      metric_3_label: 'Hours Guest Desk',
      metric_3_sub: 'Front desk & room service',
      metric_4_label: 'Sample Guest Rating',
      metric_4_sub: 'Out of 5 from demo reviews',

      about_pin_note: 'Approx. 45 mins from city center',
      about_pin_link: 'Map →',
      about_kicker: 'About & Philosophy',
      about_title: 'Built along the contours of the land, never against them.',
      about_p1: 'Aurelia Stay is conceived as an intimate sanctuary that honors the quiet around it. Warm lime-plaster walls, reclaimed teak louvers, and native planting keep spaces naturally cool with soft light from dawn to dusk.',
      about_p2: 'Hospitality moves without haste — from warm herbal tea on arrival to hand-drawn morning walking trails through the surrounding ridge.',
      val_1_title: 'Intimate Privacy',
      val_1_desc: 'Generous spacing between pavilions lets birdsong and breeze lead the atmosphere.',
      val_2_title: 'Local Natural Craft',
      val_2_desc: 'Andesite stone, lime plaster, and soft woven cotton made by regional artisans.',
      val_3_title: 'Garden-Led Kitchen',
      val_3_desc: 'Breakfast produce and botanical infusions harvested seasonally on the grounds.',
      val_4_title: 'Direct WhatsApp Desk',
      val_4_desc: 'Check dates, special requests, or transfers directly with our team.',

      rooms_kicker: 'Accommodations',
      rooms_title: 'Quiet suites & hillside pool villas',
      rooms_lead: 'Choose a space tailored to your group and preferred level of seclusion. Select any room to inspect full specs and stay policies.',
      filter_all: 'All',
      filter_suite: 'Suites',
      filter_villa: 'Villas',
      per_night_example: '/ night (sample)',
      btn_room_detail: 'Room Details →',
      btn_inquire: 'Inquire',
      btn_close: 'Close',

      r1_kicker: 'Suite · 48 m² · 2 Guests',
      r1_title: 'Canopy Garden Suite',
      r1_desc: 'Floor-to-ceiling glazing facing misty tree canopies with a king bed and quiet reading terrace.',
      r2_kicker: 'Villa · 84 m² · 2–3 Guests',
      r2_title: 'Ridge Pool Villa',
      r2_desc: 'Standalone villa featuring a private plunge pool, carved stone soaking tub, and open valley deck.',
      r3_kicker: 'Family Villa · 108 m² · 4 Guests',
      r3_title: 'Sanctuary Family Loft',
      r3_desc: 'Two connected bedrooms with a spacious lounge, kitchenette, and dual balconies facing the west ridge.',

      detail_kicker: 'Featured Room Details',
      detail_title: 'Ridge Pool Villa',
      detail_meta: 'Sample rate Rp3,200,000 / night · Includes breakfast for 2 guests',
      spec_area_l: 'Floor Area',
      spec_cap_l: 'Capacity',
      spec_cap_v: 'Up to 3 Guests',
      spec_bed_l: 'Bed Setup',
      spec_policy_l: 'Policy',
      spec_policy_v: 'Check-in 14:00 · Non-smoking',
      am_1: 'Private plunge pool',
      am_2: 'Stone tub & rain shower',
      am_3: 'High-speed fiber Wi-Fi',
      am_4: 'Local tea & coffee set',
      am_5: 'Whisper-quiet climate control',
      am_6: 'In-room safe & cotton robes',
      detail_cta: 'Check Dates on WhatsApp',
      detail_more: 'View Full Policy →',
      price_disclaimer: '*All rates and availability in this demo are illustrative samples; confirm final pricing via WhatsApp.',

      fac_kicker: 'Hotel Facilities',
      fac_title: 'Shaped to slow the pace of your day',
      fac_lead: 'From a cool infinity pool overlooking the mist to an intimate gathering room, every space opens directly into the botanical garden.',
      f1_t: 'Infinity Pool & Sun Deck',
      f1_d: 'Open 06:30–20:00 with fresh linen towels and chilled spring water.',
      f2_t: 'Botanical Spa & Aromatherapy',
      f2_d: 'Traditional bodywork and warm herbal baths available by appointment.',
      f3_t: 'Yoga Pavilion & Light Gym',
      f3_d: 'Mats, functional weights, and a stretching deck overlooking the valley.',
      f4_t: 'Intimate Event Room (40 Pax)',
      f4_d: 'Suited for small retreats, family dinners, or private celebrations.',
      f5_t: 'Valet Parking & Transfers',
      f5_d: 'Complimentary parking plus station/airport transfers upon request.',

      din_kicker: 'Restaurant & Dining',
      din_title: 'Glass Conservatory & Room Service',
      din_lead: 'Modern Indonesian dishes and seasonal comfort food beneath arched timber beams and hanging ferns. Open 07:00–22:00; 24-hour room service.',
      m1_name: 'Highland Spiced Short-Rib Soup',
      m1_note: 'Clear aromatic broth, roasted potatoes, crisp pickles',
      m2_name: 'Grilled Gourami with Torch Ginger',
      m2_note: 'Kecombrang relish, garden greens, fragrant steamed rice',
      m3_name: 'Aurelia Botanical Infusion',
      m3_note: 'Lemongrass, roselle petals, and warm forest honey',
      menu_disclaimer: '*Menu items and prices are illustrative demo samples.',

      exp_kicker: 'Experiences & Activities',
      exp_title: 'Unhurried moments during your stay',
      e1_t: 'Morning Contour Walk',
      e1_d: 'Gentle guided trail past pine groves and village gardens as early mist lifts.',
      e1_m: 'Saturdays & Sundays · 06:30 WIB (sample)',
      e2_t: 'Tea & Spice Workshop',
      e2_d: 'Learn highland herbal blending and bring home your own custom tea pouch.',
      e2_m: 'Afternoon session · 60 mins (sample)',
      e3_t: 'Garden Hearth Evening',
      e3_d: 'Warm conversation by the stone firepit with ginger brew and roasted sweet potato.',
      e3_m: 'Clear evenings · 19:30–21:30 WIB (sample)',

      pkg_kicker: 'Stay Packages',
      pkg_title: 'Curated stays with thoughtful inclusions',
      pkg_lead: 'Each package combines accommodation, conservatory dining, and signature experiences. All figures below are demo examples.',
      pkg_unit_example: 'Sample package rate',
      pkg_cta: 'Inquire This Package',
      p1_meta: '2 Days 1 Night · 2 Guests',
      p1_title: 'Quiet Weekend',
      p1_b1: '1 night in Canopy Garden Suite',
      p1_b2: 'Conservatory breakfast for 2 guests',
      p1_b3: 'Afternoon tea & local bites',
      p1_b4: 'Infinity pool & yoga pavilion access',
      p2_meta: 'Most Chosen · 3 Days 2 Nights',
      p2_title: 'Valley Retreat',
      p2_b1: '2 nights in Ridge Pool Villa',
      p2_b2: 'Daily breakfast & 1x romantic dinner',
      p2_b3: '60-minute Botanical Spa massage for 2',
      p2_b4: 'Late check-out until 14:00 (subject to availability)',
      p3_meta: '3 Days 2 Nights · 4 Guests',
      p3_title: 'Family Gathering',
      p3_b1: '2 nights in Sanctuary Family Loft',
      p3_b2: 'Daily breakfast for 4 family members',
      p3_b3: 'Guided morning walk & garden tour',
      p3_b4: '1x hearth evening & warm ginger brew',

      promo_kicker: 'Special Offer (Demo Sample)',
      promo_title: 'Save 15% on midweek stays',
      promo_desc_a: 'Mention sample code',
      promo_desc_b: 'when messaging our WhatsApp desk for Sunday–Wednesday nights. Sample validity: 1 Jan – 31 Mar 2027 (excluding public holidays).',
      promo_cta: 'Claim on WhatsApp',

      gal_kicker: 'Property Gallery',
      gal_title: 'Spaces, soft light, and hillside calm',
      gal_lead: 'Showcasing 6 lightweight WebP photographs. Click any image to inspect it in the Lightbox viewer.',
      gal_all: 'All',
      gal_rooms: 'Rooms',
      gal_facilities: 'Facilities',
      gal_dining: 'Dining',
      g0_cat: 'Architecture & Landscape',
      g0_title: 'Valley Pavilions & Infinity Pool',
      g1_cat: 'Public Spaces',
      g1_title: 'Central Courtyard & Open Lobby',
      g2_cat: 'Suite',
      g2_title: 'Canopy Garden Suite',
      g3_cat: 'Villa',
      g3_title: 'Ridge Pool Villa & Terrace',
      g4_cat: 'Dining',
      g4_title: 'Dusk Glass Conservatory',
      g5_cat: 'Facilities',
      g5_title: 'Infinity Pool Deck & Botanical Spa',

      video_title: 'Property Atmosphere Film (Sample Video)',
      video_sub: 'Click to load 1 YouTube embed — replace video ID in script.js',

      rev_kicker: 'Guest Reviews',
      rev_title: 'Notes left after departure',
      t1_quote: '“Mornings inside Ridge Pool Villa felt wonderfully still. Soft mist drifted right past the deck while we drank warm lemongrass tea.”',
      t1_meta: 'Bandung · Ridge Pool Villa (Sample Review)',
      t2_quote: '“Dinner beneath the conservatory arches became the highlight of our trip. Warm, relaxed service and memorable spiced dishes.”',
      t2_meta: 'Jakarta · Canopy Garden Suite (Sample Review)',
      t3_quote: '“We stayed with parents and kids in the Sanctuary Loft. Plenty of lounge room and safe morning paths for every generation.”',
      t3_meta: 'Surabaya · Sanctuary Family Loft (Sample Review)',
      t4_quote: '“Checking dates over WhatsApp was effortless. Before arrival, the team sent clear directions up into the hillside.”',
      t4_meta: 'Semarang · Quiet Weekend (Sample Review)',
      rev_disclaimer: '*All names and reviews above are demo placeholders prior to publishing verified guest feedback.',

      faq_kicker: 'Frequently Asked',
      faq_title: 'Before you arrive',
      fq1_q: 'What are check-in and check-out times?',
      fq1_a: 'Standard check-in opens at 14:00 WIB and check-out is by 12:00 WIB. Early check-in or late check-out may be requested via WhatsApp based on availability.',
      fq2_q: 'How do reservations work on this website?',
      fq2_a: 'This site does not run automated online payments. Simply complete the inquiry form below and your dates and room choice will open in a ready-to-send WhatsApp message.',
      fq3_q: 'Is breakfast included in the room rate?',
      fq3_a: 'Yes, all sample rooms and packages include breakfast at the Conservatory Restaurant (07:00–10:30 WIB) for standard guest occupancy, with vegetarian options on request.',
      fq4_q: 'Are extra beds available and is the property family-friendly?',
      fq4_a: 'Extra beds are available in Ridge Pool Villa and Sanctuary Family Loft for an additional sample fee. Adult supervision is recommended around the infinity pool.',
      fq5_q: 'What is the reschedule or cancellation policy?',
      fq5_a: 'As a sample policy, complimentary date changes are accepted up to 7 days prior to arrival. Final terms are confirmed in writing during WhatsApp reservation.',
      fq6_q: 'Is parking available and do you offer transfers?',
      fq6_a: 'Complimentary 24-hour monitored parking is available on site. Station or airport transfers can be arranged with 48 hours notice.',

      cnt_kicker: 'Contact & Location',
      cnt_title: 'Plan your unhurried stay with us',
      cnt_lead: 'Send your preferred dates or special requests through the inquiry form. All contact details shown here are demo examples.',
      cnt_wa_label: 'Reservation WhatsApp (Sample)',
      cnt_email_label: 'Email (Sample)',
      cnt_addr_label: 'Property Address (Sample)',
      cnt_addr_val: 'Jl. Kontur Merapi No. 18, Sleman, DI Yogyakarta 55582',
      cnt_hours_label: 'Front Desk Hours',
      cnt_hours_val: 'Daily · 24 hours (WhatsApp replies 07:00–22:00 WIB)',
      cnt_open_map: 'Open Google Maps →',

      form_title: 'Reservation Inquiry Form',
      form_sub: 'Validated in your browser and forwarded directly to WhatsApp.',
      lbl_name: 'Full Name *',
      lbl_phone: 'WhatsApp Number *',
      lbl_checkin: 'Check-in Date *',
      lbl_checkout: 'Check-out Date *',
      lbl_room: 'Room / Package *',
      lbl_guests: 'Number of Guests *',
      lbl_notes: 'Notes / Promo Code (Optional)',
      ph_name: 'Example: Nadia Darmawan',
      ph_notes: 'Example: Afternoon arrival, asking about code LEMBAH15...',
      form_privacy: 'No data is stored on any demo server.',
      form_submit: 'Send via WhatsApp',
      form_wa_open: 'Open WhatsApp Message Now →',

      footer_about: 'Demo website for an organic biophilic boutique hotel & accommodation. Built lightweight, fast, and responsive across all screens.',
      footer_nav_h: 'Navigation',
      footer_info_h: 'Demo Information',
      footer_l1: 'Room Details & Policies',
      footer_l2: 'Conservatory Dining',
      footer_l3: 'Special Offers',
      footer_l4: 'Reviews & FAQ',
      footer_rights: 'All sample data is for demo illustration only.',
      footer_top: 'Back to top ↑',
      wa_float: 'WhatsApp',

      err_name: 'Please enter your full name (at least 2 characters).',
      err_phone: 'Enter a valid WhatsApp number (9–15 digits).',
      err_checkin: 'Please choose a check-in date.',
      err_checkout: 'Check-out date must be after check-in.',
      err_guests: 'Guests must be between 1 and 12.',
      form_ok: 'Your inquiry message is ready to send via Aurelia Stay WhatsApp.',

      wa_msgs: {
        hero: 'Hello Aurelia Stay, I would like to inquire about room availability.',
        ridge: 'Hello Aurelia Stay, I would like to check availability for Ridge Pool Villa.',
        pkg1: 'Hello Aurelia Stay, I am interested in the Quiet Weekend package.',
        pkg2: 'Hello Aurelia Stay, I am interested in the Valley Retreat package.',
        pkg3: 'Hello Aurelia Stay, I am interested in the Family Gathering package.',
        promo: 'Hello Aurelia Stay, I would like to claim sample promo LEMBAH15 for a midweek stay.',
        float: 'Hello Aurelia Stay, I have a question about staying with you.'
      }
    }
  };

  /* -------------------- Room Modal Data -------------------- */
  const ROOMS_DATA = {
    canopy: {
      img: './assets/images/03-suite-canopy.webp',
      id: {
        kicker: 'Suite · 48 m² · Maks. 2 Tamu',
        title: 'Canopy Garden Suite',
        desc: 'Ruang tidur tenang dengan bukaan kaca penuh menghadap tajuk pepohonan, pencahayaan kuning lembut, dan teras baca terbuka untuk menikmati udara lembah.',
        specs: [
          ['Luas Ruang', '48 m²'],
          ['Tempat Tidur', '1 King Bed (200×200)'],
          ['Tarif Contoh', 'Rp1.850.000 / malam'],
          ['Sarapan', 'Termasuk 2 Tamu']
        ],
        amenities: ['Teras baca privat', 'Pancuran air hangat & dingin', 'Wi-Fi serat optik', 'Set seduh teh & kopi lokal', 'Pendingin ruang hening', 'Brankas pribadi'],
        policy: 'Check-in 14.00 WIB · Check-out 12.00 WIB · Bebas asap rokok di dalam ruang · Tarif di atas adalah contoh demo.',
        wa: 'Halo Aurelia Stay, saya ingin mengecek ketersediaan Canopy Garden Suite.'
      },
      en: {
        kicker: 'Suite · 48 m² · Up to 2 Guests',
        title: 'Canopy Garden Suite',
        desc: 'A serene bedroom with floor-to-ceiling glazing facing lush canopy foliage, warm brass lighting, and a private reading terrace.',
        specs: [
          ['Floor Area', '48 m²'],
          ['Bed Setup', '1 King Bed (200×200)'],
          ['Sample Rate', 'Rp1,850,000 / night'],
          ['Breakfast', 'Included for 2 Guests']
        ],
        amenities: ['Private reading terrace', 'Rain shower with hot water', 'Fiber Wi-Fi', 'Local tea & coffee set', 'Quiet air conditioning', 'Personal safe'],
        policy: 'Check-in 14:00 WIB · Check-out 12:00 WIB · Non-smoking indoors · Displayed rate is a demo sample.',
        wa: 'Hello Aurelia Stay, I would like to check availability for Canopy Garden Suite.'
      }
    },
    ridge: {
      img: './assets/images/04-suite-ridge-villa.webp',
      id: {
        kicker: 'Vila Privat · 84 m² · 2–3 Tamu',
        title: 'Ridge Pool Villa',
        desc: 'Vila mandiri berlatar punggung bukit dengan kolam celup privat, bathtub batu monolitik pahat tangan, serta kisi kayu jati geser untuk privasi penuh.',
        specs: [
          ['Luas Ruang', '84 m²'],
          ['Tempat Tidur', '1 King Bed (200×200)'],
          ['Tarif Contoh', 'Rp3.200.000 / malam'],
          ['Sarapan', 'Termasuk 2 Tamu']
        ],
        amenities: ['Kolam celup pribadi', 'Bathtub batu & rain shower', 'Wi-Fi serat optik', 'Set seduh teh & kopi lokal', 'Opsi 1 extra bed', 'Jubah mandi katun & brankas'],
        policy: 'Check-in 14.00 WIB · Check-out 12.00 WIB · Perubahan tanggal contoh gratis hingga H-7 · Tarif di atas adalah contoh demo.',
        wa: 'Halo Aurelia Stay, saya ingin mengecek ketersediaan Ridge Pool Villa.'
      },
      en: {
        kicker: 'Private Villa · 84 m² · 2–3 Guests',
        title: 'Ridge Pool Villa',
        desc: 'Standalone ridge-facing villa featuring a private plunge pool, monolithic carved stone soaking tub, and sliding teak louvers for total calm.',
        specs: [
          ['Floor Area', '84 m²'],
          ['Bed Setup', '1 King Bed (200×200)'],
          ['Sample Rate', 'Rp3,200,000 / night'],
          ['Breakfast', 'Included for 2 Guests']
        ],
        amenities: ['Private plunge pool', 'Stone tub & rain shower', 'Fiber Wi-Fi', 'Local tea & coffee set', 'Optional 1 extra bed', 'Cotton robes & safe'],
        policy: 'Check-in 14:00 WIB · Check-out 12:00 WIB · Free sample reschedule up to 7 days prior · Displayed rate is a demo sample.',
        wa: 'Hello Aurelia Stay, I would like to check availability for Ridge Pool Villa.'
      }
    },
    family: {
      img: './assets/images/01-hero-sanctuary.webp',
      id: {
        kicker: 'Vila Keluarga · 108 m² · 4 Tamu',
        title: 'Sanctuary Family Loft',
        desc: 'Hunian dua kamar tidur terhubung dengan ruang duduk keluarga lapang, dapur ringkas, dan balkon ganda menghadap panorama lembah barat saat matahari terbenam.',
        specs: [
          ['Luas Ruang', '108 m²'],
          ['Tempat Tidur', '2 Queen Beds'],
          ['Tarif Contoh', 'Rp3.950.000 / malam'],
          ['Sarapan', 'Termasuk 4 Tamu']
        ],
        amenities: ['Dua kamar mandi lengkap', 'Ruang duduk & meja makan', 'Dapur ringkas & kulkas', 'Balkon ganda panorama', 'Wi-Fi serat optik', 'Opsi ranjang tambahan'],
        policy: 'Check-in 14.00 WIB · Check-out 12.00 WIB · Ramah keluarga lintas usia · Tarif di atas adalah contoh demo.',
        wa: 'Halo Aurelia Stay, saya ingin mengecek ketersediaan Sanctuary Family Loft.'
      },
      en: {
        kicker: 'Family Villa · 108 m² · 4 Guests',
        title: 'Sanctuary Family Loft',
        desc: 'Two connected bedrooms with a generous family lounge, compact pantry, and dual balconies overlooking sunset over the western valley.',
        specs: [
          ['Floor Area', '108 m²'],
          ['Bed Setup', '2 Queen Beds'],
          ['Sample Rate', 'Rp3,950,000 / night'],
          ['Breakfast', 'Included for 4 Guests']
        ],
        amenities: ['Two full bathrooms', 'Lounge & dining table', 'Compact pantry & fridge', 'Dual panoramic balconies', 'Fiber Wi-Fi', 'Optional extra bed'],
        policy: 'Check-in 14:00 WIB · Check-out 12:00 WIB · Multi-generational friendly · Displayed rate is a demo sample.',
        wa: 'Hello Aurelia Stay, I would like to check availability for Sanctuary Family Loft.'
      }
    }
  };

  /* -------------------- Gallery Lightbox Data (6 Unique WebP Files) -------------------- */
  const GALLERY_ITEMS = [
    {
      src: './assets/images/01-hero-sanctuary.webp',
      id: { title: 'Paviliun Lembah & Kolam Infinity', desc: 'Arsitektur melengkung mengikuti kontur bukit saat cahaya pagi menyentuh lembah.' },
      en: { title: 'Valley Pavilions & Infinity Pool', desc: 'Curved pavilions following hillside contours as early morning light crosses the valley.' }
    },
    {
      src: './assets/images/02-courtyard-about.webp',
      id: { title: 'Halaman Tengah & Lobi Terbuka', desc: 'Lengkungan plester kapur, tanaman lokal, dan area duduk teduh untuk penyambutan tamu.' },
      en: { title: 'Central Courtyard & Open Lobby', desc: 'Arched lime-plaster courtyard with native greenery and shaded seating on arrival.' }
    },
    {
      src: './assets/images/03-suite-canopy.webp',
      id: { title: 'Canopy Garden Suite', desc: 'Bukaan jendela lebar ke arah kanopi hijau dengan palet linen hangat dan aksen marun.' },
      en: { title: 'Canopy Garden Suite', desc: 'Expansive glazing toward emerald forest canopies with warm linen and oxblood accents.' }
    },
    {
      src: './assets/images/04-suite-ridge-villa.webp',
      id: { title: 'Ridge Pool Villa & Teras', desc: 'Bathtub batu monolitik yang membuka langsung menuju kolam celup privat dan bukit berkabut.' },
      en: { title: 'Ridge Pool Villa & Terrace', desc: 'Sculpted stone soaking tub opening directly onto the private plunge pool and misty ridge.' }
    },
    {
      src: './assets/images/05-dining-conservatory.webp',
      id: { title: 'Konservatori Kaca Senja', desc: 'Restoran berlengkung kayu gelap dengan pakis gantung dan cahaya lilin hangat.' },
      en: { title: 'Dusk Glass Conservatory', desc: 'Arched timber dining conservatory dressed with hanging ferns and soft candlelight.' }
    },
    {
      src: './assets/images/06-pool-spa-facilities.webp',
      id: { title: 'Dek Kolam Infinity & Spa Botani', desc: 'Dek batu travertine, payung linen marun, dan panorama perbukitan yang tenang.' },
      en: { title: 'Infinity Pool Deck & Botanical Spa', desc: 'Travertine sun deck, oxblood linen umbrellas, and quiet highland panoramas.' }
    }
  ];

  /* -------------------- State -------------------- */
  let currentLang = CONFIG.defaultLang;
  let currentSlide = 0;
  let currentLightboxIndex = 0;

  try {
    const saved = window.localStorage.getItem('aurelia_lang');
    if (saved === 'id' || saved === 'en') currentLang = saved;
  } catch (e) { /* safe fallback for restricted environments */ }

  /* -------------------- Helper: Build WhatsApp URL -------------------- */
  function buildWaUrl(text) {
    return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text);
  }

  /* -------------------- 1. Language Switcher -------------------- */
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.title = dict.meta_title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.meta_desc);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    const fName = document.getElementById('fName');
    const fNotes = document.getElementById('fNotes');
    if (fName) fName.placeholder = dict.ph_name;
    if (fNotes) fNotes.placeholder = dict.ph_notes;

    document.querySelectorAll('.wa-dynamic').forEach(function (link) {
      const key = link.getAttribute('data-wa-key');
      if (dict.wa_msgs[key]) link.href = buildWaUrl(dict.wa_msgs[key]);
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    try {
      window.localStorage.setItem('aurelia_lang', lang);
    } catch (e) { /* ignore storage restrictions */ }
  }

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });

  /* -------------------- 2. Sticky Header & Active Nav Link -------------------- */
  const siteHeader = document.getElementById('siteHeader');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const navLinks = Array.prototype.slice.call(document.querySelectorAll('.primary-nav .nav-link'));
  const observedSections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  function onScrollUpdate() {
    const y = window.scrollY || window.pageYOffset;
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', y > 24);
    if (backToTopBtn) backToTopBtn.classList.toggle('is-visible', y > 500);

    let activeId = '';
    observedSections.forEach(function (sec) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 160 && rect.bottom >= 120) activeId = '#' + sec.id;
    });
    navLinks.forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('href') === activeId);
    });
  }
  window.addEventListener('scroll', onScrollUpdate, { passive: true });
  onScrollUpdate();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* -------------------- 3. Mobile Navigation Drawer -------------------- */
  const mobileDrawer = document.getElementById('mobileDrawer');
  const menuOpenBtn = document.getElementById('menuOpenBtn');
  const menuCloseBtn = document.getElementById('menuCloseBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  function setScrollLocked(locked) {
    document.documentElement.classList.toggle('scroll-locked', locked);
    document.body.classList.toggle('scroll-locked', locked);
    document.documentElement.style.overflow = locked ? 'hidden' : '';
    document.body.style.overflow = locked ? 'hidden' : '';
  }

  function setDrawerOpen(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    if (menuOpenBtn) menuOpenBtn.setAttribute('aria-expanded', String(open));
    setScrollLocked(open);
    if (open) {
      const panel = mobileDrawer.querySelector('.mobile-drawer__panel');
      if (panel) panel.scrollTop = 0;
    }
  }

  if (menuOpenBtn) menuOpenBtn.addEventListener('click', function () { setDrawerOpen(true); });
  if (menuCloseBtn) menuCloseBtn.addEventListener('click', function () { setDrawerOpen(false); });
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', function () { setDrawerOpen(false); });
  document.querySelectorAll('.mobile-drawer a').forEach(function (a) {
    a.addEventListener('click', function () { setDrawerOpen(false); });
  });

  /* -------------------- 4. Room Filter & Detail Modal -------------------- */
  document.querySelectorAll('[data-room-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-room-filter');
      document.querySelectorAll('[data-room-filter]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      document.querySelectorAll('.room-card').forEach(function (card) {
        const cat = card.getAttribute('data-room-category');
        card.classList.toggle('is-hidden', filter !== 'all' && cat !== filter);
      });
    });
  });

  // Pre-select room in inquiry form when clicking "Tanya"
  document.querySelectorAll('.book-room-link').forEach(function (link) {
    link.addEventListener('click', function () {
      const roomName = link.getAttribute('data-room-name');
      const select = document.getElementById('fRoom');
      if (select && roomName) select.value = roomName;
    });
  });

  const roomModal = document.getElementById('roomModal');
  function openRoomModal(roomId) {
    const data = ROOMS_DATA[roomId];
    if (!data || !roomModal) return;
    const t = data[currentLang];

    const img = document.getElementById('roomModalImg');
    img.src = data.img;
    img.alt = t.title;
    document.getElementById('roomModalKicker').textContent = t.kicker;
    document.getElementById('roomModalTitle').textContent = t.title;
    document.getElementById('roomModalDesc').textContent = t.desc;
    document.getElementById('roomModalPolicy').textContent = t.policy;
    document.getElementById('roomModalWa').href = buildWaUrl(t.wa);

    const specsEl = document.getElementById('roomModalSpecs');
    specsEl.innerHTML = '';
    t.specs.forEach(function (pair) {
      const div = document.createElement('div');
      div.className = 'spec-item';
      const l = document.createElement('span');
      l.className = 'spec-item__label';
      l.textContent = pair[0];
      const v = document.createElement('span');
      v.className = 'spec-item__val tabular';
      v.textContent = pair[1];
      div.appendChild(l);
      div.appendChild(v);
      specsEl.appendChild(div);
    });

    const amEl = document.getElementById('roomModalAmenities');
    amEl.innerHTML = '';
    t.amenities.forEach(function (item) {
      const li = document.createElement('li');
      li.textContent = item;
      amEl.appendChild(li);
    });

    roomModal.classList.add('is-open');
    roomModal.setAttribute('aria-hidden', 'false');
    setScrollLocked(true);
  }

  document.querySelectorAll('.open-room-modal').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openRoomModal(btn.getAttribute('data-room-id'));
    });
  });

  /* -------------------- 5. Gallery Filter & Lightbox -------------------- */
  document.querySelectorAll('[data-gal-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.getAttribute('data-gal-filter');
      document.querySelectorAll('[data-gal-filter]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      document.querySelectorAll('.gallery-item').forEach(function (item) {
        const cat = item.getAttribute('data-gal-cat');
        item.classList.toggle('is-hidden', filter !== 'all' && cat !== filter);
      });
    });
  });

  const lightboxModal = document.getElementById('lightboxModal');
  function renderLightbox(index) {
    currentLightboxIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[currentLightboxIndex];
    const t = item[currentLang];
    const img = document.getElementById('lightboxImg');
    img.src = item.src;
    img.alt = t.title;
    document.getElementById('lightboxTitle').textContent = t.title;
    document.getElementById('lightboxDesc').textContent = t.desc;
    document.getElementById('lightboxCounter').textContent = (currentLightboxIndex + 1) + ' / ' + GALLERY_ITEMS.length;
  }

  function openLightbox(index) {
    renderLightbox(index);
    if (!lightboxModal) return;
    lightboxModal.classList.add('is-open');
    lightboxModal.setAttribute('aria-hidden', 'false');
    setScrollLocked(true);
  }

  document.querySelectorAll('.gallery-item').forEach(function (item) {
    item.addEventListener('click', function () {
      openLightbox(parseInt(item.getAttribute('data-gal-index'), 10) || 0);
    });
  });

  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');
  if (lbPrev) lbPrev.addEventListener('click', function () { renderLightbox(currentLightboxIndex - 1); });
  if (lbNext) lbNext.addEventListener('click', function () { renderLightbox(currentLightboxIndex + 1); });

  /* Close Modals helper */
  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
    const anyOpen = document.querySelector('.modal.is-open, .mobile-drawer.is-open');
    if (!anyOpen) setScrollLocked(false);
  }

  document.querySelectorAll('[data-close-modal]').forEach(function (el) {
    el.addEventListener('click', function () {
      closeModal(el.getAttribute('data-close-modal'));
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal('roomModal');
      closeModal('lightboxModal');
      setDrawerOpen(false);
    } else if (lightboxModal && lightboxModal.classList.contains('is-open')) {
      if (e.key === 'ArrowRight') renderLightbox(currentLightboxIndex + 1);
      if (e.key === 'ArrowLeft') renderLightbox(currentLightboxIndex - 1);
    }
  });

  /* -------------------- 6. Single Click-to-Load Video Embed -------------------- */
  const playVideoBtn = document.getElementById('playVideoBtn');
  const videoFacade = document.getElementById('videoFacade');
  if (playVideoBtn && videoFacade) {
    playVideoBtn.addEventListener('click', function () {
      const iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(CONFIG.youtubeVideoId) + '?autoplay=1&rel=0';
      iframe.title = 'Video Suasana Aurelia Stay';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.loading = 'lazy';
      videoFacade.innerHTML = '';
      videoFacade.appendChild(iframe);
    });
  }

  /* -------------------- 7. Testimonial Slider -------------------- */
  const track = document.getElementById('testimonialTrack');
  const dotsWrap = document.getElementById('sliderDots');
  const slides = track ? Array.prototype.slice.call(track.children) : [];

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    slides.forEach(function (_, idx) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'slider-dot' + (idx === currentSlide ? ' is-active' : '');
      b.setAttribute('aria-label', 'Slide ' + (idx + 1));
      b.addEventListener('click', function () { goToSlide(idx); });
      dotsWrap.appendChild(b);
    });
  }

  function goToSlide(idx) {
    if (!slides.length || !track) return;
    currentSlide = (idx + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
    if (dotsWrap) {
      Array.prototype.slice.call(dotsWrap.children).forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === currentSlide);
      });
    }
  }

  buildDots();
  const prevSlideBtn = document.getElementById('prevSlideBtn');
  const nextSlideBtn = document.getElementById('nextSlideBtn');
  if (prevSlideBtn) prevSlideBtn.addEventListener('click', function () { goToSlide(currentSlide - 1); });
  if (nextSlideBtn) nextSlideBtn.addEventListener('click', function () { goToSlide(currentSlide + 1); });

  // Basic touch swipe for testimonial slider
  const viewport = document.getElementById('testimonialViewport');
  if (viewport) {
    let startX = 0;
    viewport.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    viewport.addEventListener('touchend', function (e) {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 45) goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
    }, { passive: true });
  }

  /* -------------------- 8. FAQ Accordion -------------------- */
  document.querySelectorAll('.faq-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const item = trigger.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');

      document.querySelectorAll('.faq-item').forEach(function (other) {
        other.classList.remove('is-open');
        const t = other.querySelector('.faq-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* -------------------- 9. Reservation Inquiry Form Validation -> WhatsApp -------------------- */
  const form = document.getElementById('inquiryForm');
  const fCheckin = document.getElementById('fCheckin');
  const fCheckout = document.getElementById('fCheckout');

  // Set sensible default dates (tomorrow -> 2 nights later)
  function formatDateISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }
  if (fCheckin && fCheckout) {
    const today = new Date();
    const d1 = new Date(today);
    d1.setDate(d1.getDate() + 1);
    const d2 = new Date(today);
    d2.setDate(d2.getDate() + 3);
    fCheckin.min = formatDateISO(today);
    fCheckout.min = formatDateISO(d1);
    fCheckin.value = formatDateISO(d1);
    fCheckout.value = formatDateISO(d2);
  }

  function setFieldError(fieldName, message) {
    const wrapper = document.querySelector('[data-field="' + fieldName + '"]');
    if (!wrapper) return;
    wrapper.classList.toggle('has-error', Boolean(message));
    const err = wrapper.querySelector('.field-error');
    if (err) err.textContent = message || '';
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const dict = I18N[currentLang];
      let valid = true;

      const nameVal = document.getElementById('fName').value.trim();
      const phoneVal = document.getElementById('fPhone').value.replace(/[^\d+]/g, '');
      const checkinVal = fCheckin.value;
      const checkoutVal = fCheckout.value;
      const roomVal = document.getElementById('fRoom').value;
      const guestsVal = parseInt(document.getElementById('fGuests').value, 10);
      const notesVal = document.getElementById('fNotes').value.trim();

      if (nameVal.length < 2) {
        setFieldError('name', dict.err_name);
        valid = false;
      } else setFieldError('name', '');

      const digits = phoneVal.replace(/\D/g, '');
      if (digits.length < 9 || digits.length > 15) {
        setFieldError('phone', dict.err_phone);
        valid = false;
      } else setFieldError('phone', '');

      if (!checkinVal) {
        setFieldError('checkin', dict.err_checkin);
        valid = false;
      } else setFieldError('checkin', '');

      if (!checkoutVal || (checkinVal && checkoutVal <= checkinVal)) {
        setFieldError('checkout', dict.err_checkout);
        valid = false;
      } else setFieldError('checkout', '');

      if (isNaN(guestsVal) || guestsVal < 1 || guestsVal > 12) {
        setFieldError('guests', dict.err_guests);
        valid = false;
      } else setFieldError('guests', '');

      if (!valid) return;

      const msgLines = currentLang === 'id'
        ? [
            'Halo Aurelia Stay, saya ingin menanyakan ketersediaan:',
            '- Nama: ' + nameVal,
            '- No. WA: ' + phoneVal,
            '- Pilihan: ' + roomVal,
            '- Check-in: ' + checkinVal,
            '- Check-out: ' + checkoutVal,
            '- Tamu: ' + guestsVal + ' orang',
            notesVal ? '- Catatan: ' + notesVal : ''
          ]
        : [
            'Hello Aurelia Stay, I would like to inquire about availability:',
            '- Name: ' + nameVal,
            '- WhatsApp: ' + phoneVal,
            '- Room/Package: ' + roomVal,
            '- Check-in: ' + checkinVal,
            '- Check-out: ' + checkoutVal,
            '- Guests: ' + guestsVal,
            notesVal ? '- Notes: ' + notesVal : ''
          ];

      const waUrl = buildWaUrl(msgLines.filter(Boolean).join('\n'));
      const feedback = document.getElementById('formFeedback');
      const feedbackText = document.getElementById('formFeedbackText');
      const waLink = document.getElementById('formWaLink');

      if (feedbackText) feedbackText.textContent = dict.form_ok;
      if (waLink) waLink.href = waUrl;
      if (feedback) feedback.classList.add('is-visible');
    });
  }

  /* -------------------- 10. Scroll Reveal (Compositor Only) -------------------- */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-anim');
    const io = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  }

  /* -------------------- Init -------------------- */
  applyLanguage(currentLang);
})();
