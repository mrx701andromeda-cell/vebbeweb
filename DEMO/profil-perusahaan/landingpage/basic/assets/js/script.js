/* ==========================================================================
   AKSARA NUSA — Vanilla JS (Tanpa Framework)
   Fitur: Dwi-bahasa (ID / EN) tersimpan di localStorage, menu mobile,
          penanda navigasi aktif, tab layanan utama, validasi form -> WhatsApp.
   ========================================================================== */

(function () {
  "use strict";

  // Nomor WhatsApp placeholder (ganti dengan nomor asli tanpa + atau spasi)
  var WHATSAPP_NUMBER = "6281234567890";
  var LANG_KEY = "aksara-nusa-lang";
  var currentLang = "id";
  var currentService = "arsitektur";

  // Kamus Dwi-Bahasa Lengkap (ID / EN)
  var i18n = {
    id: {
      page_title: "Aksara Nusa — Arsitektur, Konstruksi & Infrastruktur",
      meta_desc: "Aksara Nusa (contoh profil perusahaan) adalah mitra perancangan arsitektur, konstruksi gedung, dan infrastruktur urban di Indonesia. Hubungi langsung via WhatsApp.",
      skip_link: "Langsung ke konten utama",
      nav_aria: "Navigasi utama",
      lang_aria: "Pilih bahasa",
      nav_profile: "Profil",
      nav_services: "Layanan",
      nav_projects: "Proyek",
      nav_gallery: "Galeri",
      nav_contact: "Konsultasi",
      mobile_cta: "Konsultasi via WhatsApp",
      menu_open: "Buka menu navigasi",
      menu_close: "Tutup menu navigasi",

      hero_eyebrow: "PT Aksara Nusa Karya (contoh) · Jakarta & Bandung",
      hero_h1_1: "Merancang struktur yang",
      hero_h1_em: "tepat",
      hero_h1_2: "untuk jangka panjang.",
      hero_desc: "Kami mendampingi korporasi, pengembang, dan institusi publik dari tahap studi konsep arsitektur, pelaksanaan konstruksi bangunan, hingga pembangunan infrastruktur urban dengan disiplin mutu yang terukur.",
      hero_cta_primary: "Diskusi Proyek",
      hero_cta_secondary: "Lihat portofolio terpilih",
      hero_wa_prefill: "Halo Aksara Nusa, kami ingin berdiskusi mengenai kebutuhan proyek konstruksi atau arsitektur.",
      hero_footnote: "Catatan demo: Seluruh angka pencapaian, proyek, sertifikasi, dan nama pimpinan merupakan data contoh.",
      metrics_aria: "Ringkasan pencapaian contoh",
      m1_dt: "Pengalaman bidang",
      m1_sub: "Tahun beroperasi (contoh)",
      m2_dt: "Proyek selesai",
      m2_sub: "Bangunan & kawasan (contoh)",
      m3_dt: "Ketepatan serah terima",
      m3_sub: "Sesuai jadwal kontrak (contoh)",
      m4_dt: "Tenaga ahli inti",
      m4_sub: "Arsitek, sipil & pengawas (contoh)",
      hero_quote: "“Koordinasi gambar kerja hingga inspeksi lapangan berjalan rapi dan terbuka di setiap tonggak proyek.”",
      hero_quote_attr: "R. Suryono — Direktur Operasional, Grup Nusantara Properti (testimoni contoh)",

      rail_02: "Profil & Sejarah",
      prof_h2: "Disiplin rekayasa yang berpijak pada konteks lokal.",
      prof_p1: "Didirikan sebagai biro arsitektur dan mitra pelaksanaan konstruksi independen, Aksara Nusa memadukan ketelitian perencanaan teknis dengan kepekaan terhadap iklim tropis, material lokal, serta efisiensi biaya siklus bangunan.",
      prof_p2: "Setiap penugasan—baik gedung perkantoran, fasilitas pendidikan, maupun koridor infrastruktur—dikelola satu tim terpadu mulai dari verifikasi lahan hingga pengawasan serah terima akhir agar tidak terjadi jeda tanggung jawab antara perencana dan pelaksana.",
      vm_1_h: "Visi",
      vm_1_p: "Menjadi mitra arsitektur dan konstruksi terpercaya yang menghadirkan ruang publik serta gedung tahan waktu di Indonesia.",
      vm_2_h: "Misi",
      vm_2_p: "Menjaga kejelasan anggaran, ketepatan gambar teknis, dan standar keselamatan kerja tanpa kompromi di setiap lokasi proyek.",
      vm_3_h: "Nilai Kerja",
      vm_3_p: "Presisi struktural, komunikasi tertulis yang jujur, serta tanggung jawab penuh terhadap pemeliharaan lingkungan sekitar.",
      tl_aria: "Tonggak perjalanan perusahaan contoh",
      tl_1: "Berdiri sebagai studio perancangan arsitektur dan struktur (contoh).",
      tl_2: "Membentuk divisi pelaksanaan konstruksi gedung komersial (contoh).",
      tl_3: "Memperluas layanan ke infrastruktur kawasan dan jembatan urban (contoh).",
      tl_4: "Menangani kolaborasi lintas kota di Jawa dan Bali (contoh).",

      rail_03: "Tim & Manajemen",
      team_h2: "Dipimpin praktisi lapangan yang ikut memeriksa detail.",
      t1_role: "Direktur Utama · Rekayasa Struktur (contoh)",
      t1_desc: "Mengawasi strategi proyek, penjaminan mutu kontrak, serta hubungan dengan pemilik lahan dan regulator teknis.",
      t2_role: "Prinsipal Arsitektur & Kawasan (contoh)",
      t2_desc: "Memimpin perumusan konsep ruang, pemilihan material fasad, efisiensi cahaya alami, dan integrasi lansekap.",
      t3_role: "Manajer Konstruksi & K3 (contoh)",
      t3_desc: "Mengendalikan jadwal pelaksanaan, logistik material baja dan beton, serta disiplin keselamatan kerja harian.",

      rail_04: "Layanan Utama",
      srv_h2: "Tiga lini kerja terpadu untuk proyek bernilai guna tinggi.",
      srv_tabs_aria: "Pilih kelompok layanan utama",
      tab_arch: "01. Perancangan Arsitektur",
      tab_build: "02. Konstruksi & Pengawasan",
      tab_infra: "03. Infrastruktur & Kawasan",
      srv_lbl_scope: "Cakupan",
      srv_lbl_seg: "Segmen",
      srv_lbl_out: "Keluaran",

      rail_05: "Detail Layanan",
      det_h2: "Alur kerja terstruktur dari survei awal sampai serah terima.",
      det_lead: "Setiap tahap memiliki dokumen persetujuan tertulis agar pemilik proyek dapat memantau biaya, mutu material, dan jadwal secara transparan.",
      st1_h: "Survei & Konsep",
      st1_p: "Pengukuran tapak, analisis regulasi tata ruang, kebutuhan fungsi, dan penyusunan arah desain awal.",
      st1_o: "Keluaran: Ringkasan Studi & Konsep",
      st2_h: "Rancangan Teknis",
      st2_p: "Pengembangan gambar arsitektur, struktur, utilitas MEP, spesifikasi material, serta RAB terinci.",
      st2_o: "Keluaran: Dokumen DED & RAB",
      st3_h: "Pelaksanaan",
      st3_p: "Pekerjaan konstruksi sesuai metode kerja, uji mutu beton/baja, dan laporan progres mingguan.",
      st3_o: "Keluaran: Laporan Progres & Uji Mutu",
      st4_h: "Serah Terima",
      st4_p: "Pemeriksaan daftar perbaikan akhir, penyerahan gambar terlaksana (as-built), dan masa pemeliharaan.",
      st4_o: "Keluaran: Berita Acara & As-Built",
      det_req: "Persyaratan awal konsultasi: lokasi lahan, perkiraan luas bangunan, dan target jadwal pelaksanaan.",
      det_cta: "Jadwalkan Pertemuan Awal",

      rail_06: "Solusi Industri",
      ind_h2: "Disesuaikan dengan karakter operasi tiap sektor.",
      ind_lead: "Pendekatan struktur dan material untuk gedung perkantoran berbeda dengan jembatan urban maupun kawasan pergudangan.",
      ind_1_h: "Perkantoran & Komersial",
      ind_1_p: "Optimalisasi pencahayaan alami, akustik ruang kerja, fasad efisien energi, dan sirkulasi pengunjung.",
      ind_2_h: "Hunian Terpadu",
      ind_2_p: "Klaster perumahan dan gedung tinggal dengan sistem drainase rapi serta ruang terbuka bersama.",
      ind_3_h: "Fasilitas Publik",
      ind_3_p: "Gedung pendidikan, pusat komunitas, dan ruang layanan masyarakat yang tahan pakai dan mudah dirawat.",
      ind_4_h: "Infrastruktur & Kawasan",
      ind_4_p: "Pekerjaan jembatan pendek-menengah, dinding penahan tanah, jalur pejalan kaki, dan utilitas kawasan.",

      rail_07: "Keunggulan & Standar",
      std_h2: "Standar mutu yang dapat diperiksa di lapangan.",
      std_1_h: "Pengendalian Mutu & Uji Material",
      std_1_p: "Setiap pengecoran beton dan sambungan baja mengikuti uji laboratorium berkala sesuai acuan SNI (contoh standar).",
      std_2_h: "Disiplin Keselamatan Kerja (K3)",
      std_2_p: "Briefing harian, kelengkapan alat pelindung diri, dan jalur kerja tertata guna meminimalkan risiko kecelakaan.",
      std_3_h: "Transparansi Anggaran & Jadwal",
      std_3_p: "Laporan kurva-S dan dokumentasi foto lapangan disampaikan rutin setiap akhir pekan kerja.",
      std_4_h: "Kesiapan Legalitas & Sertifikasi (Contoh)",
      std_4_p: "Placeholder untuk nomor NIB, SBU Konstruksi, maupun sertifikat manajemen mutu ISO yang dimiliki perusahaan klien.",

      rail_08: "Portofolio & Proyek",
      prj_h2: "Rekam jejak pilihan lintas skala & fungsi.",
      prj_lead: "Daftar berikut merupakan ilustrasi format portofolio perusahaan. Ganti dengan proyek aktual beserta izin publikasi klien sebelum peluncuran.",
      p1_name: "Gedung Kantor Menara Cipta (contoh)",
      p1_sec: "Komersial · Jakarta",
      p1_role: "Desain & Konstruksi Utama",
      p2_name: "Jembatan Koridor Sungai Barat (contoh)",
      p2_sec: "Infrastruktur · Jawa Barat",
      p2_role: "Rekayasa & Pengawasan",
      p3_name: "Atrium Pusat Riset Mandiri (contoh)",
      p3_sec: "Pendidikan · Bandung",
      p3_role: "Arsitektur & Interior",
      p4_name: "Kawasan Pergudangan Sentral (contoh)",
      p4_sec: "Industri · Bekasi",
      p4_role: "Struktur Baja & Sipil",
      prj_disc: "Seluruh nama proyek, luasan, dan tahun di atas bersifat contoh untuk demo profil perusahaan.",

      rail_09: "Galeri Foto",
      gal_h2: "Dokumentasi ruang, tim, dan pekerjaan lapangan.",
      gal_lead: "Seluruh 6 foto dokumentasi disajikan dengan satu bingkai konsisten bertingkat tipis (Swiss Stepped Notch) tanpa popup lightbox agar tetap ringan di semua perangkat.",

      fig_01_title: "Gedung Pusat Komersial — Dokumentasi Referensi",
      fig_02_title: "Koordinasi Studio & Tinjauan Maket",
      fig_03_title: "Presisi Rangka Baja & Beton Bertingkat",
      fig_04_title: "Koridor Jembatan & Infrastruktur Sungai",
      fig_05_title: "Interior Atrium Travertine & Pencahayaan Alami",
      fig_06_title: "Inspeksi Mutu Struktur di Lapangan",

      alt_01: "Fasad gedung perkantoran modern berbahan beton kapur hangat, kaca tinggi, dan sirip kuningan terkena cahaya pagi",
      alt_02: "Tiga arsitek dan insinyur meninjau maket kayu serta gambar kerja di meja studio yang terang",
      alt_03: "Struktur kolom beton dan rangka baja bangunan bertingkat dalam proses konstruksi rapi dengan tower crane",
      alt_04: "Jembatan kabel beton dan baja modern melintasi koridor sungai kota dengan taman tepi sungai yang tertata",
      alt_05: "Interior lobi atrium perkantoran modern berdinding travertine dengan tangga beton dan pegangan kuningan",
      alt_06: "Dua insinyur sipil mengenakan helm keselamatan memeriksa balok beton dan gambar teknis di lokasi konstruksi",

      rail_10: "Kontak & Lokasi",
      cnt_h2: "Mulai diskusi teknis bersama tim kami.",
      cnt_lead: "Sampaikan rencana lokasi, jenis bangunan, atau jadwal tender Anda. Tim kami merespons langsung melalui WhatsApp bisnis pada jam kerja.",
      cnt_wa_l: "WhatsApp",
      cnt_mail_l: "Surel",
      cnt_addr_l: "Alamat",
      cnt_hours_l: "Jam Kerja",
      cnt_hours_v: "Senin – Jumat, 08.30 – 17.30 WIB (contoh)",
      social_aria: "Tautan media sosial",
      cnt_wa_direct: "WhatsApp Langsung",

      form_h: "Formulir Permintaan Konsultasi",
      form_sub: "Tanpa database: pesan divalidasi di browser lalu diteruskan ke WhatsApp sesuai bahasa aktif.",
      form_name_l: "Nama / Perusahaan *",
      form_name_ph: "Contoh: Raka Mahendra",
      form_phone_l: "No. WhatsApp *",
      form_srv_l: "Layanan yang dibutuhkan",
      opt_s1: "Perancangan Arsitektur",
      opt_s2: "Konstruksi & Pengawasan",
      opt_s3: "Infrastruktur & Kawasan",
      form_loc_l: "Lokasi & perkiraan skala proyek *",
      form_loc_ph: "Contoh: Gedung 4 lantai di Bandung, ± 2.500 m²",
      form_note_l: "Ringkasan kebutuhan (opsional)",
      form_note_ph: "Target waktu mulai, status lahan, atau kebutuhan khusus lainnya.",
      form_submit: "Lanjutkan ke WhatsApp",
      err_nama: "Mohon isi nama lengkap atau nama perusahaan Anda.",
      err_telepon: "Masukkan nomor WhatsApp atau telepon yang valid.",
      err_lokasi: "Tuliskan lokasi dan perkiraan skala proyek.",
      err_summary: "Mohon lengkapi kolom bertanda merah sebelum membuka WhatsApp.",
      fb_prefix: "Pesan siap dikirim ke WhatsApp. Jika tidak terbuka otomatis, klik ",
      fb_link: "tautan WhatsApp ini",

      map_h: "Peta Lokasi Kantor (Ilustrasi Jakarta Selatan)",
      map_link: "Buka di Google Maps",
      map_title: "Peta lokasi contoh Aksara Nusa di Jakarta Selatan",

      footer_note: "Contoh website profil perusahaan satu halaman bernuansa Editorial Swiss Minimalism. Seluruh angka, nama proyek, legalitas, dan kontak bersifat ilustrasi demo.",
      footer_nav_h: "Navigasi",
      footer_home: "Beranda",
      footer_cnt_h: "Kontak Demo",
      footer_copy: "PT Aksara Nusa Karya (Demo). Ganti seluruh konten dengan identitas perusahaan asli.",
      footer_lang_tag: "Bahasa Indonesia & English · Single Page",

      wa_intro: "Halo Aksara Nusa, kami ingin mengajukan permintaan konsultasi proyek.",
      wa_l_name: "Nama / Perusahaan",
      wa_l_phone: "No. WhatsApp",
      wa_l_srv: "Layanan",
      wa_l_loc: "Lokasi & Skala",
      wa_l_note: "Ringkasan"
    },

    en: {
      page_title: "Aksara Nusa — Architecture, Construction & Infrastructure",
      meta_desc: "Aksara Nusa (sample company profile) is an integrated architecture, commercial construction, and urban infrastructure partner in Indonesia.",
      skip_link: "Skip to main content",
      nav_aria: "Primary navigation",
      lang_aria: "Select language",
      nav_profile: "Profile",
      nav_services: "Services",
      nav_projects: "Projects",
      nav_gallery: "Gallery",
      nav_contact: "Consult",
      mobile_cta: "Consult via WhatsApp",
      menu_open: "Open navigation menu",
      menu_close: "Close navigation menu",

      hero_eyebrow: "PT Aksara Nusa Karya (sample) · Jakarta & Bandung",
      hero_h1_1: "Engineering structures built",
      hero_h1_em: "right",
      hero_h1_2: "for decades ahead.",
      hero_desc: "We partner with corporations, developers, and civic institutions from architectural concept studies and commercial construction through urban infrastructure delivery with measurable quality control.",
      hero_cta_primary: "Discuss a Project",
      hero_cta_secondary: "View selected projects",
      hero_wa_prefill: "Hello Aksara Nusa, we would like to discuss an architecture or construction project.",
      hero_footnote: "Demo note: All milestones, projects, certifications, and leadership names shown are sample placeholders.",
      metrics_aria: "Sample milestone summary",
      m1_dt: "Industry tenure",
      m1_sub: "Years operating (sample)",
      m2_dt: "Completed builds",
      m2_sub: "Buildings & precincts (sample)",
      m3_dt: "On-schedule handover",
      m3_sub: "Per contract timeline (sample)",
      m4_dt: "Core specialists",
      m4_sub: "Architects, civil & QA (sample)",
      hero_quote: "“From working drawings through site inspections, every project milestone remained disciplined and transparent.”",
      hero_quote_attr: "R. Suryono — Operations Director, Nusantara Property Group (sample testimonial)",

      rail_02: "Profile & History",
      prof_h2: "Engineering rigor rooted in local climate and craft.",
      prof_p1: "Founded as an independent architecture practice and construction partner, Aksara Nusa pairs technical precision with sensitivity to tropical daylight, regional materials, and lifecycle building efficiency.",
      prof_p2: "Each commission—whether an office tower, academic facility, or civic corridor—is guided by one integrated team from site verification through final handover so accountability never splits between designer and builder.",
      vm_1_h: "Vision",
      vm_1_p: "To be a trusted architecture and construction partner delivering enduring buildings and public infrastructure across Indonesia.",
      vm_2_h: "Mission",
      vm_2_p: "To uphold clear budgeting, accurate working drawings, and uncompromising site safety standards across every active project.",
      vm_3_h: "Core Values",
      vm_3_p: "Structural accuracy, candid written reporting, and genuine stewardship of the surrounding urban environment.",
      tl_aria: "Sample company timeline",
      tl_1: "Established as an architectural and structural design studio (sample).",
      tl_2: "Launched commercial building construction division (sample).",
      tl_3: "Expanded into precinct infrastructure and urban bridges (sample).",
      tl_4: "Delivering multi-city collaborations across Java and Bali (sample).",

      rail_03: "Team & Leadership",
      team_h2: "Led by field practitioners who inspect the details.",
      t1_role: "Managing Director · Structural Engineering (sample)",
      t1_desc: "Oversees project strategy, contractual quality assurance, stakeholder alignment, and regulatory compliance.",
      t2_role: "Principal of Architecture & Precincts (sample)",
      t2_desc: "Directs spatial concepts, facade material selection, daylight efficiency, and landscape integration.",
      t3_role: "Construction & HSE Manager (sample)",
      t3_desc: "Controls master schedules, steel and concrete logistics, and daily occupational safety discipline on site.",

      rail_04: "Core Services",
      srv_h2: "Three integrated disciplines for high-utility builds.",
      srv_tabs_aria: "Select core service group",
      tab_arch: "01. Architectural Design",
      tab_build: "02. Construction & Supervision",
      tab_infra: "03. Infrastructure & Precincts",
      srv_lbl_scope: "Scope",
      srv_lbl_seg: "Segments",
      srv_lbl_out: "Deliverables",

      rail_05: "Service Process",
      det_h2: "A structured workflow from site survey to handover.",
      det_lead: "Every phase closes with signed documentation so project owners can track costs, material quality, and schedule with clarity.",
      st1_h: "Survey & Concept",
      st1_p: "Site measurement, zoning review, spatial programming, and preliminary architectural direction.",
      st1_o: "Output: Feasibility Brief & Concept",
      st2_h: "Technical Design",
      st2_p: "Development of architectural, structural, and MEP drawings, material specifications, and itemized cost plans.",
      st2_o: "Output: Full DED & Budget Plan",
      st3_h: "Execution",
      st3_p: "Method-statement construction, lab concrete and steel testing, and concise weekly progress briefs.",
      st3_o: "Output: Progress & QA Test Reports",
      st4_h: "Handover",
      st4_p: "Final defect inspection, delivery of as-built drawings, and scheduled maintenance period.",
      st4_o: "Output: Handover Deed & As-Built Set",
      det_req: "Initial consultation inputs: site location, estimated floor area, and target construction timeline.",
      det_cta: "Schedule Initial Briefing",

      rail_06: "Industry Solutions",
      ind_h2: "Tailored to the operational demands of each sector.",
      ind_lead: "Structural systems and finishes for corporate offices differ fundamentally from civic bridges or logistics parks.",
      ind_1_h: "Offices & Commercial",
      ind_1_p: "Daylight optimization, workplace acoustics, energy-conscious facades, and clean visitor circulation.",
      ind_2_h: "Integrated Residential",
      ind_2_p: "Housing clusters and mid-rise residences with disciplined drainage and shaded shared courtyards.",
      ind_3_h: "Public Facilities",
      ind_3_p: "Educational campuses, civic halls, and community spaces engineered for durability and straightforward upkeep.",
      ind_4_h: "Infrastructure & Precincts",
      ind_4_p: "Short-to-medium span bridges, retaining walls, pedestrian corridors, and precinct utility networks.",

      rail_07: "Strengths & Standards",
      std_h2: "Quality benchmarks you can verify on site.",
      std_1_h: "Quality Control & Material Testing",
      std_1_p: "Every concrete pour and structural steel joint follows periodic lab testing aligned with SNI benchmarks (sample).",
      std_2_h: "Occupational Safety Discipline (HSE)",
      std_2_p: "Daily toolbox briefings, mandatory protective gear, and orderly staging zones to minimize site risk.",
      std_3_h: "Budget & Schedule Transparency",
      std_3_p: "S-curve progress reports and site photography logs delivered consistently at week's end.",
      std_4_h: "Licensing & Certification Readiness (Sample)",
      std_4_p: "Placeholder block for client NIB business registration, SBU construction grades, or ISO quality certificates.",

      rail_08: "Portfolio & Projects",
      prj_h2: "Selected track record across scales and typologies.",
      prj_lead: "The list below illustrates our portfolio ledger layout. Replace with verified projects and client release approval before launch.",
      p1_name: "Menara Cipta Office Building (sample)",
      p1_sec: "Commercial · Jakarta",
      p1_role: "Design & Main Contractor",
      p2_name: "West River Corridor Bridge (sample)",
      p2_sec: "Infrastructure · West Java",
      p2_role: "Engineering & Supervision",
      p3_name: "Mandiri Research Centre Atrium (sample)",
      p3_sec: "Education · Bandung",
      p3_role: "Architecture & Interiors",
      p4_name: "Sentral Logistics Precinct (sample)",
      p4_sec: "Industrial · Bekasi",
      p4_role: "Steel Frame & Civil Works",
      prj_disc: "All project titles, sizes, and completion years above are sample placeholders for demo use.",

      rail_09: "Photo Gallery",
      gal_h2: "Spaces, studio collaboration, and work on site.",
      gal_lead: "All 6 documentary photographs share one consistent stepped frame (Swiss Stepped Notch) with no lightbox popup for fast cross-device loading.",

      fig_01_title: "Commercial Headquarters — Reference Documentation",
      fig_02_title: "Studio Coordination & Scale Model Review",
      fig_03_title: "Precision Steel Frame & Concrete Structure",
      fig_04_title: "Bridge Corridor & Riverfront Infrastructure",
      fig_05_title: "Travertine Atrium Lobby & Natural Daylight",
      fig_06_title: "Structural Quality Inspection On Site",

      alt_01: "Modern corporate headquarters facade built in warm limestone concrete, recessed glass, and brass fins in morning sunlight",
      alt_02: "Three architects and engineers reviewing a timber scale model and drawings around a bright studio table",
      alt_03: "Clean multi-storey concrete columns and steel roof truss under construction with tower crane",
      alt_04: "Modern cable-stayed concrete and steel bridge crossing an urban river corridor with landscaped embankment",
      alt_05: "Minimalist corporate atrium lobby clad in honed travertine stone with concrete stair and brass handrail",
      alt_06: "Two civil engineers wearing white safety helmets inspecting concrete beams and drawings at a construction site",

      rail_10: "Contact & Location",
      cnt_h2: "Start a technical conversation with our team.",
      cnt_lead: "Share your site location, building typology, or tender schedule. Our team replies directly via WhatsApp during office hours.",
      cnt_wa_l: "WhatsApp",
      cnt_mail_l: "Email",
      cnt_addr_l: "Address",
      cnt_hours_l: "Office Hours",
      cnt_hours_v: "Mon – Fri, 08:30 – 17:30 WIB (sample)",
      social_aria: "Social media links",
      cnt_wa_direct: "Direct WhatsApp",

      form_h: "Project Consultation Form",
      form_sub: "No database: inputs are validated in your browser and routed straight to WhatsApp in your selected language.",
      form_name_l: "Name / Company *",
      form_name_ph: "e.g. Raka Mahendra",
      form_phone_l: "WhatsApp Number *",
      form_srv_l: "Service required",
      opt_s1: "Architectural Design",
      opt_s2: "Construction & Supervision",
      opt_s3: "Infrastructure & Precincts",
      form_loc_l: "Location & estimated project scale *",
      form_loc_ph: "e.g. 4-storey office in Bandung, ± 2,500 m²",
      form_note_l: "Brief summary (optional)",
      form_note_ph: "Target start window, land status, or specific technical requirements.",
      form_submit: "Continue to WhatsApp",
      err_nama: "Please enter your name or company name.",
      err_telepon: "Please provide a valid WhatsApp or phone number.",
      err_lokasi: "Please describe the site location and approximate scale.",
      err_summary: "Please review the highlighted fields before opening WhatsApp.",
      fb_prefix: "Your message is ready for WhatsApp. If it did not open automatically, click ",
      fb_link: "this WhatsApp link",

      map_h: "Office Location Map (Illustrative South Jakarta)",
      map_link: "Open in Google Maps",
      map_title: "Sample office map for Aksara Nusa in South Jakarta",

      footer_note: "Sample single-page company profile crafted in Editorial Swiss Minimalism. All metrics, projects, legalities, and contacts are illustrative placeholders.",
      footer_nav_h: "Navigation",
      footer_home: "Home",
      footer_cnt_h: "Demo Contact",
      footer_copy: "PT Aksara Nusa Karya (Demo). Replace all sample details with your actual company identity.",
      footer_lang_tag: "Bahasa Indonesia & English · Single Page",

      wa_intro: "Hello Aksara Nusa, we would like to request a project consultation.",
      wa_l_name: "Name / Company",
      wa_l_phone: "WhatsApp",
      wa_l_srv: "Service",
      wa_l_loc: "Location & Scale",
      wa_l_note: "Summary"
    }
  };

  // Data Tab Layanan Utama (memakai ulang 6 foto unik yang sama)
  var serviceData = {
    id: {
      arsitektur: {
        kicker: "LINI 01 · STUDI & DESAIN",
        title: "Perancangan Arsitektur & Teknis",
        desc: "Penyusunan konsep arsitektur, gambar kerja terukur, pemodelan struktur, serta perhitungan rencana anggaran biaya (RAB) yang realistis sebelum tahap konstruksi dimulai.",
        scope: "Pra-rancangan hingga DED",
        seg: "Korporasi, Pengembang, Institusi",
        out: "Gambar Kerja, Spesifikasi & RAB",
        img: "assets/images/05-interior-atrium-korporat.webp",
        alt: "Interior lobi atrium perkantoran modern berdinding travertine dengan tangga beton dan pegangan kuningan",
        figTitle: "Interior Atrium Travertine & Pencahayaan Alami",
        figCode: "FIG. 05",
        cta: "Konsultasi Layanan Ini",
        wa: "Halo Aksara Nusa, kami ingin berkonsultasi mengenai layanan Perancangan Arsitektur.",
        selectVal: "Perancangan Arsitektur"
      },
      konstruksi: {
        kicker: "LINI 02 · PELAKSANAAN & QA",
        title: "Konstruksi Gedung & Pengawasan",
        desc: "Pelaksanaan struktur beton, rangka baja, arsitektural, serta pengawasan lapangan berkala dengan pengendalian mutu material, disiplin K3, dan laporan mingguan.",
        scope: "Bangunan Baru & Renovasi Skala Besar",
        seg: "Kantor, Pendidikan, Komersial",
        out: "Fisik Bangunan, Uji Mutu & As-Built",
        img: "assets/images/03-konstruksi-struktur-baja.webp",
        alt: "Struktur kolom beton dan rangka baja bangunan bertingkat dalam proses konstruksi rapi dengan tower crane",
        figTitle: "Presisi Rangka Baja & Beton Bertingkat",
        figCode: "FIG. 03",
        cta: "Konsultasi Layanan Ini",
        wa: "Halo Aksara Nusa, kami ingin berkonsultasi mengenai layanan Konstruksi & Pengawasan.",
        selectVal: "Konstruksi & Pengawasan"
      },
      infrastruktur: {
        kicker: "LINI 03 · SIPIL & KAWASAN",
        title: "Infrastruktur & Pengembangan Kawasan",
        desc: "Perencanaan dan pengerjaan elemen sipil pendukung seperti jembatan koridor kota, drainase kawasan, jalan lingkungan, serta dinding penahan tanah berstandar teknis.",
        scope: "Jembatan, Jalan & Utilitas Kawasan",
        seg: "Pemerintah, Kawasan Industri, BUMN",
        out: "Studi Rekayasa & Konstruksi Sipil",
        img: "assets/images/04-infrastruktur-jembatan-kota.webp",
        alt: "Jembatan kabel beton dan baja modern melintasi koridor sungai kota dengan taman tepi sungai yang tertata",
        figTitle: "Koridor Jembatan & Infrastruktur Sungai",
        figCode: "FIG. 04",
        cta: "Konsultasi Layanan Ini",
        wa: "Halo Aksara Nusa, kami ingin berkonsultasi mengenai layanan Infrastruktur & Kawasan.",
        selectVal: "Infrastruktur & Kawasan"
      }
    },
    en: {
      arsitektur: {
        kicker: "PRACTICE 01 · STUDY & DESIGN",
        title: "Architectural & Technical Design",
        desc: "Concept studies, coordinated working drawings, structural modelling, and realistic itemized cost planning (RAB) prepared prior to breaking ground.",
        scope: "Concept through Full DED",
        seg: "Corporates, Developers, Institutions",
        out: "Working Drawings, Specs & Budget",
        img: "assets/images/05-interior-atrium-korporat.webp",
        alt: "Minimalist corporate atrium lobby clad in honed travertine stone with concrete stair and brass handrail",
        figTitle: "Travertine Atrium Lobby & Natural Daylight",
        figCode: "FIG. 05",
        cta: "Consult This Service",
        wa: "Hello Aksara Nusa, we would like to consult on Architectural Design services.",
        selectVal: "Perancangan Arsitektur"
      },
      konstruksi: {
        kicker: "PRACTICE 02 · BUILD & QA",
        title: "Building Construction & Supervision",
        desc: "Concrete and steel structural execution, facade fit-out, and active site supervision grounded in lab testing, safety discipline, and weekly written briefs.",
        scope: "New Builds & Major Retrofits",
        seg: "Offices, Education, Commercial",
        out: "Completed Build, QA Logs & As-Built",
        img: "assets/images/03-konstruksi-struktur-baja.webp",
        alt: "Clean multi-storey concrete columns and steel roof truss under construction with tower crane",
        figTitle: "Precision Steel Frame & Concrete Structure",
        figCode: "FIG. 03",
        cta: "Consult This Service",
        wa: "Hello Aksara Nusa, we would like to consult on Construction & Supervision services.",
        selectVal: "Konstruksi & Pengawasan"
      },
      infrastruktur: {
        kicker: "PRACTICE 03 · CIVIL & PRECINCTS",
        title: "Infrastructure & Precinct Works",
        desc: "Engineering and construction of supporting civic elements including urban bridges, drainage networks, precinct roads, and retaining wall systems.",
        scope: "Bridges, Roads & Precinct Utilities",
        seg: "Civic Bodies, Industrial Parks, SOEs",
        out: "Engineering Studies & Civil Delivery",
        img: "assets/images/04-infrastruktur-jembatan-kota.webp",
        alt: "Modern cable-stayed concrete and steel bridge crossing an urban river corridor with landscaped embankment",
        figTitle: "Bridge Corridor & Riverfront Infrastructure",
        figCode: "FIG. 04",
        cta: "Consult This Service",
        wa: "Hello Aksara Nusa, we would like to consult on Infrastructure & Precinct works.",
        selectVal: "Infrastruktur & Kawasan"
      }
    }
  };

  // 1. Tahun otomatis di footer
  var yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var menuBtn = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  var langBtns = Array.prototype.slice.call(document.querySelectorAll("[data-lang-btn]"));
  var srvTabs = Array.prototype.slice.call(document.querySelectorAll("[data-service-tab]"));
  var srvSelect = document.getElementById("field-layanan");

  function renderService(key, syncSelect) {
    var group = serviceData[currentLang] || serviceData.id;
    var data = group[key];
    if (!data) return;
    currentService = key;

    srvTabs.forEach(function (btn) {
      var active = btn.getAttribute("data-service-tab") === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });

    var mapText = {
      "srv-kicker": data.kicker,
      "srv-title": data.title,
      "srv-desc": data.desc,
      "srv-scope": data.scope,
      "srv-seg": data.seg,
      "srv-out": data.out,
      "srv-fig-title": data.figTitle,
      "srv-fig-code": data.figCode
    };
    Object.keys(mapText).forEach(function (id) {
      var node = document.getElementById(id);
      if (node) node.textContent = mapText[id];
    });

    var img = document.getElementById("srv-img");
    if (img) {
      img.src = data.img;
      img.alt = data.alt;
    }

    var cta = document.getElementById("srv-wa-cta");
    if (cta) {
      cta.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(data.wa);
      cta.textContent = data.cta;
    }

    if (syncSelect && srvSelect) {
      srvSelect.value = data.selectVal;
    }
  }

  srvTabs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderService(btn.getAttribute("data-service-tab"), true);
    });
  });

  // 2. Pengalih Bahasa ID / EN
  function setLanguage(lang) {
    if (lang !== "id" && lang !== "en") lang = "id";
    currentLang = lang;
    var dict = i18n[lang];

    document.documentElement.lang = lang;
    document.title = dict.page_title;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.meta_desc);
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", dict.page_title);
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", dict.meta_desc);

    langBtns.forEach(function (btn) {
      var active = btn.getAttribute("data-lang-btn") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("alt", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-title");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("title", dict[key]);
      }
    });

    var heroWa = document.getElementById("hero-wa-cta");
    if (heroWa) {
      heroWa.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(dict.hero_wa_prefill);
    }

    if (menuBtn) {
      var isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-label", isOpen ? dict.menu_close : dict.menu_open);
    }

    renderService(currentService, false);

    ["err-nama", "err-telepon", "err-lokasi"].forEach(function (id) {
      var e = document.getElementById(id);
      if (e) e.textContent = "";
    });
    var fb = document.getElementById("form-feedback");
    if (fb) {
      fb.textContent = "";
      fb.classList.remove("is-error");
    }

    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch (err) {
      // Abaikan bila penyimpanan lokal tidak tersedia
    }
  }

  langBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-lang-btn"));
    });
  });

  // 3. Menu Mobile
  // Tutup menu otomatis saat layar berpindah ke ukuran desktop
  var desktopQuery = window.matchMedia('(min-width: 861px)');
  function closeMenuOnDesktop(e) {
    if (e.matches) setMenuOpen(false);
  }
  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener('change', closeMenuOnDesktop);
  } else if (desktopQuery.addListener) {
    desktopQuery.addListener(closeMenuOnDesktop);
  }

  function setMenuOpen(open) {
    if (!menuBtn || !mobileNav) return;
    var dict = i18n[currentLang];
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? dict.menu_close : dict.menu_open);
    mobileNav.classList.toggle("is-open", open);
    mobileNav.setAttribute("aria-hidden", open ? "false" : "true");
  }

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      setMenuOpen(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenuOpen(false);
    });
    document.addEventListener("click", function (e) {
      if (
        mobileNav.classList.contains("is-open") &&
        !mobileNav.contains(e.target) &&
        !menuBtn.contains(e.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  // 4. Penanda Navigasi Aktif
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-desktop a[href^='#']"));
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  // 5. Validasi Formulir Konsultasi -> WhatsApp (Aman tanpa innerHTML)
  var form = document.getElementById("wa-form");
  var feedback = document.getElementById("form-feedback");

  function setError(id, msg) {
    var el = document.getElementById(id);
    if (el) el.textContent = msg;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var dict = i18n[currentLang];

      var nama = document.getElementById("field-nama").value.trim();
      var telepon = document.getElementById("field-telepon").value.trim();
      var lokasi = document.getElementById("field-lokasi").value.trim();
      var catatan = document.getElementById("field-catatan").value.trim();
      var srvEl = document.getElementById("field-layanan");
      var srvLabel = srvEl.options[srvEl.selectedIndex]
        ? srvEl.options[srvEl.selectedIndex].textContent
        : srvEl.value;

      var valid = true;
      setError("err-nama", "");
      setError("err-telepon", "");
      setError("err-lokasi", "");
      if (feedback) {
        feedback.textContent = "";
        feedback.classList.remove("is-error");
      }

      if (nama.length < 2) {
        setError("err-nama", dict.err_nama);
        valid = false;
      }
      if (telepon.replace(/[^0-9+]/g, "").length < 8) {
        setError("err-telepon", dict.err_telepon);
        valid = false;
      }
      if (lokasi.length < 4) {
        setError("err-lokasi", dict.err_lokasi);
        valid = false;
      }

      if (!valid) {
        if (feedback) {
          feedback.textContent = dict.err_summary;
          feedback.classList.add("is-error");
        }
        return;
      }

      var lines = [
        dict.wa_intro,
        "",
        dict.wa_l_name + ": " + nama,
        dict.wa_l_phone + ": " + telepon,
        dict.wa_l_srv + ": " + srvLabel,
        dict.wa_l_loc + ": " + lokasi
      ];
      if (catatan) {
        lines.push(dict.wa_l_note + ": " + catatan);
      }

      var waUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));

      if (feedback) {
        feedback.textContent = dict.fb_prefix;
        var a = document.createElement("a");
        a.href = waUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.style.textDecoration = "underline";
        a.style.fontWeight = "600";
        a.textContent = dict.fb_link;
        feedback.appendChild(a);
        feedback.appendChild(document.createTextNode("."));
      }

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  var initialLang = "id";
  try {
    var stored = window.localStorage.getItem(LANG_KEY);
    if (stored === "en" || stored === "id") initialLang = stored;
  } catch (err) {
    initialLang = "id";
  }
  setLanguage(initialLang);
})();
