/* ==========================================================================
   MIRA ANINDYA — STRUCTURED BILINGUAL DATA (D082)
   Exact 10 local photo files, 4 featured case studies, and pure helpers.
   ========================================================================== */
(function (root) {
  'use strict';

  const CONFIG = {
    brand: 'Mira Anindya',
    whatsappNumber: '6281200000820', // Demo placeholder
    whatsappDisplay: '+62 812-0000-0820',
    email: 'halo@miraanindya.demo',
    instagram: '@miraanindya.studio',
    linkedin: 'linkedin.com/in/mira-anindya-demo',
    cityId: 'Jakarta Selatan, Indonesia',
    cityEn: 'South Jakarta, Indonesia',
    addressDemoId: 'Jl. Kemang Timur No. 28, Studio Lt. 2, Jakarta Selatan (Data Demo)',
    addressDemoEn: '28 Kemang Timur St, 2nd Floor Studio, South Jakarta (Demo Data)',
    mapsUrl: 'https://maps.google.com/?q=Kemang+Timur+Jakarta+Selatan',
    storageLangKey: 'mira_anindya_lang',
  };

  // Exact 10 local photo assets in assets/images/
  const PHOTOS = [
    {
      id: 'hero-studio',
      file: 'assets/images/01-hero-studio.jpg',
      alt: {
        id: 'Mira Anindya bekerja di meja kayu walnut studio dengan cahaya alami dan dinding plester oat',
        en: 'Mira Anindya working at a walnut studio table beside natural daylight and warm oat plaster walls',
      },
      caption: {
        id: 'Studio Kerja Kemang — Ruang riset dan arahan kreatif',
        en: 'Kemang Working Studio — Research and creative direction space',
      },
    },
    {
      id: 'portrait',
      file: 'assets/images/02-potret-mira.jpg',
      alt: {
        id: 'Potret editorial Mira Anindya mengenakan blazer linen hijau lumut di depan dinding oat bertekstur',
        en: 'Editorial portrait of Mira Anindya in a moss-green linen blazer against a textured oat wall',
      },
      caption: {
        id: 'Potret Editorial — Mira Anindya, Desainer Brand & Produk',
        en: 'Editorial Portrait — Mira Anindya, Brand & Product Designer',
      },
    },
    {
      id: 'project-botanical',
      file: 'assets/images/03-proyek-identitas-botani.jpg',
      alt: {
        id: 'Tata letak identitas merek dan kemasan kertas katun oat, kotak linen hijau lumut, dan buku sampel espresso',
        en: 'Flatlay of tactile brand stationery featuring oat cotton cards, a moss-green cloth box, and an espresso linen sample book',
      },
      caption: {
        id: 'Rumah Tumbuhan — Sistem kemasan dan material kertas katun',
        en: 'Rumah Tumbuhan — Packaging system and cotton paper stock',
      },
    },
    {
      id: 'project-editorial',
      file: 'assets/images/04-proyek-monograf-editorial.jpg',
      alt: {
        id: 'Buku monograf arsitektur terbuka di atas meja travertine espresso bersama cangkir keramik hijau lumut',
        en: 'Open minimalist architecture monograph resting on a dark espresso travertine table beside a moss stoneware cup',
      },
      caption: {
        id: 'Monograf Svara — Tata letak buku arsitektur dan ritme margin',
        en: 'Monograf Svara — Architectural book layout and margin rhythm',
      },
    },
    {
      id: 'project-digital',
      file: 'assets/images/05-proyek-sistem-digital.jpg',
      alt: {
        id: 'Laptop tipis di meja batu oat menampilkan grid sistem desain abstrak bersama buku catatan linen hijau lumut',
        en: 'Slim laptop on an oat stone desk displaying an abstract minimalist grid alongside a moss-green linen notebook',
      },
      caption: {
        id: 'Arsip Ruang Digital — Sistem antarmuka dan grid katalog',
        en: 'Arsip Ruang Digital — Interface system and catalog grid',
      },
    },
    {
      id: 'workspace-detail',
      file: 'assets/images/06-ruang-studio.jpg',
      alt: {
        id: 'Sudut studio desain dengan rak walnut, papan moodboard material, dan kursi kayu espresso gelap',
        en: 'Studio corner featuring walnut shelving, tactile material moodboards, and a sculptural espresso timber chair',
      },
      caption: {
        id: 'Atelier Nawa — Rak arsip material dan palet tekstur',
        en: 'Atelier Nawa — Material archive shelf and texture palette',
      },
    },
    {
      id: 'detail-packaging',
      file: 'assets/images/07-detail-material-kemasan.jpg',
      alt: {
        id: 'Detail kotak kaku berlapis linen hijau lumut dan kartu deboss krem di atas batu kapur',
        en: 'Close-up detail of a moss-green linen rigid box and debossed cream cards on honed limestone',
      },
      caption: {
        id: 'Detail Tekstur — Linen hijau lumut & tepi deboss',
        en: 'Texture Detail — Moss linen weave & debossed edges',
      },
    },
    {
      id: 'detail-editorial',
      file: 'assets/images/08-detail-editorial-kertas.jpg',
      alt: {
        id: 'Detail halaman cetak editorial dengan kertas krem tebal, penggaris perunggu, dan cangkir keramik',
        en: 'Close-up detail of thick uncoated monograph paper, a bronze ruler, and a handmade ceramic cup',
      },
      caption: {
        id: 'Detail Cetak — Kertas uncoated dan proporsi penggaris',
        en: 'Print Detail — Uncoated stock and rule proportions',
      },
    },
    {
      id: 'detail-palette',
      file: 'assets/images/09-detail-palet-studio.jpg',
      alt: {
        id: 'Detail dua papan moodboard material, sampel travertine, kain linen, dan vas keramik zaitun',
        en: 'Close-up of two material moodboards, travertine tiles, linen swatches, and an olive ceramic vessel',
      },
      caption: {
        id: 'Kurasi Material — Papan referensi dan sampel warna',
        en: 'Material Curation — Reference boards and swatch studies',
      },
    },
    {
      id: 'detail-desk',
      file: 'assets/images/10-detail-meja-riset.jpg',
      alt: {
        id: 'Suasana meja riset kayu walnut dengan vas hijau lumut, buku referensi, dan cahaya pagi lembut',
        en: 'Calm walnut research desk with a moss ceramic vessel, reference books, and soft morning light',
      },
      caption: {
        id: 'Sesi Riset — Tahap awal pendalaman narasi merek',
        en: 'Research Session — Early brand narrative discovery',
      },
    },
  ];

  // 4 Featured Projects / Case Studies (category-filtered on portofolio.html, dynamic switcher on studi-kasus.html)
  const PROJECTS = [
    {
      slug: 'rumah-tumbuhan',
      category: 'identitas',
      year: '2025',
      client: { id: 'Rumah Tumbuhan (Proyek Demo)', en: 'Rumah Tumbuhan (Demo Project)' },
      title: { id: 'Rumah Tumbuhan', en: 'Rumah Tumbuhan' },
      categoryLabel: { id: 'Identitas Brand & Kemasan', en: 'Brand Identity & Packaging' },
      role: { id: 'Direktur Kreatif & Desainer Identitas', en: 'Creative Director & Identity Designer' },
      tools: 'Illustrator, InDesign, Photoshop, Figma',
      duration: { id: '10 Minggu', en: '10 Weeks' },
      cover: 'assets/images/03-proyek-identitas-botani.jpg',
      coverAlt: {
        id: 'Kemasan kotak linen hijau lumut dan kartu kertas katun Rumah Tumbuhan',
        en: 'Moss-green linen rigid box and cotton cards for Rumah Tumbuhan',
      },
      pairImages: [
        'assets/images/07-detail-material-kemasan.jpg',
        'assets/images/09-detail-palet-studio.jpg',
      ],
      pairCaptions: {
        id: ['Uji coba jalinan linen hijau lumut & tepi deboss', 'Kurasi sampel kertas katun dan batu alam'],
        en: ['Moss-green linen weave & deboss trial', 'Cotton paper stock and natural stone curation'],
      },
      summary: {
        id: 'Merancang ulang bahasa visual, material cetak, dan panduan kemasan untuk lini botani rumahan berkarakter tenang.',
        en: 'Reimagining the visual language, print materiality, and packaging system for a quiet home botanical line.',
      },
      resultShort: {
        id: 'Panduan merek 48 halaman & 6 SKU kemasan siap produksi',
        en: '48-page brand guide & 6 production-ready packaging SKUs',
      },
      background: {
        id: 'Rumah Tumbuhan membutuhkan identitas visual yang terasa hangat, dewasa, dan konsisten di seluruh lini kotak kado, kartu rawat tanaman, serta katalog cetak musiman. Identitas sebelumnya terasa terlalu ramai sehingga kualitas bahan lokal sulit terbaca.',
        en: 'Rumah Tumbuhan needed a calm, tactile visual identity unifying rigid gift boxes, botanical care cards, and seasonal print catalogs. Their earlier branding felt visually crowded, distracting from the quality of their local materials.',
      },
      challenge: {
        id: 'Menyatukan enam ukuran kemasan tanpa menambah biaya cetak berlebihan, sekaligus menjaga kesan tenang yang tetap menonjol di rak ritel kurasi.',
        en: 'Unifying six packaging formats without inflating print tooling costs, while maintaining an understated presence that still stood apart on curated retail shelves.',
      },
      approach: {
        id: 'Mengurangi palet menjadi tiga warna alami (oat hangat, hijau lumut, dan espresso), mengganti laminasi plastik dengan kertas katun bertekstur, serta menetapkan sistem grid tipografi modular untuk seluruh kartu.',
        en: 'Distilling the palette to three grounded tones (warm oat, moss green, and espresso), replacing plastic lamination with uncoated cotton stock, and introducing a modular typographic grid across every card.',
      },
      process: {
        id: 'Pekerjaan berlangsung dalam empat tahap: audit merek dan wawancara pendiri, eksplorasi material serta papan referensi, pengembangan sistem kemasan dan prototipe fisik, lalu penyusunan panduan produksi bagi percetakan lokal.',
        en: 'Work unfolded across four stages: brand audit and founder interviews, material exploration and moodboards, packaging system design with physical mockups, and final press-ready specifications for local printers.',
      },
      contribution: {
        id: 'Memimpin riset posisi merek, memilih sampel kertas dan kain linen bersama vendor percetakan, merancang arsitektur kemasan, serta menyusun dokumentasi panduan merek lengkap.',
        en: 'Led positioning research, sourced cotton paper and bookcloth samples alongside print vendors, designed the packaging architecture, and authored the complete brand guideline manual.',
      },
      outcome: {
        id: 'Menghasilkan sistem kemasan terpadu untuk enam varian produk (proyek demo ilustratif), memangkas variasi spesifikasi kertas yang sebelumnya terpecah, dan mempercepat proses desain katalog musiman berikutnya.',
        en: 'Delivered a cohesive six-SKU packaging system (illustrative demo project), consolidated fragmented paper specifications, and streamlined layout turnaround for upcoming seasonal editions.',
      },
    },
    {
      slug: 'monograf-svara',
      category: 'editorial',
      year: '2024',
      client: { id: 'Penerbit Svara (Proyek Demo)', en: 'Svara Press (Demo Project)' },
      title: { id: 'Monograf Svara', en: 'Monograf Svara' },
      categoryLabel: { id: 'Desain Editorial & Publikasi', en: 'Editorial & Print Design' },
      role: { id: 'Desainer Editorial Utama', en: 'Lead Editorial Designer' },
      tools: 'InDesign, Photoshop, Lightroom',
      duration: { id: '8 Minggu', en: '8 Weeks' },
      cover: 'assets/images/04-proyek-monograf-editorial.jpg',
      coverAlt: {
        id: 'Buku monograf arsitektur terbuka Monograf Svara di atas meja batu gelap',
        en: 'Open architecture monograph spread for Monograf Svara on dark stone',
      },
      pairImages: [
        'assets/images/08-detail-editorial-kertas.jpg',
        'assets/images/10-detail-meja-riset.jpg',
      ],
      pairCaptions: {
        id: ['Proporsi margin dan pengujian tinta abu hangat', 'Sesi kurasi urutan foto di meja studio'],
        en: ['Margin ratio and warm gray ink proofs', 'Photo sequencing session at the studio desk'],
      },
      summary: {
        id: 'Pengarahan artistik dan tata letak buku arsitektur 160 halaman dengan ritme ruang putih lapang dan kurasi foto monokrom.',
        en: 'Art direction and layout for a 160-page architectural monograph built on generous margins and monochrome plate curation.',
      },
      resultShort: {
        id: '160 halaman cetak siap naik mesin & edisi pratinjau digital',
        en: '160 press-ready printed pages & digital reading edition',
      },
      background: {
        id: 'Penerbit Svara ingin mendokumentasikan karya tiga arsitek muda Indonesia dalam sebuah publikasi cetak yang tenang, nyaman dibaca perlahan, dan tidak terasa seperti brosur promosi proyek.',
        en: 'Svara Press set out to document the built works of three young Indonesian architects in a contemplative print volume that reads like an exhibition catalog rather than a commercial brochure.',
      },
      challenge: {
        id: 'Menyeimbangkan esai dwibahasa dengan arsip fotografi dari berbagai pencahayaan agar keseluruhan halaman terasa selaras sebagai satu kesatuan narasi.',
        en: 'Balancing bilingual essays alongside archival photographs captured in varying lighting conditions so the full sequence reads as one unified visual voice.',
      },
      approach: {
        id: 'Menerapkan struktur grid dua belas kolom dengan margin luar lebar, menyelaraskan seluruh foto pelat utama ke kurva monokrom hangat, dan memadukan teks serif tenang dengan penomoran halaman ringkas.',
        en: 'Establishing a twelve-column grid with wide outer margins, grading hero plates into a cohesive warm monochrome tone, and pairing calm serif headlines with restrained condensed folio markers.',
      },
      process: {
        id: 'Penyusunan dummy cetak skala kecil untuk menguji ketebalan punggung buku, penyelarasan ulang tata letak esai ID/EN, pengujian warna cetak duotone, hingga pemeriksaan akhir sebelum cetak massal.',
        en: 'Built physical mini-dummies to verify spine thickness, aligned ID/EN essay pacing across spreads, checked duotone proofs on uncoated paper, and completed pre-press sign-off.',
      },
      contribution: {
        id: 'Bertanggung jawab atas konsep editorial, urutan foto, tata letak keseluruhan halaman, kurasi kertas sampul linen, serta pengawasan uji cetak pertama.',
        en: 'Owned editorial pacing, photo sequencing, full spread typography, linen cover selection, and first press-check supervision.',
      },
      outcome: {
        id: 'Buku demo berjumlah 160 halaman tersusun rapi dengan sistem template bab yang dapat dipakai kembali oleh tim penerbit untuk seri edisi berikutnya.',
        en: 'Delivered a structured 160-page volume (demo case) accompanied by reusable chapter master templates for the publisher’s ongoing series.',
      },
    },
    {
      slug: 'arsip-ruang',
      category: 'digital',
      year: '2024',
      client: { id: 'Arsip Ruang (Proyek Demo)', en: 'Arsip Ruang (Demo Project)' },
      title: { id: 'Arsip Ruang Digital', en: 'Arsip Ruang Digital' },
      categoryLabel: { id: 'Sistem Digital & Web Editorial', en: 'Digital System & Web Design' },
      role: { id: 'Desainer Produk & Sistem Desain', en: 'Product & Design Systems Designer' },
      tools: 'Figma, HTML/CSS, Tokens Studio',
      duration: { id: '9 Minggu', en: '9 Weeks' },
      cover: 'assets/images/05-proyek-sistem-digital.jpg',
      coverAlt: {
        id: 'Tampilan konsep sistem desain digital Arsip Ruang pada layar laptop di meja batu',
        en: 'Digital design system layout concept for Arsip Ruang displayed on a studio laptop',
      },
      pairImages: [
        'assets/images/01-hero-studio.jpg',
        'assets/images/09-detail-palet-studio.jpg',
      ],
      pairCaptions: {
        id: ['Pengujian keterbacaan grid pada layar desktop lebar', 'Penyelarasan palet digital dengan sampel material ruang'],
        en: ['Desktop grid legibility review in studio daylight', 'Aligning digital color tokens with physical materials'],
      },
      summary: {
        id: 'Perancangan situs arsip katalog dan sistem komponen desain yang tenang untuk studio furnitur dan interior independen.',
        en: 'Designing an editorial archive site and reusable component library for an independent furniture and interior studio.',
      },
      resultShort: {
        id: '32 komponen UI terdokumentasi & prototipe responsif',
        en: '32 documented UI components & responsive prototype',
      },
      background: {
        id: 'Arsip Ruang memerlukan katalog web yang dapat menampilkan detail kayu, kain, dan batu secara lapang tanpa elemen toko daring yang terlalu agresif.',
        en: 'Arsip Ruang sought a digital catalog capable of showcasing timber, linen, and stone finishes calmly, free of aggressive e-commerce clutter.',
      },
      challenge: {
        id: 'Menjaga kecepatan navigasi katalog bagi arsitek interior yang mencari dimensi teknis sambil tetap mempertahankan pengalaman visual editorial.',
        en: 'Maintaining fast technical specification lookup for interior architects while preserving the poise of an editorial lookbook.',
      },
      approach: {
        id: 'Memisahkan lapisan cerita visual dan tabel spesifikasi teknis melalui sistem tab ringkas, menerapkan skala tipografi terukur, serta menetapkan token warna semantik.',
        en: 'Separating visual storytelling from technical dimension tables through restrained tabs, applying a clear typographic scale, and codifying semantic color tokens.',
      },
      process: {
        id: 'Pemetaan alur pencarian pengguna, wireframe struktur halaman, eksplorasi visual beresolusi tinggi, penyusunan dokumentasi komponen responsif, hingga serah terima ke tim pengembang.',
        en: 'Mapped visitor lookup flows, wireframed core templates, crafted high-fidelity editorial layouts, documented responsive breakpoints, and handed off clean tokens to engineering.',
      },
      contribution: {
        id: 'Merancang arsitektur informasi, antarmuka desktop dan mobile, panduan interaksi mikro, serta pustaka komponen utama di Figma.',
        en: 'Designed information architecture, desktop and mobile interfaces, subtle interaction notes, and the master Figma component library.',
      },
      outcome: {
        id: 'Tersusunnya 32 komponen antarmuka responsif dan prototipe interaktif (data demo) yang mempercepat pengembangan halaman katalog produk baru.',
        en: 'Shipped 32 responsive UI components and an interactive prototype (demo scope) ready to accelerate future collection launches.',
      },
    },
    {
      slug: 'atelier-nawa',
      category: 'identitas',
      year: '2023',
      client: { id: 'Atelier Nawa (Proyek Demo)', en: 'Atelier Nawa (Demo Project)' },
      title: { id: 'Atelier Nawa', en: 'Atelier Nawa' },
      categoryLabel: { id: 'Arahan Seni & Panduan Merek', en: 'Art Direction & Brand Guidelines' },
      role: { id: 'Penasihat Brand & Pengarah Seni', en: 'Brand Advisor & Art Director' },
      tools: 'Figma, InDesign, Miro, Capture One',
      duration: { id: '6 Minggu', en: '6 Weeks' },
      cover: 'assets/images/06-ruang-studio.jpg',
      coverAlt: {
        id: 'Sudut studio material Atelier Nawa dengan moodboard kayu walnut dan batu kapur',
        en: 'Material corner at Atelier Nawa with walnut shelving and moodboards',
      },
      pairImages: [
        'assets/images/02-potret-mira.jpg',
        'assets/images/03-proyek-identitas-botani.jpg',
      ],
      pairCaptions: {
        id: ['Sesi pengarahan visual dan karakter pencahayaan', 'Adaptasi identitas ke kebutuhan presentasi klien'],
        en: ['Visual tone and natural light direction session', 'Adapting the identity to client presentation materials'],
      },
      summary: {
        id: 'Menetapkan arah fotografi, palet tekstur ruang, dan tata bahasa presentasi bagi firma arsitektur interior butik.',
        en: 'Defining photographic direction, tactile surface palettes, and presentation templates for a boutique interior practice.',
      },
      resultShort: {
        id: 'Panduan fotografi, palet warna & deck presentasi klien',
        en: 'Photography handbook, color palette & client pitch deck',
      },
      background: {
        id: 'Atelier Nawa sudah memiliki banyak proyek interior yang baik, tetapi presentasi ke calon klien masih terasa tidak seragam antara proposal cetak, media sosial, dan sesi foto lapangan.',
        en: 'Atelier Nawa had strong completed interiors, yet their client touchpoints felt disconnected across printed proposals, social feeds, and on-site photography.',
      },
      challenge: {
        id: 'Merumuskan panduan visual yang mudah dipakai tim arsitek internal tanpa mengharuskan mereka menjadi desainer grafis penuh waktu.',
        en: 'Crafting a practical visual handbook that internal architects could follow effortlessly without needing dedicated graphic design support.',
      },
      approach: {
        id: 'Menciptakan papan referensi pencahayaan alami, aturan komposisi foto interior, serta templat deck presentasi sederhana berbasis grid arsitektural.',
        en: 'Building natural-light reference boards, architectural framing rules, and calm presentation slide masters grounded in crisp grids.',
      },
      process: {
        id: 'Lokakarya karakter merek, kurasi arsip foto lama, penyusunan buku panduan singkat 32 halaman, dan sesi pelatihan internal bersama tim studio.',
        en: 'Facilitated a brand voice workshop, audited archived photography, assembled a concise 32-page handbook, and led an internal adoption session.',
      },
      contribution: {
        id: 'Menyusun strategi arahan seni, mendampingi pemotretan sampel ruang, dan membangun pustaka templat presentasi siap pakai.',
        en: 'Authored the art direction framework, guided sample room photography, and delivered ready-to-use client presentation decks.',
      },
      outcome: {
        id: 'Memberikan satu acuan visual yang konsisten bagi seluruh presentasi studio (proyek demo ilustratif) dan menghemat waktu tim dalam menyiapkan proposal baru.',
        en: 'Established a cohesive visual benchmark across studio pitches (illustrative demo project) while reducing deck preparation effort.',
      },
    },
  ];

  // Pure helper functions (tested via node:test)
  function filterProjects(list, category) {
    if (!Array.isArray(list)) return [];
    if (!category || category === 'all') return list.slice();
    return list.filter(function (p) {
      return p.category === category;
    });
  }

  function findProjectBySlug(list, slug) {
    if (!Array.isArray(list) || !list.length) return null;
    if (!slug) return list[0];
    return list.find(function (p) { return p.slug === slug; }) || list[0];
  }

  function buildWhatsAppUrl(message) {
    var cleanNum = CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
    return 'https://wa.me/' + cleanNum + '?text=' + encodeURIComponent(message || '');
  }

  function normalizeLang(lang) {
    return lang === 'en' ? 'en' : 'id';
  }

  var api = {
    CONFIG: CONFIG,
    PHOTOS: PHOTOS,
    PROJECTS: PROJECTS,
    filterProjects: filterProjects,
    findProjectBySlug: findProjectBySlug,
    buildWhatsAppUrl: buildWhatsAppUrl,
    normalizeLang: normalizeLang,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.MIRA_DATA = api;
})(typeof window !== 'undefined' ? window : globalThis);
