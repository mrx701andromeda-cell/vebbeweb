/* ==========================================================================
   NIRMALA INN (D075 · Signature Web Basic)
   Bilingual Dictionary (ID default / EN) + Config + Gallery + Rooms Data
   All sample rates, schedules, names, and contacts are portfolio DEMO data.
   ========================================================================== */

window.NIRMALA_CONFIG = {
  brand: 'Nirmala Inn',
  whatsapp: '6281234567890',
  phoneDisplay: '+62 812-3456-7890',
  email: 'reservasi@nirmalainn.example',
  address: {
    id: 'Jl. Setiabudi No. 88, Bandung, Jawa Barat 40141 (Alamat Demo)',
    en: 'Jl. Setiabudi No. 88, Bandung, West Java 40141 (Demo Address)'
  },
  hours: {
    id: 'Resepsionis 24 Jam · Check-in 14.00 · Check-out 12.00',
    en: '24-Hour Front Desk · Check-in 2:00 PM · Check-out 12:00 PM'
  },
  socials: {
    instagram: 'https://instagram.com/nirmalainn.example',
    tiktok: 'https://tiktok.com/@nirmalainn.example',
    facebook: 'https://facebook.com/nirmalainn.example',
    maps: 'https://maps.google.com/?q=Setiabudi+Bandung'
  },
  waTemplates: {
    general: {
      id: 'Halo Nirmala Inn, saya ingin menanyakan ketersediaan kamar dan informasi menginap (demo).',
      en: 'Hello Nirmala Inn, I would like to ask about room availability and stay information (demo).'
    },
    dining: {
      id: 'Halo Nirmala Inn, saya ingin reservasi meja di Biru Bistro & Resto (demo).',
      en: 'Hello Nirmala Inn, I would like to reserve a table at Biru Bistro & Resto (demo).'
    },
    package: {
      id: 'Halo Nirmala Inn, saya tertarik dengan paket menginap yang tampil di website (demo).',
      en: 'Hello Nirmala Inn, I am interested in the stay packages featured on your website (demo).'
    },
    event: {
      id: 'Halo Nirmala Inn, saya ingin berdiskusi mengenai penggunaan ruang pertemuan atau acara (demo).',
      en: 'Hello Nirmala Inn, I would like to inquire about meeting room or event bookings (demo).'
    }
  }
};

window.NIRMALA_GALLERY = [
  {
    id: 'lobby',
    src: 'assets/images/01-hero-hotel-lobby.jpg',
    cat: 'property',
    title: { id: 'Paviliun Lobi & Kolam Refleksi', en: 'Lobby Pavilion & Reflecting Pool' },
    caption: { id: 'Suasana senja biru kobalt di pintu masuk utama Nirmala Inn.', en: 'Cobalt dusk over the main lobby pavilion and courtyard pool.' }
  },
  {
    id: 'suite',
    src: 'assets/images/02-room-deluxe-king.jpg',
    cat: 'rooms',
    title: { id: 'Nirmala Grand Suite', en: 'Nirmala Grand Suite' },
    caption: { id: 'Suite 54 m² lengkap dengan ruang duduk sofa dan pencahayaan hangat.', en: '54 m² suite featuring a tufted lounge sofa and tall draped windows.' }
  },
  {
    id: 'twin',
    src: 'assets/images/03-room-twin-city.jpg',
    cat: 'rooms',
    title: { id: 'Cobalt Twin Deluxe', en: 'Cobalt Twin Deluxe' },
    caption: { id: 'Kamar dua ranjang besar dengan aksen biru kobalt yang segar.', en: 'Spacious twin-bed room accented with crisp cobalt runners.' }
  },
  {
    id: 'deluxe',
    src: 'assets/images/04-room-executive-suite.jpg',
    cat: 'rooms',
    title: { id: 'Skyline Deluxe King', en: 'Skyline Deluxe King' },
    caption: { id: 'Kamar kota modern dengan jendela besar menghadap gedung sekitar.', en: 'Modern city king room with bright skyline-facing windows.' }
  },
  {
    id: 'corner',
    src: 'assets/images/05-room-family-corner.jpg',
    cat: 'rooms',
    title: { id: 'Signature Corner King', en: 'Signature Corner King' },
    caption: { id: 'Kamar sudut tenang dengan headboard panel biru tua dan lampu gantung.', en: 'Quiet corner room with paneled slate-blue headboard and pendant lamps.' }
  },
  {
    id: 'pool',
    src: 'assets/images/06-facility-rooftop-pool.jpg',
    cat: 'facilities',
    title: { id: 'Kolam Renang Malam', en: 'Evening Courtyard Pool' },
    caption: { id: 'Kolam renang mozaik biru yang menyambung dengan teras lounge.', en: 'Cobalt-tiled lap pool framed by the open evening lounge terrace.' }
  },
  {
    id: 'dining',
    src: 'assets/images/07-facility-restaurant-dining.jpg',
    cat: 'dining',
    title: { id: 'Biru Bistro & Resto', en: 'Biru Bistro & Resto' },
    caption: { id: 'Sajian musiman lokal dan kontinental dari pagi hingga malam.', en: 'Seasonal local and continental plates served morning through evening.' }
  },
  {
    id: 'spa',
    src: 'assets/images/08-facility-spa-lounge.jpg',
    cat: 'facilities',
    title: { id: 'Nala Wellness Spa', en: 'Nala Wellness Spa' },
    caption: { id: 'Layanan pijat aromaterapi dan relaksasi untuk pemulihan tubuh.', en: 'Aromatherapy oil massages and restorative body treatments.' }
  },
  {
    id: 'gym',
    src: 'assets/images/09-facility-fitness-gym.jpg',
    cat: 'facilities',
    title: { id: 'Studio Kebugaran', en: 'Fitness Studio' },
    caption: { id: 'Area latihan lengkap dengan beban bebas dan pencahayaan alami.', en: 'Sunlit fitness floor equipped with free weights and strength benches.' }
  },
  {
    id: 'meeting',
    src: 'assets/images/10-facility-meeting-hall.jpg',
    cat: 'facilities',
    title: { id: 'Ruang Pertemuan Kota', en: 'Skyline Boardroom' },
    caption: { id: 'Ruang diskusi berkapasitas hingga 12 tamu dengan jendela panoramik.', en: 'Daylit executive boardroom seating up to 12 guests with city views.' }
  }
];

