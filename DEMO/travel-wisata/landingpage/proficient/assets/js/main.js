(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const WHATSAPP_NUMBER = '6281234567890'; // Ganti dengan nomor WhatsApp bisnis.

  const translations = {
    id: {
      skip:'Lewati ke konten',nav_home:'Beranda',nav_about:'Tentang Kami',nav_itinerary:'Itinerary',nav_packages:'Paket Wisata',nav_gallery:'Galeri',nav_faq:'FAQ',nav_contact:'Kontak',nav_cta:'Hubungi Kami',
      hero_eyebrow:'JELAJAHI KEINDAHAN NUSANTARA',hero_title:'Perjalanan hebat.<br><em>Cerita yang melekat.</em>',hero_desc:'Temukan sudut-sudut istimewa Indonesia melalui perjalanan yang dirancang dengan cermat, terasa personal, dan penuh makna.',hero_primary:'Jelajahi Paket',hero_secondary:'Kenali LokaRaya',hero_point_1:'Pemandu lokal',hero_point_2:'Rute fleksibel',hero_point_3:'Harga transparan',hero_image_kicker:'DESTINASI PILIHAN',hero_image_note:'Budaya, alam, dan ketenangan dalam satu perjalanan.',hero_bottom:'Perjalanan dimulai dari rasa ingin tahu.',scroll_label:'GULIR UNTUK MENJELAJAH',
      trust_1_title:'Destinasi pilihan',trust_1_desc:'Tempat yang layak dikenang',trust_2_title:'Pemandu profesional',trust_2_desc:'Ramah dan mengenal lokalitas',trust_3_title:'Harga transparan',trust_3_desc:'Rincian jelas sejak awal',trust_4_title:'Rencana fleksibel',trust_4_desc:'Disesuaikan dengan perjalanan Anda',
      about_eyebrow:'TENTANG LOKARAYA',about_title:'Bukan hanya tempat yang dituju. <em>Tetapi rasa yang dibawa pulang.</em>',about_photo_label:'Alam yang memanggil untuk dijelajahi.',about_desc:'LokaRaya Tour adalah konsep layanan perjalanan untuk membantu Anda mengenal Indonesia dengan lebih dekat. Dari lanskap alam hingga kekayaan budaya, setiap rencana disusun agar perjalanan terasa nyaman, terarah, dan sesuai minat Anda.',about_desc_2:'Kami mengutamakan komunikasi yang jelas, pilihan perjalanan yang fleksibel, serta perhatian pada detail dari awal perencanaan hingga hari kepulangan.',about_cta:'Ceritakan rencana perjalanan Anda',about_note:'Dari perjalanan singkat hingga petualangan lintas pulau, mulai dari rencana yang tepat.',
      why_eyebrow:'ALASAN UNTUK BERANGKAT',why_title:'Lebih dekat dengan tempat.<br><em>Lebih dekat dengan ceritanya.</em>',why_intro:'Perjalanan yang baik dimulai dari persiapan yang matang. Kami membantu menyatukan tujuan, waktu, dan pengalaman yang ingin Anda rasakan.',why_1_title:'Pemandu yang mengenal tempat',why_1_desc:'Dapatkan konteks lokal, rekomendasi, dan wawasan yang membuat kunjungan lebih berarti.',why_2_title:'Itinerary sesuai ritme Anda',why_2_desc:'Atur tempo perjalanan, aktivitas, dan waktu bebas sesuai kebutuhan rombongan.',why_3_title:'Rincian biaya yang jelas',why_3_desc:'Ketahui layanan yang termasuk dan yang belum termasuk sebelum menyetujui perjalanan.',why_4_title:'Dukungan sebelum berangkat',why_4_desc:'Diskusikan pertanyaan dan kebutuhan khusus agar persiapan perjalanan lebih nyaman.',
      itinerary_eyebrow:'CONTOH RUTE PERJALANAN',itinerary_title:'Empat hari.<br><em>Beragam sisi Bali.</em>',itinerary_desc:'Lihat contoh perjalanan yang memadukan suasana budaya, alam Ubud, pesisir, dan waktu untuk menikmati Bali dengan santai.',itinerary_days:'HARI PERJALANAN',itinerary_themes:'TEMA PENGALAMAN',itinerary_cta:'Lihat paket perjalanan',itinerary_top:'RANGKAIAN PERJALANAN',itinerary_duration:'4 HARI / 3 MALAM',day1_title:'Kedatangan & suasana Bali',day1_sub:'Penjemputan · Check-in · Waktu bebas',day1_desc:'Penjemputan di bandara, perjalanan menuju penginapan, dan waktu santai untuk menikmati suasana sekitar.',day2_title:'Budaya & hijau Ubud',day2_sub:'Pura · Sawah · Air terjun',day2_desc:'Jelajahi kekayaan budaya, lanskap sawah, dan alam Ubud dalam satu hari yang seimbang.',day3_title:'Panorama pesisir & pulau',day3_sub:'Pantai · Tebing · Laut biru',day3_desc:'Nikmati pemandangan laut, teluk berair jernih, dan waktu untuk mengabadikan momen perjalanan.',day4_title:'Waktu bebas & kepulangan',day4_sub:'Oleh-oleh · Check-out · Transfer',day4_desc:'Nikmati waktu terakhir untuk membeli oleh-oleh sebelum transfer menuju bandara.',itinerary_disclaimer:'*Rute ini adalah contoh. Urutan destinasi dapat disesuaikan dengan cuaca, ketersediaan, dan kebutuhan peserta.',
      packages_eyebrow:'PILIH CARA MENJELAJAH',packages_title:'Temukan perjalanan<br><em>yang terasa milik Anda.</em>',packages_desc:'Paket berikut merupakan contoh penawaran. Durasi, destinasi, fasilitas, dan harga akhir perlu dikonfirmasi sesuai tanggal serta jumlah peserta.',package_tag_1:'SINGKAT & SANTAI',package_tag_2:'PILIHAN PETUALANGAN',package_tag_3:'EKSPLORASI LEBIH JAUH',package_1_type:'JELAJAH BALI',package_2_type:'ALAM & BUDAYA',package_3_type:'PETUALANGAN NUSANTARA',package_1_title:'Bali Essentials',package_2_title:'Island Explorer',package_3_title:'Beyond the Islands',package_1_desc:'Pilihan untuk menikmati destinasi utama dengan tempo yang santai.',package_2_desc:'Perpaduan pengalaman budaya, lanskap hijau, dan pesisir pilihan.',package_3_desc:'Inspirasi perjalanan lintas destinasi untuk pengalaman yang lebih luas.',price_from:'Contoh harga mulai',per_person:' / orang',custom_title:'Punya rencana perjalanan sendiri?',custom_desc:'Ceritakan destinasi, tanggal, dan gaya perjalanan yang Anda inginkan. Kami bantu susun opsi yang sesuai.',custom_cta:'Rancang perjalanan khusus',price_note:'*Harga di atas hanya ilustrasi desain, bukan penawaran resmi. Perbarui harga dan fasilitas sebelum website dipublikasikan.',
      gallery_eyebrow:'POTONGAN KEINDAHAN NUSANTARA',gallery_title:'Momen indah,<br><em>di setiap perjalanan.</em>',gallery_desc:'Dari danau pegunungan hingga pesisir tropis, biarkan tiap tempat memberi alasan baru untuk menjelajah.',gallery_1:'Warisan Nusantara',gallery_2:'Pesisir biru',gallery_3:'Teduh alam',gallery_4:'Waktu untuk jeda',gallery_5:'Bentang pegunungan',gallery_6:'Langkah baru',
      testi_eyebrow:'CERITA SETELAH PERJALANAN',testi_title:'Kenangan baik<br><em>layak dibagikan.</em>',testi_desc:'Bagian ini disiapkan untuk menampilkan pengalaman nyata dari pelanggan LokaRaya Tour.',testi_1_quote:'Pengalaman perjalanan yang menyenangkan dimulai dari rencana yang jelas. Tambahkan ulasan asli pelanggan Anda di bagian ini.',testi_2_quote:'Ceritakan pengalaman pelanggan tentang pemandu, destinasi, kenyamanan, dan hal yang paling berkesan selama perjalanan.',testi_3_quote:'Gunakan bagian ini untuk menampilkan cerita autentik yang telah mendapat izin dari pelanggan.',testi_1_name:'Nama pelanggan',testi_2_name:'Nama pelanggan',testi_3_name:'Nama pelanggan',testi_1_meta:'Contoh tampilan ulasan',testi_2_meta:'Contoh tampilan ulasan',testi_3_meta:'Contoh tampilan ulasan',
      faq_eyebrow:'ADA YANG INGIN DITANYAKAN?',faq_title:'Hal yang perlu<br><em>Anda ketahui.</em>',faq_desc:'Temukan jawaban awal untuk pertanyaan yang sering muncul sebelum merencanakan perjalanan.',faq_contact:'Masih ada pertanyaan? Hubungi kami',faq_1_q:'Bagaimana cara memesan paket wisata?',faq_1_a:'Hubungi tim melalui formulir atau WhatsApp. Sampaikan tanggal, jumlah peserta, dan destinasi yang diinginkan. Rincian serta ketersediaan akan dikonfirmasi sebelum pemesanan.',faq_2_q:'Apakah itinerary dapat disesuaikan?',faq_2_a:'Ya. Rute, tempo perjalanan, dan beberapa aktivitas dapat dibicarakan sesuai waktu, minat, dan kondisi destinasi.',faq_3_q:'Apakah harga sudah termasuk tiket pesawat?',faq_3_a:'Belum tentu. Setiap penawaran perlu mencantumkan dengan jelas layanan yang termasuk dan tidak termasuk, seperti tiket pesawat, akomodasi, makan, transportasi, dan tiket masuk.',faq_4_q:'Apakah tersedia perjalanan privat atau rombongan?',faq_4_a:'Pilihan privat maupun rombongan dapat dibahas saat konsultasi. Ketersediaan bergantung pada destinasi, tanggal, dan jumlah peserta.',faq_5_q:'Bagaimana ketentuan pembayaran dan pembatalan?',faq_5_a:'Ketentuan pembayaran, uang muka, perubahan jadwal, dan pembatalan harus dicantumkan pada penawaran resmi sebelum pelanggan melakukan pembayaran.',
      contact_eyebrow:'MULAI RENCANAKAN PERJALANAN',contact_title:'Perjalanan berikutnya<br><em>dimulai dari sini.</em>',contact_intro:'Ceritakan destinasi yang ingin Anda kunjungi. Kami akan membantu menyiapkan langkah awal untuk perjalanan Anda.',contact_location_label:'LOKASI',contact_location:'Ubud, Bali, Indonesia',contact_hours_label:'JAM LAYANAN',contact_hours:'Senin – Sabtu, 09.00 – 17.00 WITA',contact_email_label:'EMAIL CONTOH',contact_whatsapp_label:'WHATSAPP CONTOH',follow_label:'IKUTI PERJALANAN KAMI',map_caption:'Lokasi contoh — sesuaikan dengan alamat bisnis.',form_title:'Ceritakan rencana Anda',form_note:'Isi detail singkat berikut. Pesan akan disiapkan melalui WhatsApp.',form_name:'Nama lengkap',form_email:'Email',form_phone:'Nomor WhatsApp',form_interest:'Minat perjalanan',form_select:'Pilih minat',form_opt_1:'Wisata Bali',form_opt_2:'Wisata alam',form_opt_3:'Wisata budaya',form_opt_4:'Perjalanan khusus',form_message:'Ceritakan rencana perjalanan',form_name_ph:'Nama Anda',form_email_ph:'nama@email.com',form_phone_ph:'+62...',form_message_ph:'Destinasi, tanggal, jumlah peserta, dan kebutuhan lainnya...',form_submit:'Kirim melalui WhatsApp',form_privacy:'Dengan mengirim formulir, Anda akan diarahkan ke WhatsApp untuk meninjau dan mengirim pesan. Tidak ada data yang disimpan di website ini.',form_error:'Mohon periksa kembali semua kolom. Isi nama, email yang valid, nomor WhatsApp, minat, dan pesan minimal 10 karakter.',
      footer_tagline:'Jelajahi lebih jauh. Hidupkan cerita.',footer_explore:'JELAJAHI',footer_help:'BANTUAN',footer_terms:'Syarat & Ketentuan',footer_privacy:'Kebijakan Privasi',footer_contact:'HUBUNGI',footer_cta:'Rencanakan perjalanan ↗',footer_rights:'Hak cipta dilindungi.',footer_note:'Website demo — perbarui detail bisnis sebelum publikasi.',back_top:'Kembali ke atas ↑',whatsapp_label:'WhatsApp',
      menu_open:'Buka navigasi',menu_close:'Tutup navigasi',lightbox_image:'Foto galeri',form_error_short:'Mohon lengkapi semua kolom dengan benar.'
    },
    en: {
      skip:'Skip to content',nav_home:'Home',nav_about:'About Us',nav_itinerary:'Itinerary',nav_packages:'Tour Packages',nav_gallery:'Gallery',nav_faq:'FAQ',nav_contact:'Contact',nav_cta:'Contact Us',
      hero_eyebrow:'DISCOVER THE BEAUTY OF INDONESIA',hero_title:'Remarkable journeys.<br><em>Stories that stay.</em>',hero_desc:'Discover extraordinary corners of Indonesia through thoughtfully planned journeys that feel personal, meaningful, and memorable.',hero_primary:'Explore Packages',hero_secondary:'Meet LokaRaya',hero_point_1:'Local guides',hero_point_2:'Flexible routes',hero_point_3:'Transparent rates',hero_image_kicker:'FEATURED DESTINATION',hero_image_note:'Culture, nature, and serenity in one journey.',hero_bottom:'Every journey begins with curiosity.',scroll_label:'SCROLL TO EXPLORE',
      trust_1_title:'Selected destinations',trust_1_desc:'Places worth remembering',trust_2_title:'Professional guides',trust_2_desc:'Friendly local knowledge',trust_3_title:'Transparent pricing',trust_3_desc:'Clear details from the start',trust_4_title:'Flexible planning',trust_4_desc:'Shaped around your journey',
      about_eyebrow:'ABOUT LOKARAYA',about_title:'It is not only where you go. <em>It is what you bring home.</em>',about_photo_label:'Nature is calling to be explored.',about_desc:'LokaRaya Tour is a travel service concept designed to help you experience Indonesia more closely. From natural landscapes to rich cultural heritage, each itinerary is shaped to feel comfortable, well-paced, and suited to your interests.',about_desc_2:'We value clear communication, flexible travel options, and attention to detail from the first conversation to the journey home.',about_cta:'Tell us about your travel plans',about_note:'From a short escape to an island-hopping adventure, every great trip starts with a thoughtful plan.',
      why_eyebrow:'REASONS TO SET OUT',why_title:'Closer to the destination.<br><em>Closer to its stories.</em>',why_intro:'A great journey starts with careful preparation. We help bring together the places, timing, and experiences you want to discover.',why_1_title:'Guides who know the place',why_1_desc:'Get local context, recommendations, and insights that make each visit more meaningful.',why_2_title:'An itinerary at your pace',why_2_desc:'Shape the travel rhythm, activities, and free time around your group’s needs.',why_3_title:'Clear cost breakdown',why_3_desc:'Know what is included and excluded before confirming your travel arrangements.',why_4_title:'Support before departure',why_4_desc:'Discuss questions and special requirements to make preparing for your trip easier.',
      itinerary_eyebrow:'SAMPLE TRAVEL ROUTE',itinerary_title:'Four days.<br><em>Different sides of Bali.</em>',itinerary_desc:'Explore a sample journey combining cultural highlights, Ubud’s nature, coastal scenery, and time to enjoy Bali at a relaxed pace.',itinerary_days:'TRAVEL DAYS',itinerary_themes:'EXPERIENCE THEMES',itinerary_cta:'View travel packages',itinerary_top:'YOUR JOURNEY AT A GLANCE',itinerary_duration:'4 DAYS / 3 NIGHTS',day1_title:'Arrival & Bali atmosphere',day1_sub:'Pick-up · Check-in · Free time',day1_desc:'Airport pick-up, transfer to your accommodation, and a relaxed start to enjoy the surroundings.',day2_title:'Ubud culture & greenery',day2_sub:'Temples · Rice fields · Waterfalls',day2_desc:'Explore cultural heritage, rice-field landscapes, and Ubud’s natural scenery in one balanced day.',day3_title:'Coastal & island views',day3_sub:'Beaches · Cliffs · Blue sea',day3_desc:'Enjoy ocean views, clear-water coves, and time to capture memorable moments along the way.',day4_title:'Free time & departure',day4_sub:'Souvenirs · Check-out · Transfer',day4_desc:'Make the most of your final hours with time for souvenirs before your airport transfer.',itinerary_disclaimer:'*This route is a sample. The order of destinations may change depending on weather, availability, and guest needs.',
      packages_eyebrow:'CHOOSE YOUR WAY TO EXPLORE',packages_title:'Find a journey<br><em>that feels like yours.</em>',packages_desc:'The packages below are sample offers. Final duration, destinations, inclusions, and pricing must be confirmed based on travel dates and group size.',package_tag_1:'SHORT & RELAXED',package_tag_2:'ADVENTURE PICK',package_tag_3:'FURTHER EXPLORATION',package_1_type:'DISCOVER BALI',package_2_type:'NATURE & CULTURE',package_3_type:'INDONESIAN ADVENTURE',package_1_title:'Bali Essentials',package_2_title:'Island Explorer',package_3_title:'Beyond the Islands',package_1_desc:'A relaxed way to experience some of Bali’s signature destinations.',package_2_desc:'A blend of cultural encounters, green landscapes, and selected coastlines.',package_3_desc:'Travel inspiration across destinations for a wider-ranging experience.',price_from:'Sample starting price',per_person:' / person',custom_title:'Have a trip in mind?',custom_desc:'Tell us where, when, and how you would like to travel. We will help shape a suitable option.',custom_cta:'Plan a custom journey',price_note:'*Prices are design examples, not official offers. Update pricing and inclusions before publishing the website.',
      gallery_eyebrow:'GLIMPSES OF INDONESIA',gallery_title:'Beautiful moments,<br><em>along every journey.</em>',gallery_desc:'From mountain lakes to tropical coastlines, let every destination give you a new reason to explore.',gallery_1:'Indonesian heritage',gallery_2:'Blue coastlines',gallery_3:'Nature’s calm',gallery_4:'Time to unwind',gallery_5:'Mountain landscapes',gallery_6:'A new adventure',
      testi_eyebrow:'STORIES AFTER THE JOURNEY',testi_title:'Good memories<br><em>are worth sharing.</em>',testi_desc:'This section is ready to feature genuine experiences from LokaRaya Tour customers.',testi_1_quote:'A memorable trip begins with a clear plan. Add an authentic customer review here.',testi_2_quote:'Share what customers say about the guides, destinations, comfort, and their most memorable moments.',testi_3_quote:'Use this space to feature authentic stories shared with the customer’s permission.',testi_1_name:'Customer name',testi_2_name:'Customer name',testi_3_name:'Customer name',testi_1_meta:'Sample review layout',testi_2_meta:'Sample review layout',testi_3_meta:'Sample review layout',
      faq_eyebrow:'HAVE A QUESTION?',faq_title:'Things you may<br><em>want to know.</em>',faq_desc:'Find initial answers to common questions before planning your next trip.',faq_contact:'Still have questions? Contact us',faq_1_q:'How do I book a tour package?',faq_1_a:'Contact the team through the form or WhatsApp. Share your dates, group size, and preferred destinations. Details and availability will be confirmed before booking.',faq_2_q:'Can the itinerary be customized?',faq_2_a:'Yes. Routes, travel pace, and selected activities can be discussed based on your schedule, interests, and destination conditions.',faq_3_q:'Are flight tickets included in the price?',faq_3_a:'Not necessarily. Each offer should clearly state what is included and excluded, such as flights, accommodation, meals, transport, and entrance fees.',faq_4_q:'Are private or group trips available?',faq_4_a:'Private and group options can be discussed during consultation. Availability depends on the destination, date, and number of guests.',faq_5_q:'What are the payment and cancellation terms?',faq_5_a:'Payment, deposit, rescheduling, and cancellation terms should be stated in the official offer before any payment is made.',
      contact_eyebrow:'START PLANNING YOUR JOURNEY',contact_title:'Your next journey<br><em>starts right here.</em>',contact_intro:'Tell us where you would like to go. We will help you take the first steps towards your next trip.',contact_location_label:'LOCATION',contact_location:'Ubud, Bali, Indonesia',contact_hours_label:'SERVICE HOURS',contact_hours:'Monday – Saturday, 9 AM – 5 PM (WITA)',contact_email_label:'SAMPLE EMAIL',contact_whatsapp_label:'SAMPLE WHATSAPP',follow_label:'FOLLOW OUR JOURNEYS',map_caption:'Sample location — replace with your business address.',form_title:'Tell us about your plans',form_note:'Fill in a few details below. Your message will be prepared in WhatsApp.',form_name:'Full name',form_email:'Email',form_phone:'WhatsApp number',form_interest:'Travel interest',form_select:'Choose an interest',form_opt_1:'Bali tour',form_opt_2:'Nature trip',form_opt_3:'Cultural trip',form_opt_4:'Custom journey',form_message:'Tell us about your trip',form_name_ph:'Your name',form_email_ph:'name@email.com',form_phone_ph:'+62...',form_message_ph:'Destination, dates, group size, and any other requirements...',form_submit:'Send via WhatsApp',form_privacy:'Submitting this form will open WhatsApp so you can review and send your message. No data is stored on this website.',form_error:'Please check all fields. Enter your name, a valid email, WhatsApp number, travel interest, and a message of at least 10 characters.',
      footer_tagline:'Explore further. Bring stories to life.',footer_explore:'EXPLORE',footer_help:'HELP',footer_terms:'Terms & Conditions',footer_privacy:'Privacy Policy',footer_contact:'CONTACT',footer_cta:'Plan your journey ↗',footer_rights:'All rights reserved.',footer_note:'Demo website — update business details before publishing.',back_top:'Back to top ↑',whatsapp_label:'WhatsApp',
      menu_open:'Open navigation',menu_close:'Close navigation',lightbox_image:'Gallery image',form_error_short:'Please complete all fields correctly.'
    }
  };

  let currentLang = 'id';
  const langButtons = $$('[data-lang]');

  function setLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    document.documentElement.lang = currentLang;
    document.title = currentLang === 'id' ? 'LokaRaya Tour — Jelajahi Indonesia, Temukan Cerita' : 'LokaRaya Tour — Explore Indonesia, Find Your Story';
    $$('[data-i18n]').forEach((el) => {
      const value = translations[currentLang][el.dataset.i18n];
      if (value !== undefined) el.innerHTML = value;
    });
    $$('[data-i18n-placeholder]').forEach((el) => {
      const value = translations[currentLang][el.dataset.i18nPlaceholder];
      if (value !== undefined) el.placeholder = value;
    });
    langButtons.forEach((button) => {
      const active = button.dataset.lang === currentLang;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    try { localStorage.setItem('lokaraya_language', currentLang); } catch (_) { /* Storage may be disabled. */ }
    updateMenuLabel();
    updateLightboxCaption();
  }

  try {
    const storedLanguage = localStorage.getItem('lokaraya_language');
    if (storedLanguage === 'en') currentLang = 'en';
  } catch (_) { /* Keep Indonesian as default. */ }
  langButtons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));

  // Mobile navigation
  const menuToggle = $('#menuToggle');
  const primaryNav = $('#primaryNav');
  function updateMenuLabel() {
    if (!menuToggle) return;
    menuToggle.setAttribute('aria-label', menuToggle.getAttribute('aria-expanded') === 'true' ? translations[currentLang].menu_close : translations[currentLang].menu_open);
  }
  function closeMenu() {
    menuToggle?.setAttribute('aria-expanded', 'false');
    primaryNav?.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    updateMenuLabel();
  }
  menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    primaryNav.classList.toggle('is-open', !expanded);
    document.body.classList.toggle('menu-open', !expanded);
    updateMenuLabel();
  });
  $$('.nav-link').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });

  // Itinerary accordion: one expanded panel at a time.
  $$('.itinerary-trigger').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.itinerary-item');
      const wasOpen = item.classList.contains('is-open');
      $$('.itinerary-item').forEach((entry) => {
        entry.classList.remove('is-open');
        $('.itinerary-trigger', entry).setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // FAQ accordion.
  $$('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const willOpen = !item.classList.contains('is-open');
      $$('.faq-item').forEach((entry) => {
        entry.classList.remove('is-open');
        $('.faq-question', entry).setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Testimonial slider controls.
  const slides = $$('.testimonial-slide');
  const dots = $$('#testimonialDots button');
  let activeSlide = 0;
  function showSlide(index) {
    if (!slides.length) return;
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === activeSlide));
    dots.forEach((dot, i) => dot.classList.toggle('is-active', i === activeSlide));
    $('#testimonialCount').textContent = `${String(activeSlide + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  }
  $('#testimonialPrev')?.addEventListener('click', () => showSlide(activeSlide - 1));
  $('#testimonialNext')?.addEventListener('click', () => showSlide(activeSlide + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => showSlide(i)));

  // Package CTAs preselect the package in the contact form message.
  $$('[data-package]').forEach((link) => link.addEventListener('click', () => {
    const message = $('textarea[name="message"]');
    if (message) {
      const prefix = currentLang === 'id' ? `Saya tertarik dengan paket ${link.dataset.package}. ` : `I am interested in the ${link.dataset.package} package. `;
      message.value = prefix;
    }
  }));

  // Contact form: validate locally and open WhatsApp with a prepared message.
  const contactForm = $('#contactForm');
  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const values = Object.fromEntries(formData.entries());
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(values.email || '').trim());
    const valid = String(values.name || '').trim().length >= 2 && emailValid && String(values.phone || '').trim().length >= 7 && String(values.interest || '').trim() && String(values.message || '').trim().length >= 10;
    const error = $('#formError');
    if (!valid) {
      error.textContent = translations[currentLang].form_error;
      contactForm.querySelector(':invalid')?.focus();
      return;
    }
    error.textContent = '';
    const isEnglish = currentLang === 'en';
    const message = isEnglish
      ? `Hello LokaRaya Tour, I would like to ask about a trip.\nName: ${values.name}\nEmail: ${values.email}\nWhatsApp: ${values.phone}\nTravel interest: ${values.interest}\nTrip details: ${values.message}`
      : `Halo LokaRaya Tour, saya ingin bertanya mengenai perjalanan wisata.\nNama: ${values.name}\nEmail: ${values.email}\nWhatsApp: ${values.phone}\nMinat perjalanan: ${values.interest}\nDetail perjalanan: ${values.message}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  // Gallery lightbox with keyboard and previous/next controls.
  const galleryTiles = $$('.gallery-tile');
  const lightbox = $('#lightbox');
  const lightboxImage = $('#lightboxImage');
  const lightboxCaption = $('#lightboxCaption');
  let galleryIndex = 0;
  function updateLightboxCaption() {
    if (!lightboxImage || !galleryTiles.length) return;
    const tile = galleryTiles[galleryIndex];
    lightboxImage.alt = currentLang === 'en' ? tile.dataset.altEn : tile.dataset.altId;
    lightboxCaption.textContent = lightboxImage.alt;
  }
  // Apply the saved/default language after all dependent UI references exist.
  setLanguage(currentLang);
  function openLightbox(index) {
    galleryIndex = (index + galleryTiles.length) % galleryTiles.length;
    const tile = galleryTiles[galleryIndex];
    lightboxImage.src = tile.dataset.full;
    updateLightboxCaption();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#lightboxClose').focus();
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  galleryTiles.forEach((tile, index) => tile.addEventListener('click', () => openLightbox(index)));
  $('#lightboxClose')?.addEventListener('click', closeLightbox);
  $('#lightboxPrev')?.addEventListener('click', () => openLightbox(galleryIndex - 1));
  $('#lightboxNext')?.addEventListener('click', () => openLightbox(galleryIndex + 1));
  lightbox?.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') openLightbox(galleryIndex - 1);
    if (event.key === 'ArrowRight') openLightbox(galleryIndex + 1);
  });

  // Scroll UI: progress, active navigation, back-to-top.
  const progress = $('#scrollProgress');
  const backToTop = $('#backToTop');
  const sections = $$('main section[id]');
  function onScroll() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const percent = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    progress.style.width = `${percent}%`;
    backToTop.classList.toggle('is-visible', window.scrollY > 500);
    let current = 'beranda';
    sections.forEach((section) => { if (window.scrollY >= section.offsetTop - 150) current = section.id; });
    $$('.nav-link').forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${current}`));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Reveal elements as they enter the viewport.
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  $('#currentYear').textContent = String(new Date().getFullYear());
})();
