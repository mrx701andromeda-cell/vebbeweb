/**
 * ASTRA NUSA — ENGINE INTERAKTIF PUBLIK (PURE VANILLA JS)
 * Fitur: Dwibahasa ID/EN, Light/Dark Mode, Megamenu, Mobile Drawer,
 * Bar Aksi Bawah, Pencarian Global, Scroll-Drawn Growth Line,
 * Lightbox, Video Lazy Facade, Compare Maks 3, Favorit, Slider Testimoni,
 * FAQ Accordion, Timeline Interaktif, Form Proposal Bertahap + WhatsApp,
 * Validasi Lamaran CV PDF, Company Profile Siap Cetak.
 */

(function () {
  'use strict';

  const LANG_KEY = 'astra_lang';
  const THEME_KEY = 'astra_theme';
  const COMPARE_KEY = 'astra_compare_projects';
  const FAV_KEY = 'astra_fav_projects';
  const ANNOUNCE_DISMISS_KEY = 'astra_announce_dismissed';

  // Escape HTML untuk mencegah XSS
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
  window.astraEsc = esc;

  function getLang() {
    return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'id';
  }
  function setLang(lang) {
    const clean = lang === 'en' ? 'en' : 'id';
    localStorage.setItem(LANG_KEY, clean);
    document.documentElement.lang = clean;
    applyTranslations();
    document.dispatchEvent(new CustomEvent('astra:langchange', { detail: { lang: clean } }));
  }
  window.astraGetLang = getLang;
  window.astraSetLang = setLang;

  function t(val) {
    const lang = getLang();
    if (val && typeof val === 'object' && ('id' in val || 'en' in val)) {
      return val[lang] || val.id || val.en || '';
    }
    return val == null ? '' : String(val);
  }
  window.astraT = t;

  function isSubPage() {
    return window.location.pathname.includes('/pages/') || window.location.pathname.includes('/admin/');
  }
  function assetPath(p) {
    return (isSubPage() ? '../assets/' : 'assets/') + p;
  }
  function pagePath(file) {
    if (file === 'index.html') return isSubPage() ? '../index.html' : 'index.html';
    if (file.startsWith('admin/')) return isSubPage() ? '../' + file : file;
    return isSubPage() ? file : 'pages/' + file;
  }
  window.astraAsset = assetPath;
  window.astraPage = pagePath;

  // Theme
  function getTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return 'light';
  }
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.setAttribute('aria-label', isDark
        ? (getLang() === 'en' ? 'Switch to light mode' : 'Ganti ke mode terang')
        : (getLang() === 'en' ? 'Switch to dark mode' : 'Ganti ke mode gelap'));
      btn.innerHTML = isDark
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    });
  }
  applyTheme(getTheme());

  // Toast
  function toast(msg) {
    let wrap = document.querySelector('.toast-container');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-container';
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => { el.remove(); }, 3400);
  }
  window.astraToast = toast;

  // Brand SVG Mark (3 ascending planes forming gateway A + apex star)
  function brandMarkSvg(size) {
    const s = size || 26;
    return `<svg width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true">
      <polygon points="5,44 15,44 23,15 17.5,15" fill="currentColor"/>
      <polygon points="43,44 33,44 25,15 30.5,15" fill="var(--accent)"/>
      <polygon points="16.5,34 31.5,34 29.2,27.5 18.8,27.5" fill="currentColor"/>
      <polygon points="24,3 25.3,6.9 29.2,8.2 25.3,9.5 24,13.4 22.7,9.5 18.8,8.2 22.7,6.9" fill="var(--accent)"/>
    </svg>`;
  }

  // Navigation Definition (6 top-level items <= max 12; covers all 15 pages)
  const NAV = {
    perusahaan: {
      label: { id: 'Perusahaan', en: 'Company' },
      intro: { id: 'Tata Kelola & Jati Diri', en: 'Governance & Identity' },
      desc: { id: 'Mengenal sejarah, jajaran pimpinan, standar mutu, serta rekam jejak legalitas Astra Nusa.', en: 'Explore Astra Nusa history, executive leadership, quality standards, and institutional credentials.' },
      items: [
        { file: 'profil-sejarah.html', title: { id: 'Profil & Sejarah', en: 'Profile & History' }, sub: { id: 'Perjalanan sejak 1998, visi & misi', en: 'Journey since 1998, vision & mission' } },
        { file: 'tim-manajemen.html', title: { id: 'Tim & Manajemen', en: 'Team & Management' }, sub: { id: 'Dewan direksi & manajemen senior', en: 'Board of directors & leadership' } },
        { file: 'keunggulan-standar.html', title: { id: 'Keunggulan & Standar', en: 'Strengths & Standards' }, sub: { id: 'Komitmen mutu, K3 & tata kelola', en: 'Quality, safety & governance commitments' } },
        { file: 'sertifikasi-pencapaian.html', title: { id: 'Sertifikasi & Pencapaian', en: 'Certifications & Awards' }, sub: { id: 'ISO, legalitas & penghargaan', en: 'ISO, licenses & recognitions' } },
        { file: 'galeri-perusahaan.html', title: { id: 'Galeri Perusahaan', en: 'Corporate Gallery' }, sub: { id: 'Dokumentasi kantor, proyek & video', en: 'Office, project & video archive' } }
      ]
    },
    kapabilitas: {
      label: { id: 'Kapabilitas', en: 'Capabilities' },
      intro: { id: 'Empat Pilar Solusi', en: 'Four Solution Pillars' },
      desc: { id: 'Layanan rekayasa, energi bersih, pengembangan kawasan, dan konsultansi strategis lintas industri.', en: 'Engineering, clean energy, industrial estates, and strategic advisory across key sectors.' },
      items: [
        { file: 'layanan-utama.html', title: { id: 'Layanan Utama', en: 'Core Services' }, sub: { id: 'Empat unit usaha strategis kami', en: 'Our four strategic business lines' } },
        { file: 'detail-layanan.html', title: { id: 'Detail Layanan', en: 'Service Details' }, sub: { id: 'Ruang lingkup, proses & keluaran', en: 'Scope, methodology & deliverables' } },
        { file: 'solusi-industri.html', title: { id: 'Solusi Industri', en: 'Industry Solutions' }, sub: { id: 'Pencari solusi berdasarkan sektor', en: 'Interactive sector solution finder' } }
      ]
    },
    karya: {
      label: { id: 'Karya', en: 'Portfolio' },
      intro: { id: 'Bukti Eksekusi', en: 'Proven Delivery' },
      desc: { id: 'Portofolio proyek infrastruktur, studi kasus terukur, serta jejaring klien dan mitra strategis.', en: 'Infrastructure portfolio, quantified case studies, and strategic client partnerships.' },
      items: [
        { file: 'portofolio-proyek.html', title: { id: 'Portofolio & Proyek', en: 'Projects Portfolio' }, sub: { id: 'Filter proyek & bandingkan hingga 3', en: 'Filter & compare up to 3 projects' } },
        { file: 'studi-kasus.html', title: { id: 'Studi Kasus', en: 'Case Studies' }, sub: { id: 'Tantangan, solusi & hasil terukur', en: 'Challenge, approach & measured impact' } },
        { file: 'klien-mitra.html', title: { id: 'Klien & Mitra', en: 'Clients & Partners' }, sub: { id: 'Jejaring institusi & kolaborasi', en: 'Institutional clients & alliances' } }
      ]
    }
  };

  function renderChrome() {
    const data = window.loadAstraData();
    const lang = getLang();
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';

    // Announcement Ribbon
    const annRoot = document.getElementById('astra-announcement');
    if (annRoot && data.announcement && data.announcement.enabled && sessionStorage.getItem(ANNOUNCE_DISMISS_KEY) !== '1') {
      const today = new Date().toISOString().slice(0, 10);
      const inRange = (!data.announcement.startDate || today >= data.announcement.startDate) &&
                      (!data.announcement.endDate || today <= data.announcement.endDate);
      if (inRange) {
        annRoot.innerHTML = `<div class="announcement-bar"><div class="container announcement-inner">
          <span>${esc(t(data.announcement.text))} <a href="${esc(pagePath(data.announcement.linkUrl.split('#')[0]) + (data.announcement.linkUrl.includes('#') ? '#' + data.announcement.linkUrl.split('#')[1] : ''))}">${esc(t(data.announcement.linkLabel))}</a></span>
          <button type="button" class="announcement-close" aria-label="${lang === 'en' ? 'Dismiss announcement' : 'Tutup pengumuman'}">&times;</button>
        </div></div>`;
        annRoot.querySelector('.announcement-close')?.addEventListener('click', () => {
          sessionStorage.setItem(ANNOUNCE_DISMISS_KEY, '1');
          annRoot.innerHTML = '';
        });
      }
    }

    // Header
    const headerRoot = document.getElementById('astra-header');
    if (headerRoot) {
      const renderMega = (key) => {
        const g = NAV[key];
        const isActive = g.items.some(i => i.file === currentFile);
        return `<div class="nav-item" data-mega-item>
          <button type="button" class="nav-link" aria-expanded="false" ${isActive ? 'aria-current="page"' : ''}>
            ${esc(t(g.label))}
            <svg class="nav-chevron" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.5 4.5L6 8l3.5-3.5"/></svg>
          </button>
          <div class="megamenu" role="region" aria-label="${esc(t(g.label))}">
            <div class="megamenu-inner">
              <div class="megamenu-intro">
                <p class="eyebrow">${esc(t(g.label))}</p>
                <h3>${esc(t(g.intro))}</h3>
                <p>${esc(t(g.desc))}</p>
              </div>
              <div class="megamenu-links">
                ${g.items.map(it => `<a class="mega-link" href="${esc(pagePath(it.file))}">
                  <strong>${esc(t(it.title))}</strong>
                  <span>${esc(t(it.sub))}</span>
                </a>`).join('')}
              </div>
            </div>
          </div>
        </div>`;
      };

      headerRoot.innerHTML = `
        <a href="#main-content" class="skip-link">${lang === 'en' ? 'Skip to content' : 'Lewati ke konten utama'}</a>
        <div class="reading-progress" aria-hidden="true"><div class="reading-progress-bar" id="reading-progress-bar"></div></div>
        <header class="site-header">
          <div class="container header-inner">
            <a href="${esc(pagePath('index.html'))}" class="brand-link" aria-label="${esc(data.company.name)}">
              ${brandMarkSvg(26)}
              <span>${esc(data.company.name)}</span>
            </a>

            <nav class="primary-nav" aria-label="${lang === 'en' ? 'Primary navigation' : 'Navigasi utama'}">
              ${renderMega('perusahaan')}
              ${renderMega('kapabilitas')}
              ${renderMega('karya')}
              <div class="nav-item">
                <a class="nav-link" href="${esc(pagePath('artikel-wawasan.html'))}" ${currentFile === 'artikel-wawasan.html' ? 'aria-current="page"' : ''}>${lang === 'en' ? 'Insights' : 'Wawasan'}</a>
              </div>
              <div class="nav-item">
                <a class="nav-link" href="${esc(pagePath('karier.html'))}" ${currentFile === 'karier.html' ? 'aria-current="page"' : ''}>${lang === 'en' ? 'Careers' : 'Karier'}</a>
              </div>
            </nav>

            <div class="header-actions">
              <button type="button" class="btn-icon header-search-btn" data-search-open aria-label="${lang === 'en' ? 'Search website' : 'Cari di website'}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
              </button>
              <button type="button" class="lang-btn header-lang-btn" data-lang-toggle aria-label="${lang === 'en' ? 'Switch to Indonesian' : 'Ganti ke Bahasa Inggris'}">${lang === 'en' ? 'EN' : 'ID'}</button>
              <button type="button" class="btn-icon header-theme-btn" data-theme-toggle aria-label="Toggle theme"></button>
              <a href="${esc(pagePath('admin/login.html'))}" class="btn btn-accent btn-sm header-admin-btn" title="${lang === 'en' ? 'Open Admin Demo' : 'Buka Panel Admin (Demo)'}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <span>Admin</span>
              </a>
              <a href="${esc(pagePath('kontak-kerja-sama.html'))}" class="btn btn-primary btn-sm header-cta">${lang === 'en' ? 'Contact Us' : 'Hubungi Kami'}</a>
              <button type="button" class="btn-icon mobile-toggle" data-mobile-open aria-label="${lang === 'en' ? 'Open menu' : 'Buka menu'}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
              </button>
            </div>
          </div>
        </header>
      `;

      // Bind Megamenus
      const items = headerRoot.querySelectorAll('[data-mega-item]');
      const closeAllMega = () => items.forEach(i => {
        i.classList.remove('open');
        i.querySelector('button')?.setAttribute('aria-expanded', 'false');
      });
      items.forEach(item => {
        const btn = item.querySelector('button');
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const willOpen = !item.classList.contains('open');
          closeAllMega();
          if (willOpen) {
            item.classList.add('open');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      });
      document.addEventListener('click', closeAllMega);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllMega(); });

      // Bind Controls
      headerRoot.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
        applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
      });
      headerRoot.querySelector('[data-lang-toggle]')?.addEventListener('click', () => {
        setLang(getLang() === 'id' ? 'en' : 'id');
      });
      headerRoot.querySelector('[data-search-open]')?.addEventListener('click', openSearchModal);
      headerRoot.querySelector('[data-mobile-open]')?.addEventListener('click', openMobileDrawer);
      applyTheme(getTheme());
    }

    // Mobile Bottom Bar
    let bottomBar = document.getElementById('astra-mobile-bar');
    if (!bottomBar) {
      bottomBar = document.createElement('nav');
      bottomBar.id = 'astra-mobile-bar';
      bottomBar.className = 'mobile-bottom-bar no-print';
      bottomBar.setAttribute('aria-label', lang === 'en' ? 'Quick actions' : 'Aksi cepat');
      document.body.appendChild(bottomBar);
    }
    document.body.classList.add('has-mobile-bar');
    const waNum = data.company.whatsapp.replace(/\D/g, '');
    bottomBar.innerHTML = `
      <a href="https://wa.me/${esc(waNum)}?text=${encodeURIComponent(lang === 'en' ? 'Hello Astra Nusa, I would like to inquire about corporate partnership.' : 'Halo Astra Nusa, saya ingin berdiskusi mengenai kerja sama korporat.')}" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
        <span>WhatsApp</span>
      </a>
      <a href="tel:${esc(data.company.phone.replace(/[^+\d]/g, ''))}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span>${lang === 'en' ? 'Call' : 'Telepon'}</span>
      </a>
      <a href="${esc(pagePath('kontak-kerja-sama.html'))}#peta-lokasi">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
        <span>${lang === 'en' ? 'Location' : 'Lokasi'}</span>
      </a>
      <a href="${esc(pagePath('kontak-kerja-sama.html'))}#formulir-proposal">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 4h16v16H4z"/><path d="M22 6l-10 7L2 6"/></svg>
        <span>${lang === 'en' ? 'Inquiry' : 'Pesan'}</span>
      </a>
    `;

    // Footer
    const footerRoot = document.getElementById('astra-footer');
    if (footerRoot) {
      footerRoot.innerHTML = `<footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="${esc(pagePath('index.html'))}" class="brand-link" style="color:#F8F7F4;">
                ${brandMarkSvg(26)}
                <span>${esc(data.company.name)}</span>
              </a>
              <p class="mt-2 text-sm" style="color:#94A3B8;max-width:34ch;line-height:1.65;">
                ${esc(t(data.company.positioning))}
              </p>
              <p class="mt-2 text-xs font-mono" style="color:#94A3B8;">${esc(data.company.registration)}</p>
            </div>
            <div>
              <h4 class="footer-heading">${lang === 'en' ? 'Company' : 'Perusahaan'}</h4>
              <ul class="footer-links">
                <li><a href="${esc(pagePath('profil-sejarah.html'))}">${lang === 'en' ? 'Profile & History' : 'Profil & Sejarah'}</a></li>
                <li><a href="${esc(pagePath('tim-manajemen.html'))}">${lang === 'en' ? 'Team & Management' : 'Tim & Manajemen'}</a></li>
                <li><a href="${esc(pagePath('keunggulan-standar.html'))}">${lang === 'en' ? 'Strengths & Standards' : 'Keunggulan & Standar'}</a></li>
                <li><a href="${esc(pagePath('sertifikasi-pencapaian.html'))}">${lang === 'en' ? 'Certifications' : 'Sertifikasi & Pencapaian'}</a></li>
                <li><a href="${esc(pagePath('galeri-perusahaan.html'))}">${lang === 'en' ? 'Gallery' : 'Galeri Perusahaan'}</a></li>
              </ul>
            </div>
            <div>
              <h4 class="footer-heading">${lang === 'en' ? 'Solutions & Work' : 'Solusi & Karya'}</h4>
              <ul class="footer-links">
                <li><a href="${esc(pagePath('layanan-utama.html'))}">${lang === 'en' ? 'Core Services' : 'Layanan Utama'}</a></li>
                <li><a href="${esc(pagePath('detail-layanan.html'))}">${lang === 'en' ? 'Service Details' : 'Detail Layanan'}</a></li>
                <li><a href="${esc(pagePath('solusi-industri.html'))}">${lang === 'en' ? 'Industry Solutions' : 'Solusi Industri'}</a></li>
                <li><a href="${esc(pagePath('portofolio-proyek.html'))}">${lang === 'en' ? 'Projects Portfolio' : 'Portofolio & Proyek'}</a></li>
                <li><a href="${esc(pagePath('studi-kasus.html'))}">${lang === 'en' ? 'Case Studies' : 'Studi Kasus'}</a></li>
              </ul>
            </div>
            <div>
              <h4 class="footer-heading">${lang === 'en' ? 'Resources' : 'Informasi'}</h4>
              <ul class="footer-links">
                <li><a href="${esc(pagePath('klien-mitra.html'))}">${lang === 'en' ? 'Clients & Partners' : 'Klien & Mitra'}</a></li>
                <li><a href="${esc(pagePath('artikel-wawasan.html'))}">${lang === 'en' ? 'Insights & News' : 'Artikel & Wawasan'}</a></li>
                <li><a href="${esc(pagePath('karier.html'))}">${lang === 'en' ? 'Careers' : 'Karier'}</a></li>
                <li><a href="${esc(pagePath('kontak-kerja-sama.html'))}">${lang === 'en' ? 'Contact & Partnership' : 'Kontak & Kerja Sama'}</a></li>
                <li><a href="${esc(pagePath('admin/login.html'))}">${lang === 'en' ? 'Admin Panel (Demo)' : 'Panel Admin (Demo)'}</a></li>
              </ul>
            </div>
            <div>
              <h4 class="footer-heading">${lang === 'en' ? 'Headquarters' : 'Kantor Pusat'}</h4>
              <p class="text-sm" style="color:#CBD5E1;margin:0 0 0.75rem;line-height:1.55;">${esc(data.branches[0].address)}</p>
              <p class="text-sm font-mono" style="color:#CBD5E1;margin:0 0 0.25rem;">${esc(data.company.phone)}</p>
              <p class="text-sm" style="color:#94A3B8;margin:0 0 0.75rem;">${esc(data.company.email)}</p>
              <p class="text-xs" style="color:#94A3B8;margin:0;">${esc(t(data.company.hours))}</p>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; 2026 ${esc(data.company.legalName)} · ${lang === 'en' ? 'Demo corporate identity, figures, and testimonials are illustrative.' : 'Identitas, angka, legalitas, dan testimoni merupakan data contoh demonstrasi.'}</span>
            <div class="flex gap-3">
              <a href="${esc(data.company.socials.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
              <a href="${esc(data.company.socials.youtube)}" target="_blank" rel="noopener">YouTube</a>
              <a href="${esc(data.company.socials.instagram)}" target="_blank" rel="noopener">Instagram</a>
            </div>
          </div>
        </div>
      </footer>`;
    }

    // Floating WhatsApp + Back to Top (Desktop)
    renderFloatingControls(data);
  }

  function renderFloatingControls(data) {
    const lang = getLang();
    const waNum = data.company.whatsapp.replace(/\D/g, '');
    let waBtn = document.getElementById('astra-wa-float');
    if (!waBtn) {
      waBtn = document.createElement('button');
      waBtn.id = 'astra-wa-float';
      waBtn.type = 'button';
      waBtn.className = 'wa-float no-print';
      waBtn.setAttribute('aria-label', 'WhatsApp');
      waBtn.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>';
      document.body.appendChild(waBtn);

      const pop = document.createElement('div');
      pop.id = 'astra-wa-pop';
      pop.className = 'wa-popover no-print';
      document.body.appendChild(pop);

      waBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        pop.classList.toggle('open');
      });
      document.addEventListener('click', () => pop.classList.remove('open'));
      pop.addEventListener('click', (e) => e.stopPropagation());
    }
    const pop = document.getElementById('astra-wa-pop');
    if (pop) {
      const dests = [
        { label: { id: 'Proposal & Pengembangan Bisnis', en: 'Proposals & Business Dev' }, msg: { id: 'Halo Tim Bisnis Astra Nusa, saya ingin mengajukan diskusi proposal kerja sama.', en: 'Hello Astra Nusa Business Team, I would like to discuss a partnership proposal.' } },
        { label: { id: 'Hubungan Investor & Sekretariat', en: 'Investor Relations & Secretariat' }, msg: { id: 'Halo Sekretariat Astra Nusa, saya membutuhkan informasi korporat.', en: 'Hello Astra Nusa Secretariat, I need corporate dossier information.' } },
        { label: { id: 'Rekrutmen & Karier', en: 'Careers & Recruitment' }, msg: { id: 'Halo Tim HR Astra Nusa, saya ingin bertanya mengenai lowongan aktif.', en: 'Hello Astra Nusa HR Team, I have a question regarding open roles.' } }
      ];
      pop.innerHTML = `<p class="eyebrow" style="margin-bottom:0.5rem;">${lang === 'en' ? 'Select Department' : 'Pilih Tujuan Departemen'}</p>` +
        dests.map(d => `<a class="wa-dest-link" target="_blank" rel="noopener" href="https://wa.me/${esc(waNum)}?text=${encodeURIComponent(t(d.msg))}">${esc(t(d.label))}</a>`).join('');
    }

    let bt = document.getElementById('astra-back-top');
    if (!bt) {
      bt = document.createElement('button');
      bt.id = 'astra-back-top';
      bt.type = 'button';
      bt.className = 'back-top no-print';
      bt.setAttribute('aria-label', lang === 'en' ? 'Back to top' : 'Kembali ke atas');
      bt.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg>';
      bt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      document.body.appendChild(bt);
    }
  }

  // Mobile Drawer
  function openMobileDrawer() {
    let drawer = document.getElementById('astra-mobile-drawer');
    const lang = getLang();
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.id = 'astra-mobile-drawer';
      drawer.className = 'mobile-drawer';
      document.body.appendChild(drawer);
      drawer.addEventListener('click', (e) => { if (e.target === drawer) drawer.classList.remove('open'); });
    }
    const groupHtml = (key) => {
      const g = NAV[key];
      return `<div class="mobile-nav-group">
        <span class="mobile-nav-group-title">${esc(t(g.label))}</span>
        ${g.items.map(i => `<a href="${esc(pagePath(i.file))}">${esc(t(i.title))}</a>`).join('')}
      </div>`;
    };
    drawer.innerHTML = `<div class="mobile-drawer-panel" role="dialog" aria-label="Menu">
      <div class="flex justify-between items-center border-bottom" style="padding-bottom:1rem;margin-bottom:0.5rem;">
        <span class="brand-link">${brandMarkSvg(22)}<span>Astra Nusa</span></span>
        <button type="button" class="btn-icon" data-drawer-close aria-label="${lang === 'en' ? 'Close menu' : 'Tutup menu'}">&times;</button>
      </div>
      <div class="mobile-nav-group"><a href="${esc(pagePath('index.html'))}">${lang === 'en' ? 'Home' : 'Beranda Perusahaan'}</a></div>
      ${groupHtml('perusahaan')}
      ${groupHtml('kapabilitas')}
      ${groupHtml('karya')}
      <div class="mobile-nav-group">
        <a href="${esc(pagePath('artikel-wawasan.html'))}">${lang === 'en' ? 'Insights & News' : 'Artikel & Wawasan'}</a>
        <a href="${esc(pagePath('karier.html'))}">${lang === 'en' ? 'Careers' : 'Karier'}</a>
        <a href="${esc(pagePath('kontak-kerja-sama.html'))}">${lang === 'en' ? 'Contact & Partnership' : 'Kontak & Kerja Sama'}</a>
        <a href="${esc(pagePath('admin/login.html'))}" class="text-accent">${lang === 'en' ? 'Admin Panel (Demo)' : 'Panel Admin (Demo)'}</a>
      </div>
      <div class="flex gap-2 mt-3">
        <button type="button" class="btn btn-outline btn-sm w-full" data-drawer-lang>${lang === 'en' ? 'Bahasa Indonesia' : 'English'}</button>
        <button type="button" class="btn btn-primary btn-sm w-full" data-drawer-theme>${document.documentElement.classList.contains('dark') ? (lang === 'en' ? 'Light' : 'Terang') : (lang === 'en' ? 'Dark' : 'Gelap')}</button>
      </div>
    </div>`;
    drawer.querySelector('[data-drawer-close]')?.addEventListener('click', () => drawer.classList.remove('open'));
    drawer.querySelector('[data-drawer-lang]')?.addEventListener('click', () => {
      setLang(getLang() === 'id' ? 'en' : 'id');
      drawer.classList.remove('open');
    });
    drawer.querySelector('[data-drawer-theme]')?.addEventListener('click', () => {
      applyTheme(document.documentElement.classList.contains('dark') ? 'light' : 'dark');
      drawer.classList.remove('open');
    });
    requestAnimationFrame(() => drawer.classList.add('open'));
  }

  // Global Website Search Modal
  function openSearchModal() {
    let modal = document.getElementById('astra-search-modal');
    const lang = getLang();
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'astra-search-modal';
      modal.className = 'modal-backdrop';
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
    }
    const data = window.loadAstraData();
    const index = [
      ...Object.values(NAV).flatMap(g => g.items.map(i => ({ type: t(g.label), title: t(i.title), sub: t(i.sub), href: pagePath(i.file) }))),
      ...data.services.map(s => ({ type: lang === 'en' ? 'Service' : 'Layanan', title: t(s.title), sub: t(s.summary), href: pagePath('detail-layanan.html') + '?slug=' + encodeURIComponent(s.slug) })),
      ...data.projects.map(p => ({ type: lang === 'en' ? 'Project' : 'Proyek', title: t(p.title), sub: t(p.summary), href: pagePath('portofolio-proyek.html') + '#' + encodeURIComponent(p.slug) })),
      ...data.articles.map(a => ({ type: lang === 'en' ? 'Article' : 'Artikel', title: t(a.title), sub: t(a.excerpt), href: pagePath('artikel-wawasan.html') + '#' + encodeURIComponent(a.slug) })),
      ...data.jobs.map(j => ({ type: lang === 'en' ? 'Career' : 'Karier', title: t(j.title), sub: t(j.department) + ' · ' + t(j.location), href: pagePath('karier.html') }))
    ];
    modal.innerHTML = `<div class="modal-panel" role="dialog" aria-modal="true" aria-label="${lang === 'en' ? 'Search website' : 'Pencarian website'}">
      <button type="button" class="modal-close" data-close aria-label="${lang === 'en' ? 'Close' : 'Tutup'}">&times;</button>
      <p class="eyebrow">${lang === 'en' ? 'Search Index' : 'Pencarian Seluruh Website'}</p>
      <input type="search" id="astra-search-input" class="input" placeholder="${lang === 'en' ? 'Search services, projects, articles, careers...' : 'Cari layanan, proyek, artikel, karier...'}" autofocus />
      <div id="astra-search-results" class="mt-3" style="max-height:360px;overflow-y:auto;"></div>
    </div>`;
    modal.querySelector('[data-close]').addEventListener('click', () => modal.classList.remove('open'));
    const input = modal.querySelector('#astra-search-input');
    const results = modal.querySelector('#astra-search-results');
    const render = (q) => {
      const term = q.trim().toLowerCase();
      const hits = term
        ? index.filter(it => (it.title + ' ' + it.sub + ' ' + it.type).toLowerCase().includes(term)).slice(0, 12)
        : index.slice(0, 6);
      if (!hits.length) {
        results.innerHTML = `<p class="text-sm text-muted">${lang === 'en' ? 'No matching results found.' : 'Tidak ditemukan hasil yang sesuai.'}</p>`;
        return;
      }
      results.innerHTML = hits.map(h => `<a href="${esc(h.href)}" class="mega-link" style="padding-block:0.85rem;">
        <span class="text-accent" style="font-size:0.7rem;letter-spacing:0.12em;text-transform:uppercase;font-weight:600;">${esc(h.type)}</span>
        <strong>${esc(h.title)}</strong>
        <span>${esc(h.sub)}</span>
      </a>`).join('');
    };
    render('');
    input.addEventListener('input', () => render(input.value));
    modal.classList.add('open');
    setTimeout(() => input.focus(), 60);
  }
  window.astraOpenSearch = openSearchModal;

  // Apply declarative [data-i18n-id] & [data-i18n-en] translations
  function applyTranslations() {
    const lang = getLang();
    document.querySelectorAll('[data-i18n-id]').forEach(el => {
      const txt = lang === 'en' ? (el.getAttribute('data-i18n-en') || el.getAttribute('data-i18n-id')) : el.getAttribute('data-i18n-id');
      if (el.hasAttribute('data-i18n-html')) el.innerHTML = txt;
      else el.textContent = txt;
    });
    document.querySelectorAll('[data-ph-id]').forEach(el => {
      el.setAttribute('placeholder', lang === 'en' ? (el.getAttribute('data-ph-en') || el.getAttribute('data-ph-id')) : el.getAttribute('data-ph-id'));
    });
    renderChrome();
  }

  // Lightbox Modal
  function openLightbox(items, startIndex) {
    let idx = startIndex || 0;
    let modal = document.getElementById('astra-lightbox');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'astra-lightbox';
      modal.className = 'modal-backdrop';
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
    }
    const draw = () => {
      const cur = items[idx];
      modal.innerHTML = `<div class="modal-panel wide" role="dialog" aria-modal="true" style="padding:1.25rem;">
        <button type="button" class="modal-close" data-close aria-label="Tutup">&times;</button>
        <div style="background:var(--surface-muted);margin-top:2.25rem;">
          <img src="${esc(assetPath('images/' + cur.image))}" alt="${esc(t(cur.caption))}" style="width:100%;max-height:66vh;object-fit:contain;margin:0 auto;" />
        </div>
        <div class="flex justify-between items-center gap-2 mt-2 flex-wrap">
          <p class="text-sm text-secondary" style="margin:0;">${esc(t(cur.caption))}</p>
          <div class="flex gap-1 items-center">
            <span class="font-mono text-xs text-muted">${idx + 1} / ${items.length}</span>
            <button type="button" class="btn btn-outline btn-sm" data-prev>&larr;</button>
            <button type="button" class="btn btn-outline btn-sm" data-next>&rarr;</button>
          </div>
        </div>
      </div>`;
      modal.querySelector('[data-close]').addEventListener('click', () => modal.classList.remove('open'));
      modal.querySelector('[data-prev]').addEventListener('click', () => { idx = (idx - 1 + items.length) % items.length; draw(); });
      modal.querySelector('[data-next]').addEventListener('click', () => { idx = (idx + 1) % items.length; draw(); });
    };
    draw();
    modal.classList.add('open');
  }
  window.astraOpenLightbox = openLightbox;

  // Project Comparison (max 3 items) & Favorites
  function getCompare() {
    try { return JSON.parse(localStorage.getItem(COMPARE_KEY) || '[]'); } catch { return []; }
  }
  function getFavs() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); } catch { return []; }
  }
  function toggleCompare(id) {
    let list = getCompare();
    const lang = getLang();
    if (list.includes(id)) list = list.filter(x => x !== id);
    else {
      if (list.length >= 3) {
        toast(lang === 'en' ? 'Maximum 3 projects can be compared.' : 'Maksimal 3 proyek yang dapat dibandingkan.');
        return list;
      }
      list.push(id);
    }
    localStorage.setItem(COMPARE_KEY, JSON.stringify(list));
    updateCompareTray();
    return list;
  }
  function toggleFav(id) {
    let list = getFavs();
    const lang = getLang();
    if (list.includes(id)) {
      list = list.filter(x => x !== id);
      toast(lang === 'en' ? 'Removed from saved list.' : 'Dihapus dari daftar favorit.');
    } else {
      list.push(id);
      toast(lang === 'en' ? 'Added to saved list.' : 'Disimpan ke daftar favorit.');
    }
    localStorage.setItem(FAV_KEY, JSON.stringify(list));
    return list;
  }
  window.astraCompare = { get: getCompare, toggle: toggleCompare, clear: () => { localStorage.setItem(COMPARE_KEY, '[]'); updateCompareTray(); } };
  window.astraFavs = { get: getFavs, toggle: toggleFav };

  function updateCompareTray() {
    const list = getCompare();
    const lang = getLang();
    let tray = document.getElementById('astra-compare-tray');
    if (!tray) {
      tray = document.createElement('div');
      tray.id = 'astra-compare-tray';
      tray.className = 'compare-tray no-print';
      document.body.appendChild(tray);
    }
    if (!list.length) {
      tray.classList.remove('open');
      return;
    }
    tray.innerHTML = `<span class="text-sm font-mono">${list.length}/3 ${lang === 'en' ? 'selected' : 'dipilih'}</span>
      <button type="button" class="btn btn-accent btn-sm" data-open-compare>${lang === 'en' ? 'Compare' : 'Bandingkan'}</button>
      <button type="button" class="text-xs" style="color:#CBD5E1;" data-clear-compare>${lang === 'en' ? 'Clear' : 'Hapus'}</button>`;
    tray.querySelector('[data-open-compare]').addEventListener('click', openCompareModal);
    tray.querySelector('[data-clear-compare]').addEventListener('click', () => {
      window.astraCompare.clear();
      document.dispatchEvent(new CustomEvent('astra:comparechange'));
    });
    tray.classList.add('open');
  }
  function openCompareModal() {
    const data = window.loadAstraData();
    const list = getCompare().map(id => data.projects.find(p => p.id === id)).filter(Boolean);
    const lang = getLang();
    if (!list.length) return;
    let modal = document.getElementById('astra-compare-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'astra-compare-modal';
      modal.className = 'modal-backdrop';
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
    }
    const row = (label, fn) => `<tr><th scope="row">${esc(label)}</th>${list.map(p => `<td>${esc(fn(p))}</td>`).join('')}</tr>`;
    modal.innerHTML = `<div class="modal-panel wide" role="dialog" aria-modal="true">
      <button type="button" class="modal-close" data-close aria-label="Tutup">&times;</button>
      <p class="eyebrow">${lang === 'en' ? 'Project Comparison' : 'Perbandingan Proyek'}</p>
      <h2 class="section-title mb-3">${lang === 'en' ? 'Side-by-Side Matrix' : 'Matriks Perbandingan (Maks. 3)'}</h2>
      <div class="data-table-wrap"><table class="data-table">
        <thead><tr><th>${lang === 'en' ? 'Attribute' : 'Parameter'}</th>${list.map(p => `<th>${esc(t(p.title))}</th>`).join('')}</tr></thead>
        <tbody>
          ${row(lang === 'en' ? 'Category' : 'Kategori', p => t(p.categoryLabel))}
          ${row(lang === 'en' ? 'Year' : 'Tahun', p => p.year)}
          ${row(lang === 'en' ? 'Location' : 'Lokasi', p => t(p.location))}
          ${row(lang === 'en' ? 'Role' : 'Peran', p => t(p.role))}
          ${row(lang === 'en' ? 'Indicative Value' : 'Nilai Proyek', p => p.value)}
          ${row(lang === 'en' ? 'Duration' : 'Durasi', p => p.duration)}
          ${row(lang === 'en' ? 'Scale / Capacity' : 'Kapasitas', p => p.capacity)}
          ${row(lang === 'en' ? 'Measured Outcome' : 'Hasil Utama', p => t(p.result))}
        </tbody>
      </table></div>
    </div>`;
    modal.querySelector('[data-close]').addEventListener('click', () => modal.classList.remove('open'));
    modal.classList.add('open');
  }

  // Printable Company Profile Generator
  function downloadCompanyProfile() {
    const data = window.loadAstraData();
    const lang = getLang();
    const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(data.company.name)} — Company Profile 2026</title>
    <style>body{font-family:Georgia,serif;color:#0F172A;max-width:860px;margin:0 auto;padding:40px 28px;line-height:1.6;}
    h1{font-size:38px;margin:0 0 8px;}h2{font-size:22px;border-bottom:1px solid #0F172A;padding-bottom:6px;margin-top:32px;}
    .meta{font-family:sans-serif;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#8B6A3E;}
    .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin:24px 0;padding:18px 0;border-top:1px solid #cbd5e1;border-bottom:1px solid #cbd5e1;}
    .kpi{font-family:monospace;font-size:24px;font-weight:bold;}.lbl{font-family:sans-serif;font-size:12px;color:#475569;}
    table{width:100%;border-collapse:collapse;font-family:sans-serif;font-size:13px;}th,td{text-align:left;padding:8px;border-bottom:1px solid #e2e8f0;}
    .note{font-family:sans-serif;font-size:11px;color:#64748b;margin-top:36px;}</style></head><body>
    <p class="meta">${esc(data.company.legalName)} · Company Profile 2026 (Demo)</p>
    <h1>${esc(data.company.name)}</h1>
    <p>${esc(t(data.company.positioning))}</p>
    <div class="grid">${data.kpis.map(k => `<div><div class="kpi">${esc(k.value)}</div><div class="lbl">${esc(t(k.label))}</div></div>`).join('')}</div>
    <h2>${lang === 'en' ? 'Core Services' : 'Layanan Utama'}</h2>
    <table><thead><tr><th>#</th><th>${lang === 'en' ? 'Service' : 'Layanan'}</th><th>${lang === 'en' ? 'Summary' : 'Ringkasan'}</th></tr></thead>
    <tbody>${data.services.map(s => `<tr><td>${esc(s.code)}</td><td><strong>${esc(t(s.title))}</strong></td><td>${esc(t(s.summary))}</td></tr>`).join('')}</tbody></table>
    <h2>${lang === 'en' ? 'Selected Projects' : 'Portofolio Proyek Pilihan'}</h2>
    <table><thead><tr><th>${lang === 'en' ? 'Year' : 'Tahun'}</th><th>${lang === 'en' ? 'Project' : 'Proyek'}</th><th>${lang === 'en' ? 'Location' : 'Lokasi'}</th><th>${lang === 'en' ? 'Outcome' : 'Hasil'}</th></tr></thead>
    <tbody>${data.projects.slice(0, 5).map(p => `<tr><td>${esc(p.year)}</td><td><strong>${esc(t(p.title))}</strong></td><td>${esc(t(p.location))}</td><td>${esc(t(p.result))}</td></tr>`).join('')}</tbody></table>
    <h2>${lang === 'en' ? 'Contact' : 'Kontak'}</h2>
    <p style="font-family:sans-serif;font-size:13px;">${esc(data.branches[0].address)}<br>${esc(data.company.phone)} · ${esc(data.company.email)}</p>
    <p class="note">${lang === 'en' ? 'Generated as a printable HTML dossier from the Astra Nusa Enterprise Demo. Use your browser Print -> Save as PDF.' : 'Dokumen ringkasan profil perusahaan siap cetak dari Demo Astra Nusa Enterprise. Gunakan menu Cetak browser -> Simpan sebagai PDF.'}</p>
    </body></html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Astra-Nusa-Company-Profile-2026-Demo.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast(lang === 'en' ? 'Company Profile dossier downloaded.' : 'Ringkasan Company Profile berhasil diunduh.');
  }
  window.astraDownloadProfile = downloadCompanyProfile;

  // Scroll Progress + Signature Scroll-Drawn Growth Line + Back to Top + Reveal
  function setupScrollEffects() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Reveal Observer
    const reveals = document.querySelectorAll('.reveal');
    if (reduced || !('IntersectionObserver' in window)) {
      reveals.forEach(el => el.classList.add('in-view'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('in-view');
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
      reveals.forEach(el => io.observe(el));
    }

    // Prepare growth line paths
    const growthPaths = Array.from(document.querySelectorAll('[data-growth-path]'));
    growthPaths.forEach(p => {
      const len = p.getTotalLength();
      p.dataset.totalLen = String(len);
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = reduced ? '0' : `${len * 0.45}`;
    });

    const onScroll = () => {
      const sc = window.scrollY || document.documentElement.scrollTop;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const bar = document.getElementById('reading-progress-bar');
      if (bar) bar.style.transform = `scaleX(${Math.min(1, sc / max)})`;
      const bt = document.getElementById('astra-back-top');
      if (bt) bt.classList.toggle('visible', sc > 420);

      if (!reduced) {
        growthPaths.forEach(p => {
          const rect = p.getBoundingClientRect();
          const vh = window.innerHeight;
          const progress = Math.max(0, Math.min(1, (vh * 0.92 - rect.top) / (vh * 0.65)));
          const len = parseFloat(p.dataset.totalLen || '600');
          p.style.strokeDashoffset = `${len * (1 - progress)}`;
        });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Init on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.lang = getLang();
    applyTranslations();
    updateCompareTray();
    setupScrollEffects();

    // Global shortcut Ctrl/Cmd+K for search
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
      }
    });

    // Global company profile buttons
    document.querySelectorAll('[data-download-profile]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        downloadCompanyProfile();
      });
    });

    document.dispatchEvent(new CustomEvent('astra:ready', { detail: { lang: getLang() } }));
  });
})();
