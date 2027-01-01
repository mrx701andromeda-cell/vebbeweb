/* ==========================================================================
   SAJI RONA — Vanilla JS (Tanpa Framework / Tanpa Build Step)
   Fitur: Pengalih Bahasa ID/EN, Drawer Mobile, Scroll-Spy, Tab Detail Menu,
          Validasi Formulir Reservasi -> WhatsApp (aman dengan createElement)
   ========================================================================== */
(function () {
  'use strict';

  var WA_NUMBER = '6281234567890'; // Ganti dengan nomor WhatsApp bisnis Anda
  var LANG_STORAGE_KEY = 'saji-rona-lang';

  var i18n = {
    id: {
      skip_link: 'Langsung ke konten utama',
      nav_aria: 'Navigasi utama',
      lang_aria: 'Pilih bahasa',
      menu_toggle_aria: 'Buka menu navigasi',
      mobile_nav_aria: 'Menu navigasi mobile',
      dish_tabs_aria: 'Pilih hidangan unggulan',
      nav_about: 'Tentang',
      nav_menu: 'Menu',
      nav_ambience: 'Suasana',
      nav_gallery: 'Galeri',
      nav_reserve: 'Reservasi',
      mobile_cta: 'Reservasi via WhatsApp',
      hero_eyebrow: 'Saji Rona Kitchen & Roastery · Bandung (contoh)',
      hero_h1_1: 'Rasa nusantara dalam ruang yang',
      hero_h1_em: 'teduh',
      hero_h1_2: 'dan hidup.',
      hero_desc: 'Kafe dan bistro modern yang meracik hidangan rempah segar, seduhan kopi panggang kecil, serta suasana taman indoor untuk makan siang santai maupun pertemuan keluarga.',
      hero_cta_primary: 'Reservasi Meja',
      hero_cta_secondary: 'Jelajahi Menu',
      hero_caption: 'Ruang makan utama bernuansa botani · Jl. Ciumbuleuit No. 48, Bandung (alamat contoh)',
      strip_hours_label: 'Jam Buka (contoh)',
      strip_hours_val: '08.00 – 22.00 WIB',
      strip_hours_note: 'Setiap hari · Sarapan hingga makan malam',
      strip_menu_label: 'Kisaran Harga (contoh)',
      strip_menu_val: 'Rp38.000 – Rp145.000',
      strip_menu_note: 'Hidangan utama, berbagi & kopi artisan',
      strip_space_label: 'Pilihan Area',
      strip_space_val: '64 Kursi · 3 Zona',
      strip_space_note: 'Indoor, taman semi-outdoor & ruang privat',
      about_img_cap: 'Taman semi-outdoor dengan sirkulasi udara alami dan pencahayaan pagi.',
      about_label: 'Tentang Saji Rona',
      about_h2_1: 'Dapur hangat yang tumbuh dari',
      about_h2_em: 'panen lokal',
      about_h2_2: 'dan kebiasaan baik.',
      about_p1: 'Berawal dari keinginan menghadirkan rumah makan yang terasa lapang seperti beranda taman, Saji Rona memadukan teknik panggang modern dengan bumbu segar dari pemasok sayur dan kebun kopi di sekitar Jawa Barat.',
      about_p2: 'Setiap hidangan dimasak saat dipesan tanpa perasa buatan berlebih, disajikan di atas keramik buatan tangan agar pengalaman makan terasa tenang dan berkesan.',
      pillar1_title: 'Bahan Musiman',
      pillar1_desc: 'Sayur dan herba dikirim pagi dari mitra kebun lokal (contoh).',
      pillar2_title: 'Sangrai Kecil',
      pillar2_desc: 'Biji kopi disangrai mingguan dalam jumlah terbatas agar aromanya utuh.',
      pillar3_title: 'Ruang Lapang',
      pillar3_desc: 'Jarak meja lega dengan akustik nyaman untuk mengobrol maupun bekerja.',
      quote_text: '“Porsinya pas, sambalnya segar, dan duduk di area taman membuat makan siang keluarga terasa jauh lebih santai.”',
      quote_author: '— Nadia Prameswari, tamu makan siang (testimoni contoh)',
      food_label: 'Menu Makanan',
      food_h2: 'Racikan dapur sehari-hari',
      food_lead: 'Kurasi hidangan nusantara modern, sajian berbagi, dan kudapan ringan. Seluruh harga dan keterangan alergen bersifat contoh.',
      food_cta: 'Lihat Detail Unggulan',
      cat_main_title: 'Hidangan Utama',
      cat_main_count: '4 Menu',
      cat_share_title: 'Sajian Berbagi & Ringan',
      cat_share_count: '4 Menu',
      m1_name: 'Iga & Ayam Panggang Rempah',
      m1_price: 'Rp145.000',
      m1_desc: 'Iga sapi dan ayam bakar bumbu serai dengan nasi kelapa aromatik, acar bawang, serta sambal segar.',
      m1_meta: 'Populer · Pedas sedang · Tanpa gluten (contoh)',
      m2_name: 'Mangkuk Botani Nusantara',
      m2_price: 'Rp92.000',
      m2_desc: 'Kakap panggang, tempe glasir kecap rempah, sayur akar musim ini, kemangi, dan saus jeruk nipis wijen.',
      m2_meta: 'Populer · Mengandung ikan & wijen (contoh)',
      m3_name: 'Nasi Campur Pesisir',
      m3_price: 'Rp84.000',
      m3_desc: 'Cumi asap cabai hijau, telur bumbu bali, urap daun kelor, dan kerupuk udang tipis.',
      m3_meta: 'Pedas sedang · Mengandung makanan laut (contoh)',
      m4_name: 'Pasta Kaldu Jamur Truffle Lokal',
      m4_price: 'Rp78.000',
      m4_desc: 'Tagliatelle saus krim jamur tiram panggang, daun sage renyah, dan taburan keju keras.',
      m4_meta: 'Vegetarian · Mengandung susu & gluten (contoh)',
      m5_name: 'Tahu Lada Garam Kecombrang',
      m5_price: 'Rp44.000',
      m5_desc: 'Tahu sutera renyah ditumis bersama bunga kecombrang, bawang putih panggang, dan cabai rawit.',
      m5_meta: 'Populer · Nabati · Mengandung kedelai (contoh)',
      m6_name: 'Lumpia Bebek Rempah',
      m6_price: 'Rp52.000',
      m6_desc: 'Kulit tipis garing berisi bebek suwir bumbu ketumbar dengan saus asam manis markisa.',
      m6_meta: 'Tidak pedas · Mengandung gluten (contoh)',
      m7_name: 'Roti Sourdough Selai Kaya Pandan',
      m7_price: 'Rp42.000',
      m7_desc: 'Roti fermentasi alami panggang hangat disajikan bersama selai pandan rumahan dan mentega asin.',
      m7_meta: 'Sarapan & sore · Mengandung susu & telur (contoh)',
      m8_name: 'Panna Cotta Kelapa Muda & Telang',
      m8_price: 'Rp46.000',
      m8_desc: 'Pencuci mulut lembut santan segar dengan sirup gula aren ringan dan sari bunga telang biru.',
      m8_meta: 'Penutup · Tanpa gluten (contoh)',
      detail_label: 'Detail Menu Unggulan',
      detail_h2: 'Kenali komposisi sebelum memesan',
      detail_lead: 'Pilih salah satu sajian andalan di bawah untuk melihat rincian porsi, tingkat kepedasan, tambahan opsional, dan pasangan minuman yang disarankan.',
      tab_iga: 'Iga & Ayam Rempah',
      tab_bowl: 'Mangkuk Botani',
      tab_drinks: 'Seduhan & Telang',
      spec_portion: 'Porsi',
      spec_spice: 'Tingkat Kepedasan',
      spec_addon: 'Pilihan Tambahan',
      spec_pairing: 'Rekomendasi Pasangan',
      dish_cta: 'Tanya Menu via WhatsApp',
      drink_label: 'Menu Minuman',
      drink_h2: 'Kopi sangrai & infusi botani',
      drink_lead: 'Tersedia dalam pilihan panas atau dingin sesuai selera, lengkap dengan opsi susu gandum atau rendah gula (contoh).',
      dcat_coffee: 'Kopi Artisan',
      dcat_tea: 'Teh & Infusi Botani',
      dcat_mocktail: 'Mocktail Segar',
      d1_name: 'Es Kopi Gula Aren Rona',
      d1_price: 'Rp38.000',
      d1_desc: 'Espresso house blend, susu segar, dan sirup aren panggang ringan.',
      d1_meta: '250 ml · Panas / Dingin (contoh)',
      d2_name: 'Seduhan Manual Single Origin',
      d2_price: 'Rp45.000',
      d2_desc: 'Biji kopi musiman dari petani Priangan dan Flores, catatan buah dan bunga.',
      d2_meta: '220 ml · Panas / Dingin (contoh)',
      d3_name: 'Flat White Oat',
      d3_price: 'Rp42.000',
      d3_desc: 'Double ristretto berpadu susu gandum halus dengan rasa kacang lembut.',
      d3_meta: '200 ml · Panas (contoh)',
      d4_name: 'Teh Telang Rosemary',
      d4_price: 'Rp40.000',
      d4_desc: 'Seduhan bunga telang biru segar dengan jeruk nipis, madu hutan, dan rosemary.',
      d4_meta: '300 ml · Dingin (contoh)',
      d5_name: 'Teh Oolong Melati',
      d5_price: 'Rp36.000',
      d5_desc: 'Daun teh oolong pilihan dengan aroma bunga melati alami yang bersih.',
      d5_meta: '280 ml · Panas / Dingin (contoh)',
      d6_name: 'Jahe Serai Lemon Madu',
      d6_price: 'Rp38.000',
      d6_desc: 'Rebusan jahe merah dan batang serai geprek yang menghangatkan tenggorokan.',
      d6_meta: '250 ml · Panas / Dingin (contoh)',
      d7_name: 'Soda Markisa Kemangi',
      d7_price: 'Rp44.000',
      d7_desc: 'Buah markisa asam manis dengan daun kemangi segar dan air soda bergelembung halus.',
      d7_meta: '300 ml · Dingin (contoh)',
      d8_name: 'Jeruk Nipis Timun Mint',
      d8_price: 'Rp39.000',
      d8_desc: 'Sari mentimun dingin, perasan jeruk nipis lokal, dan daun mint kebun.',
      d8_meta: '300 ml · Dingin (contoh)',
      d9_name: 'Cokelat Rempah Nusantara',
      d9_price: 'Rp46.000',
      d9_desc: 'Kakao panggang lokal 70% dipadukan sentuhan kayu manis dan sejumput garam laut.',
      d9_meta: '240 ml · Panas / Dingin (contoh)',
      promo_label: 'Paket & Promo (Contoh)',
      promo_h2: 'Pilihan berbagi untuk setiap momen',
      promo_lead: 'Ilustrasi paket makan siang, bundling kopi sore, dan penawaran musiman untuk memudahkan tamu rombongan.',
      pr1_kicker: 'Paket Berdua · Contoh',
      pr1_title: 'Meja Siang Rona',
      pr1_price: 'Rp225.000 / 2 orang',
      pr1_desc: 'Termasuk 1 porsi Iga & Ayam Rempah, 1 Mangkuk Botani, 1 Tahu Kecombrang, dan 2 minuman dingin pilihan.',
      pr1_terms: 'Berlaku Senin–Jumat, 11.00–15.00 WIB · Periode contoh 2026.',
      pr2_kicker: 'Keluarga & Tim · Contoh',
      pr2_title: 'Jamuan Komunal 4–6 Orang',
      pr2_price: 'Rp540.000 / paket',
      pr2_desc: 'Empat hidangan utama berbagi, dua kudapan pembuka, satu poci teh melati, serta pilihan empat kopi atau mocktail.',
      pr2_terms: 'Disarankan konfirmasi via WhatsApp minimal H-1 (ilustrasi).',
      pr3_kicker: 'Kopi Sore · Contoh',
      pr3_title: 'Jeda Sore Botani',
      pr3_price: 'Hemat 15%',
      pr3_desc: 'Bundling satu minuman kopi artisan atau infusi botani dengan Roti Sourdough Kaya Pandan atau Panna Cotta.',
      pr3_terms: 'Berlaku setiap hari, 14.30–17.30 WIB · Tidak digabung promo lain.',
      amb_label: 'Suasana & Area',
      amb_h2: 'Tiga ruang makan sesuai suasana hati',
      amb_lead: 'Pilih sudut yang paling nyaman untuk kerja pagi yang tenang, makan siang terbuka di bawah kanopi daun, atau perayaan keluarga privat.',
      area1_title: 'Ruang Utama Indoor',
      area1_cap: '32 Kursi (contoh)',
      area1_desc: 'Berpendingin udara lembut dengan jendela lengkung tinggi, stop kontak di meja tepi, dan aroma kopi segar dari bar seduh.',
      area1_meta: 'Cocok untuk: sarapan, pertemuan singkat, bekerja dengan laptop',
      area2_title: 'Taman Semi-Outdoor',
      area2_cap: '20 Kursi (contoh)',
      area2_desc: 'Berlapis batu kapur terang dengan pergola teduh dan tanaman tropis rindang, sejuk di pagi maupun sore hari.',
      area2_meta: 'Cocok untuk: santai sore, ramah hewan peliharaan di zona luar',
      area3_title: 'Ruang Privat Komunal',
      area3_cap: '12 Kursi (contoh)',
      area3_desc: 'Satu meja panjang kayu ek utuh menghadap taman dengan pencahayaan alami dan pintu pembatas kedap suara ringan.',
      area3_meta: 'Cocok untuk: ulang tahun kecil, makan siang direksi, arisan keluarga',
      amb_img_cap: 'Ruang Privat Komunal berkapasitas hingga 12 tamu dengan penataan meja linen putih (contoh).',
      fac_label: 'Fasilitas & Keunggulan',
      fac_h2: 'Kenyamanan praktis dari tiba hingga pulang',
      f1_title: 'Wi-Fi Cepat & Stop Kontak',
      f1_desc: 'Koneksi stabil untuk bekerja ringan di area indoor dengan titik listrik tersembunyi di setiap deret meja tepi.',
      f2_title: 'Parkir Mobil & Sepeda',
      f2_desc: 'Area parkir teduh di halaman samping dengan panduan petugas untuk kendaraan roda empat, motor, dan rak sepeda.',
      f3_title: 'Ramah Keluarga',
      f3_desc: 'Tersedia kursi makan bayi, peralatan makan anak berbahan aman, serta opsi bumbu tidak pedas atas permintaan.',
      f4_title: 'Aksesibilitas Kursi Roda',
      f4_desc: 'Jalur masuk landai tanpa tangga tinggi menuju ruang utama serta toilet ramah penyandang disabilitas.',
      f5_title: 'Pembayaran Fleksibel',
      f5_desc: 'Menerima tunai, kartu debit/kredit, transfer bank, serta QRIS di kasir (ilustrasi fasilitas).',
      f6_title: 'Dapur Bersih & Transparan',
      f6_desc: 'Bahan segar diperiksa harian dan alur pengolahan dipisahkan rapi sesuai kebutuhan alergen tamu (contoh).',
      gal_label: 'Galeri',
      gal_h2: 'Sekilas ruang dan sajian Saji Rona',
      gal_lead: 'Enam dokumentasi fotografi nyata seluruh ruang makan, taman, hidangan unggulan, dan minuman artisan kami.',
      g1_title: 'Ruang Makan Utama',
      g1_meta: 'Interior · Cahaya pagi',
      g2_title: 'Taman Semi-Outdoor',
      g2_meta: 'Area luar · Pergola teduh',
      g3_title: 'Iga & Ayam Panggang Rempah',
      g3_meta: 'Hidangan utama · Favorit',
      g4_title: 'Mangkuk Botani Nusantara',
      g4_meta: 'Sajian sehat · Segar harian',
      g5_title: 'Kopi & Teh Telang Rosemary',
      g5_meta: 'Bar seduh · Panas & dingin',
      g6_title: 'Ruang Privat Komunal',
      g6_meta: 'Kapasitas 12 tamu (contoh)',
      img_01_alt: 'Ruang makan utama Saji Rona yang terang dengan tanaman indoor, meja kayu, dan keramik biru kobalt',
      img_02_alt: 'Area duduk taman semi-outdoor Saji Rona yang dikelilingi tanaman tropis segar',
      img_03_alt: 'Iga sapi dan ayam bakar bumbu rempah disajikan dengan nasi serai dan sambal segar',
      img_04_alt: 'Mangkuk botani nusantara berisi ikan kakap panggang, tempe glasir, sayur musim ini, dan herba segar',
      img_05_alt: 'Tiga minuman artisan: es kopi gula aren, seduhan manual pour-over, dan teh bunga telang biru dengan rosemary',
      img_06_alt: 'Ruang makan privat komunal Saji Rona dengan meja kayu panjang, gelas biru kobalt, dan tanaman segar',
      contact_label: 'Kontak & Reservasi',
      contact_h2: 'Pesan meja atau tanya kebutuhan acara',
      contact_lead: 'Kirim rincian kunjungan melalui formulir berikut untuk menyiapkan draf pesan WhatsApp secara otomatis (nomor & alamat contoh).',
      form_title: 'Formulir Reservasi Cepat',
      form_sub: 'Validasi langsung di browser · tanpa penyimpanan server.',
      f_name_label: 'Nama Lengkap *',
      f_name_ph: 'Contoh: Raka Pratama',
      f_phone_label: 'Nomor WhatsApp *',
      f_phone_ph: 'Contoh: 081234567890',
      f_guests_label: 'Jumlah Tamu *',
      f_date_label: 'Rencana Tanggal *',
      f_area_label: 'Pilihan Area',
      opt_indoor: 'Ruang Utama Indoor',
      opt_garden: 'Taman Semi-Outdoor',
      opt_private: 'Ruang Privat Komunal',
      f_session_label: 'Waktu Kunjungan',
      opt_morning: 'Sarapan (08.00 – 11.00)',
      opt_lunch: 'Makan Siang (11.30 – 15.00)',
      opt_afternoon: 'Kopi Sore (15.00 – 17.30)',
      opt_dinner: 'Makan Malam (18.00 – 21.30)',
      f_note_label: 'Catatan Khusus / Alergi',
      f_note_ph: 'Contoh: butuh kursi bayi, tidak makan kacang, atau ulang tahun kecil.',
      form_submit: 'Buat Pesan WhatsApp',
      info_addr_label: 'Alamat (Placeholder)',
      info_addr_val: 'Jl. Ciumbuleuit No. 48, Cidadap, Bandung 40141 (alamat contoh)',
      info_wa_label: 'WhatsApp & Telepon (Placeholder)',
      info_hours_label: 'Jam Operasional (Contoh)',
      info_hours_val: 'Setiap hari, 08.00 – 22.00 WIB (pesanan terakhir dapur 21.15 WIB)',
      info_soc_label: 'Media Sosial (Placeholder)',
      info_direct_wa: 'WhatsApp Langsung',
      map_title: 'Peta lokasi contoh Saji Rona Bandung',
      map_caption: 'Titik peta placeholder area Ciumbuleuit, Bandung — ganti dengan tautan embed Google Maps lokasi bisnis sebenarnya.',
      footer_desc: 'Kafe dan bistro nusantara modern yang menyajikan masakan rempah harian, kopi sangrai kecil, dan ruang makan taman yang teduh.',
      footer_nav_heading: 'Navigasi',
      footer_contact_heading: 'Kunjungi Kami',
      footer_addr: 'Jl. Ciumbuleuit No. 48, Bandung (contoh)',
      footer_hours: 'Setiap hari, 08.00 – 22.00 WIB',
      footer_copy: '© 2026 Saji Rona Kitchen & Roastery (demo). Seluruh data, harga & kontak adalah contoh.',
      footer_lang_note: 'Tersedia dalam Bahasa Indonesia & English.'
    },
    en: {
      skip_link: 'Skip to main content',
      nav_aria: 'Main navigation',
      lang_aria: 'Choose language',
      menu_toggle_aria: 'Open navigation menu',
      mobile_nav_aria: 'Mobile navigation menu',
      dish_tabs_aria: 'Choose signature dish',
      nav_about: 'About',
      nav_menu: 'Menu',
      nav_ambience: 'Spaces',
      nav_gallery: 'Gallery',
      nav_reserve: 'Reserve',
      mobile_cta: 'Reserve via WhatsApp',
      hero_eyebrow: 'Saji Rona Kitchen & Roastery · Bandung (sample)',
      hero_h1_1: 'Archipelago flavors in a',
      hero_h1_em: 'calm',
      hero_h1_2: 'botanical space.',
      hero_desc: 'A modern cafe and bistro serving fresh spiced dishes, small-batch roasted coffee, and a sunlit garden dining room for relaxed lunches or family gatherings.',
      hero_cta_primary: 'Reserve a Table',
      hero_cta_secondary: 'Explore Menu',
      hero_caption: 'Botanical main dining room · Jl. Ciumbuleuit No. 48, Bandung (sample address)',
      strip_hours_label: 'Opening Hours (sample)',
      strip_hours_val: '08:00 – 22:00 WIB',
      strip_hours_note: 'Daily · Breakfast through dinner',
      strip_menu_label: 'Price Range (sample)',
      strip_menu_val: 'IDR 38k – 145k',
      strip_menu_note: 'Mains, sharing plates & artisan coffee',
      strip_space_label: 'Seating Zones',
      strip_space_val: '64 Seats · 3 Zones',
      strip_space_note: 'Indoor, semi-outdoor garden & private room',
      about_img_cap: 'Semi-outdoor courtyard terrace with natural breeze and soft morning daylight.',
      about_label: 'About Saji Rona',
      about_h2_1: 'A warm kitchen shaped by',
      about_h2_em: 'local harvests',
      about_h2_2: 'and simple habits.',
      about_p1: 'Created to feel as unhurried as a garden verandah, Saji Rona pairs contemporary roasting techniques with crisp produce from vegetable growers and coffee estates across West Java.',
      about_p2: 'Every plate is cooked to order without heavy artificial seasoning and served on handcrafted stoneware so each meal feels grounded and calm.',
      pillar1_title: 'Seasonal Produce',
      pillar1_desc: 'Vegetables and herbs arrive each morning from partner farms (sample).',
      pillar2_title: 'Small-Batch Roast',
      pillar2_desc: 'Beans are roasted weekly in limited lots to preserve bright aromatics.',
      pillar3_title: 'Breathing Room',
      pillar3_desc: 'Generous table spacing and gentle acoustics for conversation or focus.',
      quote_text: '“Well-balanced portions, bright sambal, and sitting by the garden made our family lunch feel completely unhurried.”',
      quote_author: '— Nadia Prameswari, lunch guest (sample testimonial)',
      food_label: 'Food Menu',
      food_h2: 'Everyday kitchen craft',
      food_lead: 'A curated list of modern Indonesian plates, sharing bites, and light fare. All prices and allergen notes are illustrative samples.',
      food_cta: 'View Featured Details',
      cat_main_title: 'Main Courses',
      cat_main_count: '4 Dishes',
      cat_share_title: 'Sharing & Light Bites',
      cat_share_count: '4 Dishes',
      m1_name: 'Spiced Grilled Ribs & Chicken',
      m1_price: 'IDR 145,000',
      m1_desc: 'Slow-braised beef short ribs and lemongrass grilled chicken with coconut rice, pickled shallots, and fresh chili sambal.',
      m1_meta: 'Popular · Medium spice · Gluten-free (sample)',
      m2_name: 'Archipelago Botanical Bowl',
      m2_price: 'IDR 92,000',
      m2_desc: 'Pan-seared sea bass, spiced glazed tempeh, roasted root vegetables, fresh basil, and citrus sesame dressing.',
      m2_meta: 'Popular · Contains fish & sesame (sample)',
      m3_name: 'Coastal Mixed Rice',
      m3_price: 'IDR 84,000',
      m3_desc: 'Smoked squid with green chili, spiced Bali egg, moringa salad, and crisp prawn crackers.',
      m3_meta: 'Medium spice · Contains seafood (sample)',
      m4_name: 'Local Truffle Mushroom Pasta',
      m4_price: 'IDR 78,000',
      m4_desc: 'Tagliatelle tossed in roasted oyster mushroom cream, crisp sage leaves, and aged hard cheese.',
      m4_meta: 'Vegetarian · Contains dairy & gluten (sample)',
      m5_name: 'Kecombrang Salt-Pepper Tofu',
      m5_price: 'IDR 44,000',
      m5_desc: 'Crisp silken tofu wok-tossed with torch ginger flower, roasted garlic, and bird’s eye chili.',
      m5_meta: 'Popular · Plant-based · Contains soy (sample)',
      m6_name: 'Spiced Duck Spring Rolls',
      m6_price: 'IDR 52,000',
      m6_desc: 'Delicate golden rolls filled with coriander-braised duck served alongside passionfruit dipping sauce.',
      m6_meta: 'Mild · Contains gluten (sample)',
      m7_name: 'Sourdough & Pandan Kaya',
      m7_price: 'IDR 42,000',
      m7_desc: 'Warm naturally leavened toast paired with house-made pandan coconut jam and cultured salted butter.',
      m7_meta: 'Morning & afternoon · Contains dairy & egg (sample)',
      m8_name: 'Young Coconut & Butterfly Pea Panna Cotta',
      m8_price: 'IDR 46,000',
      m8_desc: 'Silky coconut cream custard topped with light palm-sugar syrup and cobalt butterfly pea infusion.',
      m8_meta: 'Dessert · Gluten-free (sample)',
      detail_label: 'Signature Dish Details',
      detail_h2: 'Explore composition before you order',
      detail_lead: 'Select one of our signature items below to check portion size, spice level, optional add-ons, and suggested drink pairings.',
      tab_iga: 'Grilled Ribs & Chicken',
      tab_bowl: 'Botanical Bowl',
      tab_drinks: 'Coffee & Blue Tea',
      spec_portion: 'Portion',
      spec_spice: 'Spice Level',
      spec_addon: 'Optional Add-Ons',
      spec_pairing: 'Suggested Pairing',
      dish_cta: 'Ask About Dish on WhatsApp',
      drink_label: 'Beverage Menu',
      drink_h2: 'Small-batch coffee & botanical infusions',
      drink_lead: 'Available hot or iced to match your mood, with optional oat milk or reduced sweetness (sample).',
      dcat_coffee: 'Artisan Coffee',
      dcat_tea: 'Tea & Botanicals',
      dcat_mocktail: 'Fresh Mocktails',
      d1_name: 'Iced Rona Palm-Sugar Latte',
      d1_price: 'IDR 38,000',
      d1_desc: 'House espresso blend, fresh milk, and lightly caramelized palm-sugar syrup.',
      d1_meta: '250 ml · Hot / Iced (sample)',
      d2_name: 'Single Origin Pour-Over',
      d2_price: 'IDR 45,000',
      d2_desc: 'Seasonal beans from Priangan and Flores growers with bright floral and orchard notes.',
      d2_meta: '220 ml · Hot / Iced (sample)',
      d3_name: 'Oat Flat White',
      d3_price: 'IDR 42,000',
      d3_desc: 'Double ristretto folded into velvety oat milk with gentle toasted-grain sweetness.',
      d3_meta: '200 ml · Hot (sample)',
      d4_name: 'Rosemary Butterfly Pea Tea',
      d4_price: 'IDR 40,000',
      d4_desc: 'Chilled cobalt butterfly pea blossom steeped with local lime, forest honey, and fresh rosemary.',
      d4_meta: '300 ml · Iced (sample)',
      d5_name: 'Jasmine Oolong Tea',
      d5_price: 'IDR 36,000',
      d5_desc: 'Whole-leaf oolong scented naturally with fresh jasmine blossoms for a crisp finish.',
      d5_meta: '280 ml · Hot / Iced (sample)',
      d6_name: 'Ginger Lemongrass Honey',
      d6_price: 'IDR 38,000',
      d6_desc: 'Warming infusion of red ginger, bruised lemongrass stalks, and bright lime.',
      d6_meta: '250 ml · Hot / Iced (sample)',
      d7_name: 'Passionfruit Basil Fizz',
      d7_price: 'IDR 44,000',
      d7_desc: 'Tangy passionfruit pulp lifted with sweet garden basil and fine sparkling water.',
      d7_meta: '300 ml · Iced (sample)',
      d8_name: 'Cucumber Lime Mint Cooler',
      d8_price: 'IDR 39,000',
      d8_desc: 'Pressed cool cucumber, local key lime juice, and bruised garden mint leaves.',
      d8_meta: '300 ml · Iced (sample)',
      d9_name: 'Spiced Archipelago Cacao',
      d9_price: 'IDR 46,000',
      d9_desc: '70% roasted local cacao whisked with gentle cinnamon and a pinch of sea salt.',
      d9_meta: '240 ml · Hot / Iced (sample)',
      promo_label: 'Packages & Promos (Sample)',
      promo_h2: 'Sharing sets for every gathering',
      promo_lead: 'Sample midday bundles, afternoon coffee pairings, and seasonal offers for small groups.',
      pr1_kicker: 'For Two · Sample',
      pr1_title: 'Midday Rona Table',
      pr1_price: 'IDR 225,000 / 2 guests',
      pr1_desc: 'Includes 1 Spiced Grilled Ribs & Chicken, 1 Botanical Bowl, 1 Kecombrang Tofu, and 2 chilled drinks.',
      pr1_terms: 'Monday–Friday, 11:00–15:00 WIB · Sample 2026 period.',
      pr2_kicker: 'Family & Teams · Sample',
      pr2_title: 'Communal Feast (4–6 Guests)',
      pr2_price: 'IDR 540,000 / set',
      pr2_desc: 'Four sharing mains, two starters, one pot of jasmine tea, plus four coffees or mocktails of choice.',
      pr2_terms: 'WhatsApp confirmation recommended 1 day ahead (sample).',
      pr3_kicker: 'Afternoon Break · Sample',
      pr3_title: 'Botanical Coffee Pause',
      pr3_price: '15% Off Bundle',
      pr3_desc: 'Pair any artisan coffee or botanical infusion with Sourdough Kaya Toast or Coconut Panna Cotta.',
      pr3_terms: 'Daily, 14:30–17:30 WIB · Not combined with other offers.',
      amb_label: 'Atmosphere & Spaces',
      amb_h2: 'Three dining zones for every mood',
      amb_lead: 'Pick the corner that fits your day—quiet morning work indoors, breezy courtyard lunch, or an intimate private table.',
      area1_title: 'Indoor Main Hall',
      area1_cap: '32 Seats (sample)',
      area1_desc: 'Gently air-conditioned with tall arched windows, discreet power outlets along side tables, and fresh espresso aroma.',
      area1_meta: 'Ideal for: breakfast, casual meetings, light laptop work',
      area2_title: 'Semi-Outdoor Garden',
      area2_cap: '20 Seats (sample)',
      area2_desc: 'Pale limestone paving shaded by timber pergolas and lush tropical ferns, comfortable morning through dusk.',
      area2_meta: 'Ideal for: unhurried afternoons, pet-friendly outer corner',
      area3_title: 'Private Communal Room',
      area3_cap: '12 Seats (sample)',
      area3_desc: 'One solid oak communal table facing the courtyard with soft daylight and light acoustic partition doors.',
      area3_meta: 'Ideal for: small birthdays, executive lunches, family gatherings',
      amb_img_cap: 'Private Communal Room seating up to 12 guests with crisp linen settings (sample).',
      fac_label: 'Facilities & Highlights',
      fac_h2: 'Practical comfort from arrival to last sip',
      f1_title: 'Fast Wi-Fi & Outlets',
      f1_desc: 'Reliable indoor connection suited for light work with discreet power points along the perimeter benches.',
      f2_title: 'Car & Bicycle Parking',
      f2_desc: 'Shaded side-lot parking guided by attendants for cars, scooters, and dedicated bicycle racks.',
      f3_title: 'Family-Friendly',
      f3_desc: 'High chairs, safe children’s tableware, and mild non-spicy seasoning adjustments available on request.',
      f4_title: 'Wheelchair Access',
      f4_desc: 'Gentle step-free ramp access into the main dining hall and accessible restroom facilities.',
      f5_title: 'Flexible Payments',
      f5_desc: 'Accepts cash, debit/credit cards, bank transfer, and QRIS at the counter (sample info).',
      f6_title: 'Clean, Open Prep',
      f6_desc: 'Daily freshness checks and orderly separation for common guest allergen requests (sample).',
      gal_label: 'Gallery',
      gal_h2: 'A glimpse of Saji Rona spaces and plates',
      gal_lead: 'Six real photographs across our main room, garden terrace, signature dishes, and craft beverages.',
      g1_title: 'Main Dining Room',
      g1_meta: 'Interior · Morning light',
      g2_title: 'Semi-Outdoor Garden',
      g2_meta: 'Courtyard · Shaded pergola',
      g3_title: 'Spiced Grilled Ribs & Chicken',
      g3_meta: 'Main course · Favorite',
      g4_title: 'Archipelago Botanical Bowl',
      g4_meta: 'Healthy plate · Fresh daily',
      g5_title: 'Coffee & Rosemary Blue Tea',
      g5_meta: 'Brew bar · Hot & iced',
      g6_title: 'Private Communal Room',
      g6_meta: 'Seats up to 12 (sample)',
      img_01_alt: 'Sunlit main dining room of Saji Rona with lush indoor plants, light oak tables, and cobalt blue ceramics',
      img_02_alt: 'Semi-outdoor courtyard garden terrace at Saji Rona surrounded by lush tropical foliage',
      img_03_alt: 'Spiced grilled beef short ribs and herb chicken served with coconut rice and bright chili sambal',
      img_04_alt: 'Archipelago botanical bowl with seared sea bass, glazed tempeh, roasted vegetables, and fresh basil',
      img_05_alt: 'Three artisan drinks: iced palm-sugar latte, pour-over carafe, and cobalt butterfly pea tea with rosemary',
      img_06_alt: 'Private communal dining room at Saji Rona with long oak table, cobalt tumblers, and eucalyptus stems',
      contact_label: 'Contact & Reservation',
      contact_h2: 'Reserve a table or ask about small events',
      contact_lead: 'Fill in your visit details below to prepare a pre-filled WhatsApp message automatically (sample number & address).',
      form_title: 'Quick Reservation Form',
      form_sub: 'Validated right in your browser · no server storage.',
      f_name_label: 'Full Name *',
      f_name_ph: 'Example: Raka Pratama',
      f_phone_label: 'WhatsApp Number *',
      f_phone_ph: 'Example: 081234567890',
      f_guests_label: 'Party Size *',
      f_date_label: 'Preferred Date *',
      f_area_label: 'Preferred Zone',
      opt_indoor: 'Indoor Main Hall',
      opt_garden: 'Semi-Outdoor Garden',
      opt_private: 'Private Communal Room',
      f_session_label: 'Dining Session',
      opt_morning: 'Breakfast (08:00 – 11:00)',
      opt_lunch: 'Lunch (11:30 – 15:00)',
      opt_afternoon: 'Afternoon Coffee (15:00 – 17:30)',
      opt_dinner: 'Dinner (18:00 – 21:30)',
      f_note_label: 'Special Notes / Allergies',
      f_note_ph: 'Example: baby chair needed, nut allergy, or small birthday table.',
      form_submit: 'Generate WhatsApp Message',
      info_addr_label: 'Address (Placeholder)',
      info_addr_val: 'Jl. Ciumbuleuit No. 48, Cidadap, Bandung 40141 (sample address)',
      info_wa_label: 'WhatsApp & Phone (Placeholder)',
      info_hours_label: 'Opening Hours (Sample)',
      info_hours_val: 'Daily, 08:00 – 22:00 WIB (last kitchen order 21:15 WIB)',
      info_soc_label: 'Social Media (Placeholder)',
      info_direct_wa: 'Direct WhatsApp',
      map_title: 'Sample map location for Saji Rona Bandung',
      map_caption: 'Placeholder map pin for Ciumbuleuit, Bandung — replace with your actual Google Maps embed URL.',
      footer_desc: 'Modern Indonesian cafe and bistro offering daily spiced plates, small-batch roasted coffee, and a calm garden dining room.',
      footer_nav_heading: 'Navigation',
      footer_contact_heading: 'Visit Us',
      footer_addr: 'Jl. Ciumbuleuit No. 48, Bandung (sample)',
      footer_hours: 'Daily, 08:00 – 22:00 WIB',
      footer_copy: '© 2026 Saji Rona Kitchen & Roastery (demo). All data, prices & contacts are samples.',
      footer_lang_note: 'Available in Bahasa Indonesia & English.'
    }
  };

  var dishData = {
    id: {
      iga: {
        img: 'assets/images/03-iga-ayam-panggang-rempah.webp',
        alt: 'Iga sapi dan ayam bakar bumbu rempah disajikan dengan nasi serai dan sambal segar',
        kicker: 'Hidangan Utama · Rekomendasi Koki (contoh)',
        title: 'Iga & Ayam Panggang Rempah',
        price: 'Rp145.000 / porsi (contoh)',
        desc: 'Kombinasi iga sapi empuk yang dimasak perlahan bersama ayam bakar marinasi serai dan daun jeruk, disajikan di atas piring keramik bersama nasi kelapa hangat, acar bawang merah, dan sambal cabai merah segar.',
        portion: '1–2 orang (sekitar 420 g)',
        spice: 'Sedang (sambal terpisah)',
        addon: 'Ekstra sambal matah / nasi pandan',
        pairing: 'Teh Telang Rosemary Dingin'
      },
      mangkuk: {
        img: 'assets/images/04-mangkuk-botani-nusantara.webp',
        alt: 'Mangkuk botani nusantara berisi ikan kakap panggang, tempe glasir, sayur musim ini, dan herba segar',
        kicker: 'Sajian Sehat · Favorit Makan Siang (contoh)',
        title: 'Mangkuk Botani Nusantara',
        price: 'Rp92.000 / mangkuk (contoh)',
        desc: 'Ikan kakap panggang kulit renyah berpadu tempe glasir rempah, wortel muda, kubis mini panggang, daun kemangi segar, serta saus jeruk nipis dan wijen sangrai.',
        portion: '1 orang (sekitar 360 g)',
        spice: 'Tidak pedas (bisa tambah cabai)',
        addon: 'Tambahan telur setengah matang / nasi merah',
        pairing: 'Jeruk Nipis Timun Mint'
      },
      seduhan: {
        img: 'assets/images/05-kopi-seduhan-teh-telang.webp',
        alt: 'Tiga minuman artisan: es kopi gula aren, seduhan manual pour-over, dan teh bunga telang biru dengan rosemary',
        kicker: 'Bar Seduh · Koleksi Minuman (contoh)',
        title: 'Trio Kopi & Teh Telang Rosemary',
        price: 'Rp38.000 – Rp45.000 (contoh)',
        desc: 'Pilihan minuman andalan dari bar kami: Es Kopi Gula Aren Rona yang lembut, seduhan manual biji lokal Priangan, hingga Teh Telang Rosemary dingin yang menyegarkan.',
        portion: '220 – 300 ml per gelas',
        spice: 'Manis ringan (gula terpisah)',
        addon: 'Opsi susu gandum / ekstra shot espresso',
        pairing: 'Roti Sourdough Selai Kaya Pandan'
      }
    },
    en: {
      iga: {
        img: 'assets/images/03-iga-ayam-panggang-rempah.webp',
        alt: 'Spiced grilled beef short ribs and herb chicken served with coconut rice and bright chili sambal',
        kicker: 'Main Course · Chef’s Pick (sample)',
        title: 'Spiced Grilled Ribs & Chicken',
        price: 'IDR 145,000 / plate (sample)',
        desc: 'Tender slow-braised beef short ribs paired with lemongrass-lime grilled chicken, served on handcrafted stoneware with warm coconut rice, pickled shallots, and bright chili sambal.',
        portion: '1–2 guests (approx. 420 g)',
        spice: 'Medium (sambal served on side)',
        addon: 'Extra sambal matah / pandan rice',
        pairing: 'Iced Rosemary Butterfly Pea Tea'
      },
      mangkuk: {
        img: 'assets/images/04-mangkuk-botani-nusantara.webp',
        alt: 'Archipelago botanical bowl with seared sea bass, glazed tempeh, roasted vegetables, and fresh basil',
        kicker: 'Wholesome Plate · Lunch Favorite (sample)',
        title: 'Archipelago Botanical Bowl',
        price: 'IDR 92,000 / bowl (sample)',
        desc: 'Crisp-skinned seared sea bass alongside spiced glazed tempeh, roasted baby carrots, charred Brussels sprouts, fresh garden basil, and bright citrus sesame dressing.',
        portion: '1 guest (approx. 360 g)',
        spice: 'Non-spicy (chili oil optional)',
        addon: 'Soft-boiled egg / warm red rice',
        pairing: 'Cucumber Lime Mint Cooler'
      },
      seduhan: {
        img: 'assets/images/05-kopi-seduhan-teh-telang.webp',
        alt: 'Three artisan drinks: iced palm-sugar latte, pour-over carafe, and cobalt butterfly pea tea with rosemary',
        kicker: 'Brew Bar · Craft Beverages (sample)',
        title: 'Coffee & Rosemary Blue Tea Trio',
        price: 'IDR 38,000 – 45,000 (sample)',
        desc: 'Signature pours straight from our brew bar: velvety Iced Palm-Sugar Latte, clean local Priangan pour-over, and crisp cobalt Rosemary Butterfly Pea Iced Tea.',
        portion: '220 – 300 ml per glass',
        spice: 'Lightly sweetened (syrup on side)',
        addon: 'Oat milk swap / extra espresso shot',
        pairing: 'Sourdough & Pandan Kaya Toast'
      }
    }
  };

  var currentLang = 'id';
  var activeDishKey = 'iga';

  function getSavedLang() {
    try {
      var saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'id' || saved === 'en') return saved;
    } catch (e) {
      // Abaikan bila localStorage dibatasi
    }
    return 'id';
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (e) {
      // Abaikan bila localStorage dibatasi
    }
  }

  function renderDish(dishKey, animate) {
    activeDishKey = dishKey;
    var group = dishData[currentLang] || dishData.id;
    var data = group[dishKey] || group.iga;

    var imgEl = document.getElementById('dish-img');
    var infoEl = document.getElementById('dish-info');
    var kickerEl = document.getElementById('dish-kicker');
    var titleEl = document.getElementById('dish-title');
    var priceEl = document.getElementById('dish-price');
    var descEl = document.getElementById('dish-desc');
    var portionEl = document.getElementById('dish-portion');
    var spiceEl = document.getElementById('dish-spice');
    var addonEl = document.getElementById('dish-addon');
    var pairingEl = document.getElementById('dish-pairing');
    var waEl = document.getElementById('dish-wa-link');

    if (!imgEl || !infoEl) return;

    function updateFields() {
      imgEl.src = data.img;
      imgEl.alt = data.alt;
      if (kickerEl) kickerEl.textContent = data.kicker;
      if (titleEl) titleEl.textContent = data.title;
      if (priceEl) priceEl.textContent = data.price;
      if (descEl) descEl.textContent = data.desc;
      if (portionEl) portionEl.textContent = data.portion;
      if (spiceEl) spiceEl.textContent = data.spice;
      if (addonEl) addonEl.textContent = data.addon;
      if (pairingEl) pairingEl.textContent = data.pairing;
      if (waEl) {
        var msg =
          currentLang === 'en'
            ? 'Hello Saji Rona, I would like to ask about or reserve a table with ' + data.title + '.'
            : 'Halo Saji Rona, saya ingin bertanya atau memesan meja dengan menu ' + data.title + '.';
        waEl.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
      }
      infoEl.classList.remove('is-switching');
    }

    if (animate) {
      infoEl.classList.add('is-switching');
      window.setTimeout(updateFields, 120);
    } else {
      updateFields();
    }

    var tabButtons = document.querySelectorAll('.dish-tab');
    tabButtons.forEach(function (btn) {
      var isCurrent = btn.getAttribute('data-dish') === dishKey;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    saveLang(currentLang);
    document.documentElement.lang = currentLang;

    var dict = i18n[currentLang];

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) el.setAttribute('alt', dict[key]);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-title');
      if (dict[key] !== undefined) el.setAttribute('title', dict[key]);
    });

    document.title =
      currentLang === 'en'
        ? 'Saji Rona — Modern Indonesian Cafe & Bistro'
        : 'Saji Rona — Kafe & Bistro Nusantara Modern';

    var directWa = document.getElementById('direct-wa-link');
    if (directWa) {
      var directMsg =
        currentLang === 'en'
          ? 'Hello Saji Rona, I would like to reserve a table.'
          : 'Halo Saji Rona, saya ingin melakukan reservasi meja.';
      directWa.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(directMsg);
    }

    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    renderDish(activeDishKey, false);

    // Bersihkan status form lama agar bahasa pesan tidak bercampur
    var statusEl = document.getElementById('form-status');
    if (statusEl) {
      statusEl.className = 'form-status';
      statusEl.textContent = '';
    }
  }

  // 1. Inisialisasi Pengalih Bahasa
  document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-lang-btn');
      if (target && target !== currentLang) applyLanguage(target);
    });
  });

  // 2. Tab Detail Menu Interaktif
  document.querySelectorAll('.dish-tab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-dish');
      if (key && key !== activeDishKey) renderDish(key, true);
    });
  });

  // 3. Menu Mobile Drawer (tutup dengan Escape, klik link, atau klik luar)
  var menuToggle = document.getElementById('menu-toggle');
  var mobileNav = document.getElementById('mobile-nav');

  // Tutup menu otomatis saat layar berpindah ke ukuran desktop
  var desktopQuery = window.matchMedia('(min-width: 721px)');
  function closeMenuOnDesktop(e) {
    if (e.matches) setMenuOpen(false);
  }
  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener('change', closeMenuOnDesktop);
  } else if (desktopQuery.addListener) {
    desktopQuery.addListener(closeMenuOnDesktop);
  }

  function setMenuOpen(isOpen) {
    if (!menuToggle || !mobileNav) return;
    mobileNav.classList.toggle('is-open', isOpen);
    document.documentElement.classList.toggle('menu-open', isOpen);
    menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    mobileNav.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var currentlyOpen = mobileNav.classList.contains('is-open');
      setMenuOpen(!currentlyOpen);
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('click', function (e) {
      if (
        mobileNav.classList.contains('is-open') &&
        !mobileNav.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 720 && mobileNav.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  }

  // Smooth scroll tautan anchor internal dengan kompensasi tinggi navbar fixed
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      var target = document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      var header = document.querySelector('.site-header');
      var offset = header ? header.getBoundingClientRect().height + 12 : 84;
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', hash);
      }
    });
  });

  // 4. Scroll-Spy Navigasi Aktif
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-desktop a'));
  var trackedIds = [
    'tentang-restoran',
    'menu-makanan',
    'suasana-area',
    'galeri',
    'kontak'
  ];

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute('id');
            navLinks.forEach(function (link) {
              var href = link.getAttribute('href');
              link.classList.toggle('is-active', href === '#' + id);
            });
          }
        });
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0.01 }
    );

    trackedIds.forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  // 5. Set default tanggal besok pada input tanggal
  var dateInput = document.getElementById('f-date');
  if (dateInput && !dateInput.value) {
    var tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    var yyyy = tomorrow.getFullYear();
    var mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
    var dd = String(tomorrow.getDate()).padStart(2, '0');
    dateInput.value = yyyy + '-' + mm + '-' + dd;
  }

  // 6. Validasi Formulir Reservasi -> Tautan WhatsApp Aman (tanpa manipulasi string HTML mentah)
  var form = document.getElementById('reservation-form');
  var statusBox = document.getElementById('form-status');

  function clearStatus() {
    while (statusBox.firstChild) {
      statusBox.removeChild(statusBox.firstChild);
    }
  }

  function showError(message) {
    clearStatus();
    statusBox.className = 'form-status is-error';
    statusBox.textContent = message;
  }

  function showSuccess(message, waUrl, linkLabel) {
    clearStatus();
    statusBox.className = 'form-status is-success';
    var p = document.createElement('p');
    p.style.margin = '0';
    p.textContent = message;
    var br = document.createElement('br');
    var a = document.createElement('a');
    a.href = waUrl;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'wa-generated-link';
    a.textContent = linkLabel;
    statusBox.appendChild(p);
    statusBox.appendChild(br);
    statusBox.appendChild(a);
  }

  if (form && statusBox) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('f-name').value.trim();
      var phone = document.getElementById('f-phone').value.trim();
      var guests = parseInt(document.getElementById('f-guests').value, 10);
      var date = document.getElementById('f-date').value.trim();
      var areaSel = document.getElementById('f-area');
      var sessionSel = document.getElementById('f-session');
      var note = document.getElementById('f-note').value.trim();

      var cleanPhone = phone.replace(/[^\d+]/g, '');

      if (name.length < 2) {
        showError(
          currentLang === 'en'
            ? 'Please enter your full name (at least 2 characters).'
            : 'Mohon isi nama lengkap Anda (minimal 2 karakter).'
        );
        return;
      }

      if (cleanPhone.length < 9 || cleanPhone.length > 16) {
        showError(
          currentLang === 'en'
            ? 'Please enter a valid WhatsApp number (9–16 digits).'
            : 'Mohon masukkan nomor WhatsApp yang valid (9–16 digit).'
        );
        return;
      }

      if (isNaN(guests) || guests < 1 || guests > 30) {
        showError(
          currentLang === 'en'
            ? 'Please specify between 1 and 30 guests.'
            : 'Mohon masukkan jumlah tamu antara 1 hingga 30 orang.'
        );
        return;
      }

      if (!date) {
        showError(
          currentLang === 'en'
            ? 'Please choose a preferred dining date.'
            : 'Mohon pilih tanggal rencana kunjungan.'
        );
        return;
      }

      var areaLabel = areaSel.options[areaSel.selectedIndex].textContent;
      var sessionLabel = sessionSel.options[sessionSel.selectedIndex].textContent;

      var lines =
        currentLang === 'en'
          ? [
              'Hello Saji Rona, I would like to reserve a table:',
              'Name: ' + name,
              'WhatsApp: ' + cleanPhone,
              'Guests: ' + guests,
              'Date: ' + date,
              'Session: ' + sessionLabel,
              'Zone: ' + areaLabel,
              note ? 'Notes: ' + note : 'Notes: -'
            ]
          : [
              'Halo Saji Rona, saya ingin melakukan reservasi meja:',
              'Nama: ' + name,
              'WhatsApp: ' + cleanPhone,
              'Jumlah Tamu: ' + guests + ' orang',
              'Tanggal: ' + date,
              'Sesi: ' + sessionLabel,
              'Area: ' + areaLabel,
              note ? 'Catatan: ' + note : 'Catatan: -'
            ];

      var waUrl = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      showSuccess(
        currentLang === 'en'
          ? 'Your reservation draft is ready. Click the button below to continue on WhatsApp:'
          : 'Draf reservasi Anda sudah siap. Klik tombol di bawah untuk membuka WhatsApp:',
        waUrl,
        currentLang === 'en' ? 'Open WhatsApp Now →' : 'Buka WhatsApp Sekarang →'
      );
    });
  }

  // Mulai dengan bahasa tersimpan (default Indonesia)
  applyLanguage(getSavedLang());
})();
