(function(){
  'use strict';
  var WA = '6281234567890';
  var lang = 'id';
  var activeCat = 'all';
  var selectedProdId = 'arva-desk-lamp';
  var selectedVarId = 'graphite';
  var activeColId = 'standard';
  var revIdx = 0;
  var lbIdx = null;
  var openFaq = 'faq-1';
  var openGuide = 'g-1';

  var fmt = function(n){ return 'Rp' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.'); };
  var waUrl = function(t){ return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };

  var I18N = {
    id:{navAbout:'Tentang',navCat:'Kategori',navCatalog:'Katalog',navColl:'Koleksi',navPromo:'Promo',navGallery:'Galeri',navContact:'Kontak',heroCoord:'KATALOG EDISI 2026',heroTitle:'Objek Fungsional dengan Presisi Arsitektural.',heroDesc:'Koleksi lampu meja anodized, dudukan baja cobalt, wadah keramik matte, dan tata meja modular dengan lembar spesifikasi dimensi milimeter.',heroPrimary:'Jelajahi Katalog →',heroSecondary:'Konsultasi WhatsApp',mSku:'SKU Katalog',mCat:'Kategori',mScale:'Skala Presisi',heroSub:'Aluminium Anodized + Opal Glass',inspectBtn:'Lihat Spesifikasi',tile1:'Lampu Meja & Gantung',tile2:'Penawaran Set Kurasi (Contoh)',tile3:'Galeri Material & Detail',sampleNotice:'Data harga, stok, alamat, dan ulasan di situs ini bersifat contoh.',showroomLbl:'RUANG PAMER · BANDUNG (CONTOH)',aboutCoord:'TENTANG STUDIO',aboutTitle:'Merancang Objek Tenang untuk Ruang Kerja Modern',aboutBody:'Objekta Studio mengkurasi objek meja dan pencahayaan dalam jumlah terbatas. Setiap bentuk diukur agar mudah dipadukan pada meja kayu, beton, maupun baja tanpa memenuhi ruang pandang.',visionLbl:'Visi',visionText:'Menghadirkan katalog objek arsitektural lokal yang tahan pakai, terukur jelas, dan jujur pada karakter materialnya.',missionLbl:'Misi',missionText:'Menyediakan informasi spesifikasi terbuka, varian warna terarah, dan konsultasi pemesanan langsung sebelum pengiriman.',catCoord:'KATEGORI PRODUK',catTitle:'Struktur Kategori & Pintasan Katalog',catDesc:'Pilih kategori di bawah untuk langsung menyaring daftar SKU pada bagian Katalog Produk.',cat1T:'Pencahayaan Arsitektural',cat1D:'Lampu meja dan lampu gantung dengan difuser opal glass lembut serta rumah aluminium anodized presisi.',cat2T:'Dudukan & Meja Samping',cat2D:'Rangka baja tekuk powder-coat cobalt berpadu dudukan kayu ash pucat yang stabil.',cat3T:'Wadah & Baki Keramik',cat3D:'Set keramik stoneware matte untuk rak arsitektural maupun ruang terima tamu.',cat4T:'Aksesori & Tata Meja',cat4D:'Tray modular aluminium CNC untuk menjaga peralatan gambar dan alat tulis tetap terstruktur.',catalogCoord:'DAFTAR SKU',catalogTitle:'Katalog Produk Objekta Studio',catalogDesc:'Seluruh harga tertera adalah harga contoh belum termasuk ongkos kirim.',detailCoord:'LEMBAR SPESIFIKASI',detailTitle:'Detail & Varian Produk Aktif',collCoord:'KOLEKSI & VARIAN',collTitle:'Kurasi Paket & Kombinasi Palet',spotCoord:'PRODUK UNGGULAN',spotTitle:'Luma Pendant Arc 05 untuk Ruang Diskusi',spotDesc:'Sebaran cahaya horizontal dari baja sikat stainless dan difuser opal buram membantu menjaga fokus tanpa menyilaukan peserta rapat.',promoCoord:'PROMO & BUNDLING',promoTitle:'Penawaran Set Contoh & Ketentuan Stok',promoNote:'Promo di bawah adalah contoh ilustrasi katalog.',pr1T:'Bundling Meja Kerja (Contoh Hemat 10%)',pr1D:'Berlaku untuk kombinasi OBJ-01 + OBJ-03 + OBJ-04 dalam satu konfirmasi WhatsApp.',pr2T:'Konsultasi Palet & Tata Ruang',pr2D:'Rekomendasi warna Cobalt / Graphite / Cloud sesuai foto meja kerja Anda.',pr3T:'Pemesanan Batch Studio / Kafe',pr3D:'Pembelian 5+ unit sejenis memperoleh jadwal batch dan opsi peti kayu khusus.',promoCta:'Cek Ketersediaan Promo',orderCoord:'PANDUAN PEMESANAN',orderTitle:'Empat Langkah Pemesanan Tanpa Kerumitan',sh1T:'AREA & ESTIMASI (CONTOH)',sh1D:'Pulau Jawa 1–4 hari kerja, luar Jawa 4–7 hari kerja melalui ekspedisi rekanan dengan opsi asuransi.',sh2T:'PENGEMASAN AMAN',sh2D:'Kaca opal dan keramik dilapisi busa pengaman khusus serta kardus ganda. Peti kayu opsional untuk luar kota.',sh3T:'KETENTUAN RETUR',sh3D:'Klaim kerusakan pengiriman diterima maksimal 2×24 jam dengan video unboxing utuh (kebijakan contoh).',galCoord:'GALERI & VIDEO',galTitle:'Dokumentasi Detail Material & Ruang Pamer',galHint:'Klik foto untuk membuka Lightbox. Gunakan tombol panah atau ESC.',vidHead:'Pratinjau Video Eksternal (2 Slot Maksimal)',v1T:'Proses Finishing Aluminium & Opal Glass',v2T:'Tur Ruang Pamer & Tata Meja Modular',vSub:'Slot tautan video eksternal demo (dapat diganti URL klien).',revCoord:'ULASAN PELANGGAN',revTitle:'Catatan Pemakaian Klien (Contoh)',guideCoord:'PANDUAN & ARTIKEL',guideTitle:'Referensi Ukuran, Cahaya, & Perawatan',faqCoord:'TANYA JAWAB',faqTitle:'Pertanyaan yang Sering Diajukan',conCoord:'KONTAK & LOKASI',conTitle:'Hubungi Tim Kurasi Objekta Studio',conDesc:'Kirim kebutuhan produk atau pertanyaan ukuran lewat formulir tervalidasi untuk diteruskan ke WhatsApp.',addrLbl:'ALAMAT (CONTOH)',fName:'Nama Lengkap',fContact:'Nomor WhatsApp / Email',fProd:'Kode Produk / Kebutuhan',fMsg:'Pesan / Pertanyaan',fSubmit:'Kirim Pesan ke WhatsApp',fOk:'Formulir valid. Jika WhatsApp belum terbuka otomatis, gunakan tombol WhatsApp mengambang di pojok kanan bawah.',footNote:'Website demo satu halaman Objekta Studio. Seluruh data harga, alamat, stok, dan testimoni merupakan contoh.',footNav:'Navigasi Halaman'},
    en:{navAbout:'About',navCat:'Categories',navCatalog:'Catalog',navColl:'Collections',navPromo:'Offers',navGallery:'Gallery',navContact:'Contact',heroCoord:'2026 CATALOG EDITION',heroTitle:'Functional Objects with Architectural Precision.',heroDesc:'Curated anodized desk lamps, matte cobalt steel seating, stoneware vessels, and modular desk trays backed by clear millimeter specifications.',heroPrimary:'Browse Catalog →',heroSecondary:'Consult on WhatsApp',mSku:'Catalog SKUs',mCat:'Categories',mScale:'Spec Scale',heroSub:'Anodized Aluminum + Opal Glass',inspectBtn:'Inspect Specs',tile1:'Desk & Pendant Lamps',tile2:'Curated Set Offers (Sample)',tile3:'Material Gallery & Details',sampleNotice:'Sample pricing, stock notes, address, and reviews shown here are illustrative.',showroomLbl:'SHOWROOM · BANDUNG (SAMPLE)',aboutCoord:'ABOUT THE STUDIO',aboutTitle:'Quietly Engineered Objects for Focused Workspaces',aboutBody:'Objekta Studio curates small-batch luminaires and desk objects shaped to sit effortlessly on timber, concrete, or steel surfaces without visual clutter.',visionLbl:'Vision',visionText:'To build a lasting catalog of honest architectural objects documented with transparent measurements and material integrity.',missionLbl:'Mission',missionText:'To provide clear technical specs, cohesive finish options, and direct WhatsApp consultation ahead of every dispatch.',catCoord:'PRODUCT CATEGORIES',catTitle:'Category Matrix & Catalog Shortcuts',catDesc:'Select any category below to filter and jump straight to the matching SKU cards in the Catalog.',cat1T:'Architectural Lighting',cat1D:'Desk and pendant luminaires pairing frosted opal glass diffusers with anodized aluminum housings.',cat2T:'Seating & Side Stools',cat2D:'Folded cobalt powder-coated steel frame paired with a pale solid ash seat.',cat3T:'Ceramic Vessels & Trays',cat3D:'Matte stoneware vessels and fluted trays for shelving and reception counters.',cat4T:'Desk Systems & Organizers',cat4D:'CNC-milled modular aluminum trays to keep drafting tools and stationery orderly.',catalogCoord:'SKU DIRECTORY',catalogTitle:'Objekta Studio Product Catalog',catalogDesc:'All displayed prices are sample figures excluding shipping fees.',detailCoord:'SPECIFICATION SHEET',detailTitle:'Active Product Detail & Variants',collCoord:'COLLECTIONS & VARIANTS',collTitle:'Curated Sets & Finish Pairings',spotCoord:'FLAGSHIP OBJECT',spotTitle:'Luma Pendant Arc 05 for Studio Tables',spotDesc:'Horizontal light distribution pairing brushed stainless steel with frosted opal glass keeps meeting tables bright without glare.',promoCoord:'OFFERS & BUNDLES',promoTitle:'Sample Set Offers & Stock Notes',promoNote:'Offers below are illustrative sample catalog copy.',pr1T:'Desk Trio Bundle (Sample 10% Off)',pr1D:'Applies when pairing OBJ-01 + OBJ-03 + OBJ-04 in one WhatsApp confirmation.',pr2T:'Brief Palette & Placement Guidance',pr2D:'Finish matching suggestions for Cobalt / Graphite / Cloud palettes.',pr3T:'Small-Batch Studio / Cafe Orders',pr3D:'Orders of 5+ matching units receive custom batch scheduling and crated freight.',promoCta:'Check Offer Availability',orderCoord:'ORDERING GUIDE',orderTitle:'Four Direct Steps from Selection to Dispatch',sh1T:'AREAS & LEAD TIME (SAMPLE)',sh1D:'Java 1–4 business days, outer islands 4–7 business days via partner couriers with optional insurance.',sh2T:'PROTECTIVE PACKING',sh2D:'Opal glass and ceramics packed in custom foam inside double-wall cartons. Optional wooden crates.',sh3T:'RETURN POLICY',sh3D:'Transit-damage claims accepted within 48 hours with continuous unboxing video (sample policy).',galCoord:'GALLERY & VIDEO',galTitle:'Material Studies & Showroom Documentation',galHint:'Click any photo to open Lightbox. Use arrow keys or ESC.',vidHead:'External Video Previews (2-Slot Limit)',v1T:'Anodized Aluminum & Opal Glass Finishing',v2T:'Showroom Tour & Modular Desk Setup',vSub:'External video link slot (replace with client YouTube/Vimeo URL).',revCoord:'CLIENT REVIEWS',revTitle:'Workspace Notes from Buyers (Sample)',guideCoord:'GUIDES & ARTICLES',guideTitle:'Sizing, Lighting & Care References',faqCoord:'FREQUENT QUESTIONS',faqTitle:'Common Questions Before Ordering',conCoord:'CONTACT & SHOWROOM',conTitle:'Reach the Objekta Studio Curation Desk',conDesc:'Send product questions or quantity inquiries via the validated form below to continue on WhatsApp.',addrLbl:'ADDRESS (SAMPLE)',fName:'Full Name',fContact:'WhatsApp Number / Email',fProd:'SKU / Inquiry Subject',fMsg:'Message / Inquiry',fSubmit:'Send Inquiry via WhatsApp',fOk:'Form validated. If WhatsApp did not open automatically, use the floating WhatsApp button at bottom right.',footNote:'Objekta Studio single-page demo website. All prices, addresses, stock counts, and reviews are sample data.',footNav:'Page Sections'}
  };

  var CATS = [
    {k:'all',c:'00',id:'Semua',en:'All'},
    {k:'lighting',c:'01',id:'Pencahayaan',en:'Lighting'},
    {k:'seating',c:'02',id:'Dudukan',en:'Seating'},
    {k:'vessels',c:'03',id:'Keramik',en:'Ceramics'},
    {k:'desk',c:'04',id:'Meja',en:'Desk'}
  ];

  var PRODUCTS = [
    {id:'arva-desk-lamp',sku:'OBJ-01',cat:'lighting',name:'Arva Desk Lamp 01',price:1850000,dim:'Ø 185 × T 340 mm',wt:'2,1 kg',img:'assets/images/01-hero-desk-lamp.webp',
      sum:{id:'Lampu meja silinder dengan difuser opal hangat 3000K tanpa silau.',en:'Cylindrical desk lamp delivering glare-free 3000K warm output.'},
      desc:{id:'Tudung kaca opal tiup buram di atas kolom aluminium anodized presisi dengan kabel tekstil 1.800 mm.',en:'Mouth-blown frosted opal dome over a precision-turned anodized column with braided cord.'},
      mat:{id:'Aluminium 6061 anodized & kaca opal',en:'Anodized 6061 aluminum & opal glass'},
      lead:{id:'Siap kirim 2–4 hari kerja (contoh)',en:'Ships in 2–4 business days (sample)'},
      vars:[{id:'graphite',c:'GPH',sw:'#1E2430',d:0,idL:'Graphite',enL:'Graphite',st:{id:'Stok contoh: 8',en:'Sample: 8'}},{id:'cobalt',c:'CBL',sw:'#1D4ED8',d:120000,idL:'Cobalt Matte',enL:'Matte Cobalt',st:{id:'Stok contoh: 4',en:'Sample: 4'}},{id:'cloud',c:'CLD',sw:'#D8DFE9',d:80000,idL:'Cloud Silver',enL:'Cloud Silver',st:{id:'Pre-order contoh: 7 hari',en:'Sample PO: 7 days'}}]},
    {id:'kora-steel-stool',sku:'OBJ-02',cat:'seating',name:'Kora Bent Stool 02',price:2290000,dim:'380 × 360 × T 450 mm',wt:'6,8 kg',img:'assets/images/02-modular-stool.webp',
      sum:{id:'Bangku samping dwifungsi baja tekuk 3 mm dengan dudukan kayu ash.',en:'Dual-purpose 3 mm bent steel side stool with solid ash seat.'},
      desc:{id:'Rangka baja ditekuk CNC dalam satu tarikan rangka dengan kapasitas beban contoh 110 kg.',en:'CNC-bent steel sheet frame engineered for up to 110 kg sample rating.'},
      mat:{id:'Pelat baja 3 mm & kayu ash solid',en:'3 mm bent steel & solid ash'},
      lead:{id:'Produksi 5–7 hari kerja (contoh)',en:'Lead time 5–7 business days (sample)'},
      vars:[{id:'cobalt',c:'CBL',sw:'#1D4ED8',d:0,idL:'Cobalt Steel',enL:'Cobalt Steel',st:{id:'Stok contoh: 5',en:'Sample: 5'}},{id:'graphite',c:'GPH',sw:'#232833',d:0,idL:'Graphite Oxide',enL:'Graphite Oxide',st:{id:'Stok contoh: 6',en:'Sample: 6'}}]},
    {id:'sola-vessel-set',sku:'OBJ-03',cat:'vessels',name:'Sola Ceramic Trio 03',price:890000,dim:'Baki 280 × 120 mm',wt:'1,9 kg',img:'assets/images/03-ceramic-vessels.webp',
      sum:{id:'Tiga vas silinder bertingkat stoneware matte plus baki beralur.',en:'Three tiered matte stoneware vessels plus fluted mineral tray.'},
      desc:{id:'Dibakar suhu tinggi 1.240 °C (contoh) dengan glasir dalam kedap air untuk bunga segar maupun kering.',en:'Kiln-fired to 1,240 °C (sample) with watertight clear interior glaze.'},
      mat:{id:'Keramik stoneware & gips mineral',en:'High-fire stoneware & cast mineral'},
      lead:{id:'Siap kirim 1–3 hari kerja (contoh)',en:'Ships in 1–3 business days (sample)'},
      vars:[{id:'mix',c:'MIX',sw:'#94A3B8',d:0,idL:'Mix Cloud / Graphite',enL:'Cloud / Graphite Mix',st:{id:'Stok contoh: 12',en:'Sample: 12'}},{id:'cloud',c:'CLD',sw:'#E6ECF5',d:50000,idL:'Full Cloud',enL:'Full Cloud',st:{id:'Stok contoh: 7',en:'Sample: 7'}}]},
    {id:'mira-desk-grid',sku:'OBJ-04',cat:'desk',name:'Mira Desk Grid 04',price:540000,dim:'220 × 110 × T 28 mm',wt:'0,85 kg',img:'assets/images/04-desk-organizer.webp',
      sum:{id:'Baki meja 3 slot CNC aluminium billet dengan alas silikon.',en:'Three-slot CNC billet aluminum tray with silicone base.'},
      desc:{id:'Diproses dari blok aluminium utuh bersudut chamfer 1 mm tanpa sambungan las.',en:'Milled from solid billet aluminum with crisp 1 mm chamfers and zero welds.'},
      mat:{id:'Aluminium billet 6061 & silikon',en:'6061 aluminum billet & silicone'},
      lead:{id:'Siap kirim 1–2 hari kerja (contoh)',en:'Ships in 1–2 business days (sample)'},
      vars:[{id:'graphite',c:'GPH',sw:'#1E2430',d:0,idL:'Graphite',enL:'Graphite',st:{id:'Stok contoh: 18',en:'Sample: 18'}},{id:'cobalt',c:'CBL',sw:'#1D4ED8',d:65000,idL:'Cobalt Edition',enL:'Cobalt Edition',st:{id:'Stok contoh: 5',en:'Sample: 5'}}]},
    {id:'luma-pendant-arc',sku:'OBJ-05',cat:'lighting',name:'Luma Pendant Arc 05',price:2850000,dim:'620 × 140 × T 210 mm',wt:'3,4 kg',img:'assets/images/05-pendant-light.webp',
      sum:{id:'Lampu gantung baja sikat dan bola kaca opal untuk meja rapat.',en:'Curved brushed steel pendant with opal glass for meeting tables.'},
      desc:{id:'Kabel suspensi dapat disetel hingga 1.500 mm di lokasi dengan sebaran cahaya horizontal merata.',en:'Adjustable suspension drop up to 1,500 mm delivering even horizontal light.'},
      mat:{id:'Baja sikat stainless & opal glass',en:'Brushed stainless & opal glass'},
      lead:{id:'Pre-order 7–10 hari kerja (contoh)',en:'Sample PO 7–10 business days'},
      vars:[{id:'brushed',c:'BRS',sw:'#94A3B8',d:0,idL:'Brushed Steel',enL:'Brushed Steel',st:{id:'Stok contoh: 3',en:'Sample: 3'}},{id:'graphite',c:'GPH',sw:'#1F2633',d:180000,idL:'Dark Graphite',enL:'Dark Graphite',st:{id:'Pre-order contoh: 10 hari',en:'Sample PO: 10 days'}}]},
    {id:'nava-plinth-module',sku:'OBJ-06',cat:'desk',name:'Nava Studio Plinth Set 06',price:3150000,dim:'Area 120–240 cm',wt:'± 4,9 kg',img:'assets/images/06-showroom-arch.webp',
      sum:{id:'Paket display rak dan kurasi objek meja untuk ruang pamer.',en:'Curated display staging set for offices, lobbies, and showrooms.'},
      desc:{id:'Kombinasi lampu, organizer, dan keramik dalam satu palet warna seragam dengan konsultasi tata letak.',en:'Coordinated lighting, desk grid, and ceramic vessels in one restrained finish suite.'},
      mat:{id:'Aluminium, stoneware & ash',en:'Aluminum, stoneware & solid ash'},
      lead:{id:'Kurasi 5–7 hari kerja (contoh)',en:'Curation 5–7 business days (sample)'},
      vars:[{id:'set3',c:'SET3',sw:'#1D4ED8',d:0,idL:'Paket 3 Objek',enL:'3-Object Desk Trio',st:{id:'Sesuai jadwal',en:'By schedule'}},{id:'set5',c:'SET5',sw:'#181C24',d:1950000,idL:'Paket 5 Objek',enL:'5-Object Room Suite',st:{id:'Konsultasi WA',en:'WA consultation'}}]}
  ];

  var COLS = [
    {id:'standard',c:'KOL-A',lbl:{id:'Edisi Standar',en:'Core Edition'},t:{id:'Core Precision — Meja Kerja Harian',en:'Core Precision — Everyday Worktable'},d:{id:'Tiga objek inti untuk menata meja 120–160 cm tanpa keramaian visual.',en:'Three core pieces built for 120–160 cm tables without visual noise.'},skus:['OBJ-01','OBJ-03','OBJ-04'],p:{id:'Rp3.050.000 (contoh)',en:'Rp3,050,000 (sample)'},img:'assets/images/04-desk-organizer.webp'},
    {id:'architectural',c:'KOL-B',lbl:{id:'Seri Arsitektural',en:'Architectural Series'},t:{id:'Cobalt & Steel — Elemen Ruang Pamer',en:'Cobalt & Steel — Focal Gallery Pieces'},d:{id:'Aksen baja tekuk cobalt dan pencahayaan opal hangat untuk studio maupun kafe.',en:'Matte cobalt bent steel and warm opal lighting for studios and cafes.'},skus:['OBJ-02','OBJ-05','OBJ-01'],p:{id:'Rp6.490.000 (contoh)',en:'Rp6,490,000 (sample)'},img:'assets/images/02-modular-stool.webp'},
    {id:'bundle',c:'KOL-C',lbl:{id:'Paket Kantor',en:'Studio Bundle'},t:{id:'Workspace Starter — Kurasi Lengkap',en:'Workspace Starter — Complete Suite'},d:{id:'Kombinasi siap pasang lengkap dengan panduan perawatan tiap material.',en:'Ready-to-place curation including care cards for every material.'},skus:['OBJ-01','OBJ-03','OBJ-04','OBJ-06'],p:{id:'Rp3.150.000 (contoh)',en:'Rp3,150,000 (sample)'},img:'assets/images/05-pendant-light.webp'}
  ];

  var STEPS = [
    {c:'01',id:['Pilih SKU & Varian','Periksa dimensi milimeter dan warna pada panel Detail Produk.'],en:['Select SKU & Variant','Check millimeter specs and finishes in the Product Detail panel.']},
    {c:'02',id:['Tanya Stok via WA','Kode SKU dan varian otomatis terisi pada pesan WhatsApp admin.'],en:['Confirm on WhatsApp','SKU code and variant pre-fill inside your WhatsApp message.']},
    {c:'03',id:['Rincian & Pembayaran','Admin mengirim total harga, ongkir, dan rekening resmi klien.'],en:['Quote & Payment','Team shares final quote, shipping options, and transfer details.']},
    {c:'04',id:['Pengemasan & Resi','Produk dicek ulang, dikemas aman, dan resi dikirim setelah berangkat.'],en:['Packing & Tracking','Inspected, packed securely, and shipped with courier tracking.']}
  ];

  var GAL = [
    {c:'GL-01',sku:'OBJ-01',img:'assets/images/01-hero-desk-lamp.webp',t:{id:'Arva Desk Lamp 01',en:'Arva Desk Lamp 01'},cap:{id:'Sebaran cahaya hangat 3000K pada travertine.',en:'Warm 3000K diffusion across raw travertine.'}},
    {c:'GL-02',sku:'OBJ-02',img:'assets/images/02-modular-stool.webp',t:{id:'Kora Bent Stool 02',en:'Kora Bent Stool 02'},cap:{id:'Rangka baja tekuk cobalt matte tanpa baut depan.',en:'Folded cobalt steel profile with concealed fasteners.'}},
    {c:'GL-03',sku:'OBJ-03',img:'assets/images/03-ceramic-vessels.webp',t:{id:'Sola Ceramic Trio 03',en:'Sola Ceramic Trio 03'},cap:{id:'Tekstur glasir matte Cloud, Mist, dan Graphite.',en:'Matte glaze study across Cloud, Mist, and Graphite.'}},
    {c:'GL-04',sku:'OBJ-04',img:'assets/images/04-desk-organizer.webp',t:{id:'Mira Desk Grid 04',en:'Mira Desk Grid 04'},cap:{id:'Kompartemen presisi 3 slot CNC aluminium.',en:'Three precision-milled aluminum desk slots.'}},
    {c:'GL-05',sku:'OBJ-05',img:'assets/images/05-pendant-light.webp',t:{id:'Luma Pendant Arc 05',en:'Luma Pendant Arc 05'},cap:{id:'Instalasi gantung di atas meja beton studio.',en:'Suspension lighting over pale concrete table.'}},
    {c:'GL-06',sku:'OBJ-06',img:'assets/images/06-showroom-arch.webp',t:{id:'Ruang Pamer Objekta',en:'Objekta Showroom'},cap:{id:'Portal dinding lengkung dan rak display material.',en:'Arched plaster portals and material shelving.'}}
  ];

  var REVS = [
    {c:'01',p:'OBJ-01 · Arva Desk Lamp 01',a:'Dimas Pratama (Contoh)',r:{id:'Arsitek Interior, Bandung',en:'Interior Architect, Bandung'},q:{id:'Proporsi Arva sangat pas untuk meja gambar 140 cm. Cahayanya nyaman di mata hingga malam.',en:'Arva proportions fit a 140 cm drafting table nicely with comfortable evening glare control.'}},
    {c:'02',p:'OBJ-03 · Sola Ceramic Trio 03',a:'Nadia Kartika (Contoh)',r:{id:'Studio Grafis, Jakarta',en:'Graphic Studio, Jakarta'},q:{id:'Sola menjadi aksen tenang di ruang terima tamu kami tanpa pantulan berlebih.',en:'Sola anchors our reception shelves cleanly with soft non-reflective matte glaze.'}},
    {c:'03',p:'OBJ-02 · Kora Bent Stool 02',a:'Bima Wijaya (Contoh)',r:{id:'Ruang Baca, Yogyakarta',en:'Reading Space, Yogyakarta'},q:{id:'Dudukan kayu ash terasa hangat dan baja cobalt-nya mudah dibersihkan.',en:'Warm ash seat pairs well with durable easy-wipe cobalt powder-coated steel.'}},
    {c:'04',p:'OBJ-04 · Mira Desk Grid 04',a:'Rani Kusuma (Contoh)',r:{id:'Manajer Produk, Surabaya',en:'Product Manager, Surabaya'},q:{id:'Lembar spesifikasi jelas dan kemasan ganda tiba tanpa satu goresan pun.',en:'Clear spec sheets and double-boxed shipping arrived completely spotless.'}}
  ];

  var GUIDES = [
    {id:'g-1',c:'PND-01',img:'assets/images/01-hero-desk-lamp.webp',t:{id:'Tinggi Lampu Meja Ideal',en:'Ideal Desk Lamp Height'},ex:{id:'Acuan tinggi kolom 300–380 mm untuk meja kerja 120 cm.',en:'Reference 300–380 mm height for 120 cm desks.'},body:{id:'Letakkan lampu berlawanan dengan tangan dominan Anda dan pilih 3000K untuk sesi kerja malam yang nyaman.',en:'Position opposite your dominant hand and pick 3000K for comfortable evening work.'}},
    {id:'g-2',c:'PND-02',img:'assets/images/03-ceramic-vessels.webp',t:{id:'Perawatan Finishing Matte',en:'Matte Finish Care'},ex:{id:'Membersihkan aluminium anodized dan keramik stoneware.',en:'Keeping anodized aluminum and stoneware clean.'},body:{id:'Gunakan kain mikrofiber kering; hindari cairan beralkohol agar tekstur matte tidak berubah kilap.',en:'Dust with dry microfiber cloth and skip harsh solvents that polish matte textures.'}},
    {id:'g-3',c:'PND-03',img:'assets/images/05-pendant-light.webp',t:{id:'Jarak Gantung Lampu Pendant',en:'Pendant Drop Clearance'},ex:{id:'Jarak aman 720–850 mm di atas permukaan meja rapat.',en:'Recommended 720–850 mm clearance above meeting tables.'},body:{id:'Pastikan titik kait plafon sanggup menopang bobot lampu 3,4 kg dan atur kabel sebelum penguncian.',en:'Confirm ceiling anchors exceed 3.4 kg load and test sightlines before locking height.'}}
  ];

  var FAQS = [
    {id:'faq-1',q:{id:'Apakah harga tertera sudah termasuk ongkos kirim?',en:'Do listed prices include shipping?'},a:{id:'Belum termasuk. Seluruh harga adalah contoh dan ongkos kirim dikonfirmasi melalui WhatsApp.',en:'No. All prices are sample figures and shipping fees are confirmed via WhatsApp.'}},
    {id:'faq-2',q:{id:'Apakah tersedia keranjang belanja atau payment gateway?',en:'Is there a shopping cart or online payment gateway?'},a:{id:'Tidak. Situs ini katalog statis ringan; konfirmasi pemesanan dilakukan langsung lewat WhatsApp.',en:'No. This is a lightweight static catalog; orders are finalized directly on WhatsApp.'}},
    {id:'faq-3',q:{id:'Berapa lama estimasi pengiriman produk?',en:'How long is shipping?'},a:{id:'Estimasi contoh 1–4 hari kerja Jawa dan 4–7 hari kerja luar Jawa dengan kemasan busa ganda.',en:'Sample delivery takes 1–4 business days in Java and 4–7 outside Java in double-wall packaging.'}},
    {id:'faq-4',q:{id:'Bagaimana syarat retur jika barang rusak?',en:'What is the damaged-item return policy?'},a:{id:'Laporkan maksimal 2×24 jam setelah paket diterima disertai video unboxing utuh (kebijakan contoh).',en:'Report within 48 hours of delivery with a continuous unboxing video (sample policy).'}},
    {id:'faq-5',q:{id:'Apakah bisa memesan paket untuk kantor atau kafe?',en:'Are bulk studio or cafe sets available?'},a:{id:'Bisa. Gunakan formulir Kontak atau tab Koleksi untuk meminta penawaran jumlah tertentu.',en:'Yes. Use the Contact form or Collections tab to request custom batch quotes.'}}
  ];

  function renderAll(){
    document.documentElement.lang = lang;
    var dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var k = el.getAttribute('data-i18n');
      if(dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-lang]').forEach(function(b){
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    renderCatalog(); renderDetail(); renderCollections(); renderSteps(); renderGallery(); renderReview(); renderGuides(); renderFaq();
  }

  function renderCatalog(){
    document.getElementById('filterTabs').innerHTML = CATS.map(function(c){
      return '<button type="button" class="tab-btn'+(c.k===activeCat?' active':'')+'" data-cat="'+c.k+'">'+c.c+' '+c[lang]+'</button>';
    }).join('');
    var list = activeCat==='all' ? PRODUCTS : PRODUCTS.filter(function(p){return p.cat===activeCat;});
    document.getElementById('catalogGrid').innerHTML = list.map(function(p){
      return '<article class="prod-card'+(p.id===selectedProdId?' selected':'')+'"><div><div class="prod-meta"><strong>'+p.sku+'</strong><span style="color:var(--graphite-mute)">'+p.dim+'</span></div><button type="button" class="arch-btn" data-inspect="'+p.id+'"><div class="arch-wrap"><div class="arch-frame"><img src="'+p.img+'" alt="'+p.name+'" loading="lazy"/></div></div></button><h3 style="margin-top:14px;font-size:17px">'+p.name+'</h3><p style="font-size:12.5px;color:var(--graphite-soft);margin-top:4px">'+p.sum[lang]+'</p></div><div class="prod-foot"><strong class="mono" style="font-size:14px">'+fmt(p.price)+'</strong><button type="button" class="btn btn-dark" style="padding:8px 12px;font-size:12px" data-inspect="'+p.id+'">'+I18N[lang].inspectBtn+'</button></div></article>';
    }).join('');
  }

  function renderDetail(){
    var p = PRODUCTS.find(function(x){return x.id===selectedProdId;}) || PRODUCTS[0];
    var v = p.vars.find(function(x){return x.id===selectedVarId;}) || p.vars[0];
    selectedVarId = v.id;
    var total = p.price + v.d;
    document.getElementById('skuStrip').innerHTML = PRODUCTS.map(function(x){
      return '<button type="button" class="sku-chip'+(x.id===p.id?' active':'')+'" data-inspect-stay="'+x.id+'">'+x.sku+'</button>';
    }).join('');
    var msg = lang==='id' ? 'Halo Objekta Studio, tanya stok:\nSKU: '+p.sku+'\nNama: '+p.name+'\nVarian: '+v.idL+' ('+v.c+')\nHarga contoh: '+fmt(total)
                          : 'Hello Objekta Studio, stock check:\nSKU: '+p.sku+'\nProduct: '+p.name+'\nFinish: '+v.enL+' ('+v.c+')\nSample price: '+fmt(total);
    document.getElementById('detailBox').innerHTML =
      '<div class="span-5"><div class="arch-wrap dark"><div class="arch-frame dark"><img src="'+p.img+'" alt="'+p.name+'"/></div></div><div class="mono" style="display:flex;justify-content:space-between;font-size:11px;color:#bfdbfe;margin-top:12px"><span>'+p.sku+' · '+v.c+'</span><span>'+v.st[lang]+'</span></div></div>'+
      '<div class="span-7"><span class="mono" style="font-size:11px;color:#93c5fd">'+p.sku+'</span><h3 style="font-size:26px;color:#fff;margin-top:6px">'+p.name+'</h3><p style="font-size:14px;color:#e2e8f0;margin-top:10px">'+p.desc[lang]+'</p>'+
      '<div style="margin-top:18px"><span class="mono" style="font-size:11px;color:#bfdbfe">'+(lang==='id'?'Varian':'Finish')+': <b style="color:#fff">'+(lang==='id'?v.idL:v.enL)+'</b></span><div class="swatch-row">'+
      p.vars.map(function(x){return '<button type="button" class="swatch-btn'+(x.id===v.id?' active':'')+'" data-var="'+x.id+'"><span class="swatch-dot" style="background:'+x.sw+'"></span>'+(lang==='id'?x.idL:x.enL)+'</button>';}).join('')+
      '</div></div><div class="spec-grid"><div class="spec-cell"><span>'+(lang==='id'?'Dimensi':'Dimensions')+'</span><strong class="mono">'+p.dim+'</strong></div><div class="spec-cell"><span>'+(lang==='id'?'Bobot':'Weight')+'</span><strong class="mono">'+p.wt+'</strong></div><div class="spec-cell"><span>Material</span><strong>'+p.mat[lang]+'</strong></div><div class="spec-cell"><span>'+(lang==='id'?'Estimasi':'Lead Time')+'</span><strong>'+p.lead[lang]+'</strong></div></div>'+
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;margin-top:24px;padding-top:18px;border-top:1px solid rgba(255,255,255,.15)"><div><span class="mono" style="font-size:10px;color:#93c5fd;display:block">'+(lang==='id'?'HARGA CONTOH':'SAMPLE PRICE')+'</span><strong class="mono" style="font-size:22px;color:#fff">'+fmt(total)+'</strong></div><a href="'+waUrl(msg)+'" target="_blank" rel="noopener noreferrer" class="btn btn-light">'+(lang==='id'?'Tanya Produk via WhatsApp':'Inquire via WhatsApp')+'</a></div></div>';
  }

  function renderCollections(){
    document.getElementById('collectionTabs').innerHTML = COLS.map(function(c){
      return '<button type="button" class="'+(c.id===activeColId?'active':'')+'" data-col="'+c.id+'">'+c.lbl[lang]+'</button>';
    }).join('');
    var col = COLS.find(function(x){return x.id===activeColId;}) || COLS[0];
    document.getElementById('collectionPanel').innerHTML = '<div class="hero-grid" style="align-items:center;gap:28px"><div class="span-5"><div class="arch-wrap"><div class="arch-frame"><img src="'+col.img+'" alt="'+col.t[lang]+'" loading="lazy"/></div></div></div><div class="span-7"><span class="mono" style="font-size:11px;color:var(--cobalt);font-weight:600">'+col.c+' · '+col.lbl[lang]+'</span><h3 style="font-size:24px;margin-top:8px">'+col.t[lang]+'</h3><p style="font-size:14px;color:var(--graphite-soft);margin-top:10px">'+col.d[lang]+'</p><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:16px">'+col.skus.map(function(s){return '<span class="mono" style="border:1px solid var(--line);background:var(--cloud);padding:4px 8px;font-size:11px">'+s+'</span>';}).join('')+'</div><div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;margin-top:22px;padding-top:16px;border-top:1px solid var(--line-soft)"><strong class="mono">'+col.p[lang]+'</strong><a href="'+waUrl((lang==='id'?'Halo Objekta Studio, tertarik koleksi ':'Hello Objekta Studio, interested in ')+col.t[lang])+'" target="_blank" rel="noopener noreferrer" class="btn btn-primary">'+(lang==='id'?'Minta Penawaran Set':'Request Set Quote')+'</a></div></div></div>';
  }

  function renderSteps(){
    document.getElementById('orderSteps').innerHTML = STEPS.map(function(s){
      return '<div class="panel" style="padding:20px"><strong class="mono" style="font-size:22px;color:var(--cobalt)">'+s.c+'</strong><h3 style="font-size:15.5px;margin-top:10px">'+s[lang][0]+'</h3><p style="font-size:12.5px;color:var(--graphite-soft);margin-top:6px">'+s[lang][1]+'</p></div>';
    }).join('');
  }

  function renderGallery(){
    document.getElementById('galleryGrid').innerHTML = GAL.map(function(g,i){
      return '<figure style="margin:0"><button type="button" class="arch-btn" data-lb="'+i+'"><div class="arch-wrap"><div class="arch-frame"><img src="'+g.img+'" alt="'+g.t[lang]+'" loading="lazy"/></div></div></button><figcaption style="margin-top:10px;display:flex;justify-content:space-between;gap:10px"><div><span class="mono" style="font-size:10px;color:var(--cobalt)">'+g.c+'</span><strong style="display:block;font-size:13.5px">'+g.t[lang]+'</strong></div><span class="mono" style="font-size:10px;color:var(--graphite-mute)">'+g.sku+'</span></figcaption></figure>';
    }).join('');
  }

  function renderReview(){
    var r = REVS[revIdx];
    document.getElementById('revCounter').textContent = r.c + ' / 0' + REVS.length;
    document.getElementById('reviewBox').innerHTML = '<span class="mono" style="font-size:11px;color:#93c5fd">'+r.p+'</span><blockquote class="review-quote" style="margin:14px 0 0">&ldquo;'+r.q[lang]+'&rdquo;</blockquote><div style="margin-top:22px;padding-top:16px;border-top:1px solid rgba(255,255,255,.15)"><strong style="font-size:14px;display:block">'+r.a+'</strong><span style="font-size:12px;color:#bfdbfe">'+r.r[lang]+'</span></div>';
  }

  function renderGuides(){
    document.getElementById('guideGrid').innerHTML = GUIDES.map(function(g){
      var isOpen = openGuide === g.id;
      return '<article class="panel" style="padding:18px;display:flex;flex-direction:column;justify-content:space-between"><div><div class="arch-wrap"><div class="arch-frame"><img src="'+g.img+'" alt="'+g.t[lang]+'" loading="lazy"/></div></div><span class="mono" style="display:block;font-size:10px;color:var(--cobalt);margin-top:12px">'+g.c+'</span><h3 style="font-size:15.5px;margin-top:4px">'+g.t[lang]+'</h3><p style="font-size:12.5px;color:var(--graphite-soft);margin-top:6px">'+g.ex[lang]+'</p>'+(isOpen?'<p style="font-size:12.5px;color:var(--graphite);margin-top:10px;padding-top:10px;border-top:1px solid var(--line-soft)">'+g.body[lang]+'</p>':'')+'</div><button type="button" data-guide="'+g.id+'" class="mono" style="background:none;border:0;color:var(--cobalt);font-size:11px;font-weight:600;text-align:left;padding:0;margin-top:14px;cursor:pointer">'+(isOpen?(lang==='id'?'Tutup Panduan':'Collapse'):(lang==='id'?'Baca Ringkas':'Read Guide'))+'</button></article>';
    }).join('');
  }

  function renderFaq(){
    document.getElementById('faqList').innerHTML = FAQS.map(function(f,i){
      var isOpen = openFaq === f.id;
      return '<div><button type="button" class="faq-q" data-faq="'+f.id+'"><span><span class="mono" style="color:var(--cobalt);margin-right:10px;font-size:12px">0'+(i+1)+'</span>'+f.q[lang]+'</span><span>'+(isOpen?'−':'+')+'</span></button>'+(isOpen?'<div class="faq-a">'+f.a[lang]+'</div>':'')+'</div>';
    }).join('');
  }

  function openLightbox(i){
    lbIdx = (i + GAL.length) % GAL.length;
    var g = GAL[lbIdx];
    document.getElementById('lbCode').textContent = g.c + ' · 0' + (lbIdx+1) + ' / 0' + GAL.length;
    document.getElementById('lbImg').src = g.img;
    document.getElementById('lbImg').alt = g.t[lang];
    document.getElementById('lbTitle').textContent = g.t[lang];
    document.getElementById('lbCap').textContent = g.cap[lang];
    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox(){ lbIdx=null; document.getElementById('lightbox').classList.remove('open'); document.body.style.overflow=''; }

  // Event delegation
  document.addEventListener('click', function(e){
    var t = e.target.closest('button,a');
    if(!t) return;
    if(t.hasAttribute('data-lang')){ lang = t.getAttribute('data-lang'); renderAll(); }
    else if(t.hasAttribute('data-cat')){ activeCat = t.getAttribute('data-cat'); renderCatalog(); }
    else if(t.hasAttribute('data-jump-cat')){ activeCat = t.getAttribute('data-jump-cat'); renderCatalog(); document.getElementById('katalog-produk').scrollIntoView({behavior:'smooth'}); }
    else if(t.hasAttribute('data-inspect')){ selectedProdId = t.getAttribute('data-inspect'); selectedVarId = ''; renderCatalog(); renderDetail(); document.getElementById('detail-produk').scrollIntoView({behavior:'smooth'}); }
    else if(t.hasAttribute('data-inspect-stay')){ selectedProdId = t.getAttribute('data-inspect-stay'); selectedVarId = ''; renderCatalog(); renderDetail(); }
    else if(t.hasAttribute('data-var')){ selectedVarId = t.getAttribute('data-var'); renderDetail(); }
    else if(t.hasAttribute('data-col')){ activeColId = t.getAttribute('data-col'); renderCollections(); }
    else if(t.hasAttribute('data-lb')){ openLightbox(Number(t.getAttribute('data-lb'))); }
    else if(t.hasAttribute('data-guide')){ var gid=t.getAttribute('data-guide'); openGuide=(openGuide===gid?null:gid); renderGuides(); }
    else if(t.hasAttribute('data-faq')){ var fid=t.getAttribute('data-faq'); openFaq=(openFaq===fid?null:fid); renderFaq(); }
  });

  document.getElementById('menuBtn').addEventListener('click', function(){
    var d = document.getElementById('mobileDrawer');
    var o = d.classList.toggle('open');
    this.setAttribute('aria-expanded', String(o));
  });
  document.querySelectorAll('#mobileDrawer a').forEach(function(a){
    a.addEventListener('click', function(){ document.getElementById('mobileDrawer').classList.remove('open'); });
  });
  document.getElementById('revPrev').addEventListener('click', function(){ revIdx=(revIdx-1+REVS.length)%REVS.length; renderReview(); });
  document.getElementById('revNext').addEventListener('click', function(){ revIdx=(revIdx+1)%REVS.length; renderReview(); });
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', function(){ openLightbox((lbIdx||0)-1); });
  document.getElementById('lbNext').addEventListener('click', function(){ openLightbox((lbIdx||0)+1); });
  document.getElementById('lightbox').addEventListener('click', function(e){ if(e.target===this) closeLightbox(); });
  document.addEventListener('keydown', function(e){
    if(lbIdx===null) return;
    if(e.key==='Escape') closeLightbox();
    if(e.key==='ArrowRight') openLightbox(lbIdx+1);
    if(e.key==='ArrowLeft') openLightbox(lbIdx-1);
  });

  document.getElementById('backTop').addEventListener('click', function(){ window.scrollTo({top:0,behavior:'smooth'}); });
  window.addEventListener('scroll', function(){
    var s = window.scrollY > 28;
    document.getElementById('siteHeader').classList.toggle('scrolled', s);
    document.getElementById('backTop').classList.toggle('show', s);
  }, {passive:true});

  // Contact form validation -> WhatsApp
  document.getElementById('contactForm').addEventListener('submit', function(e){
    e.preventDefault();
    var name=document.getElementById('inName').value.trim();
    var contact=document.getElementById('inContact').value.trim();
    var prod=document.getElementById('inProd').value;
    var msg=document.getElementById('inMsg').value.trim();
    var ok=true;
    function setErr(id,text){ var w=document.getElementById(id); w.classList.toggle('error',!!text); w.querySelector('.err-text').textContent=text; if(text) ok=false; }
    setErr('fldName', name.length<2 ? (lang==='id'?'Nama minimal 2 huruf.':'Name min. 2 characters.') : '');
    setErr('fldContact', contact.length<6 ? (lang==='id'?'Isi WhatsApp/email valid.':'Enter valid WhatsApp/email.') : '');
    setErr('fldMsg', msg.length<8 ? (lang==='id'?'Pesan minimal 8 karakter.':'Message min. 8 characters.') : '');
    if(!ok) return;
    document.getElementById('formOk').classList.add('show');
    window.open(waUrl((lang==='id'?'Halo Objekta Studio,\nNama: ':'Hello Objekta Studio,\nName: ')+name+'\nKontak: '+contact+'\nProduk: '+prod+'\nPesan: '+msg),'_blank','noopener,noreferrer');
  });

  // Reveal observer
  var obs = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){
    es.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('visible'); obs.unobserve(en.target); } });
  }, {threshold:0.08}) : null;
  document.querySelectorAll('.reveal').forEach(function(el){ if(obs) obs.observe(el); else el.classList.add('visible'); });

  renderAll();
})();
