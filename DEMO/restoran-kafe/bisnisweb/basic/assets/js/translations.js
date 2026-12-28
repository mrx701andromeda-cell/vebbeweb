/* ==========================================================================
   BARA & BIJI — Complete Bilingual Dictionary (ID default / EN)
   All interface copy, dish data, metadata, form messages, and alt text.
   ========================================================================== */

window.BARA_BIJI_CONFIG = {
  brand: 'Bara & Biji',
  whatsappNumber: '6281234567890',
  phoneDisplay: '(021) 555-0148',
  email: 'halo@baradanbiji.id',
  instagramUrl: 'https://instagram.com/baradanbiji.demo',
  instagramHandle: '@baradanbiji.demo',
  facebookUrl: 'https://facebook.com/baradanbiji.demo',
  tiktokUrl: 'https://tiktok.com/@baradanbiji.demo',
  mapsUrl: 'https://maps.google.com/?q=Kemang+Selatan+Jakarta+Selatan',
  storageKey: 'bara_biji_lang'
};

window.BARA_BIJI_DISHES = [
  {
    id: 'iga-bakar-bara-kopi',
    category: 'grill',
    image: '02-iga-bakar-bara-kopi.jpg',
    basePrice: 185000,
    popular: true,
    spiceDefault: 'medium',
    name: {
      id: 'Iga Bakar Bara Kopi',
      en: 'Coffee-Wood Smoked Short Rib'
    },
    short: {
      id: 'Iga sapi pilihan diasap perlahan 10 jam di atas bara kayu kopi dengan glasir kecap rempah.',
      en: 'Choice beef short rib slow-smoked for 10 hours over coffee-wood embers with spiced glaze.'
    },
    fullDesc: {
      id: 'Potongan iga sapi tanpa bahan pengawet yang dibumbui bawang putih panggang, ketumbar sangrai, dan gula aren. Dimasak perlahan di tungku batu menggunakan kayu kopi kering hingga serat daging lembut dan pinggirannya berkaramel.',
      en: 'Slow-cured beef short rib seasoned with roasted garlic, toasted coriander, and palm sugar. Cooked over dry coffee-wood embers in our stone hearth until fork-tender with a deeply caramelized crust.'
    },
    composition: {
      id: 'Iga sapi bone-in 420 gr, bawang merah bakar utuh, daun kari renyah, saus jus bawang putih asap, serpihan garam laut.',
      en: '420 g bone-in beef short rib, whole charred shallots, crispy curry leaves, smoked garlic jus, flaky sea salt.'
    },
    portion: {
      id: '1–2 orang (420 gr)',
      en: '1–2 guests (420 g)'
    },
    allergen: {
      id: 'Kedelai (kecap), bawang putih',
      en: 'Soy (kecap), garlic'
    },
    cookTime: {
      id: '18–22 menit di atas panggangan akhir',
      en: '18–22 min final hearth sear'
    },
    origin: {
      id: 'Kayu kopi Temanggung & sapi pilihan lokal',
      en: 'Temanggung coffee wood & locally sourced beef'
    },
    recommended: ['udang-galah-bara', 'roti-pipih-terong-asap']
  },
  {
    id: 'udang-galah-bara',
    category: 'grill',
    image: '05-udang-galah-panggang.jpg',
    basePrice: 148000,
    popular: true,
    spiceDefault: 'hot',
    name: {
      id: 'Udang Galah Bara Rempah',
      en: 'Ember-Roasted Tiger Prawns'
    },
    short: {
      id: 'Udang galah utuh dioles mentega cabai rempah, disajikan dengan pakis bakar dan jeruk nipis panggang.',
      en: 'Whole tiger prawns basted in spiced chili herb butter with blistered ferns and charred lime.'
    },
    fullDesc: {
      id: 'Udang galah segar dibelah punggung lalu dipanggang cepat di atas bara panas agar tetap manis dan berair. Disiram mentega cabai tembaga hangat, remahan kelapa sangrai gurih, serta sambal rawit iris di mangkuk terpisah.',
      en: 'Fresh giant tiger prawns butterflied and seared over live embers to retain natural sweetness. Finished with warm copper-toned chili herb butter, toasted coconut crumble, and sliced bird’s eye chili relish on the side.'
    },
    composition: {
      id: '3 ekor udang galah jumbo, mentega cabai rempah, pakis hutan bakar, kelapa sangrai, jeruk nipis panggang.',
      en: '3 jumbo tiger prawns, spiced chili herb butter, blistered wild ferns, toasted coconut crumble, charred lime.'
    },
    portion: {
      id: '1 orang (3 ekor besar)',
      en: '1 guest (3 jumbo prawns)'
    },
    allergen: {
      id: 'Kruster/udang, susu (mentega)',
      en: 'Shellfish (prawns), dairy (butter)'
    },
    cookTime: {
      id: '12–15 menit',
      en: '12–15 min'
    },
    origin: {
      id: 'Hasil tangkap segar & pakis kebun mitra',
      en: 'Fresh coastal catch & partner farm ferns'
    },
    recommended: ['iga-bakar-bara-kopi', 'nasi-rempah-kemangi']
  },
  {
    id: 'sate-maranggi-tungku',
    category: 'grill',
    image: '04-dapur-perapian-terbuka.jpg',
    basePrice: 112000,
    popular: false,
    spiceDefault: 'medium',
    name: {
      id: 'Tusuk Daging Rosemary Tungku',
      en: 'Hearth Rosemary Beef Skewers'
    },
    short: {
      id: 'Potongan daging has berpadu rosemary segar dan lada hitam tumbuk, dibakar langsung di perapian.',
      en: 'Sirloin cubes skewered with fresh rosemary and cracked black pepper, seared over open stone fire.'
    },
    fullDesc: {
      id: 'Terinspirasi dari teknik bakar nusantara dengan sentuhan herbal segar. Daging dimarinasi 6 jam sebelum ditusuk bersama batang rosemary dan disajikan di atas piring batu hangat.',
      en: 'Inspired by Indonesian open-fire grilling with aromatic garden herbs. Marinated for 6 hours before skewering with rosemary sprigs and served hot on stoneware.'
    },
    composition: {
      id: '220 gr daging has dalam, rosemary segar, lada hitam Lampung, bawang merah acar, saus cabai hijau.',
      en: '220 g beef sirloin, fresh rosemary, Lampung black pepper, pickled shallots, charred green chili sauce.'
    },
    portion: {
      id: '1 orang (6 tusuk)',
      en: '1 guest (6 skewers)'
    },
    allergen: {
      id: 'Kedelai (marinasi ringan)',
      en: 'Soy (light marinade)'
    },
    cookTime: {
      id: '10–12 menit',
      en: '10–12 min'
    },
    origin: {
      id: 'Lada Lampung & rempah segar harian',
      en: 'Lampung pepper & daily fresh herbs'
    },
    recommended: ['roti-pipih-terong-asap', 'iga-bakar-bara-kopi']
  },
  {
    id: 'roti-pipih-terong-asap',
    category: 'starter',
    image: '06-meja-hidangan-bersama.jpg',
    basePrice: 68000,
    popular: true,
    spiceDefault: 'mild',
    name: {
      id: 'Roti Pipih & Sambal Terong Asap',
      en: 'Charred Flatbread & Smoked Eggplant'
    },
    short: {
      id: 'Roti pipih panggang kayu hangat untuk cocolan terong asap dan sambal tomat bara.',
      en: 'Blistered hearth flatbread served with smoky mashed eggplant and charred tomato relish.'
    },
    fullDesc: {
      id: 'Pembuka favorit untuk dinikmati bersama di tengah meja. Terong ungu utuh dibakar di atas bara hingga kulitnya gosong beraroma asap, lalu dilumatkan bersama kemiri sangrai dan minyak bawang.',
      en: 'Our signature table starter crafted for sharing. Whole purple eggplants are roasted directly in embers until fragrant, folded with toasted candlenut and shallot oil.'
    },
    composition: {
      id: '3 lembar roti pipih sourdough ringan, terong ungu bakar, kemiri sangrai, tomat bara, kerupuk emping tipis.',
      en: '3 light sourdough flatbreads, ember-roasted eggplant, toasted candlenut, charred tomato, crisp emping.'
    },
    portion: {
      id: '2–3 orang (pembuka bersama)',
      en: '2–3 guests (sharing starter)'
    },
    allergen: {
      id: 'Gluten (gandum), kacang-kacangan (kemiri)',
      en: 'Gluten (wheat), tree nuts (candlenut)'
    },
    cookTime: {
      id: '8–10 menit',
      en: '8–10 min'
    },
    origin: {
      id: 'Adonan fermentasi 24 jam dapur kami',
      en: '24-hour house-fermented dough'
    },
    recommended: ['iga-bakar-bara-kopi', 'udang-galah-bara']
  },
  {
    id: 'nasi-rempah-kemangi',
    category: 'side',
    image: '06-meja-hidangan-bersama.jpg',
    basePrice: 38000,
    popular: false,
    spiceDefault: 'none',
    name: {
      id: 'Nasi Rempah Daun Kemangi',
      en: 'Fragrant Basil Herb Rice'
    },
    short: {
      id: 'Nasi pulen berbumbu serai, bawang merah iris, dan daun kemangi segar pendamping hidangan bara.',
      en: 'Steamed aromatic rice tossed with lemongrass, crisp shallots, and fresh sweet basil.'
    },
    fullDesc: {
      id: 'Pendamping sederhana yang diracik seimbang agar aroma asap dari hidangan utama tetap menonjol. Dimasak dengan kaldu sayur ringan dan taburan bawang goreng rumah.',
      en: 'A balanced accompaniment designed to lift the smoky depth of hearth dishes without overpowering them. Gently seasoned with light vegetable broth and house-fried shallots.'
    },
    composition: {
      id: 'Beras pandan wangi, serai memar, daun kemangi segar, bawang goreng renyah, minyak kelapa murni.',
      en: 'Pandan wangi rice, bruised lemongrass, fresh basil, crispy shallots, cold-pressed coconut oil.'
    },
    portion: {
      id: '1 orang (mangkuk standar)',
      en: '1 guest (standard bowl)'
    },
    allergen: {
      id: 'Tanpa gluten, tanpa susu',
      en: 'Gluten-free, dairy-free'
    },
    cookTime: {
      id: 'Siap saji hangat (5 menit)',
      en: 'Served warm (5 min)'
    },
    origin: {
      id: 'Beras pilihan Jawa Barat',
      en: 'Selected West Java rice harvest'
    },
    recommended: ['udang-galah-bara', 'sate-maranggi-tungku']
  },
  {
    id: 'kue-kelapa-kopi',
    category: 'dessert',
    image: '08-detail-kopi-biji-pilihan.jpg',
    basePrice: 54000,
    popular: false,
    spiceDefault: 'none',
    name: {
      id: 'Tiramisu Gula Aren & Kopi Tubruk',
      en: 'Palm Sugar & Roast Coffee Tiramisu'
    },
    short: {
      id: 'Lapisan biskuit celup espresso biji sangrai sendiri dengan krim mascarpone gula aren.',
      en: 'House-roasted espresso-soaked sponge layered with palm sugar mascarpone cream.'
    },
    fullDesc: {
      id: 'Penutup manis yang tidak berlebihan, dirancang serasi dengan seduhan manual maupun espresso hitam. Menggunakan ekstraksi dingin biji kopi Nusantara sangrai sedang.',
      en: 'A restrained, aromatic dessert paired naturally with pour-over or black espresso. Made with cold-steeped medium-roast Indonesian single-origin beans.'
    },
    composition: {
      id: 'Krim mascarpone, gula aren organik, espresso Gayo, biskuit ladyfinger, bubuk kakao gelap.',
      en: 'Mascarpone cream, organic palm sugar, Gayo espresso, ladyfinger sponge, dark cocoa dust.'
    },
    portion: {
      id: '1 orang (potongan sajian)',
      en: '1 guest (plated slice)'
    },
    allergen: {
      id: 'Susu, telur, gluten (gandum)',
      en: 'Dairy, egg, gluten (wheat)'
    },
    cookTime: {
      id: 'Siap saji dingin (3–5 menit)',
      en: 'Served chilled (3–5 min)'
    },
    origin: {
      id: 'Biji kopi Aceh Gayo & gula aren Banten',
      en: 'Aceh Gayo beans & Banten palm sugar'
    },
    recommended: ['iga-bakar-bara-kopi', 'roti-pipih-terong-asap']
  }
];

