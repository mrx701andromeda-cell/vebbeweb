/* Paviliun Pagi — Vanilla JS interaksi dasar & dwibahasa ID/EN */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '6281234567890'; // Contoh nomor — ganti dengan nomor bisnis asli
  var ADDRESS_TEXT = 'Jl. Bukit Pagi No. 18, Coblong, Bandung 40132';
  var STORAGE_KEY = 'paviliun_pagi_lang';

  var TRANSLATIONS = {
    id: {
      'page.title': 'Paviliun Pagi — Rumah Kos Tenang & Tertata',
      'skip': 'Langsung ke konten utama',
      'nav.aria': 'Navigasi utama',
      'nav.hunian': 'Hunian',
      'nav.kamar': 'Kamar',
      'nav.fasilitas': 'Fasilitas',
      'nav.galeri': 'Galeri',
      'nav.kontak': 'Kontak',
      'nav.cta': 'Jadwalkan Survei',

      'hero.loc': 'Coblong, Bandung (contoh lokasi)',
      'hero.type': 'Rumah Kos Campur Terpisah Lantai',
      'hero.title': 'Ruang tinggal pagi<span>yang tenang &amp; tertata.</span>',
      'hero.desc': 'Dirancang agar cahaya matahari dan udara mengalir lembut setiap pagi. Paviliun Pagi menghadirkan kamar fungsional dengan kamar mandi dalam, dapur bersama bersih, dan lingkungan istirahat tanpa bising.',
      'hero.ctaPrimary': 'Jadwalkan Survei',
      'hero.ctaSecondary': 'Lihat Tipe Kamar',
      'hero.spec1.label': 'Mulai dari (contoh)',
      'hero.spec1.sub': 'per bulan · konfirmasi ketersediaan',
      'hero.spec2.label': 'Pilihan tipe',
      'hero.spec2.value': '3 Tipe Kamar',
      'hero.spec2.sub': 'Kamar Tengah · Studio · Paviliun',
      'hero.spec3.label': 'Fasilitas inti',
      'hero.spec3.value': 'Wi-Fi & Dapur',
      'hero.spec3.sub': 'Laundry mandiri · Parkir motor',
      'hero.captionLeft': 'Fasad Utama · Orientasi Timur',
      'hero.captionRight': 'Elevasi 0,00 — 6,80 m (contoh)',

      'about.captionLeft': 'Ruang Santai Tengah · Sirkulasi Silang',
      'about.captionRight': 'Skala Ruang 1 : 100',
      'about.kicker': '01 · Tentang Hunian',
      'about.title': 'Dikelola langsung dengan ritme yang tenang',
      'about.body': 'Paviliun Pagi dikelola oleh keluarga pemilik yang tinggal di sekitar lokasi (contoh profil pengelola). Konsepnya sederhana: jumlah kamar dijaga terbatas agar lorong tetap lapang, kebersihan terpantau setiap hari, dan setiap penghuni memiliki ruang fokus untuk belajar maupun bekerja.',
      'about.p1.title': 'Cahaya & ventilasi alami',
      'about.p1.text': 'Bukaan jendela tinggi dan taman dalam menjaga suhu ruangan tetap sejuk tanpa terasa pengap sepanjang hari.',
      'about.p2.title': 'Aturan umum yang jelas & manusiawi',
      'about.p2.text': 'Jam hening malam, pemisahan akses lantai, dan area terima tamu di lounge bersama membuat privasi tetap terjaga.',
      'about.p3.title': 'Keunggulan lokasi strategis',
      'about.p3.text': 'Berada di gang tenang bebas bising jalan utama namun hanya beberapa menit menuju kampus, minimarket, dan halte transportasi (contoh).',

      'rooms.kicker': '02 · Tipe Kamar',
      'rooms.title': 'Tiga pilihan ruang sesuai kebutuhan',
      'rooms.note': 'Seluruh harga, ukuran, dan status adalah data contoh — harap konfirmasi melalui WhatsApp.',
      'rooms.perMonth': '/ bulan (contoh)',
      'rooms.lbl.size': 'Ukuran kamar',
      'rooms.lbl.bath': 'Kamar mandi',
      'rooms.lbl.bed': 'Tempat tidur',
      'rooms.lbl.amen': 'Fasilitas utama',
      'rooms.lbl.cap': 'Kapasitas',
      'rooms.status': 'Status: konfirmasi via WhatsApp',
      'rooms.ask': 'Tanyakan Kamar Ini',
      'rooms.r1.meta': 'Tipe 01 · Lantai 1–2 · Maks. 1 orang',
      'rooms.r1.name': 'Kamar Tengah',
      'rooms.r1.bath': 'Dalam · Air dingin/hangat',
      'rooms.r1.amen': 'Lemari, meja, kipas / AC opsional',
      'rooms.r1.cap': '1 penghuni',
      'rooms.r2.meta': 'Tipe 02 · Menghadap Timur · Maks. 1 orang',
      'rooms.r2.bath': 'Dalam · Water heater',
      'rooms.r2.amen': 'AC, meja kerja lebar, lemari tinggi',
      'rooms.r2.cap': '1 penghuni (maks. 2 sesuai aturan)',
      'rooms.r3.meta': 'Tipe 03 · Akses Taman · Maks. 2 orang',
      'rooms.r3.name': 'Paviliun Taman',
      'rooms.r3.bath': 'Dalam · Area kering/basah',
      'rooms.r3.amen': 'AC, kulkas mini, teras kecil',
      'rooms.r3.cap': '1–2 penghuni (pasutri/rekan sesama)',

      'detail.kicker': '03 · Detail Kamar',
      'detail.title': 'Potret ruang dalam & kelengkapannya',
      'detail.lbl.area': 'Ukuran bersih',
      'detail.lbl.rate': 'Tarif bulanan (contoh)',
      'detail.lbl.deposit': 'Deposit jaminan (contoh)',
      'detail.lbl.inside': 'Fasilitas dalam kamar',
      'detail.d1.meta': 'Jendela tinggi timur · Cahaya pagi alami · Status berdasar konfirmasi',
      'detail.d1.desc': 'Cocok bagi pekerja jarak jauh maupun mahasiswa tingkat akhir yang membutuhkan meja kerja terang dan tidur nyenyak. Material lantai netral dan dinding plester halus menjaga ruang terasa lega tanpa banyak perabot berlebih.',
      'detail.d1.rate': 'Rp1.850.000 / bulan',
      'detail.d1.deposit': 'Rp500.000 (dikembalikan)',
      'detail.d1.inside': 'AC, Wi-Fi, water heater, meja',
      'detail.d1.cta': 'Cek Ketersediaan Studio',
      'detail.d2.meta': 'Proporsi ringkas · Tata simpan menyatu · Status berdasar konfirmasi',
      'detail.d2.desc': 'Lemari pakaian dan rak buku disatukan pada satu sisi dinding agar ruang gerak tetap leluasa. Dilengkapi lampu baca samping tempat tidur serta akses dekat ke koridor taman dan dapur bersama.',
      'detail.d2.rate': 'Rp1.450.000 / bulan',
      'detail.d2.deposit': 'Rp400.000 (dikembalikan)',
      'detail.d2.inside': 'Lemari tanam, meja, lampu baca',
      'detail.d2.cta': 'Cek Ketersediaan Kamar Tengah',
      'detail.d2.dim': 'Kamar Tengah · 3,8 m',

      'fac.kicker': '04 · Fasilitas Bersama',
      'fac.title': 'Ruang komunal yang dirawat setiap hari',
      'fac.lead': 'Seluruh fasilitas bersama dirancang bersih, mudah dijangkau, dan terawat agar kebutuhan harian penghuni terasa ringan.',
      'fac.f1.num': '01 / Dapur & Sarapan',
      'fac.f1.title': 'Dapur Bersama',
      'fac.f1.text': 'Dilengkapi kompor induksi/gas terawat, dispenser air minum isi ulang, wastafel, dan rak bumbu berlabel tiap kamar.',
      'fac.f2.num': '02 / Perawatan Pakaian',
      'fac.f2.title': 'Laundry & Jemuran',
      'fac.f2.text': 'Area cuci mandiri dengan mesin cuci bersama serta ruang jemur berkanopi transparan agar pakaian cepat kering.',
      'fac.f3.num': '03 / Konektivitas',
      'fac.f3.title': 'Wi-Fi Fiber',
      'fac.f3.text': 'Akses internet bersama yang tersebar di tiap lantai untuk mendukung kuliah daring maupun kerja jarak jauh (kecepatan menyesuaikan paket aktual).',
      'fac.f4.num': '04 / Kendaraan',
      'fac.f4.title': 'Parkir Motor & Sepeda',
      'fac.f4.text': 'Area parkir dalam berkanopi untuk motor dan sepeda. Slot mobil terbatas dan perlu dikonfirmasi terlebih dahulu.',
      'fac.f5.num': '05 / Interaksi Tenang',
      'fac.f5.title': 'Ruang Santai Tengah',
      'fac.f5.text': 'Area duduk semi terbuka menghadap taman dalam untuk membaca, menyeduh teh pagi, atau menerima tamu singkat.',
      'fac.f6.num': '06 / Keamanan',
      'fac.f6.title': 'Akses & CCTV Area Umum',
      'fac.f6.text': 'Pintu gerbang terkunci 24 jam dengan kunci masing-masing penghuni serta pemantauan kamera di area parkir dan koridor.',

      'price.kicker': '05 · Harga & Periode Sewa',
      'price.title': 'Skema sewa transparan bulanan & tahunan',
      'price.lead': 'Seluruh nominal di bawah merupakan ilustrasi contoh untuk kebutuhan demo. Tarif final, promo sewa tahunan, dan ketersediaan mengikuti konfirmasi langsung pengelola.',
      'price.th1': 'Tipe Kamar',
      'price.th2': 'Sewa Bulanan (contoh)',
      'price.th3': 'Sewa 6 Bulan (contoh)',
      'price.th4': 'Sewa Tahunan (contoh)',
      'price.th5': 'Deposit (contoh)',
      'price.notesTitle': 'Ketentuan Biaya (Contoh)',
      'price.n1.title': 'Listrik kamar',
      'price.n1.text': 'Menggunakan meteran token mandiri masing-masing kamar agar pemakaian lebih terukur.',
      'price.n2.title': 'Termasuk dalam sewa',
      'price.n2.text': 'Air bersih, Wi-Fi bersama, kebersihan area umum, iuran sampah, dan penggunaan dapur bersama.',
      'price.n3.title': 'Biaya tambahan opsional',
      'price.n3.text': 'Tambahan penghuni sekamar (sesuai aturan tipe kamar) atau parkir mobil terbatas berdasarkan konfirmasi.',
      'price.n4.title': 'Pembayaran & deposit',
      'price.n4.text': 'Pembayaran sewa dibayarkan di awal periode melalui transfer bank resmi pengelola. Deposit dikembalikan saat selesai sewa setelah pemeriksaan kondisi kamar.',

      'loc.kicker': '06 · Lokasi & Lingkungan',
      'loc.title': 'Tenang di dalam, dekat ke mana saja',
      'loc.lead': 'Berada di lingkungan permukiman asri dengan pepohonan peneduh di kawasan Coblong, Bandung (contoh lokasi). Jarak tempuh di bawah ini merupakan estimasi contoh dengan kendaraan roda dua.',
      'loc.d1': 'Kawasan kampus & perpustakaan utama (contoh)',
      'loc.t1': '± 5 menit · 1,4 km',
      'loc.d2': 'Minimarket, apotek & kedai makan harian (contoh)',
      'loc.t2': '± 3 menit · 450 m',
      'loc.d3': 'Halte angkutan umum / titik ojek daring (contoh)',
      'loc.t3': '± 4 menit · 600 m',
      'loc.d4': 'Pusat perkantoran & kafe kerja bersama (contoh)',
      'loc.t4': '± 10 menit · 3,1 km',
      'loc.d5': 'Klinik kesehatan & rumah sakit terdekat (contoh)',
      'loc.t5': '± 8 menit · 2,5 km',
      'loc.cta': 'Minta Pin Lokasi via WhatsApp',
      'loc.caption': 'Koridor taman dalam · pencahayaan alami sepanjang pagi hingga sore',
      'loc.mapLabel': '<strong>Titik lokasi contoh:</strong> Jl. Bukit Pagi No. 18, Coblong, Bandung 40132',
      'loc.mapBtn': 'Buka di Google Maps',

      'rules.kicker': '07 · Aturan Penghuni',
      'rules.title': 'Tata tertib ringan demi kenyamanan bersama',
      'rules.lead': 'Aturan lengkap tertulis diserahkan saat penandatanganan kesepakatan sewa (ringkasan contoh).',
      'rules.r1.title': 'Jam bertamu',
      'rules.r1.text': 'Tamu diterima di ruang santai bersama pukul 08.00–21.30 WIB. Tamu lawan jenis tidak diperkenankan masuk ke dalam kamar demi menjaga privasi seluruh penghuni.',
      'rules.r2.title': 'Jam hening malam',
      'rules.r2.text': 'Mulai pukul 22.00 WIB, mohon menjaga volume musik, panggilan telepon, dan aktivitas koridor agar penghuni lain dapat beristirahat dengan tenang.',
      'rules.r3.title': 'Kebersihan ruang bersama',
      'rules.r3.text': 'Peralatan dapur dicuci segera setelah dipakai, sampah dipilah sesuai tempatnya, dan tidak meninggalkan barang pribadi di koridor.',
      'rules.r4.title': 'Keamanan & kunci',
      'rules.r4.text': 'Pintu gerbang selalu ditutup dan dikunci kembali setiap keluar masuk. Tidak diperkenankan menggandakan kunci tanpa izin pengelola.',
      'rules.r5.title': 'Pembayaran & pemberitahuan',
      'rules.r5.text': 'Perpanjangan sewa dikonfirmasi paling lambat H-3 sebelum jatuh tempo. Rencana berhenti sewa diinformasikan minimal 30 hari sebelumnya (contoh).',
      'rules.r6.title': 'Rokok & hewan peliharaan',
      'rules.r6.text': 'Seluruh area dalam kamar dan koridor bebas asap rokok. Hewan peliharaan belum dapat diakomodasi demi kenyamanan bersama.',
      'rules.quote': '“Yang paling terasa di sini adalah pagi yang sunyi dan dapur yang selalu bersih. Rasanya pulang ke rumah yang rapi, bukan sekadar kamar sewaan.”',
      'rules.quoteBy': 'Nadia Pratama (contoh testimoni)',
      'rules.quoteRole': 'Penghuni Studio Pagi · Desainer Grafis',

      'gal.kicker': '08 · Galeri Dokumentasi',
      'gal.title': 'Enam sudut tenang Paviliun Pagi',
      'gal.lead': 'Dokumentasi ringkas bangunan, kamar, dan ruang bersama dalam tata bingkai lengkung khas Paviliun Pagi.',
      'gal.g1': 'Fasad Depan',
      'gal.g3': 'Ruang Santai',
      'gal.g4': 'Dapur Bersama',
      'gal.g6': 'Koridor Taman',

      'contact.kicker': '09 · Kontak & Survei',
      'contact.title': 'Mari berkunjung & lihat suasana langsung',
      'contact.addrLabel': 'Alamat lengkap (contoh)',
      'contact.copyBtn': 'Salin Alamat',
      'contact.dirBtn': 'Petunjuk Arah',
      'contact.waLabel': 'WhatsApp pengelola (contoh nomor)',
      'contact.hours': 'Jam layanan & survei lokasi: Senin–Minggu, 09.00–17.00 WIB (dengan janji temu).',
      'contact.waBtn': 'Chat WhatsApp Sekarang',
      'contact.socialLabel': 'Media sosial & tautan (contoh)',
      'contact.emailLink': 'Email Pengelola',

      'form.title': 'Formulir Janji Survei',
      'form.sub': 'Data diisi untuk menyiapkan pesan otomatis ke WhatsApp pengelola (tidak disimpan di server).',
      'form.nameLabel': 'Nama lengkap *',
      'form.namePh': 'Contoh: Rina Sari',
      'form.waLabel': 'Nomor WhatsApp *',
      'form.waPh': 'Contoh: 081234567890',
      'form.roomLabel': 'Tipe kamar diminati *',
      'form.roomPlaceholder': 'Pilih tipe kamar',
      'form.opt1': 'Kamar Tengah (Rp1.450.000/bln contoh)',
      'form.opt2': 'Studio Pagi (Rp1.850.000/bln contoh)',
      'form.opt3': 'Paviliun Taman (Rp2.250.000/bln contoh)',
      'form.dateLabel': 'Perkiraan mulai tinggal',
      'form.notesLabel': 'Catatan / pertanyaan tambahan',
      'form.notesPh': 'Contoh: Ingin survei hari Sabtu pukul 10.00 WIB, membawa 1 motor.',
      'form.submit': 'Kirim Permintaan Survei',
      'form.note': 'Diteruskan ke WhatsApp demo',

      'footer.copy': '© 2026 Paviliun Pagi. Seluruh harga, testimoni, alamat, dan kontak adalah contoh demo.',
      'footer.hours': 'Coblong, Bandung · Jam survei 09.00–17.00 WIB (contoh)',

      'alt.facade': 'Fasad rumah kos Paviliun Pagi dengan kisi perak vertikal, pintu lengkung, dan tanaman tropis di pagi hari',
      'alt.lounge': 'Ruang santai semi terbuka dengan lengkungan plester menghadap taman dalam yang sejuk di Paviliun Pagi',
      'alt.studio': 'Interior kamar Studio Pagi dengan jendela tinggi berkerai tipis, tempat tidur kayu, dan meja belajar menghadap cahaya pagi',
      'alt.midroom': 'Interior kamar Tengah yang rapi dengan seprai biru lembut, selimut navy, lemari kayu terang, dan meja belajar di dekat jendela',
      'alt.kitchen': 'Dapur bersama Paviliun Pagi dengan kabinet biru pucat matte, meja teraso perak, dan cahaya matahari pagi dari jendela besar',
      'alt.corridor': 'Koridor taman dalam berpaving bersih dengan bambu hias dan pintu kamar bernomor bernuansa biru keabuan',

      'msg.copied': 'Alamat contoh disalin ke papan klip.',
      'msg.copyFallback': 'Salin manual: ',
      'msg.errName': 'Mohon isi nama lengkap minimal 2 karakter.',
      'msg.errWa': 'Mohon isi nomor WhatsApp yang valid (9–15 digit).',
      'msg.errRoom': 'Silakan pilih tipe kamar yang ingin disurvei.',
      'msg.feedbackTitle': 'Pesan survei siap dikirim ke WhatsApp.',
      'msg.feedbackSub': 'Klik tombol di bawah untuk membuka percakapan langsung dengan pengelola (nomor demo contoh).',
      'msg.feedbackBtn': 'Lanjutkan ke WhatsApp',
      'msg.waDirect': 'Halo pengelola Paviliun Pagi, saya ingin menanyakan ketersediaan kamar.',
      'msg.waFloat': 'Halo Paviliun Pagi, saya ingin bertanya tentang kamar kos.',
      'msg.waFormHead': 'Halo pengelola Paviliun Pagi, saya ingin menjadwalkan survei kamar.',
      'msg.waName': 'Nama',
      'msg.waPhone': 'No. WhatsApp',
      'msg.waRoom': 'Tipe kamar diminati',
      'msg.waDate': 'Perkiraan mulai tinggal',
      'msg.waNotes': 'Catatan'
    },

    en: {
      'page.title': 'Paviliun Pagi — Calm & Ordered Boarding Residence',
      'skip': 'Skip to main content',
      'nav.aria': 'Main navigation',
      'nav.hunian': 'Residence',
      'nav.kamar': 'Rooms',
      'nav.fasilitas': 'Facilities',
      'nav.galeri': 'Gallery',
      'nav.kontak': 'Contact',
      'nav.cta': 'Book a Visit',

      'hero.loc': 'Coblong, Bandung (sample location)',
      'hero.type': 'Co-ed Residence · Separated Floors',
      'hero.title': 'Morning living spaces<span>kept calm &amp; ordered.</span>',
      'hero.desc': 'Designed so daylight and fresh air move gently through every morning. Paviliun Pagi offers functional private rooms with en-suite baths, a clean shared kitchen, and a quiet place to rest.',
      'hero.ctaPrimary': 'Book a Visit',
      'hero.ctaSecondary': 'Explore Rooms',
      'hero.spec1.label': 'Starting from (sample)',
      'hero.spec1.sub': 'per month · confirm availability',
      'hero.spec2.label': 'Room options',
      'hero.spec2.value': '3 Room Types',
      'hero.spec2.sub': 'Mid Room · Studio · Garden Pavilion',
      'hero.spec3.label': 'Core amenities',
      'hero.spec3.value': 'Wi-Fi & Kitchen',
      'hero.spec3.sub': 'Self laundry · Bike parking',
      'hero.captionLeft': 'Main Facade · East Orientation',
      'hero.captionRight': 'Elevation 0.00 — 6.80 m (sample)',

      'about.captionLeft': 'Central Lounge · Cross Ventilation',
      'about.captionRight': 'Room Scale 1 : 100',
      'about.kicker': '01 · About the Residence',
      'about.title': 'Run directly at a calm, attentive pace',
      'about.body': 'Paviliun Pagi is managed by the owner family living nearby (sample host profile). The idea is simple: keep room count limited so hallways stay airy, daily cleaning stays consistent, and every resident has quiet focus for study or work.',
      'about.p1.title': 'Natural light & ventilation',
      'about.p1.text': 'Tall window openings and an inner garden keep rooms cool and comfortable without feeling stuffy throughout the day.',
      'about.p2.title': 'Clear & considerate house rules',
      'about.p2.text': 'Night quiet hours, separated floor access, and guest seating in the shared lounge keep privacy intact.',
      'about.p3.title': 'Quiet yet well-connected location',
      'about.p3.text': 'Tucked down a calm lane away from main-road noise, yet minutes from campuses, daily shops, and transit stops (sample).',

      'rooms.kicker': '02 · Room Types',
      'rooms.title': 'Three spaces shaped around how you live',
      'rooms.note': 'All prices, dimensions, and availability notes are sample data — please confirm via WhatsApp.',
      'rooms.perMonth': '/ month (sample)',
      'rooms.lbl.size': 'Room size',
      'rooms.lbl.bath': 'Bathroom',
      'rooms.lbl.bed': 'Bed size',
      'rooms.lbl.amen': 'Key features',
      'rooms.lbl.cap': 'Capacity',
      'rooms.status': 'Status: confirm via WhatsApp',
      'rooms.ask': 'Inquire About Room',
      'rooms.r1.meta': 'Type 01 · Floor 1–2 · Max 1 guest',
      'rooms.r1.name': 'Mid Room',
      'rooms.r1.bath': 'En-suite · Cold/warm water',
      'rooms.r1.amen': 'Wardrobe, desk, fan / optional AC',
      'rooms.r1.cap': '1 resident',
      'rooms.r2.meta': 'Type 02 · East-Facing · Max 1 guest',
      'rooms.r2.bath': 'En-suite · Water heater',
      'rooms.r2.amen': 'AC, wide desk, tall wardrobe',
      'rooms.r2.cap': '1 resident (max 2 per policy)',
      'rooms.r3.meta': 'Type 03 · Garden Access · Max 2 guests',
      'rooms.r3.name': 'Garden Pavilion',
      'rooms.r3.bath': 'En-suite · Dry/wet zone',
      'rooms.r3.amen': 'AC, mini fridge, small terrace',
      'rooms.r3.cap': '1–2 residents (per house rules)',

      'detail.kicker': '03 · Room Details',
      'detail.title': 'Inside the rooms & their fittings',
      'detail.lbl.area': 'Net floor area',
      'detail.lbl.rate': 'Monthly rate (sample)',
      'detail.lbl.deposit': 'Security deposit (sample)',
      'detail.lbl.inside': 'In-room fittings',
      'detail.d1.meta': 'Tall east window · Natural morning light · Subject to confirmation',
      'detail.d1.desc': 'Ideal for remote workers or final-year students who appreciate a bright study desk and restful sleep. Neutral flooring and soft plaster walls keep the room uncluttered and airy.',
      'detail.d1.rate': 'Rp1,850,000 / month',
      'detail.d1.deposit': 'Rp500,000 (refundable)',
      'detail.d1.inside': 'AC, Wi-Fi, water heater, desk',
      'detail.d1.cta': 'Check Studio Availability',
      'detail.d2.meta': 'Compact proportion · Built-in storage · Subject to confirmation',
      'detail.d2.desc': 'Wardrobe and bookshelves align along one wall so floor space stays open. Comes with a bedside reading lamp and quick access to the garden corridor and shared kitchen.',
      'detail.d2.rate': 'Rp1,450,000 / month',
      'detail.d2.deposit': 'Rp400,000 (refundable)',
      'detail.d2.inside': 'Built-in wardrobe, desk, reading lamp',
      'detail.d2.cta': 'Check Mid Room Availability',
      'detail.d2.dim': 'Mid Room · 3.8 m',

      'fac.kicker': '04 · Shared Facilities',
      'fac.title': 'Communal spaces cared for daily',
      'fac.lead': 'Every shared area is kept clean, accessible, and well maintained so everyday routines feel effortless.',
      'fac.f1.num': '01 / Kitchen & Breakfast',
      'fac.f1.title': 'Shared Kitchen',
      'fac.f1.text': 'Equipped with maintained stove, refillable drinking water dispenser, sink, and labeled pantry shelves for each room.',
      'fac.f2.num': '02 / Garment Care',
      'fac.f2.title': 'Laundry & Drying',
      'fac.f2.text': 'Self-service washing area with shared machine and a sunlit translucent canopy for fast natural drying.',
      'fac.f3.num': '03 / Connectivity',
      'fac.f3.title': 'Fiber Wi-Fi',
      'fac.f3.text': 'Shared internet access across every floor supporting online classes and remote work (speed depends on active plan).',
      'fac.f4.num': '04 / Vehicles',
      'fac.f4.title': 'Motorbike & Bike Parking',
      'fac.f4.text': 'Covered indoor parking for motorbikes and bicycles. Car slots are limited and require prior confirmation.',
      'fac.f5.num': '05 / Quiet Gathering',
      'fac.f5.title': 'Central Lounge',
      'fac.f5.text': 'Semi-outdoor seating overlooking the inner courtyard for reading, morning tea, or receiving brief visits.',
      'fac.f6.num': '06 / Security',
      'fac.f6.title': '24h Access & CCTV',
      'fac.f6.text': 'Locked gate access with individual resident keys and security cameras covering the parking area and corridors.',

      'price.kicker': '05 · Rates & Lease Terms',
      'price.title': 'Clear monthly & annual rental options',
      'price.lead': 'All figures below are sample illustrations for demo purposes. Final rates, annual discounts, and room availability are confirmed directly by management.',
      'price.th1': 'Room Type',
      'price.th2': 'Monthly (sample)',
      'price.th3': '6 Months (sample)',
      'price.th4': 'Annual (sample)',
      'price.th5': 'Deposit (sample)',
      'price.notesTitle': 'Cost Notes (Sample)',
      'price.n1.title': 'Room electricity',
      'price.n1.text': 'Individual prepaid token meter per room so usage remains transparent and easy to track.',
      'price.n2.title': 'Included in rent',
      'price.n2.text': 'Clean water, shared Wi-Fi, common area cleaning, waste fee, and shared kitchen access.',
      'price.n3.title': 'Optional extra charges',
      'price.n3.text': 'Additional occupant (subject to room rules) or limited car parking upon confirmation.',
      'price.n4.title': 'Payment & deposit',
      'price.n4.text': 'Rent is paid at the start of each period via official bank transfer. Deposit is returned at move-out after a quick room inspection.',

      'loc.kicker': '06 · Location & Surroundings',
      'loc.title': 'Peaceful inside, close to everything',
      'loc.lead': 'Situated in a leafy residential pocket of Coblong, Bandung (sample location). Travel times below are sample estimates by motorbike.',
      'loc.d1': 'Main university district & library (sample)',
      'loc.t1': '± 5 min · 1.4 km',
      'loc.d2': 'Minimarket, pharmacy & daily eateries (sample)',
      'loc.t2': '± 3 min · 450 m',
      'loc.d3': 'Transit stop & ride-hailing pickup point (sample)',
      'loc.t3': '± 4 min · 600 m',
      'loc.d4': 'Office district & co-working cafes (sample)',
      'loc.t4': '± 10 min · 3.1 km',
      'loc.d5': 'Nearest clinic & hospital (sample)',
      'loc.t5': '± 8 min · 2.5 km',
      'loc.cta': 'Request Map Pin via WhatsApp',
      'loc.caption': 'Inner garden corridor · natural daylight from morning to late afternoon',
      'loc.mapLabel': '<strong>Sample location pin:</strong> Jl. Bukit Pagi No. 18, Coblong, Bandung 40132',
      'loc.mapBtn': 'Open in Google Maps',

      'rules.kicker': '07 · House Rules',
      'rules.title': 'Gentle guidelines for shared comfort',
      'rules.lead': 'Full written house rules are provided upon signing the rental agreement (sample summary).',
      'rules.r1.title': 'Visiting hours',
      'rules.r1.text': 'Guests are welcomed in the shared lounge from 08:00 to 21:30 WIB. Opposite-gender guests are not permitted inside private rooms to respect everyone’s privacy.',
      'rules.r2.title': 'Night quiet hours',
      'rules.r2.text': 'From 22:00 WIB onward, please keep music, calls, and corridor activity soft so other residents can rest peacefully.',
      'rules.r3.title': 'Shared space cleanliness',
      'rules.r3.text': 'Please wash kitchenware right after use, sort waste properly, and keep personal belongings clear of corridors.',
      'rules.r4.title': 'Security & keys',
      'rules.r4.text': 'Please close and relock the gate each time you enter or leave. Duplicating keys without management consent is not allowed.',
      'rules.r5.title': 'Payment & notice period',
      'rules.r5.text': 'Lease renewals are confirmed at least 3 days before due date. Move-out notices are shared at least 30 days in advance (sample).',
      'rules.r6.title': 'Smoking & pets',
      'rules.r6.text': 'All indoor rooms and corridors are smoke-free. Pets cannot be accommodated at this time for shared comfort.',
      'rules.quote': '“What stands out most is the quiet morning light and how clean the kitchen always feels. It genuinely feels like coming home, not just renting a room.”',
      'rules.quoteBy': 'Nadia Pratama (sample testimonial)',
      'rules.quoteRole': 'Studio Pagi Resident · Graphic Designer',

      'gal.kicker': '08 · Photo Gallery',
      'gal.title': 'Six quiet corners of Paviliun Pagi',
      'gal.lead': 'A concise visual overview of the building, private rooms, and shared spaces inside our signature arched frames.',
      'gal.g1': 'Front Facade',
      'gal.g3': 'Shared Lounge',
      'gal.g4': 'Shared Kitchen',
      'gal.g6': 'Garden Corridor',

      'contact.kicker': '09 · Contact & Visit',
      'contact.title': 'Come by & experience the space in person',
      'contact.addrLabel': 'Full address (sample)',
      'contact.copyBtn': 'Copy Address',
      'contact.dirBtn': 'Get Directions',
      'contact.waLabel': 'Management WhatsApp (sample number)',
      'contact.hours': 'Service & viewing hours: Monday–Sunday, 09:00–17:00 WIB (by appointment).',
      'contact.waBtn': 'Chat on WhatsApp',
      'contact.socialLabel': 'Social media & links (sample)',
      'contact.emailLink': 'Email Management',

      'form.title': 'Schedule a Viewing',
      'form.sub': 'Details prepare a pre-filled WhatsApp message directly to management (nothing is stored on a server).',
      'form.nameLabel': 'Full name *',
      'form.namePh': 'Example: Rina Sari',
      'form.waLabel': 'WhatsApp number *',
      'form.waPh': 'Example: 081234567890',
      'form.roomLabel': 'Preferred room type *',
      'form.roomPlaceholder': 'Select room type',
      'form.opt1': 'Mid Room (Rp1,450,000/mo sample)',
      'form.opt2': 'Studio Pagi (Rp1,850,000/mo sample)',
      'form.opt3': 'Garden Pavilion (Rp2,250,000/mo sample)',
      'form.dateLabel': 'Planned move-in month',
      'form.notesLabel': 'Notes / additional questions',
      'form.notesPh': 'Example: Would like to visit Saturday at 10:00 WIB, bringing 1 motorbike.',
      'form.submit': 'Send Viewing Request',
      'form.note': 'Forwarded to demo WhatsApp',

      'footer.copy': '© 2026 Paviliun Pagi. All prices, testimonials, addresses, and contacts are demo samples.',
      'footer.hours': 'Coblong, Bandung · Viewing hours 09:00–17:00 WIB (sample)',

      'alt.facade': 'Front facade of Paviliun Pagi boarding house with vertical silver louvers, arched wooden door, and morning tropical greenery',
      'alt.lounge': 'Semi-outdoor shared lounge with curved plaster archway opening onto a calm green inner courtyard',
      'alt.studio': 'Bright Studio Pagi bedroom interior with tall sheer-curtained window, oak bed frame, and morning-lit study desk',
      'alt.midroom': 'Tidy Mid Room bedroom interior with pale-blue bedding, navy throw blanket, built-in wood wardrobe, and desk by the window',
      'alt.kitchen': 'Clean shared kitchen at Paviliun Pagi with matte pale-blue cabinetry, silver terrazzo counter, and morning sunlight',
      'alt.corridor': 'Quiet sunlit inner garden corridor with stone pavers, ornamental bamboo, and numbered slate-blue room doors',

      'msg.copied': 'Sample address copied to clipboard.',
      'msg.copyFallback': 'Copy manually: ',
      'msg.errName': 'Please enter your full name (at least 2 characters).',
      'msg.errWa': 'Please enter a valid WhatsApp number (9–15 digits).',
      'msg.errRoom': 'Please select a room type to visit.',
      'msg.feedbackTitle': 'Your viewing message is ready for WhatsApp.',
      'msg.feedbackSub': 'Click below to open a direct chat with management (demo sample number).',
      'msg.feedbackBtn': 'Continue to WhatsApp',
      'msg.waDirect': 'Hello Paviliun Pagi management, I would like to ask about room availability.',
      'msg.waFloat': 'Hello Paviliun Pagi, I would like to inquire about a room.',
      'msg.waFormHead': 'Hello Paviliun Pagi management, I would like to schedule a room visit.',
      'msg.waName': 'Name',
      'msg.waPhone': 'WhatsApp No.',
      'msg.waRoom': 'Preferred room',
      'msg.waDate': 'Planned move-in',
      'msg.waNotes': 'Notes'
    }
  };

  var currentLang = 'id';
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') currentLang = saved;
  } catch (e) {
    /* localStorage optional */
  }

  var header = document.querySelector('[data-header]');
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var mobileMenu = document.querySelector('[data-mobile-menu]');
  var mobileLinks = document.querySelectorAll('.mobile-menu__link, [data-close-menu]');
  var navLinks = document.querySelectorAll('.main-nav .nav-link');
  var inquiryForm = document.querySelector('[data-inquiry-form]');
  var feedbackBox = document.querySelector('[data-form-feedback]');
  var copyBtn = document.querySelector('[data-copy-address]');
  var copyStatus = document.querySelector('[data-copy-status]');
  var langButtons = document.querySelectorAll('[data-lang-btn]');
  var waDirect = document.querySelector('[data-wa-direct]');
  var waFloat = document.querySelector('[data-wa-float]');

  function t(key) {
    return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.id[key] || '';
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

    if (waDirect) {
      waDirect.setAttribute('href', 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(t('msg.waDirect')));
    }
    if (waFloat) {
      waFloat.setAttribute('href', 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(t('msg.waFloat')));
    }

    if (copyStatus) copyStatus.textContent = '';
    if (feedbackBox) feedbackBox.hidden = true;
    ['namaLengkap', 'nomorWa', 'tipeKamar'].forEach(function (id) {
      setFieldError(id, '');
    });

    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (e) {
      /* ignore storage failure */
    }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLanguage(btn.getAttribute('data-lang-btn'));
    });
  });

  /* 1. Sticky header subtle state */
  function updateHeaderScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  }
  updateHeaderScroll();
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });

  /* 2. Mobile menu drawer toggle */
  function setMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? (currentLang === 'en' ? 'Close navigation menu' : 'Tutup menu navigasi') : (currentLang === 'en' ? 'Open navigation menu' : 'Buka menu navigasi'));
    mobileMenu.classList.toggle('is-open', isOpen);
    document.documentElement.classList.toggle('menu-open', isOpen);
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      var currentlyOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    });
  }

  // Tutup menu saat pindah ke desktop (harus sama dengan max-width: 1024px di style.css)
  var desktopQuery = window.matchMedia('(min-width: 1025px)');
  var onBreakpoint = function (e) { if (e.matches) setMenuOpen(false); };
  if (desktopQuery.addEventListener) desktopQuery.addEventListener('change', onBreakpoint);
  else desktopQuery.addListener(onBreakpoint);

  /* 3. Active navigation highlight */
  var sectionMap = {
    'beranda-kos': '#tentang-hunian',
    'tentang-hunian': '#tentang-hunian',
    'tipe-kamar': '#tipe-kamar',
    'detail-kamar': '#tipe-kamar',
    'fasilitas-bersama': '#fasilitas-bersama',
    'harga-periode-sewa': '#fasilitas-bersama',
    'lokasi-lingkungan': '#fasilitas-bersama',
    'aturan-penghuni': '#galeri',
    'galeri': '#galeri',
    'kontak': '#kontak'
  };

  if ('IntersectionObserver' in window && navLinks.length > 0) {
    var observed = document.querySelectorAll('main section[id]');
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var targetHref = sectionMap[entry.target.id];
          if (!targetHref) return;
          navLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === targetHref);
          });
        });
      },
      { rootMargin: '-32% 0px -56% 0px', threshold: 0.05 }
    );
    observed.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* 4. Prefill room selection when clicking room cards */
  var roomTriggers = document.querySelectorAll('[data-select-room]');
  var roomSelect = document.querySelector('#tipeKamar');
  roomTriggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      if (!roomSelect) return;
      roomSelect.value = trigger.getAttribute('data-select-room') || '';
    });
  });

  /* 5. Copy address helper */
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', function () {
      var label = ADDRESS_TEXT + (currentLang === 'en' ? ' (sample address)' : ' (contoh alamat)');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(label)
          .then(function () {
            copyStatus.textContent = t('msg.copied');
          })
          .catch(function () {
            copyStatus.textContent = t('msg.copyFallback') + label;
          });
      } else {
        copyStatus.textContent = t('msg.copyFallback') + label;
      }
    });
  }

  /* 6. Client-side form validation forwarded to WhatsApp */
  function setFieldError(inputId, message) {
    var input = document.getElementById(inputId);
    var err = document.querySelector('[data-error-for="' + inputId + '"]');
    if (input) {
      input.classList.toggle('is-invalid', Boolean(message));
    }
    if (err) {
      err.textContent = message || '';
    }
  }

  if (inquiryForm && feedbackBox) {
    inquiryForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var nama = (document.getElementById('namaLengkap').value || '').trim();
      var telepon = (document.getElementById('nomorWa').value || '').trim();
      var tipe = (document.getElementById('tipeKamar').value || '').trim();
      var rencana = (document.getElementById('rencanaMasuk').value || '').trim();
      var catatan = (document.getElementById('catatan').value || '').trim();

      var cleanDigits = telepon.replace(/\D/g, '');
      var valid = true;

      setFieldError('namaLengkap', '');
      setFieldError('nomorWa', '');
      setFieldError('tipeKamar', '');

      if (nama.length < 2) {
        setFieldError('namaLengkap', t('msg.errName'));
        valid = false;
      }

      if (cleanDigits.length < 9 || cleanDigits.length > 15) {
        setFieldError('nomorWa', t('msg.errWa'));
        valid = false;
      }

      if (!tipe) {
        setFieldError('tipeKamar', t('msg.errRoom'));
        valid = false;
      }

      if (!valid) {
        feedbackBox.hidden = true;
        return;
      }

      var lines = [
        t('msg.waFormHead'),
        '',
        t('msg.waName') + ': ' + nama,
        t('msg.waPhone') + ': ' + telepon,
        t('msg.waRoom') + ': ' + tipe,
        rencana ? t('msg.waDate') + ': ' + rencana : '',
        catatan ? t('msg.waNotes') + ': ' + catatan : ''
      ].filter(Boolean);

      var waUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));

      feedbackBox.hidden = false;
      feedbackBox.innerHTML =
        '<strong>' + t('msg.feedbackTitle') + '</strong>' +
        '<div>' + t('msg.feedbackSub') + '</div>' +
        '<a href="' + waUrl + '" target="_blank" rel="noopener noreferrer">' + t('msg.feedbackBtn') + '</a>';
    });
  }

  /* Initialize saved or default Indonesian language */
  applyLanguage(currentLang);
})();