window.NIRMALA_ROOMS = {
  deluxe: {
    id: 'deluxe',
    galleryIndex: 3,
    img: 'assets/images/04-room-executive-suite.jpg',
    basePrice: 850000,
    code: 'NI-01',
    name: { id: 'Skyline Deluxe King', en: 'Skyline Deluxe King' },
    tag: { id: 'Favorit Pelancong Bisnis', en: 'Business Traveler Pick' },
    size: '28 m²',
    guests: { id: 'Maks. 2 Tamu', en: 'Max 2 Guests' },
    bed: { id: '1 Ranjang King', en: '1 King Bed' },
    view: { id: 'Pemandangan Kota', en: 'City Skyline View' },
    summary: {
      id: 'Dirancang praktis namun tenang untuk tamu solo maupun pasangan. Dilengkapi meja kerja ergonomis, tirai blackout, dan kamar mandi rain shower.',
      en: 'Streamlined and calm for solo guests or couples, featuring a bright work desk, blackout drapes, and a crisp rain shower.'
    },
    amenities: {
      id: ['Wi-Fi serat optik cepat', 'Smart TV 50 inci', 'Pembuat kopi & teh', 'Meja kerja & colokan USB-C', 'Rain shower & perlengkapan mandi', 'Brankas dalam kamar'],
      en: ['High-speed fiber Wi-Fi', '50-inch Smart TV', 'Coffee & tea station', 'Work desk with USB-C ports', 'Rain shower & bath amenities', 'In-room digital safe']
    },
    policies: {
      id: 'Check-in mulai 14.00 · Check-out maksimal 12.00 · Bebas asap rokok · Pembatalan fleksibel hingga H-1 (ketentuan contoh).',
      en: 'Check-in from 2:00 PM · Check-out by 12:00 PM · Non-smoking room · Flexible cancellation up to 24 hrs prior (sample policy).'
    }
  },
  twin: {
    id: 'twin',
    galleryIndex: 2,
    img: 'assets/images/03-room-twin-city.jpg',
    basePrice: 920000,
    code: 'NI-02',
    name: { id: 'Cobalt Twin Deluxe', en: 'Cobalt Twin Deluxe' },
    tag: { id: 'Ideal Rekan & Sahabat', en: 'Ideal for Pairs & Friends' },
    size: '32 m²',
    guests: { id: 'Maks. 2–4 Tamu', en: 'Max 2–4 Guests' },
    bed: { id: '2 Ranjang Queen', en: '2 Queen Beds' },
    view: { id: 'Taman Dalam / Kota', en: 'Courtyard / City View' },
    summary: {
      id: 'Tata letak lapang dengan dua ranjang queen terpisah, area duduk santai, dan nuansa biru kobalt yang memberi energi segar saat bangun pagi.',
      en: 'Generous floor plan with two separate queen beds, lounge armchairs, and crisp cobalt textiles designed for effortless shared stays.'
    },
    amenities: {
      id: ['2 Ranjang queen ergonomis', 'Sudut duduk 2 kursi', 'Wi-Fi cepat di seluruh ruang', 'Mini kulkas & air mineral', 'Lemari terbuka kapasitas besar', 'Pendingin udara individu'],
      en: ['2 Ergonomic queen beds', 'Two-seat lounge corner', 'High-speed Wi-Fi throughout', 'Mini-fridge & bottled water', 'Open-frame wardrobe', 'Individual climate control']
    },
    policies: {
      id: 'Check-in mulai 14.00 · Check-out maksimal 12.00 · Tersedia opsi sarapan untuk hingga 4 tamu (ketentuan contoh).',
      en: 'Check-in from 2:00 PM · Check-out by 12:00 PM · Optional breakfast plans for up to 4 guests (sample policy).'
    }
  },
  corner: {
    id: 'corner',
    galleryIndex: 4,
    img: 'assets/images/05-room-family-corner.jpg',
    basePrice: 1150000,
    code: 'NI-03',
    name: { id: 'Signature Corner King', en: 'Signature Corner King' },
    tag: { id: 'Kamar Paling Tenang', en: 'Quietest Corner Wing' },
    size: '36 m²',
    guests: { id: 'Maks. 2 Tamu', en: 'Max 2 Guests' },
    bed: { id: '1 Ranjang King', en: '1 King Bed' },
    view: { id: 'Sisi Sudut Gedung', en: 'Dual-Aspect Corner' },
    summary: {
      id: 'Menempati sayap sudut lantai atas dengan panel kayu akustik, headboard biru tua berlapis kain, serta lampu gantung hangat untuk istirahat maksimal.',
      en: 'Set at the quiet end of upper floors with slatted wood blinds, upholstered cobalt-slate headboard, and warm pendant reading lights.'
    },
    amenities: {
      id: ['Insulasi akustik ekstra', 'Jubah mandi & sandal linen', 'Speaker meja Bluetooth', 'Shower & meja rias luas', 'Pilihan bantal lembut/tegas', 'Layanan kamar 24 jam'],
      en: ['Enhanced acoustic privacy', 'Plush robes & linen slippers', 'Bedside Bluetooth speaker', 'Spacious vanity & shower', 'Soft or firm pillow menu', '24-hour room service']
    },
    policies: {
      id: 'Check-in mulai 14.00 · Check-out maksimal 12.00 · Prioritas late check-out sesuai ketersediaan (ketentuan contoh).',
      en: 'Check-in from 2:00 PM · Check-out by 12:00 PM · Priority late check-out subject to availability (sample policy).'
    }
  },
  suite: {
    id: 'suite',
    galleryIndex: 1,
    img: 'assets/images/02-room-deluxe-king.jpg',
    basePrice: 1650000,
    code: 'NI-04',
    name: { id: 'Nirmala Grand Suite', en: 'Nirmala Grand Suite' },
    tag: { id: 'Pengalaman Terbaik', en: 'Signature Suite Experience' },
    size: '54 m²',
    guests: { id: 'Maks. 2–3 Tamu', en: 'Max 2–3 Guests' },
    bed: { id: '1 King + Sofa Lounge', en: '1 King + Lounge Sofa' },
    view: { id: 'Jendela Tinggi Kota', en: 'Tall City Windows' },
    summary: {
      id: 'Ruang menginap terluas di Nirmala Inn yang menyatukan area tidur elegan, sofa ruang tamu klasik modern, serta meja kerja di samping jendela tinggi.',
      en: 'Our flagship suite pairing a restful king bedroom with a tailored sitting sofa, full-length mirror, and sunlit writing desk.'
    },
    amenities: {
      id: ['Area tamu & sofa terpisah', 'Termasuk sarapan 2 tamu (contoh)', 'Mesin espresso kapsul', 'Perlengkapan mandi botani', 'Prioritas resepsionis ekspres', 'Akses lounge sore'],
      en: ['Dedicated sofa sitting area', 'Breakfast for 2 included (sample)', 'Capsule espresso machine', 'Botanical bath collection', 'Express check-in desk', 'Afternoon lounge access']
    },
    policies: {
      id: 'Check-in mulai 14.00 · Check-out maksimal 12.00 · Tambahan extra bed tersedia atas permintaan (ketentuan contoh).',
      en: 'Check-in from 2:00 PM · Check-out by 12:00 PM · Extra bed available on request (sample policy).'
    }
  }
};

