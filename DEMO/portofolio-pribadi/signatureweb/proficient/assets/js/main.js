/* ==========================================================================
   Rafi Wiratama — Main Interactive JavaScript (Pure Vanilla ES6+)
   Handles: Bilingual ID/EN engine, sticky nav, dropdown, mobile drawer,
            interactive tabs, category filter, gallery lightbox, testimonial
            slider, FAQ accordion, scroll reveal, back-to-top, and demo form.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'rafi_wiratama_lang';
  const DEFAULT_LANG = 'id';
  const WHATSAPP_NUMBER = '6281288904410'; // Nomor demo — wajib diganti

  const getDict = () => (typeof window.RW_TRANSLATIONS === 'object' ? window.RW_TRANSLATIONS : {});

  const resolveKey = (obj, path) => {
    if (!obj || !path) return undefined;
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  };

  /* ------------------------------------------------------------------------
     1. Bilingual Engine (ID default, persisted via localStorage)
     ------------------------------------------------------------------------ */
  let currentLang = DEFAULT_LANG;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') currentLang = saved;
  } catch (_) {}

  function updateWhatsAppLinks(lang) {
    const dict = getDict();
    const msg = resolveKey(dict[lang], 'common.wa_prefill') || '';
    const encoded = encodeURIComponent(msg);
    document.querySelectorAll('[data-wa-link]').forEach((el) => {
      el.setAttribute('href', `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`);
    });
  }

  function applyLanguage(lang) {
    const dict = getDict();
    if (!dict[lang]) return;
    currentLang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}

    document.documentElement.setAttribute('lang', lang);

    const pageKey = document.body.getAttribute('data-page') || 'home';
    const pageMetaTitle = resolveKey(dict[lang], `meta.${pageKey}.title`);
    const pageMetaDesc = resolveKey(dict[lang], `meta.${pageKey}.description`);
    if (pageMetaTitle) {
      document.title = pageMetaTitle;
      const ogTitle = document.querySelector('meta[property="og:title"]');
      const twTitle = document.querySelector('meta[name="twitter:title"]');
      if (ogTitle) ogTitle.setAttribute('content', pageMetaTitle);
      if (twTitle) twTitle.setAttribute('content', pageMetaTitle);
    }
    if (pageMetaDesc) {
      const metaDesc = document.querySelector('meta[name="description"]');
      const ogDesc = document.querySelector('meta[property="og:description"]');
      const twDesc = document.querySelector('meta[name="twitter:description"]');
      if (metaDesc) metaDesc.setAttribute('content', pageMetaDesc);
      if (ogDesc) ogDesc.setAttribute('content', pageMetaDesc);
      if (twDesc) twDesc.setAttribute('content', pageMetaDesc);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = resolveKey(dict[lang], key);
      if (typeof value === 'string') {
        el.innerHTML = value;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const value = resolveKey(dict[lang], key);
      if (typeof value === 'string') el.setAttribute('placeholder', value);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      const value = resolveKey(dict[lang], key);
      if (typeof value === 'string') el.setAttribute('alt', value);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      const value = resolveKey(dict[lang], key);
      if (typeof value === 'string') el.setAttribute('aria-label', value);
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const target = btn.getAttribute('data-lang-btn');
      const isActive = target === lang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    updateWhatsAppLinks(lang);

    // Refresh lightbox caption if currently open
    if (window.__rwUpdateLightboxLang) window.__rwUpdateLightboxLang();
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-lang-btn]');
    if (!btn) return;
    const lang = btn.getAttribute('data-lang-btn');
    if (lang === 'id' || lang === 'en') applyLanguage(lang);
  });

  /* ------------------------------------------------------------------------
     2. Sticky Header & Active Navigation State
     ------------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  const backToTop = document.querySelector('.float-top');

  function handleScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 18);
    if (backToTop) backToTop.classList.toggle('visible', y > 360);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     3. Desktop Dropdown Menu
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.nav-dropdown').forEach((dropdown) => {
    const trigger = dropdown.querySelector('.nav-dropdown-btn');
    if (!trigger) return;

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !dropdown.classList.contains('open');
      document.querySelectorAll('.nav-dropdown.open').forEach((d) => {
        d.classList.remove('open');
        const b = d.querySelector('.nav-dropdown-btn');
        if (b) b.setAttribute('aria-expanded', 'false');
      });
      dropdown.classList.toggle('open', willOpen);
      trigger.setAttribute('aria-expanded', String(willOpen));
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.nav-dropdown.open').forEach((d) => {
      d.classList.remove('open');
      const b = d.querySelector('.nav-dropdown-btn');
      if (b) b.setAttribute('aria-expanded', 'false');
    });
  });

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector('[data-menu-open]');
  const menuClose = document.querySelector('[data-menu-close]');
  const drawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.mobile-overlay');

  function setDrawer(open) {
    if (!drawer || !overlay) return;
    drawer.classList.toggle('open', open);
    overlay.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (menuToggle) menuToggle.setAttribute('aria-expanded', String(open));
  }

  if (menuToggle) menuToggle.addEventListener('click', () => setDrawer(true));
  if (menuClose) menuClose.addEventListener('click', () => setDrawer(false));
  if (overlay) overlay.addEventListener('click', () => setDrawer(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setDrawer(false);
      document.querySelectorAll('.nav-dropdown.open').forEach((d) => d.classList.remove('open'));
    }
  });

  /* ------------------------------------------------------------------------
     5. Interactive Tabs
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const buttons = group.querySelectorAll('[data-tab-target]');
    const panels = group.querySelectorAll('[data-tab-panel]');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab-target');
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        panels.forEach((panel) => {
          panel.classList.toggle('active', panel.getAttribute('data-tab-panel') === target);
        });
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Portfolio Content Filter
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-filter-group]').forEach((group) => {
    const buttons = group.querySelectorAll('[data-filter]');
    const items = group.querySelectorAll('[data-category]');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        items.forEach((item) => {
          const cats = (item.getAttribute('data-category') || '').split(/\s+/);
          const show = filter === 'all' || cats.includes(filter);
          item.classList.toggle('is-hidden', !show);
        });
      });
    });
  });

  /* ------------------------------------------------------------------------
     7. FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.accordion-item').forEach((item) => {
    const trigger = item.querySelector('.accordion-trigger');
    const panel = item.querySelector('.accordion-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close siblings in same accordion
      const parent = item.closest('.accordion');
      if (parent) {
        parent.querySelectorAll('.accordion-item.open').forEach((other) => {
          if (other !== item) {
            other.classList.remove('open');
            const op = other.querySelector('.accordion-panel');
            const ot = other.querySelector('.accordion-trigger');
            if (op) op.style.maxHeight = null;
            if (ot) ot.setAttribute('aria-expanded', 'false');
          }
        });
      }
      item.classList.toggle('open', !isOpen);
      trigger.setAttribute('aria-expanded', String(!isOpen));
      panel.style.maxHeight = !isOpen ? `${panel.scrollHeight}px` : null;
    });
  });

  /* ------------------------------------------------------------------------
     8. Testimonial Slider
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-slider]').forEach((slider) => {
    const track = slider.querySelector('.slider-track');
    const slides = slider.querySelectorAll('.slide');
    const dots = slider.querySelectorAll('.slider-dot');
    const prevBtn = slider.querySelector('[data-slider-prev]');
    const nextBtn = slider.querySelector('[data-slider-next]');
    if (!track || slides.length === 0) return;

    let idx = 0;
    let timer = null;

    function go(n) {
      idx = (n + slides.length) % slides.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
      dots.forEach((d, i) => {
        d.classList.toggle('active', i === idx);
        d.setAttribute('aria-selected', String(i === idx));
      });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => go(idx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => go(idx + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => go(i)));

    function start() {
      timer = window.setInterval(() => go(idx + 1), 6500);
    }
    function stop() {
      if (timer) clearInterval(timer);
    }

    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    start();
  });

  /* ------------------------------------------------------------------------
     9. Interactive Gallery Lightbox
     ------------------------------------------------------------------------ */
  const lightboxTriggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
  const lightbox = document.getElementById('rw-lightbox');

  if (lightbox && lightboxTriggers.length > 0) {
    const lbImg = lightbox.querySelector('[data-lb-img]');
    const lbTitle = lightbox.querySelector('[data-lb-title]');
    const lbMeta = lightbox.querySelector('[data-lb-meta]');
    const lbClose = lightbox.querySelectorAll('[data-lb-close]');
    const lbPrev = lightbox.querySelector('[data-lb-prev]');
    const lbNext = lightbox.querySelector('[data-lb-next]');
    let lbIndex = 0;

    function renderLightbox(index) {
      lbIndex = (index + lightboxTriggers.length) % lightboxTriggers.length;
      const el = lightboxTriggers[lbIndex];
      const dict = getDict();
      const src = el.getAttribute('data-lightbox-src');
      const titleKey = el.getAttribute('data-lightbox-title-key');
      const metaKey = el.getAttribute('data-lightbox-meta-key');
      const titleText = resolveKey(dict[currentLang], titleKey) || el.getAttribute('data-lightbox-title') || '';
      const metaText = resolveKey(dict[currentLang], metaKey) || el.getAttribute('data-lightbox-meta') || '';

      if (lbImg) {
        lbImg.setAttribute('src', src);
        lbImg.setAttribute('alt', titleText);
      }
      if (lbTitle) lbTitle.textContent = titleText;
      if (lbMeta) lbMeta.textContent = metaText;
    }

    window.__rwUpdateLightboxLang = () => {
      if (lightbox.classList.contains('open')) renderLightbox(lbIndex);
    };

    function openLightbox(index) {
      renderLightbox(index);
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    lightboxTriggers.forEach((el, index) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openLightbox(index);
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(index);
        }
      });
    });

    lbClose.forEach((btn) => btn.addEventListener('click', closeLightbox));
    if (lbPrev) lbPrev.addEventListener('click', () => renderLightbox(lbIndex - 1));
    if (lbNext) lbNext.addEventListener('click', () => renderLightbox(lbIndex + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') renderLightbox(lbIndex - 1);
      if (e.key === 'ArrowRight') renderLightbox(lbIndex + 1);
    });
  }

  /* ------------------------------------------------------------------------
     10. Contact Form (Client-side validation + honest demo notice)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('rw-contact-form');
  if (contactForm) {
    const notice = document.getElementById('rw-form-notice');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const dict = getDict();
      const name = (contactForm.querySelector('#cf-name')?.value || '').trim();
      const email = (contactForm.querySelector('#cf-email')?.value || '').trim();
      const message = (contactForm.querySelector('#cf-message')?.value || '').trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!notice) return;
      if (!name || !emailOk || message.length < 10) {
        notice.className = 'form-notice error show';
        notice.textContent = resolveKey(dict[currentLang], 'contact.form_error') || 'Mohon lengkapi data yang valid.';
        return;
      }

      const tpl = resolveKey(dict[currentLang], 'contact.form_success') || '';
      notice.className = 'form-notice show';
      notice.textContent = tpl.replace('{name}', name);
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     11. Scroll Reveal Animation (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length > 0) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in-view'));
  }

  /* ------------------------------------------------------------------------
     12. Image Error Fallback Guard
     ------------------------------------------------------------------------ */
  document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
      const parent = img.parentElement;
      if (parent && !parent.classList.contains('img-fallback')) {
        parent.classList.add('img-fallback');
        img.style.opacity = '0';
      }
    });
  });

  // Initial language render
  applyLanguage(currentLang);
})();
