/* ==========================================================================
   RUANG UTAMA — D073 Core Interactive JavaScript
   Features: Bilingual ID/EN sync (localStorage), Sticky Header, Mobile Drawer,
             Scroll Reveal, Filter Rail (Team/Services/Portfolio), Interactive
             Service Scope Estimator, Testimonial Selector, Lightbox, Accordion,
             Frontend Consultation Form + WhatsApp Handoff, Back-to-Top.
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'ruang_utama_lang';
  const rootPrefix = document.body.getAttribute('data-root') || './';
  let currentLang = getSavedLang();
  let currentServiceId = 'audit';
  let currentQuoteIdx = 0;
  let currentLbIndex = 0;
  let lbLastTrigger = null;

  function getSavedLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : 'id';
    } catch {
      return 'id';
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* Ignore storage restriction */
    }
  }

  function t(key) {
    const dict = window.RUANG_I18N && window.RUANG_I18N[currentLang];
    if (dict && Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    const fallback = window.RUANG_I18N && window.RUANG_I18N.id;
    return (fallback && fallback[key]) || '';
  }

  function buildWaUrl(templateKey, customText) {
    const cfg = window.RUANG_CONFIG || { whatsappNumber: '628119876543', waTemplates: { id: {}, en: {} } };
    const msg = customText || ((cfg.waTemplates[currentLang] && cfg.waTemplates[currentLang][templateKey]) || cfg.waTemplates.id.general || '');
    return `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  }

  function updateWhatsAppLinks() {
    document.querySelectorAll('[data-wa-template]').forEach((el) => {
      const key = el.getAttribute('data-wa-template') || 'general';
      el.setAttribute('href', buildWaUrl(key));
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'id';
    saveLang(currentLang);
    document.documentElement.setAttribute('lang', currentLang);

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n'));
      if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n-html'));
      if (val) el.innerHTML = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n-placeholder'));
      if (val) el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n-aria'));
      if (val) el.setAttribute('aria-label', val);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n-alt'));
      if (val) el.setAttribute('alt', val);
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n-title'));
      if (val) el.setAttribute('title', val);
    });

    updateWhatsAppLinks();
    updateAllFilterCounters();
    renderQuote(currentQuoteIdx);
    renderServiceDetail(currentServiceId);

    const lb = document.getElementById('gallery-lightbox');
    if (lb && lb.classList.contains('is-open')) {
      renderLightbox(currentLbIndex);
    }
  }

  /* Header Scroll & Back to Top */
  function initScrollChrome() {
    const header = document.querySelector('.site-header');
    const backTop = document.querySelector('.fab-top');
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (backTop) backTop.classList.toggle('is-visible', y > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backTop) {
      backTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* Mobile Drawer */
  function initMobileDrawer() {
    const toggle = document.querySelector('.menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    const closeBtn = drawer.querySelector('.mobile-close');
    const backdrop = drawer.querySelector('.mobile-backdrop');

    const setOpen = (open) => {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    toggle.addEventListener('click', () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
    if (backdrop) backdrop.addEventListener('click', () => setOpen(false));
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) setOpen(false);
    });
  }

  /* Language Switcher */
  function initLangSwitch() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        if (lang) applyLanguage(lang);
      });
    });
  }

  /* Scroll Reveal */
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    items.forEach((el) => obs.observe(el));
  }

  /* Persistent Rail Filter (Services, Team, Portfolio) */
  function updateFilterCounter(targetId) {
    const grid = document.getElementById(targetId);
    const counter = document.querySelector(`[data-filter-counter="${targetId}"]`);
    if (!grid || !counter) return;
    const visible = grid.querySelectorAll('.module-card:not(.is-hidden)').length;
    counter.textContent = `${t('ui.countShowing')} ${visible} ${t('ui.countItems')}`;
  }

  function updateAllFilterCounters() {
    document.querySelectorAll('[data-filter-counter]').forEach((el) => {
      updateFilterCounter(el.getAttribute('data-filter-counter'));
    });
  }

  function initFilters() {
    document.querySelectorAll('[data-filter-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-filter-target');
        const cat = btn.getAttribute('data-filter-cat');
        const grid = document.getElementById(targetId);
        if (!grid) return;

        document.querySelectorAll(`[data-filter-target="${targetId}"]`).forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        grid.querySelectorAll('.module-card').forEach((card) => {
          const match = cat === 'all' || card.getAttribute('data-cat') === cat;
          card.classList.toggle('is-hidden', !match);
        });
        updateFilterCounter(targetId);
      });
    });
  }

  /* Testimonial Tabs (Home) */
  function renderQuote(idx) {
    const textEl = document.getElementById('quote-text');
    const metaEl = document.getElementById('quote-meta');
    if (!textEl || !metaEl) return;
    const n = idx + 1;
    currentQuoteIdx = idx;
    textEl.textContent = t(`home.q${n}Text`);
    metaEl.textContent = `${t(`home.q${n}Name`)} — ${t(`home.q${n}Role`)}`;

    document.querySelectorAll('.quote-tab').forEach((btn) => {
      const active = Number(btn.getAttribute('data-quote-idx')) === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function initQuotes() {
    const btns = document.querySelectorAll('.quote-tab');
    if (!btns.length) return;
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        renderQuote(Number(btn.getAttribute('data-quote-idx') || 0));
      });
    });
  }

  /* Interactive Service Detail Scope & Timeline Estimator */
  function updateServiceSummary(serviceData) {
    const totalEl = document.getElementById('detail-total-weeks');
    const waBtn = document.getElementById('detail-wa-btn');
    if (!totalEl) return;

    let extra = 0;
    const chosen = [];
    document.querySelectorAll('#detail-addons input[type="checkbox"]:checked').forEach((cb) => {
      extra += Number(cb.getAttribute('data-weeks') || 0);
      chosen.push(cb.getAttribute('data-label') || '');
    });

    const totalWeeks = serviceData.durationWeeks + extra;
    totalEl.textContent = `${totalWeeks} ${t('ui.weeksUnit')}`;

    if (waBtn) {
      const d = serviceData[`${currentLang}_data`];
      const msg = currentLang === 'en'
        ? `Hello Ruang Utama, I would like to discuss ${d.name} (${serviceData.code}). Estimated timeline: ${totalWeeks} weeks.${chosen.length ? ' Optional modules: ' + chosen.join(', ') + '.' : ''}`
        : `Halo Ruang Utama, saya ingin berdiskusi mengenai layanan ${d.name} (${serviceData.code}). Estimasi durasi: ${totalWeeks} minggu.${chosen.length ? ' Modul tambahan: ' + chosen.join(', ') + '.' : ''}`;
      waBtn.setAttribute('href', buildWaUrl(serviceData.waKey, msg));
    }
  }

  function renderServiceDetail(serviceId) {
    const stage = document.getElementById('service-detail-stage');
    if (!stage || !window.RUANG_SERVICES) return;
    const item = window.RUANG_SERVICES[serviceId] || window.RUANG_SERVICES.audit;
    currentServiceId = item.id;
    const d = item[`${currentLang}_data`];

    const img = document.getElementById('detail-photo');
    if (img) {
      img.setAttribute('src', `${rootPrefix}${item.image}`);
      img.setAttribute('alt', d.name);
    }

    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    setTxt('detail-tag', d.tag);
    setTxt('detail-name', d.name);
    setTxt('detail-desc', d.desc);
    setTxt('detail-dur', d.duration);
    setTxt('detail-out', d.output);
    setTxt('detail-scale', d.scale);
    setTxt('detail-fmt', d.format);

    const scopeList = document.getElementById('detail-scope');
    if (scopeList) {
      scopeList.innerHTML = d.scope.map((line) => `<li>${line}</li>`).join('');
    }

    const addonWrap = document.getElementById('detail-addons');
    if (addonWrap) {
      addonWrap.innerHTML = d.addons.map((ad, i) => `
        <div class="addon-row">
          <label for="addon-${i}">
            <input type="checkbox" id="addon-${i}" data-weeks="${ad.weeks}" data-label="${ad.label}">
            <span>${ad.label}</span>
          </label>
          <span class="mono-label">${ad.weeks > 0 ? `+${ad.weeks}w` : '+0w'}</span>
        </div>
      `).join('');

      addonWrap.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.addEventListener('change', () => updateServiceSummary(item));
      });
    }

    document.querySelectorAll('.detail-tab-btn').forEach((btn) => {
      const active = btn.getAttribute('data-service') === item.id;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    updateServiceSummary(item);
  }

  function initServiceDetail() {
    const stage = document.getElementById('service-detail-stage');
    if (!stage) return;
    const params = new URLSearchParams(window.location.search);
    const initial = params.get('service');
    if (initial && window.RUANG_SERVICES && window.RUANG_SERVICES[initial]) {
      currentServiceId = initial;
    }
    document.querySelectorAll('.detail-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-service');
        if (id) renderServiceDetail(id);
      });
    });
    renderServiceDetail(currentServiceId);
  }

  /* Lightbox Gallery */
  function renderLightbox(index) {
    const items = window.RUANG_GALLERY || [];
    if (!items.length) return;
    currentLbIndex = (index + items.length) % items.length;
    const item = items[currentLbIndex];

    const img = document.getElementById('lb-image');
    const title = document.getElementById('lb-title');
    const cap = document.getElementById('lb-caption');
    const counter = document.getElementById('lb-counter');

    if (img) {
      img.setAttribute('src', `${rootPrefix}${item.src}`);
      img.setAttribute('alt', item.title[currentLang]);
    }
    if (title) title.textContent = item.title[currentLang];
    if (cap) cap.textContent = item.caption[currentLang];
    if (counter) counter.textContent = `${String(currentLbIndex + 1).padStart(2, '0')} / ${items.length}`;
  }

  function initLightbox() {
    const lb = document.getElementById('gallery-lightbox');
    if (!lb) return;

    const closeBtn = document.getElementById('lb-close');
    const prevBtn = document.getElementById('lb-prev');
    const nextBtn = document.getElementById('lb-next');

    const openLb = (idx, trigger) => {
      lbLastTrigger = trigger || null;
      renderLightbox(idx);
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    };

    const closeLb = () => {
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lbLastTrigger) lbLastTrigger.focus();
    };

    document.querySelectorAll('[data-lightbox-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLb(Number(btn.getAttribute('data-lightbox-index') || 0), btn);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLb);
    if (prevBtn) prevBtn.addEventListener('click', () => renderLightbox(currentLbIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => renderLightbox(currentLbIndex + 1));

    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLb();
    });

    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') renderLightbox(currentLbIndex - 1);
      if (e.key === 'ArrowRight') renderLightbox(currentLbIndex + 1);
    });
  }

  /* Accordion */
  function initAccordion() {
    document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.accordion-item');
        const panel = item && item.querySelector('.accordion-panel');
        if (!item || !panel) return;
        const isOpen = item.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(isOpen));
        panel.style.maxHeight = isOpen ? `${panel.scrollHeight}px` : '0px';
      });
    });
  }

  /* Frontend Consultation Form */
  function initConsultForm() {
    const form = document.getElementById('consult-demo-form');
    const feedback = document.getElementById('form-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('cf-name')?.value || '').trim();
      const company = (document.getElementById('cf-company')?.value || '').trim();
      const phone = (document.getElementById('cf-phone')?.value || '').trim();
      const area = (document.getElementById('cf-area')?.value || '').trim();
      const serviceSel = document.getElementById('cf-service');
      const serviceLabel = serviceSel ? serviceSel.options[serviceSel.selectedIndex].text : '';
      const notes = (document.getElementById('cf-notes')?.value || '').trim();

      if (!name || !company || phone.length < 7) {
        feedback.className = 'form-feedback is-visible is-error';
        feedback.textContent = t('form.errRequired');
        return;
      }

      const msg = currentLang === 'en'
        ? `Hello Ruang Utama, I would like to discuss a workspace project.\nName: ${name}\nCompany: ${company}\nPhone: ${phone}\nArea: ${area || '-'} m²\nScope: ${serviceLabel}\nNotes: ${notes || '-'}`
        : `Halo Ruang Utama, saya ingin menjadwalkan diskusi proyek ruang kerja.\nNama: ${name}\nPerusahaan: ${company}\nTelepon: ${phone}\nLuas Perkiraan: ${area || '-'} m²\nLingkup: ${serviceLabel}\nCatatan: ${notes || '-'}`;

      feedback.className = 'form-feedback is-visible';
      feedback.innerHTML = '';

      const strong = document.createElement('strong');
      strong.textContent = t('form.okTitle');
      const summary = document.createElement('p');
      summary.style.marginTop = '0.4rem';
      summary.style.fontSize = '0.88rem';
      summary.textContent = `${name} · ${company} · ${serviceLabel}${area ? ` (${area} m²)` : ''}`;

      const actions = document.createElement('div');
      actions.className = 'form-feedback-actions';
      const waLink = document.createElement('a');
      waLink.href = buildWaUrl('general', msg);
      waLink.target = '_blank';
      waLink.rel = 'noopener noreferrer';
      waLink.className = 'btn btn-slate';
      waLink.textContent = t('form.okBtn');
      actions.appendChild(waLink);

      feedback.appendChild(strong);
      feedback.appendChild(summary);
      feedback.appendChild(actions);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollChrome();
    initMobileDrawer();
    initLangSwitch();
    initReveal();
    initFilters();
    initQuotes();
    initServiceDetail();
    initLightbox();
    initAccordion();
    initConsultForm();
    applyLanguage(currentLang);
  });
})();
