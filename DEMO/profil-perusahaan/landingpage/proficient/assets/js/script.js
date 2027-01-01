/* Vantara Corp — Konfigurasi Utama & Interaksi Statis (Vanilla JS) */
const SITE_CONFIG = {
  brandName: "Vantara Corp",
  whatsappNumber: "6281234567890", // Ganti dengan nomor WhatsApp bisnis tanpa tanda + atau spasi
  email: "halo@vantara-contoh.co.id",
  phoneDisplay: "+62 21 5000 0192 (Contoh)",
  videoEmbedUrl: "https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ?rel=0&autoplay=1", // Ganti dengan URL embed video perusahaan Anda
  mapLinkUrl: "https://maps.google.com/?q=SCBD+Jakarta+Selatan",
  social: {
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    x: "https://x.com"
  }
};

const I18N = {
  id: {
    metaTitle: "Vantara Corp — Konsultan & Rekayasa Fasilitas Terpadu (Demo)",
    metaDesc: "Profil perusahaan Vantara Corp (demo): layanan rekayasa fasilitas, manajemen proyek, standar mutu, portofolio, galeri, dan konsultasi via WhatsApp.",
    skip: "Lewati ke konten utama",
    railLabel: "BAB PROFIL PERUSAHAAN",
    nav: {
      home: "Beranda",
      profile: "Profil",
      services: "Layanan",
      standards: "Keunggulan",
      portfolio: "Portofolio",
      packages: "Penawaran",
      contact: "Kontak"
    },
    hero: {
      eyebrow: "Profil Perusahaan · Jakarta Selatan (Contoh)",
      title: "Merancang ruang dan fasilitas kerja yang tahan uji untuk jangka panjang",
      lead: "Vantara Corp membantu organisasi merencanakan, mengawasi, dan memelihara aset bangunan serta infrastruktur operasional secara terukur, rapi, dan tepat jadwal.",
      ctaPrimary: "Konsultasi via WhatsApp",
      ctaSecondary: "Lihat Portofolio",
      captionLabel: "Kantor Pusat Vantara · Contoh Dokumentasi",
      captionMeta: "Bab 01 / 07",
      m1Val: "14+",
      m1Lab: "Tahun pengalaman (contoh)",
      m2Val: "68",
      m2Lab: "Proyek selesai (contoh)",
      m3Val: "96%",
      m3Lab: "Ketepatan jadwal (contoh)",
      m4Val: "4 Kota",
      m4Lab: "Cakupan operasional (contoh)"
    },
    profile: {
      kicker: "Profil & Sejarah",
      title: "Membangun standar kerja yang konsisten dari perencanaan hingga serah terima",
      desc: "Didirikan sebagai biro konsultan teknis dan tata ruang operasional, Vantara Corp mendampingi perusahaan nasional dalam menata fasilitas yang efisien dan mudah dirawat.",
      imgCapLeft: "Rapat tinjauan gambar kerja dan jadwal proyek",
      imgCapRight: "Contoh dokumentasi",
      p1: "Sejak awal berdiri pada tahun 2012 (data contoh), kami menempatkan kejelasan dokumen teknis, pengawasan lapangan yang disiplin, dan komunikasi terbuka sebagai fondasi setiap kerja sama.",
      p2: "Tim lintas disiplin kami menggabungkan perencana ruang, insinyur struktur, pengelola biaya, dan pengawas operasional agar setiap keputusan lapangan dapat dipertanggungjawabkan secara teknis maupun anggaran.",
      t1Year: "2012 (Contoh)",
      t1Desc: "Mulai beroperasi sebagai konsultan tata ruang dan audit gedung di Jakarta.",
      t2Year: "2018 (Contoh)",
      t2Desc: "Memperluas divisi manajemen konstruksi dan pendampingan proyek multi-lokasi.",
      t3Year: "2024 (Contoh)",
      t3Desc: "Menerapkan standar dokumentasi digital dan evaluasi efisiensi energi bangunan.",
      visionTitle: "Visi",
      visionText: "Menjadi mitra perencanaan dan pengelolaan fasilitas yang tepercaya bagi pertumbuhan industri di Indonesia.",
      missionTitle: "Misi",
      mission1: "Menyajikan kajian teknis yang jernih dan realistis.",
      mission2: "Menjaga mutu pelaksanaan dan ketepatan waktu proyek.",
      mission3: "Mengutamakan keselamatan kerja dan kemudahan perawatan aset.",
      valuesTitle: "Nilai Kerja",
      val1: "Ketepatan — berbasis data ukur dan gambar kerja sah.",
      val2: "Transparansi — laporan progres dan anggaran berkala.",
      val3: "Tanggung jawab — pendampingan hingga masa serah terima.",
      teamTitle: "Tim & Manajemen (Contoh)",
      teamNote: "Nama dan jabatan di bawah ini merupakan data contoh untuk keperluan demo.",
      tm1Role: "Direktur Utama (Contoh)",
      tm1Bio: "Memimpin arah strategis perusahaan serta kemitraan korporasi lintas sektor.",
      tm2Role: "Direktur Rekayasa (Contoh)",
      tm2Bio: "Bertanggung jawab atas kajian teknis, audit struktur, dan standar gambar kerja.",
      tm3Role: "Kepala Manajemen Proyek (Contoh)",
      tm3Bio: "Mengawal penjadwalan, koordinasi kontraktor, dan pelaporan biaya lapangan.",
      tm4Role: "Kepala Mutu & K3 (Contoh)",
      tm4Bio: "Memastikan seluruh aktivitas proyek mematuhi prosedur mutu dan keselamatan."
    },
    services: {
      kicker: "Layanan Utama & Solusi Industri",
      title: "Pendampingan menyeluruh sesuai tahap kebutuhan fasilitas Anda",
      desc: "Setiap layanan disusun dengan ruang lingkup yang jelas, keluaran dokumen terukur, dan alur persetujuan yang mudah dipantau oleh manajemen klien.",
      s1Title: "Perencanaan & Kajian Kelayakan",
      s1Desc: "Survei kondisi eksisting, studi tata ruang, estimasi anggaran awal, dan rekomendasi teknis sebelum pekerjaan fisik dimulai.",
      s1Meta: "Segmen: Kantor, komersial, fasilitas pendidikan · Keluaran: Laporan kajian & gambar pra-rancangan",
      s2Title: "Manajemen Proyek & Konstruksi",
      s2Desc: "Koordinasi jadwal kerja, evaluasi vendor pelaksana, pengawasan kualitas material, serta pelaporan progres mingguan.",
      s2Meta: "Segmen: Pembangunan baru & renovasi skala menengah-besar · Keluaran: Laporan progres & berita acara",
      s3Title: "Audit Gedung & Efisiensi Energi",
      s3Desc: "Pemeriksaan keandalan struktur ringan, sistem pendingin, pencahayaan, dan jalur pemeliharaan untuk menekan biaya operasional.",
      s3Meta: "Segmen: Pengelola gedung, gudang, klinik · Keluaran: Peta temuan & prioritas perbaikan",
      s4Title: "Penataan Ruang Operasional",
      s4Desc: "Optimalisasi alur sirkulasi kerja, pencahayaan alami, akustik ruang rapat, dan penempatan peralatan kerja utama.",
      s4Meta: "Segmen: Studio, kantor pusat, ruang layanan · Keluaran: Denah kerja & spesifikasi material",
      detailTitle: "Detail Alur Kerja",
      detailSub: "Empat tahapan kerja terukur dari konsultasi awal hingga serah terima.",
      pr1Title: "Brief & Survei Awal",
      pr1Desc: "Diskusi sasaran, batas anggaran, dan peninjauan lokasi untuk memetakan kendala nyata.",
      pr2Title: "Kajian & Rencana Teknis",
      pr2Desc: "Penyusunan dokumen kerja, spesifikasi material, dan jadwal pelaksanaan yang disetujui bersama.",
      pr3Title: "Pengawasan & Pelaporan",
      pr3Desc: "Inspeksi berkala di lapangan dengan catatan progres, dokumentasi foto, dan pengendalian mutu.",
      pr4Title: "Evaluasi & Serah Terima",
      pr4Desc: "Pemeriksaan akhir daftar perbaikan sebelum proyek diserahterimakan beserta panduan perawatan.",
      prImgCap: "Tim teknis melakukan inspeksi lapangan proyek",
      prImgMeta: "Contoh dokumentasi",
      sectorTitle: "Solusi Berdasarkan Industri",
      sec1Title: "Perkantoran & Korporasi",
      sec1Desc: "Penataan ruang kerja hibrida, ruang rapat kedap suara, dan renovasi bertahap tanpa menghentikan operasi.",
      sec2Title: "Logistik & Pergudangan",
      sec2Desc: "Pengaturan alur bongkar muat, pencahayaan industri, serta standar keselamatan jalur operasional.",
      sec3Title: "Kesehatan & Pendidikan",
      sec3Desc: "Perencanaan sirkulasi pengunjung, ventilasi yang sehat, dan material yang mudah dibersihkan.",
      sec4Title: "Komersial & Ritel",
      sec4Desc: "Revitalisasi fasad, koridor pengunjung, dan kesiapan utilitas bangunan untuk penyewa jangka panjang.",
      ctaBtn: "Diskusikan Kebutuhan Proyek"
    },
    standards: {
      kicker: "Keunggulan & Standar",
      title: "Disiplin prosedur yang menjaga kepastian mutu di setiap titik kerja",
      desc: "Kami mengutamakan keteraturan dokumentasi dan standar pengawasan yang dapat diperiksa ulang oleh tim internal Anda kapan saja.",
      st1Title: "Dokumentasi Rapi & Terverifikasi",
      st1Desc: "Seluruh gambar kerja, revisi, dan catatan rapat disusun dengan penomoran seragam untuk memudahkan audit internal.",
      st2Title: "Pengendalian Biaya Transparan",
      st2Desc: "Setiap perubahan pekerjaan di lapangan didahului analisis dampak biaya dan jadwal sebelum mendapatkan persetujuan.",
      st3Title: "Fokus Keamanan & Keberlanjutan",
      st3Desc: "Pemilihan material tahan lama dan tata cahaya alami membantu menekan konsumsi energi jangka panjang.",
      certHeading: "Sertifikasi, Legalitas & Pencapaian (Contoh)",
      cert1Name: "NIB & Akta Pendirian Badan Usaha",
      cert1Val: "Terdaftar (Contoh)",
      cert2Name: "Sistem Manajemen Mutu ISO 9001",
      cert2Val: "Simulasi · Contoh",
      cert3Name: "Penerapan Keselamatan & Kesehatan Kerja",
      cert3Val: "Prosedur Internal",
      cert4Name: "Penghargaan Proyek Efisiensi Energi",
      cert4Val: "2024 (Contoh)",
      videoTitle: "Putar Video Profil Perusahaan (Contoh)",
      videoSub: "Klik untuk memuat video embed (hemat bandwidth saat halaman dibuka).",
      videoCapLeft: "Video 01 / 01 · Tautan embed contoh",
      videoCapRight: "Dapat diganti klien"
    },
    portfolio: {
      kicker: "Portofolio, Studi Kasus & Galeri",
      title: "Dokumentasi pilihan dari proses kerja dan hasil ruang yang kami dampingi",
      desc: "Seluruh angka, nama klien, dan dokumentasi di bawah merupakan contoh representasi untuk demo profil perusahaan.",
      caseEyebrow: "Studi Kasus Unggulan · Contoh",
      caseTitle: "Paviliun Komersial Surya Barat",
      caseDesc: "Latar masalah: koridor bangunan mengalami panas berlebih dan biaya pendinginan tinggi. Pendekatan: pemasangan sirip terakota vertikal, optimasi skylight alami, dan penataan ulang sirkulasi udara.",
      caseRoleLabel: "PERAN KAMI",
      caseRoleVal: "Perencanaan & Pengawasan Teknis",
      caseTimeLabel: "DURASI (CONTOH)",
      caseTimeVal: "8 Bulan Kalender",
      caseScopeLabel: "SKALA (CONTOH)",
      caseScopeVal: "4.200 m² Area Terpadu",
      caseResultLabel: "HASIL (CONTOH)",
      caseResultVal: "Penurunan beban panas terukur ±24%",
      galleryTitle: "Galeri Dokumentasi (6 Foto Unik)",
      galleryHint: "Klik foto untuk membuka tampilan penuh (Lightbox).",
      clientsTitle: "Klien & Mitra Kerja Sama (Contoh)",
      cl1Name: "PT Samudra Logistik (Contoh)",
      cl1Type: "Audit & Renovasi Gudang",
      cl2Name: "Sentra Medika Nusantara (Contoh)",
      cl2Type: "Tata Ruang Klinik",
      cl3Name: "Arunika Properti (Contoh)",
      cl3Type: "Manajemen Proyek Komersial",
      cl4Name: "Karya Pangan Mandiri (Contoh)",
      cl4Type: "Pengawasan Fasilitas Produksi"
    },
    packages: {
      kicker: "Paket Layanan, Testimoni & FAQ",
      title: "Pilihan skema pendampingan yang fleksibel sesuai skala proyek",
      desc: "Harga dan cakupan di bawah adalah contoh penawaran layanan Vantara Corp untuk memudahkan calon mitra memahami opsi kerja sama.",
      pk1Name: "Kajian Awal",
      pk1Price: "Mulai Rp18 jt*",
      pk1Desc: "Cocok untuk survei awal dan pemetaan kebutuhan sebelum renovasi.",
      pk1Items: [
        "Kunjungan survei & pengukuran lokasi",
        "Laporan kondisi eksisting ringkas",
        "Estimasi biaya kasar & jadwal",
        "1x sesi pemaparan dengan manajemen"
      ],
      pk2Name: "Pendampingan Terpadu",
      pk2Price: "Mulai Rp45 jt*",
      pk2Desc: "Skema utama untuk perencanaan teknis hingga pengawasan berkala.",
      pk2Items: [
        "Seluruh cakupan paket Kajian Awal",
        "Dokumen teknis & spesifikasi material",
        "Pengawasan lapangan & laporan mingguan",
        "Evaluasi mutu sebelum serah terima"
      ],
      pk3Name: "Kontrak Korporasi",
      pk3Price: "Berdasarkan Proposal",
      pk3Desc: "Untuk kebutuhan multi-lokasi, audit berkala, atau proyek skala besar.",
      pk3Items: [
        "Tim proyek khusus sesuai kebutuhan",
        "Jadwal inspeksi lintas lokasi",
        "Pengendalian biaya & risiko terpadu",
        "Pelaporan eksekutif bulanan"
      ],
      pkCta: "Tanyakan Skema Ini",
      pkDisclaimer: "*Seluruh angka biaya di atas hanya contoh ilustratif untuk demo profil perusahaan Vantara Corp dan dapat disesuaikan dengan luas serta kompleksitas proyek.",
      testiKicker: "Testimoni Klien · Contoh",
      testiPrev: "Testimoni sebelumnya",
      testiNext: "Testimoni berikutnya",
      faqTitle: "Pertanyaan yang Sering Diajukan",
      faqDesc: "Ringkasan jawaban terkait proses konsultasi, jadwal, dan cakupan kerja sama."
    },
    contact: {
      kicker: "Kontak & Lokasi",
      title: "Mulai diskusi proyek Anda bersama tim Vantara Corp",
      desc: "Kirim ringkasan kebutuhan melalui formulir ini. Pesan akan divalidasi lalu diteruskan langsung ke WhatsApp resmi kami.",
      lblWa: "WHATSAPP",
      lblEmail: "EMAIL",
      lblAddr: "ALAMAT (CONTOH)",
      addrText: "Menara Vantara Lt. 12, Kawasan Niaga Terpadu (SCBD), Jakarta Selatan 12190 — Alamat contoh demo.",
      lblHours: "JAM KERJA",
      hoursText: "Senin – Jumat · 08.30 – 17.30 WIB",
      mapNote: "Contoh lokasi di Jakarta Selatan",
      mapOpen: "Buka di Google Maps",
      formTitle: "Formulir Pertanyaan via WhatsApp",
      fName: "Nama Lengkap *",
      fNamePh: "Contoh: Budi Santoso",
      fCompany: "Perusahaan / Instansi",
      fCompanyPh: "Contoh: PT Nusantara Jaya",
      fPhone: "Nomor WhatsApp / Telepon *",
      fPhonePh: "Contoh: 081234567890",
      fTopic: "Kebutuhan Layanan",
      fTopicOpts: [
        "Perencanaan & Kajian Kelayakan",
        "Manajemen Proyek & Konstruksi",
        "Audit Gedung & Efisiensi Energi",
        "Penataan Ruang Operasional",
        "Kerja Sama Multi-Lokasi"
      ],
      fMsg: "Ringkasan Kebutuhan *",
      fMsgPh: "Jelaskan lokasi, jenis bangunan, dan target waktu proyek Anda...",
      fSubmit: "Kirim via WhatsApp",
      fNote: "Formulir divalidasi di browser dan diteruskan langsung ke WhatsApp tanpa menyimpan data di server.",
      errName: "Mohon isi nama lengkap (minimal 2 karakter).",
      errPhone: "Mohon masukkan nomor telepon/WhatsApp yang valid (8–15 digit).",
      errMsg: "Mohon tuliskan ringkasan kebutuhan Anda (minimal 10 karakter).",
      okMsg: "Validasi berhasil. Membuka WhatsApp dengan pesan Anda..."
    },
    footer: {
      desc: "Vantara Corp — Profil perusahaan demo untuk kategori rekayasa fasilitas, perencanaan ruang, dan manajemen proyek terpadu.",
      colNav: "NAVIGASI",
      colLegal: "INFORMASI DEMO",
      demoNote1: "Konten angka, testimoni, legalitas, dan harga paket layanan ditandai sebagai contoh.",
      demoNote2: "Website statis satu halaman · 2 bahasa (ID/EN).",
      copy: "© 2026 Vantara Corp (Demo). Hak cipta dilindungi."
    },
    fabWa: "WhatsApp",
    backTop: "Kembali ke atas",
    lightboxClose: "Tutup",
    lightboxPrev: "Foto sebelumnya",
    lightboxNext: "Foto berikutnya",
    gallery: [
      {
        title: "Fasad Kantor Pusat Vantara",
        cat: "Arsitektur & Fasad",
        desc: "Kombinasi kisi terakota, batu travertine warna pasir, dan rangka baja zaitun gelap untuk menekan panas matahari langsung.",
        alt: "Bangunan kantor pusat modern dengan kisi terakota, batu pasir travertine, dan rangka zaitun gelap"
      },
      {
        title: "Sesi Tinjauan Rencana Kerja",
        cat: "Manajemen & Tim",
        desc: "Koordinasi lintas disiplin antara direksi, perencana ruang, dan tim teknik sebelum tahap pelaksanaan dimulai.",
        alt: "Tim manajemen berdiskusi meninjau gambar cetak biru di meja batu pasir"
      },
      {
        title: "Inspeksi Struktur Lapangan",
        cat: "Pengawasan Proyek",
        desc: "Pemeriksaan berkala sambungan struktur kayu-beton dan standar keselamatan kerja di lokasi pembangunan.",
        alt: "Dua insinyur memeriksa struktur bangunan beton dan kayu di lapangan"
      },
      {
        title: "Studio Operasi & Rekayasa",
        cat: "Ruang Kerja",
        desc: "Pusat penyusunan dokumen teknis dan kontrol mutu proyek dengan pencahayaan alami yang terukur.",
        alt: "Interior studio rekayasa minimalis dengan rak baja zaitun dan panel akustik terakota"
      },
      {
        title: "Koridor Paviliun Surya Barat",
        cat: "Portofolio Utama",
        desc: "Koridor komersial bertinggi ganda yang memadukan sirip tanah liat terakota dan rangka atap baja zaitun.",
        alt: "Koridor paviliun komersial dengan pilar batu pasir dan sirip terakota vertikal"
      },
      {
        title: "Paviliun Pertemuan Mitra",
        cat: "Kolaborasi & Mitra",
        desc: "Area diskusi terbuka dengan dinding roster terakota yang tenang untuk rapat koordinasi bersama klien.",
        alt: "Paviliun rapat halaman dengan dinding roster terakota dan kursi zaitun gelap"
      }
    ],
    testimonials: [
      {
        quote: "“Laporan mingguan dari tim Vantara membuat direksi kami mudah memantau perkembangan renovasi tanpa harus turun ke lapangan setiap hari. Hasil akhir selesai sesuai jadwal yang disepakati.”",
        name: "Hendra Wijaya (Contoh)",
        role: "Manajer Umum · PT Samudra Logistik (Contoh)"
      },
      {
        quote: "“Audit tata ruang dan rekomendasi pencahayaan alami yang mereka susun membantu kami menekan konsumsi listrik ruang tunggu secara nyata pada enam bulan pertama.”",
        name: "dr. Nadia Kusuma (Contoh)",
        role: "Kepala Operasional · Sentra Medika Nusantara (Contoh)"
      },
      {
        quote: "“Pendekatan komunikasinya tenang, rapi, dan berbasis data ukur. Setiap revisi pekerjaan selalu disertai rincian dampak biaya yang jelas.”",
        name: "Raka Pratama (Contoh)",
        role: "Direktur Pengembangan · Arunika Properti (Contoh)"
      }
    ],
    faqs: [
      {
        q: "Apakah konsultasi awal dikenakan biaya?",
        a: "Diskusi kebutuhan awal melalui WhatsApp atau pertemuan daring singkat tidak dipungut biaya. Survei lapangan teknis dijadwalkan setelah ruang lingkup disepakati."
      },
      {
        q: "Apakah Vantara Corp melayani proyek di luar Jakarta?",
        a: "Ya. Tim kami menangani pendampingan proyek di beberapa kota besar dengan kombinasi kunjungan inspeksi terjadwal dan pelaporan daring berkala."
      },
      {
        q: "Bagaimana cara kerja pengiriman formulir di halaman ini?",
        a: "Setelah Anda menekan tombol kirim, data diperiksa di browser lalu disusun otomatis menjadi pesan WhatsApp agar Anda dapat langsung berdiskusi dengan tim kami."
      },
      {
        q: "Berapa lama estimasi penyusunan kajian awal?",
        a: "Untuk bangunan kantor atau komersial skala kecil hingga menengah, laporan kajian awal umumnya selesai dalam 10 hingga 21 hari kerja setelah survei lokasi."
      },
      {
        q: "Bisakah paket layanan disesuaikan dengan anggaran perusahaan?",
        a: "Bisa. Cakupan layanan dapat dibagi per tahap agar investasi sesuai prioritas operasional perusahaan Anda."
      }
    ]
  },
  en: {
    metaTitle: "Vantara Corp — Integrated Facility & Engineering Consultancy (Demo)",
    metaDesc: "Vantara Corp demo corporate profile: facility engineering, project management, quality standards, portfolio, Lightbox gallery, and WhatsApp consultation.",
    skip: "Skip to main content",
    railLabel: "CORPORATE CHAPTERS",
    nav: {
      home: "Home",
      profile: "Profile",
      services: "Services",
      standards: "Standards",
      portfolio: "Portfolio",
      packages: "Packages",
      contact: "Contact"
    },
    hero: {
      eyebrow: "Corporate Profile · South Jakarta (Example)",
      title: "Designing workspaces and facilities built to endure long-term operations",
      lead: "Vantara Corp helps organizations plan, supervise, and maintain commercial buildings and operational infrastructure with clarity, discipline, and schedule reliability.",
      ctaPrimary: "Consult via WhatsApp",
      ctaSecondary: "Explore Portfolio",
      captionLabel: "Vantara Headquarters · Sample Documentation",
      captionMeta: "Chapter 01 / 07",
      m1Val: "14+",
      m1Lab: "Years of experience (example)",
      m2Val: "68",
      m2Lab: "Completed projects (example)",
      m3Val: "96%",
      m3Lab: "On-schedule delivery (example)",
      m4Val: "4 Cities",
      m4Lab: "Operational reach (example)"
    },
    profile: {
      kicker: "Profile & History",
      title: "Consistent execution standards from early planning to handover",
      desc: "Established as a technical and operational space consultancy, Vantara Corp supports organizations in building facilities that are efficient and straightforward to maintain.",
      imgCapLeft: "Executive drawing and project schedule review",
      imgCapRight: "Sample documentation",
      p1: "Since our founding in 2012 (example data), we have anchored every engagement on unambiguous technical documentation, disciplined field supervision, and transparent communication.",
      p2: "Our multidisciplinary team unites spatial planners, structural advisors, cost controllers, and site supervisors so every decision stays accountable technically and financially.",
      t1Year: "2012 (Example)",
      t1Desc: "Began operating as a workspace consultancy and building audit firm in Jakarta.",
      t2Year: "2018 (Example)",
      t2Desc: "Expanded into construction management and multi-site project supervision.",
      t3Year: "2024 (Example)",
      t3Desc: "Adopted structured digital documentation and energy-efficiency assessment standards.",
      visionTitle: "Vision",
      visionText: "To be the trusted facility planning and management partner supporting sustainable enterprise growth in Indonesia.",
      missionTitle: "Mission",
      mission1: "Deliver clear, realistic technical assessments.",
      mission2: "Protect execution quality and agreed project timelines.",
      mission3: "Prioritize site safety and long-term asset maintainability.",
      valuesTitle: "Core Values",
      val1: "Precision — grounded in measured site data and verified drawings.",
      val2: "Transparency — regular progress and budget updates.",
      val3: "Accountability — steady guidance through final handover.",
      teamTitle: "Leadership & Team (Example)",
      teamNote: "Names and titles below are illustrative examples for demo purposes.",
      tm1Role: "Managing Director (Example)",
      tm1Bio: "Leads strategic direction and cross-sector corporate partnerships.",
      tm2Role: "Engineering Director (Example)",
      tm2Bio: "Oversees technical studies, structural audits, and drafting standards.",
      tm3Role: "Head of Project Management (Example)",
      tm3Bio: "Coordinates timelines, contractor reviews, and field cost reporting.",
      tm4Role: "Head of Quality & HSE (Example)",
      tm4Bio: "Ensures every project complies with quality assurance and safety procedures."
    },
    services: {
      kicker: "Core Services & Industry Solutions",
      title: "Structured support tailored to every phase of your facility",
      desc: "Each service line carries a defined scope, measurable deliverables, and straightforward review gates for client leadership.",
      s1Title: "Planning & Feasibility Studies",
      s1Desc: "Existing-condition surveys, spatial zoning studies, preliminary cost estimates, and technical recommendations prior to construction.",
      s1Meta: "Sectors: Offices, commercial, education · Output: Feasibility report & concept drawings",
      s2Title: "Project & Construction Management",
      s2Desc: "Schedule coordination, contractor evaluation, material quality checks, and structured weekly progress reporting.",
      s2Meta: "Sectors: New builds & mid-to-large renovations · Output: Progress reports & handover records",
      s3Title: "Building Audits & Energy Efficiency",
      s3Desc: "Review of structural condition, HVAC systems, daylighting, and maintenance access to lower ongoing operating costs.",
      s3Meta: "Sectors: Building operators, warehouses, clinics · Output: Findings map & upgrade priorities",
      s4Title: "Operational Workspace Design",
      s4Desc: "Refining staff circulation, natural light distribution, meeting room acoustics, and core equipment layout.",
      s4Meta: "Sectors: Studios, headquarters, service halls · Output: Working layouts & material specs",
      detailTitle: "Workflow Details",
      detailSub: "Four measurable delivery stages from discovery to final handover.",
      pr1Title: "Brief & Site Survey",
      pr1Desc: "Aligning goals, budget limits, and physical site inspections to map real constraints.",
      pr2Title: "Technical Plan & Specs",
      pr2Desc: "Preparing working drawings, material specifications, and an agreed delivery schedule.",
      pr3Title: "Supervision & Reporting",
      pr3Desc: "Periodic field inspections with progress logs, photo records, and quality controls.",
      pr4Title: "Review & Handover",
      pr4Desc: "Final punch-list clearance prior to handover alongside practical maintenance notes.",
      prImgCap: "Technical team inspecting active timber-concrete structure",
      prImgMeta: "Sample documentation",
      sectorTitle: "Solutions by Industry",
      sec1Title: "Corporate Offices",
      sec1Desc: "Hybrid workplace planning, acoustic meeting rooms, and phased renovations without halting operations.",
      sec2Title: "Logistics & Warehousing",
      sec2Desc: "Loading-bay flow, industrial lighting upgrades, and clear operational safety pathways.",
      sec3Title: "Healthcare & Education",
      sec3Desc: "Visitor circulation planning, healthy ventilation, and durable easy-to-clean finishes.",
      sec4Title: "Commercial & Retail",
      sec4Desc: "Facade revitalization, guest corridors, and reliable utility readiness for long-term tenants.",
      ctaBtn: "Discuss Your Project"
    },
    standards: {
      kicker: "Strengths & Standards",
      title: "Disciplined procedures that safeguard quality across every milestone",
      desc: "We prioritize organized documentation and verifiable inspection routines that your internal teams can review at any time.",
      st1Title: "Structured, Auditable Records",
      st1Desc: "Every working drawing, revision, and meeting log follows uniform indexing for effortless internal audits.",
      st2Title: "Transparent Cost Control",
      st2Desc: "Every proposed field change includes a clear cost and schedule impact assessment prior to sign-off.",
      st3Title: "Safety & Longevity First",
      st3Desc: "Durable materials and daylight planning help lower energy consumption across the facility lifecycle.",
      certHeading: "Certifications, Legalities & Recognition (Example)",
      cert1Name: "Business Registration & Deed of Incorporation",
      cert1Val: "Registered (Example)",
      cert2Name: "ISO 9001 Quality Management System",
      cert2Val: "Simulated · Example",
      cert3Name: "Occupational Health & Safety Procedures",
      cert3Val: "Internal Standard",
      cert4Name: "Energy-Efficient Facility Recognition",
      cert4Val: "2024 (Example)",
      videoTitle: "Play Corporate Profile Video (Example)",
      videoSub: "Click to load the embedded video (saves bandwidth on initial page load).",
      videoCapLeft: "Video 01 / 01 · Sample embed link",
      videoCapRight: "Client-replaceable"
    },
    portfolio: {
      kicker: "Portfolio, Case Study & Gallery",
      title: "Selected documentation of our planning work and built environments",
      desc: "All figures, client names, and project notes below serve as illustrative demo content for the corporate profile.",
      caseEyebrow: "Featured Case Study · Example",
      caseTitle: "Surya Barat Commercial Pavilion",
      caseDesc: "Challenge: excessive solar heat gain and elevated cooling loads across main corridors. Approach: vertical terracotta shading fins, calibrated skylighting, and improved cross-ventilation.",
      caseRoleLabel: "OUR ROLE",
      caseRoleVal: "Technical Planning & Supervision",
      caseTimeLabel: "DURATION (EXAMPLE)",
      caseTimeVal: "8 Calendar Months",
      caseScopeLabel: "SCALE (EXAMPLE)",
      caseScopeVal: "4,200 m² Integrated Area",
      caseResultLabel: "OUTCOME (EXAMPLE)",
      caseResultVal: "Estimated ±24% cooling load drop",
      galleryTitle: "Documentation Gallery (6 Unique Photos)",
      galleryHint: "Select any photograph to open the full-screen Lightbox.",
      clientsTitle: "Clients & Partners (Example)",
      cl1Name: "PT Samudra Logistik (Example)",
      cl1Type: "Warehouse Audit & Renovation",
      cl2Name: "Sentra Medika Nusantara (Example)",
      cl2Type: "Clinic Spatial Planning",
      cl3Name: "Arunika Properti (Example)",
      cl3Type: "Commercial Project Management",
      cl4Name: "Karya Pangan Mandiri (Example)",
      cl4Type: "Production Facility Supervision"
    },
    packages: {
      kicker: "Service Packages, Testimonials & FAQ",
      title: "Flexible engagement models aligned with your project scale",
      desc: "Prices and scopes below are illustrative service packages for Vantara Corp to help prospective partners compare collaboration tiers.",
      pk1Name: "Initial Assessment",
      pk1Price: "From IDR 18M*",
      pk1Desc: "Ideal for early site surveys and renovation scoping.",
      pk1Items: [
        "Site survey and baseline measurement",
        "Concise existing-condition report",
        "Preliminary budget and timeline range",
        "1x management briefing session"
      ],
      pk2Name: "Integrated Advisory",
      pk2Price: "From IDR 45M*",
      pk2Desc: "Primary tier covering technical planning through field supervision.",
      pk2Items: [
        "Everything in Initial Assessment",
        "Technical drawings & material specs",
        "Site supervision & weekly reports",
        "Final quality review prior to handover"
      ],
      pk3Name: "Corporate Retainer",
      pk3Price: "Custom Proposal",
      pk3Desc: "Built for multi-site audits, ongoing oversight, or large developments.",
      pk3Items: [
        "Dedicated multidisciplinary team",
        "Scheduled cross-site inspections",
        "Unified cost and risk tracking",
        "Monthly executive reporting"
      ],
      pkCta: "Inquire About This Tier",
      pkDisclaimer: "*All fees shown above are illustrative examples for the Vantara Corp demo and depend on site area and project complexity.",
      testiKicker: "Client Testimonials · Example",
      testiPrev: "Previous testimonial",
      testiNext: "Next testimonial",
      faqTitle: "Frequently Asked Questions",
      faqDesc: "Key answers regarding consultations, timelines, and engagement scope."
    },
    contact: {
      kicker: "Contact & Location",
      title: "Start a project conversation with Vantara Corp",
      desc: "Submit a brief outline below. Your inquiry is validated in the browser and forwarded directly to our WhatsApp.",
      lblWa: "WHATSAPP",
      lblEmail: "EMAIL",
      lblAddr: "ADDRESS (EXAMPLE)",
      addrText: "Vantara Tower Fl. 12, SCBD Business District, South Jakarta 12190 — Demo placeholder address.",
      lblHours: "OFFICE HOURS",
      hoursText: "Monday – Friday · 08:30 – 17:30 WIB",
      mapNote: "Sample location in South Jakarta",
      mapOpen: "Open in Google Maps",
      formTitle: "WhatsApp Inquiry Form",
      fName: "Full Name *",
      fNamePh: "Example: Daniel Hartono",
      fCompany: "Company / Organization",
      fCompanyPh: "Example: Nusantara Group",
      fPhone: "WhatsApp / Phone Number *",
      fPhonePh: "Example: +6281234567890",
      fTopic: "Service Needed",
      fTopicOpts: [
        "Planning & Feasibility Studies",
        "Project & Construction Management",
        "Building Audits & Energy Efficiency",
        "Operational Workspace Design",
        "Multi-Site Advisory"
      ],
      fMsg: "Project Summary *",
      fMsgPh: "Share your location, facility type, and target timeline...",
      fSubmit: "Send via WhatsApp",
      fNote: "Inputs are validated client-side and routed directly to WhatsApp without storing data on a server.",
      errName: "Please enter your full name (at least 2 characters).",
      errPhone: "Please enter a valid phone/WhatsApp number (8–15 digits).",
      errMsg: "Please provide a short project summary (at least 10 characters).",
      okMsg: "Validation passed. Opening WhatsApp with your message..."
    },
    footer: {
      desc: "Vantara Corp — Demo corporate profile website for facility engineering, workspace planning, and integrated project management.",
      colNav: "NAVIGATION",
      colLegal: "DEMO NOTICE",
      demoNote1: "Figures, testimonials, legalities, and service package pricing are clearly marked as examples.",
      demoNote2: "Single-page static website · Bilingual (ID/EN).",
      copy: "© 2026 Vantara Corp (Demo). All rights reserved."
    },
    fabWa: "WhatsApp",
    backTop: "Back to top",
    lightboxClose: "Close",
    lightboxPrev: "Previous photo",
    lightboxNext: "Next photo",
    gallery: [
      {
        title: "Vantara Headquarters Facade",
        cat: "Architecture & Facade",
        desc: "Terracotta brick louvers, honed travertine stone, and dark olive steel framing mitigate direct afternoon solar load.",
        alt: "Contemporary headquarters facade featuring terracotta louvers, sand travertine stone, and dark olive frames"
      },
      {
        title: "Project Blueprint Review",
        cat: "Management & Team",
        desc: "Cross-disciplinary alignment among executives, spatial planners, and engineers prior to site execution.",
        alt: "Corporate leadership reviewing blueprints around a pale sandstone conference table"
      },
      {
        title: "On-Site Structural Inspection",
        cat: "Project Supervision",
        desc: "Routine inspections verifying timber-concrete joints and active safety compliance on site.",
        alt: "Two project engineers inspecting a sustainable timber and concrete structure under construction"
      },
      {
        title: "Operations & Engineering Studio",
        cat: "Workspace",
        desc: "Central hub for technical documentation and quality tracking illuminated by calibrated natural light.",
        alt: "Minimalist engineering design studio with dark olive steel shelving and terracotta acoustic walls"
      },
      {
        title: "Surya Barat Pavilion Corridor",
        cat: "Featured Portfolio",
        desc: "Double-height commercial walkway pairing vertical terracotta fins with dark olive roof trusses.",
        alt: "Soaring commercial pavilion corridor lined with pale sandstone columns and terracotta clay fins"
      },
      {
        title: "Partner Courtyard Pavilion",
        cat: "Client Collaboration",
        desc: "Calm open-air meeting pavilion framed by terracotta breeze-block screens for client briefings.",
        alt: "Corporate courtyard meeting pavilion with terracotta breeze blocks and dark olive seating"
      }
    ],
    testimonials: [
      {
        quote: "“Vantara’s weekly reports kept our leadership informed throughout the renovation without daily site visits. Final delivery closed right on the agreed schedule.”",
        name: "Hendra Wijaya (Example)",
        role: "General Manager · PT Samudra Logistik (Example)"
      },
      {
        quote: "“Their lighting and spatial audit helped reduce electricity use across our main waiting lounge measurably within the first six months.”",
        name: "Dr. Nadia Kusuma (Example)",
        role: "Operations Lead · Sentra Medika Nusantara (Example)"
      },
      {
        quote: "“Calm, structured, and grounded in site measurements. Every scope revision came with a clear cost impact summary before we approved it.”",
        name: "Raka Pratama (Example)",
        role: "Development Director · Arunika Properti (Example)"
      }
    ],
    faqs: [
      {
        q: "Is the initial consultation free of charge?",
        a: "Yes. Initial scoping via WhatsApp or a brief online call is complimentary. Technical site surveys are scheduled once the scope is agreed."
      },
      {
        q: "Does Vantara Corp handle projects outside Jakarta?",
        a: "Yes. Our team manages engagements across major cities combining scheduled site inspections with regular online progress reporting."
      },
      {
        q: "How does the inquiry form work on this static site?",
        a: "When you submit, inputs are validated in your browser and formatted directly into a WhatsApp message so you can speak with our team right away."
      },
      {
        q: "How long does an initial feasibility study take?",
        a: "For small-to-medium office or commercial buildings, initial study reports typically finish within 10 to 21 working days after the site survey."
      },
      {
        q: "Can service packages be adjusted to our budget?",
        a: "Yes. Scopes can be phased step by step so investments match your operational priorities."
      }
    ]
  }
};

