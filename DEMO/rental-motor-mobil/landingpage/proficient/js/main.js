(function () {
  'use strict';

  var STORAGE_LANG_KEY = 'sentosa_drive_lang';

  var TRANSLATIONS = {
    id: {
      meta: {
        title: 'Sentosa Drive – Rental Mobil Eksekutif & Keluarga Terpercaya',
        description:
          'Layanan sewa mobil harian, lepas kunci, pengemudi profesional, dan antar-jemput bandara di Jabodetabek. Armada terawat usia maksimal 3 tahun dengan tarif transparan.'
      },
      a11y: {
        skip: 'Lewati ke konten utama',
        backToTop: 'Kembali ke atas',
        waFloat: 'Hubungi WhatsApp Sentosa Drive',
        waLabel: 'WhatsApp'
      },
      nav: {
        about: 'Tentang',
        fleet: 'Armada',
        advantages: 'Keunggulan',
        gallery: 'Galeri',
        pricing: 'Harga',
        faq: 'FAQ',
        contact: 'Kontak',
        cta: 'Pesan Unit',
        menuToggle: 'Buka menu navigasi'
      },
      hero: {
        meta: 'Jakarta Selatan · Jabodetabek · Layanan 24 Jam',
        title: 'Armada Terawat untuk Perjalanan Bisnis dan Keluarga Anda',
        subtitle:
          'Nikmati penyewaan mobil harian, lepas kunci, maupun dengan pengemudi berpengalaman. Setiap unit berusia maksimal tiga tahun dan melewati pemeriksaan teknis 42 titik sebelum serah terima.',
        ctaPrimary: 'Cek Ketersediaan Unit',
        ctaSecondary: 'Lihat Pilihan Armada',
        imgAlt: 'Sedan eksekutif hitam Sentosa Drive terparkir di depan lobi perkantoran modern pada sore hari',
        captionUnit: 'Kelas Eksekutif · Sedan & VIP MPV',
        captionStatus: 'Siap Antar ke Lokasi Anda',
        metric1: 'Titik Inspeksi Pra-Jalan',
        metric2: 'Usia Maksimal Unit',
        metric2Unit: 'Thn',
        metric3: 'Garansi Mobil Pengganti',
        metric3Unit: 'Mnt',
        metric4: 'Dukungan Bandara & Darurat'
      },
      about: {
        kicker: '01. Tentang Sentosa Drive',
        title: 'Ketepatan Waktu dan Kebersihan Kabin Tanpa Kompromi',
        p1: 'Beroperasi sejak 2016 di bawah naungan PT Sentosa Mobilitas Nusantara, kami melayani eksekutif perusahaan, wisatawan keluarga, hingga tamu kenegaraan dengan standar operasional yang konsisten.',
        p2: 'Seluruh unit dirawat di bengkel resmi pabrikan, disterilisasi ozon setelah setiap masa sewa selesai, serta dilengkapi dokumen STNK hidup, P3K, dan asuransi All-Risk yang jelas ketentuannya.',
        imgAlt: 'Area lobi pelayanan dan garasi serah terima armada Sentosa Drive yang bersih dan modern',
        caption: 'Pusat serah terima dan perawatan berkala unit Sentosa Drive di Kemang Timur, Jakarta Selatan.',
        fact1Label: 'Cakupan Pengantaran',
        fact1Value: 'Jakarta, Bogor, Depok, Tangerang, Bekasi, Bandara Soetta & Halim',
        fact2Label: 'Legalitas Korporat',
        fact2Value: 'PT resmi dengan dukungan faktur pajak PPN dan kontrak bulanan',
        fact3Label: 'Pengemudi Berlisensi',
        fact3Value: 'Terlatih rute Jabodetabek–Bandung–Jawa serta komunikatif dalam Bahasa Inggris'
      },
      fleet: {
        kicker: '02. Layanan dan Pilihan Armada',
        title: 'Kendaraan Tepat untuk Setiap Agenda Perjalanan',
        filterAria: 'Filter kategori armada',
        filterAll: 'Semua Unit',
        filterMpv: 'MPV Keluarga',
        filterSuv: 'SUV Eksekutif',
        filterCity: 'City & EV',
        from: 'Mulai',
        perDay: '/hari',
        bookBtn: 'Pilih Unit',
        c1Cat: 'MPV Eksekutif',
        c1Seats: '7 Penumpang',
        c1Trans: 'Otomatis',
        c1Title: 'Zenix Hybrid & Luxury MPV',
        c1Desc:
          'Kabin senyap dengan captain seat lega, pendingin udara multi-zona, serta bagasi lapang untuk koper keluarga maupun tamu korporat.',
        c1Price: 'Rp850.000',
        c1Alt: 'Armada MPV Executive 7 penumpang berwarna putih mutiara untuk perjalanan keluarga dan tamu VIP',
        c2Cat: 'SUV 4x2 / 4x4',
        c2Seats: '7 Penumpang',
        c2Trans: 'Diesel Otomatis',
        c2Title: 'Fortuner & Pajero Sport',
        c2Desc:
          'Ground clearance tinggi dan suspensi stabil untuk kunjungan proyek lapangan, perjalanan tol luar kota, maupun kontur pegunungan.',
        c2Price: 'Rp1.150.000',
        c2Alt: 'SUV Eksekutif tangguh warna abu-abu metalik melintasi jalur perbukitan beraspal',
        c3Cat: 'City & Electric',
        c3Seats: '5 Penumpang',
        c3Trans: 'Bebas Ganjil-Genap (EV)',
        c3Title: 'Sedan Kota & Mobil Listrik EV',
        c3Desc:
          'Lincah untuk mobilitas harian di pusat kota Jakarta dengan efisiensi energi tinggi serta opsi kendaraan listrik bebas ganjil-genap.',
        c3Price: 'Rp450.000',
        c3Alt: 'Mobil kota modern dan kendaraan listrik berwarna putih bersih di kawasan perkantoran urban'
      },
      services: {
        s1Title: '01. Sewa Lepas Kunci',
        s1Desc:
          'Kebebasan berkendara mandiri harian atau mingguan dengan verifikasi dokumen cepat dan unit diantar ke alamat Anda.',
        s2Title: '02. Mobil dengan Pengemudi',
        s2Desc:
          'Pengemudi berseragam rapi, menguasai rute bebas macet, siap menemani agenda rapat bisnis maupun wisata keluarga 12 jam/hari.',
        s3Title: '03. Transfer Bandara & Korporat',
        s3Desc:
          'Penjemputan Bandara Soekarno-Hatta dan Halim 24 jam dengan pemantauan jadwal terbang serta penyediaan armada kontrak perusahaan.'
      },
      adv: {
        kicker: '03. Mengapa Memilih Kami',
        title: 'Keamanan, Kejelasan Tarif, dan Respons Darurat Nyata',
        lead: 'Kami merancang standar layanan agar perjalanan bisnis atau liburan keluarga Anda berjalan mulus tanpa kekhawatiran teknis maupun biaya kejutan.',
        a1Title: '01. Pemeriksaan Teknis 42 Titik',
        a1Desc: 'Tekanan ban, rem, aki, pendingin kabin, dan kelengkapan darurat diverifikasi ulang sebelum kunci diserahkan ke pelanggan.',
        a2Title: '02. Penggantian Unit Maksimal 90 Menit',
        a2Desc: 'Jika terjadi kendala teknis di area Jabodetabek, unit pengganti setara segera dikirim tanpa biaya tambahan.',
        a3Title: '03. Rincian Biaya Tertulis Sejak Awal',
        a3Desc: 'Tarif sewa, overtime pengemudi, deposit jaminan, dan ketentuan asuransi disepakati tertulis sebelum jadwal berangkat.',
        a4Title: '04. Interior Bersih Bebas Bau Asap',
        a4Desc: 'Seluruh armada menerapkan aturan bebas rokok, pembersihan jok kulit berkala, dan air mineral gratis pada paket pengemudi.',
        imgAlt: 'Pengemudi berseragam membuka pintu kabin kulit eksekutif Sentosa Drive yang rapi dan bersih',
        caption: 'Kabin penumpang eksekutif dengan kursi kulit terawat dan layanan pengemudi profesional berseragam.'
      },
      gallery: {
        kicker: '04. Galeri Armada & Operasional',
        title: 'Dokumentasi Perjalanan dan Kualitas Unit Kami',
        hint: 'Klik foto mana saja untuk memperbesar tampilan galeri.',
        g1Title: 'Kokpit Nyaman & Ergonomis',
        g1Alt: 'Tampilan interior kokpit pengemudi yang rapi saat melaju di jalan tol bebas hambatan',
        g2Title: 'Penjemputan Bandara 24 Jam',
        g2Alt: 'Jalur tol malam hari menggambarkan layanan penjemputan dan dukungan darurat 24 jam',
        g3Title: 'Siap Perjalanan Luar Kota',
        g3Alt: 'Jalan raya lintas alam terbuka untuk perjalanan wisata keluarga dan luar kota',
        g4Title: 'Armada VIP Acara & Direksi',
        g4Alt: 'Eksterior MPV Luxury hitam mengkilap untuk layanan acara pernikahan dan tamu VVIP',
        closeAria: 'Tutup galeri',
        prevAria: 'Foto sebelumnya',
        nextAria: 'Foto berikutnya'
      },
      video: {
        kicker: 'Video Profil Armada',
        title: 'Lihat Standar Persiapan Unit Sebelum Keberangkatan',
        desc: 'Cuplikan inspeksi kebersihan kabin, pengecekan mesin, serta kenyamanan berkendara armada executive sedan dan MPV kami di rute perkotaan.',
        iframeTitle: 'Profil Armada dan Standar Layanan Sentosa Drive'
      },
      pricing: {
        kicker: '05. Paket dan Tarif Sewa',
        title: 'Pilihan Paket Fleksibel dengan Biaya Transparan',
        subtitle: 'Sesuaikan durasi dan layanan pengemudi sesuai agenda pribadi atau kebutuhan operasional perusahaan Anda.',
        perDay: '/ hari',
        per12h: '/ 12 jam',
        perMonth: '/ bulan',
        selectBtn: 'Pilih Paket Ini',
        p1Tier: 'Harian Mandiri',
        p1Name: 'Paket Lepas Kunci 24 Jam',
        p1Price: '450.000',
        p1Summary: 'Ideal untuk perjalanan pribadi, kunjungan keluarga, atau mobilitas harian dalam kota.',
        p1F1: 'Durasi penuh 24 jam per hari sewa',
        p1F2: 'Unit city car atau MPV standar terawat',
        p1F3: 'Asuransi All-Risk standar kendaraan',
        p1F4: 'Gratis antar-jemput radius 10 km dari kantor',
        p1F5: 'Dukungan darurat teknis 24 jam',
        p2Tier: 'Paling Diminati · Bisnis & VIP',
        p2Name: 'Paket Eksekutif + Pengemudi',
        p2Price: '1.050.000',
        p2Summary: 'Solusi tanpa repot menyetir untuk rapat eksekutif, tamu penting, maupun acara keluarga.',
        p2F1: 'Durasi layanan 12 jam termasuk pengemudi profesional',
        p2F2: 'Pilihan MPV Eksekutif atau SUV 7 penumpang',
        p2F3: 'Air mineral, tisu kabin, dan pengisi daya USB-C',
        p2F4: 'Pengemudi komunikatif menguasai rute Jabodetabek',
        p2F5: 'Garansi unit pengganti maksimal 90 menit',
        p3Tier: 'Kontrak Perusahaan',
        p3Name: 'Paket Korporat Bulanan',
        p3Price: '9.800.000',
        p3Summary: 'Efisiensi operasional jangka panjang tanpa beban depresiasi aset, pajak, dan servis rutin.',
        p3F1: 'Perawatan berkala & ganti suku cadang ditanggung penuh',
        p3F2: 'Unit pengganti otomatis saat jadwal servis',
        p3F3: 'Penagihan invoice resmi + faktur pajak PPN',
        p3F4: 'Opsi dedikasi pengemudi tetap (dedicated driver)',
        p3F5: 'Manajer akun khusus untuk perusahaan Anda'
      },
      testi: {
        kicker: '06. Ulasan Pelanggan',
        title: 'Dipercaya Eksekutif Perusahaan dan Keluarga',
        prevAria: 'Testimoni sebelumnya',
        nextAria: 'Testimoni berikutnya',
        t1Quote:
          '“Sebelumnya tim operasional kami sering kesulitan mengatur penjemputan tamu direksi dari Bandara Soekarno-Hatta yang mendadak. Sejak berlangganan paket eksekutif Sentosa Drive selama 14 bulan terakhir, pengemudi selalu tiba 20 menit lebih awal dengan kabin bersih dan dokumentasi tagihan yang rapi untuk bagian keuangan.”',
        t1Name: 'Hendra Wijaya',
        t1Role: 'Kepala Operasional Umum, PT Graha Mandiri Logistik',
        t2Quote:
          '“Kami menyewa Zenix Hybrid lepas kunci selama 5 hari untuk perjalanan keluarga dari Jakarta ke Bandung. Proses verifikasi berkas selesai kurang dari dua jam, unit yang diantar ke rumah benar-benar wangi dan baru diservis, serta deposit dikembalikan utuh di hari yang sama saat mobil kembali.”',
        t2Name: 'Nadia Kusuma',
        t2Role: 'Arsitek Prinsipal, Studio Ruang Loka',
        t3Quote:
          '“Kunjungan proyek ke kawasan industri Cikarang dan Karawang menuntut kendaraan yang tangguh dan tepat jadwal. Sentosa Drive menyediakan Fortuner terawat beserta pengemudi berbahasa Inggris untuk mendampingi mitra investor kami selama sepekan tanpa satu pun kendala.”',
        t3Name: 'Daniel Tanoto',
        t3Role: 'Direktur Pengembangan Bisnis, Nusantara Energi Partners'
      },
      faq: {
        kicker: '07. Pertanyaan Umum',
        title: 'Informasi Penting Sebelum Anda Memesan',
        lead: 'Ketentuan sewa, jaminan asuransi, dan mekanisme pengantaran kami jelaskan secara terbuka agar tidak ada keraguan saat serah terima unit.',
        cta: 'Tanyakan Jadwal Khusus',
        q1: 'Apa saja persyaratan menyewa mobil lepas kunci?',
        a1: 'Penyewa cukup menyiapkan foto e-KTP asli, SIM A yang masih berlaku, kartu identitas pegawai atau NPWP/KK sebagai verifikasi domisili, serta deposit jaminan yang dikembalikan penuh maksimal 1x24 jam setelah unit dicek kembali.',
        q2: 'Apakah harga sewa dengan pengemudi sudah termasuk BBM, tol, dan parkir?',
        a2: 'Tarif dasar paket sudah mencakup unit kendaraan dan jasa pengemudi selama 12 jam. Biaya BBM, tol, parkir, serta akomodasi pengemudi jika menginap di luar kota disesuaikan pemakaian aktual atau dapat dipilih sebagai paket All-In sesuai rute Anda.',
        q3: 'Bagaimana perlindungan asuransi jika terjadi insiden di jalan?',
        a3: 'Seluruh armada dilindungi asuransi All-Risk komprehensif. Jika terjadi kerusakan tidak disengaja, penyewa hanya menanggung biaya risiko sendiri (own risk) per kejadian sesuai polis resmi tanpa perlu mengganti biaya perbaikan penuh.',
        q4: 'Apakah unit bisa diantar ke Bandara Soekarno-Hatta atau hotel?',
        a4: 'Ya. Kami melayani pengantaran dan penjemputan langsung di Terminal 1, 2, dan 3 Bandara Soekarno-Hatta, Bandara Halim Perdanakusuma, stasiun kereta cepat Whoosh Halim, serta hotel maupun kantor di seluruh Jabodetabek.',
        q5: 'Apakah Sentosa Drive melayani faktur pajak dan kontrak perusahaan?',
        a5: 'Tentu. Sebagai badan hukum resmi PT Sentosa Mobilitas Nusantara, kami menerbitkan invoice resmi, bukti potong PPh 23, serta faktur pajak e-Faktur untuk kebutuhan administrasi perusahaan dan instansi.'
      },
      contact: {
        kicker: '08. Kontak dan Reservasi',
        title: 'Cek Ketersediaan Unit dan Konsultasi Jadwal',
        formTitle: 'Formulir Permintaan Unit',
        formDesc: 'Isi detail kebutuhan sewa Anda. Tim reservasi kami merespons dalam 15 menit pada jam operasional 24 jam.',
        lblName: 'Nama Lengkap',
        phName: 'Contoh: Budi Santoso',
        lblPhone: 'Nomor WhatsApp / Telepon',
        phPhone: 'Contoh: 081234567890',
        lblEmail: 'Alamat Email',
        phEmail: 'nama@perusahaan.co.id',
        lblUnit: 'Pilihan Unit atau Paket',
        optEmpty: '-- Pilih Armada / Paket --',
        opt1: 'Zenix Hybrid & Luxury MPV',
        opt2: 'Fortuner & Pajero Sport (SUV)',
        opt3: 'Sedan Kota & Mobil Listrik EV',
        opt4: 'Paket Lepas Kunci 24 Jam',
        opt5: 'Paket Eksekutif + Pengemudi',
        opt6: 'Paket Korporat Bulanan',
        lblDate: 'Tanggal Mulai Sewa',
        lblDuration: 'Durasi Sewa (Hari)',
        lblNotes: 'Lokasi Jemput & Catatan Tambahan',
        phNotes: 'Tuliskan lokasi pengantaran (misal: Terminal 3 Soetta / SCBD) atau kebutuhan khusus...',
        submitBtn: 'Kirim Permintaan Reservasi',
        officeTitle: 'Kantor & Pool Armada',
        addrLabel: 'Alamat Kantor',
        waLabel: 'Hotline & WhatsApp 24 Jam',
        emailLabel: 'Email Resmi',
        hoursLabel: 'Jam Operasional',
        hoursVal: 'Senin – Minggu · 24 Jam (Reservasi & Dukungan Darurat)',
        socialLabel: 'Media Sosial',
        mapTitle: 'Peta lokasi Sentosa Drive Kemang Timur Jakarta Selatan',
        errors: {
          name: 'Masukkan nama lengkap minimal 3 karakter.',
          phone: 'Masukkan nomor WhatsApp/telepon yang valid (9–15 digit angka).',
          email: 'Masukkan alamat email yang valid.',
          unit: 'Silakan pilih unit armada atau paket sewa.',
          date: 'Pilih tanggal mulai sewa yang valid (hari ini atau mendatang).',
          duration: 'Masukkan durasi sewa antara 1 hingga 365 hari.',
          notes: 'Tuliskan lokasi jemput atau catatan singkat (minimal 6 karakter).',
          summary: 'Mohon periksa kembali kolom bertanda merah di atas sebelum mengirim.'
        },
        successTitle: 'Permintaan reservasi Anda telah dicatat dan tervalidasi.',
        successBody: 'Silakan lanjutkan konfirmasi instan melalui WhatsApp di bawah ini agar tim kami segera mengunci jadwal unit Anda:',
        successWaBtn: 'Lanjutkan ke WhatsApp Reservasi'
      },
      footer: {
        desc: 'PT Sentosa Mobilitas Nusantara — Penyedia layanan sewa mobil eksekutif, keluarga, dan korporat dengan standar perawatan bersertifikat sejak 2016.',
        navTitle: 'Navigasi',
        areaTitle: 'Area Layanan',
        area1: 'Jakarta Pusat, Selatan & Barat',
        area2: 'Bandara Soekarno-Hatta & Halim',
        area3: 'Tangerang, BSD & Bekasi',
        area4: 'Perjalanan Dinas Bandung & Luar Kota',
        copy: '© 2026 Sentosa Drive · PT Sentosa Mobilitas Nusantara. Seluruh hak dilindungi.',
        terms: 'Ketentuan Sewa',
        support: 'Bantuan 24 Jam'
      }
    },

    en: {
      meta: {
        title: 'Sentosa Drive – Executive & Family Car Rental Jakarta',
        description:
          'Daily self-drive car rental, professional chauffeur service, and 24/7 airport transfers across Greater Jakarta. Well-maintained fleet under 3 years old with transparent rates.'
      },
      a11y: {
        skip: 'Skip to main content',
        backToTop: 'Back to top',
        waFloat: 'Chat with Sentosa Drive on WhatsApp',
        waLabel: 'WhatsApp'
      },
      nav: {
        about: 'About',
        fleet: 'Fleet',
        advantages: 'Why Us',
        gallery: 'Gallery',
        pricing: 'Pricing',
        faq: 'FAQ',
        contact: 'Contact',
        cta: 'Book Unit',
        menuToggle: 'Open navigation menu'
      },
      hero: {
        meta: 'South Jakarta · Greater Jakarta · 24/7 Service',
        title: 'Maintained Fleet for Your Business and Family Journeys',
        subtitle:
          'Rent daily self-drive vehicles or travel with an experienced uniformed chauffeur. Every car is under three years old and passes a 42-point technical inspection prior to handover.',
        ctaPrimary: 'Check Unit Availability',
        ctaSecondary: 'Explore Our Fleet',
        imgAlt: 'Black executive sedan from Sentosa Drive parked in front of a modern office pavilion at dusk',
        captionUnit: 'Executive Class · Sedan & VIP MPV',
        captionStatus: 'Ready for Delivery to Your Location',
        metric1: 'Pre-Trip Inspection Points',
        metric2: 'Maximum Fleet Age',
        metric2Unit: 'Yrs',
        metric3: 'Replacement Car Guarantee',
        metric3Unit: 'Min',
        metric4: 'Airport & Roadside Support'
      },
      about: {
        kicker: '01. About Sentosa Drive',
        title: 'Punctuality and Cabin Cleanliness Without Compromise',
        p1: 'Operating since 2016 under PT Sentosa Mobilitas Nusantara, we serve corporate executives, travelling families, and visiting delegations with consistent operational discipline.',
        p2: 'Every vehicle is serviced exclusively at authorized dealer workshops, ozone-sanitized after each rental cycle, and equipped with valid registration, first-aid kit, and clear All-Risk insurance.',
        imgAlt: 'Clean modern indoor service lounge and vehicle handover bay at Sentosa Drive',
        caption: 'Sentosa Drive handover lounge and scheduled inspection bay in Kemang Timur, South Jakarta.',
        fact1Label: 'Delivery Coverage',
        fact1Value: 'Jakarta, Bogor, Depok, Tangerang, Bekasi, Soekarno-Hatta & Halim Airports',
        fact2Label: 'Corporate Compliance',
        fact2Value: 'Registered Indonesian PT supporting VAT tax invoices and monthly contracts',
        fact3Label: 'Licensed Chauffeurs',
        fact3Value: 'Trained on Greater Jakarta–Bandung–Java routes and fluent in English communication'
      },
      fleet: {
        kicker: '02. Services & Fleet Lineup',
        title: 'The Right Vehicle for Every Travel Agenda',
        filterAria: 'Filter fleet category',
        filterAll: 'All Units',
        filterMpv: 'Family MPV',
        filterSuv: 'Executive SUV',
        filterCity: 'City & EV',
        from: 'From',
        perDay: '/day',
        bookBtn: 'Select Unit',
        c1Cat: 'Executive MPV',
        c1Seats: '7 Passengers',
        c1Trans: 'Automatic',
        c1Title: 'Zenix Hybrid & Luxury MPV',
        c1Desc:
          'Quiet cabin with spacious captain seats, multi-zone climate control, and generous luggage capacity for family trips or corporate guests.',
        c1Price: 'IDR 850,000',
        c1Alt: 'Pearl white 7-seater executive MPV ready for family travel and VIP guests',
        c2Cat: 'SUV 4x2 / 4x4',
        c2Seats: '7 Passengers',
        c2Trans: 'Diesel Automatic',
        c2Title: 'Fortuner & Pajero Sport',
        c2Desc:
          'High ground clearance and composed suspension engineered for industrial site visits, intercity expressways, and highland terrain.',
        c2Price: 'IDR 1,150,000',
        c2Alt: 'Metallic graphite executive SUV parked cleanly along a scenic highland road',
        c3Cat: 'City & Electric',
        c3Seats: '5 Passengers',
        c3Trans: 'Odd-Even Exempt (EV)',
        c3Title: 'Urban Sedan & Electric EV',
        c3Desc:
          'Agile city mobility in central Jakarta with high energy efficiency and electric vehicle options exempt from odd-even traffic rules.',
        c3Price: 'IDR 450,000',
        c3Alt: 'Glacier white modern electric city car parked along an urban business avenue'
      },
      services: {
        s1Title: '01. Self-Drive Daily Rental',
        s1Desc:
          'Independent daily or weekly driving flexibility with streamlined document verification and doorstep delivery.',
        s2Title: '02. Chauffeur-Driven Service',
        s2Desc:
          'Uniformed drivers skilled in optimal city routing, ready to support 12-hour business meetings or family itineraries.',
        s3Title: '03. Airport Transfer & Corporate',
        s3Desc:
          '24-hour Soekarno-Hatta and Halim airport pickups with live flight tracking and long-term corporate fleet leasing.'
      },
      adv: {
        kicker: '03. Why Choose Us',
        title: 'Safety, Written Rate Clarity, and Real Roadside Backup',
        lead: 'We design every operational touchpoint so your corporate schedule or family holiday runs smoothly without mechanical surprises or hidden fees.',
        a1Title: '01. 42-Point Technical Inspection',
        a1Desc: 'Tire pressure, brakes, battery health, cabin A/C, and emergency kits are verified before keys are handed over.',
        a2Title: '02. Replacement Unit Within 90 Minutes',
        a2Desc: 'Should any mechanical issue occur within Greater Jakarta, an equivalent replacement car is dispatched immediately at no extra cost.',
        a3Title: '03. Written Breakdown Upfront',
        a3Desc: 'Base rate, chauffeur overtime, refundable security deposit, and insurance terms are documented in writing before departure.',
        a4Title: '04. Smoke-Free Sanitized Interiors',
        a4Desc: 'Strict no-smoking policy across all units, routine leather conditioning, and complimentary mineral water for chauffeur trips.',
        imgAlt: 'Uniformed chauffeur opening the door to a clean tan leather executive passenger cabin',
        caption: 'Executive rear cabin with conditioned leather seating and uniformed chauffeur hospitality.'
      },
      gallery: {
        kicker: '04. Fleet & Operations Gallery',
        title: 'Real Journeys and Fleet Preparation Standards',
        hint: 'Click any photograph to open the interactive lightbox view.',
        g1Title: 'Ergonomic Driver Cockpit',
        g1Alt: 'Clean driver cockpit view cruising smoothly along an expressway',
        g2Title: '24/7 Airport & Night Dispatch',
        g2Alt: 'Night expressway view representing 24-hour airport transfers and dispatch support',
        g3Title: 'Intercity Touring Ready',
        g3Alt: 'Open scenic highway route prepared for intercity business and family trips',
        g4Title: 'VIP Event & Executive MPV',
        g4Alt: 'Gloss black VIP luxury MPV exterior prepared for weddings and executive delegations',
        closeAria: 'Close gallery',
        prevAria: 'Previous photo',
        nextAria: 'Next photo'
      },
      video: {
        kicker: 'Fleet Walkthrough Video',
        title: 'See How Every Unit Is Prepared Before Dispatch',
        desc: 'A look inside our cabin sanitization checklist, mechanical check, and highway ride quality across our executive sedan and MPV fleet.',
        iframeTitle: 'Sentosa Drive Fleet Preparation and Service Overview'
      },
      pricing: {
        kicker: '05. Packages & Rental Rates',
        title: 'Flexible Packages with Transparent Pricing',
        subtitle: 'Choose the duration and chauffeur support that matches your personal itinerary or corporate operations.',
        perDay: '/ day',
        per12h: '/ 12 hrs',
        perMonth: '/ month',
        selectBtn: 'Choose This Plan',
        p1Tier: 'Independent Daily',
        p1Name: '24-Hour Self-Drive Plan',
        p1Price: '450,000',
        p1Summary: 'Ideal for personal errands, family visits, or independent city driving.',
        p1F1: 'Full 24-hour usage per rental day',
        p1F2: 'Well-maintained city car or standard MPV',
        p1F3: 'Comprehensive All-Risk vehicle insurance',
        p1F4: 'Free delivery within 10 km of our hub',
        p1F5: '24-hour emergency roadside assistance',
        p2Tier: 'Most Popular · Business & VIP',
        p2Name: 'Executive + Chauffeur Plan',
        p2Price: '1,050,000',
        p2Summary: 'Zero-stress travel for executive meetings, visiting partners, or family events.',
        p2F1: '12-hour daily service with uniformed chauffeur',
        p2F2: 'Choice of 7-seat Executive MPV or SUV',
        p2F3: 'Bottled water, tissues, and USB-C cabin chargers',
        p2F4: 'Route-savvy chauffeur across Greater Jakarta',
        p2F5: '90-minute replacement vehicle guarantee',
        p3Tier: 'Corporate Contract',
        p3Name: 'Monthly Corporate Fleet',
        p3Price: '9,800,000',
        p3Summary: 'Long-term operational efficiency without vehicle depreciation, tax, or service overhead.',
        p3F1: 'Scheduled dealer maintenance & wear parts covered',
        p3F2: 'Automatic replacement car during servicing',
        p3F3: 'Official corporate invoicing & VAT e-Faktur',
        p3F4: 'Optional dedicated full-time driver assignment',
        p3F5: 'Dedicated account coordinator for your company'
      },
      testi: {
        kicker: '06. Client Reviews',
        title: 'Trusted by Corporate Teams and Families',
        prevAria: 'Previous testimonial',
        nextAria: 'Next testimonial',
        t1Quote:
          '“Our operations desk used to struggle with last-minute Soekarno-Hatta pickups for visiting directors. Over the past 14 months with Sentosa Drive, drivers consistently arrive 20 minutes early with spotless cabins and clean billing records for our finance team.”',
        t1Name: 'Hendra Wijaya',
        t1Role: 'Head of General Operations, PT Graha Mandiri Logistik',
        t2Quote:
          '“We rented a self-drive Zenix Hybrid for a 5-day family trip from Jakarta to Bandung. Document verification took under two hours, the car arrived freshly serviced and spotless, and our deposit was refunded in full the same day we returned the keys.”',
        t2Name: 'Nadia Kusuma',
        t2Role: 'Principal Architect, Studio Ruang Loka',
        t3Quote:
          '“Industrial site visits across Cikarang and Karawang require reliable vehicles and strict punctuality. Sentosa Drive supplied a maintained Fortuner and an English-speaking chauffeur for our visiting investors all week without a single hiccup.”',
        t3Name: 'Daniel Tanoto',
        t3Role: 'Business Development Director, Nusantara Energi Partners'
      },
      faq: {
        kicker: '07. Frequently Asked Questions',
        title: 'Key Details Before You Reserve',
        lead: 'Our rental terms, insurance coverage, and delivery procedures are stated openly so handover is smooth and predictable.',
        cta: 'Ask About Custom Schedules',
        q1: 'What documents are required for self-drive rentals?',
        a1: 'Renters provide an original Indonesian ID (e-KTP) or passport, a valid driver’s license (SIM A or International Driving Permit), proof of employment or residence, and a refundable security deposit returned within 24 hours of vehicle inspection.',
        q2: 'Does the chauffeur rate include fuel, tolls, and parking?',
        a2: 'Base chauffeur packages cover the vehicle and 12 hours of driver service. Fuel, toll fees, parking, and out-of-town driver lodging are billed based on actual receipts or can be bundled into an All-In quote upon request.',
        q3: 'How does insurance work in the event of a road incident?',
        a3: 'Every vehicle carries comprehensive All-Risk insurance. In case of accidental damage, the renter is only responsible for the standard per-incident own-risk deductible stated in the rental agreement.',
        q4: 'Can you deliver or pick up vehicles at Soekarno-Hatta Airport or hotels?',
        a4: 'Yes. We deliver and pick up directly at Soekarno-Hatta Terminals 1, 2, and 3, Halim Perdanakusuma Airport, the Whoosh High-Speed Rail station, as well as hotels and offices across Greater Jakarta.',
        q5: 'Do you provide VAT tax invoices and corporate agreements?',
        a5: 'Yes. As a registered limited liability company (PT Sentosa Mobilitas Nusantara), we issue official corporate invoices, PPh 23 tax certificates, and e-Faktur VAT documentation.'
      },
      contact: {
        kicker: '08. Contact & Reservations',
        title: 'Check Availability and Request a Custom Quote',
        formTitle: 'Vehicle Reservation Request',
        formDesc: 'Share your trip details below. Our 24-hour reservation desk responds within 15 minutes.',
        lblName: 'Full Name',
        phName: 'Example: Sarah Jenkins',
        lblPhone: 'WhatsApp / Phone Number',
        phPhone: 'Example: +6281234567890',
        lblEmail: 'Email Address',
        phEmail: 'name@company.com',
        lblUnit: 'Preferred Unit or Plan',
        optEmpty: '-- Select Vehicle / Plan --',
        opt1: 'Zenix Hybrid & Luxury MPV',
        opt2: 'Fortuner & Pajero Sport (SUV)',
        opt3: 'Urban Sedan & Electric EV',
        opt4: '24-Hour Self-Drive Plan',
        opt5: 'Executive + Chauffeur Plan',
        opt6: 'Monthly Corporate Fleet',
        lblDate: 'Rental Start Date',
        lblDuration: 'Rental Duration (Days)',
        lblNotes: 'Pickup Location & Additional Notes',
        phNotes: 'Enter pickup point (e.g., Terminal 3 CGK / SCBD) or special requirements...',
        submitBtn: 'Submit Reservation Request',
        officeTitle: 'Head Office & Fleet Hub',
        addrLabel: 'Office Address',
        waLabel: '24/7 Hotline & WhatsApp',
        emailLabel: 'Official Email',
        hoursLabel: 'Operating Hours',
        hoursVal: 'Monday – Sunday · 24 Hours (Booking & Roadside Assistance)',
        socialLabel: 'Social Media',
        mapTitle: 'Map location of Sentosa Drive in Kemang Timur South Jakarta',
        errors: {
          name: 'Please enter your full name (at least 3 characters).',
          phone: 'Please enter a valid WhatsApp or phone number (9–15 digits).',
          email: 'Please enter a valid email address.',
          unit: 'Please select a vehicle or rental package.',
          date: 'Please choose today or an upcoming start date.',
          duration: 'Please enter a duration between 1 and 365 days.',
          notes: 'Please include your pickup location or trip notes (at least 6 characters).',
          summary: 'Please review the highlighted fields above before submitting.'
        },
        successTitle: 'Your reservation inquiry has been validated and recorded.',
        successBody: 'Click below to send your pre-filled summary directly to our WhatsApp desk for instant unit confirmation:',
        successWaBtn: 'Continue to Reservation WhatsApp'
      },
      footer: {
        desc: 'PT Sentosa Mobilitas Nusantara — Certified executive, family, and corporate car rental services operating across Greater Jakarta since 2016.',
        navTitle: 'Navigation',
        areaTitle: 'Service Coverage',
        area1: 'Central, South & West Jakarta',
        area2: 'Soekarno-Hatta & Halim Airports',
        area3: 'Tangerang, BSD & Bekasi',
        area4: 'Bandung & Intercity Business Travel',
        copy: '© 2026 Sentosa Drive · PT Sentosa Mobilitas Nusantara. All rights reserved.',
        terms: 'Rental Terms',
        support: '24/7 Support'
      }
    }
  };

  var GALLERY_IMAGES = [
    {
      src: './assets/images/photo-07-cockpit-highway.webp',
      titleKey: 'gallery.g1Title',
      altKey: 'gallery.g1Alt'
    },
    {
      src: './assets/images/photo-08-expressway-night.webp',
      titleKey: 'gallery.g2Title',
      altKey: 'gallery.g2Alt'
    },
    {
      src: './assets/images/photo-09-scenic-route.webp',
      titleKey: 'gallery.g3Title',
      altKey: 'gallery.g3Alt'
    },
    {
      src: './assets/images/photo-10-vip-mpv-exterior.webp',
      titleKey: 'gallery.g4Title',
      altKey: 'gallery.g4Alt'
    }
  ];

  var currentLang = 'id';
  var currentSlide = 0;
  var totalSlides = 3;
  var currentLightboxIndex = 0;
  var lastFocusedBeforeModal = null;
  var autoSlideTimer = null;

  function getByPath(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : null;
    }, obj);
  }

  function t(path) {
    var val = getByPath(TRANSLATIONS[currentLang], path);
    return val !== null ? val : path;
  }

  function applyTranslations(lang, animate) {
    currentLang = lang === 'en' ? 'en' : 'id';
    try {
      localStorage.setItem(STORAGE_LANG_KEY, currentLang);
    } catch (e) {
      // ignore storage errors in restricted environments
    }

    var doUpdate = function () {
      document.documentElement.lang = currentLang;
      document.title = t('meta.title');

      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));

      var ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', t('meta.title'));

      var ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', t('meta.description'));

      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var text = t(el.getAttribute('data-i18n'));
        if (text) el.textContent = text;
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
      });

      document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
        el.setAttribute('alt', t(el.getAttribute('data-i18n-alt')));
      });

      document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
        el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
      });

      document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
        el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
      });

      document.querySelectorAll('.lang-btn').forEach(function (btn) {
        var isCurrent = btn.getAttribute('data-lang') === currentLang;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });

      var lightbox = document.getElementById('gallery-lightbox');
      if (lightbox && !lightbox.hidden) {
        renderLightboxItem();
      }
    };

    if (animate) {
      document.body.classList.add('is-lang-switching');
      window.setTimeout(function () {
        doUpdate();
        document.body.classList.remove('is-lang-switching');
      }, 110);
    } else {
      doUpdate();
    }
  }

  /* ========================================================================
     HEADER, MOBILE MENU & BACK-TO-TOP
     ======================================================================== */
  function initNavigation() {
    var header = document.getElementById('site-header');
    var backToTop = document.getElementById('back-to-top');
    var menuToggle = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-drawer');
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
    var sections = Array.prototype.slice.call(document.querySelectorAll('main > section[id]'));

    function setDrawerOpen(open) {
      if (!menuToggle || !drawer) return;
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      drawer.hidden = !open;
    }

    if (menuToggle && drawer) {
      menuToggle.addEventListener('click', function () {
        var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        setDrawerOpen(!isOpen);
      });

      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          setDrawerOpen(false);
        });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !drawer.hidden) {
          setDrawerOpen(false);
          menuToggle.focus();
        }
      });
    }

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    function onScroll() {
      var y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 16);
      if (backToTop) backToTop.classList.toggle('is-visible', y > 460);

      var activeId = '';
      var offset = 140;
      sections.forEach(function (sec) {
        if (y >= sec.offsetTop - offset) {
          activeId = sec.id;
        }
      });

      navLinks.forEach(function (link) {
        var href = link.getAttribute('href') || '';
        link.classList.toggle('is-active', href === '#' + activeId);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ========================================================================
     FLEET FILTER & PRE-FILL UNIT / PACKAGE BUTTONS
     ======================================================================== */
  function initFleetControls() {
    var filterBtns = document.querySelectorAll('.filter-btn');
    var fleetCards = document.querySelectorAll('.fleet-card');

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });

        fleetCards.forEach(function (card) {
          var cat = card.getAttribute('data-category');
          var show = target === 'all' || cat === target;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });

    function preselectOption(value) {
      var select = document.getElementById('input-unit');
      var nameInput = document.getElementById('input-name');
      var contactSection = document.getElementById('kontak');

      if (select) {
        select.value = value;
        select.classList.remove('is-invalid');
        var errUnit = document.getElementById('err-unit');
        if (errUnit) errUnit.textContent = '';
      }

      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      if (nameInput) {
        window.setTimeout(function () {
          nameInput.focus({ preventScroll: true });
        }, 450);
      }
    }

    document.querySelectorAll('.select-unit-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        preselectOption(btn.getAttribute('data-unit'));
      });
    });

    document.querySelectorAll('.select-package-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        preselectOption(btn.getAttribute('data-package'));
      });
    });
  }

  /* ========================================================================
     INTERACTIVE GALLERY LIGHTBOX
     ======================================================================== */
  function renderLightboxItem() {
    var item = GALLERY_IMAGES[currentLightboxIndex];
    var imgEl = document.getElementById('lightbox-img');
    var captionEl = document.getElementById('lightbox-caption');
    var counterEl = document.getElementById('lightbox-counter');

    if (imgEl && item) {
      imgEl.src = item.src;
      imgEl.alt = t(item.altKey);
    }
    if (captionEl && item) {
      captionEl.textContent = t(item.titleKey);
    }
    if (counterEl) {
      counterEl.textContent = (currentLightboxIndex + 1) + ' / ' + GALLERY_IMAGES.length;
    }
  }

  function initLightbox() {
    var lightbox = document.getElementById('gallery-lightbox');
    var closeBtn = document.getElementById('lightbox-close');
    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');

    if (!lightbox) return;

    function openLightbox(index) {
      lastFocusedBeforeModal = document.activeElement;
      currentLightboxIndex = (index + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
      renderLightboxItem();
      lightbox.hidden = false;
      document.body.classList.add('is-lightbox-open');
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.classList.remove('is-lightbox-open');
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
        lastFocusedBeforeModal.focus();
      }
    }

    function stepLightbox(delta) {
      currentLightboxIndex = (currentLightboxIndex + delta + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
      renderLightboxItem();
    }

    document.querySelectorAll('.gallery-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var idx = parseInt(card.getAttribute('data-gallery-index') || '0', 10);
        openLightbox(idx);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', function () { stepLightbox(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { stepLightbox(1); });

    lightbox.querySelectorAll('[data-lightbox-close]').forEach(function (el) {
      el.addEventListener('click', closeLightbox);
    });

    document.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  /* ========================================================================
     TESTIMONIAL SLIDER
     ======================================================================== */
  function initTestimonialSlider() {
    var track = document.getElementById('testimonial-track');
    var viewport = document.getElementById('testimonial-viewport');
    var prevBtn = document.getElementById('testi-prev');
    var nextBtn = document.getElementById('testi-next');
    var dots = document.querySelectorAll('#testi-dots .slider-dot');

    if (!track) return;

    function goToSlide(index) {
      currentSlide = (index + totalSlides) % totalSlides;
      track.style.transform = 'translateX(-' + (currentSlide * 100) + '%)';
      dots.forEach(function (dot, i) {
        var active = i === currentSlide;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }

    function startAuto() {
      stopAuto();
      autoSlideTimer = window.setInterval(function () {
        goToSlide(currentSlide + 1);
      }, 6500);
    }

    function stopAuto() {
      if (autoSlideTimer) {
        window.clearInterval(autoSlideTimer);
        autoSlideTimer = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToSlide(currentSlide - 1);
        startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToSlide(currentSlide + 1);
        startAuto();
      });
    }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        var idx = parseInt(dot.getAttribute('data-slide') || '0', 10);
        goToSlide(idx);
        startAuto();
      });
    });

    if (viewport) {
      viewport.addEventListener('mouseenter', stopAuto);
      viewport.addEventListener('mouseleave', startAuto);

      var touchStartX = 0;
      viewport.addEventListener('touchstart', function (e) {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      viewport.addEventListener('touchend', function (e) {
        var diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 40) {
          goToSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1);
          startAuto();
        }
      }, { passive: true });
    }

    startAuto();
  }

  /* ========================================================================
     FAQ ACCORDION
     ======================================================================== */
  function initFaqAccordion() {
    var items = document.querySelectorAll('#faq-accordion .faq-item');
    items.forEach(function (item) {
      var trigger = item.querySelector('.faq-trigger');
      var panel = item.querySelector('.faq-panel');
      if (!trigger || !panel) return;

      trigger.addEventListener('click', function () {
        var isCurrentlyOpen = item.classList.contains('is-open');

        items.forEach(function (other) {
          other.classList.remove('is-open');
          var tBtn = other.querySelector('.faq-trigger');
          var tPanel = other.querySelector('.faq-panel');
          if (tBtn) tBtn.setAttribute('aria-expanded', 'false');
          if (tPanel) tPanel.hidden = true;
        });

        if (!isCurrentlyOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
          panel.hidden = false;
        }
      });
    });
  }

  /* ========================================================================
     CONTACT FORM VALIDATION & WHATSAPP HANDOFF
     ======================================================================== */
  function initBookingForm() {
    var form = document.getElementById('booking-form');
    var dateInput = document.getElementById('input-date');
    var feedback = document.getElementById('form-feedback');

    if (!form) return;

    var todayStr = new Date().toISOString().split('T')[0];
    if (dateInput) {
      dateInput.min = todayStr;
      if (!dateInput.value) dateInput.value = todayStr;
    }

    function setFieldError(inputEl, errId, msg) {
      var errEl = document.getElementById(errId);
      if (inputEl) inputEl.classList.toggle('is-invalid', Boolean(msg));
      if (errEl) errEl.textContent = msg || '';
    }

    function clearFieldOnInput(id, errId) {
      var el = document.getElementById(id);
      if (!el) return;
      var evt = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, function () {
        setFieldError(el, errId, '');
      });
    }

    clearFieldOnInput('input-name', 'err-name');
    clearFieldOnInput('input-phone', 'err-phone');
    clearFieldOnInput('input-email', 'err-email');
    clearFieldOnInput('input-unit', 'err-unit');
    clearFieldOnInput('input-date', 'err-date');
    clearFieldOnInput('input-duration', 'err-duration');
    clearFieldOnInput('input-notes', 'err-notes');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nameEl = document.getElementById('input-name');
      var phoneEl = document.getElementById('input-phone');
      var emailEl = document.getElementById('input-email');
      var unitEl = document.getElementById('input-unit');
      var durationEl = document.getElementById('input-duration');
      var notesEl = document.getElementById('input-notes');

      var name = nameEl.value.trim();
      var phoneRaw = phoneEl.value.trim();
      var phoneDigits = phoneRaw.replace(/\D/g, '');
      var email = emailEl.value.trim();
      var unit = unitEl.value.trim();
      var dateVal = dateInput.value;
      var duration = parseInt(durationEl.value, 10);
      var notes = notesEl.value.trim();

      var valid = true;

      if (name.length < 3) {
        setFieldError(nameEl, 'err-name', t('contact.errors.name'));
        valid = false;
      } else {
        setFieldError(nameEl, 'err-name', '');
      }

      if (phoneDigits.length < 9 || phoneDigits.length > 15) {
        setFieldError(phoneEl, 'err-phone', t('contact.errors.phone'));
        valid = false;
      } else {
        setFieldError(phoneEl, 'err-phone', '');
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setFieldError(emailEl, 'err-email', t('contact.errors.email'));
        valid = false;
      } else {
        setFieldError(emailEl, 'err-email', '');
      }

      if (!unit) {
        setFieldError(unitEl, 'err-unit', t('contact.errors.unit'));
        valid = false;
      } else {
        setFieldError(unitEl, 'err-unit', '');
      }

      if (!dateVal || dateVal < todayStr) {
        setFieldError(dateInput, 'err-date', t('contact.errors.date'));
        valid = false;
      } else {
        setFieldError(dateInput, 'err-date', '');
      }

      if (isNaN(duration) || duration < 1 || duration > 365) {
        setFieldError(durationEl, 'err-duration', t('contact.errors.duration'));
        valid = false;
      } else {
        setFieldError(durationEl, 'err-duration', '');
      }

      if (notes.length < 6) {
        setFieldError(notesEl, 'err-notes', t('contact.errors.notes'));
        valid = false;
      } else {
        setFieldError(notesEl, 'err-notes', '');
      }

      if (!valid) {
        feedback.hidden = false;
        feedback.className = 'form-feedback is-error';
        feedback.textContent = t('contact.errors.summary');
        var firstInvalid = form.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var waText =
        (currentLang === 'id'
          ? 'Halo Sentosa Drive, saya ingin mengajukan reservasi mobil:\n'
          : 'Hello Sentosa Drive, I would like to submit a car rental inquiry:\n') +
        '- Nama: ' + name + '\n' +
        '- WhatsApp: ' + phoneRaw + '\n' +
        '- Email: ' + email + '\n' +
        '- Unit/Paket: ' + unit + '\n' +
        '- Mulai: ' + dateVal + ' (' + duration + (currentLang === 'id' ? ' hari' : ' days') + ')\n' +
        '- Catatan: ' + notes;

      var waUrl = 'https://wa.me/6281234567890?text=' + encodeURIComponent(waText);

      feedback.hidden = false;
      feedback.className = 'form-feedback is-success';
      feedback.innerHTML = '';

      var titleStrong = document.createElement('strong');
      titleStrong.textContent = t('contact.successTitle');
      var bodyP = document.createElement('p');
      bodyP.style.marginTop = '6px';
      bodyP.textContent = t('contact.successBody');

      var btnWrap = document.createElement('div');
      btnWrap.className = 'form-feedback-actions';

      var waAnchor = document.createElement('a');
      waAnchor.href = waUrl;
      waAnchor.target = '_blank';
      waAnchor.rel = 'noopener noreferrer';
      waAnchor.className = 'btn btn-primary btn-sm';
      waAnchor.textContent = t('contact.successWaBtn');

      btnWrap.appendChild(waAnchor);
      feedback.appendChild(titleStrong);
      feedback.appendChild(bodyP);
      feedback.appendChild(btnWrap);
    });
  }

  /* ========================================================================
     SCROLL REVEAL ANIMATION
     ======================================================================== */
  function initScrollReveal() {
    var items = document.querySelectorAll('.reveal-item');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    document.documentElement.classList.add('js-ready');

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    items.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    var initialLang = 'id';
    try {
      var saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'en' || saved === 'id') {
        initialLang = saved;
      }
    } catch (e) {
      initialLang = 'id';
    }

    applyTranslations(initialLang, false);

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetLang = btn.getAttribute('data-lang');
        if (targetLang !== currentLang) {
          applyTranslations(targetLang, true);
        }
      });
    });

    initNavigation();
    initFleetControls();
    initLightbox();
    initTestimonialSlider();
    initFaqAccordion();
    initBookingForm();
    initScrollReveal();
  });
})();
