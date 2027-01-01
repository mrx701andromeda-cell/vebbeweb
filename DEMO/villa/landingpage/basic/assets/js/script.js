/* ==========================================================================
   TERAS SENJA — Vanilla JS (Tanpa Framework)
   Fitur: Dwi-bahasa (ID / EN) dengan localStorage, menu mobile, penanda
          navigasi aktif, pilihan ringkasan unit, validasi form -> WhatsApp.
   ========================================================================== */

(function () {
  "use strict";

  // Nomor WhatsApp placeholder (ganti dengan nomor bisnis asli, format internasional tanpa +)
  var WHATSAPP_NUMBER = "6281234567890";
  var LANG_STORAGE_KEY = "teras-senja-lang";
  var currentLang = "id";
  var currentUnitKey = "senja";

  // Kamus Lengkap Bahasa Indonesia & English
  var i18n = {
    id: {
      page_title: "Teras Senja — Vila Privat Tenang Bernuansa Kriya Hangat",
      meta_desc: "Teras Senja adalah vila privat contoh dengan arsitektur batu kapur, kayu jati, kolam renang batu hijau, dan suasana senja yang tenang. Hubungi langsung via WhatsApp.",
      skip_link: "Langsung ke konten utama",
      nav_aria: "Navigasi utama",
      lang_aria: "Pilih bahasa",
      nav_about: "Tentang",
      nav_units: "Unit Villa",
      nav_experience: "Pengalaman",
      nav_gallery: "Galeri",
      nav_contact: "Hubungi",
      mobile_cta: "Hubungi via WhatsApp",
      menu_open: "Buka menu navigasi",
      menu_close: "Tutup menu navigasi",

      hero_eyebrow_1: "Vila Privat Contoh",
      hero_eyebrow_2: "Ubud, Gianyar (ilustrasi lokasi)",
      hero_title_1: "Tempat pulang untuk",
      hero_title_em: "senja",
      hero_title_2: "yang pelan.",
      hero_desc: "Dinding kapur hangat, kayu jati tua, dan kolam batu hijau yang memantulkan langit sore. Teras Senja menghadirkan penginapan privat berskala kecil bagi tamu yang merindukan sunyi tanpa terasa kaku.",
      hero_cta_primary: "Tanya Ketersediaan",
      hero_cta_secondary: "Lihat tipe unit",
      hero_wa_prefill: "Halo Teras Senja, saya ingin menanyakan ketersediaan menginap.",
      hero_slip_title: "Jam Senja · 17.30",
      hero_slip_desc: "Teh hangat & lentera kuningan dinyalakan di teras setiap sore.",
      alt_hero: "Eksterior Teras Senja saat matahari terbenam dengan teras kayu, dinding kapur hangat, dan kolam renang infinity menghadap lembah hijau",

      ledger_aria: "Ringkasan properti contoh",
      ledger_1_dt: "Koleksi hunian",
      ledger_1_dd: "03 Unit",
      ledger_1_note: "Vila privat satu lantai (contoh)",
      ledger_2_dt: "Kapasitas tamu",
      ledger_2_dd: "2–4 Orang",
      ledger_2_note: "Tersedia ekstra kasur terbatas",
      ledger_3_dt: "Kolam privat",
      ledger_3_dd: "Batu Hijau",
      ledger_3_note: "Air tenang tanpa bau kaporit tajam",
      ledger_4_dt: "Mulai dari",
      ledger_4_dd: "Rp 2,25 jt",
      ledger_4_note: "Tarif malam hari kerja (contoh)",

      alt_about: "Ruang tamu semi-terbuka Teras Senja dengan sofa linen ivory, meja kayu jati, dan pintu lengkung menghadap kebun tropis",
      about_kicker: "Tentang Teras Senja",
      about_heading: "Dibangun lambat dengan tangan, supaya tamu bisa benar-benar melambat.",
      about_p1: "Teras Senja lahir dari gagasan sederhana: penginapan yang terasa seperti rumah kawan dekat, bukan gedung besar yang bising. Hanya ada tiga unit berdiri di atas lahan taman rindang agar aliran angin, suara serangga malam, dan privasi setiap tamu tetap terjaga.",
      about_p2: "Seluruh material dipilih dari lingkungan sekitar—batu kapur berpori, kayu jati olahan ulang, kain linen tanpa pemutih keras, serta lampu kuningan tua yang makin indah seiring waktu. Lokasi berada sekitar dua puluh menit dari pusat Ubud (contoh jarak untuk demo).",
      values_aria: "Keunggulan utama Teras Senja",
      val_1_h: "Privasi Terjaga Penuh",
      val_1_p: "Setiap unit memiliki gerbang kayu tersendiri, taman tertutup, dan kolam yang tidak saling berhadapan.",
      val_2_h: "Dikelola Tuan Rumah",
      val_2_p: "Tim kecil yang akrab menyambut langsung dan siap membantu kebutuhan harian tanpa alur rumit.",
      val_3_h: "Kriya Lokal Otentik",
      val_3_p: "Dari cangkir tanah liat hingga anyaman rotan, perabot dibuat pengrajin desa sekitar (contoh cerita).",

      units_kicker: "Tipe Villa & Unit",
      units_heading: "Tiga karakter ruang, satu ketenangan yang sama.",
      unit_tabs_aria: "Pilih tipe unit villa",
      tab_senja: "Vila Senja",
      tab_keluarga: "Vila Pelataran",
      tab_paviliun: "Paviliun Taman",
      spec_rooms: "Jumlah kamar",
      spec_capacity: "Kapasitas tamu",
      spec_area: "Luas area",
      spec_rate: "Tarif referensi",
      unit_dir_aria: "Ringkasan semua unit",
      dir_1_h: "Vila Senja · 1 Kamar",
      dir_1_p: "Untuk 2 tamu · Kolam privat 6 × 3 m · Bathtub teraso · Teras senja.",
      dir_1_r: "Mulai Rp 2.250.000 / malam (contoh)",
      dir_2_h: "Vila Pelataran · 2 Kamar",
      dir_2_p: "Untuk 4 tamu · Ruang keluarga luas · Dapur ringkas · Kolam 8 × 3,5 m.",
      dir_2_r: "Mulai Rp 3.600.000 / malam (contoh)",
      dir_3_h: "Paviliun Taman · 1 Suite",
      dir_3_p: "Untuk 2–3 tamu · Sudut baca privat · Taman rimbun · Dek santai lebar.",
      dir_3_r: "Mulai Rp 2.850.000 / malam (contoh)",

      alt_bath: "Kamar mandi semi-terbuka dengan bathtub teraso putih, pancuran kuningan tua, dan tanaman pakis hijau di bawah sinar matahari lembut",
      bath_caption: "Kamar mandi semi-terbuka berlapis kapur & pancuran kuningan tua.",
      detail_kicker: "Detail Unit Villa",
      detail_heading: "Rancangan ruang yang membiarkan angin dan cahaya bekerja.",
      detail_lead: "Berikut ilustrasi spesifikasi ruang untuk unit utama Vila Senja Satu Kamar agar tamu dapat membayangkan tata letak dan kelengkapan sebelum memesan.",
      det_1_k: "Kamar tidur",
      det_1_v: "Ranjang jati ukuran king, seprai linen sejuk, pendingin udara senyap, jendela lengkung penuh.",
      det_2_k: "Kamar mandi",
      det_2_v: "Semi-terbuka dengan bak rendam teraso, pancuran air hangat, handuk katun tebal, sabun herbal lokal.",
      det_3_k: "Kolam privat",
      det_3_v: "Batu hijau alami kedalaman 1,2 m, dikelilingi dek batu andesit dan dua kursi santai kayu.",
      det_4_k: "Dapur ringkas",
      det_4_v: "Dispenser air minum, ketel seduh, cangkir keramik, kulkas mini, dan peralatan teh serta kopi lokal.",
      plan_aria: "Ilustrasi skematik denah Vila Senja Satu Kamar",
      plan_pool_title: "KOLAM PRIVAT",
      plan_pool_sub: "6 × 3 m (contoh)",
      plan_terrace: "TERAS SENJA",
      plan_bed_title: "KAMAR UTAMA",
      plan_bed_sub: "Ranjang King",
      plan_bath: "MANDI TAMAN",
      plan_kitchen: "DAPUR RINGKAS",
      plan_cap_l: "Skema tata letak ilustratif · Vila Senja",
      plan_cap_r: "± 115 m² (contoh)",

      fac_kicker: "Fasilitas Villa",
      fac_heading: "Yang esensial dirawat baik, tanpa keramaian berlebihan.",
      fac_lead: "Fasilitas difokuskan pada kenyamanan menginap nyata: air yang bersih, udara segar, jaringan stabil bila perlu bekerja singkat, dan ruang teduh di luar kamar.",
      fac_1_h: "Kolam Batu Hijau & Taman Teduh",
      fac_1_p: "Setiap kolam dirawat harian dan dikelilingi pohon kamboja, pakis, serta kursi santai linen.",
      fac_2_h: "Ruang Keluarga Semi-Terbuka",
      fac_2_p: "Meja jati panjang dan sofa nyaman menghadap kebun, ideal untuk mengobrol sore atau membaca buku.",
      fac_3_h: "Wi-Fi Stabil & Sudut Kerja",
      fac_3_p: "Koneksi internet nirkabel tersedia di area kamar dan teras untuk tamu yang tetap perlu terhubung.",
      fac_4_h: "Parkir Privat & Tata Graha Harian",
      fac_4_p: "Area parkir aman dekat gerbang utama serta pembersihan kamar terjadwal sesuai permintaan privasi.",
      alt_pool: "Kolam renang privat batu hijau dikelilingi taman tropis rindang dengan dua kursi santai kayu dan meja kuningan",

      exp_kicker: "Pengalaman Menginap",
      exp_heading: "Satu hari tenang dari embun pagi sampai lentera menyala.",
      exp_lead: "Tanpa jadwal ketat. Tamu bebas memilih ritme sendiri—berendam lebih lama, berjalan pagi ke jalur persawahan terdekat, atau sekadar mendengarkan hujan dari teras.",
      rit_1_h: "Sarapan Hangat di Teras",
      rit_1_p: "Pilihan menu rumahan lokal atau buah tropis musiman disajikan tepat waktu di meja kayu Anda.",
      rit_2_h: "Siang Teduh di Tepi Kolam",
      rit_2_p: "Bayangan pohon menaungi sebagian permukaan kolam, nyaman untuk beristirahat tanpa terik langsung.",
      rit_3_h: "Ritual Teh Senja",
      rit_3_p: "Teko keramik berisi teh rempah hangat dan kudapan pasar lokal diantar saat langit mulai jingga.",
      rit_4_h: "Malam Tenang Berpenerang Lembut",
      rit_4_p: "Pencahayaan taman dirancang redup hangat supaya suara alam tetap menjadi latar utama.",
      alt_tea: "Nampan anyaman dengan teko keramik teh hangat, kue tradisional lokal, dan lentera kuningan menyala di teras saat senja",
      tea_caption: "Sajian teh rempah & jajanan pasar sore (ilustrasi fasilitas contoh).",

      pkg_kicker: "Paket & Penawaran",
      pkg_heading: "Pilihan menginap sederhana dengan benefit transparan.",
      pkg_lead_1: "Seluruh tarif dan benefit di bawah ini adalah ",
      pkg_lead_strong: "data contoh",
      pkg_lead_2: " untuk keperluan tampilan demo. Harga akhir dan periode ketersediaan dikonfirmasi langsung melalui WhatsApp.",
      pkg_1_num: "Paket 01",
      pkg_1_h: "Singgah Akhir Pekan",
      pkg_1_term: "2 malam · Vila Senja (contoh tarif)",
      pkg_1_b1: "Sarapan hangat harian untuk 2 tamu",
      pkg_1_b2: "Teh senja & kudapan lokal 1 kali",
      pkg_1_b3: "Minuman selamat datang saat tiba",
      pkg_1_b4: "Check-out fleksibel bila tidak padat",
      pkg_1_wa: "Halo Teras Senja, saya tertarik dengan Paket Singgah Akhir Pekan.",
      pkg_2_num: "Paket 02 · Paling Diminati",
      pkg_2_h: "Retret Tiga Malam",
      pkg_2_term: "3 malam · Vila Senja / Paviliun (contoh tarif)",
      pkg_2_b1: "Sarapan hangat harian untuk 2 tamu",
      pkg_2_b2: "Antar-jemput bandara satu arah",
      pkg_2_b3: "Teh senja setiap sore selama menginap",
      pkg_2_b4: "Diskon 15% layanan makan malam privat",
      pkg_2_wa: "Halo Teras Senja, saya tertarik dengan Paket Retret Tiga Malam.",
      pkg_3_num: "Paket 03",
      pkg_3_h: "Libur Keluarga Kecil",
      pkg_3_term: "2 malam · Vila Pelataran 2 Kamar (contoh tarif)",
      pkg_3_b1: "Sarapan hangat harian untuk 4 tamu",
      pkg_3_b2: "Setup teh sore di ruang keluarga",
      pkg_3_b3: "Layanan tata graha & handuk ekstra",
      pkg_3_b4: "Rekomendasi rute wisata desa terdekat",
      pkg_3_wa: "Halo Teras Senja, saya tertarik dengan Paket Libur Keluarga Kecil.",
      pkg_cta: "Tanyakan Paket",
      pkg_disclaimer: "Catatan: Harga, periode promo, dan ketentuan pembayaran bersifat contoh. Konfirmasi tanggal dilakukan manual melalui WhatsApp (bukan sistem booking otomatis).",

      ext_kicker: "Layanan Tambahan",
      ext_heading: "Disiapkan hanya sesuai permintaan tamu.",
      ext_1_h: "Sarapan Spesial Terapung",
      ext_1_p: "Pilihan penyajian nampan sarapan pagi di kolam privat dengan pemberitahuan sehari sebelumnya.",
      ext_2_h: "Antar-Jemput Bandara",
      ext_2_p: "Layanan mobil pribadi ber-AC dari dan menuju Bandara Ngurah Rai (tarif jarak contoh).",
      ext_3_h: "Makan Malam Rumahan",
      ext_3_p: "Menu hidangan Nusantara dimasak segar oleh koki lokal dan ditata sederhana di teras unit.",
      ext_4_h: "Housekeeping Tambahan",
      ext_4_p: "Penggantian linen, perawatan taman tambahan, atau laundry pakaian harian atas permintaan.",

      gal_kicker: "Galeri Foto",
      gal_heading: "Potongan cahaya, sudut ruang, dan suasana tenang.",
      gal_lead: "Enam dokumentasi utama Teras Senja dalam bingkai arsitektural yang terinspirasi dari lengkung pintu dan lembar kartu tamu.",
      alt_gal_1: "Teras luar villa menghadap kolam dan lembah hijau saat matahari terbenam",
      alt_gal_2: "Ruang keluarga terbuka dengan sofa linen ivory dan cahaya sore",
      alt_gal_3: "Kamar mandi semi-terbuka dengan bathtub teraso dan pancuran kuningan",
      alt_gal_4: "Teh rempah dalam teko keramik dan lentera kuningan di teras kayu",
      alt_gal_5: "Kolam renang batu hijau dengan kursi santai kayu di halaman taman",
      alt_gal_6: "Kamar tidur utama berlapis linen hangat menghadap dedaunan taman",
      gal_1_cap: "Teras Utama Saat Senja",
      gal_2_cap: "Ruang Tengah & Pintu Lengkung",
      gal_3_cap: "Mandi Taman Semi-Terbuka",
      gal_4_cap: "Sajian Teh Sore & Lentera",
      gal_5_cap: "Kolam Batu Hijau & Taman",
      gal_6_cap: "Kamar Tidur Utama",

      cnt_kicker: "Kontak & Lokasi",
      cnt_heading: "Mari rencanakan tanggal tenang Anda berikutnya.",
      cnt_lead: "Seluruh pertanyaan ketersediaan, tarif akhir, dan permintaan khusus dilayani langsung melalui WhatsApp resmi pengelola tanpa biaya perantara.",
      cnt_wa_label: "WhatsApp (contoh)",
      cnt_mail_label: "Surel (contoh)",
      cnt_addr_label: "Alamat properti (placeholder)",
      social_aria: "Tautan media sosial",
      cnt_wa_direct: "WhatsApp Langsung",

      form_h: "Kirim Pesan Ketersediaan",
      form_sub: "Formulir ini tidak menyimpan data ke server; pesan langsung disiapkan untuk dikirim via WhatsApp.",
      form_name_l: "Nama lengkap *",
      form_name_ph: "Contoh: Nadia Pratama",
      form_phone_l: "No. WhatsApp *",
      form_date_l: "Rencana check-in *",
      form_guests_l: "Jumlah tamu",
      opt_g2: "2 orang",
      opt_g3: "3 orang",
      opt_g4: "4 orang",
      form_unit_l: "Pilihan unit",
      opt_u1: "Vila Senja Satu Kamar",
      opt_u2: "Vila Pelataran Dua Kamar",
      opt_u3: "Paviliun Taman Utama",
      form_note_l: "Catatan tambahan (opsional)",
      form_note_ph: "Misal: lama menginap, kebutuhan sarapan khusus, atau penjemputan bandara.",
      form_submit: "Lanjutkan ke WhatsApp",
      err_nama: "Mohon tuliskan nama lengkap Anda.",
      err_telepon: "Masukkan nomor WhatsApp atau telepon yang valid.",
      err_checkin: "Pilih perkiraan tanggal menginap.",
      err_summary: "Periksa kembali kolom bertanda merah sebelum melanjutkan ke WhatsApp.",
      fb_prefix: "Pesan siap dikirim melalui WhatsApp. Jika jendela WhatsApp tidak terbuka otomatis, buka ",
      fb_link: "tautan WhatsApp ini",

      map_h: "Peta Lokasi (Ilustrasi Ubud, Bali)",
      map_link: "Buka di Google Maps",
      map_title: "Peta lokasi contoh Teras Senja di Ubud, Bali",

      footer_note: "Contoh website satu halaman kategori Villa dengan arah desain kriya kontemporer hangat. Seluruh tarif, alamat, kontak, dan cerita properti bersifat ilustrasi untuk demo.",
      footer_nav_h: "Navigasi",
      footer_nav_1: "Beranda",
      footer_nav_2: "Tentang Villa",
      footer_nav_3: "Unit & Fasilitas",
      footer_cnt_h: "Kontak Demo",
      footer_wa: "WA: +62 812-3456-7890 (contoh)",
      footer_copy: "Teras Senja (Demo). Seluruh konten contoh dapat diganti sesuai identitas usaha.",
      footer_lang_tag: "Bahasa Indonesia & English · Single Page",

      wa_msg_intro: "Halo Teras Senja, saya ingin bertanya mengenai ketersediaan menginap.",
      wa_lbl_name: "Nama",
      wa_lbl_phone: "No. Telepon",
      wa_lbl_unit: "Pilihan Unit",
      wa_lbl_date: "Rencana Check-in",
      wa_lbl_guests: "Jumlah Tamu",
      wa_guests_suffix: "orang",
      wa_lbl_note: "Catatan"
    },

    en: {
      page_title: "Teras Senja — Quiet Private Villa in Warm Contemporary Craft",
      meta_desc: "Teras Senja is a sample private villa featuring limestone walls, reclaimed teak, green-stone plunge pools, and peaceful twilight rituals. Reach us directly on WhatsApp.",
      skip_link: "Skip to main content",
      nav_aria: "Primary navigation",
      lang_aria: "Select language",
      nav_about: "About",
      nav_units: "Villa Units",
      nav_experience: "Experience",
      nav_gallery: "Gallery",
      nav_contact: "Contact",
      mobile_cta: "Contact via WhatsApp",
      menu_open: "Open navigation menu",
      menu_close: "Close navigation menu",

      hero_eyebrow_1: "Sample Private Villa",
      hero_eyebrow_2: "Ubud, Gianyar (sample location)",
      hero_title_1: "A quiet return for",
      hero_title_em: "slow",
      hero_title_2: "evenings.",
      hero_desc: "Warm limewash walls, seasoned teak timber, and green-stone plunge pools reflecting the amber sky. Teras Senja offers an intimate private stay for guests seeking stillness without formality.",
      hero_cta_primary: "Check Availability",
      hero_cta_secondary: "Explore villa units",
      hero_wa_prefill: "Hello Teras Senja, I would like to inquire about stay availability.",
      hero_slip_title: "Dusk Hour · 17:30",
      hero_slip_desc: "Warm tea & aged brass lanterns are lit on the veranda every evening.",
      alt_hero: "Exterior of Teras Senja at sunset with timber veranda, warm limestone walls, and infinity plunge pool facing the green valley",

      ledger_aria: "Sample property summary",
      ledger_1_dt: "Villa collection",
      ledger_1_dd: "03 Units",
      ledger_1_note: "Single-storey private villas (sample)",
      ledger_2_dt: "Guest capacity",
      ledger_2_dd: "2–4 Guests",
      ledger_2_note: "Limited extra bedding available",
      ledger_3_dt: "Private pool",
      ledger_3_dd: "Green Stone",
      ledger_3_note: "Gentle water with low chlorine scent",
      ledger_4_dt: "Starting from",
      ledger_4_dd: "IDR 2.25M",
      ledger_4_note: "Weekday nightly rate (sample)",

      alt_about: "Open-air living room of Teras Senja with ivory linen sofa, teak table, and arched doorway facing the tropical garden",
      about_kicker: "About Teras Senja",
      about_heading: "Built slowly by hand, so guests can truly slow down.",
      about_p1: "Teras Senja grew from a simple idea: a stay that feels like a close friend's home rather than a noisy resort. Just three villas sit within a shaded garden so cross-breezes, evening crickets, and privacy remain intact.",
      about_p2: "Every material is sourced nearby—porous limestone, reclaimed teak, unbleached linen, and aged brass fixtures that soften gracefully over time. About twenty minutes from central Ubud (illustrative distance).",
      values_aria: "Key highlights of Teras Senja",
      val_1_h: "Complete Privacy",
      val_1_p: "Each villa features its own timber gate, enclosed garden, and a pool tucked completely out of sight.",
      val_2_h: "Host-Led Care",
      val_2_p: "A small, familiar team greets you directly and handles daily requests without stiff procedures.",
      val_3_h: "Authentic Local Craft",
      val_3_p: "From hand-thrown cups to woven rattan, furnishings come from neighbouring village artisans (sample story).",

      units_kicker: "Villa Types & Units",
      units_heading: "Three spatial moods, one shared sense of calm.",
      unit_tabs_aria: "Choose a villa unit type",
      tab_senja: "Senja Villa",
      tab_keluarga: "Courtyard Villa",
      tab_paviliun: "Garden Pavilion",
      spec_rooms: "Bedrooms",
      spec_capacity: "Guest capacity",
      spec_area: "Floor area",
      spec_rate: "Reference rate",
      unit_dir_aria: "Summary of all units",
      dir_1_h: "Senja Villa · 1 Bedroom",
      dir_1_p: "For 2 guests · Private 6 × 3 m pool · Terrazzo tub · Sunset terrace.",
      dir_1_r: "From IDR 2,250,000 / night (sample)",
      dir_2_h: "Courtyard Villa · 2 Bedrooms",
      dir_2_p: "For 4 guests · Generous living pavilion · Kitchenette · 8 × 3.5 m pool.",
      dir_2_r: "From IDR 3,600,000 / night (sample)",
      dir_3_h: "Garden Pavilion · 1 Suite",
      dir_3_p: "For 2–3 guests · Private reading nook · Lush garden · Wide lounge deck.",
      dir_3_r: "From IDR 2,850,000 / night (sample)",

      alt_bath: "Semi-outdoor bathroom with matte cream terrazzo soaking tub, aged brass shower, and tropical ferns in dappled light",
      bath_caption: "Semi-outdoor limewash bathroom with aged brass rain shower.",
      detail_kicker: "Villa Unit Details",
      detail_heading: "Spaces shaped to let breeze and daylight lead.",
      detail_lead: "Below is an illustrative layout overview for our flagship One-Bedroom Senja Villa to help you picture every room before inquiring.",
      det_1_k: "Bedroom",
      det_1_v: "King-size teak bed, breathable linen sheets, quiet air-conditioning, and full arched garden window.",
      det_2_k: "Bathroom",
      det_2_v: "Semi-outdoor layout with terrazzo soaking tub, warm rain shower, plush cotton towels, and herbal soap.",
      det_3_k: "Private pool",
      det_3_v: "Natural green stone at 1.2 m depth, bordered by andesite decking and two teak loungers.",
      det_4_k: "Kitchenette",
      det_4_v: "Drinking water dispenser, kettle, ceramic cups, mini fridge, and local tea and coffee supplies.",
      plan_aria: "Schematic floorplan illustration for One-Bedroom Senja Villa",
      plan_pool_title: "PRIVATE POOL",
      plan_pool_sub: "6 × 3 m (sample)",
      plan_terrace: "SUNSET DECK",
      plan_bed_title: "MASTER SUITE",
      plan_bed_sub: "King Bed",
      plan_bath: "GARDEN BATH",
      plan_kitchen: "KITCHENETTE",
      plan_cap_l: "Illustrative floorplan · Senja Villa",
      plan_cap_r: "± 115 m² (sample)",

      fac_kicker: "Villa Facilities",
      fac_heading: "Essentials kept carefully, without unnecessary noise.",
      fac_lead: "Every facility serves real rest: clean pool water, fresh air, steady Wi-Fi when needed, and shaded outdoor corners.",
      fac_1_h: "Green-Stone Pool & Shaded Garden",
      fac_1_p: "Tended daily and framed by frangipani trees, ferns, and linen-cushioned teak loungers.",
      fac_2_h: "Open-Air Living Pavilion",
      fac_2_p: "A solid teak table and deep linen sofa overlooking foliage, made for slow talks and quiet reading.",
      fac_3_h: "Reliable Wi-Fi & Work Corner",
      fac_3_p: "Wireless internet reaches both bedroom and veranda whenever you need to stay connected.",
      fac_4_h: "Private Parking & Daily Care",
      fac_4_p: "Secure parking near the entry gate and flexible housekeeping tailored to your privacy.",
      alt_pool: "Private green-stone swimming pool framed by lush tropical garden with two teak sun loungers and a brass side table",

      exp_kicker: "Stay Experience",
      exp_heading: "One unhurried day from morning mist to brass lanterns.",
      exp_lead: "No rigid schedule. Set your own rhythm—linger in the bath, walk nearby rice paths at dawn, or simply watch the rain from the deck.",
      rit_1_h: "Warm Breakfast on the Terrace",
      rit_1_p: "Home-cooked local plates or seasonal tropical fruit served right at your timber table.",
      rit_2_h: "Shaded Midday Poolside",
      rit_2_p: "Mature canopy shades half the pool, making midday rests cool and comfortable.",
      rit_3_h: "Sunset Tea Ritual",
      rit_3_p: "A clay teapot of spiced tea and traditional market cakes brought out as the sky turns amber.",
      rit_4_h: "Softly Lit Quiet Evenings",
      rit_4_p: "Low garden lighting keeps nightfall gentle so insects and breeze stay centre stage.",
      alt_tea: "Woven palm tray holding handmade clay teapot, traditional Indonesian snacks, and glowing brass lantern on timber veranda at dusk",
      tea_caption: "Spiced afternoon tea & local market sweets (illustrative sample amenity).",

      pkg_kicker: "Packages & Offers",
      pkg_heading: "Straightforward stays with clear inclusions.",
      pkg_lead_1: "All rates and inclusions below are ",
      pkg_lead_strong: "sample data",
      pkg_lead_2: " for demo display. Final quotes and availability are confirmed directly via WhatsApp.",
      pkg_1_num: "Package 01",
      pkg_1_h: "Weekend Pause",
      pkg_1_term: "2 nights · Senja Villa (sample rate)",
      pkg_1_b1: "Daily warm breakfast for 2 guests",
      pkg_1_b2: "One-time sunset tea & local sweets",
      pkg_1_b3: "Welcome drink upon arrival",
      pkg_1_b4: "Flexible check-out when available",
      pkg_1_wa: "Hello Teras Senja, I am interested in the Weekend Pause package.",
      pkg_2_num: "Package 02 · Most Popular",
      pkg_2_h: "Three-Night Retreat",
      pkg_2_term: "3 nights · Senja Villa / Pavilion (sample rate)",
      pkg_2_b1: "Daily warm breakfast for 2 guests",
      pkg_2_b2: "One-way private airport transfer",
      pkg_2_b3: "Daily sunset tea throughout your stay",
      pkg_2_b4: "15% off private terrace dinner",
      pkg_2_wa: "Hello Teras Senja, I am interested in the Three-Night Retreat package.",
      pkg_3_num: "Package 03",
      pkg_3_h: "Small Family Escape",
      pkg_3_term: "2 nights · Courtyard Villa 2-BR (sample rate)",
      pkg_3_b1: "Daily warm breakfast for 4 guests",
      pkg_3_b2: "Afternoon tea setup in the living room",
      pkg_3_b3: "Daily housekeeping & extra towels",
      pkg_3_b4: "Curated local village walking notes",
      pkg_3_wa: "Hello Teras Senja, I am interested in the Small Family Escape package.",
      pkg_cta: "Inquire Package",
      pkg_disclaimer: "Note: Rates, promotional windows, and booking terms are illustrative samples. Dates are confirmed manually on WhatsApp (no automated booking engine).",

      ext_kicker: "Additional Services",
      ext_heading: "Prepared only upon guest request.",
      ext_1_h: "Floating Morning Tray",
      ext_1_p: "Private breakfast arranged on a floating tray in your pool with one day's notice.",
      ext_2_h: "Airport Transfer",
      ext_2_p: "Private air-conditioned car to and from Ngurah Rai Airport (sample distance rate).",
      ext_3_h: "Home-Cooked Dinner",
      ext_3_p: "Fresh Indonesian dishes prepared by a local cook and set quietly on your terrace.",
      ext_4_h: "Extra Housekeeping",
      ext_4_p: "Fresh linen refresh, additional garden care, or daily laundry upon request.",

      gal_kicker: "Photo Gallery",
      gal_heading: "Quiet light, corners of craft, and unhurried air.",
      gal_lead: "Six signature frames of Teras Senja presented in architectural silhouettes inspired by arched doorways and stamped guest cards.",
      alt_gal_1: "Villa outdoor veranda facing pool and green valley at dusk",
      alt_gal_2: "Open-air living room with ivory linen sofa and late afternoon sun",
      alt_gal_3: "Semi-outdoor bathroom with terrazzo tub and aged brass shower",
      alt_gal_4: "Warm spiced tea in clay teapot beside a glowing brass lantern on the deck",
      alt_gal_5: "Green-stone swimming pool with teak loungers in a lush courtyard",
      alt_gal_6: "Master bedroom layered in warm linen looking toward tropical foliage",
      gal_1_cap: "Main Terrace at Dusk",
      gal_2_cap: "Living Pavilion & Arched Door",
      gal_3_cap: "Semi-Outdoor Garden Bath",
      gal_4_cap: "Evening Tea & Lantern",
      gal_5_cap: "Green-Stone Pool & Garden",
      gal_6_cap: "Master Bedroom Suite",

      cnt_kicker: "Contact & Location",
      cnt_heading: "Let us plan your next quiet dates together.",
      cnt_lead: "All availability inquiries, final quotes, and special requests are handled directly on WhatsApp with no middleman fees.",
      cnt_wa_label: "WhatsApp (sample)",
      cnt_mail_label: "Email (sample)",
      cnt_addr_label: "Property address (placeholder)",
      social_aria: "Social media links",
      cnt_wa_direct: "Direct WhatsApp",

      form_h: "Send Availability Inquiry",
      form_sub: "This form stores nothing on a server; your message is prepared directly for WhatsApp.",
      form_name_l: "Full name *",
      form_name_ph: "e.g. Daniel Carter",
      form_phone_l: "WhatsApp number *",
      form_date_l: "Preferred check-in *",
      form_guests_l: "Number of guests",
      opt_g2: "2 guests",
      opt_g3: "3 guests",
      opt_g4: "4 guests",
      form_unit_l: "Preferred unit",
      opt_u1: "One-Bedroom Senja Villa",
      opt_u2: "Two-Bedroom Courtyard Villa",
      opt_u3: "Garden Pavilion Suite",
      form_note_l: "Additional notes (optional)",
      form_note_ph: "e.g. length of stay, dietary requests, or airport pickup.",
      form_submit: "Continue to WhatsApp",
      err_nama: "Please enter your full name.",
      err_telepon: "Please provide a valid WhatsApp or phone number.",
      err_checkin: "Please select your preferred check-in date.",
      err_summary: "Please review the highlighted fields before opening WhatsApp.",
      fb_prefix: "Your message is ready for WhatsApp. If WhatsApp did not open automatically, click ",
      fb_link: "this WhatsApp link",

      map_h: "Location Map (Illustrative Ubud, Bali)",
      map_link: "Open in Google Maps",
      map_title: "Sample location map for Teras Senja in Ubud, Bali",

      footer_note: "Sample single-page Villa website crafted with warm contemporary textures. All rates, addresses, contacts, and stories are illustrative placeholders.",
      footer_nav_h: "Navigation",
      footer_nav_1: "Home",
      footer_nav_2: "About Villa",
      footer_nav_3: "Units & Facilities",
      footer_cnt_h: "Demo Contact",
      footer_wa: "WA: +62 812-3456-7890 (sample)",
      footer_copy: "Teras Senja (Demo). All sample copy may be replaced with your business details.",
      footer_lang_tag: "Bahasa Indonesia & English · Single Page",

      wa_msg_intro: "Hello Teras Senja, I would like to inquire about stay availability.",
      wa_lbl_name: "Name",
      wa_lbl_phone: "Phone / WA",
      wa_lbl_unit: "Preferred Unit",
      wa_lbl_date: "Check-in Date",
      wa_lbl_guests: "Guests",
      wa_guests_suffix: "guests",
      wa_lbl_note: "Notes"
    }
  };

  // Data Tipe Unit Dwi-Bahasa (memakai ulang 6 foto unik yang sama)
  var unitData = {
    id: {
      senja: {
        meta: "Unit 01 · Favorit Pasangan · Contoh",
        title: "Vila Senja Satu Kamar",
        desc: "Dirancang untuk dua tamu yang mencari ketenangan. Kamar tidur menghadap taman dengan ranjang jati rendah, kamar mandi semi-terbuka berlapis kapur, dan teras kayu langsung menuju kolam batu hijau.",
        kamar: "1 Kamar Tidur",
        kapasitas: "Maks. 2 Tamu",
        luas: "± 115 m² (contoh)",
        tarif: "Rp 2.250.000 / malam (contoh)",
        img: "assets/images/03-unit-kamar-utama.webp",
        alt: "Interior kamar tidur utama Vila Senja Satu Kamar dengan jendela lengkung menghadap taman tropis",
        ctaText: "Tanyakan Vila Senja",
        waPrefill: "Halo Teras Senja, saya ingin menanyakan ketersediaan untuk Vila Senja Satu Kamar.",
        selectVal: "Vila Senja Satu Kamar"
      },
      keluarga: {
        meta: "Unit 02 · Keluarga Kecil · Contoh",
        title: "Vila Pelataran Dua Kamar",
        desc: "Dua kamar tidur terpisah dihubungkan ruang tengah semi-terbuka yang hangat. Cocok untuk keluarga kecil atau dua pasangan sahabat yang ingin ruang bersama luas sekaligus privasi di setiap kamar.",
        kamar: "2 Kamar Tidur",
        kapasitas: "Maks. 4 Tamu",
        luas: "± 185 m² (contoh)",
        tarif: "Rp 3.600.000 / malam (contoh)",
        img: "assets/images/02-ruang-tamu-terbuka.webp",
        alt: "Ruang keluarga terbuka Vila Pelataran Dua Kamar dengan sofa linen dan pintu lengkung taman",
        ctaText: "Tanyakan Vila Pelataran",
        waPrefill: "Halo Teras Senja, saya ingin menanyakan ketersediaan untuk Vila Pelataran Dua Kamar.",
        selectVal: "Vila Pelataran Dua Kamar"
      },
      paviliun: {
        meta: "Unit 03 · Retret Pribadi · Contoh",
        title: "Paviliun Taman Utama",
        desc: "Unit sudut paling tenang dengan dinding taman lebih rimbun, dek kolam lebih lebar, serta sudut duduk khusus untuk menikmati teh sore dan pembacaan sunyi hingga malam tiba.",
        kamar: "1 Suite + Ruang Kerja",
        kapasitas: "Maks. 2–3 Tamu",
        luas: "± 140 m² (contoh)",
        tarif: "Rp 2.850.000 / malam (contoh)",
        img: "assets/images/01-teras-senja-eksterior.webp",
        alt: "Teras luar dan kolam renang Paviliun Taman Utama saat cahaya senja keemasan",
        ctaText: "Tanyakan Paviliun Taman",
        waPrefill: "Halo Teras Senja, saya ingin menanyakan ketersediaan untuk Paviliun Taman Utama.",
        selectVal: "Paviliun Taman Utama"
      }
    },
    en: {
      senja: {
        meta: "Unit 01 · Couple's Favourite · Sample",
        title: "One-Bedroom Senja Villa",
        desc: "Crafted for two guests seeking stillness. The bedroom opens to a tropical garden with a low teak platform bed, semi-outdoor limewash bath, and timber veranda leading straight into the green-stone pool.",
        kamar: "1 Bedroom",
        kapasitas: "Max. 2 Guests",
        luas: "± 115 m² (sample)",
        tarif: "IDR 2,250,000 / night (sample)",
        img: "assets/images/03-unit-kamar-utama.webp",
        alt: "Master bedroom of One-Bedroom Senja Villa with arched window overlooking the tropical garden",
        ctaText: "Inquire Senja Villa",
        waPrefill: "Hello Teras Senja, I would like to inquire about the One-Bedroom Senja Villa.",
        selectVal: "Vila Senja Satu Kamar"
      },
      keluarga: {
        meta: "Unit 02 · Small Family · Sample",
        title: "Two-Bedroom Courtyard Villa",
        desc: "Two separate bedrooms joined by a breezy open-air living pavilion. Ideal for small families or two couples wanting generous shared space alongside full bedroom privacy.",
        kamar: "2 Bedrooms",
        kapasitas: "Max. 4 Guests",
        luas: "± 185 m² (sample)",
        tarif: "IDR 3,600,000 / night (sample)",
        img: "assets/images/02-ruang-tamu-terbuka.webp",
        alt: "Open-air living room of Two-Bedroom Courtyard Villa with ivory linen sofa and arched doorway",
        ctaText: "Inquire Courtyard Villa",
        waPrefill: "Hello Teras Senja, I would like to inquire about the Two-Bedroom Courtyard Villa.",
        selectVal: "Vila Pelataran Dua Kamar"
      },
      paviliun: {
        meta: "Unit 03 · Private Retreat · Sample",
        title: "Garden Pavilion Suite",
        desc: "Our quietest corner villa surrounded by fuller foliage, a wider poolside deck, and a dedicated nook for unhurried reading and evening tea as the sky dims.",
        kamar: "1 Suite + Work Nook",
        kapasitas: "Max. 2–3 Guests",
        luas: "± 140 m² (sample)",
        tarif: "IDR 2,850,000 / night (sample)",
        img: "assets/images/01-teras-senja-eksterior.webp",
        alt: "Outdoor terrace and plunge pool of Garden Pavilion Suite glowing at golden dusk",
        ctaText: "Inquire Garden Pavilion",
        waPrefill: "Hello Teras Senja, I would like to inquire about the Garden Pavilion Suite.",
        selectVal: "Paviliun Taman Utama"
      }
    }
  };

  // 1. Tahun otomatis di footer
  var yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Referensi elemen UI
  var menuBtn = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  var unitTabs = Array.prototype.slice.call(document.querySelectorAll("[data-unit-tab]"));
  var langBtns = Array.prototype.slice.call(document.querySelectorAll("[data-lang-btn]"));
  var unitMeta = document.getElementById("unit-meta");
  var unitTitle = document.getElementById("unit-title");
  var unitDesc = document.getElementById("unit-desc");
  var unitKamar = document.getElementById("unit-kamar");
  var unitKapasitas = document.getElementById("unit-kapasitas");
  var unitLuas = document.getElementById("unit-luas");
  var unitTarif = document.getElementById("unit-tarif");
  var unitImg = document.getElementById("unit-img");
  var unitCta = document.getElementById("unit-wa-cta");
  var unitSelect = document.getElementById("field-unit");

  // 2. Pengalih Tipe Unit
  function renderUnit(key, syncSelect) {
    var langUnits = unitData[currentLang] || unitData.id;
    var data = langUnits[key];
    if (!data) return;
    currentUnitKey = key;

    unitTabs.forEach(function (btn) {
      var active = btn.getAttribute("data-unit-tab") === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    if (unitMeta) unitMeta.textContent = data.meta;
    if (unitTitle) unitTitle.textContent = data.title;
    if (unitDesc) unitDesc.textContent = data.desc;
    if (unitKamar) unitKamar.textContent = data.kamar;
    if (unitKapasitas) unitKapasitas.textContent = data.kapasitas;
    if (unitLuas) unitLuas.textContent = data.luas;
    if (unitTarif) unitTarif.textContent = data.tarif;
    if (unitImg) {
      unitImg.src = data.img;
      unitImg.alt = data.alt;
    }
    if (unitCta) {
      unitCta.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(data.waPrefill);
      unitCta.textContent = data.ctaText;
    }
    if (syncSelect && unitSelect) {
      unitSelect.value = data.selectVal;
    }
  }

  unitTabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderUnit(btn.getAttribute("data-unit-tab"), true);
    });
  });

  // 3. Terapkan Bahasa (ID / EN) ke seluruh elemen
  function setLanguage(lang) {
    if (lang !== "id" && lang !== "en") lang = "id";
    currentLang = lang;
    var dict = i18n[lang];

    document.documentElement.lang = lang;
    document.title = dict.page_title;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.meta_desc);
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", dict.page_title);
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", dict.meta_desc);

    langBtns.forEach(function (btn) {
      var active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("alt", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-title");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("title", dict[key]);
      }
    });

    // Label SVG Denah Arsitektural
    var svgMap = {
      "plan-pool-title": dict.plan_pool_title,
      "plan-pool-sub": dict.plan_pool_sub,
      "plan-terrace": dict.plan_terrace,
      "plan-bed-title": dict.plan_bed_title,
      "plan-bed-sub": dict.plan_bed_sub,
      "plan-bath": dict.plan_bath,
      "plan-kitchen": dict.plan_kitchen
    };
    Object.keys(svgMap).forEach(function (id) {
      var node = document.getElementById(id);
      if (node) node.textContent = svgMap[id];
    });

    // Perbarui tautan WhatsApp pre-filled pada Hero & Paket
    var heroWa = document.getElementById("hero-wa-cta");
    if (heroWa) {
      heroWa.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(dict.hero_wa_prefill);
    }
    ["1", "2", "3"].forEach(function (idx) {
      var pkgWa = document.getElementById("pkg-wa-" + idx);
      if (pkgWa) {
        pkgWa.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(dict["pkg_" + idx + "_wa"]);
      }
    });

    // Perbarui label tombol menu mobile
    if (menuBtn) {
      var isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-label", isOpen ? dict.menu_close : dict.menu_open);
    }

    // Render ulang unit aktif dalam bahasa yang dipilih
    renderUnit(currentUnitKey, false);

    // Bersihkan pesan error / feedback lama agar tidak bercampur bahasa
    ["err-nama", "err-telepon", "err-checkin"].forEach(function (id) {
      var e = document.getElementById(id);
      if (e) e.textContent = "";
    });
    var fb = document.getElementById("form-feedback");
    if (fb) {
      fb.textContent = "";
      fb.classList.remove("is-error");
    }

    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (err) {
      // Abaikan bila localStorage diblokir browser
    }
  }

  langBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-lang-btn"));
    });
  });

  // 4. Menu navigasi mobile
  // Tutup menu otomatis saat layar berpindah ke ukuran desktop
  var desktopQuery = window.matchMedia('(min-width: 861px)');
  function closeMenuOnDesktop(e) {
    if (e.matches) setMenuOpen(false);
  }
  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener('change', closeMenuOnDesktop);
  } else if (desktopQuery.addListener) {
    desktopQuery.addListener(closeMenuOnDesktop);
  }

  function setMenuOpen(open) {
    if (!menuBtn || !mobileNav) return;
    var dict = i18n[currentLang];
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? dict.menu_close : dict.menu_open);
    mobileNav.classList.toggle("is-open", open);
    mobileNav.setAttribute("aria-hidden", open ? "false" : "true");
  }

  // Tutup menu setiap kali lebar layar berubah
  var lastWidth = window.innerWidth;
  window.addEventListener("resize", function () {
    if (window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    setMenuOpen(false);
  });

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    });

    document.addEventListener("click", function (e) {
      if (
        mobileNav.classList.contains("is-open") &&
        !mobileNav.contains(e.target) &&
        !menuBtn.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  // 5. Penanda aktif pada tautan navigasi desktop saat halaman digulir
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-desktop a[href^='#']"));
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  // 6. Validasi Formulir & Teruskan ke WhatsApp (sesuai bahasa aktif)
  var form = document.getElementById("wa-form");
  var feedback = document.getElementById("form-feedback");

  function setError(id, msg) {
    var el = document.getElementById(id);
    if (el) el.textContent = msg;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var dict = i18n[currentLang];

      var nama = document.getElementById("field-nama").value.trim();
      var telepon = document.getElementById("field-telepon").value.trim();
      var checkin = document.getElementById("field-checkin").value;
      var tamu = document.getElementById("field-tamu").value;
      var unitEl = document.getElementById("field-unit");
      var unitLabel = unitEl.options[unitEl.selectedIndex]
        ? unitEl.options[unitEl.selectedIndex].textContent
        : unitEl.value;
      var catatan = document.getElementById("field-catatan").value.trim();

      var valid = true;
      setError("err-nama", "");
      setError("err-telepon", "");
      setError("err-checkin", "");
      if (feedback) {
        feedback.textContent = "";
        feedback.classList.remove("is-error");
      }

      if (nama.length < 2) {
        setError("err-nama", dict.err_nama);
        valid = false;
      }

      var cleanPhone = telepon.replace(/[^0-9+]/g, "");
      if (cleanPhone.length < 8) {
        setError("err-telepon", dict.err_telepon);
        valid = false;
      }

      if (!checkin) {
        setError("err-checkin", dict.err_checkin);
        valid = false;
      }

      if (!valid) {
        if (feedback) {
          feedback.textContent = dict.err_summary;
          feedback.classList.add("is-error");
        }
        return;
      }

      var pesanLines = [
        dict.wa_msg_intro,
        "",
        dict.wa_lbl_name + ": " + nama,
        dict.wa_lbl_phone + ": " + telepon,
        dict.wa_lbl_unit + ": " + unitLabel,
        dict.wa_lbl_date + ": " + checkin,
        dict.wa_lbl_guests + ": " + tamu + " " + dict.wa_guests_suffix
      ];

      if (catatan) {
        pesanLines.push(dict.wa_lbl_note + ": " + catatan);
      }

      var waUrl =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(pesanLines.join("\n"));

      if (feedback) {
        feedback.textContent = dict.fb_prefix;
        var link = document.createElement("a");
        link.href = waUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.style.textDecoration = "underline";
        link.style.fontWeight = "600";
        link.textContent = dict.fb_link;
        feedback.appendChild(link);
        feedback.appendChild(document.createTextNode("."));
      }

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  // Muat bahasa tersimpan (default: Bahasa Indonesia)
  var savedLang = "id";
  try {
    var stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === "en" || stored === "id") savedLang = stored;
  } catch (err) {
    savedLang = "id";
  }
  setLanguage(savedLang);
})();
