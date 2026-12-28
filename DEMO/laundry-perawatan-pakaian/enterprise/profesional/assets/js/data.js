/* =====================================================================
   CUCI CERITA — Data Contoh (DEMO) & Panduan Panel Admin
   Seluruh harga, ulasan, kode order, dan kontak bersifat ilustratif.
   ===================================================================== */
window.CC_DEMO_ADMIN = {
  email: 'admin@cucicerita.id',
  password: 'CeritaDemo2026!'
};

window.CC_DEFAULT_DB = {
  settings: {
    brandName: 'Cuci Cerita',
    taglineId: 'Atelier Laundry & Perawatan Pakaian',
    taglineEn: 'Atelier Laundry & Garment Care',
    domain: 'https://contoh-domain-anda.com',
    whatsapp: '6281200001190',
    whatsappAlt: '6281200001191',
    whatsappCorp: '6281200001192',
    phone: '(021) 5090-1190',
    email: 'halo@cucicerita.id',
    address: 'Jl. Kemang Selatan Raya No. 119, Jakarta Selatan',
    hours: 'Setiap hari, 07.00 – 21.00 WIB',
    announcementId: 'Gratis antar-jemput area Kemang & Senopati min. 3 kg — gunakan kode CERITA15 untuk order pertama.',
    announcementEn: 'Free pickup & delivery in Kemang & Senopati min. 3 kg — use code CERITA15 on your first order.',
    heroBadgeId: 'Atelier Perawatan Pakaian • Jakarta Selatan',
    heroBadgeEn: 'Garment Care Atelier • South Jakarta',
    heroTitleId: 'Pakaian bersih dengan standar atelier, bukan sekadar dicuci.',
    heroTitleEn: 'Garment care at atelier standards, never just tossed in a drum.',
    heroSubId: 'Satu mesin per pelanggan, deterjen hipoalergenik pH seimbang, setrika uap presisi, dan lacak status cucian Anda dari penjemputan hingga tiba di depan pintu.',
    heroSubEn: 'One dedicated drum per customer, pH-balanced hypoallergenic detergent, precision steam finishing, and live status tracking from pickup to doorstep.',
    ga4Id: '',
    metaPixelId: ''
  },
  services: [
    {
      id: 'sv-kiloan-lipat',
      slug: 'cuci-lipat-kiloan',
      name: 'Cuci & Lipat Kiloan',
      nameEn: 'Wash & Fold by Weight',
      category: 'kiloan',
      unit: 'kg',
      price: 11000,
      minQty: 3,
      etaHours: 48,
      featured: true,
      published: true,
      image: 'assets/images/foto-02-lipat-rapi-linen.webp',
      shortId: 'Pakaian harian dipisah warna, dicuci 1 mesin per pelanggan, dilipat rapi diikat pita twill.',
      shortEn: 'Everyday wear sorted by color, washed in a dedicated drum, neatly folded with twill tape.',
      careId: 'Suhu air 30°C • Deterjen lembut enzim nabati • Tanpa pemutih klorin • Pengeringan terukur',
      careEn: '30°C wash • Plant-enzyme gentle detergent • Chlorine-free • Controlled tumble dry',
      fabrics: ['Katun', 'Kaos harian', 'Piyama', 'Handuk', 'Sprei tipis'],
      steps: ['Sortir warna & cek saku', 'Cuci 1 drum khusus', 'Pengeringan suhu sedang', 'Lipat presisi & segel pita']
    },
    {
      id: 'sv-cuci-setrika',
      slug: 'cuci-setrika-uap',
      name: 'Cuci & Setrika Uap',
      nameEn: 'Wash & Steam Press',
      category: 'kiloan',
      unit: 'kg',
      price: 15000,
      minQty: 3,
      etaHours: 48,
      featured: true,
      published: true,
      image: 'assets/images/foto-04-setrika-uap-kemeja.webp',
      shortId: 'Paket favorit kantor & keluarga: bersih harum lembut dengan finishing uap bebas kusut.',
      shortEn: 'Home & office favorite: softly scented clean laundry finished with crisp steam pressing.',
      careId: 'Uap 140°C terkalibrasi • Pelembut hypoallergenic • Gantung/lipat sesuai permintaan',
      careEn: 'Calibrated 140°C steam • Hypoallergenic softener • Hung or folded on request',
      fabrics: ['Kemeja katun', 'Celana chino', 'Blouse harian', 'Seragam kerja'],
      steps: ['Sortir & pra-cuci kerah', 'Cuci terpisah per order', 'Setrika uap meja vakum', 'Cek kualitas & bungkus']
    },
    {
      id: 'sv-dryclean-jas',
      slug: 'dry-clean-blazer-jas',
      name: 'Dry Clean Blazer & Jas',
      nameEn: 'Suit & Blazer Dry Clean',
      category: 'dryclean',
      unit: 'pcs',
      price: 48000,
      minQty: 1,
      etaHours: 72,
      featured: true,
      published: true,
      image: 'assets/images/foto-03-dryclean-rak-gantung.webp',
      shortId: 'Solvent ramah serat untuk wol, tweed, dan jas terstruktur lengkap cover katun bernapas.',
      shortEn: 'Fabric-safe solvent cleaning for wool, tweed, and structured suits in breathable cotton covers.',
      careId: 'Perawatan tanpa rendam • Hanger bahu lebar kayu • Steaming vertikal menjaga siluet',
      careEn: 'Non-immersion care • Wide wooden shoulder hanger • Vertical steaming preserves silhouette',
      fabrics: ['Wol murni', 'Tweed', 'Jas formal', 'Blazer lined', 'Mantel ringan'],
      steps: ['Inspeksi kancing & furing', 'Pembersihan noda titik', 'Dry clean solvent lembut', 'Steaming bentuk & cover katun']
    },
    {
      id: 'sv-sepatu-tas',
      slug: 'perawatan-sepatu-dan-tas',
      name: 'Perawatan Sepatu & Tas',
      nameEn: 'Shoe & Bag Care',
      category: 'sepatu-tas',
      unit: 'pasang',
      price: 55000,
      minQty: 1,
      etaHours: 72,
      featured: true,
      published: true,
      image: 'assets/images/foto-05-perawatan-sepatu-tas.webp',
      shortId: 'Deep clean lembut dengan sikat bulu kuda, deodorisasi ozon, dan shoe tree kayu cedar.',
      shortEn: 'Gentle deep clean with horsehair brushes, ozone deodorizing, and cedar shoe trees.',
      careId: 'Tanpa mesin putar • Pengeringan ruang suhu stabil • Kondisioner kulit opsional',
      careEn: 'No tumble machines • Climate-controlled drying • Optional leather conditioning',
      fabrics: ['Kulit halus', 'Suede', 'Kanvas', 'Mesh sneaker', 'Tote bag'],
      steps: ['Diagnosa bahan & warna', 'Cuci manual sikat lembut', 'Ozonisasi anti-bau', 'Finishing & penyangga bentuk']
    },
    {
      id: 'sv-satuan-kemeja',
      slug: 'perawatan-satuan-kemeja',
      name: 'Satuan Kemeja & Blouse',
      nameEn: 'Single Shirt & Blouse Care',
      category: 'satuan',
      unit: 'pcs',
      price: 22000,
      minQty: 1,
      etaHours: 36,
      featured: false,
      published: true,
      image: 'assets/images/foto-10-gantungan-kemeja-putih.webp',
      shortId: 'Perawatan khusus kerah, manset, dan kancing mutiara untuk kemeja putih & blouse kantor.',
      shortEn: 'Dedicated collar, cuff, and button care for crisp white shirts and work blouses.',
      careId: 'Pra-treatment kerah & ketiak • Penguatan kerah opsional • Hanger kayu rapi',
      careEn: 'Collar & cuff pre-treatment • Optional light starch • Crisp wooden hanger finish',
      fabrics: ['Poplin', 'Oxford', 'Linen ringan', 'Katun Jepang'],
      steps: ['Pra-noda kerah & manset', 'Cuci suhu rendah lembut', 'Tekan kerah presisi', 'Gantung cover pelindung']
    },
    {
      id: 'sv-sutra-gaun',
      slug: 'dry-clean-sutra-kebaya',
      name: 'Dry Clean Sutra & Kebaya',
      nameEn: 'Silk & Formal Gown Care',
      category: 'dryclean',
      unit: 'pcs',
      price: 68000,
      minQty: 1,
      etaHours: 96,
      featured: false,
      published: true,
      image: 'assets/images/foto-18-blouse-sutra-krem.webp',
      shortId: 'Penanganan ekstra lembut untuk kebaya bordir, payet, sutra alam, dan gaun acara.',
      shortEn: 'Extra-delicate care for beaded kebaya, embroidery, mulberry silk, and evening gowns.',
      careId: 'Perlindungan payet tangan • pH netral sutra • Steaming jarak aman',
      careEn: 'Hand-protected beadwork • Neutral-pH silk bath • Safe-distance steam finishing',
      fabrics: ['Sutra', 'Organza', 'Brokat', 'Kebaya payet', 'Satin'],
      steps: ['Peta area payet/bordir', 'Uji luntur warna mikro', 'Cuci manual atelier', 'Steaming halus & tisu asam bebas']
    },
    {
      id: 'sv-bedcover',
      slug: 'cuci-bedcover-linen',
      name: 'Cuci Bedcover & Linen Rumah',
      nameEn: 'Duvet & Home Linen Wash',
      category: 'satuan',
      unit: 'pcs',
      price: 42000,
      minQty: 1,
      etaHours: 48,
      featured: false,
      published: true,
      image: 'assets/images/foto-13-tumpukan-handuk-katun.webp',
      shortId: 'Mesin kapasitas besar untuk duvet, bedcover king, selimut wol tipis, dan handuk tebal.',
      shortEn: 'High-capacity drums for king duvets, comforters, throws, and plush bath towels.',
      careId: 'Bilas ganda bebas residu • Sanitasi suhu higienis • Lipat tas zip ulang pakai',
      careEn: 'Double rinse residue-free • Hygienic heat sanitize • Packed in reusable zip bag',
      fabrics: ['Bedcover king/queen', 'Duvet katun', 'Sprei tencel', 'Handuk hotel'],
      steps: ['Timbang & cek robekan', 'Cuci kapasitas besar', 'Bilas ganda higienis', 'Kemasan tas simpan rapi']
    },
    {
      id: 'sv-express-6jam',
      slug: 'layanan-express-kilat',
      name: 'Express Kilat 6–12 Jam',
      nameEn: 'Express 6–12 Hour Service',
      category: 'express',
      unit: 'kg',
      price: 26000,
      minQty: 2,
      etaHours: 8,
      featured: true,
      published: true,
      image: 'assets/images/foto-21-kerah-kemeja-linen.webp',
      shortId: 'Antrean prioritas untuk perjalanan mendadak atau acara malam hari dengan kurir langsung.',
      shortEn: 'Priority queue for urgent travel or evening events with direct courier turnaround.',
      careId: 'Slot prioritas 1 mesin • Pengeringan terkontrol • Antar langsung sesuai jadwal',
      careEn: 'Priority single-drum slot • Controlled drying • Direct doorstep return',
      fabrics: ['Kemeja perjalanan', 'Pakaian kerja', 'Kaos & celana harian'],
      steps: ['Konfirmasi slot kilat', 'Pickup prioritas kurir', 'Cuci + uap langsung', 'Kirim hari yang sama']
    }
  ],
  couriers: [
    { id: 'cr-1', name: 'Raka Pratama', phone: '6281200001201', zone: 'Kemang & Bangka', vehicle: 'Van Listrik A1', active: true },
    { id: 'cr-2', name: 'Dimas Saputra', phone: '6281200001202', zone: 'Senopati & SCBD', vehicle: 'Van Listrik B2', active: true },
    { id: 'cr-3', name: 'Nadia Kusuma', phone: '6281200001203', zone: 'Pondok Indah & Cilandak', vehicle: 'Armada Motor Box E3', active: true }
  ],
  orders: [
    {
      id: 'ord-1',
      code: 'CC-104201',
      serviceId: 'sv-cuci-setrika',
      serviceName: 'Cuci & Setrika Uap',
      customerName: 'Anindya Larasati',
      customerPhone: '6281290011001',
      address: 'Jl. Kemang Timur No. 42, Jakarta Selatan',
      pickupDate: '2026-12-25',
      pickupSlot: '09:00 - 11:00',
      courierName: 'Raka Pratama',
      estQty: 5,
      actualQty: 5.4,
      estTotal: 75000,
      finalTotal: 81000,
      isExpress: false,
      status: 'dicuci',
      paymentStatus: 'paid',
      notes: 'Pisahkan kemeja putih dari celana jeans gelap.',
      createdAt: '2026-12-25T08:15:00Z'
    },
    {
      id: 'ord-2',
      code: 'CC-104208',
      serviceId: 'sv-dryclean-jas',
      serviceName: 'Dry Clean Blazer & Jas',
      customerName: 'Bima Mahendra',
      customerPhone: '6281290011002',
      address: 'Apt. Senopati Suites Lt. 12, Kebayoran Baru',
      pickupDate: '2026-12-25',
      pickupSlot: '13:00 - 15:00',
      courierName: 'Dimas Saputra',
      estQty: 2,
      actualQty: 2,
      estTotal: 96000,
      finalTotal: 96000,
      isExpress: false,
      status: 'disetrika',
      paymentStatus: 'pending',
      notes: 'Gunakan cover katun untuk dua jas navy.',
      createdAt: '2026-12-24T14:20:00Z'
    },
    {
      id: 'ord-3',
      code: 'CC-104215',
      serviceId: 'sv-sepatu-tas',
      serviceName: 'Perawatan Sepatu & Tas',
      customerName: 'Citra Wijaya',
      customerPhone: '6281290011003',
      address: 'Jl. Cipete Raya No. 18, Cilandak',
      pickupDate: '2026-12-24',
      pickupSlot: '15:00 - 17:00',
      courierName: 'Nadia Kusuma',
      estQty: 2,
      actualQty: 2,
      estTotal: 110000,
      finalTotal: 110000,
      isExpress: false,
      status: 'siap',
      paymentStatus: 'paid',
      notes: 'Sneaker kulit putih + tote bag kanvas krem.',
      createdAt: '2026-12-23T16:10:00Z'
    },
    {
      id: 'ord-4',
      code: 'CC-104219',
      serviceId: 'sv-express-6jam',
      serviceName: 'Express Kilat 6–12 Jam',
      customerName: 'Fajar Nugroho',
      customerPhone: '6281290011004',
      address: 'Jl. Wijaya II No. 9, Jakarta Selatan',
      pickupDate: '2026-12-25',
      pickupSlot: '11:00 - 13:00',
      courierName: 'Dimas Saputra',
      estQty: 3,
      actualQty: 3,
      estTotal: 78000,
      finalTotal: 78000,
      isExpress: true,
      status: 'order',
      paymentStatus: 'pending',
      notes: 'Butuh siap sebelum jam 19.00 untuk penerbangan malam.',
      createdAt: '2026-12-25T09:40:00Z'
    }
  ],
  plans: [
    {
      id: 'pl-studio',
      name: 'Personal Atelier 15 kg',
      monthlyFee: 195000,
      quotaKg: 15,
      perks: ['Gratis 2x antar-jemput per bulan', 'Prioritas antrean 36 jam', 'Termasuk kantong kanvas ulang pakai', 'Bebas pilih wangi lembut / tanpa parfum']
    },
    {
      id: 'pl-family',
      name: 'Keluarga Rapi 35 kg',
      monthlyFee: 410000,
      quotaKg: 35,
      perks: ['Gratis 4x antar-jemput per bulan', 'Gratis 1x cuci bedcover / bulan', 'Deterjen hipoalergenik khusus anak', 'Pengingat sisa kuota via WhatsApp']
    },
    {
      id: 'pl-business',
      name: 'Korporat & Hospitality',
      monthlyFee: 980000,
      quotaKg: 90,
      perks: ['Jadwal pickup rutin 3x seminggu', 'Nota rekap bulanan rapi (PDF/cetak)', 'Diskon 15% dry clean seragam & blazer', 'Jalur koordinasi WhatsApp khusus']
    }
  ],
  subscriptions: [
    {
      id: 'sub-1',
      planName: 'Keluarga Rapi 35 kg',
      customerName: 'Keluarga Hartono',
      customerPhone: '6281290022001',
      quotaKg: 35,
      usedKg: 24.5,
      monthlyFee: 410000,
      renewalDate: '2027-01-10',
      status: 'active'
    },
    {
      id: 'sub-2',
      planName: 'Korporat & Hospitality',
      customerName: 'Studio Arsitektur Ruang',
      customerPhone: '6281290022002',
      quotaKg: 90,
      usedKg: 62,
      monthlyFee: 980000,
      renewalDate: '2027-01-05',
      status: 'active'
    }
  ],
  zones: [
    { id: 'zn-1', name: 'Kemang, Bangka & Antasari', fee: 0, minFree: 3, eta: '45 – 60 menit', courier: 'Raka Pratama' },
    { id: 'zn-2', name: 'Senopati, SCBD & Wijaya', fee: 0, minFree: 3, eta: '45 – 75 menit', courier: 'Dimas Saputra' },
    { id: 'zn-3', name: 'Cipete, Cilandak & Pondok Indah', fee: 10000, minFree: 5, eta: '60 – 90 menit', courier: 'Nadia Kusuma' },
    { id: 'zn-4', name: 'Kuningan & Sudirman Pusat', fee: 15000, minFree: 6, eta: '75 – 105 menit', courier: 'Dimas Saputra' }
  ],
  promos: [
    { code: 'CERITA15', title: 'Diskon 15% Order Pertama', percent: 15, minOrder: 50000, validUntil: '2027-03-31', active: true, desc: 'Berlaku untuk seluruh layanan kiloan & satuan bagi pelanggan baru.' },
    { code: 'KILAT10', title: 'Potongan 10% Layanan Express', percent: 10, minOrder: 80000, validUntil: '2027-02-28', active: true, desc: 'Hemat untuk kebutuhan cuci kilat 6–12 jam sebelum perjalanan.' }
  ],
  standards: [
    { title: 'Satu Drum, Satu Pelanggan', code: 'STD-01', desc: 'Pakaian Anda tidak pernah dicampur dengan cucian pelanggan lain untuk menjaga kebersihan dan mencegah tertukar.', image: 'assets/images/foto-07-deretan-mesin-washer.webp' },
    { title: 'Inspeksi Label & Saku', code: 'STD-02', desc: 'Setiap potong dicek simbol perawatannya, kancing longgar dicatat, dan benda di saku dikembalikan tersegel.', image: 'assets/images/foto-08-meja-lipat-handuk.webp' },
    { title: 'Deterjen pH Seimbang', code: 'STD-03', desc: 'Formula nabati rendah busa tanpa pemutih klorin, aman untuk kulit sensitif, pakaian bayi, dan warna gelap.', image: 'assets/images/foto-09-detail-deterjen-alami.webp' },
    { title: 'Finishing Uap Meja Vakum', code: 'STD-04', desc: 'Uap panas bertekanan lembut mengangkat serat alami tanpa meninggalkan kilap gosong pada kemeja atau jas.', image: 'assets/images/foto-20-kepala-steamer-kayu.webp' }
  ],
  gallery: [
    { id: 'g01', title: 'Interior Atelier Cuci Cerita', cat: 'atelier', img: 'assets/images/foto-01-atelier-cuci-cerita.webp' },
    { id: 'g02', title: 'Lipatan Linen & Pita Twill', cat: 'kiloan', img: 'assets/images/foto-02-lipat-rapi-linen.webp' },
    { id: 'g03', title: 'Rak Gantung Dry Clean', cat: 'dryclean', img: 'assets/images/foto-03-dryclean-rak-gantung.webp' },
    { id: 'g04', title: 'Proses Setrika Uap Kemeja', cat: 'dryclean', img: 'assets/images/foto-04-setrika-uap-kemeja.webp' },
    { id: 'g05', title: 'Meja Kerja Sepatu & Tas', cat: 'sepatu-tas', img: 'assets/images/foto-05-perawatan-sepatu-tas.webp' },
    { id: 'g06', title: 'Armada Pickup & Delivery', cat: 'kurir', img: 'assets/images/foto-06-pickup-delivery-armada.webp' },
    { id: 'g07', title: 'Deretan Mesin Front-Load Stainless', cat: 'atelier', img: 'assets/images/foto-07-deretan-mesin-washer.webp' },
    { id: 'g08', title: 'Meja Lipat Kayu Ek', cat: 'atelier', img: 'assets/images/foto-08-meja-lipat-handuk.webp' },
    { id: 'g09', title: 'Deterjen & Sikat Lembut Alami', cat: 'kiloan', img: 'assets/images/foto-09-detail-deterjen-alami.webp' },
    { id: 'g10', title: 'Barisan Kemeja Putih Gantung', cat: 'dryclean', img: 'assets/images/foto-10-gantungan-kemeja-putih.webp' },
    { id: 'g11', title: 'Pencahayaan Alami Ruang Atelier', cat: 'atelier', img: 'assets/images/foto-11-jendela-cahaya-atelier.webp' },
    { id: 'g12', title: 'Tumpukan Kemeja Putih Presisi', cat: 'kiloan', img: 'assets/images/foto-12-tumpukan-kemeja-putih.webp' },
    { id: 'g13', title: 'Handuk Katun Tebal Bersih', cat: 'kiloan', img: 'assets/images/foto-13-tumpukan-handuk-katun.webp' },
    { id: 'g14', title: 'Lipatan Kemeja Biru Muda', cat: 'kiloan', img: 'assets/images/foto-14-tumpukan-kemeja-biru.webp' },
    { id: 'g15', title: 'Rak Stoples Pewangi Lembut', cat: 'atelier', img: 'assets/images/foto-15-rak-stoples-pewangi.webp' },
    { id: 'g16', title: 'Blazer Wol Abu dalam Cover', cat: 'dryclean', img: 'assets/images/foto-16-blazer-wol-abu.webp' },
    { id: 'g17', title: 'Setelan Jas Biru Navy', cat: 'dryclean', img: 'assets/images/foto-17-kemeja-biru-navy.webp' },
    { id: 'g18', title: 'Blouse Sutra Krem Halus', cat: 'dryclean', img: 'assets/images/foto-18-blouse-sutra-krem.webp' },
    { id: 'g19', title: 'Hanger Kayu Penopang Bahu', cat: 'dryclean', img: 'assets/images/foto-19-hanger-kayu-atelier.webp' },
    { id: 'g20', title: 'Steamer Uap Gagang Kayu', cat: 'atelier', img: 'assets/images/foto-20-kepala-steamer-kayu.webp' },
    { id: 'g21', title: 'Detail Kerah Linen Bebas Kusut', cat: 'dryclean', img: 'assets/images/foto-21-kerah-kemeja-linen.webp' },
    { id: 'g22', title: 'Uap Panas Ramah Serat Alami', cat: 'atelier', img: 'assets/images/foto-22-uap-bersih-pencahayaan.webp' },
    { id: 'g23', title: 'Rak Finishing & Perlengkapan', cat: 'atelier', img: 'assets/images/foto-23-rak-benang-dan-kain.webp' },
    { id: 'g24', title: 'Sneaker Kulit Putih Bersih', cat: 'sepatu-tas', img: 'assets/images/foto-24-sepatu-kulit-putih.webp' },
    { id: 'g25', title: 'Tas Kanvas Terstruktur Rapi', cat: 'sepatu-tas', img: 'assets/images/foto-25-tas-kanvas-terawat.webp' },
    { id: 'g26', title: 'Sikat Bulu Kuda Lembut', cat: 'sepatu-tas', img: 'assets/images/foto-26-sikat-bulu-kuda-alami.webp' },
    { id: 'g27', title: 'Shoe Tree Kayu Cedar', cat: 'sepatu-tas', img: 'assets/images/foto-27-shoe-tree-kayu-cedar.webp' },
    { id: 'g28', title: 'Kantong Laundry Kanvas Serut', cat: 'kurir', img: 'assets/images/foto-28-kantong-laundry-kanvas.webp' },
    { id: 'g29', title: 'Armada Van Listrik Harian', cat: 'kurir', img: 'assets/images/foto-29-armada-van-listrik.webp' },
    { id: 'g30', title: 'Etalase Storefront Cuci Cerita', cat: 'kurir', img: 'assets/images/foto-30-etalase-storefront-bersih.webp' }
  ],
  videos: [
    { id: 'vid-1', title: 'Tur Ruang Atelier & Mesin 1-Drum', desc: 'Melihat langsung pemisahan cucian per pelanggan dan standar kebersihan ruang lipat.', poster: 'assets/images/foto-01-atelier-cuci-cerita.webp', url: '' },
    { id: 'vid-2', title: 'Proses Setrika Uap & Dry Clean Jas', desc: 'Teknik uap vertikal agar siluet bahu blazer dan serat wol tetap rapi tahan lama.', poster: 'assets/images/foto-04-setrika-uap-kemeja.webp', url: '' },
    { id: 'vid-3', title: 'Perawatan Manual Sepatu Kulit & Tas', desc: 'Tahapan sikat lembut bulu kuda, ozonisasi, dan penyimpanan dengan shoe tree cedar.', poster: 'assets/images/foto-05-perawatan-sepatu-tas.webp', url: '' }
  ],
  testimonials: [
    { id: 'ts-1', name: 'Anindya Larasati', role: 'Pelanggan Langganan • Kemang', service: 'Cuci & Setrika Uap', text: 'Wangi pakaiannya lembut sekali dan tidak menyengat. Kemeja suami selalu datang bebas kusut dengan lipatan serapi butik.' },
    { id: 'ts-2', name: 'Bima Mahendra', role: 'Konsultan • Senopati', service: 'Dry Clean Blazer & Jas', text: 'Dua jas kerja saya yang sebelumnya lepek di bagian bahu kembali tegak setelah dibungkus hanger kayu dan cover katun.' },
    { id: 'ts-3', name: 'Citra Wijaya', role: 'Arsitek • Cipete', service: 'Perawatan Sepatu & Tas', text: 'Sneaker putih dan tote bag kanvas kesayangan kembali cerah tanpa merusak jahitan maupun warna kulitnya.' },
    { id: 'ts-4', name: 'Keluarga Hartono', role: 'Member Keluarga 35 kg', service: 'Paket Langganan', text: 'Sangat membantu di akhir pekan. Fitur lacak status cuciannya bikin tenang karena tahu persis kapan kurir akan tiba.' }
  ],
  faqs: [
    { q: 'Apakah cucian saya dicampur dengan pelanggan lain?', a: 'Tidak pernah. Cuci Cerita menerapkan standar satu drum satu pelanggan untuk seluruh order kiloan maupun express agar higienis dan mencegah tertukar.' },
    { q: 'Bagaimana cara melacak status cucian saya?', a: 'Setelah order tercatat, Anda menerima kode tiket berformat CC-XXXXXX. Masukkan kode tersebut di kolom Lacak Status Cucian pada halaman beranda atau order.' },
    { q: 'Apakah berat pakaian dihitung dari perkiraan atau timbangan aktual?', a: 'Kalkulator menampilkan estimasi awal. Saat tiba di atelier, cucian ditimbang ulang dengan timbangan digital terkalibrasi dan total akhir tercatat rapi di nota.' },
    { q: 'Bagaimana jika saya memiliki kulit sensitif atau pakaian bayi?', a: 'Anda dapat memilih opsi deterjen hipoalergenik tanpa pewangi tambahan pada catatan order. Seluruh formulasi kami bebas pemutih klorin.' },
    { q: 'Apakah tersedia layanan antar-jemput gratis?', a: 'Ya, gratis untuk area Kemang, Bangka, Antasari, Senopati, dan SCBD dengan minimum 3 kg. Untuk zona lain, biaya antar ringan otomatis dihitung di kalkulator.' },
    { q: 'Bagaimana kebijakan jika terjadi kerusakan atau noda membandel?', a: 'Tim kami menghubungi Anda via WhatsApp sebelum tindakan khusus. Setiap order memiliki standar garansi cuci ulang gratis jika hasil belum sesuai standar atelier.' }
  ],
  seoPages: [
    { path: 'index.html', label: 'Beranda', title: 'Cuci Cerita — Atelier Laundry & Perawatan Pakaian Premium', description: 'Laundry kiloan, setrika uap, dry clean jas, dan perawatan sepatu & tas dengan standar 1 mesin per pelanggan, antar-jemput, serta lacak status cucian.', keywords: 'laundry premium, cuci setrika uap, dry clean jakarta selatan, laundry antar jemput, perawatan sepatu tas', robots: 'index,follow' },
    { path: 'pages/tentang-laundry.html', label: 'Tentang Laundry', title: 'Tentang Cuci Cerita — Filosofi & Fasilitas Atelier Laundry', description: 'Kenali cerita, standar kebersihan, dan tim perawatan pakaian Cuci Cerita yang menjaga serat favorit Anda tetap tahan lama.', keywords: 'tentang cuci cerita, profil atelier laundry, fasilitas laundry modern', robots: 'index,follow' },
    { path: 'pages/daftar-layanan.html', label: 'Daftar Layanan', title: 'Daftar Layanan Laundry & Dry Clean — Cuci Cerita', description: 'Bandingkan layanan cuci lipat kiloan, setrika uap, dry clean blazer & sutra, perawatan sepatu & tas, serta express kilat 6–12 jam.', keywords: 'layanan laundry, cuci lipat kiloan, dry clean blazer, laundry express', robots: 'index,follow' },
    { path: 'pages/detail-perawatan.html', label: 'Detail Perawatan', title: 'Detail Perawatan Pakaian & Estimasi — Cuci Cerita', description: 'Informasi lengkap tahapan pencucian, jenis kain yang cocok, simbol perawatan, dan estimasi waktu pengerjaan setiap layanan.', keywords: 'detail perawatan kain, cara merawat jas, laundry sutra', robots: 'index,follow' },
    { path: 'pages/daftar-harga.html', label: 'Daftar Harga & Kalkulator', title: 'Daftar Harga & Kalkulator Biaya Laundry — Cuci Cerita', description: 'Transparansi tarif kiloan, satuan, dry clean, dan express lengkap dengan kalkulator estimasi biaya serta kode promo aktif.', keywords: 'harga laundry kiloan, tarif dry clean, kalkulator biaya laundry', robots: 'index,follow' },
    { path: 'pages/alur-pemesanan.html', label: 'Alur Pemesanan & Lacak', title: 'Alur Pemesanan & Lacak Status Cucian — Cuci Cerita', description: 'Panduan 6 tahap proses cucian dari order, dijemput, dicuci, disetrika, siap, hingga diantar lengkap pelacak kode CC-XXXXXX.', keywords: 'lacak status cucian, alur laundry antar jemput, tracking laundry', robots: 'index,follow' },
    { path: 'pages/pickup-delivery.html', label: 'Pickup & Delivery', title: 'Jadwal Pickup & Delivery Laundry — Cuci Cerita', description: 'Cek zona layanan gratis ongkir, estimasi waktu jemput kurir armada listrik, dan slot pengantaran harian Cuci Cerita.', keywords: 'pickup delivery laundry, kurir laundry jakarta selatan, antar jemput laundry', robots: 'index,follow' },
    { path: 'pages/standar-penanganan.html', label: 'Standar Penanganan', title: 'Standar Penanganan & Higienitas — Cuci Cerita', description: 'SOP 1 mesin per pelanggan, deterjen hipoalergenik pH seimbang, pemeriksaan saku, dan setrika uap meja vakum.', keywords: 'standar laundry higienis, deterjen hipoalergenik, sop dry clean', robots: 'index,follow' },
    { path: 'pages/paket-langganan.html', label: 'Paket Langganan', title: 'Paket Langganan Laundry Bulanan — Cuci Cerita', description: 'Hemat waktu dengan paket langganan personal, keluarga, dan korporat lengkap kuota kg transparan serta jadwal jemput rutin.', keywords: 'langganan laundry bulanan, laundry keluarga, laundry korporat', robots: 'index,follow' },
    { path: 'pages/galeri-fasilitas.html', label: 'Galeri Fasilitas', title: 'Galeri 30 Foto Fasilitas Atelier — Cuci Cerita', description: 'Dokumentasi asli ruang mesin stainless, meja lipat kayu ek, rak dry clean, perawatan sepatu, dan armada kurir Cuci Cerita.', keywords: 'galeri laundry, foto fasilitas atelier laundry, ruang setrika uap', robots: 'index,follow' },
    { path: 'pages/testimoni.html', label: 'Testimoni', title: 'Testimoni Pelanggan — Cuci Cerita', description: 'Cerita nyata pelanggan rumah tangga, profesional, dan keluarga yang mempercayakan perawatan pakaian ke Cuci Cerita.', keywords: 'testimoni cuci cerita, ulasan laundry premium, review dry clean', robots: 'index,follow' },
    { path: 'pages/promo.html', label: 'Promo', title: 'Promo & Voucher Laundry Aktif — Cuci Cerita', description: 'Dapatkan kode promo CERITA15 untuk order pertama dan potongan layanan express kilat di Cuci Cerita.', keywords: 'promo laundry, voucher diskon laundry, kode promo cuci cerita', robots: 'index,follow' },
    { path: 'pages/faq-ketentuan.html', label: 'FAQ & Ketentuan', title: 'FAQ & Ketentuan Layanan Laundry — Cuci Cerita', description: 'Jawaban lengkap seputar pemisahan cucian, timbangan aktual, garansi cuci ulang, deterjen aman kulit sensitif, dan pembayaran.', keywords: 'faq laundry, syarat ketentuan laundry, garansi laundry', robots: 'index,follow' },
    { path: 'pages/area-layanan-kontak.html', label: 'Area Layanan & Kontak', title: 'Area Layanan & Kontak Cabang — Cuci Cerita', description: 'Alamat atelier, jam buka setiap hari, jalur WhatsApp pelanggan & korporat, serta peta cakupan antar-jemput Cuci Cerita.', keywords: 'kontak cuci cerita, alamat laundry kemang, area layanan laundry', robots: 'index,follow' },
    { path: 'pages/order-konsultasi.html', label: 'Order & Konsultasi', title: 'Form Order Pickup & Konsultasi Kain — Cuci Cerita', description: 'Pesan jadwal jemput laundry secara cepat, dapatkan kode lacak CC-XXXXXX otomatis, dan konsultasikan bahan pakaian sensitif.', keywords: 'pesan laundry online, order pickup laundry, konsultasi dry clean', robots: 'index,follow' }
  ],
  logs: [
    { id: 'lg-1', time: '25 Des 2026 09:40', actor: 'Sistem', text: 'Order baru CC-104219 (Express Kilat) masuk ke antrean prioritas.' },
    { id: 'lg-2', time: '25 Des 2026 08:55', actor: 'Admin', text: 'Berat aktual CC-104201 diperbarui menjadi 5,4 kg (Total Rp81.000).' },
    { id: 'lg-3', time: '24 Des 2026 16:30', actor: 'Admin', text: 'Status CC-104215 diubah menjadi Siap Diantar.' }
  ],
  trash: []
};