window.BARA_BIJI_ADDONS = [
  { id: 'sambal-matah-bara', price: 15000, label: { id: 'Sambal Matah Bara Ekstra', en: 'Extra Charred Sambal Matah' } },
  { id: 'nasi-rempah', price: 28000, label: { id: 'Tambahan Nasi Rempah Kemangi', en: 'Side of Basil Herb Rice' } },
  { id: 'bawang-bakar', price: 18000, label: { id: 'Bawang Putih & Bawang Merah Panggang', en: 'Extra Ember-Roasted Shallots & Garlic' } },
  { id: 'espresso-shot', price: 22000, label: { id: 'Pendamping 1 Shot Espresso Dingin', en: 'Pairing Chilled Espresso Shot' } }
];

window.BARA_BIJI_DRINKS = [
  {
    id: 'v60-tembaga',
    category: 'manual',
    hasTemp: true,
    hotPrice: 46000,
    icePrice: 49000,
    size: { id: '240 ml', en: '240 ml' },
    name: { id: 'Seduh Manual Tembaga (Gayo)', en: 'Copper Pour-Over (Gayo)' },
    desc: { id: 'Seduhan V60 dengan catatan aroma jeruk kering, karamel gelap, dan akhir bersih.', en: 'V60 brew featuring dried citrus notes, dark caramel, and a crisp clean finish.' }
  },
  {
    id: 'kalita-flores',
    category: 'manual',
    hasTemp: true,
    hotPrice: 48000,
    icePrice: 52000,
    size: { id: '240 ml', en: '240 ml' },
    name: { id: 'Seduh Datar Flores Bajawa', en: 'Flat-Bed Brew (Flores Bajawa)' },
    desc: { id: 'Tekstur lembut dengan sentuhan cokelat hitam, kayu manis halus, dan manis alami.', en: 'Silky body with hints of dark cocoa, delicate spice, and natural sweetness.' }
  },
  {
    id: 'tonik-espresso-botani',
    category: 'signature',
    hasTemp: false,
    hotPrice: null,
    icePrice: 54000,
    size: { id: '320 ml', en: '320 ml' },
    name: { id: 'Tonik Espresso Jeruk & Rosemary', en: 'Botanical Citrus Espresso Tonic' },
    desc: { id: 'Double espresso dingin di atas air tonik jernih dengan jeruk kering dan tangkai rosemary segar.', en: 'Chilled double espresso layered over crisp tonic water with dehydrated orange and rosemary.' }
  },
  {
    id: 'kopi-bara-aren',
    category: 'signature',
    hasTemp: true,
    hotPrice: 42000,
    icePrice: 45000,
    size: { id: '260 ml', en: '260 ml' },
    name: { id: 'Kopi Susu Bara Aren', en: 'Smoked Palm Sugar Latte' },
    desc: { id: 'Espresso sangrai sedang, susu segar creamy, dan sirup gula aren bakar buatan dapur.', en: 'Medium-roast espresso, velvety fresh milk, and house-scorched palm sugar syrup.' }
  },
  {
    id: 'americano-limestone',
    category: 'espresso',
    hasTemp: true,
    hotPrice: 36000,
    icePrice: 39000,
    size: { id: '250 ml', en: '250 ml' },
    name: { id: 'Black Espresso Long Pour', en: 'Long Black Espresso' },
    desc: { id: 'Ekstraksi ganda house blend Nusantara dengan crema pekat dan keseimbangan pahit manis.', en: 'Double extraction of our Nusantara house blend with dense crema and balanced roast.' }
  },
  {
    id: 'cappuccino-kayu',
    category: 'espresso',
    hasTemp: true,
    hotPrice: 42000,
    icePrice: 45000,
    size: { id: '220 ml', en: '220 ml' },
    name: { id: 'Cappuccino Klasik', en: 'Classic Cappuccino' },
    desc: { id: 'Proporsi seimbang antara espresso tegas, susu hangat bertekstur halus, dan busa tipis.', en: 'Balanced proportion of bold espresso, micro-foamed milk, and a delicate velvety crown.' }
  },
  {
    id: 'teh-asap-sereh',
    category: 'noncoffee',
    hasTemp: true,
    hotPrice: 34000,
    icePrice: 37000,
    size: { id: '300 ml', en: '300 ml' },
    name: { id: 'Teh Oolong Sereh & Madu Hutan', en: 'Lemongrass Oolong & Forest Honey' },
    desc: { id: 'Seduhan daun oolong pegunungan dengan batang sereh memar dan madu bunga liar.', en: 'Highland oolong steeped with bruised lemongrass stalks and wildflower forest honey.' }
  },
  {
    id: 'cokelat-kulonprogo',
    category: 'noncoffee',
    hasTemp: true,
    hotPrice: 44000,
    icePrice: 47000,
    size: { id: '260 ml', en: '260 ml' },
    name: { id: 'Cokelat Gelap Rempah 70%', en: '70% Spiced Dark Cacao' },
    desc: { id: 'Kakao murni olahan petani lokal diseduh bersama sejumput pala dan kayu manis hangat.', en: 'Single-origin Indonesian cacao warmed with a subtle whisper of nutmeg and cinnamon.' }
  }
];

