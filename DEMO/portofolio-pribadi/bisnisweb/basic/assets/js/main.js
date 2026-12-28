/* ==========================================================================
   ALIF MAHENDRA — Main Interactive Script (Vanilla JS)
   Bilingual switching (localStorage), bento module rendering, portfolio
   category filter, case study switcher (?case=), FAQ accordion, mobile
   drawer, inquiry demo modal, WhatsApp links, Back to Top.
   ========================================================================== */

(function () {
  'use strict';

  var CFG = window.ALIF_CONFIG;
  var I18N = window.ALIF_I18N;
  if (!CFG || !I18N) return;

  var state = {
    lang: readLang(),
    catFilter: 'all',
    caseId: readParam('case') || window.ALIF_PROJECTS[0].id
  };

  function readLang() {
    try {
      return window.localStorage.getItem(CFG.storageKey) === 'en' ? 'en' : 'id';
    } catch (e) {
      return 'id';
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(CFG.storageKey, lang);
    } catch (e) {
      /* ignore */
    }
  }

  function readParam(key) {
    try {
      return new URLSearchParams(window.location.search).get(key);
    } catch (e) {
      return null;
    }
  }

  function lookup(obj, path) {
    return path.split('.').reduce(function (acc, k) {
      return acc && acc[k] !== undefined ? acc[k] : undefined;
    }, obj);
  }

  function t(path) {
    return lookup(I18N[state.lang], path);
  }

  function waUrl(msg) {
    return 'https://wa.me/' + CFG.whatsappNumber + '?text=' + encodeURIComponent(msg);
  }

  function basePrefix() {
    return document.body.getAttribute('data-base') || '';
  }

  function esc(str) {
    return String(str || '').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function applyLang() {
    var dict = I18N[state.lang];
    document.documentElement.lang = state.lang;

    var pageKey = document.body.getAttribute('data-page') || 'home';
    var meta = dict.meta[pageKey];
    if (meta) {
      document.title = meta.title;
      var desc = document.querySelector('meta[name="description"]');
      if (desc) desc.setAttribute('content', meta.desc);
      var ot = document.querySelector('meta[property="og:title"]');
      if (ot) ot.setAttribute('content', meta.title);
      var od = document.querySelector('meta[property="og:description"]');
      if (od) od.setAttribute('content', meta.desc);
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = lookup(dict, el.getAttribute('data-i18n'));
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = lookup(dict, el.getAttribute('data-i18n-placeholder'));
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = lookup(dict, el.getAttribute('data-i18n-aria'));
      if (typeof val === 'string') el.setAttribute('aria-label', val);
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === state.lang ? 'true' : 'false');
    });

    document.querySelectorAll('select[name="service"]').forEach(function (sel) {
      var opts = t('form.serviceOpts') || [];
      var curIdx = sel.selectedIndex >= 0 ? sel.selectedIndex : 0;
      sel.innerHTML = opts.map(function (o, i) {
        return '<option value="' + esc(o) + '"' + (i === curIdx ? ' selected' : '') + '>' + esc(o) + '</option>';
      }).join('');
    });

    var defaultMsg = state.lang === 'id'
      ? 'Halo Alif Mahendra, saya ingin berdiskusi mengenai proyek baru (demo website).'
      : 'Hello Alif Mahendra, I would like to discuss a potential project (website demo).';
    document.querySelectorAll('[data-wa-default]').forEach(function (a) {
      a.setAttribute('href', waUrl(defaultMsg));
    });

    renderPageModules();
  }

  function renderPageModules() {
    var page = document.body.getAttribute('data-page');
    if (page === 'home') {
      renderHomeSpecialties();
      renderHomeFeatured();
    }
    if (page === 'about') {
      renderAboutTimeline();
      renderAboutValues();
    }
    if (page === 'skills') {
      renderSkillMeters();
      renderToolGroups();
      renderWorkflowSteps();
    }
    if (page === 'services') {
      renderServices();
      renderClientList();
      renderFaq();
    }
    if (page === 'portfolio') {
      renderPortfolio();
    }
    if (page === 'caseStudy') {
      renderCaseStudy();
    }
  }

  function renderHomeSpecialties() {
    var el = document.getElementById('homeSpecs');
    if (!el) return;
    var items = t('home.specItems') || [];
    el.innerHTML = items.map(function (it, idx) {
      return '' +
        '<article class="panel span-4">' +
          '<div class="panel-bar"><span>' + it.code + '</span><span class="bp-accent">0' + (idx + 1) + '</span></div>' +
          '<div class="panel-body tight">' +
            '<h3 class="display-sm">' + esc(it.title) + '</h3>' +
            '<p class="muted" style="margin:10px 0 0;">' + esc(it.desc) + '</p>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  function renderHomeFeatured() {
    var el = document.getElementById('homeFeaturedGrid');
    if (!el) return;
    var list = window.ALIF_PROJECTS.slice(0, 3);
    el.innerHTML = list.map(function (p, i) {
      var span = i === 0 ? 'span-6' : 'span-3';
      return '' +
        '<article class="panel ' + span + '">' +
          '<div class="panel-bar"><span>' + p.code + '</span><span class="bp-accent">' + esc(p.catLabel[state.lang]) + '</span></div>' +
          '<div class="media-box" style="aspect-ratio:' + (i === 0 ? '16/10' : '4/3') + ';">' +
            '<img src="' + basePrefix() + 'assets/images/' + p.image + '" alt="' + esc(p.title[state.lang]) + '" loading="lazy" width="600" height="420">' +
          '</div>' +
          '<div class="panel-body tight">' +
            '<h3 class="display-sm">' + esc(p.title[state.lang]) + '</h3>' +
            '<p class="muted" style="margin:8px 0 14px;">' + esc(p.summary[state.lang]) + '</p>' +
            '<a class="data-link" style="margin-top:auto;" href="' + basePrefix() + 'pages/studi-kasus.html?case=' + p.id + '">' + t('common.viewCase') + ' →</a>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  function renderAboutTimeline() {
    var el = document.getElementById('aboutTimeline');
    if (!el) return;
    var rows = t('about.timeline') || [];
    el.innerHTML = rows.map(function (r) {
      return '' +
        '<li class="blueprint-row">' +
          '<span class="lbl">' + esc(r.year) + '</span>' +
          '<div><strong>' + esc(r.role) + '</strong><p class="muted" style="margin:4px 0 0;">' + esc(r.desc) + '</p></div>' +
        '</li>';
    }).join('');
  }

  function renderAboutValues() {
    var el = document.getElementById('aboutValues');
    if (!el) return;
    var vals = t('about.values') || [];
    el.innerHTML = vals.map(function (v) {
      return '' +
        '<article class="panel span-4">' +
          '<div class="panel-bar"><span>' + v.code + '</span><span class="bp-accent">PRINSIP</span></div>' +
          '<div class="panel-body tight">' +
            '<h3 class="display-sm">' + esc(v.title) + '</h3>' +
            '<p class="muted" style="margin:8px 0 0;">' + esc(v.desc) + '</p>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  function renderSkillMeters() {
    var el = document.getElementById('skillMeters');
    if (!el) return;
    var list = t('skills.coreList') || [];
    el.innerHTML = list.map(function (s) {
      return '' +
        '<div class="skill-meter">' +
          '<div class="skill-top"><span>' + esc(s.name) + '</span><span class="mono" style="color:var(--oxblood);font-size:12px;">' + s.lvl + '%</span></div>' +
          '<div class="skill-track" role="progressbar" aria-valuenow="' + s.lvl + '" aria-valuemin="0" aria-valuemax="100">' +
            '<div class="skill-fill" style="width:' + s.lvl + '%;"></div>' +
          '</div>' +
        '</div>';
    }).join('');
  }

  function renderToolGroups() {
    var el = document.getElementById('toolGroups');
    if (!el) return;
    var groups = t('skills.groups') || [];
    el.innerHTML = groups.map(function (g) {
      var chips = g.items.map(function (it) { return '<span class="data-chip">' + esc(it) + '</span>'; }).join('');
      return '' +
        '<article class="panel span-4">' +
          '<div class="panel-bar"><span>' + g.code + '</span><span class="bp-accent">STACK</span></div>' +
          '<div class="panel-body tight">' +
            '<h3 class="display-sm" style="margin-bottom:12px;">' + esc(g.title) + '</h3>' +
            '<div class="chip-row">' + chips + '</div>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  function renderWorkflowSteps() {
    var el = document.getElementById('workflowSteps');
    if (!el) return;
    var steps = t('skills.steps') || [];
    el.innerHTML = steps.map(function (s) {
      return '' +
        '<article class="panel span-3 panel-aged">' +
          '<div class="panel-bar"><span>FASE</span><span class="bp-accent">' + s.num + '</span></div>' +
          '<div class="panel-body tight">' +
            '<h3 class="display-sm">' + esc(s.title) + '</h3>' +
            '<p class="muted" style="margin:8px 0 0;">' + esc(s.desc) + '</p>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  function renderServices() {
    var el = document.getElementById('servicesGrid');
    if (!el) return;
    var items = t('services.items') || [];
    el.innerHTML = items.map(function (it, idx) {
      var isDark = idx === 1 ? ' panel-oxblood' : '';
      return '' +
        '<article class="panel span-4' + isDark + '">' +
          '<div class="panel-bar"><span>' + it.code + '</span><span class="bp-accent">0' + (idx + 1) + '</span></div>' +
          '<div class="panel-body">' +
            '<h3 class="display-md">' + esc(it.title) + '</h3>' +
            '<p class="muted" style="margin:12px 0 18px;">' + esc(it.scope) + '</p>' +
            '<ul class="blueprint-list" style="margin-top:auto;">' +
              '<li class="blueprint-row"><span class="lbl">Ideal</span><span>' + esc(it.fit) + '</span></li>' +
              '<li class="blueprint-row"><span class="lbl">Durasi</span><span class="mono" style="font-size:12px;">' + esc(it.est) + '</span></li>' +
            '</ul>' +
            '<div style="margin-top:18px;">' +
              '<button type="button" class="btn ' + (idx === 1 ? 'btn-gold' : 'btn-oxblood') + '" data-open-inquiry>' + t('common.startCollab') + '</button>' +
            '</div>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  function renderClientList() {
    var el = document.getElementById('clientTypesList');
    if (!el) return;
    var list = t('services.clients') || [];
    el.innerHTML = list.map(function (c, i) {
      return '<li class="blueprint-row"><span class="lbl">0' + (i + 1) + '</span><span>' + esc(c) + '</span></li>';
    }).join('');
  }

  function renderFaq() {
    var el = document.getElementById('servicesFaq');
    if (!el) return;
    var faqs = t('services.faqs') || [];
    el.innerHTML = faqs.map(function (f, i) {
      return '' +
        '<div class="acc-item">' +
          '<button type="button" class="acc-btn" aria-expanded="' + (i === 0 ? 'true' : 'false') + '" aria-controls="faq-' + i + '">' +
            '<span>' + esc(f.q) + '</span><span class="acc-sign" aria-hidden="true">+</span>' +
          '</button>' +
          '<div class="acc-panel' + (i === 0 ? ' is-open' : '') + '" id="faq-' + i + '"><p style="margin:0;">' + esc(f.a) + '</p></div>' +
        '</div>';
    }).join('');
  }

  function renderPortfolio() {
    document.querySelectorAll('[data-cat-filter]').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-cat-filter') === state.catFilter);
    });
    var el = document.getElementById('portfolioGrid');
    if (!el) return;
    var list = window.ALIF_PROJECTS.filter(function (p) {
      return state.catFilter === 'all' || p.category === state.catFilter;
    });
    el.innerHTML = list.map(function (p) {
      var chips = p.tools.map(function (tl) { return '<span class="data-chip">' + esc(tl) + '</span>'; }).join('');
      return '' +
        '<article class="panel span-6">' +
          '<div class="panel-bar"><span>' + p.code + ' · ' + p.year + '</span><span class="bp-accent">' + esc(p.catLabel[state.lang]) + '</span></div>' +
          '<div class="media-box" style="aspect-ratio:16/10;">' +
            '<img src="' + basePrefix() + 'assets/images/' + p.image + '" alt="' + esc(p.title[state.lang]) + '" loading="lazy" width="800" height="500">' +
          '</div>' +
          '<div class="panel-body">' +
            '<h3 class="display-md">' + esc(p.title[state.lang]) + '</h3>' +
            '<p class="muted" style="margin:10px 0 14px;">' + esc(p.summary[state.lang]) + '</p>' +
            '<ul class="blueprint-list">' +
              '<li class="blueprint-row"><span class="lbl">' + t('common.roleLbl') + '</span><span>' + esc(p.role[state.lang]) + '</span></li>' +
              '<li class="blueprint-row"><span class="lbl">' + t('common.outcomeLbl') + '</span><span>' + esc(p.outcome[state.lang]) + '</span></li>' +
            '</ul>' +
            '<div class="chip-row" style="margin-top:14px;">' + chips + '</div>' +
            '<div style="margin-top:18px;">' +
              '<a class="data-link" href="studi-kasus.html?case=' + p.id + '">' + t('common.viewCase') + ' →</a>' +
            '</div>' +
          '</div>' +
        '</article>';
    }).join('');
  }

  function renderCaseStudy() {
    var selector = document.getElementById('caseSelector');
    var stage = document.getElementById('caseStudyStage');
    if (!stage) return;

    var p = window.ALIF_PROJECTS.find(function (x) { return x.id === state.caseId; }) || window.ALIF_PROJECTS[0];
    state.caseId = p.id;

    if (selector) {
      selector.innerHTML = window.ALIF_PROJECTS.map(function (x) {
        var active = x.id === p.id ? ' is-active' : '';
        return '<button type="button" class="tab-btn' + active + '" data-pick-case="' + x.id + '">' + x.code + ' · ' + esc(x.title[state.lang]) + '</button>';
      }).join('');
    }

    var processRows = p.process[state.lang].map(function (st, idx) {
      return '<li class="blueprint-row"><span class="lbl">0' + (idx + 1) + '</span><span>' + esc(st) + '</span></li>';
    }).join('');
    var chips = p.tools.map(function (tl) { return '<span class="data-chip">' + esc(tl) + '</span>'; }).join('');

    var waMsg = state.lang === 'id'
      ? 'Halo Alif Mahendra, saya tertarik mendiskusikan proyek serupa dengan studi kasus "' + p.title.id + '" (demo).'
      : 'Hello Alif Mahendra, I would like to discuss a project similar to the "' + p.title.en + '" case study (demo).';

    stage.innerHTML = '' +
      '<div class="bento-grid">' +
        '<div class="panel span-7">' +
          '<div class="panel-bar"><span>' + p.code + ' · PLATE A</span><span class="bp-accent">' + esc(p.catLabel[state.lang]) + '</span></div>' +
          '<div class="media-box" style="aspect-ratio:16/10;border-bottom:0;">' +
            '<img src="' + basePrefix() + 'assets/images/' + p.image + '" alt="' + esc(p.title[state.lang]) + '" width="900" height="560">' +
          '</div>' +
        '</div>' +
        '<div class="panel span-5 panel-oxblood">' +
          '<div class="panel-bar"><span>METADATA</span><span class="bp-accent">' + p.year + '</span></div>' +
          '<div class="panel-body">' +
            '<h2 class="display-lg">' + esc(p.title[state.lang]) + '</h2>' +
            '<p class="lead" style="margin-top:12px;">' + esc(p.summary[state.lang]) + '</p>' +
            '<ul class="blueprint-list" style="margin-top:20px;">' +
              '<li class="blueprint-row"><span class="lbl">' + t('common.clientLbl') + '</span><span>' + esc(p.client[state.lang]) + '</span></li>' +
              '<li class="blueprint-row"><span class="lbl">' + t('common.roleLbl') + '</span><span>' + esc(p.role[state.lang]) + '</span></li>' +
              '<li class="blueprint-row"><span class="lbl">' + t('common.yearLbl') + '</span><span class="mono">' + p.year + '</span></li>' +
            '</ul>' +
            '<div class="chip-row" style="margin-top:16px;">' + chips + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="panel span-4">' +
          '<div class="panel-bar"><span>01</span><span class="bp-accent">CONTEXT</span></div>' +
          '<div class="panel-body tight"><h3 class="display-sm">' + t('caseStudy.lblBg') + '</h3><p class="muted" style="margin:10px 0 0;">' + esc(p.bg[state.lang]) + '</p></div>' +
        '</div>' +
        '<div class="panel span-4">' +
          '<div class="panel-bar"><span>02</span><span class="bp-accent">PROBLEM</span></div>' +
          '<div class="panel-body tight"><h3 class="display-sm">' + t('caseStudy.lblChallenge') + '</h3><p class="muted" style="margin:10px 0 0;">' + esc(p.challenge[state.lang]) + '</p></div>' +
        '</div>' +
        '<div class="panel span-4 panel-aged">' +
          '<div class="panel-bar"><span>03</span><span class="bp-accent">METHOD</span></div>' +
          '<div class="panel-body tight"><h3 class="display-sm">' + t('caseStudy.lblApproach') + '</h3><p class="muted" style="margin:10px 0 0;">' + esc(p.approach[state.lang]) + '</p></div>' +
        '</div>' +
        '<div class="panel span-6">' +
          '<div class="panel-bar"><span>' + p.code + ' · PLATE B</span><span class="bp-accent">PROCESS</span></div>' +
          '<div class="media-box" style="aspect-ratio:16/10;border-bottom:0;">' +
            '<img src="' + basePrefix() + 'assets/images/' + p.detailImage + '" alt="' + esc(p.title[state.lang]) + '" loading="lazy" width="800" height="500">' +
          '</div>' +
        '</div>' +
        '<div class="panel span-6">' +
          '<div class="panel-bar"><span>04</span><span class="bp-accent">DELIVERY</span></div>' +
          '<div class="panel-body">' +
            '<h3 class="display-sm" style="margin-bottom:10px;">' + t('caseStudy.lblProcess') + '</h3>' +
            '<ul class="blueprint-list">' + processRows + '</ul>' +
            '<h3 class="display-sm" style="margin:20px 0 8px;">' + t('caseStudy.lblResult') + '</h3>' +
            '<p class="muted" style="margin:0 0 18px;">' + esc(p.result[state.lang]) + '</p>' +
            '<div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:auto;">' +
              '<a class="btn btn-oxblood" href="' + waUrl(waMsg) + '" target="_blank" rel="noopener noreferrer">' + t('caseStudy.nextBtn') + '</a>' +
              '<a class="btn" href="portofolio.html">' + t('caseStudy.backAll') + '</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  function bindEvents() {
    document.addEventListener('click', function (e) {
      var lbtn = e.target.closest('.lang-btn');
      if (lbtn) {
        var next = lbtn.getAttribute('data-lang');
        if (next === 'id' || next === 'en') {
          state.lang = next;
          saveLang(next);
          applyLang();
        }
        return;
      }

      var cfilter = e.target.closest('[data-cat-filter]');
      if (cfilter) {
        state.catFilter = cfilter.getAttribute('data-cat-filter');
        renderPortfolio();
        return;
      }

      var pickCase = e.target.closest('[data-pick-case]');
      if (pickCase) {
        state.caseId = pickCase.getAttribute('data-pick-case');
        renderCaseStudy();
        return;
      }

      var acc = e.target.closest('.acc-btn');
      if (acc) {
        var open = acc.getAttribute('aria-expanded') === 'true';
        var panel = document.getElementById(acc.getAttribute('aria-controls'));
        acc.setAttribute('aria-expanded', open ? 'false' : 'true');
        if (panel) panel.classList.toggle('is-open', !open);
        return;
      }

      if (e.target.closest('[data-open-inquiry]')) {
        openModal();
        return;
      }

      if (e.target.closest('[data-close-modal]') || e.target.classList.contains('modal-backdrop')) {
        closeModal();
      }
    });

    var drawer = document.getElementById('mobileDrawer');
    var openBtn = document.getElementById('mobileMenuBtn');
    var closeBtn = document.getElementById('drawerCloseBtn');
    if (drawer && openBtn) {
      openBtn.addEventListener('click', function () {
        drawer.classList.add('is-open');
        openBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
      });
    }
    if (drawer && closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (drawer) drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeDrawer); });

    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove('is-open');
      if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeDrawer(); closeModal(); }
    });

    var topBtn = document.getElementById('backToTop');
    if (topBtn) {
      window.addEventListener('scroll', function () {
        topBtn.classList.toggle('is-visible', window.scrollY > 300);
      }, { passive: true });
      topBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    document.querySelectorAll('[data-inquiry-form]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var notice = form.querySelector('.form-notice');
        var waLink = form.querySelector('[data-wa-link]');
        var name = (form.querySelector('[name="name"]').value || '').trim();
        var contact = (form.querySelector('[name="contact"]').value || '').trim();
        var service = (form.querySelector('[name="service"]').value || '').trim();
        var message = (form.querySelector('[name="message"]').value || '').trim();

        if (!name || !contact || !message) {
          showNotice(notice, t('form.errReq'), true);
          if (waLink) waLink.style.display = 'none';
          return;
        }

        var msg = state.lang === 'id'
          ? 'Halo Alif Mahendra, saya ingin berdiskusi proyek (demo):\nNama: ' + name + '\nKontak: ' + contact + '\nLayanan: ' + service + '\nRingkasan: ' + message
          : 'Hello Alif Mahendra, I would like to discuss a project (demo):\nName: ' + name + '\nContact: ' + contact + '\nService: ' + service + '\nSummary: ' + message;

        showNotice(notice, t('form.okPrefix') + ' ' + name + ' · ' + service, false);
        if (waLink) {
          waLink.setAttribute('href', waUrl(msg));
          waLink.style.display = 'inline-flex';
        }
      });
    });
  }

  function openModal() {
    var modal = document.getElementById('inquiryModal');
    if (!modal) return;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    var modal = document.getElementById('inquiryModal');
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function showNotice(el, msg, isErr) {
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    el.classList.toggle('is-error', isErr);
    el.classList.toggle('is-success', !isErr);
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindEvents();
    applyLang();
  });
})();
