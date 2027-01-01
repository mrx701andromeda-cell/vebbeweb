(function () {
  const CONFIG = {
    whatsappNumber: '6281234567890',
    whatsappDisplay: '+62 812-3456-7890',
    email: 'halo@contoh-orientaworks.id',
  };

  const PHOTOS = [
    {
      code: 'OW-01',
      src: 'assets/images/ow-01-studio.webp',
      tag: { id: 'Studio', en: 'Studio' },
      loc: 'Bandung',
      year: '2026',
      spec: '24mm · f/4',
      cap: { id: 'Studio utama & ruang arsip material, Bandung', en: 'Primary drafting studio & material library, Bandung' },
    },
    {
      code: 'OW-02',
      src: 'assets/images/ow-02-team.webp',
      tag: { id: 'Tim', en: 'Team' },
      loc: 'Bandung',
      year: '2026',
      spec: '35mm · f/2.8',
      cap: { id: 'Koordinasi papan material dan gambar kerja pra-konstruksi', en: 'Pre-construction material board and floor plan review' },
    },
    {
      code: 'OW-03',
      src: 'assets/images/ow-03-workspace.webp',
      tag: { id: 'Perkantoran', en: 'Workspace' },
      loc: 'Jakarta Selatan',
      year: '2025',
      spec: '28mm · f/5.6',
      cap: { id: 'Renovasi kantor regional dengan sistem zonasi akustik', en: 'Regional office renovation with zoned acoustic joinery' },
    },
    {
      code: 'OW-04',
      src: 'assets/images/ow-04-retail.webp',
      tag: { id: 'Ritel & F&B', en: 'Retail & F&B' },
      loc: 'Bandung',
      year: '2025',
      spec: '35mm · f/4',
      cap: { id: 'Ruang komersial terpadu dengan bukaan halaman tengah', en: 'Integrated commercial space anchored by a sunlit courtyard' },
    },
    {
      code: 'OW-05',
      src: 'assets/images/ow-05-residence.webp',
      tag: { id: 'Hunian', en: 'Residential' },
      loc: 'Dago, Bandung',
      year: '2024',
      spec: '24mm · f/5.6',
      cap: { id: 'Paviliun hunian tropis dengan ventilasi silang alami', en: 'Tropical residential pavilion engineered for cross-ventilation' },
    },
    {
      code: 'OW-06',
      src: 'assets/images/ow-06-inspection.webp',
      tag: { id: 'Konstruksi', en: 'Fieldwork' },
      loc: 'Cikarang',
      year: '2026',
      spec: '50mm · f/2.8',
      cap: { id: 'Inspeksi detail struktur dan uji pasang sampel fasad', en: 'Structural joint inspection and facade sample verification' },
    },
  ];

  const PROFILE_TABS = {
    identitas: {
      title: { id: 'Merancang ruang kerja, ritel, dan hunian dari gambar teknis hingga serah terima.', en: 'Designing workspaces, retail venues, and residences from drawings to handover.' },
      body: { id: 'Orienta Works adalah studio contoh yang memadukan arsitektur, interior komersial, dan manajemen konstruksi dalam satu alur kerja terukur dengan kontrol biaya sejak hari pertama.', en: 'Orienta Works is a sample practice uniting architecture, commercial interior design, and construction management with upfront cost control from day one.' },
      list: {
        id: ['Bentuk Usaha (contoh): PT Orienta Ruang Terpadu', 'Berdiri (contoh): 2017 · Bandung', 'Wilayah Kerja: Bandung, Jabodetabek, Bali', 'Fokus Utama: Design-Build & Fit-Out'],
        en: ['Entity (sample): PT Orienta Ruang Terpadu', 'Founded (sample): 2017 · Bandung', 'Coverage: Bandung, Greater Jakarta, Bali', 'Core Focus: Design-Build & Fit-Out'],
      },
    },
    sejarah: {
      title: { id: 'Tumbuh bertahap menuju divisi desain dan bangun terintegrasi.', en: 'Grown steadily into an integrated design-and-build practice.' },
      body: { id: 'Linimasa berikut adalah data contoh untuk mendemonstrasikan struktur riwayat perusahaan.', en: 'The timeline below is illustrative sample data showing structured company history.' },
      list: {
        id: ['2017 — Didirikan di Bandung sebagai studio interior ritel.', '2019 — Membuka layanan manajemen konstruksi.', '2022 — Ekspansi ke proyek perkantoran Jakarta Selatan.', '2025 — Protokol dokumentasi digital & audit mutu berlapis.'],
        en: ['2017 — Founded in Bandung as a retail interior studio.', '2019 — Launched construction management services.', '2022 — Expanded to South Jakarta corporate offices.', '2025 — Adopted digital site logs & layered QA audits.'],
      },
    },
    visimisi: {
      title: { id: 'Bangunan jujur secara struktur dan relevan jangka panjang.', en: 'Structurally honest buildings engineered for lasting value.' },
      body: { id: 'Visi: Menjadi mitra desain dan bangun tepercaya yang dikenal lewat kerapian teknis, transparansi anggaran, dan arsitektur peka iklim tropis.', en: 'Vision: To be a trusted design-and-build partner known for technical rigor, transparent budgeting, and tropical-ready architecture.' },
      list: {
        id: ['Gambar kerja & RAB terverifikasi sebelum konstruksi.', 'Material lokal tahan lembap & mudah dirawat.', 'Laporan mingguan visual & checklist mutu terbuka.', 'Satu meja koordinasi arsitek, insinyur, & pelaksana.'],
        en: ['Verifiable DED & BOQ prior to construction.', 'Durable local materials easy to maintain.', 'Weekly visual progress reports & QA logs.', 'Single accountability across design & site teams.'],
      },
    },
    nilai: {
      title: { id: 'Empat prinsip kerja dari meja gambar hingga lokasi proyek.', en: 'Four working principles from drafting board to job site.' },
      body: { id: 'Setiap keputusan material, jadwal, dan anggaran dicatat secara terbuka.', en: 'Every material, schedule, and budget decision is logged transparently.' },
      list: {
        id: ['01. Kejelasan Dokumen — ukuran & spesifikasi tertulis tegas.', '02. Proporsi & Iklim — cahaya alami & ventilasi silang.', '03. Disiplin Jadwal — pengadaan & inspeksi tepat waktu.', '04. Pertanggungjawaban — arsip as-built & garansi retensi.'],
        en: ['01. Document Clarity — explicit specs and measurements.', '02. Climate & Proportion — daylight & cross-ventilation.', '03. Schedule Discipline — sequenced procurement & QA.', '04. Accountability — as-built archive & warranty cover.'],
      },
    },
  };

  const DETAIL_TABS = {
    lingkup: {
      id: ['Survei pengukuran tapak aktual dan kondisi eksisting.', 'Studi kebutuhan ruang, kapasitas, dan alur harian.', 'Konsep desain, simulasi cahaya, dan seleksi material.', 'Gambar kerja teknis (DED) arsitektur, struktur, & MEP.', 'Pengawasan berkala & verifikasi mutu sebelum termin.'],
      en: ['On-site dimensional survey of existing conditions.', 'Space programming, capacity & daily workflow study.', 'Concept design, daylighting & local material curation.', 'Integrated architecture, structure & MEP DED sets.', 'Periodic supervision & QA sign-off before milestones.'],
    },
    keluaran: {
      id: ['Dokumen pra-desain & papan sampel fisik material.', 'Set gambar kerja PDF skala cetak & arsip CAD.', 'Rencana Anggaran Biaya (RAB / BOQ) per divisi.', 'Jadwal milestone & daftar spesifikasi vendor.', 'Manual perawatan bangunan & as-built drawing.'],
      en: ['Pre-design deck & physical material sample boards.', 'Print-scaled PDF construction sets & CAD archive.', 'Itemized Bill of Quantities (BOQ) by trade.', 'Milestone schedule & approved vendor specs.', 'Maintenance manual & final as-built drawings.'],
    },
    syarat: {
      id: ['Lokasi proyek & perkiraan luas bangunan.', 'Tujuan penggunaan, jumlah pengguna, & target buka.', 'Kisaran anggaran awal untuk menyelaraskan spesifikasi.', 'Denah dasar lahan atau panduan fit-out gedung.'],
      en: ['Project site location & approximate floor area.', 'Intended use, headcount & target launch date.', 'Indicative budget band to align specifications.', 'Base site plan or landlord fit-out guidelines.'],
    },
    durasi: {
      id: ['Survei & konsep awal: 2–3 minggu kerja.', 'Pengembangan desain & DED: 4–6 minggu kerja.', 'Finalisasi RAB & pengadaan utama: 2 minggu kerja.', 'Interior fit-out: 6–12 minggu; bangun baru: 4–9 bulan.'],
      en: ['Survey & concept: 2–3 working weeks.', 'Design development & DED: 4–6 working weeks.', 'BOQ & procurement prep: 2 working weeks.', 'Fit-out build: 6–12 weeks; new build: 4–9 months.'],
    },
  };

  const INDUSTRIES = {
    office: {
      photo: PHOTOS[2].src,
      title: { id: 'Ruang Kerja Produktif & Akustik Terukur', en: 'Acoustically Tuned Corporate Workspaces' },
      desc: { id: 'Menggabungkan ruang fokus kedap suara, area diskusi fleksibel, dan sistem kabel rapi agar tim bekerja efisien.', en: 'Balancing acoustically insulated focus rooms, agile zones, and tidy cable infrastructure for daily productivity.' },
      pts: { id: ['Zonasi akustik ruang rapat & lounge', 'Integrasi tata udara & pencahayaan efisien', 'Furnitur modular tahan pakai'], en: ['Zoned acoustics for boardrooms & lounges', 'Energy-aware HVAC & linear lighting', 'Durable modular millwork'] },
    },
    retail: {
      photo: PHOTOS[3].src,
      title: { id: 'Alur Pelanggan Efisien & Karakter Ruang Kuat', en: 'High-Flow Retail & Hospitality Flagships' },
      desc: { id: 'Pengalaman datang, antre, dan transaksi yang intuitif sekaligus mempermudah operasional harian.', en: 'Intuitive arrival, queuing, and checkout sequences paired with easy-clean back-of-house surfaces.' },
      pts: { id: ['Optimasi sirkulasi pengunjung & kasir', 'Material konter tahan lembap & noda', 'Kepatuhan aturan fit-out mall'], en: ['Optimized visitor flow & counter ergonomics', 'Stain-resistant terrazzo & tile specs', 'Seamless mall fit-out compliance'] },
    },
    education: {
      photo: PHOTOS[1].src,
      title: { id: 'Fasilitas Belajar Terang, Aman & Mudah Dirawat', en: 'Accessible, Daylight-First Learning Spaces' },
      desc: { id: 'Ruang kelas, perpustakaan, dan galeri komunitas yang mengutamakan cahaya alami serta standar keselamatan.', en: 'Classrooms, libraries, and community galleries built around glare-free daylight and accessibility.' },
      pts: { id: ['Pencahayaan merata tanpa silau', 'Jalur evakuasi & aksesibilitas jelas', 'Material rendah emisi & mudah dibersihkan'], en: ['Even glare-free daylight & task light', 'Clear egress corridors & accessibility', 'Low-VOC easy-clean surfaces'] },
    },
    housing: {
      photo: PHOTOS[4].src,
      title: { id: 'Hunian Tropis Sejuk dengan Ruang Hijau Produktif', en: 'Climate-Responsive Tropical Residences' },
      desc: { id: 'Rumah tinggal dengan atap teduh, ventilasi silang, dan transisi mulus menuju taman dalam.', en: 'Private residences featuring deep overhangs, cross-breezes, and indoor-outdoor courtyard transitions.' },
      pts: { id: ['Orientasi massa mengurangi panas sore', 'Kisi kayu & beton ekspos minim perawatan', 'Drainase taman & resapan air hujan'], en: ['Massing shields harsh afternoon sun', 'Low-maintenance teak & concrete', 'Planned rainwater retention pond'] },
    },
  };

  const CASE_STUDIES = {
    'nusantara-hq': {
      code: 'PRJ-01',
      title: { id: 'Kantor Regional Nusantara', en: 'Nusantara Regional Office' },
      meta: 'Kuningan, Jakarta · 640 m² · 2025',
      img: PHOTOS[2].src,
      problem: { id: 'Denah lama terasa sempit, gema suara rapat tinggi, dan area tunggu kurang representatif.', en: 'Legacy floor plan suffered from harsh reverberation, cramped circulation, and weak arrival zone.' },
      approach: { id: 'Menyusun ulang zonasi akustik dan membuka cahaya alami ke area lounge bersama.', en: 'Re-zoned acoustic buffers and opened daylight depth into the shared lounge corridor.' },
      solution: { id: 'Partisi kisi kayu solid, plafon plester akustik warna oat, dan sofa banquette hijau lumut.', en: 'Slatted walnut dividers, oat acoustic plaster ceiling, and moss green upholstered seating.' },
      outcome: { id: 'Kapasitas kerja naik 22% tanpa menambah luas sewa (data contoh).', en: 'Workstation capacity rose 22% within the same footprint (sample metric).' },
    },
    'kala-flagship': {
      code: 'PRJ-02',
      title: { id: 'Kala Roastery Flagship', en: 'Kala Roastery Flagship' },
      meta: 'Cihapit, Bandung · 280 m² · 2025',
      img: PHOTOS[3].src,
      problem: { id: 'Ruko memanjang gelap di bagian belakang dan antrean menumpuk di pintu masuk.', en: 'Narrow shophouse suffered from dark rear areas and entrance queue bottlenecks.' },
      approach: { id: 'Membuka kaca besar ke halaman tengah serta menata konter terrazzo sejajar alur pengunjung.', en: 'Carved wide steel-frame doors to a sunlit courtyard and realigned the bar with foot traffic.' },
      solution: { id: 'Terrazzo espresso tahan lembap, limewash oat, dan keramik hijau lumut.', en: 'Espresso terrazzo bar, oat limewash walls, and moss ceramic tilework.' },
      outcome: { id: 'Lampu siang hari berkurang sekitar 35% (data contoh).', en: 'Daytime lighting use fell roughly 35% (sample metric).' },
    },
    'paviliun-dago': {
      code: 'PRJ-03',
      title: { id: 'Paviliun Kebun Dago', en: 'Dago Courtyard Pavilion' },
      meta: 'Dago Atas, Bandung · 420 m² · 2024',
      img: PHOTOS[4].src,
      problem: { id: 'Lahan berkontur menghadap barat rawan silau sore namun membutuhkan privasi.', en: 'Sloped west-facing lot risked severe afternoon glare while demanding privacy.' },
      approach: { id: 'Memecah massa menjadi dua sayap terhubung teras batu kapur dan kisi kayu vertikal.', en: 'Split volume into two wings linked by limestone steps and operable timber louvers.' },
      solution: { id: 'Beton ekspos cetakan papan, kisi jati gelap, dan kolam resapan air hujan.', en: 'Board-formed concrete, dark teak louvers, and rainwater retention pond.' },
      outcome: { id: 'Suhu ruang dalam stabil sepanjang hari (data contoh).', en: 'Steady indoor thermal comfort year-round (sample metric).' },
    },
    'galeri-cikarang': {
      code: 'PRJ-04',
      title: { id: 'Paviliun Uji Material Cikarang', en: 'Cikarang Material Lab Pavilion' },
      meta: 'Cikarang · 510 m² · 2026',
      img: PHOTOS[5].src,
      problem: { id: 'Kebutuhan fasilitas pamer dan uji fasad yang kokoh serta mudah diperluas.', en: 'Client needed a durable mock-up pavilion suited for modular future expansion.' },
      approach: { id: 'Modul rangka baja ekspos berbaut dan sambungan kayu yang dapat dibongkar-pasang.', en: 'Engineered bolted exposed-steel and timber hybrid framing.' },
      solution: { id: 'Audit sambungan berlapis, sampel batu kapur lokal, dan dokumentasi lapangan.', en: 'Staged joint audits, local limestone mock-ups, and field contact sheets.' },
      outcome: { id: 'Selesai tepat jadwal tanpa insiden keselamatan (data contoh).', en: 'Delivered on schedule with zero safety incidents (sample metric).' },
    },
  };

  const ARTICLES = {
    'akustik-kantor': {
      code: 'INS-01',
      title: { id: 'Menata Akustik Ruang Kerja Terbuka Tanpa Menutup Cahaya Alami', en: 'Open-Plan Office Acoustics Without Blocking Daylight' },
      body: {
        id: ['Ruang kerja terbuka sering mengorbankan kenyamanan suara demi kesan luas.', 'Gabungkan plafon berpori dan sofa lunak dengan partisi kisi kayu agar cahaya alami tetap masuk.', 'Menempatkan ruang rapat jauh dari pintu utama membantu menurunkan gema harian.'],
        en: ['Open offices often trade acoustic comfort for visual openness.', 'Pair absorptive ceilings and soft seating with slatted timber screens to keep daylight flowing.', 'Placing boardrooms away from main entries reduces speech spillover naturally.'],
      },
    },
    'material-tropis': {
      code: 'INS-02',
      title: { id: 'Memilih Finishing Terrazzo, Limewash, dan Kayu Lokal untuk Iklim Lembap', en: 'Specifying Terrazzo, Limewash & Timber for Humid Climates' },
      body: {
        id: ['Perubahan kelembapan tropis cepat merusak cat biasa di area eksterior.', 'Material mineral seperti limewash dan terrazzo tersegel menua lebih wajar dan mudah diperbaiki.', 'Pastikan ujung bawah kayu terlindung dari genangan air dan gunakan pelapis breathable.'],
        en: ['Tropical humidity swings degrade standard exterior paints quickly.', 'Mineral finishes like limewash and sealed terrazzo weather gracefully and patch cleanly.', 'Elevate timber ends clear of standing water and apply breathable finishes.'],
      },
    },
    'rab-ded': {
      code: 'INS-03',
      title: { id: 'Mengapa Gambar Kerja Rinci (DED) Menghemat Biaya Saat Konstruksi', en: 'Why Detailed Technical Drawings Prevent Site Revisions' },
      body: {
        id: ['Pembengkakan biaya renovasi sering berawal dari keputusan teknis mendadak di lapangan.', 'Selesaikan koordinasi listrik, pipa, dan sambungan furnitur sejak tahap DED.', 'Penawaran kontraktor menjadi setara dan jadwal lebih mudah diprediksi.'],
        en: ['Most overruns arise from unresolved technical details decided during construction.', 'Resolve MEP drops and custom millwork joints in DED before tendering.', 'Contractor bids become comparable and schedules stay predictable.'],
      },
    },
    'alur-ritel': {
      code: 'INS-04',
      title: { id: 'Checklist Zonasi Area Kasir dan Dapur untuk Ruko Komersial Sempit', en: 'Counter & Kitchen Zoning for Narrow Shophouses' },
      body: {
        id: ['Ruko selebar 4–6 meter memerlukan disiplin ukuran sirkulasi agar antrean rapi.', 'Pisahkan jalur masuk barang dari pintu tamu bila memungkinkan.', 'Tempatkan panel listrik dan servis di area yang mudah dijangkau teknisi.'],
        en: ['Shophouses 4–6m wide need disciplined circulation clearances for smooth queues.', 'Separate delivery access from guest entries wherever possible.', 'Keep electrical panels and service hatches accessible for technicians.'],
      },
    },
  };

  const TESTIMONIALS = [
    { q: { id: '“Dengan dokumen DED dan laporan mingguan Orienta Works, renovasi kantor selesai sesuai jadwal tanpa kejutan biaya tambahan.”', en: '“With Orienta Works’ DED set and weekly reports, our office fit-out finished on schedule with zero surprise add-ons.”' }, n: 'Andi Saputra', r: { id: 'Direktur Operasional · Nusantara Logistics (Contoh)', en: 'Operations Director · Nusantara Logistics (Sample)' }, c: 'REV-01' },
    { q: { id: '“Tim sangat jeli membaca alur pelanggan di ruang sempit. Pembukaan halaman tengah membuat kedai terasa lega dan sejuk.”', en: '“The team nailed customer flow inside a narrow lot. Opening the courtyard made the space dramatically brighter and cooler.”' }, n: 'Maya Lestari', r: { id: 'Pendiri · Kala Roastery Co. (Contoh)', en: 'Founder · Kala Roastery Co. (Sample)' }, c: 'REV-02' },
    { q: { id: '“Setiap perubahan finishing langsung dilengkapi hitung ulang biaya dan waktu. Sangat memberi ketenangan bagi manajemen.”', en: '“Every finish adjustment came immediately with cost and timeline notes, giving our leadership team full confidence.”' }, n: 'Hendra Gunawan', r: { id: 'Manajer Fasilitas · Surya Textile Group (Contoh)', en: 'Facility Manager · Surya Textile Group (Sample)' }, c: 'REV-03' },
    { q: { id: '“Koordinasi dari sketsa pertama hingga serah terima as-built drawing sangat rapi dan tahan iklim lembap Bandung.”', en: '“Coordination from initial sketch through as-built handover was tidy and well-suited to Bandung’s humid climate.”' }, n: 'Rina Permata', r: { id: 'Pemilik Hunian · Paviliun Dago (Contoh)', en: 'Homeowner · Dago Courtyard Pavilion (Sample)' }, c: 'REV-04' },
  ];

  let lang = localStorage.getItem('ow_lang') === 'en' ? 'en' : 'id';
  let lbIndex = 0;
  let revIndex = 0;
  let activeProfile = 'identitas';
  let activeDetail = 'lingkup';
  let activeIndustry = 'office';

  function applyLang(nextLang) {
    lang = nextLang;
    localStorage.setItem('ow_lang', lang);
    document.documentElement.lang = lang;
    document.title = lang === 'id'
      ? 'Orienta Works — Arsitektur, Interior & Sistem Ruang Terpadu'
      : 'Orienta Works — Architecture, Interior & Integrated Spatial Systems';
    document.querySelectorAll('[data-id]').forEach((el) => {
      el.textContent = el.getAttribute('data-' + lang) || el.textContent;
    });
    document.querySelectorAll('[data-ph-id]').forEach((el) => {
      el.setAttribute('placeholder', el.getAttribute('data-ph-' + lang) || '');
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
    renderProfileTab();
    renderDetailTab();
    renderIndustryTab();
    renderTestimonial();
  }

  function renderProfileTab() {
    const p = PROFILE_TABS[activeProfile];
    const box = document.getElementById('profile-tab-panel');
    if (!box || !p) return;
    box.innerHTML = `<h3 class="display" style="font-size:30px;font-weight:800;line-height:1.02">${p.title[lang]}</h3><p style="margin-top:12px;font-size:15px">${p.body[lang]}</p><ul style="margin-top:18px;border-top:1.5px solid #1e1510;padding-top:14px;display:grid;gap:8px;font-size:14px;font-weight:600">${p.list[lang].map((x) => `<li>— ${x}</li>`).join('')}</ul>`;
  }

  function renderDetailTab() {
    const list = DETAIL_TABS[activeDetail]?.[lang] || [];
    const ul = document.getElementById('detail-tab-panel');
    if (!ul) return;
    ul.innerHTML = list.map((line) => `<li style="padding:10px 0;border-bottom:1px solid rgba(30,21,16,.16);font-size:14px">✓ ${line}</li>`).join('');
  }

  function renderIndustryTab() {
    const ind = INDUSTRIES[activeIndustry];
    if (!ind) return;
    const t = document.getElementById('ind-title');
    const d = document.getElementById('ind-desc');
    const pts = document.getElementById('ind-pts');
    const img = document.getElementById('ind-img');
    if (t) t.textContent = ind.title[lang];
    if (d) d.textContent = ind.desc[lang];
    if (pts) pts.innerHTML = ind.pts[lang].map((x, i) => `<li><span class="mono" style="color:#2f4531;font-weight:700">0${i + 1}</span> ${x}</li>`).join('');
    if (img) img.setAttribute('src', ind.photo);
  }

  function renderTestimonial() {
    const item = TESTIMONIALS[revIndex];
    if (!item) return;
    const q = document.getElementById('rev-quote');
    const n = document.getElementById('rev-name');
    const r = document.getElementById('rev-role');
    const c = document.getElementById('rev-counter');
    if (q) q.textContent = item.q[lang];
    if (n) n.textContent = item.n;
    if (r) r.textContent = item.r[lang];
    if (c) c.textContent = `${String(revIndex + 1).padStart(2, '0')} / ${String(TESTIMONIALS.length).padStart(2, '0')}`;
  }

  // Language switches
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLang(btn.getAttribute('data-lang')));
  });

  // Mobile drawer
  const drawer = document.getElementById('mobile-drawer');
  // Tutup menu setiap kali lebar layar berubah
  let lastWidth = window.innerWidth;
  window.addEventListener('resize', () => {
    if (window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    drawer?.classList.remove('open');
  });
  document.getElementById('open-menu')?.addEventListener('click', () => drawer?.classList.add('open'));
  document.getElementById('close-menu')?.addEventListener('click', () => drawer?.classList.remove('open'));
  drawer?.addEventListener('click', (e) => { if (e.target === drawer) drawer.classList.remove('open'); });
  drawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => drawer.classList.remove('open')));

  // Tabs
  document.querySelectorAll('[data-profile-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeProfile = btn.getAttribute('data-profile-tab');
      document.querySelectorAll('[data-profile-tab]').forEach((b) => b.classList.toggle('active', b === btn));
      renderProfileTab();
    });
  });
  document.querySelectorAll('[data-detail-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDetail = btn.getAttribute('data-detail-tab');
      document.querySelectorAll('[data-detail-tab]').forEach((b) => b.classList.toggle('active', b === btn));
      renderDetailTab();
    });
  });
  document.querySelectorAll('[data-ind-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeIndustry = btn.getAttribute('data-ind-tab');
      document.querySelectorAll('[data-ind-tab]').forEach((b) => b.classList.toggle('active', b === btn));
      renderIndustryTab();
    });
  });

  // Filters
  function bindFilter(btnAttr, cardAttr) {
    document.querySelectorAll(`[${btnAttr}]`).forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute(btnAttr);
        document.querySelectorAll(`[${btnAttr}]`).forEach((b) => b.classList.toggle('active', b === btn));
        document.querySelectorAll(`[${cardAttr}]`).forEach((card) => {
          card.style.display = val === 'all' || card.getAttribute(cardAttr) === val ? '' : 'none';
        });
      });
    });
  }
  bindFilter('data-pf-filter', 'data-pf-cat');
  bindFilter('data-art-filter', 'data-art-cat');

  // Testimonial slider
  document.getElementById('rev-prev')?.addEventListener('click', () => { revIndex = (revIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length; renderTestimonial(); });
  document.getElementById('rev-next')?.addEventListener('click', () => { revIndex = (revIndex + 1) % TESTIMONIALS.length; renderTestimonial(); });

  // FAQ accordion
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // Video click-to-load
  document.querySelectorAll('[data-load-video]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-load-video');
      const wrap = btn.closest('.video-wrap');
      if (wrap) {
        wrap.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="Orienta Works Video" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen style="width:100%;height:100%;border:0"></iframe>`;
      }
    });
  });

  // Lightbox
  const lb = document.getElementById('lightbox-modal');
  function showLightbox(i) {
    lbIndex = (i + PHOTOS.length) % PHOTOS.length;
    const p = PHOTOS[lbIndex];
    document.getElementById('lb-img').src = p.src;
    document.getElementById('lb-img').alt = p.cap[lang];
    document.getElementById('lb-meta').textContent = `${p.code} · ${String(lbIndex + 1).padStart(2, '0')} / ${String(PHOTOS.length).padStart(2, '0')} · ${p.spec}`;
    document.getElementById('lb-cap').textContent = `${p.cap[lang]} (${p.loc}, ${p.year})`;
    lb?.classList.add('open');
  }
  document.querySelectorAll('[data-lb-index]').forEach((el) => {
    el.addEventListener('click', () => showLightbox(Number(el.getAttribute('data-lb-index'))));
  });
  document.getElementById('lb-close')?.addEventListener('click', () => lb?.classList.remove('open'));
  document.getElementById('lb-prev')?.addEventListener('click', () => showLightbox(lbIndex - 1));
  document.getElementById('lb-next')?.addEventListener('click', () => showLightbox(lbIndex + 1));
  lb?.addEventListener('click', (e) => { if (e.target === lb) lb.classList.remove('open'); });

  // Case Study & Article Modal
  const detailModal = document.getElementById('detail-modal');
  document.querySelectorAll('[data-case-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const c = CASE_STUDIES[btn.getAttribute('data-case-id')];
      if (!c) return;
      document.getElementById('dm-code').textContent = `${c.code} · ${c.meta}`;
      document.getElementById('dm-content').innerHTML = `<h3 class="display" style="font-size:36px;font-weight:800">${c.title[lang]}</h3><img src="${c.img}" alt="${c.title[lang]}" style="width:100%;aspect-ratio:16/9;object-fit:cover;border:1.5px solid #1e1510;margin:16px 0"><p><strong>01. ${lang === 'id' ? 'Masalah' : 'Challenge'}:</strong> ${c.problem[lang]}</p><p style="margin-top:10px"><strong>02. ${lang === 'id' ? 'Pendekatan' : 'Approach'}:</strong> ${c.approach[lang]}</p><p style="margin-top:10px"><strong>03. ${lang === 'id' ? 'Solusi' : 'Solution'}:</strong> ${c.solution[lang]}</p><p style="margin-top:14px;padding:14px;background:#2f4531;color:#f0e9da;border:1.5px solid #1e1510"><strong>04. ${lang === 'id' ? 'Hasil (Contoh)' : 'Outcome (Sample)'}:</strong> ${c.outcome[lang]}</p>`;
      detailModal?.classList.add('open');
    });
  });
  document.querySelectorAll('[data-art-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const a = ARTICLES[btn.getAttribute('data-art-id')];
      if (!a) return;
      document.getElementById('dm-code').textContent = a.code;
      document.getElementById('dm-content').innerHTML = `<h3 class="display" style="font-size:32px;font-weight:800;line-height:1.05">${a.title[lang]}</h3><div style="margin-top:16px;display:grid;gap:12px;font-size:15px">${a.body[lang].map((p) => `<p>${p}</p>`).join('')}</div>`;
      detailModal?.classList.add('open');
    });
  });
  document.getElementById('dm-close')?.addEventListener('click', () => detailModal?.classList.remove('open'));
  detailModal?.addEventListener('click', (e) => { if (e.target === detailModal) detailModal.classList.remove('open'); });

  // Keyboard modal controls
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      lb?.classList.remove('open');
      detailModal?.classList.remove('open');
      drawer?.classList.remove('open');
    }
    if (lb?.classList.contains('open')) {
      if (e.key === 'ArrowRight') showLightbox(lbIndex + 1);
      if (e.key === 'ArrowLeft') showLightbox(lbIndex - 1);
    }
  });

  // Validated Contact Form -> WhatsApp
  const form = document.getElementById('contact-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('f-name').value.trim();
    const email = document.getElementById('f-email').value.trim();
    const phone = document.getElementById('f-phone').value.trim();
    const svc = document.getElementById('f-service').value;
    const msg = document.getElementById('f-msg').value.trim();
    const okName = name.length >= 2;
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    const okPhone = phone.replace(/\D/g, '').length >= 9;
    const okMsg = msg.length >= 12;
    document.getElementById('e-name').classList.toggle('show', !okName);
    document.getElementById('e-email').classList.toggle('show', !okEmail);
    document.getElementById('e-phone').classList.toggle('show', !okPhone);
    document.getElementById('e-msg').classList.toggle('show', !okMsg);
    if (!okName || !okEmail || !okPhone || !okMsg) return;

    const text = lang === 'id'
      ? `Halo Orienta Works,\nNama: ${name}\nEmail: ${email}\nWhatsApp: ${phone}\nLayanan: ${svc}\nKebutuhan: ${msg}`
      : `Hello Orienta Works,\nName: ${name}\nEmail: ${email}\nWhatsApp: ${phone}\nService: ${svc}\nBrief: ${msg}`;
    document.getElementById('wa-preview').textContent = text;
    document.getElementById('wa-launch').setAttribute('href', `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`);
    document.getElementById('wa-result').classList.add('show');
  });

  // Back to top + Scroll reveal
  const topBtn = document.getElementById('back-top');
  window.addEventListener('scroll', () => { topBtn?.classList.toggle('show', window.scrollY > 600); }, { passive: true });
  topBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.getElementById('footer-top')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));

  applyLang(lang);
})();
