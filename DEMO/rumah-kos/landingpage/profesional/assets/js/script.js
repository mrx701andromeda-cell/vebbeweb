(function(){
  'use strict';
  var WA='6281234567890';
  var lang='id', filter='all', selRoom='kamar-studio-balkon', cycle='monthly', ruleKey='visiting', revIdx=0, lbIdx=null, openFaq='faq-1';
  var fmt=function(n){return 'Rp'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');};
  var waUrl=function(t){return 'https://wa.me/'+WA+'?text='+encodeURIComponent(t);};

  var I18N={
    id:{navAbout:'Tentang',navRooms:'Kamar',navFac:'Fasilitas',navRate:'Tarif',navLoc:'Lokasi',navGal:'Galeri',navCon:'Kontak',heroKicker:'Hunian tenang dekat kampus · Yogyakarta (contoh)',heroTitle:'Pulang ke ruang yang teduh, rapi, dan lapang.',heroDesc:'Pondok Rimbun menghadirkan kamar kos bernuansa alami dengan kamar mandi dalam, cahaya pagi langsung, dapur bersama, dan taman rindang untuk mahasiswa serta pekerja muda.',heroPrimary:'Lihat Tipe Kamar →',heroSec:'Jadwalkan Survei WA',st1L:'Tarif mulai (contoh)',st2L:'Akses lokasi',st2V:'±4 mnt ke kampus',st3L:'Fasilitas inti',st3V:'K. mandi dalam & Wi-Fi',sampleNote:'Seluruh harga, ketersediaan, alamat, dan ulasan penghuni pada demo ini adalah data contoh.',aboutLbl:'Tentang Hunian',aboutTitle:'Dirancang seperti rumah kecil yang tenang di tengah kota.',aboutBody:'Kami percaya tempat tinggal sementara tetap pantas terasa hangat dan terawat. Pondok Rimbun membatasi jumlah kamar agar suasana koridor tetap senyap, bersih, dan akrab antarpenghuni.',visL:'Visi',visB:'Menjadi hunian kos berkarakter tropis sederhana yang nyaman dihuni jangka panjang bagi pelajar dan profesional.',misL:'Misi',misB:'Menjaga kebersihan ruang bersama secara rutin, menerapkan aturan yang adil, serta merespons penghuni secara terbuka.',roomsLbl:'Tipe Kamar',roomsTitle:'Pilih ruang sesuai kebutuhan harian Anda.',detLbl:'Detail Kamar',detTitle:'Rincian ruang, fasilitas dalam kamar & tarif.',facLbl:'Fasilitas Bersama',facTitle:'Area bersama yang lega, bersih, dan mudah dipakai.',f1T:'Dapur & Meja Makan Bersama',f1D:'Meja teraso lega, kompor dua tungku, kulkas bersama rak berlabel, dispenser air minum, dan ventilasi langsung ke taman hijau.',f2T:'Teras Baca & Parkir Beratap',f2D:'Jalur batu taman teduh, bangku kayu santai untuk membaca sore, serta area parkir motor dan sepeda yang terlindung dari hujan.',f3T:'Kamar Mandi Bersih & Skylight',f3D:'Setiap kamar memiliki kamar mandi dalam dengan partisi kaca, ubin matte antiselip, dan bukaan cahaya alami agar tidak lembap.',ex1T:'Wi-Fi Fiber Bersama',ex1D:'Repeater tiap lantai (contoh hingga 100 Mbps).',ex2T:'Laundry & Jemur',ex2D:'Mesin cuci bersama dan area jemur beratap.',ex3T:'Akses Gerbang & CCTV',ex3D:'Kunci terpisah 24 jam serta CCTV area luar.',ex4T:'Kebersihan Area Umum',ex4D:'Koridor dan dapur dirapikan 3× seminggu.',rateLbl:'Harga & Periode Sewa',rateTitle:'Ringkasan tarif contoh bulanan & tahunan.',thType:'Tipe Kamar & Luas',thMo:'Tarif Bulanan',thYr:'Tarif Tahunan',thDep:'Deposit',rateNote:'Tarif contoh mencakup air bersih, Wi-Fi bersama, akses dapur, dan kebersihan koridor. Listrik token pribadi per kamar.',locLbl:'Lokasi & Lingkungan',locTitle:'Tenang di dalam gang rindang, dekat jalur utama.',locDesc:'Peta menunjukkan area contoh di Sleman, Yogyakarta untuk simulasi jarak fasilitas sekitar.',nb1:'Area Kampus Terpadu (Contoh)',nb2:'Warung Makan, Kopi & Minimarket',nb3:'Halte Trans & Jalur Utama',nb4:'Klinik Kesehatan & Apotek',openMap:'Buka Peta Lengkap ↗',ruleLbl:'Aturan Penghuni',ruleTitle:'Kesepakatan sederhana demi kenyamanan bersama.',galLbl:'Galeri Hunian',galTitle:'Dokumentasi kamar, area bersama & taman.',galHint:'Klik foto untuk membuka Lightbox. Gunakan tombol panah atau ESC.',vidHead:'Pratinjau video eksternal (maksimal 2 slot)',v1T:'Tur Singkat Halaman & Kamar PR-A',v2T:'Fasilitas Dapur Bersama & Taman',vSub:'Slot video eksternal demo (ganti URL pemilik kos).',avLbl:'Ketersediaan Kamar',avTitle:'Informasi status unit (konfirmasi langsung)',avDesc:'Status di bawah adalah data contoh — bukan inventori real-time otomatis.',avCta:'Konfirmasi Unit via WA',revLbl:'Testimoni Penghuni',revTitle:'Cerita tinggal penghuni (data contoh).',guideLbl:'Panduan Tinggal',guideTitle:'Dari survei pertama hingga hari serah terima kunci.',faqLbl:'Tanya Jawab',faqTitle:'Pertanyaan yang sering diajukan calon penghuni.',conLbl:'Kontak Pengelola',conTitle:'Atur jadwal survei atau tanyakan unit kosong.',conDesc:'Isi formulir singkat berikut. Pesan akan tervalidasi otomatis dan dibuka langsung di WhatsApp pengelola.',hrsLbl:'Jam respons',addrLbl:'Alamat (Contoh)',fName:'Nama Lengkap',fContact:'Nomor WhatsApp / Email',fRoom:'Tipe Kamar Diminati',fDate:'Rencana Masuk (Opsional)',fNotes:'Pertanyaan / Jadwal Survei',fSubmit:'Kirim Pesan ke WhatsApp',fOk:'Formulir valid. Jika WhatsApp belum terbuka otomatis, gunakan tombol WhatsApp di pojok kanan bawah.',footNote:'Website demo satu halaman Rumah Kos Pondok Rimbun. Seluruh harga, ketersediaan, alamat, dan ulasan adalah contoh.',footNav:'Navigasi'},
    en:{navAbout:'About',navRooms:'Rooms',navFac:'Facilities',navRate:'Rates',navLoc:'Location',navGal:'Gallery',navCon:'Contact',heroKicker:'Quiet campus-side living · Yogyakarta (sample)',heroTitle:'Come home to a calm, shaded, sunlit room.',heroDesc:'Pondok Rimbun offers warm natural boarding rooms with private bathrooms, generous morning daylight, a shared kitchen, and a leafy courtyard for students and young professionals.',heroPrimary:'Explore Rooms →',heroSec:'Book Tour on WhatsApp',st1L:'Starting rate (sample)',st2L:'Access distance',st2V:'±4 min to campus',st3L:'Core essentials',st3V:'En-suite bath & Wi-Fi',sampleNote:'All rates, availability, address details, and resident reviews on this demo are sample data.',aboutLbl:'About Residence',aboutTitle:'Thoughtfully kept like a quiet home in the city.',aboutBody:'Temporary stays still deserve warmth and order. Pondok Rimbun keeps room count intentionally small so corridors remain peaceful, clean, and neighborly.',visL:'Vision',visB:'To provide simple tropical boarding residences that feel restorative for long-term students and remote workers.',misL:'Mission',misB:'To maintain shared spaces consistently, uphold fair house guidelines, and respond transparently to every resident.',roomsLbl:'Room Types',roomsTitle:'Choose a room that fits your daily rhythm.',detLbl:'Room Detail',detTitle:'Specifications, in-room features & sample rates.',facLbl:'Shared Facilities',facTitle:'Open, tidy shared spaces built for everyday ease.',f1T:'Communal Kitchen & Dining',f1D:'Terrazzo prep counter, dual-burner stove, labeled shared fridge, water dispenser, and wide garden ventilation.',f2T:'Reading Veranda & Covered Parking',f2D:'Shaded limestone walkway, timber reading bench, and sheltered motorcycle and bicycle parking.',f3T:'Daylit En-Suite Bathrooms',f3D:'Every room includes a private bathroom finished with non-slip matte tiles, glass screen, and natural skylight.',ex1T:'Shared Fiber Wi-Fi',ex1D:'Per-floor repeaters (sample up to 100 Mbps).',ex2T:'Laundry & Drying Deck',ex2D:'Shared washer upstairs and covered drying rack.',ex3T:'Gate Key & CCTV',ex3D:'24-hour resident key and exterior CCTV.',ex4T:'Common Area Cleaning',ex4D:'Walkways and kitchen tidied 3× weekly.',rateLbl:'Rates & Lease Terms',rateTitle:'Sample monthly and annual rate summary.',thType:'Room Type & Area',thMo:'Monthly Rate',thYr:'Annual Rate',thDep:'Deposit',rateNote:'Sample rates include clean water, shared Wi-Fi, kitchen access, and corridor upkeep. Individual prepaid electricity.',locLbl:'Location & Neighborhood',locTitle:'Tucked in a leafy lane, minutes from main roads.',locDesc:'Map pin below shows a sample area in Sleman, Yogyakarta.',nb1:'Main University District (Sample)',nb2:'Cafes, Eateries & Grocery',nb3:'Main Transit Stop & Avenue',nb4:'Medical Clinic & Pharmacy',openMap:'Open Full Map ↗',ruleLbl:'House Guidelines',ruleTitle:'Simple agreements that keep everyone comfortable.',galLbl:'Residence Gallery',galTitle:'Rooms, shared spaces & garden photography.',galHint:'Click any photo to open Lightbox. Use arrow keys or ESC.',vidHead:'External video previews (2-slot limit)',v1T:'Short Courtyard & PR-A Room Tour',v2T:'Communal Kitchen & Garden Walkthrough',vSub:'Demo external video slot (replace URL with owner link).',avLbl:'Room Availability',avTitle:'Unit status overview (direct confirmation)',avDesc:'Status below is sample data — not automated live inventory.',avCta:'Confirm Unit on WA',revLbl:'Resident Stories',revTitle:'Notes from residents (sample data).',guideLbl:'Living Guide',guideTitle:'From first tour to key handover day.',faqLbl:'FAQ',faqTitle:'Common questions before moving in.',conLbl:'Management Contact',conTitle:'Schedule a walkthrough or ask about openings.',conDesc:'Complete the validated form below to continue directly on WhatsApp.',hrsLbl:'Response hours',addrLbl:'Address (Sample)',fName:'Full Name',fContact:'WhatsApp Number / Email',fRoom:'Preferred Room Type',fDate:'Planned Move-In (Optional)',fNotes:'Questions / Tour Time',fSubmit:'Send Inquiry via WhatsApp',fOk:'Form validated. If WhatsApp did not open automatically, use the floating button at bottom right.',footNote:'Pondok Rimbun single-page demo site. All prices, availability, address, and reviews are sample data.',footNav:'Sections'}
  };

  var ROOMS=[
    {id:'kamar-studio-balkon',code:'PR-A',fk:'balcony',name:{id:'Studio Balkon Rimbun',en:'Rimbun Balcony Studio'},sz:'22 m²',cap:{id:'1–2 penghuni',en:'1–2 residents'},bath:{id:'K. mandi dalam + water heater',en:'Private bath + heater'},fl:{id:'Lt. 2 · Menghadap taman',en:'Lvl 2 · Garden view'},mo:2450000,yr:26500000,dep:1000000,st:{id:'Konfirmasi WA (contoh: 1 unit)',en:'Confirm WA (sample: 1 unit)'},img:'assets/images/02-kamar-studio-balkon.webp',
      sum:{id:'Kamar luas dengan balkon privat, meja kerja oak, dan cahaya pagi alami.',en:'Spacious room with private leafy balcony, oak desk, and daylight.'},
      desc:{id:'Pintu kaca geser membuka ke balkon teduh untuk sirkulasi udara maksimal sepanjang hari.',en:'Wide sliding doors open to a shaded balcony for natural cross-ventilation.'},
      inc:{id:['Ranjang jati 160×200 cm','AC & kipas plafon','Meja kerja oak 120 cm','Lemari 2 pintu','K. mandi dalam air hangat','Wi-Fi fiber bersama'],en:['160×200 cm teak bed','AC & ceiling fan','120 cm oak study desk','Two-door wardrobe','Heated private shower','Shared fiber Wi-Fi']}},
    {id:'kamar-standar-taman',code:'PR-B',fk:'private',name:{id:'Kamar Taman Standar',en:'Standard Garden Room'},sz:'16 m²',cap:{id:'1 penghuni',en:'1 resident'},bath:{id:'K. mandi dalam shower',en:'En-suite shower'},fl:{id:'Lt. 1 · Koridor taman',en:'Lvl 1 · Garden path'},mo:1750000,yr:19200000,dep:750000,st:{id:'Konfirmasi WA (contoh: 2 unit)',en:'Confirm WA (sample: 2 units)'},img:'assets/images/03-kamar-standar-nyaman.webp',
      sum:{id:'Tata ruang ringkas dengan jendela lebar ke taman serta meja belajar tempel.',en:'Warm balanced room with tall garden window and floating desk.'},
      desc:{id:'Setiap sudut tetap lapang dengan lampu baca kuningan lembut di samping ranjang.',en:'Open airy proportions paired with a warm brass bedside reading sconce.'},
      inc:{id:['Ranjang oak 120×200 cm','AC 0,5 PK & tirai linen','Meja gantung & rak buku','Lemari ramping','K. mandi dalam matte','Wi-Fi fiber bersama'],en:['120×200 cm oak bed','0.5 HP AC & linen curtains','Floating desk & bookcase','Compact wardrobe','Matte stone en-suite','Shared fiber Wi-Fi']}},
    {id:'kamar-ringkas-halaman',code:'PR-C',fk:'compact',name:{id:'Kamar Ringkas Paviliun',en:'Compact Courtyard Room'},sz:'13 m²',cap:{id:'1 penghuni',en:'1 resident'},bath:{id:'K. mandi dalam kering',en:'Private dry-zone bath'},fl:{id:'Lt. 1 · Dekat dapur',en:'Lvl 1 · Near kitchen'},mo:1350000,yr:14800000,dep:500000,st:{id:'Konfirmasi WA (daftar tunggu)',en:'Confirm WA (waitlist)'},img:'assets/images/05-kamar-mandi-dalam.webp',
      sum:{id:'Opsi ekonomis dan bersih dekat dapur bersama serta taman belakang.',en:'Tidy value room positioned closest to the communal kitchen.'},
      desc:{id:'Ideal bagi mahasiswa baru yang mengutamakan kebersihan dan biaya terukur.',en:'Ideal for students prioritizing spotless private facilities and value.'},
      inc:{id:['Ranjang 100×200 cm','Kipas dinding senyap','Meja belajar & kursi','Lemari 1 pintu','Skylight k. mandi dalam','Akses penuh dapur'],en:['100×200 cm single bed','Quiet wall fan','Study desk & chair','Single wardrobe','Skylit private bath','Full kitchen access']}}
  ];

  var RULES=[
    {k:'visiting',lbl:{id:'Jam Bertamu',en:'Visiting Hours'},it:{id:['Tamu diterima di teras dan ruang makan bersama hingga 22.00 WIB.','Jam tenang berlaku mulai pukul 22.30 WIB.','Dilarang menginapkan tamu tanpa izin tertulis pengelola.'],en:['Visitors welcomed in veranda & dining area until 22:00 WIB.','Quiet hours start at 22:30 WIB.','Overnight guests require prior written approval.']}},
    {k:'clean',lbl:{id:'Kebersihan',en:'Cleanliness'},it:{id:['Peralatan masak wajib dicuci dan dikembalikan ke rak.','Beri label nama pada makanan di kulkas bersama.','Merokok hanya diperbolehkan di area luar kamar.'],en:['Wash and return shared cookware right after use.','Label stored food inside the shared fridge.','No smoking inside rooms or enclosed corridors.']}},
    {k:'pay',lbl:{id:'Pembayaran & Deposit',en:'Payments & Deposit'},it:{id:['Sewa dibayarkan maksimal tanggal 5 tiap bulan (contoh).','Deposit kembali penuh saat keluar bila kamar utuh.','Konfirmasi pindah minimal 30 hari sebelum akhir sewa.'],en:['Monthly rent due by the 5th (sample schedule).','Deposit refunded in full when room fixtures remain intact.','Provide 30 days notice before move-out.']}}
  ];

  var GAL=[
    {c:'01',z:{id:'Eksterior',en:'Exterior'},img:'assets/images/01-hero-pondok-facade.webp',t:{id:'Fasad & Halaman Dalam',en:'Courtyard Facade'},cap:{id:'Lampu kuningan hangat dan kisi kayu vertikal.',en:'Warm brass lanterns and timber sun louvers.'}},
    {c:'02',z:{id:'Kamar PR-A',en:'Room PR-A'},img:'assets/images/02-kamar-studio-balkon.webp',t:{id:'Studio Balkon Rimbun',en:'Rimbun Balcony Studio'},cap:{id:'Unit lantai 2 dengan pintu kaca ke balkon hijau.',en:'Level 2 room opening onto leafy balcony.'}},
    {c:'03',z:{id:'Kamar PR-B',en:'Room PR-B'},img:'assets/images/03-kamar-standar-nyaman.webp',t:{id:'Kamar Taman Standar',en:'Standard Garden Room'},cap:{id:'Ranjang oak dengan jendela taman penuh.',en:'Oak bed paired with wide garden window.'}},
    {c:'04',z:{id:'Area Bersama',en:'Shared Area'},img:'assets/images/04-dapur-ruang-bersama.webp',t:{id:'Dapur Teraso Bersama',en:'Terrazzo Shared Kitchen'},cap:{id:'Meja makan kayu menghadap tanaman tropis.',en:'Timber dining table overlooking tropical leaves.'}},
    {c:'05',z:{id:'Kamar Mandi',en:'Bathroom'},img:'assets/images/05-kamar-mandi-dalam.webp',t:{id:'Kamar Mandi Dalam Skylight',en:'Skylit En-Suite Bath'},cap:{id:'Ubin matte dan keran kuningan tua.',en:'Matte stone tiles and aged brass fixtures.'}},
    {c:'06',z:{id:'Taman & Parkir',en:'Garden & Parking'},img:'assets/images/06-koridor-taman-parkir.webp',t:{id:'Teras Baca & Parkir Beratap',en:'Reading Veranda & Parking'},cap:{id:'Jalur batu taman menuju parkir sepeda dan motor.',en:'Stepping stones leading to sheltered bike porch.'}}
  ];

  var REVS=[
    {c:'01',p:'PR-A · Studio Balkon Rimbun',a:'Alya Nirmala (Contoh)',r:{id:'Mahasiswi S2 · 14 bulan',en:'Grad Student · 14 months'},q:{id:'Hal paling terasa adalah ketenangannya. Pagi hari jendela menghadap pohon hijau dan dapur selalu bersih.',en:'The quiet atmosphere stands out most. Mornings open onto green trees and the kitchen stays spotless.'}},
    {c:'02',p:'PR-B · Kamar Taman Standar',a:'Fajar Mahendra (Contoh)',r:{id:'Desainer Produk · 9 bulan',en:'Product Designer · 9 months'},q:{id:'Meja kerja dan cahaya alaminya sangat nyaman untuk kerja dari kamar. Dekat ke kampus juga.',en:'The oak desk and daylight make working from home effortless, minutes from campus.'}},
    {c:'03',p:'PR-A · Studio Balkon Rimbun',a:'Sinta Wulandari (Contoh)',r:{id:'Dokter Muda · 11 bulan',en:'Junior Physician · 11 months'},q:{id:'Aturan jam tenang dipatuhi dengan baik dan pengelola responsif di WhatsApp.',en:'Quiet hours are respected consistently and management responds swiftly on WhatsApp.'}}
  ];

  var STEPS=[
    {s:'01',id:['Konfirmasi & Survei','Hubungi WhatsApp untuk jadwal survei langsung atau video call.'],en:['Confirm & Tour','Message WhatsApp to arrange an in-person or video tour.']},
    {s:'02',id:['Tinjau Aturan & Biaya','Terima rincian tarif, deposit, listrik token, dan tata tertib.'],en:['Review Terms','Receive written rent, deposit, electricity, and house rules.']},
    {s:'03',id:['Booking & Tanda Jadi','Amankan unit via rekening resmi dan kirim salinan identitas.'],en:['Reserve Room','Secure your room via transfer and share standard ID copy.']},
    {s:'04',id:['Check-In & Kunci','Kamar dibersihkan sebelum masuk; bawa perlengkapan pribadi.'],en:['Key Handover','Rooms are refreshed ahead of arrival; bring personal items.']}
  ];

  var FAQS=[
    {id:'faq-1',q:{id:'Apakah harga sudah termasuk listrik?',en:'Is electricity included?'},a:{id:'Air, Wi-Fi, dapur, dan kebersihan sudah termasuk. Listrik memakai token pribadi per kamar.',en:'Water, Wi-Fi, kitchen, and upkeep are included. Electricity uses an individual prepaid meter.'}},
    {id:'faq-2',q:{id:'Apakah tersedia parkir motor dan mobil?',en:'Is parking available?'},a:{id:'Parkir beratap tersedia untuk motor dan sepeda. Slot mobil harap konfirmasi via WhatsApp.',en:'Sheltered parking covers scooters and bikes. Confirm car parking availability via WA.'}},
    {id:'faq-3',q:{id:'Apakah ketersediaan unit real-time?',en:'Is availability real-time?'},a:{id:'Tidak. Website statis ini selalu mengonfirmasi unit kosong lewat WhatsApp pengelola.',en:'No. Room availability is always confirmed directly via WhatsApp.'}},
    {id:'faq-4',q:{id:'Apakah deposit kembali saat keluar?',en:'Is the deposit refundable?'},a:{id:'Ya, kembali penuh sesuai ketentuan contoh bila kamar utuh dan konfirmasi H-30.',en:'Yes, fully refunded per sample policy when fixtures are intact with 30 days notice.'}}
  ];

  // Smooth scroll helper that reliably closes tablet/mobile menu first
  var drawer = document.getElementById('mobileDrawer');
  var menuBtn = document.getElementById('menuBtn');
  var desktopMQ = window.matchMedia('(min-width: 768px)');

  function closeDrawer(){
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden','true');
    menuBtn.setAttribute('aria-expanded','false');
    if(lbIdx === null){ document.body.style.overflow = ''; }
  }

  function smoothJump(id){
    closeDrawer();
    requestAnimationFrame(function(){
      var el = document.getElementById(id);
      if(!el) return;
      var y = el.getBoundingClientRect().top + window.pageYOffset - 68;
      window.scrollTo({top: Math.max(0, y), behavior:'smooth'});
    });
  }

  // CRITICAL: Instantly reset mobile drawer when resizing/switching preview to desktop
  function handleViewportChange(){
    if(desktopMQ.matches){ closeDrawer(); }
  }
  if(desktopMQ.addEventListener){ desktopMQ.addEventListener('change', handleViewportChange); }
  window.addEventListener('resize', handleViewportChange, {passive:true});

  function renderAll(){
    document.documentElement.lang = lang;
    var d = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var k = el.getAttribute('data-i18n');
      if(d[k]) el.textContent = d[k];
    });
    document.querySelectorAll('[data-lang]').forEach(function(b){
      b.classList.toggle('active', b.getAttribute('data-lang')===lang);
    });
    renderRooms(); renderDetail(); renderRules(); renderGallery(); renderAvail(); renderReview(); renderSteps(); renderFaq();
  }

  function renderRooms(){
    var fList=[{k:'all',id:'Semua Tipe',en:'All Rooms'},{k:'balcony',id:'Balkon',en:'Balcony'},{k:'private',id:'Standar',en:'Standard'},{k:'compact',id:'Ringkas',en:'Compact'}];
    document.getElementById('roomFilterBar').innerHTML=fList.map(function(f){
      return '<button type="button" class="filter-btn'+(f.k===filter?' active':'')+'" data-rf="'+f.k+'">'+f[lang]+'</button>';
    }).join('');
    var list=filter==='all'?ROOMS:ROOMS.filter(function(r){return r.fk===filter;});
    document.getElementById('roomGrid').innerHTML=list.map(function(r){
      return '<article class="room-card'+(r.id===selRoom?' active':'')+'"><div><button type="button" class="folio-btn" data-inspect="'+r.id+'"><div class="folio-wrap"><div class="folio-frame"><img src="'+r.img+'" alt="'+r.name[lang]+'" loading="lazy"/></div></div></button><div style="margin-top:14px;font-size:12px;color:var(--ink-mute)"><strong class="mono" style="color:var(--brass-dark)">'+r.code+'</strong> · '+r.sz+' · '+r.cap[lang]+'</div><h3 style="margin-top:6px;font-size:19px">'+r.name[lang]+'</h3><p style="margin-top:8px;font-size:13.5px;color:var(--ink-soft)">'+r.sum[lang]+'</p></div><div class="room-foot"><strong class="mono" style="font-size:15px">'+fmt(r.mo)+'</strong><button type="button" class="btn btn-ink" style="padding:8px 14px;min-height:38px;font-size:12px" data-inspect="'+r.id+'">'+(lang==='id'?'Lihat Detail':'Details')+'</button></div></article>';
    }).join('');
  }

  function renderDetail(){
    var r=ROOMS.find(function(x){return x.id===selRoom;})||ROOMS[0];
    var p=cycle==='monthly'?r.mo:r.yr;
    var u=cycle==='monthly'?(lang==='id'?'/ bulan':'/ month'):(lang==='id'?'/ tahun':'/ year');
    document.getElementById('roomCodeStrip').innerHTML=ROOMS.map(function(x){
      return '<button type="button" class="code-btn'+(x.id===r.id?' active':'')+'" data-inspect-stay="'+x.id+'">'+x.code+'</button>';
    }).join('');
    var waMsg=(lang==='id'?'Halo Pondok Rimbun, tanya kamar ':'Hello Pondok Rimbun, inquiry for ')+r.code+' — '+r.name[lang]+' ('+(cycle==='monthly'?'Bulanan':'Tahunan')+' '+fmt(p)+')';
    document.getElementById('roomDetailBox').innerHTML=
      '<div class="c-5"><div class="folio-wrap dark"><div class="folio-frame dark"><img src="'+r.img+'" alt="'+r.name[lang]+'"/></div></div><div style="display:flex;justify-content:space-between;font-size:12px;color:rgba(246,242,234,.75);margin-top:12px"><span class="mono" style="color:var(--brass-light)">'+r.code+' · '+r.sz+'</span><span>'+r.st[lang]+'</span></div></div>'+
      '<div class="c-7"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px"><h3 style="font-size:26px;color:var(--ivory)">'+r.name[lang]+'</h3><div class="cycle-toggle"><button type="button" data-cycle="monthly" class="'+(cycle==='monthly'?'active':'')+'">'+(lang==='id'?'Bulanan':'Monthly')+'</button><button type="button" data-cycle="yearly" class="'+(cycle==='yearly'?'active':'')+'">'+(lang==='id'?'Tahunan':'Yearly')+'</button></div></div><p style="margin-top:12px;font-size:14.5px;color:rgba(246,242,234,.85)">'+r.desc[lang]+'</p><div class="spec-strip"><div><span style="font-size:11px;color:var(--brass-light);display:block">'+(lang==='id'?'Posisi':'Level')+'</span><strong style="font-size:12px">'+r.fl[lang]+'</strong></div><div><span style="font-size:11px;color:var(--brass-light);display:block">'+(lang==='id'?'Kamar mandi':'Bath')+'</span><strong style="font-size:12px">'+r.bath[lang]+'</strong></div><div><span style="font-size:11px;color:var(--brass-light);display:block">'+(lang==='id'?'Kapasitas':'Capacity')+'</span><strong style="font-size:12px">'+r.cap[lang]+'</strong></div><div><span style="font-size:11px;color:var(--brass-light);display:block">Deposit</span><strong class="mono" style="font-size:12px">'+fmt(r.dep)+'</strong></div></div><ul class="inroom-list">'+r.inc[lang].map(function(i){return '<li>&#10003; '+i+'</li>';}).join('')+'</ul><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;margin-top:24px;padding-top:18px;border-top:1px solid rgba(246,242,234,.15)"><div><span style="display:block;font-size:11px;color:var(--brass-light)">'+(lang==='id'?'Tarif contoh':'Sample rate')+'</span><strong class="mono" style="font-size:22px">'+fmt(p)+'</strong> <span style="font-size:12px;color:rgba(246,242,234,.7)">'+u+'</span></div><a href="'+waUrl(waMsg)+'" target="_blank" rel="noopener noreferrer" class="btn btn-ivory">'+(lang==='id'?'Tanya Unit via WhatsApp':'Check Room on WhatsApp')+'</a></div></div>';
  }

  function renderRules(){
    document.getElementById('ruleTabs').innerHTML=RULES.map(function(r){
      return '<button type="button" class="'+(r.k===ruleKey?'active':'')+'" data-rule="'+r.k+'">'+r.lbl[lang]+'</button>';
    }).join('');
    var cur=RULES.find(function(x){return x.k===ruleKey;})||RULES[0];
    document.getElementById('rulePanel').innerHTML='<h3 style="font-size:18px">'+cur.lbl[lang]+'</h3><ul style="list-style:none;padding:0;margin:14px 0 0;display:flex;flex-direction:column;gap:10px">'+cur.it[lang].map(function(line,i){return '<li style="display:flex;gap:12px;font-size:14px;color:var(--ink-soft)"><span class="mono" style="color:var(--brass-dark);font-size:12px;font-weight:600">0'+(i+1)+'</span><span>'+line+'</span></li>';}).join('')+'</ul>';
  }

  function renderGallery(){
    document.getElementById('galleryGrid').innerHTML=GAL.map(function(g,i){
      return '<figure style="margin:0"><button type="button" class="folio-btn" data-lb="'+i+'"><div class="folio-wrap"><div class="folio-frame"><img src="'+g.img+'" alt="'+g.t[lang]+'" loading="lazy"/></div></div></button><figcaption style="margin-top:10px"><span style="font-size:11px;color:var(--brass-dark)">'+g.c+' · '+g.z[lang]+'</span><strong style="display:block;font-size:14px">'+g.t[lang]+'</strong></figcaption></figure>';
    }).join('');
  }

  function renderAvail(){
    document.getElementById('availCards').innerHTML=ROOMS.map(function(r){
      return '<div style="border:1px solid var(--line-soft);background:var(--ivory);padding:16px"><span class="mono" style="font-size:12px;color:var(--brass-dark);font-weight:600">'+r.code+'</span><strong style="display:block;font-size:14px;margin-top:4px">'+r.name[lang]+'</strong><span style="display:block;font-size:12.5px;color:var(--ink-soft);margin-top:8px">'+r.st[lang]+'</span></div>';
    }).join('');
  }

  function renderReview(){
    var rv=REVS[revIdx];
    document.getElementById('revCounter').textContent=rv.c+' / 0'+REVS.length;
    document.getElementById('reviewBox').innerHTML='<span class="mono" style="font-size:12px;color:var(--brass-light)">'+rv.p+'</span><blockquote class="review-quote">&ldquo;'+rv.q[lang]+'&rdquo;</blockquote><div style="margin-top:22px;padding-top:16px;border-top:1px solid rgba(246,242,234,.15)"><strong style="display:block;font-size:14px">'+rv.a+'</strong><span style="font-size:12px;color:rgba(246,242,234,.7)">'+rv.r[lang]+'</span></div>';
  }

  function renderSteps(){
    document.getElementById('moveInSteps').innerHTML=STEPS.map(function(s){
      return '<div style="border-top:1px solid var(--line);padding-top:18px"><strong class="mono" style="font-size:22px;color:var(--brass-dark)">'+s.s+'</strong><h3 style="font-size:16px;margin-top:10px">'+s[lang][0]+'</h3><p style="font-size:13.5px;color:var(--ink-soft);margin-top:6px">'+s[lang][1]+'</p></div>';
    }).join('');
  }

  function renderFaq(){
    document.getElementById('faqList').innerHTML=FAQS.map(function(f,i){
      var op=openFaq===f.id;
      return '<div><button type="button" class="faq-q" data-faq="'+f.id+'"><span><span class="mono" style="color:var(--brass-dark);margin-right:10px;font-size:12px">0'+(i+1)+'</span>'+f.q[lang]+'</span><span>'+(op?'−':'+')+'</span></button>'+(op?'<div class="faq-a">'+f.a[lang]+'</div>':'')+'</div>';
    }).join('');
  }

  function openLb(i){
    lbIdx=(i+GAL.length)%GAL.length;
    var g=GAL[lbIdx];
    document.getElementById('lbCode').textContent=g.c+' / 0'+GAL.length;
    document.getElementById('lbImg').src=g.img;
    document.getElementById('lbImg').alt=g.t[lang];
    document.getElementById('lbTitle').textContent=g.t[lang];
    document.getElementById('lbCap').textContent=g.cap[lang];
    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow='hidden';
  }
  function closeLb(){ lbIdx=null; document.getElementById('lightbox').classList.remove('open'); document.body.style.overflow=''; }

  document.addEventListener('click',function(e){
    var el=e.target.closest('a,button');
    if(!el) return;
    if(el.hasAttribute('data-nav')){ e.preventDefault(); smoothJump(el.getAttribute('data-nav')); }
    else if(el.hasAttribute('data-lang')){ lang=el.getAttribute('data-lang'); renderAll(); }
    else if(el.hasAttribute('data-rf')){ filter=el.getAttribute('data-rf'); renderRooms(); }
    else if(el.hasAttribute('data-inspect')){ selRoom=el.getAttribute('data-inspect'); renderRooms(); renderDetail(); smoothJump('detail-kamar'); }
    else if(el.hasAttribute('data-inspect-stay')){ selRoom=el.getAttribute('data-inspect-stay'); renderRooms(); renderDetail(); }
    else if(el.hasAttribute('data-cycle')){ cycle=el.getAttribute('data-cycle'); renderDetail(); }
    else if(el.hasAttribute('data-rule')){ ruleKey=el.getAttribute('data-rule'); renderRules(); }
    else if(el.hasAttribute('data-lb')){ openLb(Number(el.getAttribute('data-lb'))); }
    else if(el.hasAttribute('data-faq')){ var fid=el.getAttribute('data-faq'); openFaq=(openFaq===fid?'':fid); renderFaq(); }
  });

  menuBtn.addEventListener('click',function(){
    var open=drawer.classList.toggle('open');
    drawer.setAttribute('aria-hidden',String(!open));
    menuBtn.setAttribute('aria-expanded',String(open));
  });
  document.getElementById('revPrev').addEventListener('click',function(){revIdx=(revIdx-1+REVS.length)%REVS.length;renderReview();});
  document.getElementById('revNext').addEventListener('click',function(){revIdx=(revIdx+1)%REVS.length;renderReview();});
  document.getElementById('lbClose').addEventListener('click',closeLb);
  document.getElementById('lbPrev').addEventListener('click',function(){openLb((lbIdx||0)-1);});
  document.getElementById('lbNext').addEventListener('click',function(){openLb((lbIdx||0)+1);});
  document.getElementById('lightbox').addEventListener('click',function(e){if(e.target===this)closeLb();});
  document.addEventListener('keydown',function(e){
    if(lbIdx===null) return;
    if(e.key==='Escape') closeLb();
    if(e.key==='ArrowRight') openLb(lbIdx+1);
    if(e.key==='ArrowLeft') openLb(lbIdx-1);
  });

  document.getElementById('backTop').addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  window.addEventListener('scroll',function(){
    var s=window.scrollY>28;
    document.getElementById('siteHeader').classList.toggle('scrolled',s);
    document.getElementById('backTop').classList.toggle('show',s);
  },{passive:true});

  document.getElementById('contactForm').addEventListener('submit',function(e){
    e.preventDefault();
    var nm=document.getElementById('inName').value.trim();
    var ct=document.getElementById('inContact').value.trim();
    var rm=document.getElementById('inRoom').value;
    var dt=document.getElementById('inDate').value;
    var nt=document.getElementById('inNotes').value.trim();
    var ok=true;
    function err(id,t){var w=document.getElementById(id);w.classList.toggle('error',!!t);w.querySelector('.err').textContent=t;if(t)ok=false;}
    err('fldName',nm.length<2?(lang==='id'?'Nama minimal 2 huruf.':'Name min. 2 chars.'):'');
    err('fldContact',ct.length<6?(lang==='id'?'Isi WhatsApp/email valid.':'Valid WhatsApp/email required.'):'');
    err('fldNotes',nt.length<8?(lang==='id'?'Tulis pesan singkat (min. 8 huruf).':'Please add brief notes (min. 8 chars).'):'');
    if(!ok) return;
    document.getElementById('formOk').classList.add('show');
    window.open(waUrl((lang==='id'?'Halo Pondok Rimbun,\nNama: ':'Hello Pondok Rimbun,\nName: ')+nm+'\nKontak: '+ct+'\nKamar: '+rm+'\nMasuk: '+(dt||'-')+'\nPesan: '+nt),'_blank','noopener,noreferrer');
  });

  var obs='IntersectionObserver' in window?new IntersectionObserver(function(es){
    es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('visible');obs.unobserve(en.target);}});
  },{threshold:0.08}):null;
  document.querySelectorAll('.reveal').forEach(function(el){if(obs)obs.observe(el);else el.classList.add('visible');});

  renderAll();
})();
