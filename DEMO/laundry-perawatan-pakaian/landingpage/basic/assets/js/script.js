/* Bersihara — Vanilla JS interaksi dasar & dwibahasa ID/EN */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '6281234567890'; // Contoh nomor — ganti dengan nomor resmi
  var ADDRESS_TEXT = 'Jl. Kemang Selatan VIII No. 27, Bangka, Mampang Prapatan, Jakarta Selatan 12730';
  var STORAGE_KEY = 'bersihara_lang';

  var TRANSLATIONS = {
    id: {
      'page.title': 'Bersihara — Atelier Laundry & Perawatan Pakaian',
      'skip': 'Langsung ke konten utama',
      'nav.about': 'Tentang',
      'nav.services': 'Layanan',
      'nav.pricing': 'Harga',
      'nav.gallery': 'Galeri',
      'nav.contact': 'Kontak',
      'nav.cta': 'Pesan Jemput',

      'hero.kicker': 'Perawatan Pakaian · Jakarta Selatan (contoh lokasi)',
      'hero.title': 'Pakaian bersih, serat tetap terjaga.',
      'hero.desc': 'Bersihara memisahkan setiap pesanan dalam mesin sendiri, memakai deterjen lembut sesuai jenis kain, dan menyelesaikan setrika uap rapi dengan antar jemput terjadwal langsung ke rumah Anda.',
      'hero.ctaPrimary': 'Ajukan Penjemputan',
      'hero.ctaSecondary': 'Lihat Daftar Harga',
      'hero.promoTag': 'Promo Contoh',
      'hero.promoText': 'Gratis ongkir antar jemput radius 3 km untuk pesanan pertama minimal 5 kg (ketentuan demo contoh).',
      'hero.l1.lbl': 'Layanan Populer',
      'hero.l1.val': 'Cuci Lipat & Setrika Uap',
      'hero.l2.lbl': 'Mulai Dari (contoh)',
      'hero.l3.lbl': 'Area Antar Jemput',
      'hero.l3.val': 'Radius 5 km · Terjadwal',
      'hero.l4.lbl': 'Estimasi Selesai',
      'hero.l4.val': 'Reguler 48 Jam · Kilat 24 Jam',

      'cap.f1': 'Linen & Katun · Lipatan Rapi',
      'cap.f2': 'Finishing Uap · Wol & Jas',
      'cap.f3': 'Ruang Cuci · Mesin Terpisah',
      'cap.f4': 'Kemeja & Rajut · Siap Simpan',
      'cap.f5': 'Sepatu Kulit & Kanvas',
      'cap.f6': 'Tas Jemput Kanvas · Bersihara',

      'rail.about': 'Tentang Atelier',
      'rail.aboutMeta': 'Profil, prinsip kerja & kebersihan',
      'about.kicker': 'Komitmen Perawatan',
      'about.title': 'Dirawat satu per satu, bukan dicampur massal',
      'about.desc': 'Bersihara hadir untuk Anda yang menghargai umur panjang pakaian sehari-hari maupun koleksi khusus (profil demo contoh). Setiap keranjang dipisahkan sejak penerimaan, ditimbang transparan, dan melalui pemeriksaan akhir sebelum dikemas dengan kantong kanvas atau pelindung bersih.',
      'about.p1': 'Satu pelanggan satu mesin untuk seluruh layanan kiloan dan satuan.',
      'about.p2': 'Deterjen lembut bebas pemutih keras agar warna serta serat tetap awet.',
      'about.p3': 'Konfirmasi jumlah item, catatan noda, dan estimasi selesai via WhatsApp.',
      'about.s1': 'Sistem pisah mesin per pesanan',
      'about.s2': 'Estimasi pengerjaan reguler (contoh)',
      'about.s3': 'Skor kepuasan pelanggan (contoh)',

      'rail.services': 'Layanan & Kain',
      'rail.servicesMeta': 'Kategori cuci dan spesifikasi bahan',
      'svc.kicker': 'Daftar Layanan',
      'svc.title': 'Layanan lengkap untuk rutinitas & koleksi khusus',
      'svc.note': 'Estimasi waktu & detail layanan bersifat indikatif (contoh).',
      'svc.cta': 'Pesan Layanan',
      'svc.s1.tag': '01 · Harian',
      'svc.s1.title': 'Cuci Kiloan Komplit (Lipat / Setrika Uap)',
      'svc.s1.desc': 'Ideal untuk pakaian harian seperti kaus, celana santai, dan handuk. Dicuci terpisah berdasarkan warna terang dan gelap dengan pengeringan suhu terkendali.',
      'svc.s1.meta': 'Min. 3 kg · Estimasi 24–48 jam',
      'svc.s2.tag': '02 · Satuan',
      'svc.s2.title': 'Cuci Satuan & Dry Clean',
      'svc.s2.desc': 'Penanganan khusus jas, blazer, kebaya, gaun pesta, kemeja kerja, dan pakaian berbahan sensitif agar bentuk bahu serta warna tetap terjaga.',
      'svc.s2.meta': 'Per item · Estimasi 2–3 hari kerja',
      'svc.s3.tag': '03 · Finishing',
      'svc.s3.title': 'Setrika Uap Saja',
      'svc.s3.desc': 'Untuk pakaian yang sudah bersih dari rumah. Uap bertekanan lembut meluruskan lipatan tanpa membuat kain mengkilap atau kaku.',
      'svc.s3.meta': 'Per kg / satuan · Estimasi 24 jam',
      'svc.s4.tag': '04 · Alas Kaki',
      'svc.s4.title': 'Perawatan Sepatu & Tas',
      'svc.s4.desc': 'Deep clean manual dengan sikat bulu kuda untuk sneakers kanvas, sepatu kulit, maupun tas sehari-hari termasuk pengeringan alami.',
      'svc.s4.meta': 'Per pasang · Estimasi 3 hari kerja',
      'svc.s5.tag': '05 · Rumah Tangga',
      'svc.s5.title': 'Sprei, Bed Cover & Gorden',
      'svc.s5.desc': 'Pencucian kapasitas besar untuk linen tempat tidur, selimut tebal, dan tirai jendela agar kembali segar dan bebas debu.',
      'svc.s5.meta': 'Per potong · Estimasi 2–3 hari kerja',

      'care.kicker': 'Detail Perawatan Bahan',
      'care.title': 'Metode menyesuaikan karakter setiap kain',
      'care.th1': 'Jenis Bahan / Barang',
      'care.th2': 'Metode Perawatan',
      'care.th3': 'Estimasi',
      'care.th4': 'Ketentuan Khusus',
      'care.r1.c1': 'Katun & Linen Harian',
      'care.r1.c2': 'Cuci air dingin/hangat terpisah, deterjen lembut, setrika uap.',
      'care.r1.c3': '24–48 jam',
      'care.r1.c4': 'Pakaian baru mudah luntur dipisahkan terlebih dahulu.',
      'care.r2.c1': 'Wol, Jas & Blazer',
      'care.r2.c2': 'Wet/dry clean terkontrol, steamer vertikal, gantungan berkontur.',
      'care.r2.c3': '2–3 hari',
      'care.r2.c4': 'Diperiksa label perawatan asli sebelum diproses.',
      'care.r3.c1': 'Sutra, Kebaya & Gaun',
      'care.r3.c2': 'Cuci tangan halus tanpa peras, pengeringan teduh.',
      'care.r3.c3': '3 hari',
      'care.r3.c4': 'Payet/bordir rapuh dikonfirmasi risiko melalui WhatsApp.',
      'care.r4.c1': 'Sepatu Kulit & Kanvas',
      'care.r4.c2': 'Pembersihan manual per bagian & pelembap kulit netral.',
      'care.r4.c3': '3–4 hari',
      'care.r4.c4': 'Noda cat/lem permanen diinformasikan sejak awal.',

      'rail.pricing': 'Daftar Harga',
      'rail.pricingMeta': 'Tarif transparan contoh indikatif',
      'price.kicker': 'Tarif Indikatif (contoh)',
      'price.title': 'Hitungan jelas sebelum pengerjaan dimulai',
      'price.note': 'Seluruh angka merupakan contoh demo · konfirmasi harga akhir via WhatsApp.',
      'price.perKg': '/ kg · contoh',
      'price.startItem': '/ item mulai · contoh',
      'price.startUnit': '/ unit mulai · contoh',
      'price.cta': 'Pilih Paket Ini',
      'price.c1.tag': 'Reguler 48 Jam',
      'price.c1.title': 'Cuci Kiloan',
      'price.c1.i1': 'Minimum order 3 kg per nota',
      'price.c1.i2': 'Cuci kering lipat Rp9.000 / kg',
      'price.c1.i3': 'Cuci setrika uap Rp12.000 / kg',
      'price.c1.i4': 'Layanan kilat 24 jam +Rp5.000 / kg',
      'price.c2.tag': 'Satuan & Koleksi',
      'price.c2.title': 'Dry Clean & Jas',
      'price.c2.i1': 'Kemeja / celana bahan Rp20.000 / item',
      'price.c2.i2': 'Blazer / jas 1 potong Rp35.000–55.000',
      'price.c2.i3': 'Gaun / kebaya khusus mulai Rp60.000',
      'price.c2.i4': 'Termasuk gantungan & pelindung bersih',
      'price.c3.tag': 'Rumah & Sepatu',
      'price.c3.title': 'Perawatan Khusus',
      'price.c3.i1': 'Deep clean sneakers mulai Rp45.000',
      'price.c3.i2': 'Sepatu kulit & conditioning Rp65.000',
      'price.c3.i3': 'Bed cover ukuran Queen/King Rp35.000',
      'price.c3.i4': 'Setrika uap saja Rp7.000 / kg',
      'price.fn1': 'Biaya tambahan noda berat dikonfirmasi terlebih dahulu sebelum pencucian (opsional Rp10.000–25.000, contoh).',
      'price.fn2': 'Pembayaran saat pengantaran atau transfer bank setelah nota diterima.',

      'rail.flow': 'Alur & Kurir',
      'rail.flowMeta': '6 tahap kerja & area jemput',
      'flow.kicker': 'Alur Pemesanan',
      'flow.title': 'Enam tahap rapi dari jemput hingga kembali',
      'flow.s1.t': 'Drop-Off atau Pickup',
      'flow.s1.d': 'Antar langsung ke outlet atau jadwalkan penjemputan kurir melalui formulir WhatsApp.',
      'flow.s2.t': 'Pencatatan & Nota',
      'flow.s2.d': 'Pakaian dihitung/ditimbang, dicek saku & noda, lalu dikirim rincian nota digital.',
      'flow.s3.t': 'Sortir & Proses',
      'flow.s3.d': 'Dipisah per pelanggan, warna, dan bahan sebelum masuk tahap cuci maupun spot treatment.',
      'flow.s4.t': 'Setrika & Finishing',
      'flow.s4.d': 'Pelurusan uap terkontrol untuk menghindari bekas panas sekaligus menjaga jatuhnya kain.',
      'flow.s5.t': 'Quality Check',
      'flow.s5.d': 'Pengecekan ulang kebersihan kerah, ketiak, kancing, aroma ringan, dan jumlah potongan.',
      'flow.s6.t': 'Packing & Pengantaran',
      'flow.s6.d': 'Dikemas rapi di kantong bersih dan diantar kembali sesuai jadwal atau siap diambil.',

      'pick.kicker': 'Pickup & Delivery',
      'pick.title': 'Antar jemput terjadwal tanpa menunggu lama',
      'pick.desc': 'Kurir internal Bersihara melayani penjemputan dan pengantaran pakaian menggunakan kantong kanvas tertutup agar aman saat hujan maupun panas.',
      'pick.m1.t': 'Area Layanan (contoh)',
      'pick.m1.d': 'Kemang, Cipete, Senopati, Gandaria, dan radius 5 km dari outlet.',
      'pick.m2.t': 'Jadwal Kurir',
      'pick.m2.d': 'Sesi pagi 09.00–12.00 & sore 15.00–18.30 WIB (Senin–Minggu).',
      'pick.m3.t': 'Biaya Antar Jemput',
      'pick.m3.d': 'Gratis maks. 3 km (min. 5 kg) · 3–5 km Rp10.000 pulang-pergi (contoh).',
      'pick.m4.t': 'Cara Pengajuan',
      'pick.m4.d': 'Kirim alamat, perkiraan jenis cucian, dan jam pilihan via formulir di bawah.',
      'pick.cta': 'Jadwalkan Penjemputan',

      'rail.standards': 'Standar Kerja',
      'rail.standardsMeta': 'Pemisahan, deterjen & noda',
      'std.kicker': 'Standar & Penanganan',
      'std.title': 'Prosedur higienis yang bisa Anda percaya',
      'std.r1.t': 'Pemisahan Warna & Pelanggan',
      'std.r1.d': 'Putih, warna gelap, dan kain berisiko luntur dipisah ketat. Tidak pernah digabung dengan milik pelanggan lain.',
      'std.r2.t': 'Deterjen Lembut & Tanpa Residu',
      'std.r2.d': 'Formulasi ramah kulit sensitif dengan takaran otomatis dan opsi tanpa pewangi menyengat (unscented).',
      'std.r3.t': 'Penanganan Noda Terarah',
      'std.r3.d': 'Noda minyak, kopi, tinta, atau kerah kusam diuji terlebih dahulu dengan bahan pelarut lembut sesuai warna kain.',
      'std.r4.t': 'Setrika Uap & Pengemasan Bernapas',
      'std.r4.d': 'Lipatan seragam atau gantung berkontur agar pakaian siap pakai langsung dari gantungan tanpa bau lembap.',

      'rail.gallery': 'Galeri',
      'rail.galleryMeta': '6 bingkai dokumentasi atelier',
      'gal.kicker': 'Dokumentasi Kerja',
      'gal.title': 'Enam bingkai keseharian Bersihara',
      'gal.note': '6 foto unik WebP HD (±276 KB total) · galeri dasar tanpa lightbox',
      'gal.quote': '“Kemeja kerja dan blazer selalu kembali dalam kondisi rapi tanpa bau parfum berlebihan. Penjemputannya tepat waktu sesuai jadwal yang disepakati.”',
      'gal.quoteBy': 'Nadia Kartika (contoh testimoni)',
      'gal.quoteMeta': 'Pelanggan Bulanan · Cipete',

      'rail.contact': 'Kontak',
      'rail.contactMeta': 'Outlet, peta & jemput WA',
      'contact.kicker': 'Kontak & Pemesanan',
      'contact.title': 'Atur jadwal penjemputan hari ini',
      'contact.addrLabel': 'Alamat outlet (contoh)',
      'contact.copyBtn': 'Salin Alamat',
      'contact.dirBtn': 'Buka Google Maps',
      'contact.waLabel': 'WhatsApp layanan pelanggan (contoh nomor)',
      'contact.hours': 'Jam operasional: Setiap hari, 08.00–20.30 WIB.',
      'contact.waBtn': 'Chat WhatsApp Langsung',
      'contact.socialLabel': 'Media sosial (contoh)',
      'contact.mapBar': 'Lokasi contoh: Jl. Kemang Selatan VIII No. 27, Jakarta Selatan',

      'form.title': 'Formulir Permintaan Jemput',
      'form.sub': 'Data divalidasi di browser lalu dirangkai menjadi pesan WhatsApp (tidak disimpan di server).',
      'form.nameLabel': 'Nama lengkap *',
      'form.namePh': 'Contoh: Bima Saputra',
      'form.waLabel': 'Nomor WhatsApp *',
      'form.waPh': 'Contoh: 081234567890',
      'form.svcLabel': 'Pilih layanan *',
      'form.svcPh': 'Pilih layanan utama',
      'form.slotLabel': 'Jadwal jemput *',
      'form.slotPh': 'Pilih sesi kurir',
      'form.slotMorning': 'Pagi (09.00–12.00 WIB)',
      'form.slotEvening': 'Sore (15.00–18.30 WIB)',
      'form.slotDrop': 'Antar Sendiri ke Outlet',
      'form.addrLabel': 'Alamat penjemputan / catatan lokasi *',
      'form.addrPh': 'Contoh: Jl. Cipete Raya No. 12, pagar hitam, titip di satpam.',
      'form.submit': 'Siapkan Pesan WhatsApp',
      'form.note': 'Diteruskan ke nomor demo',

      'footer.copy': '© 2026 Bersihara. Seluruh harga, promo, testimoni, alamat & kontak adalah contoh demo.',

      'alt.linen': 'Tumpukan pakaian katun dan linen berwarna ivory, putih, dan arang yang dilipat rapi dengan label kuningan',
      'alt.steam': 'Perawatan uap tangan pada blazer wol warna ivory di rel kuningan ruang kerja Bersihara',
      'alt.drum': 'Barisan mesin cuci front-load baja nirkarat di ruang kerja Bersihara dengan handuk putih terlipat rapi',
      'alt.knits': 'Kemeja putih, rajut oatmeal, dan celana wol arang terlipat presisi di meja travertine',
      'alt.shoes': 'Sepatu kulit derby espresso dan sneakers kanvas bersih bersama sikat bulu kuda',
      'alt.bag': 'Dua tas kanvas laundry katun alami bertali gelap dengan label kuningan di bangku kayu untuk layanan antar jemput',

      'msg.copied': 'Alamat contoh disalin ke papan klip.',
      'msg.copyFallback': 'Salin manual: ',
      'msg.errName': 'Isi nama lengkap minimal 2 karakter.',
      'msg.errWa': 'Isi nomor WhatsApp valid (9–15 digit).',
      'msg.errSvc': 'Pilih layanan yang dibutuhkan.',
      'msg.errSlot': 'Pilih jadwal penjemputan.',
      'msg.errAddr': 'Isi alamat penjemputan minimal 6 karakter.',
      'msg.fbTitle': 'Pesan penjemputan siap dikirim ke WhatsApp.',
      'msg.fbSub': 'Klik tombol di bawah untuk membuka percakapan (nomor demo contoh).',
      'msg.fbBtn': 'Lanjutkan ke WhatsApp',
      'msg.waDirect': 'Halo Bersihara, saya ingin bertanya tentang layanan laundry.',
      'msg.waFloat': 'Halo Bersihara, saya ingin pesan antar jemput laundry.',
      'msg.waHead': 'Halo Bersihara, saya ingin mengajukan permintaan layanan laundry.',
      'msg.waName': 'Nama',
      'msg.waPhone': 'WhatsApp',
      'msg.waSvc': 'Layanan',
      'msg.waSlot': 'Jadwal',
      'msg.waAddr': 'Alamat / Catatan'
    },

    en: {
      'page.title': 'Bersihara — Laundry & Garment Care Atelier',
      'skip': 'Skip to main content',
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.pricing': 'Pricing',
      'nav.gallery': 'Gallery',
      'nav.contact': 'Contact',
      'nav.cta': 'Book Pickup',

      'hero.kicker': 'Garment Care · South Jakarta (sample location)',
      'hero.title': 'Clean garments, fibers preserved.',
      'hero.desc': 'Bersihara runs every order in its own dedicated machine, uses gentle detergents tailored to each fabric, and finishes pieces with calm steam pressing plus scheduled door-to-door pickup.',
      'hero.ctaPrimary': 'Schedule a Pickup',
      'hero.ctaSecondary': 'View Price List',
      'hero.promoTag': 'Sample Offer',
      'hero.promoText': 'Complimentary pickup & delivery within 3 km for first orders of 5 kg or more (demo sample terms).',
      'hero.l1.lbl': 'Popular Service',
      'hero.l1.val': 'Wash, Fold & Steam Press',
      'hero.l2.lbl': 'Starting From (sample)',
      'hero.l3.lbl': 'Pickup Radius',
      'hero.l3.val': 'Within 5 km · Scheduled',
      'hero.l4.lbl': 'Turnaround',
      'hero.l4.val': 'Standard 48h · Express 24h',

      'cap.f1': 'Linen & Cotton · Crisp Fold',
      'cap.f2': 'Steam Finish · Wool & Tailoring',
      'cap.f3': 'Wash Room · Dedicated Drums',
      'cap.f4': 'Shirts & Knits · Ready to Store',
      'cap.f5': 'Leather & Canvas Footwear',
      'cap.f6': 'Canvas Pickup Tote · Bersihara',

      'rail.about': 'About Atelier',
      'rail.aboutMeta': 'Profile, standards & hygiene',
      'about.kicker': 'Care Commitment',
      'about.title': 'Cared for individually, never mixed in bulk',
      'about.desc': 'Bersihara is built for people who value the lifespan of everyday essentials and tailored pieces alike (demo sample profile). Every bag is logged separately upon arrival, weighed transparently, and inspected before wrapping in breathable canvas or garment covers.',
      'about.p1': 'One customer per machine across all weight-based and piece services.',
      'about.p2': 'Gentle detergents free from harsh bleach so colors and weave last longer.',
      'about.p3': 'Item counts, stain notes, and turnaround times confirmed via WhatsApp.',
      'about.s1': 'Dedicated machine per order',
      'about.s2': 'Standard turnaround estimate (sample)',
      'about.s3': 'Customer satisfaction score (sample)',

      'rail.services': 'Services & Fabric',
      'rail.servicesMeta': 'Care categories & fabric guides',
      'svc.kicker': 'Service Menu',
      'svc.title': 'Complete care for daily wear & specialty pieces',
      'svc.note': 'Turnaround times & descriptions are indicative samples.',
      'svc.cta': 'Order Service',
      'svc.s1.tag': '01 · Daily',
      'svc.s1.title': 'Weight-Based Wash (Fold or Steam Press)',
      'svc.s1.desc': 'Ideal for daily shirts, trousers, tees, and towels. Sorted by light and dark tones with temperature-controlled drying.',
      'svc.s1.meta': 'Min. 3 kg · Est. 24–48 hours',
      'svc.s2.tag': '02 · Per Piece',
      'svc.s2.title': 'Individual Wash & Dry Clean',
      'svc.s2.desc': 'Dedicated care for suits, blazers, kebaya, evening dresses, work shirts, and delicate textiles to protect shoulder lines and dyes.',
      'svc.s2.meta': 'Per item · Est. 2–3 business days',
      'svc.s3.tag': '03 · Finishing',
      'svc.s3.title': 'Steam Pressing Only',
      'svc.s3.desc': 'For clean garments brought from home. Controlled vertical steam relaxes creases without leaving shine or stiffness.',
      'svc.s3.meta': 'Per kg / piece · Est. 24 hours',
      'svc.s4.tag': '04 · Footwear',
      'svc.s4.title': 'Shoe & Bag Care',
      'svc.s4.desc': 'Manual deep cleaning using horsehair brushes for canvas sneakers, leather dress shoes, and daily bags with natural air drying.',
      'svc.s4.meta': 'Per pair · Est. 3 business days',
      'svc.s5.tag': '05 · Home Linen',
      'svc.s5.title': 'Bedding, Duvets & Curtains',
      'svc.s5.desc': 'Large-capacity gentle washing for bed sheets, heavy comforters, and window drapes to restore freshness and lift dust.',
      'svc.s5.meta': 'Per piece · Est. 2–3 business days',

      'care.kicker': 'Fabric Care Specifications',
      'care.title': 'Treatment adapted to every textile',
      'care.th1': 'Fabric / Item Type',
      'care.th2': 'Care Method',
      'care.th3': 'Estimate',
      'care.th4': 'Special Notes',
      'care.r1.c1': 'Daily Cotton & Linen',
      'care.r1.c2': 'Separate cool/warm wash, mild detergent, steam press.',
      'care.r1.c3': '24–48 hrs',
      'care.r1.c4': 'New dye-bleeding items are isolated first.',
      'care.r2.c1': 'Wool, Suits & Blazers',
      'care.r2.c2': 'Controlled wet/dry clean, vertical steam, contoured hanger.',
      'care.r2.c3': '2–3 days',
      'care.r2.c4': 'Original care labels checked prior to processing.',
      'care.r3.c1': 'Silk, Kebaya & Gowns',
      'care.r3.c2': 'Gentle hand wash without wringing, shaded flat drying.',
      'care.r3.c3': '3 days',
      'care.r3.c4': 'Beading or delicate embroidery reviewed via WhatsApp.',
      'care.r4.c1': 'Leather & Canvas Shoes',
      'care.r4.c2': 'Sectional hand brushing & neutral leather balm.',
      'care.r4.c3': '3–4 days',
      'care.r4.c4': 'Permanent paint or glue marks flagged upfront.',

      'rail.pricing': 'Price List',
      'rail.pricingMeta': 'Clear indicative sample rates',
      'price.kicker': 'Indicative Rates (sample)',
      'price.title': 'Transparent pricing before washing begins',
      'price.note': 'All rates are demo samples · final quote confirmed via WhatsApp.',
      'price.perKg': '/ kg · sample',
      'price.startItem': '/ item from · sample',
      'price.startUnit': '/ unit from · sample',
      'price.cta': 'Select This Service',
      'price.c1.tag': 'Standard 48h',
      'price.c1.title': 'Weight-Based',
      'price.c1.i1': 'Minimum order 3 kg per ticket',
      'price.c1.i2': 'Wash & fold Rp9.000 / kg',
      'price.c1.i3': 'Wash & steam press Rp12.000 / kg',
      'price.c1.i4': 'Express 24h option +Rp5.000 / kg',
      'price.c2.tag': 'Pieces & Tailoring',
      'price.c2.title': 'Dry Clean & Suits',
      'price.c2.i1': 'Dress shirt / trousers Rp20.000 / item',
      'price.c2.i2': 'Single blazer / jacket Rp35.000–55.000',
      'price.c2.i3': 'Specialty gowns / kebaya from Rp60.000',
      'price.c2.i4': 'Includes hanger & breathable cover',
      'price.c3.tag': 'Home & Footwear',
      'price.c3.title': 'Specialty Care',
      'price.c3.i1': 'Sneaker deep clean from Rp45.000',
      'price.c3.i2': 'Leather care & conditioning Rp65.000',
      'price.c3.i3': 'Queen/King duvet Rp35.000',
      'price.c3.i4': 'Steam press only Rp7.000 / kg',
      'price.fn1': 'Heavy stain treatment is quoted before washing (optional Rp10.000–25.000, sample).',
      'price.fn2': 'Payment upon delivery or bank transfer after digital receipt is sent.',

      'rail.flow': 'Flow & Courier',
      'rail.flowMeta': '6 steps & pickup coverage',
      'flow.kicker': 'Order Flow',
      'flow.title': 'Six disciplined steps from pickup to return',
      'flow.s1.t': 'Drop-Off or Pickup',
      'flow.s1.d': 'Bring items to our counter or book a courier slot through the WhatsApp form.',
      'flow.s2.t': 'Intake & Receipt',
      'flow.s2.d': 'Items are counted/weighed, pockets and stains checked, and a digital ticket sent.',
      'flow.s3.t': 'Sorting & Wash',
      'flow.s3.d': 'Separated by customer, tone, and textile before washing or targeted spot care.',
      'flow.s4.t': 'Steam & Finishing',
      'flow.s4.d': 'Controlled steam pressing restores shape without scorching or fabric shine.',
      'flow.s5.t': 'Quality Check',
      'flow.s5.d': 'Collars, cuffs, buttons, fresh light scent, and item counts verified prior to packing.',
      'flow.s6.t': 'Packing & Return',
      'flow.s6.d': 'Wrapped neatly in clean totes and delivered back on schedule or held for pickup.',

      'pick.kicker': 'Pickup & Delivery',
      'pick.title': 'Scheduled door-to-door service, right on time',
      'pick.desc': 'Bersihara’s internal courier collects and delivers garments inside enclosed canvas totes to keep pieces safe from rain and dust.',
      'pick.m1.t': 'Service Area (sample)',
      'pick.m1.d': 'Kemang, Cipete, Senopati, Gandaria, and within 5 km of our shop.',
      'pick.m2.t': 'Courier Windows',
      'pick.m2.d': 'Morning 09:00–12:00 & afternoon 15:00–18:30 WIB (Daily).',
      'pick.m3.t': 'Delivery Fee',
      'pick.m3.d': 'Free within 3 km (min. 5 kg) · 3–5 km Rp10.000 round-trip (sample).',
      'pick.m4.t': 'How to Book',
      'pick.m4.d': 'Share your address, estimated items, and preferred window below.',
      'pick.cta': 'Schedule Courier',

      'rail.standards': 'Standards',
      'rail.standardsMeta': 'Sorting, detergent & stains',
      'std.kicker': 'Standards & Handling',
      'std.title': 'Hygienic routines you can rely on',
      'std.r1.t': 'Color & Order Separation',
      'std.r1.d': 'Whites, darks, and bleeding garments are isolated strictly and never mixed across customers.',
      'std.r2.t': 'Mild, Residue-Free Detergent',
      'std.r2.d': 'Skin-friendly formulas dosed accurately, with an unscented option available on request.',
      'std.r3.t': 'Targeted Stain Removal',
      'std.r3.d': 'Oil, coffee, ink, and collar dullness are spot-tested gently to protect original dye.',
      'std.r4.t': 'Steam Finish & Breathable Wrap',
      'std.r4.d': 'Consistent folds or contoured hangers so clothes arrive fresh and closet-ready.',

      'rail.gallery': 'Gallery',
      'rail.galleryMeta': '6 atelier documentation frames',
      'gal.kicker': 'Atelier Gallery',
      'gal.title': 'Six frames from daily work at Bersihara',
      'gal.note': '6 unique HD WebP photos (~276 KB total) · static gallery',
      'gal.quote': '“Dress shirts and blazers always come back crisply pressed without overpowering perfume. Couriers arrive exactly inside the window we picked.”',
      'gal.quoteBy': 'Nadia Kartika (sample review)',
      'gal.quoteMeta': 'Monthly Client · Cipete',

      'rail.contact': 'Contact',
      'rail.contactMeta': 'Shop, map & WA pickup',
      'contact.kicker': 'Contact & Orders',
      'contact.title': 'Arrange your pickup window today',
      'contact.addrLabel': 'Outlet address (sample)',
      'contact.copyBtn': 'Copy Address',
      'contact.dirBtn': 'Open Google Maps',
      'contact.waLabel': 'Customer care WhatsApp (sample number)',
      'contact.hours': 'Opening hours: Daily, 08:00–20:30 WIB.',
      'contact.waBtn': 'Chat on WhatsApp',
      'contact.socialLabel': 'Social media (sample)',
      'contact.mapBar': 'Sample outlet: Jl. Kemang Selatan VIII No. 27, South Jakarta',

      'form.title': 'Pickup Request Form',
      'form.sub': 'Validated in your browser and formatted into a WhatsApp message (nothing is stored on a server).',
      'form.nameLabel': 'Full name *',
      'form.namePh': 'Example: Bima Saputra',
      'form.waLabel': 'WhatsApp number *',
      'form.waPh': 'Example: 081234567890',
      'form.svcLabel': 'Select service *',
      'form.svcPh': 'Choose primary service',
      'form.slotLabel': 'Pickup slot *',
      'form.slotPh': 'Choose courier window',
      'form.slotMorning': 'Morning (09:00–12:00 WIB)',
      'form.slotEvening': 'Afternoon (15:00–18:30 WIB)',
      'form.slotDrop': 'Drop Off at Outlet',
      'form.addrLabel': 'Pickup address / location note *',
      'form.addrPh': 'Example: Jl. Cipete Raya No. 12, black gate, leave with security.',
      'form.submit': 'Prepare WhatsApp Message',
      'form.note': 'Forwarded to demo number',

      'footer.copy': '© 2026 Bersihara. All prices, promos, reviews, addresses & contacts are demo samples.',

      'alt.linen': 'Neatly folded warm ivory, white, and charcoal cotton and linen garments with a brushed brass tag',
      'alt.steam': 'Hand-steaming an ivory wool blazer hanging from a minimalist brass rack at Bersihara',
      'alt.drum': 'Commercial stainless steel front-load washing machines in Bersihara workshop with folded white towels',
      'alt.knits': 'Crisply folded white dress shirts, oatmeal knitwear, and charcoal trousers on a travertine table',
      'alt.shoes': 'Clean espresso leather derby shoes and off-white canvas sneakers beside a wooden horsehair brush',
      'alt.bag': 'Two structured unbleached cotton canvas laundry bags with dark handles and brass clasp tags on an oak bench',

      'msg.copied': 'Sample address copied to clipboard.',
      'msg.copyFallback': 'Copy manually: ',
      'msg.errName': 'Please enter your full name (min. 2 characters).',
      'msg.errWa': 'Please enter a valid WhatsApp number (9–15 digits).',
      'msg.errSvc': 'Please select a laundry service.',
      'msg.errSlot': 'Please choose a pickup slot.',
      'msg.errAddr': 'Please provide pickup address details (min. 6 characters).',
      'msg.fbTitle': 'Your pickup message is ready for WhatsApp.',
      'msg.fbSub': 'Click below to open the chat directly (demo sample number).',
      'msg.fbBtn': 'Continue to WhatsApp',
      'msg.waDirect': 'Hello Bersihara, I would like to inquire about your laundry services.',
      'msg.waFloat': 'Hello Bersihara, I would like to schedule a laundry pickup.',
      'msg.waHead': 'Hello Bersihara, I would like to request a laundry service.',
      'msg.waName': 'Name',
      'msg.waPhone': 'WhatsApp',
      'msg.waSvc': 'Service',
      'msg.waSlot': 'Schedule',
      'msg.waAddr': 'Address / Notes'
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
  var drawerBackdrop = document.querySelector('[data-drawer-backdrop]');
  var drawerLinks = document.querySelectorAll('.m-link, [data-close-drawer]');
  var navLinks = document.querySelectorAll('.nav-link');
  var copyBtn = document.querySelector('[data-copy-address]');
  var copyStatus = document.querySelector('[data-copy-status]');
  var waDirect = document.querySelector('[data-wa-direct]');
  var waFloat = document.querySelector('[data-wa-float]');
  var orderForm = document.querySelector('[data-order-form]');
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
    ['custName', 'custWa', 'serviceChoice', 'pickupSlot', 'pickupAddr'].forEach(function (id) { setError(id, ''); });

    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) { /* ignore */ }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLanguage(btn.getAttribute('data-lang-btn'));
    });
  });

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-label', open
      ? (currentLang === 'en' ? 'Close navigation menu' : 'Tutup menu navigasi')
      : (currentLang === 'en' ? 'Open navigation menu' : 'Buka menu navigasi'));
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    if (drawerBackdrop) {
      drawerBackdrop.classList.toggle('is-open', open);
      drawerBackdrop.setAttribute('aria-hidden', String(!open));
    }
    document.body.classList.toggle('drawer-open', open);
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      setDrawerOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    if (drawerBackdrop) {
      drawerBackdrop.addEventListener('click', function () { setDrawerOpen(false); });
    }
    drawerLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href');
        if (href && href.charAt(0) === '#') {
          var target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            setDrawerOpen(false);
            window.setTimeout(function () {
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 30);
            return;
          }
        }
        setDrawerOpen(false);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setDrawerOpen(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) setDrawerOpen(false);
    });
  }

  var mapSectionToNav = {
    'beranda-laundry': '#tentang-laundry',
    'tentang-laundry': '#tentang-laundry',
    'daftar-layanan': '#daftar-layanan',
    'detail-perawatan': '#daftar-layanan',
    'daftar-harga': '#daftar-harga',
    'alur-pemesanan': '#daftar-harga',
    'pickup-delivery': '#daftar-harga',
    'standar-penanganan': '#daftar-harga',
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
    }, { rootMargin: '-28% 0px -58% 0px', threshold: 0.05 });
    sections.forEach(function (s) { obs.observe(s); });
  }

  document.querySelectorAll('[data-select-svc]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var select = document.getElementById('serviceChoice');
      if (select) select.value = btn.getAttribute('data-select-svc') || '';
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

  if (orderForm && feedbackBox) {
    orderForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('custName').value || '').trim();
      var wa = (document.getElementById('custWa').value || '').trim();
      var svc = (document.getElementById('serviceChoice').value || '').trim();
      var slot = (document.getElementById('pickupSlot').value || '').trim();
      var addr = (document.getElementById('pickupAddr').value || '').trim();

      var digits = wa.replace(/\D/g, '');
      var valid = true;

      ['custName', 'custWa', 'serviceChoice', 'pickupSlot', 'pickupAddr'].forEach(function (id) { setError(id, ''); });
      if (name.length < 2) { setError('custName', t('msg.errName')); valid = false; }
      if (digits.length < 9 || digits.length > 15) { setError('custWa', t('msg.errWa')); valid = false; }
      if (!svc) { setError('serviceChoice', t('msg.errSvc')); valid = false; }
      if (!slot) { setError('pickupSlot', t('msg.errSlot')); valid = false; }
      if (addr.length < 6) { setError('pickupAddr', t('msg.errAddr')); valid = false; }

      if (!valid) {
        feedbackBox.hidden = true;
        return;
      }

      var lines = [
        t('msg.waHead'),
        '',
        t('msg.waName') + ': ' + name,
        t('msg.waPhone') + ': ' + wa,
        t('msg.waSvc') + ': ' + svc,
        t('msg.waSlot') + ': ' + slot,
        t('msg.waAddr') + ': ' + addr
      ];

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
