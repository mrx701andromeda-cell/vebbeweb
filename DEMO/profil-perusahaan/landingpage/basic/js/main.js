(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  var TRANSLATIONS = {
    id: {
      page_title: "PT Nusa Graha Konstruksi — Jasa Konstruksi Komersial & Rekayasa Sipil",
      meta_desc:
        "PT Nusa Graha Konstruksi adalah mitra konstruksi gedung komersial, rancang bangun, dan fasilitas industri di Jabodetabek dengan standar ISO 9001 dan transparansi biaya.",
      skip_link: "Lewati ke konten utama",
      nav_aria: "Navigasi Utama",
      mobile_nav_aria: "Menu Mobile",
      footer_nav_aria: "Navigasi Footer",
      lang_aria: "Pilihan Bahasa",
      menu_open_aria: "Buka menu navigasi",
      menu_close_aria: "Tutup menu navigasi",
      metrics_aria: "Rekam Jejak Perusahaan",
      testi_aria: "Testimoni Klien",

      nav_about: "Tentang",
      nav_services: "Layanan",
      nav_advantages: "Keunggulan",
      nav_gallery: "Galeri",
      nav_contact: "Kontak",
      header_cta: "Konsultasi",

      hero_meta_1: "PT Nusa Graha Konstruksi",
      hero_meta_2: "Jakarta Selatan",
      hero_meta_3: "ISO 9001 & 45001",
      hero_title: "Konstruksi komersial terukur dengan ketepatan jadwal dan struktur.",
      hero_desc:
        "Kami merancang, membangun, dan merenovasi gedung perkantoran, fasilitas logistik, serta ruang komersial untuk perusahaan di Jabodetabek dan Jawa Barat sejak 2012.",
      hero_cta_primary: "Jadwalkan Konsultasi",
      hero_cta_wa: "Chat WhatsApp",
      wa_prefill:
        "Halo PT Nusa Graha Konstruksi, saya ingin berkonsultasi mengenai rencana proyek konstruksi.",

      metric_1_label: "Tahun pengalaman sejak 2012",
      metric_2_label: "Proyek gedung & industri selesai",
      metric_3_label: "Serah terima tepat jadwal kontrak",
      metric_unit_month: "Bln",
      metric_4_label: "Garansi pemeliharaan struktur",

      about_kicker: "Tentang Bisnis",
      about_title:
        "Mitra teknik sipil dan arsitektur dengan tata kelola konstruksi yang transparan.",
      about_p1:
        "Berdiri pada tahun 2012 di Jakarta Selatan, PT Nusa Graha Konstruksi melayani pengembangan aset properti korporat, mulai dari perencanaan teknis, pengurusan perizinan PBG, hingga pelaksanaan struktur dan interior siap huni.",
      about_p2:
        "Seluruh pekerjaan dipimpin langsung oleh tenaga ahli bersertifikat SKK Konstruksi dengan dukungan pelaporan progres mingguan yang terdokumentasi secara akurat bagi pemilik proyek.",
      fact_1_term: "Legalitas Usaha",
      fact_1_val: "NIB, SBUJK Kualifikasi Menengah & Anggota GAPENSI",
      fact_2_term: "Standar Mutu & K3",
      fact_2_val: "ISO 9001:2015 & SMK3 Kemnaker RI",
      fact_3_term: "Wilayah Layanan",
      fact_3_val: "Jabodetabek, Karawang, Cikarang & Bandung",

      services_kicker: "Layanan Utama",
      services_title:
        "Lingkup pekerjaan terintegrasi dari pradesain hingga serah terima gedung.",
      svc_1_title: "01. Konstruksi Bangunan Komersial",
      svc_1_desc:
        "Pembangunan gedung kantor 3–12 lantai, ruang ritel, klinik kesehatan, dan fasilitas pendidikan dengan kontrol mutu beton serta baja struktural teruji laboratorium.",
      svc_2_title: "02. Rancang Bangun (Design & Build)",
      svc_2_desc:
        "Satu kontrak terpadu mencakup desain arsitektur, kalkulasi struktur, MEP, hingga konstruksi fisik untuk memangkas waktu koordinasi dan menjaga kepastian anggaran.",
      svc_3_title: "03. Fasilitas Industri & Gudang Logistik",
      svc_3_desc:
        "Konstruksi gudang bentang lebar, lantai beton berdaya dukung tinggi (heavy-duty slab), dok bongkar muat, serta sistem proteksi kebakaran kawasan industri.",
      svc_4_title: "04. Renovasi & Fit-Out Kantor Korporat",
      svc_4_desc:
        "Penataan ulang ruang kerja eksekutif, lobi gedung, partisi akustik, pencahayaan hemat energi, dan pembaruan instalasi kelistrikan serta tata udara gedung aktif.",
      svc_spot_title: "Standar Pelaksanaan Teknis",
      svc_spot_desc:
        "Setiap proyek dilengkapi gambar kerja as-built drawing, pengujian kuat tekan beton berkala, serta inspeksi kelayakan mekanikal dan elektrikal sebelum serah terima pertama (PHO).",

      adv_kicker: "Keunggulan Bisnis",
      adv_title:
        "Alasan klien korporat dan pengembang mempercayakan proyeknya kepada kami.",
      adv_1_title: "Transparansi RAB & Jadwal Mingguan",
      adv_1_desc:
        "Rencana Anggaran Biaya disusun terperinci per item pekerjaan tanpa biaya tersembunyi, disertai laporan kurva-S dan foto progres lapangan setiap Jumat.",
      adv_2_title: "Pengawasan Mutu & K3 Tersertifikasi",
      adv_2_desc:
        "Petugas K3 Konstruksi bertugas penuh di lokasi proyek untuk memastikan nol kecelakaan kerja dan kepatuhan material terhadap spesifikasi SNI.",
      adv_3_title: "Tim Teknik Internal Multidisiplin",
      adv_3_desc:
        "Arsitek, insinyur struktur, estimator biaya, dan koordinator MEP bekerja dalam satu tim tetap sehingga komunikasi desain dan lapangan selaras.",
      adv_4_title: "Garansi Pemeliharaan 12 Bulan",
      adv_4_desc:
        "Masa retensi dan garansi pemeliharaan penuh selama 12 bulan pasca serah terima untuk menjamin performa struktur, atap, dan utilitas gedung.",

      testi_1_quote:
        "“Pembangunan gedung operasional kami seluas 4.200 m² di TB Simatupang selesai 6 hari lebih cepat dari jadwal kontrak dengan selisih anggaran di bawah 1,5%.”",
      testi_1_name: "Hendra Wijaya",
      testi_1_role: "Direktur Operasional, PT Mitra Sentra Logistik",
      testi_2_quote:
        "“Koordinasi tim engineering sangat rapi. Pekerjaan renovasi dan fit-out tiga lantai kantor kami berjalan paralel tanpa mengganggu operasional lantai lainnya.”",
      testi_2_name: "Ratri Kusumawardhani",
      testi_2_role: "Head of General Affairs, Bank Perkreditan Prima",

      gallery_kicker: "Galeri Proyek",
      gallery_title: "Dokumentasi pelaksanaan lapangan dan hasil konstruksi terkini.",
      gal_1_loc: "Jakarta Selatan",
      gal_1_title: "Supervisi Struktur Gedung Graha Cilandak",
      gal_2_loc: "BSD City, Tangerang",
      gal_2_title: "Pemasangan Fasad Kaca & Louver Menara Artha",
      gal_3_loc: "Cikarang, Bekasi",
      gal_3_title: "Pusat Distribusi & Gudang Kawasan Industri",

      alt_hero:
        "Gedung perkantoran komersial modern hasil konstruksi PT Nusa Graha Konstruksi di Jakarta saat senja",
      alt_about:
        "Tim insinyur sipil dan arsitek PT Nusa Graha Konstruksi berdiskusi meninjau cetak biru dan maket struktur bangunan",
      alt_service:
        "Interior atrium kantor modern dengan struktur baja ekspos, plafon kayu, dan pencahayaan alami",
      alt_gal_1:
        "Inspeksi struktur baja dan beton oleh manajer proyek PT Nusa Graha Konstruksi di lapangan",
      alt_gal_2:
        "Detail fasad gedung kantor berlapis kisi aluminium anodisasi dan kaca arsitektural",
      alt_gal_3:
        "Kompleks gudang logistik industri modern dengan dinding beton pracetak dan area bongkar muat",

      contact_kicker: "Hubungi Kami",
      contact_title:
        "Diskusikan kebutuhan proyek konstruksi atau jadwalkan survei lokasi.",
      contact_office_heading: "Kantor Pusat & Workshop Teknik",
      contact_addr_label: "Alamat Kantor",
      contact_addr_val:
        "Jl. TB Simatupang Kav. 38, Cilandak Barat, Jakarta Selatan 12430",
      contact_hours_label: "Jam Operasional",
      contact_hours_val:
        "Senin – Jumat, 08.30 – 17.30 WIB · Sabtu dengan perjanjian",
      contact_phone_label: "Telepon & WhatsApp",
      contact_email_label: "Email Korporat",
      contact_wa_btn: "Konsultasi via WhatsApp",
      social_heading: "Media Sosial Resmi:",

      map_title: "Peta Lokasi Kantor PT Nusa Graha Konstruksi Jakarta Selatan",
      map_caption: "Kawasan Bisnis TB Simatupang, Cilandak",
      map_open_link: "Buka di Google Maps",

      form_heading: "Kirim Ringkasan Kebutuhan Proyek",
      form_sub:
        "Tim estimator kami akan merespons dalam 1 hari kerja dengan jadwal diskusi teknis awal.",
      form_name_label: "Nama Lengkap / Perusahaan",
      form_name_ph: "Contoh: Budi Santoso — PT Sentra Mandiri",
      form_email_label: "Email Kerja",
      form_email_ph: "nama@perusahaan.co.id",
      form_phone_label: "Nomor WhatsApp / Telepon",
      form_phone_ph: "0812-xxxx-xxxx",
      form_service_label: "Kategori Layanan",
      form_opt_1: "Konstruksi Bangunan Komersial",
      form_opt_2: "Rancang Bangun (Design & Build)",
      form_opt_3: "Fasilitas Industri & Gudang Logistik",
      form_opt_4: "Renovasi & Fit-Out Kantor Korporat",
      form_msg_label: "Gambaran Singkat Proyek",
      form_msg_ph:
        "Tuliskan perkiraan luas bangunan, lokasi proyek, dan target waktu mulai.",
      form_submit: "Kirim Permintaan Konsultasi",
      form_err_required: "Mohon lengkapi nama, email kerja, nomor telepon, dan ringkasan proyek.",
      form_err_email: "Format alamat email belum valid. Mohon periksa kembali.",
      form_err_phone: "Nomor telepon minimal 8 digit angka.",
      form_success:
        "Terima kasih. Ringkasan kebutuhan proyek Anda telah kami catat untuk ditindaklanjuti dalam 1 hari kerja, atau lanjutkan langsung melalui WhatsApp.",

      footer_summary:
        "Perusahaan jasa konstruksi umum, rancang bangun, dan rekayasa sipil komersial yang mengutamakan mutu struktur, keselamatan kerja, serta ketepatan serah terima.",
      footer_copy: "© 2026 PT Nusa Graha Konstruksi. Seluruh hak cipta dilindungi.",
      footer_legal: "SBUJK BG002 · ISO 9001:2015 · ISO 45001:2018"
    },

    en: {
      page_title: "PT Nusa Graha Konstruksi — Commercial Construction & Civil Engineering",
      meta_desc:
        "PT Nusa Graha Konstruksi delivers commercial building construction, design-build engineering, and industrial facilities across Greater Jakarta under ISO 9001 standards.",
      skip_link: "Skip to main content",
      nav_aria: "Main Navigation",
      mobile_nav_aria: "Mobile Menu",
      footer_nav_aria: "Footer Navigation",
      lang_aria: "Language Switcher",
      menu_open_aria: "Open navigation menu",
      menu_close_aria: "Close navigation menu",
      metrics_aria: "Company Track Record",
      testi_aria: "Client Testimonials",

      nav_about: "About",
      nav_services: "Services",
      nav_advantages: "Advantages",
      nav_gallery: "Gallery",
      nav_contact: "Contact",
      header_cta: "Consult",

      hero_meta_1: "PT Nusa Graha Konstruksi",
      hero_meta_2: "South Jakarta",
      hero_meta_3: "ISO 9001 & 45001",
      hero_title: "Measurable commercial construction built on schedule and structural precision.",
      hero_desc:
        "We design, construct, and renovate corporate offices, logistics facilities, and commercial buildings across Greater Jakarta and West Java since 2012.",
      hero_cta_primary: "Schedule Consultation",
      hero_cta_wa: "WhatsApp Chat",
      wa_prefill:
        "Hello PT Nusa Graha Konstruksi, I would like to discuss an upcoming construction project.",

      metric_1_label: "Years of experience since 2012",
      metric_2_label: "Commercial & industrial builds completed",
      metric_3_label: "On-schedule contractual handovers",
      metric_unit_month: "Mos",
      metric_4_label: "Structural maintenance warranty",

      about_kicker: "About Us",
      about_title:
        "Civil engineering and architectural partner committed to transparent construction governance.",
      about_p1:
        "Founded in 2012 in South Jakarta, PT Nusa Graha Konstruksi manages corporate property development from technical planning and building permits (PBG) through turnkey structural and interior execution.",
      about_p2:
        "Every engagement is led directly by certified civil engineering specialists backed by documented weekly progress reporting for project owners.",
      fact_1_term: "Corporate Licensing",
      fact_1_val: "NIB, Medium-Grade SBUJK & GAPENSI Member",
      fact_2_term: "Quality & HSE",
      fact_2_val: "ISO 9001:2015 & Ministry of Manpower SMK3",
      fact_3_term: "Service Coverage",
      fact_3_val: "Greater Jakarta, Karawang, Cikarang & Bandung",

      services_kicker: "Core Services",
      services_title:
        "Integrated delivery scope from pre-design engineering to building handover.",
      svc_1_title: "01. Commercial Building Construction",
      svc_1_desc:
        "Construction of 3-to-12-story office buildings, retail spaces, medical clinics, and educational facilities with laboratory-verified concrete and structural steel quality control.",
      svc_2_title: "02. Integrated Design & Build",
      svc_2_desc:
        "A single unified contract covering architectural design, structural calculation, MEP systems, and physical construction to shorten coordination cycles and protect budget certainty.",
      svc_3_title: "03. Industrial & Logistics Facilities",
      svc_3_desc:
        "Wide-span warehouse construction, heavy-duty industrial concrete slabs, loading dock bays, and compliant industrial fire protection systems.",
      svc_4_title: "04. Corporate Office Fit-Out & Renovation",
      svc_4_desc:
        "Reconfiguration of executive workspaces, building lobbies, acoustic partitions, energy-efficient lighting, and electrical and HVAC upgrades within active buildings.",
      svc_spot_title: "Technical Execution Standards",
      svc_spot_desc:
        "Every completed project includes full as-built drawings, periodic concrete compressive strength testing, and mechanical-electrical commissioning prior to Provisional Handover (PHO).",

      adv_kicker: "Why Choose Us",
      adv_title:
        "Why corporate clients and property developers entrust their capital projects to our team.",
      adv_1_title: "Transparent BOQ & Weekly Milestones",
      adv_1_desc:
        "Itemized Bills of Quantities prepared without hidden allowances, paired with S-curve tracking and site photo documentation delivered every Friday.",
      adv_2_title: "Certified Quality & HSE Supervision",
      adv_2_desc:
        "Dedicated HSE officers remain on site full time to uphold zero-accident operations and full material compliance with SNI engineering standards.",
      adv_3_title: "In-House Multidisciplinary Engineering",
      adv_3_desc:
        "Architects, structural engineers, cost estimators, and MEP coordinators operate under one roof so design intent and site execution stay aligned.",
      adv_4_title: "12-Month Maintenance Warranty",
      adv_4_desc:
        "A full 12-month retention and maintenance warranty following handover protects structural integrity, waterproofing, and core building utilities.",

      testi_1_quote:
        "“Construction of our 4,200 sqm operational building on TB Simatupang finished 6 days ahead of contract schedule with a budget variance under 1.5%.”",
      testi_1_name: "Hendra Wijaya",
      testi_1_role: "Operations Director, PT Mitra Sentra Logistik",
      testi_2_quote:
        "“Engineering coordination was exceptionally disciplined. The three-floor renovation and fit-out proceeded in parallel without disrupting active floors.”",
      testi_2_name: "Ratri Kusumawardhani",
      testi_2_role: "Head of General Affairs, Bank Perkreditan Prima",

      gallery_kicker: "Project Gallery",
      gallery_title: "Field execution documentation and recently delivered structures.",
      gal_1_loc: "South Jakarta",
      gal_1_title: "Graha Cilandak Structural Supervision",
      gal_2_loc: "BSD City, Tangerang",
      gal_2_title: "Menara Artha Glass Facade & Louvers",
      gal_3_loc: "Cikarang, Bekasi",
      gal_3_title: "Industrial Estate Distribution Warehouse",

      alt_hero:
        "Modern commercial office building constructed by PT Nusa Graha Konstruksi in Jakarta at golden hour",
      alt_about:
        "Civil engineers and architects at PT Nusa Graha Konstruksi reviewing architectural blueprints and structural scale model",
      alt_service:
        "Completed modern corporate atrium featuring exposed steel beams, timber ceiling slats, and natural daylight",
      alt_gal_1:
        "Project managers inspecting structural steel and concrete framework on a PT Nusa Graha Konstruksi site",
      alt_gal_2:
        "Contemporary corporate facade featuring anodized aluminum louvers and architectural glass cladding",
      alt_gal_3:
        "Modern industrial logistics warehouse complex with precast concrete panels and loading bays",

      contact_kicker: "Contact Us",
      contact_title:
        "Discuss your construction requirements or schedule a technical site survey.",
      contact_office_heading: "Head Office & Engineering Workshop",
      contact_addr_label: "Office Address",
      contact_addr_val:
        "Jl. TB Simatupang Kav. 38, West Cilandak, South Jakarta 12430",
      contact_hours_label: "Business Hours",
      contact_hours_val:
        "Monday – Friday, 08:30 – 17:30 WIB · Saturday by appointment",
      contact_phone_label: "Phone & WhatsApp",
      contact_email_label: "Corporate Email",
      contact_wa_btn: "Consult via WhatsApp",
      social_heading: "Official Channels:",

      map_title: "Office Location Map of PT Nusa Graha Konstruksi South Jakarta",
      map_caption: "TB Simatupang Business Corridor, Cilandak",
      map_open_link: "Open in Google Maps",

      form_heading: "Send a Project Brief",
      form_sub:
        "Our estimating team responds within 1 business day with proposed technical discussion slots.",
      form_name_label: "Full Name / Company",
      form_name_ph: "Example: Budi Santoso — PT Sentra Mandiri",
      form_email_label: "Work Email",
      form_email_ph: "name@company.co.id",
      form_phone_label: "WhatsApp / Phone Number",
      form_phone_ph: "+62 812-xxxx-xxxx",
      form_service_label: "Service Category",
      form_opt_1: "Commercial Building Construction",
      form_opt_2: "Integrated Design & Build",
      form_opt_3: "Industrial & Logistics Facilities",
      form_opt_4: "Corporate Office Fit-Out & Renovation",
      form_msg_label: "Project Overview",
      form_msg_ph:
        "Share approximate building area, project location, and target start timeline.",
      form_submit: "Submit Consultation Request",
      form_err_required:
        "Please fill in your name, work email, phone number, and brief project overview.",
      form_err_email: "Please enter a valid email address.",
      form_err_phone: "Please enter a valid phone number (at least 8 digits).",
      form_success:
        "Thank you. Your project brief has been recorded for follow-up within 1 business day, or you may message us directly on WhatsApp.",

      footer_summary:
        "General contractor, design-build, and commercial civil engineering firm committed to structural quality, workplace safety, and punctual project handover.",
      footer_copy: "© 2026 PT Nusa Graha Konstruksi. All rights reserved.",
      footer_legal: "SBUJK BG002 · ISO 9001:2015 · ISO 45001:2018"
    }
  };

  var WA_PHONE = "628118842790";
  var STORAGE_KEY = "ngk_lang";
  var currentLang = "id";

  function getStoredLanguage() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") {
        return saved;
      }
    } catch (e) {
      // Ignore storage access restriction
    }
    return "id";
  }

  function storeLanguage(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Ignore storage access restriction
    }
  }

  function applyTranslations(lang, animate) {
    var dict = TRANSLATIONS[lang] || TRANSLATIONS.id;
    currentLang = lang;

    var updateDOM = function () {
      document.documentElement.setAttribute("lang", lang);
      document.title = dict.page_title;

      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", dict.meta_desc);
      }

      var ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) {
        ogTitle.setAttribute("content", dict.page_title);
      }

      var ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) {
        ogDesc.setAttribute("content", dict.meta_desc);
      }

      var ogLocale = document.querySelector('meta[property="og:locale"]');
      if (ogLocale) {
        ogLocale.setAttribute("content", lang === "en" ? "en_US" : "id_ID");
      }

      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var key = el.getAttribute("data-i18n");
        if (dict[key] !== undefined) {
          el.textContent = dict[key];
        }
      });

      document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
        var key = el.getAttribute("data-i18n-placeholder");
        if (dict[key] !== undefined) {
          el.setAttribute("placeholder", dict[key]);
        }
      });

      document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
        var key = el.getAttribute("data-i18n-alt");
        if (dict[key] !== undefined) {
          el.setAttribute("alt", dict[key]);
        }
      });

      document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
        var key = el.getAttribute("data-i18n-aria");
        if (dict[key] !== undefined) {
          el.setAttribute("aria-label", dict[key]);
        }
      });

      document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
        var key = el.getAttribute("data-i18n-title");
        if (dict[key] !== undefined) {
          el.setAttribute("title", dict[key]);
        }
      });

      var encodedWa = encodeURIComponent(dict.wa_prefill);
      var waUrl = "https://wa.me/" + WA_PHONE + "?text=" + encodedWa;
      document.querySelectorAll(".wa-dynamic-link").forEach(function (link) {
        link.setAttribute("href", waUrl);
      });

      document.querySelectorAll(".lang-btn").forEach(function (btn) {
        var isSelected = btn.getAttribute("data-lang") === lang;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
      });

      var menuBtn = document.getElementById("mobile-menu-toggle");
      if (menuBtn) {
        var isExpanded = menuBtn.getAttribute("aria-expanded") === "true";
        menuBtn.setAttribute(
          "aria-label",
          isExpanded ? dict.menu_close_aria : dict.menu_open_aria
        );
      }
    };

    var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (animate && !prefersReduced) {
      document.body.classList.add("is-translating");
      window.setTimeout(function () {
        updateDOM();
        document.body.classList.remove("is-translating");
      }, 130);
    } else {
      updateDOM();
    }
  }

  function initLanguageSwitcher() {
    var initial = getStoredLanguage();
    applyTranslations(initial, false);

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetLang = btn.getAttribute("data-lang");
        if (targetLang && targetLang !== currentLang) {
          storeLanguage(targetLang);
          applyTranslations(targetLang, true);
        }
      });
    });
  }

  function initMobileMenu() {
    var toggle = document.getElementById("mobile-menu-toggle");
    var drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function setDrawerState(open) {
      var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.id;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? dict.menu_close_aria : dict.menu_open_aria);
      if (open) {
        drawer.removeAttribute("hidden");
      } else {
        drawer.setAttribute("hidden", "");
      }
    }

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      setDrawerState(!isOpen);
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setDrawerState(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setDrawerState(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && toggle.getAttribute("aria-expanded") === "true") {
        setDrawerState(false);
      }
    });
  }

  function initSmoothNavigation() {
    var header = document.getElementById("site-header");
    var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function onScrollHeader() {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }
    window.addEventListener("scroll", onScrollHeader, { passive: true });
    onScrollHeader();

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener("click", function (event) {
        var targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;
        var targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        event.preventDefault();
        var headerOffset = header ? header.offsetHeight + 12 : 82;
        var targetTop =
          targetEl.getBoundingClientRect().top + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: prefersReduced ? "auto" : "smooth"
        });
      });
    });

    var navLinks = Array.prototype.slice.call(document.querySelectorAll(".primary-nav .nav-link"));
    var sectionIds = navLinks
      .map(function (link) {
        return link.getAttribute("href");
      })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sectionIds.length > 0) {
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
        {
          rootMargin: "-30% 0px -55% 0px",
          threshold: 0.01
        }
      );

      sectionIds.forEach(function (selector) {
        var section = document.querySelector(selector);
        if (section) observer.observe(section);
      });
    }
  }

  function initScrollReveals() {
    var items = Array.prototype.slice.call(document.querySelectorAll(".reveal-item"));
    var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -40px 0px",
        threshold: 0.08
      }
    );

    items.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("is-visible");
      } else {
        revealObserver.observe(el);
      }
    });
  }

  function initInquiryForm() {
    var form = document.getElementById("inquiry-form");
    var feedback = document.getElementById("form-feedback");
    if (!form || !feedback) return;

    function showFeedback(message, type) {
      feedback.textContent = message;
      feedback.className = "form-feedback " + (type === "success" ? "is-success" : "is-error");
      feedback.removeAttribute("hidden");
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.id;

      var nameVal = (document.getElementById("input-name").value || "").trim();
      var emailVal = (document.getElementById("input-email").value || "").trim();
      var phoneVal = (document.getElementById("input-phone").value || "").trim();
      var messageVal = (document.getElementById("input-message").value || "").trim();

      if (!nameVal || !emailVal || !phoneVal || !messageVal) {
        showFeedback(dict.form_err_required, "error");
        return;
      }

      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        showFeedback(dict.form_err_email, "error");
        return;
      }

      var digitsOnly = phoneVal.replace(/\D/g, "");
      if (digitsOnly.length < 8) {
        showFeedback(dict.form_err_phone, "error");
        return;
      }

      showFeedback(dict.form_success, "success");
      form.reset();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLanguageSwitcher();
    initMobileMenu();
    initSmoothNavigation();
    initScrollReveals();
    initInquiryForm();
  });
})();
