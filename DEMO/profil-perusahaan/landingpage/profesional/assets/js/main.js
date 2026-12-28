(() => {
  const translations = {
    id: {
      "top.address": "Menara Sudirman Lt. 18, Jakarta Selatan",
      "top.hours": "Senin – Jumat: 08.00 – 17.30 WIB",
      "nav.about": "Tentang",
      "nav.services": "Layanan",
      "nav.advantages": "Keunggulan",
      "nav.portfolio": "Portofolio",
      "nav.packages": "Paket",
      "nav.process": "Proses",
      "nav.faq": "FAQ",
      "nav.contact": "Kontak",
      "nav.cta": "Konsultasi",
      "mobile.langLabel": "Pilih Bahasa / Language",
      "mobile.directContact": "Kontak Langsung",
      "hero.badge": "MITRA STRATEGIS KORPORASI INDONESIA",
      "hero.title": "Membangun Fondasi Bisnis Tangguh & Pertumbuhan Terukur",
      "hero.desc": "Kami mendampingi perusahaan nasional dan multinasional dalam merancang strategi ekspansi, tata kelola operasional, serta infrastruktur bisnis modern yang berdaya saing tinggi.",
      "hero.ctaPrimary": "Konsultasi Eksekutif",
      "hero.ctaSecondary": "Lihat Rekam Jejak",
      "hero.stat1": "Tahun Pengalaman",
      "hero.stat2": "Proyek Korporasi",
      "hero.stat3": "Retensi Klien",
      "about.cert": "Tersertifikasi Manajemen Mutu",
      "about.tag": "TENTANG PERUSAHAAN",
      "about.title": "Integritas, Presisi, dan Inovasi dalam Setiap Langkah Strategis",
      "about.lead": "Didirikan pada tahun 2012 di Jakarta, PT Nusantara Prime Corporindo hadir menjawab kebutuhan transformasi bisnis yang terstruktur bagi perusahaan yang bertumbuh pesat.",
      "about.desc": "Dengan menggabungkan analisis pasar berbasis data, tata kelola berstandar internasional, serta pemahaman mendalam terhadap ekosistem industri Indonesia, kami memastikan setiap inisiatif bisnis memberikan dampak finansial dan operasional yang nyata.",
      "about.tab1": "Identitas & Nilai",
      "about.tab2": "Visi Perusahaan",
      "about.tab3": "Misi Strategis",
      "about.tab1Content": "Kami menjunjung tinggi transparansi tata kelola (GCG), akuntabilitas hasil kerja, dan kemitraan jangka panjang yang berorientasi pada keberlanjutan bisnis klien.",
      "about.tab2Content": "Menjadi firma konsultan dan pengembang infrastruktur bisnis terdepan di Asia Tenggara yang diakui atas keunggulan eksekusi dan dampak berkelanjutan.",
      "about.tab3Item1": "Menyediakan solusi strategis berbasis riset mendalam dan terukur.",
      "about.tab3Item2": "Meningkatkan efisiensi rantai nilai dan tata kelola operasional klien.",
      "about.tab3Item3": "Membangun ekosistem talenta dan teknologi yang adaptif terhadap perubahan pasar.",
      "about.cta": "Eksplorasi Layanan Kami",
      "services.tag": "SOLUSI & LAYANAN UTAMA",
      "services.title": "Layanan Korporasi Terintegrasi untuk Akselerasi Usaha",
      "services.subtitle": "Pendekatan menyeluruh dari perumusan strategi tingkat direksi hingga implementasi sistem operasional di lapangan.",
      "services.s1Title": "Konsultasi Strategi & Ekspansi",
      "services.s1Desc": "Perencanaan peta jalan pertumbuhan 5 tahun, studi kelayakan investasi, restrukturisasi portofolio bisnis, dan analisis penetrasi pasar baru.",
      "services.s1P1": "Feasibility Study & Valuasi Bisnis",
      "services.s1P2": "Strategi Merger & Kemitraan Strategis",
      "services.s1P3": "Perancangan Model Bisnis Berkelanjutan",
      "services.s2Title": "Transformasi Operasional & SOP",
      "services.s2Desc": "Optimalisasi proses kerja lintas divisi, penyusunan standar operasional baku, manajemen risiko, dan peningkatan efisiensi biaya operasional.",
      "services.s2P1": "Audit Efisiensi Proses & Rantai Pasok",
      "services.s2P2": "Penyusunan KPI & Sistem Manajemen Kinerja",
      "services.s2P3": "Implementasi Tata Kelola Perusahaan (GCG)",
      "services.s3Title": "Manajemen Proyek & PMO Terpadu",
      "services.s3Desc": "Pendampingan penuh pengelolaan proyek strategis skala besar, pengawasan vendor, pengendalian anggaran, hingga serah terima operasional.",
      "services.s3P1": "Pembentukan Project Management Office (PMO)",
      "services.s3P2": "Pengendalian Jadwal, Mutu & Anggaran",
      "services.s3P3": "Digitalisasi Pelaporan Eksekutif Real-Time",
      "services.cta": "Ajukan Proposal →",
      "video.tag": "PROFIL KORPORASI",
      "video.title": "Sekilas Pandang Budaya Kerja & Eksekusi Proyek Kami",
      "video.desc": "Saksikan bagaimana tim multidisiplin kami berkolaborasi bersama pemimpin industri untuk menghadirkan solusi yang presisi dan tepat waktu.",
      "adv.tag": "MENGAPA MEMILIH KAMI",
      "adv.title": "Keunggulan Kompetitif yang Menjamin Kepastian Hasil",
      "adv.desc": "Kami tidak hanya memberikan rekomendasi di atas kertas, tetapi mendampingi tim internal Anda hingga target tercapai secara terukur.",
      "adv.captionTitle": "Pendampingan Langsung Senior Partner",
      "adv.captionSub": "Setiap proyek dipimpin langsung oleh konsultan utama berpengalaman lebih dari 12 tahun.",
      "adv.a1Title": "Kerahasiaan & Kepatuhan Hukum Ketat",
      "adv.a1Desc": "Dilindungi perjanjian kerahasiaan (NDA) berlapis serta standar keamanan data korporasi yang memenuhi regulasi nasional maupun internasional.",
      "adv.a2Title": "Metodologi Berbasis Data & ROI Nyata",
      "adv.a2Desc": "Setiap keputusan strategis ditopang oleh pemodelan finansial yang teruji sehingga setiap investasi memberikan imbal hasil yang terukur.",
      "adv.a3Title": "Tim Multidisiplin Lintas Sektor",
      "adv.a3Desc": "Konsultan ahli dengan latar belakang keuangan, teknik industri, hukum korporasi, dan manajemen teknologi informasi dalam satu atap.",
      "adv.a4Title": "Ketepatan Waktu & Transfer Pengetahuan",
      "adv.a4Desc": "Disiplin terhadap jadwal pencapaian (milestone) disertai pelatihan komprehensif bagi tim internal klien agar mandiri setelah proyek selesai.",
      "port.tag": "PORTOFOLIO & DOKUMENTASI",
      "port.title": "Rekam Jejak Proyek & Fasilitas Korporasi",
      "port.subtitle": "Klik pada gambar untuk memperbesar dokumentasi proyek dan kegiatan pendampingan strategis kami.",
      "port.fAll": "Semua Proyek",
      "port.fStrategy": "Strategi & Ekspansi",
      "port.fOps": "Transformasi Operasional",
      "port.fInfra": "Infrastruktur & PMO",
      "port.c1Cat": "Strategi & Ekspansi",
      "port.c1Title": "Restrukturisasi Holding Manufaktur Nasional",
      "port.c1Desc": "Optimalisasi struktur anak perusahaan dan peningkatan margin EBITDA sebesar 18% dalam 12 bulan.",
      "port.c2Cat": "Transformasi Operasional",
      "port.c2Title": "Modernisasi Rantai Pasok & SOP Logistik",
      "port.c2Desc": "Integrasi sistem distribusi 14 gudang regional untuk memangkas waktu pengiriman hingga 32%.",
      "port.c3Cat": "Infrastruktur & PMO",
      "port.c3Title": "PMO Pembangunan Kawasan Industri Terpadu",
      "port.c3Desc": "Pengawasan jadwal dan tata kelola vendor untuk proyek pengembangan kawasan seluas 45 hektar.",
      "port.c4Cat": "Strategi & Ekspansi",
      "port.c4Title": "Studi Kelayakan Ekspansi Energi Terbarukan",
      "port.c4Desc": "Pemodelan investasi dan mitigasi regulasi untuk kemitraan strategis sektor energi bersih.",
      "port.c5Cat": "Transformasi Operasional",
      "port.c5Title": "Tata Kelola GCG & Manajemen Risiko Perbankan",
      "port.c5Desc": "Penyusunan kerangka kepatuhan dan audit internal untuk institusi keuangan regional.",
      "port.c6Cat": "Infrastruktur & PMO",
      "port.c6Title": "Executive Alignment & Change Management",
      "port.c6Desc": "Program akselerasi kepemimpinan dan penyelarasan visi bagi 120 manajer tingkat menengah dan atas.",
      "pkg.tag": "SKEMA KEMITRAAN",
      "pkg.title": "Pilihan Paket Pendampingan Korporasi",
      "pkg.subtitle": "Model kerja sama fleksibel yang disesuaikan dengan skala organisasi dan kompleksitas target bisnis Anda.",
      "pkg.p1Tier": "DIAGNOSTIC & AUDIT",
      "pkg.p1Name": "Corporate Assessment",
      "pkg.p1Period": "/ proyek",
      "pkg.p1Desc": "Evaluasi menyeluruh kesehatan operasional, keuangan, dan posisi kompetitif perusahaan.",
      "pkg.p1F1": "Audit Proses Bisnis & Keuangan (4 Minggu)",
      "pkg.p1F2": "Analisis Risiko & Kepatuhan Regulasi",
      "pkg.p1F3": "Laporan Rekomendasi Eksekutif",
      "pkg.p1F4": "2 Sesi Presentasi Direksi",
      "pkg.popular": "PALING DIMINATI",
      "pkg.p2Tier": "GROWTH & TRANSFORMATION",
      "pkg.p2Name": "Strategic Retainer",
      "pkg.p2Period": "/ kuartal",
      "pkg.p2Desc": "Pendampingan strategis berkelanjutan untuk ekspansi pasar dan restrukturisasi SOP.",
      "pkg.p2F1": "Semua cakupan Corporate Assessment",
      "pkg.p2F2": "Penyusunan Roadmap Ekspansi & KPI",
      "pkg.p2F3": "Pendampingan Implementasi Mingguan",
      "pkg.p2F4": "Dedicated Senior Partner & Analis",
      "pkg.p2F5": "Pelatihan Tim Internal & Evaluasi Bulanan",
      "pkg.p3Tier": "ENTERPRISE PMO",
      "pkg.p3Name": "Full-Scale PMO",
      "pkg.p3Price": "Enterprise",
      "pkg.p3Period": "/ tahun",
      "pkg.p3Desc": "Pengelolaan penuh proyek strategis berskala besar, M&A, atau ekspansi multi-wilayah.",
      "pkg.p3F1": "Pembentukan Unit PMO On-Site / Hybrid",
      "pkg.p3F2": "Feasibility Study & Due Diligence Lengkap",
      "pkg.p3F3": "Manajemen Vendor & Pengendalian Anggaran",
      "pkg.p3F4": "Dashboard Pelaporan Direksi Real-Time",
      "pkg.cta": "Pilih Skema Ini",
      "pkg.ctaPrimary": "Jadwalkan Diskusi",
      "proc.tag": "METODOLOGI KERJA",
      "proc.title": "4 Tahapan Terstruktur Menuju Eksekusi Optimal",
      "proc.subtitle": "Alur kerja transparan yang memastikan setiap inisiatif selaras dengan visi pemegang saham dan jajaran direksi.",
      "proc.s1Title": "Briefing & Diagnosa",
      "proc.s1Desc": "Pemetaan tantangan bisnis, pengumpulan data internal, serta penyelarasan ekspektasi bersama jajaran manajemen.",
      "proc.s2Title": "Riset & Perancangan",
      "proc.s2Desc": "Analisis industri, pemodelan finansial, dan perumusan arsitektur solusi yang terukur beserta indikator keberhasilan.",
      "proc.s3Title": "Eksekusi & Pendampingan",
      "proc.s3Desc": "Implementasi bertahap di lapangan bersama tim internal dengan pemantauan milestone secara berkala.",
      "proc.s4Title": "Evaluasi & Serah Terima",
      "proc.s4Desc": "Pengukuran dampak hasil kerja terhadap KPI awal, dokumentasi tata kelola, dan transfer kapabilitas penuh.",
      "testi.tag": "KEPERCAYAAN KLIEN",
      "testi.title": "Apa Kata Pemimpin Perusahaan Mitra Kami",
      "testi.t1Quote": "Nusantara Prime Corp membantu kami merapikan struktur operasional 6 anak usaha dalam waktu empat bulan. Laporan keuangan dan alur koordinasi direksi menjadi jauh lebih transparan dan cepat.",
      "testi.t1Role": "Direktur Utama — PT Sentosa Logistik Nusantara",
      "testi.t2Quote": "Studi kelayakan dan pendampingan PMO yang mereka lakukan sangat presisi. Proyek pembangunan fasilitas produksi baru kami selesai tepat jadwal tanpa pembengkakan anggaran.",
      "testi.t2Role": "VP Corporate Planning — IndoEnergy Mandiri Tbk",
      "testi.t3Quote": "Pendekatan berbasis data dari tim konsultan membuat keputusan ekspansi regional kami jauh lebih terukur. Mereka benar-benar bekerja sebagai mitra strategis jangka panjang.",
      "testi.t3Role": "Managing Director — Graha Kapital Asia",
      "faq.tag": "PERTANYAAN UMUM",
      "faq.title": "Pertanyaan yang Sering Diajukan (FAQ)",
      "faq.q1": "Sektor industri apa saja yang ditangani oleh Nusantara Prime Corp?",
      "faq.a1": "Kami memiliki rekam jejak mendalam di sektor manufaktur, logistik & rantai pasok, energi, jasa keuangan, properti komersial, serta perusahaan teknologi yang sedang melakukan ekspansi skala korporasi.",
      "faq.q2": "Bagaimana mekanisme kerahasiaan data perusahaan kami dijaga?",
      "faq.a2": "Sebelum proses pertukaran data dimulai, kedua belah pihak menandatangani Non-Disclosure Agreement (NDA) yang mengikat secara hukum. Seluruh dokumen disimpan dalam repositori terenkripsi dengan akses terbatas hanya bagi tim proyek terkait.",
      "faq.q3": "Berapa lama durasi rata-rata proyek konsultasi atau pendampingan?",
      "faq.a3": "Untuk tahap Corporate Assessment umumnya berlangsung 4 hingga 6 minggu. Sementara untuk pendampingan transformasi operasional atau PMO berkisar antara 3 hingga 12 bulan sesuai ruang lingkup yang disepakati.",
      "faq.q4": "Apakah perusahaan di luar Jabodetabek dapat menggunakan layanan ini?",
      "faq.a4": "Tentu. Kami melayani klien di seluruh wilayah Indonesia maupun Asia Tenggara dengan kombinasi penempatan tim langsung di lokasi (on-site) dan koordinasi digital terstruktur.",
      "cta.badge": "LANGKAH STRATEGIS BERIKUTNYA",
      "cta.title": "Siap Mengakselerasi Kinerja & Ekspansi Perusahaan Anda?",
      "cta.desc": "Jadwalkan sesi diskusi rahasia bersama Senior Partner kami untuk memetakan peluang pertumbuhan bisnis Anda tahun ini.",
      "cta.btnPrimary": "Jadwalkan Pertemuan",
      "cta.btnWa": "Hubungi via WhatsApp",
      "contact.tag": "HUBUNGI KAMI",
      "contact.title": "Mulai Diskusi Strategis Bersama Tim Kami",
      "contact.subtitle": "Silakan lengkapi formulir di bawah ini atau kunjungi kantor pusat kami di kawasan bisnis Sudirman, Jakarta.",
      "contact.officeTitle": "Kantor Pusat Jakarta",
      "contact.addrLabel": "Alamat:",
      "contact.addrVal": "Menara Sudirman Lt. 18, Jl. Jend. Sudirman Kav. 60, Jakarta Selatan 12190",
      "contact.phoneLabel": "Telepon:",
      "form.heading": "Formulir Permintaan Konsultasi",
      "form.sub": "Tim konsultan kami akan merespons dalam maksimal 1x24 jam hari kerja.",
      "form.nameLabel": "Nama Lengkap *",
      "form.companyLabel": "Nama Perusahaan *",
      "form.emailLabel": "Email Korporat *",
      "form.phoneLabel": "Nomor Telepon / WhatsApp *",
      "form.topicLabel": "Topik Layanan *",
      "form.optDefault": "-- Pilih Layanan yang Dibutuhkan --",
      "form.opt1": "Konsultasi Strategi & Ekspansi",
      "form.opt2": "Transformasi Operasional & SOP",
      "form.opt3": "Manajemen Proyek & PMO Terpadu",
      "form.opt4": "Corporate Assessment / Audit",
      "form.msgLabel": "Ringkasan Kebutuhan *",
      "form.submit": "Kirim Permintaan Konsultasi",
      "footer.about": "Mitra strategis transformasi bisnis, tata kelola perusahaan, dan manajemen proyek terpadu untuk pertumbuhan berkelanjutan di Indonesia.",
      "footer.navTitle": "Navigasi Cepat",
      "footer.infoTitle": "Informasi & Dukungan",
      "footer.legalTitle": "Legalitas & Alamat",
      "footer.rights": "Hak Cipta Dilindungi Undang-Undang.",
      "wa.tooltip": "Konsultasi Cepat"
    },
    en: {
      "top.address": "Menara Sudirman 18th Fl., South Jakarta",
      "top.hours": "Monday – Friday: 08:00 – 17:30 WIB",
      "nav.about": "About",
      "nav.services": "Services",
      "nav.advantages": "Advantages",
      "nav.portfolio": "Portfolio",
      "nav.packages": "Packages",
      "nav.process": "Process",
      "nav.faq": "FAQ",
      "nav.contact": "Contact",
      "nav.cta": "Consult",
      "mobile.langLabel": "Select Language / Bahasa",
      "mobile.directContact": "Direct Contact",
      "hero.badge": "INDONESIA'S STRATEGIC CORPORATE PARTNER",
      "hero.title": "Building Resilient Business Foundations & Measurable Growth",
      "hero.desc": "We partner with national and multinational enterprises to architect expansion strategies, operational governance, and high-competitiveness modern business infrastructure.",
      "hero.ctaPrimary": "Executive Consultation",
      "hero.ctaSecondary": "View Track Record",
      "hero.stat1": "Years of Experience",
      "hero.stat2": "Corporate Projects",
      "hero.stat3": "Client Retention",
      "about.cert": "Quality Management Certified",
      "about.tag": "ABOUT THE COMPANY",
      "about.title": "Integrity, Precision, and Innovation in Every Strategic Move",
      "about.lead": "Founded in 2012 in Jakarta, PT Nusantara Prime Corporindo addresses the structured business transformation needs of fast-growing enterprises.",
      "about.desc": "By combining data-driven market intelligence, international-standard governance, and deep insight into Indonesia's industrial ecosystem, we ensure every corporate initiative delivers tangible financial and operational impact.",
      "about.tab1": "Identity & Values",
      "about.tab2": "Corporate Vision",
      "about.tab3": "Strategic Mission",
      "about.tab1Content": "We uphold Good Corporate Governance (GCG) transparency, outcome accountability, and long-term partnerships focused on client sustainability.",
      "about.tab2Content": "To become Southeast Asia's premier business consulting and infrastructure development firm recognized for execution excellence and lasting impact.",
      "about.tab3Item1": "Deliver deeply researched and measurable strategic solutions.",
      "about.tab3Item2": "Elevate client value-chain efficiency and operational governance.",
      "about.tab3Item3": "Build adaptive talent and technology ecosystems resilient to market shifts.",
      "about.cta": "Explore Our Services",
      "services.tag": "CORE SOLUTIONS & SERVICES",
      "services.title": "Integrated Corporate Services for Business Acceleration",
      "services.subtitle": "An end-to-end approach from boardroom strategy formulation to on-the-ground operational system deployment.",
      "services.s1Title": "Strategy & Expansion Advisory",
      "services.s1Desc": "5-year growth roadmap planning, investment feasibility studies, business portfolio restructuring, and new market entry analysis.",
      "services.s1P1": "Feasibility Studies & Business Valuation",
      "services.s1P2": "M&A Strategy & Strategic Partnerships",
      "services.s1P3": "Sustainable Business Model Architecture",
      "services.s2Title": "Operational Transformation & SOP",
      "services.s2Desc": "Cross-divisional workflow optimization, standard operating procedure design, risk management, and operational cost efficiency.",
      "services.s2P1": "Process & Supply Chain Efficiency Audit",
      "services.s2P2": "KPI Design & Performance Management Systems",
      "services.s2P3": "Good Corporate Governance (GCG) Implementation",
      "services.s3Title": "Integrated Project Management & PMO",
      "services.s3Desc": "Comprehensive oversight of large-scale strategic projects, vendor supervision, budget control, and operational handover.",
      "services.s3P1": "Project Management Office (PMO) Setup",
      "services.s3P2": "Schedule, Quality & Budget Governance",
      "services.s3P3": "Real-Time Executive Reporting Digitalization",
      "services.cta": "Request Proposal →",
      "video.tag": "CORPORATE PROFILE",
      "video.title": "Inside Our Work Culture & Project Execution",
      "video.desc": "Discover how our multidisciplinary teams collaborate with industry leaders to deliver precise and timely solutions.",
      "adv.tag": "WHY CHOOSE US",
      "adv.title": "Competitive Advantages Ensuring Certainty of Results",
      "adv.desc": "We go beyond theoretical recommendations—working alongside your internal teams until measurable targets are achieved.",
      "adv.captionTitle": "Direct Senior Partner Involvement",
      "adv.captionSub": "Every engagement is led directly by principal consultants with over 12 years of experience.",
      "adv.a1Title": "Strict Confidentiality & Legal Compliance",
      "adv.a1Desc": "Protected by multi-layered Non-Disclosure Agreements (NDAs) and corporate data security standards compliant with national and international laws.",
      "adv.a2Title": "Data-Driven Methodology & Proven ROI",
      "adv.a2Desc": "Every strategic decision is backed by rigorous financial modeling so every investment generates measurable returns.",
      "adv.a3Title": "Cross-Sector Multidisciplinary Team",
      "adv.a3Desc": "Specialists in corporate finance, industrial engineering, corporate law, and IT management working seamlessly under one roof.",
      "adv.a4Title": "On-Time Delivery & Knowledge Transfer",
      "adv.a4Desc": "Strict milestone discipline paired with comprehensive training so your internal team sustains results independently.",
      "port.tag": "PORTFOLIO & TRACK RECORD",
      "port.title": "Project Track Record & Corporate Engagements",
      "port.subtitle": "Click any image to enlarge project documentation and strategic advisory highlights.",
      "port.fAll": "All Projects",
      "port.fStrategy": "Strategy & Expansion",
      "port.fOps": "Operational Transformation",
      "port.fInfra": "Infrastructure & PMO",
      "port.c1Cat": "Strategy & Expansion",
      "port.c1Title": "National Manufacturing Holding Restructuring",
      "port.c1Desc": "Subsidiary structure optimization driving an 18% EBITDA margin improvement within 12 months.",
      "port.c2Cat": "Operational Transformation",
      "port.c2Title": "Supply Chain & Logistics SOP Modernization",
      "port.c2Desc": "Integrated distribution across 14 regional warehouses, reducing delivery lead times by 32%.",
      "port.c3Cat": "Infrastructure & PMO",
      "port.c3Title": "Integrated Industrial Estate Development PMO",
      "port.c3Desc": "Schedule control and vendor governance for a 45-hectare commercial estate development.",
      "port.c4Cat": "Strategy & Expansion",
      "port.c4Title": "Renewable Energy Expansion Feasibility Study",
      "port.c4Desc": "Investment modeling and regulatory mitigation for clean energy strategic partnerships.",
      "port.c5Cat": "Operational Transformation",
      "port.c5Title": "Banking GCG Governance & Risk Management",
      "port.c5Desc": "Compliance framework and internal audit architecture for a regional financial institution.",
      "port.c6Cat": "Infrastructure & PMO",
      "port.c6Title": "Executive Alignment & Change Management",
      "port.c6Desc": "Leadership acceleration and vision alignment program for 120 middle and senior managers.",
      "pkg.tag": "PARTNERSHIP MODELS",
      "pkg.title": "Corporate Advisory Engagement Packages",
      "pkg.subtitle": "Flexible engagement models tailored to your organization's scale and strategic complexity.",
      "pkg.p1Tier": "DIAGNOSTIC & AUDIT",
      "pkg.p1Name": "Corporate Assessment",
      "pkg.p1Period": "/ project",
      "pkg.p1Desc": "Comprehensive evaluation of operational health, financial performance, and competitive positioning.",
      "pkg.p1F1": "Business & Financial Process Audit (4 Weeks)",
      "pkg.p1F2": "Risk & Regulatory Compliance Analysis",
      "pkg.p1F3": "Executive Recommendation Report",
      "pkg.p1F4": "2 Board of Directors Briefing Sessions",
      "pkg.popular": "MOST POPULAR",
      "pkg.p2Tier": "GROWTH & TRANSFORMATION",
      "pkg.p2Name": "Strategic Retainer",
      "pkg.p2Period": "/ quarter",
      "pkg.p2Desc": "Continuous strategic advisory for market expansion and SOP restructuring.",
      "pkg.p2F1": "Everything in Corporate Assessment",
      "pkg.p2F2": "Expansion Roadmap & KPI Architecture",
      "pkg.p2F3": "Weekly Implementation Guidance",
      "pkg.p2F4": "Dedicated Senior Partner & Analyst",
      "pkg.p2F5": "Internal Team Training & Monthly Review",
      "pkg.p3Tier": "ENTERPRISE PMO",
      "pkg.p3Name": "Full-Scale PMO",
      "pkg.p3Price": "Enterprise",
      "pkg.p3Period": "/ year",
      "pkg.p3Desc": "End-to-end governance of large-scale strategic projects, M&A, or multi-region rollouts.",
      "pkg.p3F1": "On-Site / Hybrid PMO Unit Establishment",
      "pkg.p3F2": "Full Feasibility Study & Due Diligence",
      "pkg.p3F3": "Vendor Management & Budget Control",
      "pkg.p3F4": "Real-Time Executive Reporting Dashboard",
      "pkg.cta": "Select This Model",
      "pkg.ctaPrimary": "Schedule Discussion",
      "proc.tag": "WORK METHODOLOGY",
      "proc.title": "4 Structured Phases Toward Optimal Execution",
      "proc.subtitle": "A transparent workflow ensuring every initiative aligns with shareholder and board expectations.",
      "proc.s1Title": "Briefing & Diagnostics",
      "proc.s1Desc": "Mapping business challenges, gathering internal data, and aligning expectations with leadership.",
      "proc.s2Title": "Research & Architecture",
      "proc.s2Desc": "Industry benchmarking, financial modeling, and designing measurable solution blueprints.",
      "proc.s3Title": "Execution & Advisory",
      "proc.s3Desc": "Phased field implementation alongside internal teams with regular milestone tracking.",
      "proc.s4Title": "Evaluation & Handover",
      "proc.s4Desc": "Measuring impact against baseline KPIs, governance documentation, and full capability transfer.",
      "testi.tag": "CLIENT TRUST",
      "testi.title": "What Our Partner Company Leaders Say",
      "testi.t1Quote": "Nusantara Prime Corp helped us streamline the operational structure of 6 subsidiaries in four months. Financial reporting and board coordination became vastly faster and more transparent.",
      "testi.t1Role": "President Director — PT Sentosa Logistik Nusantara",
      "testi.t2Quote": "Their feasibility study and PMO oversight were remarkably precise. Our new production facility was completed right on schedule with zero budget overrun.",
      "testi.t2Role": "VP Corporate Planning — IndoEnergy Mandiri Tbk",
      "testi.t3Quote": "The consulting team's data-driven approach made our regional expansion decisions far more measurable. They truly operate as a long-term strategic partner.",
      "testi.t3Role": "Managing Director — Graha Kapital Asia",
      "faq.tag": "COMMON QUESTIONS",
      "faq.title": "Frequently Asked Questions (FAQ)",
      "faq.q1": "Which industry sectors does Nusantara Prime Corp serve?",
      "faq.a1": "We have deep track records across manufacturing, logistics & supply chain, energy, financial services, commercial real estate, and scaling technology enterprises.",
      "faq.q2": "How is our company's data confidentiality safeguarded?",
      "faq.a2": "Before any data exchange begins, both parties sign a legally binding Non-Disclosure Agreement (NDA). All documents reside in encrypted repositories restricted strictly to assigned project personnel.",
      "faq.q3": "What is the typical duration of a consulting or advisory engagement?",
      "faq.a3": "Corporate Assessments generally span 4 to 6 weeks, while operational transformation or PMO engagements range from 3 to 12 months depending on agreed scope.",
      "faq.q4": "Can companies outside Greater Jakarta engage your services?",
      "faq.a4": "Absolutely. We serve clients across Indonesia and Southeast Asia through a combination of on-site team deployment and structured digital coordination.",
      "cta.badge": "NEXT STRATEGIC STEP",
      "cta.title": "Ready to Accelerate Your Company's Performance & Expansion?",
      "cta.desc": "Schedule a confidential session with our Senior Partners to map out your growth opportunities this year.",
      "cta.btnPrimary": "Schedule Meeting",
      "cta.btnWa": "Chat via WhatsApp",
      "contact.tag": "CONTACT US",
      "contact.title": "Start a Strategic Conversation With Our Team",
      "contact.subtitle": "Complete the form below or visit our headquarters in Jakarta's Sudirman Central Business District.",
      "contact.officeTitle": "Jakarta Headquarters",
      "contact.addrLabel": "Address:",
      "contact.addrVal": "Menara Sudirman 18th Fl., Jl. Jend. Sudirman Kav. 60, South Jakarta 12190",
      "contact.phoneLabel": "Phone:",
      "form.heading": "Consultation Request Form",
      "form.sub": "Our consulting team will respond within 1 business day.",
      "form.nameLabel": "Full Name *",
      "form.companyLabel": "Company Name *",
      "form.emailLabel": "Corporate Email *",
      "form.phoneLabel": "Phone / WhatsApp Number *",
      "form.topicLabel": "Service Topic *",
      "form.optDefault": "-- Select Required Service --",
      "form.opt1": "Strategy & Expansion Advisory",
      "form.opt2": "Operational Transformation & SOP",
      "form.opt3": "Integrated Project Management & PMO",
      "form.opt4": "Corporate Assessment / Audit",
      "form.msgLabel": "Requirement Summary *",
      "form.submit": "Submit Consultation Request",
      "footer.about": "Strategic partner in business transformation, corporate governance, and integrated project management for sustainable growth in Indonesia.",
      "footer.navTitle": "Quick Navigation",
      "footer.infoTitle": "Information & Support",
      "footer.legalTitle": "Credentials & Address",
      "footer.rights": "All Rights Reserved.",
      "wa.tooltip": "Quick Consultation"
    }
  };

  let currentLang = "id";

  // Smooth Bilingual Switcher (Indonesian Default)
  function setLanguage(lang) {
    if (!translations[lang] || lang === currentLang) return;
    currentLang = lang;
    document.body.classList.add("lang-switching");

    setTimeout(() => {
      document.documentElement.lang = lang;
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) {
          el.textContent = translations[lang][key];
        }
      });

      document.querySelectorAll(".lang-btn").forEach((btn) => {
        const isMatch = btn.getAttribute("data-lang") === lang;
        btn.classList.toggle("active", isMatch);
        btn.setAttribute("aria-pressed", String(isMatch));
      });

      document.body.classList.remove("lang-switching");
    }, 150);
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.getAttribute("data-lang")));
  });

  // Sticky Header Shadow & Active Nav Highlight + Back to Top
  const header = document.getElementById("siteHeader");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function onScroll() {
    const scrollY = window.scrollY;
    header.classList.toggle("scrolled", scrollY > 30);
    backToTop.classList.toggle("visible", scrollY > 500);

    let activeId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollY >= top) {
        activeId = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Advanced Mobile Menu Drawer
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileCloseBtn = document.getElementById("mobileCloseBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileBackdrop = document.getElementById("mobileBackdrop");

  function toggleDrawer(open) {
    mobileDrawer.classList.toggle("open", open);
    mobileBackdrop.classList.toggle("open", open);
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  mobileMenuBtn.addEventListener("click", () => toggleDrawer(true));
  mobileCloseBtn.addEventListener("click", () => toggleDrawer(false));
  mobileBackdrop.addEventListener("click", () => toggleDrawer(false));
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => toggleDrawer(false));
  });

  // Interactive Tabs (About Section)
  document.querySelectorAll("[data-tabs]").forEach((tabContainer) => {
    const buttons = tabContainer.querySelectorAll(".tab-btn");
    const panels = tabContainer.querySelectorAll(".tab-panel");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-tab");
        buttons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        panels.forEach((p) => p.classList.remove("active"));

        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        const activePanel = tabContainer.querySelector(`#${target}`);
        if (activePanel) activePanel.classList.add("active");
      });
    });
  });

  // Simple Content Filter (Portfolio)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      galleryItems.forEach((item) => {
        const cat = item.getAttribute("data-category");
        const show = filter === "all" || cat === filter;
        item.classList.toggle("hidden", !show);
      });
    });
  });

  // Interactive Gallery Lightbox
  const lightbox = document.getElementById("lightboxModal");
  const lbImage = document.getElementById("lbImage");
  const lbTitle = document.getElementById("lbTitle");
  const lbDesc = document.getElementById("lbDesc");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");
  let visibleItems = [];
  let currentLbIndex = 0;

  function updateLightbox(index) {
    if (!visibleItems.length) return;
    currentLbIndex = (index + visibleItems.length) % visibleItems.length;
    const item = visibleItems[currentLbIndex];
    const img = item.querySelector("img");
    const title = item.querySelector("h3");
    const desc = item.querySelector("p");

    lbImage.src = img.src;
    lbImage.alt = img.alt;
    lbTitle.textContent = title ? title.textContent : "";
    lbDesc.textContent = desc ? desc.textContent : "";
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      visibleItems = galleryItems.filter((el) => !el.classList.contains("hidden"));
      const idx = visibleItems.indexOf(item);
      updateLightbox(idx >= 0 ? idx : 0);
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => updateLightbox(currentLbIndex - 1));
  lbNext.addEventListener("click", () => updateLightbox(currentLbIndex + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") updateLightbox(currentLbIndex - 1);
    if (e.key === "ArrowRight") updateLightbox(currentLbIndex + 1);
  });

  // Testimonial Slider
  const track = document.getElementById("testimonialTrack");
  const slides = Array.from(track.children);
  const dotsContainer = document.getElementById("sliderDots");
  const prevBtn = document.getElementById("prevTesti");
  const nextBtn = document.getElementById("nextTesti");
  let slideIdx = 0;

  slides.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `slider-dot${idx === 0 ? " active" : ""}`;
    dot.setAttribute("aria-label", `Slide ${idx + 1}`);
    dot.addEventListener("click", () => goToSlide(idx));
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.children);

  function goToSlide(idx) {
    slideIdx = (idx + slides.length) % slides.length;
    track.style.transform = `translateX(-${slideIdx * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === slideIdx));
  }

  prevBtn.addEventListener("click", () => goToSlide(slideIdx - 1));
  nextBtn.addEventListener("click", () => goToSlide(slideIdx + 1));

  // FAQ Accordion
  const accordionItems = document.querySelectorAll(".accordion-item");
  accordionItems.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    const panel = item.querySelector(".accordion-panel");

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");

      accordionItems.forEach((other) => {
        other.classList.remove("active");
        other.querySelector(".accordion-trigger").setAttribute("aria-expanded", "false");
        other.querySelector(".accordion-panel").style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("active");
        trigger.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });

  // Scroll Reveal Animation via IntersectionObserver
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  // Validated Contact Form
  const contactForm = document.getElementById("contactForm");
  const feedbackEl = document.getElementById("formFeedback");

  function setFieldError(inputEl, errEl, message) {
    const group = inputEl.closest(".form-group");
    if (message) {
      group.classList.add("invalid");
      errEl.textContent = message;
      return false;
    } else {
      group.classList.remove("invalid");
      errEl.textContent = "";
      return true;
    }
  }

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const isId = currentLang === "id";

    const nameEl = document.getElementById("fullName");
    const companyEl = document.getElementById("companyName");
    const emailEl = document.getElementById("emailAddr");
    const phoneEl = document.getElementById("phoneNum");
    const topicEl = document.getElementById("serviceTopic");
    const msgEl = document.getElementById("messageBody");

    const vName = setFieldError(
      nameEl,
      document.getElementById("errName"),
      nameEl.value.trim().length < 3
        ? isId ? "Nama lengkap minimal 3 karakter." : "Full name must be at least 3 characters."
        : ""
    );

    const vComp = setFieldError(
      companyEl,
      document.getElementById("errCompany"),
      companyEl.value.trim().length < 2
        ? isId ? "Nama perusahaan wajib diisi." : "Company name is required."
        : ""
    );

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const vEmail = setFieldError(
      emailEl,
      document.getElementById("errEmail"),
      !emailRegex.test(emailEl.value.trim())
        ? isId ? "Masukkan alamat email yang valid." : "Please enter a valid email address."
        : ""
    );

    const phoneRegex = /^[0-9+\-\s()]{8,18}$/;
    const vPhone = setFieldError(
      phoneEl,
      document.getElementById("errPhone"),
      !phoneRegex.test(phoneEl.value.trim())
        ? isId ? "Masukkan nomor telepon/WhatsApp yang valid (8-18 digit)." : "Enter a valid phone/WhatsApp number (8-18 digits)."
        : ""
    );

    const vTopic = setFieldError(
      topicEl,
      document.getElementById("errTopic"),
      !topicEl.value
        ? isId ? "Silakan pilih topik layanan." : "Please select a service topic."
        : ""
    );

    const vMsg = setFieldError(
      msgEl,
      document.getElementById("errMsg"),
      msgEl.value.trim().length < 15
        ? isId ? "Ringkasan kebutuhan minimal 15 karakter." : "Requirement summary must be at least 15 characters."
        : ""
    );

    if (vName && vComp && vEmail && vPhone && vTopic && vMsg) {
      feedbackEl.className = "form-feedback success";
      feedbackEl.textContent = isId
        ? "Terima kasih! Permintaan konsultasi Anda telah tervalidasi dan siap diteruskan ke tim konsultan kami."
        : "Thank you! Your consultation request has been validated and is ready to be routed to our consulting team.";
      contactForm.reset();
    } else {
      feedbackEl.className = "form-feedback error";
      feedbackEl.textContent = isId
        ? "Mohon periksa kembali kolom yang ditandai merah di atas."
        : "Please review the highlighted fields above.";
    }
  });

  // Dynamic Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
