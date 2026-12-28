(() => {
  const body = document.body;
  const nav = document.querySelector('.main-nav');
  const menuToggle = document.querySelector('.menu-toggle');
  const langButton = document.querySelector('.lang-switch');
  let language = 'id';

  function setLanguage(lang) {
    language = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-id][data-en]').forEach(el => {
      el.innerHTML = el.dataset[lang];
    });
    document.querySelectorAll('[data-placeholder-id][data-placeholder-en]').forEach(el => {
      el.placeholder = lang === 'id' ? el.dataset.placeholderId : el.dataset.placeholderEn;
    });
    document.querySelector('.lang-id').classList.toggle('active', lang === 'id');
    document.querySelector('.lang-en').classList.toggle('active', lang === 'en');
    langButton.setAttribute('aria-label', lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia');
    menuToggle.setAttribute('aria-label', lang === 'id' ? 'Buka navigasi' : 'Open navigation');
    document.querySelector('.form-error').textContent = '';
  }
  langButton.addEventListener('click', () => setLanguage(language === 'id' ? 'en' : 'id'));

  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
    body.classList.toggle('menu-open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open'); body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  // Reveal sections as they enter the viewport.
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Menu category tabs.
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(item => {
        item.classList.toggle('active', item === btn);
        item.setAttribute('aria-selected', String(item === btn));
      });
      const filter = btn.dataset.filter;
      document.querySelectorAll('.menu-card').forEach(card => {
        card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter);
      });
    });
  });

  // Testimonial slider.
  const slides = [...document.querySelectorAll('.review-slide')];
  let currentSlide = 0;
  const count = document.querySelector('.slider-count');
  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === currentSlide));
    count.innerHTML = `${String(currentSlide + 1).padStart(2, '0')} <i>/</i> ${String(slides.length).padStart(2, '0')}`;
  }
  document.querySelector('.slider-prev').addEventListener('click', () => showSlide(currentSlide - 1));
  document.querySelector('.slider-next').addEventListener('click', () => showSlide(currentSlide + 1));

  // Accessible image lightbox.
  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = lightbox.querySelector('img');
  let lastFocused = null;
  document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
    lastFocused = item; lightboxImage.src = item.dataset.full;
    lightboxImage.alt = item.querySelector('img').alt;
    lightbox.classList.add('open'); body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox-close').focus();
  }));
  function closeLightbox() {
    lightbox.classList.remove('open'); body.style.overflow = '';
    lightboxImage.src = ''; if (lastFocused) lastFocused.focus();
  }
  lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox(); });

  // Contact form validates input and hands off to WhatsApp (no backend required).
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const date = String(data.get('date') || '').trim();
    const guests = String(data.get('guests') || '').trim();
    const error = document.querySelector('.form-error');
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (name.length < 2 || !validEmail || !date || !guests) {
      error.textContent = language === 'id'
        ? 'Periksa kembali nama, email, tanggal kunjungan, dan jumlah tamu.'
        : 'Please check your name, email, visit date, and guest count.';
      return;
    }
    const message = language === 'id'
      ? `Halo Sore & Seduh, saya ingin mengajukan reservasi.\nNama: ${name}\nEmail: ${email}\nTanggal: ${date}\nJumlah tamu: ${guests}\nCatatan: ${data.get('message') || '-'}`
      : `Hello Sore & Seduh, I'd like to request a reservation.\nName: ${name}\nEmail: ${email}\nDate: ${date}\nGuests: ${guests}\nNote: ${data.get('message') || '-'}`;
    const phone = '6281234567890'; // Replace with the restaurant's active WhatsApp number.
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    error.textContent = language === 'id' ? 'WhatsApp terbuka. Silakan kirim pesan untuk mengajukan reservasi.' : 'WhatsApp opened. Send the message to request your reservation.';
  });

  // Back-to-top control.
  const backTop = document.querySelector('.back-top');
  window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 550), { passive: true });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.getElementById('year').textContent = new Date().getFullYear();

  setLanguage('id');
})();