window.CC_ADMIN_GUIDE = {
  ringkasan: {
    title: 'Apa fungsi halaman Ringkasan?',
    desc: 'Pusat pantau harian operasional laundry. Anda langsung melihat jumlah order aktif per tahap, jadwal kurir hari ini, order prioritas, serta rata-rata skor SEO seluruh 15 halaman.',
    tip: 'Mulai setiap pagi dari grafik status cucian untuk memastikan tidak ada order express atau siap antar yang tertunda.'
  },
  orders: {
    title: 'Apa fungsi Order & Nota?',
    desc: 'Tempat mengubah status cucian (Order → Dijemput → Dicuci → Disetrika → Siap → Diantar → Selesai), memasukkan berat timbangan aktual (kg) agar total akhir terhitung otomatis, menandai Lunas/Menunggu, serta mencetak nota pelanggan.',
    tip: 'Setiap kali status diubah di sini, pelanggan yang mengecek kode CC-XXXXXX di halaman depan langsung melihat pembaruan bilah proses air.'
  },
  kurir: {
    title: 'Apa fungsi Kurir & Pickup?',
    desc: 'Mengatur armada kurir antar-jemput dan melihat jadwal slot harian agar satu kurir tidak menerima dua penjemputan di jam yang sama.',
    tip: 'Nonaktifkan kurir yang sedang libur agar sistem menandai slot yang perlu dialihkan.'
  },
  layanan: {
    title: 'Apa fungsi Layanan & Langganan?',
    desc: 'Mengubah harga layanan kiloan/satuan/dry clean/express serta memantau sisa kuota kg pelanggan langganan bulanan beserta tombol pengingat WhatsApp.',
    tip: 'Perubahan tarif di sini otomatis memperbarui halaman Daftar Harga dan Kalkulator Biaya di website publik.'
  },
  konten: {
    title: 'Apa fungsi Konten CMS & Media?',
    desc: 'Mengubah teks banner promo, judul utama beranda (Indonesia & Inggris), slot video (maks. 3), serta mengunggah foto baru yang otomatis dikompresi ke format WebP ringan (maks. 30 foto).',
    tip: 'Gunakan foto terang dengan rasio mendatar (landscape) agar tampilan kartu di halaman depan tetap rapi.'
  },
  seo: {
    title: 'Apa fungsi Pusat SEO (15 Halaman)?',
    desc: 'Mengatur judul Google, deskripsi pencarian, dan kata kunci tiap halaman secara terpisah lengkap dengan pratinjau tampilan Google, skor 0–100, serta unduhan sitemap.xml dan robots.txt.',
    tip: 'Usahakan judul 35–65 karakter dan deskripsi 90–160 karakter agar tidak terpotong di hasil pencarian Google.'
  },
  pengaturan: {
    title: 'Apa fungsi Pengaturan Website?',
    desc: 'Mengelola nama brand, domain produksi, nomor WhatsApp, alamat atelier, jam buka, serta ID Google Analytics (GA4) dan Meta Pixel.',
    tip: 'Sebelum website tayang online, pastikan domain contoh sudah diganti ke domain asli usaha Anda.'
  },
  backup: {
    title: 'Apa fungsi Riwayat & Backup?',
    desc: 'Mencadangkan seluruh data ke file JSON, memulihkan data yang sempat dihapus ke Tong Sampah, melihat catatan aktivitas admin, atau mereset data contoh.',
    tip: 'Unduh cadangan JSON seminggu sekali untuk keamanan arsip order dan pengaturan SEO.'
  },
  panduan: {
    title: 'Buku Panduan Penggunaan Admin',
    desc: 'Ringkasan mudah untuk pemilik usaha atau staf baru agar bisa langsung mengoperasikan seluruh fitur website tanpa keahlian pemrograman.',
    tip: 'Klik tombol "Buka Panduan Cetak" untuk membuka versi lengkap yang siap disimpan sebagai PDF atau dicetak.'
  }
};

window.CC_GLOSSARY = [
  { term: 'SEO', def: 'Cara agar website laundry Anda mudah ditemukan saat orang mencari di Google.' },
  { term: 'Meta Description', def: 'Ringkasan singkat yang muncul di bawah judul halaman pada hasil pencarian Google.' },
  { term: 'WebP', def: 'Format gambar modern yang tetap tajam namun ukurannya ringan sehingga website terbuka cepat.' },
  { term: 'Kode Lacak (CC-XXXXXX)', def: 'Nomor tiket unik setiap order agar pelanggan bisa memantau progres cuciannya sendiri.' },
  { term: 'Sitemap & Robots.txt', def: 'Peta halaman dan petunjuk bagi mesin pencari agar halaman publik cepat terindeks Google.' },
  { term: 'localStorage', def: 'Penyimpanan sementara di browser untuk mode demo sebelum disambungkan ke server/Supabase.' }
];
