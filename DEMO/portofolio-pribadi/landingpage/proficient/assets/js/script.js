/* ==========================================================================
   Dimas Ardhana — Portofolio Pribadi
   Interactive Vanilla JS (Zero Dependencies)
   ========================================================================== */

(function () {
  "use strict";

  const SITE_CONFIG = {
    whatsappNumber: "6281234567890", // Ganti dengan nomor WhatsApp aktif Anda
    brandName: "Dimas Ardhana",
    videoEmbedUrl: "https://www.youtube-nocookie.com/embed/ScMzIvxBSi4?autoplay=1&rel=0",
    defaultLang: "id",
  };

  const I18N = {
    id: {
      meta_title: "Dimas Ardhana — Desainer Produk & Sistem Digital",
      meta_desc:
        "Portofolio pribadi Dimas Ardhana, desainer produk digital dan identitas visual di Bandung. Fokus pada antarmuka modern, sistem desain, dan front-end ringan.",
      skip_link: "Loncat ke konten utama",
      brand_role: "Desainer Produk",
      nav_home: "Beranda",
      nav_about: "Tentang",
      nav_skills: "Keahlian",
      nav_projects: "Proyek",
      nav_gallery: "Galeri",
      nav_packages: "Paket",
      nav_contact: "Kontak",
      hero_eyebrow: "Bandung, ID · Tersedia Q1 2027 (Contoh)",
      hero_title:
        'Merancang produk digital yang <span class="accent-word">jernih</span>, ringan, &amp; berkarakter.',
      hero_subtitle:
        "Saya Dimas Ardhana — desainer produk dan spesialis sistem UI yang membantu tim rintisan, studio kreatif, dan bisnis bertumbuh membangun pengalaman digital yang rapi serta siap pakai.",
      hero_cta_primary: "Diskusi Proyek",
      hero_cta_secondary: "Lihat Karya Pilihan",
      metric_years: "Pengalaman (Contoh)",
      metric_projects: "Proyek Selesai (Contoh)",
      metric_clients: "Klien Aktif (Contoh)",
      portrait_tag: "UI Systems · Brand · Front-End",
      featured_kicker: "Proyek Unggulan · 2026",
      featured_title: "Sistem UI Koperasi Sinar (Contoh)",
      featured_desc:
        "Merapikan alur dashboard web & tablet menjadi 42 komponen modular yang konsisten.",
      featured_cta: "Baca studi kasus →",
      strip_ui: "01 / Desain Antarmuka UI",
      strip_sys: "02 / Sistem Desain Modular",
      strip_brand: "03 / Identitas & Kemasan",
      strip_fe: "04 / Front-End Statis Cepat",
      strip_case: "05 / Studi Kasus Produk",
      strip_process: "06 / Alur Kerja Kolaboratif",
      strip_pkg: "07 / Paket & Kerja Sama",
      about_eyebrow: "Tentang Saya",
      about_title: "Menggabungkan struktur sistematis dengan ritme visual yang hidup.",
      about_p1:
        "Berawal dari desain grafis editorial di Bandung, saya memperluas fokus ke perancangan produk digital dan implementasi antarmuka ringan. Setiap keputusan warna, tipografi, dan tata letak selalu bertumpu pada kejelasan informasi bagi pengguna akhir.",
      about_p2:
        "Saya terbiasa bekerja langsung bersama pendiri bisnis, tim produk, dan pengembang front-end untuk menerjemahkan ide abstrak menjadi prototipe interaktif, dokumentasi desain rapi, hingga halaman web siap tayang.",
      val1_title: "Ringkas & Terarah",
      val1_desc: "Setiap elemen punya fungsi jelas tanpa ornamen yang memperlambat pesan.",
      val2_title: "Modular & Skalabel",
      val2_desc: "Komponen mudah dipakai ulang saat bisnis menambah layanan atau kampanye.",
      val3_title: "Cepat di Perangkat HP",
      val3_desc: "Prioritas ukuran aset ringan dan keterbacaan nyaman di layar kecil.",
      note_title: "Fokus Kolaborasi Jarak Jauh & Studio",
      note_desc:
        "Bekerja dari Bandung dengan ritme komunikasi tertulis yang rapi, tinjauan mingguan terstruktur, dan berkas serah terima terorganisir.",
      exp_eyebrow: "Pengalaman Kerja (Contoh)",
      exp_title: "Jejak Peran & Kontribusi",
      exp1_role: "Desainer Produk Independen",
      exp1_desc:
        "Menangani desain antarmuka landing page, sistem desain modular, serta konsultasi identitas visual untuk UMKM kreatif dan startup (Contoh).",
      exp2_role: "Senior UI Designer · Studio Rangka (Contoh)",
      exp2_desc:
        "Memimpin penyusunan pustaka komponen Figma lintas 6 produk klien dan mendampingi proses serah terima ke tim front-end.",
      exp3_role: "Desainer Grafis & Web · Biro Kalimat (Contoh)",
      exp3_desc:
        "Merancang materi kampanye cetak, kemasan produk, dan halaman promosi statis dengan perhatian tinggi pada tipografi.",
      edu_eyebrow: "Pendidikan & Sertifikasi (Contoh)",
      edu_title: "Dasar Akademis & Penghargaan",
      edu1_title: "S1 Desain Komunikasi Visual",
      edu1_desc: "Universitas Swasta Bandung (Contoh) — Fokus desain editorial dan sistem tanda.",
      edu2_title: "Sertifikasi Aksesibilitas Web Dasar",
      edu2_desc: "Program daring independen (Contoh) — Kontras warna, navigasi papan ketik, dan semantik HTML.",
      edu3_title: "Kurasi Desain Nusantara — Finalis (Contoh)",
      edu3_desc: "Kategori Identitas Kemasan Ramah Lingkungan untuk merek kopi sangrai lokal.",
      skills_eyebrow: "Keahlian & Kompetensi",
      skills_title: "Perpaduan riset antarmuka, sistem visual, dan eksekusi teknis ringan.",
      skills_desc:
        "Setiap keahlian dipilih agar hasil desain tidak berhenti di file presentasi, tetapi benar-benar terasa nyaman dan cepat ketika dibuka pengunjung.",
      skills_core_heading: "Kompetensi Utama (Estimasi Diri Contoh)",
      skill_1: "Desain Antarmuka (UI) & Tata Letak Responsif",
      skill_2: "Sistem Desain Modular & Dokumentasi",
      skill_3: "Identitas Visual, Tipografi & Pengarahan Foto",
      skill_4: "HTML5, CSS3 & JavaScript Vanilla",
      tools_heading: "Perangkat Kerja Harian",
      tool_figma: "Wireframe, komponen, prototipe",
      tool_code: "Halaman statis cepat & bersih",
      tool_ai: "Logo vektor & sistem ikon",
      tool_qa: "Kompresi aset & cek kontras",
      srv_eyebrow: "Layanan Profesional",
      srv_title: "Ruang lingkup yang paling sering saya kerjakan.",
      srv1_title: "Desain Landing Page & Profil",
      srv1_desc:
        "Struktur halaman promosi satu pintu dengan alur CTA jelas, copy rapi, dan optimasi penuh di layar ponsel.",
      srv1_for: "Untuk: Brand & UMKM",
      srv2_title: "Sistem Desain UI Modular",
      srv2_desc:
        "Menyatukan token warna, tipografi, tombol, dan pola kartu agar tim produk bekerja lebih cepat tanpa inkonsistensi.",
      srv2_for: "Untuk: Tim Produk",
      srv3_title: "Identitas Visual & Kemasan",
      srv3_desc:
        "Penyusunan logo, palet warna, panduan tipografi, serta aplikasi cetak atau kemasan untuk memperkuat karakter merek.",
      srv3_for: "Untuk: Studio & F&B",
      proc_eyebrow: "Proses Kerja",
      proc_title: "Lima tahap transparan dari brief sampai serah terima.",
      proc1_t: "Briefing",
      proc1_d: "Menyepakati tujuan, audiens, daftar materi, serta batas waktu pengerjaan.",
      proc2_t: "Konsep & Sketsa",
      proc2_d: "Menentukan arah visual, struktur bagian, serta hierarki pesan utama.",
      proc3_t: "Pengerjaan",
      proc3_d: "Membangun antarmuka responsif, interaksi dasar, serta optimasi aset WebP.",
      proc4_t: "Review & Revisi",
      proc4_d: "Sesi umpan balik terstruktur untuk merapikan detail teks, warna, dan tata letak.",
      proc5_t: "Penyerahan",
      proc5_d: "Berkas siap unggah disertai panduan penggantian konten dan cek akhir.",
      proj_eyebrow: "Portofolio Proyek",
      proj_title: "Karya terpilih lintas antarmuka, merek, dan kolaborasi.",
      proj_desc:
        "Seluruh metrik, nama klien, dan ringkasan hasil berikut merupakan contoh ilustrasi portofolio.",
      flt_all: "Semua",
      flt_ui: "UI & Web",
      flt_brand: "Identitas",
      flt_collab: "Workshop",
      cat_ui: "UI & Sistem",
      cat_brand: "Identitas",
      cat_collab: "Workshop",
      proj1_title: "Koperasi Sinar — Dashboard Modular (Contoh)",
      proj1_desc:
        "Menyederhanakan navigasi pelaporan harian di desktop & tablet menjadi grid kartu yang cepat dipindai.",
      proj1_res: "Waktu cari data -35%",
      proj2_title: "Roastery Tanah Liat — Identitas & Kemasan (Contoh)",
      proj2_desc:
        "Merancang sistem kemasan kertas daur ulang, buku panduan brand, serta palet warna hangat yang membumi.",
      proj2_res: "12 varian SKU selaras",
      proj3_title: "Sprint Arsitektur Konten — Kolektif Senja (Contoh)",
      proj3_desc:
        "Memfasilitasi penyusunan peta konten dan prototipe kertas agar tim pemasaran dan desain selaras sebelum rilis.",
      proj3_res: "Brief final dalam 4 hari",
      lbl_role: "Peran",
      lbl_result: "Hasil (Contoh)",
      case_badge: "Token warna & grid (Contoh)",
      case_eyebrow: "Detail Studi Kasus (Contoh)",
      case_title: "Menata ulang dashboard Koperasi Sinar lintas desktop & tablet.",
      case_lead:
        "Tampilan lama menumpuk terlalu banyak tabel dalam satu layar sehingga pengurus cabang kesulitan memantau transaksi harian dari tablet.",
      case_p1_t: "Tantangan",
      case_p1_d: "Hierarki informasi datar, kontras tombol rendah, dan ukuran komponen tidak konsisten.",
      case_p2_t: "Pendekatan",
      case_p2_d: "Mengelompokkan tugas harian ke blok modular berkontras tinggi dengan tipografi angka tabular.",
      case_p3_t: "Hasil (Contoh)",
      case_p3_d: "Laporan uji internal mencatat pencarian ringkasan saldo 35% lebih cepat.",
      case_cta: "Tanya Studi Kasus Serupa",
      client_eyebrow: "Klien & Kolaborasi (Contoh)",
      client_title: "Bekerja bersama tim kreatif & usaha lokal.",
      client_desc:
        "Daftar berikut adalah contoh sektor kolaborasi yang cocok memakai layanan desain ini.",
      cl1_sub: "UI Dashboard (Contoh)",
      cl2_sub: "Identitas Kemasan (Contoh)",
      cl3_sub: "Workshop UX (Contoh)",
      cl4_sub: "Web Portofolio (Contoh)",
      video_play_label: "Putar Cuplikan · YouTube",
      video_title: "Di Balik Meja: Alur Kerja Modular (Video Contoh)",
      video_desc: "Video dimuat hanya saat tombol putar ditekan agar halaman tetap ringan saat dibuka.",
      gal_eyebrow: "Galeri Karya",
      gal_title: "Arsip visual studio, prototipe, dan detail material.",
      gal_desc:
        "Klik foto mana saja untuk melihat ukuran penuh di tampilan Lightbox. Gunakan panah kiri/kanan atau tombol Esc untuk menutup.",
      gflt_all: "Semua Foto (6)",
      gflt_work: "Hasil Karya",
      gflt_studio: "Studio & Proses",
      gal1_t: "Sistem UI Koperasi Sinar",
      gal2_t: "Identitas & Kemasan",
      gal3_t: "Potret Studio",
      gal4_t: "Ruang Kerja",
      gal5_t: "Diskusi Wireframe",
      gal6_t: "Palet Warna & Material",
      pkg_eyebrow: "Paket & Penawaran (Contoh)",
      pkg_title: "Pilihan kolaborasi yang jelas sejak awal.",
      pkg_desc:
        "Estimasi biaya dan cakupan berikut adalah contoh simulasi jasa Dimas Ardhana — sesuaikan dengan kebutuhan proyek Anda.",
      pkg1_badge: "Ringkas",
      pkg1_title: "Audit UI & Arah Visual",
      pkg1_note: "Harga contoh · Estimasi 5 hari kerja",
      pkg1_f1: "Tinjauan tampilan & pengalaman layar HP",
      pkg1_f2: "Rekomendasi warna, tipografi & grid",
      pkg1_f3: "1 konsep ulang halaman utama (Figma)",
      pkg2_badge: "Paling Diminati",
      pkg2_title: "Landing Page + Desain Sistem",
      pkg2_note: "Harga contoh · Estimasi 10–14 hari kerja",
      pkg2_f1: "Konsep visual eksklusif & responsif penuh",
      pkg2_f2: "Halaman HTML/CSS/JS ringan siap unggah",
      pkg2_f3: "Optimasi gambar WebP & SEO dasar",
      pkg2_f4: "Panduan penggantian konten lengkap",
      pkg3_badge: "Merek Baru",
      pkg3_title: "Identitas Visual & Kemasan",
      pkg3_note: "Harga contoh · Estimasi 14 hari kerja",
      pkg3_f1: "Logo utama, monogram & aturan pakai",
      pkg3_f2: "Palet warna, tipografi & ikon dasar",
      pkg3_f3: "3 mockup kemasan atau materi cetak",
      pkg_cta: "Tanya Paket Ini",
      testi_eyebrow: "Testimoni (Contoh)",
      testi_title: "Kesan kolaborator & klien",
      t1_quote:
        "“Dimas membantu kami merapikan tampilan dashboard yang tadinya rumit menjadi jauh lebih ringan dipakai tim cabang lewat tablet.”",
      t1_role: "Koordinator Produk · Koperasi Sinar",
      t2_quote:
        "“Pilihan warna dan detail kemasannya terasa berbeda dari kompetitor kami, tapi tetap mudah diproduksi ulang oleh percetakan lokal.”",
      t2_role: "Pendiri · Tanah Liat Coffee",
      t3_quote:
        "“Komunikasi tertulisnya sangat rapi. Setiap tahap revisi selalu disertai alasan desain sehingga keputusan kami jauh lebih cepat.”",
      t3_role: "Co-Founder · Kolektif Senja",
      faq_eyebrow: "FAQ",
      faq_title: "Pertanyaan yang sering diajukan.",
      faq_desc: "Masih ada hal teknis atau jadwal yang ingin dipastikan? Kirim pesan lewat formulir di bawah.",
      q1: "Apa saja materi yang perlu saya siapkan sebelum mulai?",
      a1: "Cukup ringkasan profil, tujuan halaman, daftar layanan atau proyek unggulan, kontak WhatsApp, serta foto pendukung bila tersedia.",
      q2: "Apakah saya bisa bekerja sama jarak jauh dari luar Bandung?",
      a2: "Tentu. Sebagian besar kolaborasi berjalan jarak jauh melalui WhatsApp, tautan pratinjau daring, dan rapat singkat saat menyepakati konsep.",
      q3: "Apakah website mudah diubah sendiri nanti?",
      a3: "Ya. Kode disusun rapi tanpa framework rumit sehingga teks, foto WebP, dan nomor kontak dapat diganti mengikuti panduan teks yang disertakan.",
      q4: "Bagaimana mekanisme revisi selama pengerjaan?",
      a4: "Setiap paket contoh menyertakan sesi revisi minor untuk merapikan teks, gambar, jarak elemen, atau penyesuaian warna aksen sesuai konsep yang disepakati.",
      contact_eyebrow: "Kontak & Kolaborasi",
      contact_title: "Mari bahas proyek atau ide Anda berikutnya.",
      contact_desc: "Isi formulir singkat di samping untuk mengirim draf pesan terstruktur langsung ke WhatsApp.",
      lbl_email: "Email (Contoh)",
      lbl_address: "Studio / Alamat (Contoh)",
      addr_val: "Jl. Ciumbuleuit No. 48, Bandung, Jawa Barat",
      map_btn: "Buka di Google Maps →",
      form_title: "Formulir Pertanyaan via WhatsApp",
      form_desc: "Validasi dilakukan di browser sebelum pesan diteruskan ke WhatsApp.",
      lbl_name: "Nama Lengkap *",
      ph_name: "Contoh: Raka Pratama",
      lbl_femail: "Email / Kontak Balasan *",
      ph_email: "nama@domain.com",
      lbl_service: "Jenis Kebutuhan *",
      opt_choose: "Pilih layanan...",
      opt_lp: "Landing Page & Profil",
      opt_sys: "Sistem Desain UI Modular",
      opt_brand: "Identitas Visual & Kemasan",
      opt_audit: "Audit UI & Konsultasi",
      lbl_timeline: "Target Jadwal",
      ph_timeline: "Contoh: 2 minggu lagi",
      lbl_message: "Ringkasan Proyek *",
      ph_message: "Ceritakan singkat produk, tujuan halaman, atau tautan referensi...",
      form_submit: "Kirim Pesan via WhatsApp →",
      footer_desc:
        "Portofolio pribadi statis satu halaman dengan fokus pada pengalaman web ringan, sistem desain modular, dan identitas visual yang jelas.",
      footer_nav_h: "Navigasi",
      footer_info_h: "Info Demo",
      footer_note:
        "Seluruh angka, klien, paket harga, alamat, dan testimoni merupakan contoh konten untuk demonstrasi.",
      footer_built: "Dibangun dengan HTML5 · CSS3 · Vanilla JS",
      wa_float: "WhatsApp",
      wa_greeting: "Halo Dimas, saya ingin berdiskusi mengenai proyek desain.",
      err_name: "Mohon isi nama lengkap minimal 2 karakter.",
      err_email: "Mohon masukkan alamat email yang valid.",
      err_service: "Pilih salah satu jenis kebutuhan terlebih dahulu.",
      err_message: "Tuliskan ringkasan proyek minimal 12 karakter.",
      form_err_banner: "Periksa kembali kolom yang ditandai sebelum mengirim pesan.",
      form_ok_banner: "Pesan siap dikirim — membuka WhatsApp di tab baru.",
      alt_portrait: "Potret Dimas Ardhana mengenakan kemeja linen hijau hutan di studio kreatif",
      alt_studio: "Ruang kerja studio Dimas Ardhana dengan meja batu kapur dan dinding hijau tua",
      alt_swatches: "Palet material hijau hutan, batu kapur, dan tembaga bersama penggaris dan pensil desain",
      alt_project_ui: "Tampilan laptop dan tablet menunjukkan antarmuka modular hijau hutan dan tembaga",
      alt_project_pack: "Mockup kemasan kertas batu kapur, buku hijau tua, dan aksen tembaga",
      alt_workshop: "Sesi kolaborasi wireframe dan pemilihan palet warna bersama dua rekan tim",
      alt_case: "Pratinjau studi kasus sistem antarmuka Koperasi Sinar",
      alt_video: "Poster video proses kerja di studio Dimas Ardhana",
    },
    en: {
      meta_title: "Dimas Ardhana — Product Designer & Digital Systems",
      meta_desc:
        "Personal portfolio of Dimas Ardhana, digital product designer and visual identity specialist based in Bandung. Focused on modular UI and lightweight front-end.",
      skip_link: "Skip to main content",
      brand_role: "Product Designer",
      nav_home: "Home",
      nav_about: "About",
      nav_skills: "Skills",
      nav_projects: "Projects",
      nav_gallery: "Gallery",
      nav_packages: "Packages",
      nav_contact: "Contact",
      hero_eyebrow: "Bandung, ID · Available Q1 2027 (Example)",
      hero_title:
        'Crafting digital products that feel <span class="accent-word">clear</span>, light, &amp; distinctive.',
      hero_subtitle:
        "I am Dimas Ardhana — a product designer and UI systems specialist helping startups, creative studios, and growing businesses ship sharp, effortless digital experiences.",
      hero_cta_primary: "Start a Conversation",
      hero_cta_secondary: "View Selected Work",
      metric_years: "Experience (Example)",
      metric_projects: "Shipped Projects (Example)",
      metric_clients: "Active Clients (Example)",
      portrait_tag: "UI Systems · Brand · Front-End",
      featured_kicker: "Featured Work · 2026",
      featured_title: "Sinar Cooperative UI System (Example)",
      featured_desc:
        "Streamlining web & tablet reporting flows into 42 consistent modular components.",
      featured_cta: "Read case study →",
      strip_ui: "01 / UI Interface Design",
      strip_sys: "02 / Modular Design Systems",
      strip_brand: "03 / Identity & Packaging",
      strip_fe: "04 / Fast Static Front-End",
      strip_case: "05 / Product Case Study",
      strip_process: "06 / Collaborative Process",
      strip_pkg: "07 / Packages & Inquiries",
      about_eyebrow: "About Me",
      about_title: "Pairing systematic structure with lively visual rhythm.",
      about_p1:
        "Starting from editorial graphic design in Bandung, I expanded into digital product design and lightweight front-end execution. Every choice of color, type, and layout puts clarity first for the reader.",
      about_p2:
        "I regularly work directly with founders, product teams, and engineers to translate early ideas into interactive prototypes, tidy design documentation, and launch-ready pages.",
      val1_title: "Clear & Focused",
      val1_desc: "Every visual piece serves a purpose without decorative clutter slowing down the message.",
      val2_title: "Modular & Scalable",
      val2_desc: "Reusable building blocks make it easy to add campaigns or services later.",
      val3_title: "Fast on Mobile",
      val3_desc: "Lean image weights and comfortable typography tailored to small screens.",
      note_title: "Remote & Studio Collaboration",
      note_desc:
        "Based in Bandung with crisp written updates, structured weekly reviews, and organized handoff files.",
      exp_eyebrow: "Work Experience (Example)",
      exp_title: "Roles & Contributions",
      exp1_role: "Independent Product Designer",
      exp1_desc:
        "Designing landing pages, modular design systems, and brand direction for creative SMEs and startups (Example).",
      exp2_role: "Senior UI Designer · Studio Rangka (Example)",
      exp2_desc:
        "Led shared Figma component libraries across 6 client products and guided front-end handoff.",
      exp3_role: "Graphic & Web Designer · Biro Kalimat (Example)",
      exp3_desc:
        "Produced print campaigns, packaging systems, and static promotional pages with strong typographic discipline.",
      edu_eyebrow: "Education & Certifications (Example)",
      edu_title: "Academic Grounding & Recognition",
      edu1_title: "B.A. Visual Communication Design",
      edu1_desc: "Private University, Bandung (Example) — Editorial design & signage focus.",
      edu2_title: "Web Accessibility Foundations Certificate",
      edu2_desc: "Independent online program (Example) — Color contrast, keyboard navigation, and HTML semantics.",
      edu3_title: "Nusantara Design Showcase — Finalist (Example)",
      edu3_desc: "Eco-friendly packaging identity category for an independent coffee roaster.",
      skills_eyebrow: "Skills & Expertise",
      skills_title: "Blending interface craft, visual systems, and lean code.",
      skills_desc:
        "Every skill is chosen so design decisions stay sharp, accessible, and fast when opened in a real browser.",
      skills_core_heading: "Core Competencies (Example Self-Estimate)",
      skill_1: "UI Interface Design & Responsive Layouts",
      skill_2: "Modular Design Systems & Documentation",
      skill_3: "Visual Identity, Typography & Art Direction",
      skill_4: "HTML5, CSS3 & Vanilla JavaScript",
      tools_heading: "Daily Toolkit",
      tool_figma: "Wireframes, components, prototypes",
      tool_code: "Fast, clean static pages",
      tool_ai: "Vector logos & icon sets",
      tool_qa: "Asset compression & contrast QA",
      srv_eyebrow: "Professional Services",
      srv_title: "Scopes I collaborate on most often.",
      srv1_title: "Landing Page & Profile Design",
      srv1_desc:
        "Single-page promotional structure with clear CTAs, concise copy, and mobile-first optimization.",
      srv1_for: "For: Brands & SMEs",
      srv2_title: "Modular UI Design Systems",
      srv2_desc:
        "Unified color tokens, type scales, buttons, and cards so product teams ship consistently.",
      srv2_for: "For: Product Teams",
      srv3_title: "Visual Identity & Packaging",
      srv3_desc:
        "Logo suites, color palettes, type guidelines, and tactile packaging mockups that anchor brand recall.",
      srv3_for: "For: Studios & F&B",
      proc_eyebrow: "Workflow",
      proc_title: "Five transparent stages from brief to handoff.",
      proc1_t: "Briefing",
      proc1_d: "Aligning goals, audience, required assets, and timeline.",
      proc2_t: "Concept & Sketch",
      proc2_d: "Setting visual direction, section rhythm, and message hierarchy.",
      proc3_t: "Build",
      proc3_d: "Developing responsive interfaces, interactions, and compressed WebP assets.",
      proc4_t: "Review & Refine",
      proc4_d: "Structured feedback rounds to polish copy, palette, and spacing.",
      proc5_t: "Handoff",
      proc5_d: "Upload-ready files accompanied by replacement guides and final checks.",
      proj_eyebrow: "Selected Projects",
      proj_title: "Work spanning interfaces, identity, and team sprints.",
      proj_desc:
        "All metrics, client names, and project outcomes below are illustrative portfolio examples.",
      flt_all: "All",
      flt_ui: "UI & Web",
      flt_brand: "Identity",
      flt_collab: "Workshop",
      cat_ui: "UI & System",
      cat_brand: "Identity",
      cat_collab: "Workshop",
      proj1_title: "Sinar Cooperative — Modular Dashboard (Example)",
      proj1_desc:
        "Simplified daily reporting navigation across desktop & tablet into scannable modular cards.",
      proj1_res: "Lookup time -35%",
      proj2_title: "Tanah Liat Roastery — Identity & Packaging (Example)",
      proj2_desc:
        "Built a recycled paper packaging system, brand handbook, and grounded tactile palette.",
      proj2_res: "12 cohesive SKUs",
      proj3_title: "Content Architecture Sprint — Kolektif Senja (Example)",
      proj3_desc:
        "Facilitated sitemap and paper-wireframe sessions so marketing and design aligned before launch.",
      proj3_res: "Final brief in 4 days",
      lbl_role: "Role",
      lbl_result: "Outcome (Example)",
      case_badge: "Color tokens & grid (Example)",
      case_eyebrow: "Case Study Detail (Example)",
      case_title: "Restructuring the Sinar Cooperative dashboard for desktop & tablet.",
      case_lead:
        "The legacy layout crowded too many tables on one screen, slowing branch coordinators using tablets.",
      case_p1_t: "Challenge",
      case_p1_d: "Flat hierarchy, low button contrast, and inconsistent card sizing across views.",
      case_p2_t: "Approach",
      case_p2_d: "Grouped daily tasks into high-contrast modular blocks with tabular numerals.",
      case_p3_t: "Outcome (Example)",
      case_p3_d: "Internal usability checks noted 35% faster balance summary lookups.",
      case_cta: "Ask About Similar Work",
      client_eyebrow: "Clients & Collaborations (Example)",
      client_title: "Working alongside creative teams & local ventures.",
      client_desc:
        "Below are example collaboration sectors suited for these design services.",
      cl1_sub: "UI Dashboard (Example)",
      cl2_sub: "Packaging Identity (Example)",
      cl3_sub: "UX Workshop (Example)",
      cl4_sub: "Portfolio Web (Example)",
      video_play_label: "Play Reel · YouTube",
      video_title: "Behind the Desk: Modular Workflow (Sample Video)",
      video_desc: "Video embeds only load after clicking play so the page stays lightweight.",
      gal_eyebrow: "Work Gallery",
      gal_title: "Visual archive of studio moments, prototypes, and materials.",
      gal_desc:
        "Click any image to inspect it full-size in the Lightbox. Use left/right arrows or Esc to close.",
      gflt_all: "All Photos (6)",
      gflt_work: "Project Work",
      gflt_studio: "Studio & Process",
      gal1_t: "Sinar Cooperative UI System",
      gal2_t: "Identity & Packaging",
      gal3_t: "Studio Portrait",
      gal4_t: "Workspace Desk",
      gal5_t: "Wireframe Session",
      gal6_t: "Color & Material Study",
      pkg_eyebrow: "Packages & Rates (Example)",
      pkg_title: "Clear collaboration options from day one.",
      pkg_desc:
        "Estimates and scopes below are sample service packages for Dimas Ardhana — customizable to your project.",
      pkg1_badge: "Starter",
      pkg1_title: "UI Audit & Visual Direction",
      pkg1_note: "Example rate · Est. 5 working days",
      pkg1_f1: "Desktop & mobile usability review",
      pkg1_f2: "Palette, typography & grid recommendations",
      pkg1_f3: "1 redesigned hero screen concept (Figma)",
      pkg2_badge: "Most Popular",
      pkg2_title: "Landing Page + UI System",
      pkg2_note: "Example rate · Est. 10–14 working days",
      pkg2_f1: "Tailored visual direction & responsive build",
      pkg2_f2: "Clean upload-ready HTML/CSS/JS package",
      pkg2_f3: "WebP image optimization & core SEO",
      pkg2_f4: "Plain-language content replacement guide",
      pkg3_badge: "New Brand",
      pkg3_title: "Visual Identity & Packaging",
      pkg3_note: "Example rate · Est. 14 working days",
      pkg3_f1: "Primary mark, monogram & usage rules",
      pkg3_f2: "Color system, type pairing & base icons",
      pkg3_f3: "3 packaging or print collateral mockups",
      pkg_cta: "Inquire About Package",
      testi_eyebrow: "Testimonials (Example)",
      testi_title: "Notes from collaborators & clients",
      t1_quote:
        "“Dimas turned a cluttered dashboard into something our branch teams genuinely enjoy opening on tablets every morning.”",
      t1_role: "Product Coordinator · Sinar Cooperative",
      t2_quote:
        "“The palette and packaging details stand out cleanly while remaining practical for local printers to reproduce.”",
      t2_role: "Founder · Tanah Liat Coffee",
      t3_quote:
        "“Crisp written updates every step of the way. Each revision came with clear design reasoning, speeding up sign-off.”",
      t3_role: "Co-Founder · Kolektif Senja",
      faq_eyebrow: "FAQ",
      faq_title: "Frequently asked questions.",
      faq_desc: "Need to verify scope or scheduling? Send a quick note through the form below.",
      q1: "What materials should I prepare before we start?",
      a1: "A brief profile, page goal, list of services or key projects, WhatsApp number, and any photos you already have.",
      q2: "Can we collaborate remotely outside Bandung?",
      a2: "Yes. Most collaborations happen smoothly via WhatsApp, shared preview links, and short alignment calls.",
      q3: "Is the website easy to update later?",
      a3: "Yes. Everything is built cleanly without complex frameworks, so text, WebP photos, and contact links follow the included guide.",
      q4: "How do revisions work?",
      a4: "Each example package includes minor revision rounds for copy edits, image swaps, spacing tweaks, and accent color updates.",
      contact_eyebrow: "Contact & Inquiries",
      contact_title: "Let’s talk about your next project.",
      contact_desc: "Fill out the short form to prepare a structured inquiry directly in WhatsApp.",
      lbl_email: "Email (Example)",
      lbl_address: "Studio / Address (Example)",
      addr_val: "48 Ciumbuleuit St., Bandung, West Java",
      map_btn: "Open in Google Maps →",
      form_title: "WhatsApp Inquiry Form",
      form_desc: "Validated in your browser before handing off to WhatsApp.",
      lbl_name: "Full Name *",
      ph_name: "e.g., Raka Pratama",
      lbl_femail: "Email / Reply Contact *",
      ph_email: "name@domain.com",
      lbl_service: "Project Type *",
      opt_choose: "Select a service...",
      opt_lp: "Landing Page & Profile",
      opt_sys: "Modular UI Design System",
      opt_brand: "Visual Identity & Packaging",
      opt_audit: "UI Audit & Consulting",
      lbl_timeline: "Target Schedule",
      ph_timeline: "e.g., in 2 weeks",
      lbl_message: "Project Summary *",
      ph_message: "Briefly share your product, goal, or reference links...",
      form_submit: "Send via WhatsApp →",
      footer_desc:
        "Lightweight single-page personal portfolio focused on modular design systems, clear visual identity, and fast static builds.",
      footer_nav_h: "Navigation",
      footer_info_h: "Demo Notice",
      footer_note:
        "All metrics, clients, package rates, addresses, and testimonials are sample content for demonstration.",
      footer_built: "Built with HTML5 · CSS3 · Vanilla JS",
      wa_float: "WhatsApp",
      wa_greeting: "Hi Dimas, I would like to discuss a design project.",
      err_name: "Please enter your full name (at least 2 characters).",
      err_email: "Please enter a valid email address.",
      err_service: "Please select a project type first.",
      err_message: "Please write a brief summary (at least 12 characters).",
      form_err_banner: "Please review the highlighted fields before sending.",
      form_ok_banner: "Ready to send — opening WhatsApp in a new tab.",
      alt_portrait: "Portrait of Dimas Ardhana wearing a deep forest linen overshirt in his studio",
      alt_studio: "Dimas Ardhana studio workspace with cool limestone desk and deep forest wall",
      alt_swatches: "Forest green, limestone, and copper material swatches with ruler and pencil",
      alt_project_ui: "Laptop and tablet showing modular forest green and copper UI layouts",
      alt_project_pack: "Limestone paper packaging, forest green notebook, and copper foil strips",
      alt_workshop: "Wireframe collaboration and color swatch discussion with two teammates",
      alt_case: "Case study preview of the Sinar Cooperative interface system",
      alt_video: "Video poster of Dimas Ardhana studio workspace",
    },
  };

  let currentLang = SITE_CONFIG.defaultLang;
  let currentSlide = 0;
  let lbItems = [];
  let lbIndex = 0;

  const q = (sel, root = document) => root.querySelector(sel);
  const qa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function updateWhatsAppLinks() {
    const msg = encodeURIComponent(I18N[currentLang].wa_greeting);
    const waFloat = q("#float-wa-link");
    if (waFloat) {
      waFloat.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`;
    }
  }

  function applyLanguage(lang) {
    currentLang = I18N[lang] ? lang : "id";
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.title = dict.meta_title;

    const metaDesc = q('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.meta_desc);

    qa("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    qa("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    qa("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    qa("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (dict[key] !== undefined) el.setAttribute("alt", dict[key]);
    });

    qa(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateWhatsAppLinks();

    // Sync open lightbox caption if visible
    const lb = q("#lightbox");
    if (lb && lb.classList.contains("is-open") && lbItems[lbIndex]) {
      setLightboxContent(lbItems[lbIndex]);
    }
  }

  /* ---------- Sticky Header & Back-to-Top ---------- */
  const header = q("#site-header");
  const backToTop = q("#back-to-top");

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 16);
    if (backToTop) backToTop.classList.toggle("is-visible", y > 420);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Scrollable Mobile Drawer ---------- */
  const navToggle = q("#nav-toggle");
  const mobileDrawer = q("#mobile-drawer");
  const drawerBackdrop = q("#drawer-backdrop");

  function setDrawerOpen(open) {
    if (!mobileDrawer || !navToggle || !drawerBackdrop) return;
    mobileDrawer.classList.toggle("is-open", open);
    drawerBackdrop.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    drawerBackdrop.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) mobileDrawer.scrollTop = 0;
  }

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });
  }
  if (drawerBackdrop) {
    drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));
  }
  qa("#mobile-drawer a").forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1040 && mobileDrawer && mobileDrawer.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });

  /* ---------- Active Nav Highlight via IntersectionObserver ---------- */
  const sectionIds = [
    "beranda-personal",
    "tentang-saya",
    "keahlian-kompetensi",
    "portofolio-proyek",
    "galeri-karya",
    "paket-penawaran",
    "kontak",
  ];
  const sections = sectionIds.map((id) => q(`#${id}`)).filter(Boolean);
  const navLinks = qa(".nav-link, .mobile-nav-link");

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const href = `#${entry.target.id}`;
            navLinks.forEach((l) => {
              l.classList.toggle("is-active", l.getAttribute("href") === href);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => navObserver.observe(s));
  }

  /* ---------- Scroll Reveal Animations ---------- */
  const revealEls = qa(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Language Switcher ---------- */
  qa(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang") || "id");
    });
  });

  /* ---------- Project Category Filter ---------- */
  const projectBtns = qa("[data-project-filter]");
  const projectCards = qa("#projects-grid .project-card");

  projectBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-project-filter");
      projectBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      projectCards.forEach((card) => {
        const show = cat === "all" || card.getAttribute("data-category") === cat;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* ---------- Gallery Filter & Interactive Lightbox ---------- */
  const galBtns = qa("[data-gallery-filter]");
  const galTiles = qa("#gallery-grid .gal-tile");
  const lightbox = q("#lightbox");
  const lbImg = q("#lb-img");
  const lbTitle = q("#lb-title");
  const lbMeta = q("#lb-meta");
  const lbPrev = q("#lb-prev");
  const lbNext = q("#lb-next");
  const lbClose = q("#lb-close");

  function refreshLightboxItems() {
    lbItems = galTiles.filter((t) => !t.classList.contains("is-hidden"));
  }

  function setLightboxContent(tile) {
    if (!tile || !lbImg || !lbTitle || !lbMeta) return;
    const src = tile.getAttribute("data-src") || "";
    const titleKey = currentLang === "en" ? "data-title-en" : "data-title-id";
    const title = tile.getAttribute(titleKey) || "";
    lbImg.src = src;
    lbImg.alt = title;
    lbTitle.textContent = title;
    lbMeta.textContent = `${tile.getAttribute("data-meta") || ""} · ${lbIndex + 1} / ${lbItems.length}`;
  }

  function openLightbox(tile) {
    refreshLightboxItems();
    const idx = lbItems.indexOf(tile);
    if (idx === -1 || !lightbox) return;
    lbIndex = idx;
    setLightboxContent(tile);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    if (!lbItems.length) return;
    lbIndex = (lbIndex + delta + lbItems.length) % lbItems.length;
    setLightboxContent(lbItems[lbIndex]);
  }

  galBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-gallery-filter");
      galBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      galTiles.forEach((tile) => {
        const show = cat === "all" || tile.getAttribute("data-gal-cat") === cat;
        tile.classList.toggle("is-hidden", !show);
      });
      refreshLightboxItems();
    });
  });

  galTiles.forEach((tile) => {
    tile.addEventListener("click", () => openLightbox(tile));
  });

  if (lbPrev) lbPrev.addEventListener("click", () => stepLightbox(-1));
  if (lbNext) lbNext.addEventListener("click", () => stepLightbox(1));
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && lightbox.classList.contains("is-open")) closeLightbox();
      if (mobileDrawer && mobileDrawer.classList.contains("is-open")) setDrawerOpen(false);
    } else if (lightbox && lightbox.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    }
  });

  /* ---------- Lazy Video Embed (Max 1) ---------- */
  const videoPlayBtn = q("#video-play-btn");
  const videoStage = q("#video-stage");

  if (videoPlayBtn && videoStage) {
    videoPlayBtn.addEventListener("click", () => {
      const iframe = document.createElement("iframe");
      iframe.src = SITE_CONFIG.videoEmbedUrl;
      iframe.title = I18N[currentLang].video_title;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      videoStage.innerHTML = "";
      videoStage.appendChild(iframe);
    });
  }

  /* ---------- Testimonial Slider ---------- */
  const testiTrack = q("#testi-track");
  const testiViewport = q("#testi-viewport");
  const testiDots = qa("#slider-dots .slider-dot");
  const testiPrev = q("#testi-prev");
  const testiNext = q("#testi-next");
  const slideCount = testiDots.length;

  function goToSlide(idx) {
    if (!testiTrack || !slideCount) return;
    currentSlide = (idx + slideCount) % slideCount;
    testiTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    testiDots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === currentSlide);
      dot.setAttribute("aria-selected", String(i === currentSlide));
    });
  }

  if (testiPrev) testiPrev.addEventListener("click", () => goToSlide(currentSlide - 1));
  if (testiNext) testiNext.addEventListener("click", () => goToSlide(currentSlide + 1));
  testiDots.forEach((dot) => {
    dot.addEventListener("click", () => goToSlide(Number(dot.getAttribute("data-slide") || 0)));
  });

  // Basic touch swipe for slider
  if (testiViewport) {
    let startX = 0;
    testiViewport.addEventListener(
      "touchstart",
      (e) => {
        startX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    testiViewport.addEventListener(
      "touchend",
      (e) => {
        const diff = e.changedTouches[0].clientX - startX;
        if (Math.abs(diff) > 45) {
          goToSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1);
        }
      },
      { passive: true }
    );
  }

  /* ---------- FAQ Accordion ---------- */
  qa("#faq-list .faq-item").forEach((item) => {
    const trigger = q(".faq-trigger", item);
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      qa("#faq-list .faq-item").forEach((other) => {
        other.classList.remove("is-open");
        const otherBtn = q(".faq-trigger", other);
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });
      item.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });
  });

  /* ---------- Contact Form Validation → WhatsApp ---------- */
  const form = q("#inquiry-form");
  const formStatus = q("#form-status");

  function setFieldError(fieldName, message) {
    const wrap = q(`[data-field="${fieldName}"]`);
    const errEl = q(`#err-${fieldName}`);
    if (wrap) wrap.classList.toggle("has-error", Boolean(message));
    if (errEl) errEl.textContent = message || "";
  }

  function showFormStatus(type, text) {
    if (!formStatus) return;
    formStatus.className = `form-status is-visible ${type === "ok" ? "is-ok" : "is-err"}`;
    formStatus.textContent = text;
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const dict = I18N[currentLang];
      const nameVal = (q("#f-name")?.value || "").trim();
      const emailVal = (q("#f-email")?.value || "").trim();
      const serviceVal = (q("#f-service")?.value || "").trim();
      const timelineVal = (q("#f-timeline")?.value || "").trim();
      const messageVal = (q("#f-message")?.value || "").trim();

      let valid = true;
      if (nameVal.length < 2) {
        setFieldError("name", dict.err_name);
        valid = false;
      } else {
        setFieldError("name", "");
      }

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
      if (!emailOk) {
        setFieldError("email", dict.err_email);
        valid = false;
      } else {
        setFieldError("email", "");
      }

      if (!serviceVal) {
        setFieldError("service", dict.err_service);
        valid = false;
      } else {
        setFieldError("service", "");
      }

      if (messageVal.length < 12) {
        setFieldError("message", dict.err_message);
        valid = false;
      } else {
        setFieldError("message", "");
      }

      if (!valid) {
        showFormStatus("err", dict.form_err_banner);
        return;
      }

      const lines =
        currentLang === "en"
          ? [
              `Hello ${SITE_CONFIG.brandName},`,
              `Name: ${nameVal}`,
              `Email: ${emailVal}`,
              `Service: ${serviceVal}`,
              timelineVal ? `Target Schedule: ${timelineVal}` : null,
              `Summary: ${messageVal}`,
            ]
          : [
              `Halo ${SITE_CONFIG.brandName},`,
              `Nama: ${nameVal}`,
              `Email: ${emailVal}`,
              `Layanan: ${serviceVal}`,
              timelineVal ? `Target Jadwal: ${timelineVal}` : null,
              `Ringkasan: ${messageVal}`,
            ];

      const waText = encodeURIComponent(lines.filter(Boolean).join("\n"));
      const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${waText}`;

      showFormStatus("ok", dict.form_ok_banner);

      // Launch safely via anchor click (avoids window.open popup blocks inside iframes)
      const link = document.createElement("a");
      link.href = waUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  }

  /* ---------- Init ---------- */
  applyLanguage(currentLang);
  refreshLightboxItems();
})();