document.documentElement.classList.add("js-ready");

let currentLang = "id";
try {
  const saved = localStorage.getItem("vantara_lang");
  if (saved === "en" || saved === "id") currentLang = saved;
} catch (e) {}

let activeTestimonial = 0;
let activeLightbox = 0;
let lastFocusedBeforeLightbox = null;

function getByPath(obj, path) {
  return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

function waLink(text) {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

function renderDynamicCollections(lang) {
  const dict = I18N[lang];

  // Gallery cards
  document.querySelectorAll("[data-gallery-index]").forEach((card) => {
    const idx = Number(card.dataset.galleryIndex);
    const item = dict.gallery[idx];
    if (!item) return;
    const img = card.querySelector("img");
    const cat = card.querySelector("[data-g-cat]");
    const title = card.querySelector("[data-g-title]");
    const desc = card.querySelector("[data-g-desc]");
    if (img) img.alt = item.alt;
    if (cat) cat.textContent = item.cat;
    if (title) title.textContent = item.title;
    if (desc) desc.textContent = item.desc;
  });

  // Also sync reused content photo alt texts
  const heroImg = document.getElementById("hero-main-img");
  if (heroImg) heroImg.alt = dict.gallery[0].alt;
  const profileImg = document.getElementById("profile-main-img");
  if (profileImg) profileImg.alt = dict.gallery[1].alt;
  const processImg = document.getElementById("process-main-img");
  if (processImg) processImg.alt = dict.gallery[2].alt;
  const videoPoster = document.getElementById("video-poster-img");
  if (videoPoster) videoPoster.alt = dict.gallery[3].alt;
  const caseImg = document.getElementById("case-main-img");
  if (caseImg) caseImg.alt = dict.gallery[4].alt;

  // Package lists
  [1, 2, 3].forEach((n) => {
    const ul = document.getElementById(`pk${n}-items`);
    if (ul) {
      ul.innerHTML = "";
      dict.packages[`pk${n}Items`].forEach((line) => {
        const li = document.createElement("li");
        li.textContent = line;
        ul.appendChild(li);
      });
    }
  });

  // Contact topic select options
  const topicSel = document.getElementById("f-topic");
  if (topicSel) {
    const prevIdx = topicSel.selectedIndex >= 0 ? topicSel.selectedIndex : 0;
    topicSel.innerHTML = "";
    dict.contact.fTopicOpts.forEach((opt) => {
      const o = document.createElement("option");
      o.value = opt;
      o.textContent = opt;
      topicSel.appendChild(o);
    });
    topicSel.selectedIndex = Math.min(prevIdx, topicSel.options.length - 1);
  }

  // Testimonial slides & dots
  const track = document.getElementById("testimonial-track");
  const dotsWrap = document.getElementById("testimonial-dots");
  if (track && dotsWrap) {
    track.innerHTML = "";
    dotsWrap.innerHTML = "";
    dict.testimonials.forEach((t, i) => {
      const slide = document.createElement("div");
      slide.className = "testimonial-slide";
      const q = document.createElement("p");
      q.className = "testimonial-quote";
      q.textContent = t.quote;
      const author = document.createElement("div");
      author.className = "testimonial-author";
      const strong = document.createElement("strong");
      strong.textContent = t.name;
      const span = document.createElement("span");
      span.textContent = t.role;
      author.appendChild(strong);
      author.appendChild(span);
      slide.appendChild(q);
      slide.appendChild(author);
      track.appendChild(slide);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `slider-dot${i === activeTestimonial ? " is-active" : ""}`;
      dot.setAttribute("aria-label", `${lang === "id" ? "Slide testimoni" : "Testimonial slide"} ${i + 1}`);
      dot.addEventListener("click", () => goToTestimonial(i));
      dotsWrap.appendChild(dot);
    });
    updateTestimonialPosition();
  }

  // FAQ Accordion
  const faqList = document.getElementById("faq-list");
  if (faqList) {
    faqList.innerHTML = "";
    dict.faqs.forEach((item, i) => {
      const wrap = document.createElement("div");
      wrap.className = `faq-item${i === 0 ? " is-open" : ""}`;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "faq-trigger";
      btn.setAttribute("aria-expanded", i === 0 ? "true" : "false");
      btn.setAttribute("aria-controls", `faq-panel-${i}`);
      const qText = document.createElement("span");
      qText.textContent = item.q;
      const icon = document.createElement("span");
      icon.setAttribute("aria-hidden", "true");
      icon.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';
      btn.appendChild(qText);
      btn.appendChild(icon);

      const panel = document.createElement("div");
      panel.className = "faq-panel";
      panel.id = `faq-panel-${i}`;
      panel.textContent = item.a;

      btn.addEventListener("click", () => {
        const isOpen = wrap.classList.contains("is-open");
        faqList.querySelectorAll(".faq-item").forEach((el) => {
          el.classList.remove("is-open");
          const b = el.querySelector(".faq-trigger");
          if (b) b.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          wrap.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });

      wrap.appendChild(btn);
      wrap.appendChild(panel);
      faqList.appendChild(wrap);
    });
  }

  // Update Lightbox text if open
  if (document.getElementById("lightbox")?.classList.contains("is-open")) {
    updateLightboxContent();
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  try { localStorage.setItem("vantara_lang", lang); } catch (e) {}
  document.documentElement.lang = lang;

  const dict = I18N[lang];
  document.title = dict.metaTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = getByPath(dict, el.dataset.i18n);
    if (typeof val === "string") el.textContent = val;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const val = getByPath(dict, el.dataset.i18nPlaceholder);
    if (typeof val === "string") el.setAttribute("placeholder", val);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const val = getByPath(dict, el.dataset.i18nAria);
    if (typeof val === "string") el.setAttribute("aria-label", val);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  const waIntro = lang === "id"
    ? "Halo Vantara Corp, saya ingin berkonsultasi mengenai kebutuhan proyek."
    : "Hello Vantara Corp, I would like to discuss a project inquiry.";
  document.querySelectorAll("[data-wa-link]").forEach((a) => {
    const pkg = a.dataset.waPkg;
    const msg = pkg
      ? (lang === "id"
          ? `Halo Vantara Corp, saya ingin menanyakan paket "${pkg}".`
          : `Hello Vantara Corp, I would like to inquire about the "${pkg}" package.`)
      : waIntro;
    a.href = waLink(msg);
  });

  renderDynamicCollections(lang);
}

// Testimonial Slider
function updateTestimonialPosition() {
  const track = document.getElementById("testimonial-track");
  if (track) track.style.transform = `translateX(-${activeTestimonial * 100}%)`;
  document.querySelectorAll(".slider-dot").forEach((dot, i) => {
    dot.classList.toggle("is-active", i === activeTestimonial);
  });
}

function goToTestimonial(idx) {
  const total = I18N[currentLang].testimonials.length;
  activeTestimonial = (idx + total) % total;
  updateTestimonialPosition();
}

// Lightbox
function updateLightboxContent() {
  const list = I18N[currentLang].gallery;
  const item = list[activeLightbox];
  const srcList = [
    "assets/images/01-vantara-hq-architecture.webp",
    "assets/images/02-vantara-leadership-briefing.webp",
    "assets/images/03-vantara-industrial-survey.webp",
    "assets/images/04-vantara-operations-hub.webp",
    "assets/images/05-vantara-flagship-project.webp",
    "assets/images/06-vantara-partner-pavilion.webp"
  ];
  const img = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  const desc = document.getElementById("lightbox-desc");
  const count = document.getElementById("lightbox-count");
  if (img) {
    img.src = srcList[activeLightbox];
    img.alt = item.alt;
  }
  if (title) title.textContent = `${item.title} — ${item.cat}`;
  if (desc) desc.textContent = item.desc;
  if (count) count.textContent = `${activeLightbox + 1} / ${list.length}`;
}

function openLightbox(idx) {
  activeLightbox = idx;
  lastFocusedBeforeLightbox = document.activeElement;
  const modal = document.getElementById("lightbox");
  if (!modal) return;
  updateLightboxContent();
  modal.classList.add("is-open");
  document.body.style.overflow = "hidden";
  document.getElementById("lightbox-close")?.focus();
}

function closeLightbox() {
  const modal = document.getElementById("lightbox");
  if (!modal) return;
  modal.classList.remove("is-open");
  document.body.style.overflow = "";
  if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === "function") {
    lastFocusedBeforeLightbox.focus();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Inject contact config values
  const waDisplay = document.getElementById("contact-wa-link");
  if (waDisplay) {
    waDisplay.textContent = SITE_CONFIG.phoneDisplay;
    waDisplay.href = waLink("Halo Vantara Corp, saya ingin berkonsultasi.");
  }
  const emailDisplay = document.getElementById("contact-email-link");
  if (emailDisplay) {
    emailDisplay.textContent = SITE_CONFIG.email;
    emailDisplay.href = `mailto:${SITE_CONFIG.email}`;
  }
  const mapOpen = document.getElementById("map-open-link");
  if (mapOpen) mapOpen.href = SITE_CONFIG.mapLinkUrl;

  Object.entries(SITE_CONFIG.social).forEach(([key, url]) => {
    const el = document.querySelector(`[data-social="${key}"]`);
    if (el) el.href = url;
  });

  // Language switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Mobile Menu
  const mobileToggle = document.getElementById("mobile-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const toggleDrawer = (forceOpen) => {
    const open = forceOpen !== undefined ? forceOpen : !mobileDrawer.classList.contains("is-open");
    mobileDrawer.classList.toggle("is-open", open);
    document.documentElement.classList.toggle("menu-open", open);
    mobileToggle.setAttribute("aria-expanded", open ? "true" : "false");
    mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
  };
  mobileToggle?.addEventListener("click", () => toggleDrawer());
  mobileDrawer?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => toggleDrawer(false));
  });

  // Tutup menu & lepas kunci scroll saat layar berubah ke mode desktop
  // (harus sama dengan breakpoint 1120px di style.css)
  const desktopQuery = window.matchMedia("(min-width: 1121px)");
  const onBreakpoint = (e) => {
    if (e.matches) toggleDrawer(false);
  };
  if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", onBreakpoint);
  else desktopQuery.addListener(onBreakpoint);

  // Video Facade (Max 1 lazy video embed)
  const videoBtn = document.getElementById("video-play-btn");
  const videoStage = document.getElementById("video-stage");
  videoBtn?.addEventListener("click", () => {
    if (!videoStage) return;
    const iframe = document.createElement("iframe");
    iframe.src = SITE_CONFIG.videoEmbedUrl;
    iframe.title = currentLang === "id" ? "Video Profil Vantara Corp" : "Vantara Corp Corporate Video";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.loading = "lazy";
    videoStage.innerHTML = "";
    videoStage.appendChild(iframe);
  });

  // Gallery Lightbox bindings
  document.querySelectorAll("[data-gallery-index]").forEach((card) => {
    card.addEventListener("click", () => openLightbox(Number(card.dataset.galleryIndex)));
  });
  document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev")?.addEventListener("click", () => {
    activeLightbox = (activeLightbox - 1 + 6) % 6;
    updateLightboxContent();
  });
  document.getElementById("lightbox-next")?.addEventListener("click", () => {
    activeLightbox = (activeLightbox + 1) % 6;
    updateLightboxContent();
  });
  document.getElementById("lightbox")?.addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    const lbOpen = document.getElementById("lightbox")?.classList.contains("is-open");
    if (e.key === "Escape") {
      if (lbOpen) closeLightbox();
      if (mobileDrawer?.classList.contains("is-open")) toggleDrawer(false);
    } else if (lbOpen && e.key === "ArrowLeft") {
      activeLightbox = (activeLightbox - 1 + 6) % 6;
      updateLightboxContent();
    } else if (lbOpen && e.key === "ArrowRight") {
      activeLightbox = (activeLightbox + 1) % 6;
      updateLightboxContent();
    }
  });

  // Testimonial slider controls + touch swipe
  document.getElementById("testi-prev")?.addEventListener("click", () => goToTestimonial(activeTestimonial - 1));
  document.getElementById("testi-next")?.addEventListener("click", () => goToTestimonial(activeTestimonial + 1));
  const testiViewport = document.getElementById("testimonial-viewport");
  let touchStartX = 0;
  testiViewport?.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  testiViewport?.addEventListener("touchend", (e) => {
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 48) goToTestimonial(delta < 0 ? activeTestimonial + 1 : activeTestimonial - 1);
  }, { passive: true });

  // Scroll tracking (header, back-to-top, rail progress, active anchor)
  const header = document.getElementById("site-header");
  const backTop = document.getElementById("fab-top");
  const railFill = document.getElementById("rail-progress-fill");
  const onScroll = () => {
    const y = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    header?.classList.toggle("is-scrolled", y > 24);
    backTop?.classList.toggle("is-visible", y > 420);
    if (railFill) railFill.style.height = `${Math.min(100, (y / maxScroll) * 100)}%`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Active chapter observer
  const chapters = document.querySelectorAll("main > section[id]");
  const navAnchors = document.querySelectorAll(".desktop-nav a, .rail-step");
  if ("IntersectionObserver" in window) {
    const chapObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navAnchors.forEach((a) => {
            a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    chapters.forEach((c) => chapObs.observe(c));

    // Scroll reveal
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      const reveals = document.querySelectorAll(".reveal");
      reveals.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.96) el.classList.add("is-hidden");
      });
      const revObs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("is-hidden");
            revObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      reveals.forEach((el) => revObs.observe(el));
    }
  }

  // Contact Form validation -> WhatsApp
  const form = document.getElementById("contact-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = I18N[currentLang].contact;
    const nameInput = document.getElementById("f-name");
    const companyInput = document.getElementById("f-company");
    const phoneInput = document.getElementById("f-phone");
    const topicInput = document.getElementById("f-topic");
    const msgInput = document.getElementById("f-msg");
    const statusBox = document.getElementById("form-status");

    const setErr = (id, msg) => {
      const grp = document.getElementById(`grp-${id}`);
      const errEl = document.getElementById(`err-${id}`);
      if (grp) grp.classList.toggle("has-error", Boolean(msg));
      if (errEl) errEl.textContent = msg || "";
    };

    const name = nameInput.value.trim();
    const company = companyInput.value.trim();
    const phoneRaw = phoneInput.value.trim();
    const digits = phoneRaw.replace(/\D/g, "");
    const msg = msgInput.value.trim();
    const topic = topicInput.value;

    let valid = true;
    if (name.length < 2) { setErr("name", dict.errName); valid = false; } else setErr("name", "");
    if (digits.length < 8 || digits.length > 15) { setErr("phone", dict.errPhone); valid = false; } else setErr("phone", "");
    if (msg.length < 10) { setErr("msg", dict.errMsg); valid = false; } else setErr("msg", "");

    if (!valid) {
      statusBox.classList.remove("is-visible");
      return;
    }

    const lines = currentLang === "id"
      ? [
          `Halo ${SITE_CONFIG.brandName}, saya ingin bertanya mengenai proyek:`,
          `Nama: ${name}`,
          company ? `Perusahaan: ${company}` : null,
          `No. WA/Telp: ${phoneRaw}`,
          `Layanan: ${topic}`,
          `Ringkasan: ${msg}`
        ]
      : [
          `Hello ${SITE_CONFIG.brandName}, I have a project inquiry:`,
          `Name: ${name}`,
          company ? `Company: ${company}` : null,
          `Phone/WA: ${phoneRaw}`,
          `Service: ${topic}`,
          `Summary: ${msg}`
        ];

    const url = waLink(lines.filter(Boolean).join("\n"));
    statusBox.textContent = dict.okMsg;
    statusBox.classList.add("is-visible");

    // Open safely via temporary anchor (no alert)
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.click();
  });

  // Initial language application
  applyLanguage(currentLang);
});
