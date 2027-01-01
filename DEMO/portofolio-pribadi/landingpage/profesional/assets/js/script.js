(() => {
  'use strict';

  const WA_NUMBER = '6281234567890';
  let lang = 'id';
  let skillTab = 'design';
  let projFilter = 'all';
  let reviewIdx = 0;
  let lbIdx = -1;
  let preparedMsg = '';

  const SKILLS = {
    design: {
      index: '01',
      title: { id: 'Desain Produk', en: 'Product Design' },
      desc: {
        id: 'Pemetaan alur pengguna, perancangan antarmuka responsif, dan purwarupa interaktif untuk web serta seluler.',
        en: 'User flow architecture, responsive interface craft, and interactive prototyping across web and mobile.',
      },
      items: [
        { name: 'UI / UX Architecture', pct: 94, note: { id: 'Alur produk & wireframing', en: 'Flows & wireframing' } },
        { name: 'Design Systems & Tokens', pct: 92, note: { id: 'Komponen terstandar multi-brand', en: 'Multi-brand libraries' } },
        { name: 'Interactive Prototyping', pct: 88, note: { id: 'Micro-interaction & validasi', en: 'Motion & quick testing' } },
      ],
    },
    brand: {
      index: '02',
      title: { id: 'Sistem Merek', en: 'Brand Systems' },
      desc: {
        id: 'Identitas visual tenang yang konsisten dari layar ponsel hingga materi cetak editorial.',
        en: 'Calm visual identity languages translating smoothly from screens to tactile print.',
      },
      items: [
        { name: 'Visual Identity & Logo', pct: 89, note: { id: 'Monogram, grid & panduan merek', en: 'Marks, grids & guides' } },
        { name: 'Editorial Typography', pct: 91, note: { id: 'Pasangan huruf & ritme baca', en: 'Type pairing & cadence' } },
        { name: 'Art Direction Web', pct: 86, note: { id: 'Arahan foto & palet warna', en: 'Photography & palette' } },
      ],
    },
    tools: {
      index: '03',
      title: { id: 'Alat & Implementasi', en: 'Tools & Frontend' },
      desc: {
        id: 'Terbiasa bekerja berdampingan dengan pengembang web agar hasil akhir tetap setia pada desain.',
        en: 'Collaborating closely with engineers so shipped builds match design intent.',
      },
      items: [
        { name: 'Figma & Variables', pct: 95, note: { id: 'Auto layout & token modes', en: 'Auto layout & tokens' } },
        { name: 'HTML5 / CSS3 / Tailwind', pct: 84, note: { id: 'Prototipe responsif di browser', en: 'Responsive prototypes' } },
        { name: 'Notion & Linear Docs', pct: 90, note: { id: 'Dokumentasi serah terima rapi', en: 'Clean handoff specs' } },
      ],
    },
  };

  const PROJECTS = [
    {
      id: 'solis',
      index: '01',
      filter: 'product',
      year: '2026',
      client: 'Solis Wellbeing (Contoh)',
      img: 'assets/images/nw-03-project-app.webp',
      cat: { id: 'Produk Digital', en: 'Digital Product' },
      role: { id: 'Lead Product Designer', en: 'Lead Product Designer' },
      title: { id: 'Solis — Aplikasi Tidur & Napas', en: 'Solis — Sleep & Breath App' },
      sum: {
        id: 'Merancang ulang alur latihan pernapasan malam agar terasa hening tanpa notifikasi berlebihan.',
        en: 'Redesigned evening breathing routines to feel calmer without notification fatigue.',
      },
      out: { id: 'Penyelesaian sesi +28% pada uji purwarupa (contoh).', en: 'Session completion +28% in prototype test (sample).' },
      bg: { id: 'Solis ingin keluar dari tampilan aplikasi kebugaran yang padat angka menuju ruang malam sejuk.', en: 'Solis sought a quiet evening companion optimized for low-light legibility.' },
      ch: { id: 'Pengguna lama bingung memilih program pertama.', en: 'Returning users felt overwhelmed by nested program lists.' },
      ap: { id: 'Menyederhanakan navigasi jadi 3 jalur utama dengan mode midnight navy lembut.', en: 'Condensed navigation into three calm tracks with soft midnight navy palette.' },
      metrics: [{ k: { id: 'Penyelesaian', en: 'Completion' }, v: '+28%' }, { k: { id: 'Langkah', en: 'Taps' }, v: '4 → 2' }, { k: { id: 'Durasi', en: 'Timeline' }, v: '6 wks' }],
    },
    {
      id: 'karsa',
      index: '02',
      filter: 'system',
      year: '2025',
      client: 'Karsa Finance (Contoh)',
      img: 'assets/images/nw-04-project-web.webp',
      cat: { id: 'Sistem Desain', en: 'Design System' },
      role: { id: 'Design Systems Architect', en: 'Design Systems Architect' },
      title: { id: 'Karsa — Dasbor Arus Kas UMKM', en: 'Karsa — Cashflow Workspace' },
      sum: {
        id: 'Membangun fondasi 68 komponen web modular dan palet grafik biru-perak yang tenang.',
        en: 'Built a 68-component modular web foundation with restrained blue-silver data tones.',
      },
      out: { id: 'Inkonsistensi UI saat QA turun 42% (contoh).', en: 'UI QA discrepancies down 42% (sample).' },
      bg: { id: 'Modul faktur dan rekonsiliasi berkembang cepat sehingga visual antar tim mulai berbeda.', en: 'As modules scaled quickly, visual drift emerged across parallel squads.' },
      ch: { id: 'Menyatukan 40+ komponen lama tanpa menghentikan rilis mingguan.', en: 'Unifying 40+ legacy widgets without halting weekly releases.' },
      ap: { id: 'Menetapkan skala spasi 4px dan token warna semantik bertahap per sprint.', en: 'Defined a 4px scale and semantic tokens phased cleanly across sprints.' },
      metrics: [{ k: { id: 'Temuan QA', en: 'QA Issues' }, v: '−42%' }, { k: { id: 'Komponen', en: 'Components' }, v: '68' }, { k: { id: 'Durasi', en: 'Timeline' }, v: '8 wks' }],
    },
    {
      id: 'vela',
      index: '03',
      filter: 'brand',
      year: '2025',
      client: 'Vela Architecture (Contoh)',
      img: 'assets/images/nw-05-project-brand.webp',
      cat: { id: 'Identitas Merek', en: 'Brand Identity' },
      role: { id: 'Brand & Web Designer', en: 'Brand & Web Designer' },
      title: { id: 'Vela — Identitas & Web Studio', en: 'Vela — Studio Identity & Web' },
      sum: {
        id: 'Menyusun sistem merek mulai dari monogram embos hingga halaman presentasi daring.',
        en: 'Crafted a complete brand system from embossed stationery to digital portfolio.',
      },
      out: { id: 'Rata-rata waktu baca halaman naik +35% (contoh).', en: 'Average portfolio read time +35% (sample).' },
      bg: { id: 'Vela membutuhkan citra presisi struktural namun tetap hangat untuk klien hunian privat.', en: 'Vela sought structural precision balanced with warmth for residential clients.' },
      ch: { id: 'Menghindari kesan korporat dingin di cetak maupun web.', en: 'Avoiding stiff corporate tone across cotton print and screens.' },
      ap: { id: 'Memadukan navy pekat, biru kabut pucat, dan foil perak matte.', en: 'Paired midnight navy, misted pale blue, and matte silver foil.' },
      metrics: [{ k: { id: 'Durasi Baca', en: 'Read Time' }, v: '+35%' }, { k: { id: 'Template', en: 'Assets' }, v: '18' }, { k: { id: 'Durasi', en: 'Timeline' }, v: '5 wks' }],
    },
  ];

  const GALLERY = [
    { src: 'assets/images/nw-01-portrait.webp', idx: '01', title: { id: 'Potret Studio — Jakarta', en: 'Studio Portrait — Jakarta' }, note: { id: 'Profil', en: 'Portrait' } },
    { src: 'assets/images/nw-03-project-app.webp', idx: '02', title: { id: 'Solis Mobile UI', en: 'Solis Mobile UI' }, note: { id: 'Produk', en: 'Product' } },
    { src: 'assets/images/nw-04-project-web.webp', idx: '03', title: { id: 'Karsa Web System', en: 'Karsa Web System' }, note: { id: 'Sistem', en: 'System' } },
    { src: 'assets/images/nw-05-project-brand.webp', idx: '04', title: { id: 'Vela Brand Suite', en: 'Vela Brand Suite' }, note: { id: 'Merek', en: 'Brand' } },
    { src: 'assets/images/nw-02-workspace.webp', idx: '05', title: { id: 'Ruang Kerja Harian', en: 'Daily Studio Desk' }, note: { id: 'Proses', en: 'Studio' } },
    { src: 'assets/images/nw-06-workshop.webp', idx: '06', title: { id: 'Sesi Tinjauan Sistem', en: 'System Review Session' }, note: { id: 'Kolaborasi', en: 'Process' } },
  ];

  const ARTICLES = [
    {
      cat: { id: 'Sistem Desain', en: 'Design Systems' },
      meta: '14 Okt 2026 · 4 mnt',
      title: { id: 'Mengapa Antarmuka yang Baik Jarang Berteriak', en: 'Why Thoughtful Interfaces Rarely Shout' },
      body: {
        id: 'Banyak aplikasi modern terasa melelahkan bukan karena fitur yang terlalu banyak, melainkan karena setiap elemen bersaing memperebutkan perhatian yang sama. Dengan menetapkan hirarki ukuran angka, batas garis lembut, serta palet warna terbatas, informasi penting tampil menonjol secara alami.',
        en: 'Many modern apps feel tiring because every widget competes equally for attention. Restrained scale, soft borders, and a disciplined palette let critical content stand out effortlessly.',
      },
    },
    {
      cat: { id: 'Kolaborasi', en: 'Collaboration' },
      meta: '28 Sep 2026 · 5 mnt',
      title: { id: 'Checklist Serah Terima Figma ke Frontend', en: 'Practical Figma-to-Frontend Handoff Notes' },
      body: {
        id: 'Selalu sertakan kondisi kosong, status fokus keyboard, dan rentang layar ponsel 360px di sisi desktop. Penamaan token berdasarkan fungsi juga memudahkan perubahan tema di masa depan tanpa merusak konsistensi komponen.',
        en: 'Always document empty states, keyboard focus outlines, and 360px mobile layouts alongside desktop frames. Semantic token names make future theme updates safe.',
      },
    },
    {
      cat: { id: 'Tipografi', en: 'Typography' },
      meta: '09 Agu 2026 · 3 mnt',
      title: { id: 'Menggunakan Angka Indeks Besar sebagai Penanda Ritme', en: 'Using Oversized Numerals for Editorial Pace' },
      body: {
        id: 'Pada halaman portofolio panjang, angka indeks seperti 01, 02, dan 03 bekerja sebagai jangkar mata alami. Dengan huruf sans bulat tabular serta warna perak lembut, angka membangun keteraturan sekaligus meninggalkan ruang putih yang tenang.',
        en: 'On long portfolios, index numerals like 01, 02, and 03 act as natural anchors—adding order while keeping white space calm.',
      },
    },
  ];

  const REVIEWS = [
    {
      q: {
        id: '“Nara membawa ketenangan luar biasa ke rapat produk kami. Keputusan antarmuka terasa masuk akal, terdokumentasi rapi, dan tim engineer langsung nyaman mengerjakannya.”',
        en: '“Nara brought remarkable calm into our product reviews. Every interface choice felt reasoned and straightforward for engineers to build.”',
      },
      name: 'Dimas Prakoso (Contoh)',
      meta: { id: 'Head of Product, Karsa Finance · Sistem Desain', en: 'Head of Product, Karsa Finance · Design System' },
    },
    {
      q: {
        id: '“Alih-alih mengejar tren sesaat, ia membantu Solis menemukan ritme visual yang benar-benar terasa damai saat dibuka menjelang tidur.”',
        en: '“Rather than chasing loud trends, he helped Solis discover a visual cadence that genuinely feels restful at night.”',
      },
      name: 'Ayu Larasati (Contoh)',
      meta: { id: 'Co-Founder, Solis Wellbeing · Produk Seluler', en: 'Co-Founder, Solis Wellbeing · Mobile Product' },
    },
    {
      q: {
        id: '“Mulai dari kartu nama embos hingga tampilan situs portofolio, semuanya berbicara dengan nada tenang dan presisi yang sama.”',
        en: '“From embossed stationery to the portfolio page, everything speaks in the same poised tone.”',
      },
      name: 'Reza Gunawan (Contoh)',
      meta: { id: 'Principal Architect, Vela · Identitas & Web', en: 'Principal Architect, Vela · Identity & Web' },
    },
  ];

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const renderSkills = () => {
    const s = SKILLS[skillTab];
    document.getElementById('skill-idx').textContent = s.index;
    document.getElementById('skill-title').textContent = s.title[lang];
    document.getElementById('skill-desc').textContent = s.desc[lang];
    document.getElementById('skill-bars').innerHTML = s.items
      .map(
        (it) => `
      <div class="skill-row">
        <div class="skill-top">
          <div><strong>${esc(it.name)}</strong><div style="font-size:12px;color:var(--ink-muted)">${esc(it.note[lang])}</div></div>
          <span class="mono" style="font-size:12px;color:var(--steel)">${it.pct}%</span>
        </div>
        <div class="skill-track"><div class="skill-fill" style="width:${it.pct}%"></div></div>
      </div>`
      )
      .join('');
    document.querySelectorAll('[data-skill-tab]').forEach((btn) => {
      const active = btn.dataset.skillTab === skillTab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  };

  const renderProjects = () => {
    const list = projFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.filter === projFilter);
    const grid = document.getElementById('projects-grid');
    grid.innerHTML = list
      .map(
        (p) => `
      <article class="proj-card">
        <button type="button" class="proj-media" data-open-cs="${p.id}" aria-label="${esc(p.title[lang])}">
          <img src="${p.img}" alt="${esc(p.title[lang])}" loading="lazy" />
        </button>
        <div class="proj-body">
          <div class="proj-meta"><span>CASE ${p.index} · ${esc(p.cat[lang])}</span><span>${p.year}</span></div>
          <h3 class="proj-title">${esc(p.title[lang])}</h3>
          <p class="proj-desc">${esc(p.sum[lang])}</p>
          <p class="proj-outcome">${esc(p.out[lang])}</p>
          <button type="button" class="btn btn-outline-light btn-sm proj-btn" data-open-cs="${p.id}">
            <span>${lang === 'id' ? 'Baca Studi Kasus' : 'Read Case Study'}</span><span>↗</span>
          </button>
        </div>
      </article>`
      )
      .join('');
    grid.querySelectorAll('[data-open-cs]').forEach((b) =>
      b.addEventListener('click', () => openCaseModal(b.dataset.openCs))
    );
    document.querySelectorAll('[data-proj-filter]').forEach((btn) => {
      const active = btn.dataset.projFilter === projFilter;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  };

  const renderReview = () => {
    const r = REVIEWS[reviewIdx];
    document.getElementById('rev-quote').textContent = r.q[lang];
    document.getElementById('rev-name').textContent = r.name;
    document.getElementById('rev-meta').textContent = r.meta[lang];
    document.getElementById('rev-count').textContent =
      `${String(reviewIdx + 1).padStart(2, '0')} / ${String(REVIEWS.length).padStart(2, '0')}`;
  };

  const applyLang = () => {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-id][data-en]').forEach((el) => {
      el.textContent = el.dataset[lang];
    });
    document.querySelectorAll('[data-lang-btn]').forEach((b) => {
      b.classList.toggle('active', b.dataset.langBtn === lang);
    });
    const m = document.getElementById('mobile-lang');
    if (m) m.textContent = lang === 'id' ? 'EN' : 'ID';
    renderSkills();
    renderProjects();
    renderReview();
  };

  const openCaseModal = (id) => {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p) return;
    document.getElementById('cs-code').textContent = `CASE ${p.index} · ${p.year} · ${p.client}`;
    document.getElementById('cs-img').src = p.img;
    document.getElementById('cs-img').alt = p.title[lang];
    document.getElementById('cs-title').textContent = p.title[lang];
    document.getElementById('cs-bg').textContent = p.bg[lang];
    document.getElementById('cs-ch').textContent = p.ch[lang];
    document.getElementById('cs-ap').textContent = p.ap[lang];
    document.getElementById('cs-metrics').innerHTML = p.metrics
      .map(
        (m) =>
          `<div><strong class="display" style="font-size:28px;color:var(--steel)">${m.v}</strong><div style="font-size:12px;color:var(--ink-muted)">${esc(m.k[lang])}</div></div>`
      )
      .join('');
    document.getElementById('cs-wa').href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
      (lang === 'id' ? 'Halo Nara, saya tertarik proyek serupa ' : 'Hello Nara, interested in ') + p.title[lang]
    )}`;
    document.getElementById('cs-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const openArticleModal = (idx) => {
    const a = ARTICLES[idx];
    if (!a) return;
    document.getElementById('art-meta').textContent = `${a.cat[lang]} · ${a.meta}`;
    document.getElementById('art-title').textContent = a.title[lang];
    document.getElementById('art-body').textContent = a.body[lang];
    document.getElementById('art-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const openLightbox = (idx) => {
    lbIdx = idx;
    const g = GALLERY[idx];
    document.getElementById('lb-img').src = g.src;
    document.getElementById('lb-img').alt = g.title[lang];
    document.getElementById('lb-count').textContent = `${g.idx} / 0${GALLERY.length} · ${g.note[lang]}`;
    document.getElementById('lb-title').textContent = g.title[lang];
    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeAll = () => {
    document.getElementById('cs-modal').classList.remove('open');
    document.getElementById('art-modal').classList.remove('open');
    document.getElementById('lightbox').classList.remove('open');
    document.getElementById('mobile-drawer').classList.remove('open');
    document.body.style.overflow = '';
    lbIdx = -1;
  };

  const pill = document.getElementById('header-pill');
  const syncScroll = () => pill.classList.toggle('scrolled', window.scrollY > 56);
  syncScroll();
  window.addEventListener('scroll', syncScroll, { passive: true });

  document.querySelectorAll('[data-lang-btn]').forEach((b) =>
    b.addEventListener('click', () => {
      lang = b.dataset.langBtn;
      applyLang();
    })
  );
  document.getElementById('mobile-lang')?.addEventListener('click', () => {
    lang = lang === 'id' ? 'en' : 'id';
    applyLang();
  });

  document.getElementById('drawer-open')?.addEventListener('click', () => {
    document.getElementById('mobile-drawer').classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  document.getElementById('drawer-close')?.addEventListener('click', closeAll);

  // Tutup menu otomatis saat layar berubah ke ukuran desktop
  const desktopView = window.matchMedia('(min-width: 1024px)');
  const closeMenuOnDesktop = () => {
    const menu = document.getElementById('mobile-drawer');
    if (!desktopView.matches || !menu.classList.contains('open')) return;
    menu.classList.remove('open');
    document.body.style.overflow = '';
  };
  if (desktopView.addEventListener) desktopView.addEventListener('change', closeMenuOnDesktop);
  else desktopView.addListener(closeMenuOnDesktop);
  document.querySelectorAll('#mobile-drawer a').forEach((a) => a.addEventListener('click', closeAll));

  document.querySelectorAll('[data-skill-tab]').forEach((b) =>
    b.addEventListener('click', () => {
      skillTab = b.dataset.skillTab;
      renderSkills();
    })
  );
  document.querySelectorAll('[data-proj-filter]').forEach((b) =>
    b.addEventListener('click', () => {
      projFilter = b.dataset.projFilter;
      renderProjects();
    })
  );
  document.querySelectorAll('[data-select-topic]').forEach((b) =>
    b.addEventListener('click', () => {
      const sel = document.getElementById('f-topic');
      if (sel) sel.value = b.dataset.selectTopic;
      document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' });
    })
  );

  document.querySelectorAll('[data-art]').forEach((b) =>
    b.addEventListener('click', () => openArticleModal(Number(b.dataset.art)))
  );
  document.querySelectorAll('[data-lb]').forEach((b) =>
    b.addEventListener('click', () => openLightbox(Number(b.dataset.lb)))
  );

  document.getElementById('cs-close')?.addEventListener('click', closeAll);
  document.getElementById('art-close')?.addEventListener('click', closeAll);
  document.getElementById('lb-close')?.addEventListener('click', closeAll);
  document.getElementById('lb-prev')?.addEventListener('click', () => openLightbox((lbIdx - 1 + GALLERY.length) % GALLERY.length));
  document.getElementById('lb-next')?.addEventListener('click', () => openLightbox((lbIdx + 1) % GALLERY.length));

  ['cs-modal', 'art-modal', 'lightbox'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', (e) => {
      if (e.target.id === id) closeAll();
    });
  });

  document.querySelectorAll('[data-youtube-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.youtubeId;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
      iframe.title = btn.getAttribute('aria-label') || 'Video';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      btn.parentElement.innerHTML = '';
      btn.parentElement.appendChild(iframe);
    });
  });

  document.getElementById('rev-prev')?.addEventListener('click', () => {
    reviewIdx = (reviewIdx - 1 + REVIEWS.length) % REVIEWS.length;
    renderReview();
  });
  document.getElementById('rev-next')?.addEventListener('click', () => {
    reviewIdx = (reviewIdx + 1) % REVIEWS.length;
    renderReview();
  });

  document.querySelectorAll('.faq-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ans = btn.nextElementSibling;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      ans.hidden = expanded;
      btn.querySelector('.faq-icon').textContent = expanded ? '+' : '−';
    });
  });

  document.getElementById('cv-print')?.addEventListener('click', () => window.print());
  document.getElementById('back-top')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  document.getElementById('inquiry-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const err = document.getElementById('form-error');
    const res = document.getElementById('form-result');
    err.hidden = true;

    const name = document.getElementById('f-name').value.trim();
    const wa = document.getElementById('f-wa').value.trim();
    const email = document.getElementById('f-email').value.trim();
    const topic = document.getElementById('f-topic').value;
    const notes = document.getElementById('f-notes').value.trim();

    if (!name || !wa || !notes) {
      err.textContent =
        lang === 'id'
          ? 'Mohon lengkapi nama, nomor WhatsApp, dan ringkasan kebutuhan proyek.'
          : 'Please complete your name, WhatsApp number, and project brief.';
      err.hidden = false;
      return;
    }

    preparedMsg =
      lang === 'id'
        ? [
            'Halo Nara Wicaksana, saya ingin berdiskusi proyek (Demo):',
            `Nama: ${name}`,
            `WhatsApp: ${wa}`,
            `Email: ${email || '-'}`,
            `Layanan: ${topic}`,
            `Ringkasan: ${notes}`,
          ].join('\n')
        : [
            'Hello Nara Wicaksana, I would like to discuss a project (Demo):',
            `Name: ${name}`,
            `WhatsApp: ${wa}`,
            `Email: ${email || '-'}`,
            `Service: ${topic}`,
            `Brief: ${notes}`,
          ].join('\n');

    document.getElementById('result-text').textContent = preparedMsg;
    document.getElementById('wa-link').href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(preparedMsg)}`;
    res.hidden = false;
  });

  document.getElementById('copy-btn')?.addEventListener('click', async (e) => {
    if (!preparedMsg) return;
    try {
      await navigator.clipboard.writeText(preparedMsg);
      e.currentTarget.textContent = lang === 'id' ? 'Tersalin' : 'Copied';
    } catch {
      e.currentTarget.textContent = lang === 'id' ? 'Gagal salin' : 'Failed';
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
    else if (lbIdx >= 0 && e.key === 'ArrowRight') openLightbox((lbIdx + 1) % GALLERY.length);
    else if (lbIdx >= 0 && e.key === 'ArrowLeft') openLightbox((lbIdx - 1 + GALLERY.length) % GALLERY.length);
  });

  const reveals = document.querySelectorAll('.reveal');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    reveals.forEach((el) => el.classList.add('visible'));
  } else {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('visible');
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => obs.observe(el));
  }

  applyLang();
})();
