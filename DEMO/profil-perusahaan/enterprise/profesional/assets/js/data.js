/**
 * ASTRA NUSA — BASIS DATA DEMO DWIBAHASA (ID / EN)
 * Semua angka, legalitas, sertifikasi, testimoni, dan data prospek
 * adalah DATA CONTOH (DEMO) untuk keperluan demonstrasi template.
 * Perubahan di Panel Admin CMS disimpan di localStorage ('astra_nusa_cms_v1').
 */

window.ASTRA_DEFAULT_DATA = {
  meta: {
    version: '1.0.0-demo',
    isDemo: true,
    maxPhotos: 30,
    maxVideos: 3
  },
  company: {
    name: 'Astra Nusa',
    legalName: 'PT Astra Nusa Persada (Contoh)',
    foundedYear: 1998,
    tagline: {
      id: 'Infrastruktur, Rekayasa & Solusi Strategis Nasional',
      en: 'National Infrastructure, Engineering & Strategic Solutions'
    },
    positioning: {
      id: 'Grup induk terintegrasi yang merancang, membangun, dan mengelola aset infrastruktur strategis, energi terbarukan, serta kawasan industri di seluruh Indonesia sejak 1998 (Contoh).',
      en: 'An integrated holding group designing, building, and operating strategic infrastructure, renewable energy, and industrial corridor assets across Indonesia since 1998 (Sample).'
    },
    email: 'sekretariat@contoh-astranusa.co.id',
    phone: '+62 21 5098 1200',
    whatsapp: '6281234567890',
    hours: {
      id: 'Senin – Jumat, 08.00 – 17.30 WIB',
      en: 'Monday – Friday, 08:00 – 17:30 WIB'
    },
    registration: 'AHU-0018942.AH.01.01 (Contoh Legalitas)',
    npwp: '01.234.567.8-091.000 (Contoh)',
    seoTitleSuffix: 'Astra Nusa',
    seoDefaultDesc: {
      id: 'PT Astra Nusa Persada (Contoh) — Holding infrastruktur, energi, rekayasa teknik, dan manajemen kawasan industri di Indonesia.',
      en: 'PT Astra Nusa Persada (Sample) — Integrated infrastructure, energy, engineering, and industrial estate holding in Indonesia.'
    },
    socials: {
      linkedin: 'https://linkedin.com',
      youtube: 'https://youtube.com',
      instagram: 'https://instagram.com'
    }
  },
  announcement: {
    enabled: true,
    text: {
      id: 'Laporan Keberlanjutan & Profil Korporat 2026 (Contoh) kini tersedia untuk diunduh oleh mitra strategis.',
      en: 'The 2026 Sustainability & Corporate Dossier (Sample) is now available for strategic partners.'
    },
    linkLabel: {
      id: 'Unduh Ringkasan',
      en: 'Download Brief'
    },
    linkUrl: 'profil-sejarah.html#unduh-profil',
    startDate: '2026-01-01',
    endDate: '2027-12-31'
  },
  branches: [
    {
      id: 'hq-jakarta',
      name: { id: 'Kantor Pusat Jakarta', en: 'Jakarta Headquarters' },
      type: { id: 'Kantor Pusat', en: 'Headquarters' },
      address: 'Menara Astra Nusa Lt. 28, Jl. Jend. Sudirman Kav. 52-53, Jakarta Selatan 12190 (Contoh)',
      phone: '+62 21 5098 1200',
      email: 'jakarta@contoh-astranusa.co.id',
      mapsUrl: 'https://www.google.com/maps?q=-6.2253,106.8095&output=embed',
      mapsLink: 'https://maps.google.com/?q=-6.2253,106.8095'
    },
    {
      id: 'regional-surabaya',
      name: { id: 'Kantor Regional Jawa Timur', en: 'East Java Regional Office' },
      type: { id: 'Kantor Regional', en: 'Regional Office' },
      address: 'Gedung Graha Pelabuhan Lt. 9, Jl. Mayjen Sungkono No. 89, Surabaya 60225 (Contoh)',
      phone: '+62 31 5678 4410',
      email: 'surabaya@contoh-astranusa.co.id',
      mapsUrl: 'https://www.google.com/maps?q=-7.2892,112.7176&output=embed',
      mapsLink: 'https://maps.google.com/?q=-7.2892,112.7176'
    },
    {
      id: 'hub-makassar',
      name: { id: 'Hub Operasional Indonesia Timur', en: 'Eastern Indonesia Operations Hub' },
      type: { id: 'Hub Proyek', en: 'Project Hub' },
      address: 'Kawasan Bisnis Pesisir Blok B-4, Jl. Metro Tanjung Bunga, Makassar 90122 (Contoh)',
      phone: '+62 411 8892 310',
      email: 'makassar@contoh-astranusa.co.id',
      mapsUrl: 'https://www.google.com/maps?q=-5.1617,119.3941&output=embed',
      mapsLink: 'https://maps.google.com/?q=-5.1617,119.3941'
    }
  ],
  kpis: [
    { value: '28+', label: { id: 'Tahun Rekam Jejak (Contoh)', en: 'Years Operating (Sample)' }, code: '01' },
    { value: '142', label: { id: 'Proyek Strategis Selesai (Contoh)', en: 'Completed Projects (Sample)' }, code: '02' },
    { value: '18', label: { id: 'Provinsi Terjangkau (Contoh)', en: 'Provinces Covered (Sample)' }, code: '03' },
    { value: 'Rp14,8T', label: { id: 'Nilai Aset Kelolaan (Contoh)', en: 'Assets Under Management (Sample)' }, code: '04' }
  ],
  growthCurve: [
    { year: '2018', value: 6.2 },
    { year: '2019', value: 7.4 },
    { year: '2020', value: 7.1 },
    { year: '2021', value: 8.9 },
    { year: '2022', value: 10.6 },
    { year: '2023', value: 12.1 },
    { year: '2024', value: 13.5 },
    { year: '2025', value: 14.8 }
  ],
  timeline: [
    {
      year: '1998',
      title: { id: 'Pendirian Perseroan', en: 'Corporate Foundation' },
      desc: {
        id: 'Berdiri di Jakarta sebagai konsultan rekayasa sipil dan perencanaan pelabuhan regional dengan 18 tenaga ahli (Contoh).',
        en: 'Founded in Jakarta as a civil engineering and regional port planning consultancy with 18 specialists (Sample).'
      },
      milestone: { id: 'Kantor pertama di Kuningan, Jakarta', en: 'First office in Kuningan, Jakarta' }
    },
    {
      year: '2004',
      title: { id: 'Ekspansi EPC & Maritim', en: 'EPC & Maritime Expansion' },
      desc: {
        id: 'Memperoleh izin usaha konstruksi terintegrasi EPC dan menyelesaikan terminal logistik pertama di koridor pantai utara Jawa (Contoh).',
        en: 'Secured integrated EPC licensing and completed our first logistics terminal along the northern Java corridor (Sample).'
      },
      milestone: { id: '24 proyek infrastruktur terselesaikan', en: '24 infrastructure projects delivered' }
    },
    {
      year: '2012',
      title: { id: 'Pembentukan Holding Terpadu', en: 'Integrated Holding Formation' },
      desc: {
        id: 'Restrukturisasi menjadi empat pilar usaha: Infrastruktur, Energi, Kawasan Industri, dan Konsultansi Tata Kelola (Contoh).',
        en: 'Restructured into four business pillars: Infrastructure, Energy, Industrial Estates, and Governance Advisory (Sample).'
      },
      milestone: { id: 'Sertifikasi mutu ISO 9001 pertama', en: 'First ISO 9001 quality certification' }
    },
    {
      year: '2019',
      title: { id: 'Transisi Energi Terbarukan', en: 'Renewable Energy Transition' },
      desc: {
        id: 'Meluncurkan unit surya industri dan efisiensi energi dengan target pengurangan emisi karbon operasional hingga 38% (Contoh).',
        en: 'Launched industrial solar and energy efficiency unit targeting a 38% reduction in operational carbon intensity (Sample).'
      },
      milestone: { id: 'Portofolio panel surya 85 MWp (Contoh)', en: '85 MWp solar portfolio (Sample)' }
    },
    {
      year: '2025',
      title: { id: 'Standar Infrastruktur Berkelanjutan', en: 'Sustainable Infrastructure Benchmark' },
      desc: {
        id: 'Mengelola aset strategis senilai Rp14,8 triliun (Contoh) di 18 provinsi dengan komitmen tata kelola transparan dan keselamatan kerja nol kecelakaan.',
        en: 'Managing IDR 14.8 trillion in strategic assets (Sample) across 18 provinces with transparent governance and zero-incident safety targets.'
      },
      milestone: { id: '3.200+ profesional aktif (Contoh)', en: '3,200+ active professionals (Sample)' }
    }
  ],
  services: [
    {
      id: 'srv-infra',
      slug: 'infrastruktur-konektivitas',
      code: '01',
      status: 'published',
      order: 1,
      image: '04-koridor-infrastruktur.webp',
      category: { id: 'Konstruksi & EPC', en: 'Construction & EPC' },
      title: { id: 'Infrastruktur & Konektivitas', en: 'Infrastructure & Connectivity' },
      summary: {
        id: 'Perancangan dan konstruksi jembatan bentang panjang, pelabuhan logistik terpadu, serta jalur konektivitas antarpulau.',
        en: 'Design and construction of long-span bridges, integrated logistics ports, and inter-island connectivity corridors.'
      },
      segment: { id: 'BUMN, Pemerintah & Operator Logistik', en: 'SOEs, Government & Logistics Operators' },
      scope: {
        id: ['Studi kelayakan teknis & geoteknik', 'Engineering, Procurement & Construction (EPC)', 'Manajemen keselamatan konstruksi (SMK3)', 'Operasi dan pemeliharaan jangka panjang'],
        en: ['Technical & geotechnical feasibility studies', 'Engineering, Procurement & Construction (EPC)', 'Construction safety management (SMK3)', 'Long-term operations & maintenance']
      },
      process: {
        id: ['Penilaian Awal & Studi Koridor', 'Desain Rekayasa Terperinci (DED)', 'Pelaksanaan Konstruksi Terkontrol', 'Uji Beban, Serah Terima & O&M'],
        en: ['Initial Corridor Assessment', 'Detailed Engineering Design (DED)', 'Controlled Construction Execution', 'Load Testing, Handover & O&M']
      },
      deliverables: {
        id: ['Dokumen DED & BIM terintegrasi', 'Laporan mutu material bersertifikat', 'Sertifikat laik fungsi struktur', 'Panduan pemeliharaan 20 tahun'],
        en: ['Integrated DED & BIM dossier', 'Certified material quality reports', 'Structural fitness certification', '20-year maintenance manual']
      },
      requirements: {
        id: ['Kerangka Acuan Kerja (KAK) proyek', 'Data lahan atau koridor lokasi', 'Target kapasitas operasional & jadwal'],
        en: ['Project Terms of Reference (TOR)', 'Land or corridor location dossier', 'Target operational capacity & timeline']
      },
      benefits: {
        id: 'Pengurangan biaya logistik hingga 22% (Contoh) melalui integrasi pelabuhan, rel, dan jalan akses utama.',
        en: 'Logistics cost reduction up to 22% (Sample) via integrated port, rail, and arterial access engineering.'
      }
    },
    {
      id: 'srv-energy',
      slug: 'energi-transisi-bersih',
      code: '02',
      status: 'published',
      order: 2,
      image: '01-gedung-kantor-pusat.webp',
      category: { id: 'Energi & Utilitas', en: 'Energy & Utilities' },
      title: { id: 'Energi & Transisi Bersih', en: 'Energy & Clean Transition' },
      summary: {
        id: 'Pengembangan pembangkit surya skala industri, sistem penyimpanan energi baterai, dan audit efisiensi daya kawasan.',
        en: 'Development of utility-scale industrial solar, battery energy storage systems, and estate power efficiency audits.'
      },
      segment: { id: 'Manufaktur, Kawasan Industri & Data Center', en: 'Manufacturing, Industrial Estates & Data Centers' },
      scope: {
        id: ['Audit intensitas energi & jejak karbon', 'Pemasangan PLTS atap dan darat terintegrasi', 'Manajemen gardu pintar & BESS', 'Pelaporan ESG & sertifikat energi terbarukan'],
        en: ['Energy intensity & carbon footprint audit', 'Integrated rooftop & ground-mount solar PV', 'Smart substation & BESS management', 'ESG reporting & renewable certificates']
      },
      process: {
        id: ['Audit Beban & Profil Konsumsi', 'Pemodelan Penghematan & Skema PPA', 'Instalasi & Sinkronisasi Jaringan', 'Pemantauan Kinerja 24/7'],
        en: ['Load Audit & Consumption Profile', 'Savings Modeling & PPA Structure', 'Installation & Grid Synchronization', '24/7 Performance Monitoring']
      },
      deliverables: {
        id: ['Cetak biru transisi energi 5 tahun', 'Sistem PLTS siap operasi (COD)', 'Dasbor pelaporan emisi bulanan', 'Garansi performa output energi'],
        en: ['5-year energy transition blueprint', 'Commissioned solar system (COD)', 'Monthly emissions reporting dossier', 'Energy output performance warranty']
      },
      requirements: {
        id: ['Tagihan listrik 12 bulan terakhir', 'Denah atap atau lahan tersedia', 'Target penurunan emisi perusahaan'],
        en: ['Last 12 months utility bills', 'Roof or available land layout', 'Corporate decarbonization targets']
      },
      benefits: {
        id: 'Efisiensi biaya daya hingga 28% (Contoh) dengan keandalan pasokan 99,8% untuk lini produksi kritis.',
        en: 'Power cost efficiency up to 28% (Sample) with 99.8% supply reliability for critical production lines.'
      }
    },
    {
      id: 'srv-estate',
      slug: 'pengembangan-kawasan-industri',
      code: '03',
      status: 'published',
      order: 3,
      image: '05-studio-rekayasa-strategi.webp',
      category: { id: 'Kawasan & Properti', en: 'Estates & Property' },
      title: { id: 'Pengembangan Kawasan Industri', en: 'Industrial Estate Development' },
      summary: {
        id: 'Masterplan, penyiapan lahan matang, utilitas air bersih, pengolahan limbah terpusat, dan pengelolaan gedung korporat.',
        en: 'Masterplanning, serviced land preparation, clean water utilities, centralized wastewater treatment, and corporate building management.'
      },
      segment: { id: 'Investor Asing, Konglomerasi & Pengembang', en: 'Foreign Investors, Conglomerates & Developers' },
      scope: {
        id: ['Penyusunan masterplan & tata ruang', 'Infrastruktur utilitas bawah tanah terpadu', 'Instalasi pengolahan air limbah (IPAL)', 'Layanan manajemen estate & keamanan'],
        en: ['Masterplanning & spatial zoning', 'Integrated underground utility corridors', 'Wastewater treatment plants (WWTP)', 'Estate management & security services']
      },
      process: {
        id: ['Analisis Daya Dukung & Perizinan', 'Perencanaan Zonasi & Maket Teknis', 'Pembangunan Utilitas Inti', 'Pengelolaan & Layanan Tenant'],
        en: ['Carrying Capacity & Permitting', 'Zoning & Technical Scale Modeling', 'Core Utility Construction', 'Operations & Tenant Services']
      },
      deliverables: {
        id: ['Dokumen masterplan disahkan', 'Jaringan utilitas siap sambung', 'Standar SOP operasional kawasan', 'Laporan kepatuhan lingkungan berkala'],
        en: ['Approved masterplan dossier', 'Tie-in ready utility networks', 'Estate operational SOP manual', 'Periodic environmental compliance reports']
      },
      requirements: {
        id: ['Status kepemilikan & luas lahan', 'Profil industri calon tenant', 'Estimasi kebutuhan air & listrik'],
        en: ['Land title & acreage summary', 'Target tenant industry profile', 'Estimated water & power demand']
      },
      benefits: {
        id: 'Mempercepat kesiapan investasi pabrik baru hingga 40% (Contoh) melalui utilitas terpadu satu pintu.',
        en: 'Accelerates new factory readiness by up to 40% (Sample) via single-window integrated utilities.'
      }
    },
    {
      id: 'srv-advisory',
      slug: 'konsultansi-tata-kelola',
      code: '04',
      status: 'published',
      order: 4,
      image: '02-ruang-dewan-eksekutif.webp',
      category: { id: 'Strategi & GCG', en: 'Strategy & Governance' },
      title: { id: 'Konsultansi Strategi & Tata Kelola', en: 'Strategy & Governance Advisory' },
      summary: {
        id: 'Pendampingan restrukturisasi korporasi, manajemen risiko proyek skala besar, skema KPBU, dan kerangka ESG.',
        en: 'Advisory for corporate restructuring, mega-project risk management, PPP structuring, and ESG frameworks.'
      },
      segment: { id: 'Dewan Direksi, Lembaga Keuangan & Investor', en: 'Boards of Directors, Financial Institutions & Investors' },
      scope: {
        id: ['Uji tuntas teknis & finansial (Due Diligence)', 'Penyusunan struktur kerja sama KPBU', 'Desain manajemen risiko & GCG', 'Pendampingan pelaporan tahunan & ESG'],
        en: ['Technical & financial due diligence', 'Public-Private Partnership (PPP) structuring', 'Enterprise risk & GCG design', 'Annual & ESG reporting advisory']
      },
      process: {
        id: ['Diagnostik & Pemetaan Pemangku Kepentingan', 'Kajian Risiko & Model Keuangan', 'Rekomendasi Kebijakan Dewan', 'Pendampingan Implementasi'],
        en: ['Diagnostic & Stakeholder Mapping', 'Risk Study & Financial Modeling', 'Board-Level Policy Recommendations', 'Implementation Support']
      },
      deliverables: {
        id: ['Kajian kelayakan bankable', 'Piagam tata kelola & matriks risiko', 'Laporan tahunan siap publikasi', 'Ringkasan eksekutif investor'],
        en: ['Bankable feasibility study', 'Governance charter & risk matrix', 'Publication-ready annual report', 'Executive investor briefing']
      },
      requirements: {
        id: ['Tujuan strategis & mandat dewan', 'Dokumen historis relevan (NDA)', 'Rentang waktu keputusan investasi'],
        en: ['Strategic mandate from the board', 'Relevant historical dossier (NDA)', 'Investment decision timeline']
      },
      benefits: {
        id: 'Meningkatkan kesiapan pendanaan proyek institusional dengan struktur risiko yang terukur dan transparan.',
        en: 'Strengthens institutional financing readiness with transparent and measurable risk allocation.'
      }
    }
  ],
  industries: [
    {
      id: 'ind-maritime',
      sector: 'maritim',
      name: { id: 'Maritim & Logistik Pelabuhan', en: 'Maritime & Port Logistics' },
      challenge: {
        id: 'Kemacetan bongkar muat dan tingginya biaya distribusi antarpulau.',
        en: 'Berthing congestion and high inter-island distribution costs.'
      },
      solution: {
        id: 'Pengembangan dermaga terotomasi, akses rel barang, serta pergudangan berpanel surya terintegrasi.',
        en: 'Automated quay engineering, freight rail tie-ins, and solar-powered integrated warehousing.'
      },
      impact: { id: 'Waktu sandar turun 31% (Contoh)', en: 'Turnaround time down 31% (Sample)' },
      recommendedService: 'infrastruktur-konektivitas'
    },
    {
      id: 'ind-energy',
      sector: 'energi',
      name: { id: 'Energi & Kelistrikan Industri', en: 'Industrial Energy & Power' },
      challenge: {
        id: 'Fluktuasi tarif energi dan tuntutan dekarbonisasi rantai pasok global.',
        en: 'Energy tariff volatility and global supply-chain decarbonization mandates.'
      },
      solution: {
        id: 'Instalasi PLTS atap berkapasitas besar yang dikombinasikan sistem penyimpanan baterai dan audit beban.',
        en: 'Large-scale rooftop solar PV paired with battery storage and load optimization audits.'
      },
      impact: { id: 'Hemat biaya listrik 28% (Contoh)', en: '28% power cost savings (Sample)' },
      recommendedService: 'energi-transisi-bersih'
    },
    {
      id: 'ind-manufacturing',
      sector: 'manufaktur',
      name: { id: 'Manufaktur & Kawasan Terpadu', en: 'Manufacturing & Industrial Parks' },
      challenge: {
        id: 'Keterbatasan pasokan air industri, perizinan kompleks, dan keandalan utilitas.',
        en: 'Industrial water scarcity, permitting complexity, and utility uptime risks.'
      },
      solution: {
        id: 'Penyiapan kavling siap bangun dengan utilitas listrik, gas, fiber, dan IPAL terpusat satu pintu.',
        en: 'Shovel-ready plots featuring single-window power, gas, fiber, and centralized WWTP.'
      },
      impact: { id: 'Siap operasi 40% lebih cepat (Contoh)', en: '40% faster commissioning (Sample)' },
      recommendedService: 'pengembangan-kawasan-industri'
    },
    {
      id: 'ind-property',
      sector: 'properti',
      name: { id: 'Gedung Korporat & Komersial', en: 'Corporate Towers & Commercial' },
      challenge: {
        id: 'Tingginya biaya operasional gedung dan kebutuhan sertifikasi bangunan hijau.',
        en: 'High building operating costs and green-building certification requirements.'
      },
      solution: {
        id: 'Retrofit tata udara efisien, manajemen pencahayaan otomatis, dan sertifikasi standar ESG gedung.',
        en: 'High-efficiency HVAC retrofits, automated lighting control, and green building certification.'
      },
      impact: { id: 'Konsumsi energi turun 24% (Contoh)', en: 'Energy use down 24% (Sample)' },
      recommendedService: 'energi-transisi-bersih'
    },
    {
      id: 'ind-public',
      sector: 'publik',
      name: { id: 'Sektor Publik & KPBU', en: 'Public Sector & PPP' },
      challenge: {
        id: 'Kebutuhan percepatan infrastruktur publik dengan skema pembiayaan berkelanjutan.',
        en: 'Urgent public infrastructure demand requiring fiscally sustainable financing.'
      },
      solution: {
        id: 'Pendampingan kajian kelayakan bankable, tata kelola risiko, dan pengawasan EPC independen.',
        en: 'Bankable feasibility studies, risk allocation frameworks, and independent EPC supervision.'
      },
      impact: { id: 'Kepatuhan audit 100% (Contoh)', en: '100% audit compliance (Sample)' },
      recommendedService: 'konsultansi-tata-kelola'
    },
    {
      id: 'ind-mining',
      sector: 'hilirisasi',
      name: { id: 'Hilirisasi Mineral & Smelter', en: 'Mineral Downstream & Smelters' },
      challenge: {
        id: 'Integrasi logistik bahan baku berat dan standar keselamatan lingkungan tinggi.',
        en: 'Heavy raw-material logistics integration and strict environmental safety standards.'
      },
      solution: {
        id: 'Koridor konveyor tertutup, dermaga curah, dan sistem pemantauan lingkungan berkelanjutan.',
        en: 'Enclosed conveyor corridors, bulk jetties, and continuous environmental monitoring.'
      },
      impact: { id: 'Zero incident 1.800 hari (Contoh)', en: '1,800 safe operating days (Sample)' },
      recommendedService: 'infrastruktur-konektivitas'
    }
  ],
  standards: [
    {
      code: '01',
      title: { id: 'Integritas & Tata Kelola Terbuka', en: 'Integrity & Transparent Governance' },
      desc: {
        id: 'Seluruh keputusan proyek melalui komite risiko independen, audit eksternal berkala, dan kebijakan anti-suap ISO 37001 (Contoh).',
        en: 'Every project passes independent risk committee review, periodic external audits, and ISO 37001 anti-bribery controls (Sample).'
      }
    },
    {
      code: '02',
      title: { id: 'Keselamatan Kerja Nol Kecelakaan', en: 'Zero-Incident Safety Culture' },
      desc: {
        id: 'Penerapan sistem manajemen K3 tersertifikasi dengan pelatihan harian lapangan dan otoritas penghentian kerja bila tidak aman.',
        en: 'Certified OHS management with daily site briefings and stop-work authority whenever conditions deviate from standard.'
      }
    },
    {
      code: '03',
      title: { id: 'Rekayasa Presisi & Tepat Jadwal', en: 'Precision Engineering & On-Time Delivery' },
      desc: {
        id: 'Integrasi pemodelan BIM 4D/5D guna menjaga akurasi biaya, mutu struktural, serta kepastian tanggal serah terima aset.',
        en: 'Integrated 4D/5D BIM modeling protecting cost discipline, structural fidelity, and handover schedule certainty.'
      }
    },
    {
      code: '04',
      title: { id: 'Komitmen Lingkungan & Sosial', en: 'Environmental & Social Stewardship' },
      desc: {
        id: 'Prioritas pemberdayaan tenaga kerja lokal, efisiensi air, serta reklamasi hijau di seluruh kawasan proyek operasional.',
        en: 'Prioritizing local workforce development, water stewardship, and green rehabilitation across all operating corridors.'
      }
    }
  ],
  team: [
    {
      id: 'tm-1',
      status: 'published',
      name: 'Ir. Hendrawan Kusuma (Contoh)',
      role: { id: 'Direktur Utama', en: 'President Director' },
      division: { id: 'Dewan Direksi', en: 'Board of Directors' },
      image: '03-direktur-utama.webp',
      experience: '26 Thn',
      education: 'M.Sc. Structural Engineering, ITB / TU Delft (Contoh)',
      bio: {
        id: 'Memimpin strategi transformasi holding Astra Nusa selama lebih dari satu dekade, mengawasi lebih dari 60 proyek infrastruktur nasional (Contoh).',
        en: 'Leads Astra Nusa holding transformation for over a decade, overseeing more than 60 national infrastructure projects (Sample).'
      },
      responsibility: { id: 'Arah strategis grup, relasi pemangku kepentingan & ESG', en: 'Group strategy, stakeholder relations & ESG' }
    },
    {
      id: 'tm-2',
      status: 'published',
      name: 'Ratna Sari Wibowo, MBA (Contoh)',
      role: { id: 'Direktur Keuangan & Tata Kelola', en: 'Chief Financial & Governance Officer' },
      division: { id: 'Dewan Direksi', en: 'Board of Directors' },
      image: '05-studio-rekayasa-strategi.webp',
      experience: '21 Thn',
      education: 'MBA Finance, Universitas Indonesia (Contoh)',
      bio: {
        id: 'Berpengalaman dalam pembiayaan proyek sindikasi, struktur KPBU, dan pelaporan keuangan korporat berstandar internasional.',
        en: 'Seasoned in syndicated project finance, PPP structuring, and international corporate financial reporting.'
      },
      responsibility: { id: 'Struktur permodalan, audit internal & manajemen risiko', en: 'Capital structure, internal audit & risk management' }
    },
    {
      id: 'tm-3',
      status: 'published',
      name: 'Dr. Bambang Prasetyo (Contoh)',
      role: { id: 'Direktur Rekayasa & Operasi', en: 'Director of Engineering & Operations' },
      division: { id: 'Dewan Direksi', en: 'Board of Directors' },
      image: '02-ruang-dewan-eksekutif.webp',
      experience: '24 Thn',
      education: 'Ph.D. Civil Infrastructure (Contoh)',
      bio: {
        id: 'Menjaga standar kualitas EPC, inovasi konstruksi jembatan bentang panjang, serta keselamatan kerja lintas 18 provinsi.',
        en: 'Champions EPC quality standards, long-span bridge innovation, and occupational safety across 18 provinces.'
      },
      responsibility: { id: 'Eksekusi proyek, pengadaan strategis & SMK3', en: 'Project execution, strategic procurement & OHS' }
    },
    {
      id: 'tm-4',
      status: 'published',
      name: 'Nadia Kartika Putri, ST (Contoh)',
      role: { id: 'Kepala Divisi Energi Bersih', en: 'Head of Clean Energy Division' },
      division: { id: 'Manajemen Senior', en: 'Senior Management' },
      image: '06-atrium-kantor-pusat.webp',
      experience: '15 Thn',
      education: 'M.Eng. Renewable Energy (Contoh)',
      bio: {
        id: 'Merintis portofolio pembangkit surya industri Astra Nusa dan pendampingan dekarbonisasi bagi mitra manufaktur.',
        en: 'Pioneered Astra Nusa industrial solar portfolio and decarbonization advisory for manufacturing partners.'
      },
      responsibility: { id: 'Portofolio PLTS, penyimpanan energi & laporan karbon', en: 'Solar portfolio, storage systems & carbon reporting' }
    }
  ],
  projects: [
    {
      id: 'prj-1',
      slug: 'koridor-maritim-nusantara',
      status: 'published',
      year: 2025,
      location: { id: 'Sulawesi Selatan (Contoh)', en: 'South Sulawesi (Sample)' },
      category: 'infrastruktur',
      categoryLabel: { id: 'Infrastruktur', en: 'Infrastructure' },
      title: { id: 'Koridor Jembatan & Terminal Surya Teluk Mandiri', en: 'Teluk Mandiri Bridge & Solar Terminal Corridor' },
      client: { id: 'Konsorsium Logistik Nusantara (Contoh)', en: 'Nusantara Logistics Consortium (Sample)' },
      role: { id: 'Kontraktor EPC Utama & Desainer Sistem', en: 'Lead EPC Contractor & System Designer' },
      value: 'Rp2,4T (Contoh)',
      duration: '36 Bln',
      capacity: '4,2 Juta TEUs/thn',
      image: '04-koridor-infrastruktur.webp',
      summary: {
        id: 'Jembatan kabel sepanjang 2,8 km yang terhubung langsung dengan terminal peti kemas beratap panel surya 18 MWp (Contoh).',
        en: 'A 2.8 km cable-stayed bridge linked directly to a container terminal powered by 18 MWp of rooftop solar PV (Sample).'
      },
      result: { id: 'Memangkas waktu tempuh kargo 44% dan emisi operasional 29% (Contoh).', en: 'Cut cargo transit time by 44% and operational emissions by 29% (Sample).' }
    },
    {
      id: 'prj-2',
      slug: 'menara-pusat-sudirman',
      status: 'published',
      year: 2024,
      location: { id: 'Jakarta Selatan (Contoh)', en: 'South Jakarta (Sample)' },
      category: 'properti',
      categoryLabel: { id: 'Gedung Korporat', en: 'Corporate Building' },
      title: { id: 'Menara Kantor Pusat Astra Nusa Sudirman', en: 'Astra Nusa Sudirman Headquarters Tower' },
      client: { id: 'PT Astra Nusa Persada (Contoh)', en: 'PT Astra Nusa Persada (Sample)' },
      role: { id: 'Pengembang & Manajemen Aset', en: 'Developer & Asset Manager' },
      value: 'Rp1,1T (Contoh)',
      duration: '28 Bln',
      capacity: '58.000 m² GFA',
      image: '01-gedung-kantor-pusat.webp',
      summary: {
        id: 'Gedung perkantoran kelas A berfasad batu travertine dan kaca hemat panas dengan standar efisiensi energi bangunan hijau (Contoh).',
        en: 'Grade-A headquarters tower clad in travertine stone and low-E glazing achieving green building energy efficiency standards (Sample).'
      },
      result: { id: 'Penghematan konsumsi energi tahunan 26% dibanding rata-rata kawasan (Contoh).', en: 'Annual energy savings of 26% compared to district benchmark (Sample).' }
    },
    {
      id: 'prj-3',
      slug: 'studio-rekayasa-surabaya',
      status: 'published',
      year: 2024,
      location: { id: 'Jawa Timur (Contoh)', en: 'East Java (Sample)' },
      category: 'kawasan',
      categoryLabel: { id: 'Kawasan Industri', en: 'Industrial Estate' },
      title: { id: 'Kawasan Industri & Riset Manufaktur Gresik Timur', en: 'East Gresik Industrial & R&D Estate' },
      client: { id: 'Mitra Kawasan Industri Timur (Contoh)', en: 'Eastern Industrial Park Partners (Sample)' },
      role: { id: 'Masterplanner & Penyedia Utilitas Inti', en: 'Masterplanner & Core Utility Provider' },
      value: 'Rp1,8T (Contoh)',
      duration: '30 Bln',
      capacity: '240 Hektare',
      image: '05-studio-rekayasa-strategi.webp',
      summary: {
        id: 'Penataan zonasi industri terintegrasi lengkap dengan jaringan utilitas bawah tanah dan instalasi IPAL terpusat (Contoh).',
        en: 'Integrated industrial zoning featuring underground utility corridors and centralized wastewater treatment (Sample).'
      },
      result: { id: 'Tingkat okupansi fase pertama mencapai 88% dalam 14 bulan (Contoh).', en: 'Phase-one occupancy reached 88% within 14 months (Sample).' }
    },
    {
      id: 'prj-4',
      slug: 'atrium-sentra-karya',
      status: 'published',
      year: 2023,
      location: { id: 'Bandung, Jawa Barat (Contoh)', en: 'Bandung, West Java (Sample)' },
      category: 'properti',
      categoryLabel: { id: 'Gedung Korporat', en: 'Corporate Building' },
      title: { id: 'Pusat Pelatihan & Atrium Rekayasa Nasional', en: 'National Engineering Academy & Atrium' },
      client: { id: 'Yayasan Inovasi Infrastruktur (Contoh)', en: 'Infrastructure Innovation Foundation (Sample)' },
      role: { id: 'Konstruksi Terpadu & Interior Akustik', en: 'Design-Build & Acoustic Architecture' },
      value: 'Rp420M (Contoh)',
      duration: '18 Bln',
      capacity: '14.500 m² GFA',
      image: '06-atrium-kantor-pusat.webp',
      summary: {
        id: 'Fasilitas pendidikan dan laboratorium simulasi rekayasa dengan pencahayaan skylight alami dan atrium terbuka.',
        en: 'Training facility and engineering simulation lab anchored by zenithal skylighting and a sweeping public atrium.'
      },
      result: { id: 'Mencetak 1.400+ insinyur tersertifikasi per tahun (Contoh).', en: 'Trains 1,400+ certified engineers annually (Sample).' }
    },
    {
      id: 'prj-5',
      slug: 'plts-industri-karawang',
      status: 'published',
      year: 2023,
      location: { id: 'Karawang, Jawa Barat (Contoh)', en: 'Karawang, West Java (Sample)' },
      category: 'energi',
      categoryLabel: { id: 'Energi Bersih', en: 'Clean Energy' },
      title: { id: 'Sistem PLTS Atap & Audit Daya Klaster Otomotif', en: 'Automotive Cluster Rooftop Solar & Power Audit' },
      client: { id: 'Klaster Manufaktur Presisi (Contoh)', en: 'Precision Manufacturing Cluster (Sample)' },
      role: { id: 'Pengembang Energi & O&M 15 Tahun', en: 'Energy Developer & 15-Year O&M' },
      value: 'Rp310M (Contoh)',
      duration: '12 Bln',
      capacity: '28 MWp',
      image: '02-ruang-dewan-eksekutif.webp',
      summary: {
        id: 'Pembangkit listrik tenaga surya terdistribusi pada 11 gedung pabrik dengan pemantauan beban otomatis.',
        en: 'Distributed rooftop solar array across 11 factory buildings with automated load telemetry.'
      },
      result: { id: 'Menurunkan emisi karbon 32.000 ton CO₂/tahun (Contoh).', en: 'Reduces carbon emissions by 32,000 tons CO₂/year (Sample).' }
    },
    {
      id: 'prj-6',
      slug: 'penguatan-akses-bali-utara',
      status: 'published',
      year: 2022,
      location: { id: 'Bali Utara (Contoh)', en: 'North Bali (Sample)' },
      category: 'infrastruktur',
      categoryLabel: { id: 'Infrastruktur', en: 'Infrastructure' },
      title: { id: 'Penguatan Dermaga Pariwisata & Logistik Hijau', en: 'Green Tourism & Logistics Pier Upgrade' },
      client: { id: 'Otoritas Pelabuhan Regional (Contoh)', en: 'Regional Port Authority (Sample)' },
      role: { id: 'Konsultan Manajemen Konstruksi', en: 'Construction Management Consultant' },
      value: 'Rp680M (Contoh)',
      duration: '20 Bln',
      capacity: '1,6 Juta Penumpang/thn',
      image: '04-koridor-infrastruktur.webp',
      summary: {
        id: 'Revitalisasi dermaga regional tanpa menghentikan operasional harian kapal penumpang maupun logistik pangan.',
        en: 'Revitalization of a regional pier while maintaining uninterrupted daily passenger and supply operations.'
      },
      result: { id: 'Selesai 3 minggu lebih awal tanpa kecelakaan kerja (Contoh).', en: 'Delivered 3 weeks ahead of schedule with zero incidents (Sample).' }
    }
  ],
  caseStudies: [
    {
      id: 'cs-1',
      category: 'infrastruktur',
      title: { id: 'Integrasi Jembatan Kabel & Pelabuhan Rendah Emisi di Sulawesi Selatan', en: 'Integrating a Cable-Stayed Bridge & Low-Emission Port in South Sulawesi' },
      image: '04-koridor-infrastruktur.webp',
      year: '2025',
      background: {
        id: 'Akses logistik sebelumnya melewati jalur pesisir padat sehingga antrean truk mencapai rata-rata 9 jam pada musim puncak ekspor (Contoh).',
        en: 'Legacy logistics relied on congested coastal roads, causing average truck queues of 9 hours during peak export seasons (Sample).'
      },
      approach: {
        id: 'Astra Nusa menyusun skema EPC terpadu dengan pemodelan lalu lintas BIM dan penggabungan PLTS atap pada gudang pelabuhan.',
        en: 'Astra Nusa structured an integrated EPC delivery pairing BIM traffic modeling with rooftop solar generation across port warehouses.'
      },
      solution: {
        id: 'Konstruksi jembatan 2,8 km menggunakan segmen pracetak untuk memangkas gangguan laut, dipadukan gardu surya 18 MWp (Contoh).',
        en: 'Built a 2.8 km precast segmented bridge minimizing marine disruption, paired with an 18 MWp solar substation (Sample).'
      },
      metrics: [
        { k: '44%', v: { id: 'Penurunan waktu tempuh (Contoh)', en: 'Transit time reduction (Sample)' } },
        { k: '29%', v: { id: 'Efisiensi emisi karbon (Contoh)', en: 'Carbon emission reduction (Sample)' } },
        { k: '0', v: { id: 'Kecelakaan kerja berat', en: 'Severe safety incidents' } }
      ]
    },
    {
      id: 'cs-2',
      category: 'kawasan',
      title: { id: 'Transformasi Efisiensi Energi pada Kawasan Manufaktur 240 Hektare', en: 'Energy Efficiency Transformation Across a 240-Hectare Industrial Estate' },
      image: '05-studio-rekayasa-strategi.webp',
      year: '2024',
      background: {
        id: 'Kenaikan beban puncak listrik kawasan menyebabkan seringnya penalti daya serta kendala ekspor terkait standar jejak karbon.',
        en: 'Rising peak power loads triggered utility penalties and created export compliance risks under carbon-footprint mandates.'
      },
      approach: {
        id: 'Tim rekayasa melakukan audit daya menyeluruh di 22 tenant utama dan menyusun peta jalan transisi energi bertahap selama 3 tahun.',
        en: 'Engineering teams audited 22 anchor tenants and designed a phased 3-year energy transition roadmap.'
      },
      solution: {
        id: 'Instalasi utilitas pintar, IPAL daur ulang air, serta pembangkit surya terdistribusi dengan skema kontrak jangka panjang.',
        en: 'Deployed smart utilities, closed-loop water recycling, and distributed solar PV under long-term service agreements.'
      },
      metrics: [
        { k: '28%', v: { id: 'Penghematan biaya daya (Contoh)', en: 'Power cost savings (Sample)' } },
        { k: '88%', v: { id: 'Okupansi fase pertama (Contoh)', en: 'Phase-one occupancy (Sample)' } },
        { k: '35%', v: { id: 'Daur ulang air industri (Contoh)', en: 'Industrial water recycled (Sample)' } }
      ]
    },
    {
      id: 'cs-3',
      category: 'properti',
      title: { id: 'Standarisasi Bangunan Hijau Menara Kantor Pusat Sudirman', en: 'Green Building Standardization at Sudirman Headquarters Tower' },
      image: '01-gedung-kantor-pusat.webp',
      year: '2024',
      background: {
        id: 'Perancangan gedung pusat membutuhkan identitas arsitektur abadi sekaligus biaya operasional jangka panjang yang efisien.',
        en: 'The flagship headquarters demanded timeless architectural presence alongside disciplined long-term operating costs.'
      },
      approach: {
        id: 'Menggabungkan fasad batu travertine dengan sirip peneduh perunggu untuk menekan radiasi panas matahari tropis secara pasif.',
        en: 'Paired travertine limestone cladding with deep bronze louvers to passively cut tropical solar heat gain.'
      },
      solution: {
        id: 'Penggunaan kaca emisivitas rendah, sistem pendingin variable-speed, serta pencahayaan alami di area atrium publik.',
        en: 'Installed low-E glazing, variable-speed HVAC systems, and zenithal daylighting throughout the central atrium.'
      },
      metrics: [
        { k: '26%', v: { id: 'Hemat energi tahunan (Contoh)', en: 'Annual energy saved (Sample)' } },
        { k: '100%', v: { id: 'Ruang rapat bercahaya alami', en: 'Daylit meeting suites' } },
        { k: 'Gold', v: { id: 'Target sertifikasi hijau (Contoh)', en: 'Green certification target (Sample)' } }
      ]
    }
  ],
  clients: [
    { id: 'cl-1', name: 'Nusantara Logistik Tbk (Contoh)', sector: { id: 'Maritim & Logistik', en: 'Maritime & Logistics' }, type: { id: 'Kontrak EPC & O&M', en: 'EPC & O&M Contract' }, since: '2016' },
    { id: 'cl-2', name: 'Surya Energi Prima (Contoh)', sector: { id: 'Energi & Utilitas', en: 'Energy & Utilities' }, type: { id: 'Kemitraan Strategis PLTS', en: 'Solar Strategic Partnership' }, since: '2019' },
    { id: 'cl-3', name: 'Bank Mandiri Infrastruktur (Contoh)', sector: { id: 'Keuangan & Perbankan', en: 'Finance & Banking' }, type: { id: 'Sindikasi & Advisory KPBU', en: 'Syndication & PPP Advisory' }, since: '2014' },
    { id: 'cl-4', name: 'Karya Manufaktur Timur (Contoh)', sector: { id: 'Industri Manufaktur', en: 'Manufacturing' }, type: { id: 'Tenan Utama Kawasan', en: 'Anchor Estate Tenant' }, since: '2021' },
    { id: 'cl-5', name: 'Otoritas Pelabuhan Regional (Contoh)', sector: { id: 'Sektor Publik', en: 'Public Sector' }, type: { id: 'Konsultan Pengawasan', en: 'Supervision Consultancy' }, since: '2017' },
    { id: 'cl-6', name: 'Samudra Niaga Indonesia (Contoh)', sector: { id: 'Distribusi Nasional', en: 'National Distribution' }, type: { id: 'Integrasi Gudang', en: 'Warehouse Integration' }, since: '2020' },
    { id: 'cl-7', name: 'Pratama Baja Nusantara (Contoh)', sector: { id: 'Material Konstruksi', en: 'Construction Materials' }, type: { id: 'Mitra Rantai Pasok', en: 'Supply Chain Partner' }, since: '2013' },
    { id: 'cl-8', name: 'Graha Inovasi Teknologi (Contoh)', sector: { id: 'Data & Telekomunikasi', en: 'Data & Telecom' }, type: { id: 'Utilitas Data Center', en: 'Data Center Utilities' }, since: '2022' }
  ],
  certifications: [
    { id: 'crt-1', code: 'ISO 9001:2015', title: { id: 'Sistem Manajemen Mutu', en: 'Quality Management System' }, issuer: 'Badan Sertifikasi Contoh Indonesia', validUntil: '2028', note: { id: 'Contoh sertifikat untuk demo', en: 'Sample certificate for demo' } },
    { id: 'crt-2', code: 'ISO 14001:2015', title: { id: 'Sistem Manajemen Lingkungan', en: 'Environmental Management System' }, issuer: 'Badan Sertifikasi Contoh Indonesia', validUntil: '2028', note: { id: 'Contoh sertifikat untuk demo', en: 'Sample certificate for demo' } },
    { id: 'crt-3', code: 'ISO 45001:2018', title: { id: 'Kesehatan & Keselamatan Kerja', en: 'Occupational Health & Safety' }, issuer: 'Lembaga Audit Contoh Internasional', validUntil: '2027', note: { id: 'Contoh sertifikat untuk demo', en: 'Sample certificate for demo' } },
    { id: 'crt-4', code: 'ISO 37001:2016', title: { id: 'Sistem Manajemen Anti-Penyuapan', en: 'Anti-Bribery Management System' }, issuer: 'Lembaga Audit Contoh Internasional', validUntil: '2027', note: { id: 'Contoh sertifikat untuk demo', en: 'Sample certificate for demo' } },
    { id: 'crt-5', code: 'SBUJK-B2', title: { id: 'Sertifikat Badan Usaha Jasa Konstruksi', en: 'Corporate Construction Services License' }, issuer: 'LPJK (Contoh Demo)', validUntil: '2028', note: { id: 'Contoh legalitas untuk demo', en: 'Sample license for demo' } },
    { id: 'crt-6', code: 'AWARD-2025', title: { id: 'Penghargaan Infrastruktur Hijau Teladan', en: 'Exemplary Green Infrastructure Award' }, issuer: 'Forum Infrastruktur Nasional (Contoh)', validUntil: '2025', note: { id: 'Contoh penghargaan untuk demo', en: 'Sample award for demo' } }
  ],
  gallery: [
    { id: 'gal-1', category: 'kantor', image: '01-gedung-kantor-pusat.webp', caption: { id: 'Fasad Menara Kantor Pusat Astra Nusa di Jakarta (Contoh)', en: 'Astra Nusa Headquarters Tower Facade in Jakarta (Sample)' } },
    { id: 'gal-2', category: 'kantor', image: '06-atrium-kantor-pusat.webp', caption: { id: 'Atrium utama berlapis batu kapur dengan skylight alami', en: 'Main limestone atrium illuminated by zenithal skylight' } },
    { id: 'gal-3', category: 'kantor', image: '02-ruang-dewan-eksekutif.webp', caption: { id: 'Ruang rapat Dewan Direksi menghadap lanskap Jakarta', en: 'Executive boardroom overlooking the Jakarta skyline' } },
    { id: 'gal-4', category: 'proyek', image: '04-koridor-infrastruktur.webp', caption: { id: 'Dokumentasi koridor jembatan kabel dan terminal surya', en: 'Aerial view of cable-stayed bridge and solar terminal' } },
    { id: 'gal-5', category: 'tim', image: '05-studio-rekayasa-strategi.webp', caption: { id: 'Diskusi perencanaan masterplan di studio rekayasa', en: 'Masterplan review session at the engineering studio' } },
    { id: 'gal-6', category: 'tim', image: '03-direktur-utama.webp', caption: { id: 'Potret pimpinan eksekutif di koridor atrium pusat', en: 'Executive leadership portrait in the central atrium' } }
  ],
  videos: [
    {
      id: 'vid-1',
      title: { id: 'Profil Korporat Astra Nusa (Video Contoh)', en: 'Astra Nusa Corporate Profile (Sample Video)' },
      desc: { id: 'Gambaran umum empat pilar bisnis dan arah strategis 2026–2030.', en: 'Overview of four business pillars and 2026–2030 strategic direction.' },
      embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
      thumb: '04-koridor-infrastruktur.webp',
      duration: '03:45'
    },
    {
      id: 'vid-2',
      title: { id: 'Inovasi Rekayasa & Bangunan Hijau (Video Contoh)', en: 'Engineering Innovation & Green Buildings (Sample Video)' },
      desc: { id: 'Tur singkat arsitektur hemat energi Menara Kantor Pusat.', en: 'Brief tour of energy-efficient architecture at Headquarters Tower.' },
      embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
      thumb: '01-gedung-kantor-pusat.webp',
      duration: '04:12'
    },
    {
      id: 'vid-3',
      title: { id: 'Komitmen Keselamatan Kerja Lapangan (Video Contoh)', en: 'Field Safety Culture Commitment (Sample Video)' },
      desc: { id: 'Bagaimana budaya nol kecelakaan diterapkan di 18 provinsi.', en: 'How our zero-incident culture operates across 18 provinces.' },
      embedUrl: 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ',
      thumb: '05-studio-rekayasa-strategi.webp',
      duration: '02:58'
    }
  ],
  articles: [
    {
      id: 'art-1',
      slug: 'arah-infrastruktur-hijau-2026',
      status: 'published',
      date: '2026-03-14',
      readTime: '5 mnt',
      category: 'infrastruktur',
      categoryLabel: { id: 'Infrastruktur', en: 'Infrastructure' },
      author: 'Ir. Hendrawan Kusuma (Contoh)',
      image: '04-koridor-infrastruktur.webp',
      title: { id: 'Membangun Koridor Logistik Rendah Emisi untuk Daya Saing 2030', en: 'Building Low-Emission Logistics Corridors for 2030 Competitiveness' },
      excerpt: {
        id: 'Integrasi pelabuhan energi surya dan jembatan penghubung menjadi fondasi efisiensi distribusi antarpulau di dekade mendatang.',
        en: 'Integrating solar-powered ports with connecting bridges forms the cornerstone of inter-island efficiency this decade.'
      },
      body: {
        id: [
          'Daya saing industri nasional sangat bergantung pada efisiensi biaya logistik. Dalam lima tahun terakhir, kolaborasi antara pemerintah dan sektor swasta semakin mengarah pada koridor infrastruktur yang tidak hanya cepat, tetapi juga terukur jejak karbonnya.',
          'Pendekatan Astra Nusa memadukan desain struktural berumur panjang dengan utilitas mandiri seperti pembangkit listrik tenaga surya atap pada gudang pelabuhan dan manajemen lalu lintas berbasis data real-time.',
          'Dengan perencanaan sejak tahap studi kelayakan, pemilik aset dapat menekan biaya operasional sekaligus memenuhi persyaratan pembiayaan hijau internasional.'
        ],
        en: [
          'National industrial competitiveness depends heavily on logistics cost efficiency. Over the past five years, public-private collaboration has shifted toward infrastructure corridors that are both resilient and measurably low-carbon.',
          'Astra Nusa pairs long-lifecycle structural engineering with self-sufficient utilities such as rooftop solar across port warehouses and data-driven traffic flow management.',
          'By embedding sustainability at the feasibility stage, asset owners lower operating expenses while qualifying for international green financing.'
        ]
      }
    },
    {
      id: 'art-2',
      slug: 'tata-kelola-kpbu-bankable',
      status: 'published',
      date: '2026-02-22',
      readTime: '6 mnt',
      category: 'tata-kelola',
      categoryLabel: { id: 'Tata Kelola', en: 'Governance' },
      author: 'Ratna Sari Wibowo (Contoh)',
      image: '02-ruang-dewan-eksekutif.webp',
      title: { id: 'Tiga Prinsip Utama Menyusun Skema KPBU yang Bankable', en: 'Three Core Principles for Structuring a Bankable PPP' },
      excerpt: {
        id: 'Alokasi risiko yang proporsional, transparansi audit, dan kesiapan lahan menjadi kunci keberhasilan pendanaan proyek.',
        en: 'Proportional risk allocation, audit transparency, and land readiness unlock long-term project financing.'
      },
      body: {
        id: [
          'Banyak proyek infrastruktur strategis tertunda bukan karena kelayakan teknis, melainkan struktur pembagian risiko yang belum seimbang antara badan usaha dan penanggung jawab proyek.',
          'Melalui kajian finansial menyeluruh dan keterbukaan data sejak awal, kepercayaan lembaga pembiayaan dapat dibangun secara berkelanjutan.',
          'Dokumentasi tata kelola yang rapi juga mempercepat proses persetujuan komite investasi dan menjaga reputasi jangka panjang perusahaan.'
        ],
        en: [
          'Strategic infrastructure projects are often delayed not by engineering feasibility, but by unbalanced risk allocation between private sponsors and public authorities.',
          'Through rigorous financial modeling and upfront data transparency, institutional lender confidence can be built durably.',
          'Disciplined governance documentation also accelerates investment committee approvals and protects long-term corporate reputation.'
        ]
      }
    },
    {
      id: 'art-3',
      slug: 'dekarbonisasi-kawasan-industri',
      status: 'published',
      date: '2026-01-30',
      readTime: '4 mnt',
      category: 'energi',
      categoryLabel: { id: 'Energi Bersih', en: 'Clean Energy' },
      author: 'Nadia Kartika Putri (Contoh)',
      image: '06-atrium-kantor-pusat.webp',
      title: { id: 'Langkah Praktis Dekarbonisasi bagi Pengelola Kawasan Industri', en: 'Practical Decarbonization Steps for Industrial Estate Operators' },
      excerpt: {
        id: 'Audit beban energi, daur ulang air limbah, dan elektrifikasi armada internal memberikan dampak efisiensi tercepat.',
        en: 'Load audits, wastewater recycling, and internal fleet electrification deliver the fastest efficiency gains.'
      },
      body: {
        id: [
          'Transisi energi tidak selalu harus dimulai dari investasi besar yang mengganggu arus kas. Tahap pertama yang paling efektif adalah audit intensitas energi dan optimalisasi jam beban puncak.',
          'Setelah profil konsumsi terpetakan, pemasangan pembangkit surya bertahap serta daur ulang air limbah mampu menurunkan biaya tetap kawasan secara signifikan.',
          'Pelaporan berkala yang transparan memberi nilai tambah besar bagi tenant berorientasi ekspor.'
        ],
        en: [
          'Energy transition need not begin with capital-heavy disruption. The highest-return first step is an energy intensity audit paired with peak-load optimization.',
          'Once demand profiles are mapped, phased solar deployment and water recycling meaningfully reduce fixed estate operating costs.',
          'Transparent periodic reporting adds tangible commercial value for export-oriented tenants.'
        ]
      }
    }
  ],
  jobs: [
    {
      id: 'job-1',
      status: 'published',
      department: { id: 'Rekayasa & EPC', en: 'Engineering & EPC' },
      location: { id: 'Jakarta / Penempatan Proyek', en: 'Jakarta / Project Site' },
      type: { id: 'Penuh Waktu', en: 'Full-Time' },
      title: { id: 'Senior Civil & Structural Engineer', en: 'Senior Civil & Structural Engineer' },
      deadline: '2026-06-30',
      qualifications: {
        id: ['S1/S2 Teknik Sipil dengan pengalaman min. 7 tahun', 'Menguasai pemodelan struktur & BIM 3D', 'Memiliki sertifikasi keahlian (SKA/SKK)'],
        en: ['B.Eng/M.Eng in Civil Engineering, min. 7 years experience', 'Proficient in structural modeling & 3D BIM', 'Valid professional engineering certification']
      }
    },
    {
      id: 'job-2',
      status: 'published',
      department: { id: 'Energi Bersih', en: 'Clean Energy' },
      location: { id: 'Surabaya, Jawa Timur', en: 'Surabaya, East Java' },
      type: { id: 'Penuh Waktu', en: 'Full-Time' },
      title: { id: 'Solar PV Project Manager', en: 'Solar PV Project Manager' },
      deadline: '2026-07-15',
      qualifications: {
        id: ['Pengalaman mengelola proyek PLTS industri min. 5 MWp', 'Memahami regulasi ketenagalistrikan nasional', 'Mampu memimpin tim multidisiplin'],
        en: ['Delivered industrial solar PV projects of min. 5 MWp', 'Strong grasp of national power regulations', 'Experienced leading multidisciplinary teams']
      }
    },
    {
      id: 'job-3',
      status: 'published',
      department: { id: 'Keuangan & GCG', en: 'Finance & Governance' },
      location: { id: 'Jakarta Selatan', en: 'South Jakarta' },
      type: { id: 'Penuh Waktu', en: 'Full-Time' },
      title: { id: 'Corporate Finance & ESG Analyst', en: 'Corporate Finance & ESG Analyst' },
      deadline: '2026-06-20',
      qualifications: {
        id: ['S1 Akuntansi, Keuangan, atau Ekonomi', 'Pengalaman pemodelan keuangan proyek 3+ tahun', 'Familiar dengan kerangka pelaporan GRI / ESG'],
        en: ['Degree in Accounting, Finance, or Economics', '3+ years project financial modeling experience', 'Familiar with GRI / ESG reporting frameworks']
      }
    }
  ],
  testimonials: [
    {
      id: 'tst-1',
      quote: {
        id: 'Astra Nusa menunjukkan disiplin jadwal dan standar keselamatan yang sangat tinggi sepanjang pembangunan koridor pelabuhan kami (Contoh testimoni).',
        en: 'Astra Nusa demonstrated remarkable schedule discipline and safety standards throughout our port corridor build (Sample testimonial).'
      },
      author: 'Arif Budiman (Contoh)',
      role: { id: 'Direktur Operasi, Konsorsium Logistik Nusantara', en: 'Operations Director, Nusantara Logistics Consortium' }
    },
    {
      id: 'tst-2',
      quote: {
        id: 'Pendekatan audit energi mereka membantu kawasan pabrik kami menghemat biaya listrik secara nyata sekaligus memperkuat dokumen ekspor ESG (Contoh testimoni).',
        en: 'Their energy audit approach reduced our estate power expenses meaningfully while strengthening ESG export documentation (Sample testimonial).'
      },
      author: 'Sinta Wijaya (Contoh)',
      role: { id: 'VP Manajemen Aset, Klaster Manufaktur Presisi', en: 'VP Asset Management, Precision Manufacturing Cluster' }
    },
    {
      id: 'tst-3',
      quote: {
        id: 'Laporan kajian kelayakan dan struktur risiko KPBU yang disusun tim Astra Nusa sangat memudahkan proses persetujuan komite investasi kami (Contoh testimoni).',
        en: 'The feasibility dossier and PPP risk framework prepared by Astra Nusa streamlined our investment committee approval (Sample testimonial).'
      },
      author: 'Raka Pratama (Contoh)',
      role: { id: 'Kepala Pembiayaan Infrastruktur, Bank Contoh Nasional', en: 'Head of Infrastructure Finance, National Sample Bank' }
    }
  ],
  faqs: [
    {
      q: { id: 'Bagaimana prosedur pengajuan proposal kerja sama atau tender?', en: 'How do we submit a partnership proposal or tender invitation?' },
      a: { id: 'Anda dapat mengisi formulir proposal bertahap di halaman Kontak & Kerja Sama. Tim pengembangan bisnis kami akan meninjau dokumen dalam 2 hari kerja (Contoh SLA) dan meneruskan ke divisi terkait.', en: 'Complete the multi-step proposal form on our Contact & Partnership page. Our business development desk reviews submissions within 2 business days (Sample SLA) and routes them to the right division.' }
    },
    {
      q: { id: 'Apakah Astra Nusa menerima skema kerja sama KPBU atau konsorsium?', en: 'Does Astra Nusa participate in PPP schemes or joint-venture consortiums?' },
      a: { id: 'Ya. Kami terbuka pada kemitraan strategis, konsorsium EPC, serta pendampingan struktur KPBU untuk proyek infrastruktur dan energi berkelanjutan.', en: 'Yes. We actively engage in strategic partnerships, EPC consortiums, and PPP structuring for infrastructure and clean energy projects.' }
    },
    {
      q: { id: 'Bagaimana keamanan dokumen CV pada halaman Karier?', en: 'How are candidate CV documents protected on the Careers page?' },
      a: { id: 'Pada konfigurasi produksi Supabase, file CV PDF disimpan di bucket privat yang hanya dapat diakses oleh akun admin resmi melalui aturan Row Level Security (RLS). Pada mode demo ini, data hanya tersimpan lokal di browser Anda.', en: 'In Supabase production mode, PDF CVs are stored inside a private bucket accessible exclusively to the authorized admin account via Row Level Security (RLS). In demo mode, entries stay strictly local inside your browser.' }
    },
    {
      q: { id: 'Di mana saya dapat mengunduh Company Profile resmi?', en: 'Where can we download the official Company Profile dossier?' },
      a: { id: 'Gunakan tombol "Unduh Company Profile" pada Beranda atau halaman Profil & Sejarah untuk membuka ringkasan siap cetak (Save as PDF) lengkap dengan metrik kunci dan daftar layanan.', en: 'Use the "Download Company Profile" button on the Home or Profile & History pages to generate a print-ready dossier (Save as PDF) featuring key figures and service summaries.' }
    }
  ],
  // CRM Leads / Proposal (Pipeline: baru -> followup -> penawaran -> deal | gagal)
  leads: [
    {
      id: 'PRP-2026-001',
      createdAt: '2026-04-12',
      name: 'Budi Santoso (Contoh)',
      company: 'PT Samudra Jaya Abadi',
      email: 'budi@contoh-samudra.co.id',
      phone: '081234560001',
      department: 'Infrastruktur & EPC',
      budget: 'Rp5M – Rp20M',
      status: 'baru',
      message: 'Permintaan diskusi awal untuk rehabilitasi dermaga logistik di Semarang.',
      notes: 'Jadwalkan panggilan pengenalan minggu ini.'
    },
    {
      id: 'PRP-2026-002',
      createdAt: '2026-04-10',
      name: 'Maya Puspita (Contoh)',
      company: 'PT Energi Prima Sentosa',
      email: 'maya@contoh-energi.co.id',
      phone: '081234560002',
      department: 'Energi & Transisi Bersih',
      budget: 'Rp2M – Rp5M',
      status: 'followup',
      message: 'Audit efisiensi daya dan studi PLTS atap 6 MWp pada 3 gudang Cikarang.',
      notes: 'Tagihan listrik 12 bulan sudah diterima.'
    },
    {
      id: 'PRP-2026-003',
      createdAt: '2026-04-06',
      name: 'Darmawan Halim (Contoh)',
      company: 'Kawasan Industri Delta',
      email: 'darmawan@contoh-delta.co.id',
      phone: '081234560003',
      department: 'Kawasan Industri',
      budget: '> Rp20M',
      status: 'penawaran',
      message: 'Penyusunan masterplan perluasan kawasan tahap II seluas 85 hektare.',
      notes: 'Penawaran teknis & harga terkirim tgl 9 April.'
    },
    {
      id: 'PRP-2026-004',
      createdAt: '2026-03-28',
      name: 'Rina Lestari (Contoh)',
      company: 'PT Trans Nusa Timur',
      email: 'rina@contoh-trans.co.id',
      phone: '081234560004',
      department: 'Strategi & Tata Kelola',
      budget: 'Rp500Jt – Rp2M',
      status: 'deal',
      message: 'Pendampingan laporan keberlanjutan dan kerangka ESG tahunan.',
      notes: 'Kontrak ditandatangani (Contoh).'
    },
    {
      id: 'PRP-2026-005',
      createdAt: '2026-03-20',
      name: 'Fajar Nugroho (Contoh)',
      company: 'CV Mandiri Konstruksi',
      email: 'fajar@contoh-mandiri.co.id',
      phone: '081234560005',
      department: 'Infrastruktur & EPC',
      budget: '< Rp500Jt',
      status: 'gagal',
      message: 'Renovasi gedung ruko skala kecil di luar ruang lingkup proyek korporat.',
      notes: 'Diarahkan ke mitra lokal.'
    }
  ],
  applicants: [
    {
      id: 'APL-2026-001',
      createdAt: '2026-04-11',
      jobId: 'job-1',
      jobTitle: 'Senior Civil & Structural Engineer',
      name: 'Andi Firmansyah (Contoh)',
      email: 'andi.contoh@mail.com',
      phone: '081290001122',
      cvName: 'CV_Andi_Firmansyah_2026.pdf',
      cvSize: '420 KB',
      status: 'baru',
      notes: 'Pengalaman 9 tahun di jembatan beton prategang.'
    },
    {
      id: 'APL-2026-002',
      createdAt: '2026-04-08',
      jobId: 'job-2',
      jobTitle: 'Solar PV Project Manager',
      name: 'Citra Rahmawati (Contoh)',
      email: 'citra.contoh@mail.com',
      phone: '081290003344',
      cvName: 'CV_Citra_Rahmawati.pdf',
      cvSize: '310 KB',
      status: 'followup',
      notes: 'Dijadwalkan wawancara HR tahap awal.'
    }
  ],
  media: [
    { id: 'med-1', filename: '01-gedung-kantor-pusat.webp', sizeKb: 99, alt: 'Fasad Menara Kantor Pusat Astra Nusa Jakarta', usedIn: 'Beranda, Profil, Standar, Galeri, Kontak' },
    { id: 'med-2', filename: '02-ruang-dewan-eksekutif.webp', sizeKb: 91, alt: 'Ruang rapat Dewan Direksi Astra Nusa', usedIn: 'Layanan, Klien, Sertifikasi, Galeri, Admin Login' },
    { id: 'med-3', filename: '03-direktur-utama.webp', sizeKb: 94, alt: 'Potret Direktur Utama Astra Nusa', usedIn: 'Beranda, Tim, Profil, Artikel' },
    { id: 'med-4', filename: '04-koridor-infrastruktur.webp', sizeKb: 137, alt: 'Koridor jembatan kabel dan terminal surya', usedIn: 'Beranda, Portofolio, Studi Kasus, Solusi, Galeri' },
    { id: 'med-5', filename: '05-studio-rekayasa-strategi.webp', sizeKb: 133, alt: 'Tim insinyur Astra Nusa meninjau maket proyek', usedIn: 'Detail Layanan, Solusi, Studi Kasus, Karier, Galeri' },
    { id: 'med-6', filename: '06-atrium-kantor-pusat.webp', sizeKb: 165, alt: 'Interior atrium utama kantor pusat Astra Nusa', usedIn: 'Profil, Karier, Galeri, Artikel, Klien' }
  ],
  trash: [],
  activityLog: [
    { id: 'log-1', time: '2026-04-12 09:15', actor: 'Sistem Demo', action: 'Proposal baru masuk: PRP-2026-001 (PT Samudra Jaya Abadi)' },
    { id: 'log-2', time: '2026-04-11 14:40', actor: 'Sistem Demo', action: 'Lamaran masuk: APL-2026-001 (Senior Civil & Structural Engineer)' },
    { id: 'log-3', time: '2026-04-09 16:05', actor: 'Admin Demo', action: 'Status PRP-2026-003 diubah menjadi Penawaran' },
    { id: 'log-4', time: '2026-04-01 10:00', actor: 'Admin Demo', action: 'Pengumuman Laporan Keberlanjutan 2026 diterbitkan' }
  ],
  traffic30d: [
    112, 128, 119, 145, 162, 154, 131, 148, 172, 189,
    176, 168, 194, 212, 205, 183, 198, 224, 238, 221,
    210, 246, 259, 243, 268, 275, 262, 289, 294, 318
  ]
};

(function initStore() {
  const STORAGE_KEY = 'astra_nusa_cms_v1';
  window.ASTRA_STORAGE_KEY = STORAGE_KEY;

  window.loadAstraData = function () {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.company && Array.isArray(parsed.services)) {
          return parsed;
        }
      }
    } catch (err) {
      console.warn('Demo storage read fallback:', err);
    }
    return JSON.parse(JSON.stringify(window.ASTRA_DEFAULT_DATA));
  };

  window.saveAstraData = function (data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      return true;
    } catch (err) {
      console.warn('Demo storage write error:', err);
      return false;
    }
  };

  window.resetAstraData = function () {
    const fresh = JSON.parse(JSON.stringify(window.ASTRA_DEFAULT_DATA));
    window.saveAstraData(fresh);
    return fresh;
  };
})();