window.NIRMALA_I18N = {
  id: {
    'brand.sub': 'Hotel & Akomodasi',
    'ui.demoBadge': 'Demo Portofolio · Data Contoh',
    'ui.bookBtn': 'Pesan Kamar',
    'ui.exploreRooms': 'Lihat Tipe Kamar',
    'ui.viewDetail': 'Detail Kamar',
    'ui.inquireWa': 'Tanya via WhatsApp',
    'ui.perNight': 'Mulai / Malam',
    'ui.openGallery': 'Perbesar Foto',
    'ui.close': 'Tutup',
    'ui.prev': 'Sebelumnya',
    'ui.next': 'Berikutnya',
    'ui.skip': 'Langsung ke konten utama',
    'ui.backToTop': 'Kembali ke atas',
    'ui.waFloat': 'Reservasi WA',
    'ui.all': 'Semua',
    'ui.demoPriceNote': 'Seluruh tarif, jam operasional, ulasan, dan kebijakan merupakan data contoh demo.',

    /* Nav (6 top-level menus) */
    'nav.home': 'Beranda',
    'nav.rooms': 'Kamar',
    'nav.rooms.types': 'Tipe Kamar',
    'nav.rooms.detail': 'Detail Kamar',
    'nav.facilities': 'Fasilitas',
    'nav.facilities.hotel': 'Fasilitas Hotel',
    'nav.facilities.dining': 'Restoran & Dining',
    'nav.packages': 'Paket',
    'nav.explore': 'Jelajah',
    'nav.explore.about': 'Tentang Hotel',
    'nav.explore.exp': 'Pengalaman & Aktivitas',
    'nav.contact': 'Kontak',
    'nav.openMenu': 'Buka menu navigasi',
    'nav.closeMenu': 'Tutup menu navigasi',
    'nav.breadcrumbHome': 'Beranda',

    /* Home Hero Bento */
    'hero.badge': 'Butik Hotel · Bandung (Demo)',
    'hero.title': 'Menginap hangat dalam ritme kota yang <em>tenang.</em>',
    'hero.lead': 'Nirmala Inn memadukan kenyamanan kamar modern, kolam renang malam bernuansa biru kobalt, sajian bistro lokal, serta layanan resepsionis 24 jam untuk perjalanan bisnis maupun liburan akhir pekan.',
    'hero.ctaPrimary': 'Cek Tipe Kamar',
    'hero.ctaSecondary': 'Tanya Reservasi WA',
    'hero.pill1': 'Check-in 14.00',
    'hero.pill2': 'Wi-Fi Cepat Gratis',
    'hero.pill3': 'Parkir Tamu',
    'hero.photoTag': 'Paviliun Utama · Senja',
    'hero.photoSub': 'Kolam refleksi dan akses lobi terbuka 24 jam.',
    'hero.stat1Tag': 'Kamar & Suite',
    'hero.stat1Val': '4 Tipe',
    'hero.stat1Desc': 'Dari Skyline Deluxe 28 m² hingga Nirmala Grand Suite 54 m² (data contoh).',
    'hero.stat2Tag': 'Tarif Demo Mulai',
    'hero.stat2Val': 'Rp 850rb',
    'hero.stat2Desc': 'Harga referensi per malam sebelum pajak & layanan. Konfirmasi via WA.',
    'hero.stat3Tag': 'Fasilitas Inti',
    'hero.stat3Val': '6 Zona',
    'hero.stat3Desc': 'Kolam renang, restoran, spa, gym, ruang pertemuan, & area parkir.',

    /* Home Sections */
    'home.roomsTag': 'Sorotan Kamar',
    'home.roomsTitle': 'Empat kategori kamar yang dirancang untuk <em>istirahat nyenyak.</em>',
    'home.roomsLead': 'Pilih ruang menginap sesuai jumlah tamu dan suasana favorit Anda. Klik kartu untuk melihat rincian fasilitas atau perbesar foto.',
    'home.seeAllRooms': 'Semua Tipe Kamar',

    'home.facTag': 'Presentasi Fasilitas',
    'home.facTitle': 'Segala kebutuhan tamu dalam satu <em>ekosistem properti.</em>',
    'home.facLead': 'Berenang santai di sore hari, menikmati hidangan hangat di Biru Bistro, hingga memulihkan energi di ruang spa dan kebugaran.',
    'home.seeAllFac': 'Lihat Semua Fasilitas',

    'home.facPoolTitle': 'Kolam Renang & Teras Lounge',
    'home.facPoolDesc': 'Kolam renang luar ruang dengan lantai mozaik kobalt, ideal untuk berenang pagi atau bersantai menjelang malam.',
    'home.facPoolMeta': 'Buka 06.00 – 21.00',

    'home.facRestoTitle': 'Biru Bistro & Resto',
    'home.facRestoDesc': 'Sarapan prasmanan segar, kopi sangrai lokal, dan menu makan malam kasual.',
    'home.facRestoMeta': '06.30 – 22.30',

    'home.facSpaTitle': 'Nala Wellness Spa',
    'home.facSpaDesc': 'Pijat aromaterapi dan perawatan tubuh untuk meredakan lelah perjalanan.',
    'home.facSpaMeta': '09.00 – 21.00',

    'home.facGymTitle': 'Studio Kebugaran',
    'home.facGymDesc': 'Beban bebas, matras peregangan, dan jendela terang menghadap luar.',
    'home.facGymMeta': 'Buka 24 Jam',

    'home.pkgBannerTag': 'Penawaran Menginap (Contoh)',
    'home.pkgBannerTitle': 'Hemat lebih cerdas dengan <em>paket menginap terkurasi.</em>',
    'home.pkgBannerDesc': 'Nikmati benefit sarapan untuk dua tamu, kredit dining, atau prioritas late check-out dalam empat paket pilihan akhir pekan dan perjalanan kerja.',
    'home.pkgBannerCta': 'Jelajahi Paket Menginap',

    'home.galTag': 'Galeri Interaktif',
    'home.galTitle': 'Potret nyata suasana <em>Nirmala Inn.</em>',
    'home.galLead': 'Klik foto mana saja untuk membuka tampilan Lightbox layar penuh dengan navigasi keyboard.',

    'home.revTag': 'Catatan Tamu (Contoh)',
    'home.revTitle': 'Cerita singkat dari tamu yang <em>pernah singgah.</em>',
    'home.rev1Text': '“Kamarnya bersih, tenang, dan kolam renangnya menawan saat lampu malam menyala. Proses check-in sangat ringkas.”',
    'home.rev1Name': 'Raka Pratama',
    'home.rev1Role': 'Tamu Bisnis · Contoh',
    'home.rev2Text': '“Kami menginap di Cobalt Twin bersama dua sahabat. Ranjangnya luas dan sarapan di Biru Bistro segar sekali.”',
    'home.rev2Name': 'Siti Rahmawati',
    'home.rev2Role': 'Liburan Akhir Pekan · Contoh',
    'home.rev3Text': '“Ruang pertemuan terang dengan jendela kota sangat membantu sesi workshop tim kecil kami sepanjang hari.”',
    'home.rev3Name': 'Dimas Kurniawan',
    'home.rev3Role': 'Koordinator Acara · Contoh',

    /* Contact Block (shared Home & Pengalaman) */
    'contact.tag': 'Kontak & Lokasi',
    'contact.title': 'Siap membantu rencana <em>menginap Anda.</em>',
    'contact.lead': 'Kirim pertanyaan reservasi melalui formulir demo di samping atau hubungi tim resepsionis langsung lewat WhatsApp.',
    'contact.addrLabel': 'Alamat (Demo)',
    'contact.addrVal': 'Jl. Setiabudi No. 88, Bandung, Jawa Barat 40141',
    'contact.phoneLabel': 'Telepon & WhatsApp (Demo)',
    'contact.emailLabel': 'Email Reservasi (Demo)',
    'contact.hoursLabel': 'Jam Operasional',
    'contact.hoursVal': 'Resepsionis 24 Jam · Check-in 14.00 · Check-out 12.00',
    'contact.mapTitle': 'Peta lokasi demo Nirmala Inn di kawasan Setiabudi, Bandung',

    'form.title': 'Formulir Permintaan Reservasi (Demo)',
    'form.note': 'Formulir ini berjalan di sisi browser (tanpa database/pembayaran otomatis) dan menyiapkan ringkasan pesan untuk dikirim lewat WhatsApp.',
    'form.name': 'Nama Lengkap',
    'form.namePh': 'Contoh: Budi Santoso',
    'form.phone': 'Nomor WhatsApp',
    'form.phonePh': 'Contoh: 0812xxxxxxxx',
    'form.room': 'Pilihan Tipe Kamar',
    'form.roomOpt1': 'Skyline Deluxe King (Rp 850.000)',
    'form.roomOpt2': 'Cobalt Twin Deluxe (Rp 920.000)',
    'form.roomOpt3': 'Signature Corner King (Rp 1.150.000)',
    'form.roomOpt4': 'Nirmala Grand Suite (Rp 1.650.000)',
    'form.checkin': 'Rencana Check-in',
    'form.nights': 'Jumlah Malam',
    'form.notes': 'Catatan Tambahan',
    'form.notesPh': 'Permintaan ranjang, sarapan, atau jam kedatangan...',
    'form.submit': 'Buat Ringkasan & Kirim WA',
    'form.errRequired': 'Mohon lengkapi nama lengkap dan nomor WhatsApp terlebih dahulu.',
    'form.okTitle': 'Ringkasan permintaan reservasi siap dikirim:',
    'form.okBtn': 'Lanjutkan ke WhatsApp',

    /* Footer */
    'footer.desc': 'Hotel butik modern bergaya ceria-rapi dengan fasilitas lengkap untuk istirahat, santap hangat, dan pertemuan skala kecil.',
    'footer.col1': 'Navigasi Utama',
    'footer.col2': 'Layanan & Fasilitas',
    'footer.col3': 'Hubungi Kami',
    'footer.copy': '© 2026 Nirmala Inn. Website demo portofolio (D075 · Signature Web Basic). Seluruh data bersifat contoh.',

    /* Page 02: Tentang Hotel */
    'about.tag': '02 · Tentang Hotel',
    'about.title': 'Hospitality yang ringan, rapi, dan penuh <em>perhatian kecil.</em>',
    'about.lead': 'Lahir sebagai konsep hotel kota modern di Bandung, Nirmala Inn menghadirkan keseimbangan antara warna yang segar, ketenangan ruang tidur, dan kemudahan layanan.',
    'about.storyTag': 'Cerita Properti',
    'about.storyTitle': 'Dirancang untuk tamu yang menghargai waktu istirahat tanpa kerumitan.',
    'about.storyP1': 'Setiap sudut Nirmala Inn mengutamakan pencahayaan alami, alur jalan yang jelas, dan kenyamanan akustik. Area lobi terbuka terhubung langsung dengan kolam refleksi agar tamu langsung merasa tenang begitu tiba.',
    'about.storyP2': 'Kami membagi pengalaman menginap ke dalam modul yang mudah dipilih: tidur berkualitas di 4 kategori kamar, bersantap lokal di Biru Bistro, relaksasi Nala Spa, serta ruang diskusi kecil untuk tim kreatif.',
    'about.v1Title': 'Visi',
    'about.v1Desc': 'Menjadi pilihan akomodasi kota berkarakter yang memadukan estetika modernis dengan kehangatan khas Indonesia.',
    'about.v2Title': 'Misi',
    'about.v2Desc': 'Menjaga kebersihan kamar tanpa kompromi, menyajikan makanan jujur, dan memberikan komunikasi reservasi yang cepat.',
    'about.v3Title': 'Nilai Utama',
    'about.v3Desc': 'Kejelasan informasi, keramahan tulus, kenyamanan fungsional, serta kepedulian terhadap lingkungan sekitar.',
    'about.locTag': 'Keunggulan Lokasi (Demo)',
    'about.locTitle': 'Akses mudah ke kuliner, kampus, dan pusat kota Bandung.',
    'about.loc1': '± 10 menit ke kawasan kuliner & kafe Setiabudi (contoh)',
    'about.loc2': '± 15 menit ke pusat perbelanjaan Cihampelas (contoh)',
    'about.loc3': '± 25 menit menuju Stasiun Bandung (contoh)',

    /* Page 03: Tipe Kamar */
    'rooms.tag': '03 · Tipe Kamar',
    'rooms.title': 'Pilih ruang menginap sesuai <em>gaya perjalanan Anda.</em>',
    'rooms.lead': 'Gunakan filter kapasitas di bawah untuk menyaring kamar, atau buka halaman detail untuk simulasi estimasi menginap.',
    'rooms.fAll': 'Semua Kamar (4)',
    'rooms.fKing': 'Ranjang King',
    'rooms.fTwin': 'Twin / Grup',
    'rooms.fSuite': 'Suite Luas',
    'rooms.compareTag': 'Ringkasan Cepat',
    'rooms.compareTitle': 'Seluruh kategori kamar sudah termasuk Wi-Fi cepat, air mineral, dan akses kolam renang.',

    /* Page 04: Detail Kamar */
    'detail.tag': '04 · Detail Kamar',
    'detail.title': 'Tinjau fasilitas, kebijakan, dan <em>estimasi menginap.</em>',
    'detail.lead': 'Pilih salah satu kategori kamar di bawah untuk melihat spesifikasi lengkap, foto besar, serta simulasi tambahan opsional (frontend demo).',
    'detail.specSize': 'Luas',
    'detail.specGuest': 'Kapasitas',
    'detail.specBed': 'Tempat Tidur',
    'detail.specView': 'Pemandangan',
    'detail.amenTitle': 'Fasilitas Utama Kamar',
    'detail.polTitle': 'Kebijakan Menginap (Contoh)',
    'detail.simTitle': 'Simulasi Estimasi Menginap (Demo)',
    'detail.nightsLabel': 'Durasi Menginap',
    'detail.nightUnit': 'malam',
    'detail.addonTitle': 'Tambahan Opsional',
    'detail.addonBreakfast': 'Sarapan di Biru Bistro (+Rp 120.000/malam)',
    'detail.addonSpa': 'Voucher Nala Spa 60 mnt (+Rp 280.000)',
    'detail.addonTransfer': 'Antar-jemput stasiun (+Rp 180.000)',
    'detail.estLabel': 'Estimasi Total (Contoh)',
    'detail.estSub': 'Bukan tagihan resmi · Konfirmasi ketersediaan via WhatsApp.',
    'detail.estCta': 'Konfirmasi Kamar via WA',

    /* Page 05: Fasilitas Hotel */
    'fac.tag': '05 · Fasilitas Hotel',
    'fac.title': 'Ruang rekreasi, kebugaran, dan <em>pertemuan dalam satu atap.</em>',
    'fac.lead': 'Saring fasilitas menurut kebutuhan Anda selama menginap di Nirmala Inn. Klik foto untuk memperbesar tampilan.',
    'fac.fAll': 'Semua Fasilitas',
    'fac.fWellness': 'Kolam, Spa & Gym',
    'fac.fDining': 'Restoran',
    'fac.fWork': 'Acara & Parkir',
    'fac.meetTitle': 'Ruang Pertemuan Kota (Boardroom)',
    'fac.meetDesc': 'Ruang rapat terang dengan meja kayu solid, TV presentasi, Wi-Fi khusus, dan layanan rehat kopi untuk hingga 12 peserta.',
    'fac.meetMeta': 'Kapasitas hingga 12 tamu · Reservasi H-2',
    'fac.parkTitle': 'Parkir Tamu & Resepsionis 24 Jam',
    'fac.parkDesc': 'Area parkir beratap dengan pengawasan keamanan serta tim front desk yang siap membantu kebutuhan check-in larut malam.',
    'fac.parkMeta': 'Gratis untuk tamu menginap · 24 Jam',

    /* Page 06: Restoran & Dining */
    'dining.tag': '06 · Restoran & Dining',
    'dining.title': 'Rasa lokal yang ringan dan <em>kopi pagi yang hangat.</em>',
    'dining.lead': 'Biru Bistro & Resto melayani sarapan, makan siang, makan malam, serta layanan kamar 24 jam dengan bahan segar pilihan.',
    'dining.tabBreakfast': 'Sarapan',
    'dining.tabLunch': 'Makan Siang',
    'dining.tabDinner': 'Makan Malam & Minuman',
    'dining.rsTag': 'Layanan Kamar 24 Jam',
    'dining.rsTitle': 'Ingin bersantap langsung di kamar?',
    'dining.rsDesc': 'Pesan menu pilihan langsung ke kamar Anda tanpa keluar dari kenyamanan selimut. Tersedia sepanjang hari dengan biaya layanan standar (contoh).',
    'dining.rsCta': 'Reservasi Meja via WA',
    'dining.hoursTitle': 'Jam Layanan (Contoh)',
    'dining.hours1': 'Sarapan: 06.30 – 10.00 WIB',
    'dining.hours2': 'Makan Siang: 11.30 – 15.00 WIB',
    'dining.hours3': 'Makan Malam: 17.30 – 22.30 WIB',
    'dining.hours4': 'Room Service: 24 Jam Nonstop',

    /* Page 07: Paket Menginap */
    'pkg.tag': '07 · Paket Menginap',
    'pkg.title': 'Pilihan paket menginap untuk <em>berbagai momen Anda.</em>',
    'pkg.lead': 'Seluruh harga, periode berlaku, dan ketentuan paket di halaman ini bersifat contoh demo untuk menunjukkan struktur penawaran hotel.',
    'pkg.p1Tag': 'Akhir Pekan',
    'pkg.p1Title': 'Weekend Cobalt Escape',
    'pkg.p1Price': 'Rp 1.690.000 / 2 malam',
    'pkg.p1Period': 'Berlaku Jumat – Minggu (Contoh)',
    'pkg.p1B1': '2 malam di Skyline Deluxe King',
    'pkg.p1B2': 'Sarapan harian untuk 2 tamu',
    'pkg.p1B3': 'Late check-out hingga 14.00 (sesuai ketersediaan)',
    'pkg.p1B4': 'Minuman sambutan di teras kolam',

    'pkg.p2Tag': 'Bisnis',
    'pkg.p2Title': 'Work & Rest Stay',
    'pkg.p2Price': 'Rp 980.000 / malam',
    'pkg.p2Period': 'Berlaku Senin – Kamis (Contoh)',
    'pkg.p2B1': 'Menginap di Signature Corner King',
    'pkg.p2B2': 'Akses prioritas Wi-Fi & meja kerja tenang',
    'pkg.p2B3': 'Sarapan & voucher kopi sore Biru Bistro',
    'pkg.p2B4': 'Gratis setrika 2 potong pakaian',

    'pkg.p3Tag': 'Keluarga & Sahabat',
    'pkg.p3Title': 'Twin & Dine Getaway',
    'pkg.p3Price': 'Rp 1.180.000 / malam',
    'pkg.p3Period': 'Berlaku sepanjang bulan (Contoh)',
    'pkg.p3B1': 'Menginap di Cobalt Twin Deluxe',
    'pkg.p3B2': 'Kredit makan malam Rp 150.000 di Biru Bistro',
    'pkg.p3B3': 'Akses kolam renang & studio kebugaran',
    'pkg.p3B4': 'Gratis parkir tamu & air mineral tambahan',

    'pkg.p4Tag': 'Relaksasi',
    'pkg.p4Title': 'Suite & Spa Retreat',
    'pkg.p4Price': 'Rp 2.090.000 / malam',
    'pkg.p4Period': 'Reservasi minimal H-2 (Contoh)',
    'pkg.p4B1': 'Menginap di Nirmala Grand Suite 54 m²',
    'pkg.p4B2': 'Sesi pijat Nala Spa 60 menit untuk 2 tamu',
    'pkg.p4B3': 'Sarapan untuk 2 tamu & buah sambutan',
    'pkg.p4B4': 'Check-in ekspres di meja resepsionis',
    'pkg.termsTag': 'Syarat & Ketentuan (Contoh)',
    'pkg.termsDesc': 'Seluruh paket tunduk pada ketersediaan kamar, tidak dapat digabung dengan promo lain, dan harga belum termasuk pajak & biaya layanan yang berlaku.',

    /* Page 08: Pengalaman & Aktivitas */
    'exp.tag': '08 · Pengalaman & Aktivitas',
    'exp.title': 'Aktivitas santai di hotel hingga <em>jelajah sekitar Bandung.</em>',
    'exp.lead': 'Temukan agenda ringan selama menginap, layanan tambahan atas permintaan, serta panduan singkat tempat menarik di sekitar properti.',
    'exp.in1Tag': 'Dalam Properti',
    'exp.in1Title': 'Berenang Senja & Santai Teras',
    'exp.in1Desc': 'Nikmati lampu kolam biru kobalt setiap pukul 17.30 dengan musik akustik ringan di akhir pekan.',
    'exp.in2Tag': 'Kebugaran',
    'exp.in2Title': 'Morning Stretch & Sesi Gym',
    'exp.in2Desc': 'Mulai pagi di studio kebugaran terang sebelum menikmati sarapan hangat di Biru Bistro.',
    'exp.in3Tag': 'Sekitar Hotel (Contoh)',
    'exp.in3Title': 'Jalur Kuliner & Galeri Seni',
    'exp.in3Desc': 'Tim resepsionis dengan senang hati merekomendasikan kafe lokal, kedai kopi, dan spot foto favorit di area Setiabudi.',
    'exp.in4Tag': 'Layanan Tambahan',
    'exp.in4Title': 'Antar-Jemput & Dekorasi Momen',
    'exp.in4Desc': 'Tersedia penjemputan stasiun, layanan laundry cepat, serta penyiapan kejutan ulang tahun sederhana atas permintaan.',
    'faq.tag': 'Pertanyaan Umum',
    'faq.title': 'Hal yang sering ditanyakan <em>tamu kami.</em>',
    'faq.q1': 'Jam berapa waktu check-in dan check-out di Nirmala Inn?',
    'faq.a1': 'Waktu check-in dimulai pukul 14.00 WIB dan check-out paling lambat pukul 12.00 WIB. Penitipan barang sebelum check-in tersedia di resepsionis.',
    'faq.q2': 'Apakah tarif kamar sudah termasuk sarapan?',
    'faq.a2': 'Untuk Nirmala Grand Suite dan paket tertentu sudah termasuk sarapan 2 tamu. Tipe lain dapat menambahkan sarapan saat konfirmasi reservasi.',
    'faq.q3': 'Apakah tersedia parkir kendaraan pribadi?',
    'faq.a3': 'Ya, tersedia area parkir tamu gratis dengan pengawasan keamanan 24 jam selama masa menginap (kapasitas contoh).',
    'faq.q4': 'Bagaimana cara melakukan reservasi dari website demo ini?',
    'faq.a4': 'Website ini merupakan demo frontend tanpa pembayaran otomatis. Gunakan formulir kontak atau tombol WhatsApp untuk mengirim permintaan ketersediaan.'
  },
  en: {
    'brand.sub': 'Hotel & Accommodation',
    'ui.demoBadge': 'Portfolio Demo · Sample Data',
    'ui.bookBtn': 'Book a Stay',
    'ui.exploreRooms': 'Explore Rooms',
    'ui.viewDetail': 'Room Details',
    'ui.inquireWa': 'Ask on WhatsApp',
    'ui.perNight': 'From / Night',
    'ui.openGallery': 'Enlarge Photo',
    'ui.close': 'Close',
    'ui.prev': 'Previous',
    'ui.next': 'Next',
    'ui.skip': 'Skip to main content',
    'ui.backToTop': 'Back to top',
    'ui.waFloat': 'Book via WA',
    'ui.all': 'All',
    'ui.demoPriceNote': 'All rates, schedules, reviews, and policies shown are portfolio demo data.',

    /* Nav */
    'nav.home': 'Home',
    'nav.rooms': 'Rooms',
    'nav.rooms.types': 'Room Types',
    'nav.rooms.detail': 'Room Details',
    'nav.facilities': 'Facilities',
    'nav.facilities.hotel': 'Hotel Facilities',
    'nav.facilities.dining': 'Restaurant & Dining',
    'nav.packages': 'Packages',
    'nav.explore': 'Explore',
    'nav.explore.about': 'About Hotel',
    'nav.explore.exp': 'Experiences & Activities',
    'nav.contact': 'Contact',
    'nav.openMenu': 'Open navigation menu',
    'nav.closeMenu': 'Close navigation menu',
    'nav.breadcrumbHome': 'Home',

    /* Home Hero Bento */
    'hero.badge': 'Boutique Hotel · Bandung (Demo)',
    'hero.title': 'Warm city stays set to a <em>calmer rhythm.</em>',
    'hero.lead': 'Nirmala Inn pairs crisp modern guestrooms, a cobalt evening pool, seasonal bistro dining, and a 24-hour front desk for effortless business trips and weekend escapes.',
    'hero.ctaPrimary': 'Explore Room Types',
    'hero.ctaSecondary': 'Inquire on WhatsApp',
    'hero.pill1': 'Check-in 2:00 PM',
    'hero.pill2': 'Free Fast Wi-Fi',
    'hero.pill3': 'Guest Parking',
    'hero.photoTag': 'Main Pavilion · Dusk',
    'hero.photoSub': 'Reflecting pool and 24-hour open lobby terrace.',
    'hero.stat1Tag': 'Rooms & Suites',
    'hero.stat1Val': '4 Types',
    'hero.stat1Desc': 'From 28 m² Skyline Deluxe to the 54 m² Nirmala Grand Suite (sample).',
    'hero.stat2Tag': 'Sample Rate From',
    'hero.stat2Val': 'IDR 850k',
    'hero.stat2Desc': 'Reference nightly rate before tax & service. Confirm via WhatsApp.',
    'hero.stat3Tag': 'Core Amenities',
    'hero.stat3Val': '6 Zones',
    'hero.stat3Desc': 'Pool, bistro dining, spa, fitness studio, boardroom, and parking.',

    /* Home Sections */
    'home.roomsTag': 'Room Highlights',
    'home.roomsTitle': 'Four room categories shaped for <em>restful nights.</em>',
    'home.roomsLead': 'Choose the layout that fits your travel group and pace. Open any card for detailed specs or tap the photo to enlarge.',
    'home.seeAllRooms': 'All Room Types',

    'home.facTag': 'Facility Presentation',
    'home.facTitle': 'Every stay essential in one <em>thoughtful property.</em>',
    'home.facLead': 'Take an evening dip by the lounge terrace, dine at Biru Bistro, or recharge at our wellness spa and sunlit fitness studio.',
    'home.seeAllFac': 'View All Facilities',

    'home.facPoolTitle': 'Evening Pool & Lounge Terrace',
    'home.facPoolDesc': 'Cobalt-tiled outdoor pool designed for morning laps and calm twilight lounging.',
    'home.facPoolMeta': 'Open 06:00 – 21:00',

    'home.facRestoTitle': 'Biru Bistro & Resto',
    'home.facRestoDesc': 'Fresh morning spreads, locally roasted coffee, and relaxed evening plates.',
    'home.facRestoMeta': '06:30 – 22:30',

    'home.facSpaTitle': 'Nala Wellness Spa',
    'home.facSpaDesc': 'Aromatherapy oil massages and soothing body rituals to unwind.',
    'home.facSpaMeta': '09:00 – 21:00',

    'home.facGymTitle': 'Fitness Studio',
    'home.facGymDesc': 'Free weights, stretch area, and natural daylight windows.',
    'home.facGymMeta': 'Open 24 Hours',

    'home.pkgBannerTag': 'Stay Packages (Sample)',
    'home.pkgBannerTitle': 'Stretch your trip with <em>curated stay bundles.</em>',
    'home.pkgBannerDesc': 'Enjoy daily breakfast for two, dining credits, or priority late check-out across four weekend and weekday packages.',
    'home.pkgBannerCta': 'Explore Stay Packages',

    'home.galTag': 'Interactive Gallery',
    'home.galTitle': 'Inside moments around <em>Nirmala Inn.</em>',
    'home.galLead': 'Click any photograph to open the full-screen Lightbox with keyboard navigation.',

    'home.revTag': 'Guest Notes (Sample)',
    'home.revTitle': 'Short reflections from <em>recent guests.</em>',
    'home.rev1Text': '“Spotless, quiet rooms and a gorgeous evening pool. Check-in took barely two minutes.”',
    'home.rev1Name': 'Raka Pratama',
    'home.rev1Role': 'Business Guest · Sample',
    'home.rev2Text': '“Stayed in the Cobalt Twin with two friends. Super roomy beds and a really fresh breakfast spread.”',
    'home.rev2Name': 'Siti Rahmawati',
    'home.rev2Role': 'Weekend Escape · Sample',
    'home.rev3Text': '“The bright skyline boardroom made our small team workshop feel focused all day long.”',
    'home.rev3Name': 'Dimas Kurniawan',
    'home.rev3Role': 'Workshop Host · Sample',

    /* Contact */
    'contact.tag': 'Contact & Location',
    'contact.title': 'Ready to plan your <em>upcoming stay.</em>',
    'contact.lead': 'Send a booking inquiry using the demo form beside us or chat directly with our front desk via WhatsApp.',
    'contact.addrLabel': 'Address (Demo)',
    'contact.addrVal': 'Jl. Setiabudi No. 88, Bandung, West Java 40141',
    'contact.phoneLabel': 'Phone & WhatsApp (Demo)',
    'contact.emailLabel': 'Reservations Email (Demo)',
    'contact.hoursLabel': 'Operating Hours',
    'contact.hoursVal': '24-Hour Front Desk · Check-in 2:00 PM · Check-out 12:00 PM',
    'contact.mapTitle': 'Demo location map for Nirmala Inn in Setiabudi, Bandung',

    'form.title': 'Booking Inquiry Form (Demo)',
    'form.note': 'This form runs purely in the browser (no database or live payment gateway) and prepares a ready-to-send WhatsApp summary.',
    'form.name': 'Full Name',
    'form.namePh': 'e.g. Budi Santoso',
    'form.phone': 'WhatsApp Number',
    'form.phonePh': 'e.g. +62 812xxxxxxx',
    'form.room': 'Preferred Room Type',
    'form.roomOpt1': 'Skyline Deluxe King (IDR 850,000)',
    'form.roomOpt2': 'Cobalt Twin Deluxe (IDR 920,000)',
    'form.roomOpt3': 'Signature Corner King (IDR 1,150,000)',
    'form.roomOpt4': 'Nirmala Grand Suite (IDR 1,650,000)',
    'form.checkin': 'Target Check-in',
    'form.nights': 'Number of Nights',
    'form.notes': 'Additional Notes',
    'form.notesPh': 'Bed preference, breakfast request, or arrival time...',
    'form.submit': 'Create Summary & Open WA',
    'form.errRequired': 'Please enter your full name and WhatsApp number first.',
    'form.okTitle': 'Your booking inquiry summary is ready:',
    'form.okBtn': 'Continue to WhatsApp',

    /* Footer */
    'footer.desc': 'A bright, modern boutique hotel featuring complete amenities for rest, casual dining, and intimate meetings.',
    'footer.col1': 'Main Navigation',
    'footer.col2': 'Rooms & Facilities',
    'footer.col3': 'Contact Us',
    'footer.copy': '© 2026 Nirmala Inn. Portfolio demo website (D075 · Signature Web Basic). All data is illustrative.',

    /* Page 02: About */
    'about.tag': '02 · About Hotel',
    'about.title': 'Hospitality that feels light, tidy, and <em>genuinely attentive.</em>',
    'about.lead': 'Conceived as a modern city hotel in Bandung, Nirmala Inn balances crisp modular color with calm guestrooms and effortless service.',
    'about.storyTag': 'Property Story',
    'about.storyTitle': 'Built for travelers who value calm sleep without unnecessary fuss.',
    'about.storyP1': 'Every corner favors natural daylight, clear circulation, and acoustic ease. An open-air lobby connects directly to the reflecting pool so guests immediately feel at ease upon arrival.',
    'about.storyP2': 'We organize the stay experience into simple choices: four restful room categories, casual dining at Biru Bistro, restorative Nala Spa sessions, and a bright small-group boardroom.',
    'about.v1Title': 'Vision',
    'about.v1Desc': 'To stand out as a spirited urban hotel combining playful modernism with authentic Indonesian warmth.',
    'about.v2Title': 'Mission',
    'about.v2Desc': 'Deliver spotless rooms, honest seasonal food, and responsive reservation communication every single day.',
    'about.v3Title': 'Core Values',
    'about.v3Desc': 'Clarity in detail, sincere hospitality, functional comfort, and respect for our surrounding neighborhood.',
    'about.locTag': 'Location Highlights (Demo)',
    'about.locTitle': 'Easy reach to dining, campuses, and central Bandung.',
    'about.loc1': '± 10 mins to Setiabudi dining & cafes (sample)',
    'about.loc2': '± 15 mins to Cihampelas shopping corridor (sample)',
    'about.loc3': '± 25 mins to Bandung Train Station (sample)',

    /* Page 03: Rooms */
    'rooms.tag': '03 · Room Types',
    'rooms.title': 'Pick a space tailored to <em>your travel rhythm.</em>',
    'rooms.lead': 'Use the category pills below to filter rooms, or open the interactive detail page for a quick stay estimate.',
    'rooms.fAll': 'All Rooms (4)',
    'rooms.fKing': 'King Bed',
    'rooms.fTwin': 'Twin / Group',
    'rooms.fSuite': 'Spacious Suite',
    'rooms.compareTag': 'Quick Summary',
    'rooms.compareTitle': 'Every room category includes fast Wi-Fi, bottled water, and pool access.',

    /* Page 04: Room Details */
    'detail.tag': '04 · Room Details',
    'detail.title': 'Review room specs, policies, and <em>stay estimates.</em>',
    'detail.lead': 'Select any room category below to inspect amenities, view larger imagery, and test optional add-ons (frontend demo).',
    'detail.specSize': 'Area',
    'detail.specGuest': 'Capacity',
    'detail.specBed': 'Bedding',
    'detail.specView': 'View',
    'detail.amenTitle': 'Key Room Amenities',
    'detail.polTitle': 'Stay Policies (Sample)',
    'detail.simTitle': 'Quick Stay Estimator (Demo)',
    'detail.nightsLabel': 'Length of Stay',
    'detail.nightUnit': 'night(s)',
    'detail.addonTitle': 'Optional Add-ons',
    'detail.addonBreakfast': 'Biru Bistro Breakfast (+IDR 120,000/night)',
    'detail.addonSpa': '60-min Nala Spa Voucher (+IDR 280,000)',
    'detail.addonTransfer': 'Station Transfer (+IDR 180,000)',
    'detail.estLabel': 'Estimated Total (Sample)',
    'detail.estSub': 'Not a binding invoice · Confirm live availability via WhatsApp.',
    'detail.estCta': 'Confirm Room via WA',

    /* Page 05: Facilities */
    'fac.tag': '05 · Hotel Facilities',
    'fac.title': 'Leisure, wellness, and meetings <em>under one roof.</em>',
    'fac.lead': 'Filter amenities by how you plan to spend your stay at Nirmala Inn. Click any photo to inspect it full-screen.',
    'fac.fAll': 'All Facilities',
    'fac.fWellness': 'Pool, Spa & Gym',
    'fac.fDining': 'Dining',
    'fac.fWork': 'Events & Parking',
    'fac.meetTitle': 'Skyline Boardroom',
    'fac.meetDesc': 'Sunlit meeting room featuring a solid wood table, presentation display, dedicated Wi-Fi, and coffee breaks for up to 12 guests.',
    'fac.meetMeta': 'Up to 12 guests · Reserve 2 days ahead',
    'fac.parkTitle': 'Guest Parking & 24-Hour Desk',
    'fac.parkDesc': 'Covered on-site parking with security monitoring plus a front desk ready for late-night arrivals.',
    'fac.parkMeta': 'Complimentary for guests · 24 Hours',

    /* Page 06: Dining */
    'dining.tag': '06 · Restaurant & Dining',
    'dining.title': 'Bright local flavors and <em>warm morning coffee.</em>',
    'dining.lead': 'Biru Bistro & Resto serves breakfast, lunch, dinner, and 24-hour in-room dining prepared with fresh seasonal ingredients.',
    'dining.tabBreakfast': 'Breakfast',
    'dining.tabLunch': 'Lunch',
    'dining.tabDinner': 'Dinner & Drinks',
    'dining.rsTag': '24-Hour Room Service',
    'dining.rsTitle': 'Prefer dining in your room?',
    'dining.rsDesc': 'Order selected plates straight to your door without leaving the comfort of your bed. Available around the clock (sample service fee applies).',
    'dining.rsCta': 'Reserve a Table via WA',
    'dining.hoursTitle': 'Service Hours (Sample)',
    'dining.hours1': 'Breakfast: 06:30 – 10:00 WIB',
    'dining.hours2': 'Lunch: 11:30 – 15:00 WIB',
    'dining.hours3': 'Dinner: 17:30 – 22:30 WIB',
    'dining.hours4': 'Room Service: 24 Hours Daily',

    /* Page 07: Packages */
    'pkg.tag': '07 · Stay Packages',
    'pkg.title': 'Curated stay offers for <em>every kind of getaway.</em>',
    'pkg.lead': 'All rates, validity windows, and inclusions on this page serve as sample demo data illustrating hotel offer presentations.',
    'pkg.p1Tag': 'Weekend',
    'pkg.p1Title': 'Weekend Cobalt Escape',
    'pkg.p1Price': 'IDR 1,690,000 / 2 nights',
    'pkg.p1Period': 'Valid Fri – Sun (Sample)',
    'pkg.p1B1': '2 nights in Skyline Deluxe King',
    'pkg.p1B2': 'Daily breakfast for 2 guests',
    'pkg.p1B3': 'Late check-out until 2:00 PM (subject to availability)',
    'pkg.p1B4': 'Welcome drink by the pool terrace',

    'pkg.p2Tag': 'Business',
    'pkg.p2Title': 'Work & Rest Stay',
    'pkg.p2Price': 'IDR 980,000 / night',
    'pkg.p2Period': 'Valid Mon – Thu (Sample)',
    'pkg.p2B1': 'Stay in Signature Corner King',
    'pkg.p2B2': 'Priority Wi-Fi & quiet work desk',
    'pkg.p2B3': 'Breakfast & afternoon coffee voucher',
    'pkg.p2B4': 'Complimentary pressing for 2 garments',

    'pkg.p3Tag': 'Friends & Family',
    'pkg.p3Title': 'Twin & Dine Getaway',
    'pkg.p3Price': 'IDR 1,180,000 / night',
    'pkg.p3Period': 'Available all month (Sample)',
    'pkg.p3B1': 'Stay in Cobalt Twin Deluxe',
    'pkg.p3B2': 'IDR 150,000 dinner credit at Biru Bistro',
    'pkg.p3B3': 'Pool & fitness studio access',
    'pkg.p3B4': 'Free parking & extra bottled water',

    'pkg.p4Tag': 'Wellness',
    'pkg.p4Title': 'Suite & Spa Retreat',
    'pkg.p4Price': 'IDR 2,090,000 / night',
    'pkg.p4Period': 'Book 2 days prior (Sample)',
    'pkg.p4B1': 'Stay in the 54 m² Nirmala Grand Suite',
    'pkg.p4B2': '60-minute Nala Spa massage for 2 guests',
    'pkg.p4B3': 'Breakfast for 2 & welcome fruit plate',
    'pkg.p4B4': 'Express front-desk check-in',
    'pkg.termsTag': 'Terms & Conditions (Sample)',
    'pkg.termsDesc': 'Packages depend on room availability, cannot be combined with other offers, and exclude applicable local tax & service charges.',

    /* Page 08: Experiences */
    'exp.tag': '08 · Experiences & Activities',
    'exp.title': 'Slow hotel moments and <em>Bandung neighborhood picks.</em>',
    'exp.lead': 'Browse relaxing on-property routines, requestable add-ons, and a quick guide to favorite spots nearby.',
    'exp.in1Tag': 'On Property',
    'exp.in1Title': 'Twilight Swim & Terrace Lounge',
    'exp.in1Desc': 'Unwind beneath the lit cobalt pool starting at 5:30 PM with soft acoustic playlists on weekends.',
    'exp.in2Tag': 'Wellness',
    'exp.in2Title': 'Morning Stretch & Gym Hour',
    'exp.in2Desc': 'Kick off the morning inside the sunlit fitness studio right before breakfast at Biru Bistro.',
    'exp.in3Tag': 'Nearby (Sample)',
    'exp.in3Title': 'Culinary Lane & Art Stops',
    'exp.in3Desc': 'Our front desk gladly shares local bakery pins, coffee roasters, and galleries around Setiabudi.',
    'exp.in4Tag': 'Extra Services',
    'exp.in4Title': 'Transfers & Moment Setup',
    'exp.in4Desc': 'Station pickup, express laundry, and simple birthday table setups can be arranged upon request.',
    'faq.tag': 'Common Questions',
    'faq.title': 'Things guests often <em>ask us first.</em>',
    'faq.q1': 'What are check-in and check-out times at Nirmala Inn?',
    'faq.a1': 'Check-in begins at 2:00 PM WIB and check-out is by 12:00 PM WIB. Early luggage drop-off is available at reception.',
    'faq.q2': 'Is breakfast included in the room rate?',
    'faq.a2': 'Nirmala Grand Suite and select stay packages include breakfast for 2 guests. Other rooms can add breakfast when confirming.',
    'faq.q3': 'Do you provide on-site guest parking?',
    'faq.a3': 'Yes, complimentary guest parking with 24-hour security monitoring is available during your stay (sample capacity).',
    'faq.q4': 'How do I book from this demo website?',
    'faq.a4': 'This is a frontend-only demo with no live payment system. Use the inquiry form or WhatsApp button to submit a room request.'
  }
};
