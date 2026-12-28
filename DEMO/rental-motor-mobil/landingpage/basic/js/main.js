(function () {
  "use strict";

  var WHATSAPP_NUMBER = "6281288004590";

  var TRANSLATIONS = {
    id: {
      metaTitle: "SentosaRent — Rental Mobil Terpercaya di Jakarta & Jabodetabek",
      metaDesc:
        "Layanan rental mobil harian, mingguan, dan korporat di Jakarta Selatan dan Jabodetabek. Pilihan armada MPV, SUV, dan Sedan lepas kunci atau dengan pengemudi berpengalaman.",
      skipToContent: "Lewati ke konten utama",
      menuToggleAria: "Buka menu navigasi",
      langSwitchAria: "Pilihan Bahasa",
      filterAria: "Filter layanan sewa",
      navAbout: "Tentang",
      navFleet: "Armada",
      navAdvantages: "Keunggulan",
      navGallery: "Galeri",
      navContact: "Kontak",
      navBook: "Sewa Mobil",

      heroRegion: "Jakarta Selatan",
      heroServiceType: "Harian, Mingguan & Korporat",
      heroTitle: "Armada Terawat untuk Perjalanan Tanpa Hambatan.",
      heroDesc:
        "Layanan rental mobil tepercaya di Jakarta dan Jabodetabek. Tersedia pilihan lepas kunci maupun dengan pengemudi berpengalaman, lengkap dengan inspeksi kendaraan sebelum serah terima.",
      heroPrimaryCta: "Pesan via WhatsApp",
      heroSecondaryCta: "Lihat Pilihan Armada",
      heroImgAlt:
        "Mobil SUV putih modern SentosaRent terparkir di depan terminal kaca kontemporer saat sore hari",
      heroFallback: "Armada Utama SentosaRent",

      aboutKicker: "01 · Tentang Bisnis",
      aboutTitle: "Mobilitas Andal dengan Standar Perawatan Resmi Sejak 2018.",
      aboutLead:
        "SentosaRent didirikan di Jakarta Selatan untuk menjawab kebutuhan transportasi pribadi dan bisnis yang bersih, tepat waktu, serta transparan dalam biaya.",
      aboutBody:
        "Setiap kendaraan menjalani perawatan berkala di bengkel resmi, sanitasi kabin menyeluruh, dan verifikasi dokumen lengkap sebelum diantarkan ke rumah, kantor, atau terminal kedatangan bandara Anda.",
      statFleet: "Unit Armada Aktif",
      statChecks: "Titik Inspeksi Pra-Sewa",
      statSupport: "Bantuan Darurat Jalan",
      statPunctual: "Ketepatan Waktu Antar",

      fleetKicker: "02 · Layanan & Armada",
      fleetTitle: "Pilihan Armada untuk Setiap Kebutuhan Perjalanan",
      filterAll: "Semua",
      filterSelf: "Lepas Kunci",
      filterDriver: "Dengan Sopir",
      perDay: "/ hari",
      selectUnitBtn: "Pilih Unit Ini",

      fleetMpvAlt:
        "Mobil MPV keluarga warna perak metalik terparkir rapi di halaman rumah modern",
      mpvSeats: "7 Kursi",
      mpvTrans: "Otomatis",
      mpvMode: "Lepas Kunci / Sopir",
      mpvTitle: "City & Family MPV",
      mpvDesc:
        "Kabin lega dan hemat bahan bakar, ideal untuk mobilitas keluarga, kunjungan kerja harian, dan antar-jemput bandara.",
      mpvPrice: "Rp 450.000",

      fleetSuvAlt:
        "Mobil SUV touring abu-abu gelap di jalan perbukitan beraspal dengan pemandangan pegunungan",
      suvSeats: "7 Kursi",
      suvTrans: "Turbo Diesel / AT",
      suvMode: "Lepas Kunci / Sopir",
      suvTitle: "Touring & Executive SUV",
      suvDesc:
        "Performa tangguh dan suspensi stabil untuk perjalanan luar kota, jalur tol jarak jauh, serta kunjungan proyek lapangan.",
      suvPrice: "Rp 850.000",

      fleetSedanAlt:
        "Sedan eksekutif hitam mengilap terparkir di lobi gedung perkantoran modern saat senja",
      sedanSeats: "4 Kursi",
      sedanTrans: "Kabin Kedap",
      sedanMode: "Termasuk Sopir",
      sedanTitle: "Executive Sedan",
      sedanDesc:
        "Kenyamanan kelas eksekutif lengkap dengan pengemudi berseragam rapi untuk tamu VIP, rapat direksi, dan acara pernikahan.",
      sedanPrice: "Rp 1.400.000",

      scope1Title: "01. Sewa Harian & Mingguan",
      scope1Desc:
        "Durasi sewa fleksibel mulai dari 12 jam, 24 jam, hingga paket mingguan dengan prosedur verifikasi cepat.",
      scope2Title: "02. Antar-Jemput Bandara",
      scope2Desc:
        "Layanan penjemputan terjadwal di Bandara Soekarno-Hatta dan Halim Perdanakusuma dengan pemantauan jadwal terbang.",
      scope3Title: "03. Kontrak Korporat Bulanan",
      scope3Desc:
        "Solusi armada operasional perusahaan lengkap dengan faktur resmi, servis rutin, dan unit pengganti prioritas.",

      advKicker: "03 · Keunggulan Bisnis",
      advTitle: "Standar Operasional yang Menjaga Kenyamanan Anda",
      adv1Title: "Inspeksi 28 Titik Sebelum Serah Terima",
      adv1Desc:
        "Teknisi kami memeriksa kondisi rem, tekanan ban, AC, cairan mesin, kelistrikan, serta kebersihan kabin sebelum kunci diserahkan kepada Anda.",
      adv2Title: "Tarif Transparan Tanpa Biaya Tersembunyi",
      adv2Desc:
        "Seluruh rincian harga sewa, ketentuan jam lembur, wilayah pemakaian, dan opsi BBM disampaikan tertulis di awal sebelum konfirmasi jadwal.",
      adv3Title: "Perlindungan Asuransi All-Risk Aktif",
      adv3Desc:
        "Seluruh armada terdaftar dalam polis asuransi komprehensif dan dilengkapi STNK aktif agar setiap perjalanan berlangsung dengan tenang.",
      adv4Title: "Unit Pengganti Cepat 24 Jam",
      adv4Desc:
        "Apabila terjadi kendala teknis di tengah perjalanan area Jabodetabek, tim siaga kami segera mengirimkan unit pengganti setara.",

      galleryKicker: "04 · Galeri Armada",
      galleryTitle: "Dokumentasi Kabin & Serah Terima Unit",
      gallerySubtitle:
        "Gambaran nyata standar kebersihan interior dan kesiapan fasilitas sebelum armada diberangkatkan ke lokasi pelanggan.",
      galleryCabinAlt:
        "Interior kabin mobil rental dengan setir kulit hitam dan jok kulit krem yang bersih terawat",
      gallery1Title: "Kebersihan & Detailing Kabin",
      gallery1Desc:
        "Setiap interior disanitasi, divakum, dan diberi pewangi netral sebelum serah terima.",
      galleryHandoverAlt:
        "Petugas armada profesional memegang kunci mobil di garasi perawatan yang bersih untuk serah terima pelanggan",
      gallery2Title: "Serah Terima & Pengecekan Lapangan",
      gallery2Desc:
        "Tim operasional menyerahkan kendaraan lengkap dengan dokumentasi kondisi fisik yang jelas.",

      contactKicker: "05 · Kontak & Reservasi",
      contactTitle: "Cek Ketersediaan Armada Sekarang",
      contactSubtitle:
        "Kirim rincian kebutuhan sewa Anda melalui formulir di bawah atau hubungi tim reservasi kami langsung lewat WhatsApp.",
      labelAddress: "Alamat Pool & Kantor",
      labelHours: "Jam Operasional",
      valueHours: "Setiap Hari, 06:00 – 22:00 WIB (Darurat 24 Jam)",
      directWaCta: "Chat WhatsApp Langsung",

      formTitle: "Formulir Pengajuan Sewa Cepat",
      fieldNameLabel: "Nama Lengkap",
      fieldNamePlaceholder: "Contoh: Budi Santoso",
      fieldPhoneLabel: "Nomor WhatsApp",
      fieldPhonePlaceholder: "0812xxxxxxxx",
      fieldUnitLabel: "Pilihan Armada",
      fieldServiceLabel: "Paket Layanan",
      optSelfDrive: "Lepas Kunci",
      optChauffeur: "Dengan Sopir",
      fieldDateLabel: "Tanggal Mulai Sewa",
      formSubmit: "Kirim Permintaan via WhatsApp",
      errName: "Mohon masukkan nama lengkap Anda.",
      errPhone: "Mohon masukkan nomor WhatsApp yang valid (minimal 9 digit angka).",
      errDate: "Mohon pilih tanggal mulai sewa.",
      successMsg: "Pesan WhatsApp Anda siap dikirim.",
      openWaFallback: "Lanjutkan ke WhatsApp Sekarang →",
      mapTitle: "Lokasi SentosaRent Rental Mobil di Jl. Kemang Raya Jakarta Selatan",
      openMaps: "Buka Google Maps",

      footerDesc:
        "Rental mobil harian, mingguan, dan korporat dengan standar armada terawat di Jakarta & Jabodetabek.",
      footerCopy: "© 2026 SentosaRent Rental Mobil. Seluruh hak cipta dilindungi."
    },

    en: {
      metaTitle: "SentosaRent — Trusted Car Rental in Jakarta & Greater Area",
      metaDesc:
        "Daily, weekly, and corporate car rental services in South Jakarta and Jabodetabek. Clean MPV, SUV, and Sedan vehicles available for self-drive or chauffeur service.",
      skipToContent: "Skip to main content",
      menuToggleAria: "Toggle navigation menu",
      langSwitchAria: "Language Switcher",
      filterAria: "Filter rental services",
      navAbout: "About",
      navFleet: "Fleet",
      navAdvantages: "Why Us",
      navGallery: "Gallery",
      navContact: "Contact",
      navBook: "Rent a Car",

      heroRegion: "South Jakarta",
      heroServiceType: "Daily, Weekly & Corporate",
      heroTitle: "Well-Maintained Fleet for Seamless Journeys.",
      heroDesc:
        "Reliable car rental across Jakarta and Jabodetabek. Choose flexible self-drive or experienced chauffeur service, backed by full pre-handover vehicle inspection.",
      heroPrimaryCta: "Book via WhatsApp",
      heroSecondaryCta: "Explore Fleet",
      heroImgAlt:
        "Modern pearl-white SentosaRent SUV parked outside a contemporary glass terminal at golden hour",
      heroFallback: "SentosaRent Flagship Fleet",

      aboutKicker: "01 · About Us",
      aboutTitle: "Dependable Mobility with Dealer-Grade Care Since 2018.",
      aboutLead:
        "SentosaRent was established in South Jakarta to deliver clean, punctual, and transparently priced transportation for personal and business travel.",
      aboutBody:
        "Every vehicle undergoes scheduled authorized workshop maintenance, thorough cabin sanitization, and complete document verification before delivery to your home, office, or airport arrival gate.",
      statFleet: "Active Fleet Units",
      statChecks: "Pre-Rental Checkpoints",
      statSupport: "Roadside Assistance",
      statPunctual: "On-Time Delivery Rate",

      fleetKicker: "02 · Services & Fleet",
      fleetTitle: "Vehicles Tailored to Every Journey",
      filterAll: "All",
      filterSelf: "Self-Drive",
      filterDriver: "With Driver",
      perDay: "/ day",
      selectUnitBtn: "Select This Unit",

      fleetMpvAlt:
        "Metallic silver 7-seater family MPV parked cleanly in a modern residential courtyard",
      mpvSeats: "7 Seats",
      mpvTrans: "Automatic",
      mpvMode: "Self-Drive / Driver",
      mpvTitle: "City & Family MPV",
      mpvDesc:
        "Spacious cabin and fuel-efficient performance, ideal for family travel, daily city errands, and airport transfers.",
      mpvPrice: "IDR 450,000",

      fleetSuvAlt:
        "Dark graphite touring SUV on a scenic paved hillside road with mountain ridge backdrop",
      suvSeats: "7 Seats",
      suvTrans: "Turbo Diesel / AT",
      suvMode: "Self-Drive / Driver",
      suvTitle: "Touring & Executive SUV",
      suvDesc:
        "Confident power and composed suspension for intercity travel, toll highways, and regional project site visits.",
      suvPrice: "IDR 850,000",

      fleetSedanAlt:
        "Obsidian black executive sedan parked outside a modern corporate glass lobby at twilight",
      sedanSeats: "4 Seats",
      sedanTrans: "Quiet Cabin",
      sedanMode: "Chauffeur Included",
      sedanTitle: "Executive Sedan",
      sedanDesc:
        "Executive-class comfort paired with a uniformed professional chauffeur for VIP guests, board meetings, and weddings.",
      sedanPrice: "IDR 1,400,000",

      scope1Title: "01. Daily & Weekly Rental",
      scope1Desc:
        "Flexible 12-hour, 24-hour, and weekly rental periods with fast verification and straightforward handover.",
      scope2Title: "02. Airport Pickup & Drop-Off",
      scope2Desc:
        "Scheduled arrivals and departures at Soekarno-Hatta and Halim Perdanakusuma Airports with flight tracking.",
      scope3Title: "03. Monthly Corporate Contracts",
      scope3Desc:
        "Operational company fleet plans complete with official invoicing, routine maintenance, and priority replacement units.",

      advKicker: "03 · Why Choose Us",
      advTitle: "Operational Standards Built Around Your Peace of Mind",
      adv1Title: "28-Point Pre-Handover Inspection",
      adv1Desc:
        "Our technicians verify brakes, tire pressure, air conditioning, engine fluids, electronics, and cabin cleanliness before handing over the keys.",
      adv2Title: "Transparent Pricing with No Hidden Fees",
      adv2Desc:
        "Rental rates, overtime terms, coverage areas, and fuel policies are confirmed clearly in writing before your trip begins.",
      adv3Title: "Active All-Risk Insurance Coverage",
      adv3Desc:
        "Every unit carries comprehensive insurance protection and valid vehicle registration so you can drive with confidence.",
      adv4Title: "24-Hour Rapid Replacement Guarantee",
      adv4Desc:
        "Should any technical issue occur within Jabodetabek, our standby operations team dispatches an equivalent replacement vehicle promptly.",

      galleryKicker: "04 · Fleet Gallery",
      galleryTitle: "Real Cabin Condition & Handover Documentation",
      gallerySubtitle:
        "A straightforward look at our interior detailing standards and pre-departure preparation before every client handover.",
      galleryCabinAlt:
        "Clean rental car cabin interior featuring a black leather steering wheel and cream leather seats",
      gallery1Title: "Cabin Hygiene & Detailing",
      gallery1Desc:
        "Every interior is sanitized, vacuumed, and neutralized for freshness prior to delivery.",
      galleryHandoverAlt:
        "Fleet specialist holding a vehicle key inside a clean modern handover bay with serviced cars",
      gallery2Title: "Scheduled Handover & Field Check",
      gallery2Desc:
        "Our operations staff delivers each vehicle with clear, transparent condition documentation.",

      contactKicker: "05 · Contact & Booking",
      contactTitle: "Check Fleet Availability Today",
      contactSubtitle:
        "Send your rental details using the quick form below or message our reservation desk directly via WhatsApp.",
      labelAddress: "Pool & Office Address",
      labelHours: "Operating Hours",
      valueHours: "Daily, 06:00 – 22:00 WIB (24/7 Emergency)",
      directWaCta: "Chat on WhatsApp",

      formTitle: "Quick Rental Inquiry Form",
      fieldNameLabel: "Full Name",
      fieldNamePlaceholder: "Example: Budi Santoso",
      fieldPhoneLabel: "WhatsApp Number",
      fieldPhonePlaceholder: "+62812xxxxxxxx",
      fieldUnitLabel: "Selected Vehicle",
      fieldServiceLabel: "Service Package",
      optSelfDrive: "Self-Drive",
      optChauffeur: "With Driver",
      fieldDateLabel: "Start Date",
      formSubmit: "Send Request via WhatsApp",
      errName: "Please enter your full name.",
      errPhone: "Please enter a valid WhatsApp number (at least 9 digits).",
      errDate: "Please select your rental start date.",
      successMsg: "Your WhatsApp message is ready.",
      openWaFallback: "Continue to WhatsApp Now →",
      mapTitle: "SentosaRent Car Rental Location at Jl. Kemang Raya South Jakarta",
      openMaps: "Open Google Maps",

      footerDesc:
        "Daily, weekly, and corporate car rental with well-maintained vehicles across Jakarta & Greater Area.",
      footerCopy: "© 2026 SentosaRent Car Rental. All rights reserved."
    }
  };

  var currentLang = "id";

  function applyTranslations(lang, animate) {
    var dict = TRANSLATIONS[lang] || TRANSLATIONS.id;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = dict.metaTitle;

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", dict.metaTitle);

    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", dict.metaDesc);

    var updateDom = function () {
      var textNodes = document.querySelectorAll("[data-i18n]");
      for (var i = 0; i < textNodes.length; i++) {
        var key = textNodes[i].getAttribute("data-i18n");
        if (dict[key] !== undefined) {
          textNodes[i].textContent = dict[key];
        }
      }

      var altNodes = document.querySelectorAll("[data-i18n-alt]");
      for (var j = 0; j < altNodes.length; j++) {
        var altKey = altNodes[j].getAttribute("data-i18n-alt");
        if (dict[altKey] !== undefined) {
          altNodes[j].setAttribute("alt", dict[altKey]);
        }
      }

      var placeholderNodes = document.querySelectorAll("[data-i18n-placeholder]");
      for (var k = 0; k < placeholderNodes.length; k++) {
        var phKey = placeholderNodes[k].getAttribute("data-i18n-placeholder");
        if (dict[phKey] !== undefined) {
          placeholderNodes[k].setAttribute("placeholder", dict[phKey]);
        }
      }

      var ariaNodes = document.querySelectorAll("[data-i18n-aria]");
      for (var m = 0; m < ariaNodes.length; m++) {
        var ariaKey = ariaNodes[m].getAttribute("data-i18n-aria");
        if (dict[ariaKey] !== undefined) {
          ariaNodes[m].setAttribute("aria-label", dict[ariaKey]);
        }
      }

      var titleNodes = document.querySelectorAll("[data-i18n-title]");
      for (var n = 0; n < titleNodes.length; n++) {
        var titleKey = titleNodes[n].getAttribute("data-i18n-title");
        if (dict[titleKey] !== undefined) {
          titleNodes[n].setAttribute("title", dict[titleKey]);
        }
      }

      // Sync direct WhatsApp URL message with active language
      var directWaBtn = document.getElementById("direct-wa-btn");
      if (directWaBtn) {
        var msg =
          lang === "en"
            ? "Hello SentosaRent, I would like to inquire about car rental availability."
            : "Halo SentosaRent, saya ingin menanyakan ketersediaan rental mobil.";
        directWaBtn.setAttribute(
          "href",
          "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg)
        );
      }

      var langBtns = document.querySelectorAll(".lang-btn");
      for (var b = 0; b < langBtns.length; b++) {
        var btnLang = langBtns[b].getAttribute("data-lang");
        langBtns[b].classList.toggle("is-active", btnLang === lang);
        langBtns[b].setAttribute("aria-pressed", btnLang === lang ? "true" : "false");
      }
    };

    if (animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.body.classList.add("is-switching-lang");
      window.setTimeout(function () {
        updateDom();
        document.body.classList.remove("is-switching-lang");
      }, 110);
    } else {
      updateDom();
    }
  }

  function initLanguageSwitcher() {
    var buttons = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var nextLang = this.getAttribute("data-lang");
        if (nextLang && nextLang !== currentLang) {
          applyTranslations(nextLang, true);
        }
      });
    }
    // Always initialize with Indonesian as the default language
    applyTranslations("id", false);
  }

  function initSmoothScroll() {
    var anchors = document.querySelectorAll('a[href^="#"]');
    var header = document.getElementById("site-header");

    for (var i = 0; i < anchors.length; i++) {
      anchors[i].addEventListener("click", function (e) {
        var targetId = this.getAttribute("href");
        if (!targetId || targetId === "#") return;
        var targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        e.preventDefault();
        closeMobileDrawer();

        var headerHeight = header ? header.offsetHeight : 68;
        var targetTop =
          targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight - 8;

        var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: reduceMotion ? "auto" : "smooth"
        });
      });
    }
  }

  function closeMobileDrawer() {
    var btn = document.getElementById("mobile-menu-btn");
    var drawer = document.getElementById("mobile-drawer");
    if (!btn || !drawer) return;
    btn.setAttribute("aria-expanded", "false");
    drawer.hidden = true;
  }

  function initMobileDrawer() {
    var btn = document.getElementById("mobile-menu-btn");
    var drawer = document.getElementById("mobile-drawer");
    if (!btn || !drawer) return;

    btn.addEventListener("click", function () {
      var isOpen = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
      drawer.hidden = isOpen;
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeMobileDrawer();
      }
    });
  }

  function initActiveNavObserver() {
    var sections = document.querySelectorAll("main section[id]");
    var navLinks = document.querySelectorAll(".main-nav .nav-link");
    if (!("IntersectionObserver" in window) || !sections.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            var id = entries[i].target.getAttribute("id");
            for (var j = 0; j < navLinks.length; j++) {
              var target = navLinks[j].getAttribute("data-nav-target");
              navLinks[j].classList.toggle("is-active", target === id);
            }
          }
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    for (var i = 0; i < sections.length; i++) {
      observer.observe(sections[i]);
    }
  }

  function initScrollReveal() {
    var revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < revealEls.length; i++) {
        revealEls[i].classList.add("is-visible");
      }
      return;
    }

    document.documentElement.classList.add("js-enabled");

    var observer = new IntersectionObserver(
      function (entries, obs) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            entries[i].target.classList.add("is-visible");
            obs.unobserve(entries[i].target);
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -24px 0px"
      }
    );

    for (var j = 0; j < revealEls.length; j++) {
      observer.observe(revealEls[j]);
    }
  }

  function initFleetFilter() {
    var filterBtns = document.querySelectorAll(".filter-btn");
    var cards = document.querySelectorAll(".fleet-card");

    for (var i = 0; i < filterBtns.length; i++) {
      filterBtns[i].addEventListener("click", function () {
        var filter = this.getAttribute("data-filter") || "all";

        for (var b = 0; b < filterBtns.length; b++) {
          filterBtns[b].classList.toggle("is-active", filterBtns[b] === this);
        }

        for (var c = 0; c < cards.length; c++) {
          var cats = (cards[c].getAttribute("data-categories") || "").split(" ");
          var match = filter === "all" || cats.indexOf(filter) !== -1;
          cards[c].classList.toggle("is-filtered-out", !match);
          if (match) {
            cards[c].classList.add("is-visible");
          }
        }
      });
    }
  }

  function initUnitSelection() {
    var selectBtns = document.querySelectorAll(".select-unit-btn");
    var unitSelect = document.getElementById("input-unit");
    var serviceSelect = document.getElementById("input-service");
    var bookingForm = document.getElementById("booking-form");
    var contactSection = document.getElementById("kontak");
    var header = document.getElementById("site-header");

    for (var i = 0; i < selectBtns.length; i++) {
      selectBtns[i].addEventListener("click", function () {
        var unit = this.getAttribute("data-unit");
        if (unit && unitSelect) {
          unitSelect.value = unit;
        }
        if (unit === "Executive Sedan" && serviceSelect) {
          serviceSelect.value = "Dengan Sopir";
        }
        if (contactSection) {
          var headerHeight = header ? header.offsetHeight : 68;
          var targetTop =
            contactSection.getBoundingClientRect().top + window.pageYOffset - headerHeight - 8;
          var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          window.scrollTo({
            top: Math.max(0, targetTop),
            behavior: reduceMotion ? "auto" : "smooth"
          });
        }
        if (bookingForm) {
          bookingForm.classList.add("is-highlighted");
          window.setTimeout(function () {
            bookingForm.classList.remove("is-highlighted");
          }, 1400);
        }
      });
    }
  }

  function initBookingForm() {
    var form = document.getElementById("booking-form");
    var feedback = document.getElementById("form-feedback");
    var dateInput = document.getElementById("input-date");

    if (dateInput) {
      var today = new Date().toISOString().split("T")[0];
      dateInput.setAttribute("min", today);
      dateInput.value = today;
    }

    if (!form || !feedback) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.id;

      var nameVal = (document.getElementById("input-name").value || "").trim();
      var phoneVal = (document.getElementById("input-phone").value || "").trim();
      var unitVal = document.getElementById("input-unit").value;
      var serviceVal = document.getElementById("input-service").value;
      var dateVal = document.getElementById("input-date").value;

      var digitsOnly = phoneVal.replace(/\D/g, "");

      if (nameVal.length < 2) {
        showFeedback("error", dict.errName);
        return;
      }
      if (digitsOnly.length < 9) {
        showFeedback("error", dict.errPhone);
        return;
      }
      if (!dateVal) {
        showFeedback("error", dict.errDate);
        return;
      }

      var serviceDisplay = serviceVal;
      if (currentLang === "en") {
        serviceDisplay = serviceVal === "Dengan Sopir" ? "With Driver" : "Self-Drive";
      }

      var waText =
        currentLang === "en"
          ? "Hello SentosaRent, I would like to book a vehicle:\n" +
            "- Name: " + nameVal + "\n" +
            "- WhatsApp: " + phoneVal + "\n" +
            "- Vehicle: " + unitVal + "\n" +
            "- Package: " + serviceDisplay + "\n" +
            "- Start Date: " + dateVal
          : "Halo SentosaRent, saya ingin mengajukan sewa mobil:\n" +
            "- Nama: " + nameVal + "\n" +
            "- No. WhatsApp: " + phoneVal + "\n" +
            "- Armada: " + unitVal + "\n" +
            "- Paket: " + serviceDisplay + "\n" +
            "- Tanggal Mulai: " + dateVal;

      var waUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(waText);

      feedback.className = "form-feedback is-success";
      feedback.hidden = false;
      feedback.textContent = dict.successMsg + " ";

      var link = document.createElement("a");
      link.href = waUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "inline-link";
      link.textContent = dict.openWaFallback;
      feedback.appendChild(link);
    });

    function showFeedback(type, message) {
      feedback.className = "form-feedback " + (type === "error" ? "is-error" : "is-success");
      feedback.textContent = message;
      feedback.hidden = false;
    }
  }

  function initImageFallbacks() {
    var images = document.querySelectorAll(".media-frame img");
    for (var i = 0; i < images.length; i++) {
      images[i].addEventListener("error", function () {
        if (this.parentElement) {
          this.parentElement.classList.add("is-broken");
        }
      });
      if (images[i].complete && images[i].naturalWidth === 0) {
        if (images[i].parentElement) {
          images[i].parentElement.classList.add("is-broken");
        }
      }
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initImageFallbacks();
    initLanguageSwitcher();
    initMobileDrawer();
    initSmoothScroll();
    initActiveNavObserver();
    initScrollReveal();
    initFleetFilter();
    initUnitSelection();
    initBookingForm();
  });
})();
