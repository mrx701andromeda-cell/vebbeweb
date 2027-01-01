/* =====================================================================
   FORMA GOODS — Vanilla JS (Tanpa framework, tanpa build step)
   Ubah nomor WhatsApp, email, dan ID YouTube di CONFIG di bawah ini.
   ===================================================================== */
(function () {
  "use strict";

  const CONFIG = {
    whatsappNumber: "6281234567890",
    email: "halo@formagoods-contoh.com",
    youtubeVideoId: "ysz5S6PUM-U",
    storageKey: "forma_goods_lang"
  };

  const PRODUCTS = [
    {
      id: "ceramic-mug-set",
      category: "ceramic",
      image: "assets/images/02_ceramic_mug.webp",
      name: "Kala Mug & Pitcher Set (Contoh)",
      price: 285000,
      material: { id: "Stoneware glasir matte", en: "Matte-glazed stoneware" },
      size: { id: "Mug 280 ml · Pitcher 220 ml", en: "Mug 280 ml · Pitcher 220 ml" },
      care: { id: "Aman dicuci lembut dengan sabun ringan", en: "Gentle hand wash with mild soap recommended" },
      badge: { id: "Pilihan Utama", en: "Best Seller" },
      desc: {
        id: "Pasangan cangkir keramik berbintik alami dan pitcher tuang mungil untuk ritual kopi atau teh pagi yang tenang.",
        en: "Speckled stoneware mug paired with a compact pouring pitcher for unhurried morning coffee or tea rituals."
      },
      variants: [
        { id: "oat", label: { id: "Oat Cream", en: "Oat Cream" }, hex: "#E9DFD1" },
        { id: "clay", label: { id: "Warm Clay", en: "Warm Clay" }, hex: "#C8957B" },
        { id: "teal", label: { id: "Deep Teal", en: "Deep Teal" }, hex: "#1B5258" }
      ],
      alt: {
        id: "Mug keramik berbintik dan pitcher clay di atas batu travertine krem",
        en: "Speckled stoneware mug and matte clay pitcher on a cream travertine block"
      }
    },
    {
      id: "linen-throw",
      category: "textile",
      image: "assets/images/03_linen_throw.webp",
      name: "Sora Woven Linen Throw (Contoh)",
      price: 420000,
      material: { id: "100% Linen organik tenun", en: "100% woven organic linen" },
      size: { id: "130 × 180 cm", en: "130 × 180 cm" },
      care: { id: "Cuci dingin siklus lembut, jemur teduh", en: "Cold gentle cycle, shade dry flat" },
      badge: { id: "Edisi Lembut", en: "Soft Edition" },
      desc: {
        id: "Selimut tipis bertekstur lembut dengan warna bumi hangat untuk melengkapi sofa ruang keluarga atau kamar tidur.",
        en: "Breathable textured throw blanket in earthy tones designed to layer naturally over sofas or beds."
      },
      variants: [
        { id: "terracotta", label: { id: "Muted Clay", en: "Muted Clay" }, hex: "#B97D64" },
        { id: "oat", label: { id: "Natural Oat", en: "Natural Oat" }, hex: "#E3D9CB" }
      ],
      alt: {
        id: "Selimut tenun linen warna clay dan oat cream di bangku kayu pucat",
        en: "Folded muted clay and oat-cream linen throw blankets on a pale oak bench"
      }
    },
    {
      id: "aroma-diffuser",
      category: "aroma",
      image: "assets/images/04_aroma_diffuser.webp",
      name: "Tala Reed Diffuser & Candle (Contoh)",
      price: 340000,
      material: { id: "Botol keramik & lilin kedelai", en: "Ceramic vessel & soy wax" },
      size: { id: "Diffuser 150 ml · Lilin 180 g", en: "Diffuser 150 ml · Candle 180 g" },
      care: { id: "Balik stik rotan setiap 5–7 hari", en: "Flip reed sticks every 5–7 days" },
      badge: { id: "Aroma Tenang", en: "Calm Scent" },
      desc: {
        id: "Perpaduan diffuser botol deep teal dan lilin soy beraroma eukaliptus ringan untuk suasana ruangan yang sejuk.",
        en: "Matte deep-teal ceramic diffuser paired with a hand-poured eucalyptus soy candle for calm indoor ambience."
      },
      variants: [
        { id: "eucalyptus", label: { id: "Eucalyptus Tea", en: "Eucalyptus Tea" }, hex: "#21555B" },
        { id: "sandal", label: { id: "Warm Cedar", en: "Warm Cedar" }, hex: "#C28F73" }
      ],
      alt: {
        id: "Diffuser keramik deep teal dan lilin soy krem di atas batu kapur",
        en: "Matte deep-teal reed diffuser and cream soy candle resting on pale limestone"
      }
    },
    {
      id: "wood-serving-tray",
      category: "tableware",
      image: "assets/images/05_wood_tray.webp",
      name: "Nusa Teak Tray Set (Contoh)",
      price: 390000,
      material: { id: "Kayu jati finishing food-grade", en: "Food-safe finished teak wood" },
      size: { id: "Nampan 34 × 22 cm + 2 mangkuk", en: "Tray 34 × 22 cm + 2 bowls" },
      care: { id: "Lap kering, oles minyak mineral berkala", en: "Wipe dry; condition lightly with mineral oil" },
      badge: { id: "Kerajinan Lokal", en: "Handcrafted" },
      desc: {
        id: "Nampan jati bertepi bulat halus lengkap dengan dua mangkuk keramik kecil dan sendok kuningan matte.",
        en: "Smoothly rounded carved teak tray finished with two stoneware bowls and a brushed brass tea spoon."
      },
      variants: [
        { id: "natural", label: { id: "Natural Teak", en: "Natural Teak" }, hex: "#B5875A" },
        { id: "smoked", label: { id: "Deep Walnut", en: "Deep Walnut" }, hex: "#6F5037" }
      ],
      alt: {
        id: "Nampan kayu jati dengan dua mangkuk keramik krem dan sendok kuningan",
        en: "Rounded teak serving tray with two ceramic bowls and a brushed brass spoon"
      }
    },
    {
      id: "atelier-vessel-set",
      category: "ceramic",
      image: "assets/images/01_hero_atelier.webp",
      name: "Atelier Living Trio (Contoh)",
      price: 560000,
      material: { id: "Keramik glasir, kayu & linen", en: "Glazed ceramic, wood & linen" },
      size: { id: "Vas 22 cm + 2 wadah meja", en: "Vase 22 cm + 2 tabletop vessels" },
      care: { id: "Bersihkan debu dengan kain microfiber", en: "Dust gently with a soft microfiber cloth" },
      badge: { id: "Koleksi Kurasi", en: "Curated Set" },
      desc: {
        id: "Komposisi dekorasi meja bernuansa tenang memadukan vas deep teal, wadah clay matte, dan mangkuk kayu bundar.",
        en: "Calm tabletop centerpiece uniting a deep-teal ceramic vase, matte clay jars, and a turned wooden bowl."
      },
      variants: [
        { id: "teal-clay", label: { id: "Teal & Clay", en: "Teal & Clay" }, hex: "#164B51" },
        { id: "cream-sand", label: { id: "Cream Sand", en: "Cream Sand" }, hex: "#DFD1C0" }
      ],
      alt: {
        id: "Rangkaian vas keramik deep teal, cangkir clay, kain linen dan mangkuk kayu di meja travertine",
        en: "Curated deep-teal vase, clay stoneware vessels, linen cloth and wooden bowl on travertine"
      }
    },
    {
      id: "gift-hamper",
      category: "aroma",
      image: "assets/images/06_gift_bundle.webp",
      name: "Forma Gift Box Set (Contoh)",
      price: 495000,
      material: { id: "Kertas katun, keramik & pouch linen", en: "Cotton paper, ceramic & linen pouch" },
      size: { id: "Kotak 24 × 18 × 11 cm", en: "Box 24 × 18 × 11 cm" },
      care: { id: "Termasuk kartu ucapan kosong opsional", en: "Includes optional blank greeting card" },
      badge: { id: "Siap Hadiah", en: "Gift Ready" },
      desc: {
        id: "Paket hadiah berbalut kertas krem dan pita katun berisi cangkir keramik deep teal serta kantong serut linen.",
        en: "Thoughtfully wrapped gift bundle with cream cotton ribbon, deep-teal glazed cup, and linen drawstring pouch."
      },
      variants: [
        { id: "signature", label: { id: "Ribbon Cream", en: "Ribbon Cream" }, hex: "#EBDDCF" },
        { id: "clay-wrap", label: { id: "Clay Wrap", en: "Clay Wrap" }, hex: "#C78E74" }
      ],
      alt: {
        id: "Kotak hadiah berbalut pita katun krem dengan cangkir keramik deep teal dan pouch linen",
        en: "Wrapped cream cotton gift box beside a deep-teal ceramic cup and linen pouch"
      }
    }
  ];

  const GALLERY = [
    { image: "assets/images/01_hero_atelier.webp", cap: { id: "Komposisi Atelier — vas deep teal, keramik clay & linen", en: "Atelier composition — deep-teal vase, clay stoneware & linen" } },
    { image: "assets/images/02_ceramic_mug.webp", cap: { id: "Detail glasir berbintik Kala Mug & Pitcher Set", en: "Speckled glaze detail on Kala Mug & Pitcher Set" } },
    { image: "assets/images/03_linen_throw.webp", cap: { id: "Tekstur tenun linen organik bernuansa clay & oat", en: "Organic woven linen texture in muted clay & oat" } },
    { image: "assets/images/04_aroma_diffuser.webp", cap: { id: "Tala Reed Diffuser dan lilin kedelai aromaterapi", en: "Tala Reed Diffuser paired with soy botanical candle" } },
    { image: "assets/images/05_wood_tray.webp", cap: { id: "Serat kayu jati halus pada Nusa Teak Tray Set", en: "Smooth teak wood grain on Nusa Teak Tray Set" } },
    { image: "assets/images/06_gift_bundle.webp", cap: { id: "Kemasan hadiah minimalis dengan pita katun krem", en: "Minimalist gift wrapping tied with cream cotton ribbon" } }
  ];

  const TESTIMONIALS = [
    {
      quote: {
        id: "“Kualitas keramik dan tekstilnya terasa hangat sekali di ruang tamu. Pengemasan rapi sehingga sampai dalam kondisi utuh sempurna.”",
        en: "“The ceramic glazes and woven linen feel so calm in our living room. Every piece arrived thoughtfully wrapped and intact.”"
      },
      author: "Clara Wijaya (Contoh)",
      role: { id: "Desainer Interior · Jakarta", en: "Interior Designer · Jakarta" }
    },
    {
      quote: {
        id: "“Pesan paket kado untuk rekan kerja lewat WhatsApp sangat mudah. Tim membantu memilih paduan warna dan menyiapkan kartu ucapan.”",
        en: "“Ordering gift boxes for colleagues via WhatsApp was effortless. The team helped coordinate color tones and gift cards.”"
      },
      author: "Dian Purnama (Contoh)",
      role: { id: "Pelanggan Bundling · Bandung", en: "Bundle Buyer · Bandung" }
    },
    {
      quote: {
        id: "“Wangi diffuser Tala lembut dan tidak menyengat. Sangat pas untuk ruang kerja di rumah maupun area ruang baca.”",
        en: "“The Tala diffuser scent stays soft and grounding—ideal for a quiet home office or reading nook.”"
      },
      author: "Arif Nugroho (Contoh)",
      role: { id: "Arsitek · Yogyakarta", en: "Architect · Yogyakarta" }
    }
  ];

  const FAQS = [
    {
      q: { id: "Apakah bisa membeli langsung lewat keranjang belanja di website?", en: "Can I check out directly with a shopping cart on this website?" },
      a: { id: "Tidak. Website ini adalah katalog promosi satu halaman. Seluruh pengecekan stok, pilihan varian, dan pemesanan dikonfirmasi langsung melalui WhatsApp.", en: "No. This is a single-page product catalog showcase. Stock checks, variant choices, and orders are confirmed directly via WhatsApp." }
    },
    {
      q: { id: "Apakah warna dan ukuran produk memiliki variasi?", en: "Are multiple colors and sizes available?" },
      a: { id: "Ya. Anda dapat mencoba pemilih varian warna pada panel Detail Produk. Ketersediaan aktual masing-masing warna dikonfirmasi oleh admin.", en: "Yes. You can preview color options in the Product Detail panel. Actual stock per finish is confirmed by our team." }
    },
    {
      q: { id: "Apakah melayani pesanan hampers atau jumlah besar?", en: "Do you accept gift hampers or bulk corporate orders?" },
      a: { id: "Bisa. Tersedia pilihan paket bundling dan pesanan kado perusahaan dengan opsi kartu ucapan serta pita khusus sesuai kesepakatan.", en: "Yes. Bundling packages and bulk corporate gifting are available with optional custom cards and cotton ribbon wraps." }
    },
    {
      q: { id: "Bagaimana ketentuan pengemasan dan pengiriman?", en: "How are fragile items packed and shipped?" },
      a: { id: "Produk keramik dan kaca dilapisi pelindung kertas sarang lebah (honeycomb) serta kotak tebal. Estimasi pengiriman dan ongkir dikonfirmasi sesuai alamat tujuan.", en: "Ceramic and glass pieces are cushioned with honeycomb wrap inside double-wall boxes. Dispatch timing and fees are confirmed per destination." }
    },
    {
      q: { id: "Apakah ada kebijakan retur jika barang rusak di perjalanan?", en: "What is the return policy for transit damage?" },
      a: { id: "Jika barang diterima rusak karena pengiriman, silakan kirim foto/video unboxing dalam waktu 1×24 jam (ketentuan contoh) untuk penjadwalan penggantian unit.", en: "If an item arrives damaged, send unboxing photos or video within 24 hours (sample policy) so we can coordinate a replacement." }
    }
  ];

  const I18N = {
    id: {
      meta_title: "Forma Goods — Katalog Produk Rumah & Wellness",
      meta_desc: "Katalog kurasi keramik, tekstil linen organik, aroma ruang, dan perlengkapan meja bernuansa tenang. Cek stok dan pesan mudah melalui WhatsApp.",
      nav_home: "Beranda",
      nav_about: "Tentang",
      nav_catalog: "Katalog",
      nav_collections: "Koleksi",
      nav_promo: "Promo",
      nav_gallery: "Galeri",
      nav_contact: "Hubungi",
      hero_eye: "Katalog Produk · Keramik, Tekstil & Wellness (Contoh)",
      hero_t1: "Benda harian yang",
      hero_tem: "tenang",
      hero_t2: "dan fungsional",
      hero_desc: "Kurasi perlengkapan rumah bernuansa clay, krem, dan deep teal—dibuat dalam skala kecil untuk menemani momen istirahat dan meja harian Anda.",
      hero_cta1: "Lihat Katalog Produk",
      hero_cta2: "Tanya via WhatsApp",
      hl_1_t: "Material Alami",
      hl_1_d: "Stoneware, linen & jati",
      hl_2_t: "Skala Kecil",
      hl_2_d: "Kurasi terbatas (contoh)",
      hl_3_t: "Kemasan Aman",
      hl_3_d: "Pelindung ramah produk",
      hl_4_t: "Siap Hadiah",
      hl_4_d: "Opsi pita & kartu ucapan",
      about_label: "Tentang Brand",
      about_title: "Dirancang untuk ritme hidup yang lebih pelan",
      about_desc: "Forma Goods adalah brand demo katalog produk rumah yang memadukan bentuk sederhana, material jujur, dan warna lembut agar menyatu di berbagai sudut ruang.",
      val_1_t: "Kurasi Material Jujur",
      val_1_d: "Fokus pada tanah liat glasir matte, serat linen bernapas, dan kayu finishing aman pangan.",
      val_2_t: "Warna Lembut Terukur",
      val_2_d: "Palet krem, clay hangat, dan deep teal yang mudah dipadukan satu sama lain.",
      val_3_t: "Kualitas Dicek Satu per Satu",
      val_3_d: "Setiap unit diperiksa permukaan dan kerapiannya sebelum dibungkus pengiriman.",
      val_4_t: "Komunikasi Personal",
      val_4_d: "Konsultasi pilihan kado, warna varian, dan estimasi kirim langsung lewat WhatsApp.",
      cat_label: "Kategori Produk",
      cat_title: "Jelajahi berdasarkan ruang & fungsi",
      cat_1_t: "Keramik",
      cat_1_d: "Mug, pitcher & vas",
      cat_2_t: "Tekstil Linen",
      cat_2_d: "Selimut & kain meja",
      cat_3_t: "Aroma & Wellness",
      cat_3_d: "Diffuser, lilin & kado",
      cat_4_t: "Meja & Dekor",
      cat_4_d: "Nampan jati & mangkuk",
      catalog_label: "Katalog Produk",
      catalog_title: "Pilihan koleksi saat ini (Contoh)",
      catalog_desc: "Filter sesuai kategori atau klik salah satu produk untuk melihat detail bahan, varian warna, dan panduan perawatan.",
      f_all: "Semua",
      f_ceramic: "Keramik",
      f_textile: "Tekstil Linen",
      f_aroma: "Aroma & Wellness",
      f_tableware: "Meja & Dekor",
      btn_detail: "Lihat Detail",
      det_label: "Detail Produk",
      det_variant: "Pilih Varian Warna:",
      det_mat: "Bahan",
      det_size: "Dimensi / Isi",
      det_care: "Perawatan",
      det_stock: "Ketersediaan",
      det_stock_val: "Konfirmasi via WhatsApp",
      det_cta: "Pesan / Tanya Varian via WhatsApp",
      det_note: "Harga dan ketersediaan varian di halaman ini bersifat contoh demo.",
      col_label: "Koleksi & Varian",
      col_title: "Tiga palet warna khas Forma Goods",
      col_desc: "Setiap produk tersedia dalam nuansa warna saling melengkapi agar mudah disusun sebagai satu set.",
      col_1_t: "Oat Cream",
      col_1_d: "Putih hangat lembut dengan bintik mineral alami, cocok untuk ruang terang.",
      col_2_t: "Warm Clay",
      col_2_d: "Aksen terakota lembut yang memberi rasa hangat pada sudut meja maupun sofa.",
      col_3_t: "Deep Teal",
      col_3_d: "Glasir biru-hijau pekat sebagai titik fokus tenang di tengah warna netral.",
      feat_label: "Produk Unggulan",
      feat_title: "Tala Reed Diffuser & Soy Candle",
      feat_desc: "Pilihan paling diminati untuk menghidupkan suasana tenang di ruang kerja, kamar tidur, maupun sebagai hadiah pindah rumah.",
      feat_cta: "Tanyakan Stok Produk Unggulan",
      promo_label: "Promo & Penawaran (Contoh)",
      promo_title: "Paket bundling lebih hemat untuk rumah & kado",
      promo_desc: "Penawaran contoh untuk perbandingan paket set. Periode promo dan stok aktual dikonfirmasi melalui WhatsApp.",
      b1_tag: "Starter Set",
      b1_t: "Daily Ritual Set",
      b1_p: "Rp540.000",
      b1_s: "Isi: Kala Mug Set + Nusa Tray (contoh)",
      b1_li1: "+ Hemat dibanding pembelian satuan",
      b1_li2: "+ Kemasan kertas katun siap hadiah",
      b1_li3: "+ Pilihan kombinasi warna cream / clay",
      b2_tag: "Paling Favorit",
      b2_t: "Calm Home Bundle",
      b2_p: "Rp980.000",
      b2_s: "Isi: Diffuser + Linen Throw + Mug Set (contoh)",
      b2_li1: "+ Paket lengkap untuk rumah baru",
      b2_li2: "+ Termasuk kartu ucapan opsional",
      b2_li3: "+ Proteksi kotak ganda pengiriman",
      b3_tag: "Korporat / Acara",
      b3_t: "Gift Box 10+ Set",
      b3_p: "Harga Khusus",
      b3_s: "Pemesanan minimal 10 kotak kado (contoh)",
      b3_li1: "+ Penyesuaian pita & kartu acara",
      b3_li2: "+ Jadwal kirim sesuai tenggat acara",
      b3_li3: "+ Estimasi produksi transparan di awal",
      b_cta: "Tanya Penawaran via WhatsApp",
      guide_label: "Panduan Pemesanan",
      guide_title: "Empat langkah tenang dari katalog ke rumah",
      g1_t: "Pilih Produk",
      g1_d: "Tentukan barang, jumlah, atau paket bundling favorit dari katalog.",
      g2_t: "Tanya via WhatsApp",
      g2_d: "Kirim daftar pilihan untuk memastikan stok warna dan estimasi kirim.",
      g3_t: "Konfirmasi Pembayaran",
      g3_d: "Admin mengirimkan total akhir beserta instruksi pembayaran resmi.",
      g4_t: "Kemas & Kirim",
      g4_d: "Barang dikemas aman dan dikirim sesuai jadwal ekspedisi yang dipilih.",
      ship_label: "Pengiriman & Pengembalian",
      ship_title: "Estimasi kirim & area layanan (Contoh)",
      ship_th1: "Area Pengiriman",
      ship_th2: "Estimasi (Contoh)",
      ship_r1_z: "Jakarta & Sekitarnya (Instan / Same Day)",
      ship_r1_e: "Hari yang sama",
      ship_r2_z: "Pulau Jawa (Reguler)",
      ship_r2_e: "2 – 3 hari kerja",
      ship_r3_z: "Luar Pulau Jawa (Reguler / Kargo)",
      ship_r3_e: "4 – 7 hari kerja",
      ret_label: "Kebijakan Retur",
      ret_title: "Perlindungan produk pecah belah",
      ret_desc: "Kami mengemas setiap barang keramik menggunakan pelindung kertas tebal dan kotak ganda. Jika terjadi kerusakan saat perjalanan, laporkan foto/video unboxing maksimal 1×24 jam setelah paket diterima untuk klaim penggantian (ketentuan contoh).",
      gal_label: "Galeri Produk",
      gal_title: "Detail tekstur & inspirasi penataan",
      gal_desc: "Klik foto mana saja untuk melihat ukuran penuh di jendela Lightbox.",
      gal_zoom: "Lihat",
      vid_label: "Video Profil (Maks. 1 Embed)",
      vid_title: "Melihat lebih dekat proses kurasi",
      vid_desc: "Video memakai tombol putar ringan (lazy facade) agar katalog tetap cepat dibuka di ponsel maupun hosting standar.",
      testi_label: "Testimoni Pelanggan (Contoh)",
      testi_title: "Cerita hangat dari rumah mereka",
      faq_label: "FAQ",
      faq_title: "Pertanyaan yang sering ditanyakan",
      contact_label: "Kontak & Lokasi",
      contact_title: "Mari terhubung dengan Forma Goods",
      contact_desc: "Tanyakan ketersediaan varian, permintaan bungkus kado, atau kolaborasi hampers lewat WhatsApp.",
      c_wa: "WhatsApp (Contoh)",
      c_email: "Email (Contoh)",
      c_addr: "Alamat Studio / Showroom (Contoh)",
      c_addr_val: "Jl. Kemang Utara No. 22, Jakarta Selatan 12730",
      c_hours: "Jam Layanan (Contoh)",
      c_hours_val: "Senin – Sabtu, 09.00 – 18.00 WIB",
      form_title: "Formulir Pertanyaan Produk",
      form_sub: "Pesan divalidasi di browser lalu diarahkan ke WhatsApp.",
      f_name: "Nama Lengkap",
      f_name_ph: "Contoh: Nadia Putri",
      f_phone: "Nomor WhatsApp",
      f_phone_ph: "Contoh: 081234567890",
      f_prod: "Produk Pilihan",
      f_prod_ph: "— Pilih produk / paket —",
      f_qty: "Jumlah (Pcs / Set)",
      f_note: "Catatan Varian / Alamat Kota (Opsional)",
      f_note_ph: "Misal: warna Deep Teal, tambah kartu ucapan.",
      f_submit: "Kirim ke WhatsApp",
      err_name: "Isi nama lengkap minimal 2 karakter.",
      err_phone: "Masukkan nomor WhatsApp valid (9–15 digit).",
      err_prod: "Pilih salah satu produk terlebih dahulu.",
      err_qty: "Jumlah minimal 1.",
      ok_prefix: "Pesan siap dikirim ke WhatsApp. Klik tautan berikut jika belum terbuka:",
      ok_link: "Buka Chat WhatsApp",
      footer_desc: "Katalog kurasi keramik, linen organik, dan perlengkapan rumah bernuansa tenang.",
      footer_nav: "Navigasi",
      footer_info: "Informasi",
      footer_contact: "Kontak (Contoh)",
      footer_copy: "© 2026 Forma Goods. Seluruh harga, testimoni, dan kontak merupakan contoh demo.",
      back_top: "Ke Atas",
      wa_float: "WhatsApp"
    },
    en: {
      meta_title: "Forma Goods — Home & Wellness Product Catalog",
      meta_desc: "Curated stoneware ceramics, organic linen throws, calm home scents, and teak tableware. Browse variants and inquire easily via WhatsApp.",
      nav_home: "Home",
      nav_about: "About",
      nav_catalog: "Catalog",
      nav_collections: "Collections",
      nav_promo: "Offers",
      nav_gallery: "Gallery",
      nav_contact: "Contact",
      hero_eye: "Product Catalog · Ceramics, Textiles & Wellness (Sample)",
      hero_t1: "Everyday objects for",
      hero_tem: "calm",
      hero_t2: "living spaces",
      hero_desc: "Thoughtfully curated home essentials in soft clay, cream, and deep teal—crafted in small batches for slower mornings and serene tabletops.",
      hero_cta1: "Explore Catalog",
      hero_cta2: "Inquire on WhatsApp",
      hl_1_t: "Natural Materials",
      hl_1_d: "Stoneware, linen & teak",
      hl_2_t: "Small Batch",
      hl_2_d: "Limited curation (sample)",
      hl_3_t: "Safe Packaging",
      hl_3_d: "Protective honeycomb wrap",
      hl_4_t: "Gift Ready",
      hl_4_d: "Ribbon & card options",
      about_label: "About Brand",
      about_title: "Designed for a gentler daily cadence",
      about_desc: "Forma Goods is a demo home-goods catalog blending honest natural textures, rounded forms, and muted tones that settle effortlessly into modern rooms.",
      val_1_t: "Honest Materiality",
      val_1_d: "Centered on matte-glazed stoneware, breathable linen weaves, and food-safe finished teak.",
      val_2_t: "Harmonious Palette",
      val_2_d: "Cream, warm clay, and deep teal shades balanced to mix across every room.",
      val_3_t: "Hand-Inspected Quality",
      val_3_d: "Each object is individually checked for glaze finish and seams before packing.",
      val_4_t: "Personal Assistance",
      val_4_d: "Discuss gifting, finish availability, and delivery timing directly on WhatsApp.",
      cat_label: "Product Categories",
      cat_title: "Browse by room & material",
      cat_1_t: "Ceramics",
      cat_1_d: "Mugs, pitchers & vases",
      cat_2_t: "Linen Textiles",
      cat_2_d: "Throws & table cloths",
      cat_3_t: "Aroma & Wellness",
      cat_3_d: "Diffusers, candles & gifts",
      cat_4_t: "Table & Decor",
      cat_4_d: "Teak trays & bowls",
      catalog_label: "Product Catalog",
      catalog_title: "Current collection (Sample)",
      catalog_desc: "Filter by category or select any piece to inspect materials, color variants, and care guidance.",
      f_all: "All",
      f_ceramic: "Ceramics",
      f_textile: "Linen Textiles",
      f_aroma: "Aroma & Wellness",
      f_tableware: "Table & Decor",
      btn_detail: "View Details",
      det_label: "Product Details",
      det_variant: "Choose Finish Variant:",
      det_mat: "Material",
      det_size: "Dimensions / Set",
      det_care: "Care Guide",
      det_stock: "Availability",
      det_stock_val: "Confirmed via WhatsApp",
      det_cta: "Inquire Variant on WhatsApp",
      det_note: "Prices and variant stock shown here are demo sample figures.",
      col_label: "Collections & Variants",
      col_title: "Three signature Forma Goods palettes",
      col_desc: "Every collection shares matching glaze and fabric hues for easy pairing.",
      col_1_t: "Oat Cream",
      col_1_d: "Soft warm ivory speckled with natural mineral tone for airy interiors.",
      col_2_t: "Warm Clay",
      col_2_d: "Muted terracotta warmth that anchors wooden tables and linen sofas.",
      col_3_t: "Deep Teal",
      col_3_d: "Rich matte teal glaze acting as a calm visual focal accent.",
      feat_label: "Featured Object",
      feat_title: "Tala Reed Diffuser & Soy Candle",
      feat_desc: "Our most-requested pairing for quiet workspaces, bedrooms, and thoughtful housewarming gifts.",
      feat_cta: "Check Featured Stock",
      promo_label: "Offers & Bundles (Sample)",
      promo_title: "Thoughtful bundles for homes & gifting",
      promo_desc: "Sample bundle rates for comparison. Active offer windows and stock are confirmed via WhatsApp.",
      b1_tag: "Starter Set",
      b1_t: "Daily Ritual Set",
      b1_p: "Rp540,000",
      b1_s: "Includes: Kala Mug Set + Nusa Tray (sample)",
      b1_li1: "+ Save versus ordering individually",
      b1_li2: "+ Cotton-paper wrap ready for gifting",
      b1_li3: "+ Choice of cream or clay finish pairing",
      b2_tag: "Most Loved",
      b2_t: "Calm Home Bundle",
      b2_p: "Rp980,000",
      b2_s: "Includes: Diffuser + Linen Throw + Mug Set (sample)",
      b2_li1: "+ Complete starter set for new homes",
      b2_li2: "+ Includes optional greeting card",
      b2_li3: "+ Double-wall protective shipping box",
      b3_tag: "Corporate / Events",
      b3_t: "Gift Box 10+ Set",
      b3_p: "Custom Quote",
      b3_s: "Minimum order of 10 wrapped boxes (sample)",
      b3_li1: "+ Custom ribbon & event note card",
      b3_li2: "+ Dispatch aligned to your event date",
      b3_li3: "+ Clear upfront lead-time schedule",
      b_cta: "Request Bundle on WhatsApp",
      guide_label: "Ordering Guide",
      guide_title: "Four calm steps from catalog to doorstep",
      g1_t: "Choose Pieces",
      g1_d: "Pick individual goods, quantities, or curated bundles from the catalog.",
      g2_t: "Ask on WhatsApp",
      g2_d: "Send your selection to confirm variant stock and delivery estimate.",
      g3_t: "Confirm Payment",
      g3_d: "Receive the final invoice and official payment details from our team.",
      g4_t: "Pack & Dispatch",
      g4_d: "Items are wrapped securely and dispatched via your chosen courier.",
      ship_label: "Shipping & Returns",
      ship_title: "Delivery estimates & zones (Sample)",
      ship_th1: "Shipping Zone",
      ship_th2: "Estimate (Sample)",
      ship_r1_z: "Greater Jakarta (Instant / Same Day)",
      ship_r1_e: "Same day",
      ship_r2_z: "Java Island (Regular)",
      ship_r2_e: "2 – 3 business days",
      ship_r3_z: "Outside Java (Regular / Cargo)",
      ship_r3_e: "4 – 7 business days",
      ret_label: "Return Policy",
      ret_title: "Breakage protection promise",
      ret_desc: "Ceramic pieces are cushioned with honeycomb wrap inside double-wall boxes. Should transit damage occur, share unboxing photos or video within 24 hours for replacement coordination (sample policy).",
      gal_label: "Product Gallery",
      gal_title: "Textures & styling inspiration",
      gal_desc: "Click any photograph to open the full-resolution Lightbox viewer.",
      gal_zoom: "View",
      vid_label: "Studio Video (Max 1 Embed)",
      vid_title: "A closer look at our curation",
      vid_desc: "The video loads via a lightweight play facade so the catalog stays fast on mobile data and shared hosting.",
      testi_label: "Customer Reviews (Sample)",
      testi_title: "Kind notes from serene homes",
      faq_label: "FAQ",
      faq_title: "Frequently asked questions",
      contact_label: "Contact & Location",
      contact_title: "Connect with Forma Goods",
      contact_desc: "Ask about finish availability, custom gift wrapping, or corporate hampers via WhatsApp.",
      c_wa: "WhatsApp (Sample)",
      c_email: "Email (Sample)",
      c_addr: "Studio / Showroom Address (Sample)",
      c_addr_val: "22 Kemang Utara Street, South Jakarta 12730",
      c_hours: "Service Hours (Sample)",
      c_hours_val: "Monday – Saturday, 09:00 – 18:00 WIB",
      form_title: "Product Inquiry Form",
      form_sub: "Validated in your browser and routed cleanly to WhatsApp.",
      f_name: "Full Name",
      f_name_ph: "Example: Nadia Putri",
      f_phone: "WhatsApp Number",
      f_phone_ph: "Example: 081234567890",
      f_prod: "Selected Product",
      f_prod_ph: "— Choose a product / bundle —",
      f_qty: "Quantity (Pcs / Set)",
      f_note: "Variant Note / City (Optional)",
      f_note_ph: "E.g., Deep Teal finish, include gift card.",
      f_submit: "Send via WhatsApp",
      err_name: "Please enter at least 2 characters for your name.",
      err_phone: "Enter a valid WhatsApp number (9–15 digits).",
      err_prod: "Please select a product first.",
      err_qty: "Quantity must be at least 1.",
      ok_prefix: "Your message is ready for WhatsApp. Click below if it did not open:",
      ok_link: "Open WhatsApp Chat",
      footer_desc: "Curated ceramics, organic linen throws, and serene home essentials.",
      footer_nav: "Navigation",
      footer_info: "Information",
      footer_contact: "Contact (Sample)",
      footer_copy: "© 2026 Forma Goods. All rates, reviews, and contact details are demo samples.",
      back_top: "Back to Top",
      wa_float: "WhatsApp"
    }
  };

  let lang = localStorage.getItem(CONFIG.storageKey) === "en" ? "en" : "id";
  let activeCat = "all";
  let selectedId = PRODUCTS[0].id;
  let selectedVariantIdx = 0;
  let lbIdx = 0;
  let slideIdx = 0;

  const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.id[k] || k;
  const fmtIDR = (n) => "Rp" + Number(n).toLocaleString(lang === "id" ? "id-ID" : "en-US");
  const waUrl = (msg) => "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(msg);

  function applyI18n() {
    document.documentElement.lang = lang;
    document.title = t("meta_title");
    const m = document.querySelector('meta[name="description"]');
    if (m) m.setAttribute("content", t("meta_desc"));

    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    document.querySelectorAll("[data-lang-btn]").forEach((b) => {
      const act = b.getAttribute("data-lang-btn") === lang;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-pressed", String(act));
    });

    const genMsg = lang === "id"
      ? "Halo Forma Goods, saya ingin menanyakan stok produk katalog dan pilihan varian warna."
      : "Hello Forma Goods, I would like to inquire about product stock and available color variants.";
    document.querySelectorAll("[data-wa-gen]").forEach((a) => a.setAttribute("href", waUrl(genMsg)));

    renderCatalog();
    renderDetail();
    populateSelect();
    renderGallery();
    renderSlide();
    renderFaq();
  }

  function renderCatalog() {
    const grid = document.getElementById("fg-prod-grid");
    if (!grid) return;
    const list = activeCat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeCat);
    grid.innerHTML = list.map((p) => `
      <article class="fg-prod-card ${p.id === selectedId ? "is-active" : ""}">
        <div class="fg-prod-img"><img src="${p.image}" alt="${p.alt[lang]}" loading="lazy" width="840" height="630" /></div>
        <div class="fg-prod-body">
          <div class="fg-prod-meta">${t("f_" + p.category)} · ${p.badge[lang]}</div>
          <h3>${p.name}</h3>
          <p class="fg-prod-mat">${p.material[lang]}</p>
          <div class="fg-prod-foot">
            <span class="fg-prod-price tabular">${fmtIDR(p.price)}</span>
            <button type="button" class="fg-btn fg-btn--outline fg-btn--sm" data-pick="${p.id}">${t("btn_detail")}</button>
          </div>
        </div>
      </article>
    `).join("");

    grid.querySelectorAll("[data-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedId = btn.getAttribute("data-pick");
        selectedVariantIdx = 0;
        renderCatalog();
        renderDetail();
        const sel = document.getElementById("fg-prod-sel");
        if (sel) sel.value = selectedId;
        document.getElementById("detail-produk")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    document.querySelectorAll("[data-filter]").forEach((btn) => {
      const act = btn.getAttribute("data-filter") === activeCat;
      btn.classList.toggle("is-active", act);
      btn.setAttribute("aria-pressed", String(act));
    });
  }

  function renderDetail() {
    const card = document.getElementById("fg-detail-card");
    const p = PRODUCTS.find((x) => x.id === selectedId) || PRODUCTS[0];
    if (!card || !p) return;
    const variant = p.variants[selectedVariantIdx] || p.variants[0];
    const msg = lang === "id"
      ? `Halo Forma Goods, saya tertarik dengan ${p.name} varian ${variant.label.id} (${fmtIDR(p.price)} contoh). Mohon info stok.`
      : `Hello Forma Goods, I am interested in ${p.name} in ${variant.label.en} (${fmtIDR(p.price)} sample). Please confirm stock.`;

    card.innerHTML = `
      <div class="fg-detail-img"><img src="${p.image}" alt="${p.alt[lang]}" loading="lazy" width="840" height="630" /></div>
      <div class="fg-detail-info">
        <span class="fg-label">${t("det_label")} · ${t("f_" + p.category)}</span>
        <h2>${p.name}</h2>
        <div class="fg-detail-price tabular">${fmtIDR(p.price)}</div>
        <p class="fg-detail-desc">${p.desc[lang]}</p>
        <div class="fg-swatches" role="group" aria-label="${t("det_variant")}">
          <span style="font-size:12.5px;font-weight:600;color:var(--fg-teal)">${t("det_variant")}</span>
          ${p.variants.map((v, i) => `
            <button type="button" class="fg-swatch-btn ${i === selectedVariantIdx ? "is-active" : ""}" data-var="${i}" aria-pressed="${i === selectedVariantIdx}">
              <span class="fg-swatch-dot" style="background:${v.hex}"></span>${v.label[lang]}
            </button>
          `).join("")}
        </div>
        <dl class="fg-spec-grid">
          <div><dt>${t("det_mat")}</dt><dd>${p.material[lang]}</dd></div>
          <div><dt>${t("det_size")}</dt><dd>${p.size[lang]}</dd></div>
          <div><dt>${t("det_care")}</dt><dd>${p.care[lang]}</dd></div>
          <div><dt>${t("det_stock")}</dt><dd>${t("det_stock_val")}</dd></div>
        </dl>
        <a href="${waUrl(msg)}" target="_blank" rel="noopener noreferrer" class="fg-btn fg-btn--teal">${t("det_cta")}</a>
        <p style="margin-top:12px;font-size:12px;color:var(--fg-ink-muted)">${t("det_note")}</p>
      </div>
    `;

    card.querySelectorAll("[data-var]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedVariantIdx = Number(btn.getAttribute("data-var"));
        renderDetail();
      });
    });
  }

  function populateSelect() {
    const sel = document.getElementById("fg-prod-sel");
    if (!sel) return;
    const prev = sel.value || selectedId;
    sel.innerHTML = `<option value="">${t("f_prod_ph")}</option>` +
      PRODUCTS.map((p) => `<option value="${p.id}">${p.name} — ${fmtIDR(p.price)}</option>`).join("");
    if (prev) sel.value = prev;
  }

  function renderGallery() {
    const g = document.getElementById("fg-gal-grid");
    if (!g) return;
    g.innerHTML = GALLERY.map((item, idx) => `
      <button type="button" class="fg-gal-btn" data-lb="${idx}" aria-label="${item.cap[lang]}">
        <img src="${item.image}" alt="${item.cap[lang]}" loading="lazy" width="840" height="630" />
        <span class="fg-gal-cap"><span>${item.cap[lang].split("—")[0].trim()}</span><span>${t("gal_zoom")}</span></span>
      </button>
    `).join("");
    g.querySelectorAll("[data-lb]").forEach((b) => b.addEventListener("click", () => openLb(Number(b.getAttribute("data-lb")))));
  }

  function openLb(idx) {
    lbIdx = (idx + GALLERY.length) % GALLERY.length;
    const lb = document.getElementById("fg-lightbox");
    if (!lb) return;
    updateLb();
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLb() {
    const lb = document.getElementById("fg-lightbox");
    if (!lb) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function updateLb() {
    const item = GALLERY[lbIdx];
    const img = document.getElementById("fg-lb-img");
    const cap = document.getElementById("fg-lb-cap");
    const cnt = document.getElementById("fg-lb-cnt");
    if (!item || !img || !cap || !cnt) return;
    img.src = item.image;
    img.alt = item.cap[lang];
    cap.textContent = item.cap[lang];
    cnt.textContent = `${lbIdx + 1} / ${GALLERY.length}`;
  }

  function renderSlide() {
    const item = TESTIMONIALS[slideIdx];
    const q = document.getElementById("fg-quote");
    const a = document.getElementById("fg-author");
    const r = document.getElementById("fg-role");
    const d = document.getElementById("fg-dots");
    if (!item || !q || !a || !r || !d) return;
    q.textContent = item.quote[lang];
    a.textContent = item.author;
    r.textContent = item.role[lang];
    d.innerHTML = TESTIMONIALS.map((_, i) => `<button type="button" class="fg-dot ${i === slideIdx ? "is-active" : ""}" data-s="${i}" aria-label="Slide ${i + 1}"></button>`).join("");
    d.querySelectorAll("[data-s]").forEach((b) => b.addEventListener("click", () => { slideIdx = Number(b.getAttribute("data-s")); renderSlide(); }));
  }

  function renderFaq() {
    const list = document.getElementById("fg-faq-list");
    if (!list) return;
    list.innerHTML = FAQS.map((item, i) => `
      <div class="fg-faq-item">
        <button type="button" class="fg-faq-trigger" aria-expanded="${i === 0}" aria-controls="fg-faq-${i}">
          <span>${item.q[lang]}</span>
          <svg class="fg-faq-plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>
        <div id="fg-faq-${i}" class="fg-faq-body ${i === 0 ? "is-open" : ""}" role="region"><p>${item.a[lang]}</p></div>
      </div>
    `).join("");
    list.querySelectorAll(".fg-faq-trigger").forEach((b) => b.addEventListener("click", () => {
      const exp = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", String(!exp));
      document.getElementById(b.getAttribute("aria-controls"))?.classList.toggle("is-open", !exp);
    }));
  }

  function setupForm() {
    const form = document.getElementById("fg-form");
    const ok = document.getElementById("fg-form-ok");
    if (!form) return;
    const setErr = (id, msg) => {
      const el = document.getElementById(id);
      const err = document.getElementById("err-" + id);
      if (el) el.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) { err.textContent = msg || ""; err.hidden = !msg; }
    };
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (ok) { ok.hidden = true; ok.innerHTML = ""; }
      const name = (document.getElementById("fg-name").value || "").trim();
      const phone = (document.getElementById("fg-phone").value || "").trim();
      const digits = phone.replace(/\D/g, "");
      const prodId = document.getElementById("fg-prod-sel").value || "";
      const qty = Number(document.getElementById("fg-qty").value || 0);
      const note = (document.getElementById("fg-note").value || "").trim();

      let valid = true;
      if (name.length < 2) { setErr("fg-name", t("err_name")); valid = false; } else setErr("fg-name", "");
      if (digits.length < 9 || digits.length > 15) { setErr("fg-phone", t("err_phone")); valid = false; } else setErr("fg-phone", "");
      if (!prodId) { setErr("fg-prod-sel", t("err_prod")); valid = false; } else setErr("fg-prod-sel", "");
      if (!Number.isFinite(qty) || qty < 1) { setErr("fg-qty", t("err_qty")); valid = false; } else setErr("fg-qty", "");
      if (!valid) return;

      const prod = PRODUCTS.find((p) => p.id === prodId);
      const pName = prod ? prod.name : prodId;
      const msg = lang === "id"
        ? `Halo Forma Goods,\nSaya ingin menanyakan produk:\n- Nama: ${name}\n- WhatsApp: ${phone}\n- Produk: ${pName}\n- Jumlah: ${qty}\n- Catatan: ${note || "-"}`
        : `Hello Forma Goods,\nI would like to inquire about:\n- Name: ${name}\n- WhatsApp: ${phone}\n- Product: ${pName}\n- Qty: ${qty}\n- Notes: ${note || "-"}`;
      if (ok) {
        ok.hidden = false;
        ok.innerHTML = `${t("ok_prefix")}<br><a href="${waUrl(msg)}" target="_blank" rel="noopener noreferrer">${t("ok_link")}</a>`;
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-lang-btn]").forEach((b) => b.addEventListener("click", () => {
      lang = b.getAttribute("data-lang-btn") === "en" ? "en" : "id";
      localStorage.setItem(CONFIG.storageKey, lang);
      applyI18n();
    }));

    document.querySelectorAll("[data-filter]").forEach((b) => b.addEventListener("click", () => {
      activeCat = b.getAttribute("data-filter") || "all";
      renderCatalog();
    }));

    document.querySelectorAll("[data-jump-cat]").forEach((b) => b.addEventListener("click", () => {
      activeCat = b.getAttribute("data-jump-cat") || "all";
      renderCatalog();
      document.getElementById("katalog-produk")?.scrollIntoView({ behavior: "smooth" });
    }));

    const drawer = document.getElementById("fg-drawer");
    const setDrawer = (open) => {
      if (!drawer) return;
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    };
    // Tutup menu (dan lepas kunci scroll) setiap kali lebar layar berubah
    let lastWidth = window.innerWidth;
    window.addEventListener("resize", () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      if (drawer?.classList.contains("is-open")) setDrawer(false);
    });
    document.getElementById("fg-menu-open")?.addEventListener("click", () => setDrawer(true));
    document.getElementById("fg-menu-close")?.addEventListener("click", () => setDrawer(false));
    document.getElementById("fg-drawer-bg")?.addEventListener("click", () => setDrawer(false));
    document.querySelectorAll("[data-close-drawer]").forEach((a) => a.addEventListener("click", () => setDrawer(false)));

    document.getElementById("fg-lb-close")?.addEventListener("click", closeLb);
    document.getElementById("fg-lb-prev")?.addEventListener("click", () => { lbIdx = (lbIdx - 1 + GALLERY.length) % GALLERY.length; updateLb(); });
    document.getElementById("fg-lb-next")?.addEventListener("click", () => { lbIdx = (lbIdx + 1) % GALLERY.length; updateLb(); });
    document.getElementById("fg-lightbox")?.addEventListener("click", (e) => { if (e.target.id === "fg-lightbox") closeLb(); });

    document.getElementById("fg-prev")?.addEventListener("click", () => { slideIdx = (slideIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length; renderSlide(); });
    document.getElementById("fg-next")?.addEventListener("click", () => { slideIdx = (slideIdx + 1) % TESTIMONIALS.length; renderSlide(); });

    document.getElementById("fg-video-btn")?.addEventListener("click", () => {
      const box = document.getElementById("fg-video-frame");
      if (!box) return;
      box.innerHTML = `<iframe title="Forma Goods Video" src="https://www.youtube-nocookie.com/embed/${CONFIG.youtubeVideoId}?autoplay=1&rel=0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    });

    document.getElementById("fg-top")?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    window.addEventListener("scroll", () => {
      document.getElementById("fg-header")?.classList.toggle("is-scrolled", window.scrollY > 12);
    }, { passive: true });

    document.addEventListener("keydown", (e) => {
      const lb = document.getElementById("fg-lightbox");
      if (lb?.classList.contains("is-open")) {
        if (e.key === "Escape") closeLb();
        if (e.key === "ArrowRight") { lbIdx = (lbIdx + 1) % GALLERY.length; updateLb(); }
        if (e.key === "ArrowLeft") { lbIdx = (lbIdx - 1 + GALLERY.length) % GALLERY.length; updateLb(); }
      } else if (e.key === "Escape" && drawer?.classList.contains("is-open")) {
        setDrawer(false);
      }
    });

    applyI18n();
    setupForm();
  });
})();
