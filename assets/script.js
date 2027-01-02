
document.addEventListener('DOMContentLoaded', () => {

    /* =====================================
       NAVIGATION ELEMENTS
    ===================================== */

    const menuButton = document.querySelector('.menu');
    const navigation = document.querySelector('.links');

    /* =====================================
       PAGE TRANSITION ELEMENT
    ===================================== */

    let transitionOverlay = document.getElementById(
        'vbw-page-transition'
    );

    if (!transitionOverlay) {

        transitionOverlay = document.createElement('div');

        transitionOverlay.id = 'vbw-page-transition';

        document.body.appendChild(transitionOverlay);

    }

    const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    /* =====================================
       DETECT ACTIVE PAGE
    ===================================== */

    if (navigation) {

        const currentPage = window.location.pathname
            .split('/')
            .pop()
            .toLowerCase() || 'index.html';

        const navLinks = navigation.querySelectorAll('a');

        navLinks.forEach(link => {

            const linkPage = link.getAttribute('href');

            if (!linkPage || linkPage.startsWith('#')) {
                return;
            }

            const normalizedLink = linkPage
                .split('/')
                .pop()
                .split('?')[0]
                .toLowerCase();

            if (normalizedLink === currentPage) {

                link.classList.add('active');

                link.setAttribute('aria-current', 'page');

            } else {

                link.classList.remove('active');

                link.removeAttribute('aria-current');

            }

        });

    }

    /* =====================================
       MOBILE MENU
    ===================================== */

    if (menuButton && navigation) {

        menuButton.setAttribute('aria-expanded', 'false');

        menuButton.setAttribute('aria-label', 'Buka menu');

        function closeMenu() {

            navigation.classList.remove('open');

            menuButton.classList.remove('active');

            menuButton.setAttribute(
                'aria-expanded',
                'false'
            );

            menuButton.setAttribute(
                'aria-label',
                'Buka menu'
            );

            menuButton.textContent = '☰';

        }

        function openMenu() {

            navigation.classList.add('open');

            menuButton.classList.add('active');

            menuButton.setAttribute(
                'aria-expanded',
                'true'
            );

            menuButton.setAttribute(
                'aria-label',
                'Tutup menu'
            );

            menuButton.textContent = '✕';

        }

        menuButton.addEventListener('click', event => {

            event.stopPropagation();

            const isOpen = navigation.classList.contains('open');

            if (isOpen) {

                closeMenu();

            } else {

                openMenu();

            }

        });

        /* Tutup menu setelah link dipilih */

        navigation.querySelectorAll('a').forEach(link => {

            link.addEventListener('click', () => {

                closeMenu();

            });

        });

        /* Tutup menu jika klik di luar navigasi */

        document.addEventListener('click', event => {

            if (
                !navigation.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {

                closeMenu();

            }

        });

        /* Tutup menu dengan tombol Escape */

        document.addEventListener('keydown', event => {

            if (event.key === 'Escape') {

                closeMenu();

            }

        });

        /* Tutup menu ketika layar berubah ke desktop */

        window.addEventListener('resize', () => {

            if (window.innerWidth > 800) {

                closeMenu();

            }

        });

    }

    /* =====================================
       PAGE TRANSITION
    ===================================== */

    document.addEventListener('click', event => {

        const link = event.target.closest('a');

        if (!link) {
            return;
        }

        /* Abaikan klik dengan tombol mouse selain kiri */

        if (event.button !== 0) {
            return;
        }

        /* Abaikan klik dengan tombol modifier */

        if (
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey ||
            event.metaKey
        ) {
            return;
        }

        /* Abaikan link khusus */

        if (
            link.hasAttribute('download') ||
            link.hasAttribute('target') ||
            link.hasAttribute('data-no-transition')
        ) {
            return;
        }

        const href = link.getAttribute('href');

        if (!href) {
            return;
        }

        /* Abaikan anchor kosong atau link bagian halaman */

        if (
            href.startsWith('#') ||
            href.startsWith('javascript:') ||
            href.startsWith('mailto:') ||
            href.startsWith('tel:')
        ) {
            return;
        }

        let destination;

        try {

            destination = new URL(href, window.location.href);

        } catch (error) {

            return;

        }

        /* Abaikan link eksternal */

        if (destination.origin !== window.location.origin) {
            return;
        }

        /* Abaikan link yang hanya berpindah ke bagian halaman */

        const samePage =
            destination.pathname === window.location.pathname &&
            destination.search === window.location.search;

        if (samePage) {
            return;
        }

        event.preventDefault();

        /* Tutup menu sebelum berpindah halaman */

        if (navigation && menuButton) {

            navigation.classList.remove('open');

            menuButton.classList.remove('active');

            menuButton.setAttribute(
                'aria-expanded',
                'false'
            );

            menuButton.setAttribute(
                'aria-label',
                'Buka menu'
            );

            menuButton.textContent = '☰';

        }

        /* Hormati pengaturan gerakan perangkat */

        if (prefersReducedMotion) {

            window.location.href = destination.href;

            return;

        }

        /* Aktifkan transisi */

        transitionOverlay.classList.add('active');

        /* Pindah halaman setelah animasi */

        window.setTimeout(() => {

            window.location.href = destination.href;

        }, 220);

    });

    /* =====================================
       RESTORE PAGE AFTER BACK / FORWARD
    ===================================== */

    window.addEventListener('pageshow', () => {

        if (transitionOverlay) {

            transitionOverlay.classList.remove('active');

        }

        if (navigation && menuButton) {

            navigation.classList.remove('open');

            menuButton.classList.remove('active');

            menuButton.setAttribute(
                'aria-expanded',
                'false'
            );

            menuButton.setAttribute(
                'aria-label',
                'Buka menu'
            );

            menuButton.textContent = '☰';

        }

    });

    /* =====================================
       WHATSAPP CONSULTATION
    ===================================== */

    document.querySelectorAll('[data-wa]').forEach(element => {

        element.addEventListener('click', event => {

            event.preventDefault();

            const form = document.querySelector('#consultForm');

            let message = element.dataset.message ||
                'Halo VEBBEWEB, saya ingin konsultasi pembuatan website.';

            if (form) {

                const data = new FormData(form);

                message =
                    `Halo VEBBEWEB, saya ingin konsultasi.

Nama: ${data.get('nama') || '-'}
Bisnis: ${data.get('bisnis') || '-'}
Kebutuhan: ${data.get('kebutuhan') || '-'}`;

            }

            /* GANTI DENGAN NOMOR WHATSAPP ASLI */

            const whatsappNumber = '6281217586905';

            const whatsappURL =
                'https://wa.me/' +
                whatsappNumber +
                '?text=' +
                encodeURIComponent(message);

            window.open(
                whatsappURL,
                '_blank',
                'noopener,noreferrer'
            );

        });

    });

});


/* =====================================
   VEBBEWEB GLOBAL CONTACT CHOICES
   Ganti nomor satu kali di bawah sebelum website dipublikasikan.
===================================== */
window.VBW_WA_NUMBER = window.VBW_WA_NUMBER || '6281217586905';
document.addEventListener('DOMContentLoaded', () => {
  const navDropdown = document.querySelector('.nav-dropdown');
  const dropToggle = document.querySelector('.nav-drop-toggle');
  if (navDropdown && dropToggle) {
    dropToggle.addEventListener('click', (event) => {
      event.preventDefault();
      const open = navDropdown.classList.toggle('open');
      dropToggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', (event) => {
      if (!navDropdown.contains(event.target)) {
        navDropdown.classList.remove('open');
        dropToggle.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        navDropdown.classList.remove('open');
        dropToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (document.getElementById('vbwGlobalContact')) return;
  const holder = document.createElement('div');
  holder.id = 'vbwGlobalContact';
  holder.innerHTML = `
    <button class="vbw-floating-contact" type="button" aria-label="Buka pilihan konsultasi" aria-haspopup="dialog" aria-expanded="false"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></button>
    <div class="vbw-contact-overlay" id="vbw-contact-options" aria-hidden="true">
      <section class="vbw-contact-card" role="dialog" aria-modal="true" aria-labelledby="vbwContactTitle">
        <div class="vbw-contact-card-head"><h2 id="vbwContactTitle">Hubungi VEBBEWEB</h2><button class="vbw-contact-close" type="button" aria-label="Tutup">×</button></div>
        <p>Pilih tujuan konsultasi agar diarahkan ke tempat yang tepat.</p>
        <button class="vbw-contact-choice" type="button" data-contact-action="whatsapp"><span>☏</span><span><b>Konsultasi Biasa</b><small>Bertanya tentang layanan, paket, atau informasi umum melalui WhatsApp.</small></span></button>
        <a class="vbw-contact-choice" href="estimasi-harga.html"><span>▤</span><span><b>Konsultasi Pemesanan</b><small>Pilih paket dan lihat ringkasan estimasi harga secara otomatis.</small></span></a>
      </section>
    </div>`;
  document.body.appendChild(holder);
  const icons = document.createElement('link');
  icons.rel = 'stylesheet';
  icons.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css';
  document.head.appendChild(icons);
  const fab = holder.querySelector('.vbw-floating-contact');
  const overlay = holder.querySelector('.vbw-contact-overlay');
  const close = holder.querySelector('.vbw-contact-close');
  const bookingLink = holder.querySelector('a[href="estimasi-harga.html"]');
  const open = () => {
    if (window.VBW_ESTIMATE_PARAMS && bookingLink) {
      const p = new URLSearchParams(window.VBW_ESTIMATE_PARAMS);
      bookingLink.href = 'estimasi-harga.html?' + p.toString();
    } else if (bookingLink) {
      bookingLink.href = 'estimasi-harga.html';
    }
    overlay.classList.add('open'); overlay.setAttribute('aria-hidden','false'); fab.setAttribute('aria-expanded','true'); close.focus();
  };
  const shut = () => { overlay.classList.remove('open'); overlay.setAttribute('aria-hidden','true'); fab.setAttribute('aria-expanded','false'); fab.focus(); };
  fab.addEventListener('click', open);
  close.addEventListener('click', shut);
  overlay.addEventListener('click', (event) => { if (event.target === overlay) shut(); });
  document.addEventListener('keydown', (event) => { if(event.key === 'Escape' && overlay.classList.contains('open')) shut(); });
  holder.querySelector('[data-contact-action="whatsapp"]').addEventListener('click', () => {
    const number = String(window.VBW_WA_NUMBER || '6281217586905').replace(/\D/g,'');
    if (!number || number === '628XXXXXXXXXX' || number.length < 9) {
      alert('Nomor WhatsApp VEBBEWEB belum diatur. Ganti VBW_WA_NUMBER di assets/script.js dengan nomor WhatsApp bisnis.');
      return;
    }
    const message = encodeURIComponent('Halo VEBBEWEB, saya ingin bertanya mengenai layanan pembuatan website.');
    window.open('https://wa.me/' + number + '?text=' + message, '_blank', 'noopener,noreferrer');
    shut();
  });
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-vbw-open-contact]');
    if (trigger) { event.preventDefault(); open(); }
  });
});

/* =====================================
   KONTAK & SOSMED DI FOOTER
   Ganti tanda '#' dengan link asli Anda.
   Contoh: 'mailto:emailanda@gmail.com'
===================================== */
document.addEventListener('DOMContentLoaded', () => {
    const kontak = {
        Email: ['fa-solid fa-envelope', '#'],
        Instagram: ['fa-brands fa-instagram', '#'],
        Facebook: ['fa-brands fa-facebook', '#'],
        TikTok: ['fa-brands fa-tiktok', '#']
    };

    const footer = document.querySelector('footer');
    if (!footer) return;

    const baris = document.createElement('div');
    baris.style.cssText = 'display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:12px 20px;width:100%;flex-basis:100%;grid-column:1/-1;padding:16px';

    Object.entries(kontak).forEach(([nama, [ikon, url]]) => {
        const a = document.createElement('a');
        a.href = url;
        a.title = nama;
        a.setAttribute('aria-label', nama);
        a.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border:1px solid #d4af37;border-radius:50%;color:#d4af37;font-size:20px';
        a.innerHTML = '<i class="' + ikon + '" aria-hidden="true"></i>';
        if (url.startsWith('https://')) {
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
        }
        if (url === '#') {
            a.addEventListener('click', event => event.preventDefault());
        }
        baris.appendChild(a);
    });

    [['Kebijakan Privasi', 'layanan.html#privasi'], ['Syarat & Ketentuan', 'layanan.html#ketentuan']].forEach(([nama, url]) => {
        const a = document.createElement('a');
        a.textContent = nama;
        a.href = url;
        baris.appendChild(a);
    });

    footer.appendChild(baris);
});