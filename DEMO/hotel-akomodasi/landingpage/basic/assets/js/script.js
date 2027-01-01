/* Niskala House — Vanilla JS interaksi dasar & dwibahasa ID/EN */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '6281234567890'; // Contoh nomor — ganti dengan nomor resmi hotel
  var ADDRESS_TEXT = 'Jl. Sayan Lembah No. 27, Ubud, Gianyar, Bali 80571';
  var STORAGE_KEY = 'niskala_house_lang';

  var TRANSLATIONS = {
    id: {
      'page.title': 'Niskala House — Hotel Butik & Akomodasi Tenang',
      'skip': 'Langsung ke konten utama',
      'nav.aria': 'Navigasi utama',
      'nav.properti': 'Properti',
      'nav.kamar': 'Kamar',
      'nav.fasilitas': 'Fasilitas',
      'nav.galeri': 'Galeri',
      'nav.kontak': 'Kontak',
      'nav.cta': 'Reservasi',

      'hero.loc': 'Ubud, Bali (contoh lokasi)',
      'hero.sheet': 'CHECK-IN 14:00 · CHECK-OUT 12:00 WITA',
      'hero.kicker': 'Hotel Butik & Akomodasi',
      'hero.title': 'Ketenangan malam, <em>presisi ruang menginap.</em>',
      'hero.desc': 'Niskala House memadukan garis arsitektur batu basalt, air tenang, dan layanan hangat yang ringkas. Dua belas kamar dan suite dirancang untuk jeda istirahat tanpa keramaian berlebih.',
      'hero.secondaryCta': 'Jelajahi Tipe Kamar',
      'hero.ctaMeta': 'Mulai dari / malam (contoh)',
      'hero.primaryCta': 'Cek Ketersediaan',
      'hero.p1.label': 'Akomodasi',
      'hero.p1.val': '3 Kategori Kamar',
      'hero.p1.sub': 'Superior, Deluxe Terrace, dan Niskala Suite.',
      'hero.p2.label': 'Fasilitas Utama',
      'hero.p2.val': 'Kolam, Dining & Spa',
      'hero.p2.sub': 'Kolam refleksi, Niskala Kitchen, dan ruang rendam batu.',
      'hero.p3.label': 'Penawaran Contoh',
      'hero.p3.val': 'Paket 3 Malam Tenang',
      'hero.p3.sub': 'Termasuk sarapan pagi & minuman selamat datang.',
      'hero.p4.label': 'Ulasan Tamu (Contoh)',
      'hero.p4.val': '4,9 / 5,0 Kepuasan',
      'hero.p4.sub': 'Rata-rata contoh dari tamu menginap langsung.',

      'cap.f1': 'Halaman Kolam Refleksi',
      'cap.f2': 'Lobi & Lounge Galeri',
      'cap.f3': 'Niskala Suite · Jendela Lembah',
      'cap.f4': 'Deluxe Terrace · Meja Tulis',
      'cap.f5': 'Niskala Kitchen · Teras Taman',
      'cap.f6': 'Bak Rendam Spa',

      'about.kicker': '01 · Tentang Hotel',
      'about.title': 'Konsep hospitality yang ringkas, tenang, dan berkarakter',
      'about.desc': 'Berawal dari keinginan menghadirkan ruang singgah yang tidak ramai dan jauh dari kesan berlebihan, Niskala House dirancang sebagai rumah peristirahatan modern dengan material batu lokal, kayu gelap, dan pencahayaan terkendali (cerita contoh properti).',
      'about.v1.title': 'Skala intim 12 kamar',
      'about.v1.text': 'Jumlah kamar dibatasi agar kolam refleksi, restoran, dan halaman selalu terasa lengang bagi setiap tamu.',
      'about.v2.title': 'Layanan personal 24 jam',
      'about.v2.text': 'Tim penerima tamu membantu kebutuhan perjalanan, pengaturan sarapan, hingga rekomendasi destinasi sekitar melalui WhatsApp.',
      'about.v3.title': 'Akses alam & pusat budaya',
      'about.v3.text': 'Berada di lereng hijau tenang namun sekitar 12 menit berkendara menuju galeri seni, pasar lokal, dan kafe (contoh jarak).',

      'rooms.kicker': '02 · Tipe Kamar',
      'rooms.title': 'Pilihan ruang menginap',
      'rooms.note': 'Tarif, luas, & kebijakan adalah contoh — konfirmasi langsung via WhatsApp.',
      'rooms.perNight': 'per malam · contoh termasuk sarapan',
      'rooms.lbl.area': 'Luas ruang',
      'rooms.lbl.cap': 'Kapasitas',
      'rooms.lbl.bed': 'Tempat tidur',
      'rooms.lbl.view': 'Pemandangan',
      'rooms.cap2': '2 tamu',
      'rooms.cap3': '2–3 tamu',
      'rooms.cta': 'Tanyakan Ketersediaan',
      'rooms.r1.code': '01 · Lantai Dasar · Taman Dalam',
      'rooms.r1.name': 'Superior Courtyard',
      'rooms.r1.bed': 'King / Twin',
      'rooms.r1.view': 'Taman dalam',
      'rooms.r2.code': '02 · Lantai Atas · Pilihan Favorit',
      'rooms.r2.view': 'Teras & kanopi pohon',
      'rooms.r3.code': '03 · Sudut Privat · Akses Kolam',
      'rooms.r3.bed': 'King + Sofa lounge',
      'rooms.r3.view': 'Lembah & kolam refleksi',

      'detail.kicker': '03 · Detail Kamar',
      'detail.title': 'Spesifikasi & suasana ruang tidur',
      'detail.lbl.cap': 'Kapasitas & Luas',
      'detail.lbl.bed': 'Konfigurasi Tidur',
      'detail.lbl.policy': 'Kebijakan Singkat',
      'detail.lbl.rate': 'Tarif Contoh',
      'detail.d1.desc': 'Dinding kaca tinggi menghadap pepohonan hijau membuat pagi terasa sejuk dan lapang. Dilengkapi ruang duduk kecil, bak rendam batu, pengatur suhu hening, serta amenitas mandi alami.',
      'detail.d1.cap': '2–3 tamu · 58 m²',
      'detail.d1.bed': '1 King + daybed',
      'detail.d1.policy': 'Bebas rokok · Check-out 12:00',
      'detail.d1.rate': 'Rp3.200.000 / malam',
      'detail.d1.cta': 'Reservasi Niskala Suite',
      'detail.d2.desc': 'Pilihan serbaguna bagi pasangan maupun pelancong kerja. Meja tulis kayu solid menghadap tirai linen tipis, sementara kamar mandi batu dilengkapi pancuran hujan bersekat kaca ramping.',
      'detail.d2.cap': '2 tamu · 40 m²',
      'detail.d2.bed': '1 King / 2 Single',
      'detail.d2.policy': 'Deposit contoh · Ubah jadwal H-3',
      'detail.d2.rate': 'Rp2.150.000 / malam',
      'detail.d2.cta': 'Reservasi Deluxe Terrace',

      'fac.kicker': '04 · Fasilitas Hotel',
      'fac.title': 'Ruang istirahat lengkap tanpa terasa penuh',
      'fac.lead': 'Fasilitas aktual disesuaikan dengan ketersediaan dan konfirmasi saat reservasi.',
      'fac.f1.title': 'Kolam Refleksi',
      'fac.f1.text': 'Kolam air tenang sepanjang 18 meter dengan dek batu basalt gelap dan kursi santai menghadap pepohonan.',
      'fac.f2.title': 'Restoran & Kafe Pagi',
      'fac.f2.text': 'Niskala Kitchen menyajikan sarapan Nusantara, kopi sangrai lokal, dan makan malam musiman.',
      'fac.f3.title': 'Paviliun Spa & Rendam',
      'fac.f3.text': 'Sesi pijat relaksasi privat serta bak rendam air hangat batu sungai dengan reservasi sebelumnya.',
      'fac.f4.title': 'Ruang Kebugaran Ringkas',
      'fac.f4.text': 'Area latihan inti, matras yoga, dan alat kardio dasar di paviliun terbuka berangin sejuk.',
      'fac.f5.title': 'Ruang Pertemuan Intim',
      'fac.f5.text': 'Lounge galeri dapat diatur untuk diskusi kelompok kecil hingga 16 orang atau sesi kerja kreatif.',
      'fac.f6.title': 'Parkir & Antar Jemput',
      'fac.f6.text': 'Area parkir privat dalam properti serta layanan jemput bandara berdasarkan konfirmasi tambahan.',

      'dining.kicker': '05 · Restoran & Dining',
      'dining.desc': 'Dapur terbuka menghadap taman dengan menu harian musiman, kopi seduh manual, serta layanan antar ke kamar. Bahan segar diambil dari kebun sekitar (deskripsi contoh).',
      'dining.h1.lbl': 'Sarapan Pagi',
      'dining.h2.lbl': 'Makan Siang & Malam',
      'dining.h3.lbl': 'Layanan Kamar',
      'dining.h4.lbl': 'Menu Ringkas (Contoh)',
      'dining.menu': 'Bubur Rempah · Ikan Bakar · Matcha',
      'dining.cta': 'Tanyakan Menu & Meja',

      'pkg.kicker': '06 · Paket Menginap',
      'pkg.title': 'Penawaran singgah terkurasi',
      'pkg.note': 'Seluruh paket, benefit & periode merupakan contoh demo.',
      'pkg.unit': 'per paket · contoh',
      'pkg.p1.title': 'Weekend Calm Escape',
      'pkg.p1.period': '2 Malam · Jumat — Minggu (contoh)',
      'pkg.p1.desc': 'Termasuk sarapan untuk 2 tamu, late check-out pukul 14:00 sesuai ketersediaan, serta satu sesi teh sore di lounge galeri.',
      'pkg.p2.title': 'Work & Quiet Stay',
      'pkg.p2.period': '3 Malam · Senin — Kamis (contoh)',
      'pkg.p2.desc': 'Kamar Deluxe Terrace dengan meja tulis nyaman, Wi-Fi prioritas, kopi pagi harian, dan diskon contoh 10% untuk dining.',
      'pkg.p3.title': 'Extended Suite Retreat',
      'pkg.p3.period': '4 Malam · Berlaku Sepanjang Bulan (contoh)',
      'pkg.p3.desc': 'Menginap di Niskala Suite lengkap dengan sarapan harian, satu kali sesi spa 60 menit untuk 2 tamu, dan antar jemput area lokal.',

      'exp.kicker': '07 · Pengalaman & Aktivitas',
      'exp.title': 'Agenda ringan di sekitar properti',
      'exp.desc': 'Tim kami dapat membantu mengatur pengalaman pilihan sesuai cuaca dan ketersediaan mitra lokal.',
      'exp.e1.title': 'Peregangan pagi di tepi kolam',
      'exp.e1.text': 'Sesi gerak lembut kelompok kecil menghadap cahaya timur setiap Selasa dan Sabtu (contoh jadwal).',
      'exp.e2.title': 'Jalan pagi jalur persawahan',
      'exp.e2.text': 'Rute santai 45 menit dipandu peta cetak ringkas dari resepsionis.',
      'exp.e2.time': 'Setiap pagi',
      'exp.e3.title': 'Seduh kopi & cerita sangrai lokal',
      'exp.e3.text': 'Mencicipi biji kopi Nusantara bersama barista Niskala Kitchen.',
      'exp.e4.title': 'Kunjungan galeri seni & keramik',
      'exp.e4.text': 'Layanan antar terjadwal menuju studio seniman lokal sekitar properti (biaya tambahan opsional).',
      'exp.e4.time': 'Konfirmasi H-1',

      'gal.kicker': '08 · Galeri Contact-Sheet',
      'gal.title': 'Enam bingkai dokumentasi properti',
      'gal.note': '6 foto unik format WebP HD · tanpa lightbox lanjutan',
      'gal.quote': '“Arsitekturnya tenang dan sangat terawat. Pagi di tepi kolam sebelum sarapan terasa seperti berhenti sejenak dari ritme kota yang sibuk.”',
      'gal.quoteBy': 'Arif & Laras Wijaya (contoh ulasan)',
      'gal.quoteMeta': 'Menginap di Niskala Suite · Jakarta',

      'contact.kicker': '09 · Kontak & Reservasi',
      'contact.title': 'Hubungi tim reservasi langsung',
      'contact.addrLabel': 'Alamat properti (contoh)',
      'contact.copyBtn': 'Salin Alamat',
      'contact.dirBtn': 'Buka Google Maps',
      'contact.waLabel': 'WhatsApp reservasi (contoh nomor)',
      'contact.hours': 'Layanan reservasi setiap hari 08:00 — 21:00 WITA.',
      'contact.waBtn': 'Chat WhatsApp Langsung',
      'contact.socialLabel': 'Media sosial & kanal resmi (contoh)',
      'contact.mapCap': 'TITIK LOKASI CONTOH · JL. SAYAN LEMBAH NO. 27, UBUD',

      'form.title': 'Permintaan Ketersediaan Kamar',
      'form.sub': 'Formulir ini memvalidasi input di browser lalu menyiapkan pesan langsung ke WhatsApp reservasi (tidak disimpan di server).',
      'form.nameLabel': 'Nama lengkap *',
      'form.namePh': 'Contoh: Bima Santoso',
      'form.waLabel': 'Nomor WhatsApp *',
      'form.waPh': 'Contoh: 081234567890',
      'form.roomLabel': 'Tipe kamar *',
      'form.roomPh': 'Pilih kategori kamar',
      'form.guestsLabel': 'Jumlah tamu',
      'form.inLabel': 'Rencana check-in *',
      'form.outLabel': 'Rencana check-out *',
      'form.notesLabel': 'Catatan / paket pilihan',
      'form.notesPh': 'Contoh: Tertarik paket Weekend Calm Escape, butuh penjemputan bandara.',
      'form.submit': 'Siapkan Pesan WhatsApp',
      'form.note': 'Nomor demo contoh',

      'footer.copy': '© 2026 Niskala House. Seluruh harga, ulasan, alamat, & kontak adalah data contoh demo.',

      'alt.pool': 'Kolam refleksi dan paviliun kaca Niskala House saat senja biru',
      'alt.lobby': 'Lobi dan lounge galeri Niskala House dengan meja batu gelap dan cahaya pagi diagonal',
      'alt.suite': 'Kamar Niskala Suite dengan ranjang king linen biru batu, sandaran kayu gelap, dan jendela besar menghadap pepohonan berkabut',
      'alt.deluxe': 'Kamar Deluxe Terrace bernuansa putih dan biru navy dengan meja tulis kayu dan kamar mandi kaca',
      'alt.dining': 'Restoran Niskala Kitchen dengan meja batu pucat, kursi biru gelap, dan pintu lipat terbuka ke taman',
      'alt.spa': 'Bak rendam batu sungai alami di sudut paviliun spa terbuka Niskala House',

      'msg.copied': 'Alamat contoh disalin ke papan klip.',
      'msg.copyFallback': 'Salin manual: ',
      'msg.errName': 'Isi nama lengkap minimal 2 karakter.',
      'msg.errWa': 'Isi nomor WhatsApp valid (9–15 digit).',
      'msg.errRoom': 'Pilih tipe kamar terlebih dahulu.',
      'msg.errIn': 'Pilih tanggal rencana check-in.',
      'msg.errOut': 'Tanggal check-out harus setelah check-in.',
      'msg.fbTitle': 'Pesan reservasi siap dikirim ke WhatsApp.',
      'msg.fbSub': 'Klik tombol di bawah untuk membuka percakapan (nomor demo contoh).',
      'msg.fbBtn': 'Lanjutkan ke WhatsApp',
      'msg.waDirect': 'Halo Niskala House, saya ingin menanyakan ketersediaan kamar.',
      'msg.waFloat': 'Halo Niskala House, saya ingin bertanya tentang reservasi.',
      'msg.waHead': 'Halo tim reservasi Niskala House, saya ingin mengecek ketersediaan kamar.',
      'msg.waName': 'Nama',
      'msg.waPhone': 'WhatsApp',
      'msg.waRoom': 'Kamar',
      'msg.waGuests': 'Jumlah tamu',
      'msg.waDates': 'Tanggal menginap',
      'msg.waNote': 'Catatan'
    },

    en: {
      'page.title': 'Niskala House — Boutique Hotel & Quiet Accommodation',
      'skip': 'Skip to main content',
      'nav.aria': 'Main navigation',
      'nav.properti': 'Property',
      'nav.kamar': 'Rooms',
      'nav.fasilitas': 'Facilities',
      'nav.galeri': 'Gallery',
      'nav.kontak': 'Contact',
      'nav.cta': 'Reserve',

      'hero.loc': 'Ubud, Bali (sample location)',
      'hero.sheet': 'CHECK-IN 14:00 · CHECK-OUT 12:00 WITA',
      'hero.kicker': 'Boutique Hotel & Stay',
      'hero.title': 'Still dusk waters, <em>measured spaces to stay.</em>',
      'hero.desc': 'Niskala House pairs dark basalt architecture, calm reflection pools, and unhurried personal service. Twelve rooms and suites are shaped for restful pauses away from crowds.',
      'hero.secondaryCta': 'Explore Rooms',
      'hero.ctaMeta': 'Starting from / night (sample)',
      'hero.primaryCta': 'Check Availability',
      'hero.p1.label': 'Accommodation',
      'hero.p1.val': '3 Room Categories',
      'hero.p1.sub': 'Superior, Deluxe Terrace, and Niskala Suite.',
      'hero.p2.label': 'Core Facilities',
      'hero.p2.val': 'Pool, Dining & Spa',
      'hero.p2.sub': 'Reflection pool, Niskala Kitchen, and stone soaking bath.',
      'hero.p3.label': 'Sample Offer',
      'hero.p3.val': '3-Night Calm Stay',
      'hero.p3.sub': 'Includes daily breakfast & welcome drink.',
      'hero.p4.label': 'Guest Rating (Sample)',
      'hero.p4.val': '4.9 / 5.0 Satisfaction',
      'hero.p4.sub': 'Sample average from direct stay guests.',

      'cap.f1': 'Reflection Pool Courtyard',
      'cap.f2': 'Lobby & Gallery Lounge',
      'cap.f3': 'Niskala Suite · Valley Window',
      'cap.f4': 'Deluxe Terrace · Writing Desk',
      'cap.f5': 'Niskala Kitchen · Garden Terrace',
      'cap.f6': 'Outdoor Stone Soaking Bath',

      'about.kicker': '01 · About the Hotel',
      'about.title': 'Restrained, calm hospitality with clear character',
      'about.desc': 'Created as a quiet counterpoint to crowded resorts, Niskala House brings together local stone, smoked timber, and controlled daylight in an intimate modern retreat (sample property story).',
      'about.v1.title': 'Intimate 12-room scale',
      'about.v1.text': 'Limited room count keeps the reflection pool, dining terrace, and gardens peacefully uncrowded.',
      'about.v2.title': '24-hour personal care',
      'about.v2.text': 'Our front desk assists with airport transfers, breakfast preferences, and local outings directly via WhatsApp.',
      'about.v3.title': 'Nature & cultural access',
      'about.v3.text': 'Set on a quiet green ridge, about 12 minutes by car from art galleries, local markets, and cafes (sample distance).',

      'rooms.kicker': '02 · Room Types',
      'rooms.title': 'Curated spaces to stay',
      'rooms.note': 'Rates, floor areas & policies are samples — confirm directly via WhatsApp.',
      'rooms.perNight': 'per night · sample with breakfast',
      'rooms.lbl.area': 'Floor area',
      'rooms.lbl.cap': 'Capacity',
      'rooms.lbl.bed': 'Bed setup',
      'rooms.lbl.view': 'Outlook',
      'rooms.cap2': '2 guests',
      'rooms.cap3': '2–3 guests',
      'rooms.cta': 'Check Availability',
      'rooms.r1.code': '01 · Ground Floor · Inner Garden',
      'rooms.r1.name': 'Superior Courtyard',
      'rooms.r1.bed': 'King / Twin',
      'rooms.r1.view': 'Inner garden',
      'rooms.r2.code': '02 · Upper Floor · Guest Favorite',
      'rooms.r2.view': 'Terrace & tree canopy',
      'rooms.r3.code': '03 · Private Corner · Pool Access',
      'rooms.r3.bed': 'King + Lounge sofa',
      'rooms.r3.view': 'Valley & reflection pool',

      'detail.kicker': '03 · Room Details',
      'detail.title': 'Inside the rooms & specifications',
      'detail.lbl.cap': 'Capacity & Size',
      'detail.lbl.bed': 'Bed Configuration',
      'detail.lbl.policy': 'Short Policy',
      'detail.lbl.rate': 'Sample Rate',
      'detail.d1.desc': 'Full-height black steel windows frame misty greenery for crisp mornings. Complete with a sitting corner, stone soaking bath, quiet climate control, and botanical bath amenities.',
      'detail.d1.cap': '2–3 guests · 58 m²',
      'detail.d1.bed': '1 King + daybed',
      'detail.d1.policy': 'Smoke-free · Check-out 12:00',
      'detail.d1.rate': 'Rp3,200,000 / night',
      'detail.d1.cta': 'Reserve Niskala Suite',
      'detail.d2.desc': 'A versatile stay for couples or remote travelers. A solid oak desk catches filtered daylight while a slim glass partition opens into a honed stone rain shower.',
      'detail.d2.cap': '2 guests · 40 m²',
      'detail.d2.bed': '1 King / 2 Singles',
      'detail.d2.policy': 'Sample deposit · Reschedule 3 days prior',
      'detail.d2.rate': 'Rp2,150,000 / night',
      'detail.d2.cta': 'Reserve Deluxe Terrace',

      'fac.kicker': '04 · Hotel Facilities',
      'fac.title': 'Complete amenities without the crowds',
      'fac.lead': 'Actual facilities are subject to availability and confirmed upon reservation.',
      'fac.f1.title': 'Reflection Pool',
      'fac.f1.text': 'An 18-meter still water lap pool framed by dark basalt decking and shaded loungers.',
      'fac.f2.title': 'Restaurant & Morning Cafe',
      'fac.f2.text': 'Niskala Kitchen serves Indonesian breakfasts, locally roasted coffee, and seasonal evening dishes.',
      'fac.f3.title': 'Spa & Soaking Pavilion',
      'fac.f3.text': 'Private relaxation massage sessions and a warm river-stone outdoor tub by prior booking.',
      'fac.f4.title': 'Compact Fitness Pavilion',
      'fac.f4.text': 'Core training equipment, yoga mats, and light cardio essentials in an airy open pavilion.',
      'fac.f5.title': 'Intimate Gathering Room',
      'fac.f5.text': 'The gallery lounge converts cleanly for small discussions up to 16 guests or creative retreats.',
      'fac.f6.title': 'Parking & Transfers',
      'fac.f6.text': 'Private on-site parking plus optional airport pickup arranged upon confirmation.',

      'dining.kicker': '05 · Restaurant & Dining',
      'dining.desc': 'An open kitchen facing the garden serving seasonal plates, manual pour-over coffee, and in-room dining. Ingredients are sourced from nearby farms (sample description).',
      'dining.h1.lbl': 'Breakfast',
      'dining.h2.lbl': 'Lunch & Dinner',
      'dining.h3.lbl': 'Room Service',
      'dining.h4.lbl': 'Short Menu (Sample)',
      'dining.menu': 'Spiced Porridge · Grilled Fish · Matcha',
      'dining.cta': 'Inquire Menu & Table',

      'pkg.kicker': '06 · Stay Packages',
      'pkg.title': 'Curated stay offers',
      'pkg.note': 'All packages, inclusions & periods are demo samples.',
      'pkg.unit': 'per package · sample',
      'pkg.p1.title': 'Weekend Calm Escape',
      'pkg.p1.period': '2 Nights · Friday — Sunday (sample)',
      'pkg.p1.desc': 'Includes daily breakfast for 2, late check-out until 14:00 subject to availability, and afternoon tea in the gallery lounge.',
      'pkg.p2.title': 'Work & Quiet Stay',
      'pkg.p2.period': '3 Nights · Monday — Thursday (sample)',
      'pkg.p2.desc': 'Deluxe Terrace room with a full writing desk, priority Wi-Fi, daily morning coffee, and sample 10% dining credit.',
      'pkg.p3.title': 'Extended Suite Retreat',
      'pkg.p3.period': '4 Nights · Available Monthly (sample)',
      'pkg.p3.desc': 'Niskala Suite stay with daily breakfast, one 60-minute spa session for 2 guests, and local shuttle drop-offs.',

      'exp.kicker': '07 · Experiences & Activities',
      'exp.title': 'Quiet itineraries around the property',
      'exp.desc': 'Our desk can help arrange selected experiences depending on weather and local partner schedules.',
      'exp.e1.title': 'Morning poolside stretching',
      'exp.e1.text': 'Small-group movement facing eastern light every Tuesday and Saturday (sample schedule).',
      'exp.e2.title': 'Rice-field morning walk',
      'exp.e2.text': 'An unhurried 45-minute loop guided by a printed walking card from reception.',
      'exp.e2.time': 'Every morning',
      'exp.e3.title': 'Local coffee tasting session',
      'exp.e3.text': 'Sample single-origin Indonesian roasts with our Niskala Kitchen barista.',
      'exp.e4.title': 'Art gallery & ceramic visit',
      'exp.e4.text': 'Scheduled drop-off to nearby local artist studios (optional extra fee).',
      'exp.e4.time': 'Confirm 1 day prior',

      'gal.kicker': '08 · Contact-Sheet Gallery',
      'gal.title': 'Six frames of the property',
      'gal.note': '6 unique HD WebP photographs · basic static gallery',
      'gal.quote': '“The architecture feels hushed and immaculately kept. Mornings by the pool before breakfast felt like stepping outside the pace of the city.”',
      'gal.quoteBy': 'Arif & Laras Wijaya (sample review)',
      'gal.quoteMeta': 'Stayed at Niskala Suite · Jakarta',

      'contact.kicker': '09 · Contact & Reservations',
      'contact.title': 'Reach our reservation desk directly',
      'contact.addrLabel': 'Property address (sample)',
      'contact.copyBtn': 'Copy Address',
      'contact.dirBtn': 'Open Google Maps',
      'contact.waLabel': 'Reservation WhatsApp (sample number)',
      'contact.hours': 'Reservation desk daily 08:00 — 21:00 WITA.',
      'contact.waBtn': 'Chat on WhatsApp',
      'contact.socialLabel': 'Social media & official links (sample)',
      'contact.mapCap': 'SAMPLE LOCATION PIN · JL. SAYAN LEMBAH NO. 27, UBUD',

      'form.title': 'Room Availability Inquiry',
      'form.sub': 'This form validates in your browser and prepares a direct WhatsApp message to reservations (nothing is stored on a server).',
      'form.nameLabel': 'Full name *',
      'form.namePh': 'Example: Bima Santoso',
      'form.waLabel': 'WhatsApp number *',
      'form.waPh': 'Example: 081234567890',
      'form.roomLabel': 'Room category *',
      'form.roomPh': 'Select room category',
      'form.guestsLabel': 'Guests',
      'form.inLabel': 'Planned check-in *',
      'form.outLabel': 'Planned check-out *',
      'form.notesLabel': 'Notes / preferred package',
      'form.notesPh': 'Example: Interested in Weekend Calm Escape, airport pickup needed.',
      'form.submit': 'Prepare WhatsApp Message',
      'form.note': 'Demo sample number',

      'footer.copy': '© 2026 Niskala House. All rates, reviews, addresses & contacts are demo samples.',

      'alt.pool': 'Reflection pool and glass pavilion of Niskala House at dusk blue hour',
      'alt.lobby': 'Lobby and gallery lounge at Niskala House with monolithic dark stone desk and diagonal morning sunlight',
      'alt.suite': 'Niskala Suite bedroom with king bed dressed in slate-blue linen and floor-to-ceiling window facing misty greenery',
      'alt.deluxe': 'Deluxe Terrace room in crisp white and deep navy with built-in oak writing desk and glass bathroom partition',
      'alt.dining': 'Niskala Kitchen restaurant with pale stone tables, dark navy chairs, and open terrace doors facing the garden',
      'alt.spa': 'Natural dark river-stone outdoor soaking tub inside the tranquil spa pavilion at Niskala House',

      'msg.copied': 'Sample address copied to clipboard.',
      'msg.copyFallback': 'Copy manually: ',
      'msg.errName': 'Please enter your full name (min. 2 characters).',
      'msg.errWa': 'Please enter a valid WhatsApp number (9–15 digits).',
      'msg.errRoom': 'Please choose a room category.',
      'msg.errIn': 'Please select a check-in date.',
      'msg.errOut': 'Check-out date must be after check-in.',
      'msg.fbTitle': 'Your reservation inquiry is ready for WhatsApp.',
      'msg.fbSub': 'Click below to start a chat directly (demo sample number).',
      'msg.fbBtn': 'Continue to WhatsApp',
      'msg.waDirect': 'Hello Niskala House, I would like to ask about room availability.',
      'msg.waFloat': 'Hello Niskala House, I would like to inquire about a reservation.',
      'msg.waHead': 'Hello Niskala House reservations, I would like to check room availability.',
      'msg.waName': 'Name',
      'msg.waPhone': 'WhatsApp',
      'msg.waRoom': 'Room',
      'msg.waGuests': 'Guests',
      'msg.waDates': 'Stay dates',
      'msg.waNote': 'Notes'
    }
  };

  var currentLang = 'id';
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') currentLang = saved;
  } catch (e) { /* optional */ }

  var header = document.querySelector('[data-header]');
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var mobileMenu = document.querySelector('[data-mobile-menu]');
  var mobileLinks = document.querySelectorAll('.mobile-link, [data-close-menu]');
  var navLinks = document.querySelectorAll('.main-nav .nav-link');
  var langButtons = document.querySelectorAll('[data-lang-btn]');
  var copyBtn = document.querySelector('[data-copy-address]');
  var copyStatus = document.querySelector('[data-copy-status]');
  var waDirect = document.querySelector('[data-wa-direct]');
  var waFloat = document.querySelector('[data-wa-float]');
  var resForm = document.querySelector('[data-res-form]');
  var feedbackBox = document.querySelector('[data-form-feedback]');

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.id[key] || '';
  }

  function setError(id, msg) {
    var input = document.getElementById(id);
    var err = document.querySelector('[data-error-for="' + id + '"]');
    if (input) input.classList.toggle('is-invalid', Boolean(msg));
    if (err) err.textContent = msg || '';
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    document.documentElement.setAttribute('lang', currentLang);
    document.title = t('page.title');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n'));
      if (val) el.textContent = val;
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-html'));
      if (val) el.innerHTML = val;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-placeholder'));
      if (val) el.setAttribute('placeholder', val);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-alt'));
      if (val) el.setAttribute('alt', val);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-aria'));
      if (val) el.setAttribute('aria-label', val);
    });

    langButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (waDirect) waDirect.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(t('msg.waDirect'));
    if (waFloat) waFloat.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(t('msg.waFloat'));
    if (copyStatus) copyStatus.textContent = '';
    if (feedbackBox) feedbackBox.hidden = true;
    ['guestName', 'guestWa', 'roomChoice', 'checkIn', 'checkOut'].forEach(function (id) { setError(id, ''); });

    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) { /* ignore */ }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLanguage(btn.getAttribute('data-lang-btn'));
    });
  });

  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 36);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Tutup menu otomatis saat layar berpindah ke ukuran desktop
  var desktopQuery = window.matchMedia('(min-width: 1081px)');
  function closeMenuOnDesktop(e) {
    if (e.matches) setMenuOpen(false);
  }
  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener('change', closeMenuOnDesktop);
  } else if (desktopQuery.addListener) {
    desktopQuery.addListener(closeMenuOnDesktop);
  }

  function setMenuOpen(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () { setMenuOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenuOpen(false);
    });
  }

  var mapSectionToNav = {
    'beranda-hotel': '#tentang-hotel',
    'tentang-hotel': '#tentang-hotel',
    'tipe-kamar': '#tipe-kamar',
    'detail-kamar': '#tipe-kamar',
    'fasilitas-hotel': '#fasilitas-hotel',
    'restoran-dining': '#fasilitas-hotel',
    'paket-menginap': '#fasilitas-hotel',
    'pengalaman-aktivitas': '#galeri',
    'galeri': '#galeri',
    'kontak': '#kontak'
  };

  if ('IntersectionObserver' in window && navLinks.length > 0) {
    var sections = document.querySelectorAll('main section[id]');
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var href = mapSectionToNav[entry.target.id];
        if (!href) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === href);
        });
      });
    }, { rootMargin: '-32% 0px -56% 0px', threshold: 0.05 });
    sections.forEach(function (s) { obs.observe(s); });
  }

  document.querySelectorAll('[data-select-room]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var select = document.getElementById('roomChoice');
      if (select) select.value = btn.getAttribute('data-select-room') || '';
    });
  });

  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', function () {
      var text = ADDRESS_TEXT + (currentLang === 'en' ? ' (sample address)' : ' (contoh alamat)');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
          .then(function () { copyStatus.textContent = t('msg.copied'); })
          .catch(function () { copyStatus.textContent = t('msg.copyFallback') + text; });
      } else {
        copyStatus.textContent = t('msg.copyFallback') + text;
      }
    });
  }

  if (resForm && feedbackBox) {
    resForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('guestName').value || '').trim();
      var wa = (document.getElementById('guestWa').value || '').trim();
      var room = (document.getElementById('roomChoice').value || '').trim();
      var guests = (document.getElementById('guestCount').value || '2').trim();
      var checkIn = (document.getElementById('checkIn').value || '').trim();
      var checkOut = (document.getElementById('checkOut').value || '').trim();
      var note = (document.getElementById('guestNote').value || '').trim();

      var digits = wa.replace(/\D/g, '');
      var valid = true;

      ['guestName', 'guestWa', 'roomChoice', 'checkIn', 'checkOut'].forEach(function (id) { setError(id, ''); });

      if (name.length < 2) { setError('guestName', t('msg.errName')); valid = false; }
      if (digits.length < 9 || digits.length > 15) { setError('guestWa', t('msg.errWa')); valid = false; }
      if (!room) { setError('roomChoice', t('msg.errRoom')); valid = false; }
      if (!checkIn) { setError('checkIn', t('msg.errIn')); valid = false; }
      if (!checkOut || (checkIn && checkOut <= checkIn)) { setError('checkOut', t('msg.errOut')); valid = false; }

      if (!valid) {
        feedbackBox.hidden = true;
        return;
      }

      var lines = [
        t('msg.waHead'),
        '',
        t('msg.waName') + ': ' + name,
        t('msg.waPhone') + ': ' + wa,
        t('msg.waRoom') + ': ' + room,
        t('msg.waGuests') + ': ' + guests,
        t('msg.waDates') + ': ' + checkIn + ' — ' + checkOut,
        note ? t('msg.waNote') + ': ' + note : ''
      ].filter(Boolean);

      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      feedbackBox.hidden = false;
      feedbackBox.innerHTML =
        '<strong>' + t('msg.fbTitle') + '</strong>' +
        '<div>' + t('msg.fbSub') + '</div>' +
        '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + t('msg.fbBtn') + '</a>';
    });
  }

  applyLanguage(currentLang);
})();
