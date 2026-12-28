/* ==========================================================================
   TARA MAHESWARI — KAMUS BILINGUAL (ID / EN) & DATA STUDI KASUS
   Bahasa default: Bahasa Indonesia (id)
   Seluruh teks UI, metadata halaman, caption galeri, 6 proyek portofolio,
   studi kasus, keahlian, layanan, pengalaman, pendidikan, FAQ, testimoni,
   form, dan pesan WhatsApp terhubung ke objek ini.
   ========================================================================== */

window.TARA_CONFIG = {
  brandName: "Tara Maheswari",
  whatsappNumber: "6281394005812", // GANTI dengan nomor WA internasional tanpa + / spasi
  emailDemo: "halo@taramaheswari-demo.id",
  phoneDisplay: "+62 813-9400-5812",
  defaultLang: "id",
  storageKey: "tara_lang"
};

window.TARA_PROJECTS = {
  aeterna: {
    key: "aeterna",
    category: "identity",
    year: "2025",
    image: "02-proyek-identitas-kriya.webp",
    gallery: ["02-proyek-identitas-kriya.webp", "07-detail-tipografi-kertas.webp", "06-proses-kurasi-desain.webp"],
    catLabel: { id: "Identitas Brand", en: "Brand Identity" },
    title: { id: "Aeterna & Co. Stationery", en: "Aeterna & Co. Stationery" },
    client: { id: "Aeterna & Co. (Proyek Demo)", en: "Aeterna & Co. (Demo Project)" },
    role: { id: "Lead Brand Designer & Art Director", en: "Lead Brand Designer & Art Director" },
    tools: "Adobe Illustrator · InDesign · Spec Foil & Deboss",
    summary: {
      id: "Sistem identitas visual taktil untuk studio undangan dan alat tulis butik berbasis kertas katun dan segel kuningan.",
      en: "Tactile visual identity system for a bespoke stationery house built around cotton stock, blind deboss, and brass seals."
    },
    bg: {
      id: "Aeterna & Co. membutuhkan wajah visual baru yang menonjolkan ketenangan kriya kertas tanpa terasa kaku atau berlebihan. Fokus utamanya adalah memperjelas hirarki tipografi di permukaan kertas bertekstur.",
      en: "Aeterna & Co. sought a renewed visual identity highlighting paper craft restraint without excess ornament. The core task was refining typographic hierarchy across uncoated textured stock."
    },
    challenge: {
      id: "Menggabungkan elemen klasik (segel lilin dan huruf serif) agar tetap terbaca rapi baik pada kartu berukuran kecil maupun media digital modern.",
      en: "Balancing classical cues such as wax seals and serif type so they remained sharp across both petite cards and digital screens."
    },
    approach: {
      id: "Menyusun sistem grid modular, palet tiga warna (hitam tinta, gading hangat, dan aksen kuningan tua), serta panduan produksi foil dan blind deboss untuk mitra percetakan.",
      en: "Built a modular typographic grid, a disciplined three-tone palette (ink black, warm ivory, aged brass), and print specifications for foil and blind deboss vendors."
    },
    process: {
      id: [
        "Audit materi cetak lama dan wawancara singkat arah merek",
        "Eksplorasi pasangan font serif-sans dan uji kontras kertas",
        "Pembuatan purwarupa amplop, kartu nama, jurnal, serta kotak kemasan",
        "Penyusunan buku panduan merek dan supervisi uji cetak"
      ],
      en: [
        "Audit of legacy print collateral and brand direction interview",
        "Serif-sans typography pairing tests and cotton paper contrast proofs",
        "Prototyping envelopes, calling cards, pocket journals, and rigid boxes",
        "Brand guideline handoff and press-check supervision"
      ]
    },
    results: {
      id: [
        "Konsistensi visual penuh pada 14 jenis aplikasi cetak dan katalog digital",
        "Waktu persetujuan produksi cetak lebih singkat berkat spesifikasi teknis rapi",
        "Peningkatan pertanyaan proyek custom melalui portofolio digital (data demo)"
      ],
      en: [
        "Cohesive visual language spanning 14 print applications and digital catalogs",
        "Faster print vendor sign-off via documented foil and deboss specs",
        "Stronger inbound bespoke inquiries via the refreshed digital portfolio (demo)"
      ]
    }
  },
  monograf: {
    key: "monograf",
    category: "editorial",
    year: "2025",
    image: "03-proyek-buku-monograf.webp",
    gallery: ["03-proyek-buku-monograf.webp", "08-detail-jilid-editorial.webp", "06-proses-kurasi-desain.webp"],
    catLabel: { id: "Desain Editorial", en: "Editorial Design" },
    title: { id: "Monograf The Rhythm of Shadow", en: "The Rhythm of Shadow Monograph" },
    client: { id: "Penerbit Independen (Proyek Demo)", en: "Independent Press (Demo Project)" },
    role: { id: "Book Designer & Layout Editor", en: "Book Designer & Layout Editor" },
    tools: "InDesign · Photoshop · Archival Color Proofing",
    summary: {
      id: "Perancangan buku monograf fotografi arsitektur 160 halaman dengan jilid benang terbuka dan kertas bertekstur hangat.",
      en: "Art direction and editorial layout for a 160-page architectural photography monograph bound with exposed linen spine."
    },
    bg: {
      id: "Sebuah pameran fotografi ruang membutuhkan katalog permanen yang bisa dinikmati perlahan seperti mengunjungi galeri sunyi.",
      en: "An architectural photography exhibition commissioned a lasting monograph designed to feel like stepping through a quiet gallery."
    },
    challenge: {
      id: "Menjaga keseimbangan antara ruang kosong yang lega dan ritme penyajian foto hitam-putih serta esai kuratorial panjang.",
      en: "Preserving generous white space while pacing monochrome plates alongside longer curatorial essays."
    },
    approach: {
      id: "Menerapkan grid kolom asimetris, kertas ivory matte 120gsm, dan penanda buku kuningan tipis sebagai edisi pendamping.",
      en: "Applied an asymmetric baseline grid, 120gsm matte warm ivory paper, and an accompanying aged brass ruler bookmark."
    },
    process: {
      id: [
        "Kurasi urutan foto bersama fotografer dan penulis esai",
        "Penentuan ukuran buku, gramatur kertas, dan struktur tanda tangan jilid",
        "Tata letak 160 halaman beserta penyesuaian kontras duotone",
        "Pemeriksaan dummy cetak fisik sebelum naik cetak edisi terbatas"
      ],
      en: [
        "Sequencing plates alongside the photographer and essayist",
        "Selecting trim size, uncoated paper weight, and linen-bound signatures",
        "Typesetting 160 pages and balancing duotone plate contrast",
        "Reviewing physical sewn dummies ahead of the limited print run"
      ]
    },
    results: {
      id: [
        "Cetakan edisi perdana tersusun rapi dengan akurasi tonal sesuai bukti cetak",
        "Struktur navigasi bab memudahkan pembaca menelusuri seri karya",
        "Menjadi rujukan katalog resmi untuk rangkaian pameran berikutnya (demo)"
      ],
      en: [
        "First edition printed cleanly with faithful tonal matching against proofs",
        "Intuitive chapter rhythm guiding readers through each photographic series",
        "Adopted as the reference print system for subsequent exhibitions (demo)"
      ]
    }
  },
  kiln: {
    key: "kiln",
    category: "artdir",
    year: "2024",
    image: "05-proyek-ruang-galeri.webp",
    gallery: ["05-proyek-ruang-galeri.webp", "11-detail-material-ruang.webp", "01-hero-tara-studio.webp"],
    catLabel: { id: "Pengarahan Seni", en: "Art Direction" },
    title: { id: "The Kiln & Canvas Wayfinding", en: "The Kiln & Canvas Wayfinding" },
    client: { id: "Studio & Galeri Keramik (Demo)", en: "Ceramic Studio & Gallery (Demo)" },
    role: { id: "Art Director & Signage Designer", en: "Art Director & Signage Designer" },
    tools: "Illustrator · Rhino Preview · Material Board",
    summary: {
      id: "Sistem penunjuk arah ruang galeri berbahan kuningan sikat dan panduan kurasi foto interior untuk ruang pamer kontemporer.",
      en: "Brushed brass signage system and interior art direction crafted for a contemporary ceramic studio and gallery."
    },
    bg: {
      id: "Ruang pamer keramik ini ingin menyatukan pengalaman arsitektur dinding plester hangat dengan identitas visual yang tidak menyaingi karya seniman.",
      en: "The ceramic gallery wanted calm signage and photography direction that honored warm plaster interiors without competing with exhibited works."
    },
    challenge: {
      id: "Merancang papan nama dan penanda ruang yang cukup jelas terbaca dari jarak jauh namun tetap menyatu halus dengan kayu gelap dan beton ekspos.",
      en: "Designing wayfinding plaques readable from across the gallery while remaining harmonious with dark timber and limewash walls."
    },
    approach: {
      id: "Menggunakan pelat kuningan sikat dengan ukiran tipografi ringkas serta arahan pencahayaan alami untuk dokumentasi ruang.",
      en: "Specified brushed aged brass plaques with crisp engraved letterforms paired with natural daylight photography guidelines."
    },
    process: {
      id: [
        "Pemetaan alur gerak pengunjung dari pintu masuk ke area lokakarya",
        "Uji sampel material kuningan, kayu walnut, dan plester dinding",
        "Desain proporsi huruf, titik pasang, serta katalog ruang pamer",
        "Pengarahan sesi pemotretan arsitektur saat cahaya sore"
      ],
      en: [
        "Mapping visitor flow from entry plinth through gallery and studio wing",
        "Reviewing physical material pairings of brass, walnut, and limewash",
        "Drawing plaque proportions, mounting details, and exhibition guides",
        "Directing late-afternoon architectural photography"
      ]
    },
    results: {
      id: [
        "Alur orientasi pengunjung di dalam galeri menjadi lebih intuitif",
        "Dokumentasi interior konsisten untuk kebutuhan pers dan media sosial",
        "Standar material dapat diperluas ke ruang pamer musiman (demo)"
      ],
      en: [
        "Clearer visitor orientation across both exhibition and workshop zones",
        "Consistent architectural imagery ready for press kits and digital channels",
        "Modular plaque standard expandable for future seasonal shows (demo)"
      ]
    }
  },
  webstudio: {
    key: "webstudio",
    category: "web",
    year: "2024",
    image: "04-proyek-web-arsitektur.webp",
    gallery: ["04-proyek-web-arsitektur.webp", "10-detail-meja-studio.webp", "01-hero-tara-studio.webp"],
    catLabel: { id: "Web & UI", en: "Web & UI" },
    title: { id: "Arsip Digital Studio Arsitektur", en: "Architecture Practice Digital Archive" },
    client: { id: "Biro Arsitektur Lokal (Demo)", en: "Local Architecture Practice (Demo)" },
    role: { id: "UI Designer & Frontend Prototyper", en: "UI Designer & Frontend Prototyper" },
    tools: "Figma · HTML/CSS · Vanilla JavaScript",
    summary: {
      id: "Desain antarmuka situs portofolio bergaya editorial untuk biro arsitektur agar daftar karya mudah dipindai di desktop maupun HP.",
      en: "Editorial portfolio web interface designed for an architecture practice so project indexes read effortlessly on desktop and mobile."
    },
    bg: {
      id: "Situs lama klien terlalu penuh animasi berat sehingga foto proyek lambat dimuat dan teks sulit dibaca di layar ponsel.",
      en: "The practice's previous site leaned on heavy motion, slowing photography loads and making project descriptions hard to scan on phones."
    },
    challenge: {
      id: "Menghadirkan nuansa berwibawa khas studio arsitektur sambil menjaga struktur navigasi sederhana dan waktu muat cepat.",
      en: "Preserving an understated architectural tone while simplifying navigation and tightening page load clarity."
    },
    approach: {
      id: "Menata hierarki grid asimetris, pemisah garis tipis, indeks proyek terfilter, dan optimasi rasio gambar WebP.",
      en: "Structured asymmetric editorial grids, hairline dividers, filterable project indexes, and cleanly cropped WebP imagery."
    },
    process: {
      id: [
        "Penyusunan arsitektur informasi untuk 6 halaman utama",
        "Wireframe responsif mobile-first dan sistem komponen Figma",
        "Prototipe interaktif untuk pengujian alur baca calon klien",
        "Penyerahan aset siap implementasi kepada developer"
      ],
      en: [
        "Drafting information architecture across 6 core pages",
        "Mobile-first responsive wireframes and modular Figma components",
        "Interactive prototype review with prospective client journeys",
        "Documented handoff specifications for frontend build"
      ]
    },
    results: {
      id: [
        "Alur menuju detail proyek berkurang dari 4 klik menjadi 2 klik",
        "Tampilan portofolio konsisten pada layar ponsel maupun monitor lebar",
        "Memudahkan tim internal memperbarui daftar proyek baru (demo)"
      ],
      en: [
        "Path from homepage to project specs shortened from 4 clicks to 2",
        "Consistent readability across narrow phones and wide studio displays",
        "Clean documentation enabling straightforward future updates (demo)"
      ]
    }
  },
  atelier: {
    key: "atelier",
    category: "identity",
    year: "2023",
    image: "06-proses-kurasi-desain.webp",
    gallery: ["06-proses-kurasi-desain.webp", "09-detail-sketsa-konsep.webp", "02-proyek-identitas-kriya.webp"],
    catLabel: { id: "Identitas Brand", en: "Brand Identity" },
    title: { id: "Sora Atelier Color & Material System", en: "Sora Atelier Color & Material System" },
    client: { id: "Label Kriya Tekstil (Demo)", en: "Independent Textile Label (Demo)" },
    role: { id: "Creative Consultant & Designer", en: "Creative Consultant & Designer" },
    tools: "InDesign · Print Swatch Library · Illustrator",
    summary: {
      id: "Sistem palet warna alami, spesifikasi label kain, dan buku referensi tekstur untuk merek kriya tekstil rumahan.",
      en: "Natural color library, woven garment label specs, and tactile material guide for an independent textile label."
    },
    bg: {
      id: "Menjelang peluncuran koleksi tahunan, tim tekstil membutuhkan sistem penandaan warna dan label kemasan yang seragam antar-penjahit.",
      en: "Ahead of its annual collection, the label needed unified shade notation and packaging guidelines shared across craft workshops."
    },
    challenge: {
      id: "Mencocokkan warna tinta cetak di atas kertas daur ulang dengan karakter serat kain linen alami.",
      en: "Matching uncoated print inks harmoniously with raw natural linen dyes and woven threads."
    },
    approach: {
      id: "Membuat kartu contoh warna fisik (swatch card) berbasis hitam tinta, gading, dan kuningan hangat lengkap dengan kode produksi.",
      en: "Produced physical swatch cards pairing ink black, ivory, and aged brass alongside clear vendor codes."
    },
    process: {
      id: [
        "Observasi koleksi kain dan dokumentasi warna di cahaya siang",
        "Pemilihan kertas karton kapas dan teknik cetak huruf tekan",
        "Pembuatan sistem nomor seri pada label kain dan hangtag",
        "Pelatihan singkat penerapan panduan untuk tim internal"
      ],
      en: [
        "Inspecting fabric collections under calibrated daylight",
        "Selecting cotton board stock and letterpress label finishes",
        "Designing numbered tags and packaging sleeves",
        "Briefing the internal studio team on usage standards"
      ]
    },
    results: {
      id: [
        "Standarisasi label koleksi lebih rapi saat proses pengemasan",
        "Memperkuat identitas merek di pameran kriya tahunan (demo)",
        "Mengurangi salah cetak warna kemasan antar-batch produksi"
      ],
      en: [
        "Streamlined labeling workflow across small-batch production runs",
        "Cohesive booth presentation at annual craft markets (demo)",
        "Reduced packaging ink mismatches between vendor reprints"
      ]
    }
  },
  editorialweb: {
    key: "editorialweb",
    category: "web",
    year: "2023",
    image: "12-detail-ekspresi-kreatif.webp",
    gallery: ["12-detail-ekspresi-kreatif.webp", "01-hero-tara-studio.webp", "04-proyek-web-arsitektur.webp"],
    catLabel: { id: "Pengarahan Seni", en: "Art Direction" },
    title: { id: "Seri Potret & Profil Penulis", en: "Author Portrait & Profile System" },
    client: { id: "Kolektif Penulis Bandung (Demo)", en: "Bandung Writers Collective (Demo)" },
    role: { id: "Portrait Art Director & Web Editor", en: "Portrait Art Director & Web Editor" },
    tools: "Lighting Direction · Figma · Web Layout",
    summary: {
      id: "Arahan visual potret natural di ruang kerja dan halaman profil ringkas untuk direktori penulis independen.",
      en: "Natural-light studio portrait direction and calm editorial profile templates for an independent writers collective."
    },
    bg: {
      id: "Kolektif penulis membutuhkan tampilan profil yang terasa manusiawi, hangat, dan seragam untuk keperluan rilis media serta buku.",
      en: "The writers collective wanted cohesive, human-centered portraits and concise bio layouts for book jackets and press kits."
    },
    challenge: {
      id: "Menjaga keseragaman suasana cahaya dan palet pakaian meski sesi foto dilakukan di lokasi kerja yang berbeda.",
      en: "Maintaining uniform lighting mood and wardrobe balance across distinct home workspaces."
    },
    approach: {
      id: "Menetapkan arahan cahaya jendela samping, latar dinding hangat, dan rasio pemotongan gambar fleksibel.",
      en: "Set simple side-window lighting notes, neutral ivory backdrops, and flexible editorial crop guides."
    },
    process: {
      id: [
        "Penyusunan moodboard dan panduan busana ringkas bagi narasumber",
        "Sesi pemotretan editorial santai selama 3 hari",
        "Kurasi foto terbaik dan penyesuaian warna kulit natural",
        "Integrasi ke template profil website dan lembar pers"
      ],
      en: [
        "Sharing concise wardrobe and environment moodboards",
        "Three-day relaxed documentary portrait sessions",
        "Selecting natural frames with subtle film-inspired grading",
        "Applying assets to web profile pages and press kits"
      ]
    },
    results: {
      id: [
        "Tampilan direktori penulis jauh lebih seragam dan mudah diingat",
        "Aset foto siap pakai untuk poster diskusi maupun buku cetak",
        "Umpan balik positif dari penerbit mitra (data demo)"
      ],
      en: [
        "Cohesive author directory presentation across digital channels",
        "High-resolution portraits ready for talk posters and dust jackets",
        "Positive reception from partner publishing houses (demo)"
      ]
    }
  }
};

