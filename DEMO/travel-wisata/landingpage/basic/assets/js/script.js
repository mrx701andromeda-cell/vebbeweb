/* Jelajah Kala — Vanilla JS interaksi dasar & dwibahasa ID/EN */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '6281234567890'; // Contoh nomor — ganti dengan nomor resmi
  var ADDRESS_TEXT = 'Jl. Soekarno Hatta No. 14, Labuan Bajo, Manggarai Barat, NTT 86554';
  var STORAGE_KEY = 'jelajah_kala_lang';

  var TRANSLATIONS = {
    id: {
      'page.title': 'Jelajah Kala — Operator Travel & Wisata Terkurasi',
      'skip': 'Langsung ke konten utama',
      'nav.operator': 'Operator',
      'nav.destinasi': 'Destinasi',
      'nav.paket': 'Paket',
      'nav.galeri': 'Galeri',
      'nav.kontak': 'Kontak',
      'nav.cta': 'Konsultasi Trip',
      'rail.note': 'Labuan Bajo · Sumba · Karimunjawa (contoh rute)',

      'hero.kicker': 'Ekspedisi Kelompok Kecil · Nusantara',
      'hero.title': 'Perjalanan terkurasi tanpa tergesa.',
      'hero.desc': 'Dari perbukitan Padar saat fajar hingga jalan pesisir Sumba yang sepi, Jelajah Kala menyusun rute rapi dengan pemandu lokal dan kelompok kecil agar setiap sudut terasa dekat.',
      'hero.ctaPrimary': 'Konsultasi Rute',
      'hero.ctaSecondary': 'Lihat Paket',
      'hero.b1.lbl': 'Paket Unggulan',
      'hero.b1.val': 'Sailing Komodo 3H2M',
      'hero.b2.lbl': 'Harga Indikatif (contoh)',
      'hero.b3.lbl': 'Skala Rombongan',
      'hero.b3.val': 'Maks. 10 Peserta',
      'hero.b4.lbl': 'Musim Ideal',
      'hero.b4.val': 'April — Oktober',

      'cap.f1': 'Pulau Padar · NTT',
      'cap.f2': 'Laguna Komodo · Phinisi Kayu',
      'cap.f3': 'Savana Sumba Timur',
      'cap.f4': 'Snorkeling Terumbu · Visibilitas Pagi',
      'cap.f5': 'Gosong Karimunjawa',
      'cap.f6': 'Armada Darat · SUV 4WD',

      'about.kicker': '01 · Tentang Operator',
      'about.title': 'Dirancang oleh pelancong lapangan dan pemandu lokal',
      'about.desc': 'Jelajah Kala adalah biro perjalanan independen yang berfokus pada rute laut dan darat di kawasan timur Indonesia serta kepulauan Jawa (profil demo contoh). Kami menjaga jadwal tetap realistis agar Anda punya cukup waktu menikmati tempat tanpa kejar-kejaran titik foto.',
      'about.s1': 'Tahun merancang rute (contoh)',
      'about.s2': 'Pemandu & kru lokal terlatih (contoh)',
      'about.s3': 'Peserta per trip kelompok kecil',

      'dest.kicker': '02 · Destinasi Wisata',
      'dest.title': 'Katalog rute unggulan Nusantara',
      'dest.note': 'Musim & detail rute merupakan data contoh indikatif.',
      'dest.d1.meta': 'Laut & Pulau · Musim terbaik Apr–Okt',
      'dest.d1.title': 'Labuan Bajo & Komodo',
      'dest.d1.desc': 'Trekking fajar di Pulau Padar, pengamatan satwa komodo bersama ranger, serta berlayar dengan phinisi kabin.',
      'dest.d2.meta': 'Savana & Budaya · Musim terbaik Mei–Sep',
      'dest.d2.title': 'Sumba Timur',
      'dest.d2.desc': 'Menyusuri bukit savana sepi, air terjun tersembunyi, serta kunjungan desa tenun ikat bersama pengrajin lokal.',
      'dest.d3.meta': 'Pesisir Tenang · Musim terbaik Apr–Nov',
      'dest.d3.title': 'Kepulauan Karimunjawa',
      'dest.d3.desc': 'Jalur pulau lambat dengan gosong pasir putih, perahu lokal ke terumbu dangkal, dan makan malam ikan segar.',
      'dest.d4.meta': 'Road Trip Pesisir · Sepanjang Tahun',
      'dest.d4.title': 'Jelajah Pesisir Selatan',
      'dest.d4.desc': 'Perjalanan darat fleksibel melewati tebing laut, desa nelayan, dan kebun kopi dataran tinggi dengan armada SUV.',

      'dd.kicker': '03 · Detail Destinasi Pilihan',
      'dd.title': 'Sorotan Rute Labuan Bajo & Sumba Timur',
      'dd.desc': 'Cocok bagi pelancong pemula maupun berpengalaman yang menginginkan perpaduan aktivitas laut, trekking ringan, dan waktu istirahat yang proporsional.',
      'dd.l1': 'Aktivitas Utama',
      'dd.v1': 'Trekking fajar, snorkeling, jelajah savana & budaya lokal.',
      'dd.l2': 'Durasi Ideal',
      'dd.v2': '3 Hari 2 Malam atau 4 Hari 3 Malam (fleksibel private trip).',
      'dd.l3': 'Akses Kedatangan',
      'dd.v3': 'Bandara Komodo (LBJ) / Waingapu (WGP) — penjemputan termasuk.',
      'dd.l4': 'Tips Perjalanan',
      'dd.v4': 'Bawa sepatu trekking ringan, jaket angin pagi, dan tabir surya ramah terumbu.',

      'pkg.kicker': '04 · Paket Perjalanan',
      'pkg.title': 'Pilihan paket & estimasi biaya',
      'pkg.note': 'Seluruh harga merupakan indikasi contoh · tidak termasuk tiket pesawat.',
      'pkg.perPax': '/ orang · contoh indikatif',
      'pkg.cta': 'Tanyakan Paket',
      'pkg.p1.meta': '3H2M · Sailing Kelompok Kecil',
      'pkg.p1.name': 'Komodo Open Sailing',
      'pkg.p1.i1': 'Kabin phinisi ber-AC & makan 3x sehari',
      'pkg.p1.i2': 'Pemandu lokal, alat snorkeling & pelampung',
      'pkg.p1.i3': 'Antar jemput bandara LBJ PP',
      'pkg.p1.i4': 'Belum termasuk tiket pesawat & retribusi TNK',
      'pkg.p2.meta': '4H3M · Private Overland',
      'pkg.p2.name': 'Sumba Savana Overland',
      'pkg.p2.i1': 'Armada SUV 4WD ber-AC & sopir pemandu',
      'pkg.p2.i2': 'Akomodasi boutique pilihan 3 malam',
      'pkg.p2.i3': 'Kunjungan desa tenun & tiket masuk wisata',
      'pkg.p2.i4': 'Belum termasuk tiket pesawat & pengeluaran pribadi',
      'pkg.p3.meta': '3H2M · Pulau Tenang',
      'pkg.p3.name': 'Karimunjawa Slow Trip',
      'pkg.p3.i1': 'Penyeberangan kapal & penginapan 2 malam',
      'pkg.p3.i2': 'Tur pulau 1 hari & makan siang pesisir',
      'pkg.p3.i3': 'Dokumentasi dasar & pemandu lokal',
      'pkg.p3.i4': 'Belum termasuk transportasi menuju pelabuhan',

      'itin.kicker': '05 · Contoh Itinerary · Komodo 3H2M',
      'itin.title': 'Alur perjalanan terstruktur per hari',
      'itin.d1.day': 'HARI 01 · KEDATANGAN & BERLAYAR',
      'itin.d1.title': 'Labuan Bajo — Kelor — Pulau Kalong',
      'itin.d1.desc': 'Penjemputan bandara, briefing di pelabuhan, trekking singkat Bukit Kelor, makan siang di kapal, lalu bermalam di kabin dekat gugusan pulau.',
      'itin.d2.day': 'HARI 02 · PUNCAK & TERUMBU',
      'itin.d2.title': 'Pulau Padar — Pink Beach — Komodo',
      'itin.d2.desc': 'Pendakian fajar Pulau Padar, berenang di teluk berpasir merah muda, dan pengamatan satwa komodo dipandu ranger resmi.',
      'itin.d3.day': 'HARI 03 · LAGUNA & KEMBALI',
      'itin.d3.title': 'Manta Point — Kanawa — Kembali',
      'itin.d3.desc': 'Snorkeling pagi di laguna jernih (bergantung kondisi arus), santai di pantai pasir putih, lalu kembali ke pelabuhan sebelum sore.',
      'itin.d4.day': 'CATATAN & SYARAT',
      'itin.d4.title': 'Fleksibel mengikuti cuaca laut',
      'itin.d4.desc': 'Urutan titik dapat disesuaikan demi keselamatan pelayaran. DP reservasi dan jadwal final dikonfirmasi tertulis melalui WhatsApp.',

      'act.kicker': '06 · Aktivitas & Pengalaman',
      'act.title': 'Pengalaman autentik di air, bukit, dan desa',
      'act.a1.title': 'Snorkeling & Terumbu Karang',
      'act.a1.desc': 'Perlengkapan terawat serta pendampingan aman bagi pemula di titik perairan jernih.',
      'act.a2.title': 'Trekking Pagi & Savana',
      'act.a2.desc': 'Rute bukit berpanorama luas dengan keberangkatan awal untuk menghindari terik siang.',
      'act.a3.title': 'Budaya & Kuliner Pesisir',
      'act.a3.desc': 'Mengenal proses tenun tradisional serta menikmati hidangan laut segar bersama warga lokal.',

      'tr.kicker': '07 · Transportasi & Akomodasi',
      'tr.title': 'Nyaman di setiap perpindahan',
      'tr.desc': 'Kelas kapal, kendaraan, dan penginapan disesuaikan secara transparan berdasarkan paket yang Anda pilih.',
      'tr.t1.title': 'Phinisi Kabin AC',
      'tr.t1.desc': 'Kabin privat maupun berbagi dengan kamar mandi dalam dan dek santai.',
      'tr.t2.title': 'Armada SUV & MPV',
      'tr.t2.desc': 'Unit terawat dengan pengemudi lokal berpengalaman di jalur perbukitan.',
      'tr.t3.title': 'Penginapan Boutique',
      'tr.t3.desc': 'Mitra penginapan bersih dekat pantai atau pusat kota sesuai rute.',
      'tr.t4.title': 'Antar Jemput Bandara',
      'tr.t4.desc': 'Penjadwalan penjemputan menyesuaikan jam kedatangan penerbangan peserta.',

      'gal.kicker': '08 · Galeri Dokumentasi',
      'gal.title': 'Enam bingkai perjalanan Jelajah Kala',
      'gal.note': '6 foto unik WebP HD · galeri dasar tanpa lightbox',
      'gal.quote': '“Rutenya tidak terburu-buru. Kami tiba di Padar lebih awal sebelum ramai, dan seluruh kru lokal sangat membantu selama pelayaran.”',
      'gal.quoteBy': 'Dina & Raka Mahendra (contoh testimoni)',
      'gal.quoteMeta': 'Peserta Komodo Open Sailing · Surabaya',

      'contact.kicker': '09 · Kontak & Konsultasi',
      'contact.title': 'Rencanakan tanggal perjalanan Anda',
      'contact.addrLabel': 'Kantor & titik temu (contoh)',
      'contact.copyBtn': 'Salin Alamat',
      'contact.dirBtn': 'Buka Google Maps',
      'contact.waLabel': 'WhatsApp konsultan trip (contoh nomor)',
      'contact.hours': 'Jam layanan konsultasi: Setiap hari, 08.00–20.00 WITA.',
      'contact.waBtn': 'Chat WhatsApp Langsung',
      'contact.socialLabel': 'Media sosial (contoh)',
      'contact.mapBar': 'Titik temu contoh: Jl. Soekarno Hatta No. 14, Labuan Bajo, NTT',

      'form.title': 'Formulir Konsultasi Trip',
      'form.sub': 'Data divalidasi di browser lalu dirangkai menjadi pesan WhatsApp otomatis (tidak disimpan di server).',
      'form.nameLabel': 'Nama lengkap *',
      'form.namePh': 'Contoh: Farhan Pratama',
      'form.waLabel': 'Nomor WhatsApp *',
      'form.waPh': 'Contoh: 081234567890',
      'form.pkgLabel': 'Paket diminati *',
      'form.pkgPh': 'Pilih paket perjalanan',
      'form.optCustom': 'Rute Private Custom',
      'form.paxLabel': 'Jumlah peserta',
      'form.monthLabel': 'Perkiraan bulan keberangkatan *',
      'form.notesLabel': 'Catatan / preferensi rute',
      'form.notesPh': 'Contoh: Liburan keluarga 4 orang, ingin jadwal santai tanpa trekking berat.',
      'form.submit': 'Siapkan Pesan WhatsApp',
      'form.note': 'Diteruskan ke nomor demo',

      'footer.copy': '© 2026 Jelajah Kala. Seluruh harga, jadwal, testimoni, alamat & kontak adalah contoh demo.',

      'alt.padar': 'Pemandangan punggung bukit Pulau Padar Labuan Bajo dengan tiga teluk biru jernih saat pagi hari',
      'alt.phinisi': 'Kapal kayu phinisi berlabuh di laguna jernih pulau kapur kawasan Komodo Flores',
      'alt.sumba': 'Perbukitan savana hijau bergelombang di Sumba Timur saat kabut pagi',
      'alt.reef': 'Taman terumbu karang sehat dengan ikan-ikan kecil perak di bawah sorotan sinar matahari di perairan jernih Indonesia',
      'alt.sandbar': 'Hamparan gosong pasir putih melengkung di laut biru Karimunjawa',
      'alt.overland': 'Kendaraan 4WD ekspedisi di jalan pesisir bertebing hijau berkabut saat pagi',

      'msg.copied': 'Alamat contoh disalin ke papan klip.',
      'msg.copyFallback': 'Salin manual: ',
      'msg.errName': 'Isi nama lengkap minimal 2 karakter.',
      'msg.errWa': 'Isi nomor WhatsApp valid (9–15 digit).',
      'msg.errPkg': 'Silakan pilih paket perjalanan.',
      'msg.errMonth': 'Pilih perkiraan bulan keberangkatan.',
      'msg.fbTitle': 'Pesan konsultasi siap dikirim ke WhatsApp.',
      'msg.fbSub': 'Klik tombol di bawah untuk membuka percakapan (nomor demo contoh).',
      'msg.fbBtn': 'Lanjutkan ke WhatsApp',
      'msg.waDirect': 'Halo Jelajah Kala, saya ingin berkonsultasi tentang paket wisata.',
      'msg.waFloat': 'Halo Jelajah Kala, saya ingin bertanya tentang trip.',
      'msg.waHead': 'Halo tim Jelajah Kala, saya ingin berkonsultasi mengenai rencana perjalanan.',
      'msg.waName': 'Nama',
      'msg.waPhone': 'WhatsApp',
      'msg.waPkg': 'Paket',
      'msg.waPax': 'Jumlah peserta',
      'msg.waMonth': 'Perkiraan bulan',
      'msg.waNotes': 'Catatan'
    },

    en: {
      'page.title': 'Jelajah Kala — Curated Indonesian Travel & Expeditions',
      'skip': 'Skip to main content',
      'nav.operator': 'Operator',
      'nav.destinasi': 'Destinations',
      'nav.paket': 'Packages',
      'nav.galeri': 'Gallery',
      'nav.kontak': 'Contact',
      'nav.cta': 'Plan a Trip',
      'rail.note': 'Labuan Bajo · Sumba · Karimunjawa (sample routes)',

      'hero.kicker': 'Small-Group Expeditions · Indonesia',
      'hero.title': 'Curated journeys, never rushed.',
      'hero.desc': 'From sunrise ridges on Padar Island to quiet coastal roads across East Sumba, Jelajah Kala pairs unhurried pacing with local guides and small groups so every stop feels genuine.',
      'hero.ctaPrimary': 'Consult a Route',
      'hero.ctaSecondary': 'View Packages',
      'hero.b1.lbl': 'Featured Route',
      'hero.b1.val': 'Komodo Sailing 3D2N',
      'hero.b2.lbl': 'Indicative Rate (sample)',
      'hero.b3.lbl': 'Group Size',
      'hero.b3.val': 'Max 10 Travelers',
      'hero.b4.lbl': 'Ideal Season',
      'hero.b4.val': 'April — October',

      'cap.f1': 'Padar Island · East Nusa Tenggara',
      'cap.f2': 'Komodo Lagoon · Wooden Phinisi',
      'cap.f3': 'East Sumba Savanna Hills',
      'cap.f4': 'Reef Snorkeling · Morning Clarity',
      'cap.f5': 'Karimunjawa White Sandbar',
      'cap.f6': 'Overland Fleet · 4WD SUV',

      'about.kicker': '01 · About the Operator',
      'about.title': 'Shaped by field travelers and local guides',
      'about.desc': 'Jelajah Kala is an independent travel operator focused on sea and overland routes across Eastern Indonesia and the Java coast (demo sample profile). We keep daily pacing realistic so you experience each place properly instead of rushing checkpoints.',
      'about.s1': 'Years designing routes (sample)',
      'about.s2': 'Trained local guides & crew (sample)',
      'about.s3': 'Guests per small-group departure',

      'dest.kicker': '02 · Destinations',
      'dest.title': 'Featured Indonesian route catalog',
      'dest.note': 'Seasons & route notes are indicative sample data.',
      'dest.d1.meta': 'Sea & Islands · Best Apr–Oct',
      'dest.d1.title': 'Labuan Bajo & Komodo',
      'dest.d1.desc': 'Dawn hikes on Padar Island, ranger-guided Komodo wildlife walks, and calm nights aboard a wooden phinisi.',
      'dest.d2.meta': 'Savanna & Culture · Best May–Sep',
      'dest.d2.title': 'East Sumba',
      'dest.d2.desc': 'Sweeping quiet savanna hills, hidden waterfalls, and traditional ikat weaving village visits with local artisans.',
      'dest.d3.meta': 'Quiet Coast · Best Apr–Nov',
      'dest.d3.title': 'Karimunjawa Islands',
      'dest.d3.desc': 'Slow island-hopping across white sandbars, shallow coral reefs by local boat, and fresh coastal seafood dinners.',
      'dest.d4.meta': 'Coastal Road Trip · Year-Round',
      'dest.d4.title': 'Southern Coast Overland',
      'dest.d4.desc': 'Flexible overland journeys across ocean cliffs, fishing harbors, and highland coffee farms in comfortable SUVs.',

      'dd.kicker': '03 · Featured Destination Notes',
      'dd.title': 'Labuan Bajo & East Sumba Route Brief',
      'dd.desc': 'Suited for first-time and seasoned travelers seeking a balanced blend of reef swims, light ridge walks, and unhurried rest.',
      'dd.l1': 'Key Activities',
      'dd.v1': 'Sunrise hiking, reef snorkeling, savanna drives & local culture.',
      'dd.l2': 'Ideal Duration',
      'dd.v2': '3 Days 2 Nights or 4 Days 3 Nights (custom private trips available).',
      'dd.l3': 'Arrival Hubs',
      'dd.v3': 'Komodo Airport (LBJ) / Waingapu (WGP) — pickup included.',
      'dd.l4': 'Travel Tips',
      'dd.v4': 'Pack light trail shoes, a dawn windbreaker, and reef-safe sunscreen.',

      'pkg.kicker': '04 · Travel Packages',
      'pkg.title': 'Curated packages & indicative rates',
      'pkg.note': 'All prices are sample estimates · flights excluded.',
      'pkg.perPax': '/ person · sample estimate',
      'pkg.cta': 'Inquire Package',
      'pkg.p1.meta': '3D2N · Small-Group Sailing',
      'pkg.p1.name': 'Komodo Open Sailing',
      'pkg.p1.i1': 'AC phinisi cabin & 3 daily freshly cooked meals',
      'pkg.p1.i2': 'Local guide, snorkel gear & safety jackets',
      'pkg.p1.i3': 'Round-trip LBJ airport transfers',
      'pkg.p1.i4': 'Excludes flights & national park conservation fees',
      'pkg.p2.meta': '4D3N · Private Overland',
      'pkg.p2.name': 'Sumba Savanna Overland',
      'pkg.p2.i1': 'Private AC 4WD SUV & experienced local driver-guide',
      'pkg.p2.i2': '3 nights curated boutique stays',
      'pkg.p2.i3': 'Weaving village visits & entrance fees',
      'pkg.p2.i4': 'Excludes flights & personal expenses',
      'pkg.p3.meta': '3D2N · Slow Island Escape',
      'pkg.p3.name': 'Karimunjawa Slow Trip',
      'pkg.p3.i1': 'Ferry crossing & 2 nights island lodging',
      'pkg.p3.i2': 'Full-day island tour & coastal lunch',
      'pkg.p3.i3': 'Basic trip photos & local island guide',
      'pkg.p3.i4': 'Excludes transport to mainland harbor',

      'itin.kicker': '05 · Sample Itinerary · Komodo 3D2N',
      'itin.title': 'Structured day-by-day flow',
      'itin.d1.day': 'DAY 01 · ARRIVAL & DEPARTURE',
      'itin.d1.title': 'Labuan Bajo — Kelor — Kalong Island',
      'itin.d1.desc': 'Airport pickup, harbor briefing, short Kelor ridge hike, lunch aboard, and overnight anchored near quiet limestone islands.',
      'itin.d2.day': 'DAY 02 · RIDGES & REEFS',
      'itin.d2.title': 'Padar Island — Pink Beach — Komodo',
      'itin.d2.desc': 'Sunrise hike up Padar Island, morning swim at Pink Beach, and ranger-led wildlife walk on Komodo Island.',
      'itin.d3.day': 'DAY 03 · LAGOON & RETURN',
      'itin.d3.title': 'Manta Point — Kanawa — Return',
      'itin.d3.desc': 'Morning lagoon snorkeling (conditions permitting), beach pause at Kanawa, and smooth return to harbor before dusk.',
      'itin.d4.day': 'NOTES & TERMS',
      'itin.d4.title': 'Flexible for sea conditions',
      'itin.d4.desc': 'Stop order may adapt for maritime safety. Deposits and finalized schedules are confirmed in writing via WhatsApp.',

      'act.kicker': '06 · Activities & Experiences',
      'act.title': 'Authentic moments by reef, ridge & village',
      'act.a1.title': 'Reef Snorkeling',
      'act.a1.desc': 'Well-maintained gear and calm beginner guidance in clear shallow waters.',
      'act.a2.title': 'Sunrise Ridge Trekking',
      'act.a2.desc': 'Early departures along sweeping savanna trails before midday sun peaks.',
      'act.a3.title': 'Culture & Coastal Dining',
      'act.a3.desc': 'Learn traditional weaving crafts and share fresh seaside meals hosted locally.',

      'tr.kicker': '07 · Transport & Stays',
      'tr.title': 'Comfortable at every transfer',
      'tr.desc': 'Vessel class, overland vehicles, and lodging are listed transparently with each selected route.',
      'tr.t1.title': 'AC Phinisi Cabins',
      'tr.t1.desc': 'Private or shared cabins with en-suite baths and shaded lounge decks.',
      'tr.t2.title': '4WD SUV & MPV Fleet',
      'tr.t2.desc': 'Well-serviced vehicles driven by experienced local route drivers.',
      'tr.t3.title': 'Boutique Stays',
      'tr.t3.desc': 'Clean partner lodges near beaches or town centers tailored to the route.',
      'tr.t4.title': 'Airport Transfers',
      'tr.t4.desc': 'Coordinated pickups matched directly to each traveler’s flight arrival.',

      'gal.kicker': '08 · Photo Gallery',
      'gal.title': 'Six frames from Jelajah Kala routes',
      'gal.note': '6 unique HD WebP photos · static gallery',
      'gal.quote': '“The pace never felt rushed. We reached Padar well before crowds arrived, and the entire local crew was thoughtful throughout the sail.”',
      'gal.quoteBy': 'Dina & Raka Mahendra (sample review)',
      'gal.quoteMeta': 'Komodo Open Sailing Guests · Surabaya',

      'contact.kicker': '09 · Contact & Consultation',
      'contact.title': 'Plan your travel dates with us',
      'contact.addrLabel': 'Office & meeting point (sample)',
      'contact.copyBtn': 'Copy Address',
      'contact.dirBtn': 'Open Google Maps',
      'contact.waLabel': 'Trip consultant WhatsApp (sample number)',
      'contact.hours': 'Consultation hours: Daily, 08:00–20:00 WITA.',
      'contact.waBtn': 'Chat on WhatsApp',
      'contact.socialLabel': 'Social media (sample)',
      'contact.mapBar': 'Sample meeting point: Jl. Soekarno Hatta No. 14, Labuan Bajo, NTT',

      'form.title': 'Trip Consultation Form',
      'form.sub': 'Inputs validate in your browser and prepare a direct WhatsApp message (nothing is stored on a server).',
      'form.nameLabel': 'Full name *',
      'form.namePh': 'Example: Farhan Pratama',
      'form.waLabel': 'WhatsApp number *',
      'form.waPh': 'Example: 081234567890',
      'form.pkgLabel': 'Preferred package *',
      'form.pkgPh': 'Select a travel package',
      'form.optCustom': 'Custom Private Route',
      'form.paxLabel': 'Number of travelers',
      'form.monthLabel': 'Estimated departure month *',
      'form.notesLabel': 'Notes / route preferences',
      'form.notesPh': 'Example: Family trip for 4 guests, prefer easy pacing without steep hikes.',
      'form.submit': 'Prepare WhatsApp Message',
      'form.note': 'Forwarded to demo number',

      'footer.copy': '© 2026 Jelajah Kala. All rates, schedules, testimonials, addresses & contacts are demo samples.',

      'alt.padar': 'Dramatic volcanic ridges and turquoise curved bays of Padar Island Labuan Bajo in morning light',
      'alt.phinisi': 'Wooden Indonesian phinisi boat anchored in a crystal turquoise lagoon near limestone islands in Komodo',
      'alt.sumba': 'Rolling green savanna hills in East Sumba under soft morning mist',
      'alt.reef': 'Healthy colorful coral reef and schools of silver fish beneath sunlight filtering into clear Indonesian sea',
      'alt.sandbar': 'Curving untouched white sandbar surrounded by crystal blue waters in Karimunjawa',
      'alt.overland': 'Dark 4WD expedition SUV parked along a quiet misty coastal ridge road',

      'msg.copied': 'Sample address copied to clipboard.',
      'msg.copyFallback': 'Copy manually: ',
      'msg.errName': 'Please enter your full name (min. 2 characters).',
      'msg.errWa': 'Please enter a valid WhatsApp number (9–15 digits).',
      'msg.errPkg': 'Please select a travel package.',
      'msg.errMonth': 'Please choose an estimated departure month.',
      'msg.fbTitle': 'Your consultation message is ready for WhatsApp.',
      'msg.fbSub': 'Click below to open chat directly (demo sample number).',
      'msg.fbBtn': 'Continue to WhatsApp',
      'msg.waDirect': 'Hello Jelajah Kala, I would like to consult about a travel package.',
      'msg.waFloat': 'Hello Jelajah Kala, I would like to inquire about a trip.',
      'msg.waHead': 'Hello Jelajah Kala team, I would like to consult about a travel plan.',
      'msg.waName': 'Name',
      'msg.waPhone': 'WhatsApp',
      'msg.waPkg': 'Package',
      'msg.waPax': 'Travelers',
      'msg.waMonth': 'Target month',
      'msg.waNotes': 'Notes'
    }
  };

  var currentLang = 'id';
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') currentLang = saved;
  } catch (e) { /* optional */ }

  var langButtons = document.querySelectorAll('[data-lang-btn]');
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var mobileDrawer = document.querySelector('[data-mobile-drawer]');
  var drawerLinks = document.querySelectorAll('.m-link, [data-close-drawer]');
  var railLinks = document.querySelectorAll('.rail-link');
  var copyBtn = document.querySelector('[data-copy-address]');
  var copyStatus = document.querySelector('[data-copy-status]');
  var waDirect = document.querySelector('[data-wa-direct]');
  var waFloat = document.querySelector('[data-wa-float]');
  var tripForm = document.querySelector('[data-trip-form]');
  var feedbackBox = document.querySelector('[data-form-feedback]');

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.id[key] || '';
  }

  function setError(id, msg) {
    var el = document.getElementById(id);
    var err = document.querySelector('[data-error-for="' + id + '"]');
    if (el) el.classList.toggle('is-invalid', Boolean(msg));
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
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-placeholder'));
      if (val) el.setAttribute('placeholder', val);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-alt'));
      if (val) el.setAttribute('alt', val);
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
    ['travelerName', 'travelerWa', 'packageChoice', 'travelMonth'].forEach(function (id) { setError(id, ''); });

    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) { /* ignore */ }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLanguage(btn.getAttribute('data-lang-btn'));
    });
  });

  // Tutup menu otomatis saat layar berpindah ke ukuran desktop
  var desktopQuery = window.matchMedia('(min-width: 1081px)');
  function closeDrawerOnDesktop(e) {
    if (e.matches) setDrawerOpen(false);
  }
  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener('change', closeDrawerOnDesktop);
  } else if (desktopQuery.addListener) {
    desktopQuery.addListener(closeDrawerOnDesktop);
  }

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      setDrawerOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    drawerLinks.forEach(function (link) {
      link.addEventListener('click', function () { setDrawerOpen(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setDrawerOpen(false);
    });
  }

  var mapSectionToRail = {
    'beranda-travel': '#tentang-operator',
    'tentang-operator': '#tentang-operator',
    'destinasi-wisata': '#destinasi-wisata',
    'detail-destinasi': '#destinasi-wisata',
    'paket-perjalanan': '#paket-perjalanan',
    'detail-paket-itinerary': '#paket-perjalanan',
    'aktivitas-pengalaman': '#paket-perjalanan',
    'transportasi-akomodasi': '#paket-perjalanan',
    'galeri': '#galeri',
    'kontak': '#kontak'
  };

  if ('IntersectionObserver' in window && railLinks.length > 0) {
    var sections = document.querySelectorAll('main section[id]');
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var href = mapSectionToRail[entry.target.id];
        if (!href) return;
        railLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === href);
        });
      });
    }, { rootMargin: '-30% 0px -56% 0px', threshold: 0.05 });
    sections.forEach(function (s) { obs.observe(s); });
  }

  document.querySelectorAll('[data-select-pkg]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var select = document.getElementById('packageChoice');
      if (select) select.value = btn.getAttribute('data-select-pkg') || '';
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

  if (tripForm && feedbackBox) {
    tripForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('travelerName').value || '').trim();
      var wa = (document.getElementById('travelerWa').value || '').trim();
      var pkg = (document.getElementById('packageChoice').value || '').trim();
      var pax = (document.getElementById('paxCount').value || '2').trim();
      var month = (document.getElementById('travelMonth').value || '').trim();
      var notes = (document.getElementById('tripNotes').value || '').trim();

      var digits = wa.replace(/\D/g, '');
      var valid = true;

      ['travelerName', 'travelerWa', 'packageChoice', 'travelMonth'].forEach(function (id) { setError(id, ''); });
      if (name.length < 2) { setError('travelerName', t('msg.errName')); valid = false; }
      if (digits.length < 9 || digits.length > 15) { setError('travelerWa', t('msg.errWa')); valid = false; }
      if (!pkg) { setError('packageChoice', t('msg.errPkg')); valid = false; }
      if (!month) { setError('travelMonth', t('msg.errMonth')); valid = false; }

      if (!valid) {
        feedbackBox.hidden = true;
        return;
      }

      var lines = [
        t('msg.waHead'),
        '',
        t('msg.waName') + ': ' + name,
        t('msg.waPhone') + ': ' + wa,
        t('msg.waPkg') + ': ' + pkg,
        t('msg.waPax') + ': ' + pax,
        t('msg.waMonth') + ': ' + month,
        notes ? t('msg.waNotes') + ': ' + notes : ''
      ].filter(Boolean);

      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      feedbackBox.hidden = false;
      feedbackBox.textContent = '';
      var fbStrong = document.createElement('strong');
      fbStrong.textContent = t('msg.fbTitle');
      var fbSub = document.createElement('div');
      fbSub.textContent = t('msg.fbSub');
      var fbLink = document.createElement('a');
      fbLink.href = url;
      fbLink.target = '_blank';
      fbLink.rel = 'noopener noreferrer';
      fbLink.textContent = t('msg.fbBtn');
      feedbackBox.appendChild(fbStrong);
      feedbackBox.appendChild(fbSub);
      feedbackBox.appendChild(fbLink);
    });
  }

  applyLanguage(currentLang);
})();
