/* ==========================================================================
   ALIF MAHENDRA — Complete Bilingual Dictionary (ID default / EN)
   Portfolio projects, case studies, skills, services, metadata & UI copy.
   ========================================================================== */

window.ALIF_CONFIG = {
  brand: 'Alif Mahendra',
  whatsappNumber: '6281234567890',
  phoneDisplay: '+62 812-3456-7890',
  email: 'halo@alifmahendra.id',
  linkedinUrl: 'https://linkedin.com/in/alifmahendra-demo',
  instagramUrl: 'https://instagram.com/alifmahendra.demo',
  dribbbleUrl: 'https://dribbble.com/alifmahendra-demo',
  mapsUrl: 'https://maps.google.com/?q=Kemang+Jakarta+Selatan',
  storageKey: 'alif_mahendra_lang'
};

window.ALIF_PROJECTS = [
  {
    id: 'nara-treasury',
    code: 'PRJ—01',
    category: 'product',
    year: '2026',
    image: '03-proyek-sistem-digital.jpg',
    detailImage: '02-meja-blueprint-kerja.jpg',
    tools: ['Figma', 'Design Tokens', 'HTML/CSS'],
    title: { id: 'Nara Treasury Dashboard', en: 'Nara Treasury Dashboard' },
    client: { id: 'Perusahaan Fintech (Demo)', en: 'Fintech Company (Demo)' },
    role: { id: 'Product Designer Utama', en: 'Lead Product Designer' },
    catLabel: { id: 'Produk Digital', en: 'Digital Product' },
    summary: {
      id: 'Merancang ulang arsitektur informasi dan sistem komponen untuk dashboard pengelolaan arus kas lintas divisi.',
      en: 'Redesigned information architecture and component tokens for a multi-team cashflow management dashboard.'
    },
    outcome: { id: 'Struktur tabel & navigasi lebih ringkas (studi demo)', en: 'Streamlined tables & navigation (demo study)' },
    bg: {
      id: 'Pengguna tim keuangan membutuhkan pandangan cepat atas posisi likuiditas tanpa membuka tujuh laporan terpisah setiap pagi.',
      en: 'Finance operators needed rapid visibility into daily liquidity without opening seven separate spreadsheets every morning.'
    },
    challenge: {
      id: 'Tampilan lama memiliki kepadatan tabel tinggi, hierarki angka yang datar, dan pola interaksi yang berbeda antar modul.',
      en: 'The legacy interface suffered from dense ungrouped tables, flat typographic hierarchy, and inconsistent module controls.'
    },
    approach: {
      id: 'Membangun grid modular berbasis token, menyederhanakan menu menjadi enam ruang kerja inti, serta menstandarkan label monospasi untuk data numerik.',
      en: 'Established a token-driven modular grid, consolidated menus into six core workspaces, and standardized monospace tabular numerals.'
    },
    process: {
      id: ['Audit antarmuka & alur tugas', 'Sketsa blueprint & arsitektur grid', 'Sistem komponen Figma & prototipe', 'Serah terima spesifikasi ke developer'],
      en: ['Interface & task-flow audit', 'Blueprint wireframes & grid system', 'Figma component kit & prototype', 'Developer specification handoff']
    },
    result: {
      id: 'Menghasilkan sistem desain 48 komponen siap pakai, dokumentasi status interaksi lengkap, dan purwarupa responsif desktop hingga tablet.',
      en: 'Delivered a 48-component design system, complete interaction state docs, and responsive desktop-to-tablet prototypes.'
    }
  },
  {
    id: 'atelier-surya',
    code: 'PRJ—02',
    category: 'identity',
    year: '2025',
    image: '04-proyek-identitas-cetak.jpg',
    detailImage: '08-detail-kartu-emboss-emas.jpg',
    tools: ['Illustrator', 'InDesign', 'Art Direction'],
    title: { id: 'Atelier Surya Identity', en: 'Atelier Surya Identity' },
    client: { id: 'Studio Kerajinan & Kertas (Demo)', en: 'Craft & Paper Atelier (Demo)' },
    role: { id: 'Brand & Editorial Designer', en: 'Brand & Editorial Designer' },
    catLabel: { id: 'Identitas Brand', en: 'Brand Identity' },
    summary: {
      id: 'Identitas visual, folder presentasi emboss, dan sistem kartu cetak untuk studio kerajinan kertas berbahan katun.',
      en: 'Visual identity, embossed presentation folder, and cotton-paper stationery suite for a bespoke craft studio.'
    },
    outcome: { id: 'Panduan cetak 32 halaman & seri stationery (demo)', en: '32-page print guideline & stationery suite (demo)' },
    bg: {
      id: 'Atelier Surya ingin tampil sejajar dengan galeri arsitektur internasional melalui materi cetak yang jujur dan taktil.',
      en: 'Atelier Surya sought a quiet visual presence aligned with architectural galleries through tactile, honest print artifacts.'
    },
    challenge: {
      id: 'Menjaga karakter organik kertas buatan tangan agar tetap terlihat presisi dan terstruktur pada katalog maupun media digital.',
      en: 'Balancing the organic deckle edge of handmade cotton paper with crisp, repeatable editorial layout rules.'
    },
    approach: {
      id: 'Memadukan kertas parchment tebal dengan map oxblood blind-deboss, sentuhan foil emas redup, dan grid tipografi lebar.',
      en: 'Paired textured parchment stock with blind-debossed oxblood folders, restrained muted gold foil, and a wide grotesk grid.'
    },
    process: {
      id: ['Kurasi kertas, warna & referensi botani', 'Eksplorasi monogram & grid editorial', 'Uji cetak dummy & foil emboss', 'Penyusunan panduan identitas brand'],
      en: ['Paper, palette & botanical curation', 'Monogram & editorial grid exploration', 'Print proofing & foil embossing tests', 'Final brand guideline book']
    },
    result: {
      id: 'Menghasilkan sistem visual konsisten lintas kemasan, kartu nama, katalog pameran, serta aset fotografi portofolio.',
      en: 'Shipped a cohesive visual identity across folders, cards, exhibition catalogs, and art-directed still-life photography.'
    }
  },
  {
    id: 'ruang-karsa-web',
    code: 'PRJ—03',
    category: 'web',
    year: '2026',
    image: '05-ruang-studio-jakarta.jpg',
    detailImage: '06-kolaborasi-kurasi-material.jpg',
    tools: ['HTML5', 'CSS3', 'Vanilla JS'],
    title: { id: 'Ruang Karsa Architecture Web', en: 'Ruang Karsa Architecture Web' },
    client: { id: 'Biro Arsitektur Independen (Demo)', en: 'Independent Architecture Studio (Demo)' },
    role: { id: 'UI Designer & Frontend Dev', en: 'UI Designer & Frontend Dev' },
    catLabel: { id: 'Website Statis', en: 'Static Website' },
    summary: {
      id: 'Website portofolio statis cepat dengan indeks proyek modular, tata letak responsif, dan mode dwibahasa ID/EN.',
      en: 'Fast static portfolio website featuring modular project indices, responsive layouts, and ID/EN language switching.'
    },
    outcome: { id: '6 halaman statis ringan tanpa bundler (demo)', en: '6 lightweight static pages, zero bundler (demo)' },
    bg: {
      id: 'Biro arsitektur membutuhkan situs web ringkas yang mudah dirawat sendiri tanpa CMS berat serta nyaman diakses melalui ponsel.',
      en: 'The practice needed an editorial web presence easy to maintain without a heavy CMS and effortless to browse on mobile.'
    },
    challenge: {
      id: 'Menampilkan fotografi ruang beresolusi tinggi dan uraian teknis proyek tanpa membuat halaman terasa padat atau lambat.',
      en: 'Presenting high-resolution interior plates alongside technical notes without crowding the page or slowing load times.'
    },
    approach: {
      id: 'Menerapkan tata letak bento berbingkai garis halus, kompresi gambar terukur, dan navigasi indeks yang ringkas.',
      en: 'Applied a hairline-framed bento grid, disciplined image compression, and a compact coordinate-indexed navigation bar.'
    },
    process: {
      id: ['Pemetaan struktur halaman & konten ID/EN', 'Desain tata letak responsif desktop–HP', 'Pengkodean HTML/CSS/JS statis bersih', 'Uji tautan, SEO dasar & serah terima'],
      en: ['Page architecture & ID/EN copywriting', 'Responsive layout design across breakpoints', 'Clean static HTML/CSS/JS build', 'Link audit, basic SEO & handover']
    },
    result: {
      id: 'Tersedia sebagai paket file statis siap unggah dengan metadata SEO dasar, aksesibilitas fokus, dan dokumentasi penggantian.',
      en: 'Delivered as a deploy-ready static archive complete with baseline SEO metadata, keyboard focus states, and handover docs.'
    }
  },
  {
    id: 'botanika-draft-system',
    code: 'PRJ—04',
    category: 'product',
    year: '2025',
    image: '07-detail-sketsa-eucalyptus.jpg',
    detailImage: '02-meja-blueprint-kerja.jpg',
    tools: ['Figma', 'Storybook Notes', 'Prototyping'],
    title: { id: 'Kala Craft Design Notes', en: 'Kala Craft Design Notes' },
    client: { id: 'Merek Jam & Kulit Lokal (Demo)', en: 'Local Watch & Leather Brand (Demo)' },
    role: { id: 'Design Systems Specialist', en: 'Design Systems Specialist' },
    catLabel: { id: 'Produk Digital', en: 'Digital Product' },
    summary: {
      id: 'Standarisasi dokumentasi spesifikasi produk, lembar ukuran, dan antarmuka katalog untuk peluncuran koleksi terbatas.',
      en: 'Standardized product spec sheets, sizing blueprints, and catalog interface patterns for a limited-edition release.'
    },
    outcome: { id: 'Pustaka pola katalog & panduan QC (demo)', en: 'Catalog pattern library & QA guide (demo)' },
    bg: {
      id: 'Koleksi terbatas membutuhkan cara penyajian detail dimensi material yang jernih dan meyakinkan bagi kolektor.',
      en: 'The limited collection demanded clear, credible dimensional specifications tailored to discerning collectors.'
    },
    challenge: {
      id: 'Data ukuran dan foto proses sebelumnya tersebar dalam berkas PDF terpisah yang sulit dibaca di layar ponsel.',
      en: 'Measurements and studio sketches were previously trapped inside separate PDFs that read poorly on small mobile screens.'
    },
    approach: {
      id: 'Merancang blok informasi modular berlabel monospasi yang berubah mulus dari dua kolom desktop menjadi satu kolom vertikal.',
      en: 'Crafted monospace-labeled specification modules that reflow gracefully from a desktop grid to a readable mobile stack.'
    },
    process: {
      id: ['Inventarisasi spesifikasi & foto produk', 'Perancangan pola kartu spesifikasi', 'Uji keterbacaan di layar 390px–1440px', 'Dokumentasi handoff tim konten'],
      en: ['Spec & photo asset inventory', 'Modular specification card design', 'Readability review at 390px–1440px', 'Content team handoff documentation']
    },
    result: {
      id: 'Tim produk kini memiliki format standar yang seragam untuk setiap rilisan baru tanpa memulai desain dari nol.',
      en: 'Equipped the brand team with a repeatable blueprint format for every future seasonal launch.'
    }
  }
];

