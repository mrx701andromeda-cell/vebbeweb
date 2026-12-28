/* ==========================================================================
   MIRA ANINDYA — MAIN FRONTEND INTERACTIONS (D082)
   Pure vanilla JS: bilingual switcher, mobile drawer, project filters,
   dynamic case-study switcher, lightbox modal, inquiry form, accordion.
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.MIRA_DATA;
  var I18N = window.MIRA_I18N;
  if (!DATA || !I18N) return;

  var currentLang = getInitialLang();
  var activeLightboxIndex = 0;

  function getInitialLang() {
    try {
      var saved = window.localStorage.getItem(DATA.CONFIG.storageLangKey);
      return DATA.normalizeLang(saved);
    } catch (_err) {
      return 'id';
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(DATA.CONFIG.storageLangKey, lang);
    } catch (_err) {
      /* ignore storage restrictions */
    }
  }

  function t(key) {
    var dict = I18N[currentLang] || I18N.id;
    return dict[key] !== undefined ? dict[key] : (I18N.id[key] !== undefined ? I18N.id[key] : key);
  }

  function pathPrefix() {
    return window.location.pathname.indexOf('/pages/') !== -1 ? '../' : '';
  }

  function updateMeta() {
    var page = document.body.getAttribute('data-page') || 'home';
    var titleKey = 'meta.' + page + '.title';
    var descKey = 'meta.' + page + '.desc';
    if (I18N[currentLang][titleKey]) {
      document.title = I18N[currentLang][titleKey];
    }
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && I18N[currentLang][descKey]) {
      metaDesc.setAttribute('content', I18N[currentLang][descKey]);
    }
    document.documentElement.setAttribute('lang', currentLang);
  }

  function applyTranslations() {
    updateMeta();

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (key) el.innerHTML = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria');
      if (key) el.setAttribute('aria-label', t(key));
    });

    // Sync active language toggle buttons
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      var isMatch = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    // Sync WhatsApp quick links
    var waHref = DATA.buildWhatsAppUrl(t('wa.defaultMsg'));
    document.querySelectorAll('[data-wa-link]').forEach(function (link) {
      link.setAttribute('href', waHref);
    });

    // Sync dynamic project cards, gallery captions, and active case study
    renderFeaturedProjects();
    renderPortfolioProjects();
    renderGallery();
    renderCaseStudy();
    updateLightboxContent();
  }

  function setLanguage(lang) {
    currentLang = DATA.normalizeLang(lang);
    saveLang(currentLang);
    applyTranslations();
  }

  function initLanguageSwitcher() {
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.getAttribute('data-lang-btn'));
      });
    });
  }

  /* Header scroll & mobile drawer */
  function initHeaderAndDrawer() {
    var header = document.querySelector('.site-header');
    var toggle = document.querySelector('[data-menu-toggle]');
    var drawer = document.querySelector('[data-mobile-drawer]');
    var closeBtn = document.querySelector('[data-menu-close]');
    var backTop = document.querySelector('[data-back-top]');

    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (backTop) backTop.classList.toggle('is-visible', y > 360);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backTop) {
      backTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    function openDrawer() {
      if (!drawer) return;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      if (toggle) toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    if (toggle) toggle.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (drawer) {
      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeDrawer);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });
  }

  /* Project card template */
  function projectCardHTML(project, prefix) {
    var href = prefix + 'pages/studi-kasus.html?project=' + encodeURIComponent(project.slug);
    return (
      '<article class="project-card" data-category="' + project.category + '">' +
        '<a href="' + href + '" class="project-media" aria-label="' + escapeAttr(project.title[currentLang]) + '">' +
          '<img src="' + prefix + project.cover + '" alt="' + escapeAttr(project.coverAlt[currentLang]) + '" loading="lazy" width="1200" height="896">' +
        '</a>' +
        '<div class="project-meta">' +
          '<span>' + escapeHtml(project.categoryLabel[currentLang]) + '</span>' +
          '<span class="tabular">' + escapeHtml(project.year) + '</span>' +
        '</div>' +
        '<h3 class="project-title"><a href="' + href + '">' + escapeHtml(project.title[currentLang]) + '</a></h3>' +
        '<p class="project-summary">' + escapeHtml(project.summary[currentLang]) + '</p>' +
        '<div class="project-footer">' +
          '<span>' + escapeHtml(project.resultShort[currentLang]) + '</span>' +
          '<a class="text-link" href="' + href + '">' + escapeHtml(t('cta.readCase')) + '</a>' +
        '</div>' +
      '</article>'
    );
  }

  function renderFeaturedProjects() {
    var container = document.querySelector('[data-featured-projects]');
    if (!container) return;
    var prefix = pathPrefix();
    container.innerHTML = DATA.PROJECTS.slice(0, 2).map(function (p) {
      return projectCardHTML(p, prefix);
    }).join('');
  }

  var activeCategory = 'all';

  function renderPortfolioProjects() {
    var container = document.querySelector('[data-portfolio-grid]');
    if (!container) return;
    var prefix = pathPrefix();
    var items = DATA.filterProjects(DATA.PROJECTS, activeCategory);
    container.innerHTML = items.map(function (p) {
      return projectCardHTML(p, prefix);
    }).join('');
  }

  function initPortfolioFilter() {
    var bar = document.querySelector('[data-filter-bar]');
    if (!bar) return;
    bar.querySelectorAll('[data-filter]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCategory = btn.getAttribute('data-filter') || 'all';
        bar.querySelectorAll('[data-filter]').forEach(function (b) {
          var isAct = b === btn;
          b.classList.toggle('is-active', isAct);
          b.setAttribute('aria-pressed', String(isAct));
        });
        renderPortfolioProjects();
      });
    });
  }

  /* Complete 10-photo Lightbox gallery */
  function renderGallery() {
    var container = document.querySelector('[data-gallery-grid]');
    if (!container) return;
    var prefix = pathPrefix();
    container.innerHTML = DATA.PHOTOS.map(function (photo, index) {
      var num = String(index + 1).padStart(2, '0');
      return (
        '<button type="button" class="gallery-item" data-lightbox-open="' + index + '">' +
          '<img src="' + prefix + photo.file + '" alt="' + escapeAttr(photo.alt[currentLang]) + '" loading="lazy" width="960" height="720">' +
          '<span class="gallery-caption">' +
            '<span>' + escapeHtml(photo.caption[currentLang]) + '</span>' +
            '<span class="idx tabular">' + num + '</span>' +
          '</span>' +
        '</button>'
      );
    }).join('');

    container.querySelectorAll('[data-lightbox-open]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-lightbox-open'), 10);
        openLightbox(isNaN(idx) ? 0 : idx);
      });
    });
  }

  function openLightbox(index) {
    var modal = document.querySelector('[data-lightbox]');
    if (!modal) return;
    activeLightboxIndex = (index + DATA.PHOTOS.length) % DATA.PHOTOS.length;
    updateLightboxContent();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    var modal = document.querySelector('[data-lightbox]');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function stepLightbox(delta) {
    activeLightboxIndex = (activeLightboxIndex + delta + DATA.PHOTOS.length) % DATA.PHOTOS.length;
    updateLightboxContent();
  }

  function updateLightboxContent() {
    var modal = document.querySelector('[data-lightbox]');
    if (!modal) return;
    var photo = DATA.PHOTOS[activeLightboxIndex];
    if (!photo) return;
    var prefix = pathPrefix();
    var img = modal.querySelector('[data-lightbox-img]');
    var cap = modal.querySelector('[data-lightbox-caption]');
    var count = modal.querySelector('[data-lightbox-count]');
    if (img) {
      img.setAttribute('src', prefix + photo.file);
      img.setAttribute('alt', photo.alt[currentLang]);
    }
    if (cap) cap.textContent = photo.caption[currentLang];
    if (count) count.textContent = (activeLightboxIndex + 1) + ' / ' + DATA.PHOTOS.length;
  }

  function initLightbox() {
    var modal = document.querySelector('[data-lightbox]');
    if (!modal) return;
    var closeBtn = modal.querySelector('[data-lightbox-close]');
    var prevBtn = modal.querySelector('[data-lightbox-prev]');
    var nextBtn = modal.querySelector('[data-lightbox-next]');
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', function () { stepLightbox(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { stepLightbox(1); });

    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    });
  }

  /* Dynamic Case Study page switcher (?project=slug) */
  function getRequestedProjectSlug() {
    var params = new URLSearchParams(window.location.search);
    return params.get('project') || DATA.PROJECTS[0].slug;
  }

  function renderCaseStudy() {
    var host = document.querySelector('[data-case-study]');
    if (!host) return;
    var slug = getRequestedProjectSlug();
    var project = DATA.findProjectBySlug(DATA.PROJECTS, slug);
    if (!project) return;
    var prefix = pathPrefix();

    var tabsEl = document.querySelector('[data-case-tabs]');
    if (tabsEl) {
      tabsEl.innerHTML = DATA.PROJECTS.map(function (p) {
        var active = p.slug === project.slug ? ' is-active' : '';
        return (
          '<button type="button" class="case-tab' + active + '" data-case-switch="' + p.slug + '">' +
            escapeHtml(p.title[currentLang]) +
          '</button>'
        );
      }).join('');

      tabsEl.querySelectorAll('[data-case-switch]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var nextSlug = btn.getAttribute('data-case-switch');
          var nextUrl = new URL(window.location.href);
          nextUrl.searchParams.set('project', nextSlug);
          window.history.replaceState({}, '', nextUrl.toString());
          renderCaseStudy();
        });
      });
    }

    var titleEl = document.querySelector('[data-case-title]');
    var leadEl = document.querySelector('[data-case-lead]');
    var crumbEl = document.querySelector('[data-case-crumb]');
    if (titleEl) titleEl.textContent = project.title[currentLang];
    if (leadEl) leadEl.textContent = project.summary[currentLang];
    if (crumbEl) crumbEl.textContent = project.title[currentLang];

    host.innerHTML =
      '<div class="case-hero-figure">' +
        '<img src="' + prefix + project.cover + '" alt="' + escapeAttr(project.coverAlt[currentLang]) + '" width="1200" height="896">' +
      '</div>' +
      '<dl class="case-facts-strip">' +
        '<div class="case-fact"><dt class="case-fact-label">' + escapeHtml(t('case.factClient')) + '</dt><dd class="case-fact-value">' + escapeHtml(project.client[currentLang]) + '</dd></div>' +
        '<div class="case-fact"><dt class="case-fact-label">' + escapeHtml(t('case.factRole')) + '</dt><dd class="case-fact-value">' + escapeHtml(project.role[currentLang]) + '</dd></div>' +
        '<div class="case-fact"><dt class="case-fact-label">' + escapeHtml(t('case.factDuration')) + '</dt><dd class="case-fact-value tabular">' + escapeHtml(project.duration[currentLang]) + ' · ' + escapeHtml(project.year) + '</dd></div>' +
        '<div class="case-fact"><dt class="case-fact-label">' + escapeHtml(t('case.factTools')) + '</dt><dd class="case-fact-value">' + escapeHtml(project.tools) + '</dd></div>' +
      '</dl>' +
      '<div class="reading-col" style="margin-top:48px;">' +
        '<div class="case-section-block"><p class="case-step-label">' + escapeHtml(t('case.sec1Label')) + '</p><h2>' + escapeHtml(t('case.sec1Title')) + '</h2><p>' + escapeHtml(project.background[currentLang]) + '</p></div>' +
        '<div class="case-section-block"><p class="case-step-label">' + escapeHtml(t('case.sec2Label')) + '</p><h2>' + escapeHtml(t('case.sec2Title')) + '</h2><p>' + escapeHtml(project.challenge[currentLang]) + '</p></div>' +
        '<div class="case-section-block"><p class="case-step-label">' + escapeHtml(t('case.sec3Label')) + '</p><h2>' + escapeHtml(t('case.sec3Title')) + '</h2><p>' + escapeHtml(project.approach[currentLang]) + '</p></div>' +
        '<div class="case-pair-images">' +
          '<figure><img src="' + prefix + project.pairImages[0] + '" alt="' + escapeAttr(project.pairCaptions[currentLang][0]) + '" loading="lazy" width="960" height="720"><figcaption class="photo-caption"><span>' + escapeHtml(project.pairCaptions[currentLang][0]) + '</span></figcaption></figure>' +
          '<figure><img src="' + prefix + project.pairImages[1] + '" alt="' + escapeAttr(project.pairCaptions[currentLang][1]) + '" loading="lazy" width="960" height="720"><figcaption class="photo-caption"><span>' + escapeHtml(project.pairCaptions[currentLang][1]) + '</span></figcaption></figure>' +
        '</div>' +
        '<div class="case-section-block"><p class="case-step-label">' + escapeHtml(t('case.sec4Label')) + '</p><h2>' + escapeHtml(t('case.sec4Title')) + '</h2><p>' + escapeHtml(project.process[currentLang]) + '</p></div>' +
        '<div class="case-section-block"><p class="case-step-label">' + escapeHtml(t('case.sec5Label')) + '</p><h2>' + escapeHtml(t('case.sec5Title')) + '</h2><p>' + escapeHtml(project.contribution[currentLang]) + '</p></div>' +
        '<div class="case-section-block"><p class="case-step-label">' + escapeHtml(t('case.sec6Label')) + '</p><h2>' + escapeHtml(t('case.sec6Title')) + '</h2><p>' + escapeHtml(project.outcome[currentLang]) + '</p></div>' +
      '</div>';
  }

  /* Accordion FAQ */
  function initAccordions() {
    document.querySelectorAll('.accordion-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var expanded = btn.getAttribute('aria-expanded') === 'true';
        var panel = btn.nextElementSibling;
        btn.setAttribute('aria-expanded', String(!expanded));
        if (panel) {
          panel.style.maxHeight = !expanded ? panel.scrollHeight + 'px' : '0px';
        }
      });
    });
  }

  /* Inquiry Form (client-side validation + WA draft) */
  function initInquiryForm() {
    var form = document.querySelector('[data-inquiry-form]');
    var feedback = document.querySelector('[data-form-feedback]');
    if (!form || !feedback) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (form.querySelector('[name="name"]').value || '').trim();
      var email = (form.querySelector('[name="email"]').value || '').trim();
      var serviceEl = form.querySelector('[name="service"]');
      var timelineEl = form.querySelector('[name="timeline"]');
      var service = (serviceEl && serviceEl.selectedOptions[0]) ? serviceEl.selectedOptions[0].textContent : '';
      var timeline = (timelineEl && timelineEl.selectedOptions[0]) ? timelineEl.selectedOptions[0].textContent : '';
      var brief = (form.querySelector('[name="brief"]').value || '').trim();

      var emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !emailValid || !brief) {
        feedback.hidden = false;
        feedback.className = 'form-feedback is-error';
        feedback.textContent = t('form.errRequired');
        return;
      }

      var msg = currentLang === 'en'
        ? 'Hello Mira Anindya, I would like to discuss a project (demo draft).\nName: ' + name + '\nEmail: ' + email + '\nService: ' + service + '\nTimeline: ' + timeline + '\nBrief: ' + brief
        : 'Halo Mira Anindya, saya ingin berdiskusi mengenai proyek (draf demo).\nNama: ' + name + '\nEmail: ' + email + '\nLayanan: ' + service + '\nJadwal: ' + timeline + '\nRingkasan: ' + brief;

      var waUrl = DATA.buildWhatsAppUrl(msg);
      feedback.hidden = false;
      feedback.className = 'form-feedback';
      feedback.innerHTML =
        '<strong>' + escapeHtml(t('form.okTitle')) + '</strong>' +
        '<p style="margin-top:6px;">' + escapeHtml(t('form.okBody')) + '</p>' +
        '<p style="margin-top:12px;"><a class="btn btn--moss btn--sm" target="_blank" rel="noopener noreferrer" href="' + escapeAttr(waUrl) + '">' + escapeHtml(t('form.okWaBtn')) + '</a></p>';
    });
  }

  /* Subtle scroll reveal */
  function initReveal() {
    var items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-revealed'); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { obs.observe(el); });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/"/g, '&quot;');
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLanguageSwitcher();
    initHeaderAndDrawer();
    initPortfolioFilter();
    initLightbox();
    initAccordions();
    initInquiryForm();
    applyTranslations();
    initReveal();
  });
})();
