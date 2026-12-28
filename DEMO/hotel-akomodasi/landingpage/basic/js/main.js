(function () {
  'use strict';

  /* ===== Translations ===== */
  var T = {
    id: {
      nav_label:'Navigasi utama', menu_btn:'Menu', wa_label:'Hubungi via WhatsApp',
      nav_about:'Tentang', nav_rooms:'Kamar', nav_why:'Keunggulan', nav_gallery:'Galeri', nav_contact:'Kontak',
      hero_kicker:'Kuta, Bali · 5 menit dari pantai',
      hero_title:'Menginap tenang, sepelemparan batu dari ombak Kuta',
      hero_desc:'Kamar bersih, kolam renang, dan sarapan hangat dengan pelayanan khas Bali. Pesan langsung tanpa perantara.',
      cta_book:'Pesan via WhatsApp', cta_rooms:'Lihat kamar',
      about_title:'Penginapan keluarga yang dikelola dengan hati',
      about_p1:'Segara Residence berdiri sejak 2012 sebagai penginapan kecil milik keluarga di Kuta. Kami menjaga jumlah kamar tetap terbatas agar setiap tamu dilayani dengan perhatian.',
      about_p2:'Dari tamu yang datang untuk berselancar hingga keluarga yang berlibur panjang, kami ingin Anda pulang dengan tidur yang cukup dan cerita yang baik.',
      fact_rooms:'kamar', fact_beach:'ke pantai', fact_years:'melayani tamu',
      rooms_title:'Kamar dan fasilitas',
      rooms_lead:'Pilih tipe kamar yang sesuai dengan rombongan Anda. Hubungi kami untuk tarif terbaru dan ketersediaan.',
      room1_t:'Deluxe Room', room1_d:'Kamar 28 m² untuk 2 tamu dengan AC, TV, dan balkon menghadap taman.',
      room2_t:'Family Suite', room2_d:'Dua tempat tidur dan ruang duduk untuk hingga 4 tamu. Cocok untuk keluarga.',
      room3_t:'Pool Villa', room3_d:'Akses langsung ke kolam renang pribadi, dapur kecil, dan area makan terbuka.',
      am1:'Kolam renang', am2:'Sarapan harian', am3:'Wi-Fi cepat', am4:'Antar-jemput bandara', am5:'Resepsionis 24 jam', am6:'Sewa motor & tur',
      why_title:'Alasan tamu kembali menginap',
      why1_t:'Lokasi strategis', why1_d:'Jalan kaki ke pantai, kafe, dan pusat oleh-oleh Kuta.',
      why2_t:'Harga langsung, jelas', why2_d:'Tanpa biaya tersembunyi. Pesan lewat WhatsApp dan dapatkan konfirmasi cepat.',
      why3_t:'Bersih dan tenang', why3_d:'Kamar dibersihkan setiap hari, dengan jam tenang mulai pukul 22.00.',
      why4_t:'Staf ramah, dua bahasa', why4_d:'Tim kami melayani dalam bahasa Indonesia dan Inggris.',
      gal_title:'Galeri', gal_lead:'Sekilas suasana kamar, kolam, dan area bersantai kami.',
      ct_title:'Rencanakan menginap Anda',
      ct_lead:'Kirim tanggal check-in dan jumlah tamu. Kami balas dalam beberapa menit pada jam kerja.',
      ct_addr_l:'Alamat', ct_addr:'Jl. Pantai Kuta No. 88, Kuta, Badung, Bali 80361', ct_time_l:'Check-in / Check-out',
      foot_tag:'Hotel & penginapan di Kuta, Bali.', foot_top:'Ke atas', foot_rights:'Hak cipta dilindungi.',
      alt_hero:'Kolam renang hotel dengan kursi santai di bawah langit cerah',
      alt_about:'Bangunan hotel dengan balkon dan taman tropis',
      alt_rooms:'Kamar hotel dengan tempat tidur besar dan linen putih',
      alt_why:'Kolam renang resort dikelilingi pepohonan tropis',
      alt_g1:'Kolam renang dan kursi santai', alt_g2:'Kolam renang dengan pohon kelapa', alt_g3:'Kamar hotel dengan pencahayaan hangat',
      alt_g4:'Tempat tidur dengan linen putih', alt_g5:'Tampak depan hotel', alt_g6:'Area kolam renang resort',
      wa_text:'Halo Segara Residence, saya ingin memesan kamar.',
      title:'Segara Residence – Hotel & Penginapan di Kuta, Bali',
      desc:'Segara Residence: hotel nyaman dekat pantai Kuta, Bali. Kamar bersih, kolam renang, sarapan, dan layanan ramah. Pesan langsung via WhatsApp.'
    },
    en: {
      nav_label:'Main navigation', menu_btn:'Menu', wa_label:'Contact via WhatsApp',
      nav_about:'About', nav_rooms:'Rooms', nav_why:'Why us', nav_gallery:'Gallery', nav_contact:'Contact',
      hero_kicker:'Kuta, Bali · 5 minutes from the beach',
      hero_title:'A quiet stay, a stone’s throw from the Kuta waves',
      hero_desc:'Clean rooms, a swimming pool, and a warm breakfast with true Balinese hospitality. Book direct, no middleman.',
      cta_book:'Book on WhatsApp', cta_rooms:'View rooms',
      about_title:'A family stay, run with heart',
      about_p1:'Segara Residence opened in 2012 as a small family-owned guesthouse in Kuta. We keep the room count low so every guest gets real attention.',
      about_p2:'From surfers to families on long holidays, we want you to leave well rested and with good stories to tell.',
      fact_rooms:'rooms', fact_beach:'to the beach', fact_years:'hosting guests',
      rooms_title:'Rooms and facilities',
      rooms_lead:'Choose the room type that fits your group. Contact us for current rates and availability.',
      room1_t:'Deluxe Room', room1_d:'A 28 m² room for 2 guests with A/C, TV, and a balcony over the garden.',
      room2_t:'Family Suite', room2_d:'Two beds and a living area for up to 4 guests. Great for families.',
      room3_t:'Pool Villa', room3_d:'Direct access to a private pool, a small kitchen, and an open-air dining area.',
      am1:'Swimming pool', am2:'Daily breakfast', am3:'Fast Wi-Fi', am4:'Airport transfer', am5:'24-hour reception', am6:'Scooter rental & tours',
      why_title:'Why guests come back',
      why1_t:'Prime location', why1_d:'Walk to the beach, cafés, and Kuta’s souvenir shops.',
      why2_t:'Direct, clear pricing', why2_d:'No hidden fees. Book on WhatsApp and get a quick confirmation.',
      why3_t:'Clean and calm', why3_d:'Rooms are cleaned daily, with quiet hours from 10 PM.',
      why4_t:'Friendly bilingual staff', why4_d:'Our team serves you in both Indonesian and English.',
      gal_title:'Gallery', gal_lead:'A glimpse of our rooms, pool, and lounging areas.',
      ct_title:'Plan your stay',
      ct_lead:'Send your check-in date and number of guests. We reply within minutes during working hours.',
      ct_addr_l:'Address', ct_addr:'Jl. Pantai Kuta No. 88, Kuta, Badung, Bali 80361', ct_time_l:'Check-in / Check-out',
      foot_tag:'Hotel & guesthouse in Kuta, Bali.', foot_top:'Back to top', foot_rights:'All rights reserved.',
      alt_hero:'Hotel swimming pool with lounge chairs under a clear sky',
      alt_about:'Hotel building with balconies and a tropical garden',
      alt_rooms:'Hotel room with a large bed and white linen',
      alt_why:'Resort swimming pool surrounded by tropical trees',
      alt_g1:'Swimming pool and lounge chairs', alt_g2:'Swimming pool with coconut palms', alt_g3:'Hotel room with warm lighting',
      alt_g4:'Bed with white linen', alt_g5:'Hotel front view', alt_g6:'Resort pool area',
      wa_text:'Hello Segara Residence, I would like to book a room.',
      title:'Segara Residence – Hotel & Guesthouse in Kuta, Bali',
      desc:'Segara Residence: a comfortable hotel near Kuta beach, Bali. Clean rooms, swimming pool, breakfast, and friendly service. Book direct on WhatsApp.'
    }
  };

  var doc = document, root = doc.documentElement, body = doc.body;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WA = '6281200000000';

  /* ===== Language ===== */
  function setLang(lang, save) {
    var d = T[lang] || T.id;
    root.lang = lang;
    doc.title = d.title;
    var md = doc.querySelector('meta[name="description"]'); if (md) md.content = d.desc;
    var ogt = doc.querySelector('meta[property="og:title"]'); if (ogt) ogt.content = d.title;
    var ogl = doc.querySelector('meta[property="og:locale"]'); if (ogl) ogl.content = lang === 'en' ? 'en_US' : 'id_ID';
    doc.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n'); if (d[k] != null) el.textContent = d[k];
    });
    doc.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-alt'); if (d[k] != null) el.alt = d[k];
    });
    doc.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':'); if (d[p[1]] != null) el.setAttribute(p[0], d[p[1]]);
      });
    });
    var msg = encodeURIComponent(d.wa_text);
    doc.querySelectorAll('[data-wa]').forEach(function (a) {
      if (a.getAttribute('href').indexOf('?text=') > -1 || a.classList.contains('wa-float') || a.classList.contains('btn')) {
        a.href = 'https://wa.me/' + WA + '?text=' + msg;
      }
    });
    doc.querySelectorAll('.lang button').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (save) { try { localStorage.setItem('segara_lang', lang); } catch (e) {} }
  }
  var saved = 'id';
  try { saved = localStorage.getItem('segara_lang') || 'id'; } catch (e) {}
  if (!T[saved]) saved = 'id';
  setLang(saved, false);
  doc.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang'), true); });
  });

  /* ===== Mobile menu ===== */
  var header = doc.querySelector('.site-header'), nav = doc.getElementById('nav'), burger = doc.getElementById('burger');
  function closeMenu() { nav.classList.remove('open'); header.classList.remove('menu-open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var open = !nav.classList.contains('open');
    nav.classList.toggle('open', open); header.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', function () { if (window.innerWidth > 900) closeMenu(); });

  /* ===== Smooth page-to-page scroll (eased) ===== */
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  var raf = null;
  function scrollToY(y, dur) {
    if (raf) cancelAnimationFrame(raf);
    if (reduce) { window.scrollTo(0, y); return; }
    var start = window.pageYOffset, dist = y - start, t0 = null;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      window.scrollTo(0, start + dist * ease(p));
      if (p < 1) raf = requestAnimationFrame(step); else raf = null;
    }
    raf = requestAnimationFrame(step);
  }
  ['wheel', 'touchstart', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, function () { if (raf) { cancelAnimationFrame(raf); raf = null; } }, { passive: true });
  });
  doc.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href').slice(1); var target = id ? doc.getElementById(id) : null;
      if (!target) return;
      e.preventDefault(); closeMenu();
      var y = id === 'beranda' ? 0 : target.getBoundingClientRect().top + window.pageYOffset - (header.offsetHeight - 1);
      var dur = Math.min(1300, Math.max(700, Math.abs(y - window.pageYOffset) * .6));
      scrollToY(y, dur);
      if (history.replaceState) history.replaceState(null, '', '#' + id);
    });
  });

  /* ===== Header state, active link, reveal ===== */
  function onScroll() { header.classList.toggle('solid', window.pageYOffset > 40); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  var links = {}; doc.querySelectorAll('.nav>a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) {
          Object.keys(links).forEach(function (k) { links[k].classList.toggle('active', k === en.target.id); });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    doc.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });

    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    doc.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    doc.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }

  /* ===== Image fallback (keeps layout if a photo fails to load) ===== */
  doc.querySelectorAll('img').forEach(function (img) {
    function hide() { img.style.visibility = 'hidden'; }
    img.addEventListener('error', hide);
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) hide();
  });

  var y = doc.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

  /* ===== Page-load fade-in ===== */
  window.requestAnimationFrame(function () { body.classList.add('ready'); });
})();