window.ALIF_I18N = {
  id: {
    meta: {
      home: {
        title: 'Alif Mahendra — Product Designer & Creative Technologist',
        desc: 'Portofolio pribadi Alif Mahendra (demo D046): desain produk digital, identitas visual, dan website statis berpresisi tinggi di Jakarta.'
      },
      about: {
        title: 'Tentang Saya — Alif Mahendra',
        desc: 'Biografi profesional, perjalanan kerja, nilai desain, dan fokus keahlian Alif Mahendra dalam membangun antarmuka dan identitas brand.'
      },
      skills: {
        title: 'Keahlian & Kompetensi — Alif Mahendra',
        desc: 'Daftar keterampilan utama, perangkat kerja, spesialisasi desain produk, pengembangan frontend statis, serta alur kerja Alif Mahendra.'
      },
      services: {
        title: 'Layanan Profesional — Alif Mahendra',
        desc: 'Layanan desain UI/UX, sistem identitas visual, dan pembuatan website statis rapi untuk bisnis, studio kreatif, dan profesional independen.'
      },
      portfolio: {
        title: 'Portofolio Proyek — Alif Mahendra',
        desc: 'Kurasi proyek pilihan lintas produk digital, identitas cetak, dan website statis lengkap dengan filter kategori, peran, dan ringkasan hasil.'
      },
      caseStudy: {
        title: 'Detail Studi Kasus — Alif Mahendra',
        desc: 'Uraian mendalam latar belakang, tantangan, pendekatan blueprint, proses pengerjaan, dan hasil proyek pilihan Alif Mahendra.'
      }
    },
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      skills: 'Keahlian',
      services: 'Layanan',
      portfolio: 'Portofolio',
      caseStudy: 'Studi Kasus',
      cta: 'Diskusi Proyek',
      openMenu: 'Buka navigasi',
      closeMenu: 'Tutup navigasi',
      skipToMain: 'Langsung ke konten utama',
      waFloat: 'WhatsApp',
      backToTop: 'Kembali ke atas'
    },
    common: {
      breadHome: 'Beranda',
      viewPortfolio: 'Lihat Portofolio',
      viewCase: 'Buka Studi Kasus',
      viewServices: 'Lihat Layanan',
      viewSkills: 'Lihat Keahlian',
      startCollab: 'Ajak Kolaborasi',
      whatsappCta: 'Kirim WhatsApp',
      addressValue: 'Jl. Kemang Selatan VIII No. 14, Jakarta Selatan 12730',
      addressDemoTag: '(Alamat contoh demo)',
      hoursValue: 'Senin–Jumat · 09.30–17.30 WIB',
      mapOpenLink: 'Buka di Google Maps',
      mapCaption: 'Lokasi studio contoh untuk keperluan demonstrasi.',
      allFilter: 'Semua',
      catProduct: 'Produk Digital',
      catIdentity: 'Identitas Brand',
      catWeb: 'Website Statis',
      roleLbl: 'Peran',
      clientLbl: 'Klien',
      yearLbl: 'Tahun',
      toolsLbl: 'Perangkat',
      outcomeLbl: 'Ringkasan Hasil'
    },
    footer: {
      tagline: 'Perancang produk digital dan praktisi frontend independen yang memadukan presisi teknis dengan kepekaan editorial.',
      colNav: 'Indeks Halaman',
      colContact: 'Kontak Langsung',
      colSocial: 'Tautan Eksternal',
      lblAddress: 'Studio',
      lblHours: 'Jadwal',
      copyright: '© 2026 Alif Mahendra.',
      noteDemo: 'Demo portofolio VEBBEWEB D046 — seluruh data proyek, kontak, dan alamat adalah contoh.'
    },
    home: {
      kicker: 'Desainer Produk & Creative Technologist',
      title: 'Presisi Teknis. Rasa Editorial.',
      lead: 'Alif Mahendra membantu pendiri bisnis, studio arsitektur, dan merek independen merancang sistem digital, identitas visual, serta website statis yang jernih dan berumur panjang.',
      stat1Val: '7+ Thn',
      stat1Lbl: 'Pengalaman praktik (demo)',
      stat2Val: '32+',
      stat2Lbl: 'Proyek kurasi selesai (demo)',
      stat3Val: 'ID / EN',
      stat3Lbl: 'Dokumentasi dwibahasa',
      portraitCap: 'Potret Studio — Kemang, Jakarta',
      specTitle: 'Fokus Praktik Utama',
      specItems: [
        { code: 'SP—01', title: 'Desain Produk & UI/UX', desc: 'Arsitektur informasi, wireframe terukur, serta sistem komponen siap implementasi.' },
        { code: 'SP—02', title: 'Identitas & Arah Visual', desc: 'Monogram, sistem tipografi, palet warna, hingga panduan materi cetak dan digital.' },
        { code: 'SP—03', title: 'Website Statis Cepat', desc: 'Pengembangan HTML, CSS, dan JavaScript bersih yang responsif serta ramah SEO dasar.' }
      ],
      featuredKicker: 'Proyek Pilihan',
      featuredTitle: 'Indeks Karya Terkini',
      ctaKicker: 'Status Kolaborasi',
      ctaTitle: 'Terbuka untuk Proyek Kuartal Mendatang',
      ctaDesc: 'Ceritakan tujuan bisnis, rentang waktu, dan cakupan halaman atau identitas yang sedang Anda siapkan.'
    },
    about: {
      kicker: 'Profil Profesional',
      title: 'Tentang Alif Mahendra',
      lead: 'Bekerja di persimpangan antara logika struktur grid dan kehangatan material editorial.',
      bioTitle: 'Latar Belakang Singkat',
      bioP1: 'Berbasis di Jakarta Selatan, saya memulai karier dari tata letak editorial dan desain grafis cetak sebelum mendalami perancangan produk digital serta pengembangan antarmuka web modern.',
      bioP2: 'Pendekatan kerja saya selalu berangkat dari struktur: memetakan masalah pengguna layaknya gambar kerja arsitektur, baru kemudian memoles proporsi tipografi, warna, dan detail interaksi.',
      timelineTitle: 'Jejak Perjalanan (Demo)',
      timeline: [
        { year: '2023–2026', role: 'Desainer Independen — Studio Alif Mahendra', desc: 'Mendampingi proyek website statis, identitas visual, dan sistem desain untuk merek pilihan.' },
        { year: '2020–2023', role: 'Senior Product Designer — Perusahaan Digital (Demo)', desc: 'Memimpin perancangan ulang dashboard operasional dan pustaka komponen lintas tim.' },
        { year: '2018–2020', role: 'Brand & Editorial Designer — Agensi Kreatif (Demo)', desc: 'Menangani katalog cetak, identitas merek lokal, dan arahan fotografi studio.' }
      ],
      valuesTitle: 'Nilai & Prinsip Kerja',
      values: [
        { code: 'V—01', title: 'Struktur Sebelum Dekorasi', desc: 'Setiap elemen visual wajib melayani kejelasan informasi dan kemudahan navigasi.' },
        { code: 'V—02', title: 'Dokumentasi Terukur', desc: 'Klien menerima berkas rapi dan panduan penggantian agar mudah dirawat sendiri.' },
        { code: 'V—03', title: 'Komunikasi Jujur & Ringkas', desc: 'Menyampaikan batasan teknis, jadwal realistis, serta rekomendasi tanpa jargon berlebihan.' }
      ],
      studioCap: 'Ruang Kerja Studio — Jakarta Selatan (Contoh)'
    },
    skills: {
      kicker: 'Matriks Kompetensi',
      title: 'Keahlian, Alat & Spesialisasi',
      lead: 'Kombinasi keterampilan strategis, produksi visual, dan implementasi kode frontend yang relevan untuk proyek digital.',
      coreTitle: 'Tingkat Penguasaan Utama (Simulasi)',
      coreList: [
        { name: 'Desain Antarmuka & UI System', lvl: 94 },
        { name: 'Arsitektur Informasi & Wireframing', lvl: 90 },
        { name: 'HTML5, CSS3 & Responsive Layout', lvl: 88 },
        { name: 'Tipografi & Arah Visual Editorial', lvl: 92 },
        { name: 'Vanilla JavaScript Interaktif', lvl: 78 },
        { name: 'SEO On-Page Dasar & Aksesibilitas', lvl: 84 }
      ],
      groupsTitle: 'Perangkat & Ekosistem Kerja',
      groups: [
        { code: 'T—01', title: 'Desain & Prototipe', items: ['Figma', 'Illustrator', 'InDesign', 'Auto Layout', 'Design Tokens'] },
        { code: 'T—02', title: 'Frontend & Web Statis', items: ['HTML5 Semantik', 'CSS Grid / Flex', 'Vanilla JS', 'Optimasi Gambar', 'Sitemap XML'] },
        { code: 'T—03', title: 'Dokumentasi & Riset', items: ['User Flow', 'Blueprint Spec', 'QA Responsif', 'Copywriting ID/EN', 'Handoff Guide'] }
      ],
      processTitle: 'Ritme Eksekusi Proyek',
      steps: [
        { num: '01', title: 'Pemetaan Brief', desc: 'Menyelaraskan tujuan bisnis, audiens utama, batas konten, dan struktur halaman.' },
        { num: '02', title: 'Blueprint & Arah Visual', desc: 'Menyusun skema warna, tipografi, grid modular, serta hierarki pesan.' },
        { num: '03', title: 'Produksi & Perakitan', desc: 'Mengodekan halaman responsif, interaksi dasar, serta dukungan dwibahasa.' },
        { num: '04', title: 'Audit & Serah Terima', desc: 'Memeriksa tautan, keterbacaan HP/desktop, SEO dasar, dan panduan penggantian.' }
      ]
    },
    services: {
      kicker: 'Cakupan Jasa',
      title: 'Layanan Profesional',
      lead: 'Tiga paket layanan utama yang dirancang ringkas, transparan, dan sesuai kebutuhan bisnis bertumbuh.',
      items: [
        {
          code: 'SRV—01',
          title: 'Website Portofolio & Profil Statis',
          scope: 'Hingga 6 halaman HTML terpisah, responsif desktop–HP, SEO on-page dasar, integrasi WhatsApp, dan dokumentasi panduan.',
          fit: 'Profesional independen, arsitek, studio kecil, dan UMKM kurasi.',
          est: 'Estimasi demo: 7–14 hari kerja'
        },
        {
          code: 'SRV—02',
          title: 'Desain Produk & Sistem Komponen',
          scope: 'Audit antarmuka, arsitektur informasi, tata letak layar utama, token warna/tipografi, dan spesifikasi handoff tim pengembang.',
          fit: 'Startup tahap awal, tim produk internal, dan aplikasi web B2B.',
          est: 'Estimasi demo: 2–4 minggu'
        },
        {
          code: 'SRV—03',
          title: 'Identitas Visual & Arah Editorial',
          scope: 'Monogram/wordmark, palet warna, pasangan tipografi, template materi cetak dasar, serta panduan penggunaan merek.',
          fit: 'Merek artisan, perhotelan butik, dan peluncuran produk baru.',
          est: 'Estimasi demo: 2–3 minggu'
        }
      ],
      clientTitle: 'Jenis Klien yang Dilayani',
      clients: ['Konsultan & Profesional Independen', 'Biro Arsitektur & Desain Interior', 'Merek Kerajinan & Gaya Hidup', 'Tim Produk & Startup Digital'],
      faqTitle: 'Pertanyaan Umum Kolaborasi',
      faqs: [
        { q: 'Apakah website sudah termasuk backend atau CMS?', a: 'Pada ruang lingkup dasar ini, situs dibangun sebagai HTML/CSS/JS statis murni tanpa CMS, login, atau database agar ringan dan aman.' },
        { q: 'Bagaimana cara memulai diskusi proyek?', a: 'Kirim ringkasan singkat melalui formulir demo di halaman ini atau langsung menekan tombol WhatsApp yang tersedia.' },
        { q: 'Apakah tersedia revisi desain?', a: 'Setiap pekerjaan mencakup maksimal dua kali revisi minor untuk penyesuaian teks, foto, atau tata letak kecil sesuai kesepakatan awal.' },
        { q: 'Apakah domain dan hosting sudah termasuk?', a: 'Untuk layanan paket dasar, domain .com belum termasuk dan dijelaskan terpisah pada tahap kesepakatan publikasi.' }
      ]
    },
    portfolio: {
      kicker: 'Arsip Karya',
      title: 'Portofolio Proyek Pilihan',
      lead: 'Saring daftar proyek berdasarkan disiplin kerja. Klik kartu mana pun untuk membuka detail studi kasus lengkap.',
      note: 'Seluruh proyek di bawah merupakan studi kasus demonstrasi untuk portofolio VEBBEWEB D046.'
    },
    caseStudy: {
      kicker: 'Lembar Studi Kasus',
      title: 'Detail Proyek & Proses Kerja',
      lead: 'Pilih salah satu proyek untuk meninjau latar belakang, tantangan utama, pendekatan visual, tahapan pengerjaan, dan hasil akhir.',
      selectLbl: 'Pilih Studi Kasus',
      lblBg: 'Latar Belakang',
      lblChallenge: 'Tantangan Utama',
      lblApproach: 'Pendekatan & Solusi',
      lblProcess: 'Tahapan Proses',
      lblResult: 'Hasil & Serah Terima',
      backAll: '← Kembali ke Semua Proyek',
      nextBtn: 'Diskusikan Proyek Serupa'
    },
    form: {
      modalTitle: 'Mulai Diskusi Proyek (Demo)',
      modalSub: 'Validasi sisi klien tanpa database. Ringkasan diteruskan ke tautan WhatsApp contoh.',
      name: 'Nama Lengkap',
      namePh: 'Contoh: Raka Pratama',
      email: 'Surel atau WhatsApp',
      emailPh: 'Contoh: 081234567890',
      service: 'Bidang Layanan',
      serviceOpts: ['Website Portofolio / Profil', 'Desain Produk & UI/UX', 'Identitas Visual & Editorial'],
      message: 'Ringkasan Kebutuhan',
      messagePh: 'Ceritakan tujuan proyek dan perkiraan waktu mulai...',
      submit: 'Siapkan Ringkasan Demo',
      sendWa: 'Kirim via WhatsApp',
      errReq: 'Mohon lengkapi Nama, Kontak, dan Ringkasan Kebutuhan.',
      okPrefix: 'Ringkasan demo siap (tidak disimpan ke server).'
    }
  },

  en: {
    meta: {
      home: {
        title: 'Alif Mahendra — Product Designer & Creative Technologist',
        desc: 'Personal portfolio of Alif Mahendra (D046 demo): digital product design, visual identity, and precision static websites in Jakarta.'
      },
      about: {
        title: 'About Me — Alif Mahendra',
        desc: 'Professional biography, career timeline, working principles, and core focus of Alif Mahendra in digital products and brand systems.'
      },
      skills: {
        title: 'Skills & Competence — Alif Mahendra',
        desc: 'Core capabilities, tools, design systems expertise, static frontend engineering, and project workflow of Alif Mahendra.'
      },
      services: {
        title: 'Professional Services — Alif Mahendra',
        desc: 'UI/UX product design, visual identity systems, and clean static website development for studios, brands, and independent founders.'
      },
      portfolio: {
        title: 'Project Portfolio — Alif Mahendra',
        desc: 'Curated works across digital products, print identity, and static websites with category filters, roles, and outcome summaries.'
      },
      caseStudy: {
        title: 'Case Study Detail — Alif Mahendra',
        desc: 'In-depth look at project background, challenges, blueprint approach, execution process, and final deliverables by Alif Mahendra.'
      }
    },
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      services: 'Services',
      portfolio: 'Portfolio',
      caseStudy: 'Case Study',
      cta: 'Inquire',
      openMenu: 'Open navigation',
      closeMenu: 'Close navigation',
      skipToMain: 'Skip to main content',
      waFloat: 'WhatsApp',
      backToTop: 'Back to top'
    },
    common: {
      breadHome: 'Home',
      viewPortfolio: 'View Portfolio',
      viewCase: 'Open Case Study',
      viewServices: 'Explore Services',
      viewSkills: 'View Skills',
      startCollab: 'Start Collaboration',
      whatsappCta: 'Message WhatsApp',
      addressValue: 'Jl. Kemang Selatan VIII No. 14, South Jakarta 12730',
      addressDemoTag: '(Sample demo address)',
      hoursValue: 'Mon–Fri · 09:30–17:30 WIB',
      mapOpenLink: 'Open in Google Maps',
      mapCaption: 'Sample studio pin for demonstration purposes.',
      allFilter: 'All',
      catProduct: 'Digital Product',
      catIdentity: 'Brand Identity',
      catWeb: 'Static Website',
      roleLbl: 'Role',
      clientLbl: 'Client',
      yearLbl: 'Year',
      toolsLbl: 'Tools',
      outcomeLbl: 'Outcome Summary'
    },
    footer: {
      tagline: 'Independent product designer and frontend practitioner pairing technical precision with quiet editorial sensitivity.',
      colNav: 'Page Index',
      colContact: 'Direct Contact',
      colSocial: 'External Links',
      lblAddress: 'Studio',
      lblHours: 'Hours',
      copyright: '© 2026 Alif Mahendra.',
      noteDemo: 'VEBBEWEB D046 portfolio demo — all projects, contacts, and addresses are sample data.'
    },
    home: {
      kicker: 'Product Designer & Creative Technologist',
      title: 'Technical Precision. Editorial Warmth.',
      lead: 'Alif Mahendra partners with founders, architecture studios, and independent brands to shape durable digital systems, visual identities, and fast static websites.',
      stat1Val: '7+ Yrs',
      stat1Lbl: 'Practice experience (demo)',
      stat2Val: '32+',
      stat2Lbl: 'Curated projects (demo)',
      stat3Val: 'ID / EN',
      stat3Lbl: 'Bilingual documentation',
      portraitCap: 'Studio Portrait — Kemang, Jakarta',
      specTitle: 'Core Practice Disciplines',
      specItems: [
        { code: 'SP—01', title: 'Product & UI/UX Design', desc: 'Information architecture, measured wireframes, and developer-ready component systems.' },
        { code: 'SP—02', title: 'Brand & Visual Direction', desc: 'Monograms, typographic systems, color palettes, and print-to-digital brand guidelines.' },
        { code: 'SP—03', title: 'Fast Static Websites', desc: 'Clean HTML, CSS, and JavaScript builds engineered for responsiveness and baseline SEO.' }
      ],
      featuredKicker: 'Selected Work',
      featuredTitle: 'Recent Project Index',
      ctaKicker: 'Availability Status',
      ctaTitle: 'Open for Next Quarter Commissions',
      ctaDesc: 'Share your goals, timeline, and the pages or visual identity scope you are preparing.'
    },
    about: {
      kicker: 'Professional Profile',
      title: 'About Alif Mahendra',
      lead: 'Working at the intersection of blueprint grid logic and tactile editorial warmth.',
      bioTitle: 'Background Summary',
      bioP1: 'Based in South Jakarta, I began in editorial layouts and print typography before moving deeply into digital product design and modern static frontend engineering.',
      bioP2: 'Every project starts with structure: mapping user flows like architectural drawings before refining typographic rhythm, palette balance, and subtle interaction detail.',
      timelineTitle: 'Career Timeline (Demo)',
      timeline: [
        { year: '2023–2026', role: 'Independent Designer — Alif Mahendra Studio', desc: 'Leading static website builds, visual identities, and design systems for select clients.' },
        { year: '2020–2023', role: 'Senior Product Designer — Digital Company (Demo)', desc: 'Directed operational dashboard redesigns and cross-team component libraries.' },
        { year: '2018–2020', role: 'Brand & Editorial Designer — Creative Agency (Demo)', desc: 'Crafted print catalogs, local brand systems, and still-life studio art direction.' }
      ],
      valuesTitle: 'Working Principles',
      values: [
        { code: 'V—01', title: 'Structure Before Ornament', desc: 'Every visual detail must serve clarity of information and effortless navigation.' },
        { code: 'V—02', title: 'Measured Documentation', desc: 'Clients receive organized files and replacement guides built for smooth long-term upkeep.' },
        { code: 'V—03', title: 'Direct, Honest Process', desc: 'Clear technical boundaries, realistic schedules, and plain-language guidance.' }
      ],
      studioCap: 'Studio Interior — South Jakarta (Sample)'
    },
    skills: {
      kicker: 'Competence Matrix',
      title: 'Skills, Tools & Specialties',
      lead: 'Combining strategic UX structure, visual craft, and clean frontend implementation suited for modern web projects.',
      coreTitle: 'Core Proficiency Levels (Sample)',
      coreList: [
        { name: 'Interface Design & UI Systems', lvl: 94 },
        { name: 'Information Architecture & Wireframing', lvl: 90 },
        { name: 'HTML5, CSS3 & Responsive Layout', lvl: 88 },
        { name: 'Typography & Editorial Direction', lvl: 92 },
        { name: 'Interactive Vanilla JavaScript', lvl: 78 },
        { name: 'Baseline On-Page SEO & Accessibility', lvl: 84 }
      ],
      groupsTitle: 'Tools & Working Stack',
      groups: [
        { code: 'T—01', title: 'Design & Prototyping', items: ['Figma', 'Illustrator', 'InDesign', 'Auto Layout', 'Design Tokens'] },
        { code: 'T—02', title: 'Frontend & Static Web', items: ['Semantic HTML5', 'CSS Grid / Flex', 'Vanilla JS', 'Image Optimization', 'XML Sitemap'] },
        { code: 'T—03', title: 'Documentation & Research', items: ['User Flows', 'Blueprint Specs', 'Responsive QA', 'ID/EN Copywriting', 'Handoff Guides'] }
      ],
      processTitle: 'Execution Cadence',
      steps: [
        { num: '01', title: 'Brief Mapping', desc: 'Align business goals, primary audience, content limits, and page structure.' },
        { num: '02', title: 'Blueprint & Visual Direction', desc: 'Define palette, typography pairing, modular grid, and message hierarchy.' },
        { num: '03', title: 'Build & Assembly', desc: 'Code responsive pages, crisp interactions, and bilingual switching.' },
        { num: '04', title: 'Audit & Handover', desc: 'Verify links, mobile/desktop legibility, baseline SEO, and replacement guides.' }
      ]
    },
    services: {
      kicker: 'Engagement Scope',
      title: 'Professional Services',
      lead: 'Three focused service tracks structured transparently for growing independent businesses.',
      items: [
        {
          code: 'SRV—01',
          title: 'Static Portfolio & Profile Website',
          scope: 'Up to 6 separate HTML pages, desktop-to-mobile responsiveness, baseline on-page SEO, WhatsApp CTA, and handover docs.',
          fit: 'Independent professionals, architects, boutique studios, and SMEs.',
          est: 'Demo estimate: 7–14 working days'
        },
        {
          code: 'SRV—02',
          title: 'Product Design & Component System',
          scope: 'Interface audit, information architecture, key screen layouts, color/type tokens, and developer handoff specs.',
          fit: 'Early-stage startups, internal product teams, and B2B web apps.',
          est: 'Demo estimate: 2–4 weeks'
        },
        {
          code: 'SRV—03',
          title: 'Visual Identity & Editorial Direction',
          scope: 'Monogram/wordmark, palette system, typographic pairing, core print collateral templates, and brand usage book.',
          fit: 'Artisan labels, boutique hospitality, and seasonal product launches.',
          est: 'Demo estimate: 2–3 weeks'
        }
      ],
      clientTitle: 'Who I Partner With',
      clients: ['Independent Consultants & Founders', 'Architecture & Interior Practices', 'Craft & Lifestyle Brands', 'Product & Digital Startup Teams'],
      faqTitle: 'Collaboration FAQ',
      faqs: [
        { q: 'Does this website include a backend or CMS?', a: 'Under this basic static scope, the site runs on pure HTML/CSS/JS with no CMS, login, or database for speed and reliability.' },
        { q: 'How do we start a project inquiry?', a: 'Send a brief through the demo inquiry form on this site or tap the WhatsApp shortcut button.' },
        { q: 'Are design revisions included?', a: 'Each engagement includes up to two minor revision rounds for copy, imagery, or small layout adjustments.' },
        { q: 'Are domain and hosting included?', a: 'In the basic package scope, a custom .com domain is excluded and arranged separately prior to launch.' }
      ]
    },
    portfolio: {
      kicker: 'Project Archive',
      title: 'Selected Portfolio Works',
      lead: 'Filter commissions by discipline. Select any card to inspect its complete case study sheet.',
      note: 'All projects shown below are demonstration case studies created for the VEBBEWEB D046 portfolio.'
    },
    caseStudy: {
      kicker: 'Case Study Sheet',
      title: 'Project Details & Process',
      lead: 'Choose a project below to examine background context, core challenge, blueprint approach, process steps, and deliverables.',
      selectLbl: 'Select Case Study',
      lblBg: 'Background',
      lblChallenge: 'Core Challenge',
      lblApproach: 'Approach & Solution',
      lblProcess: 'Process Stages',
      lblResult: 'Outcome & Handoff',
      backAll: '← Back to All Projects',
      nextBtn: 'Discuss a Similar Project'
    },
    form: {
      modalTitle: 'Start a Project Inquiry (Demo)',
      modalSub: 'Client-side validation without a database. Your summary forwards to the sample WhatsApp link.',
      name: 'Full Name',
      namePh: 'Example: Raka Pratama',
      email: 'Email or WhatsApp',
      emailPh: 'Example: 081234567890',
      service: 'Service Track',
      serviceOpts: ['Portfolio / Profile Website', 'Product & UI/UX Design', 'Visual Identity & Editorial'],
      message: 'Project Summary',
      messagePh: 'Share your goals and target timeline...',
      submit: 'Build Demo Summary',
      sendWa: 'Send via WhatsApp',
      errReq: 'Please complete Name, Contact, and Project Summary.',
      okPrefix: 'Demo summary ready (not saved to a server).'
    }
  }
};
