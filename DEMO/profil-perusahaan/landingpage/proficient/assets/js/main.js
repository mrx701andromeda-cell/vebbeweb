/* =========================================================
   VEBBEWEB Landing Page Proficient — Profil Perusahaan
   Vanilla JS (no frameworks)
   ========================================================= */

(function () {
  'use strict';

  // ========================================================
  // 1. Bilingual translations (ID default, EN secondary)
  // ========================================================
  const translations = {
    id: {
      skipLink: 'Langsung ke konten',
      navHome: 'Beranda',
      navAbout: 'Tentang',
      navServices: 'Layanan',
      navAdvantages: 'Keunggulan',
      navGallery: 'Galeri',
      navPricing: 'Paket',
      navContact: 'Kontak',
      heroEyebrow: 'Profil Perusahaan',
      heroTitle: 'Solusi Profesional untuk Pertumbuhan Bisnis Anda',
      heroDesc: 'Kami membantu perusahaan merumuskan strategi, meningkatkan operasional, dan membangun citra korporat yang kuat melalui layanan konsultan berpengalaman.',
      heroCtaPrimary: 'Lihat Layanan Kami',
      heroCtaSecondary: 'Hubungi Kami',
      aboutLabel: 'Tentang Bisnis',
      aboutTitle: 'Mengenal Perusahaan Kami',
      aboutSubtitle: 'Lebih dari satu dekade membangun kepercayaan klien korporat di Indonesia.',
      aboutP1: 'PT Kreasi Nusantara Mandiri didirikan dengan visi menjadi mitra strategis bagi perusahaan yang ingin berkembang di pasar yang kompetitif. Kami menggabungkan wawasan lokal dan standar internasional untuk memberikan solusi yang terukur dan berkelanjutan.',
      aboutP2: 'Dari perencanaan bisnis hingga transformasi operasional, tim profesional kami berkomitmen untuk memahami kebutuhan unik setiap klien dan memberikan rekomendasi yang dapat langsung diimplementasikan.',
      statYears: 'Tahun Pengalaman',
      statClients: 'Klien Korporat',
      statSatisfaction: 'Tingkat Kepuasan',
      servicesLabel: 'Layanan & Produk',
      servicesTitle: 'Layanan Profesional untuk Korporasi',
      servicesSubtitle: 'Pilihan layanan yang dapat disesuaikan dengan kebutuhan perusahaan Anda.',
      service1Title: 'Konsultan Bisnis',
      service1Desc: 'Analisis mendalam dan rekomendasi strategis untuk perencanaan pertumbuhan, ekspansi pasar, dan efisiensi operasional.',
      service2Title: 'Manajemen Risiko',
      service2Desc: 'Identifikasi, evaluasi, dan mitigasi risiko operasional serta keuangan untuk menjaga kelangsungan bisnis.',
      service3Title: 'Transformasi Digital',
      service3Desc: 'Panduan adopsi teknologi, otomatisasi proses, dan pengembangan kapabilitas digital perusahaan Anda.',
      advantagesLabel: 'Keunggulan Bisnis',
      advantagesTitle: 'Mengapa Memilih Kami?',
      advantagesSubtitle: 'Nilai pembeda yang membuat klien tetap mempercayakan bisnisnya kepada kami.',
      adv1Title: 'Pendekatan Berbasis Data',
      adv1Desc: 'Setiap rekomendasi didasarkan pada analisis data, riset pasar, dan praktik terbaik industri.',
      adv2Title: 'Tim Ahli Tersertifikasi',
      adv2Desc: 'Konsultan kami memiliki pengalaman lintas sektor dan sertifikasi profesional internasional.',
      adv3Title: 'Solusi yang Disesuaikan',
      adv3Desc: 'Tidak ada paket seragam; kami merancang solusi sesuai tantangan dan tujuan spesifik Anda.',
      adv4Title: 'Dukungan Berkelanjutan',
      adv4Desc: 'Kami tetap mendampingi implementasi hingga hasil yang diharapkan tercapai.',
      galleryLabel: 'Galeri',
      galleryTitle: 'Momen dan Lingkungan Kerja Kami',
      gallerySubtitle: 'Dokumentasi aktivitas klien, ruang kerja, dan kolaborasi tim profesional.',
      pricingLabel: 'Paket dan Harga',
      pricingTitle: 'Pilihan Layanan untuk Setiap Tahap Bisnis',
      pricingSubtitle: 'Investasi transparan tanpa biaya tersembunyi.',
      plan1Name: 'Starter',
      plan1Feat1: 'Audit operasional dasar',
      plan1Feat2: 'Laporan rekomendasi',
      plan1Feat3: '1 sesi presentasi',
      planBadge: 'Populer',
      plan2Name: 'Growth',
      plan2Feat1: 'Konsultasi strategi 3 bulan',
      plan2Feat2: 'Roadmap transformasi',
      plan2Feat3: 'Pelatihan tim inti',
      plan2Feat4: 'Laporan kemajuan bulanan',
      plan3Name: 'Enterprise',
      plan3Price: 'Kustom',
      plan3Feat1: 'Dukungan dedicated',
      plan3Feat2: 'Solusi lintas divisi',
      plan3Feat3: 'Implementasi end-to-end',
      pricingCta: 'Pilih Paket',
      testimonialsLabel: 'Testimoni',
      testimonialsTitle: 'Kata Mereka tentang Kami',
      testi1Text: '"KNM membantu kami merumuskan ulang strategi pasar. Dalam enam bulan, penjualan naik signifikan dan operasional menjadi lebih efisien."',
      testi1Name: 'Andi Wijaya',
      testi1Role: 'CEO, Teknologi Sejahtera',
      testi2Text: '"Tim yang sangat profesional dan responsif. Mereka tidak hanya memberikan teori, tetapi juga panduan implementasi yang praktis."',
      testi2Name: 'Dewi Kusuma',
      testi2Role: 'Direktur Operasional, Mitra Logistik',
      testi3Text: '"Kami menghargai transparansi dan kedalaman analisis mereka. Hasilnya terukur dan sesuai dengan ekspektasi manajemen."',
      testi3Name: 'Rizal Pratama',
      testi3Role: 'CFO, Investasi Nusantara',
      faqLabel: 'FAQ',
      faqTitle: 'Pertanyaan yang Sering Diajukan',
      faq1Q: 'Berapa lama proyek konsultasi biasanya berlangsung?',
      faq1A: 'Durasi bervariasi sesuai ruang lingkup. Proyek Starter biasanya memerlukan 2–4 minggu, sementara paket Growth berlangsung selama 3 bulan dengan evaluasi berkala.',
      faq2Q: 'Apakah layanan ini cocok untuk perusahaan kecil?',
      faq2A: 'Tentu. Kami menyesuaikan skala layanan agar sesuai dengan ukuran perusahaan, anggaran, dan prioritas strategis Anda.',
      faq3Q: 'Bagaimana cara memulai kerja sama?',
      faq3A: 'Anda dapat mengisi formulir kontak di bawah ini atau mengklik tombol WhatsApp. Tim kami akan menghubungi Anda untuk sesi diskusi awal tanpa biaya.',
      faq4Q: 'Apakah ada dukungan setelah proyek selesai?',
      faq4A: 'Ya. Kami menyediakan periode dukungan implementasi dan opsi retainer bulanan untuk memastikan hasil yang diharapkan tetap tercapai.',
      contactLabel: 'Kontak',
      contactTitle: 'Mari Berdiskusi',
      contactSubtitle: 'Tim kami siap membantu merencanakan langkah berikutnya untuk bisnis Anda.',
      contactAddressTitle: 'Alamat Kantor',
      contactPhoneTitle: 'Telepon & WhatsApp',
      contactEmailTitle: 'Email',
      contactHoursTitle: 'Jam Operasional',
      contactHours: 'Senin – Jumat: 08.00 – 17.00 WIB',
      formName: 'Nama Lengkap',
      errorName: 'Nama wajib diisi',
      formEmail: 'Email',
      errorEmail: 'Email tidak valid',
      formPhone: 'Nomor Telepon',
      formSubject: 'Subjek',
      subjectPlaceholder: 'Pilih topik',
      subjectConsult: 'Konsultasi Bisnis',
      subjectRisk: 'Manajemen Risiko',
      subjectDigital: 'Transformasi Digital',
      subjectOther: 'Lainnya',
      errorSubject: 'Pilih salah satu topik',
      formMessage: 'Pesan',
      errorMessage: 'Pesan minimal 10 karakter',
      formSubmit: 'Kirim Pesan',
      formNote: 'Pengiriman pesan memerlukan layanan backend. Saat ini formulir hanya melakukan validasi input.',
      formSuccessTitle: 'Terima kasih!',
      formSuccessText: 'Pesan Anda telah tervalidasi. Kami akan segera menghubungi Anda.',
      ctaTitle: 'Siap Mempercepat Pertumbuhan Bisnis Anda?',
      ctaDesc: 'Jadwalkan konsultasi awal bersama tim ahli kami dan temukan solusi terbaik untuk perusahaan Anda.',
      ctaButton: 'Chat WhatsApp Sekarang',
      footerDesc: 'Mitra konsultan bisnis dan solusi korporat profesional di Indonesia. Membangun pertumbuhan berkelanjutan sejak 2012.',
      footerNav: 'Navigasi',
      footerLegal: 'Legal',
      footerPrivacy: 'Kebijakan Privasi',
      footerTerms: 'Syarat dan Ketentuan',
      footerCopy: '© 2024 PT Kreasi Nusantara Mandiri. Hak cipta dilindungi.',
      footerCredit: 'Dibuat dengan Landing Page Proficient oleh VEBBEWEB.'
    },
    en: {
      skipLink: 'Skip to content',
      navHome: 'Home',
      navAbout: 'About',
      navServices: 'Services',
      navAdvantages: 'Advantages',
      navGallery: 'Gallery',
      navPricing: 'Pricing',
      navContact: 'Contact',
      heroEyebrow: 'Company Profile',
      heroTitle: 'Professional Solutions for Your Business Growth',
      heroDesc: 'We help companies formulate strategy, improve operations, and build a strong corporate image through experienced consulting services.',
      heroCtaPrimary: 'See Our Services',
      heroCtaSecondary: 'Contact Us',
      aboutLabel: 'About the Business',
      aboutTitle: 'Get to Know Our Company',
      aboutSubtitle: 'More than a decade building trust with corporate clients in Indonesia.',
      aboutP1: 'PT Kreasi Nusantara Mandiri was founded with a vision to become a strategic partner for companies seeking growth in competitive markets. We combine local insight with international standards to deliver measurable and sustainable solutions.',
      aboutP2: 'From business planning to operational transformation, our professional team is committed to understanding each client\'s unique needs and providing actionable recommendations.',
      statYears: 'Years of Experience',
      statClients: 'Corporate Clients',
      statSatisfaction: 'Satisfaction Rate',
      servicesLabel: 'Services & Products',
      servicesTitle: 'Professional Services for Corporations',
      servicesSubtitle: 'Services tailored to your company\'s needs.',
      service1Title: 'Business Consulting',
      service1Desc: 'In-depth analysis and strategic recommendations for growth planning, market expansion, and operational efficiency.',
      service2Title: 'Risk Management',
      service2Desc: 'Identify, assess, and mitigate operational and financial risks to ensure business continuity.',
      service3Title: 'Digital Transformation',
      service3Desc: 'Guidance on technology adoption, process automation, and developing your company\'s digital capabilities.',
      advantagesLabel: 'Business Advantages',
      advantagesTitle: 'Why Choose Us?',
      advantagesSubtitle: 'Differentiators that keep clients trusting us with their business.',
      adv1Title: 'Data-Driven Approach',
      adv1Desc: 'Every recommendation is based on data analysis, market research, and industry best practices.',
      adv2Title: 'Certified Expert Team',
      adv2Desc: 'Our consultants have cross-sector experience and international professional certifications.',
      adv3Title: 'Tailored Solutions',
      adv3Desc: 'No one-size-fits-all packages; we design solutions based on your specific challenges and goals.',
      adv4Title: 'Ongoing Support',
      adv4Desc: 'We continue to accompany implementation until the expected results are achieved.',
      galleryLabel: 'Gallery',
      galleryTitle: 'Moments and Our Work Environment',
      gallerySubtitle: 'Documentation of client activities, workspaces, and professional team collaboration.',
      pricingLabel: 'Packages and Pricing',
      pricingTitle: 'Service Options for Every Business Stage',
      pricingSubtitle: 'Transparent investment with no hidden costs.',
      plan1Name: 'Starter',
      plan1Feat1: 'Basic operational audit',
      plan1Feat2: 'Recommendation report',
      plan1Feat3: '1 presentation session',
      planBadge: 'Popular',
      plan2Name: 'Growth',
      plan2Feat1: '3-month strategy consulting',
      plan2Feat2: 'Transformation roadmap',
      plan2Feat3: 'Core team training',
      plan2Feat4: 'Monthly progress report',
      plan3Name: 'Enterprise',
      plan3Price: 'Custom',
      plan3Feat1: 'Dedicated support',
      plan3Feat2: 'Cross-division solutions',
      plan3Feat3: 'End-to-end implementation',
      pricingCta: 'Choose Package',
      testimonialsLabel: 'Testimonials',
      testimonialsTitle: 'What They Say About Us',
      testi1Text: '"KNM helped us redefine our market strategy. Within six months, sales increased significantly and operations became more efficient."',
      testi1Name: 'Andi Wijaya',
      testi1Role: 'CEO, Teknologi Sejahtera',
      testi2Text: '"A very professional and responsive team. They not only provide theory, but also practical implementation guidance."',
      testi2Name: 'Dewi Kusuma',
      testi2Role: 'Operations Director, Mitra Logistik',
      testi3Text: '"We appreciate their transparency and depth of analysis. The results are measurable and aligned with management expectations."',
      testi3Name: 'Rizal Pratama',
      testi3Role: 'CFO, Investasi Nusantara',
      faqLabel: 'FAQ',
      faqTitle: 'Frequently Asked Questions',
      faq1Q: 'How long does a consulting project usually take?',
      faq1A: 'Duration varies depending on scope. Starter projects typically take 2–4 weeks, while Growth packages run for 3 months with periodic evaluations.',
      faq2Q: 'Are these services suitable for small companies?',
      faq2A: 'Yes. We scale our services to match your company size, budget, and strategic priorities.',
      faq3Q: 'How do we start working together?',
      faq3A: 'Fill out the contact form below or click the WhatsApp button. Our team will reach out for a free initial discussion.',
      faq4Q: 'Is there support after the project is completed?',
      faq4A: 'Yes. We provide implementation support and monthly retainer options to ensure expected outcomes are sustained.',
      contactLabel: 'Contact',
      contactTitle: 'Let\'s Talk',
      contactSubtitle: 'Our team is ready to help plan the next step for your business.',
      contactAddressTitle: 'Office Address',
      contactPhoneTitle: 'Phone & WhatsApp',
      contactEmailTitle: 'Email',
      contactHoursTitle: 'Operating Hours',
      contactHours: 'Monday – Friday: 08.00 – 17.00 WIB',
      formName: 'Full Name',
      errorName: 'Name is required',
      formEmail: 'Email',
      errorEmail: 'Invalid email',
      formPhone: 'Phone Number',
      formSubject: 'Subject',
      subjectPlaceholder: 'Select a topic',
      subjectConsult: 'Business Consulting',
      subjectRisk: 'Risk Management',
      subjectDigital: 'Digital Transformation',
      subjectOther: 'Other',
      errorSubject: 'Please select a topic',
      formMessage: 'Message',
      errorMessage: 'Message must be at least 10 characters',
      formSubmit: 'Send Message',
      formNote: 'Message delivery requires a backend service. The form currently only validates input.',
      formSuccessTitle: 'Thank you!',
      formSuccessText: 'Your message has been validated. We will contact you shortly.',
      ctaTitle: 'Ready to Accelerate Your Business Growth?',
      ctaDesc: 'Schedule an initial consultation with our expert team and discover the best solution for your company.',
      ctaButton: 'Chat WhatsApp Now',
      footerDesc: 'A professional business consulting and corporate solutions partner in Indonesia. Building sustainable growth since 2012.',
      footerNav: 'Navigation',
      footerLegal: 'Legal',
      footerPrivacy: 'Privacy Policy',
      footerTerms: 'Terms and Conditions',
      footerCopy: '© 2024 PT Kreasi Nusantara Mandiri. All rights reserved.',
      footerCredit: 'Made with Landing Page Proficient by VEBBEWEB.'
    }
  };

  const defaultLang = 'id';
  let currentLang = defaultLang;

  function applyLanguage(lang) {
    const dict = translations[lang];
    if (!dict) return;
    document.documentElement.lang = lang === 'id' ? 'id' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          if (el.hasAttribute('placeholder')) el.placeholder = dict[key];
        } else if (el.tagName === 'OPTION') {
          el.textContent = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });
    document.querySelectorAll('.lang-switch .lang-flag').forEach(flag => {
      flag.classList.toggle('active', flag.textContent.trim().toLowerCase() === lang);
    });
    currentLang = lang;
    try { localStorage.setItem('knm-lang', lang); } catch (e) {}
  }

  function toggleLanguage() {
    applyLanguage(currentLang === 'id' ? 'en' : 'id');
  }

  // Initialize language
  try {
    const saved = localStorage.getItem('knm-lang');
    if (saved === 'en' || saved === 'id') currentLang = saved;
  } catch (e) {}
  applyLanguage(currentLang);

  document.getElementById('langSwitch').addEventListener('click', toggleLanguage);

  // ========================================================
  // 2. Sticky header + active nav on scroll
  // ========================================================
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.main-nav a, .mobile-menu a');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);

    let current = '';
    sections.forEach(sec => {
      const offset = sec.offsetTop - 120;
      if (y >= offset) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });

    const backTop = document.getElementById('backToTop');
    backTop.classList.toggle('visible', y > 500);
  }

  // ========================================================
  // 3. Mobile menu
  // ========================================================
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  function toggleMenu(forceClose) {
    const open = forceClose === true ? false : !mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    mobileToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  mobileToggle.addEventListener('click', () => toggleMenu());
  document.querySelectorAll('.mobile-menu a').forEach(a => {
    a.addEventListener('click', () => toggleMenu(true));
  });

  // ========================================================
  // 4. Scroll reveal animation
  // ========================================================
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // ========================================================
  // 5. Testimonial slider
  // ========================================================
  const slides = document.querySelectorAll('.slide');
  const dotsContainer = document.getElementById('testiDots');
  let currentSlide = 0;
  let slideInterval;

  slides.forEach((_, i) => {
    const btn = document.createElement('button');
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-label', `Testimonial ${i + 1}`);
    btn.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(btn);
  });
  const dots = dotsContainer.querySelectorAll('button');

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
    resetSlideTimer();
  }

  function resetSlideTimer() {
    clearInterval(slideInterval);
    slideInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);
  }

  document.getElementById('prevTesti').addEventListener('click', () => goToSlide(currentSlide - 1));
  document.getElementById('nextTesti').addEventListener('click', () => goToSlide(currentSlide + 1));
  if (slides.length) goToSlide(0);

  // ========================================================
  // 6. Lightbox gallery
  // ========================================================
  const galleryItems = document.querySelectorAll('.gallery-item img');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImage');
  let lightboxIndex = 0;

  function openLightbox(index) {
    lightboxIndex = index;
    const img = galleryItems[index];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
  }

  function moveLightbox(dir) {
    lightboxIndex = (lightboxIndex + dir + galleryItems.length) % galleryItems.length;
    const img = galleryItems[lightboxIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
  }

  document.querySelectorAll('.gallery-item').forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
  });
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev').addEventListener('click', (e) => { e.stopPropagation(); moveLightbox(-1); });
  document.getElementById('lightboxNext').addEventListener('click', (e) => { e.stopPropagation(); moveLightbox(1); });
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') moveLightbox(-1);
    if (e.key === 'ArrowRight') moveLightbox(1);
  });

  // ========================================================
  // 7. Contact form validation
  // ========================================================
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;
    const fields = [
      { id: 'name', test: v => v.trim().length > 0 },
      { id: 'email', test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
      { id: 'subject', test: v => v.trim().length > 0 },
      { id: 'message', test: v => v.trim().length >= 10 }
    ];

    fields.forEach(f => {
      const el = document.getElementById(f.id);
      const group = el.closest('.form-group');
      const ok = f.test(el.value);
      group.classList.toggle('invalid', !ok);
      valid = valid && ok;
    });

    if (valid) {
      form.style.display = 'none';
      formSuccess.style.display = 'block';
      form.reset();
    } else {
      const firstInvalid = form.querySelector('.form-group.invalid input, .form-group.invalid select, .form-group.invalid textarea');
      if (firstInvalid) firstInvalid.focus();
    }
  });

  ['input', 'change'].forEach(evt => {
    form.querySelectorAll('input, select, textarea').forEach(input => {
      input.addEventListener(evt, () => {
        input.closest('.form-group').classList.remove('invalid');
      });
    });
  });

  // ========================================================
  // 8. Smooth scroll polyfill-ish behavior + events
  // ========================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerOffset = header.offsetHeight + 16;
        const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // Global listeners
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024 && mobileMenu.classList.contains('open')) toggleMenu(true);
  });
  onScroll();
})();