window.BARA_BIJI_I18N = {
  id: {
    meta: {
      home: {
        title: 'Bara & Biji — Restoran Dapur Bara & Kafe Seduh Manual',
        desc: 'Website demo resmi Bara & Biji: restoran dapur bara kayu kopi dan kafe seduh manual dengan ruang lengkung batu kapur dan hidangan Nusantara kontemporer.'
      },
      about: {
        title: 'Tentang Restoran — Bara & Biji',
        desc: 'Cerita brand Bara & Biji, filosofi memasak dengan bara kayu kopi, pemilihan biji kopi Nusantara, serta pengalaman bersantap di bawah lengkungan batu kapur.'
      },
      food: {
        title: 'Menu Makanan — Bara & Biji',
        desc: 'Jelajahi kategori makanan Bara & Biji: hidangan panggangan bara, pembuka berbagi, pendamping nasi rempah, hingga hidangan penutup dengan harga dan info alergen.'
      },
      detail: {
        title: 'Detail Menu — Bara & Biji',
        desc: 'Komposisi lengkap, porsi, tingkat kepedasan, pilihan tambahan, estimasi harga, dan rekomendasi pasangan menu dari dapur Bara & Biji.'
      },
      drinks: {
        title: 'Menu Minuman — Bara & Biji',
        desc: 'Pilihan kopi seduh manual, espresso klasik, tonik espresso botani, dan minuman non-kopi dalam opsi panas atau dingin lengkap dengan ukuran dan harga.'
      },
      promo: {
        title: 'Paket & Promo — Bara & Biji',
        desc: 'Paket makan bersama, bundling kopi & hidangan bara, promo musiman, syarat ketentuan berlaku, serta jadwal periode promo Bara & Biji.'
      }
    },
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      food: 'Menu Makanan',
      detail: 'Detail Menu',
      drinks: 'Minuman',
      promo: 'Paket & Promo',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      skipToMain: 'Langsung ke konten utama',
      demoLabel: 'Reservasi Demo',
      waFloat: 'WhatsApp',
      backToTop: 'Kembali ke atas'
    },
    common: {
      currency: 'Rp',
      reserveCta: 'Reservasi Meja',
      whatsappCta: 'Hubungi WhatsApp',
      viewMenuCta: 'Lihat Menu Makanan',
      viewDetailCta: 'Lihat Detail',
      viewDrinksCta: 'Jelajahi Minuman',
      viewPromoCta: 'Lihat Paket & Promo',
      exploreAboutCta: 'Cerita Bara & Biji',
      popularLabel: 'Populer',
      allergenLabel: 'Alergen',
      portionLabel: 'Porsi',
      demoNoticeShort: 'Data contoh demonstrasi VEBBEWEB',
      openHoursValue: 'Selasa – Minggu · 09.00 – 22.00 WIB',
      closedNote: 'Senin tutup untuk perawatan tungku & sangrai kopi.',
      addressValue: 'Jl. Kemang Selatan Raya No. 48, Jakarta Selatan 12560',
      addressDemoTag: '(Alamat contoh demo)',
      mapOpenLink: 'Buka di Google Maps',
      mapCaption: 'Lokasi contoh untuk demonstrasi website.',
      breadHome: 'Beranda',
      menuUnitNote: 'Harga contoh belum termasuk pajak & layanan sesuai kebijakan restoran.',
      loadingDetail: 'Menampilkan detail hidangan pilihan.',
      spice: {
        none: 'Tidak Pedas',
        mild: 'Ringan',
        medium: 'Sedang',
        hot: 'Pedas'
      },
      cat: {
        all: 'Semua Kategori',
        grill: 'Panggangan Bara',
        starter: 'Pembuka',
        side: 'Pendamping',
        dessert: 'Penutup',
        manual: 'Seduh Manual',
        signature: 'Racikan Khas',
        espresso: 'Espresso',
        noncoffee: 'Non-Kopi'
      }
    },
    footer: {
      tagline: 'Dapur bara kayu kopi dan kedai seduh manual di ruang arsitektur batu kapur. Setiap sajian diracik jujur dari bahan pilihan Nusantara.',
      colNav: 'Navigasi Utama',
      colVisit: 'Kunjungan & Kontak',
      colSocial: 'Media Sosial',
      lblAddress: 'Alamat',
      lblHours: 'Jam Buka',
      lblPhone: 'Telepon / WA',
      lblEmail: 'Surel',
      noteDemo: 'Demo portofolio VEBBEWEB D038 — seluruh alamat, nomor kontak, harga, dan testimoni merupakan contoh demonstrasi.',
      copyright: '© 2026 Bara & Biji. Hak cipta dilindungi.'
    },
    home: {
      kicker: 'Dapur Bara & Kedai Kopi — Jakarta Selatan',
      heroTitle: 'Api Kayu Kopi, Aroma Seduh Pagi.',
      heroLead: 'Bara & Biji mempertemukan masakan panggang tungku batu dengan seduhan single-origin Nusantara dalam ruang lengkung batu kapur yang tenang.',
      stat1Val: '10 Jam',
      stat1Lbl: 'Proses asap iga kayu kopi',
      stat2Val: '09.00',
      stat2Lbl: 'Buka mulai seduh pagi',
      stat3Val: '6 Halaman',
      stat3Lbl: 'Struktur menu & informasi',
      heroCapLeft: 'Ruang makan lengkung batu kapur & tungku terbuka',
      heroCapRight: 'Foto 01 / 08',
      stripItems: [
        '01 · Panggangan Bara',
        '02 · Seduh Manual Tembaga',
        '03 · Pembuka Berbagi',
        '04 · Tonik Espresso Botani',
        '05 · Paket Meja Bersama',
        '06 · Reservasi Demo'
      ],
      conceptKicker: 'Konsep Restoran',
      conceptTitle: 'Dua Ritual, Satu Tungku Terbuka',
      conceptLead: 'Pagi dibuka oleh uap air panas dari ketel tembaga; sore hingga malam menghangat oleh bara kayu kopi yang mematangkan daging dan hasil laut pilihan.',
      p1Title: 'Bara Kayu Kopi Kering',
      p1Desc: 'Menghasilkan aroma asap bersih dan panas merata untuk iga, udang galah, serta sayuran panggang.',
      p2Title: 'Biji Kopi Single-Origin',
      p2Desc: 'Disangrai dalam jumlah kecil tiap pekan untuk menjaga kejernihan rasa seduh manual dan espresso.',
      p3Title: 'Arsitektur Batu & Hutan Gelap',
      p3Desc: 'Kontras bidang tegas dan bingkai lengkung menciptakan pengalaman makan yang tenang namun berkarakter.',
      featuredKicker: 'Menu Unggulan',
      featuredTitle: 'Pilihan Utama dari Meja Kami',
      featuredLead: 'Tiga sajian yang paling sering dipesan oleh tamu untuk mengawali kunjungan pertama di Bara & Biji.',
      promoKicker: 'Promo Musiman',
      promoTitle: 'Paket Meja Berempat Akhir Pekan',
      promoDesc: 'Nikmati satu porsi Iga Bakar Bara Kopi, Udang Galah Rempah, Roti Pipih Terong Asap, dan empat gelas Tonik Espresso Dingin atau Seduh Manual.',
      promoPriceNow: 'Rp 540.000',
      promoPriceOld: 'Rp 625.000',
      promoMeta: 'Berlaku Selasa – Jumat, 14.00 – 20.00 WIB · Demo Promo',
      galleryKicker: 'Suasana & Hidangan',
      galleryTitle: 'Dokumentasi Ruang & Dapur',
      galleryLead: 'Tampilan galeri dasar delapan foto resmi Bara & Biji yang menangkap arsitektur, bara api, hidangan, dan seduhan kopi.',
      galCaps: [
        'Ruang Utama & Lengkungan Kapur',
        'Iga Bakar Bara Kopi',
        'Seduh Manual Ketel Tembaga',
        'Dapur Perapian Batu Terbuka',
        'Udang Galah Bara Rempah',
        'Meja Hidangan Bersama',
        'Tonik Espresso Botani Dingin',
        'Biji Kopi & Karafe Kaca'
      ],
      testiKicker: 'Kesan Pengunjung (Contoh Demo)',
      testiTitle: 'Catatan dari Meja Makan',
      testiDisclaimer: 'Kutipan berikut adalah contoh konten demonstrasi, bukan ulasan pelanggan terverifikasi.',
      quotes: [
        {
          text: '“Iga bakarnya lembut dengan aroma asap yang tidak menutupi rasa daging. Ruang lengkungnya juga terasa teduh untuk berbincang lama.”',
          name: 'Raka Mahendra',
          role: 'Contoh Tamu Makan Malam'
        },
        {
          text: '“Seduh manual Gayo disajikan di rangka tembaga yang rapi, panasnya terjaga sampai tegukan terakhir. Cocok menemani roti pipih hangat.”',
          name: 'Nadia Pramesti',
          role: 'Contoh Tamu Kafe Pagi'
        },
        {
          text: '“Paket makan berempat memudahkan kami mencoba hampir semua menu favorit sekaligus tanpa bingung memilih.”',
          name: 'Dimas & Rekan',
          role: 'Contoh Tamu Akhir Pekan'
        }
      ],
      locKicker: 'Lokasi & Reservasi',
      locTitle: 'Kunjungi Ruang Bara & Biji',
      locLead: 'Hubungi tim kami melalui WhatsApp atau gunakan formulir demo reservasi meja untuk simulasi pemesanan.'
    },
    about: {
      kicker: 'Tentang Kami',
      title: 'Cerita di Balik Bara & Biji',
      lead: 'Lahir dari kecintaan pada dua kerajinan sederhana: kesabaran menjaga api kayu dan ketelitian menakar suhu seduh kopi.',
      storyKicker: 'Asal Mula & Filosofi',
      storyTitle: 'Ruang Tenang di Tengah Kota yang Sibuk',
      storyP1: 'Bara & Biji dirancang sebagai tempat perjumpaan yang jujur. Kami tidak menyembunyikan dapur di balik dinding tebal; tungku batu terbuka ditempatkan tepat sebagai pusat perhatian agar setiap tamu dapat mendengar desis panggangan dan menghirup aroma kayu kopi.',
      storyP2: 'Pada bagian depan ruang, bar seduh manual menyajikan biji kopi pilihan dari berbagai daerah di Indonesia. Seluruh keputusan rasa berangkat dari kesederhanaan: bahan segar, bumbu utuh, dan waktu pemasakan yang tidak dipercepat.',
      pillarKicker: 'Nilai Kuliner',
      pillarTitle: 'Tiga Prinsip Bahan & Teknik',
      pillars: [
        { num: '01', title: 'Kayu Kopi Pilihan', desc: 'Kami memanfaatkan ranting kopi tua kering dari kebun mitra untuk bara yang padat, panas stabil, dan wangi khas.' },
        { num: '02', title: 'Rempah Utuh Nusantara', desc: 'Ketumbar, kemiri, lada Lampung, dan gula aren disangrai harian tanpa bumbu instan.' },
        { num: '03', title: 'Seduh Tanpa Tergesa', desc: 'Setiap pesanan pour-over ditimbang dan dituang secara bertahap agar karakter buah dan cokelat kopi tetap jernih.' }
      ],
      spaceKicker: 'Pengalaman Bersantap',
      spaceTitle: 'Material Batu Kapur, Hutan Gelap, dan Tembaga',
      spaceP1: 'Interior kami memadukan dinding plester kapur yang sejuk, kisi-kisi kayu berwarna hijau hutan pekat, dan aksen tembaga kusam. Lengkung arsitektural dipilih untuk membingkai cahaya alami sekaligus memberi kesan akrab.',
      spaceP2: 'Tersedia area meja berdua di dekat jendela, meja panjang untuk keluarga hingga delapan orang, serta bangku bar kopi bagi pengunjung yang datang sendiri.'
    },
    food: {
      kicker: 'Daftar Hidangan',
      title: 'Menu Makanan Bara & Dapur',
      lead: 'Seluruh hidangan dimasak saat dipesan menggunakan bara kayu kopi dan rempah segar. Pilih kategori untuk menyaring tampilan menu.',
      noteTitle: 'Informasi Alergen & Kepedasan',
      noteDesc: 'Jika Anda memiliki alergi terhadap kacang, udang, susu, atau gluten, sampaikan kepada staf kami sebelum memesan. Tingkat kepedasan sebagian besar menu dapat disesuaikan di halaman Detail Menu.',
      inspectBtn: 'Buka Detail & Tambahan',
      countSuffix: 'hidangan ditampilkan',
      emptyState: 'Tidak ada hidangan pada kategori ini.'
    },
    detail: {
      kicker: 'Rincian Hidangan',
      title: 'Komposisi, Porsi & Kustomisasi',
      lead: 'Pilih hidangan dari daftar di bawah untuk meninjau bahan, porsi, tingkat kepedasan, opsi tambahan, serta estimasi harga.',
      selectDishLabel: 'Pilih Hidangan',
      compLabel: 'Komposisi Utama',
      portionLabel: 'Porsi Sajian',
      allergenLabel: 'Info Alergen',
      timeLabel: 'Estimasi Waktu',
      originLabel: 'Asal Bahan',
      spiceLabel: 'Pilih Tingkat Kepedasan',
      addonsLabel: 'Pilihan Tambahan (Opsional)',
      totalLabel: 'Estimasi Harga (Demo)',
      orderWaBtn: 'Tanya / Pesan via WhatsApp',
      demoCalcNote: 'Kalkulator ini hanya simulasi sisi klien dan belum terhubung ke sistem kasir atau pembayaran.',
      recKicker: 'Rekomendasi Pasangan',
      recTitle: 'Cocok Dinikmati Bersama'
    },
    drinks: {
      kicker: 'Bar Kopi & Seduh',
      title: 'Menu Minuman Bara & Biji',
      lead: 'Pilih kategori minuman dan beralih antara tampilan harga Panas atau Dingin untuk seluruh sajian yang mendukung kedua opsi.',
      tempHot: 'Panas',
      tempIce: 'Dingin',
      tempIceOnly: 'Hanya Dingin',
      sizeLabel: 'Ukuran',
      spotlightKicker: 'Racikan Unggulan Bar',
      spotlightTitle: 'Tonik Espresso Jeruk & Rosemary',
      spotlightDesc: 'Dirancang sebagai teman santap hidangan bara yang kaya rasa. Pahit segar espresso berpadu dengan karbonasi ringan dan wangi jeruk kering tanpa gula berlebihan.',
      spotlightMeta: '320 ml · Hanya disajikan dingin · Rp 54.000',
      craftKicker: 'Catatan Seduh',
      craftTitle: 'Dipilih Berdasarkan Panen Musiman',
      craftDesc: 'Daftar biji single-origin di bar kami berganti mengikuti ketersediaan panen terbaik. Tanyakan rekomendasi barista untuk profil rasa asam buah atau cokelat yang lebih pekat.'
    },
    promo: {
      kicker: 'Penawaran & Paket',
      title: 'Paket Makan & Promo Musiman',
      lead: 'Pilihan bundling praktis untuk bersantap berdua, berkumpul bersama rekan, atau menikmati waktu sore dengan kopi pilihan.',
      pkg1Kicker: 'Bundling Berempat · Paling Hemat',
      pkg1Title: 'Paket Meja Bara Bersama',
      pkg1Desc: 'Termasuk 1 Iga Bakar Bara Kopi, 1 Udang Galah Bara Rempah, 1 Roti Pipih Sambal Terong Asap, 2 Nasi Rempah Kemangi, serta 4 minuman pilihan.',
      pkg1Period: 'Periode demo: Selasa – Jumat, 14.00 – 20.00 WIB (berakhir 31 Januari 2027).',
      pkg2Kicker: 'Bundling Berdua · Makan Siang',
      pkg2Title: 'Dua Piring & Dua Seduh',
      pkg2Desc: 'Pilih 2 menu panggangan atau Tusuk Daging Rosemary Tungku lengkap dengan 2 gelas Kopi Susu Bara Aren atau Teh Oolong Sereh.',
      pkg2Period: 'Periode demo: Selasa – Kamis, 11.30 – 15.00 WIB.',
      pkg3Kicker: 'Promo Sore · Kafe',
      pkg3Title: 'Jeda Kopi & Manis',
      pkg3Desc: 'Satu gelas Seduh Manual Tembaga (panas atau dingin) dipasangkan dengan Tiramisu Gula Aren & Kopi Tubruk.',
      pkg3Period: 'Periode demo: Setiap hari buka, 15.00 – 18.00 WIB.',
      termsKicker: 'Ketentuan Promo',
      termsTitle: 'Syarat & Ketentuan Berlaku',
      terms: [
        { q: 'Apakah promo berlaku untuk makan di tempat dan bawa pulang?', a: 'Pada simulasi paket ini, promo berlaku khusus untuk makan di tempat (dine-in). Untuk pesanan bawa pulang dalam jumlah besar, silakan hubungi tim kami melalui WhatsApp.' },
        { q: 'Apakah dapat digabungkan dengan potongan lain?', a: 'Setiap paket bundling tidak dapat digabungkan dengan promo musiman lain dalam satu tagihan meja.' },
        { q: 'Apakah perlu melakukan reservasi terlebih dahulu?', a: 'Untuk paket berempat pada akhir pekan, kami menyarankan konfirmasi meja setidaknya 24 jam sebelumnya. Pemesanan online di halaman ini bersifat demo front-end.' },
        { q: 'Apakah harga yang tampil sudah final?', a: 'Seluruh harga di website ini merupakan data contoh demonstrasi dan belum termasuk pajak restoran atau biaya layanan sesuai kebijakan bisnis.' }
      ],
      reserveKicker: 'Simulasi Reservasi',
      reserveTitle: 'Formulir Pertanyaan Paket & Meja',
      reserveLead: 'Formulir ini melakukan validasi sisi klien dan menyiapkan ringkasan pesan WhatsApp. Tidak ada data yang disimpan ke database server.'
    },
    form: {
      name: 'Nama Lengkap',
      namePh: 'Contoh: Budi Santoso',
      phone: 'Nomor WhatsApp',
      phonePh: 'Contoh: 081234567890',
      date: 'Tanggal Kunjungan',
      guests: 'Jumlah Tamu',
      pkg: 'Pilih Paket / Keperluan',
      pkgOpt1: 'Reservasi Meja Reguler',
      pkgOpt2: 'Paket Meja Bara Bersama (4 Orang)',
      pkgOpt3: 'Dua Piring & Dua Seduh (2 Orang)',
      pkgOpt4: 'Jeda Kopi & Manis',
      notes: 'Catatan Khusus (Opsional)',
      notesPh: 'Contoh: meja dekat jendela, alergi udang, ulang tahun',
      submit: 'Buat Ringkasan Demo',
      sendWa: 'Lanjutkan ke WhatsApp',
      errRequired: 'Mohon lengkapi Nama Lengkap, Nomor WhatsApp, dan Tanggal Kunjungan terlebih dahulu.',
      errPhone: 'Mohon masukkan nomor WhatsApp yang valid (minimal 9 digit angka).',
      okPrefix: 'Ringkasan demonstrasi siap (belum tersimpan di server).',
      modalTitle: 'Formulir Reservasi Demo',
      modalSub: 'Simulasi pemesanan meja tanpa backend. Ringkasan Anda dapat diteruskan langsung ke WhatsApp contoh.'
    }
  },

  en: {
    meta: {
      home: {
        title: 'Bara & Biji — Wood-Fire Restaurant & Manual Brew Café',
        desc: 'Official Bara & Biji demo website: coffee-wood hearth restaurant and specialty pour-over café set inside calm limestone arches.'
      },
      about: {
        title: 'About the Restaurant — Bara & Biji',
        desc: 'The story of Bara & Biji, our coffee-wood cooking philosophy, single-origin Indonesian bean selection, and architectural dining experience.'
      },
      food: {
        title: 'Food Menu — Bara & Biji',
        desc: 'Explore Bara & Biji food categories: ember-grilled mains, sharing starters, fragrant herb rice sides, and desserts with prices and allergen notes.'
      },
      detail: {
        title: 'Dish Detail — Bara & Biji',
        desc: 'Full dish composition, portion size, spice levels, optional add-ons, estimated pricing, and recommended pairings from Bara & Biji kitchen.'
      },
      drinks: {
        title: 'Drinks Menu — Bara & Biji',
        desc: 'Manual pour-over coffees, classic espresso, botanical espresso tonic, and non-coffee infusions available hot or iced with sizes and prices.'
      },
      promo: {
        title: 'Packages & Promos — Bara & Biji',
        desc: 'Sharing table bundles, coffee-and-hearth lunch pairings, seasonal promotions, terms and conditions, and valid demo dates.'
      }
    },
    nav: {
      home: 'Home',
      about: 'About',
      food: 'Food Menu',
      detail: 'Dish Detail',
      drinks: 'Drinks',
      promo: 'Packages',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      skipToMain: 'Skip to main content',
      demoLabel: 'Demo Reservation',
      waFloat: 'WhatsApp',
      backToTop: 'Back to top'
    },
    common: {
      currency: 'IDR',
      reserveCta: 'Reserve a Table',
      whatsappCta: 'Message WhatsApp',
      viewMenuCta: 'View Food Menu',
      viewDetailCta: 'View Details',
      viewDrinksCta: 'Explore Drinks',
      viewPromoCta: 'View Packages',
      exploreAboutCta: 'Our Story',
      popularLabel: 'Popular',
      allergenLabel: 'Allergens',
      portionLabel: 'Portion',
      demoNoticeShort: 'VEBBEWEB demonstration sample data',
      openHoursValue: 'Tuesday – Sunday · 09:00 – 22:00 WIB',
      closedNote: 'Closed Mondays for hearth maintenance & small-batch roasting.',
      addressValue: 'Jl. Kemang Selatan Raya No. 48, South Jakarta 12560',
      addressDemoTag: '(Sample demo address)',
      mapOpenLink: 'Open in Google Maps',
      mapCaption: 'Sample location pin for website demonstration.',
      breadHome: 'Home',
      menuUnitNote: 'Sample prices exclude applicable restaurant tax & service charge.',
      loadingDetail: 'Showing selected dish details.',
      spice: {
        none: 'No Spice',
        mild: 'Mild',
        medium: 'Medium',
        hot: 'Spicy'
      },
      cat: {
        all: 'All Categories',
        grill: 'Hearth Grill',
        starter: 'Starters',
        side: 'Sides',
        dessert: 'Desserts',
        manual: 'Manual Brew',
        signature: 'House Signature',
        espresso: 'Espresso',
        noncoffee: 'Non-Coffee'
      }
    },
    footer: {
      tagline: 'A coffee-wood hearth kitchen and manual brew bar framed in quiet limestone architecture. Every plate honors Indonesian ingredients.',
      colNav: 'Navigation',
      colVisit: 'Visit & Contact',
      colSocial: 'Social Media',
      lblAddress: 'Address',
      lblHours: 'Opening Hours',
      lblPhone: 'Phone / WA',
      lblEmail: 'Email',
      noteDemo: 'VEBBEWEB D038 portfolio demo — all addresses, phone numbers, prices, and testimonials are sample data.',
      copyright: '© 2026 Bara & Biji. All rights reserved.'
    },
    home: {
      kicker: 'Hearth Kitchen & Coffee Bar — South Jakarta',
      heroTitle: 'Coffee-Wood Fire, Morning Pour.',
      heroLead: 'Bara & Biji brings open stone-hearth cooking together with single-origin Indonesian pour-overs beneath calm limestone arches.',
      stat1Val: '10 Hours',
      stat1Lbl: 'Slow coffee-wood short rib smoke',
      stat2Val: '09:00',
      stat2Lbl: 'Daily morning coffee service',
      stat3Val: '6 Pages',
      stat3Lbl: 'Full multipage structure',
      heroCapLeft: 'Arched limestone dining room & open hearth',
      heroCapRight: 'Photo 01 / 08',
      stripItems: [
        '01 · Hearth Grill',
        '02 · Copper Pour-Over',
        '03 · Sharing Starters',
        '04 · Botanical Espresso Tonic',
        '05 · Group Table Bundles',
        '06 · Demo Reservation'
      ],
      conceptKicker: 'Restaurant Concept',
      conceptTitle: 'Two Rituals, One Open Hearth',
      conceptLead: 'Mornings open with rising steam from hammered copper kettles; afternoons settle into glowing coffee-wood embers charring meats and coastal seafood.',
      p1Title: 'Seasoned Coffee Wood',
      p1Desc: 'Produces clean aromatic smoke and steady coal heat for short ribs, tiger prawns, and blistered greens.',
      p2Title: 'Single-Origin Beans',
      p2Desc: 'Roasted in small weekly batches to preserve bright clarity across manual brews and espresso.',
      p3Title: 'Limestone & Deep Forest',
      p3Desc: 'Bold neo-brutalist planes contrasted with graceful arched frames create a composed, memorable room.',
      featuredKicker: 'Signature Plates',
      featuredTitle: 'Highlights from Our Table',
      featuredLead: 'Three guest favorites that introduce the smoke, spice, and coffee craft of Bara & Biji.',
      promoKicker: 'Seasonal Offer',
      promoTitle: 'Weekend Sharing Table for Four',
      promoDesc: 'Enjoy one Coffee-Wood Smoked Short Rib, Ember-Roasted Tiger Prawns, Smoked Eggplant Flatbread, and four Botanical Espresso Tonics or manual brews.',
      promoPriceNow: 'IDR 540,000',
      promoPriceOld: 'IDR 625,000',
      promoMeta: 'Valid Tue – Fri, 14:00 – 20:00 WIB · Demo Promo',
      galleryKicker: 'Space & Plates',
      galleryTitle: 'Room & Kitchen Gallery',
      galleryLead: 'Basic gallery presentation featuring the exact eight official Bara & Biji photographs covering architecture, fire, dishes, and coffee.',
      galCaps: [
        'Main Hall & Limestone Arches',
        'Coffee-Wood Smoked Short Rib',
        'Copper Stand Pour-Over Coffee',
        'Open Stone Hearth Kitchen',
        'Ember-Roasted Tiger Prawns',
        'Shared Dining Table Feast',
        'Botanical Iced Espresso Tonic',
        'Whole Beans & Fluted Carafe'
      ],
      testiKicker: 'Guest Notes (Demo Sample)',
      testiTitle: 'Words from the Table',
      testiDisclaimer: 'The following quotes are demonstration sample copy, not verified customer reviews.',
      quotes: [
        {
          text: '“The short rib was remarkably tender with clean wood smoke that never masked the beef. The arched hall felt calm enough for hours of conversation.”',
          name: 'Raka Mahendra',
          role: 'Sample Dinner Guest'
        },
        {
          text: '“Our Gayo pour-over arrived on a hammered copper stand, keeping warmth through the last sip. Wonderful alongside the charred flatbread.”',
          name: 'Nadia Pramesti',
          role: 'Sample Morning Guest'
        },
        {
          text: '“The sharing table bundle made it effortless for our group to taste nearly every signature dish without overthinking the order.”',
          name: 'Dimas & Colleagues',
          role: 'Sample Weekend Group'
        }
      ],
      locKicker: 'Location & Booking',
      locTitle: 'Visit Bara & Biji',
      locLead: 'Reach our team via WhatsApp or test the client-side reservation demo form to preview a booking inquiry.'
    },
    about: {
      kicker: 'About Us',
      title: 'The Story Behind Bara & Biji',
      lead: 'Born from two patient disciplines: tending live hardwood embers and pouring water over freshly ground coffee by hand.',
      storyKicker: 'Origin & Philosophy',
      storyTitle: 'A Composed Sanctuary in the City',
      storyP1: 'Bara & Biji was imagined as an honest gathering room. Rather than hiding the kitchen behind drywall, our open stone hearth stands in full view so guests hear the sear and smell dry coffee wood.',
      storyP2: 'At the front bar, manual drippers showcase seasonal harvests from Indonesian growers. Every recipe favors restraint: fresh market produce, whole spices, and unhurried cooking times.',
      pillarKicker: 'Culinary Values',
      pillarTitle: 'Three Pillars of Craft',
      pillars: [
        { num: '01', title: 'Seasoned Coffee Wood', desc: 'We repurpose dried pruned branches from partner coffee estates for dense coals and clean aromatic smoke.' },
        { num: '02', title: 'Whole Local Spices', desc: 'Coriander, candlenut, Lampung pepper, and palm sugar are toasted and ground daily without shortcuts.' },
        { num: '03', title: 'Unhurried Extraction', desc: 'Every pour-over is weighed and poured in stages to keep floral, citrus, and cocoa aromatics transparent.' }
      ],
      spaceKicker: 'Dining Experience',
      spaceTitle: 'Limestone, Deep Forest, and Muted Copper',
      spaceP1: 'Our room balances cool lime plaster walls, deep forest green timber slats, and brushed copper pendants. Architectural arches frame natural daylight while echoing classic hearth geometry.',
      spaceP2: 'Seating spans sunlit tables for two, a long stone slab table for gatherings of up to eight, and quiet counter seats along the coffee bar.'
    },
    food: {
      kicker: 'Kitchen Offerings',
      title: 'Food Menu & Hearth Plates',
      lead: 'Every dish is finished to order over coffee-wood embers and fresh spices. Use the category buttons to filter the ledger.',
      noteTitle: 'Allergen & Spice Notes',
      noteDesc: 'Please notify our team before ordering if you have allergies to tree nuts, shellfish, dairy, or gluten. Spice preferences can be customized on the Dish Detail page.',
      inspectBtn: 'Open Detail & Add-Ons',
      countSuffix: 'dishes shown',
      emptyState: 'No dishes found in this category.'
    },
    detail: {
      kicker: 'Dish Specifications',
      title: 'Ingredients, Portion & Customization',
      lead: 'Select any dish below to review its composition, serving size, spice level, optional add-ons, and live estimated total.',
      selectDishLabel: 'Select Dish',
      compLabel: 'Key Composition',
      portionLabel: 'Serving Portion',
      allergenLabel: 'Allergen Info',
      timeLabel: 'Prep Estimate',
      originLabel: 'Ingredient Origin',
      spiceLabel: 'Choose Spice Level',
      addonsLabel: 'Optional Add-Ons',
      totalLabel: 'Estimated Total (Demo)',
      orderWaBtn: 'Inquire via WhatsApp',
      demoCalcNote: 'This estimator runs client-side only and is not connected to a live POS or payment gateway.',
      recKicker: 'Suggested Pairings',
      recTitle: 'Best Enjoyed Together'
    },
    drinks: {
      kicker: 'Coffee & Brew Bar',
      title: 'Drinks Menu',
      lead: 'Filter by drink category and switch between Hot and Iced pricing for items available in both preparations.',
      tempHot: 'Hot',
      tempIce: 'Iced',
      tempIceOnly: 'Iced Only',
      sizeLabel: 'Size',
      spotlightKicker: 'Bar Signature',
      spotlightTitle: 'Botanical Citrus Espresso Tonic',
      spotlightDesc: 'Built to refresh the palate beside rich wood-fired dishes. Bright chilled espresso layered over light carbonation, dried orange, and fresh rosemary.',
      spotlightMeta: '320 ml · Served iced only · IDR 54,000',
      craftKicker: 'Roasting Note',
      craftTitle: 'Rotating Seasonal Harvests',
      craftDesc: 'Our single-origin lineup shifts with peak Indonesian harvests. Ask our baristas for recommendations leaning bright citrus or deep cocoa.'
    },
    promo: {
      kicker: 'Bundles & Offers',
      title: 'Dining Packages & Seasonal Promos',
      lead: 'Thoughtfully paired bundles for lunches for two, group dinners around the hearth, and unhurried afternoon coffee.',
      pkg1Kicker: 'Table for Four · Best Value',
      pkg1Title: 'Shared Hearth Table Package',
      pkg1Desc: 'Includes 1 Coffee-Wood Smoked Short Rib, 1 Ember-Roasted Tiger Prawns, 1 Smoked Eggplant Flatbread, 2 Basil Herb Rice bowls, and 4 chosen drinks.',
      pkg1Period: 'Demo validity: Tue – Fri, 14:00 – 20:00 WIB (ends 31 January 2027).',
      pkg2Kicker: 'Table for Two · Weekday Lunch',
      pkg2Title: 'Two Plates & Two Brews',
      pkg2Desc: 'Choose 2 grill entrées or Hearth Rosemary Skewers paired with 2 Smoked Palm Sugar Lattes or Lemongrass Oolong Teas.',
      pkg2Period: 'Demo validity: Tue – Thu, 11:30 – 15:00 WIB.',
      pkg3Kicker: 'Afternoon Offer · Café',
      pkg3Title: 'Coffee & Sweet Pause',
      pkg3Desc: 'One Copper Pour-Over (hot or iced) served alongside Palm Sugar & Roast Coffee Tiramisu.',
      pkg3Period: 'Demo validity: Open days, 15:00 – 18:00 WIB.',
      termsKicker: 'Terms & Conditions',
      termsTitle: 'Offer Rules & Availability',
      terms: [
        { q: 'Are bundles valid for both dine-in and takeaway?', a: 'In this demo setup, bundles apply to dine-in visits only. For larger takeaway orders, please contact our team directly on WhatsApp.' },
        { q: 'Can offers be combined with other discounts?', a: 'Each bundle cannot be stacked with other seasonal promotions on the same table bill.' },
        { q: 'Is advance reservation required?', a: 'For weekend tables of four or more, we suggest confirming 24 hours ahead. The form on this page is a front-end demo.' },
        { q: 'Are listed prices final?', a: 'All prices on this demonstration website are sample figures excluding restaurant tax and service charges.' }
      ],
      reserveKicker: 'Reservation Demo',
      reserveTitle: 'Package & Table Inquiry Form',
      reserveLead: 'This form validates input client-side and drafts a ready-to-send WhatsApp message. No data is stored in a backend database.'
    },
    form: {
      name: 'Full Name',
      namePh: 'Example: Alex Pratama',
      phone: 'WhatsApp Number',
      phonePh: 'Example: 081234567890',
      date: 'Preferred Date',
      guests: 'Number of Guests',
      pkg: 'Package / Request',
      pkgOpt1: 'Regular Table Reservation',
      pkgOpt2: 'Shared Hearth Table Package (4 Guests)',
      pkgOpt3: 'Two Plates & Two Brews (2 Guests)',
      pkgOpt4: 'Coffee & Sweet Pause',
      notes: 'Special Notes (Optional)',
      notesPh: 'Example: window seating, shellfish allergy, celebration',
      submit: 'Generate Demo Summary',
      sendWa: 'Continue to WhatsApp',
      errRequired: 'Please complete Full Name, WhatsApp Number, and Preferred Date first.',
      errPhone: 'Please enter a valid WhatsApp number (at least 9 digits).',
      okPrefix: 'Demo summary ready (not stored on a server).',
      modalTitle: 'Demo Reservation Sheet',
      modalSub: 'Front-end table inquiry simulation without a backend. Your summary can be forwarded via sample WhatsApp.'
    }
  }
};
