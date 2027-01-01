(function () {
  const CONFIG = { whatsappNumber: '6281234567890' };

  const PHOTOS = [
    { code: 'KT-01', src: 'assets/images/kt-01-hero.webp', cap: { id: 'Ruang seduh utama & bar espresso lantai dasar', en: 'Main brew hall & espresso bar' } },
    { code: 'KT-02', src: 'assets/images/kt-02-espresso.webp', cap: { id: 'Latte panas & iced citrus espresso tonic', en: 'Signature hot latte & iced citrus tonic' } },
    { code: 'KT-03', src: 'assets/images/kt-03-plate.webp', cap: { id: 'Sourdough Tartine Alpukat & Ricotta', en: 'Avocado & Ricotta Sourdough Tartine' } },
    { code: 'KT-04', src: 'assets/images/kt-04-courtyard.webp', cap: { id: 'Paviliun taman kaca untuk brunch & kelompok', en: 'Glass-roof courtyard terrace' } },
    { code: 'KT-05', src: 'assets/images/kt-05-roast.webp', cap: { id: 'Penyangraian batch kecil mingguan', en: 'Weekly small-batch coffee roasting' } },
    { code: 'KT-06', src: 'assets/images/kt-06-catering.webp', cap: { id: 'Set meja kopi & sajian acara privat', en: 'Private event coffee & grazing table' } },
  ];

  const STORY = {
    story: { t: { id: 'Lahir dari Kebun Lokal, Disajikan di Tengah Kota', en: 'Grown Locally, Poured in the City' }, b: { id: 'Kopi Tumbuh adalah demo restoran & kafe yang merayakan panen petani Indonesia bersama dapur harian segar dan penyangraian mingguan.', en: 'Kopi Tumbuh is a demo specialty cafe & all-day kitchen celebrating Indonesian harvests with weekly small-batch roasting.' } },
    vision: { t: { id: 'Kualitas Transparan Tanpa Jarak', en: 'Approachable Craft Without Pretense' }, b: { id: 'Visi kami menjadi ruang singgah harian tepercaya dengan harga pantas bagi petani, masakan jujur, dan pelayanan hangat.', en: 'Our vision is a dependable daily gathering space built on fair sourcing, honest food, and warm table care.' } },
    craft: { t: { id: 'Musiman, Segar & Terlacak', en: 'Seasonal, Fresh & Traceable' }, b: { id: 'Bermitra dengan koperasi kopi Gayo, Kintamani, dan Toraja serta toko roti ragi alami lokal (data ilustrasi).', en: 'Partnering with Gayo, Kintamani, and Toraja growers plus neighborhood sourdough bakers (illustrative).' } },
  };

  const DRINKS = {
    espresso: [
      { n: 'Iced Citrus Espresso Tonic', s: '280 ml · Dingin', p: 'Rp38.000*' },
      { n: 'Es Kopi Susu Tumbuh', s: '300 ml · Dingin', p: 'Rp32.000*' },
      { n: 'Flat White / Cappuccino', s: '180 ml · Panas', p: 'Rp34.000*' },
      { n: 'Oat Milk Latte', s: '240 ml · Panas / Es', p: 'Rp42.000*' },
    ],
    filter: [
      { n: 'Aceh Gayo Washed (V60)', s: '220 ml · Panas / Es', p: 'Rp38.000*' },
      { n: 'Bali Kintamani Natural', s: '220 ml · Panas / Es', p: 'Rp40.000*' },
      { n: 'Toraja Sapan Honey', s: '220 ml · Panas', p: 'Rp40.000*' },
      { n: 'Slow Cold Brew Carafe', s: '500 ml · Dingin', p: 'Rp62.000*' },
    ],
    noncoffee: [
      { n: 'Kyoto Ceremonial Matcha', s: '240 ml · Panas / Es', p: 'Rp42.000*' },
      { n: 'Cold Brew Lychee Tea', s: '300 ml · Dingin', p: 'Rp32.000*' },
      { n: 'Dark Single-Origin Cacao', s: '240 ml · Panas / Es', p: 'Rp38.000*' },
      { n: 'Lemon Ginger Sparkler', s: '300 ml · Dingin', p: 'Rp30.000*' },
    ],
  };

  const SPACES = {
    bar: { img: PHOTOS[0].src, meta: '54 kursi · Enerjik', t: { id: 'Bar Utama', en: 'Main Bar' }, d: { id: 'Langit-langit tinggi dengan dinding slate sejuk dan stop kontak di sepanjang meja.', en: 'High-ceiling slate hall with outlets along communal benches.' } },
    court: { img: PHOTOS[3].src, meta: '46 kursi · Terang', t: { id: 'Taman Kaca', en: 'Glass Courtyard' }, d: { id: 'Paviliun beratap kaca berlapis tanaman hijau untuk brunch atau makan siang kelompok.', en: 'Daylight glass pavilion lined with lush ferns for group brunches.' } },
    priv: { img: PHOTOS[5].src, meta: '20 kursi · Tenang', t: { id: 'Ruang Privat', en: 'Private Room' }, d: { id: 'Ruang tertutup ber-AC dengan layar presentasi dan layanan coffee break.', en: 'Enclosed room with display screen and barista coffee-break service.' } },
  };

  const FOOD_DETAILS = {
    'tartine': { img: PHOTOS[2].src, code: 'FD-01 · Rp58.000*', n: { id: 'Sourdough Tartine Alpukat & Ricotta', en: 'Avocado & Ricotta Sourdough Tartine' }, d: { id: 'Porsi 210g · Alergen: Gluten, Susu, Telur · Pedas ringan · Pairing: Iced Citrus Espresso Tonic.', en: '210g serving · Allergens: Gluten, Dairy, Egg · Mild spice · Pairing: Iced Citrus Espresso Tonic.' } },
    'sei': { img: PHOTOS[0].src, code: 'FD-02 · Rp74.000*', n: { id: 'Nasi Sambal Matah Sei Sapi', en: 'Smoked Beef & Sambal Matah Bowl' }, d: { id: 'Porsi 320g · Alergen: Telur, Kedelai · Pedas sedang · Pairing: Cold Brew Lychee Tea.', en: '320g bowl · Allergens: Egg, Soy · Medium spice · Pairing: Cold Brew Lychee Tea.' } },
    'pasta': { img: PHOTOS[2].src, code: 'FD-03 · Rp68.000*', n: { id: 'Rigatoni Jamur Panggang', en: 'Roasted Mushroom Rigatoni' }, d: { id: 'Porsi 290g · Alergen: Gluten, Susu · Tidak pedas · Pairing: House Cappuccino.', en: '290g plate · Allergens: Gluten, Dairy · Non-spicy · Pairing: House Cappuccino.' } },
    'croissant': { img: PHOTOS[5].src, code: 'FD-04 · Rp34.000*', n: { id: 'Croissant Mentega & Berry', en: 'Butter Croissant & Berry' }, d: { id: 'Porsi 95g · Alergen: Gluten, Susu, Telur · Manis lembut · Pairing: V60 Kintamani.', en: '95g piece · Allergens: Gluten, Dairy, Egg · Sweet · Pairing: V60 Kintamani.' } },
  };

  const REVIEWS = [
    { q: { id: '“Espresso citrus tonic-nya seimbang banget dan area taman kaca bikin rapat pagi terasa santai tapi fokus.”', en: '“The citrus espresso tonic is balanced and the glass courtyard makes morning meetings effortless.”' }, n: 'Dina Larasati', r: { id: 'Pelanggan Tetap (Contoh)', en: 'Regular Guest (Sample)' } },
    { q: { id: '“Sourdough tartine dan sei sapi sambal matah jadi alasan tim kami sering makan siang bersama di sini.”', en: '“The tartine and smoked beef bowl keep our whole team coming back for lunches.”' }, n: 'Arif Rahman', r: { id: 'Klien Catering (Contoh)', en: 'Catering Client (Sample)' } },
    { q: { id: '“Mobile espresso bar untuk peluncuran produk kami rapi, cepat, dan semua tamu puas.”', en: '“Fast setup, warm baristas, and spotless pop-up espresso bar at our launch event.”' }, n: 'Clarissa Wijaya', r: { id: 'Event Producer (Contoh)', en: 'Event Producer (Sample)' } },
  ];

  let lang = localStorage.getItem('kt_lang') === 'en' ? 'en' : 'id';
  let storyKey = 'story';
  let drinkKey = 'espresso';
  let spaceKey = 'bar';
  let revIdx = 0;
  let lbIdx = 0;

  function renderStory() {
    const s = STORY[storyKey];
    document.getElementById('story-title').textContent = s.t[lang];
    document.getElementById('story-body').textContent = s.b[lang];
  }
  function renderDrinks() {
    const ul = document.getElementById('drink-list');
    ul.innerHTML = DRINKS[drinkKey].map((d) => `<li><div><strong>${d.n}</strong><br><span class="mono" style="font-size:11px;color:#526270">${d.s}</span></div><strong class="mono" style="font-size:14px">${d.p}</strong></li>`).join('');
  }
  function renderSpace() {
    const sp = SPACES[spaceKey];
    document.getElementById('sp-img').src = sp.img;
    document.getElementById('sp-meta').textContent = sp.meta;
    document.getElementById('sp-title').textContent = sp.t[lang];
    document.getElementById('sp-desc').textContent = sp.d[lang];
  }
  function renderReview() {
    const r = REVIEWS[revIdx];
    document.getElementById('rev-q').textContent = r.q[lang];
    document.getElementById('rev-n').textContent = r.n;
    document.getElementById('rev-r').textContent = r.r[lang];
    document.getElementById('rev-idx').textContent = `0${revIdx + 1} / 0${REVIEWS.length}`;
  }
  function applyLang(next) {
    lang = next;
    localStorage.setItem('kt_lang', lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-id]').forEach((el) => { el.textContent = el.getAttribute('data-' + lang) || el.textContent; });
    document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b.getAttribute('data-lang') === lang));
    renderStory(); renderDrinks(); renderSpace(); renderReview();
  }

  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => applyLang(b.getAttribute('data-lang'))));
  document.querySelectorAll('[data-story]').forEach((b) => b.addEventListener('click', () => { storyKey = b.getAttribute('data-story'); document.querySelectorAll('[data-story]').forEach((x) => x.classList.toggle('active', x === b)); renderStory(); }));
  document.querySelectorAll('[data-drink]').forEach((b) => b.addEventListener('click', () => { drinkKey = b.getAttribute('data-drink'); document.querySelectorAll('[data-drink]').forEach((x) => x.classList.toggle('active', x === b)); renderDrinks(); }));
  document.querySelectorAll('[data-space]').forEach((b) => b.addEventListener('click', () => { spaceKey = b.getAttribute('data-space'); document.querySelectorAll('[data-space]').forEach((x) => x.classList.toggle('active', x === b)); renderSpace(); }));

  // Food filter
  document.querySelectorAll('[data-ff]').forEach((b) => b.addEventListener('click', () => {
    const val = b.getAttribute('data-ff');
    document.querySelectorAll('[data-ff]').forEach((x) => x.classList.toggle('active', x === b));
    document.querySelectorAll('[data-fc]').forEach((c) => { c.style.display = val === 'all' || c.getAttribute('data-fc') === val ? '' : 'none'; });
  }));

  // Reviews
  document.getElementById('rev-prev').addEventListener('click', () => { revIdx = (revIdx - 1 + REVIEWS.length) % REVIEWS.length; renderReview(); });
  document.getElementById('rev-next').addEventListener('click', () => { revIdx = (revIdx + 1) % REVIEWS.length; renderReview(); });

  // FAQ
  document.querySelectorAll('.faq-q').forEach((btn) => btn.addEventListener('click', () => {
    const open = btn.closest('.faq-item').classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  }));

  // Drawer
  const drawer = document.getElementById('kt-drawer');
  // Tutup menu setiap kali lebar layar berubah
  let lastWidth = window.innerWidth;
  window.addEventListener('resize', () => {
    if (window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    drawer.classList.remove('open');
  });
  document.getElementById('open-drawer').addEventListener('click', () => drawer.classList.add('open'));
  document.getElementById('close-drawer').addEventListener('click', () => drawer.classList.remove('open'));
  drawer.addEventListener('click', (e) => { if (e.target === drawer) drawer.classList.remove('open'); });
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => drawer.classList.remove('open')));

  // Lightbox
  const lb = document.getElementById('kt-lb');
  function showLb(i) {
    lbIdx = (i + PHOTOS.length) % PHOTOS.length;
    const p = PHOTOS[lbIdx];
    document.getElementById('lb-img').src = p.src;
    document.getElementById('lb-meta').textContent = `${p.code} · 0${lbIdx + 1} / 0${PHOTOS.length}`;
    document.getElementById('lb-cap').textContent = p.cap[lang];
    lb.classList.add('open');
  }
  document.querySelectorAll('[data-lb]').forEach((el) => el.addEventListener('click', () => showLb(Number(el.getAttribute('data-lb')))));
  document.getElementById('lb-close').addEventListener('click', () => lb.classList.remove('open'));
  document.getElementById('lb-prev').addEventListener('click', () => showLb(lbIdx - 1));
  document.getElementById('lb-next').addEventListener('click', () => showLb(lbIdx + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.classList.remove('open'); });

  // Dish detail modal
  const dm = document.getElementById('kt-dm');
  document.querySelectorAll('[data-dish]').forEach((btn) => btn.addEventListener('click', () => {
    const f = FOOD_DETAILS[btn.getAttribute('data-dish')];
    if (!f) return;
    document.getElementById('dm-code').textContent = f.code;
    document.getElementById('dm-body').innerHTML = `<img src="${f.img}" alt="${f.n[lang]}" style="width:100%;aspect-ratio:16/9;object-fit:cover;margin-bottom:16px"><h3 class="display" style="font-size:32px">${f.n[lang]}</h3><p style="margin-top:8px;font-size:14px;color:#526270">${f.d[lang]}</p>`;
    dm.classList.add('open');
  }));
  document.getElementById('dm-close').addEventListener('click', () => dm.classList.remove('open'));
  dm.addEventListener('click', (e) => { if (e.target === dm) dm.classList.remove('open'); });

  // Video click-to-load
  document.querySelectorAll('[data-load-video]').forEach((btn) => btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-load-video');
    btn.closest('.vid-slot').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" style="width:100%;height:100%;border:0" allowfullscreen></iframe>`;
  }));

  // Reservation Form
  document.getElementById('res-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('r-name').value.trim();
    const phone = document.getElementById('r-phone').value.trim();
    const date = document.getElementById('r-date').value;
    const area = document.getElementById('r-area').value;
    const guests = document.getElementById('r-guests').value;
    const ok = name.length >= 2 && phone.replace(/\D/g, '').length >= 9 && Boolean(date);
    document.getElementById('r-err').classList.toggle('show', !ok);
    if (!ok) return;
    const txt = `Halo Kopi Tumbuh, permintaan reservasi meja:\n- Nama: ${name}\n- WA: ${phone}\n- Tanggal: ${date}\n- Area: ${area}\n- Tamu: ${guests}`;
    document.getElementById('r-pre').textContent = txt;
    document.getElementById('r-wa').href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(txt)}`;
    document.getElementById('r-ok').classList.add('show');
  });

  // Quick Contact Form
  document.getElementById('c-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('c-name').value.trim();
    const email = document.getElementById('c-email').value.trim();
    const msg = document.getElementById('c-msg').value.trim();
    const ok = name.length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && msg.length >= 8;
    document.getElementById('c-err').classList.toggle('show', !ok);
    if (!ok) return;
    window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(`Halo Kopi Tumbuh,\nNama: ${name}\nEmail: ${email}\nPesan: ${msg}`)}`, '_blank', 'noopener');
  });

  // Keys + Scroll Spy + Reveal + Top
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { lb.classList.remove('open'); dm.classList.remove('open'); drawer.classList.remove('open'); }
    if (lb.classList.contains('open')) { if (e.key === 'ArrowRight') showLb(lbIdx + 1); if (e.key === 'ArrowLeft') showLb(lbIdx - 1); }
  });
  const topBtn = document.getElementById('kt-top');
  window.addEventListener('scroll', () => topBtn.classList.toggle('show', window.scrollY > 560), { passive: true });
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  document.getElementById('ft-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const revObs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visible'); revObs.unobserve(en.target); } }), { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((el) => revObs.observe(el));

  const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) {
      document.querySelectorAll('.rail-nav a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    }
  }), { rootMargin: '-25% 0px -60% 0px' });
  document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s));

  applyLang(lang);
})();
