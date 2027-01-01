/* ==========================================================================
   Dapur Kalandra — Vanilla JavaScript (Zero Dependencies)
   Konfigurasi cepat dapat diubah pada objek CONFIG di bawah ini.
   ========================================================================== */
(function () {
  'use strict';

  var CONFIG = {
    brandName: 'Dapur Kalandra',
    whatsappNumber: '6281234567890', // Ganti dengan nomor WhatsApp bisnis (format 62...)
    youtubeVideoId: 'dQw4w9WgXcQ'   // Ganti dengan ID video YouTube profil restoran Anda
  };

  /* -------------------- Bilingual UI Text Dictionary -------------------- */
  var I18N = {
    id: {
      page_title: 'Dapur Kalandra — Restoran & Kafe Kontemporer | Contoh Demo',
      skip_link: 'Lewati ke konten utama',
      nav_about: 'Tentang',
      nav_menu: 'Menu',
      nav_packages: 'Paket',
      nav_spaces: 'Ruang',
      nav_gallery: 'Galeri',
      nav_contact: 'Kontak',
      nav_reserve: 'Reservasi',
      drawer_meta: 'Jl. Kemang Utara No. 48, Jakarta Selatan (alamat contoh) · Setiap hari 08.00–22.00 WIB',

      hero_badge: 'Restoran & Kafe',
      hero_location_meta: 'Jakarta Selatan (contoh)',
      hero_headline: 'Rasa <em>hangat</em> dari meja tenang.',
      hero_sub: 'Hidangan Nusantara modern yang dimasak perlahan dengan rempah segar, dipadukan bar kopi seduh tangan dalam ruang beraksen batu alam dan linen lembut.',
      hero_cta_primary: 'Reservasi Meja',
      hero_cta_secondary: 'Lihat Daftar Menu',
      hero_cap_title: 'Sudut Jendela Utama',
      hero_cap_sub: 'Kopi pagi & makan malam intim',

      strip_hours_label: 'Jam Operasional',
      strip_hours_val: '08.00 – 22.00 WIB',
      strip_cap_label: 'Kapasitas Ruang (Contoh)',
      strip_cap_val: '68 Kursi · 3 Area',
      strip_kitchen_label: 'Menu Utama',
      strip_kitchen_val: 'Nusantara & Kopi Spesialti',
      strip_halal_label: 'Status Dapur (Contoh)',
      strip_halal_val: 'No Pork · No Lard',

      about_rail_tag: 'Tentang & Keunggulan',
      about_rail_note: 'Filosofi dapur yang merawat bahan musiman tanpa tergesa-gesa.',
      about_title: 'Masakan yang menghormati waktu, ruang yang mengajak berbincang.',
      about_body: 'Dapur Kalandra lahir dari keinginan menghadirkan meja makan yang sederhana namun presisi. Kami memadukan bumbu ulek harian dari pasar lokal dengan teknik pemanggangan modern, disajikan bersama seduhan kopi Nusantara dan teh botani.',
      adv_1_title: 'Rempah Segar Harian',
      adv_1_desc: 'Setiap bumbu dasar diolah langsung tiap pagi tanpa pasta instan agar aroma alami tetap hidup.',
      adv_2_title: 'Bar Kopi Terkurasi',
      adv_2_desc: 'Biji kopi single-origin sangrai lokal yang dipasangkan dengan kudapan manis buatan dapur sendiri.',
      adv_3_title: 'Bahan Transparan',
      adv_3_desc: 'Informasi alergen, tingkat kepedasan, dan opsi nabati tertera jelas pada setiap hidangan.',
      adv_4_title: 'Ritme Pelayanan Tenang',
      adv_4_desc: 'Jarak meja lapang dan pencahayaan hangat untuk makan keluarga, kerja santai, hingga jamuan privat.',
      about_fig_caption: 'Ruang Komunal & Akses Teras Taman',
      about_fig_meta: 'Berdiri 2023 (data contoh)',

      menu_rail_tag: 'Menu & Detail',
      menu_rail_note: 'Pilih salah satu hidangan untuk melihat komposisi, porsi, kepedasan, dan rekomendasi minuman.',
      sample_price_note: '* Seluruh harga pada demo ini merupakan contoh.',
      menu_title: 'Menu makanan pilihan.',
      filter_all: 'Semua',
      filter_starter: 'Pembuka',
      filter_main: 'Hidangan Utama',
      filter_dessert: 'Penutup',
      menu_inspect: 'Detail',
      popular_label: 'Favorit',

      spec_portion: 'Porsi',
      spec_spice: 'Tingkat Kepedasan',
      spec_allergen: 'Informasi Alergen',
      spec_addon: 'Pilihan Tambahan',
      pairing_prefix: 'Rekomendasi pasangan: ',
      spotlight_cta: 'Tanya Ketersediaan Menu',

      drinks_rail_tag: 'Bar Minuman',
      drinks_rail_note: 'Seduhan kopi spesialti, teh botani hangat, dan minuman segar tanpa alkohol.',
      drinks_title: 'Dari espresso pagi hingga seduhan sore.',
      drinks_note: '* Ukuran standar 250 ml (panas) / 330 ml (dingin). Pilihan susu oat tersedia (+Rp12.000 contoh).',

      pack_rail_tag: 'Paket & Promo',
      pack_rail_note: 'Pilihan bundel makan bersama dan penawaran musiman (seluruh angka adalah contoh).',
      pack_title: 'Bundel meja untuk berbagi tanpa repot memilih.',
      pack_cta: 'Tanya Paket Ini',
      p1_badge: 'Hari Kerja',
      p1_name: 'Makan Siang Tenang',
      p1_unit: 'per orang (harga contoh)',
      p1_f1: '1 hidangan utama pilihan',
      p1_f2: '1 pembuka porsi personal',
      p1_f3: 'Es teh botani atau kopi hitam',
      p1_terms: 'Senin–Jumat, 11.30–14.30 WIB. Berlaku makan di tempat.',
      p2_badge: 'Paling Diminati',
      p2_name: 'Jamuan Berdua',
      p2_unit: 'untuk 2 orang (harga contoh)',
      p2_f1: '1 pembuka berbagi & roti panggang',
      p2_f2: '2 hidangan utama unggulan',
      p2_f3: '1 penutup plum & 2 minuman pilihan',
      p2_terms: 'Berlaku setiap hari, disarankan reservasi lebih awal.',
      p3_badge: 'Keluarga',
      p3_name: 'Meja Akhir Pekan',
      p3_unit: 'untuk 4 orang (harga contoh)',
      p3_f1: '2 piring pembuka komunal',
      p3_f2: '4 hidangan utama & nasi daun jeruk',
      p3_f3: '1 teko teh melati & 2 penutup',
      p3_terms: 'Sabtu–Minggu, 10.00–21.00 WIB. Tidak dapat digabung promo lain.',
      promo_title: 'Promo Contoh: Kopi Pagi Potongan 20%',
      promo_desc: 'Pukul 08.00–10.30 WIB setiap hari kerja · Periode contoh 1–31 Maret 2027 · Makan di tempat',
      promo_cta: 'Klaim via Reservasi',

      space_rail_tag: 'Suasana & Area',
      space_rail_note: 'Tiga karakter ruang untuk ritme pagi, siang, dan malam.',
      space_title: 'Pilih sudut yang sesuai dengan rencana Anda.',
      space_desc: 'Dari meja sofa beludru plum di ruang utama hingga teras taman terbuka yang menghadap pepohonan hijau, setiap area diatur dengan akustik nyaman dan pencahayaan hangat.',
      z1_name: 'Indoor Utama',
      z1_cap: '36 kursi',
      z1_desc: 'Ruang ber-AC dengan sofa plum, meja travertine, dan colokan daya di sisi dinding untuk makan santai atau kerja ringan.',
      z2_name: 'Teras Taman',
      z2_cap: '20 kursi',
      z2_desc: 'Area semi-terbuka teduh dengan sirkulasi udara alami, cocok untuk kopi sore dan pertemuan kasual.',
      z3_name: 'Ruang Privat',
      z3_cap: '12 kursi',
      z3_desc: 'Meja walnut panjang berpintu kaca untuk makan malam keluarga, rapat kecil, atau perayaan ulang tahun intim.',

      fac_rail_tag: 'Fasilitas',
      fac_rail_note: 'Kenyamanan praktis untuk kunjungan pribadi maupun rombongan.',
      fac_title: 'Fasilitas lengkap yang siap menyambut.',
      fac_1_t: 'Wi-Fi Cepat',
      fac_1_d: 'Jaringan stabil untuk tamu yang bekerja santai di area indoor.',
      fac_2_t: 'Parkir Nyaman',
      fac_2_d: 'Area parkir mobil dan motor di halaman depan (kapasitas contoh).',
      fac_3_t: 'Ramah Keluarga',
      fac_3_d: 'Tersedia kursi anak dan ruang duduk lapang untuk rombongan.',
      fac_4_t: 'Akses Mudah',
      fac_4_d: 'Jalur landai menuju pintu utama dan area toilet lantai dasar.',
      fac_5_t: 'Pembayaran Non-Tunai',
      fac_5_d: 'Menerima QRIS, kartu debit, kartu kredit, serta tunai.',
      fac_6_t: 'Mushola Bersih',
      fac_6_d: 'Ruang ibadah tenang lengkap dengan tempat wudu terpisah.',

      gal_rail_tag: 'Galeri & Video',
      gal_rail_note: '6 foto pilihan dalam format WebP ringan. Klik foto untuk membuka tampilan penuh.',
      gal_title: 'Sekilas suasana, piring, dan seduhan kami.',
      vid_tag: '1 Video Embed',
      vid_title: 'Di Balik Dapur & Bar Kopi',
      vid_desc: 'Klik tombol putar untuk memuat video eksternal contoh (YouTube) tanpa membebani kecepatan awal halaman.',
      vid_note: 'Tautan ID video dapat diganti di assets/js/script.js.',

      cat_tag: 'Catering & Acara',
      cat_title: 'Bawa hangatnya Dapur Kalandra ke acara Anda.',
      cat_desc: 'Melayani jamuan kantor, lamaran, makan malam privat, hingga prasmanan kecil dengan kurasi menu yang dapat disesuaikan.',
      cat_1_t: 'Prasmanan Intim',
      cat_1_p: 'Mulai Rp225.000/tamu',
      cat_1_d: 'Untuk 15–40 tamu (contoh). Termasuk 2 pembuka, 3 hidangan utama, pendamping, dan 2 minuman.',
      cat_2_t: 'Kotak Jamuan Kantor',
      cat_2_p: 'Mulai Rp88.000/kotak',
      cat_2_d: 'Minimum 20 kotak (contoh). Kemasan kertas rapi ramah lingkungan, pilihan menu Nusantara modern.',
      cat_3_t: 'Sewa Ruang Privat',
      cat_3_p: 'Min. transaksi Rp3.500.000',
      cat_3_d: 'Kapasitas hingga 12 tamu di ruang kaca (contoh), durasi 3 jam dengan layanan meja penuh.',
      cat_cta: 'Minta Penawaran Catering',

      test_tag: 'Testimoni',
      test_note: 'Contoh ulasan tamu yang dapat diganti dengan testimoni asli bisnis Anda.',

      faq_tag: 'FAQ',
      faq_note: 'Pertanyaan yang paling sering ditanyakan sebelum berkunjung.',
      faq_title: 'Pertanyaan umum seputar kunjungan & pesanan.',

      res_tag: 'Reservasi & Kontak',
      res_note: 'Formulir divalidasi di browser lalu menyiapkan pesan rapi menuju WhatsApp (bukan booking real-time).',
      res_title: 'Pesan meja atau tanyakan kebutuhan acara Anda.',
      f_name_label: 'Nama lengkap *',
      f_name_ph: 'Contoh: Raka Pratama',
      f_phone_label: 'Nomor WhatsApp *',
      f_phone_ph: '081234567890',
      f_date_label: 'Tanggal kunjungan *',
      f_guests_label: 'Jumlah tamu *',
      f_area_label: 'Pilihan area *',
      f_area_opt_0: 'Pilih area duduk',
      f_area_opt_1: 'Indoor Utama',
      f_area_opt_2: 'Teras Taman',
      f_area_opt_3: 'Ruang Privat (maks. 12)',
      f_area_opt_4: 'Catering / Acara Luar',
      f_time_label: 'Perkiraan jam',
      f_notes_label: 'Catatan atau paket yang diminati',
      f_notes_ph: 'Alergi makanan, permintaan kursi anak, nama paket, atau pertanyaan lain...',
      f_submit: 'Lanjutkan ke WhatsApp',
      f_ready_title: 'Pesan siap dikirim via WhatsApp',
      f_open_wa: 'Buka WhatsApp',

      c_addr_label: 'Alamat (Contoh)',
      c_addr_val: 'Jl. Kemang Utara No. 48, Jakarta Selatan 12730',
      c_wa_label: 'WhatsApp & Telepon (Contoh)',
      c_mail_label: 'Email (Contoh)',
      c_hour_label: 'Jam Layanan',
      c_hour_val: 'Sen–Jum 08.00–22.00 · Sab–Min 08.00–23.00 WIB',
      c_maps_btn: 'Buka Petunjuk Arah',

      footer_desc: 'Restoran Nusantara modern dan bar kopi spesialti. Seluruh nama, harga, ulasan, dan alamat pada situs ini adalah data contoh.',
      footer_nav_h: 'Navigasi',
      footer_visit_h: 'Kunjungan',
      footer_copy: '© 2026 Dapur Kalandra. Contoh website demo — ganti seluruh konten dengan identitas bisnis Anda.',
      footer_demo_note: 'Data contoh · Tanpa booking otomatis',

      err_name: 'Mohon isi nama lengkap minimal 2 huruf.',
      err_phone: 'Mohon masukkan nomor WhatsApp yang valid (9–15 digit).',
      err_date: 'Mohon pilih tanggal kunjungan.',
      err_guests: 'Jumlah tamu harus antara 1 sampai 50 orang.',
      err_area: 'Mohon pilih area duduk atau layanan.',
      wa_greeting: 'Halo Dapur Kalandra, saya ingin mengajukan permintaan reservasi/pertanyaan:',
      inquiry_prefill: 'Saya tertarik dengan: '
    },

    en: {
      page_title: 'Dapur Kalandra — Contemporary Restaurant & Cafe | Sample Demo',
      skip_link: 'Skip to main content',
      nav_about: 'About',
      nav_menu: 'Menu',
      nav_packages: 'Packages',
      nav_spaces: 'Spaces',
      nav_gallery: 'Gallery',
      nav_contact: 'Contact',
      nav_reserve: 'Reserve',
      drawer_meta: 'Jl. Kemang Utara No. 48, South Jakarta (sample address) · Daily 08:00–22:00 WIB',

      hero_badge: 'Restaurant & Cafe',
      hero_location_meta: 'South Jakarta (sample)',
      hero_headline: 'Warm <em>flavor</em> from a calm table.',
      hero_sub: 'Modern Indonesian plates slow-cooked with fresh market spices, paired with hand-poured specialty coffee inside a stone and soft-linen room.',
      hero_cta_primary: 'Reserve a Table',
      hero_cta_secondary: 'Explore the Menu',
      hero_cap_title: 'Main Window Corner',
      hero_cap_sub: 'Morning coffee & intimate dinner',

      strip_hours_label: 'Opening Hours',
      strip_hours_val: '08:00 – 22:00 WIB',
      strip_cap_label: 'Seating Capacity (Sample)',
      strip_cap_val: '68 Seats · 3 Areas',
      strip_kitchen_label: 'Signature Fare',
      strip_kitchen_val: 'Indonesian & Specialty Coffee',
      strip_halal_label: 'Kitchen Policy (Sample)',
      strip_halal_val: 'No Pork · No Lard',

      about_rail_tag: 'About & Highlights',
      about_rail_note: 'A kitchen philosophy shaped by seasonal produce and patience.',
      about_title: 'Cooking that respects time, rooms made for conversation.',
      about_body: 'Dapur Kalandra started from a simple goal: unhurried dining with precise craft. We pair freshly ground daily spice pastes with modern roasting and braising, served alongside Indonesian single-origin coffee and botanical teas.',
      adv_1_title: 'Daily Fresh Spices',
      adv_1_desc: 'Every base paste is ground each morning with zero instant packets so natural aroma stays bright.',
      adv_2_title: 'Curated Coffee Bar',
      adv_2_desc: 'Locally roasted single-origin beans matched with in-house tarts and afternoon pastries.',
      adv_3_title: 'Ingredient Clarity',
      adv_3_desc: 'Allergen notes, spice levels, and plant-based options are clearly listed for every dish.',
      adv_4_title: 'Unhurried Service',
      adv_4_desc: 'Generous table spacing and warm lighting for family meals, quiet workdays, and private dinners.',
      about_fig_caption: 'Communal Table & Courtyard Access',
      about_fig_meta: 'Established 2023 (sample data)',

      menu_rail_tag: 'Menu & Details',
      menu_rail_note: 'Select any dish below to inspect its portion size, spice level, allergens, and drink pairing.',
      sample_price_note: '* All prices shown in this demo are sample values.',
      menu_title: 'Selected kitchen plates.',
      filter_all: 'All',
      filter_starter: 'Starters',
      filter_main: 'Mains',
      filter_dessert: 'Desserts',
      menu_inspect: 'Details',
      popular_label: 'Popular',

      spec_portion: 'Portion',
      spec_spice: 'Spice Level',
      spec_allergen: 'Allergen Note',
      spec_addon: 'Optional Add-on',
      pairing_prefix: 'Recommended pairing: ',
      spotlight_cta: 'Ask About This Dish',

      drinks_rail_tag: 'Beverage Bar',
      drinks_rail_note: 'Specialty coffee brews, warm botanical teas, and zero-proof signatures.',
      drinks_title: 'From morning espresso to afternoon pours.',
      drinks_note: '* Standard serving 250 ml (hot) / 330 ml (iced). Oat milk option available (+Rp12,000 sample).',

      pack_rail_tag: 'Packages & Promos',
      pack_rail_note: 'Shared table bundles and seasonal offers (all figures are illustrative samples).',
      pack_title: 'Table bundles made for effortless sharing.',
      pack_cta: 'Inquire Package',
      p1_badge: 'Weekdays',
      p1_name: 'Calm Lunch Set',
      p1_unit: 'per person (sample price)',
      p1_f1: '1 main course of choice',
      p1_f2: '1 personal starter plate',
      p1_f3: 'Iced botanical tea or black coffee',
      p1_terms: 'Monday–Friday, 11:30–14:30 WIB. Dine-in only.',
      p2_badge: 'Most Popular',
      p2_name: 'Table for Two',
      p2_unit: 'for 2 guests (sample price)',
      p2_f1: '1 shared starter & warm flatbread',
      p2_f2: '2 signature main courses',
      p2_f3: '1 plum tart dessert & 2 drinks',
      p2_terms: 'Available daily; early table request recommended.',
      p3_badge: 'Family',
      p3_name: 'Weekend Table',
      p3_unit: 'for 4 guests (sample price)',
      p3_f1: '2 communal starter platters',
      p3_f2: '4 main courses & lime-leaf rice',
      p3_f3: '1 jasmine tea pot & 2 desserts',
      p3_terms: 'Saturday–Sunday, 10:00–21:00 WIB. Cannot combine with other promos.',
      promo_title: 'Sample Promo: 20% Off Morning Coffee',
      promo_desc: '08:00–10:30 WIB on weekdays · Sample period March 1–31, 2027 · Dine-in only',
      promo_cta: 'Request via Reservation',

      space_rail_tag: 'Atmosphere & Areas',
      space_rail_note: 'Three distinct rooms tailored for morning, lunch, and evening.',
      space_title: 'Choose the corner that fits your plans.',
      space_desc: 'From deep plum velvet banquettes inside to a breezy garden courtyard, each zone balances comfortable acoustics with natural light.',
      z1_name: 'Main Indoor',
      z1_cap: '36 seats',
      z1_desc: 'Air-conditioned room with plum banquettes, travertine tables, and wall outlets for relaxed meals or light work.',
      z2_name: 'Garden Terrace',
      z2_cap: '20 seats',
      z2_desc: 'Shaded semi-outdoor seating surrounded by greenery, ideal for afternoon pour-overs and casual catch-ups.',
      z3_name: 'Private Room',
      z3_cap: '12 seats',
      z3_desc: 'Glass-enclosed walnut communal table for family dinners, small briefings, or intimate celebrations.',

      fac_rail_tag: 'Facilities',
      fac_rail_note: 'Everyday conveniences for solo visits and group dining.',
      fac_title: 'Thoughtful amenities ready on arrival.',
      fac_1_t: 'Fast Wi-Fi',
      fac_1_d: 'Reliable connection for guests working quietly indoors.',
      fac_2_t: 'Easy Parking',
      fac_2_d: 'On-site car and motorbike parking spaces (sample capacity).',
      fac_3_t: 'Family Friendly',
      fac_3_d: 'High chairs and spacious seating for multi-generation tables.',
      fac_4_t: 'Accessible Entry',
      fac_4_d: 'Step-free ramp access into the main dining room and ground-floor restroom.',
      fac_5_t: 'Cashless Payments',
      fac_5_d: 'QRIS, debit cards, credit cards, and cash accepted.',
      fac_6_t: 'Prayer Room',
      fac_6_d: 'Quiet prayer room equipped with separate ablution space.',

      gal_rail_tag: 'Gallery & Video',
      gal_rail_note: '6 curated lightweight WebP photographs. Click any photo to open full view.',
      gal_title: 'Glimpses of our rooms, plates, and pours.',
      vid_tag: '1 Video Embed',
      vid_title: 'Inside the Kitchen & Coffee Bar',
      vid_desc: 'Press play to load a sample external YouTube video without slowing initial page speed.',
      vid_note: 'Replace the video ID anytime inside assets/js/script.js.',

      cat_tag: 'Catering & Events',
      cat_title: 'Bring Dapur Kalandra to your gathering.',
      cat_desc: 'From office luncheons and engagements to private dinners and small buffets with customizable seasonal menus.',
      cat_1_t: 'Intimate Buffet',
      cat_1_p: 'From Rp225,000/guest',
      cat_1_d: 'For 15–40 guests (sample). Includes 2 starters, 3 mains, sides, and 2 beverages.',
      cat_2_t: 'Executive Lunch Box',
      cat_2_p: 'From Rp88,000/box',
      cat_2_d: 'Minimum 20 boxes (sample). Eco-conscious paper packaging with modern Indonesian sets.',
      cat_3_t: 'Private Room Hire',
      cat_3_p: 'Min. spend Rp3,500,000',
      cat_3_d: 'Up to 12 guests in our glass dining room (sample), 3-hour slot with dedicated table service.',
      cat_cta: 'Request Catering Quote',

      test_tag: 'Testimonials',
      test_note: 'Sample guest reviews you can replace with verified reviews from your own customers.',

      faq_tag: 'FAQ',
      faq_note: 'Quick answers before your visit or group order.',
      faq_title: 'Common questions about visits & bookings.',

      res_tag: 'Reservation & Contact',
      res_note: 'Validated in your browser and prepared as a clean WhatsApp message (not live real-time booking).',
      res_title: 'Reserve a table or share your event inquiry.',
      f_name_label: 'Full name *',
      f_name_ph: 'Example: Raka Pratama',
      f_phone_label: 'WhatsApp number *',
      f_phone_ph: '081234567890',
      f_date_label: 'Visit date *',
      f_guests_label: 'Number of guests *',
      f_area_label: 'Preferred area *',
      f_area_opt_0: 'Select seating or service',
      f_area_opt_1: 'Main Indoor',
      f_area_opt_2: 'Garden Terrace',
      f_area_opt_3: 'Private Room (max. 12)',
      f_area_opt_4: 'Catering / Off-site Event',
      f_time_label: 'Preferred time',
      f_notes_label: 'Notes or package of interest',
      f_notes_ph: 'Dietary notes, high chair request, package name, or questions...',
      f_submit: 'Continue to WhatsApp',
      f_ready_title: 'Your message is ready for WhatsApp',
      f_open_wa: 'Open WhatsApp',

      c_addr_label: 'Address (Sample)',
      c_addr_val: 'Jl. Kemang Utara No. 48, South Jakarta 12730',
      c_wa_label: 'WhatsApp & Phone (Sample)',
      c_mail_label: 'Email (Sample)',
      c_hour_label: 'Service Hours',
      c_hour_val: 'Mon–Fri 08:00–22:00 · Sat–Sun 08:00–23:00 WIB',
      c_maps_btn: 'Open Directions',

      footer_desc: 'Contemporary Indonesian restaurant and specialty coffee bar. All names, prices, reviews, and address details on this site are sample data.',
      footer_nav_h: 'Navigation',
      footer_visit_h: 'Visit',
      footer_copy: '© 2026 Dapur Kalandra. Demo website — replace all content with your business identity.',
      footer_demo_note: 'Sample data · Non-automated booking',

      err_name: 'Please enter a full name (at least 2 characters).',
      err_phone: 'Please enter a valid WhatsApp number (9–15 digits).',
      err_date: 'Please choose your preferred visit date.',
      err_guests: 'Guest count must be between 1 and 50.',
      err_area: 'Please select a seating area or service.',
      wa_greeting: 'Hello Dapur Kalandra, I would like to submit a reservation/inquiry:',
      inquiry_prefill: 'I am interested in: '
    }
  };

  /* -------------------- Structured Data (Sample) -------------------- */
  var MENU_ITEMS = [
    {
      id: 'iga-rendang',
      cat: 'main',
      popular: true,
      price: 'Rp148.000',
      image: 'assets/images/dish-rendang-iga.webp',
      spice: 2,
      idCopy: {
        name: 'Iga Rendang Kalandra',
        desc: 'Iga sapi dimasak perlahan delapan jam dalam reduksi santan dan rempah Sumatra, disajikan bersama puree singkong lembut dan acar bawang merah.',
        portion: '1–2 orang (320 gr)',
        spiceLabel: 'Sedang',
        allergen: 'Mengandung kelapa & wijen',
        addon: 'Nasi daun jeruk (+Rp18.000)',
        pairing: 'Es Kopi Tonik Jeruk',
        badge: 'Menu Unggulan'
      },
      enCopy: {
        name: 'Kalandra Rendang Short Rib',
        desc: 'Eight-hour braised beef short rib glazed in Sumatran spice reduction, plated over silky cassava puree with pickled shallots.',
        portion: '1–2 guests (320 g)',
        spiceLabel: 'Medium',
        allergen: 'Contains coconut & sesame',
        addon: 'Lime-leaf steamed rice (+Rp18,000)',
        pairing: 'Iced Citrus Espresso Tonic',
        badge: 'House Signature'
      }
    },
    {
      id: 'pasta-udang-matah',
      cat: 'main',
      popular: true,
      price: 'Rp124.000',
      image: 'assets/images/dish-pasta-sambal.webp',
      spice: 3,
      idCopy: {
        name: 'Pasta Pita Udang Sambal Matah',
        desc: 'Pasta pita buatan dapur ditumis bersama udang panggang, tomat ceri panggang, remah bawang goreng, dan minyak sambal matah aromatik.',
        portion: '1 orang (260 gr)',
        spiceLabel: 'Cukup Pedas',
        allergen: 'Kerang, gluten & telur',
        addon: 'Ekstra udang panggang (+Rp38.000)',
        pairing: 'Teh Melati Dingin',
        badge: 'Favorit Tamu'
      },
      enCopy: {
        name: 'Sambal Matah Prawn Ribbon Pasta',
        desc: 'House-cut ribbon pasta tossed with seared king prawns, blistered cherry tomatoes, crispy shallots, and fragrant Balinese herb oil.',
        portion: '1 guest (260 g)',
        spiceLabel: 'Spicy',
        allergen: 'Shellfish, gluten & egg',
        addon: 'Extra seared prawns (+Rp38,000)',
        pairing: 'Chilled Jasmine Tea',
        badge: 'Guest Favorite'
      }
    },
    {
      id: 'sate-ayam-kalandra',
      cat: 'starter',
      popular: false,
      price: 'Rp64.000',
      image: 'assets/images/catering-meja-rasa.webp',
      spice: 1,
      idCopy: {
        name: 'Sate Ayam Panggang Arang',
        desc: 'Enam tusuk paha ayam marinasi ketumbar yang dipanggang arang, dilengkapi saus kacang halus sangrai dan irisan jeruk nipis.',
        portion: 'Berbagi (6 tusuk)',
        spiceLabel: 'Ringan',
        allergen: 'Mengandung kacang tanah & kedelai',
        addon: 'Lontong daun pisang (+Rp14.000)',
        pairing: 'Es Kopi Susu Gula Aren',
        badge: 'Pembuka'
      },
      enCopy: {
        name: 'Charcoal Chicken Skewers',
        desc: 'Six coriander-marinated chicken thigh skewers grilled over charcoal with roasted peanut sauce and fresh lime wedges.',
        portion: 'Sharing (6 skewers)',
        spiceLabel: 'Mild',
        allergen: 'Contains peanuts & soy',
        addon: 'Banana-leaf rice cake (+Rp14,000)',
        pairing: 'Iced Palm Sugar Latte',
        badge: 'Starter'
      }
    },
    {
      id: 'salad-kebun-kacang',
      cat: 'starter',
      popular: false,
      price: 'Rp58.000',
      image: 'assets/images/catering-meja-rasa.webp',
      spice: 0,
      idCopy: {
        name: 'Salad Kebun & Saus Wijen Sangrai',
        desc: 'Sayuran renyah musiman, tahu panggang, tempe renyah, telur setengah matang, dan siraman saus kacang wijen lembut.',
        portion: '1–2 orang (220 gr)',
        spiceLabel: 'Tidak Pedas',
        allergen: 'Kacang, kedelai & telur',
        addon: 'Roti pipih panggang (+Rp16.000)',
        pairing: 'Limun Markisa Segar',
        badge: 'Opsi Nabati'
      },
      enCopy: {
        name: 'Garden Harvest & Roasted Sesame Bowl',
        desc: 'Crisp seasonal greens, seared tofu, crunchy tempeh, soft-boiled egg, and velvety toasted sesame-peanut dressing.',
        portion: '1–2 guests (220 g)',
        spiceLabel: 'Mild / Zero',
        allergen: 'Nuts, soy & egg',
        addon: 'Charred flatbread (+Rp16,000)',
        pairing: 'Passionfruit Spritz',
        badge: 'Plant-Forward'
      }
    },
    {
      id: 'tart-plum-ara',
      cat: 'dessert',
      popular: true,
      price: 'Rp52.000',
      image: 'assets/images/drink-kopi-tonik.webp',
      spice: 0,
      idCopy: {
        name: 'Tart Buah Plum & Krim Vanila',
        desc: 'Kulit tart mentega panggang renyah dengan isian krim vanila lembut, potongan plum segar, dan taburan gula halus.',
        portion: '1 potong (140 gr)',
        spiceLabel: 'Tidak Pedas',
        allergen: 'Gluten, susu & telur',
        addon: 'Es krim vanila (+Rp18.000)',
        pairing: 'Seduhan Manual Gayo',
        badge: 'Penutup Favorit'
      },
      enCopy: {
        name: 'Plum & Vanilla Crème Tartlet',
        desc: 'Buttery crisp tart shell filled with silky vanilla cream, sliced seasonal plum, and a delicate dusting of sugar.',
        portion: '1 slice (140 g)',
        spiceLabel: 'Not spicy',
        allergen: 'Gluten, dairy & egg',
        addon: 'Vanilla bean gelato (+Rp18,000)',
        pairing: 'Gayo Pour-Over Coffee',
        badge: 'Signature Sweet'
      }
    }
  ];

  var DRINKS = [
    {
      groupId: 'Kopi Spesialti',
      groupEn: 'Specialty Coffee',
      items: [
        { idName: 'Es Kopi Tonik Jeruk', enName: 'Iced Citrus Espresso Tonic', idSub: 'Espresso ganda, air tonik, irisan jeruk kering', enSub: 'Double espresso, tonic water, dried citrus', price: 'Rp42.000', tempId: 'Dingin · 330 ml', tempEn: 'Iced · 330 ml' },
        { idName: 'Seduhan Manual Gayo', enName: 'Gayo Hand Pour-Over', idSub: 'Karakter cokelat hitam, plum, dan akhir bersih', enSub: 'Notes of dark cocoa, plum, crisp finish', price: 'Rp38.000', tempId: 'Panas / Dingin', tempEn: 'Hot / Iced' },
        { idName: 'Kopi Susu Gula Aren', enName: 'Palm Sugar House Latte', idSub: 'Espresso rumah dengan susu segar & aren pilihan', enSub: 'House espresso, fresh milk & local palm sugar', price: 'Rp36.000', tempId: 'Panas / Dingin', tempEn: 'Hot / Iced' }
      ]
    },
    {
      groupId: 'Teh Botani & Segar',
      groupEn: 'Botanical Teas & Refreshers',
      items: [
        { idName: 'Teh Rosella & Beri', enName: 'Rosella Berry Infusion', idSub: 'Seduhan bunga rosella dengan rasa asam manis segar', enSub: 'Bright hibiscus infusion with balanced sweetness', price: 'Rp34.000', tempId: 'Panas / Dingin', tempEn: 'Hot / Iced' },
        { idName: 'Limun Markisa Mint', enName: 'Passionfruit Mint Spritz', idSub: 'Sari markisa segar, daun mint, air soda ringan', enSub: 'Fresh passionfruit, garden mint, crisp soda', price: 'Rp38.000', tempId: 'Dingin · 330 ml', tempEn: 'Iced · 330 ml' },
        { idName: 'Cokelat Rempah Hangat', enName: 'Spiced Single-Origin Cocoa', idSub: 'Kakao Aceh 70% dengan sentuhan kayu manis lembut', enSub: '70% Aceh cacao with gentle cinnamon warmth', price: 'Rp40.000', tempId: 'Panas · 250 ml', tempEn: 'Hot · 250 ml' }
      ]
    }
  ];

  var GALLERY = [
    { src: 'assets/images/hero-dapur-kalandra.webp', idTitle: 'Sofa Plum & Jendela Utama', enTitle: 'Plum Banquette & Window Light', idTag: 'Interior', enTag: 'Interior' },
    { src: 'assets/images/dish-rendang-iga.webp', idTitle: 'Iga Rendang Kalandra', enTitle: 'Kalandra Rendang Short Rib', idTag: 'Hidangan Utama', enTag: 'Main Dish' },
    { src: 'assets/images/drink-kopi-tonik.webp', idTitle: 'Kopi Tonik & Tart Plum', enTitle: 'Espresso Tonic & Plum Tart', idTag: 'Bar Kopi', enTag: 'Coffee Bar' },
    { src: 'assets/images/dish-pasta-sambal.webp', idTitle: 'Pasta Udang Sambal Matah', enTitle: 'Sambal Matah Prawn Pasta', idTag: 'Hidangan Utama', enTag: 'Main Dish' },
    { src: 'assets/images/space-ruang-makan.webp', idTitle: 'Ruang Privat & Teras Taman', enTitle: 'Private Dining & Garden Terrace', idTag: 'Ruang', enTag: 'Spaces' },
    { src: 'assets/images/catering-meja-rasa.webp', idTitle: 'Kurasi Meja Catering', enTitle: 'Curated Catering Spread', idTag: 'Acara', enTag: 'Catering' }
  ];

  var TESTIMONIALS = [
    {
      idQuote: '“Ruangnya tenang tanpa terasa kaku. Iga rendangnya empuk sekali, dan kopi toniknya pas dinikmati sore hari bersama keluarga.”',
      enQuote: '“The dining room feels calm yet welcoming. The rendang short rib is remarkably tender, and the citrus espresso tonic hits right in the afternoon.”',
      author: 'Nadia Larasati (Contoh)',
      idRole: 'Tamu akhir pekan · Paket Jamuan Berdua',
      enRole: 'Weekend guest · Table for Two'
    },
    {
      idQuote: '“Kami memesan ruang privat untuk makan malam tim 10 orang. Penyajian tertata rapi dan komunikasi via WhatsApp sangat jelas.”',
      enQuote: '“We booked the private room for a 10-person team dinner. Service was paced seamlessly and WhatsApp coordination was effortless.”',
      author: 'Bima Mahendra (Contoh)',
      idRole: 'Acara kantor · Ruang Privat',
      enRole: 'Corporate gathering · Private Room'
    },
    {
      idQuote: '“Informasi alergen di menu sangat membantu orang tua saya memilih makanan dengan nyaman. Pasti kembali untuk mencoba tart plumnya.”',
      enQuote: '“Clear allergen notes made ordering easy for my parents. Looking forward to coming back for the plum tartlet.”',
      author: 'Clarissa Tan (Contoh)',
      idRole: 'Kunjungan keluarga · Indoor Utama',
      enRole: 'Family visit · Main Indoor'
    }
  ];

  var FAQS = [
    {
      idQ: 'Apakah saya perlu melakukan reservasi sebelum datang?',
      idA: 'Tamu tanpa reservasi tetap diterima sesuai ketersediaan kursi. Untuk akhir pekan, makan malam, atau ruang privat, kami menyarankan mengirim permintaan lebih awal via formulir WhatsApp.',
      enQ: 'Do I need a reservation before visiting?',
      enA: 'Walk-ins are always welcome subject to seating availability. For weekends, dinner hours, or our private room, we recommend sending an inquiry via the WhatsApp form ahead of time.'
    },
    {
      idQ: 'Apakah formulir reservasi langsung mengunci meja secara otomatis?',
      idA: 'Tidak. Situs ini tidak menggunakan sistem booking otomatis. Formulir hanya membantu merangkum detail Anda ke WhatsApp agar tim kami dapat mengonfirmasi ketersediaan secara manual.',
      enQ: 'Does the form confirm my table automatically?',
      enA: 'No. This static site does not run live automated bookings. The form neatly formats your request into WhatsApp so our team can confirm availability manually.'
    },
    {
      idQ: 'Apakah tersedia pilihan makanan tanpa daging atau ramah alergi?',
      idA: 'Ya. Beberapa hidangan pembuka dan penutup cocok untuk pilihan nabati, serta setiap menu dilengkapi catatan alergen dasar. Sampaikan kebutuhan khusus pada kolom catatan saat reservasi.',
      enQ: 'Are vegetarian or allergen-friendly options available?',
      enA: 'Yes. Several starters and sides are plant-forward, and each dish lists basic allergen notes. Please mention any dietary requirements in the reservation note field.'
    },
    {
      idQ: 'Berapa minimum pemesanan untuk catering atau ruang privat?',
      idA: 'Sebagai contoh: kotak jamuan kantor mulai dari 20 kotak, prasmanan intim mulai dari 15 tamu, dan ruang privat tersedia untuk hingga 12 tamu dengan batas minimum transaksi tertentu.',
      enQ: 'What is the minimum order for catering or the private room?',
      enA: 'As sample terms: executive lunch boxes start at 20 boxes, intimate buffets start at 15 guests, and the private glass room seats up to 12 guests with a minimum spend.'
    },
    {
      idQ: 'Metode pembayaran apa saja yang diterima di lokasi?',
      idA: 'Kami menerima pembayaran non-tunai melalui QRIS, kartu debit, kartu kredit, serta pembayaran tunai langsung di kasir.',
      enQ: 'Which payment methods are accepted on-site?',
      enA: 'We accept QRIS, debit cards, major credit cards, and cash at the counter.'
    }
  ];

  /* -------------------- State -------------------- */
  var state = {
    lang: 'id',
    filter: 'all',
    selectedDishId: MENU_ITEMS[0].id,
    lightboxIdx: 0,
    quoteIdx: 0,
    videoLoaded: false
  };

  /* -------------------- Helpers -------------------- */
  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.id[key] || key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* -------------------- Render Functions -------------------- */
  function applyStaticI18n() {
    document.documentElement.lang = state.lang;
    document.title = t('page_title');

    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = t(els[i].getAttribute('data-i18n'));
    }

    var htmlEls = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmlEls.length; j++) {
      htmlEls[j].innerHTML = t(htmlEls[j].getAttribute('data-i18n-html'));
    }

    var phEls = document.querySelectorAll('[data-i18n-placeholder]');
    for (var k = 0; k < phEls.length; k++) {
      phEls[k].setAttribute('placeholder', t(phEls[k].getAttribute('data-i18n-placeholder')));
    }

    var langBtns = document.querySelectorAll('[data-lang-btn]');
    for (var b = 0; b < langBtns.length; b++) {
      var active = langBtns[b].getAttribute('data-lang-btn') === state.lang;
      langBtns[b].classList.toggle('is-active', active);
      langBtns[b].setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    var waFloat = document.getElementById('wa-float');
    if (waFloat) {
      var msg = state.lang === 'id'
        ? 'Halo Dapur Kalandra, saya ingin bertanya tentang menu atau reservasi.'
        : 'Hello Dapur Kalandra, I would like to ask about the menu or a table reservation.';
      waFloat.href = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(msg);
    }
  }

  function renderMenuList() {
    var list = document.getElementById('menu-list');
    if (!list) return;
    var items = MENU_ITEMS.filter(function (item) {
      return state.filter === 'all' || item.cat === state.filter;
    });

    list.innerHTML = items.map(function (item) {
      var c = state.lang === 'id' ? item.idCopy : item.enCopy;
      var isSelected = item.id === state.selectedDishId;
      return (
        '<button type="button" class="dk-menu-row' + (isSelected ? ' is-selected' : '') + '" data-dish-id="' + item.id + '">' +
          '<div class="dk-menu-row__main">' +
            '<div class="dk-menu-row__title-line">' +
              '<span class="dk-menu-row__title">' + escapeHtml(c.name) + '</span>' +
              (item.popular ? '<span class="dk-capsule dk-capsule--rose">' + escapeHtml(t('popular_label')) + '</span>' : '') +
            '</div>' +
            '<p class="dk-menu-row__desc">' + escapeHtml(c.desc) + '</p>' +
            '<span class="dk-menu-row__meta">' + escapeHtml(c.allergen) + ' · ' + escapeHtml(c.spiceLabel) + '</span>' +
          '</div>' +
          '<div class="dk-menu-row__side">' +
            '<span class="dk-menu-row__price dk-tabular">' + escapeHtml(item.price) + '</span>' +
            '<span class="dk-menu-row__cta">' + escapeHtml(t('menu_inspect')) + ' →</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    var rows = list.querySelectorAll('[data-dish-id]');
    for (var i = 0; i < rows.length; i++) {
      rows[i].addEventListener('click', function () {
        state.selectedDishId = this.getAttribute('data-dish-id');
        renderMenuList();
        renderSpotlight();
        var spot = document.getElementById('detail-menu');
        if (spot && window.innerWidth < 960) {
          spot.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }

  function renderSpotlight() {
    var dish = MENU_ITEMS.find(function (m) { return m.id === state.selectedDishId; }) || MENU_ITEMS[0];
    var c = state.lang === 'id' ? dish.idCopy : dish.enCopy;
    var img = document.getElementById('spotlight-img');
    if (img) {
      img.src = dish.image;
      img.alt = c.name;
    }
    document.getElementById('spotlight-badge').textContent = c.badge;
    document.getElementById('spotlight-price').textContent = dish.price;
    document.getElementById('spotlight-title').textContent = c.name;
    document.getElementById('spotlight-desc').textContent = c.desc;
    document.getElementById('spotlight-portion').textContent = c.portion;
    document.getElementById('spotlight-allergen').textContent = c.allergen;
    document.getElementById('spotlight-addon').textContent = c.addon;
    document.getElementById('spotlight-pairing').textContent = t('pairing_prefix') + c.pairing;

    var spiceEl = document.getElementById('spotlight-spice');
    var dots = '';
    for (var i = 1; i <= 3; i++) {
      dots += '<span class="dk-spice-pip' + (i <= dish.spice ? ' is-hot' : '') + '" aria-hidden="true"></span>';
    }
    spiceEl.innerHTML = dots + '<span style="margin-left:6px">' + escapeHtml(c.spiceLabel) + '</span>';

    var cta = document.getElementById('spotlight-cta');
    if (cta) {
      cta.setAttribute('data-select-inquiry', c.name);
      cta.onclick = function (e) {
        e.preventDefault();
        prefillInquiry(c.name);
      };
    }
  }

  function renderDrinks() {
    var container = document.getElementById('drinks-list');
    if (!container) return;
    container.innerHTML = DRINKS.map(function (group) {
      var gTitle = state.lang === 'id' ? group.groupId : group.groupEn;
      var rows = group.items.map(function (d) {
        var name = state.lang === 'id' ? d.idName : d.enName;
        var sub = state.lang === 'id' ? d.idSub : d.enSub;
        var temp = state.lang === 'id' ? d.tempId : d.tempEn;
        return (
          '<div class="dk-drink-item">' +
            '<div>' +
              '<div class="dk-drink-item__name">' + escapeHtml(name) + '</div>' +
              '<div class="dk-drink-item__sub">' + escapeHtml(sub) + '</div>' +
            '</div>' +
            '<div class="dk-drink-item__right">' +
              '<div class="dk-drink-item__price dk-tabular">' + escapeHtml(d.price) + '</div>' +
              '<div class="dk-drink-item__temp">' + escapeHtml(temp) + '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');
      return '<div class="dk-drink-group"><div class="dk-drink-group__heading"><span>' + escapeHtml(gTitle) + '</span></div>' + rows + '</div>';
    }).join('');
  }

  function renderGallery() {
    var grid = document.getElementById('gallery-grid');
    if (!grid) return;
    grid.innerHTML = GALLERY.map(function (g, idx) {
      var title = state.lang === 'id' ? g.idTitle : g.enTitle;
      var tag = state.lang === 'id' ? g.idTag : g.enTag;
      return (
        '<button type="button" class="dk-gallery-item" data-lb-index="' + idx + '" aria-label="' + escapeHtml(title) + '">' +
          '<img src="' + g.src + '" alt="' + escapeHtml(title) + '" loading="lazy" />' +
          '<div class="dk-gallery-item__scrim">' +
            '<span class="dk-gallery-item__title">' + escapeHtml(title) + '</span>' +
            '<span class="dk-gallery-item__tag">' + escapeHtml(tag) + '</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    var btns = grid.querySelectorAll('[data-lb-index]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        openLightbox(parseInt(this.getAttribute('data-lb-index'), 10));
      });
    }
  }

  function renderTestimonial() {
    var item = TESTIMONIALS[state.quoteIdx];
    document.getElementById('quote-text').textContent = state.lang === 'id' ? item.idQuote : item.enQuote;
    document.getElementById('quote-author').textContent = item.author;
    document.getElementById('quote-role').textContent = state.lang === 'id' ? item.idRole : item.enRole;

    var dots = document.getElementById('quote-dots');
    dots.innerHTML = TESTIMONIALS.map(function (_, idx) {
      var active = idx === state.quoteIdx;
      return '<button type="button" class="dk-dot' + (active ? ' is-active' : '') + '" data-dot="' + idx + '" role="tab" aria-selected="' + (active ? 'true' : 'false') + '" aria-label="Slide ' + (idx + 1) + '"></button>';
    }).join('');

    var dotBtns = dots.querySelectorAll('[data-dot]');
    for (var i = 0; i < dotBtns.length; i++) {
      dotBtns[i].addEventListener('click', function () {
        state.quoteIdx = parseInt(this.getAttribute('data-dot'), 10);
        renderTestimonial();
      });
    }
  }

  function renderFaqs() {
    var list = document.getElementById('faq-list');
    if (!list) return;
    list.innerHTML = FAQS.map(function (f, idx) {
      var q = state.lang === 'id' ? f.idQ : f.enQ;
      var a = state.lang === 'id' ? f.idA : f.enA;
      var isOpen = idx === 0;
      return (
        '<div class="dk-faq-item' + (isOpen ? ' is-open' : '') + '">' +
          '<button type="button" class="dk-faq-trigger" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
            '<span>' + escapeHtml(q) + '</span>' +
            '<span class="dk-faq-icon" aria-hidden="true">' +
              '<svg width="14" height="14" viewBox="0 0 14 14" fill="none"><line x1="7" y1="2" x2="7" y2="12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="2" y1="7" x2="12" y2="7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>' +
            '</span>' +
          '</button>' +
          '<div class="dk-faq-panel"><div class="dk-faq-panel__inner"><p>' + escapeHtml(a) + '</p></div></div>' +
        '</div>'
      );
    }).join('');

    var triggers = list.querySelectorAll('.dk-faq-trigger');
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function () {
        var parent = this.parentElement;
        var willOpen = !parent.classList.contains('is-open');
        parent.classList.toggle('is-open', willOpen);
        this.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    }
  }

  function renderAll() {
    applyStaticI18n();
    renderMenuList();
    renderSpotlight();
    renderDrinks();
    renderGallery();
    renderTestimonial();
    renderFaqs();
  }

  /* -------------------- Lightbox -------------------- */
  var lightbox = document.getElementById('lightbox');
  var lastFocused = null;

  function updateLightbox() {
    var g = GALLERY[state.lightboxIdx];
    var title = state.lang === 'id' ? g.idTitle : g.enTitle;
    var tag = state.lang === 'id' ? g.idTag : g.enTag;
    var lbImg = document.getElementById('lb-img');
    lbImg.src = g.src;
    lbImg.alt = title;
    document.getElementById('lb-caption').textContent = title + ' — ' + tag;
    document.getElementById('lb-count').textContent = (state.lightboxIdx + 1) + ' / ' + GALLERY.length;
  }

  function openLightbox(idx) {
    lastFocused = document.activeElement;
    state.lightboxIdx = idx;
    updateLightbox();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.getElementById('lb-close').focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  /* -------------------- Prefill Inquiry -------------------- */
  function prefillInquiry(label) {
    var notes = document.getElementById('f-notes');
    if (notes) {
      notes.value = t('inquiry_prefill') + label;
    }
    var section = document.getElementById('reservasi-meja');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(function () {
      var nameInput = document.getElementById('f-name');
      if (nameInput) nameInput.focus();
    }, 350);
  }

  /* -------------------- Form Validation -> WhatsApp -------------------- */
  function clearFormErrors() {
    var fields = document.querySelectorAll('#reservation-form .dk-field');
    for (var i = 0; i < fields.length; i++) {
      fields[i].classList.remove('has-error');
    }
  }

  function setFieldError(name, message) {
    var field = document.querySelector('#reservation-form .dk-field[data-field="' + name + '"]');
    var err = document.querySelector('[data-error-for="' + name + '"]');
    if (field) field.classList.add('has-error');
    if (err) err.textContent = message;
  }

  function validateAndBuildWhatsApp(form) {
    clearFormErrors();
    var valid = true;

    var name = form.name.value.trim();
    var phone = form.phone.value.replace(/[\s\-()+]/g, '');
    var date = form.date.value.trim();
    var guests = parseInt(form.guests.value, 10);
    var area = form.area.value.trim();
    var time = form.time.value.trim();
    var notes = form.notes.value.trim();

    if (name.length < 2) {
      setFieldError('name', t('err_name'));
      valid = false;
    }
    if (!/^\d{9,15}$/.test(phone)) {
      setFieldError('phone', t('err_phone'));
      valid = false;
    }
    if (!date) {
      setFieldError('date', t('err_date'));
      valid = false;
    }
    if (isNaN(guests) || guests < 1 || guests > 50) {
      setFieldError('guests', t('err_guests'));
      valid = false;
    }
    if (!area) {
      setFieldError('area', t('err_area'));
      valid = false;
    }

    if (!valid) return null;

    var lines = [
      t('wa_greeting'),
      '- ' + (state.lang === 'id' ? 'Nama' : 'Name') + ': ' + name,
      '- WhatsApp: ' + form.phone.value.trim(),
      '- ' + (state.lang === 'id' ? 'Tanggal' : 'Date') + ': ' + date + (time ? ' (' + time + ')' : ''),
      '- ' + (state.lang === 'id' ? 'Jumlah tamu' : 'Guests') + ': ' + guests,
      '- ' + (state.lang === 'id' ? 'Area' : 'Area') + ': ' + area
    ];
    if (notes) {
      lines.push('- ' + (state.lang === 'id' ? 'Catatan' : 'Notes') + ': ' + notes);
    }
    return lines.join('\n');
  }

  /* -------------------- Mobile Drawer -------------------- */
  var drawer = document.getElementById('mobile-drawer');
  var openBtn = document.getElementById('menu-open-btn');
  var closeBtn = document.getElementById('menu-close-btn');

  function setDrawer(open) {
    drawer.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  /* -------------------- Init -------------------- */
  document.documentElement.classList.add('js-ready');
  renderAll();

  // Default date input to tomorrow for convenience (user may freely change)
  var dateInput = document.getElementById('f-date');
  if (dateInput && !dateInput.value) {
    var tomorrow = new Date(Date.now() + 86400000);
    dateInput.value = tomorrow.toISOString().slice(0, 10);
  }

  // Language switcher buttons
  var langBtns = document.querySelectorAll('[data-lang-btn]');
  for (var i = 0; i < langBtns.length; i++) {
    langBtns[i].addEventListener('click', function () {
      var next = this.getAttribute('data-lang-btn');
      if (next !== state.lang) {
        state.lang = next;
        renderAll();
        if (lightbox.classList.contains('is-open')) {
          updateLightbox();
        }
      }
    });
  }

  // Menu category filter tabs
  var filterBtns = document.querySelectorAll('[data-menu-filter]');
  for (var f = 0; f < filterBtns.length; f++) {
    filterBtns[f].addEventListener('click', function () {
      state.filter = this.getAttribute('data-menu-filter');
      for (var k = 0; k < filterBtns.length; k++) {
        var active = filterBtns[k] === this;
        filterBtns[k].classList.toggle('is-active', active);
        filterBtns[k].setAttribute('aria-selected', active ? 'true' : 'false');
      }
      renderMenuList();
    });
  }

  // Package & Catering quick inquiry links
  var inquiryLinks = document.querySelectorAll('[data-select-inquiry]');
  for (var q = 0; q < inquiryLinks.length; q++) {
    inquiryLinks[q].addEventListener('click', function (e) {
      e.preventDefault();
      prefillInquiry(this.getAttribute('data-select-inquiry'));
    });
  }

  // Testimonial arrows
  document.getElementById('quote-prev').addEventListener('click', function () {
    state.quoteIdx = (state.quoteIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
    renderTestimonial();
  });
  document.getElementById('quote-next').addEventListener('click', function () {
    state.quoteIdx = (state.quoteIdx + 1) % TESTIMONIALS.length;
    renderTestimonial();
  });

  // Lightbox controls & keyboard support
  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-prev').addEventListener('click', function () {
    state.lightboxIdx = (state.lightboxIdx - 1 + GALLERY.length) % GALLERY.length;
    updateLightbox();
  });
  document.getElementById('lb-next').addEventListener('click', function () {
    state.lightboxIdx = (state.lightboxIdx + 1) % GALLERY.length;
    updateLightbox();
  });
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  // Video click-to-load facade (1 external video max)
  var videoBtn = document.getElementById('video-play-btn');
  if (videoBtn) {
    videoBtn.addEventListener('click', function () {
      if (state.videoLoaded) return;
      state.videoLoaded = true;
      var wrap = document.getElementById('video-container');
      wrap.innerHTML =
        '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(CONFIG.youtubeVideoId) + '?autoplay=1&rel=0" ' +
        'title="Video profil Dapur Kalandra" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    });
  }

  // Mobile drawer events
  openBtn.addEventListener('click', function () { setDrawer(true); });
  closeBtn.addEventListener('click', function () { setDrawer(false); });
  drawer.addEventListener('click', function (e) {
    if (e.target === drawer) setDrawer(false);
  });
  var drawerLinks = drawer.querySelectorAll('a');
  for (var d = 0; d < drawerLinks.length; d++) {
    drawerLinks[d].addEventListener('click', function () { setDrawer(false); });
  }

  // Global keyboard shortcuts
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (lightbox.classList.contains('is-open')) closeLightbox();
      if (drawer.classList.contains('is-open')) setDrawer(false);
    } else if (lightbox.classList.contains('is-open')) {
      if (e.key === 'ArrowRight') {
        state.lightboxIdx = (state.lightboxIdx + 1) % GALLERY.length;
        updateLightbox();
      } else if (e.key === 'ArrowLeft') {
        state.lightboxIdx = (state.lightboxIdx - 1 + GALLERY.length) % GALLERY.length;
        updateLightbox();
      }
    }
  });

  // Reservation form submission -> validate & build WhatsApp URL
  var form = document.getElementById('reservation-form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var message = validateAndBuildWhatsApp(form);
    var notice = document.getElementById('form-notice');
    if (!message) {
      notice.classList.remove('is-visible');
      return;
    }
    var waUrl = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(message);
    document.getElementById('form-preview-text').textContent = message.replace(/\n/g, ' · ');
    var waLink = document.getElementById('form-wa-link');
    waLink.href = waUrl;
    notice.classList.add('is-visible');
  });

  // Scroll header elevation & back-to-top button
  var header = document.getElementById('site-header');
  var backTop = document.getElementById('back-to-top');
  function onScroll() {
    var y = window.scrollY || 0;
    header.classList.toggle('is-scrolled', y > 24);
    backTop.classList.toggle('is-visible', y > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Scroll reveal observer (progressive enhancement)
  var revealEls = document.querySelectorAll('.dk-reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      for (var r = 0; r < entries.length; r++) {
        if (entries[r].isIntersecting) {
          entries[r].target.classList.add('is-revealed');
          io.unobserve(entries[r].target);
        }
      }
    }, { threshold: 0.12 });
    for (var rv = 0; rv < revealEls.length; rv++) {
      io.observe(revealEls[rv]);
    }
  } else {
    for (var rv2 = 0; rv2 < revealEls.length; rv2++) {
      revealEls[rv2].classList.add('is-revealed');
    }
  }
})();
