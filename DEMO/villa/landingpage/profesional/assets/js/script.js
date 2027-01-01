(function () {
  'use strict';

  var CONFIG = {
    whatsappNumber: '6281234567890',
    address: {
      id: 'Jl. Subak Sok Wayah No. 12, Ubud, Gianyar, Bali (Alamat Contoh)',
      en: '12 Subak Sok Wayah, Ubud, Gianyar, Bali, Indonesia (Sample Address)'
    }
  };

  var I18N = {
    skipToContent: { id: 'Loncat ke konten utama', en: 'Skip to main content' },
    navHome: { id: 'Beranda', en: 'Home' },
    navAbout: { id: 'Tentang', en: 'About' },
    navUnits: { id: 'Unit Villa', en: 'Villas' },
    navFac: { id: 'Fasilitas', en: 'Amenities' },
    navPkg: { id: 'Penawaran', en: 'Rates' },
    navGal: { id: 'Galeri', en: 'Gallery' },
    navFaq: { id: 'FAQ', en: 'FAQ' },
    navContact: { id: 'Reservasi ↗', en: 'Reserve ↗' },
    displayLang: { id: 'Bahasa', en: 'Language' },
    heroEyebrow: { id: 'UBUD, BALI · VILLA PRIVAT ARSITEKTURAL (CONTOH)', en: 'UBUD, BALI · ARCHITECTURAL PRIVATE VILLA (SAMPLE)' },
    heroTitle: { id: 'Ruang hening yang dirancang dari batu, kayu, dan cahaya.', en: 'Quiet architecture composed of stone, timber, and light.' },
    heroDesc: { id: 'Luma Villa menghadirkan tiga residen privat berkolam renang di tengah taman lumut yang sejuk—tempat beristirahat tanpa terburu-buru.', en: 'Luma Villa offers three private pool residences set inside serene moss gardens—crafted for unhurried rest.' },
    heroPrimaryBtn: { id: 'Cek Ketersediaan via WhatsApp ↗', en: 'Check Availability via WhatsApp ↗' },
    heroSecondaryBtn: { id: 'Jelajahi Unit Villa', en: 'Explore Residences' },
    heroSummary: { id: '3 Unit Privat · 145–410 m² · Ubud, Bali', en: '3 Private Residences · 145–410 m² · Ubud, Bali' },
    aboutKicker: { id: 'TENTANG LUMA VILLA · 01', en: 'ABOUT LUMA VILLA · 01' },
    aboutTitle: { id: 'Kemewahan yang tenang lahir dari proporsi ruang dan privasi yang dijaga.', en: 'Quiet luxury shaped by honest proportion and protected stillness.' },
    aboutP1: { id: 'Terletak di tepi jalur sawah tenang yang dapat ditempuh dengan berjalan kaki, Luma Villa dirancang memakai dinding plester kapur warna oat, rangka kayu jati espresso, serta batu alam lokal.', en: 'Tucked along a quiet rice-field footpath, Luma Villa combines warm oat lime plaster, espresso teak joinery, and regional limestone.' },
    visionTitle: { id: 'Visi', en: 'Vision' },
    visionText: { id: 'Menjadi tempat peristirahatan pilihan bagi pelancong yang menghargai ketenangan, desain berumur panjang, dan keramahtamahan tulus.', en: 'To remain a restorative sanctuary for travelers who value calm atmosphere and enduring architecture.' },
    missionTitle: { id: 'Misi', en: 'Mission' },
    m1: { id: 'Unit Privat', en: 'Private Units' },
    m2: { id: 'Luas Ruang m²', en: 'Area m²' },
    m3: { id: 'Skor (Contoh)', en: 'Rating (Sample)' },
    m4: { id: 'Layanan Host', en: 'Host Support' },
    unitsKicker: { id: 'TIPE VILLA & DETAIL UNIT · 02', en: 'VILLA UNITS & LAYOUT · 02' },
    unitsTitle: { id: 'Tiga skala ruang untuk pasangan, keluarga, maupun residen penuh.', en: 'Three spatial scales for couples, families, or full buyouts.' },
    facKicker: { id: 'FASILITAS & PENGALAMAN · 03', en: 'AMENITIES & EXPERIENCES · 03' },
    facTitle: { id: 'Detail ruang yang membuat masa inap terasa utuh.', en: 'Thoughtful architectural details across every corner.' },
    extraTitle: { id: 'Layanan Tambahan & Pengalaman Menginap', en: 'Bespoke Services & In-Villa Experiences' },
    pkgKicker: { id: 'PAKET & PENAWARAN KHUSUS · 04', en: 'PACKAGES & SPECIAL OFFERS · 04' },
    pkgTitle: { id: 'Pilihan masa inap dengan manfaat langsung.', en: 'Curated stay packages with transparent sample rates.' },
    pkgNote: { id: 'Seluruh harga di bawah merupakan tarif contoh (indikatif) untuk keperluan demo.', en: 'All rates shown below are illustrative sample figures for this demo.' },
    processKicker: { id: 'ALUR RESERVASI', en: 'RESERVATION FLOW' },
    processTitle: { id: 'Empat langkah pemesanan langsung tanpa perantara.', en: 'Four calm steps to book directly.' },
    galKicker: { id: 'GALERI VILLA · 05', en: 'ARCHITECTURAL GALLERY · 05' },
    galTitle: { id: 'Cahaya pagi, sudut batu, dan taman lumut.', en: 'Morning light, limestone edges, and moss courtyards.' },
    videoLabel: { id: 'CUPLIKAN VIDEO (MAKS. 2 EMBED RINGAN)', en: 'FILM GLIMPSES (MAX 2 LAZY EMBEDS)' },
    testiKicker: { id: 'ULASAN TAMU · 06', en: 'GUEST NOTES · 06' },
    testiNote: { id: 'Seluruh nama dan ulasan di bawah merupakan contoh untuk demo.', en: 'All guest names and reflections below are sample demo content.' },
    locKicker: { id: 'LOKASI & KEBIJAKAN · 07', en: 'LOCATION & POLICIES · 07' },
    locTitle: { id: 'Akses tenang di dekat pusat budaya Ubud.', en: 'Quietly placed minutes from Ubud’s cultural heart.' },
    policyTitle: { id: 'Panduan & Kebijakan Properti', en: 'House Guide & Policies' },
    faqKicker: { id: 'PERTANYAAN UMUM · 08', en: 'FREQUENTLY ASKED · 08' },
    faqTitle: { id: 'Informasi sebelum Anda tiba.', en: 'Helpful notes prior to arrival.' },
    ctaBandTitle: { id: 'Rencanakan waktu istirahat tenang Anda di Luma Villa.', en: 'Reserve your quiet retreat at Luma Villa.' },
    ctaBandDesc: { id: 'Hubungi tim host kami untuk memeriksa tanggal kosong, menyesuaikan kebutuhan keluarga, atau meminta penawaran residen penuh.', en: 'Reach our host team directly to confirm dates or request a full-estate quote.' },
    ctaBandBtn: { id: 'Hubungi Host via WhatsApp ↗', en: 'Message Host on WhatsApp ↗' },
    contactKicker: { id: 'KONTAK & RESERVASI', en: 'CONTACT & RESERVATION' },
    contactTitle: { id: 'Kirim pertanyaan tanggal menginap Anda.', en: 'Send your stay inquiry.' },
    lblName: { id: 'Nama Lengkap *', en: 'Full Name *' },
    lblPhone: { id: 'Nomor WhatsApp *', en: 'WhatsApp Number *' },
    lblEmail: { id: 'Email (Opsional)', en: 'Email (Optional)' },
    lblUnit: { id: 'Pilihan Unit / Paket', en: 'Preferred Unit / Package' },
    lblCheckin: { id: 'Rencana Check-in', en: 'Preferred Check-in' },
    lblGuests: { id: 'Jumlah Tamu *', en: 'Guest Count *' },
    lblNotes: { id: 'Catatan / Layanan Tambahan', en: 'Notes / Special Requests' },
    lblSubmit: { id: 'Kirim Permintaan via WhatsApp ↗', en: 'Send Inquiry via WhatsApp ↗' },
    formHint: { id: 'Validasi lokal · diteruskan ke WhatsApp.', en: 'Browser validated · sent via WhatsApp.' },
    footerTag: { id: 'Residen privat berarsitektur tenang di Ubud dengan kolam batu alam, taman lumut, dan layanan personal.', en: 'Quiet architectural pool residences in Ubud shaped from natural stone and moss gardens.' },
    footerNav: { id: 'Navigasi', en: 'Navigation' },
    footerExp: { id: 'Jelajahi', en: 'Explore' },
    footerContact: { id: 'Kontak Contoh', en: 'Sample Contact' },
    footerRights: { id: '© 2026 Luma Villa. Seluruh tarif, ulasan, alamat, dan legalitas merupakan contoh demo.', en: '© 2026 Luma Villa. All rates, reviews, address, and legal details are sample demo content.' },
    backToTop: { id: 'Kembali ke atas ↑', en: 'Back to top ↑' }
  };

  var MISSIONS = {
    id: ['Menjaga kualitas arsitektur, kebersihan, dan privasi di setiap unit.', 'Menyajikan informasi tarif dan ketentuan secara terbuka sejak awal.', 'Mendukung bahan lokal, kuliner musiman, dan pengrajin daerah.'],
    en: ['Preserve architectural craft, cleanliness, and privacy across every residence.', 'Share transparent rates and booking terms from the very first inquiry.', 'Champion local materials, seasonal produce, and regional artisans.']
  };

  var UNITS = [
    { id: '1br', cat: 'couple', code: 'UNIT 01', area: '145 m²', guests: { id: '2 Tamu', en: '2 Guests' }, beds: { id: '1 Kamar Tidur', en: '1 Bedroom' }, pool: { id: 'Kolam 8 × 3 m', en: 'Pool 8 × 3 m' }, rate: { id: 'Rp2.850.000', en: 'IDR 2,850,000' }, unit: { id: '/ malam (contoh)', en: '/ night (sample)' }, img: 'assets/images/unit-one-bedroom.webp', name: { id: 'Suite Halaman 1 Kamar', en: 'One-Bedroom Courtyard Suite' }, summary: { id: 'Ruang hening bagi pasangan dengan ranjang kayu espresso, pintu kisi jati, dan halaman lumut privat.', en: 'A quiet sanctuary for couples framed with espresso timber and a walled moss garden.' }, layout: { id: ['Kamar king linen alami', 'Kamar mandi taman batu', 'Pantry & ruang duduk', 'Teras kolam privat'], en: ['King linen bedroom', 'Walled stone garden bath', 'Pantry & reading lounge', 'Private pool deck'] }, amenities: { id: ['Wi-Fi & meja kerja kayu', 'AC & kipas senyap', 'Kopi pour-over & teh lokal', 'Amenitas botani'], en: ['Wi-Fi & timber desk', 'AC & silent fan', 'Pour-over coffee bar', 'Botanical amenities'] } },
    { id: '2br', cat: 'family', code: 'UNIT 02', area: '260 m²', guests: { id: '4 Tamu', en: '4 Guests' }, beds: { id: '2 Kamar Tidur', en: '2 Bedrooms' }, pool: { id: 'Kolam 12 × 4 m', en: 'Pool 12 × 4 m' }, rate: { id: 'Rp4.650.000', en: 'IDR 4,650,000' }, unit: { id: '/ malam (contoh)', en: '/ night (sample)' }, img: 'assets/images/unit-two-bedroom.webp', name: { id: 'Paviliun Taman 2 Kamar', en: 'Two-Bedroom Garden Pavilion' }, summary: { id: 'Paviliun terbuka berlantai travertine yang menghubungkan ruang keluarga dan kolam panjang.', en: 'An open-air travertine living pavilion linking two separated suites across a lap pool.' }, layout: { id: ['2 suite berjauhan', 'Ruang keluarga terbuka', 'Dapur & meja 6 kursi', 'Taman rumput teduh'], en: ['2 separated suites', 'Open-air living room', 'Kitchen & 6-seat table', 'Shaded garden lawn'] }, amenities: { id: ['Area kolam dangkal anak', 'Smart TV tersembunyi', 'Housekeeping harian', 'Perlengkapan bayi opsional'], en: ['Shallow family pool shelf', 'Discreet smart TV', 'Daily housekeeping', 'Baby crib on request'] } },
    { id: '3br', cat: 'group', code: 'UNIT 03', area: '410 m²', guests: { id: '6 – 8 Tamu', en: '6 – 8 Guests' }, beds: { id: '3 Kamar Tidur', en: '3 Bedrooms' }, pool: { id: 'Kolam 15 × 4,5 m', en: 'Pool 15 × 4.5 m' }, rate: { id: 'Rp6.900.000', en: 'IDR 6,900,000' }, unit: { id: '/ malam (contoh)', en: '/ night (sample)' }, img: 'assets/images/hero-villa-pool.webp', name: { id: 'Residen Luma 3 Kamar', en: 'Three-Bedroom Luma Residence' }, summary: { id: 'Akses eksklusif keseluruhan kompleks untuk keluarga besar maupun pertemuan tenang.', en: 'Exclusive buyout of the complete residence for extended families or intimate gatherings.' }, layout: { id: ['3 suite akses taman', 'Dapur pulau batu oat', 'Ruang baca & teras senja', 'Parkir privat 2 mobil'], en: ['3 garden master suites', 'Oat-stone kitchen island', 'Study & dusk veranda', '2-car courtyard'] }, amenities: { id: ['Host siaga di lokasi', 'Opsi chef privat', 'Privasi halaman penuh', 'Antar-jemput opsional'], en: ['On-call villa host', 'Optional private chef', 'Exclusive grounds access', 'Optional transfers'] } }
  ];

  var FACILITIES = [
    { num: '01', spec: '12–15 M · NATURAL STONE', img: 'assets/images/hero-villa-pool.webp', t: { id: 'Kolam Batu Reflektif', en: 'Reflective Stone Pool' }, d: { id: 'Kolam berlapis batu alam hijau lembut yang menjaga suhu air tetap sejuk dikelilingi tanaman lumut tropis.', en: 'Lined in pale green stone for crisp water temperature surrounded by ferns and moss.' } },
    { num: '02', spec: 'STONE TUB · RAIN SHOWER', img: 'assets/images/facility-bath-garden.webp', t: { id: 'Kamar Mandi Taman Privat', en: 'Walled Garden Sanctuary' }, d: { id: 'Bak rendam batu pahat tangan di dalam taman berdinding tertutup lengkap dengan pancuran hujan hangat.', en: 'Hand-carved stone soaking tubs inside private walled courtyards with rainfall showers.' } },
    { num: '03', spec: 'FULL EQUIPPED · 6–8 SEATS', img: 'assets/images/facility-dining-kitchen.webp', t: { id: 'Dapur Pulau & Meja Makan', en: 'Oat Stone Kitchen & Dining' }, d: { id: 'Dapur berdesain bersih dengan pulau batu oat dan meja makan kayu jati panjang untuk bersantap bersama.', en: 'Full cookware, monolithic oat stone island, and solid teak table built for unhurried meals.' } }
  ];

  var EXPERIENCES = [
    { t: { id: 'Sarapan Pagi Musiman', en: 'Seasonal Morning Breakfast' }, m: { id: 'Termasuk · 07.00–10.30', en: 'Included · 07:00–10:30' }, d: { id: 'Buah segar, roti artisan, dan kopi lokal yang diantar ke meja makan atau teras kolam.', en: 'Seasonal fruit, artisan bread, and pour-over coffee served quietly at your table.' } },
    { t: { id: 'Pijat Relaksasi & Yoga Pagi', en: 'In-Villa Massage & Yoga' }, m: { id: 'Opsional · H-1', en: 'Optional · 24h Notice' }, d: { id: 'Sesi yoga privat atau perawatan tubuh botani langsung di dalam villa.', en: 'Private movement sessions or botanical oil treatments arranged in-villa.' } },
    { t: { id: 'Santap Malam Chef Privat', en: 'Private Chef Dinner' }, m: { id: 'Opsional · 2–8 Tamu', en: 'Optional · 2–8 Guests' }, d: { id: 'Menu Nusantara atau vegetarian segar dimasak langsung di dapur villa.', en: 'Contemporary Indonesian or vegetarian menus cooked fresh in your kitchen.' } },
    { t: { id: 'Antar-Jemput Bandara', en: 'Private Airport Transfer' }, m: { id: 'Opsional · 24 Jam', en: 'Optional · By Request' }, d: { id: 'Mobil ber-AC nyaman dari Bandara Ngurah Rai (DPS) (±80 menit).', en: 'Comfortable private pickup from Ngurah Rai Airport (DPS) (approx. 80 min).' } }
  ];

  var PACKAGES = [
    { code: 'PKG 01', p: { id: 'Hari Kerja · Contoh', en: 'Weekdays · Sample' }, t: { id: 'Retret Tenang 2 Malam', en: 'Two-Night Slow Escape' }, price: { id: 'Rp5.400.000', en: 'IDR 5,400,000' }, unit: { id: '/ 2 malam · 1 kamar', en: '/ 2 nights · 1BR' }, b: { id: ['2 malam di Suite 1 Kamar', 'Sarapan harian untuk 2 tamu', '1x teh sore & kudapan lokal', 'Late check-out bila tersedia'], en: ['2 nights in 1BR Suite', 'Daily breakfast for 2', 'Afternoon tea & sweets', 'Late check-out if available'] } },
    { code: 'PKG 02', p: { id: 'Sepanjang Tahun · Contoh', en: 'Year-Round · Sample' }, t: { id: 'Akhir Pekan Keluarga 3 Malam', en: 'Three-Night Family Pause' }, price: { id: 'Rp12.900.000', en: 'IDR 12,900,000' }, unit: { id: '/ 3 malam · 2 kamar', en: '/ 3 nights · 2BR' }, b: { id: ['3 malam di Paviliun 2 Kamar', 'Sarapan harian untuk 4 tamu', '1x penjemputan bandara', '1x makan malam keluarga'], en: ['3 nights in 2BR Pavilion', 'Daily breakfast for 4', 'One-way airport pickup', 'One courtyard dinner'] } },
    { code: 'PKG 03', p: { id: 'Min. 4 Malam · Promo', en: 'Min. 4 Nights · Special' }, t: { id: 'Long Stay & Residen Privat', en: 'Extended Stay & Buyout' }, price: { id: 'Hemat 15%', en: 'Save 15%' }, unit: { id: 'dari tarif contoh harian', en: 'off sample nightly rate' }, b: { id: ['Residen 3 Kamar (maks. 8)', 'Laundry ringan & housekeeping', 'Check-in fleksibel', 'Koordinasi acara kecil'], en: ['Full 3BR Residence (up to 8)', 'Light laundry & housekeeping', 'Flexible check-in', 'Intimate gathering support'] } }
  ];

  var PROCESS = [
    { num: '01', t: { id: 'Pilih Unit & Tanggal', en: 'Select Unit & Dates' }, d: { id: 'Tentukan tipe villa dan perkiraan jadwal menginap.', en: 'Choose residence tier and preferred dates.' } },
    { num: '02', t: { id: 'Cek Ketersediaan', en: 'Live Check via WA' }, d: { id: 'Kirim formulir menuju WhatsApp untuk konfirmasi.', en: 'Submit inquiry to WhatsApp for live availability.' } },
    { num: '03', t: { id: 'Konfirmasi Reservasi', en: 'Confirm Reservation' }, d: { id: 'Kunci tanggal dengan uang muka tertulis (contoh).', en: 'Secure dates with deposit per written quote.' } },
    { num: '04', t: { id: 'Penyambutan Privat', en: 'Quiet Arrival' }, d: { id: 'Host menyambut Anda di lokasi sesuai jadwal.', en: 'Our host greets you privately upon arrival.' } }
  ];

  var VIDEOS = [
    { id: 'v1', yt: 'LXb3EKWsInQ', dur: '01:48', thumb: 'assets/images/hero-villa-pool.webp', t: { id: 'Tur Arsitektur Pagi Luma Villa (Demo)', en: 'Luma Villa Morning Walk-through (Demo)' }, c: { id: 'Video dimuat hanya saat tombol putar ditekan', en: 'Video loads only on click' } },
    { id: 'v2', yt: 'ScMzIvxBSi4', dur: '01:25', thumb: 'assets/images/unit-two-bedroom.webp', t: { id: 'Suasana Paviliun & Kolam Senja (Demo)', en: 'Pavilion & Dusk Courtyard Film (Demo)' }, c: { id: 'YouTube privacy-enhanced lazy facade', en: 'YouTube privacy-enhanced lazy facade' } }
  ];

  var GALLERY = [
    { cat: 'exterior', img: 'assets/images/hero-villa-pool.webp', t: { id: 'Kolam Reflektif & Fasad Utama', en: 'Reflective Pool & Main Facade' }, m: 'EXTERIOR · 15 M' },
    { cat: 'interior', img: 'assets/images/unit-one-bedroom.webp', t: { id: 'Suite Halaman 1 Kamar', en: 'One-Bedroom Courtyard Suite' }, m: 'INTERIOR · 145 M²' },
    { cat: 'interior', img: 'assets/images/unit-two-bedroom.webp', t: { id: 'Paviliun Ruang Keluarga', en: 'Open-Air Living Pavilion' }, m: 'PAVILION · 260 M²' },
    { cat: 'garden', img: 'assets/images/facility-bath-garden.webp', t: { id: 'Kamar Mandi Taman Lumut', en: 'Walled Moss Garden Bath' }, m: 'SANCTUARY · STONE TUB' },
    { cat: 'interior', img: 'assets/images/facility-dining-kitchen.webp', t: { id: 'Dapur Batu Oat & Meja Jati', en: 'Oat Stone Kitchen & Teak Table' }, m: 'DINING · 6–8 SEATS' },
    { cat: 'garden', img: 'assets/images/exp-terrace-dusk.webp', t: { id: 'Jalur Taman & Paviliun Senja', en: 'Courtyard Walk at Dusk' }, m: 'GARDEN · TWILIGHT' }
  ];

  var TESTIMONIALS = [
    { name: 'Alya Prameswari', role: { id: 'Desainer Interior · Contoh', en: 'Interior Designer · Sample' }, unit: { id: 'Suite Halaman 1 Kamar', en: 'One-Bedroom Suite' }, q: { id: 'Material dinding kapur, pencahayaan alami pagi hari, dan suara taman lumut menciptakan ketenangan yang jarang kami temukan.', en: 'The lime-plaster warmth, gentle morning light, and mossy courtyard created a stillness we rarely encounter.' } },
    { name: 'Bima & Clara Santoso', role: { id: 'Keluarga · Contoh', en: 'Family · Sample' }, unit: { id: 'Paviliun Taman 2 Kamar', en: 'Two-Bedroom Pavilion' }, q: { id: 'Ruang makan dan kolam renangnya membuat waktu berkumpul keluarga terasa hangat namun tetap privat.', en: 'The shared teak dining room and quiet lap pool made family time effortless and deeply private.' } },
    { name: 'Reza Kurniawan', role: { id: 'Arsitek · Contoh', en: 'Architect · Sample' }, unit: { id: 'Residen Luma 3 Kamar', en: 'Three-Bedroom Residence' }, q: { id: 'Detail sambungan kayu dan proporsi ruangnya sangat terawat. Cocok untuk menginap panjang bersama kerabat dekat.', en: 'Every timber joint and spatial proportion feels intentional. Ideal for extended stays.' } }
  ];

  var NEARBY = [
    { p: { id: 'Pematang Sawah Sok Wayah', en: 'Sok Wayah Rice Walk' }, d: '0.4 km · 5 mnt', n: { id: 'Jalur jalan pagi tenang', en: 'Quiet morning footpath' } },
    { p: { id: 'Pusat Seni & Pasar Ubud', en: 'Ubud Center & Market' }, d: '2.1 km · 8 mnt', n: { id: 'Galeri & kopi lokal', en: 'Galleries & local coffee' } },
    { p: { id: 'Puri Saren & Hutan Monyet', en: 'Royal Palace & Sanctuary' }, d: '3.2 km · 12 mnt', n: { id: 'Ikon budaya lokal', en: 'Cultural landmarks' } },
    { p: { id: 'Bandara Ngurah Rai (DPS)', en: 'Ngurah Rai Airport (DPS)' }, d: '37 km · ±80 mnt', n: { id: 'Layanan antar-jemput privat', en: 'Private transfer available' } }
  ];

  var POLICIES = [
    { k: { id: 'Check-in / Check-out', en: 'Check-in / Check-out' }, v: { id: '15.00 WITA / 12.00 WITA', en: '15:00 WITA / 12:00 WITA' } },
    { k: { id: 'Kebijakan Tenang', en: 'Quiet Hours' }, v: { id: '22.00 – 07.00 WITA demi kenyamanan lingkungan', en: '22:00 – 07:00 WITA for neighborhood calm' } },
    { k: { id: 'Deposit & Pembatalan', en: 'Deposit & Cancellation' }, v: { id: 'DP contoh 50% · ubah tanggal maks. H-14', en: 'Sample 50% deposit · reschedule up to 14 days prior' } },
    { k: { id: 'Merokok & Hewan', en: 'Smoking & Pets' }, v: { id: 'Merokok hanya di taman · hewan sesuai izin', en: 'Garden smoking only · pets by prior approval' } }
  ];

  var FAQS = [
    { q: { id: 'Apakah sarapan pagi sudah termasuk dalam tarif menginap?', en: 'Is daily breakfast included in the nightly rate?' }, a: { id: 'Ya, sarapan musiman untuk kapasitas standar (2 tamu per kamar) sudah termasuk dalam tarif menginap.', en: 'Yes, seasonal breakfast for standard guest capacity (2 per bedroom) is included.' } },
    { q: { id: 'Apakah kolam renang bersifat privat sepenuhnya?', en: 'Are the swimming pools completely private?' }, a: { id: 'Seluruh kolam renang hanya digunakan oleh tamu yang menginap di unit tersebut.', en: 'Every pool is strictly private to your villa unit.' } },
    { q: { id: 'Bagaimana cara melakukan reservasi dari website ini?', en: 'How do reservations work on this website?' }, a: { id: 'Isi formulir kontak; data divalidasi di browser lalu membuka pesan WhatsApp terstruktur untuk pengecekan tanggal.', en: 'Submit the validated form to open a structured WhatsApp inquiry for live availability.' } },
    { q: { id: 'Apakah tersedia chef privat atau antar-jemput bandara?', en: 'Can you arrange private chefs or airport transfers?' }, a: { id: 'Ya, keduanya tersedia dengan konfirmasi minimal H-1 sebelum kedatangan.', en: 'Yes, both are available with at least 24 hours advance notice.' } },
    { q: { id: 'Bagaimana kebijakan perubahan jadwal atau pembatalan?', en: 'What is the rescheduling and cancellation policy?' }, a: { id: 'Perubahan tanggal dilayani hingga H-14 mengikuti ketersediaan unit (kebijakan contoh).', en: 'Date adjustments are welcomed up to 14 days prior subject to availability (sample policy).' } }
  ];

  var state = { lang: 'id', unitFilter: 'all', unitId: '1br', galFilter: 'all', lbIdx: null, testiIdx: 0, faqIdx: 0 };
  function el(id) { return document.getElementById(id); }

  function updateWaLinks() {
    var msg = state.lang === 'id'
      ? 'Halo Luma Villa, saya ingin memeriksa ketersediaan unit.'
      : 'Hello Luma Villa, I would like to check villa availability.';
    var url = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(msg);
    document.querySelectorAll('[data-wa-link]').forEach(function (a) { a.setAttribute('href', url); });
  }

  function applyStatic() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach(function (n) {
      var k = n.getAttribute('data-i18n');
      if (I18N[k]) n.textContent = I18N[k][state.lang];
    });
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      var active = b.getAttribute('data-lang-btn') === state.lang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    el('contact-address').textContent = CONFIG.address[state.lang];
    updateWaLinks();
  }

  function renderUnits() {
    var labels = { all: { id: 'Semua Unit', en: 'All Units' }, couple: { id: 'Pasangan', en: 'Couples' }, family: { id: 'Keluarga', en: 'Family' }, group: { id: 'Residen Penuh', en: 'Full Estate' } };
    el('unit-filters').innerHTML = Object.keys(labels).map(function (k) {
      return '<button type="button" role="tab" aria-selected="' + (state.unitFilter === k) + '" class="filter-btn' + (state.unitFilter === k ? ' is-active' : '') + '" data-uf="' + k + '">' + labels[k][state.lang] + '</button>';
    }).join('');
    el('unit-filters').querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        state.unitFilter = b.getAttribute('data-uf');
        var list = state.unitFilter === 'all' ? UNITS : UNITS.filter(function (u) { return u.cat === state.unitFilter; });
        if (list.length) state.unitId = list[0].id;
        renderUnits();
      });
    });

    var list = state.unitFilter === 'all' ? UNITS : UNITS.filter(function (u) { return u.cat === state.unitFilter; });
    var active = list.filter(function (u) { return u.id === state.unitId; })[0] || list[0];

    el('units-grid').innerHTML = list.map(function (u) {
      return '<button type="button" class="unit-card' + (u.id === active.id ? ' is-selected' : '') + '" data-uid="' + u.id + '">' +
        '<img src="' + u.img + '" alt="' + u.name[state.lang] + '" loading="lazy" />' +
        '<div class="unit-card-body"><span class="unit-meta">' + u.code + ' · ' + u.area + ' · ' + u.guests[state.lang] + '</span>' +
        '<h3>' + u.name[state.lang] + '</h3><p>' + u.beds[state.lang] + ' · ' + u.pool[state.lang] + '</p>' +
        '<div class="unit-card-foot"><strong class="tabular">' + u.rate[state.lang] + '</strong><span>' + (state.lang === 'id' ? 'Detail +' : 'Inspect +') + '</span></div></div></button>';
    }).join('');
    el('units-grid').querySelectorAll('[data-uid]').forEach(function (b) {
      b.addEventListener('click', function () { state.unitId = b.getAttribute('data-uid'); renderUnits(); });
    });

    el('detail-unit-villa').innerHTML = '<img src="' + active.img + '" alt="' + active.name[state.lang] + '" loading="lazy" />' +
      '<div class="unit-detail-copy"><div><p class="kicker tabular">' + active.code + ' / ' + active.area + ' / ' + active.pool[state.lang] + '</p>' +
      '<h3>' + active.name[state.lang] + '</h3><p style="margin-top:10px;font-size:14px;color:#4A3E36">' + active.summary[state.lang] + '</p>' +
      '<div class="detail-cols"><div><h4>' + (state.lang === 'id' ? 'Tata Letak Ruang' : 'Spatial Layout') + '</h4>' + active.layout[state.lang].map(function (x) { return '<div>· ' + x + '</div>'; }).join('') + '</div>' +
      '<div><h4>' + (state.lang === 'id' ? 'Fasilitas Privat' : 'Private Amenities') + '</h4>' + active.amenities[state.lang].map(function (x) { return '<div>· ' + x + '</div>'; }).join('') + '</div></div></div>' +
      '<div class="detail-foot"><div><strong class="tabular">' + active.rate[state.lang] + '</strong> <span style="font-size:12px;color:#6A5F55">' + active.unit[state.lang] + '</span></div>' +
      '<button type="button" class="btn btn-espresso" id="btn-ask-unit">' + (state.lang === 'id' ? 'Tanya Unit Ini ↗' : 'Inquire Unit ↗') + '</button></div></div>';

    el('btn-ask-unit').addEventListener('click', function () { jumpToContact(active.name[state.lang]); });

    var sel = el('lv-unit');
    var cur = sel.value;
    sel.innerHTML = UNITS.map(function (u) { return '<option value="' + u.name[state.lang] + '">' + u.name[state.lang] + '</option>'; }).join('') +
      PACKAGES.map(function (p) { return '<option value="' + p.t[state.lang] + '">' + p.t[state.lang] + '</option>'; }).join('');
    if (cur) sel.value = cur;
  }

  function renderRest() {
    el('mission-list').innerHTML = MISSIONS[state.lang].map(function (m) { return '<li>· ' + m + '</li>'; }).join('');
    el('facilities-bands').innerHTML = FACILITIES.map(function (f, i) {
      return '<div class="band' + (i % 2 === 1 ? ' reverse' : '') + '"><div class="band-media measure-frame"><img src="' + f.img + '" alt="' + f.t[state.lang] + '" loading="lazy" /></div>' +
        '<div class="band-copy"><p class="kicker tabular">' + f.num + ' · ' + f.spec + '</p><h3>' + f.t[state.lang] + '</h3><p class="desc">' + f.d[state.lang] + '</p></div></div>';
    }).join('');
    el('experiences-list').innerHTML = EXPERIENCES.map(function (e) {
      return '<div class="exp-item"><div class="exp-head"><h4>' + e.t[state.lang] + '</h4><span>' + e.m[state.lang] + '</span></div><p>' + e.d[state.lang] + '</p></div>';
    }).join('');
    el('penawaran-khusus').innerHTML = PACKAGES.map(function (p) {
      return '<article class="pkg-card"><div><div class="pkg-meta"><span>' + p.code + '</span><span>' + p.p[state.lang] + '</span></div>' +
        '<h3>' + p.t[state.lang] + '</h3><div class="pkg-price"><strong class="tabular">' + p.price[state.lang] + '</strong><span>' + p.unit[state.lang] + '</span></div>' +
        '<ul>' + p.b[state.lang].map(function (x) { return '<li>· ' + x + '</li>'; }).join('') + '</ul></div>' +
        '<button type="button" class="btn btn-outline-light btn-block" data-pkg="' + p.t[state.lang] + '">' + (state.lang === 'id' ? 'Pilih Penawaran ↗' : 'Select Offer ↗') + '</button></article>';
    }).join('');
    el('penawaran-khusus').querySelectorAll('[data-pkg]').forEach(function (b) {
      b.addEventListener('click', function () { jumpToContact(b.getAttribute('data-pkg')); });
    });
    el('process-grid').innerHTML = PROCESS.map(function (st) {
      return '<div class="process-item"><span class="tabular">' + st.num + '</span><h4>' + st.t[state.lang] + '</h4><p>' + st.d[state.lang] + '</p></div>';
    }).join('');
    el('video-grid').innerHTML = VIDEOS.map(function (v) {
      return '<div class="video-card"><div class="video-stage" id="vs-' + v.id + '"><button type="button" class="video-facade" data-yt="' + v.yt + '" data-target="vs-' + v.id + '" aria-label="Putar ' + v.t[state.lang] + '"><img src="' + v.thumb + '" alt="' + v.t[state.lang] + '" loading="lazy" /><span class="play-circle" aria-hidden="true">▶</span><span class="video-dur tabular">' + v.dur + '</span></button></div><div class="video-meta"><h3>' + v.t[state.lang] + '</h3><p>' + v.c[state.lang] + '</p></div></div>';
    }).join('');
    el('video-grid').querySelectorAll('[data-yt]').forEach(function (b) {
      b.addEventListener('click', function () {
        el(b.getAttribute('data-target')).innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + b.getAttribute('data-yt') + '?autoplay=1&rel=0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen title="Video embed"></iframe>';
      });
    });
    el('nearby-list').innerHTML = NEARBY.map(function (n) {
      return '<div class="nearby-item"><div><strong>' + n.p[state.lang] + '</strong><span class="note">' + n.n[state.lang] + '</span></div><span class="dist tabular">' + n.d + '</span></div>';
    }).join('');
    el('policies-grid').innerHTML = POLICIES.map(function (p) {
      return '<div><dt>' + p.k[state.lang] + '</dt><dd>' + p.v[state.lang] + '</dd></div>';
    }).join('');
  }

  function currentGallery() {
    return state.galFilter === 'all' ? GALLERY : GALLERY.filter(function (g) { return g.cat === state.galFilter; });
  }
  function renderGallery() {
    var labels = { all: { id: 'Semua', en: 'All' }, exterior: { id: 'Eksterior', en: 'Exterior' }, interior: { id: 'Interior', en: 'Interior' }, garden: { id: 'Taman & Mandi', en: 'Garden & Bath' } };
    el('gal-filters').innerHTML = Object.keys(labels).map(function (k) {
      return '<button type="button" role="tab" aria-selected="' + (state.galFilter === k) + '" class="filter-btn' + (state.galFilter === k ? ' is-active' : '') + '" data-gf="' + k + '">' + labels[k][state.lang] + '</button>';
    }).join('');
    el('gal-filters').querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () { state.galFilter = b.getAttribute('data-gf'); renderGallery(); });
    });
    var list = currentGallery();
    el('gallery-grid').innerHTML = list.map(function (g, i) {
      return '<button type="button" class="gal-item" data-gi="' + i + '"><img src="' + g.img + '" alt="' + g.t[state.lang] + '" loading="lazy" /><div class="gal-overlay"><strong>' + g.t[state.lang] + '</strong><span>' + g.m + '</span></div></button>';
    }).join('');
    el('gallery-grid').querySelectorAll('[data-gi]').forEach(function (b) {
      b.addEventListener('click', function () { openLightbox(Number(b.getAttribute('data-gi'))); });
    });
  }

  function openLightbox(idx) {
    var list = currentGallery();
    if (!list.length) return;
    state.lbIdx = (idx + list.length) % list.length;
    var item = list[state.lbIdx];
    el('lb-img').src = item.img;
    el('lb-img').alt = item.t[state.lang];
    el('lb-title').textContent = item.t[state.lang];
    el('lb-meta').textContent = item.m + ' · ' + (state.lbIdx + 1) + ' / ' + list.length;
    el('lightbox').hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    state.lbIdx = null;
    el('lightbox').hidden = true;
    if (el('mobile-drawer').hidden) document.body.style.overflow = '';
  }

  function renderTestiAndFaq() {
    var t = TESTIMONIALS[state.testiIdx];
    el('testi-box').innerHTML = '<p>“' + t.q[state.lang] + '”</p><footer><strong>' + t.name + '</strong> · ' + t.role[state.lang] + ' · ' + t.unit[state.lang] + '</footer>';
    el('faq-list').innerHTML = FAQS.map(function (f, i) {
      var open = state.faqIdx === i;
      return '<div class="faq-item"><button type="button" class="faq-q" aria-expanded="' + open + '" data-fi="' + i + '"><span>' + f.q[state.lang] + '</span><span aria-hidden="true">' + (open ? '−' : '+') + '</span></button><div class="faq-a"' + (open ? '' : ' hidden') + '>' + f.a[state.lang] + '</div></div>';
    }).join('');
    el('faq-list').querySelectorAll('[data-fi]').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = Number(b.getAttribute('data-fi'));
        state.faqIdx = state.faqIdx === idx ? -1 : idx;
        renderTestiAndFaq();
      });
    });
  }

  function renderAll() {
    applyStatic();
    renderUnits();
    renderRest();
    renderGallery();
    renderTestiAndFaq();
  }

  function jumpToContact(subj) {
    var sel = el('lv-unit');
    var exists = Array.prototype.some.call(sel.options, function (o) { return o.value === subj; });
    if (!exists) { var opt = document.createElement('option'); opt.value = subj; opt.textContent = subj; sel.appendChild(opt); }
    sel.value = subj;
    el('kontak').scrollIntoView({ behavior: 'smooth' });
  }

  // DRAWER + INSTANT DESKTOP RESIZE RESET
  var drawer = el('mobile-drawer');
  var toggleBtn = el('menu-toggle');
  var mq = window.matchMedia('(min-width: 1024px)');
  function setDrawerOpen(open) {
    var s = open && !mq.matches;
    drawer.hidden = !s;
    toggleBtn.setAttribute('aria-expanded', s ? 'true' : 'false');
    document.body.style.overflow = s ? 'hidden' : '';
  }
  toggleBtn.addEventListener('click', function () { setDrawerOpen(drawer.hidden); });
  el('drawer-close').addEventListener('click', function () { setDrawerOpen(false); });
  drawer.querySelectorAll('[data-close-drawer]').forEach(function (a) { a.addEventListener('click', function () { setDrawerOpen(false); }); });
  function resetDesktop() {
    if (mq.matches) {
      drawer.hidden = true;
      toggleBtn.setAttribute('aria-expanded', 'false');
      if (el('lightbox').hidden) document.body.style.overflow = '';
    }
  }
  if (mq.addEventListener) mq.addEventListener('change', resetDesktop);
  window.addEventListener('resize', resetDesktop);

  document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
    b.addEventListener('click', function () { state.lang = b.getAttribute('data-lang-btn'); renderAll(); });
  });
  el('testi-prev').addEventListener('click', function () { state.testiIdx = (state.testiIdx - 1 + TESTIMONIALS.length) % TESTIMONIALS.length; renderTestiAndFaq(); });
  el('testi-next').addEventListener('click', function () { state.testiIdx = (state.testiIdx + 1) % TESTIMONIALS.length; renderTestiAndFaq(); });
  el('lb-close').addEventListener('click', closeLightbox);
  el('lightbox').addEventListener('click', function (e) { if (e.target === el('lightbox')) closeLightbox(); });
  el('lb-prev').addEventListener('click', function () { openLightbox(state.lbIdx - 1); });
  el('lb-next').addEventListener('click', function () { openLightbox(state.lbIdx + 1); });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!drawer.hidden) setDrawerOpen(false); if (!el('lightbox').hidden) closeLightbox(); }
    if (!el('lightbox').hidden && e.key === 'ArrowRight') openLightbox(state.lbIdx + 1);
    if (!el('lightbox').hidden && e.key === 'ArrowLeft') openLightbox(state.lbIdx - 1);
  });

  el('contact-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = el('lv-name').value.trim();
    var phone = el('lv-phone').value.trim();
    var clean = phone.replace(/[^\d]/g, '');
    var email = el('lv-email').value.trim();
    var unit = el('lv-unit').value;
    var checkin = el('lv-checkin').value;
    var guests = Number(el('lv-guests').value);
    var notes = el('lv-notes').value.trim();
    var ok = true;
    el('err-name').textContent = ''; el('err-phone').textContent = ''; el('err-email').textContent = ''; el('err-guests').textContent = '';
    if (name.length < 2) { el('err-name').textContent = state.lang === 'id' ? 'Nama minimal 2 karakter.' : 'Name min. 2 chars.'; ok = false; }
    if (clean.length < 8 || clean.length > 15) { el('err-phone').textContent = state.lang === 'id' ? 'WhatsApp 8–15 digit.' : 'Phone 8–15 digits.'; ok = false; }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { el('err-email').textContent = state.lang === 'id' ? 'Format email salah.' : 'Invalid email.'; ok = false; }
    if (!guests || guests < 1) { el('err-guests').textContent = state.lang === 'id' ? 'Minimal 1 tamu.' : 'At least 1 guest.'; ok = false; }
    if (!ok) { el('form-status').hidden = true; return; }
    var msg = (state.lang === 'id'
      ? ['Halo Luma Villa, saya ingin mengecek ketersediaan menginap:', '- Nama: ' + name, '- WhatsApp: ' + phone, email ? '- Email: ' + email : '', '- Unit/Paket: ' + unit, checkin ? '- Check-in: ' + checkin : '', '- Tamu: ' + guests + ' orang', notes ? '- Catatan: ' + notes : '']
      : ['Hello Luma Villa, I would like to check availability:', '- Name: ' + name, '- WhatsApp: ' + phone, email ? '- Email: ' + email : '', '- Unit/Package: ' + unit, checkin ? '- Check-in: ' + checkin : '', '- Guests: ' + guests, notes ? '- Notes: ' + notes : '']
    ).filter(Boolean).join('\n');
    var url = 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(msg);
    var st = el('form-status');
    st.innerHTML = (state.lang === 'id' ? 'Data valid. ' : 'Valid. ') + '<a href="' + url + '" target="_blank" rel="noopener noreferrer" style="font-weight:700;text-decoration:underline">' + (state.lang === 'id' ? 'Buka WhatsApp ↗' : 'Open WhatsApp ↗') + '</a>';
    st.hidden = false;
    var a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.click();
  });

  var secs = ['beranda-villa', 'tentang-villa', 'tipe-villa-unit', 'fasilitas-villa', 'paket-penawaran', 'galeri-villa', 'faq', 'kontak'];
  function onScroll() {
    var y = window.scrollY;
    el('site-header').classList.toggle('scrolled', y > 20);
    el('back-to-top').hidden = y < 520;
    var cur = secs[0];
    secs.forEach(function (id) { var n = el(id); if (n && n.getBoundingClientRect().top <= 140) cur = id; });
    document.querySelectorAll('.nav-link').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-nav') === cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  el('back-to-top').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  el('footer-top-btn').addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    reveals.forEach(function (r) { io.observe(r); });
  } else {
    reveals.forEach(function (r) { r.classList.add('is-visible'); });
  }

  renderAll();
  onScroll();
})();
