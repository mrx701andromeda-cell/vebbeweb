/**
 * RENDRA AJI — Data Contoh Bilingual (ID/EN) & Sinkronisasi Demo CMS
 * Seluruh testimoni, harga layanan, klien, sertifikasi, dan angka capaian berlabel CONTOH (DEMO).
 */
(function () {
  const DEFAULT_DATA = {
    meta: {
      brandName: "Rendra Aji",
      role: {
        id: "Creative Director & Independent Product Designer",
        en: "Creative Director & Independent Product Designer"
      },
      whatsapp: "6281234567890",
      phone: "+62 812-3456-7890",
      email: "halo@contoh-rendraaji.id",
      location: "Kemang, Jakarta Selatan (Contoh)",
      hours: {
        id: "Senin – Jumat, 09.30 – 18.00 WIB",
        en: "Mon – Fri, 09:30 – 18:00 WIB"
      },
      availability: {
        code: "open", // open | limited | booked
        label: {
          id: "Tersedia untuk proyek Q1 2027 (Contoh)",
          en: "Open for Q1 2027 commissions (Sample)"
        },
        note: {
          id: "Menerima maksimal 2 proyek strategis per kuartal untuk fokus penuh.",
          en: "Taking a maximum of 2 flagship commissions per quarter."
        }
      },
      cv: {
        title: "CV & Portofolio Ringkas — Rendra Aji (2027, Contoh)",
        updated: "2026-12-20",
        size: "1.8 MB · PDF (Demo)",
        url: "#cv-print"
      },
      social: {
        linkedin: "https://linkedin.com",
        instagram: "https://instagram.com",
        behance: "https://behance.net",
        dribbble: "https://dribbble.com"
      },
      announcement: {
        active: true,
        text: {
          id: "Info Demo: Slot kolaborasi Q1 2027 terbuka untuk identitas brand, web editorial, & desain produk digital.",
          en: "Sample Notice: Q1 2027 commission slots are open for brand systems, editorial web, & product design."
        },
        link: "pages/kontak-kolaborasi.html"
      }
    },

    images: [
      { id: "IMG-01", file: "01-rendra-aji-portrait.jpg", category: "portrait", title: { id: "Potret Editorial Studio", en: "Editorial Studio Portrait" }, alt: { id: "Potret editorial Rendra Aji mengenakan kemeja linen gelap di depan dinding plester hangat", en: "Editorial studio portrait of Rendra Aji in a dark linen overshirt against a warm plaster wall" }, pages: "Beranda, Tentang Saya, CV" },
      { id: "IMG-02", file: "02-proyek-identitas-monograf.jpg", category: "branding", title: { id: "Sistem Identitas & Monograf", en: "Identity System & Monograph" }, alt: { id: "Buku monograf embos dan kartu identitas kertas katun di atas meja batu travertine", en: "Blind-debossed linen monograph and cotton stationery system on honed travertine" }, pages: "Beranda, Portofolio, Studi Kasus, Galeri" },
      { id: "IMG-03", file: "03-proyek-produk-digital.jpg", category: "digital", title: { id: "Antarmuka Editorial Web", en: "Editorial Web Product Interface" }, alt: { id: "Laptop matte hitam menampilkan antarmuka portofolio grid monokrom minimalis di meja kayu ek", en: "Space-black laptop presenting a minimal monochrome editorial grid web layout" }, pages: "Beranda, Portofolio, Studi Kasus, Galeri" },
      { id: "IMG-04", file: "04-proyek-kemasan-botani.jpg", category: "packaging", title: { id: "Kemasan Botani & Keramik", en: "Botanical & Ceramic Packaging" }, alt: { id: "Botol parfum kaca amber dan wadah keramik buatan tangan di atas batu basal gelap", en: "Smoked amber apothecary glass bottle and stoneware vessel on a basalt plinth" }, pages: "Beranda, Portofolio, Layanan, Galeri" },
      { id: "IMG-05", file: "05-studio-ruang-kerja.jpg", category: "studio", title: { id: "Ruang Kerja Studio Kemang", en: "Kemang Design Studio Space" }, alt: { id: "Interior studio kreatif minimalis dengan meja kayu jati panjang dan sampel kertas", en: "Minimalist Jakarta design studio interior with long teak table and paper swatches" }, pages: "Tentang Saya, Proses Kerja, Galeri" },
      { id: "IMG-06", file: "06-galeri-pameran-tipografi.jpg", category: "exhibition", title: { id: "Pameran Tipografi Asimetris", en: "Asymmetric Typography Exhibition" }, alt: { id: "Ruang galeri pameran grafis dengan poster tipografi hitam putih berbingkai kenari", en: "Contemporary exhibition gallery displaying framed minimalist geometric typographic posters" }, pages: "Beranda, Portofolio, Klien, Galeri" }
    ],

    videos: [
      { id: "VID-01", provider: "YouTube", duration: "02:42", embedUrl: "https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ", title: { id: "Showreel Karya Pilihan 2024–2026 (Contoh)", en: "Selected Works Showreel 2024–2026 (Sample)" }, caption: { id: "Slot video #1 dari maksimal 3 video embed.", en: "Video slot #1 of max 3 embeds." } },
      { id: "VID-02", provider: "YouTube", duration: "04:10", embedUrl: "https://www.youtube-nocookie.com/embed/ScMzIvxBSi4", title: { id: "Di Balik Proses Sistem Grid Editorial (Contoh)", en: "Behind the Editorial Grid Process (Sample)" }, caption: { id: "Slot video #2 dari maksimal 3 video embed.", en: "Video slot #2 of max 3 embeds." } },
      { id: "VID-03", provider: "Vimeo", duration: "01:58", embedUrl: "https://player.vimeo.com/video/76979871", title: { id: "Dokumentasi Pameran Tipografi (Contoh)", en: "Typography Exhibition Walkthrough (Sample)" }, caption: { id: "Slot video #3 dari maksimal 3 video embed.", en: "Video slot #3 of max 3 embeds." } }
    ],

    projects: [
      {
        id: "monograf-karsa",
        num: "01",
        year: "2026",
        client: "Galeri Karsa (Contoh)",
        category: "branding",
        categoryLabel: { id: "Identitas Brand", en: "Brand Identity" },
        role: { id: "Art Director & Lead Designer", en: "Art Director & Lead Designer" },
        duration: "10 Minggu",
        status: "terbit",
        image: "02-proyek-identitas-monograf.jpg",
        title: { id: "Karsa Monograph & Identity System", en: "Karsa Monograph & Identity System" },
        summary: { id: "Pembaruan total sistem identitas cetak, buku monograf tahunan, dan panduan tipografi untuk galeri seni kontemporer.", en: "Complete print identity overhaul, annual linen monograph, and typographic guidelines for a contemporary art gallery." },
        tools: ["Figma", "InDesign", "Illustrator", "Variable Fonts"],
        metric: { id: "+42% peningkatan pengunjung katalog (Contoh)", en: "+42% catalog readership lift (Sample)" },
        challenge: { id: "Identitas lama terasa terpecah antar pameran sehingga pengunjung sulit mengenali karakter galeri.", en: "Fragmented exhibition graphics diluted brand recognition across seasonal programs." },
        approach: { id: "Merancang grid modular berbasis rasio kertas editorial, huruf serif kontras tinggi, dan sistem embos tanpa tinta.", en: "Built a modular editorial paper grid paired with high-contrast serif type and blind-debossed tactile collateral." },
        beforeNote: { id: "Sebelum: 7 variasi logo tanpa aturan jarak dan brosur warna acak.", en: "Before: 7 inconsistent marks with clashing brochure palettes." },
        afterNote: { id: "Sesudah: 1 sistem monograf terpadu dengan efisiensi cetak 28% (Contoh).", en: "After: 1 cohesive monograph system cutting print revisions by 28% (Sample)." }
      },
      {
        id: "arsip-ruang-web",
        num: "02",
        year: "2026",
        client: "Arsip Ruang (Contoh)",
        category: "digital",
        categoryLabel: { id: "Produk Digital", en: "Digital Product" },
        role: { id: "Product Designer & Creative Dev", en: "Product Designer & Creative Dev" },
        duration: "12 Minggu",
        status: "terbit",
        image: "03-proyek-produk-digital.jpg",
        title: { id: "Arsip Ruang — Platform Kurasi Web", en: "Arsip Ruang — Curated Web Archive" },
        summary: { id: "Merancang pengalaman katalog arsitektur berbasis tipografi besar, pratinjau cepat, dan navigasi minim gangguan.", en: "Designed an architectural archive experience anchored by monumental typography, swift previews, and calm navigation." },
        tools: ["Figma", "HTML/CSS/JS", "Design System", "Motion Prototype"],
        metric: { id: "Durasi sesi rata-rata 4m 18d (Contoh)", en: "4m 18s average session duration (Sample)" },
        challenge: { id: "Arsip lebih dari 400 foto proyek sebelumnya sulit dicari dan lambat dibuka di perangkat ponsel.", en: "Over 400 archival projects were hard to filter and sluggish on mobile connections." },
        approach: { id: "Menyusun arsitektur informasi dua tingkat, filter instan tanpa muat ulang, dan rasio gambar adaptif.", en: "Structured a two-level index, instant client-side filtering, and disciplined image aspect ratios." },
        beforeNote: { id: "Sebelum: Daftar tautan PDF panjang yang tidak ramah layar ponsel.", en: "Before: Unsearchable PDF lists hostile to mobile readers." },
        afterNote: { id: "Sesudah: Indeks digital responsif dengan waktu muat ringan (Contoh).", en: "After: Fast responsive digital index built for editorial browsing (Sample)." }
      },
      {
        id: "senja-botanika",
        num: "03",
        year: "2025",
        client: "Senja Botanika (Contoh)",
        category: "packaging",
        categoryLabel: { id: "Kemasan & Produk", en: "Packaging & Object" },
        role: { id: "Creative Director", en: "Creative Director" },
        duration: "8 Minggu",
        status: "terbit",
        image: "04-proyek-kemasan-botani.jpg",
        title: { id: "Senja Botanika — Koleksi Parfum & Keramik", en: "Senja Botanika — Apothecary & Stoneware" },
        summary: { id: "Arah kreatif kemasan berkelanjutan memakai kertas kapas tanpa pemutih, kaca amber, dan tali rami.", en: "Sustainable packaging direction crafted with unbleached cotton paper wraps, smoked amber glass, and twine." },
        tools: ["Art Direction", "Illustrator", "Print Production", "Photography"],
        metric: { id: "Terjual habis batch 1 dalam 9 hari (Contoh)", en: "First batch sold out in 9 days (Sample)" },
        challenge: { id: "Menonjolkan bahan alami nusantara tanpa terjebak visual folk yang klise.", en: "Express Indonesian botanical heritage without relying on predictable visual clichés." },
        approach: { id: "Memadukan label kertas polos bertekstur dengan fotografi pencahayaan galeri di atas batu vulkanik.", en: "Paired restrained tactile paper wraps with gallery-lit photography against raw volcanic basalt." },
        beforeNote: { id: "Sebelum: Stiker plastik mengilap dengan teks terlalu padat.", en: "Before: Glossy plastic labels crowded with redundant claims." },
        afterNote: { id: "Sesudah: Kemasan bebas plastik yang tampil berkelas di rak butik (Contoh).", en: "After: Plastic-free tactile vessels commanding boutique retail shelves (Sample)." }
      },
      {
        id: "bentuk-pameran",
        num: "04",
        year: "2025",
        client: "Ruang Bentuk Jakarta (Contoh)",
        category: "exhibition",
        categoryLabel: { id: "Pameran & Grafis", en: "Exhibition & Print" },
        role: { id: "Exhibition Graphic Designer", en: "Exhibition Graphic Designer" },
        duration: "6 Minggu",
        status: "terbit",
        image: "06-galeri-pameran-tipografi.jpg",
        title: { id: "Biennale Bentuk — Tata Ruang Tipografi", en: "Biennale Bentuk — Typographic Exhibition" },
        summary: { id: "Desain 18 poster geometris berskala besar, penanda ruangan, dan panduan jalan pengunjung pameran.", en: "Eighteen large-format geometric posters, spatial wayfinding, and visitor exhibition booklets." },
        tools: ["Illustrator", "InDesign", "Spatial Grid", "Signage"],
        metric: { id: "3.200+ pengunjung selama 14 hari (Contoh)", en: "3,200+ visitors over 14 days (Sample)" },
        challenge: { id: "Memandu arus pengunjung pada dinding melengkung panjang tanpa mengganggu karya utama.", en: "Guiding crowd flow across curved gallery walls without competing with displayed art." },
        approach: { id: "Penataan bingkai kayu kenari asimetris berbasis irama musik dan sistem nomor index di sudut bawah.", en: "Asymmetric walnut framing set to a measured rhythm with discreet corner index numbers." },
        beforeNote: { id: "Sebelum: Panel info kecil yang sulit dibaca dari jarak dua meter.", en: "Before: Undersized wall labels unreadable from viewing distance." },
        afterNote: { id: "Sesudah: Navigasi visual jernih yang ikut menjadi latar favorit foto (Contoh).", en: "After: Clear spatial rhythm doubling as an iconic exhibition backdrop (Sample)." }
      },
      {
        id: "niskala-studio",
        num: "05",
        year: "2024",
        client: "Niskala Architecture (Contoh)",
        category: "digital",
        categoryLabel: { id: "Produk Digital", en: "Digital Product" },
        role: { id: "UI/UX Director", en: "UI/UX Director" },
        duration: "9 Minggu",
        status: "terbit",
        image: "05-studio-ruang-kerja.jpg",
        title: { id: "Niskala Studio — Web & Design System", en: "Niskala Studio — Web & Design System" },
        summary: { id: "Sistem desain komponen web untuk biro arsitektur tropis agar tim internal dapat menerbitkan proyek baru cepat.", en: "Reusable editorial web system enabling a tropical architecture practice to publish projects independently." },
        tools: ["Figma", "Tokens", "Accessibility", "CMS Architecture"],
        metric: { id: "Waktu terbit studi kasus turun 60% (Contoh)", en: "Case study publish time cut 60% (Sample)" },
        challenge: { id: "Setiap pembaruan proyek sebelumnya memerlukan bantuan pengembang luar dari nol.", en: "Publishing new built works previously required custom engineering each time." },
        approach: { id: "Membangun modul blok editorial fleksibel (hero, rasio foto, kutipan, tabel spesifikasi).", en: "Engineered flexible editorial blocks covering heroes, ratios, pull-quotes, and spec tables." },
        beforeNote: { id: "Sebelum: Halaman kaku dengan format gambar sering terpotong.", en: "Before: Rigid templates cropping vertical architecture frames." },
        afterNote: { id: "Sesudah: Galeri dinamis yang menghormati proporsi asli fotografi (Contoh).", en: "After: Dynamic layouts honoring native photographic aspect ratios (Sample)." }
      },
      {
        id: "edisi-monolog",
        num: "06",
        year: "2024",
        client: "Monolog Press (Contoh)",
        category: "branding",
        categoryLabel: { id: "Identitas Brand", en: "Brand Identity" },
        role: { id: "Editorial Designer", en: "Editorial Designer" },
        duration: "7 Minggu",
        status: "draft",
        image: "01-rendra-aji-portrait.jpg",
        title: { id: "Monolog Press — Seri Esai & Profil Kreatif", en: "Monolog Press — Creative Essay Series" },
        summary: { id: "Perancangan seri wawancara cetak dan digital mengenai pelaku desain independen Asia Tenggara.", en: "Art direction for a print-and-digital interview journal profiling independent Southeast Asian designers." },
        tools: ["Editorial Layout", "Photography Direction", "Typography"],
        metric: { id: "Draft pratinjau edisi perdana (Contoh)", en: "Draft preview for inaugural issue (Sample)" },
        challenge: { id: "Menyeimbangkan teks esai panjang dengan ritme foto potret yang tetap nyaman dibaca.", en: "Balancing long-form essays with calm portrait pacing on both print and screens." },
        approach: { id: "Lebar kolom nyaman 62 karakter, margin lega, serta catatan pinggir monospace.", en: "62-character reading measure, generous outer margins, and monospace margin notes." },
        beforeNote: { id: "Sebelum: Tampilan artikel rapat tanpa hierarki tipografi.", en: "Before: Dense single-block articles lacking typographic pacing." },
        afterNote: { id: "Sesudah: Format jurnal tenang yang meningkatkan tingkat baca selesai (Contoh).", en: "After: Quiet magazine layout boosting reading completion (Sample)." }
      }
    ],

    skills: [
      { id: "sk-1", group: "Strategi & Arah Kreatif", name: "Art Direction & Brand Strategy", level: 96, tools: "Workshop, Positioning, Moodboard" },
      { id: "sk-2", group: "Desain Grafis & Editorial", name: "Typography & Editorial Grid Systems", level: 95, tools: "InDesign, Variable Fonts, Print Spec" },
      { id: "sk-3", group: "Produk Digital & Web", name: "UI/UX Architecture & Design Systems", level: 92, tools: "Figma, Tokens, Prototyping" },
      { id: "sk-4", group: "Kemasan & Produksi", name: "Tactile Packaging & Print Supervision", level: 88, tools: "Paper Selection, Emboss, Foil, Press Check" },
      { id: "sk-5", group: "Pengembangan Kreatif", name: "Front-End Interaction Direction", level: 84, tools: "HTML5, Tailwind CSS, JavaScript Motion" },
      { id: "sk-6", group: "Pengelolaan Kolaborasi", name: "Client Discovery & Stakeholder Alignment", level: 94, tools: "Linear, Notion, Presentation Decks" }
    ],

    services: [
      {
        id: "srv-1",
        code: "01",
        tier: "Identitas Brand",
        priceLabel: "Mulai Rp 35 jt (Contoh)",
        duration: "6–8 Minggu",
        desc: { id: "Sistem logo, tipografi, palet warna, panduan brand lengkap, serta materi cetak awal.", en: "Logomark, typography, palette, comprehensive guidelines, and foundational stationery." },
        features: ["Audit & positioning brand", "Sistem identitas utama & sub-brand", "Buku panduan digital (Brand Book)", "2 sesi presentasi revisi terstruktur"]
      },
      {
        id: "srv-2",
        code: "02",
        tier: "Web Editorial & Produk Digital",
        priceLabel: "Mulai Rp 55 jt (Contoh)",
        duration: "8–12 Minggu",
        desc: { id: "Perancangan antarmuka web berkarakter kuat, sistem komponen Figma, dan arahan gerak mikro.", en: "Distinctive editorial web UI, Figma component systems, and micro-interaction direction." },
        features: ["Riset struktur & alur pengguna", "Design system responsif desktop/HP", "Prototipe interaktif siap uji", "Pendampingan serah terima ke tim dev"]
      },
      {
        id: "srv-3",
        code: "03",
        tier: "Retainer Creative Director",
        priceLabel: "Mulai Rp 22 jt / bln (Contoh)",
        duration: "Min. 3 Bulan",
        desc: { id: "Pendampingan kreatif berkelanjutan untuk kampanye, pameran, kurasi foto, dan pengawasan kualitas.", en: "Ongoing senior creative direction spanning campaigns, exhibitions, photo direction, and QA." },
        features: ["Sesi arahan mingguan langsung", "Kurasi fotografer & vendor cetak", "Tinjauan kualitas desain internal", "Prioritas jadwal & jalur komunikasi WA"]
      }
    ],

    experiences: [
      { id: "exp-1", period: "2022 – Sekarang", role: "Founder & Independent Creative Director", org: "Studio Rendra Aji (Contoh)", summary: { id: "Memimpin proyek identitas brand, kemasan, dan produk digital untuk institusi seni, biro arsitektur, dan label ritel butik.", en: "Leading identity, packaging, and digital product engagements for cultural institutions, architects, and boutique labels." } },
      { id: "exp-2", period: "2019 – 2022", role: "Design Director", org: "Kala Visual Collective, Jakarta (Contoh)", summary: { id: "Mengawasi tim 8 desainer lintas disiplin serta mengarahkan lebih dari 24 peluncuran brand dan pameran nasional.", en: "Guided an 8-person multidisciplinary design team across 24+ brand launches and national exhibitions." } },
      { id: "exp-3", period: "2016 – 2019", role: "Senior Brand & Editorial Designer", org: "Aksara Lab (Contoh)", summary: { id: "Merancang sistem tipografi, publikasi cetak tahunan, dan antarmuka situs web budaya serta pendidikan.", en: "Crafted bespoke typographic systems, annual print publications, and cultural web interfaces." } }
    ],

    education: [
      { period: "2012 – 2016", title: "Sarjana Desain Komunikasi Visual (Contoh)", org: "Institut Teknologi Bandung", note: "Fokus tipografi editorial & sistem informasi." },
      { period: "2023", title: "Sertifikasi Type Design & Variable Fonts (Contoh)", org: "Type@Cooper Online Workshop", note: "Pelatihan lanjutan kurva huruf dan kerning digital." },
      { period: "2025", title: "Penghargaan Publikasi Terbaik — Buku Karsa (Contoh)", org: "ADGI Design Week Showcase", note: "Kategori desain buku seni & monograf terbatas." }
    ],

    clients: [
      { name: "Galeri Karsa", scope: "Brand Identity & Monograph", year: "2026" },
      { name: "Arsip Ruang", scope: "Editorial Web Archive", year: "2026" },
      { name: "Senja Botanika", scope: "Packaging & Art Direction", year: "2025" },
      { name: "Ruang Bentuk", scope: "Exhibition Signage", year: "2025" },
      { name: "Niskala Architecture", scope: "Digital Design System", year: "2024" },
      { name: "Monolog Press", scope: "Editorial Journal", year: "2024" }
    ],

    processSteps: [
      { num: "01", title: { id: "Brief & Penyelarasan", en: "Brief & Alignment" }, time: "Minggu 1", desc: { id: "Diskusi mendalam tentang tujuan bisnis, audiens utama, batas ruang lingkup, serta jadwal kerja.", en: "Focused conversation aligning business objectives, audience nuance, scope, and milestones." } },
      { num: "02", title: { id: "Riset & Arah Visual", en: "Research & Visual Direction" }, time: "Minggu 2–3", desc: { id: "Penyusunan strategi komunikasi, referensi material, tipografi, serta dua opsi arah kreatif terkurasi.", en: "Strategic framing, tactile references, typography trials, and curated creative territories." } },
      { num: "03", title: { id: "Eksekusi & Sistem", en: "Craft & System Build" }, time: "Minggu 4–7", desc: { id: "Pengembangan aset inti, aplikasi kemasan/web, serta dokumentasi aturan desain yang konsisten.", en: "Executing flagship touchpoints, digital interfaces, and resilient design documentation." } },
      { num: "04", title: { id: "Tinjauan & Penyempurnaan", en: "Review & Refinement" }, time: "Minggu 8", desc: { id: "Evaluasi bersama secara terukur melalui prototipe nyata atau cetak uji (proof) sebelum produksi akhir.", en: "Collaborative critique against live prototypes or physical print proofs before sign-off." } },
      { num: "05", title: { id: "Serah Terima & Pendampingan", en: "Handover & Support" }, time: "Selesai", desc: { id: "Pengiriman master file terorganisir, panduan penggunaan, dan dukungan teknis peluncuran awal.", en: "Organized master deliverables, usage handbook, and launch-week advisory." } }
    ],

    testimonials: [
      { id: "t-1", name: "Nadia Kusuma (Contoh)", role: "Direktur Kuratorial, Galeri Karsa", quote: { id: "Rendra mampu menerjemahkan visi kuratorial kami yang abstrak menjadi sistem buku dan identitas pameran yang tenang sekaligus sangat mudah dikenali.", en: "Rendra translated our abstract curatorial vision into a calm, unmistakable identity system across print and space." } },
      { id: "t-2", name: "Bima Pratama (Contoh)", role: "Co-Founder, Arsip Ruang", quote: { id: "Cara berpikir editorialnya membuat ratusan karya arsitektur kami akhirnya terasa ringan dijelajahi di ponsel maupun layar lebar.", en: "His editorial discipline made hundreds of archival projects effortless to browse across phones and studio displays." } },
      { id: "t-3", name: "Sari Hartono (Contoh)", role: "Founder, Senja Botanika", quote: { id: "Prosesnya jujur, terstruktur, dan detail hingga pilihan gramasi kertas. Batch perdana kami terjual habis berkat presentasi visual yang matang.", en: "Honest, structured, and attentive down to paper weight. Our debut release sold out on the strength of its quiet presentation." } }
    ],

    articles: [
      { id: "art-1", date: "2026-12-10", category: "Tipografi", image: "06-galeri-pameran-tipografi.jpg", title: { id: "Mengapa Ruang Kosong Menentukan Kesan Mewah Sebuah Website", en: "Why Negative Space Defines Editorial Luxury" }, excerpt: { id: "Keterbacaan dan rasa tenang tidak datang dari ornamen tambahan, melainkan dari disiplin margin dan skala huruf.", en: "Calm authority rarely comes from added ornament—it emerges from margin discipline and typographic scale." }, body: { id: "Pada proyek editorial maupun portofolio profesional, pengunjung menilai kematangan sebuah brand dalam tiga detik pertama dari cara teks bernapas di atas layar. Menggunakan maksimal dua keluarga huruf dengan kontras skala yang tegas jauh lebih efektif dibanding menumpuk warna dan kartu.", en: "On editorial and personal portfolio sites, readers judge maturity within three seconds by how text breathes. Pairing two disciplined typefaces with decisive scale contrast outperforms cluttered badges and decorative boxes." } },
      { id: "art-2", date: "2026-11-24", category: "Proses", image: "05-studio-ruang-kerja.jpg", title: { id: "Menyusun Brief Kreatif yang Membantu Proyek Selesai Tepat Waktu", en: "Writing Creative Briefs That Keep Projects on Track" }, excerpt: { id: "Tiga pertanyaan inti yang sebaiknya dijawab klien sebelum sesi diskusi visual pertama dimulai.", en: "Three foundational questions worth answering before the first visual review begins." }, body: { id: "Brief terbaik bukan dokumen sepanjang dua puluh halaman, melainkan kejelasan tentang siapa audiens Anda, masalah apa yang ingin diselesaikan, dan seperti apa keberhasilan enam bulan setelah peluncuran.", en: "The sharpest briefs are rarely twenty pages long—they articulate who the audience is, which bottleneck matters most, and what success looks like six months post-launch." } },
      { id: "art-3", date: "2026-11-08", category: "Identitas", image: "02-proyek-identitas-monograf.jpg", title: { id: "Memilih Kertas, Tekstur, dan Warna yang Bertahan Lama", en: "Choosing Materials and Palettes That Age Gracefully" }, excerpt: { id: "Belajar dari monograf cetak agar desain digital Anda tetap relevan lima tahun ke depan.", en: "Lessons from tactile print monographs for building digital identities built to last." }, body: { id: "Tren warna neon cepat berganti, sementara perpaduan kertas bone, tinta charcoal, dan satu aksen hangat seperti vermilion menjaga karakter karya tetap kuat melampaui siklus musiman.", en: "Chasing trendy gradients dates quickly, whereas bone paper tones, charcoal ink, and one measured vermilion accent preserve clarity across years." } }
    ],

    faqs: [
      { q: { id: "Bagaimana alur memulai proyek baru?", en: "How do we start a new commission?" }, a: { id: "Kirim ringkasan proyek melalui halaman Kontak & Kolaborasi. Pesan akan tercatat dengan kode unik dan alur mengikuti: Pesan masuk → Dibalas → Diskusi → Kerja sama.", en: "Submit a brief on the Contact & Collaboration page. Every inquiry receives a tracking code following: Received → Replied → Discussion → Engaged." } },
      { q: { id: "Apakah menerima klien luar Jakarta atau luar negeri?", en: "Do you work with international clients?" }, a: { id: "Ya. Seluruh sesi briefing dan tinjauan desain dapat dilakukan secara daring dalam Bahasa Indonesia atau Inggris.", en: "Yes. Discovery and critiques run smoothly online in either Indonesian or English." } },
      { q: { id: "Berapa lama rata-rata pengerjaan satu proyek?", en: "How long does a typical engagement take?" }, a: { id: "Identitas brand umumnya 6–8 minggu dan web editorial atau produk digital 8–12 minggu tergantung kompleksitas (estimasi contoh).", en: "Brand systems average 6–8 weeks while editorial web or product engagements span 8–12 weeks (sample estimate)." } }
    ],

    inquiries: [
      { code: "RA-2026-4101", name: "Citra Dewi (Demo)", company: "Rumah Aksara", email: "citra.demo@contoh.id", phone: "081233334444", service: "Identitas Brand", budget: "Rp 35 – 60 jt", timeline: "Q1 2027", status: "diskusi", notes: "Minta jadwal panggilan Zoom Kamis pagi.", createdAt: "2026-12-20T09:15:00Z" },
      { code: "RA-2026-4102", name: "Dimas Arya (Demo)", company: "Biro Svara", email: "dimas.demo@contoh.id", phone: "081255556666", service: "Web Editorial & Produk Digital", budget: "Rp 55 – 90 jt", timeline: "Q1 2027", status: "dibalas", notes: "Brief sudah dikirim, menunggu referensi proyek.", createdAt: "2026-12-22T14:40:00Z" },
      { code: "RA-2026-4103", name: "Tania Wijaya (Demo)", company: "Loka Ceramics", email: "tania.demo@contoh.id", phone: "081277778888", service: "Retainer Creative Director", budget: "Rp 22 jt / bln", timeline: "Segera", status: "masuk", notes: "Tertarik arahan foto katalog musim baru.", createdAt: "2026-12-24T11:05:00Z" },
      { code: "RA-2026-4104", name: "Bagas Santoso (Demo)", company: "Galeri Karsa", email: "bagas.demo@contoh.id", phone: "081299991111", service: "Identitas Brand", budget: "Rp 60+ jt", timeline: "Selesai", status: "kerjasama", notes: "Kontrak disetujui & DP manual diterima.", createdAt: "2026-11-18T10:20:00Z" }
    ],

    activityLog: [
      { time: "2026-12-24 11:05", text: "Pesan kolaborasi baru masuk: RA-2026-4103 (Loka Ceramics)" },
      { time: "2026-12-22 16:00", text: "Status pesan RA-2026-4102 diubah menjadi Dibalas" },
      { time: "2026-12-20 10:12", text: "Status ketersediaan diperbarui ke Tersedia Q1 2027" }
    ],

    deletedItems: [],

    i18n: {
      id: {
        nav_home: "Beranda",
        nav_profile_group: "Profil",
        nav_about: "Tentang Saya",
        nav_skills: "Keahlian & Kompetensi",
        nav_exp: "Pengalaman Kerja",
        nav_edu: "Pendidikan & Sertifikasi",
        nav_work_group: "Karya",
        nav_portfolio: "Portofolio Proyek",
        nav_case: "Detail Studi Kasus",
        nav_gallery: "Galeri Karya",
        nav_clients: "Klien & Kolaborasi",
        nav_service_group: "Layanan",
        nav_services: "Layanan Profesional",
        nav_process: "Proses Kerja",
        nav_testimonials: "Testimoni",
        nav_more_group: "Jurnal",
        nav_articles: "Artikel & Insight",
        nav_cv: "CV & Informasi",
        nav_contact: "Kontak & Kolaborasi",
        admin_btn: "Admin",
        footer_note: "Seluruh testimoni, harga layanan, daftar klien, sertifikasi, dan pesan masuk adalah data CONTOH (DEMO)."
      },
      en: {
        nav_home: "Home",
        nav_profile_group: "Profile",
        nav_about: "About Me",
        nav_skills: "Skills & Expertise",
        nav_exp: "Experience",
        nav_edu: "Education & Awards",
        nav_work_group: "Work",
        nav_portfolio: "Portfolio Index",
        nav_case: "Case Study Detail",
        nav_gallery: "Visual Gallery",
        nav_clients: "Clients & Partners",
        nav_service_group: "Services",
        nav_services: "Professional Services",
        nav_process: "Working Process",
        nav_testimonials: "Testimonials",
        nav_more_group: "Journal",
        nav_articles: "Articles & Insights",
        nav_cv: "CV & Dossier",
        nav_contact: "Contact & Brief",
        admin_btn: "Admin",
        footer_note: "All testimonials, service rates, clients, certifications, and inquiries shown are illustrative DEMO data."
      }
    }
  };

  const STORAGE_KEY = "ra_cms_state_v1";

  function loadData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Object.assign({}, DEFAULT_DATA, parsed, {
          meta: Object.assign({}, DEFAULT_DATA.meta, parsed.meta || {}),
          i18n: DEFAULT_DATA.i18n
        });
      }
    } catch (e) {}
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  function saveData(next) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch (e) {}
    window.RA_DATA = next;
  }

  function resetData() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    window.RA_DATA = JSON.parse(JSON.stringify(DEFAULT_DATA));
    return window.RA_DATA;
  }

  window.RA_DATA = loadData();
  window.RA_STORE = { load: loadData, save: saveData, reset: resetData, key: STORAGE_KEY };
})();
