/* ==========================================================================
   KLIN LAUNDRY — Pure Vanilla JS Interaction Engine
   Features: Bilingual ID/EN persistence, Sticky Nav, Mobile Drawer,
   Tabs, Filters, Search, FAQ Accordion, Testimonial Slider, Lightbox,
   Price Estimator, Zone Selector, Frontend Pickup Form Validation.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'klin_lang';
  const WA_NUMBER = '6281234567890'; // Demo placeholder — replace before publishing
  const DEFAULT_LANG = 'id';

  const PRICING_ITEMS = [
    { id: 'kilo-reg', cat: 'kiloan', unitId: 'kg', unitEn: 'kg', price: 14000, turnId: '2 hari kerja', turnEn: '2 business days', nameId: 'Cuci Lipat Kiloan Signature', nameEn: 'Signature Wash & Fold' },
    { id: 'kilo-exp', cat: 'kiloan', unitId: 'kg', unitEn: 'kg', price: 24000, turnId: '24 jam', turnEn: '24 hours', nameId: 'Cuci Kiloan Express 24 Jam', nameEn: 'Express Wash 24-Hour' },
    { id: 'press-only', cat: 'kiloan', unitId: 'kg', unitEn: 'kg', price: 9000, turnId: '1–2 hari kerja', turnEn: '1–2 business days', nameId: 'Setrika Uap Saja', nameEn: 'Steam Press Only' },
    { id: 'shirt-pc', cat: 'satuan', unitId: 'pcs', unitEn: 'pc', price: 22000, turnId: '2 hari kerja', turnEn: '2 business days', nameId: 'Kemeja & Blus Satuan', nameEn: 'Shirts & Blouses' },
    { id: 'trouser-pc', cat: 'satuan', unitId: 'pcs', unitEn: 'pc', price: 25000, turnId: '2 hari kerja', turnEn: '2 business days', nameId: 'Celana Bahan / Chino', nameEn: 'Tailored Trousers / Chinos' },
    { id: 'dc-suit', cat: 'dry', unitId: 'pcs', unitEn: 'pc', price: 55000, turnId: '3 hari kerja', turnEn: '3 business days', nameId: 'Dry Clean Jas / Blazer', nameEn: 'Dry Clean Suit / Blazer' },
    { id: 'dc-dress', cat: 'dry', unitId: 'pcs', unitEn: 'pc', price: 75000, turnId: '3–4 hari kerja', turnEn: '3–4 business days', nameId: 'Dry Clean Gaun / Kebaya', nameEn: 'Dry Clean Dress / Kebaya' },
    { id: 'home-bed', cat: 'home', unitId: 'pcs', unitEn: 'pc', price: 35000, turnId: '2–3 hari kerja', turnEn: '2–3 business days', nameId: 'Bed Cover / Duvet', nameEn: 'Bed Cover / Duvet' },
    { id: 'home-curtain', cat: 'home', unitId: 'kg', unitEn: 'kg', price: 20000, turnId: '3–4 hari kerja', turnEn: '3–4 business days', nameId: 'Gorden & Vitrase', nameEn: 'Curtains & Sheer Drapes' },
    { id: 'shoe-clean', cat: 'shoe', unitId: 'psg', unitEn: 'pair', price: 65000, turnId: '3–4 hari kerja', turnEn: '3–4 business days', nameId: 'Deep Clean Sepatu', nameEn: 'Deep Clean Shoes' },
    { id: 'bag-care', cat: 'shoe', unitId: 'pcs', unitEn: 'pc', price: 95000, turnId: '4–5 hari kerja', turnEn: '4–5 business days', nameId: 'Perawatan Tas Kulit / Suede', nameEn: 'Leather / Suede Bag Care' }
  ];

  const ZONES = {
    kemang: { nameId: 'Kemang & Bangka', nameEn: 'Kemang & Bangka', coord: '−6.2607° S, 106.8142° E', min: 100000, slots: 3, fee: 15000 },
    senopati: { nameId: 'Senopati & SCBD', nameEn: 'Senopati & SCBD', coord: '−6.2282° S, 106.8091° E', min: 120000, slots: 2, fee: 15000 },
    pondokindah: { nameId: 'Pondok Indah & Cilandak', nameEn: 'Pondok Indah & Cilandak', coord: '−6.2836° S, 106.7844° E', min: 150000, slots: 2, fee: 25000 },
    kebayoran: { nameId: 'Kebayoran Baru & Blok M', nameEn: 'Kebayoran Baru & Blok M', coord: '−6.2443° S, 106.7988° E', min: 100000, slots: 3, fee: 15000 },
    kuningan: { nameId: 'Kuningan & Setiabudi', nameEn: 'Kuningan & Setiabudi', coord: '−6.2191° S, 106.8286° E', min: 150000, slots: 2, fee: 25000 },
    pejaten: { nameId: 'Pejaten & Pasar Minggu', nameEn: 'Pejaten & Pasar Minggu', coord: '−6.2812° S, 106.8342° E', min: 120000, slots: 2, fee: 20000 }
  };

  let currentLang = getSavedLang();
  const estState = {};
  let activeLightboxIdx = 0;
  let visibleGalleryBtns = [];
  let lastPickupData = null;
  let pickupErrorKeys = {};

  function getSavedLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : DEFAULT_LANG;
    } catch (_) {
      return DEFAULT_LANG;
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      /* ignore storage errors in restricted contexts */
    }
  }

  function t(key) {
    const dict = (window.KLIN_TRANSLATIONS && window.KLIN_TRANSLATIONS[currentLang]) || {};
    const fallback = (window.KLIN_TRANSLATIONS && window.KLIN_TRANSLATIONS.id) || {};
    return dict[key] || fallback[key] || key;
  }

  function formatIDR(num) {
    const locale = currentLang === 'en' ? 'en-ID' : 'id-ID';
    return 'Rp' + Number(num || 0).toLocaleString(locale);
  }

  function waUrl(message) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message);
  }

  // Safely render trusted static heading snippets that only allow <em> emphasis
  function setSafeFormattedText(el, str) {
    el.textContent = '';
    const parts = String(str).split(/(<em>.*?<\/em>)/g);
    parts.forEach((part) => {
      const match = part.match(/^<em>(.*)<\/em>$/);
      if (match) {
        const em = document.createElement('em');
        em.textContent = match[1];
        el.appendChild(em);
      } else if (part) {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    saveLang(currentLang);
    document.documentElement.lang = currentLang;

    // Document title & meta description
    const pageKey = document.body.getAttribute('data-page');
    if (pageKey) {
      const titleKey = 'meta.' + pageKey + '.title';
      const descKey = 'meta.' + pageKey + '.desc';
      document.title = t(titleKey);
      const descMeta = document.querySelector('meta[name="description"]');
      if (descMeta) descMeta.setAttribute('content', t(descKey));
    }

    // Text elements
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    // Display headings supporting <em> italic accents
    document.querySelectorAll('[data-i18n-rich]').forEach((el) => {
      const key = el.getAttribute('data-i18n-rich');
      if (key) setSafeFormattedText(el, t(key));
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    // Alt text
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (key) el.setAttribute('alt', t(key));
    });

    // Aria labels
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });

    // Active state on language toggle buttons
    document.querySelectorAll('[data-lang-set]').forEach((btn) => {
      const isAct = btn.getAttribute('data-lang-set') === currentLang;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });

    // Dynamic WhatsApp links with contextual prefilled message
    const defaultMsg = currentLang === 'en'
      ? 'Hello Klin Laundry, I would like to ask about pickup and laundry services.'
      : 'Halo Klin Laundry, saya ingin bertanya tentang layanan laundry dan penjemputan.';
    document.querySelectorAll('[data-wa-link]').forEach((a) => {
      const customId = a.getAttribute('data-wa-msg-id');
      const customEn = a.getAttribute('data-wa-msg-en');
      const msg = currentLang === 'en' ? (customEn || defaultMsg) : (customId || defaultMsg);
      a.setAttribute('href', waUrl(msg));
    });

    // Refresh dynamic modules
    renderPricingTableAndEstimator();
    syncLightboxText();
    syncZonePreview();
    renderPickupErrors();
    renderPickupConfirmation();
  }

  // Sticky Header & Back-to-Top
  function initScrollChrome() {
    const header = document.querySelector('.site-header');
    const backTop = document.querySelector('.back-to-top');
    const onScroll = () => {
      const y = window.scrollY || 0;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (backTop) backTop.classList.toggle('is-visible', y > 380);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (backTop) {
      backTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // Active Navigation Marker
  function initActiveNav() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.desktop-nav a, .mobile-nav-list a').forEach((link) => {
      const href = link.getAttribute('href') || '';
      const target = href.split('/').pop();
      if (target === path) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  // Mobile Slide-In Drawer
  function initMobileDrawer() {
    const openBtn = document.querySelector('[data-drawer-open]');
    const closeBtn = document.querySelector('[data-drawer-close]');
    const drawer = document.querySelector('.mobile-drawer');
    const backdrop = document.querySelector('.drawer-backdrop');
    if (!drawer || !backdrop || !openBtn) return;

    const setOpen = (state) => {
      drawer.classList.toggle('is-open', state);
      backdrop.classList.toggle('is-open', state);
      drawer.setAttribute('aria-hidden', String(!state));
      openBtn.setAttribute('aria-expanded', String(state));
      document.body.style.overflow = state ? 'hidden' : '';
      if (state && closeBtn) closeBtn.focus();
      if (!state) openBtn.focus();
    };

    openBtn.addEventListener('click', () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
    backdrop.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
    });
  }

  // Scroll Reveal Observer
  function initReveal() {
    document.documentElement.classList.add('js-ready');
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || els.length === 0) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  }

  // Zero-Broken-Image Graceful Fallback
  function initImageFallbacks() {
    document.querySelectorAll('img').forEach((img) => {
      img.addEventListener('error', () => {
        const parent = img.parentElement;
        if (!parent || parent.classList.contains('is-failed')) return;
        const alt = img.getAttribute('alt') || 'Klin Laundry';
        parent.classList.add('is-failed');
        img.style.display = 'none';
        const span = document.createElement('span');
        span.textContent = alt;
        parent.appendChild(span);
      });
    });
  }

  // Interactive Tabs
  function initTabs() {
    document.querySelectorAll('[data-tab-group]').forEach((group) => {
      const buttons = group.querySelectorAll('[data-tab-target]');
      const panels = group.querySelectorAll('[data-tab-panel]');
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.getAttribute('data-tab-target');
          buttons.forEach((b) => {
            const act = b === btn;
            b.classList.toggle('is-active', act);
            b.setAttribute('aria-selected', String(act));
          });
          panels.forEach((p) => {
            p.classList.toggle('is-active', p.getAttribute('data-tab-panel') === target);
          });
        });
      });
    });
  }

  // Filter & Search Bars (Services / Gallery / Pricing)
  function initFilters() {
    document.querySelectorAll('[data-filter-group]').forEach((group) => {
      const scope = group.getAttribute('data-filter-group');
      const items = document.querySelectorAll('[data-filter-item="' + scope + '"]');
      const buttons = group.querySelectorAll('[data-filter-val]');
      const searchInput = document.querySelector('[data-filter-search="' + scope + '"]');
      const emptyEl = document.querySelector('[data-filter-empty="' + scope + '"]');

      let activeVal = 'all';

      const update = () => {
        const q = searchInput ? searchInput.value.trim().toLowerCase() : '';
        let count = 0;
        items.forEach((item) => {
          const cat = item.getAttribute('data-cat') || '';
          const text = (item.textContent || '').toLowerCase();
          const matchCat = activeVal === 'all' || cat === activeVal;
          const matchQuery = !q || text.includes(q);
          const show = matchCat && matchQuery;
          item.style.display = show ? '' : 'none';
          if (show) count++;
        });
        if (emptyEl) emptyEl.classList.toggle('is-visible', count === 0);
        if (scope === 'gallery') updateVisibleGalleryList();
      };

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          activeVal = btn.getAttribute('data-filter-val') || 'all';
          buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
          update();
        });
      });

      if (searchInput) {
        searchInput.addEventListener('input', update);
      }
      update();
    });
  }

  // FAQ Accordion
  function initAccordions() {
    document.querySelectorAll('.accordion-item').forEach((item) => {
      const trigger = item.querySelector('.accordion-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', () => {
        const isOpen = item.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(isOpen));
      });
    });
  }

  // Testimonial Slider
  function initSliders() {
    document.querySelectorAll('[data-slider]').forEach((root) => {
      const slides = Array.from(root.querySelectorAll('.testimonial-slide'));
      const prevBtn = root.querySelector('[data-slider-prev]');
      const nextBtn = root.querySelector('[data-slider-next]');
      const counter = root.querySelector('[data-slider-counter]');
      if (slides.length === 0) return;

      let idx = 0;
      const show = (nextIdx) => {
        idx = (nextIdx + slides.length) % slides.length;
        slides.forEach((s, i) => s.classList.toggle('is-active', i === idx));
        if (counter) counter.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
      };

      if (prevBtn) prevBtn.addEventListener('click', () => show(idx - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => show(idx + 1));
      show(0);
    });
  }

  // Gallery Lightbox
  function updateVisibleGalleryList() {
    visibleGalleryBtns = Array.from(document.querySelectorAll('[data-lightbox-trigger]')).filter(
      (btn) => btn.style.display !== 'none'
    );
  }

  function syncLightboxText() {
    const box = document.querySelector('.lightbox');
    if (!box || !box.classList.contains('is-open')) return;
    const btn = visibleGalleryBtns[activeLightboxIdx];
    if (!btn) return;
    const imgEl = box.querySelector('.lightbox-img');
    const titleEl = box.querySelector('.lightbox-title');
    const subEl = box.querySelector('.lightbox-sub');
    const countEl = box.querySelector('.lightbox-counter');
    const srcImg = btn.querySelector('img');
    if (imgEl && srcImg) {
      imgEl.setAttribute('src', srcImg.getAttribute('src') || '');
      imgEl.setAttribute('alt', srcImg.getAttribute('alt') || '');
    }
    const titleNode = btn.querySelector('.gallery-tile-title');
    const subNode = btn.querySelector('.gallery-tile-sub');
    if (titleEl && titleNode) titleEl.textContent = titleNode.textContent || '';
    if (subEl && subNode) subEl.textContent = subNode.textContent || '';
    if (countEl) {
      countEl.textContent = String(activeLightboxIdx + 1).padStart(2, '0') + ' / ' + String(visibleGalleryBtns.length).padStart(2, '0');
    }
  }

  function initLightbox() {
    const box = document.querySelector('.lightbox');
    if (!box) return;
    updateVisibleGalleryList();

    const closeBtn = box.querySelector('.lightbox-close');
    const prevBtn = box.querySelector('.lightbox-prev');
    const nextBtn = box.querySelector('.lightbox-next');

    const open = (idx) => {
      updateVisibleGalleryList();
      if (visibleGalleryBtns.length === 0) return;
      activeLightboxIdx = (idx + visibleGalleryBtns.length) % visibleGalleryBtns.length;
      box.classList.add('is-open');
      box.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      syncLightboxText();
      if (closeBtn) closeBtn.focus();
    };

    const close = () => {
      box.classList.remove('is-open');
      box.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    document.querySelectorAll('[data-lightbox-trigger]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateVisibleGalleryList();
        const idx = visibleGalleryBtns.indexOf(btn);
        open(idx >= 0 ? idx : 0);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (prevBtn) prevBtn.addEventListener('click', () => open(activeLightboxIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => open(activeLightboxIdx + 1));

    box.addEventListener('click', (e) => {
      if (e.target === box) close();
    });

    document.addEventListener('keydown', (e) => {
      if (!box.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') open(activeLightboxIdx - 1);
      if (e.key === 'ArrowRight') open(activeLightboxIdx + 1);
    });
  }

  // Pricing Table & Live Estimator (harga.html)
  function renderPricingTableAndEstimator() {
    const tbody = document.getElementById('pricing-table-body');
    const estContainer = document.getElementById('estimator-rows');
    const summaryList = document.getElementById('estimator-summary-list');
    const totalEl = document.getElementById('estimator-total');
    const sendBtn = document.getElementById('estimator-wa-btn');

    const catLabels = {
      id: { kiloan: 'Kiloan', satuan: 'Satuan', dry: 'Dry Clean', home: 'Linen Rumah', shoe: 'Sepatu & Tas' },
      en: { kiloan: 'By Weight', satuan: 'By Piece', dry: 'Dry Clean', home: 'Home Linen', shoe: 'Shoes & Bags' }
    };

    if (tbody) {
      const activeBtn = document.querySelector('[data-filter-group="pricing"] .filter-btn.is-active');
      const activeCat = activeBtn ? activeBtn.getAttribute('data-filter-val') : 'all';
      tbody.textContent = '';

      PRICING_ITEMS.forEach((item) => {
        const tr = document.createElement('tr');
        tr.setAttribute('data-filter-item', 'pricing');
        tr.setAttribute('data-cat', item.cat);
        if (activeCat !== 'all' && item.cat !== activeCat) tr.style.display = 'none';

        const tdName = document.createElement('td');
        tdName.textContent = currentLang === 'en' ? item.nameEn : item.nameId;
        tdName.className = 'font-medium';

        const tdCat = document.createElement('td');
        tdCat.textContent = catLabels[currentLang][item.cat];
        tdCat.className = 'text-muted text-sm';

        const tdTurn = document.createElement('td');
        tdTurn.textContent = currentLang === 'en' ? item.turnEn : item.turnId;
        tdTurn.className = 'text-sm';

        const tdUnit = document.createElement('td');
        tdUnit.textContent = currentLang === 'en' ? item.unitEn : item.unitId;
        tdUnit.className = 'text-sm text-muted';

        const tdRate = document.createElement('td');
        tdRate.textContent = formatIDR(item.price);
        tdRate.className = 'price-amount';

        tr.append(tdName, tdCat, tdTurn, tdUnit, tdRate);
        tbody.appendChild(tr);
      });
    }

    if (estContainer) {
      estContainer.textContent = '';
      PRICING_ITEMS.slice(0, 7).forEach((item) => {
        if (typeof estState[item.id] !== 'number') estState[item.id] = 0;

        const row = document.createElement('div');
        row.className = 'index-row';
        row.style.gridTemplateColumns = '1fr auto';
        row.style.alignItems = 'center';
        row.style.paddingBlock = '1rem';

        const info = document.createElement('div');
        const title = document.createElement('div');
        title.className = 'font-semibold';
        title.textContent = currentLang === 'en' ? item.nameEn : item.nameId;
        const sub = document.createElement('div');
        sub.className = 'text-xs text-muted mono-num';
        sub.textContent = formatIDR(item.price) + ' / ' + (currentLang === 'en' ? item.unitEn : item.unitId);
        info.append(title, sub);

        const ctrl = document.createElement('div');
        ctrl.className = 'qty-control';
        const minus = document.createElement('button');
        minus.type = 'button';
        minus.className = 'qty-btn';
        minus.textContent = '−';
        minus.setAttribute('aria-label', (currentLang === 'en' ? 'Decrease ' : 'Kurangi ') + (currentLang === 'en' ? item.nameEn : item.nameId));

        const val = document.createElement('span');
        val.className = 'qty-val';
        val.textContent = String(estState[item.id]);

        const plus = document.createElement('button');
        plus.type = 'button';
        plus.className = 'qty-btn';
        plus.textContent = '+';
        plus.setAttribute('aria-label', (currentLang === 'en' ? 'Increase ' : 'Tambah ') + (currentLang === 'en' ? item.nameEn : item.nameId));

        minus.addEventListener('click', () => {
          estState[item.id] = Math.max(0, (estState[item.id] || 0) - 1);
          renderPricingTableAndEstimator();
        });
        plus.addEventListener('click', () => {
          estState[item.id] = Math.min(50, (estState[item.id] || 0) + 1);
          renderPricingTableAndEstimator();
        });

        ctrl.append(minus, val, plus);
        row.append(info, ctrl);
        estContainer.appendChild(row);
      });
    }

    if (summaryList && totalEl) {
      summaryList.textContent = '';
      let total = 0;
      const lines = [];

      PRICING_ITEMS.forEach((item) => {
        const qty = estState[item.id] || 0;
        if (qty <= 0) return;
        const sub = qty * item.price;
        total += sub;
        const label = (currentLang === 'en' ? item.nameEn : item.nameId) + ' (' + qty + ' ' + (currentLang === 'en' ? item.unitEn : item.unitId) + ')';
        lines.push('- ' + label + ': ' + formatIDR(sub));

        const div = document.createElement('div');
        div.className = 'summary-line';
        const lSpan = document.createElement('span');
        lSpan.textContent = label;
        const rSpan = document.createElement('span');
        rSpan.className = 'mono-num';
        rSpan.textContent = formatIDR(sub);
        div.append(lSpan, rSpan);
        summaryList.appendChild(div);
      });

      if (lines.length === 0) {
        const p = document.createElement('p');
        p.className = 'text-sm';
        p.style.color = 'rgba(247,242,237,0.72)';
        p.textContent = t('price.estEmpty');
        summaryList.appendChild(p);
      }

      totalEl.textContent = formatIDR(total);
      if (sendBtn) {
        const header = currentLang === 'en'
          ? 'Hello Klin Laundry, I would like to request an estimate with these items:\n'
          : 'Halo Klin Laundry, saya ingin mengonfirmasi estimasi pesanan berikut:\n';
        const msg = lines.length
          ? header + lines.join('\n') + '\n' + (currentLang === 'en' ? 'Estimated total: ' : 'Perkiraan total: ') + formatIDR(total)
          : (currentLang === 'en' ? 'Hello Klin Laundry, please share today’s pickup schedule.' : 'Halo Klin Laundry, mohon info jadwal jemput hari ini.');
        sendBtn.setAttribute('href', waUrl(msg));
      }
    }
  }

  function initEstimatorReset() {
    const resetBtn = document.getElementById('estimator-reset-btn');
    if (!resetBtn) return;
    resetBtn.addEventListener('click', () => {
      Object.keys(estState).forEach((k) => { estState[k] = 0; });
      renderPricingTableAndEstimator();
    });
  }

  // Zone Selector (pickup-delivery.html & home teaser)
  let selectedZoneKey = 'kemang';
  function syncZonePreview() {
    const preview = document.getElementById('zone-preview-detail');
    const zoneSelect = document.getElementById('pickup-zone');
    const z = ZONES[selectedZoneKey];
    if (preview && z) {
      const name = currentLang === 'en' ? z.nameEn : z.nameId;
      const line1 = currentLang === 'en'
        ? name + ' — Free round-trip delivery min. ' + formatIDR(z.min) + '.'
        : name + ' — Gratis antar-jemput mulai transaksi ' + formatIDR(z.min) + '.';
      const line2 = currentLang === 'en'
        ? 'Flat fee below minimum: ' + formatIDR(z.fee) + ' · ' + z.slots + ' daily courier windows · ' + z.coord
        : 'Biaya datar di bawah minimum: ' + formatIDR(z.fee) + ' · ' + z.slots + ' slot kurir harian · ' + z.coord;
      preview.textContent = '';
      const strong = document.createElement('strong');
      strong.textContent = line1;
      const br = document.createElement('br');
      const small = document.createElement('span');
      small.className = 'text-sm text-muted mono-num';
      small.textContent = line2;
      preview.append(strong, br, small);
    }
    if (zoneSelect && zoneSelect.value !== selectedZoneKey) {
      zoneSelect.value = selectedZoneKey;
    }
  }

  function initZones() {
    const cards = document.querySelectorAll('[data-zone-key]');
    if (cards.length === 0) return;
    cards.forEach((card) => {
      card.addEventListener('click', () => {
        selectedZoneKey = card.getAttribute('data-zone-key') || 'kemang';
        cards.forEach((c) => {
          const act = c === card;
          c.classList.toggle('is-active', act);
          c.setAttribute('aria-pressed', String(act));
        });
        syncZonePreview();
      });
    });
    const zoneSelect = document.getElementById('pickup-zone');
    if (zoneSelect) {
      zoneSelect.addEventListener('change', () => {
        selectedZoneKey = zoneSelect.value;
        cards.forEach((c) => {
          const act = c.getAttribute('data-zone-key') === selectedZoneKey;
          c.classList.toggle('is-active', act);
          c.setAttribute('aria-pressed', String(act));
        });
        syncZonePreview();
      });
    }
    syncZonePreview();
  }

  // Frontend Pickup Request Form Validation
  function renderPickupErrors() {
    ['name', 'phone', 'address'].forEach((id) => {
      const el = document.getElementById('err-' + id);
      if (el) el.textContent = pickupErrorKeys[id] ? t(pickupErrorKeys[id]) : '';
    });
  }

  function renderPickupConfirmation() {
    const confirmBox = document.getElementById('pickup-confirmation');
    const summaryEl = document.getElementById('pickup-summary-text');
    const waBtn = document.getElementById('pickup-wa-btn');
    if (!confirmBox || !lastPickupData) return;

    const d = lastPickupData;
    const zObj = ZONES[d.zone] || ZONES.kemang;
    const zName = currentLang === 'en' ? zObj.nameEn : zObj.nameId;
    const svcLabel = d.serviceKey ? t(d.serviceKey) : d.service;
    const slotLabel = d.slotKey ? t(d.slotKey) : d.slot;

    const lines = currentLang === 'en'
      ? [
          'Hello Klin Laundry, I would like to schedule a pickup (demo request):',
          'Name: ' + d.name,
          'WhatsApp: ' + d.phone,
          'Zone: ' + zName,
          'Service: ' + svcLabel,
          'Slot: ' + slotLabel,
          'Address: ' + d.address,
          d.notes ? 'Notes: ' + d.notes : ''
        ].filter(Boolean)
      : [
          'Halo Klin Laundry, saya ingin menjadwalkan penjemputan (demo):',
          'Nama: ' + d.name,
          'WhatsApp: ' + d.phone,
          'Zona: ' + zName,
          'Layanan: ' + svcLabel,
          'Slot: ' + slotLabel,
          'Alamat: ' + d.address,
          d.notes ? 'Catatan: ' + d.notes : ''
        ].filter(Boolean);

    if (summaryEl) summaryEl.textContent = lines.slice(1).join(' · ');
    if (waBtn) waBtn.setAttribute('href', waUrl(lines.join('\n')));
  }

  function initPickupForm() {
    const form = document.getElementById('pickup-demo-form');
    if (!form) return;

    const confirmBox = document.getElementById('pickup-confirmation');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('pickup-name').value || '').trim();
      const phone = (document.getElementById('pickup-phone').value || '').trim();
      const zone = document.getElementById('pickup-zone').value;
      const serviceEl = document.getElementById('pickup-service');
      const slotEl = document.getElementById('pickup-slot');
      const serviceOpt = serviceEl.options[serviceEl.selectedIndex];
      const slotOpt = slotEl.options[slotEl.selectedIndex];
      const address = (document.getElementById('pickup-address').value || '').trim();
      const notes = (document.getElementById('pickup-notes').value || '').trim();

      let valid = true;
      pickupErrorKeys = {};

      if (!name) { pickupErrorKeys.name = 'pick.errRequired'; valid = false; }
      const digits = phone.replace(/\D/g, '');
      if (!phone) { pickupErrorKeys.phone = 'pick.errRequired'; valid = false; }
      else if (digits.length < 9 || digits.length > 15) { pickupErrorKeys.phone = 'pick.errPhone'; valid = false; }
      if (!address) { pickupErrorKeys.address = 'pick.errRequired'; valid = false; }

      renderPickupErrors();

      if (!valid) {
        lastPickupData = null;
        if (confirmBox) confirmBox.classList.remove('is-visible');
        return;
      }

      lastPickupData = {
        name,
        phone,
        zone,
        service: serviceEl.value,
        serviceKey: serviceOpt ? serviceOpt.getAttribute('data-i18n') : '',
        slot: slotEl.value,
        slotKey: slotOpt ? slotOpt.getAttribute('data-i18n') : '',
        address,
        notes
      };

      renderPickupConfirmation();
      if (confirmBox) {
        confirmBox.classList.add('is-visible');
        confirmBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  // Language Switcher Wiring
  function initLangSwitch() {
    document.querySelectorAll('[data-lang-set]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-lang-set');
        if (next === 'id' || next === 'en') applyLanguage(next);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initActiveNav();
    initScrollChrome();
    initMobileDrawer();
    initLangSwitch();
    initTabs();
    initFilters();
    initAccordions();
    initSliders();
    initLightbox();
    initEstimatorReset();
    initZones();
    initPickupForm();
    initImageFallbacks();
    initReveal();
    applyLanguage(currentLang);
  });
})();
