/**
 * Sorai Pesisir & Kopi — Bilingual Translation Engine (ID default / EN)
 * Pure Vanilla JavaScript with localStorage persistence ('sorai_lang')
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'sorai_lang';
  var WA_NUMBER = '6281388994510';

  var DICT = {
    id: {
      'nav.about': 'Tentang',
      'nav.menu': 'Menu',
      'nav.advantages': 'Keunggulan',
      'nav.gallery': 'Galeri',
      'nav.packages': 'Paket',
      'nav.faq': 'FAQ',
      'nav.contact': 'Kontak',
      'nav.reserve': 'Reservasi Meja',
      'nav.menuTitle': 'Navigasi Halaman',

      'common.reserveWa': 'Reservasi via WhatsApp',
      'common.viewMenu': 'Lihat Menu Unggulan',
      'common.openMaps': 'Buka di Google Maps',
      'common.addressLabel': 'Lokasi Cipete',
      'common.addressVal': 'Jl. Cipete Raya No. 45, Cilandak, Jakarta Selatan',
      'common.hoursLabel': 'Jam Buka',
      'common.hoursVal': 'Setiap Hari, 07.00 – 22.00 WIB',
      'common.capacityLabel': 'Kapasitas Ruang',
      'common.capacityVal': '84 Kursi (Indoor AC & Teras Taman)',
      'common.standardLabel': 'Standar Dapur',
      'common.standardVal': '100% Bebas Babi & Bebas Alkohol',

      'hero.kicker': 'Dapur Pesisir Bara Kelapa & Kafe Artisan · Cipete',
      'hero.title': 'Rasa Pesisir Segar &amp; Kopi Sangrai Pagi di Cipete',
      'hero.lead': 'Menghidangkan tangkapan laut harian yang dibakar di atas bara kayu keras serta seduhan kopi spesialti dan roti panggang pagi di ruang terang Jalan Cipete Raya.',
      'hero.ctaMain': 'Pesan Meja via WhatsApp',
      'hero.ctaMenu': 'Jelajahi Sajian Kami',

      'about.kicker': 'Tentang Sorai Pesisir & Kopi',
      'about.title': 'Pertemuan Dapur Pesisir Nusantara &amp; Kafe Pagi yang Hangat',
      'about.p1': 'Berdiri sejak 2022 di Jalan Cipete Raya No. 45, Sorai menghadirkan ruang bersantap terang bernuansa biru maritim dan kayu ek yang cocok untuk sarapan pagi, rapat santai, hingga makan malam keluarga.',
      'about.p2': 'Hasil laut kami dipasok setiap subuh dari nelayan pantai utara dan timur Indonesia, lalu diolah tanpa MSG berlebih bersama roti sourdough panggang segar dan kopi Arabika Jawa Barat.',
      'about.s1Label': 'Kursi Indoor & Teras',
      'about.s2Label': 'Asal Hasil Laut Segar',
      'about.s3Label': 'Bebas Babi & Alkohol',

      'menu.kicker': 'Menu & Layanan',
      'menu.title': 'Hidangan Panggangan Laut, Kopi Bar &amp; Pastri Harian',
      'menu.lead': 'Pilih kategori untuk melihat sajian utama dapur kami dan daftar minuman pendamping dengan harga transparan.',
      'menu.tabAll': 'Semua Menu',
      'menu.tabSeafood': 'Panggangan Laut',
      'menu.tabCoffee': 'Kopi & Minuman',
      'menu.tabBakery': 'Roti & Kue',

      'adv.kicker': 'Keunggulan Kami',
      'adv.title': 'Mengapa Tamu Memilih Sorai Setiap Hari',
      'adv.lead': 'Kombinasi pasokan laut segar, ruang kerja dan makan yang tenang, serta layanan cepat untuk keluarga maupun pertemuan tim.',
      'adv.a1Title': 'Tangkapan Laut Harian Berantai Dingin',
      'adv.a1Desc': 'Udang raja, kakap putih barramundi, dan cumi segar tiba setiap pagi dalam kotak es suhu terjaga sebelum masuk pemanggangan.',
      'adv.a2Title': 'Kopi Spesialti & Roti Panggang Subuh',
      'adv.a2Desc': 'Bar kopi kami buka mulai pukul 07.00 WIB dengan brioche kapulaga hangat, croissant garam laut, dan espresso oat susu segar.',
      'adv.a3Title': 'Teras Taman Malam & Ruang Bebas Bising',
      'adv.a3Desc': 'Pilihan area indoor ber-AC dengan stopkontak kerja maupun teras terbuka bernuansa lentera hangat untuk makan malam santai.',
      'adv.a4Title': 'Valet Gratis, Musala Bersih & Akses Keluarga',
      'adv.a4Desc': 'Parkir valet langsung di depan pintu utama Jalan Cipete Raya, dilengkapi jalur kursi roda, kursi bayi, dan musala ber-AC.',

      'gal.kicker': 'Galeri Visual',
      'gal.title': 'Suasana Ruang, Hidangan Laut &amp; Seduhan Kopi',
      'gal.lead': 'Klik foto mana saja untuk membuka pratinjau Lightbox layar penuh.',

      'pkg.kicker': 'Paket & Harga',
      'pkg.title': 'Pilihan Paket Jamuan Pagi, Makan Malam &amp; Rapat',
      'pkg.lead': 'Struktur harga jelas per tamu untuk arisan keluarga, pertemuan bisnis, maupun perayaan ulang tahun.',

      'test.kicker': 'Kata Tamu Kami',
      'test.title': 'Ulasan Pengunjung di Cipete &amp; Jakarta Selatan',

      'faq.kicker': 'Pertanyaan Umum (FAQ)',
      'faq.title': 'Informasi Jam Buka, Reservasi &amp; Kebutuhan Diet',
      'faq.lead': 'Klik pertanyaan di bawah ini untuk melihat jawaban cepat sebelum berkunjung.',

      'contact.kicker': 'Kontak & Lokasi',
      'contact.title': 'Hubungi Kami atau Pesan Meja di Cipete Raya',
      'contact.lead': 'Isi formulir singkat di samping untuk validasi cepat, atau hubungi langsung resepsionis WhatsApp kami.',
      'contact.formTitle': 'Formulir Permintaan Reservasi &amp; Konsultasi',
      'contact.formLead': 'Semua kolom akan divalidasi langsung di layar sebelum Anda kirim ke WhatsApp resmi kami.',
      'contact.nameLabel': 'Nama Lengkap',
      'contact.phoneLabel': 'Nomor WhatsApp / Email Aktif',
      'contact.guestsLabel': 'Jumlah Tamu',
      'contact.dateLabel': 'Tanggal Kunjungan',
      'contact.msgLabel': 'Pesan atau Catatan Meja',
      'contact.submitBtn': 'Validasi &amp; Kirim Pesan',

      'footer.tagline': 'Dapur Pesisir Bara Kelapa &amp; Kafe Artisan di Jl. Cipete Raya No. 45, Jakarta Selatan.',
      'footer.navTitle': 'Navigasi Halaman',
      'footer.visitTitle': 'Informasi Kunjungan',
      'footer.copyright': '© 2026 Sorai Pesisir &amp; Kopi. Hak cipta dilindungi.',
      'footer.note': 'Seluruh makanan 100% bebas babi (No Pork No Lard) dan seluruh minuman 100% bebas alkohol.'
    },
    en: {
      'nav.about': 'About',
      'nav.menu': 'Menu',
      'nav.advantages': 'Advantages',
      'nav.gallery': 'Gallery',
      'nav.packages': 'Packages',
      'nav.faq': 'FAQ',
      'nav.contact': 'Contact',
      'nav.reserve': 'Reserve Table',
      'nav.menuTitle': 'Sections',

      'common.reserveWa': 'Reserve via WhatsApp',
      'common.viewMenu': 'Explore Featured Menu',
      'common.openMaps': 'Open in Google Maps',
      'common.addressLabel': 'Cipete Address',
      'common.addressVal': 'Jl. Cipete Raya No. 45, Cilandak, South Jakarta',
      'common.hoursLabel': 'Opening Hours',
      'common.hoursVal': 'Every Day, 07:00 – 22:00 WIB',
      'common.capacityLabel': 'Floor Capacity',
      'common.capacityVal': '84 Seats (Air-Conditioned Hall & Garden Patio)',
      'common.standardLabel': 'Kitchen Standard',
      'common.standardVal': '100% Pork-Free & Alcohol-Free',

      'hero.kicker': 'Coastal Wood Hearth & Artisan Coffee · Cipete',
      'hero.title': 'Fresh Coastal Plates &amp; Morning Coffee in Cipete',
      'hero.lead': 'Serving daily ocean catch grilled over coconut-shell embers alongside specialty pour-overs and morning pastries inside our sunlit Cipete Raya dining hall.',
      'hero.ctaMain': 'Book Table via WhatsApp',
      'hero.ctaMenu': 'Explore Our Menu',

      'about.kicker': 'About Sorai Pesisir & Kopi',
      'about.title': 'Where Archipelago Coastal Cooking Meets Morning Cafe Calm',
      'about.p1': 'Opened in 2022 along Jl. Cipete Raya No. 45, Sorai pairs sunlit marine-blue seating and light oak tables tailored equally for quiet morning coffee, laptop meetings, and relaxed family dinners.',
      'about.p2': 'Fresh wild-caught seafood arrives every dawn via cold-chain partners, cooked over hardwood embers beside sourdough pastries and West Java specialty espresso.',
      'about.s1Label': 'Indoor & Patio Seats',
      'about.s2Label': 'Daily Caught Seafood',
      'about.s3Label': 'Pork-Free & Alcohol-Free',

      'menu.kicker': 'Menu & Highlights',
      'menu.title': 'Charcoal Seafood Plates, Specialty Coffee &amp; Bakery',
      'menu.lead': 'Filter by course to browse our photographed coastal dishes, cold infusions, and morning bakes with transparent pricing.',
      'menu.tabAll': 'All Menu',
      'menu.tabSeafood': 'Coastal Grill',
      'menu.tabCoffee': 'Coffee & Drinks',
      'menu.tabBakery': 'Bakery & Sweets',

      'adv.kicker': 'Why Guests Choose Us',
      'adv.title': 'Designed for Fresh Flavor and Unhurried Hospitality',
      'adv.lead': 'From dawn fisherman deliveries to shaded patio evenings, every detail supports effortless dining.',
      'adv.a1Title': 'Daily Cold-Chain Archipelago Seafood',
      'adv.a1Desc': 'King prawns, wild barramundi fillets, and line-caught snapper arrive packed on ice each dawn before hitting our grill.',
      'adv.a2Title': 'Early 07:00 WIB Coffee & Morning Bakes',
      'adv.a2Desc': 'Our espresso bar opens at 07:00 WIB daily serving warm cardamom brioche buns, sea-salt croissants, and iced oat lattes.',
      'adv.a3Title': 'Lantern-Lit Evening Patio & Quiet Indoor Work Zone',
      'adv.a3Desc': 'Switch effortlessly between productive indoor tables with outlets and breezy tropical terrace dining at dusk.',
      'adv.a4Title': 'Free Valet, Prayer Room & Family-Friendly Layout',
      'adv.a4Desc': 'Complimentary valet out front on Jl. Cipete Raya alongside stroller-friendly ramps, wooden high chairs, and an AC prayer room.',

      'gal.kicker': 'Visual Gallery',
      'gal.title': 'Inside Our Dining Hall, Coastal Grill &amp; Patio',
      'gal.lead': 'Click any photo below to inspect full-resolution frames inside our interactive Lightbox.',

      'pkg.kicker': 'Packages & Pricing',
      'pkg.title': 'Transparent Dining &amp; Gathering Packages per Guest',
      'pkg.lead': 'Curated per-person sets for intimate family celebrations, weekend brunches, and corporate lunch meetings.',

      'test.kicker': 'Guest Voices',
      'test.title': 'Reviews from Our Cipete &amp; South Jakarta Table Guests',

      'faq.kicker': 'Frequently Asked Questions',
      'faq.title': 'Hours, Table Reservations &amp; Dietary Notes',
      'faq.lead': 'Expand any topic below for quick answers before visiting.',

      'contact.kicker': 'Contact & Directions',
      'contact.title': 'Reach Our Cipete Host Desk or Submit an Inquiry',
      'contact.lead': 'Validate your booking inquiry with the quick form below or message our WhatsApp reception directly.',
      'contact.formTitle': 'Reservation &amp; Consultation Form',
      'contact.formLead': 'All required fields are validated cleanly on-screen before sending directly to WhatsApp.',
      'contact.nameLabel': 'Full Name',
      'contact.phoneLabel': 'WhatsApp Number or Email',
      'contact.guestsLabel': 'Guests',
      'contact.dateLabel': 'Visit Date',
      'contact.msgLabel': 'Table Notes or Dietary Requests',
      'contact.submitBtn': 'Validate &amp; Send Inquiry',

      'footer.tagline': 'Coastal Wood-Hearth Kitchen &amp; Artisan Coffee House at Jl. Cipete Raya No. 45, South Jakarta.',
      'footer.navTitle': 'Sections',
      'footer.visitTitle': 'Visit & Hours',
      'footer.copyright': '© 2026 Sorai Pesisir &amp; Kopi. All rights reserved.',
      'footer.note': 'All dishes are 100% pork-free (No Pork No Lard) and all beverages are 100% alcohol-free.'
    }
  };

  function getLang() {
    try {
      var saved = global.localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : 'id';
    } catch (e) {
      return 'id';
    }
  }

  function setLang(lang) {
    var safeLang = lang === 'en' ? 'en' : 'id';
    try {
      global.localStorage.setItem(STORAGE_KEY, safeLang);
    } catch (e) {
      // ignore storage error
    }
    document.body.classList.add('lang-fading');
    setTimeout(function () {
      applyTranslations(safeLang);
      document.body.classList.remove('lang-fading');
    }, 90);
  }

  function buildWhatsAppUrl(msg) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg);
  }

  function applyTranslations(lang) {
    var active = lang || getLang();
    document.documentElement.lang = active;

    var i18nNodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < i18nNodes.length; i++) {
      var key = i18nNodes[i].getAttribute('data-i18n');
      var text = (DICT[active] && DICT[active][key]) || (DICT.id && DICT.id[key]);
      if (text) i18nNodes[i].innerHTML = text;
    }

    var inlineNodes = document.querySelectorAll('[data-id][data-en]');
    for (var j = 0; j < inlineNodes.length; j++) {
      inlineNodes[j].textContent = inlineNodes[j].getAttribute(active === 'en' ? 'data-en' : 'data-id');
    }

    var placeholders = document.querySelectorAll('[data-placeholder-id][data-placeholder-en]');
    for (var p = 0; p < placeholders.length; p++) {
      placeholders[p].setAttribute('placeholder', placeholders[p].getAttribute(active === 'en' ? 'data-placeholder-en' : 'data-placeholder-id'));
    }

    var langBtns = document.querySelectorAll('[data-lang-btn]');
    for (var k = 0; k < langBtns.length; k++) {
      var isMatch = langBtns[k].getAttribute('data-lang-btn') === active;
      langBtns[k].classList.toggle('is-active', isMatch);
      langBtns[k].setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    }

    var waLinks = document.querySelectorAll('[data-wa-link]');
    var fallbackMsg = active === 'en'
      ? 'Hello Sorai Cipete, I would like to book a table.'
      : 'Halo Sorai Cipete, saya ingin memesan meja di Jl. Cipete Raya No. 45.';
    for (var w = 0; w < waLinks.length; w++) {
      var custom = waLinks[w].getAttribute(active === 'en' ? 'data-wa-msg-en' : 'data-wa-msg-id') || fallbackMsg;
      waLinks[w].href = buildWhatsAppUrl(custom);
      waLinks[w].target = '_blank';
      waLinks[w].rel = 'noopener noreferrer';
    }

    document.dispatchEvent(new CustomEvent('sorai:langchange', { detail: { lang: active } }));
  }

  function init() {
    var btns = document.querySelectorAll('[data-lang-btn]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () {
        setLang(this.getAttribute('data-lang-btn'));
      });
    }
    applyTranslations(getLang());
  }

  global.SoraiI18n = {
    init: init,
    getLang: getLang,
    setLang: setLang,
    buildWhatsAppUrl: buildWhatsAppUrl
  };
})(window);
