/**
 * Karsa Atelier — Katalog Produk (Landing Page Basic, 2 Bahasa: ID / EN)
 * Vanilla JavaScript: ganti bahasa ID/EN, navigasi mobile, filter katalog,
 * panel detail produk, pemilihan varian, validasi form WA & scroll-spy.
 */

(function () {
  "use strict";

  var CONFIG = {
    whatsappNumber: "6281234567890", // Ganti dengan nomor WhatsApp aktif (contoh)
    brandName: "Karsa Atelier",
    langKey: "karsa-atelier-lang"
  };

  var PRODUCTS = [
    {
      id: "vas-cakrawala",
      code: "KA-01",
      name: "Vas Cakrawala",
      category: "Keramik",
      categorySlug: "keramik",
      price: 285000,
      badge: "Favorit studio",
      frameClass: "frame-arch",
      image: "assets/images/01-hero-atelier.webp",
      alt: "Vas keramik stoneware Cakrawala berwarna hijau lumut dan oat di atas meja plester hangat",
      shortDesc: "Vas stoneware bertekstur bintik alami untuk ranting kering maupun bunga segar.",
      fullDesc:
        "Dibentuk perlahan dengan teknik putar tangan lalu dilapisi glasir matte tahan air. Siluet lehernya dirancang untuk menjaga ranting zaitun atau bunga tropis tetap berdiri tegak tanpa penopang tambahan.",
      dimensions: "Tinggi 24 cm · Diameter 14 cm",
      material: "Stoneware bakar tinggi (1.220 °C)",
      finish: "Glasir matte berbintik mineral",
      weight: "± 950 gram",
      care: "Bilas dengan air hangat dan sabun lembut. Keringkan bagian dasar kayu walnut dengan kain lembap.",
      stockNote: "Tersedia 8 unit batch ini (contoh)",
      variants: [
        { name: "Moss Matte", hex: "#3F5A36" },
        { name: "Oat Bintik", hex: "#E3DAC6" },
        { name: "Espresso Alas", hex: "#3D2E25" }
      ],
      en: {
        name: "Cakrawala Vase",
        category: "Ceramics",
        badge: "Studio favorite",
        alt: "Cakrawala stoneware ceramic vase in matte moss green and speckled oat on a warm plaster plinth",
        shortDesc: "Mineral-speckled stoneware vase shaped for dried branches or fresh stems.",
        fullDesc:
          "Slowly wheel-thrown by hand and finished in a watertight matte glaze. Its tapered neck holds olive branches or tropical stems upright without extra floral foam.",
        dimensions: "Height 24 cm · Diameter 14 cm",
        material: "High-fired stoneware (1,220 °C)",
        finish: "Speckled mineral matte glaze",
        weight: "± 950 g",
        care: "Rinse with warm water and mild soap. Wipe the walnut base gently with a damp cloth.",
        stockNote: "8 pieces left in this batch (sample)",
        variantNames: ["Moss Matte", "Speckled Oat", "Espresso Base"]
      }
    },
    {
      id: "set-teh-rimba",
      code: "KA-02",
      name: "Set Teko & Cangkir Rimba",
      category: "Keramik",
      categorySlug: "keramik",
      price: 465000,
      badge: "Set 3 potong",
      frameClass: "frame-leaf",
      image: "assets/images/02-keramik-set.webp",
      alt: "Set teko keramik dan dua cangkir tanpa gagang warna hijau lumut dan oat di atas nampan kayu",
      shortDesc: "Satu teko 650 ml dan dua cangkir genggam berdinding tebal yang nyaman di tangan.",
      fullDesc:
        "Dirancang untuk ritual seduh sore yang tenang. Perpaduan celup dua lapis glasir hijau lumut di bagian atas dan tanah liat oat polos di bawah menghadirkan grip alami yang tidak licin.",
      dimensions: "Teko 650 ml · 2 cangkir @ 180 ml",
      material: "Stoneware food-grade bebas timbal",
      finish: "Dual-tone matte & raw speckle",
      weight: "± 1,1 kg per set",
      care: "Aman untuk pencucian tangan. Hindari perubahan suhu ekstrem langsung dari kulkas ke air mendidih.",
      stockNote: "Tersedia 5 set (contoh)",
      variants: [
        { name: "Lumut & Oat", hex: "#4E6B42" },
        { name: "Oat Polos", hex: "#EAE2D0" }
      ],
      en: {
        name: "Rimba Teapot & Cup Set",
        category: "Ceramics",
        badge: "3-piece set",
        alt: "Two-tone moss green and oat ceramic teapot with two handleless cups on an espresso wood tray",
        shortDesc: "One 650 ml teapot and two thick-walled handleless cups for calm daily pours.",
        fullDesc:
          "Made for unhurried afternoon brewing. Double-dipped moss green glaze paired with raw speckled oat clay gives a steady, natural grip in the hand.",
        dimensions: "Teapot 650 ml · 2 cups @ 180 ml",
        material: "Lead-free food-grade stoneware",
        finish: "Dual-tone matte & raw speckle",
        weight: "± 1.1 kg per set",
        care: "Hand wash recommended. Avoid sudden thermal shocks from fridge directly to boiling water.",
        stockNote: "5 sets available (sample)",
        variantNames: ["Moss & Oat", "Plain Oat"]
      }
    },
    {
      id: "lampu-loka",
      code: "KA-03",
      name: "Lampu Lengkung Loka",
      category: "Pencahayaan",
      categorySlug: "pencahayaan",
      price: 780000,
      badge: "Produk unggulan",
      frameClass: "frame-pill-v",
      image: "assets/images/03-lampu-meja.webp",
      alt: "Lampu meja Loka dengan kap kubah linen oat dan kaki silinder kayu espresso menyala hangat",
      shortDesc: "Lampu meja berkap kubah linen tenun yang membiaskan cahaya lembut tanpa silau.",
      fullDesc:
        "Kombinasi proporsi kubah lebar berbahan linen oat dan tiang silinder kayu solid berwarna espresso. Cocok sebagai titik fokus hangat di nakas kamar tidur, sudut baca, atau rak ruang keluarga.",
      dimensions: "Tinggi 36 cm · Kap Ø 28 cm",
      material: "Kayu jati espresso & kap linen tenun",
      finish: "Minyak kayu matte & kabel tekstil",
      weight: "± 1,6 kg (termasuk bohlam hangat contoh)",
      care: "Bersihkan kap linen menggunakan sikat halus kering atau rol serat. Matikan saklar sebelum membersihkan.",
      stockNote: "Pre-order batch 7 hari kerja (contoh)",
      variants: [
        { name: "Linen Oat / Espresso", hex: "#C98C4B" },
        { name: "Linen Sage / Espresso", hex: "#5C7351" }
      ],
      en: {
        name: "Loka Arc Lamp",
        category: "Lighting",
        badge: "Featured piece",
        alt: "Loka sculptural table lamp with oat linen dome shade and espresso solid wood cylindrical base",
        shortDesc: "Dome-shaded table lamp in woven linen that diffuses warm, glare-free light.",
        fullDesc:
          "Balances a generous oat linen dome shade against a solid espresso timber cylinder. Ideal as a quiet focal point on bedsides, reading corners, or living room shelves.",
        dimensions: "Height 36 cm · Shade Ø 28 cm",
        material: "Espresso teak & woven linen shade",
        finish: "Matte wood oil & textile cord",
        weight: "± 1.6 kg (warm bulb included, sample)",
        care: "Dust the linen shade with a dry soft brush or lint roller. Unplug before cleaning.",
        stockNote: "7-working-day pre-order batch (sample)",
        variantNames: ["Oat Linen / Espresso", "Sage Linen / Espresso"]
      }
    },
    {
      id: "selimut-padma",
      code: "KA-04",
      name: "Selimut & Sarung Bantal Padma",
      category: "Tekstil",
      categorySlug: "tekstil",
      price: 390000,
      badge: "Tenun tangan",
      frameClass: "frame-dome-side",
      image: "assets/images/04-tekstil-tenun.webp",
      alt: "Tumpukan selimut linen tenun warna oat dan hijau lumut beserta sarung bantal garis espresso",
      shortDesc: "Serat katun-linen breathable dengan pola tenun timbul untuk sofa maupun ranjang.",
      fullDesc:
        "Ditenun dengan alat tenun bukan mesin (ATBM) sehingga memiliki variasi tekstur lembut pada setiap lembarnya. Warna diambil dari palet botani hangat yang mudah dipadukan dengan kayu maupun batu.",
      dimensions: "Selimut 140 × 190 cm · Sarung 45 × 45 cm",
      material: "70% katun organik · 30% linen",
      finish: "Cuci awal lembut (pre-washed)",
      weight: "± 820 gram",
      care: "Cuci mesin mode lembut air dingin dengan warna senada. Jemur di tempat teduh agar serat tetap awet.",
      stockNote: "Tersedia 12 lembar (contoh)",
      variants: [
        { name: "Moss Green", hex: "#3F5A36" },
        { name: "Warm Oat", hex: "#E5DEC9" },
        { name: "Garis Espresso", hex: "#3A2C23" }
      ],
      en: {
        name: "Padma Throw & Cushion Set",
        category: "Textiles",
        badge: "Handwoven",
        alt: "Stacked handwoven linen throw blankets in oat and moss green with espresso-striped cushion covers",
        shortDesc: "Breathable cotton-linen weave with gentle raised texture for sofas and beds.",
        fullDesc:
          "Woven on traditional wooden handlooms so every piece carries subtle tactile character. Botanical earth tones pair smoothly with stone, plaster, and timber.",
        dimensions: "Throw 140 × 190 cm · Cover 45 × 45 cm",
        material: "70% organic cotton · 30% linen",
        finish: "Soft pre-washed finish",
        weight: "± 820 g",
        care: "Machine wash cold on gentle cycle with similar colors. Dry in shade to preserve fibers.",
        stockNote: "12 pieces available (sample)",
        variantNames: ["Moss Green", "Warm Oat", "Espresso Stripe"]
      }
    },
    {
      id: "nampan-sela",
      code: "KA-05",
      name: "Nampan & Wadah Sela",
      category: "Dekorasi",
      categorySlug: "dekorasi",
      price: 345000,
      badge: "Siap kirim",
      frameClass: "frame-cut",
      image: "assets/images/05-nampan-dekorasi.webp",
      alt: "Nampan kayu jati melengkung warna espresso berisi tempat dupa keramik oat dan lilin hijau lumut",
      shortDesc: "Nampan kayu melengkung lengkap dengan tempat dupa oat dan wadah lilin hijau lumut.",
      fullDesc:
        "Dirancang untuk merapikan meja tamu atau sudut kerja sekaligus membangun suasana rileks. Lekukan sisi nampan berfungsi ganda sebagai pegangan ergonomis saat dipindahkan.",
      dimensions: "Nampan 34 × 20 cm · Lilin Ø 8 cm",
      material: "Kayu jati solid & stoneware matte",
      finish: "Beeswax food-safe satin",
      weight: "± 1,05 kg per paket",
      care: "Lap kayu dengan kain kering setelah digunakan. Jangan direndam air terlalu lama.",
      stockNote: "Tersedia 6 paket (contoh)",
      variants: [
        { name: "Set Lengkap 3 Item", hex: "#231A15" },
        { name: "Nampan Saja", hex: "#6A4C36" }
      ],
      en: {
        name: "Sela Tray & Vessels",
        category: "Decor",
        badge: "Ready to ship",
        alt: "Curved espresso solid teak tray holding an oat ceramic incense holder and moss green candle vessel",
        shortDesc: "Curved solid teak tray paired with an oat incense dish and moss candle vessel.",
        fullDesc:
          "Keeps coffee tables or desks calm and tidy while setting a relaxing mood. Its raised curved rims double as comfortable carry handles.",
        dimensions: "Tray 34 × 20 cm · Candle Ø 8 cm",
        material: "Solid teak wood & matte stoneware",
        finish: "Food-safe satin beeswax",
        weight: "± 1.05 kg per set",
        care: "Wipe timber dry after use. Avoid soaking in standing water.",
        stockNote: "6 sets available (sample)",
        variantNames: ["Full 3-Piece Set", "Tray Only"]
      }
    },
    {
      id: "edisi-kurasi-studio",
      code: "KA-06",
      name: "Paket Kurasi Sudut Studio",
      category: "Dekorasi",
      categorySlug: "dekorasi",
      price: 890000,
      badge: "Edisi terbatas",
      frameClass: "frame-clover",
      image: "assets/images/06-ruang-kurasi.webp",
      alt: "Rak modular hijau lumut dan kayu oat di ruang studio Karsa Atelier dengan koleksi keramik dan kain tenun",
      shortDesc: "Kombinasi pilihan vas keramik, kain tenun kecil, dan alat dekorasi meja siap tata.",
      fullDesc:
        "Solusi ringkas bagi Anda yang ingin menata sudut rumah, kafe kecil, atau ruang kerja dalam satu kesatuan warna. Setiap paket disusun langsung oleh kurator studio kami.",
      dimensions: "Isi 4 objek terkurasi (menyesuaikan)",
      material: "Keramik, kayu solid & tekstil tenun",
      finish: "Palet serasi Moss, Oat & Espresso",
      weight: "± 2,6 kg dengan kemasan kayu aman",
      care: "Panduan perawatan terpisah disertakan di dalam kartu cetak tiap objek.",
      stockNote: "Tersedia 3 paket kurasi (contoh)",
      variants: [
        { name: "Tema Tenang (Oat)", hex: "#E5DEC9" },
        { name: "Tema Rimbun (Moss)", hex: "#3F5A36" }
      ],
      en: {
        name: "Studio Corner Curation Set",
        category: "Decor",
        badge: "Limited run",
        alt: "Modular moss green and oat wood shelving inside Karsa Atelier filled with ceramics and woven cloth",
        shortDesc: "Curated trio-plus pairing of a ceramic vase, small woven cloth, and desk accents.",
        fullDesc:
          "An effortless way to style a home corner, boutique cafe table, or studio desk in one unified palette. Assembled directly by our studio curators.",
        dimensions: "4 curated objects (varies slightly)",
        material: "Ceramics, solid wood & woven textile",
        finish: "Coordinated Moss, Oat & Espresso palette",
        weight: "± 2.6 kg with protective crate",
        care: "Printed care instructions are included individually for every piece.",
        stockNote: "3 curated sets left (sample)",
        variantNames: ["Calm Theme (Oat)", "Lush Theme (Moss)"]
      }
    }
  ];

  // Snapshot teks asli Bahasa Indonesia dari DOM agar 100% akurat saat kembali ke ID
  var staticSnapshots = [];
  var staticRules = [
    { sel: ".skip-link", en: "Skip to main content" },
    { sel: ".nav-desktop a:nth-child(1)", en: "Home" },
    { sel: ".nav-desktop a:nth-child(2)", en: "About" },
    { sel: ".nav-desktop a:nth-child(3)", en: "Catalog" },
    { sel: ".nav-desktop a:nth-child(4)", en: "Gallery" },
    { sel: ".nav-desktop a:nth-child(5)", en: "Contact" },
    { sel: ".nav-mobile-list a:nth-child(1)", en: "Home" },
    { sel: ".nav-mobile-list a:nth-child(2)", en: "About" },
    { sel: ".nav-mobile-list a:nth-child(3)", en: "Catalog" },
    { sel: ".nav-mobile-list a:nth-child(4)", en: "Gallery" },
    { sel: ".nav-mobile-list a:nth-child(5)", en: "Contact" },
    { sel: ".nav-mobile-list .btn", en: "Chat on WhatsApp" },
    { sel: "#beranda-brand .capsule-note", en: "Studio Collection 2027 · Sample Data" },
    { sel: "#beranda-brand .hero-title", enHtml: 'Honest-form <span class="accent-moss">home objects</span> for everyday living.' },
    { sel: "#beranda-brand .hero-lead", en: "Karsa Atelier curates stoneware ceramics, linen lighting, and handwoven textiles in small batches. Warm, functional modular shapes designed to pair effortlessly across your living spaces." },
    { sel: "#beranda-brand .hero-cta-row a:nth-child(1)", en: "Browse Catalog" },
    { sel: "#beranda-brand .hero-cta-row a:nth-child(2)", en: "Check Stock on WhatsApp" },
    { sel: "#beranda-brand .quick-fact:nth-child(1) span", en: "Core categories" },
    { sel: "#beranda-brand .quick-fact:nth-child(2) span", en: "Curated pieces (sample)" },
    { sel: "#beranda-brand .quick-fact:nth-child(3) span", en: "Local handmade craft" },
    { sel: ".hero-caption-strip .strip-item", en: "Sample offer: Quiet Corner Bundle save Rp110.000 (terms apply)" },
    { sel: ".hero-caption-strip .strip-link", en: "View sample offer →" },
    { sel: "#tentang-brand .kicker-line", en: "About the Brand" },
    { sel: "#tentang-brand .section-title", en: "From a small workshop to a warm living space." },
    { sel: "#tentang-brand .section-lead", en: "Rooted in an appreciation for raw clay, woven linen, and tropical hardwood, Karsa Atelier curates quiet everyday objects. Each piece is produced in measured batches so proportion, glaze tone, and joinery stay crisp." },
    { sel: "#tentang-brand .process-item:nth-child(1) h3", en: "Natural Material Selection" },
    { sel: "#tentang-brand .process-item:nth-child(1) p", en: "Lead-free stoneware clay, handloom cotton-linen, and kiln-dried teak." },
    { sel: "#tentang-brand .process-item:nth-child(2) h3", en: "Small-Batch Production" },
    { sel: "#tentang-brand .process-item:nth-child(2) p", en: "Crafted with partner artisans in limited runs for steady quality control." },
    { sel: "#tentang-brand .process-item:nth-child(3) h3", en: "Protective Packaging" },
    { sel: "#tentang-brand .process-item:nth-child(3) p", en: "Wrapped in honeycomb paper and sturdy boxes before leaving our studio." },
    { sel: ".adv-card:nth-child(1) h3", en: "Cohesive Curation" },
    { sel: ".adv-card:nth-child(1) p", en: "Every object shares a moss green, oat, and espresso palette for easy styling." },
    { sel: ".adv-card:nth-child(2) h3", en: "Living-Safe Materials" },
    { sel: ".adv-card:nth-child(2) p", en: "Low-odor matte finishes suitable for dining tables, bedrooms, and reading nooks." },
    { sel: ".adv-card:nth-child(3) h3", en: "Fast WhatsApp Help" },
    { sel: ".adv-card:nth-child(3) p", en: "Check stock, sizing, or color pairings directly via WhatsApp without friction." },
    { sel: ".adv-card:nth-child(4) h3", en: "Gift-Ready Packing" },
    { sel: ".adv-card:nth-child(4) p", en: "Includes a printed care card and optional cotton ribbon wrapping (sample)." },
    { sel: "#kategori-produk .kicker-line", en: "Product Categories" },
    { sel: "#kategori-produk .section-title", en: "Explore by object family." },
    { sel: "#kategori-produk .section-lead", en: "Select any category below to filter the catalog grid instantly." },
    { sel: '[data-cat-jump="keramik"] h3', en: "Ceramics" },
    { sel: '[data-cat-jump="keramik"] .cat-icon-row span', en: "2 items" },
    { sel: '[data-cat-jump="keramik"] p', en: "Wheel-thrown vases & daily tea ware" },
    { sel: '[data-cat-jump="pencahayaan"] h3', en: "Lighting" },
    { sel: '[data-cat-jump="pencahayaan"] .cat-icon-row span', en: "1 item" },
    { sel: '[data-cat-jump="pencahayaan"] p', en: "Warm linen dome table lamp" },
    { sel: '[data-cat-jump="tekstil"] h3', en: "Textiles" },
    { sel: '[data-cat-jump="tekstil"] .cat-icon-row span', en: "1 item" },
    { sel: '[data-cat-jump="tekstil"] p', en: "Handwoven throws & cushion covers" },
    { sel: '[data-cat-jump="dekorasi"] h3', en: "Decor" },
    { sel: '[data-cat-jump="dekorasi"] .cat-icon-row span', en: "2 items" },
    { sel: '[data-cat-jump="dekorasi"] p', en: "Teak trays, candles & studio bundles" },
    { sel: "#katalog-produk .kicker-line", en: "Product Catalog" },
    { sel: "#katalog-produk .section-title", en: "Curated pieces currently in stock." },
    { sel: "#katalog-produk .capsule-note", en: "Prices & stock are sample data" },
    { sel: '[data-filter="semua"]', en: "All" },
    { sel: '[data-filter="keramik"]', en: "Ceramics" },
    { sel: '[data-filter="pencahayaan"]', en: "Lighting" },
    { sel: '[data-filter="tekstil"]', en: "Textiles" },
    { sel: '[data-filter="dekorasi"]', en: "Decor" },
    { sel: "#detail-produk .kicker-line", en: "Product Details" },
    { sel: "#detail-produk .section-title", en: "Specifications, variants & care." },
    { sel: "#detail-produk .section-head .section-lead", en: "Click “View details” on any catalog card to inspect it inside this panel." },
    { sel: "#detail-produk .detail-info .meta-inline span:last-child", en: "Sample product specification" },
    { sel: "#detail-produk .variant-label", en: "Choose color / set variant:" },
    { sel: "#detail-produk .spec-row:nth-child(1) dt", en: "Dimensions" },
    { sel: "#detail-produk .spec-row:nth-child(2) dt", en: "Material" },
    { sel: "#detail-produk .spec-row:nth-child(3) dt", en: "Finish" },
    { sel: "#detail-produk .spec-row:nth-child(4) dt", en: "Weight" },
    { sel: "#detail-produk .care-box strong", en: "Care guide" },
    { sel: "#detail-wa-link", en: "Ask About This Item on WhatsApp" },
    { sel: "#detail-produk .detail-actions a:nth-child(2)", en: "Back to Catalog" },
    { sel: "#koleksi-varian .kicker-line", en: "Collections & Variants" },
    { sel: "#koleksi-varian .section-title", en: "Three interlocking color palettes." },
    { sel: ".collection-card:nth-child(1) h3", en: "Rimba Edition" },
    { sel: ".collection-card:nth-child(1) p", en: "Matte moss green glaze and deep botanical cotton weaves that bring calm balance to sunlit corners." },
    { sel: ".collection-card:nth-child(1) .collection-meta", en: "Available on Vases, Tea Sets & Throws" },
    { sel: ".collection-card:nth-child(2) h3", en: "Gandum Edition" },
    { sel: ".collection-card:nth-child(2) p", en: "Warm speckled oat tones with natural mineral flecks that bounce morning daylight gently." },
    { sel: ".collection-card:nth-child(2) .collection-meta", en: "Available on Lamp Shades, Vases & Incense Trays" },
    { sel: ".collection-card:nth-child(3) h3", en: "Panggang Edition" },
    { sel: ".collection-card:nth-child(3) p", en: "Solid espresso teak accents and dark woven stripes acting as quiet visual anchors in neutral rooms." },
    { sel: ".collection-card:nth-child(3) .collection-meta", en: "Available on Lamp Bases, Trays & Cushions" },
    { sel: "#produk-unggulan .capsule-note", en: "Studio Spotlight" },
    { sel: "#produk-unggulan .section-title", en: "Loka Arc Lamp: warm light with zero glare." },
    { sel: "#produk-unggulan .section-lead", en: "Our top recommendation for bedside tables and compact reading corners. The wide dome shade diffuses light evenly so plastered or textured walls glow softly at night." },
    { sel: "#produk-unggulan .benefit-item:nth-child(1) strong", en: "Natural woven linen shade" },
    { sel: "#produk-unggulan .benefit-item:nth-child(1) span", en: "Delivers a gentle 2700K glow that is easy on the eyes." },
    { sel: "#produk-unggulan .benefit-item:nth-child(2) strong", en: "Weighted solid teak base" },
    { sel: "#produk-unggulan .benefit-item:nth-child(2) span", en: "Sits steadily on timber tables, travertine, or slim shelves." },
    { sel: "#produk-unggulan .benefit-item:nth-child(3) strong", en: "Color-matched textile cord" },
    { sel: "#produk-unggulan .benefit-item:nth-child(3) span", en: "1.8 m cable with a clean touch switch (sample)." },
    { sel: "#produk-unggulan .benefit-item:nth-child(4) strong", en: "Standard E27 socket" },
    { sel: "#produk-unggulan .benefit-item:nth-child(4) span", en: "Easy to swap with common energy-saving bulbs." },
    { sel: "#produk-unggulan [data-open-detail]", en: "View Loka Lamp Specs" },
    { sel: "#produk-unggulan .btn-outline-light", en: "Inquire on WhatsApp" },
    { sel: "#promo-penawaran .kicker-line", en: "Offers & Bundles (Sample)" },
    { sel: "#promo-penawaran h2", en: "Quiet Corner Bundle: Rimba Tea Set + Sela Tray." },
    { sel: "#promo-penawaran .section-lead", enHtml: 'Save a sample bundle discount of <strong class="tabular">Rp110.000</strong> off the combined individual price to style your coffee table in one cohesive palette.' },
    { sel: "#promo-penawaran .promo-terms span:nth-child(1)", enHtml: 'Sample price: <strong class="tabular">Rp700.000</strong>' },
    { sel: "#promo-penawaran .promo-terms span:nth-child(3)", en: "Sample period: 1–31 Jan 2027" },
    { sel: "#promo-penawaran .promo-terms span:nth-child(5)", en: "Sample stock: 5 sets" },
    { sel: "#promo-penawaran .btn", en: "Ask About This Offer" },
    { sel: "#galeri .kicker-line", en: "Gallery" },
    { sel: "#galeri .section-title", en: "Objects & workshop documentation." },
    { sel: "#galeri .section-lead", en: "The entire site uses 6 unique lightweight WebP photographs for fast page loads." },
    { sel: ".gallery-item:nth-child(1) figcaption strong", en: "Cakrawala Vase Corner" },
    { sel: ".gallery-item:nth-child(1) figcaption span", en: "Ceramics · 01" },
    { sel: ".gallery-item:nth-child(2) figcaption strong", en: "Rimba Brewing Ritual" },
    { sel: ".gallery-item:nth-child(2) figcaption span", en: "Ceramics · 02" },
    { sel: ".gallery-item:nth-child(3) figcaption strong", en: "Loka Ambient Glow" },
    { sel: ".gallery-item:nth-child(3) figcaption span", en: "Lighting · 03" },
    { sel: ".gallery-item:nth-child(4) figcaption strong", en: "Padma Handwoven Fiber" },
    { sel: ".gallery-item:nth-child(4) figcaption span", en: "Textiles · 04" },
    { sel: ".gallery-item:nth-child(5) figcaption strong", en: "Sela Table Set" },
    { sel: ".gallery-item:nth-child(5) figcaption span", en: "Decor · 05" },
    { sel: ".gallery-item:nth-child(6) figcaption strong", en: "Workshop & Curation" },
    { sel: ".gallery-item:nth-child(6) figcaption span", en: "Studio · 06" },
    { sel: "#kontak .kicker-line", en: "Contact & Studio" },
    { sel: "#kontak .section-title", en: "Let’s talk about the pieces you love." },
    { sel: "#kontak .contact-info .section-lead", en: "The WhatsApp number, address, and opening hours below are sample placeholders ready to be replaced with your business details." },
    { sel: "#kontak .contact-row:nth-child(1) strong", en: "Studio Address (sample)" },
    { sel: "#kontak .contact-row:nth-child(1) span:last-child", en: "Jl. Kemang Timur Raya No. 28B, South Jakarta 12730" },
    { sel: "#kontak .contact-row:nth-child(2) strong", en: "Opening Hours (sample)" },
    { sel: "#kontak .contact-row:nth-child(2) span:last-child", en: "Tuesday–Sunday · 10:00–19:00 WIB" },
    { sel: "#kontak .contact-row:nth-child(3) strong", en: "Social Media (sample)" },
    { sel: "#kontak .contact-social-row a:nth-child(1)", en: "Chat on WhatsApp (sample)" },
    { sel: "#kontak .contact-social-row a:nth-child(2)", en: "Open Instagram" },
    { sel: ".inquiry-card h3", en: "Send a quick inquiry" },
    { sel: ".inquiry-card > p", en: "Fill in this short form. Your message is validated locally and prepared as a WhatsApp link." },
    { sel: 'label[for="field-nama"]', en: "Full name" },
    { sel: 'label[for="field-topik"]', en: "Inquiry topic" },
    { sel: 'label[for="field-pesan"]', en: "Message or product name" },
    { sel: '#inquiry-form button[type="submit"]', en: "Prepare WhatsApp Message" },
    { sel: "#form-success span", en: "Your message is ready! Click below to open WhatsApp." },
    { sel: "#form-wa-link", en: "Open WhatsApp Now" },
    { sel: ".site-footer p", en: "© 2027 Karsa Atelier. Prices, stock, address, and contact details are demo samples." },
    { sel: ".footer-links a:nth-child(1)", en: "Home" },
    { sel: ".footer-links a:nth-child(2)", en: "About" },
    { sel: ".footer-links a:nth-child(3)", en: "Catalog" },
    { sel: ".footer-links a:nth-child(4)", en: "Gallery" },
    { sel: ".footer-links a:nth-child(5)", en: "Contact" }
  ];

  var TOPICS = {
    id: [
      "Cek stok & harga produk",
      "Tanya varian warna / ukuran",
      "Info bundling / promo contoh",
      "Pesanan bingkisan / hadiah"
    ],
    en: [
      "Stock & pricing inquiry",
      "Color / size variant question",
      "Bundle / sample promo info",
      "Gift / custom hamper order"
    ]
  };

  staticRules.forEach(function (rule) {
    var el = document.querySelector(rule.sel);
    if (el) {
      staticSnapshots.push({
        el: el,
        idHtml: el.innerHTML,
        enHtml: rule.enHtml || null,
        enText: rule.en || null
      });
    }
  });

  var state = {
    lang: "id",
    activeCategory: "semua",
    selectedProductId: "vas-cakrawala",
    selectedVariantIndex: 0
  };

  try {
    if (window.localStorage.getItem(CONFIG.langKey) === "en") {
      state.lang = "en";
    }
  } catch (e) {
    // ignore storage errors
  }

  function formatRupiah(value) {
    return "Rp" + Number(value).toLocaleString("id-ID");
  }

  function buildWhatsAppUrl(message) {
    return "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(message);
  }

  function getLocalizedProduct(item) {
    if (state.lang === "en" && item.en) {
      return {
        id: item.id,
        code: item.code,
        price: item.price,
        categorySlug: item.categorySlug,
        frameClass: item.frameClass,
        image: item.image,
        name: item.en.name,
        category: item.en.category,
        badge: item.en.badge,
        alt: item.en.alt,
        shortDesc: item.en.shortDesc,
        fullDesc: item.en.fullDesc,
        dimensions: item.en.dimensions,
        material: item.en.material,
        finish: item.en.finish,
        weight: item.en.weight,
        care: item.en.care,
        stockNote: item.en.stockNote,
        variants: item.variants.map(function (v, idx) {
          return { name: item.en.variantNames[idx] || v.name, hex: v.hex };
        })
      };
    }
    return item;
  }

  var productGridEl = document.getElementById("product-grid");
  var catalogCountEl = document.getElementById("catalog-count");
  var filterButtons = document.querySelectorAll("[data-filter]");
  var catTiles = document.querySelectorAll("[data-cat-jump]");
  var langButtons = document.querySelectorAll("[data-lang]");

  var detailPhotoEl = document.getElementById("detail-photo");
  var detailFrameEl = document.getElementById("detail-frame");
  var detailCodeEl = document.getElementById("detail-code");
  var detailCategoryEl = document.getElementById("detail-category");
  var detailTitleEl = document.getElementById("detail-title");
  var detailPriceEl = document.getElementById("detail-price");
  var detailDescEl = document.getElementById("detail-desc");
  var detailStockEl = document.getElementById("detail-stock");
  var detailDimensionsEl = document.getElementById("detail-dimensions");
  var detailMaterialEl = document.getElementById("detail-material");
  var detailFinishEl = document.getElementById("detail-finish");
  var detailWeightEl = document.getElementById("detail-weight");
  var detailCareEl = document.getElementById("detail-care");
  var detailVariantsEl = document.getElementById("detail-variants");
  var detailWaLinkEl = document.getElementById("detail-wa-link");

  var namaInput = document.getElementById("field-nama");
  var topikInput = document.getElementById("field-topik");
  var pesanInput = document.getElementById("field-pesan");
  var errNama = document.getElementById("err-nama");
  var errPesan = document.getElementById("err-pesan");
  var successBox = document.getElementById("form-success");
  var successWa = document.getElementById("form-wa-link");

  function renderProducts() {
    if (!productGridEl) return;
    var isEn = state.lang === "en";
    var filtered = state.activeCategory === "semua"
      ? PRODUCTS
      : PRODUCTS.filter(function (p) { return p.categorySlug === state.activeCategory; });

    if (catalogCountEl) {
      catalogCountEl.textContent = isEn
        ? "Showing " + filtered.length + " of " + PRODUCTS.length + " items (sample data)"
        : "Menampilkan " + filtered.length + " dari " + PRODUCTS.length + " produk (data contoh)";
    }

    productGridEl.innerHTML = filtered
      .map(function (raw) {
        var item = getLocalizedProduct(raw);
        var isSelected = item.id === state.selectedProductId;
        var btnText = isSelected
          ? (isEn ? "Selected" : "Sedang dilihat")
          : (isEn ? "View details" : "Lihat detail");
        var priceLabel = isEn ? "Sample price" : "Harga contoh";

        return (
          '<article class="product-card' + (isSelected ? " selected" : "") + '">' +
            '<div class="photo-frame product-media ' + item.frameClass + '">' +
              '<img src="' + item.image + '" alt="' + item.alt + '" loading="lazy" decoding="async" />' +
            '</div>' +
            '<div class="product-body">' +
              '<div class="meta-inline">' +
                '<span>' + item.category + '</span>' +
                '<span class="sep" aria-hidden="true">·</span>' +
                '<span class="tabular">' + item.code + '</span>' +
                '<span class="sep" aria-hidden="true">·</span>' +
                '<span>' + item.badge + '</span>' +
              '</div>' +
              '<h3 class="product-title">' + item.name + '</h3>' +
              '<p class="product-desc">' + item.shortDesc + '</p>' +
              '<div class="product-foot">' +
                '<div class="product-price">' +
                  '<strong class="tabular">' + formatRupiah(item.price) + '</strong>' +
                  '<small>' + priceLabel + '</small>' +
                '</div>' +
                '<button type="button" class="btn btn-outline-dark btn-sm" data-select-product="' + item.id + '">' +
                  btnText +
                '</button>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      })
      .join("");

    productGridEl.querySelectorAll("[data-select-product]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectProduct(btn.getAttribute("data-select-product"), true);
      });
    });
  }

  function renderDetail() {
    var isEn = state.lang === "en";
    var raw = PRODUCTS.find(function (p) { return p.id === state.selectedProductId; }) || PRODUCTS[0];
    var product = getLocalizedProduct(raw);
    var variant = product.variants[state.selectedVariantIndex] || product.variants[0];

    if (detailPhotoEl) {
      detailPhotoEl.src = product.image;
      detailPhotoEl.alt = product.alt;
    }
    if (detailFrameEl) {
      detailFrameEl.className = "photo-frame detail-photo " + product.frameClass;
    }
    if (detailCodeEl) detailCodeEl.textContent = (isEn ? "Code " : "Kode ") + product.code;
    if (detailCategoryEl) detailCategoryEl.textContent = product.category;
    if (detailTitleEl) detailTitleEl.textContent = product.name;
    if (detailPriceEl) {
      detailPriceEl.innerHTML =
        formatRupiah(product.price) + '<span>' + (isEn ? "Sample price" : "Harga contoh") + '</span>';
    }
    if (detailDescEl) detailDescEl.textContent = product.fullDesc;
    if (detailStockEl) detailStockEl.textContent = product.stockNote;
    if (detailDimensionsEl) detailDimensionsEl.textContent = product.dimensions;
    if (detailMaterialEl) detailMaterialEl.textContent = product.material;
    if (detailFinishEl) detailFinishEl.textContent = product.finish;
    if (detailWeightEl) detailWeightEl.textContent = product.weight;
    if (detailCareEl) detailCareEl.textContent = product.care;

    if (detailVariantsEl) {
      detailVariantsEl.innerHTML = product.variants
        .map(function (v, idx) {
          var active = idx === state.selectedVariantIndex;
          return (
            '<button type="button" class="variant-btn' + (active ? " active" : "") + '" data-variant-index="' + idx + '" aria-pressed="' + (active ? "true" : "false") + '">' +
              '<span class="swatch-dot" style="background:' + v.hex + '" aria-hidden="true"></span>' +
              '<span>' + v.name + '</span>' +
            '</button>'
          );
        })
        .join("");

      detailVariantsEl.querySelectorAll("[data-variant-index]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.selectedVariantIndex = Number(btn.getAttribute("data-variant-index"));
          renderDetail();
        });
      });
    }

    if (detailWaLinkEl) {
      var msg = isEn
        ? "Hello " + CONFIG.brandName + ", I would like to ask about stock and details:\n" +
          "- Product: " + product.name + " (" + product.code + ")\n" +
          "- Variant: " + variant.name + "\n" +
          "- Sample catalog price: " + formatRupiah(product.price)
        : "Halo " + CONFIG.brandName + ", saya ingin menanyakan stok dan detail produk:\n" +
          "- Produk: " + product.name + " (" + product.code + ")\n" +
          "- Varian: " + variant.name + "\n" +
          "- Harga contoh di katalog: " + formatRupiah(product.price);
      detailWaLinkEl.href = buildWhatsAppUrl(msg);
    }
  }

  function applyLanguage(lang) {
    state.lang = lang === "en" ? "en" : "id";
    var isEn = state.lang === "en";
    document.documentElement.lang = state.lang;
    document.title = isEn
      ? "Karsa Atelier — Home Objects, Ceramics & Textiles Catalog"
      : "Karsa Atelier — Katalog Objek Rumah, Keramik & Tekstil";

    try {
      window.localStorage.setItem(CONFIG.langKey, state.lang);
    } catch (e) {
      // ignore storage errors
    }

    langButtons.forEach(function (btn) {
      var active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    staticSnapshots.forEach(function (snap) {
      if (isEn) {
        if (snap.enHtml) {
          snap.el.innerHTML = snap.enHtml;
        } else if (snap.enText) {
          snap.el.textContent = snap.enText;
        }
      } else {
        snap.el.innerHTML = snap.idHtml;
      }
    });

    // Update form placeholders & select options
    if (namaInput) {
      namaInput.placeholder = isEn ? "Example: Raka Pratama" : "Contoh: Raka Pratama";
    }
    if (pesanInput) {
      pesanInput.placeholder = isEn
        ? "Example: Is the Cakrawala Vase in Moss Matte ready to ship this week?"
        : "Contoh: Apakah Vas Cakrawala warna Moss Matte siap dikirim minggu ini?";
    }
    if (topikInput) {
      var prevIdx = topikInput.selectedIndex >= 0 ? topikInput.selectedIndex : 0;
      var opts = TOPICS[state.lang];
      topikInput.innerHTML = opts
        .map(function (label) {
          return '<option value="' + label + '">' + label + '</option>';
        })
        .join("");
      topikInput.selectedIndex = prevIdx;
    }

    if (errNama) errNama.textContent = "";
    if (errPesan) errPesan.textContent = "";
    if (successBox) successBox.classList.remove("visible");

    renderProducts();
    renderDetail();
  }

  function setCategory(slug) {
    state.activeCategory = slug;
    filterButtons.forEach(function (btn) {
      var match = btn.getAttribute("data-filter") === slug;
      btn.classList.toggle("active", match);
      btn.setAttribute("aria-pressed", match ? "true" : "false");
    });
    catTiles.forEach(function (tile) {
      tile.classList.toggle("active", tile.getAttribute("data-cat-jump") === slug);
    });
    renderProducts();
  }

  function selectProduct(id, shouldScroll) {
    state.selectedProductId = id;
    state.selectedVariantIndex = 0;
    renderProducts();
    renderDetail();
    if (shouldScroll) {
      var panel = document.getElementById("detail-produk");
      if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setCategory(btn.getAttribute("data-filter"));
    });
  });

  catTiles.forEach(function (tile) {
    tile.addEventListener("click", function () {
      var slug = tile.getAttribute("data-cat-jump");
      setCategory(slug);
      var catalogEl = document.getElementById("katalog-produk");
      if (catalogEl) catalogEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  document.querySelectorAll("[data-open-detail]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-open-detail");
      if (id) selectProduct(id, true);
    });
  });

  var menuToggle = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("nav-mobile");
  if (menuToggle && mobileNav) {
    var setMenu = function (open) {
      mobileNav.classList.toggle("open", open);
      document.documentElement.classList.toggle("menu-open", open);
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    };
    menuToggle.addEventListener("click", function () {
      setMenu(!mobileNav.classList.contains("open"));
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
    // Harus sama dengan breakpoint menu di style.css (max-width: 1023px)
    var desktopQuery = window.matchMedia("(min-width: 1024px)");
    var onBreakpoint = function (e) { if (e.matches) setMenu(false); };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", onBreakpoint);
    else desktopQuery.addListener(onBreakpoint);
  }

  var form = document.getElementById("inquiry-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var isEn = state.lang === "en";
      var nama = namaInput.value.trim();
      var topik = topikInput.value;
      var pesan = pesanInput.value.trim();
      var valid = true;

      if (errNama) errNama.textContent = "";
      if (errPesan) errPesan.textContent = "";

      if (nama.length < 2) {
        if (errNama) {
          errNama.textContent = isEn
            ? "Please enter your full name (at least 2 characters)."
            : "Mohon isi nama lengkap minimal 2 karakter.";
        }
        valid = false;
      }
      if (pesan.length < 8) {
        if (errPesan) {
          errPesan.textContent = isEn
            ? "Please write a message of at least 8 characters."
            : "Mohon tuliskan pertanyaan minimal 8 karakter.";
        }
        valid = false;
      }

      if (!valid) {
        if (successBox) successBox.classList.remove("visible");
        return;
      }

      var message = isEn
        ? "Hello " + CONFIG.brandName + ", my name is " + nama + ".\nTopic: " + topik + "\nMessage: " + pesan
        : "Halo " + CONFIG.brandName + ", saya " + nama + ".\nKeperluan: " + topik + "\nPesan: " + pesan;

      if (successWa) successWa.href = buildWhatsAppUrl(message);
      if (successBox) successBox.classList.add("visible");
    });
  }

  var navLinks = document.querySelectorAll(".nav-desktop .nav-link");
  if ("IntersectionObserver" in window && navLinks.length > 0) {
    var sections = ["beranda-brand", "tentang-brand", "katalog-produk", "galeri", "kontak"]
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var targetHref = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("active", link.getAttribute("href") === targetHref);
            });
          }
        });
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    );
    sections.forEach(function (sec) { observer.observe(sec); });
  }

  // Inisialisasi awal (otomatis terapkan bahasa tersimpan)
  applyLanguage(state.lang);
})();
