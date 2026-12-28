/**
 * Puri Aksara Resort — Pure Vanilla JavaScript
 * Handles bilingual ID/EN switching (including editorial HTML italic emphasis),
 * smooth scrolling, mobile drawer, 10-photo Lightbox, video facade,
 * testimonial slider with counter, FAQ accordion, scroll reveal, and form validation.
 */
(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     1. Complete Bilingual Translations (Default: 'id', Switchable: 'en')
     -------------------------------------------------------------------------- */
  var TRANSLATIONS = {
    id: {
      meta_title: 'Puri Aksara Resort Ubud – Hotel Butik & Vila Kolam Pribadi',
      meta_desc:
        'Nikmati ketenangan menginap di Puri Aksara Resort Ubud, Bali. Suite taman dan vila kolam pribadi dengan arsitektur tropis serta layanan concierge 24 jam.',
      skip_link: 'Lewati ke konten utama',
      nav_about: 'Tentang',
      nav_suites: 'Akomodasi',
      nav_why: 'Keunggulan',
      nav_gallery: 'Galeri',
      nav_packages: 'Paket',
      nav_reviews: 'Testimoni',
      nav_faq: 'FAQ',
      nav_contact: 'Kontak',
      nav_cta: 'Reservasi',

      hero_kicker: 'Sayan, Ubud · Bali · 18 Residence Privat',
      hero_title_html: 'Seni Ketenangan di <em>Tepi Lembah</em> Sayan',
      hero_subtitle:
        'Dirancang dengan keheningan arsitektur kayu jati tua dan batu alam Bali, setiap suite taman dan vila kolam pribadi menghadirkan tempat pulang yang intim jauh dari keramaian.',
      hero_cta_primary: 'Pesan Sekarang',
      hero_cta_secondary: 'Telusuri Suite & Vila',
      fact_units: 'Suite & Vila Privat',
      fact_checkin: 'Check-in & Check-out WITA',
      fact_concierge: 'Layanan Concierge & Butler',
      fact_location: 'Menuju Pusat Seni Ubud',

      about_eyebrow: 'Tentang Puri Aksara',
      about_title_html: 'Harmoni <em>Kerajinan Lokal</em> dan Kenyamanan Modern',
      fig_about: 'Fig. 01 — Paviliun Kedatangan Kayu Jati & Batu Travertine, Sayan',
      about_p1:
        'Berdiri sejak 2018 di lereng hijau Desa Sayan, Puri Aksara Resort lahir dari keyakinan bahwa kemewahan sejati adalah ruang, waktu, dan keheningan. Kami membatasi kapasitas hanya delapan belas hunian agar setiap tamu merasakan privasi penuh ditemani suara aliran sungai di lembah.',
      about_p2:
        'Seluruh paviliun dikerjakan oleh pengrajin ukir Gianyar menggunakan kayu jati daur ulang, batu padas paras, dan anyaman rotan alami, berpadu dengan standar kenyamanan tidur hotel butik kelas dunia.',
      about_meta_1: 'Berdiri 2018',
      about_meta_2: 'Arsitektur Berkelanjutan',
      about_meta_3: 'Garansi Tarif Langsung Terbaik',

      suites_eyebrow: 'Koleksi Hunian',
      suites_title_html: 'Suite &amp; Vila dalam <em>Proporsi Tenang</em>',
      suites_lead:
        'Setiap unit dilengkapi ranjang linen organik, teras pribadi menghadap taman atau lembah, minibar herbal harian, serta sarapan sesuai pesanan untuk dua tamu.',
      room1_meta: '01 · 52 m² · 2 Tamu · Pemandangan Taman',
      room1_title: 'Garden Terrace Suite',
      room1_desc:
        'Ruang istirahat bernuansa panel kayu jati hangat dengan kamar mandi batu teraso dan pintu kaca geser yang terbuka langsung ke beranda taman tropis pribadi.',
      room1_price: 'Rp 2.850.000',
      room2_meta: '02 · 96 m² · 2–3 Tamu · Kolam Renang Privat',
      room2_title: 'Sayan Private Pool Villa',
      room2_desc:
        'Vila berdinding batu vulkanik dengan kolam renang pribadi sepanjang tujuh meter, dek berjemur kayu ulin, serta bak berendam batu alam di ruang terbuka.',
      room2_price: 'Rp 4.350.000',
      room3_meta: '03 · 130 m² · 4 Tamu · 2 Kamar Tidur',
      room3_title: 'Heritage Bale Residence',
      room3_desc:
        'Hunian dua kamar tidur beratap anyaman tradisional dengan ranjang kanopi kayu jati berukir, ruang duduk keluarga terbuka, dan akses taman privat menuju area spa.',
      room3_price: 'Rp 5.400.000',
      per_night: '/ malam',
      room_cta: 'Pilih Suite',

      srv1_title: 'Restoran Farm-to-Table',
      srv1_desc: 'Hidangan Nusantara dan kontemporer berbahan panen organik petani lokal Bali.',
      srv2_title: 'Spa & Pemandian Bunga',
      srv2_desc: 'Terapi pijat tradisional Bali menggunakan minyak esensial kemboja dan cendana.',
      srv3_title: 'Yoga Pagi Lembah',
      srv3_desc: 'Sesi peregangan dan pernapasan setiap pukul 07.00 WITA tanpa biaya tambahan.',
      srv4_title: 'Antar-Jemput Bandara',
      srv4_desc: 'Penjemputan pribadi dari Bandara Ngurah Rai dengan kendaraan nyaman ber-AC.',

      why_eyebrow: 'Keistimewaan Resor',
      why_title_html: 'Mengapa Tamu Memilih <em>Keheningan</em> Kami',
      fig_why: 'Fig. 02 — Bersantap Malam di Paviliun Lembah Sayan',
      why_intro:
        'Kami membangun pengalaman menginap yang jauh dari keramaian wisata massal, berfokus pada detail arsitektur, ketenangan akustik, dan layanan personal.',
      why1_title: 'Privasi Tinggi di Kawasan Lembah Sayan',
      why1_desc:
        'Jarak antarhunian dirancang berjauhan di balik taman penyangga alami agar suasana tetap hening sepanjang hari.',
      why2_title: 'Kuliner Segar Tanpa Pengawet',
      why2_desc:
        'Sarapan disajikan sesuai pesanan dengan pilihan menu halal, nabati, dan kopi arabika Kintamani seduh segar.',
      why3_title: 'Fleksibilitas Waktu & Pembatalan Jelas',
      why3_desc:
        'Pemesanan langsung mendapatkan prioritas check-in awal dan pembatalan gratis hingga 7 hari sebelum kedatangan.',
      why4_title: 'Kurasi Pengalaman Budaya Lokal',
      why4_desc:
        'Tim concierge kami mengatur kelas membatik, tur bersepeda pedesaan, hingga kunjungan galeri seni Ubud secara privat.',

      gallery_eyebrow: 'Arsip Visual',
      gallery_title_html: 'Galeri <em>Ruang &amp; Suasana</em> Resor',
      gallery_lead:
        'Klik bingkai foto mana saja untuk membuka tampilan layar penuh dalam galeri Lightbox beserta seluruh 10 dokumentasi ruang kami.',
      gal_cap_1: 'Fig. 06 — Paviliun Spa & Pemandian Bunga Kemboja',
      gal_cap_2: 'Fig. 07 — Teras Lounge & Minuman Sore',
      gal_cap_3: 'Fig. 08 — Kolam Infinity Menghadap Lembah',
      gal_cap_4: 'Fig. 10 — Suite Kanopi & Ruang Baca Pribadi',
      gallery_view_all: 'Buka Seluruh 10 Foto di Lightbox',

      video_eyebrow: 'Film Resor',
      video_title: 'Ketenangan Fajar di Atas Kanopi Sayan',
      video_desc:
        'Saksikan cuplikan singkat kabut pagi di lembah hijau Ubud, area kolam infinity, dan ketenangan jalur taman tropis kami.',
      video_play: 'Putar Film Suasana Ubud',

      pkg_eyebrow: 'Paket & Penawaran',
      pkg_title_html: 'Tarif Kurasi untuk <em>Setiap Perjalanan</em>',
      pkg_lead:
        'Seluruh tarif sudah termasuk pajak dan layanan 21%, sarapan harian, serta akses penuh fasilitas kesehatan resor.',
      pkg1_tag: '2 Malam · Garden Suite',
      pkg1_name: 'Retret Tenang Ubud',
      pkg1_price: 'Rp 5.450.000',
      pkg1_per: '/ paket (2 orang)',
      pkg1_f1: '2 malam di Garden Terrace Suite',
      pkg1_f2: 'Sarapan organik harian untuk 2 tamu',
      pkg1_f3: '1x pijat relaksasi Bali 60 menit',
      pkg1_f4: 'Minuman penyambut & buah segar lokal',
      pkg1_f5: 'Akses kelas yoga pagi lembah',

      pkg2_tag: '3 Malam · Private Pool Villa',
      pkg2_name: 'Vila Romantis Bulan Madu',
      pkg2_price: 'Rp 12.200.000',
      pkg2_per: '/ paket (2 orang)',
      pkg2_f1: '3 malam di Sayan Private Pool Villa',
      pkg2_f2: 'Sarapan apung di kolam pribadi atau restoran',
      pkg2_f3: '1x makan malam romantis di tepi lembah',
      pkg2_f4: 'Ritual spa & pemandian bunga pasangan',
      pkg2_f5: 'Antar-jemput bandara PP gratis',

      pkg3_tag: '4 Malam · Heritage Residence',
      pkg3_name: 'Liburan Keluarga Eksklusif',
      pkg3_price: 'Rp 19.800.000',
      pkg3_per: '/ paket (4 orang)',
      pkg3_f1: '4 malam di Heritage Bale Residence (2 kamar)',
      pkg3_f2: 'Sarapan harian untuk 4 anggota keluarga',
      pkg3_f3: 'Tur privat desa & persawahan Sayan',
      pkg3_f4: '1x jamuan makan malam keluarga Nusantara',
      pkg3_f5: 'Penjemputan bandara dengan mobil keluarga',
      pkg_cta: 'Pesan Paket Ini',

      rev_eyebrow: 'Catatan Tamu',
      rev1_quote:
        '“Kami menginap 3 malam di Sayan Private Pool Villa untuk merayakan ulang tahun pernikahan. Suasananya sangat tenang—hanya terdengar suara aliran air dan burung pagi. Staf concierge bahkan menyiapkan makan malam kejutan tepat di teras vila kami.”',
      rev1_meta: 'Jakarta · Sayan Private Pool Villa · Oktober 2026',
      rev2_quote:
        '“Sebagai arsitek, saya sangat menghargai detail kayu jati dan batu paras yang digunakan di Puri Aksara. Pencahayaan kamar di malam hari terasa hangat tanpa silau, dan sarapan bubur ayam serta kopi Kintamani-nya selalu menjadi momen terbaik setiap pagi.”',
      rev2_meta: 'Prinsipal Studio Ruang, Surabaya · Garden Terrace Suite · September 2026',
      rev3_quote:
        '“Lokasi resor dekat dengan pusat seni Ubud namun terasa tersembunyi di hutan tropis. Proses penjemputan dari bandara berjalan tepat waktu dan staf sangat sigap membantu kebutuhan menu bebas gluten untuk anak kami.”',
      rev3_meta: 'Singapura · Heritage Bale Residence · Agustus 2026',
      rev4_quote:
        '“Spa batu alam di tepi kolam teratai benar-benar memulihkan lelah setelah perjalanan panjang. Rasio staf terhadap tamu membuat pelayanan terasa sangat personal tanpa mengganggu privasi kami.”',
      rev4_meta: 'Bandung · Retret Tenang 2 Malam · November 2026',

      faq_eyebrow: 'Informasi Tamu',
      faq_title_html: 'Pertanyaan yang Sering <em>Diajukan</em>',
      faq_lead:
        'Jika Anda memiliki permintaan khusus terkait akses kursi roda, perayaan privat, atau penjemputan dari area lain di Bali, hubungi tim reservasi kami.',
      faq1_q: 'Pukul berapa jadwal check-in dan check-out di Puri Aksara Resort?',
      faq1_a:
        'Waktu check-in dimulai pukul 14.00 WITA dan check-out hingga pukul 12.00 WITA. Tamu yang memesan langsung melalui situs ini mendapatkan prioritas check-in lebih awal atau check-out terlambat sesuai ketersediaan kamar.',
      faq2_q: 'Apakah tersedia layanan antar-jemput dari Bandara Ngurah Rai?',
      faq2_a:
        'Ya, kami menyediakan layanan antar-jemput privat ber-AC dengan waktu tempuh sekitar 75–90 menit menuju Ubud. Layanan ini sudah gratis untuk pemesanan Paket Bulan Madu dan Paket Keluarga, atau dapat dipesan terpisah.',
      faq3_q: 'Apakah restoran menyediakan pilihan menu halal dan vegetarian?',
      faq3_a:
        'Tentu. Seluruh bahan unggas dan daging di dapur kami bersertifikat halal dan diproses terpisah. Kami juga menyediakan beragam pilihan menu vegan, bebas gluten, serta makanan pendamping anak sesuai permintaan.',
      faq4_q: 'Bagaimana kebijakan pembatalan atau perubahan tanggal menginap?',
      faq4_a:
        'Pembatalan atau perubahan jadwal dapat dilakukan secara gratis hingga 7 hari sebelum tanggal kedatangan (kecuali musim puncak libur akhir tahun). Pembatalan kurang dari 7 hari dikenakan biaya satu malam pertama.',
      faq5_q: 'Apakah anak-anak diperbolehkan menginap dan tersedia tempat tidur tambahan?',
      faq5_a:
        'Ya, kami ramah keluarga. Anak di bawah usia 6 tahun menginap gratis dengan berbagi ranjang yang tersedia. Tempat tidur tambahan (extra bed) tersedia di Private Pool Villa dan Heritage Bale Residence dengan biaya Rp 550.000 per malam termasuk sarapan.',

      contact_eyebrow: 'Concierge & Reservasi',
      contact_title_html: 'Rencanakan <em>Persinggahan</em> Anda di Ubud',
      contact_lead:
        'Isi formulir di bawah untuk memeriksa ketersediaan unit secara cepat atau hubungi meja concierge kami langsung melalui WhatsApp.',
      contact_info_heading: 'Meja Concierge & Lokasi',
      contact_addr_label: 'Alamat Resor',
      contact_wa_label: 'WhatsApp & Telepon',
      contact_email_label: 'Surel Reservasi',
      contact_social_label: 'Media Sosial',

      form_heading: 'Formulir Permintaan Ketersediaan',
      form_name_label: 'Nama Lengkap *',
      form_name_ph: 'Contoh: Raka Pratama',
      form_email_label: 'Alamat Email *',
      form_email_ph: 'nama@email.com',
      form_phone_label: 'Nomor WhatsApp *',
      form_phone_ph: '+62 812 xxxx xxxx',
      form_unit_label: 'Pilihan Kamar atau Paket *',
      form_unit_default: '-- Pilih akomodasi atau paket --',
      form_opt_1: 'Garden Terrace Suite',
      form_opt_2: 'Sayan Private Pool Villa',
      form_opt_3: 'Heritage Bale Residence',
      form_opt_4: 'Paket Retret Tenang (2 Malam)',
      form_opt_5: 'Paket Bulan Madu Vila (3 Malam)',
      form_opt_6: 'Paket Keluarga Eksklusif (4 Malam)',
      form_checkin_label: 'Tanggal Check-in *',
      form_checkout_label: 'Tanggal Check-out *',
      form_msg_label: 'Catatan atau Permintaan Khusus',
      form_msg_ph: 'Tulis jumlah tamu, preferensi tempat tidur, atau permintaan penjemputan...',
      form_submit: 'Kirim Permintaan Ketersediaan',

      err_name: 'Mohon masukkan nama lengkap Anda (minimal 2 karakter).',
      err_email: 'Mohon masukkan alamat email yang valid.',
      err_phone: 'Mohon masukkan nomor WhatsApp atau telepon yang valid (minimal 9 digit).',
      err_unit: 'Silakan pilih jenis kamar atau paket menginap.',
      err_checkin: 'Silakan pilih tanggal check-in.',
      err_checkout: 'Tanggal check-out harus setelah tanggal check-in.',
      form_success_title: 'Permintaan reservasi Anda telah siap dikirim.',
      form_success_body:
        'Terima kasih, {name}. Tim reservasi kami menanggapi permintaan untuk {unit} ({checkin} s.d. {checkout}) dalam 15 menit pada jam operasional.',
      form_success_wa: 'Kirim Ringkasan Ini Langsung via WhatsApp',

      footer_tagline: 'Sayan Valley Sanctuary · Ubud, Bali',
      footer_about_heading: 'Filosofi Kami',
      footer_desc:
        'Hotel butik dan vila kolam pribadi di lembah hijau Sayan, Ubud, Bali. Menghadirkan ketenangan arsitektur tropis dan layanan personal.',
      footer_nav_heading: 'Tautan Halaman',
      footer_hours_heading: 'Jam Layanan',
      footer_checkin: 'Check-in: 14.00 WITA · Check-out: 12.00 WITA',
      footer_frontdesk: 'Meja Resepsionis & Concierge: 24 Jam',
      footer_copyright: '© 2026 Puri Aksara Resort Ubud. Seluruh hak cipta dilindungi.',
      footer_back_top: 'Kembali ke Atas',

      wa_greeting: 'Halo Puri Aksara Resort, saya ingin bertanya ketersediaan kamar.',

      alt_01: 'Kolam infinity Puri Aksara Resort di Ubud saat senja dengan pantulan lentera hangat dan hutan tropis',
      alt_02: 'Paviliun lobi terbuka Puri Aksara Resort dengan tiang kayu jati, lantai batu alam, dan pemandangan taman tropis',
      alt_03: 'Interior Garden Terrace Suite dengan ranjang jati king-size dan pintu kaca menuju taman tropis pribadi',
      alt_04: 'Vila kolam renang pribadi dengan dek kayu jati, kursi santai, dan dinding batu vulkanik dikelilingi tanaman tropis',
      alt_05: 'Restoran terbuka Puri Aksara saat senja dengan meja kayu jati, cahaya lilin, dan pemandangan lembah hijau berkabut',
      alt_06: 'Paviliun spa tropis dengan bak batu alam berisi kelopak bunga kemboja di tepi kolam teratai',
      alt_07: 'Teras lounge terbuka dengan kursi anyaman kayu dan lampu rotan di tepi perairan tropis',
      alt_08: 'Kolam renang infinity tenang memantulkan langit pagi dan pepohonan lembah tropis Ubud',
      alt_09: 'Heritage Bale Suite dengan ranjang kanopi kayu jati berukir, langit-langit anyaman bambu, dan beranda privat',
      alt_10: 'Kamar tidur suite bergaya klasik kolonial tropis dengan ranjang kanopi empat tiang dan lantai teraso'
    },

    en: {
      meta_title: 'Puri Aksara Resort Ubud – Boutique Hotel & Private Pool Villas',
      meta_desc:
        'Experience tranquil stays at Puri Aksara Resort Ubud, Bali. Garden suites and private pool villas with tropical architecture and 24-hour concierge.',
      skip_link: 'Skip to main content',
      nav_about: 'About',
      nav_suites: 'Suites',
      nav_why: 'Why Us',
      nav_gallery: 'Gallery',
      nav_packages: 'Packages',
      nav_reviews: 'Reviews',
      nav_faq: 'FAQ',
      nav_contact: 'Contact',
      nav_cta: 'Reserve',

      hero_kicker: 'Sayan, Ubud · Bali · 18 Private Residences',
      hero_title_html: 'The Art of Stillness on the <em>Sayan Valley</em> Rim',
      hero_subtitle:
        'Shaped by reclaimed teakwood and hand-dressed Balinese stone, every garden suite and private pool villa offers an intimate sanctuary far from city noise.',
      hero_cta_primary: 'Reserve Your Stay',
      hero_cta_secondary: 'Explore Suites & Villas',
      fact_units: 'Private Suites & Villas',
      fact_checkin: 'Check-in & Check-out WITA',
      fact_concierge: '24-Hour Concierge & Butler',
      fact_location: 'To Ubud Art Center',

      about_eyebrow: 'About Puri Aksara',
      about_title_html: 'Traditional <em>Balinese Craft</em> Meets Quiet Luxury',
      fig_about: 'Fig. 01 — Open-Air Teakwood & Travertine Arrival Pavilion, Sayan',
      about_p1:
        'Founded in 2018 on the verdant slopes of Sayan village, Puri Aksara Resort rests on a simple belief: true luxury is space, unhurried time, and stillness. By limiting our sanctuary to eighteen residences, every guest enjoys total privacy accompanied only by the river below.',
      about_p2:
        'Every pavilion was crafted by Gianyar artisans from reclaimed teak, carved volcanic stone, and natural woven rattan, paired with bespoke boutique sleeping comfort.',
      about_meta_1: 'Established 2018',
      about_meta_2: 'Sustainable Architecture',
      about_meta_3: 'Best Direct Rate Guarantee',

      suites_eyebrow: 'The Residences',
      suites_title_html: 'Suites &amp; Villas in <em>Unhurried Proportion</em>',
      suites_lead:
        'Each residence features organic linen bedding, a private terrace overlooking gardens or valley canopy, daily herbal minibar, and made-to-order breakfast for two.',
      room1_meta: '01 · 52 sqm · 2 Guests · Garden View',
      room1_title: 'Garden Terrace Suite',
      room1_desc:
        'Warm teak-paneled sanctuary with honed terrazzo bath and full-height glass sliding doors opening onto a private tropical garden patio.',
      room1_price: 'IDR 2,850,000',
      room2_meta: '02 · 96 sqm · 2–3 Guests · Private Plunge Pool',
      room2_title: 'Sayan Private Pool Villa',
      room2_desc:
        'Walled volcanic-stone courtyard villa featuring a seven-meter private plunge pool, ironwood sun deck, and deep outdoor stone soaking tub.',
      room2_price: 'IDR 4,350,000',
      room3_meta: '03 · 130 sqm · 4 Guests · 2 Bedrooms',
      room3_title: 'Heritage Bale Residence',
      room3_desc:
        'Two-bedroom residence beneath a woven bamboo roof with hand-carved teak canopy beds, open family lounge, and private garden path to the spa.',
      room3_price: 'IDR 5,400,000',
      per_night: '/ night',
      room_cta: 'Select Suite',

      srv1_title: 'Farm-to-Table Dining',
      srv1_desc: 'Indonesian and contemporary dishes crafted from organic Balinese harvests.',
      srv2_title: 'Stone Spa & Flower Bath',
      srv2_desc: 'Traditional Balinese massage rituals with frangipani and sandalwood oils.',
      srv3_title: 'Morning Valley Yoga',
      srv3_desc: 'Complimentary breathwork and gentle flow sessions daily at 07:00 AM.',
      srv4_title: 'Airport Transfers',
      srv4_desc: 'Private chauffeur pickup from Ngurah Rai International Airport.',

      why_eyebrow: 'Resort Distinctions',
      why_title_html: 'Why Guests Choose Our <em>Quiet Sanctuary</em>',
      fig_why: 'Fig. 02 — Candlelit Dining Above the Sayan Valley Terraces',
      why_intro:
        'We built an intimate retreat far removed from mass tourism, dedicated to architectural warmth, acoustic stillness, and personal care.',
      why1_title: 'Unmatched Seclusion in Sayan Valley',
      why1_desc:
        'Residences sit generously apart behind lush natural foliage buffers so mornings and evenings stay genuinely peaceful.',
      why2_title: 'Fresh, Preservative-Free Dining',
      why2_desc:
        'Made-to-order breakfasts with certified halal, plant-based options, and freshly brewed Kintamani arabica coffee.',
      why3_title: 'Clear & Flexible Booking Terms',
      why3_desc:
        'Direct reservations include priority early check-in and complimentary cancellation up to 7 days prior to arrival.',
      why4_title: 'Curated Cultural Experiences',
      why4_desc:
        'Our concierge arranges private batik workshops, village cycling routes, and guided visits to Ubud art galleries.',

      gallery_eyebrow: 'Visual Archive',
      gallery_title_html: 'Gallery of <em>Spaces &amp; Stillness</em>',
      gallery_lead:
        'Click any framed photograph to open the fullscreen Lightbox archive featuring all 10 curated views of our suites, villas, and grounds.',
      gal_cap_1: 'Fig. 06 — Lotus Pond Spa & Frangipani Stone Bath',
      gal_cap_2: 'Fig. 07 — Open-Air Lounge Terrace & Sunset Drinks',
      gal_cap_3: 'Fig. 08 — Dawn Reflections on the Valley Infinity Pool',
      gal_cap_4: 'Fig. 10 — Classic Canopy Suite & Reading Alcove',
      gallery_view_all: 'Open All 10 Photos in Lightbox',

      video_eyebrow: 'Resort Film',
      video_title: 'Morning Stillness Over the Sayan Canopy',
      video_desc:
        'Watch a brief glimpse of morning mist drifting over Ubud’s emerald valley terraces, infinity pools, and serene garden walkways.',
      video_play: 'Play Ubud Atmosphere Film',

      pkg_eyebrow: 'Packages & Tariffs',
      pkg_title_html: 'Curated Stays for <em>Every Journey</em>',
      pkg_lead:
        'Transparent direct tariffs inclusive of 21% tax and service, daily breakfast, and full wellness amenities.',
      pkg1_tag: '2 Nights · Garden Suite',
      pkg1_name: 'Ubud Quiet Retreat',
      pkg1_price: 'IDR 5,450,000',
      pkg1_per: '/ package (2 guests)',
      pkg1_f1: '2 nights in a Garden Terrace Suite',
      pkg1_f2: 'Daily organic breakfast for 2 guests',
      pkg1_f3: '1x 60-minute Balinese relaxation massage',
      pkg1_f4: 'Welcome herbal infusion & tropical fruit',
      pkg1_f5: 'Daily morning valley yoga access',

      pkg2_tag: '3 Nights · Private Pool Villa',
      pkg2_name: 'Honeymoon Pool Villa',
      pkg2_price: 'IDR 12,200,000',
      pkg2_per: '/ package (2 guests)',
      pkg2_f1: '3 nights in a Sayan Private Pool Villa',
      pkg2_f2: 'Floating villa breakfast or restaurant dining',
      pkg2_f3: '1x candlelit valley-view dinner for two',
      pkg2_f4: 'Couples stone spa & floral bath ritual',
      pkg2_f5: 'Complimentary round-trip airport transfer',

      pkg3_tag: '4 Nights · Heritage Residence',
      pkg3_name: 'Exclusive Family Escape',
      pkg3_price: 'IDR 19,800,000',
      pkg3_per: '/ package (4 guests)',
      pkg3_f1: '4 nights in a 2-Bedroom Heritage Bale Residence',
      pkg3_f2: 'Daily breakfast for 4 family members',
      pkg3_f3: 'Private Sayan rice-terrace & village walk',
      pkg3_f4: '1x Indonesian family tasting dinner',
      pkg3_f5: 'Private family MPV airport pickup',
      pkg_cta: 'Reserve This Package',

      rev_eyebrow: 'Guest Reflections',
      rev1_quote:
        '“We spent three nights in the Sayan Private Pool Villa for our anniversary. The stillness is remarkable—just river water and morning birdsong. The concierge even arranged a quiet candlelit dinner right on our private deck.”',
      rev1_meta: 'Jakarta · Sayan Private Pool Villa · October 2026',
      rev2_quote:
        '“As an architect, I truly appreciated the honest teak joinery and hand-dressed limestone throughout Puri Aksara. Evening room lighting is warm without glare, and the Kintamani pour-over coffee at breakfast was unforgettable.”',
      rev2_meta: 'Principal at Studio Ruang, Surabaya · Garden Terrace Suite · September 2026',
      rev3_quote:
        '“Close enough to Ubud’s galleries yet completely tucked away in tropical forest. Airport pickup ran right on time and the kitchen handled our child’s gluten-free requests effortlessly.”',
      rev3_meta: 'Singapore · Heritage Bale Residence · August 2026',
      rev4_quote:
        '“The lotus-pond stone bath completely erased our travel fatigue. Having only eighteen residences makes the service genuinely attentive without ever intruding on your privacy.”',
      rev4_meta: 'Bandung · 2-Night Quiet Retreat · November 2026',

      faq_eyebrow: 'Guest Information',
      faq_title_html: 'Frequently Asked <em>Questions</em>',
      faq_lead:
        'If you have specific needs regarding accessibility, intimate celebrations, or multi-stop Bali transfers, reach out directly to our reservation desk.',
      faq1_q: 'What are the standard check-in and check-out times?',
      faq1_a:
        'Check-in begins at 14:00 WITA (2:00 PM) and check-out is until 12:00 WITA (noon). Guests booking directly through this site receive priority early check-in or late check-out subject to availability.',
      faq2_q: 'Do you provide transfers from Ngurah Rai International Airport?',
      faq2_a:
        'Yes. Private air-conditioned chauffeur transfers take approximately 75–90 minutes to Ubud. Transfers are complimentary with our Honeymoon and Family packages or available upon request.',
      faq3_q: 'Does the restaurant offer halal and plant-based options?',
      faq3_a:
        'Yes. All poultry and meat served in our kitchen are halal-certified and prepared separately. We also offer dedicated vegan, gluten-free, and child-friendly menus on request.',
      faq4_q: 'What is your cancellation and date-modification policy?',
      faq4_a:
        'Reservations may be modified or cancelled free of charge up to 7 days before arrival (excluding peak year-end holidays). Cancellations within 7 days incur a one-night charge.',
      faq5_q: 'Are children welcome and are extra beds available?',
      faq5_a:
        'Yes, families are warmly welcome. Children under 6 stay complimentary when sharing existing bedding. Rollaway extra beds are available in Pool Villas and Heritage Residences for IDR 550,000 per night including breakfast.',

      contact_eyebrow: 'Concierge & Reservations',
      contact_title_html: 'Plan Your <em>Sanctuary Stay</em> in Ubud',
      contact_lead:
        'Complete the form below to check availability promptly or reach our private concierge desk directly on WhatsApp.',
      contact_info_heading: 'Concierge Desk & Location',
      contact_addr_label: 'Resort Address',
      contact_wa_label: 'WhatsApp & Phone',
      contact_email_label: 'Reservation Email',
      contact_social_label: 'Social Media',

      form_heading: 'Availability Inquiry Form',
      form_name_label: 'Full Name *',
      form_name_ph: 'e.g., Raka Pratama',
      form_email_label: 'Email Address *',
      form_email_ph: 'name@email.com',
      form_phone_label: 'WhatsApp Number *',
      form_phone_ph: '+62 812 xxxx xxxx',
      form_unit_label: 'Preferred Suite or Package *',
      form_unit_default: '-- Select a suite or package --',
      form_opt_1: 'Garden Terrace Suite',
      form_opt_2: 'Sayan Private Pool Villa',
      form_opt_3: 'Heritage Bale Residence',
      form_opt_4: 'Ubud Quiet Retreat (2 Nights)',
      form_opt_5: 'Honeymoon Pool Villa (3 Nights)',
      form_opt_6: 'Exclusive Family Escape (4 Nights)',
      form_checkin_label: 'Check-in Date *',
      form_checkout_label: 'Check-out Date *',
      form_msg_label: 'Notes or Special Requests',
      form_msg_ph: 'Share guest count, bedding preference, or airport pickup details...',
      form_submit: 'Send Availability Request',

      err_name: 'Please enter your full name (at least 2 characters).',
      err_email: 'Please enter a valid email address.',
      err_phone: 'Please enter a valid phone or WhatsApp number (at least 9 digits).',
      err_unit: 'Please select a suite or stay package.',
      err_checkin: 'Please choose your check-in date.',
      err_checkout: 'Check-out date must be after the check-in date.',
      form_success_title: 'Your reservation inquiry is ready.',
      form_success_body:
        'Thank you, {name}. Our concierge desk responds to inquiries for {unit} ({checkin} to {checkout}) within 15 minutes during service hours.',
      form_success_wa: 'Send This Inquiry Summary via WhatsApp',

      footer_tagline: 'Sayan Valley Sanctuary · Ubud, Bali',
      footer_about_heading: 'Our Philosophy',
      footer_desc:
        'Boutique hotel and private pool villas on the green rim of Sayan Valley, Ubud, Bali. Tropical architectural calm with personal service.',
      footer_nav_heading: 'Site Links',
      footer_hours_heading: 'Service Hours',
      footer_checkin: 'Check-in: 14:00 WITA · Check-out: 12:00 WITA',
      footer_frontdesk: 'Front Desk & Concierge: 24 Hours',
      footer_copyright: '© 2026 Puri Aksara Resort Ubud. All rights reserved.',
      footer_back_top: 'Back to Top',

      wa_greeting: 'Hello Puri Aksara Resort, I would like to inquire about room availability.',

      alt_01: 'Puri Aksara Resort infinity pool in Ubud at twilight reflecting warm lantern light and tropical forest',
      alt_02: 'Open-air lobby pavilion at Puri Aksara Resort with teak pillars, travertine stone floor, and palm views',
      alt_03: 'Garden Terrace Suite bedroom with king-size teak bed and glass doors opening to a private tropical garden',
      alt_04: 'Private Pool Villa courtyard featuring a teak sun deck, loungers, volcanic stone walls, and tropical foliage',
      alt_05: 'Open-air valley restaurant at dusk with teak dining tables, warm candlelight, and misty green terraces',
      alt_06: 'Tropical spa pavilion with carved stone soaking tub filled with frangipani petals beside a lotus pond',
      alt_07: 'Open-air sunset lounge terrace with woven rattan lighting and timber seating overlooking calm water',
      alt_08: 'Tranquil infinity pool reflecting dawn clouds and lush Ubud valley trees',
      alt_09: 'Heritage Bale Residence bedroom with carved four-poster teak canopy bed and woven bamboo ceiling',
      alt_10: 'Classic tropical suite bedroom featuring a four-poster canopy bed and honed terrazzo tile flooring'
    }
  };

  /* All 10 Unique Resort Photographs for Lightbox */
  var GALLERY_PHOTOS = [
    {
      src: 'assets/images/hotel-01.webp',
      captionId: 'Kolam Infinity & Paviliun Utama Saat Senja — Puri Aksara Resort',
      captionEn: 'Main Pavilion & Infinity Pool at Twilight — Puri Aksara Resort'
    },
    {
      src: 'assets/images/hotel-02.webp',
      captionId: 'Paviliun Lobi Terbuka Kayu Jati & Batu Travertine',
      captionEn: 'Open-Air Teakwood & Travertine Lobby Pavilion'
    },
    {
      src: 'assets/images/hotel-03.webp',
      captionId: 'Garden Terrace Suite dengan Teras Taman Tropis Privat',
      captionEn: 'Garden Terrace Suite Opening to a Private Tropical Patio'
    },
    {
      src: 'assets/images/hotel-04.webp',
      captionId: 'Sayan Private Pool Villa dengan Dek Kayu Ulin & Kolam 7 Meter',
      captionEn: 'Sayan Private Pool Villa with Ironwood Sun Deck & 7m Plunge Pool'
    },
    {
      src: 'assets/images/hotel-05.webp',
      captionId: 'Restoran Farm-to-Table Menghadap Lembah Hijau Sayan',
      captionEn: 'Valley-Edge Farm-to-Table Restaurant at Dusk'
    },
    {
      src: 'assets/images/hotel-06.webp',
      captionId: 'Paviliun Spa Batu Alam & Pemandian Bunga Kemboja di Tepi Teratai',
      captionEn: 'Lotus Pond Spa Pavilion & Frangipani Stone Bath'
    },
    {
      src: 'assets/images/hotel-07-balcony.webp',
      captionId: 'Teras Lounge Terbuka untuk Minuman Sore & Teh Rempah',
      captionEn: 'Open-Air Lounge Terrace for Sunset Refreshments & Herbal Tea'
    },
    {
      src: 'assets/images/hotel-08.webp',
      captionId: 'Refleksi Fajar di Kolam Infinity Lembah Ubud',
      captionEn: 'Dawn Reflections Along the Ubud Valley Infinity Pool'
    },
    {
      src: 'assets/images/hotel-09.webp',
      captionId: 'Heritage Bale Residence dengan Ranjang Kanopi Jati Berukir',
      captionEn: 'Heritage Bale Residence with Hand-Carved Teak Canopy Bed'
    },
    {
      src: 'assets/images/hotel-10.webp',
      captionId: 'Suite Kanopi Klasik & Ruang Istirahat Terang Alami',
      captionEn: 'Classic Canopy Suite with Natural Daylight & Terrazzo Floors'
    }
  ];

  var currentLang = 'id';
  try {
    var savedLang = localStorage.getItem('puri_aksara_lang');
    if (savedLang === 'en' || savedLang === 'id') {
      currentLang = savedLang;
    }
  } catch (e) {
    currentLang = 'id';
  }

  /* --------------------------------------------------------------------------
     2. Language Switching (ID <-> EN)
     -------------------------------------------------------------------------- */
  function applyLanguage(lang, animate) {
    currentLang = lang === 'en' ? 'en' : 'id';
    var dict = TRANSLATIONS[currentLang];

    if (animate) {
      document.body.classList.add('is-lang-transitioning');
    }

    document.documentElement.lang = currentLang;
    document.title = dict.meta_title;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.meta_desc);
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', dict.meta_title);
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', dict.meta_desc);

    var textNodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textNodes.length; i++) {
      var el = textNodes[i];
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    }

    var htmlNodes = document.querySelectorAll('[data-i18n-html]');
    for (var h = 0; h < htmlNodes.length; h++) {
      var hEl = htmlNodes[h];
      var hKey = hEl.getAttribute('data-i18n-html');
      if (dict[hKey] !== undefined) {
        hEl.innerHTML = dict[hKey];
      }
    }

    var placeholderNodes = document.querySelectorAll('[data-i18n-placeholder]');
    for (var j = 0; j < placeholderNodes.length; j++) {
      var pEl = placeholderNodes[j];
      var pKey = pEl.getAttribute('data-i18n-placeholder');
      if (dict[pKey] !== undefined) {
        pEl.setAttribute('placeholder', dict[pKey]);
      }
    }

    var altNodes = document.querySelectorAll('[data-i18n-alt]');
    for (var k = 0; k < altNodes.length; k++) {
      var aEl = altNodes[k];
      var aKey = aEl.getAttribute('data-i18n-alt');
      if (dict[aKey] !== undefined) {
        aEl.setAttribute('alt', dict[aKey]);
      }
    }

    var langButtons = document.querySelectorAll('.lang-btn[data-lang]');
    for (var b = 0; b < langButtons.length; b++) {
      var btn = langButtons[b];
      var isActive = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }

    var waFab = document.getElementById('whatsapp-fab');
    if (waFab) {
      waFab.href = 'https://wa.me/628113980880?text=' + encodeURIComponent(dict.wa_greeting);
    }

    updateLightboxCaption();

    try {
      localStorage.setItem('puri_aksara_lang', currentLang);
    } catch (e) {
      /* ignore storage restriction */
    }

    if (animate) {
      window.setTimeout(function () {
        document.body.classList.remove('is-lang-transitioning');
      }, 190);
    }
  }

  /* --------------------------------------------------------------------------
     3. Header, Mobile Menu, Smooth Scroll & Back to Top
     -------------------------------------------------------------------------- */
  var header = document.getElementById('site-header');
  var mobileToggle = document.getElementById('mobile-menu-toggle');
  var mobileDrawer = document.getElementById('mobile-nav-drawer');
  var backToTopBtn = document.getElementById('back-to-top');

  function setMobileMenu(open) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      mobileDrawer.hidden = false;
      window.requestAnimationFrame(function () {
        mobileDrawer.classList.add('is-open');
      });
    } else {
      mobileDrawer.classList.remove('is-open');
      window.setTimeout(function () {
        if (!mobileDrawer.classList.contains('is-open')) {
          mobileDrawer.hidden = true;
        }
      }, 220);
    }
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', function () {
      var isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    var mobileLinks = mobileDrawer.querySelectorAll('a');
    for (var m = 0; m < mobileLinks.length; m++) {
      mobileLinks[m].addEventListener('click', function () {
        setMobileMenu(false);
      });
    }
  }

  function smoothScrollToTarget(targetSelector) {
    var targetEl = document.querySelector(targetSelector);
    if (!targetEl) return;
    var headerOffset = header ? header.offsetHeight + 8 : 74;
    var elementTop = targetEl.getBoundingClientRect().top + window.pageYOffset;
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: Math.max(0, elementTop - headerOffset),
      behavior: reducedMotion ? 'auto' : 'smooth'
    });
  }

  document.addEventListener('click', function (event) {
    var anchor = event.target.closest('a[href^="#"]');
    if (!anchor) return;
    var href = anchor.getAttribute('href');
    if (href && href.length > 1 && document.querySelector(href)) {
      event.preventDefault();
      setMobileMenu(false);
      smoothScrollToTarget(href);
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function () {
      var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  var navLinks = document.querySelectorAll('.main-nav .nav-link');
  var observedSections = [];
  for (var n = 0; n < navLinks.length; n++) {
    var secId = navLinks[n].getAttribute('href');
    var secEl = secId ? document.querySelector(secId) : null;
    if (secEl) observedSections.push({ link: navLinks[n], section: secEl });
  }

  function handleScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle('is-scrolled', y > 40);
    }
    if (backToTopBtn) {
      backToTopBtn.hidden = y < 440;
    }

    var scrollMark = y + (header ? header.offsetHeight + 80 : 140);
    var activeFound = null;
    for (var s = 0; s < observedSections.length; s++) {
      var item = observedSections[s];
      if (item.section.offsetTop <= scrollMark) {
        activeFound = item.link;
      }
    }
    for (var l = 0; l < navLinks.length; l++) {
      navLinks[l].classList.toggle('is-active', navLinks[l] === activeFound);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* --------------------------------------------------------------------------
     4. Scroll Reveal Observer
     -------------------------------------------------------------------------- */
  var revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            entries[i].target.classList.add('is-revealed');
            observer.unobserve(entries[i].target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    for (var r = 0; r < revealItems.length; r++) {
      revealObserver.observe(revealItems[r]);
    }
  } else {
    for (var r2 = 0; r2 < revealItems.length; r2++) {
      revealItems[r2].classList.add('is-revealed');
    }
  }

  /* --------------------------------------------------------------------------
     5. Interactive 10-Photo Lightbox
     -------------------------------------------------------------------------- */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxCounter = document.getElementById('lightbox-counter');
  var lightboxClose = document.getElementById('lightbox-close');
  var lightboxPrev = document.getElementById('lightbox-prev');
  var lightboxNext = document.getElementById('lightbox-next');
  var activePhotoIndex = 0;
  var lastFocusedEl = null;

  function updateLightboxCaption() {
    if (!lightbox || lightbox.hidden) return;
    var photo = GALLERY_PHOTOS[activePhotoIndex];
    if (!photo) return;
    var caption = currentLang === 'en' ? photo.captionEn : photo.captionId;
    lightboxImg.src = photo.src;
    lightboxImg.alt = caption;
    lightboxCaption.textContent = caption;
    lightboxCounter.textContent = (activePhotoIndex + 1) + ' / ' + GALLERY_PHOTOS.length;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    lastFocusedEl = document.activeElement;
    activePhotoIndex = ((index % GALLERY_PHOTOS.length) + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    lightbox.hidden = false;
    document.body.classList.add('is-lightbox-open');
    updateLightboxCaption();
    window.requestAnimationFrame(function () {
      lightbox.classList.add('is-visible');
      if (lightboxClose) lightboxClose.focus();
    });
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove('is-visible');
    document.body.classList.remove('is-lightbox-open');
    window.setTimeout(function () {
      lightbox.hidden = true;
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        lastFocusedEl.focus();
      }
    }, 220);
  }

  function stepLightbox(delta) {
    activePhotoIndex = (activePhotoIndex + delta + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length;
    updateLightboxCaption();
  }

  var galleryTriggers = document.querySelectorAll('[data-lightbox-index]');
  for (var g = 0; g < galleryTriggers.length; g++) {
    galleryTriggers[g].addEventListener('click', function () {
      var idx = parseInt(this.getAttribute('data-lightbox-index'), 10);
      openLightbox(isNaN(idx) ? 0 : idx);
    });
  }

  var openFullGalleryBtn = document.getElementById('open-full-gallery');
  if (openFullGalleryBtn) {
    openFullGalleryBtn.addEventListener('click', function () {
      openLightbox(0);
    });
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', function () { stepLightbox(-1); });
  if (lightboxNext) lightboxNext.addEventListener('click', function () { stepLightbox(1); });

  var backdrop = document.querySelector('[data-lightbox-close]');
  if (backdrop) backdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      if (lightbox && !lightbox.hidden) {
        closeLightbox();
      } else if (mobileToggle && mobileToggle.getAttribute('aria-expanded') === 'true') {
        setMobileMenu(false);
      }
    } else if (lightbox && !lightbox.hidden) {
      if (event.key === 'ArrowLeft') stepLightbox(-1);
      if (event.key === 'ArrowRight') stepLightbox(1);
    }
  });

  if (lightbox) {
    var touchStartX = 0;
    lightbox.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener('touchend', function (e) {
      var diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 45) {
        stepLightbox(diff < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  /* --------------------------------------------------------------------------
     6. External Video Embed Facade (Max 1 Embed)
     -------------------------------------------------------------------------- */
  var videoFacade = document.getElementById('video-facade');
  var videoWrapper = document.getElementById('video-embed-wrapper');
  if (videoFacade && videoWrapper) {
    videoFacade.addEventListener('click', function () {
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/Zyiz_oHQXfU?autoplay=1&rel=0';
      iframe.title = currentLang === 'en' ? 'Ubud Bali Resort Aerial Film' : 'Video Suasana Resor Ubud Bali';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      videoWrapper.innerHTML = '';
      videoWrapper.appendChild(iframe);
    });
  }

  /* --------------------------------------------------------------------------
     7. Testimonial Slider with Counter
     -------------------------------------------------------------------------- */
  var track = document.getElementById('testimonial-track');
  var slides = document.querySelectorAll('.testimonial-slide');
  var dots = document.querySelectorAll('.slider-dot');
  var sliderCountEl = document.getElementById('slider-count');
  var prevBtn = document.getElementById('testimonial-prev');
  var nextBtn = document.getElementById('testimonial-next');
  var currentSlide = 0;
  var sliderTimer = null;

  function goToSlide(index) {
    if (!track || !slides.length) return;
    currentSlide = ((index % slides.length) + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
    if (sliderCountEl) {
      sliderCountEl.textContent = '0' + (currentSlide + 1) + ' / 0' + slides.length;
    }
    for (var d = 0; d < dots.length; d++) {
      var active = d === currentSlide;
      dots[d].classList.toggle('is-active', active);
      dots[d].setAttribute('aria-selected', active ? 'true' : 'false');
    }
  }

  function startSliderAutoplay() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stopSliderAutoplay();
    sliderTimer = window.setInterval(function () {
      goToSlide(currentSlide + 1);
    }, 7500);
  }

  function stopSliderAutoplay() {
    if (sliderTimer) {
      window.clearInterval(sliderTimer);
      sliderTimer = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      goToSlide(currentSlide - 1);
      startSliderAutoplay();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      goToSlide(currentSlide + 1);
      startSliderAutoplay();
    });
  }
  for (var dIdx = 0; dIdx < dots.length; dIdx++) {
    dots[dIdx].addEventListener('click', function () {
      var idx = parseInt(this.getAttribute('data-slide'), 10);
      goToSlide(isNaN(idx) ? 0 : idx);
      startSliderAutoplay();
    });
  }

  var testimonialSection = document.getElementById('testimoni');
  if (testimonialSection) {
    testimonialSection.addEventListener('mouseenter', stopSliderAutoplay);
    testimonialSection.addEventListener('mouseleave', startSliderAutoplay);
    startSliderAutoplay();
  }

  /* --------------------------------------------------------------------------
     8. FAQ Accordion
     -------------------------------------------------------------------------- */
  var faqTriggers = document.querySelectorAll('.faq-trigger');
  for (var f = 0; f < faqTriggers.length; f++) {
    faqTriggers[f].addEventListener('click', function () {
      var expanded = this.getAttribute('aria-expanded') === 'true';
      var panelId = this.getAttribute('aria-controls');
      var panel = panelId ? document.getElementById(panelId) : null;
      this.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      if (panel) {
        panel.classList.toggle('is-open', !expanded);
      }
    });
  }

  /* --------------------------------------------------------------------------
     9. Suite / Package Quick-Select into Contact Form
     -------------------------------------------------------------------------- */
  var stayButtons = document.querySelectorAll('.select-stay-btn');
  var unitSelect = document.getElementById('guest-unit');
  var nameInput = document.getElementById('guest-name');

  for (var sb = 0; sb < stayButtons.length; sb++) {
    stayButtons[sb].addEventListener('click', function () {
      var val = this.getAttribute('data-stay-value');
      if (unitSelect && val) {
        unitSelect.value = val;
        unitSelect.classList.remove('is-invalid');
        var errUnit = document.getElementById('err-unit');
        if (errUnit) errUnit.textContent = '';
      }
      smoothScrollToTarget('#kontak');
      window.setTimeout(function () {
        if (nameInput) nameInput.focus();
      }, 450);
    });
  }

  /* --------------------------------------------------------------------------
     10. Contact / Reservation Form Validation
     -------------------------------------------------------------------------- */
  var form = document.getElementById('inquiry-form');
  var checkinInput = document.getElementById('checkin-date');
  var checkoutInput = document.getElementById('checkout-date');
  var feedbackBox = document.getElementById('form-feedback');

  var todayIso = new Date().toISOString().split('T')[0];
  if (checkinInput) checkinInput.setAttribute('min', todayIso);
  if (checkoutInput) checkoutInput.setAttribute('min', todayIso);

  if (checkinInput && checkoutInput) {
    checkinInput.addEventListener('change', function () {
      if (checkinInput.value) {
        checkoutInput.setAttribute('min', checkinInput.value);
      }
    });
  }

  function setFieldError(inputEl, errId, message) {
    var errEl = document.getElementById(errId);
    if (inputEl) inputEl.classList.toggle('is-invalid', Boolean(message));
    if (errEl) errEl.textContent = message || '';
  }

  if (form) {
    var inputs = form.querySelectorAll('input, select, textarea');
    for (var inp = 0; inp < inputs.length; inp++) {
      inputs[inp].addEventListener('input', function () {
        this.classList.remove('is-invalid');
        var fieldWrap = this.closest('.form-field');
        var errSpan = fieldWrap ? fieldWrap.querySelector('.field-error') : null;
        if (errSpan) errSpan.textContent = '';
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var dict = TRANSLATIONS[currentLang];

      var emailInput = document.getElementById('guest-email');
      var phoneInput = document.getElementById('guest-phone');
      var messageInput = document.getElementById('guest-message');

      var nameVal = nameInput ? nameInput.value.trim() : '';
      var emailVal = emailInput ? emailInput.value.trim() : '';
      var phoneVal = phoneInput ? phoneInput.value.trim() : '';
      var unitVal = unitSelect ? unitSelect.value : '';
      var checkinVal = checkinInput ? checkinInput.value : '';
      var checkoutVal = checkoutInput ? checkoutInput.value : '';
      var msgVal = messageInput ? messageInput.value.trim() : '';

      var isValid = true;

      if (nameVal.length < 2) {
        setFieldError(nameInput, 'err-name', dict.err_name);
        isValid = false;
      } else {
        setFieldError(nameInput, 'err-name', '');
      }

      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!emailRegex.test(emailVal)) {
        setFieldError(emailInput, 'err-email', dict.err_email);
        isValid = false;
      } else {
        setFieldError(emailInput, 'err-email', '');
      }

      var phoneDigits = phoneVal.replace(/\D/g, '');
      if (phoneDigits.length < 9 || phoneDigits.length > 15) {
        setFieldError(phoneInput, 'err-phone', dict.err_phone);
        isValid = false;
      } else {
        setFieldError(phoneInput, 'err-phone', '');
      }

      if (!unitVal) {
        setFieldError(unitSelect, 'err-unit', dict.err_unit);
        isValid = false;
      } else {
        setFieldError(unitSelect, 'err-unit', '');
      }

      if (!checkinVal) {
        setFieldError(checkinInput, 'err-checkin', dict.err_checkin);
        isValid = false;
      } else {
        setFieldError(checkinInput, 'err-checkin', '');
      }

      if (!checkoutVal || (checkinVal && checkoutVal <= checkinVal)) {
        setFieldError(checkoutInput, 'err-checkout', dict.err_checkout);
        isValid = false;
      } else {
        setFieldError(checkoutInput, 'err-checkout', '');
      }

      if (!isValid) {
        if (feedbackBox) feedbackBox.hidden = true;
        var firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var bodyMsg = dict.form_success_body
        .replace('{name}', nameVal)
        .replace('{unit}', unitVal)
        .replace('{checkin}', checkinVal)
        .replace('{checkout}', checkoutVal);

      var waText =
        (currentLang === 'en'
          ? 'Hello Puri Aksara Resort, I would like to inquire about availability:\n'
          : 'Halo Puri Aksara Resort, saya ingin menanyakan ketersediaan:\n') +
        '- Name: ' + nameVal + '\n' +
        '- Email: ' + emailVal + '\n' +
        '- WhatsApp: ' + phoneVal + '\n' +
        '- Unit/Package: ' + unitVal + '\n' +
        '- Check-in: ' + checkinVal + '\n' +
        '- Check-out: ' + checkoutVal +
        (msgVal ? '\n- Notes: ' + msgVal : '');

      if (feedbackBox) {
        feedbackBox.innerHTML = '';
        var titleEl = document.createElement('strong');
        titleEl.textContent = dict.form_success_title;
        var descEl = document.createElement('p');
        descEl.style.margin = '6px 0 4px';
        descEl.textContent = bodyMsg;
        var waLink = document.createElement('a');
        waLink.className = 'form-feedback-wa';
        waLink.target = '_blank';
        waLink.rel = 'noopener noreferrer';
        waLink.href = 'https://wa.me/628113980880?text=' + encodeURIComponent(waText);
        waLink.textContent = dict.form_success_wa;

        feedbackBox.appendChild(titleEl);
        feedbackBox.appendChild(descEl);
        feedbackBox.appendChild(waLink);
        feedbackBox.hidden = false;
      }
    });
  }

  /* --------------------------------------------------------------------------
     11. Initialize Language Switchers & Default State
     -------------------------------------------------------------------------- */
  var allLangBtns = document.querySelectorAll('.lang-btn[data-lang]');
  for (var lb = 0; lb < allLangBtns.length; lb++) {
    allLangBtns[lb].addEventListener('click', function () {
      var targetLang = this.getAttribute('data-lang');
      if (targetLang && targetLang !== currentLang) {
        applyLanguage(targetLang, true);
      }
    });
  }

  applyLanguage(currentLang, false);
})();
