/* =====================================================================
 * RUPA PILIHAN — DEMO CMS & INVENTORY DATABASE (localStorage)
 * Seluruh produk, harga, ulasan, stok, resi, & pesanan adalah DATA CONTOH.
 * ===================================================================== */
(function () {
  const STORAGE_KEY = 'rupa_pilihan_cms_v1';

  const DEFAULT_DATA = {
    meta: {
      mode: 'DEMO',
      maxPhotos: 30,
      maxVideos: 3,
      usedPhotos: [
        { file: '01-hero-koleksi-utama.webp', label: 'Hero Etalase Utama & Koleksi', page: 'Beranda / Tentang / Koleksi', sizeKB: 37 },
        { file: '02-vas-keramik-senja.webp', label: 'Vas Amfora Keramik Bintik', page: 'Katalog / Detail / Galeri', sizeKB: 24 },
        { file: '03-set-teh-batu.webp', label: 'Set Teh Stoneware Arang', page: 'Katalog / Detail / Kategori', sizeKB: 35 },
        { file: '04-nampan-jati-kuningan.webp', label: 'Nampan Saji Jati & Kuningan', page: 'Katalog / Detail / Unggulan', sizeKB: 41 },
        { file: '05-lilin-aroma-amber.webp', label: 'Lilin Aroma Kaca Amber', page: 'Katalog / Detail / Galeri', sizeKB: 67 },
        { file: '06-tekstil-linen-tenun.webp', label: 'Serbet Linen Tenun Tangan', page: 'Katalog / Detail / Artikel', sizeKB: 20 },
        { file: '07-lampu-meja-alabaster.webp', label: 'Lampu Meja Alabaster & Kuningan', page: 'Katalog / Detail / Unggulan', sizeKB: 42 },
        { file: '08-kemasan-hadiah-rupa.webp', label: 'Kemasan Lipat Hadiah Rupa Pilihan', page: 'Tentang / Panduan / Pengiriman', sizeKB: 42 }
      ]
    },
    settings: {
      brandName: 'Rupa Pilihan',
      taglineId: 'Objek Rumah Terkurasi untuk Ruang yang Tenang',
      taglineEn: 'Curated Home Objects for Quiet Spaces',
      whatsapp: '6281234567890',
      whatsappCorp: '6281234567891',
      phone: '+62 21 5550 1842 (Contoh)',
      email: 'halo@contoh-rupapilihan.id',
      address: 'Jl. Kemang Timur No. 28B, Jakarta Selatan 12730 (Alamat Contoh)',
      studioAddress: 'Jl. Ciumbuleuit No. 92, Bandung 40142 (Studio Contoh)',
      hours: 'Senin–Minggu, 10.00–20.00 WIB (Contoh)',
      announcementId: 'Koleksi Musim 04 (Contoh): Gunakan kode RUPA10 untuk potongan 10% minimal belanja Rp500.000.',
      announcementEn: 'Season 04 Collection (Sample): Use code RUPA10 for 10% off orders above Rp500,000.',
      announcementLink: 'pages/promo-penawaran.html',
      seoTitleSuffix: 'Rupa Pilihan — Katalog Objek Rumah & Kerajinan (Contoh)',
      seoDescription: 'Etalase kurasi keramik, lampu alabaster, kayu jati, linen tenun, dan wewangian ruang. Data contoh demonstrasi.'
    },
    categories: [
      {
        id: 'keramik',
        no: '01',
        nameId: 'Keramik & Meja',
        nameEn: 'Ceramics & Tableware',
        descId: 'Vas amfora dan perangkat teh stoneware bakar tinggi buatan pengrajin lokal.',
        descEn: 'Hand-thrown amphora vases and high-fired stoneware tea vessels crafted locally.',
        image: '02-vas-keramik-senja.webp'
      },
      {
        id: 'kayu-kuningan',
        no: '02',
        nameId: 'Kayu & Kuningan',
        nameEn: 'Teak & Brass',
        descId: 'Nampan saji kayu jati solid berpadu aksen kuningan satin yang menua dengan indah.',
        descEn: 'Sculpted solid teak serving trays paired with satin-brushed brass hardware.',
        image: '04-nampan-jati-kuningan.webp'
      },
      {
        id: 'lampu-objek',
        no: '03',
        nameId: 'Lampu & Objek',
        nameEn: 'Lighting & Objects',
        descId: 'Pencahayaan arsitektural batu alabaster dan logam lembut untuk sudut baca.',
        descEn: 'Architectural alabaster stone and brass lighting for calm reading corners.',
        image: '07-lampu-meja-alabaster.webp'
      },
      {
        id: 'aroma',
        no: '04',
        nameId: 'Aroma Ruang',
        nameEn: 'Home Fragrance',
        descId: 'Lilin nabati tuang tangan dalam wadah kaca amber beraroma kayu dan rempah ringan.',
        descEn: 'Hand-poured soy wax candles in amber apothecary glass with woody botanical notes.',
        image: '05-lilin-aroma-amber.webp'
      },
      {
        id: 'tekstil',
        no: '05',
        nameId: 'Tekstil Linen',
        nameEn: 'Woven Linen',
        descId: 'Serbet meja dan kain tenun serat alami dengan pewarnaan nabati yang lembut.',
        descEn: 'Naturally dyed hand-woven linen napkins with tactile raw-fiber character.',
        image: '06-tekstil-linen-tenun.webp'
      }
    ],
    products: [
      {
        id: 'p1',
        no: 'NO. 01',
        slug: 'vas-amfora-bintik-senja',
        sku: 'RP-CR-01',
        category: 'keramik',
        nameId: 'Vas Amfora Bintik Senja',
        nameEn: 'Dusk Speckled Amphora Vase',
        shortId: 'Vas keramik dua telinga bertekstur bintik besi dengan glasir gading matte.',
        shortEn: 'Twin-handled wheel-thrown vase finished in matte ivory speckled glaze.',
        descId: 'Dibentuk manual di meja putar menggunakan tanah liat stoneware berbintik mineral halus, kemudian dibakar dua kali hingga suhu 1.240°C agar kedap air untuk bunga segar maupun ranting kering. Setiap unit memiliki variasi bintik alami yang unik.',
        descEn: 'Hand-thrown on the wheel from iron-speckled stoneware clay and double-fired to 1,240°C for full water resistance. Subtle mineral speckles make every single vessel one of a kind.',
        price: 680000,
        comparePrice: 780000,
        stock: 14,
        lowStockThreshold: 5,
        soldCount: 48,
        featured: true,
        status: 'terbit',
        labelId: 'Terlaris',
        labelEn: 'Bestseller',
        materialId: 'Stoneware Bakar Tinggi',
        materialEn: 'High-Fired Stoneware',
        dimensions: 'Ø 16 cm × T 24 cm',
        weight: '1,2 kg',
        careId: 'Lap lembut dengan kain lembap; hindari sabun abrasif di bagian bibir tanpa glasir.',
        careEn: 'Wipe gently with a damp cloth; avoid abrasive detergents on the unglazed rim.',
        images: ['02-vas-keramik-senja.webp', '01-hero-koleksi-utama.webp', '08-kemasan-hadiah-rupa.webp'],
        variants: [
          { id: 'v1a', name: 'Gading Bintik (M)', sku: 'RP-CR-01-IVM', color: '#E8E3D5', priceDelta: 0, stock: 9 },
          { id: 'v1b', name: 'Pasir Hangat (L)', sku: 'RP-CR-01-SDL', color: '#CBBCA2', priceDelta: 140000, stock: 5 }
        ]
      },
      {
        id: 'p2',
        no: 'NO. 02',
        slug: 'set-teh-stoneware-arang',
        sku: 'RP-CR-02',
        category: 'keramik',
        nameId: 'Set Teh Stoneware Arang',
        nameEn: 'Charcoal Stoneware Tea Set',
        shortId: 'Satu teko tuang ergonomis dan dua cangkir tanpa pegangan bergaya hening.',
        shortEn: 'One balanced pouring teapot and two handleless tactile tea cups.',
        descId: 'Terinspirasi dari ritual teh sore hari yang santai. Lapisan luar bertekstur pasir hitam arang menjaga hangat lebih lama, sedangkan bagian dalam berglasir halus memudahkan pencucian setelah seduhan teh hijau maupun oolong.',
        descEn: 'Conceived for unhurried afternoon tea rituals. The matte charcoal exterior retains warmth while the smooth satin interior makes rinsing tea leaves effortless.',
        price: 890000,
        comparePrice: null,
        stock: 3,
        lowStockThreshold: 5,
        soldCount: 39,
        featured: true,
        status: 'terbit',
        labelId: 'Stok Menipis',
        labelEn: 'Low Stock',
        materialId: 'Stoneware Hitam Alami',
        materialEn: 'Raw Charcoal Stoneware',
        dimensions: 'Teko 480 ml · 2 Cangkir 120 ml',
        weight: '1,45 kg',
        careId: 'Bilas segera dengan air hangat setelah digunakan dan keringkan terbuka.',
        careEn: 'Rinse immediately with warm water after use and air-dry completely.',
        images: ['03-set-teh-batu.webp', '08-kemasan-hadiah-rupa.webp'],
        variants: [
          { id: 'v2a', name: 'Arang Matte (3 Pcs)', sku: 'RP-CR-02-CH3', color: '#2F3230', priceDelta: 0, stock: 2 },
          { id: 'v2b', name: 'Arang Matte (5 Pcs)', sku: 'RP-CR-02-CH5', color: '#2F3230', priceDelta: 260000, stock: 1 }
        ]
      },
      {
        id: 'p3',
        no: 'NO. 03',
        slug: 'nampan-saji-jati-kuningan',
        sku: 'RP-WK-01',
        category: 'kayu-kuningan',
        nameId: 'Nampan Saji Jati Kuningan',
        nameEn: 'Teak & Brass Serving Tray',
        shortId: 'Kayu jati solid berlekuk halus dengan pegangan kuningan satin kokoh.',
        shortEn: 'Solid sculpted Javanese teak tray fitted with brushed brass handles.',
        descId: 'Dipahat dari sepotong papan kayu jati pilihan berumur panjang dengan finishing minyak nabati food-safe sehingga serat kayunya tetap bernapas. Cocok sebagai alas penyajian kopi maupun tatakan dekoratif di meja konsol.',
        descEn: 'Carved from a single board of seasoned Javanese teak and sealed in food-safe botanical oil. Equally poised for morning coffee service or console styling.',
        price: 745000,
        comparePrice: null,
        stock: 11,
        lowStockThreshold: 4,
        soldCount: 31,
        featured: true,
        status: 'terbit',
        labelId: 'Kurasi Baru',
        labelEn: 'New Curation',
        materialId: 'Kayu Jati Solid & Kuningan',
        materialEn: 'Solid Teak & Brushed Brass',
        dimensions: '42 cm × 26 cm × 4,5 cm',
        weight: '1,6 kg',
        careId: 'Jangan direndam air. Olesi tipis beeswax setiap 6 bulan agar kilau terjaga.',
        careEn: 'Do not soak in water. Condition lightly with beeswax twice a year.',
        images: ['04-nampan-jati-kuningan.webp', '01-hero-koleksi-utama.webp'],
        variants: [
          { id: 'v3a', name: 'Jati Gelap — 42 cm', sku: 'RP-WK-01-DK42', color: '#4E3828', priceDelta: 0, stock: 7 },
          { id: 'v3b', name: 'Jati Gelap — 52 cm', sku: 'RP-WK-01-DK52', color: '#4E3828', priceDelta: 195000, stock: 4 }
        ]
      },
      {
        id: 'p4',
        no: 'NO. 04',
        slug: 'lilin-aroma-amber-cedar',
        sku: 'RP-FR-01',
        category: 'aroma',
        nameId: 'Lilin Aroma Kaca Amber',
        nameEn: 'Amber Vessel Botanical Candle',
        shortId: 'Paduan aroma kayu cedar, eucalyptus kering, dan bergamot lembut (220g).',
        shortEn: 'Balanced blend of cedarwood, dried eucalyptus, and soft bergamot (220g).',
        descId: 'Dituang manual menggunakan lilin kedelai 100% dan sumbu katun tanpa timbal untuk nyala bersih hingga 48 jam. Wadah kaca amber tahan panas dapat digunakan ulang sebagai tempat kuas atau bunga tunggal.',
        descEn: 'Hand-poured with 100% natural soy wax and a lead-free cotton wick offering up to 48 hours of clean burn. Repurpose the amber jar afterward for single stems or desk tools.',
        price: 340000,
        comparePrice: 390000,
        stock: 4,
        lowStockThreshold: 6,
        soldCount: 64,
        featured: true,
        status: 'terbit',
        labelId: 'Stok Menipis',
        labelEn: 'Low Stock',
        materialId: 'Soy Wax & Kaca Amber',
        materialEn: 'Soy Wax & Amber Glass',
        dimensions: 'Ø 8 cm × T 9,5 cm · 220g',
        weight: '0,52 kg',
        careId: 'Potong sumbu hingga 5 mm sebelum dinyalakan; bakar minimal 2 jam pada pemakaian pertama.',
        careEn: 'Trim wick to 5 mm before each burn; let wax pool fully on first lighting.',
        images: ['05-lilin-aroma-amber.webp', '08-kemasan-hadiah-rupa.webp'],
        variants: [
          { id: 'v4a', name: 'Cedar & Eucalyptus', sku: 'RP-FR-01-CE', color: '#9D5B2B', priceDelta: 0, stock: 2 },
          { id: 'v4b', name: 'Vetiver & Hinoki', sku: 'RP-FR-01-VH', color: '#6E4C2E', priceDelta: 0, stock: 2 }
        ]
      },
      {
        id: 'p5',
        no: 'NO. 05',
        slug: 'serbet-linen-tenun-tangan',
        sku: 'RP-TX-01',
        category: 'tekstil',
        nameId: 'Serbet Linen Tenun Tangan',
        nameEn: 'Hand-Woven Linen Napkin Set',
        shortId: 'Satu set isi 4 helai linen serat murni dalam palet oatmeal, pasir, dan indigo.',
        shortEn: 'Set of 4 pure flax linen napkins in oatmeal, warm sand, and deep indigo.',
        descId: 'Ditenun perlahan dengan tekstur rajut terbuka yang justru semakin lembut setiap kali dicuci. Ideal untuk meja makan harian maupun jamuan makan malam kasual bersama keluarga.',
        descEn: 'Slow-woven in an open tactile weave that softens gracefully after every wash. Designed for both quiet daily meals and informal dinner gatherings.',
        price: 420000,
        comparePrice: null,
        stock: 19,
        lowStockThreshold: 5,
        soldCount: 27,
        featured: false,
        status: 'terbit',
        labelId: 'Ready Stock',
        labelEn: 'In Stock',
        materialId: '100% Linen Serat Alami',
        materialEn: '100% Natural Flax Linen',
        dimensions: '45 cm × 45 cm (isi 4 pcs)',
        weight: '0,38 kg',
        careId: 'Cuci mesin air dingin siklus lembut, jemur teduh tanpa pemutih.',
        careEn: 'Machine wash cold on gentle cycle, line dry in shade without bleach.',
        images: ['06-tekstil-linen-tenun.webp', '08-kemasan-hadiah-rupa.webp'],
        variants: [
          { id: 'v5a', name: 'Oatmeal Alami', sku: 'RP-TX-01-OAT', color: '#DCD5C6', priceDelta: 0, stock: 8 },
          { id: 'v5b', name: 'Pasir Hangat', sku: 'RP-TX-01-SND', color: '#C2A883', priceDelta: 0, stock: 6 },
          { id: 'v5c', name: 'Indigo Galeri', sku: 'RP-TX-01-IND', color: '#1E3458', priceDelta: 20000, stock: 5 }
        ]
      },
      {
        id: 'p6',
        no: 'NO. 06',
        slug: 'lampu-meja-alabaster-kuningan',
        sku: 'RP-LT-01',
        category: 'lampu-objek',
        nameId: 'Lampu Meja Alabaster',
        nameEn: 'Alabaster Dome Table Lamp',
        shortId: 'Kap kubah batu alabaster tembus cahaya lembut dengan tiang kuningan sikat.',
        shortEn: 'Translucent carved alabaster dome shade resting on a slender brushed brass stem.',
        descId: 'Menghasilkan pendar cahaya hangat 2700K yang menenangkan untuk meja samping tempat tidur maupun sudut baca sore. Urat alami pada setiap kubah batu alabaster memastikan tidak ada dua lampu yang identik.',
        descEn: 'Diffuses a soothing 2700K ambient glow suited for bedside tables and quiet reading nooks. Natural veining in each carved alabaster dome makes every piece singular.',
        price: 1850000,
        comparePrice: 2100000,
        stock: 2,
        lowStockThreshold: 3,
        soldCount: 19,
        featured: true,
        status: 'terbit',
        labelId: 'Edisi Terbatas',
        labelEn: 'Limited Run',
        materialId: 'Batu Alabaster & Kuningan',
        materialEn: 'Carved Alabaster & Brass',
        dimensions: 'Ø 24 cm × T 38 cm · LED 2700K',
        weight: '2,9 kg',
        careId: 'Cabut kabel sebelum dibersihkan; gunakan kuas halus atau kain mikrofiber kering.',
        careEn: 'Unplug before cleaning; dust with a dry microfiber cloth or soft brush.',
        images: ['07-lampu-meja-alabaster.webp', '01-hero-koleksi-utama.webp'],
        variants: [
          { id: 'v6a', name: 'Kuningan Satin (Warm 2700K)', sku: 'RP-LT-01-BR', color: '#B89B5E', priceDelta: 0, stock: 2 }
        ]
      }
    ],
    promos: [
      {
        code: 'RUPA10',
        titleId: 'Diskon Koleksi Musim 04 — 10%',
        titleEn: 'Season 04 Collection — 10% Off',
        descId: 'Berlaku untuk seluruh produk reguler dengan minimal belanja Rp500.000 (contoh promo).',
        descEn: 'Valid on all regular items for orders above Rp500,000 (sample promo).',
        type: 'percent',
        value: 10,
        minSubtotal: 500000,
        period: '1–31 Des 2026',
        active: true
      },
      {
        code: 'HAMPERS15',
        titleId: 'Paket Hadiah & Rumah Baru — 15%',
        titleEn: 'Gift & Housewarming — 15% Off',
        descId: 'Potongan 15% untuk pembelian bundling atau hadiah minimal Rp1.500.000, gratis kemasan lipat kaku (contoh).',
        descEn: '15% off bundles or gift sets above Rp1,500,000 with complimentary rigid folding box (sample).',
        type: 'percent',
        value: 15,
        minSubtotal: 1500000,
        period: 'Berlaku s/d Jan 2027',
        active: true
      }
    ],
    videos: [
      {
        id: 'vid1',
        titleId: 'Proses Putar & Bakar Keramik Bintik Senja',
        titleEn: 'Throwing & Firing Process — Dusk Ceramic',
        duration: '02:18',
        thumb: '02-vas-keramik-senja.webp',
        embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0',
        noteId: 'Video embed placeholder (contoh) — ganti URL YouTube/Vimeo klien di data.js.'
      },
      {
        id: 'vid2',
        titleId: 'Di Balik Kemasan Lipat Rupa Pilihan',
        titleEn: 'Inside the Rupa Pilihan Folding Box',
        duration: '01:45',
        thumb: '08-kemasan-hadiah-rupa.webp',
        embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0',
        noteId: 'Video embed placeholder (contoh) — ganti URL YouTube/Vimeo klien di data.js.'
      },
      {
        id: 'vid3',
        titleId: 'Penataan Meja Makan dengan Linen & Kayu Jati',
        titleEn: 'Styling the Table with Linen & Teak',
        duration: '03:04',
        thumb: '06-tekstil-linen-tenun.webp',
        embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0',
        noteId: 'Video embed placeholder (contoh) — ganti URL YouTube/Vimeo klien di data.js.'
      }
    ],
    reviews: [
      {
        id: 'r1',
        name: 'Tania Larasati',
        city: 'Jakarta Selatan (Contoh)',
        product: 'Vas Amfora Bintik Senja',
        rating: 5,
        quoteId: 'Tekstur bintik keramik aslinya jauh lebih halus dan tenang dibanding foto. Kemasannya sangat kokoh sampai rumah tanpa satu pun lecet.',
        quoteEn: 'The speckled ceramic finish feels even calmer in person. The rigid folding box arrived spotless with zero scratches.'
      },
      {
        id: 'r2',
        name: 'Dimas Hartono',
        city: 'Bandung (Contoh)',
        product: 'Nampan Saji Jati Kuningan',
        rating: 5,
        quoteId: 'Serat kayu jatinya rapi, beratnya mantap, dan pegangan kuningan satin bikin ruang tamu terlihat lebih tertata tanpa terasa berlebihan.',
        quoteEn: 'Clean wood grain, reassuring weight, and satin brass handles elevate our living room without feeling loud.'
      },
      {
        id: 'r3',
        name: 'Clara Wijaya',
        city: 'Surabaya (Contoh)',
        product: 'Lampu Meja Alabaster',
        rating: 5,
        quoteId: 'Cahaya dari batu alabasternya hangat banget untuk baca buku malam. Proses konfirmasi resi lewat WhatsApp juga cepat dan ramah.',
        quoteEn: 'Warm ambient glow through real alabaster makes evening reading blissful. WhatsApp order confirmation was quick and polite.'
      },
      {
        id: 'r4',
        name: 'Reza Mahendra',
        city: 'Yogyakarta (Contoh)',
        product: 'Set Teh Stoneware Arang',
        rating: 4,
        quoteId: 'Sangat cocok untuk hadiah pernikahan sahabat. Suka sekali karena bisa cek resi langsung di halaman web.',
        quoteEn: 'Thoughtful wedding gift for close friends. Really appreciated checking the tracking number straight on the site.'
      }
    ],
    articles: [
      {
        id: 'a1',
        tagId: 'Panduan Perawatan',
        tagEn: 'Care Guide',
        titleId: 'Cara Merawat Keramik Tanpa Glasir agar Bebas Noda',
        titleEn: 'Caring for Unglazed Stoneware Without Staining',
        date: '14 Des 2026',
        readTime: '4 mnt',
        image: '03-set-teh-batu.webp',
        excerptId: 'Tips sederhana mencuci dan mengeringkan perangkat teh berbahan tanah liat alami agar warna arangnya tetap dalam.',
        excerptEn: 'Simple rinsing and air-drying habits to preserve the deep charcoal patina of unglazed clay teaware.'
      },
      {
        id: 'a2',
        tagId: 'Panduan Ukuran',
        tagEn: 'Sizing Guide',
        titleId: 'Memilih Proporsi Nampan & Vas untuk Meja Konsol',
        titleEn: 'Choosing Tray & Vase Proportions for Console Tables',
        date: '09 Des 2026',
        readTime: '5 mnt',
        image: '04-nampan-jati-kuningan.webp',
        excerptId: 'Rumus sepertiga untuk menyeimbangkan tinggi vas, lebar nampan kayu, dan bidang kosong di dinding rumah.',
        excerptEn: 'Using the rule of thirds to balance vessel height, tray width, and calm negative space on sideboards.'
      },
      {
        id: 'a3',
        tagId: 'Tekstil',
        tagEn: 'Textiles',
        titleId: 'Mengapa Linen Tenun Semakin Lembut Setelah Dicuci',
        titleEn: 'Why Hand-Woven Linen Softens Over Time',
        date: '02 Des 2026',
        readTime: '3 mnt',
        image: '06-tekstil-linen-tenun.webp',
        excerptId: 'Mengenal karakteristik serat rami alami dan suhu pencucian ideal agar serbet meja awet bertahun-tahun.',
        excerptEn: 'Understanding natural flax fibers and gentle cold-wash care for heirloom dining napkins.'
      },
      {
        id: 'a4',
        tagId: 'Kemasan',
        tagEn: 'Packaging',
        titleId: 'Di Balik Sistem Kemasan Lipat Ramah Kirim Luar Kota',
        titleEn: 'Behind Our Transit-Safe Folding Gift Box System',
        date: '25 Nov 2026',
        readTime: '4 mnt',
        image: '08-kemasan-hadiah-rupa.webp',
        excerptId: 'Struktur karton kaku tanpa plastik bubble berlebihan untuk melindungi objek keramik dan kaca selama perjalanan.',
        excerptEn: 'Rigid folded kraft construction engineered to cushion ceramics and glass without excess bubble wrap.'
      }
    ],
    curators: [
      { name: 'Sinta Purnamasari', roleId: 'Kurator Utama & Pendiri (Contoh)', roleEn: 'Lead Curator & Founder (Sample)', bioId: 'Berlatar belakang desain produk dengan minat pada kerajinan tanah liat dan kayu berkelanjutan.', bioEn: 'Industrial designer focused on enduring stoneware and responsibly sourced timber.' },
      { name: 'Bayu Prasetyo', roleId: 'Kepala Kualitas & Pengemasan (Contoh)', roleEn: 'Quality & Packaging Lead (Sample)', bioId: 'Merancang struktur kemasan lipat kaku agar setiap pesanan tiba aman ke seluruh kota.', bioEn: 'Designs our signature folding box architecture for safe nationwide transit.' },
      { name: 'Nia Kartika', roleId: 'Layanan Pelanggan & Korporasi (Contoh)', roleEn: 'Client Care & Corporate Gifts (Sample)', bioId: 'Membantu konsultasi pemilihan warna, kartu ucapan, hingga pemesanan hadiah dalam jumlah besar.', bioEn: 'Guides bespoke color pairing, gift notes, and curated corporate hampers.' }
    ],
    faqs: [
      {
        qId: 'Bagaimana cara memesan produk di Rupa Pilihan?',
        qEn: 'How do I place an order at Rupa Pilihan?',
        aId: 'Pilih varian yang diinginkan lalu klik Tambah ke Keranjang. Buka keranjang, masukkan kode promo jika ada (contoh: RUPA10), lalu klik Checkout via WhatsApp. Tim kami akan mengonfirmasi ongkir dan total pembayaran secara manual.',
        aEn: 'Select your preferred variant and click Add to Cart. Open the cart drawer, apply any promo code (sample: RUPA10), then choose Checkout via WhatsApp. Our team confirms shipping and manual transfer details.'
      },
      {
        qId: 'Apakah website ini mendukung pembayaran otomatis / payment gateway?',
        qEn: 'Does this website use an automated payment gateway?',
        aId: 'Tidak. Sesuai alur kurasi manual, seluruh pembayaran dikonfirmasi secara manual melalui transfer bank resmi setelah admin memvalidasi stok dan alamat kirim.',
        aEn: 'No. In line with manual curation workflows, payments are confirmed manually via bank transfer after stock and shipping address verification.'
      },
      {
        qId: 'Bagaimana cara mengecek status pesanan dan nomor resi?',
        qEn: 'How can I track my order status and airway bill?',
        aId: 'Kunjungi halaman Kontak & Pemesanan lalu masukkan kode pesanan Anda (contoh demo: RP-2026-004) pada kolom Cek Status & Resi.',
        aEn: 'Visit the Contact & Order page and enter your order code (demo sample: RP-2026-004) in the Order & Tracking Lookup box.'
      },
      {
        qId: 'Apakah pengiriman ke luar kota aman untuk produk keramik dan lampu?',
        qEn: 'Is nationwide shipping safe for ceramics and lamps?',
        aId: 'Setiap pesanan dikemas dalam kotak lipat kaku berlapis karton pelindung. Untuk lampu alabaster dan kiriman luar pulau disarankan menggunakan tambahan peti kayu.',
        aEn: 'Every order ships inside rigid folded gift boxes with protective cardboard inserts. Wooden crating is recommended for alabaster lamps sent inter-island.'
      },
      {
        qId: 'Bagaimana ketentuan retur atau penukaran varian?',
        qEn: 'What is the return or variant exchange policy?',
        aId: 'Klaim kerusakan akibat pengiriman dapat diajukan maksimal 2×24 jam setelah paket diterima disertai video unboxing utuh. Tukar varian dapat dilakukan selama stok pengganti tersedia.',
        aEn: 'Transit damage claims may be submitted within 48 hours of delivery with an uncut unboxing video. Variant exchanges depend on stock availability.'
      },
      {
        qId: 'Apakah menerima pesanan hampers perusahaan atau hadiah khusus?',
        qEn: 'Do you accept custom corporate gift orders?',
        aId: 'Ya, kami melayani kurasi bundling dengan kartu ucapan personal. Gunakan kontak WhatsApp Korporasi untuk diskusi jadwal produksi dan jumlah.',
        aEn: 'Yes, we curate custom bundles with personalized note cards. Reach our Corporate WhatsApp line to discuss quantities and lead times.'
      }
    ],
    orders: [
      {
        code: 'RP-2026-001',
        customer: 'Larasati Dewi',
        phone: '0812-5550-1122',
        city: 'Jakarta Selatan',
        itemsSummary: '1× Vas Amfora Bintik Senja (Gading Bintik M)',
        subtotal: 680000,
        discount: 68000,
        total: 612000,
        promo: 'RUPA10',
        status: 'Pesanan',
        courier: 'Belum dipilih',
        resi: '-',
        date: '2026-12-25',
        notes: 'Mohon sisipkan kartu ucapan ulang tahun (contoh).'
      },
      {
        code: 'RP-2026-002',
        customer: 'Bima Satria',
        phone: '0813-5550-3344',
        city: 'Bandung',
        itemsSummary: '2× Lilin Aroma Kaca Amber (Cedar & Eucalyptus)',
        subtotal: 680000,
        discount: 68000,
        total: 612000,
        promo: 'RUPA10',
        status: 'Konfirmasi',
        courier: 'JNE Reguler',
        resi: '-',
        date: '2026-12-24',
        notes: 'Transfer telah dikonfirmasi admin (contoh).'
      },
      {
        code: 'RP-2026-003',
        customer: 'Maya Anggraini',
        phone: '0818-5550-7788',
        city: 'Yogyakarta',
        itemsSummary: '1× Nampan Saji Jati Kuningan (42 cm), 1× Serbet Linen (Oatmeal)',
        subtotal: 1165000,
        discount: 116500,
        total: 1048500,
        promo: 'RUPA10',
        status: 'Dikemas',
        courier: 'SiCepat BEST',
        resi: '-',
        date: '2026-12-23',
        notes: 'Sedang proses bungkus kotak lipat pita katun.'
      },
      {
        code: 'RP-2026-004',
        customer: 'Raka Pratama',
        phone: '0811-5550-9900',
        city: 'Surabaya',
        itemsSummary: '1× Lampu Meja Alabaster (Kuningan Satin)',
        subtotal: 1850000,
        discount: 277500,
        total: 1572500,
        promo: 'HAMPERS15',
        status: 'Dikirim',
        courier: 'JNE Trucking (Peti Kayu)',
        resi: 'JNE-RP88412026',
        date: '2026-12-21',
        notes: 'Dikirim dengan packing kayu pengaman.'
      },
      {
        code: 'RP-2026-005',
        customer: 'Sari Wulandari',
        phone: '0852-5550-4455',
        city: 'Semarang',
        itemsSummary: '1× Set Teh Stoneware Arang (3 Pcs)',
        subtotal: 890000,
        discount: 0,
        total: 890000,
        promo: '',
        status: 'Selesai',
        courier: 'J&T Express',
        resi: 'JT-RP4420192',
        date: '2026-12-18',
        notes: 'Paket diterima dengan baik oleh pelanggan.'
      }
    ],
    trash: [],
    logs: [
      { time: '25 Des 10:15', actor: 'Sistem (Demo)', action: 'Pesanan baru RP-2026-001 masuk dari formulir checkout.' },
      { time: '24 Des 16:40', actor: 'Admin', action: 'Memperbarui resi RP-2026-004 (JNE-RP88412026).' },
      { time: '23 Des 11:20', actor: 'Admin', action: 'Peringatan stok menipis aktif untuk 3 produk (RP-CR-02, RP-FR-01, RP-LT-01).' }
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = clone(DEFAULT_DATA);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      return JSON.parse(raw);
    } catch (e) {
      return clone(DEFAULT_DATA);
    }
  }

  function saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      /* ignore quota errors in private mode */
    }
  }

  function resetData() {
    const seed = clone(DEFAULT_DATA);
    saveData(seed);
    return seed;
  }

  window.RupaPilihanDB = {
    STORAGE_KEY,
    DEFAULT_DATA,
    load: loadData,
    save: saveData,
    reset: resetData,
    addLog: function (action, actor) {
      const db = loadData();
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      db.logs.unshift({
        time: `${now.getDate()} Des ${hh}:${mm}`,
        actor: actor || 'Admin (Demo)',
        action
      });
      db.logs = db.logs.slice(0, 30);
      saveData(db);
    }
  };
})();