window.TARA_I18N = {
  id: {
    // Global & Nav
    "skip.main": "Loncat ke konten utama",
    "nav.home": "Beranda",
    "nav.about": "Tentang",
    "nav.skills": "Keahlian",
    "nav.services": "Layanan",
    "nav.portfolio": "Portofolio",
    "nav.caseStudy": "Studi Kasus",
    "nav.experience": "Pengalaman",
    "nav.education": "Pendidikan",
    "nav.cta": "Diskusi",
    "nav.menuOpen": "Buka menu navigasi",
    "nav.menuClose": "Tutup menu navigasi",
    "wa.float": "WhatsApp",
    "top.label": "Kembali ke atas",
    "wa.defaultMsg": "Halo Tara Maheswari, saya tertarik berdiskusi mengenai proyek desain dan kolaborasi.",

    // Common
    "common.viewCase": "Baca Studi Kasus",
    "common.prev": "Sebelumnya",
    "common.next": "Berikutnya",
    "common.close": "Tutup",
    "common.demoNote": "Catatan demo: seluruh nama klien, metrik indikatif, tarif contoh, testimoni, sertifikasi, dan kontak adalah data ilustrasi untuk diganti data resmi pemilik.",

    // Footer
    "footer.tagline": "Desainer identitas merek, pengarah seni editorial, dan perancang pengalaman digital independen berbasis di Bandung.",
    "footer.demoNote": "Website portofolio demo. Profil, proyek, testimoni, tarif, serta kontak adalah contoh ilustrasi.",
    "footer.colExplore": "Navigasi",
    "footer.colWork": "Karya & Karier",
    "footer.colContact": "Kontak Studio (Demo)",
    "footer.address": "Jl. Progo No. 22, Citarum, Bandung 40115",
    "footer.hours": "Senin – Jumat, 09.00 – 17.30 WIB",
    "footer.rights": "© 2026 Tara Maheswari. Hak cipta dilindungi.",

    // Meta SEO
    "meta.home.title": "Tara Maheswari — Desainer Identitas & Pengarah Seni Independen",
    "meta.home.desc": "Portofolio pribadi Tara Maheswari: perancangan identitas merek taktil, buku editorial, pengarahan seni, dan antarmuka web berbasis di Bandung.",
    "meta.about.title": "Tentang Saya — Tara Maheswari",
    "meta.about.desc": "Biografi profesional, perjalanan berkarya, nilai desain, dan fokus keahlian Tara Maheswari.",
    "meta.skills.title": "Keahlian & Kompetensi — Tara Maheswari",
    "meta.skills.desc": "Daftar keahlian utama, perangkat kerja, spesialisasi editorial, dan bidang layanan profesional Tara Maheswari.",
    "meta.services.title": "Layanan Profesional — Tara Maheswari",
    "meta.services.desc": "Layanan identitas brand, desain editorial, pengarahan seni, dan desain web lengkap dengan ruang lingkup dan estimasi demo.",
    "meta.portfolio.title": "Portofolio Proyek — Tara Maheswari",
    "meta.portfolio.desc": "Kumpulan proyek terpilih bidang identitas merek, editorial, pengarahan seni, serta desain antarmuka web.",
    "meta.case-study.title": "Detail Studi Kasus — Tara Maheswari",
    "meta.case-study.desc": "Latar belakang, tantangan, pendekatan, proses kerja, dan hasil proyek terpilih dari portofolio Tara Maheswari.",
    "meta.experience.title": "Pengalaman Kerja — Tara Maheswari",
    "meta.experience.desc": "Riwayat karier, peran kepemimpinan kreatif, tanggung jawab utama, dan periode kerja Tara Maheswari.",
    "meta.education.title": "Pendidikan, Sertifikasi & Kontak — Tara Maheswari",
    "meta.education.desc": "Latar belakang pendidikan, pelatihan, sertifikasi contoh, peta studio Bandung, dan informasi kontak kolaborasi.",

    // HOME
    "home.hero.kicker": "Portofolio Pribadi · Bandung, Indonesia",
    "home.hero.titlePrefix": "Merancang karya yang",
    "home.hero.titleEm": "tenang, taktil,",
    "home.hero.titleSuffix": "dan bertahan lama.",
    "home.hero.lead": "Saya Tara Maheswari — desainer identitas merek, pengarah seni editorial, dan perancang pengalaman web yang membantu bisnis budaya serta kriya tampil jelas dan berkarakter.",
    "home.hero.ctaPrimary": "Lihat Portofolio",
    "home.hero.ctaSecondary": "Diskusi Proyek",
    "home.chip1.lbl": "Fokus Utama",
    "home.chip1.val": "Brand & Editorial",
    "home.chip2.lbl": "Basis Studio (Demo)",
    "home.chip2.val": "Bandung, ID",
    "home.chip3.lbl": "Ketersediaan",
    "home.chip3.val": "Q1 / Q2 2026",

    "home.m1.val": "9+ Thn",
    "home.m1.lbl": "Pengalaman Kreatif (Demo)",
    "home.m2.val": "42+",
    "home.m2.lbl": "Proyek Selesai (Contoh)",
    "home.m3.val": "4 Bidang",
    "home.m3.lbl": "Identitas, Cetak, Seni & Web",
    "home.m4.val": "ID / EN",
    "home.m4.lbl": "Kolaborasi Lokal & Global",

    "home.skill.kicker": "Keahlian Utama",
    "home.skill.title": "Menjembatani kerajinan cetak dan kejernihan digital.",
    "home.skill.btn": "Rincian Kompetensi",
    "home.s1.t": "Identitas Merek Taktil",
    "home.s1.p": "Penyusunan monogram, sistem tipografi, palet warna, hingga panduan cetak foil dan kertas bertekstur.",
    "home.s2.t": "Editorial & Publikasi",
    "home.s2.p": "Tata letak buku monograf, katalog pameran, serta laporan tahunan dengan ritme baca yang manusiawi.",
    "home.s3.t": "Web & Pengalaman Digital",
    "home.s3.p": "Perancangan situs portofolio dan halaman profil bisnis yang rapi, responsif, dan cepat dipindai.",

    "home.feat.kicker": "Proyek Unggulan",
    "home.feat.title": "Karya pilihan lintas identitas, cetak, dan ruang.",
    "home.feat.allBtn": "Semua Proyek",

    "home.gal.kicker": "Arsip Visual (12 Foto)",
    "home.gal.title": "Potret studio, material kertas, dan detail karya.",
    "home.gal.hint": "Klik foto mana pun untuk memperbesar tampilan Lightbox.",

    "home.rev.kicker": "Catatan Klien (Contoh Demo)",
    "home.rev.title": "Kesan dari kolaborasi sebelumnya.",
    "rev1.q": "“Tara bekerja sangat teliti sejak riset awal hingga memeriksa bukti cetak di mesin. Hasil identitas kami terasa jauh lebih matang.”",
    "rev1.a": "Nadia Kusuma",
    "rev1.r": "Pendiri Aeterna & Co. (Contoh)",
    "rev2.q": "“Kelebihan utamanya adalah kesabaran menyusun hirarki informasi. Buku pameran kami nyaman dibaca tanpa terasa penuh.”",
    "rev2.a": "Raka Pratama",
    "rev2.r": "Kurator Independen · Bandung (Contoh)",
    "rev3.q": "“Komunikasi selalu tenang, tepat jadwal, dan panduan desain yang diberikan memudahkan tim developer kami bekerja.”",
    "rev3.a": "Sinta Wibowo",
    "rev3.r": "Manajer Studio Arsitektur (Contoh)",

    "home.faq.kicker": "Pertanyaan Umum",
    "home.faq.title": "Hal yang sering ditanyakan sebelum memulai kerja sama.",
    "faq1.q": "Jenis proyek apa saja yang bisa dikerjakan?",
    "faq1.a": "Fokus saya meliputi perancangan identitas merek, buku dan katalog editorial, pengarahan seni pemotretan, serta desain antarmuka situs profil atau portofolio.",
    "faq2.q": "Berapa lama estimasi pengerjaan satu proyek identitas?",
    "faq2.a": "Umumnya 4 hingga 8 minggu tergantung kedalaman riset, jumlah aplikasi cetak/digital, dan kecepatan umpan balik klien.",
    "faq3.q": "Apakah bisa berkolaborasi jarak jauh di luar Bandung?",
    "faq3.a": "Tentu. Diskusi dan presentasi dilakukan secara daring dengan pengiriman fisik sampel kertas atau dummy cetak bila diperlukan.",
    "faq4.q": "Apakah formulir di website ini langsung menyimpan pesan ke server?",
    "faq4.a": "Tidak. Ini adalah demo website statis frontend; formulir akan memvalidasi isian dan menyiapkan pesan siap kirim menuju WhatsApp.",

    "home.cta.kicker": "Kolaborasi Baru",
    "home.cta.title": "Mari bicarakan gagasan yang sedang Anda bangun.",
    "home.cta.lead": "Kirimkan ringkasan singkat kebutuhan, rentang waktu, atau tautan referensi melalui WhatsApp maupun formulir di halaman Kontak.",
    "home.cta.wa": "Chat via WhatsApp",
    "home.cta.contact": "Kontak & Lokasi",

    // Gallery captions (12 WebP)
    "gal.01": "Tara Maheswari di Studio Bandung",
    "gal.02": "Sistem Stationery & Kemasan Aeterna & Co.",
    "gal.03": "Buku Monograf The Rhythm of Shadow",
    "gal.04": "Antarmuka Arsip Digital Studio Arsitektur",
    "gal.05": "Penunjuk Arah Galeri The Kiln & Canvas",
    "gal.06": "Kurasi Sampel Kertas & Palet Warna",
    "gal.07": "Detail Segel Kuningan & Foil Kertas Katun",
    "gal.08": "Detail Jilid & Margin Kertas Monograf",
    "gal.09": "Sketsa Proporsi & Kertas Kalkir Grid",
    "gal.10": "Meja Kerja, Cangkir Keramik & Buku Sketsa",
    "gal.11": "Material Kuningan Sikat & Dinding Plester",
    "gal.12": "Potret Editorial Studio Cahaya Alami",

    // ABOUT
    "about.crumb": "Tentang Saya",
    "about.kicker": "Biografi & Pendekatan",
    "about.title": "Desain yang baik bekerja seperti percakapan tenang — jernih, jujur, dan berbekas.",
    "about.lead": "Berbekal latar belakang desain komunikasi visual dan sembilan tahun praktik lintas studio independen, saya mendampingi pemilik usaha, penerbit, dan ruang budaya membangun bahasa visual yang tahan tren.",
    "about.s1.kicker": "Perjalanan Singkat",
    "about.s1.title": "Tumbuh dari kecintaan pada kertas, huruf cetak, dan ritme ruang.",
    "about.s1.p1": "Sejak awal berkarier di Bandung, saya selalu percaya bahwa keputusan visual tidak berhenti di layar monitor. Tekstur kertas, berat sampul buku, hingga bagaimana cahaya jatuh di atas papan nama adalah bagian dari pengalaman merek.",
    "about.s1.p2": "Hari ini saya menjalankan praktik independen dalam skala kecil agar dapat terlibat langsung di setiap tahap — mulai dari wawancara awal, penulisan arah kreatif, hingga pemeriksaan kualitas akhir.",
    "about.v1.t": "Kejelasan di Atas Hiasan",
    "about.v1.p": "Setiap garis, pilihan huruf, dan ruang kosong harus memiliki fungsi komunikasi yang jelas bagi audiens.",
    "about.v2.t": "Menghormati Material",
    "about.v2.p": "Baik permukaan kertas cetak maupun piksel layar diolah secara proporsional tanpa memaksakan efek berlebihan.",
    "about.v3.t": "Kolaborasi Transparan",
    "about.v3.p": "Jadwal kerja, jumlah revisi, serta ruang lingkup disepakati secara tertulis sejak hari pertama.",
    "about.cta.title": "Ingin melihat perjalanan karier dan peran terdahulu?",
    "about.cta.btn": "Lihat Pengalaman Kerja",

    // SKILLS
    "skills.crumb": "Keahlian",
    "skills.kicker": "Kompetensi & Perangkat",
    "skills.title": "Kombinasi kepekaan cetak, tipografi, dan antarmuka digital.",
    "skills.lead": "Tingkat penguasaan di bawah merupakan representasi fokus layanan untuk membantu calon klien memahami area kekuatan utama.",
    "skills.col1.title": "Disiplin Inti",
    "skills.sk1": "Identitas Merek & Tipografi",
    "skills.sk2": "Desain Buku & Editorial",
    "skills.sk3": "Pengarahan Seni & Fotografi",
    "skills.sk4": "Desain Antarmuka Web (UI/UX)",
    "skills.sk5": "Spesifikasi Cetak & Material",
    "skills.col2.title": "Perangkat Kerja Sehari-hari",
    "skills.t1.t": "Adobe Creative Suite",
    "skills.t1.p": "InDesign, Illustrator, dan Photoshop untuk publikasi cetak, sistem logo, serta olah warna.",
    "skills.t2.t": "Figma & Prototyping",
    "skills.t2.p": "Penyusunan sistem desain web responsif, wireframe, dan kolaborasi bersama tim pengembang.",
    "skills.t3.t": "HTML5, CSS3 & Dasar JS",
    "skills.t3.p": "Memahami batasan kode frontend sehingga rancangan antarmuka realistis untuk dibangun.",
    "skills.t4.t": "Pra-Cetak & Kurasi Kertas",
    "skills.t4.p": "Uji dummy fisik, pemilihan gramatur kertas lokal/impor, foil stamping, dan jilid benang.",
    "skills.domain.title": "Bidang Klien yang Umum Dilayani",
    "skills.d1": "Rumah mode & kriya independen",
    "skills.d2": "Galeri seni & penerbit buku",
    "skills.d3": "Biro arsitektur & interior",
    "skills.d4": "Hospitality butik & kafe artisan",

    // SERVICES
    "svc.crumb": "Layanan",
    "svc.kicker": "Layanan Profesional & Estimasi Demo",
    "svc.title": "Pendampingan desain menyeluruh dari konsep hingga siap terbit.",
    "svc.lead": "Tarif dan durasi di bawah bersifat indikatif (contoh demo). Nilai akhir menyesuaikan ruang lingkup, jumlah deliverables, dan tenggat waktu.",
    "svc1.meta": "4–6 Minggu · Identitas",
    "svc1.t": "Brand Identity System",
    "svc1.price": "Mulai Rp 18.000.000",
    "svc1.i1": "Wawancara positioning & arah visual",
    "svc1.i2": "Logo utama, monogram & sistem tipografi",
    "svc1.i3": "Palet warna & 5 aplikasi desain inti",
    "svc1.i4": "Buku panduan merek (PDF siap pakai)",
    "svc2.meta": "5–8 Minggu · Publikasi",
    "svc2.t": "Editorial & Book Design",
    "svc2.price": "Mulai Rp 22.000.000",
    "svc2.i1": "Konsep grid & kurasi urutan halaman",
    "svc2.i2": "Tata letak katalog/monograf hingga 120 hlm",
    "svc2.i3": "Spesifikasi kertas & supervisi cetak",
    "svc2.i4": "File siap cetak (PDF/X) & pratinjau digital",
    "svc3.meta": "3–5 Minggu · Digital",
    "svc3.t": "Portfolio & Brand Website UI",
    "svc3.price": "Mulai Rp 14.000.000",
    "svc3.i1": "Arsitektur informasi & wireframe responsif",
    "svc3.i2": "Desain antarmuka Figma desktop & mobile",
    "svc3.i3": "Sistem komponen, tipografi & panduan interaksi",
    "svc3.i4": "Opsi penyerahan HTML/CSS statis sederhana",
    "svc.cta": "Tanya Ruang Lingkup",
    "svc.scope.title": "Tahapan Kerja Standar",
    "svc.st1.t": "01. Penyelarasan Brief",
    "svc.st1.p": "Diskusi tujuan proyek, audiens sasaran, referensi visual, serta jadwal pengiriman.",
    "svc.st2.t": "02. Arah Kreatif",
    "svc.st2.p": "Presentasi satu hingga dua pendekatan konsep terkurasi lengkap dengan contoh aplikasi nyata.",
    "svc.st3.t": "03. Pengembangan & Revisi",
    "svc.st3.p": "Penyempurnaan detail desain sesuai jumlah revisi yang disepakati bersama.",
    "svc.st4.t": "04. Serah Terima File",
    "svc.st4.p": "Pengiriman master file terstruktur, lisensi font yang dirujuk, dan panduan pemakaian.",

    // PORTFOLIO
    "port.crumb": "Portofolio",
    "port.kicker": "Daftar Proyek Terpilih (Demo)",
    "port.title": "Arsip karya lintas identitas merek, buku cetak, dan web.",
    "port.lead": "Saring berdasarkan disiplin kerja atau klik kartu untuk membaca proses serta hasil lengkap pada halaman Studi Kasus.",
    "port.f.all": "Semua",
    "port.f.identity": "Identitas Brand",
    "port.f.editorial": "Editorial",
    "port.f.artdir": "Pengarahan Seni",
    "port.f.web": "Web & UI",

    // CASE STUDY
    "cs.crumb": "Studi Kasus",
    "cs.kicker": "Bedah Proyek Mendalam",
    "cs.title": "Menelusuri latar belakang, proses, dan hasil tiap karya.",
    "cs.lbl.client": "Klien",
    "cs.lbl.year": "Tahun",
    "cs.lbl.cat": "Kategori",
    "cs.lbl.role": "Peran",
    "cs.lbl.tools": "Perangkat",
    "cs.sec.bg": "Latar Belakang",
    "cs.sec.challenge": "Tantangan Utama",
    "cs.sec.approach": "Pendekatan Desain",
    "cs.sec.process": "Proses Pengerjaan",
    "cs.sec.results": "Hasil & Dampak (Demo)",
    "cs.form.title": "Diskusikan Proyek Serupa",
    "cs.form.sub": "Formulir demo frontend — tidak menyimpan ke database. Ringkasan diteruskan ke WhatsApp.",
    "cs.form.name": "Nama Lengkap",
    "cs.form.namePh": "Contoh: Bagas Mahendra",
    "cs.form.phone": "Nomor WhatsApp",
    "cs.form.phonePh": "0813xxxxxxxx",
    "cs.form.service": "Jenis Kebutuhan",
    "cs.form.msg": "Ringkasan Proyek",
    "cs.form.msgPh": "Ceritakan singkat merek, kebutuhan, dan perkiraan jadwal...",
    "cs.form.btn": "Siapkan Pesan WhatsApp",
    "cs.form.errReq": "Mohon lengkapi nama, nomor WhatsApp, dan ringkasan proyek.",
    "cs.form.errPhone": "Nomor WhatsApp tidak valid (minimal 9 digit).",
    "cs.form.okTitle": "Ringkasan Pesan Siap (Demo)",
    "cs.form.okDesc": "Data tidak dikirim ke server otomatis. Klik tombol berikut untuk membuka WhatsApp.",
    "cs.form.okBtn": "Kirim ke WhatsApp",

    // EXPERIENCE
    "exp.crumb": "Pengalaman",
    "exp.kicker": "Riwayat Karier (Contoh Demo)",
    "exp.title": "Sembilan tahun merancang bagi studio, penerbit, dan ruang budaya.",
    "exp.lead": "Riwayat di bawah adalah data demonstrasi untuk menampilkan format pengalaman kerja yang rapi dan mudah dipindai perekrut maupun klien.",
    "exp1.yr": "2022 – Sekarang",
    "exp1.role": "Desainer Independen & Pengarah Seni",
    "exp1.org": "Praktik Pribadi Tara Maheswari · Bandung",
    "exp1.p": "Memimpin proyek identitas merek, tata letak monograf cetak, dan pengarahan seni bagi klien kriya, galeri independen, serta biro arsitektur.",
    "exp2.yr": "2019 – 2022",
    "exp2.role": "Senior Brand & Editorial Designer",
    "exp2.org": "Karya Aksara Studio · Jakarta (Contoh)",
    "exp2.p": "Mengelola tim desain kecil beranggotakan 3 orang, mengawasi uji cetak buku pameran, serta menyusun standar sistem desain klien hospitality.",
    "exp3.yr": "2017 – 2019",
    "exp3.role": "Graphic Designer",
    "exp3.org": "Ruang Cetak Nusantara · Bandung (Contoh)",
    "exp3.p": "Bertanggung jawab atas tata letak katalog produk, kemasan kertas daur ulang, dan dokumentasi visual kampanye musiman.",
    "exp4.yr": "2016 – 2017",
    "exp4.role": "Junior Designer (Magang & Kontrak)",
    "exp4.org": "Penerbit Loka · Yogyakarta (Contoh)",
    "exp4.p": "Membantu penataan sampul buku sastra, ilustrasi tipografi sederhana, serta persiapan file pra-cetak.",

    // EDUCATION & CONTACT
    "edu.crumb": "Pendidikan & Kontak",
    "edu.kicker": "Latar Belakang Akademik & Sertifikasi (Contoh)",
    "edu.title": "Fondasi keilmuan, pelatihan, serta kontak studio.",
    "edu.lead": "Seluruh entri pendidikan, sertifikasi, dan alamat studio di bawah adalah contoh demo untuk diganti dengan data terverifikasi pemilik.",
    "edu.sec1": "Pendidikan & Pelatihan",
    "edu1.yr": "2012 – 2016",
    "edu1.t": "S1 Desain Komunikasi Visual",
    "edu1.org": "Institut Teknologi & Seni · Bandung (Contoh)",
    "edu1.p": "Fokus studi pada desain grafis, tipografi cetak, dan metodologi perancangan buku.",
    "edu2.yr": "2021",
    "edu2.t": "Pelatihan Singkat Typeface & Grid Editorial",
    "edu2.org": "Lokakarya Independen Jakarta (Contoh)",
    "edu2.p": "Pendalaman proporsi halaman majalah, ritme kolom, dan hirarki publikasi panjang.",
    "edu3.yr": "2023",
    "edu3.t": "Sertifikasi Dasar UI & Aksesibilitas Web",
    "edu3.org": "Program Daring Desain Digital (Contoh)",
    "edu3.p": "Mencakup kontras warna WCAG, desain responsif mobile-first, dan struktur HTML semantik.",
    "edu.sec2": "Penghargaan & Pencapaian (Contoh)",
    "aw1.t": "Finalis Pameran Poster Budaya Nusantara (2020 — Contoh)",
    "aw2.t": "Kurasi Buku Pilihan Komunitas Cetak Independen (2023 — Contoh)",
    "aw3.t": "Pembicara Tamu Diskusi Tipografi & Kemasan Lokal (2024 — Contoh)",
    "con.kicker": "Kontak & Peta Studio (Demo)",
    "con.title": "Terhubung untuk diskusi proyek atau kolaborasi.",
    "con.addrLbl": "Alamat Studio",
    "con.hoursLbl": "Jam Kerja",
    "con.waLbl": "WhatsApp",
    "con.emailLbl": "Email",
    "con.mapBtn": "Buka Google Maps",
    "con.form.title": "Kirim Pesan Singkat",
    "con.form.sub": "Validasi frontend — diteruskan sebagai draf pesan WhatsApp.",
    "con.form.btn": "Validasi & Siapkan Pesan"
  },

  en: {
    // Global & Nav
    "skip.main": "Skip to main content",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.services": "Services",
    "nav.portfolio": "Portfolio",
    "nav.caseStudy": "Case Study",
    "nav.experience": "Experience",
    "nav.education": "Education",
    "nav.cta": "Inquire",
    "nav.menuOpen": "Open navigation menu",
    "nav.menuClose": "Close navigation menu",
    "wa.float": "WhatsApp",
    "top.label": "Back to top",
    "wa.defaultMsg": "Hello Tara Maheswari, I would like to discuss a design project or collaboration.",

    // Common
    "common.viewCase": "Read Case Study",
    "common.prev": "Previous",
    "common.next": "Next",
    "common.close": "Close",
    "common.demoNote": "Demo note: all client names, indicative metrics, sample rates, testimonials, certifications, and contacts are placeholder examples.",

    // Footer
    "footer.tagline": "Independent brand identity designer, editorial art director, and digital experience craftsperson based in Bandung.",
    "footer.demoNote": "Portfolio demo website. Profiles, projects, reviews, rates, and contact info are illustrative samples.",
    "footer.colExplore": "Navigation",
    "footer.colWork": "Work & Career",
    "footer.colContact": "Studio Contact (Demo)",
    "footer.address": "Jl. Progo No. 22, Citarum, Bandung 40115",
    "footer.hours": "Monday – Friday, 09:00 – 17:30 WIB",
    "footer.rights": "© 2026 Tara Maheswari. All rights reserved.",

    // Meta SEO
    "meta.home.title": "Tara Maheswari — Independent Brand Designer & Art Director",
    "meta.home.desc": "Personal portfolio of Tara Maheswari: tactile brand identity, print monographs, art direction, and calm editorial web interfaces from Bandung.",
    "meta.about.title": "About Me — Tara Maheswari",
    "meta.about.desc": "Professional biography, creative journey, craft values, and multidisciplinary focus of Tara Maheswari.",
    "meta.skills.title": "Skills & Competencies — Tara Maheswari",
    "meta.skills.desc": "Core creative capabilities, daily tools, print craft knowledge, and industries served by Tara Maheswari.",
    "meta.services.title": "Professional Services — Tara Maheswari",
    "meta.services.desc": "Brand identity, editorial book design, art direction, and portfolio web UI services with indicative demo scopes.",
    "meta.portfolio.title": "Selected Portfolio — Tara Maheswari",
    "meta.portfolio.desc": "Filterable archive of brand identity, editorial print, art direction, and digital interface projects.",
    "meta.case-study.title": "Case Study Detail — Tara Maheswari",
    "meta.case-study.desc": "Background, challenge, approach, workflow, and outcomes across Tara Maheswari's selected projects.",
    "meta.experience.title": "Work Experience — Tara Maheswari",
    "meta.experience.desc": "Career timeline, creative leadership roles, responsibilities, and studio tenures of Tara Maheswari.",
    "meta.education.title": "Education, Certifications & Contact — Tara Maheswari",
    "meta.education.desc": "Academic background, training, sample certifications, Bandung studio map, and collaboration contact info.",

    // HOME
    "home.hero.kicker": "Personal Portfolio · Bandung, Indonesia",
    "home.hero.titlePrefix": "Crafting design that feels",
    "home.hero.titleEm": "quiet, tactile,",
    "home.hero.titleSuffix": "and built to last.",
    "home.hero.lead": "I am Tara Maheswari — an independent brand identity designer, editorial art director, and web designer helping cultural and craft businesses speak with clarity.",
    "home.hero.ctaPrimary": "Explore Portfolio",
    "home.hero.ctaSecondary": "Discuss a Project",
    "home.chip1.lbl": "Primary Focus",
    "home.chip1.val": "Brand & Editorial",
    "home.chip2.lbl": "Studio Base (Demo)",
    "home.chip2.val": "Bandung, ID",
    "home.chip3.lbl": "Availability",
    "home.chip3.val": "Q1 / Q2 2026",

    "home.m1.val": "9+ Yrs",
    "home.m1.lbl": "Creative Practice (Demo)",
    "home.m2.val": "42+",
    "home.m2.lbl": "Completed Projects (Sample)",
    "home.m3.val": "4 Disciplines",
    "home.m3.lbl": "Identity, Print, Art & Web",
    "home.m4.val": "ID / EN",
    "home.m4.lbl": "Local & Global Collaboration",

    "home.skill.kicker": "Core Competencies",
    "home.skill.title": "Bridging tactile print craft and digital clarity.",
    "home.skill.btn": "Full Skillset",
    "home.s1.t": "Tactile Brand Identity",
    "home.s1.p": "Monograms, typographic systems, palettes, and practical foil or blind-deboss print specifications.",
    "home.s2.t": "Editorial & Publications",
    "home.s2.p": "Monographs, exhibition catalogs, and long-form reports paced for unhurried reading.",
    "home.s3.t": "Web & Digital Experience",
    "home.s3.p": "Structured portfolio and brand sites engineered to feel composed and legible on every screen.",

    "home.feat.kicker": "Selected Works",
    "home.feat.title": "Featured studies across identity, print, and space.",
    "home.feat.allBtn": "All Projects",

    "home.gal.kicker": "Visual Archive (12 Photos)",
    "home.gal.title": "Studio portraits, paper textures, and craft details.",
    "home.gal.hint": "Click any photograph to open the Lightbox viewer.",

    "home.rev.kicker": "Client Notes (Demo Samples)",
    "home.rev.title": "Reflections from past collaborations.",
    "rev1.q": "“Tara stayed thoughtful from early strategy all the way through press checks. Our brand stationery finally reflects our craft.”",
    "rev1.a": "Nadia Kusuma",
    "rev1.r": "Founder, Aeterna & Co. (Sample)",
    "rev2.q": "“Her calm command of typographic hierarchy made our exhibition book genuinely enjoyable to read from cover to cover.”",
    "rev2.a": "Raka Pratama",
    "rev2.r": "Independent Curator · Bandung (Sample)",
    "rev3.q": "“Clear timelines, grounded communication, and clean design handoff files that helped our engineers build effortlessly.”",
    "rev3.a": "Sinta Wibowo",
    "rev3.r": "Architecture Studio Manager (Sample)",

    "home.faq.kicker": "Frequently Asked Questions",
    "home.faq.title": "Practical notes before starting a project.",
    "faq1.q": "What types of projects do you typically take on?",
    "faq1.a": "I focus on brand identity systems, print monographs and catalogs, shoot art direction, and calm editorial website interfaces.",
    "faq2.q": "How long does a brand identity project usually take?",
    "faq2.a": "Most identity scopes run 4 to 8 weeks depending on research depth, collateral volume, and feedback turnaround.",
    "faq3.q": "Do you collaborate remotely outside Bandung?",
    "faq3.a": "Yes. Reviews take place online while physical paper swatches and print dummies can be shipped when needed.",
    "faq4.q": "Does the contact form store messages on a server?",
    "faq4.a": "No. This is a static frontend demo; forms validate your entries and prepare a ready-to-send WhatsApp draft.",

    "home.cta.kicker": "New Collaborations",
    "home.cta.title": "Let us shape the idea you are building next.",
    "home.cta.lead": "Share a brief outline, timeline, or reference link via WhatsApp or the studio contact section.",
    "home.cta.wa": "Chat on WhatsApp",
    "home.cta.contact": "Contact & Location",

    // Gallery captions
    "gal.01": "Tara Maheswari at the Bandung Studio",
    "gal.02": "Aeterna & Co. Stationery & Packaging",
    "gal.03": "The Rhythm of Shadow Print Monograph",
    "gal.04": "Architecture Practice Digital Archive UI",
    "gal.05": "The Kiln & Canvas Gallery Wayfinding",
    "gal.06": "Paper Swatches & Color Palette Curation",
    "gal.07": "Brass Seal & Cotton Paper Foil Detail",
    "gal.08": "Monograph Linen Spine & Margin Detail",
    "gal.09": "Grid Tracing Paper & Proportion Sketches",
    "gal.10": "Worktable, Stoneware Cup & Linen Sketchbook",
    "gal.11": "Brushed Brass Signage & Plaster Texture",
    "gal.12": "Natural Light Editorial Studio Portrait",

    // ABOUT
    "about.crumb": "About Me",
    "about.kicker": "Biography & Approach",
    "about.title": "Good design works like a calm conversation — clear, honest, and memorable.",
    "about.lead": "Trained in visual communication design with nine years across independent studios, I partner with craft founders, publishers, and cultural spaces to shape enduring visual language.",
    "about.s1.kicker": "Short Journey",
    "about.s1.title": "Shaped by paper texture, print letterforms, and spatial rhythm.",
    "about.s1.p1": "Since starting out in Bandung, I have believed design never ends at the edge of a monitor. Uncoated paper weight, sewn book spines, and how afternoon light hits a brass plaque all tell a story.",
    "about.s1.p2": "Today I keep my independent practice intentionally focused so I can remain hands-on from discovery interviews through press checks and digital handoff.",
    "about.v1.t": "Clarity Over Ornament",
    "about.v1.p": "Every line, typeface, and pause of white space serves a clear communicative purpose for the reader.",
    "about.v2.t": "Respect for Materials",
    "about.v2.p": "Both physical print surfaces and digital pixels are crafted with proportion and restraint.",
    "about.v3.t": "Transparent Collaboration",
    "about.v3.p": "Timelines, revision rounds, and deliverables are agreed clearly in writing from day one.",
    "about.cta.title": "Curious about past studio roles and leadership?",
    "about.cta.btn": "View Work Experience",

    // SKILLS
    "skills.crumb": "Skills",
    "skills.kicker": "Competencies & Tools",
    "skills.title": "Blending print sensibility, typography, and digital interfaces.",
    "skills.lead": "Proficiency indicators below reflect core practice focus so prospective clients can gauge strengths at a glance.",
    "skills.col1.title": "Core Disciplines",
    "skills.sk1": "Brand Identity & Typography",
    "skills.sk2": "Book & Editorial Design",
    "skills.sk3": "Art Direction & Styling",
    "skills.sk4": "Web Interface Design (UI/UX)",
    "skills.sk5": "Print Specs & Material Curation",
    "skills.col2.title": "Everyday Toolkit",
    "skills.t1.t": "Adobe Creative Suite",
    "skills.t1.p": "InDesign, Illustrator, and Photoshop for print monographs, logo systems, and color proofing.",
    "skills.t2.t": "Figma & Prototyping",
    "skills.t2.p": "Responsive web design systems, wireframes, and clean developer handoffs.",
    "skills.t3.t": "HTML5, CSS3 & Basic JS",
    "skills.t3.p": "Practical frontend literacy ensuring interfaces translate smoothly into working code.",
    "skills.t4.t": "Pre-Press & Paper Craft",
    "skills.t4.p": "Physical dummies, local/imported paper stock selection, foil stamping, and linen binding.",
    "skills.domain.title": "Industries Commonly Served",
    "skills.d1": "Independent fashion & craft labels",
    "skills.d2": "Art galleries & book publishers",
    "skills.d3": "Architecture & interior practices",
    "skills.d4": "Boutique hospitality & cafes",

    // SERVICES
    "svc.crumb": "Services",
    "svc.kicker": "Professional Services & Demo Estimates",
    "svc.title": "End-to-end design direction from concept to final release.",
    "svc.lead": "Indicative rates and timelines below are demo examples. Final fees adjust to scope, deliverable count, and schedule.",
    "svc1.meta": "4–6 Weeks · Identity",
    "svc1.t": "Brand Identity System",
    "svc1.price": "From Rp 18,000,000",
    "svc1.i1": "Positioning interview & visual direction",
    "svc1.i2": "Primary mark, monogram & type system",
    "svc1.i3": "Color palette & 5 core applications",
    "svc1.i4": "Comprehensive brand guideline PDF",
    "svc2.meta": "5–8 Weeks · Print",
    "svc2.t": "Editorial & Book Design",
    "svc2.price": "From Rp 22,000,000",
    "svc2.i1": "Grid system & narrative pacing",
    "svc2.i2": "Catalog/monograph layout up to 120 pp",
    "svc2.i3": "Paper specs & press-check guidance",
    "svc2.i4": "Print-ready PDF/X & digital preview",
    "svc3.meta": "3–5 Weeks · Digital",
    "svc3.t": "Portfolio & Brand Website UI",
    "svc3.price": "From Rp 14,000,000",
    "svc3.i1": "Information architecture & wireframes",
    "svc3.i2": "Figma desktop & mobile UI design",
    "svc3.i3": "Component specs & interaction notes",
    "svc3.i4": "Optional static HTML/CSS handoff",
    "svc.cta": "Inquire About Scope",
    "svc.scope.title": "Standard Workflow",
    "svc.st1.t": "01. Brief Alignment",
    "svc.st1.p": "Clarifying goals, target readers, visual references, and milestone dates.",
    "svc.st2.t": "02. Creative Direction",
    "svc.st2.p": "Presenting one to two focused concept routes illustrated in real-world mockups.",
    "svc.st3.t": "03. Refinement & Rounds",
    "svc.st3.p": "Polishing typographic, print, and layout details across agreed revision rounds.",
    "svc.st4.t": "04. Structured Handoff",
    "svc.st4.p": "Delivering organized master files, referenced font links, and practical usage guides.",

    // PORTFOLIO
    "port.crumb": "Portfolio",
    "port.kicker": "Selected Projects (Demo)",
    "port.title": "An archive spanning brand identity, print editions, and web.",
    "port.lead": "Filter by discipline or select any card to explore the full process and outcomes inside Case Studies.",
    "port.f.all": "All",
    "port.f.identity": "Brand Identity",
    "port.f.editorial": "Editorial",
    "port.f.artdir": "Art Direction",
    "port.f.web": "Web & UI",

    // CASE STUDY
    "cs.crumb": "Case Study",
    "cs.kicker": "In-Depth Project Notes",
    "cs.title": "Tracing context, craft decisions, and outcomes.",
    "cs.lbl.client": "Client",
    "cs.lbl.year": "Year",
    "cs.lbl.cat": "Category",
    "cs.lbl.role": "Role",
    "cs.lbl.tools": "Tools",
    "cs.sec.bg": "Background",
    "cs.sec.challenge": "Key Challenge",
    "cs.sec.approach": "Design Approach",
    "cs.sec.process": "Process Steps",
    "cs.sec.results": "Outcomes & Impact (Demo)",
    "cs.form.title": "Inquire About a Similar Project",
    "cs.form.sub": "Frontend demo form — no database storage. Summary routes to WhatsApp.",
    "cs.form.name": "Full Name",
    "cs.form.namePh": "Example: Bagas Mahendra",
    "cs.form.phone": "WhatsApp Number",
    "cs.form.phonePh": "0813xxxxxxxx",
    "cs.form.service": "Project Type",
    "cs.form.msg": "Project Brief",
    "cs.form.msgPh": "Share a brief outline of your brand, needs, and timeline...",
    "cs.form.btn": "Prepare WhatsApp Message",
    "cs.form.errReq": "Please complete your name, WhatsApp number, and project brief.",
    "cs.form.errPhone": "Invalid WhatsApp number (at least 9 digits).",
    "cs.form.okTitle": "Message Summary Ready (Demo)",
    "cs.form.okDesc": "Data is not sent to a server. Click below to open WhatsApp.",
    "cs.form.okBtn": "Send via WhatsApp",

    // EXPERIENCE
    "exp.crumb": "Experience",
    "exp.kicker": "Career History (Demo Samples)",
    "exp.title": "Nine years designing for studios, publishers, and cultural spaces.",
    "exp.lead": "Entries below are illustrative samples demonstrating a structured work history format for clients and recruiters.",
    "exp1.yr": "2022 – Present",
    "exp1.role": "Independent Designer & Art Director",
    "exp1.org": "Tara Maheswari Practice · Bandung",
    "exp1.p": "Leading brand identity, print monograph layout, and art direction commissions for craft labels, galleries, and architectural studios.",
    "exp2.yr": "2019 – 2022",
    "exp2.role": "Senior Brand & Editorial Designer",
    "exp2.org": "Karya Aksara Studio · Jakarta (Sample)",
    "exp2.p": "Guided a compact team of 3 designers, supervised exhibition book press checks, and built hospitality design standards.",
    "exp3.yr": "2017 – 2019",
    "exp3.role": "Graphic Designer",
    "exp3.org": "Ruang Cetak Nusantara · Bandung (Sample)",
    "exp3.p": "Produced product catalogs, recycled paper packaging, and seasonal campaign visual direction.",
    "exp4.yr": "2016 – 2017",
    "exp4.role": "Junior Designer (Intern & Contract)",
    "exp4.org": "Penerbit Loka · Yogyakarta (Sample)",
    "exp4.p": "Assisted with literary book covers, typographic treatments, and pre-press production checks.",

    // EDUCATION & CONTACT
    "edu.crumb": "Education & Contact",
    "edu.kicker": "Academic Background & Certifications (Samples)",
    "edu.title": "Formal foundation, workshops, and studio contact.",
    "edu.lead": "All education, certification, and address details below are demo placeholders to be replaced with verified owner information.",
    "edu.sec1": "Education & Training",
    "edu1.yr": "2012 – 2016",
    "edu1.t": "B.A. in Visual Communication Design",
    "edu1.org": "Institute of Technology & Art · Bandung (Sample)",
    "edu1.p": "Focused on editorial typography, graphic communication, and book design methodology.",
    "edu2.yr": "2021",
    "edu2.t": "Short Course: Typeface & Editorial Grids",
    "edu2.org": "Independent Design Workshop · Jakarta (Sample)",
    "edu2.p": "Deepening magazine spread pacing, baseline grids, and long-form hierarchy.",
    "edu3.yr": "2023",
    "edu3.t": "Foundations of UI & Web Accessibility",
    "edu3.org": "Online Digital Design Program (Sample)",
    "edu3.p": "Covering WCAG contrast standards, mobile-first layouts, and semantic HTML.",
    "edu.sec2": "Recognition & Talks (Samples)",
    "aw1.t": "Finalist, Nusantara Cultural Poster Exhibition (2020 — Sample)",
    "aw2.t": "Featured Selection, Independent Print Book Showcase (2023 — Sample)",
    "aw3.t": "Guest Speaker, Local Typography & Packaging Forum (2024 — Sample)",
    "con.kicker": "Contact & Studio Map (Demo)",
    "con.title": "Get in touch for projects or collaborations.",
    "con.addrLbl": "Studio Address",
    "con.hoursLbl": "Working Hours",
    "con.waLbl": "WhatsApp",
    "con.emailLbl": "Email",
    "con.mapBtn": "Open Google Maps",
    "con.form.title": "Send a Brief Note",
    "con.form.sub": "Frontend validation — prepares a ready-to-send WhatsApp draft.",
    "con.form.btn": "Validate & Prepare Message"
  }
};
