/* ==========================================================================
   CITRA KARYA — Interactive Frontend Engine (Pure Vanilla JavaScript)
   Features: Bilingual ID/EN Switcher, Sticky Header, Mobile Drawer,
   Dropdown Nav, Scroll Reveal, Testimonial Slider, Interactive Lightbox,
   Tabs, Content Filters, FAQ Accordion, Contact Validation, Back-to-Top
   ========================================================================== */

(function () {
  'use strict';

  const LANG_KEY = 'citra_karya_lang';
  const DEFAULT_LANG = 'id';

  function getStoredLang() {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      return saved === 'en' ? 'en' : DEFAULT_LANG;
    } catch (_) {
      return DEFAULT_LANG;
    }
  }

  function setStoredLang(lang) {
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch (_) {
      // Ignore storage access errors in private sandboxes
    }
  }

  function getDict(lang) {
    if (!window.CK_TRANSLATIONS) return {};
    return window.CK_TRANSLATIONS[lang] || window.CK_TRANSLATIONS[DEFAULT_LANG] || {};
  }

  function t(key, lang) {
    const dict = getDict(lang || currentLang);
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : null;
  }

  let currentLang = getStoredLang();

  /* ------------------------------------------------------------------------
     1. BILINGUAL TRANSLATION APPLIER
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    setStoredLang(currentLang);
    document.documentElement.lang = currentLang;

    const dict = getDict(currentLang);

    // Update page title and meta description if configured on body
    const pageKey = document.body.getAttribute('data-page');
    if (pageKey) {
      const titleKey = `seo.${pageKey}.title`;
      const descKey = `seo.${pageKey}.desc`;
      if (dict[titleKey]) {
        document.title = dict[titleKey];
        const ogTitle = document.querySelector('meta[property="og:title"]');
        const twTitle = document.querySelector('meta[name="twitter:title"]');
        if (ogTitle) ogTitle.setAttribute('content', dict[titleKey]);
        if (twTitle) twTitle.setAttribute('content', dict[titleKey]);
      }
      if (dict[descKey]) {
        const metaDesc = document.querySelector('meta[name="description"]');
        const ogDesc = document.querySelector('meta[property="og:description"]');
        const twDesc = document.querySelector('meta[name="twitter:description"]');
        if (metaDesc) metaDesc.setAttribute('content', dict[descKey]);
        if (ogDesc) ogDesc.setAttribute('content', dict[descKey]);
        if (twDesc) twDesc.setAttribute('content', dict[descKey]);
      }
    }

    // Standard text nodes
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    // Aria labels
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    // Image alt text
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('alt', dict[key]);
      }
    });

    // WhatsApp prefilled message links
    const waText = encodeURIComponent(dict['common.waMessage'] || 'Halo Citra Karya, saya ingin berkonsultasi mengenai kebutuhan perusahaan kami.');
    document.querySelectorAll('[data-wa-link]').forEach((el) => {
      el.setAttribute('href', `https://wa.me/6281234567890?text=${waText}`);
    });

    // Toggle active button state
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });

    // Update lightbox caption if open
    if (window.__ckRefreshLightbox) {
      window.__ckRefreshLightbox();
    }
  }

  function initLangSwitchers() {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-lang-btn');
        applyLanguage(nextLang);
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. STICKY HEADER, ACTIVE NAV & DROPDOWNS
     ------------------------------------------------------------------------ */
  function initHeader() {
    const header = document.querySelector('.site-header');
    const backBtn = document.querySelector('.back-to-top');

    function handleScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 18);
      if (backBtn) backBtn.classList.toggle('is-visible', y > 380);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (backBtn) {
      backBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Active link highlighting based on data-page
    const pageKey = document.body.getAttribute('data-page');
    if (pageKey) {
      document.querySelectorAll('[data-nav-page]').forEach((el) => {
        const targets = (el.getAttribute('data-nav-page') || '').split(',').map((s) => s.trim());
        if (targets.includes(pageKey)) {
          el.classList.add('is-active');
          if (el.tagName === 'A') el.setAttribute('aria-current', 'page');
        }
      });
    }

    // Accessible click dropdown support for keyboard/touch
    const dropdowns = document.querySelectorAll('.nav-dropdown');
    dropdowns.forEach((dd) => {
      const btn = dd.querySelector('.nav-dropdown-btn');
      if (!btn) return;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const willOpen = !dd.classList.contains('is-open');
        dropdowns.forEach((other) => {
          other.classList.remove('is-open');
          const ob = other.querySelector('.nav-dropdown-btn');
          if (ob) ob.setAttribute('aria-expanded', 'false');
        });
        dd.classList.toggle('is-open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });

    document.addEventListener('click', () => {
      dropdowns.forEach((dd) => {
        dd.classList.remove('is-open');
        const btn = dd.querySelector('.nav-dropdown-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        dropdowns.forEach((dd) => {
          dd.classList.remove('is-open');
          const btn = dd.querySelector('.nav-dropdown-btn');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. MOBILE DRAWER
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    const toggle = document.querySelector('.mobile-toggle');
    const drawer = document.querySelector('.mobile-drawer');
    const backdrop = document.querySelector('.mobile-backdrop');
    const closeBtn = document.querySelector('.drawer-close');

    if (!toggle || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      backdrop.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      toggle.focus();
    }

    toggle.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. SCROLL REVEAL
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const targets = document.querySelectorAll('.reveal');
    if (!targets.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. TESTIMONIAL SLIDER
     ------------------------------------------------------------------------ */
  function initSliders() {
    document.querySelectorAll('[data-slider]').forEach((shell) => {
      const slides = Array.from(shell.querySelectorAll('.slide-item'));
      const dots = Array.from(shell.querySelectorAll('.slider-dot'));
      const prevBtn = shell.querySelector('[data-slider-prev]');
      const nextBtn = shell.querySelector('[data-slider-next]');
      if (slides.length <= 1) return;

      let active = 0;

      function show(idx) {
        active = (idx + slides.length) % slides.length;
        slides.forEach((s, i) => s.classList.toggle('is-active', i === active));
        dots.forEach((d, i) => {
          d.classList.toggle('is-active', i === active);
          d.setAttribute('aria-selected', i === active ? 'true' : 'false');
        });
      }

      if (prevBtn) prevBtn.addEventListener('click', () => show(active - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => show(active + 1));
      dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));

      // Touch swipe support
      let startX = 0;
      shell.addEventListener('touchstart', (e) => {
        startX = e.changedTouches[0].clientX;
      }, { passive: true });
      shell.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 48) {
          show(dx < 0 ? active + 1 : active - 1);
        }
      }, { passive: true });

      show(0);
    });
  }

  /* ------------------------------------------------------------------------
     6. INTERACTIVE TABS
     ------------------------------------------------------------------------ */
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach((wrap) => {
      const buttons = Array.from(wrap.querySelectorAll('[role="tab"]'));
      const panels = Array.from(wrap.querySelectorAll('[role="tabpanel"]'));

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetId = btn.getAttribute('data-tab-target');
          buttons.forEach((b) => {
            const selected = b === btn;
            b.classList.toggle('is-active', selected);
            b.setAttribute('aria-selected', selected ? 'true' : 'false');
          });
          panels.forEach((p) => {
            p.classList.toggle('is-active', p.id === targetId);
          });
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. CONTENT FILTERS
     ------------------------------------------------------------------------ */
  function initFilters() {
    document.querySelectorAll('[data-filter-group]').forEach((bar) => {
      const group = bar.getAttribute('data-filter-group');
      const items = Array.from(document.querySelectorAll(`[data-filter-item="${group}"]`));
      const buttons = Array.from(bar.querySelectorAll('[data-filter-value]'));

      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const value = btn.getAttribute('data-filter-value');
          buttons.forEach((b) => {
            const isActive = b === btn;
            b.classList.toggle('is-active', isActive);
            b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
          });
          items.forEach((item) => {
            const cats = (item.getAttribute('data-category') || '').split(' ');
            const match = value === 'all' || cats.includes(value);
            item.classList.toggle('is-hidden', !match);
          });
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. FAQ ACCORDION
     ------------------------------------------------------------------------ */
  function initAccordions() {
    document.querySelectorAll('.accordion').forEach((acc) => {
      const items = Array.from(acc.querySelectorAll('.accordion-item'));
      items.forEach((item) => {
        const trigger = item.querySelector('.accordion-trigger');
        if (!trigger) return;
        trigger.addEventListener('click', () => {
          const willOpen = !item.classList.contains('is-open');
          items.forEach((other) => {
            other.classList.remove('is-open');
            const ot = other.querySelector('.accordion-trigger');
            if (ot) ot.setAttribute('aria-expanded', 'false');
          });
          item.classList.toggle('is-open', willOpen);
          trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. INTERACTIVE GALLERY LIGHTBOX
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
    if (!triggers.length) return;

    const modal = document.createElement('div');
    modal.className = 'lightbox';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Galeri Foto');
    modal.innerHTML = `
      <div class="lightbox-dialog">
        <button type="button" class="lightbox-close" aria-label="Tutup">&times;</button>
        <div class="lightbox-media">
          <button type="button" class="lightbox-nav lightbox-prev" aria-label="Sebelumnya">&#8249;</button>
          <img src="" alt="" />
          <button type="button" class="lightbox-nav lightbox-next" aria-label="Berikutnya">&#8250;</button>
        </div>
        <div class="lightbox-caption">
          <div class="lightbox-caption-top">
            <strong class="lightbox-title"></strong>
            <span class="lightbox-counter"></span>
          </div>
          <span class="lightbox-desc" style="font-size:0.88rem;color:#dfd3d7;"></span>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const imgEl = modal.querySelector('img');
    const titleEl = modal.querySelector('.lightbox-title');
    const descEl = modal.querySelector('.lightbox-desc');
    const counterEl = modal.querySelector('.lightbox-counter');
    const closeBtn = modal.querySelector('.lightbox-close');
    const prevBtn = modal.querySelector('.lightbox-prev');
    const nextBtn = modal.querySelector('.lightbox-next');

    let visibleList = triggers;
    let currentIndex = 0;

    function getVisibleTriggers() {
      const shown = triggers.filter((el) => {
        const card = el.closest('[data-filter-item]');
        return !card || !card.classList.contains('is-hidden');
      });
      return shown.length ? shown : triggers;
    }

    function render() {
      const el = visibleList[currentIndex];
      if (!el) return;
      const src = el.getAttribute('data-lightbox-src');
      const titleKey = el.getAttribute('data-lightbox-title-key');
      const descKey = el.getAttribute('data-lightbox-desc-key');
      const titleText = (titleKey && t(titleKey)) || el.getAttribute('data-lightbox-title') || '';
      const descText = (descKey && t(descKey)) || el.getAttribute('data-lightbox-desc') || '';
      imgEl.setAttribute('src', src);
      imgEl.setAttribute('alt', titleText);
      titleEl.textContent = titleText;
      descEl.textContent = descText;
      counterEl.textContent = `${currentIndex + 1} / ${visibleList.length}`;
      prevBtn.style.display = visibleList.length > 1 ? 'inline-flex' : 'none';
      nextBtn.style.display = visibleList.length > 1 ? 'inline-flex' : 'none';
    }

    window.__ckRefreshLightbox = function () {
      if (modal.classList.contains('is-open')) render();
    };

    function openAt(trigger) {
      visibleList = getVisibleTriggers();
      currentIndex = Math.max(0, visibleList.indexOf(trigger));
      render();
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function close() {
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => openAt(btn));
    });

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + visibleList.length) % visibleList.length;
      render();
    });
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % visibleList.length;
      render();
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft' && visibleList.length > 1) {
        currentIndex = (currentIndex - 1 + visibleList.length) % visibleList.length;
        render();
      }
      if (e.key === 'ArrowRight' && visibleList.length > 1) {
        currentIndex = (currentIndex + 1) % visibleList.length;
        render();
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. CONTACT FORM VALIDATION (DEMO FRONTEND ONLY)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.querySelector('#ck-contact-form');
    if (!form) return;

    const resultBox = document.querySelector('#ck-form-result');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      const nameField = form.querySelector('#field-name');
      const emailField = form.querySelector('#field-email');
      const topicField = form.querySelector('#field-topic');
      const messageField = form.querySelector('#field-message');

      [nameField, emailField, topicField, messageField].forEach((input) => {
        if (!input) return;
        const wrap = input.closest('.form-field');
        if (wrap) wrap.classList.remove('has-error');
      });

      if (!nameField || nameField.value.trim().length < 2) {
        nameField?.closest('.form-field')?.classList.add('has-error');
        isValid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailField || !emailRegex.test(emailField.value.trim())) {
        emailField?.closest('.form-field')?.classList.add('has-error');
        isValid = false;
      }

      if (!messageField || messageField.value.trim().length < 10) {
        messageField?.closest('.form-field')?.classList.add('has-error');
        isValid = false;
      }

      if (!isValid) {
        if (resultBox) resultBox.classList.remove('is-visible');
        return;
      }

      if (resultBox) {
        const heading = t('contact.resultTitle') || 'Ringkasan Permintaan (Mode Demo)';
        const note = t('contact.resultNote') || 'Formulir ini berjalan di sisi klien (frontend). Belum ada pesan yang dikirim ke server atau database.';
        const lblName = t('contact.nameLabel') || 'Nama';
        const lblEmail = t('contact.emailLabel') || 'Email';
        const lblTopic = t('contact.topicLabel') || 'Topik';
        const topicText = topicField ? topicField.options[topicField.selectedIndex]?.text : '';

        resultBox.innerHTML = '';
        const h = document.createElement('strong');
        h.style.display = 'block';
        h.style.marginBottom = '6px';
        h.style.color = '#52284a';
        h.textContent = heading;

        const p1 = document.createElement('p');
        p1.style.fontSize = '0.9rem';
        p1.style.marginBottom = '6px';
        p1.textContent = `${lblName}: ${nameField.value.trim()} · ${lblEmail}: ${emailField.value.trim()} · ${lblTopic}: ${topicText}`;

        const p2 = document.createElement('p');
        p2.style.fontSize = '0.84rem';
        p2.style.color = '#594f54';
        p2.textContent = note;

        resultBox.appendChild(h);
        resultBox.appendChild(p1);
        resultBox.appendChild(p2);
        resultBox.classList.add('is-visible');
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initMobileDrawer();
    initLangSwitchers();
    initSliders();
    initTabs();
    initFilters();
    initAccordions();
    initLightbox();
    initContactForm();
    initScrollReveal();
    applyLanguage(currentLang);
  });
})();
