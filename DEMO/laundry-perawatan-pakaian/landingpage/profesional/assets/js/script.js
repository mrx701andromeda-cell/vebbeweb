(function () {
  'use strict';

  var WA_BUSINESS = '6281234567890';
  var state = {
    lang: 'id',
    category: 'all',
    priceTab: 'kiloan',
    express: false,
    pickup: true,
    reviewIdx: 0,
    lightboxIdx: 0,
    estimateSummary: ''
  };

  var services = [
    { id: 'kiloan-reguler', cat: 'kiloan', name: { id: 'Cuci Lipat Kiloan', en: 'Everyday Wash & Fold' }, price: 9000, unit: { id: 'kg', en: 'kg' }, min: 3, time: { id: '2 hari kerja', en: '2 working days' }, img: 'assets/images/hero-folded-linen.webp', desc: { id: 'Satu mesin khusus per nota, deterjen lembut, lipat rapi.', en: 'Dedicated washer per order, gentle detergent, crisp folding.' } },
    { id: 'kiloan-setrika', cat: 'kiloan', name: { id: 'Cuci + Setrika Uap', en: 'Wash & Steam Press' }, price: 12000, unit: { id: 'kg', en: 'kg' }, min: 3, time: { id: '2 hari kerja', en: '2 working days' }, img: 'assets/images/steam-press.webp', desc: { id: 'Hasil bebas kusut dan siap langsung masuk lemari harian Anda.', en: 'Wrinkle-free finish ready to go straight into your wardrobe.' } },
    { id: 'satuan-kemeja-jas', cat: 'satuan', name: { id: 'Perawatan Kemeja & Blazer', en: 'Shirt & Blazer Care' }, price: 28000, unit: { id: 'pcs', en: 'pc' }, min: 1, time: { id: '2-3 hari kerja', en: '2-3 working days' }, img: 'assets/images/delicate-knit.webp', desc: { id: 'Dry/wet cleaning presisi untuk katun halus, wol, dan linen.', en: 'Precision wet/dry care for fine cotton, wool, and linen.' } },
    { id: 'khusus-bed-cover', cat: 'khusus', name: { id: 'Bed Cover & Sprei Set', en: 'Duvet & Bedding Set' }, price: 45000, unit: { id: 'set', en: 'set' }, min: 1, time: { id: '3 hari kerja', en: '3 working days' }, img: 'assets/images/machines-moss.webp', desc: { id: 'Drum besar agar serat isi duvet kembali mengembang segar.', en: 'Large-drum wash cycles so duvet filling returns fluffy.' } },
    { id: 'sepatu-deep-clean', cat: 'sepatu', name: { id: 'Deep Clean Sepatu', en: 'Sneaker Deep Clean' }, price: 35000, unit: { id: 'pasang', en: 'pair' }, min: 1, time: { id: '3 hari kerja', en: '3 working days' }, img: 'assets/images/sneaker-care.webp', desc: { id: 'Sikat lembut sesuai material kanvas, kulit, mesh, dan suede.', en: 'Material-safe brushing for canvas, leather, mesh, and suede.' } },
    { id: 'tas-pickup-express', cat: 'khusus', name: { id: 'Paket Gorden & Tas Kanvas', en: 'Curtain & Canvas Tote' }, price: 30000, unit: { id: 'panel', en: 'panel' }, min: 1, time: { id: '3-4 hari kerja', en: '3-4 working days' }, img: 'assets/images/delivery-bag.webp', desc: { id: 'Penjemputan khusus tekstil tebal dan tas kain harian.', en: 'Dedicated pickup treatment for heavy drapery and bags.' } }
  ];

  var careGuides = {
    linen: { temp: '30°C – 40°C', method: { id: 'Siklus sedang + deterjen nabati', en: 'Gentle cycle + plant detergent' }, dry: { id: 'Kering angin lembap ringan', en: 'Air dry slightly damp' }, note: { id: 'Hindari pemutih klorin agar serat linen tidak menipis.', en: 'Avoid chlorine bleach to preserve natural linen fibers.' }, steps: { id: ['Pisahkan warna putih, pastel, dan gelap', 'Pre-treat noda kopi/minyak secara lokal', 'Setrika uap saat serat masih sedikit lembap'], en: ['Sort whites, pastels, and dark tones', 'Spot-treat coffee or oil marks gently', 'Steam press while fibers remain slightly damp'] } },
    knit: { temp: '20°C (Cold)', method: { id: 'Cuci tangan / delicate pH netral', en: 'Hand wash / pH-neutral delicate' }, dry: { id: 'Jemur datar di atas handuk bersih', en: 'Dry flat on a clean towel' }, note: { id: 'Jangan digantung basah agar bahu rajutan tidak melar.', en: 'Never hang wet knits to prevent shoulder stretching.' }, steps: { id: ['Rendam singkat tanpa diperas pelintir', 'Bilas air dingin suhu ruang', 'Simpan lipat dengan kertas bernapas'], en: ['Brief soak without wringing or twisting', 'Cold room-temperature rinse', 'Fold-store in breathable wrap'] } },
    sneaker: { temp: 'Cold Water', method: { id: 'Foam khusus & sikat bulu halus', en: 'Targeted foam & soft brush' }, dry: { id: 'Ruang berventilasi jauh dari matahari', en: 'Ventilated shade drying' }, note: { id: 'Suede tidak direndam penuh agar tekstur tetap halus.', en: 'Never submerge suede to preserve its velvety nap.' }, steps: { id: ['Lepas insole & tali terlebih dahulu', 'Sikat searah serat dengan larutan netral', 'Beri shoe tree kertas agar bentuk kokoh'], en: ['Remove insoles and laces first', 'Brush along grain with neutral solution', 'Insert paper shapers while drying'] } },
    bedding: { temp: '40°C', method: { id: 'Drum lebar + bilas ganda', en: 'Wide drum + double rinse' }, dry: { id: 'Tumble rendah bertahap + angin', en: 'Staged low-heat tumble + air' }, note: { id: 'Gunakan pewangi ringan bagi kulit sensitif.', en: 'Keep fragrance light for sensitive skin.' }, steps: { id: ['Cek jahitan sudut & resleting', 'Bilas dua kali tanpa sisa sabun', 'Kemas rapi dalam tas kain bernapas'], en: ['Check corner seams & zippers', 'Double rinse zero residue', 'Pack in breathable fabric bag'] } }
  };

  var reviews = [
    { name: 'Rani Kusuma (Contoh)', role: { id: 'Penghuni Apartemen • Paket Keluarga', en: 'Apartment Resident • Family Plan' }, quote: { id: 'Jadwal jemputnya pas sebelum jam kerja dan lipatannya selalu rapi. Wanginya juga tidak menyengat.', en: 'Pickup always fits before work and folds arrive crisp with a gentle fresh scent.' } },
    { name: 'Bagas Prakoso (Contoh)', role: { id: 'Desainer Grafis • Sepatu & Kemeja', en: 'Graphic Designer • Shoes & Shirts' }, quote: { id: 'Sepatu kanvas putih saya kembali bersih tanpa sol menguning. Komunikasi WA jelas.', en: 'My white canvas sneakers came back spotless with zero yellowing and prompt updates.' } },
    { name: 'Nadia Wibowo (Contoh)', role: { id: 'Pemilik Kafe Kecil • Paket Usaha', en: 'Cafe Owner • Business Plan' }, quote: { id: 'Celemek dan lap dapur selalu tepat waktu dua kali seminggu. Sangat membantu tim.', en: 'Aprons and towels return right on time twice weekly, keeping our team focused.' } }
  ];

  var gallery = [
    { img: 'assets/images/hero-folded-linen.webp', title: { id: 'Meja Lipat & Linen Harian', en: 'Everyday Linen Folding' } },
    { img: 'assets/images/machines-moss.webp', title: { id: 'Area Mesin Front-Load', en: 'Front-Load Wash Bay' } },
    { img: 'assets/images/steam-press.webp', title: { id: 'Stasiun Setrika Uap', en: 'Steam Pressing Station' } },
    { img: 'assets/images/delicate-knit.webp', title: { id: 'Meja Sortir Bahan Halus', en: 'Delicate Fiber Sorting' } },
    { img: 'assets/images/sneaker-care.webp', title: { id: 'Sudut Perawatan Sepatu', en: 'Sneaker Care Corner' } },
    { img: 'assets/images/delivery-bag.webp', title: { id: 'Tas Antar-Jemput Kanvas', en: 'Canvas Pickup Totes' } }
  ];

  function rupiah(n) {
    return 'Rp' + Math.max(0, Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function normalizePhone(raw) {
    var d = String(raw || '').replace(/\D+/g, '');
    if (!d) return '';
    if (d.indexOf('62') === 0) return d;
    if (d.charAt(0) === '0') return '62' + d.slice(1);
    if (d.charAt(0) === '8') return '62' + d;
    return d;
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-id][data-en]').forEach(function (el) {
      el.textContent = el.getAttribute('data-' + state.lang);
    });
    document.querySelectorAll('.lang-toggle button').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === state.lang));
    });
    renderServices();
    renderPriceTable();
    renderEstimatorOptions();
    updateEstimate();
    renderReview();
  }

  function renderServices() {
    var grid = document.getElementById('services-grid');
    if (!grid) return;
    var items = state.category === 'all' ? services : services.filter(function (s) { return s.cat === state.category; });
    grid.innerHTML = items.map(function (s) {
      return (
        '<article class="card service-card">' +
          '<div><img class="tile-img" loading="lazy" src="' + s.img + '" alt="' + s.name[state.lang] + '">' +
          '<div class="service-body"><h3 class="display" style="font-size:26px;margin-bottom:6px">' + s.name[state.lang] + '</h3>' +
          '<p class="muted" style="font-size:13px;margin:0">' + s.desc[state.lang] + '</p>' +
          '<ul class="check-list"><li>' + (state.lang === 'id' ? 'Min. ' : 'Min. ') + s.min + ' ' + s.unit[state.lang] + '</li><li>' + s.time[state.lang] + '</li></ul></div></div>' +
          '<div class="service-foot"><div><div class="price-big">' + rupiah(s.price) + '<span style="font-family:Public Sans,sans-serif;font-size:12px;color:#5c493d;font-weight:600">/' + s.unit[state.lang] + '*</span></div></div>' +
          '<button type="button" class="btn-secondary pick-service-btn" data-service="' + s.id + '">' + (state.lang === 'id' ? 'Hitung Biaya' : 'Estimate') + '</button></div>' +
        '</article>'
      );
    }).join('');
    grid.querySelectorAll('.pick-service-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sel = document.getElementById('est-service');
        if (sel) {
          sel.value = btn.getAttribute('data-service');
          updateEstimate();
        }
        document.getElementById('daftar-harga').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function renderPriceTable() {
    var body = document.getElementById('price-table-body');
    if (!body) return;
    var items = state.priceTab === 'kiloan'
      ? services.filter(function (s) { return s.cat === 'kiloan' || s.cat === 'khusus'; })
      : services.filter(function (s) { return s.cat === 'satuan' || s.cat === 'sepatu'; });
    body.innerHTML = items.map(function (s) {
      return '<tr><td><strong>' + s.name[state.lang] + '</strong><br><small class="muted">Min. ' + s.min + ' ' + s.unit[state.lang] + '</small></td>' +
        '<td>' + s.time[state.lang] + '</td>' +
        '<td style="text-align:right"><strong class="price-big" style="font-size:22px">' + rupiah(s.price) + '</strong>/' + s.unit[state.lang] + '</td></tr>';
    }).join('');
  }

  function renderEstimatorOptions() {
    var sel = document.getElementById('est-service');
    var formSel = document.getElementById('order-service');
    if (sel) {
      var prev = sel.value || services[0].id;
      sel.innerHTML = services.map(function (s) {
        return '<option value="' + s.id + '">' + s.name[state.lang] + ' — ' + rupiah(s.price) + '/' + s.unit[state.lang] + '</option>';
      }).join('');
      sel.value = prev;
    }
    if (formSel) {
      var prevIdx = formSel.selectedIndex >= 0 ? formSel.selectedIndex : 0;
      formSel.innerHTML = services.map(function (s) {
        return '<option value="' + s.name[state.lang] + '">' + s.name[state.lang] + '</option>';
      }).join('');
      formSel.selectedIndex = prevIdx;
    }
  }

  function updateEstimate() {
    var sel = document.getElementById('est-service');
    var qtyInput = document.getElementById('est-qty');
    if (!sel || !qtyInput) return;
    var srv = services.filter(function (s) { return s.id === sel.value; })[0] || services[0];
    var qty = Math.max(srv.min, Math.min(50, Math.ceil(Number(qtyInput.value) || srv.min)));
    qtyInput.value = String(qty);
    qtyInput.min = String(srv.min);

    var base = qty * srv.price;
    var expFee = state.express ? Math.round(base * 0.5) : 0;
    var sub = base + expFee;
    var freePickup = sub >= 40000;
    var pickFee = state.pickup && !freePickup ? 8000 : 0;
    var total = sub + pickFee;

    document.getElementById('est-base').textContent = rupiah(base);
    document.getElementById('est-exp').textContent = state.express ? '+' + rupiah(expFee) : 'Rp0';
    document.getElementById('est-pick').textContent = !state.pickup ? '-' : freePickup ? (state.lang === 'id' ? 'Gratis' : 'Free') : rupiah(pickFee);
    document.getElementById('est-total').textContent = rupiah(total);
    document.getElementById('est-unit-note').textContent = (state.lang === 'id' ? 'Jumlah (' : 'Qty (') + srv.unit[state.lang] + ', min. ' + srv.min + ')';
    state.estimateSummary = srv.name[state.lang] + ' (' + qty + ' ' + srv.unit[state.lang] + (state.express ? ', Express 24h' : '') + ') ≈ ' + rupiah(total);
  }

  function renderCare(key) {
    var g = careGuides[key] || careGuides.linen;
    document.getElementById('care-temp').textContent = g.temp;
    document.getElementById('care-method').textContent = g.method[state.lang];
    document.getElementById('care-dry').textContent = g.dry[state.lang];
    document.getElementById('care-note').textContent = g.note[state.lang];
    document.getElementById('care-steps-list').innerHTML = g.steps[state.lang].map(function (st) {
      return '<li>' + st + '</li>';
    }).join('');
  }

  function renderReview() {
    var r = reviews[state.reviewIdx];
    document.getElementById('review-quote').textContent = '“' + r.quote[state.lang] + '”';
    document.getElementById('review-name').textContent = r.name;
    document.getElementById('review-role').textContent = r.role[state.lang];
    document.getElementById('review-counter').textContent = (state.reviewIdx + 1) + '/' + reviews.length;
  }

  function openLightbox(idx) {
    state.lightboxIdx = (idx + gallery.length) % gallery.length;
    var item = gallery[state.lightboxIdx];
    document.getElementById('lb-img').src = item.img;
    document.getElementById('lb-title').textContent = item.title[state.lang] + ' (' + (state.lightboxIdx + 1) + '/' + gallery.length + ')';
    document.getElementById('lightbox-modal').classList.add('open');
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Mobile menu
    var menuBtn = document.getElementById('menu-btn');
    var drawer = document.getElementById('mobile-drawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', function () {
        var open = drawer.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', String(open));
      });
      // Tutup menu otomatis saat layar berubah ke ukuran desktop
      var desktop = window.matchMedia('(min-width: 1024px)');
      var closeOnDesktop = function () {
        if (!desktop.matches) return;
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      };
      if (desktop.addEventListener) desktop.addEventListener('change', closeOnDesktop);
      else desktop.addListener(closeOnDesktop);
      drawer.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () { drawer.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); });
      });
    }

    // Language toggle
    document.querySelectorAll('.lang-toggle button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.lang = btn.getAttribute('data-lang');
        applyI18n();
        var activeCare = document.querySelector('#care-tabs button[aria-selected="true"]');
        if (activeCare) renderCare(activeCare.getAttribute('data-care'));
      });
    });

    // Category filter buttons & quick strip
    document.querySelectorAll('[data-filter-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.category = btn.getAttribute('data-filter-cat');
        document.querySelectorAll('#service-filter-tabs button').forEach(function (t) {
          t.setAttribute('aria-selected', String(t.getAttribute('data-filter-cat') === state.category));
        });
        document.querySelectorAll('.cat-card').forEach(function (c) {
          c.classList.toggle('active', c.getAttribute('data-filter-cat') === state.category);
        });
        renderServices();
      });
    });

    // Care guide tabs
    document.querySelectorAll('#care-tabs button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('#care-tabs button').forEach(function (t) { t.setAttribute('aria-selected', 'false'); });
        btn.setAttribute('aria-selected', 'true');
        renderCare(btn.getAttribute('data-care'));
      });
    });

    // Pricing tabs
    document.querySelectorAll('#price-tabs button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.priceTab = btn.getAttribute('data-price-tab');
        document.querySelectorAll('#price-tabs button').forEach(function (t) {
          t.setAttribute('aria-selected', String(t.getAttribute('data-price-tab') === state.priceTab));
        });
        renderPriceTable();
      });
    });

    // Estimator controls
    document.getElementById('est-service').addEventListener('change', updateEstimate);
    document.getElementById('est-qty').addEventListener('input', updateEstimate);
    document.getElementById('est-minus').addEventListener('click', function () {
      var q = document.getElementById('est-qty');
      q.value = String((Number(q.value) || 1) - 1);
      updateEstimate();
    });
    document.getElementById('est-plus').addEventListener('click', function () {
      var q = document.getElementById('est-qty');
      q.value = String((Number(q.value) || 1) + 1);
      updateEstimate();
    });
    document.getElementById('est-express-btn').addEventListener('click', function () {
      state.express = !state.express;
      this.setAttribute('aria-pressed', String(state.express));
      updateEstimate();
    });
    document.getElementById('est-pickup-btn').addEventListener('click', function () {
      state.pickup = !state.pickup;
      this.setAttribute('aria-pressed', String(state.pickup));
      updateEstimate();
    });
    document.getElementById('est-send-btn').addEventListener('click', function () {
      var srv = services.filter(function (s) { return s.id === document.getElementById('est-service').value; })[0];
      if (srv) document.getElementById('order-service').value = srv.name[state.lang];
      var preview = document.getElementById('prefill-note');
      preview.style.display = 'block';
      preview.textContent = (state.lang === 'id' ? 'Estimasi dipilih: ' : 'Selected estimate: ') + state.estimateSummary;
      document.getElementById('area-layanan-kontak').scrollIntoView({ behavior: 'smooth' });
    });

    // Copy promo codes
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var code = btn.getAttribute('data-copy');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).catch(function () {});
        }
        var old = btn.textContent;
        btn.textContent = state.lang === 'id' ? 'Disalin' : 'Copied';
        setTimeout(function () { btn.textContent = old; }, 1600);
      });
    });

    // Gallery Lightbox & Video modal
    document.querySelectorAll('[data-gallery-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () { openLightbox(Number(btn.getAttribute('data-gallery-idx'))); });
    });
    document.getElementById('lb-close').addEventListener('click', function () { document.getElementById('lightbox-modal').classList.remove('open'); });
    document.getElementById('lb-prev').addEventListener('click', function () { openLightbox(state.lightboxIdx - 1); });
    document.getElementById('lb-next').addEventListener('click', function () { openLightbox(state.lightboxIdx + 1); });

    document.querySelectorAll('[data-video-title]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.getElementById('vid-title').textContent = btn.getAttribute('data-video-title');
        document.getElementById('vid-img').src = btn.getAttribute('data-video-img');
        document.getElementById('video-modal').classList.add('open');
      });
    });
    document.getElementById('vid-close').addEventListener('click', function () { document.getElementById('video-modal').classList.remove('open'); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.getElementById('lightbox-modal').classList.remove('open');
        document.getElementById('video-modal').classList.remove('open');
      } else if (document.getElementById('lightbox-modal').classList.contains('open')) {
        if (e.key === 'ArrowRight') openLightbox(state.lightboxIdx + 1);
        if (e.key === 'ArrowLeft') openLightbox(state.lightboxIdx - 1);
      }
    });

    // Testimonials
    document.getElementById('rev-prev').addEventListener('click', function () {
      state.reviewIdx = (state.reviewIdx - 1 + reviews.length) % reviews.length;
      renderReview();
    });
    document.getElementById('rev-next').addEventListener('click', function () {
      state.reviewIdx = (state.reviewIdx + 1) % reviews.length;
      renderReview();
    });

    // FAQ accordion
    document.querySelectorAll('.faq-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        btn.nextElementSibling.style.display = expanded ? 'none' : 'block';
      });
    });

    // Order Form Validation -> WhatsApp
    document.getElementById('order-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('order-name').value.trim();
      var phone = normalizePhone(document.getElementById('order-phone').value);
      var srv = document.getElementById('order-service').value.trim();
      var date = document.getElementById('order-date').value.trim();
      var addr = document.getElementById('order-address').value.trim();
      var notes = document.getElementById('order-notes').value.trim();

      var ok = true;
      document.getElementById('err-name').textContent = name.length < 2 ? (ok = false, state.lang === 'id' ? 'Masukkan nama lengkap.' : 'Enter your name.') : '';
      document.getElementById('err-phone').textContent = (phone.length < 10 || phone.length > 15) ? (ok = false, state.lang === 'id' ? 'Nomor WhatsApp belum valid.' : 'Enter a valid WhatsApp number.') : '';
      document.getElementById('err-addr').textContent = addr.length < 8 ? (ok = false, state.lang === 'id' ? 'Lengkapi alamat penjemputan.' : 'Enter your pickup address.') : '';

      var box = document.getElementById('wa-ready-box');
      if (!ok) { box.style.display = 'none'; return; }

      var lines = [
        state.lang === 'id' ? 'Halo Cerah Laundry, saya ingin menjadwalkan penjemputan:' : 'Hello Cerah Laundry, I would like to schedule a pickup:',
        '- Nama: ' + name,
        '- WhatsApp: ' + phone,
        '- Layanan: ' + srv,
        '- Tanggal: ' + date,
        '- Alamat: ' + addr,
        state.estimateSummary ? '- Estimasi: ' + state.estimateSummary : '',
        notes ? '- Catatan: ' + notes : '',
        '(Contoh pesan demo Cerah Laundry)'
      ].filter(Boolean).join('\n');

      var url = 'https://wa.me/' + WA_BUSINESS + '?text=' + encodeURIComponent(lines);
      document.getElementById('wa-ready-link').href = url;
      box.style.display = 'flex';
    });

    // Back to top
    document.getElementById('back-to-top').addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    applyI18n();
    renderCare('linen');
  });
})();
